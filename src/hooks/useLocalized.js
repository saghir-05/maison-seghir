import { useTranslation } from "react-i18next";
import { localize } from "../utils/localized";

/** Returns a `pick(value)` helper bound to the active i18next language. */
export function useLocalized() {
  const { i18n } = useTranslation();
  const language = i18n.resolvedLanguage || i18n.language;

  return (value) => localize(value, language);
}
