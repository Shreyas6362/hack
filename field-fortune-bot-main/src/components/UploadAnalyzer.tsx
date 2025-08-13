import React, { useMemo, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useSettings } from "@/context/SettingsContext";
import { sendGrokChat, GrokMessage } from "@/lib/grok";

const demoAdvice = (avgHue: number) => {
  // primitive heuristic: more yellow/brown hues => stress
  if (avgHue > 35 && avgHue < 70) {
    return {
      fertilizer: "Apply balanced NPK (10-10-10) at 50kg/ha within 3–5 days.",
      medicine: "Suspected potassium deficiency or early fungal stress. Spray copper-based fungicide at dusk.",
      timing: "Evening application improves uptake and reduces evap. Reassess in 7 days.",
    };
  }
  return {
    fertilizer: "Top-dress urea 30kg/ha and add micronutrients (Zn, B).",
    medicine: "No clear disease pattern. Monitor traps; consider neem oil if pests appear.",
    timing: "Irrigate lightly next morning to help nutrient absorption.",
  };
};

const getAverageHue = (file: File): Promise<number> => {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      const c = document.createElement("canvas");
      const ctx = c.getContext("2d");
      if (!ctx) return resolve(0);
      c.width = 256; c.height = 256;
      ctx.drawImage(img, 0, 0, 256, 256);
      const d = ctx.getImageData(0, 0, 256, 256).data;
      let hueSum = 0; let count = 0;
      for (let i = 0; i < d.length; i += 4) {
        const r = d[i] / 255, g = d[i + 1] / 255, b = d[i + 2] / 255;
        const max = Math.max(r, g, b), min = Math.min(r, g, b);
        const delta = max - min;
        let h = 0;
        if (delta !== 0) {
          if (max === r) h = ((g - b) / delta) % 6;
          else if (max === g) h = (b - r) / delta + 2;
          else h = (r - g) / delta + 4;
          h *= 60; if (h < 0) h += 360;
        }
        hueSum += h; count++;
      }
      resolve(hueSum / Math.max(1, count));
    };
    img.onerror = reject;
    img.src = URL.createObjectURL(file);
  });
};

const fileToBase64 = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
};

const UploadAnalyzer: React.FC = () => {
  const { grokApiKey } = useSettings();
  const [file, setFile] = useState<File | null>(null);
  const [result, setResult] = useState<string>("");
  const [loading, setLoading] = useState(false);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const canAnalyze = useMemo(() => !!file, [file]);

  const analyze = async () => {
    if (!file) return;
    setLoading(true);
    try {
      if (grokApiKey) {
        const base64 = await fileToBase64(file);
        const messages: GrokMessage[] = [
          {
            role: "system",
            content: [
              { type: "text", text: "You are an agronomy assistant. Analyze crop images for diseases, nutrient deficiencies, and pests. Respond with concise, actionable steps and timing." },
            ],
          },
          {
            role: "user",
            content: [
              { type: "text", text: "Analyze this crop image and suggest fertilizer and medicine, including optimal timing. Return: fertilizer, medicine, timing." },
              { type: "image_url", image_url: { url: base64 } },
            ],
          },
        ];
        const reply = await sendGrokChat({ apiKey: grokApiKey, messages });
        setResult(reply);
      } else {
        const hue = await getAverageHue(file);
        const demo = demoAdvice(hue);
        setResult(`Fertilizer: ${demo.fertilizer}\nMedicine: ${demo.medicine}\nTiming: ${demo.timing}`);
      }
    } catch (e: any) {
      setResult(`Error: ${e?.message || e}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="analyzer" className="container mx-auto py-12">
      <Card>
        <CardHeader>
          <CardTitle>Pest & Disease Image Analyzer</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4">
          <input
            ref={inputRef}
            type="file"
            accept="image/*"
            onChange={(e) => setFile(e.target.files?.[0] || null)}
          />
          {file && (
            <img
              src={URL.createObjectURL(file)}
              alt="Uploaded crop sample"
              className="max-h-64 w-auto rounded-md border"
            />
          )}
          <div className="flex gap-3">
            <Button onClick={analyze} disabled={!canAnalyze || loading} variant="default">
              {loading ? "Analyzing…" : grokApiKey ? "Analyze with Grok" : "Analyze (Demo)"}
            </Button>
            <Button variant="outline" onClick={() => { setFile(null); setResult(""); inputRef.current?.value && (inputRef.current.value = ""); }}>Clear</Button>
          </div>
          {result && (
            <pre className="whitespace-pre-wrap rounded-md border bg-muted/30 p-4 text-sm">{result}</pre>
          )}
        </CardContent>
      </Card>
    </section>
  );
};

export default UploadAnalyzer;
