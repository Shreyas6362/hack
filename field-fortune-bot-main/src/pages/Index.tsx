import { Helmet } from "react-helmet-async";
import Hero from "@/components/Hero";
import FeatureGrid from "@/components/FeatureGrid";
import Dashboard from "@/components/Dashboard";
import UploadAnalyzer from "@/components/UploadAnalyzer";
import Chatbot from "@/components/Chatbot";

const Index = () => {
  return (
    <main>
      <Helmet>
        <title>AI Crop Yield Prediction & Rotation Optimizer</title>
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
      <Hero />
      <FeatureGrid />
      <Dashboard />
      <UploadAnalyzer />
      <Chatbot />
    </main>
  );
};

export default Index;
