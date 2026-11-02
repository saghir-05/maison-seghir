import { useEffect, useRef } from "react";

/**
 * Thin wrapper around the native <dialog> element.
 * Native modal dialogs give us focus trapping, Escape handling and a top-layer
 * backdrop for free — no extra dependency.
 */
export default function Modal({ open, onClose, className = "", labelledBy, children, closeOnBackdrop = false }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return undefined;

    if (open && !dialog.open) {
      dialog.showModal();
      document.body.classList.add("is-locked");
    } else if (!open && dialog.open) {
      dialog.close();
      document.body.classList.remove("is-locked");
    }

    return () => document.body.classList.remove("is-locked");
  }, [open]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return undefined;

    const handleClose = () => {
      document.body.classList.remove("is-locked");
      onClose?.();
    };

    dialog.addEventListener("close", handleClose);
    return () => dialog.removeEventListener("close", handleClose);
  }, [onClose]);

  // Native modal dialogs keep the page inert, but Chrome can briefly move
  // focus to <body> at the end of the tab cycle. Wrap explicitly so keyboard
  // users never leave the dialog.
  const handleKeyDown = (event) => {
    if (event.key === "Escape") {
      event.preventDefault();
      onClose?.();
      return;
    }
    if (event.key !== "Tab") return;
    const dialog = dialogRef.current;
    if (!dialog) return;
    const focusables = [
      ...dialog.querySelectorAll(
        'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
      ),
    ].filter((el) => el.getClientRects().length > 0 || el === document.activeElement);
    if (!focusables.length) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];

    if (!dialog.contains(document.activeElement)) {
      event.preventDefault();
      (event.shiftKey ? last : first).focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    } else if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    }
  };

  return (
    <dialog
      ref={dialogRef}
      className={`dialog ${className}`}
      aria-labelledby={labelledBy}
      onKeyDown={handleKeyDown}
      onClick={(event) => {
        if (closeOnBackdrop && event.target === dialogRef.current) onClose?.();
      }}
    >
      {children}
    </dialog>
  );
}
