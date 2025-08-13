import React from "react";
import { ShieldCheck, Sprout, Droplets, TrendingUp } from "lucide-react";

const features = [
  {
    icon: <TrendingUp className="text-primary" />,
    title: "Yield Prediction",
    desc: "AI predicts quantity, quality, and risks using weather and history.",
  },
  {
    icon: <Sprout className="text-primary" />,
    title: "Rotation Optimizer",
    desc: "Smart crop rotations to boost soil health and cut pest cycles.",
  },
  {
    icon: <Droplets className="text-primary" />,
    title: "Irrigation Planner",
    desc: "Precise water timing and amount adaptive to local forecasts.",
  },
  {
    icon: <ShieldCheck className="text-primary" />,
    title: "Early Pest Alerts",
    desc: "Vision detects issues early and suggests eco-friendly control.",
  },
];

const FeatureGrid: React.FC = () => {
  return (
    <section className="container mx-auto py-12">
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {features.map((f, i) => (
          <article
            key={i}
            className="rounded-lg border bg-card p-5 shadow-sm transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-md"
          >
            <div className="mb-3">{f.icon}</div>
            <h3 className="text-lg font-semibold">{f.title}</h3>
            <p className="text-sm text-muted-foreground mt-1">{f.desc}</p>
          </article>
        ))}
      </div>
    </section>
  );
};

export default FeatureGrid;
