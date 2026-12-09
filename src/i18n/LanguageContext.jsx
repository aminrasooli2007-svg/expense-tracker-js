
import { createContext, useContext, useEffect } from "react";
import { translations } from "./translations";

const LanguageContext = createContext(null);

export function LanguageProvider({ language = "en", children }) {
  const currentLanguage = translations[language] ? language : "en";

  useEffect(() => {
    document.documentElement.lang = currentLanguage;
    document.documentElement.dir =
      currentLanguage === "en" ? "ltr" : "rtl";
  }, [currentLanguage]);

  const t = (key) =>
    translations[currentLanguage][key] ??
    translations.en[key] ??
    key;

  return (
    <LanguageContext.Provider value={{ t, language: currentLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);

  if (!context) {
    throw new Error("useLanguage must be used inside LanguageProvider");
  }

  return context;
}
