/**
 * Central brand & contact configuration for Maison Seghir.
 *
 * Maison Seghir is a fictional concept brand created as an independent
 * portfolio project. No real store, product catalogue or contact detail is
 * represented here.
 *
 * Contact fields stay empty until verified details exist — the interface shows
 * a discreet "coming soon" state instead of inventing information.
 *
 * WhatsApp format: full international number, digits only.
 * Example for Morocco: "212612345678" (no +, no spaces).
 */
export const siteConfig = {
  brand: {
    nameAr: "ميزون صغير",
    nameLatin: "Maison Seghir",
    /** Replace with "/images/logo.svg" when a final logo is designed. */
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

  /** Pre-filled WhatsApp messages, one per interface language. */
  whatsappMessages: {
    ar: "السلام عليكم، تواصلت معكم عبر موقع ميزون صغير وأرغب في الاستفسار عن المجموعة.",
    fr: "Bonjour, je vous contacte via le site Maison Seghir et je souhaite en savoir plus sur la collection.",
    en: "Hello, I'm contacting you through the Maison Seghir website and would like to know more about the collection.",
    es: "Hola, le escribo a través del sitio de Maison Seghir y me gustaría saber más sobre la colección.",
  },

  nav: [
    { id: "home", href: "#home", labelKey: "nav.home" },
    { id: "products", href: "#products", labelKey: "nav.products" },
    { id: "about", href: "#about", labelKey: "nav.about" },
    { id: "contact", href: "#contact", labelKey: "nav.contact" },
  ],
};

/** Build a wa.me deep link, or null when no number is configured. */
export function getWhatsAppLink(language = "ar") {
  const digits = siteConfig.contact.whatsapp.replace(/\D/g, "");
  if (!digits) return null;

  const message =
    siteConfig.whatsappMessages[language] ?? siteConfig.whatsappMessages.ar;
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export function getSocialLink(key) {
  const value = siteConfig.contact[key];
  return value || null;
}

/** Brand name to use in document titles for the active interface language. */
export function getBrandName(language = "ar") {
  return language === "ar" ? siteConfig.brand.nameAr : siteConfig.brand.nameLatin;
}
