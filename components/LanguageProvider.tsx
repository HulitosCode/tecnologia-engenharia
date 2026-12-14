"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import { dict, ui, type Lang } from "@/content/translations";

type LanguageContextValue = {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (pt: string) => string;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("pt");

  function setLang(l: Lang) {
    setLangState(l);
    document.documentElement.lang = l;
    document.title = ui[l].title;
  }

  function t(pt: string) {
    return lang === "en" ? (dict[pt] ?? pt) : pt;
  }

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage deve ser usado dentro de <LanguageProvider>");
  return ctx;
}
