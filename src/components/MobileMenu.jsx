import { useEffect, useRef } from "react";
import { ArrowLeft, X } from "lucide-react";
import Modal from "./Modal";
import Logo from "./Logo";
import { siteConfig } from "../data/site";
import "./Dialogs.css";

export default function MobileMenu({ open, onClose, active }) {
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
            aria-label="إغلاق القائمة"
          >
            <X size={20} strokeWidth={1.5} aria-hidden="true" />
          </button>
        </div>

        <div className="menu-dialog__body">
          <p className="eyebrow">القائمة</p>
          <h2 id="mobile-menu-title" className="sr-only">
            قائمة التنقل
          </h2>

          <nav className="menu-dialog__nav" aria-label="التنقل للجوال">
            <ul>
              {siteConfig.nav.map((item, index) => (
                <li key={item.id} style={{ "--i": index }}>
                  <a
                    href={item.href}
                    onClick={onClose}
                    className={active === item.id ? "is-active" : undefined}
                    aria-current={active === item.id ? "true" : undefined}
                  >
                    <span className="menu-dialog__index" aria-hidden="true">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span>{item.label}</span>
                    <ArrowLeft className="menu-dialog__arrow" size={18} strokeWidth={1.4} aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="menu-dialog__footer">
          <p className="menu-dialog__slogan">{siteConfig.brand.tagline}</p>
          <p className="menu-dialog__note">بيانات التواصل الرسمية ستُضاف قبل الإطلاق.</p>
        </div>

        <span className="menu-dialog__watermark" aria-hidden="true">
          دارنا
        </span>
      </div>
    </Modal>
  );
}
