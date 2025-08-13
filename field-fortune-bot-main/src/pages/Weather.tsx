import React from "react";
import { Helmet } from "react-helmet-async";
import Navigation from "@/components/Navigation";
import WeatherWidget from "@/components/WeatherWidget";

const Weather: React.FC = () => {
  return (
    <>
      <Helmet>
        <title>Real-time Weather - Field Fortune Bot</title>
        <meta name="description" content="Get live weather insights by city or your current location using OpenWeatherMap." />
      </Helmet>
      <Navigation />
      <main className="min-h-screen">
        <section className="container mx-auto py-12">
          <div className="text-center mb-10">
            <h1 className="text-4xl md:text-5xl font-bold mb-3">Real-time Weather</h1>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Enter your OpenWeatherMap API key once, then fetch weather by city or your current location.
            </p>
          </div>
          <WeatherWidget />
        </section>
      </main>
    </>
  );
};

export default Weather;
