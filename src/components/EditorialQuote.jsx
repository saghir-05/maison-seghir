import { ArrowLeft } from "lucide-react";
import WhatsAppIcon from "./WhatsAppIcon";
import { getWhatsAppLink } from "../data/site";
import { useToast } from "./ToastContext";
import "./EditorialQuote.css";

export default function EditorialQuote() {
  return (
    <section className="quote" aria-label="فلسفة دارنا كونسبت">
      <div className="quote__media">
        <img
          src="/images/editorial-riad.webp"
          alt="فناء مغربي بأقواس وزخارف معمارية تقليدية"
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
          <p className="quote__text">«الجمال ليس ما نراه فقط، بل ما نشعر به حين نعود إلى البيت.»</p>
          <p className="quote__cite latin">Darna Concept — Maroc</p>
        </div>
      </div>
      <div className="quote__edge" aria-hidden="true" />
    </section>
  );
}

export function ContactCta() {
  const notify = useToast();
  const whatsapp = getWhatsAppLink();

  return (
    <section id="contact" className="contact section">
      <div className="contact__pattern" aria-hidden="true" />
      <div className="container contact__inner">
        <div className="contact__lead" data-reveal>
          <p className="eyebrow">تواصل معنا</p>
          <h2>
            لنضِف إلى بيتكم
            <em> لمسةً تشبهكم.</em>
          </h2>
          <p className="contact__text">
            للاستفسار عن المجموعة أو لطلب خاص، يسعدنا أن نسمع منكم. نعود إليكم بمعلومات التواصل
            الرسمية قبل الإطلاق.
          </p>
          <p className="contact__note">قناة واتساب قيد الإعداد — ستُفعّل عند اعتماد الرقم الرسمي.</p>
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
                تواصلوا عبر واتساب
              </a>
            ) : (
              <button
                type="button"
                className="btn btn--gold"
                onClick={() =>
                  notify("رقم واتساب غير مضاف إلى الإعدادات بعد. أضفوه في src/data/site.js.")
                }
              >
                <WhatsAppIcon size={19} />
                تواصلوا عبر واتساب
              </button>
            )}
            <a className="btn btn--outline" href="#products">
              اكتشفوا مجموعتنا
              <ArrowLeft size={16} strokeWidth={1.8} aria-hidden="true" />
            </a>
          </div>
          <p className="contact__latin latin">Darna Concept — Art de vivre</p>
        </div>
      </div>
    </section>
  );
}
