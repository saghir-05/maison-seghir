import { useEffect, useRef, useState } from "react";
import { Check, ChevronDown, Globe } from "lucide-react";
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

/** Compact language disclosure used in the desktop navbar. */
export function LanguageSwitcher() {
  const { current, changeTo } = useChangeLanguage();
  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);
  const triggerRef = useRef(null);
  const currentLanguage = LANGUAGES[current];

  useEffect(() => {
    if (!open) return;

    const root = rootRef.current;
    const trigger = triggerRef.current;
    const closeOnOutside = (event) => {
      if (!root?.contains(event.target)) setOpen(false);
    };
    const closeOnEscape = (event) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      trigger?.focus();
    };
    const closeOnFocusOut = (event) => {
      if (!root?.contains(event.relatedTarget)) setOpen(false);
    };

    document.addEventListener("pointerdown", closeOnOutside);
    document.addEventListener("keydown", closeOnEscape);
    root?.addEventListener("focusout", closeOnFocusOut);

    return () => {
      document.removeEventListener("pointerdown", closeOnOutside);
      document.removeEventListener("keydown", closeOnEscape);
      root?.removeEventListener("focusout", closeOnFocusOut);
    };
  }, [open]);

  return (
    <div className="lang-switch navbar__lang" ref={rootRef}>
      <button
        ref={triggerRef}
        type="button"
        className="lang-switch__trigger"
        aria-expanded={open}
        aria-controls="language-options"
        onClick={() => setOpen((value) => !value)}
      >
        <Globe size={14} strokeWidth={1.6} aria-hidden="true" />
        <span className="lang-switch__code">{currentLanguage.short}</span>
        <span className="sr-only">{currentLanguage.label}</span>
        <ChevronDown
          className="lang-switch__chevron"
          size={14}
          strokeWidth={1.8}
          aria-hidden="true"
        />
      </button>

      {open ? (
        <div className="lang-switch__menu" id="language-options">
          <ul>
            {SUPPORTED_LANGUAGES.map((code) => {
              const language = LANGUAGES[code];
              const active = code === current;

              return (
                <li key={code}>
                  <button
                    type="button"
                    lang={code}
                    className={`lang-switch__option${active ? " is-active" : ""}`}
                    aria-current={active ? "true" : undefined}
                    onClick={() => {
                      setOpen(false);
                      changeTo(code);
                      triggerRef.current?.focus();
                    }}
                  >
                    <span className="lang-switch__option-code">{language.short}</span>
                    <span
                      className="lang-switch__option-name"
                      dir={language.dir}
                    >
                      {language.label}
                    </span>
                    {active ? (
                      <Check
                        className="lang-switch__check"
                        size={14}
                        strokeWidth={2.2}
                        aria-hidden="true"
                      />
                    ) : null}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      ) : null}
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
