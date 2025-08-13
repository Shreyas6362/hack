import React, { useMemo, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

interface Inputs {
  crop: string;
  soilN: number; // Nitrogen index 0-10
  soilP: number; // Phosphorus index 0-10
  soilK: number; // Potassium index 0-10
  pH: number;    // 4-9
  areaHa: number; // hectares
}

const defaultInputs: Inputs = { crop: "Wheat", soilN: 6, soilP: 5, soilK: 5, pH: 6.5, areaHa: 1 };

const calc = (v: Inputs) => {
  const nutrientScore = (v.soilN + v.soilP + v.soilK) / 3; // 0-10
  const pHScore = 10 - Math.abs(6.5 - v.pH) * 2; // ideal ~6.5
  const baseYieldPerHa = 3.5; // t/ha baseline
  const quality = Math.min(100, Math.round((nutrientScore * 8 + pHScore * 6) / 1.4));
  const yieldTons = Math.max(0.8, (baseYieldPerHa * (0.7 + nutrientScore / 20)) * v.areaHa);
  const pestRisk = Math.max(1, Math.min(100, Math.round(70 - nutrientScore * 4 + Math.abs(6.5 - v.pH) * 8)));
  const irrigationL = Math.round(3500 * (0.9 - nutrientScore / 20)); // liters/ha/week
  // Convert revenue from USD to INR using an approximate exchange rate
  const USD_TO_INR = 84; // adjust as needed
  const revenue = Math.round(yieldTons * 240 * USD_TO_INR); // ₹ per t, based on $240/t
  const carbon = Math.round((quality / 10) * 0.8);
  const waterSaved = Math.max(0, Math.round(500 - irrigationL / 10));
  const ecoPoints = Math.round(quality / 5 + (100 - pestRisk) / 5 + waterSaved / 10);
  return { quality, yieldTons: Number(yieldTons.toFixed(2)), pestRisk, irrigationL, revenue, carbon, waterSaved, ecoPoints };
};

const Dashboard: React.FC = () => {
  const [v, setV] = useState<Inputs>(defaultInputs);
  const res = useMemo(() => calc(v), [v]);

  const inrFmt = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  });

  return (
    <section id="planner" className="container mx-auto py-12">
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Field & Soil Inputs</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="crop">Crop</Label>
                <Input id="crop" value={v.crop} onChange={(e) => setV({ ...v, crop: e.target.value })} />
              </div>
              <div>
                <Label htmlFor="area">Area (ha)</Label>
                <Input id="area" type="number" value={v.areaHa}
                  onChange={(e) => setV({ ...v, areaHa: Number(e.target.value) })} />
              </div>
            </div>
            <div className="grid grid-cols-3 gap-4">
              <div>
                <Label htmlFor="n">Soil N</Label>
                <Input id="n" type="number" min={0} max={10} value={v.soilN}
                  onChange={(e) => setV({ ...v, soilN: Number(e.target.value) })} />
              </div>
              <div>
                <Label htmlFor="p">Soil P</Label>
                <Input id="p" type="number" min={0} max={10} value={v.soilP}
                  onChange={(e) => setV({ ...v, soilP: Number(e.target.value) })} />
              </div>
              <div>
                <Label htmlFor="k">Soil K</Label>
                <Input id="k" type="number" min={0} max={10} value={v.soilK}
                  onChange={(e) => setV({ ...v, soilK: Number(e.target.value) })} />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="ph">Soil pH</Label>
                <Input id="ph" type="number" step="0.1" min={4} max={9} value={v.pH}
                  onChange={(e) => setV({ ...v, pH: Number(e.target.value) })} />
              </div>
            </div>
            <Button
              onClick={() => toast.success("Updated estimates with latest inputs")}
              variant="secondary"
            >
              Update Estimates
            </Button>
          </CardContent>
        </Card>

        <div className="grid gap-6">
          <Card>
            <CardHeader>
              <CardTitle>AI Yield Prediction</CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-2 gap-4">
              <Stat label="Yield (t)" value={res.yieldTons} />
              <Stat label="Quality (%)" value={res.quality} />
              <Stat label="Pest Risk (%)" value={res.pestRisk} />
              <Stat label="Irrigation (L/ha/wk)" value={res.irrigationL} />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Profit & Sustainability</CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-2 gap-4">
              <Stat label="Revenue (₹)" value={inrFmt.format(res.revenue)} />
              <Stat label="Carbon ↓" value={res.carbon} />
              <Stat label="Water Saved (L)" value={res.waterSaved} />
              <Stat label="Eco Points" value={res.ecoPoints} />
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

const Stat: React.FC<{ label: string; value: number | string }> = ({ label, value }) => (
  <div className="rounded-md border p-4">
    <div className="text-sm text-muted-foreground">{label}</div>
    <div className="text-2xl font-semibold mt-1">{value}</div>
  </div>
);

export default Dashboard;
