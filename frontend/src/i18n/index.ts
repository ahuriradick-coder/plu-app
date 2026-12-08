import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";
import { LANGUAGES, DEFAULT_LANG, STORAGE_KEY } from "./languages";

import en from "./locales/en.json";
import sw from "./locales/sw.json";
import lg from "./locales/lg.json";

const resources: Record<string, { translation: any }> = {
  en: { translation: en },
  sw: { translation: sw },
  lg: { translation: lg },
};

// Languages with no JSON yet fall back to English (so the picker still lists them)
LANGUAGES.forEach(l => {
  if (!resources[l.code]) resources[l.code] = { translation: en };
});

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: DEFAULT_LANG,
    supportedLngs: LANGUAGES.map(l => l.code),
    detection: {
      order: ["localStorage", "navigator"],
      lookupLocalStorage: STORAGE_KEY,
      caches: ["localStorage"],
    },
    interpolation: { escapeValue: false },
    returnNull: false,
  });

export default i18n;
