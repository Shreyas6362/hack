import React from "react";
import { Link } from "react-router-dom";
import { ShieldCheck, Sprout, Droplets, TrendingUp } from "lucide-react";

const features = [
  {
    icon: <TrendingUp className="text-primary" />,
    title: "Yield Prediction",
    desc: "AI predicts quantity, quality, and risks using weather and history.",
    path: "/dashboard",
  },
  {
    icon: <Sprout className="text-primary" />,
    title: "Rotation Optimizer",
    desc: "Smart crop rotations to boost soil health and cut pest cycles.",
    path: "/dashboard",
  },
  {
    icon: <Droplets className="text-primary" />,
    title: "Irrigation Planner",
    desc: "Precise water timing and amount adaptive to local forecasts.",
    path: "/dashboard",
  },
  {
    icon: <ShieldCheck className="text-primary" />,
    title: "Early Pest Alerts",
    desc: "Vision detects issues early and suggests eco-friendly control.",
    path: "/analyzer",
  },
];

const FeatureGrid: React.FC = () => {
  return (
    <section className="container mx-auto py-12">
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {features.map((f, i) => (
          <Link
            key={i}
            to={f.path}
            className="group rounded-lg border bg-card p-5 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-primary/50"
          >
            <article>
              <div className="mb-3 transition-transform duration-200 group-hover:scale-110">{f.icon}</div>
              <h3 className="text-lg font-semibold">{f.title}</h3>
              <p className="text-sm text-muted-foreground mt-1">{f.desc}</p>
              <span className="mt-3 inline-block text-primary text-sm font-medium">Open →</span>
            </article>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default FeatureGrid;
