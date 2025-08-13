import React from "react";

interface PageBackgroundProps {
  imageUrl?: string;
}

const DEFAULT_BG =
  "https://images.unsplash.com/photo-1471193945509-9ad0617afabf?q=80&w=2400&auto=format&fit=crop"; // field at sunrise

const PageBackground: React.FC<PageBackgroundProps> = ({ imageUrl = DEFAULT_BG }) => {
  return (
    <div className="pointer-events-none fixed inset-0 -z-20">
      <img
        src={imageUrl}
        alt="Agriculture landscape background"
        className="h-full w-full object-cover"
        loading="eager"
      />
      {/* Gradient overlays for readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/40 to-background/70" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.18),transparent_60%)]" />
    </div>
  );
};

export default PageBackground;
