import React from "react";
import { Leaf, Droplets, ShieldCheck, LineChart } from "lucide-react";

const items = [
  { icon: LineChart, label: "Avg. Yield Lift", value: "+18%" },
  { icon: Droplets, label: "Water Saved", value: "-22%" },
  { icon: ShieldCheck, label: "Pest Risk Reduction", value: "-35%" },
  { icon: Leaf, label: "Soil Health Score", value: "+12%" },
];

const Stats: React.FC = () => {
  return (
    <section className="border-y bg-muted/20">
      <div className="container mx-auto py-8 md:py-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {items.map((it) => {
            const Icon = it.icon;
            return (
              <div key={it.label} className="flex items-center gap-3">
                <div className="rounded-md bg-primary/10 p-2 text-primary">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-xl md:text-2xl font-bold leading-none">{it.value}</div>
                  <div className="text-xs md:text-sm text-muted-foreground">{it.label}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Stats;
