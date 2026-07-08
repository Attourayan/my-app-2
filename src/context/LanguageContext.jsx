"use client";

import { languages } from "@/lib/languages";
import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";



const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [language, setLanguageState] = useState(languages[0]);

  useEffect(() => {
    const saved = localStorage.getItem("language");

    if (saved) {
      const lang = languages.find((l) => l.code === saved);

      if (lang) {
        setLanguageState(lang);
      }
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = language.code;
    document.documentElement.dir = language.dir;

    localStorage.setItem("language", language.code);
  }, [language]);

  const setLanguage = (lang) => {
    setLanguageState(lang);
  };

  return (
    <LanguageContext.Provider
      value={{
        language,
        dir: language.dir,
        setLanguage,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}