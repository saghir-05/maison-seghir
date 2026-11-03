import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { LANGUAGES, rememberLanguage } from "../i18n/languages";

function setMeta(attribute, key, content) {
  if (content == null) return;
  let element = document.head.querySelector(`meta[${attribute}="${key}"]`);
  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.setAttribute("content", content);
}

function setLink(rel, href, hreflang) {
  const selector = hreflang
    ? `link[rel="${rel}"][hreflang="${hreflang}"]`
    : `link[rel="${rel}"]:not([hreflang])`;
  let element = document.head.querySelector(selector);
  if (!element) {
    element = document.createElement("link");
    element.setAttribute("rel", rel);
    if (hreflang) element.setAttribute("hreflang", hreflang);
    document.head.appendChild(element);
  }
  element.setAttribute("href", href);
}

function absoluteAsset(origin, image) {
  if (!image) return `${origin}/images/hero-poster.webp`;
  if (/^https?:\/\//.test(image)) return image;
  return `${origin}${image.startsWith("/") ? "" : "/"}${image}`;
}

/**
 * Keeps <html lang/dir>, the document title, social metadata, canonical links
 * and the saved language preference in sync with the locale and the current
 * page metadata.
 */
export function useLocaleSync(language, pageMeta = null) {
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

    const title = pageMeta?.title || t("meta.title");
    const description = pageMeta?.description || t("meta.description");
    const type = pageMeta?.type || "website";
    const robots = pageMeta?.robots || "index, follow";

    document.title = title;

    const origin = window.location.origin;
    const pathname = window.location.pathname || `/${language}`;
    const canonical = `${origin}${pathname}`;
    const image = absoluteAsset(origin, pageMeta?.image);
    const pathWithoutLanguage = pathname.replace(/^\/(ar|fr|en|es)(?=\/|$)/, "");

    setMeta("name", "description", description);
    setMeta("name", "robots", robots);
    setMeta("property", "og:title", title);
    setMeta("property", "og:description", description);
    setMeta("property", "og:type", type);
    setMeta("property", "og:url", canonical);
    setMeta("property", "og:image", image);
    setMeta("property", "og:image:alt", title);
    setMeta("property", "og:locale", meta.ogLocale);
    setMeta("name", "twitter:card", "summary_large_image");
    setMeta("name", "twitter:title", title);
    setMeta("name", "twitter:description", description);
    setMeta("name", "twitter:image", image);

    setLink("canonical", canonical);
    Object.keys(LANGUAGES).forEach((code) => {
      setLink("alternate", `${origin}/${code}${pathWithoutLanguage}`, code);
    });
    setLink("alternate", `${origin}/ar${pathWithoutLanguage}`, "x-default");
  }, [language, t, i18n.resolvedLanguage, pageMeta]);
}
