import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { content, type Language, type SiteContent } from "./content";

type SettingsValue = {
  language: Language;
  setLanguage: (language: Language) => void;
  t: SiteContent;
  reducedMotion: boolean;
  setReducedMotion: (reduced: boolean) => void;
};

const SettingsContext = createContext<SettingsValue | null>(null);

export function SiteSettingsProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>("pt");
  const [reducedMotion, setReducedMotionState] = useState(false);

  useEffect(() => {
    const savedLanguage = window.localStorage.getItem("jr-language");
    const detected: Language = savedLanguage === "pt" || savedLanguage === "en"
      ? savedLanguage
      : navigator.language.toLowerCase().startsWith("pt") ? "pt" : "en";
    setLanguageState(detected);
    const savedMotion = window.localStorage.getItem("jr-reduced-motion");
    setReducedMotionState(savedMotion === null ? window.matchMedia("(prefers-reduced-motion: reduce)").matches : savedMotion === "true");
  }, []);

  useEffect(() => {
    document.documentElement.lang = language === "pt" ? "pt-BR" : "en";
  }, [language]);

  const setLanguage = (next: Language) => {
    setLanguageState(next);
    window.localStorage.setItem("jr-language", next);
  };

  const setReducedMotion = (next: boolean) => {
    setReducedMotionState(next);
    window.localStorage.setItem("jr-reduced-motion", String(next));
  };

  const value = useMemo(() => ({ language, setLanguage, t: content[language], reducedMotion, setReducedMotion }), [language, reducedMotion]);
  return <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>;
}

export function useSiteSettings(): SettingsValue {
  const settings = useContext(SettingsContext);
  if (!settings) throw new Error("useSiteSettings must be used within SiteSettingsProvider");
  return settings;
}
