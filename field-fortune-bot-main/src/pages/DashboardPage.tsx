import React from "react";
import { Helmet } from "react-helmet-async";
import Navigation from "@/components/Navigation";
import Dashboard from "@/components/Dashboard";

const DashboardPage: React.FC = () => {
  return (
    <>
      <Helmet>
        <title>Yield Calculator - Field Fortune Bot</title>
        <meta name="description" content="Calculate crop yields, analyze soil conditions, and get farming recommendations with our AI-powered dashboard." />
      </Helmet>
      <Navigation />
      <main className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50 dark:from-blue-950 dark:to-green-950">
        <div className="container mx-auto py-12">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Crop Yield Calculator
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Input your soil conditions and crop details to get AI-powered predictions for yield, quality, and farming recommendations.
            </p>
          </div>
          <Dashboard />
        </div>
      </main>
    </>
  );
};

export default DashboardPage;
