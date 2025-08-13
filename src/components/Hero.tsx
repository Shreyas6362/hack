import React from "react";
import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-farm.jpg";

const Hero: React.FC = () => {
  const handleScrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <header className="relative overflow-hidden">
      <div className="absolute inset-0 -z-10 opacity-80">
        <img
          src={heroImage}
          alt="AI-powered sustainable farm with drones and holographic dashboards"
          className="h-full w-full object-cover"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/60 to-background/20" />
      </div>

      <div className="container mx-auto py-16 md:py-24">
        <div className="max-w-3xl text-left">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
            AI Crop Yield Prediction & Rotation Optimizer
          </h1>
          <p className="mt-4 text-lg md:text-xl text-muted-foreground">
            Predict yields, optimize crop rotations, plan irrigation, and get early pest alerts. Built for sustainable, profitable farming.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button variant="hero" onClick={() => handleScrollTo("analyzer")}>
              Analyze Crop Image
            </Button>
            <Button variant="outline" onClick={() => handleScrollTo("planner")}>
              Open Planner
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Hero;
