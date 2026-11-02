/**
 * Supported locales for Maison Seghir.
 *
 * Arabic is the default and drives the RTL layout. French, English and Spanish
 * use LTR. Add a locale here and in src/i18n/locales/, then register it in
 * src/i18n/index.js — the routing and switcher pick it up automatically.
 */
export const LANGUAGES = {
  ar: {
    code: "ar",
    label: "العربية",
    short: "AR",
    dir: "rtl",
    htmlLang: "ar",
    ogLocale: "ar_MA",
  },
  fr: {
    code: "fr",
    label: "Français",
    short: "FR",
    dir: "ltr",
    htmlLang: "fr",
    ogLocale: "fr_MA",
  },
  en: {
    code: "en",
    label: "English",
    short: "EN",
    dir: "ltr",
    htmlLang: "en",
    ogLocale: "en_US",
  },
  es: {
    code: "es",
    label: "Español",
    short: "ES",
    dir: "ltr",
    htmlLang: "es",
    ogLocale: "es_ES",
  },
};

export const SUPPORTED_LANGUAGES = Object.keys(LANGUAGES);
export const DEFAULT_LANGUAGE = "ar";
export const LANGUAGE_STORAGE_KEY = "maison-seghir-language";

export function isSupportedLanguage(language) {
  return Boolean(LANGUAGES[language]);
}

export function getDirection(language) {
  return LANGUAGES[language]?.dir ?? "rtl";
}

/** Normalise a URL segment such as "fr-FR" to a supported base code. */
export function normalizeLanguage(value) {
  if (!value) return null;
  const base = String(value).toLowerCase().split("-")[0];
  return isSupportedLanguage(base) ? base : null;
}

/** Read the saved preference, then the browser languages, then Arabic. */
export function detectPreferredLanguage() {
  try {
    const saved = normalizeLanguage(window.localStorage.getItem(LANGUAGE_STORAGE_KEY));
    if (saved) return saved;
  } catch {
    // localStorage can be unavailable in private or restricted contexts.
  }

  const candidates = window.navigator.languages ?? [window.navigator.language];
  for (const candidate of candidates) {
    const match = normalizeLanguage(candidate);
    if (match) return match;
  }

  return DEFAULT_LANGUAGE;
}

/** Remember the visitor's choice without ever breaking the app. */
export function rememberLanguage(language) {
  try {
    window.localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
  } catch {
    // Ignore storage failures.
  }
}
