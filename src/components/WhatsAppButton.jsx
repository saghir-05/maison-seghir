import { useTranslation } from "react-i18next";
import WhatsAppIcon from "./WhatsAppIcon";
import { getWhatsAppLink } from "../data/site";
import { useToast } from "./ToastContext";
import "./WhatsAppButton.css";

export default function WhatsAppButton() {
  const { t, i18n } = useTranslation();
  const notify = useToast();
  const language = i18n.resolvedLanguage || i18n.language;
  const href = getWhatsAppLink(language);

  const content = (
    <>
      <span className="wa-btn__ring" aria-hidden="true" />
      <span className="wa-btn__glow" aria-hidden="true" />
      <WhatsAppIcon size={24} />
      <span className="sr-only">{t("contact.whatsapp")}</span>
    </>
  );

  return (
    <div className="wa-dock" role="complementary" aria-label={t("contact.whatsapp")}>
      {href ? (
        <a
          className="wa-btn"
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={t("contact.whatsapp")}
        >
          {content}
        </a>
      ) : (
        <button
          type="button"
          className="wa-btn"
          aria-label={t("contact.whatsapp")}
          onClick={() => notify(t("contact.whatsappToast"))}
        >
          {content}
        </button>
      )}
    </div>
  );
}
