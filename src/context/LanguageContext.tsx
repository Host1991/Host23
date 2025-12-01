import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { languageOptions, translations, type Language, type TranslationSchema } from "@/locales/translations";

type LanguageContextValue = {
  language: Language;
  setLanguage: (language: Language) => void;
  t: TranslationSchema;
};

const STORAGE_KEY = "natoliy-language";

const LanguageContext = createContext<LanguageContextValue | null>(null);

const getInitialLanguage = (): Language => {
  if (typeof window === "undefined") {
    return "ru";
  }

  const stored = window.localStorage.getItem(STORAGE_KEY);
  const allowed = languageOptions.map((option) => option.value);
  return stored && allowed.includes(stored as Language) ? (stored as Language) : "ru";
};

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguageState] = useState<Language>(getInitialLanguage);

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    window.localStorage.setItem(STORAGE_KEY, language);
  }, [language]);

  useEffect(() => {
    if (typeof document === "undefined") {
      return;
    }

    document.documentElement.lang = language;
    document.title = translations[language].meta.title;

    const updates: Array<{ selector: string; value: string }> = [
      { selector: 'meta[name="description"]', value: translations[language].meta.description },
      { selector: 'meta[property="og:title"]', value: translations[language].meta.ogTitle },
      { selector: 'meta[property="og:description"]', value: translations[language].meta.ogDescription },
    ];

    updates.forEach(({ selector, value }) => {
      const element = document.head.querySelector<HTMLMetaElement>(selector);
      if (element) {
        element.setAttribute("content", value);
      }
    });
  }, [language]);

  const setLanguage = (next: Language) => {
    setLanguageState(next);
  };

  const value = useMemo<LanguageContextValue>(
    () => ({
      language,
      setLanguage,
      t: translations[language],
    }),
    [language],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within LanguageProvider");
  }
  return context;
};

export { languageOptions };

