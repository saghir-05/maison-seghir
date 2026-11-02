import { useTranslation } from "react-i18next";
import { getDirection } from "../i18n/languages";

/** "rtl" for Arabic, "ltr" for every Latin locale. */
export function useDirection() {
  const { i18n } = useTranslation();
  return getDirection(i18n.resolvedLanguage || i18n.language);
}
