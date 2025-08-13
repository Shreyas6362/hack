import React, { createContext, useContext, useMemo, useState, useEffect } from "react";

interface SettingsState {
  grokApiKey?: string;
  setGrokApiKey: (k?: string) => void;
  voiceEnabled: boolean;
  setVoiceEnabled: (v: boolean) => void;
  language: string;
  setLanguage: (l: string) => void;
}

const SettingsContext = createContext<SettingsState | null>(null);

export const SettingsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Helper function to safely access localStorage
  const safeLocalStorage = {
    getItem: (key: string): string | null => {
      try {
        return typeof window !== 'undefined' && window.localStorage ? localStorage.getItem(key) : null;
      } catch (e) {
        console.warn('localStorage access is not available', e);
        return null;
      }
    },
    setItem: (key: string, value: string): void => {
      try {
        if (typeof window !== 'undefined' && window.localStorage) {
          localStorage.setItem(key, value);
        }
      } catch (e) {
        console.warn('Failed to set localStorage item', e);
      }
    },
    removeItem: (key: string): void => {
      try {
        if (typeof window !== 'undefined' && window.localStorage) {
          localStorage.removeItem(key);
        }
      } catch (e) {
        console.warn('Failed to remove localStorage item', e);
      }
    }
  };

  const [grokApiKey, setGrokApiKey] = useState<string | undefined>(
    safeLocalStorage.getItem("grokApiKey") || undefined
  );
  const [voiceEnabled, setVoiceEnabled] = useState<boolean>(false);
  const [language, setLanguage] = useState<string>("en");

  useEffect(() => {
    if (grokApiKey) {
      safeLocalStorage.setItem("grokApiKey", grokApiKey);
    } else {
      safeLocalStorage.removeItem("grokApiKey");
    }
  }, [grokApiKey]);

  const value = useMemo(
    () => ({ grokApiKey, setGrokApiKey, voiceEnabled, setVoiceEnabled, language, setLanguage }),
    [grokApiKey, voiceEnabled, language]
  );

  return <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>;
};

export const useSettings = () => {
  const ctx = useContext(SettingsContext);
  if (!ctx) throw new Error("useSettings must be used within SettingsProvider");
  return ctx;
};
