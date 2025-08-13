import React from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const Hero: React.FC = () => {

  // High-quality, agriculture-related hero image
  const heroImageUrl =
    "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?q=80&w=1920&auto=format&fit=crop";

  return (
    <header className="relative overflow-hidden">
      {/* Background image with gradient overlays */}
      <div className="absolute inset-0 -z-10">
        <img
          src={heroImageUrl}
          alt="Aerial view of farmlands with irrigation and crops"
          className="h-full w-full object-cover"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/60 to-background/10" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(32,32,32,0.25),transparent_60%)]" />
      </div>

      <div className="container mx-auto py-16 md:py-24">
        <div className="max-w-3xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 rounded-full border bg-background/70 px-3 py-1 text-xs backdrop-blur">
            <span className="inline-block h-2 w-2 rounded-full bg-green-500" />
            Sustainable AI for Farming
          </div>

          <h1 className="mt-4 text-4xl md:text-6xl font-bold tracking-tight">
            AI Crop Yield Prediction & Rotation Optimizer
          </h1>
          <p className="mt-4 text-lg md:text-xl text-muted-foreground">
            Predict yields, optimize crop rotations, plan irrigation, and get early pest alerts—built for sustainable, profitable farming.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button variant="default" size="lg" asChild>
              <Link to="/analyzer">Analyze Crop Image</Link>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <Link to="/dashboard">Open Yield Calculator</Link>
            </Button>
            <Button variant="secondary" size="lg" asChild>
              <Link to="/chatbot">Ask AI Assistant</Link>
            </Button>
          </div>

          {/* Mini trust indicators */}
          <div className="mt-8 grid grid-cols-2 gap-4 text-sm text-muted-foreground md:grid-cols-4">
            <div className="rounded-md border bg-background/60 p-3 backdrop-blur">Real-time weather</div>
            <div className="rounded-md border bg-background/60 p-3 backdrop-blur">Soil-aware insights</div>
            <div className="rounded-md border bg-background/60 p-3 backdrop-blur">Vision-based alerts</div>
            <div className="rounded-md border bg-background/60 p-3 backdrop-blur">Multi-language</div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Hero;
