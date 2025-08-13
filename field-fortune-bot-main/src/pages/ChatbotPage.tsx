import React from "react";
import { Helmet } from "react-helmet-async";
import Navigation from "@/components/Navigation";
import Chatbot from "@/components/Chatbot";

const ChatbotPage: React.FC = () => {
  return (
    <>
      <Helmet>
        <title>AI Assistant - Field Fortune Bot</title>
        <meta name="description" content="Chat with our AI farming assistant for personalized advice on crops, irrigation, pest control, and more." />
      </Helmet>
      <Navigation />
      <main className="min-h-screen bg-gradient-to-br from-orange-50 to-yellow-50 dark:from-orange-950 dark:to-yellow-950">
        <div className="container mx-auto py-12">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              AI Farming Assistant
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Get instant answers to your farming questions. Ask about crop rotation, pest control, irrigation schedules, and more from our AI expert.
            </p>
          </div>
          <div className="max-w-4xl mx-auto">
            <Chatbot />
          </div>
        </div>
      </main>
    </>
  );
};

export default ChatbotPage;
