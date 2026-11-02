import Logo from "./Logo";
import WhatsAppIcon from "./WhatsAppIcon";
import { categories } from "../data/categories";
import { siteConfig, getSocialLink, getWhatsAppLink } from "../data/site";
import { useToast } from "./ToastContext";
import { FacebookIcon, InstagramIcon } from "./SocialIcons";
import { ArrowUp } from "lucide-react";
import "./Footer.css";

const YEAR = new Date().getFullYear();

export default function Footer() {
  const notify = useToast();
  const instagram = getSocialLink("instagram");
  const facebook = getSocialLink("facebook");
  const whatsapp = getWhatsAppLink();

  const showPlaceholderToast = (label) =>
    notify(`${label} ستُضاف بعد التحقق من الحسابات الرسمية لدارنا كونسبت.`);

  return (
    <footer className="footer" id="footer">
      <div className="footer__inner container">
        <div className="footer__top">
          <div className="footer__brand">
            <Logo tone="light" asLink={false} />
            <p className="footer__tagline">{siteConfig.brand.tagline}</p>
            <p className="footer__about">{siteConfig.demo.note}</p>
            <div className="footer__socials">
              {instagram ? (
                <a
                  href={instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer__social"
                  aria-label="إنستغرام — دارنا كونسبت"
                >
                  <InstagramIcon size={18} />
                </a>
              ) : (
                <button
                  type="button"
                  className="footer__social"
                  onClick={() => showPlaceholderToast("رابط إنستغرام")}
                  aria-label="إنستغرام — رابط قيد الإضافة"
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
                  aria-label="فيسبوك — دارنا كونسبت"
                >
                  <FacebookIcon size={18} />
                </a>
              ) : (
                <button
                  type="button"
                  className="footer__social"
                  onClick={() => showPlaceholderToast("رابط فيسبوك")}
                  aria-label="فيسبوك — رابط قيد الإضافة"
                >
                  <FacebookIcon size={18} />
                </button>
              )}
            </div>
          </div>

          <div className="footer__col">
            <p className="footer__heading">تصفحوا</p>
            <ul className="footer__links">
              {siteConfig.nav.map((item) => (
                <li key={item.id}>
                  <a href={item.href}>{item.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer__col">
            <p className="footer__heading">المجموعات</p>
            <ul className="footer__links">
              {categories.slice(0, 4).map((category) => (
                <li key={category.id}>
                  <a href={category.href}>{category.name}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer__col footer__col--contact">
            <p className="footer__heading">تواصلوا معنا</p>
            <ul className="footer__contact">
              <li>
                <span className="footer__contact-label">البريد الإلكتروني</span>
                {siteConfig.contact.email ? (
                  <a
                    className="footer__contact-value"
                    href={`mailto:${siteConfig.contact.email}`}
                  >
                    {siteConfig.contact.email}
                  </a>
                ) : (
                  <span className="footer__contact-value footer__contact-value--placeholder">
                    سيُضاف قريباً
                  </span>
                )}
              </li>
              <li>
                <span className="footer__contact-label">الهاتف</span>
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
                    سيُضاف قريباً
                  </span>
                )}
              </li>
              <li>
                <span className="footer__contact-label">العنوان</span>
                <span
                  className={`footer__contact-value${
                    siteConfig.contact.address ? "" : " footer__contact-value--placeholder"
                  }`}
                >
                  {siteConfig.contact.address || "سيُحدّد قريباً"}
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
                واتساب
              </a>
            ) : (
              <button
                type="button"
                className="footer__wa"
                onClick={() =>
                  notify("رقم واتساب غير مضاف إلى الإعدادات بعد. أضفوه في src/data/site.js.")
                }
              >
                <WhatsAppIcon size={17} />
                واتساب
              </button>
            )}
          </div>
        </div>

        <div className="footer__divider" />

        <div className="footer__bottom">
          <p>© {YEAR} دارنا كونسبت. جميع الحقوق محفوظة.</p>
          <p className="footer__note">صُنعت هذه النسخة لعرض التصور الأولي للعلامة.</p>
          <a className="footer__top-link" href="#home">
            <ArrowUp size={15} strokeWidth={1.6} aria-hidden="true" />
            العودة إلى الأعلى
          </a>
        </div>
      </div>
    </footer>
  );
}
