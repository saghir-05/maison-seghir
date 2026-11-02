import { useCallback, useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import { useTranslation } from "react-i18next";
import { ToastContext } from "./ToastContext";
import "./Toast.css";

/**
 * Small, accessible bottom toast used for prototype actions
 * (unconfigured WhatsApp, future product pages, etc.).
 */
export function ToastProvider({ children }) {
  const { t } = useTranslation();
  const [message, setMessage] = useState(null);
  const timer = useRef(null);

  const notify = useCallback((text) => {
    setMessage({ text, key: Date.now() });
  }, []);

  useEffect(() => {
    if (!message) return undefined;
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setMessage(null), 5200);
    return () => window.clearTimeout(timer.current);
  }, [message]);

  return (
    <ToastContext.Provider value={notify}>
      {children}
      <div className={`toast${message ? " is-visible" : ""}`} role="status" aria-live="polite">
        {message ? (
          <>
            <span className="toast__mark" aria-hidden="true">
              ◆
            </span>
            <p>{message.text}</p>
            <button
              type="button"
              className="toast__close"
              onClick={() => setMessage(null)}
              aria-label={t("a11y.closeToast")}
            >
              <X size={15} strokeWidth={1.6} aria-hidden="true" />
            </button>
          </>
        ) : null}
      </div>
    </ToastContext.Provider>
  );
}
