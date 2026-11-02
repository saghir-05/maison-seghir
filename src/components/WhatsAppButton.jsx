import WhatsAppIcon from "./WhatsAppIcon";
import { getWhatsAppLink } from "../data/site";
import { useToast } from "./ToastContext";
import "./WhatsAppButton.css";

export default function WhatsAppButton() {
  const notify = useToast();
  const href = getWhatsAppLink();

  const content = (
    <>
      <span className="wa-btn__ring" aria-hidden="true" />
      <span className="wa-btn__glow" aria-hidden="true" />
      <WhatsAppIcon size={24} />
      <span className="sr-only">التواصل عبر واتساب</span>
    </>
  );

  return (
    <div className="wa-dock" role="complementary" aria-label="تواصل سريع">
      {href ? (
        <a
          className="wa-btn"
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="التواصل عبر واتساب"
        >
          {content}
        </a>
      ) : (
        <button
          type="button"
          className="wa-btn"
          aria-label="التواصل عبر واتساب — قيد الإعداد"
          onClick={() =>
            notify(
              "رقم واتساب دارنا كونسبت غير مضاف بعد إلى الإعدادات. أضفوه في src/data/site.js عند توفره.",
            )
          }
        >
          {content}
        </button>
      )}
    </div>
  );
}
