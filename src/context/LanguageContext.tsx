import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { Store } from "@tauri-apps/plugin-store";
import en from "../translations/en.json";
import fr from "../translations/fr.json";

type Lang = "en" | "fr";
const translations: Record<Lang, Record<string, string>> = { en, fr };

interface LanguageContextType {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [lang, setLangState] = useState<Lang>("en");
  const [store, setStore] = useState<Store | null>(null);

  useEffect(() => {
    // Crée l'instance de store
    const s = new Store(".settings.dat");
    setStore(s);

    // Charger la langue sauvegardée
    (async () => {
      const saved = (await s.get<Lang>("lang")) || "en";
      setLangState(saved);
    })();
  }, []);

  const setLang = async (newLang: Lang) => {
    setLangState(newLang);
    if (store) {
      await store.set("lang", newLang);
      await store.save();
    }
  };

  const t = (key: string) => translations[lang][key] || key;

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("useLanguage must be used within a LanguageProvider");
  return context;
};
