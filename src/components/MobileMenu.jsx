import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import Modal from "./Modal";
import Logo from "./Logo";
import DirectionalArrow from "./DirectionalArrow";
import { siteConfig } from "../data/site";
import { LanguageMenu } from "./LanguageSwitcher";
import "./Dialogs.css";

export default function MobileMenu({ open, onClose, active }) {
  const { t } = useTranslation();
  const { lang = "ar" } = useParams();
  const closeRef = useRef(null);

  useEffect(() => {
    if (open) closeRef.current?.focus();
  }, [open]);

  return (
    <Modal open={open} onClose={onClose} className="menu-dialog" labelledBy="mobile-menu-title">
      <div className="menu-dialog__inner" id="mobile-menu">
        <div className="menu-dialog__head">
          <Logo tone="dark" />
          <button
            ref={closeRef}
            type="button"
            className="dialog__close"
            onClick={onClose}
            aria-label={t("menu.close")}
          >
            <X size={20} strokeWidth={1.5} aria-hidden="true" />
          </button>
        </div>

        <div className="menu-dialog__body">
          <p className="eyebrow">{t("menu.eyebrow")}</p>
          <h2 id="mobile-menu-title" className="sr-only">
            {t("menu.title")}
          </h2>

          <nav className="menu-dialog__nav" aria-label={t("menu.navLabel")}>
            <ul>
              {siteConfig.nav.map((item, index) => (
                <li key={item.id} style={{ "--i": index }}>
                  <Link
                    to={`/${lang}${item.href}`}
                    onClick={onClose}
                    className={active === item.id ? "is-active" : undefined}
                    aria-current={active === item.id ? "true" : undefined}
                  >
                    <span className="menu-dialog__index" aria-hidden="true">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span>{t(item.labelKey)}</span>
                    <DirectionalArrow
                      className="menu-dialog__arrow"
                      size={18}
                      strokeWidth={1.4}
                      aria-hidden="true"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <LanguageMenu onSelect={onClose} />
        </div>

        <div className="menu-dialog__footer">
          <p className="menu-dialog__slogan">{t("brand.tagline")}</p>
          <p className="menu-dialog__note">{t("menu.footerNote")}</p>
        </div>

        <span className="menu-dialog__watermark" aria-hidden="true">
          {siteConfig.brand.nameAr}
        </span>
      </div>
    </Modal>
  );
}
