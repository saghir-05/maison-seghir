import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import ar from "./locales/ar";
import en from "./locales/en";
import es from "./locales/es";
import fr from "./locales/fr";
import {
  DEFAULT_LANGUAGE,
  SUPPORTED_LANGUAGES,
  detectPreferredLanguage,
  normalizeLanguage,
} from "./languages";

const pathLanguage =
  typeof window === "undefined"
    ? null
    : normalizeLanguage(window.location.pathname.split("/")[1]);

const initialLanguage =
  pathLanguage ?? (typeof window === "undefined" ? DEFAULT_LANGUAGE : detectPreferredLanguage());

i18n.use(initReactI18next).init({
  resources: {
    ar: { translation: ar },
    fr: { translation: fr },
    en: { translation: en },
    es: { translation: es },
  },
  lng: initialLanguage,
  fallbackLng: DEFAULT_LANGUAGE,
  supportedLngs: SUPPORTED_LANGUAGES,
  interpolation: {
    escapeValue: false,
  },
  returnNull: false,
});

export default i18n;
