import { Check, Globe } from "lucide-react";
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

/** Segmented language control used in the desktop navbar. */
export function LanguageSwitcher() {
  const { t } = useTranslation();
  const { current, changeTo } = useChangeLanguage();

  return (
    <div
      className="lang-switch navbar__lang"
      role="group"
      aria-label={t("language.label")}
    >
      <Globe size={14} strokeWidth={1.6} aria-hidden="true" />

      <div className="lang-switch__track">
        {SUPPORTED_LANGUAGES.map((code) => {
          const language = LANGUAGES[code];
          const active = code === current;

          return (
            <button
              key={code}
              type="button"
              lang={code}
              className={`lang-switch__option${active ? " is-active" : ""}`}
              aria-current={active ? "true" : undefined}
              title={language.label}
              onClick={() => changeTo(code)}
            >
              <span className="lang-switch__code">{language.short}</span>
              <span className="sr-only">{` ${language.label}`}</span>
            </button>
          );
        })}
      </div>
    </div>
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
                <Check
                  size={14}
                  strokeWidth={2.2}
                  className={`lang-menu__check${active ? "" : " is-hidden"}`}
                  aria-hidden="true"
                />
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
