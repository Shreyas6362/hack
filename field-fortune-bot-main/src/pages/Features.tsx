import React from "react";
import { Helmet } from "react-helmet-async";
import Navigation from "@/components/Navigation";
import FeatureGrid from "@/components/FeatureGrid";

const Features: React.FC = () => {
  return (
    <>
      <Helmet>
        <title>Features - Field Fortune Bot</title>
        <meta name="description" content="Explore all features of Field Fortune Bot including yield prediction, crop analysis, and AI assistance." />
      </Helmet>
      <Navigation />
      <main className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 dark:from-green-950 dark:to-blue-950">
        <div className="container mx-auto py-12">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Powerful Features for Modern Farming
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Discover how Field Fortune Bot can transform your agricultural operations with AI-powered insights and tools.
            </p>
          </div>
          <FeatureGrid />
        </div>
      </main>
    </>
  );
};

export default Features;
