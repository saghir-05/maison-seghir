import { Globe } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import {
  LANGUAGES,
  SUPPORTED_LANGUAGES,
  rememberLanguage,
} from "../i18n/languages";
import "./LanguageSwitcher.css";

function useChangeLanguage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { lang } = useParams();
  const current = LANGUAGES[lang] ? lang : "ar";

  return {
    current,
    changeTo(code) {
      if (code === current) return;
      rememberLanguage(code);

      // Keep the visitor on the same page and anchor when possible.
      const rest = location.pathname.split("/").slice(2).join("/");
      navigate(`/${code}${rest ? `/${rest}` : ""}${location.search}${location.hash}`);
    },
  };
}

/** Compact native select used in the desktop navbar. */
export function LanguageSwitcher() {
  const { t } = useTranslation();
  const { current, changeTo } = useChangeLanguage();

  return (
    <label className="lang-select navbar__lang">
      <Globe size={15} strokeWidth={1.6} aria-hidden="true" />
      <span className="sr-only">{t("language.label")}</span>
      <select
        value={current}
        aria-label={t("language.label")}
        onChange={(event) => changeTo(event.target.value)}
      >
        {SUPPORTED_LANGUAGES.map((code) => (
          <option key={code} value={code} lang={code}>
            {LANGUAGES[code].label}
          </option>
        ))}
      </select>
    </label>
  );
}

/** Full-width language grid used inside the mobile menu. */
export function LanguageMenu({ onSelect }) {
  const { t } = useTranslation();
  const { current, changeTo } = useChangeLanguage();

  return (
    <div className="lang-menu">
      <p className="lang-menu__label">{t("language.menuLabel")}</p>
      <ul className="lang-menu__grid">
        {SUPPORTED_LANGUAGES.map((code) => {
          const language = LANGUAGES[code];
          const active = code === current;

          return (
            <li key={code}>
              <button
                type="button"
                lang={code}
                dir={language.dir}
                className={`lang-menu__item${active ? " is-active" : ""}`}
                aria-current={active ? "true" : undefined}
                onClick={() => {
                  changeTo(code);
                  onSelect?.();
                }}
              >
                <span className="lang-menu__code">{language.short}</span>
                <span className="lang-menu__name">{language.label}</span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
