import React from "react";
import { Helmet } from "react-helmet-async";
import Navigation from "@/components/Navigation";
import UploadAnalyzer from "@/components/UploadAnalyzer";

const AnalyzerPage: React.FC = () => {
  return (
    <>
      <Helmet>
        <title>Crop Analyzer - Field Fortune Bot</title>
        <meta name="description" content="Upload crop images for AI-powered analysis, disease detection, and treatment recommendations." />
      </Helmet>
      <Navigation />
      <main className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-950 dark:to-pink-950">
        <div className="container mx-auto py-12">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              AI Crop Image Analyzer
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Upload photos of your crops to get instant AI-powered analysis, disease detection, and personalized treatment recommendations.
            </p>
          </div>
          <UploadAnalyzer />
        </div>
      </main>
    </>
  );
};

export default AnalyzerPage;
