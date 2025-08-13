import React, { useEffect, useRef, useState } from "react";
import { sendGrokChat, GrokMessage } from "@/lib/grok";
import { useSettings } from "@/context/SettingsContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Settings2, MessageSquare } from "lucide-react";

const speak = (text: string) => {
  if (!("speechSynthesis" in window)) return;
  const u = new SpeechSynthesisUtterance(text);
  u.rate = 1.0; u.pitch = 1.0;
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(u);
};

const Chatbot: React.FC = () => {
  const { grokApiKey, voiceEnabled, language } = useSettings();
  const [open, setOpen] = useState(true);
  const [input, setInput] = useState("");
  const [msgs, setMsgs] = useState<{ role: "user" | "assistant"; text: string }[]>([
    { role: "assistant", text: "Namaste! I'm your farming copilot. Ask about yields, rotations, irrigation, or pests." },
  ]);
  const [busy, setBusy] = useState(false);
  const listRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [msgs]);

  const send = async () => {
    if (!input.trim()) return;
    const text = input.trim();
    setInput("");
    setMsgs((m) => [...m, { role: "user", text }]);
    try {
      setBusy(true);
      const messages: GrokMessage[] = [
        { role: "system", content: [{ type: "text", text: `You are an agronomy expert. Reply in ${language} using concise, step-by-step actions.` }] },
        { role: "user", content: [{ type: "text", text }] },
      ];
      let reply = "";
      if (grokApiKey) {
        if (!grokApiKey.startsWith("xai-")) {
          reply = "API key format looks invalid. It should start with 'xai-'. Please update your key.";
        } else {
          reply = await sendGrokChat({ apiKey: grokApiKey, messages, model: "grok-4-latest", temperature: 0.2 });
        }
      } else {
        reply = "AI chat is disabled (no API key).";
      }
      setMsgs((m) => [...m, { role: "assistant", text: reply }]);
      if (voiceEnabled) speak(reply);
    } catch (e: any) {
      setMsgs((m) => [...m, { role: "assistant", text: `Error: ${e?.message || e}` }]);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="fixed bottom-4 left-4 z-50 w-[min(90vw,360px)]">
      <Card className="rounded-lg border shadow-xl">
        <div className="flex items-center justify-between p-3 border-b">
          <div className="flex items-center gap-2 text-sm font-medium">
            <MessageSquare className="h-4 w-4" /> Farmer Copilot
          </div>
          <div className="flex items-center gap-2">
            <button
              aria-label="toggle"
              className="rounded-md border px-2 py-1 text-xs hover:bg-accent"
              onClick={() => setOpen((o) => !o)}
            >
              <Settings2 className="h-4 w-4" />
            </button>
          </div>
        </div>

        {open && (
          <div className="p-3">
            <div ref={listRef} className="max-h-64 overflow-y-auto space-y-2 pr-1">
              {msgs.map((m, i) => (
                <div key={i} className={m.role === "user" ? "text-right" : "text-left"}>
                  <div
                    className={
                      "inline-block rounded-md border px-3 py-2 text-sm " +
                      (m.role === "user" ? "bg-primary text-primary-foreground" : "bg-muted")
                    }
                  >
                    {m.text}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-3 flex items-center gap-2">
              <Input
                placeholder="Type your question…"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && send()}
              />
              <Button onClick={send} disabled={busy || !input.trim()}>Send</Button>
            </div>
          </div>
        )}
      </Card>
    </div>
  );
};

export default Chatbot;
