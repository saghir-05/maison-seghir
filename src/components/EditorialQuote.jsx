import { Link, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import DirectionalArrow from "./DirectionalArrow";
import WhatsAppIcon from "./WhatsAppIcon";
import { getWhatsAppLink } from "../data/site";
import { useToast } from "./ToastContext";
import "./EditorialQuote.css";

export default function EditorialQuote() {
  const { t } = useTranslation();

  return (
    <section className="quote" aria-label={t("quote.label")}>
      <div className="quote__media">
        <img
          src="/images/editorial-riad.webp"
          alt={t("quote.imageAlt")}
          loading="lazy"
          decoding="async"
        />
      </div>
      <div className="quote__veil" aria-hidden="true" />
      <div className="quote__inner container">
        <div className="quote__content" data-reveal>
          <span className="quote__ornament" aria-hidden="true">
            ◆
          </span>
          <p className="quote__text">{t("quote.text")}</p>
          <p className="quote__cite latin">{t("quote.cite")}</p>
        </div>
      </div>
      <div className="quote__edge" aria-hidden="true" />
    </section>
  );
}

export function ContactCta() {
  const { t, i18n } = useTranslation();
  const { lang = "ar" } = useParams();
  const notify = useToast();
  const language = i18n.resolvedLanguage || i18n.language;
  const whatsapp = getWhatsAppLink(language);

  return (
    <section id="contact" className="contact section">
      <div className="contact__pattern" aria-hidden="true" />
      <div className="container contact__inner">
        <div className="contact__lead" data-reveal>
          <p className="eyebrow">{t("contact.eyebrow")}</p>
          <h2>
            {t("contact.title")}
            <em>{t("contact.titleEm")}</em>
          </h2>
          <p className="contact__text">{t("contact.text")}</p>
          <p className="contact__note">{t("contact.note")}</p>
        </div>

        <div className="contact__aside" data-reveal style={{ "--reveal-delay": "120ms" }}>
          <div className="contact__actions">
            {whatsapp ? (
              <a
                className="btn btn--gold"
                href={whatsapp}
                target="_blank"
                rel="noopener noreferrer"
              >
                <WhatsAppIcon size={19} />
                {t("contact.whatsapp")}
              </a>
            ) : (
              <button
                type="button"
                className="btn btn--gold"
                onClick={() => notify(t("contact.whatsappToast"))}
              >
                <WhatsAppIcon size={19} />
                {t("contact.whatsapp")}
              </button>
            )}
            <Link className="btn btn--outline" to={`/${lang}#products`}>
              {t("contact.secondary")}
              <DirectionalArrow size={16} strokeWidth={1.8} aria-hidden="true" />
            </Link>
          </div>
          <p className="contact__latin latin">{t("contact.latin")}</p>
        </div>
      </div>
    </section>
  );
}
