/**
 * Central brand & contact configuration.
 *
 * ⚠️ PLACEHOLDERS
 * No verified phone number, e-mail, address or social profile has been
 * supplied for this prototype. Leave the fields empty until they are
 * confirmed — the UI will show a discreet "coming soon" state instead of
 * inventing information.
 *
 * WhatsApp format: full international number, digits only.
 * Example for Morocco: "212612345678" (no +, no spaces).
 */
export const siteConfig = {
  brand: {
    nameAr: "دارنا كونسبت",
    nameLatin: "Darna Concept",
    tagline: "للبيت روح، وللجمال حكاية.",
    /** Replace with "/images/logo.svg" once the official logo is supplied. */
    logoUrl: null,
  },

  contact: {
    whatsapp: "",
    phone: "",
    email: "",
    address: "",
    instagram: "",
    facebook: "",
  },

  whatsappMessage:
    "السلام عليكم، تواصلت معكم عبر موقع دارنا كونسبت وأرغب في الاستفسار عن المجموعة.",

  demo: {
    enabled: true,
    label: "نموذج تجريبي",
    note: "نسخة تجريبية — الصور والأسماء والأسعار لأغراض العرض فقط، وستُستبدل بالمحتوى الرسمي قبل الإطلاق.",
  },

  nav: [
    { id: "home", label: "الرئيسية", href: "#home" },
    { id: "products", label: "مجموعتنا", href: "#products" },
    { id: "about", label: "من نحن", href: "#about" },
    { id: "contact", label: "تواصل معنا", href: "#contact" },
  ],
};

/** Helper: build a wa.me deep link, or null when no number is configured. */
export function getWhatsAppLink() {
  const digits = siteConfig.contact.whatsapp.replace(/\D/g, "");
  if (!digits) return null;
  return `https://wa.me/${digits}?text=${encodeURIComponent(siteConfig.whatsappMessage)}`;
}

export function getSocialLink(key) {
  const value = siteConfig.contact[key];
  return value ? value : null;
}
