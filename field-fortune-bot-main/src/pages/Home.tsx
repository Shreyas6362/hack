import React from "react";
import { Helmet } from "react-helmet-async";
import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import FeatureGrid from "@/components/FeatureGrid";
import Footer from "@/components/Footer";
import PageBackground from "@/components/PageBackground";
import WeatherSummary from "@/components/WeatherSummary";

const Home: React.FC = () => {
  return (
    <>
      <Helmet>
        <title>Field Fortune Bot - AI Crop Yield Prediction & Rotation Optimizer</title>
        <meta name="description" content="Predict yields, optimize rotations, plan irrigation, and detect pests early with AI for sustainable farming." />
        <link rel="canonical" href="/" />
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "SoftwareApplication",
          name: "Field Fortune Bot",
          applicationCategory: "Agriculture AI",
          description: "AI crop yield prediction, rotation planning, pest detection, and irrigation advice.",
        })}</script>
      </Helmet>
      <Navigation />
      <main className="min-h-screen bg-gradient-to-b from-background via-background to-muted/30">
        {/* Global page background image */}
        <PageBackground />
        {/* Hero */}
        <Hero />

        {/* Weather summary */}
        <section className="container mx-auto py-8">
          <WeatherSummary />
        </section>

        {/* Features Preview */}
        <section className="container mx-auto py-12">
          <div className="text-center mb-8">
            <h2 className="text-3xl md:text-4xl font-bold">All-in-one farming copilot</h2>
            <p className="mt-2 text-muted-foreground max-w-2xl mx-auto">
              Navigate through yield predictions, image-based crop analysis, and an AI assistant designed for smarter decisions.
            </p>
          </div>
          <FeatureGrid />
        </section>

        {/* Footer */}
        <Footer />
      </main>
    </>
  );
};

export default Home;
