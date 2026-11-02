import { Link, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import Logo from "./Logo";
import WhatsAppIcon from "./WhatsAppIcon";
import { categories } from "../data/categories";
import { siteConfig, getSocialLink, getWhatsAppLink } from "../data/site";
import { useToast } from "./ToastContext";
import { useLocalized } from "../hooks/useLocalized";
import { FacebookIcon, InstagramIcon } from "./SocialIcons";
import { ArrowUp } from "lucide-react";
import "./Footer.css";

const YEAR = new Date().getFullYear();

export default function Footer() {
  const { t, i18n } = useTranslation();
  const { lang = "ar" } = useParams();
  const pick = useLocalized();
  const notify = useToast();
  const language = i18n.resolvedLanguage || i18n.language;
  const instagram = getSocialLink("instagram");
  const facebook = getSocialLink("facebook");
  const whatsapp = getWhatsAppLink(language);

  const showPlaceholderToast = (network) =>
    notify(t("footer.socialToast", { network }));

  return (
    <footer className="footer" id="footer">
      <div className="footer__inner container">
        <div className="footer__top">
          <div className="footer__brand">
            <Logo tone="light" asLink={false} />
            <p className="footer__tagline">{t("brand.tagline")}</p>
            <p className="footer__about">{t("footer.demoNote")}</p>
            <div className="footer__socials">
              {instagram ? (
                <a
                  href={instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer__social"
                  aria-label={t("footer.instagramAria")}
                >
                  <InstagramIcon size={18} />
                </a>
              ) : (
                <button
                  type="button"
                  className="footer__social"
                  onClick={() => showPlaceholderToast("Instagram")}
                  aria-label={t("footer.instagramPending")}
                >
                  <InstagramIcon size={18} />
                </button>
              )}
              {facebook ? (
                <a
                  href={facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer__social"
                  aria-label={t("footer.facebookAria")}
                >
                  <FacebookIcon size={18} />
                </a>
              ) : (
                <button
                  type="button"
                  className="footer__social"
                  onClick={() => showPlaceholderToast("Facebook")}
                  aria-label={t("footer.facebookPending")}
                >
                  <FacebookIcon size={18} />
                </button>
              )}
            </div>
          </div>

          <div className="footer__col">
            <p className="footer__heading">{t("footer.browse")}</p>
            <ul className="footer__links">
              {siteConfig.nav.map((item) => (
                <li key={item.id}>
                  <Link to={`/${lang}${item.href}`}>{t(item.labelKey)}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer__col">
            <p className="footer__heading">{t("footer.collections")}</p>
            <ul className="footer__links">
              {categories.slice(0, 4).map((category) => (
                <li key={category.id}>
                  <Link to={`/${lang}${category.href}`}>{pick(category.name)}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer__col footer__col--contact">
            <p className="footer__heading">{t("footer.contactHeading")}</p>
            <ul className="footer__contact">
              <li>
                <span className="footer__contact-label">{t("footer.email")}</span>
                {siteConfig.contact.email ? (
                  <a
                    className="footer__contact-value"
                    href={`mailto:${siteConfig.contact.email}`}
                  >
                    {siteConfig.contact.email}
                  </a>
                ) : (
                  <span className="footer__contact-value footer__contact-value--placeholder">
                    {t("footer.comingSoon")}
                  </span>
                )}
              </li>
              <li>
                <span className="footer__contact-label">{t("footer.phone")}</span>
                {siteConfig.contact.phone ? (
                  <a
                    className="footer__contact-value"
                    href={`tel:${siteConfig.contact.phone.replace(/[^\d+]/g, "")}`}
                    dir="ltr"
                  >
                    {siteConfig.contact.phone}
                  </a>
                ) : (
                  <span className="footer__contact-value footer__contact-value--placeholder">
                    {t("footer.comingSoon")}
                  </span>
                )}
              </li>
              <li>
                <span className="footer__contact-label">{t("footer.address")}</span>
                <span
                  className={`footer__contact-value${
                    siteConfig.contact.address ? "" : " footer__contact-value--placeholder"
                  }`}
                >
                  {siteConfig.contact.address || t("footer.addressPending")}
                </span>
              </li>
            </ul>
            {whatsapp ? (
              <a
                className="footer__wa"
                href={whatsapp}
                target="_blank"
                rel="noopener noreferrer"
              >
                <WhatsAppIcon size={17} />
                {t("footer.whatsapp")}
              </a>
            ) : (
              <button
                type="button"
                className="footer__wa"
                onClick={() => notify(t("footer.whatsappToast"))}
              >
                <WhatsAppIcon size={17} />
                {t("footer.whatsapp")}
              </button>
            )}
          </div>
        </div>

        <div className="footer__divider" />

        <div className="footer__bottom">
          <p>{t("footer.rights", { year: YEAR })}</p>
          <p className="footer__note">
            {t("footer.note")} <span>{t("footer.conceptNote")}</span>
          </p>
          <Link className="footer__top-link" to={`/${lang}#home`}>
            <ArrowUp size={15} strokeWidth={1.6} aria-hidden="true" />
            {t("footer.backToTop")}
          </Link>
        </div>
      </div>
    </footer>
  );
}
