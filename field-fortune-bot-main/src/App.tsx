import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Features from "./pages/Features";
import DashboardPage from "./pages/DashboardPage";
import AnalyzerPage from "./pages/AnalyzerPage";
import ChatbotPage from "./pages/ChatbotPage";
import Weather from "./pages/Weather";
import WeatherAnalysis from "./pages/WeatherAnalysis";
import NotFound from "./pages/NotFound";
import { HelmetProvider } from "react-helmet-async";
import { SettingsProvider } from "@/context/SettingsContext";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <HelmetProvider>
      <SettingsProvider>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/features" element={<Features />} />
              <Route path="/dashboard" element={<DashboardPage />} />
              <Route path="/analyzer" element={<AnalyzerPage />} />
              <Route path="/weather" element={<Weather />} />
              <Route path="/weather-analysis" element={<WeatherAnalysis />} />
              <Route path="/chatbot" element={<ChatbotPage />} />
              {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </TooltipProvider>
      </SettingsProvider>
    </HelmetProvider>
  </QueryClientProvider>
);

export default App;
