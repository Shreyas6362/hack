import React from "react";
import { Helmet } from "react-helmet-async";
import Navigation from "@/components/Navigation";
import WeatherWidget from "@/components/WeatherWidget";

const WeatherAnalysis: React.FC = () => {
  return (
    <>
      <Helmet>
        <title>Weekly Weather Analysis - Field Fortune Bot</title>
        <meta name="description" content="7-day weather forecast and weekly insights with actionable recommendations." />
      </Helmet>
      <Navigation />
      <main className="min-h-screen">
        <section className="container mx-auto py-12">
          <div className="text-center mb-10">
            <h1 className="text-4xl md:text-5xl font-bold mb-3">Weekly Weather Analysis</h1>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Paste your OpenWeather API key, fetch a city or use your location, then click <span className="font-medium">Analyze Week</span> for insights.
            </p>
          </div>
          <WeatherWidget />
        </section>
      </main>
    </>
  );
};

export default WeatherAnalysis;
