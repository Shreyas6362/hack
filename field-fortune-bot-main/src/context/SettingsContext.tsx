import React, { createContext, useContext, useMemo, useState, useEffect } from "react";

interface SettingsState {
  grokApiKey?: string;
  setGrokApiKey: (k?: string) => void;
  weatherApiKey?: string;
  setWeatherApiKey: (k?: string) => void;
  voiceEnabled: boolean;
  setVoiceEnabled: (v: boolean) => void;
  language: string;
  setLanguage: (l: string) => void;
}

const SettingsContext = createContext<SettingsState | null>(null);

export const SettingsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [grokApiKey, setGrokApiKey] = useState<string | undefined>(() => {
    if (typeof window === "undefined") return undefined;
    return localStorage.getItem("grokApiKey") || undefined;
  });
  const [weatherApiKey, setWeatherApiKey] = useState<string | undefined>(() => {
    if (typeof window === "undefined") return undefined;
    return localStorage.getItem("weatherApiKey") || undefined;
  });
  const [voiceEnabled, setVoiceEnabled] = useState<boolean>(false);
  const [language, setLanguage] = useState<string>("en");

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (grokApiKey) localStorage.setItem("grokApiKey", grokApiKey);
    else localStorage.removeItem("grokApiKey");
  }, [grokApiKey]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (weatherApiKey) localStorage.setItem("weatherApiKey", weatherApiKey);
    else localStorage.removeItem("weatherApiKey");
  }, [weatherApiKey]);

  const value = useMemo(
    () => ({ grokApiKey, setGrokApiKey, weatherApiKey, setWeatherApiKey, voiceEnabled, setVoiceEnabled, language, setLanguage }),
    [grokApiKey, weatherApiKey, voiceEnabled, language]
  );

  return <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>;
};

export const useSettings = () => {
  const ctx = useContext(SettingsContext);
  if (!ctx) throw new Error("useSettings must be used within SettingsProvider");
  return ctx;
};
