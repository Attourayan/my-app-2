"use client";

import { DirectionProvider } from "../ui/direction";
import {
  LanguageProvider,
  useLanguage,
} from "@/context/LanguageContext";


function DirectionWrapper({ children }) {
  const { dir } = useLanguage();

  return (
    <DirectionProvider dir={dir}>
      {children}
    </DirectionProvider>
  );
}

export default function DirLanProvider({ children }) {
  return (
    <LanguageProvider>
      <DirectionWrapper>
        {children}
      </DirectionWrapper>
    </LanguageProvider>
  );
}