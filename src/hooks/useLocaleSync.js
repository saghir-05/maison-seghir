import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { LANGUAGES, rememberLanguage } from "../i18n/languages";

function setMeta(attribute, key, content) {
  let element = document.head.querySelector(`meta[${attribute}="${key}"]`);
  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.setAttribute("content", content);
}

/**
 * Keeps <html lang/dir>, the document title, social metadata and the saved
 * language preference in sync with the locale in the URL.
 */
export function useLocaleSync(language) {
  const { t, i18n } = useTranslation();

  useEffect(() => {
    if (i18n.resolvedLanguage !== language) {
      i18n.changeLanguage(language);
    }
  }, [i18n, language]);

  useEffect(() => {
    const meta = LANGUAGES[language];
    if (!meta) return;

    document.documentElement.lang = meta.htmlLang;
    document.documentElement.dir = meta.dir;
    rememberLanguage(language);

    const title = t("meta.title");
    document.title = title;

    setMeta("name", "description", t("meta.description"));
    setMeta("property", "og:title", title);
    setMeta("property", "og:description", t("meta.description"));
    setMeta("property", "og:locale", meta.ogLocale);
    setMeta("name", "twitter:title", title);
    setMeta("name", "twitter:description", t("meta.description"));
  }, [language, t, i18n.resolvedLanguage]);
}
