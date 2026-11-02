/**
 * Promotional banners.
 *
 * Content is intentionally generic: no discounts, stock levels, deadlines or
 * business claims. Each entry mirrors the shape a Laravel API would return,
 * so this array can later be replaced by a fetch without touching the UI.
 */
export const promotions = [
  {
    id: "decor",
    eyebrow: "الديكور",
    title: "دفءٌ يبدأ من التفاصيل.",
    description:
      "قطع ديكور مختارة تضيف عمقاً وهدوءاً إلى مساحاتكم، بلمسات من الحرفة المغربية وهدوء التصميم المعاصر.",
    image: "/images/promo-decor.webp",
    alt: "صالون بلمسات ديكور هادئة وأرائك بلون البيج",
    cta: { label: "اكتشفوا عالم الديكور", href: "#categories" },
  },
  {
    id: "tableware",
    eyebrow: "فنون المائدة",
    title: "حين تصبح المائدة حكاية.",
    description:
      "أطباق وأدوات تقديم تحتفي بجمال الضيافة: ألوان هادئة، ملمس طبيعي، وتفاصيل تُروى على كل طاولة.",
    image: "/images/promo-table.webp",
    alt: "طاولة طعام في ضوء الشمس مع أطباق وكؤوس زجاجية",
    cta: { label: "اكتشفوا فنون المائدة", href: "#products" },
  },
  {
    id: "kitchen",
    eyebrow: "المطبخ والمنزل",
    title: "لمسات عملية، بجمال هادئ.",
    description:
      "أدوات مدروسة للمطبخ والتخزين، تجمع بين الوظيفة والأناقة لتمنح روتينكم اليومي إيقاعاً أجمل.",
    image: "/images/promo-kitchen.webp",
    alt: "مطبخ عصري بألوان دافئة وخزائن خشبية فاتحة",
    cta: { label: "استكشفوا المجموعة", href: "#products" },
  },
];
