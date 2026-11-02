/**
 * DEMO CATALOGUE — fictional products for the Maison Seghir concept.
 *
 * Names, imagery and categories are placeholders. `price` is deliberately
 * null: no commercial figure is invented. When real data exists, add `price`
 * and `currency` (MAD) — the card already renders a verified price.
 *
 * Localised fields use the same { ar, fr, en, es } shape a future API can
 * return. `categoryId` points at src/data/categories.js.
 */
export const products = [
  {
    id: "ceramic-set",
    name: {
      ar: "طقم أطباق وأكواب سيراميك",
      fr: "Service d'assiettes et tasses en céramique",
      en: "Ceramic plates and cups set",
      es: "Juego de platos y tazas de cerámica",
    },
    categoryId: "tableware",
    image: "/images/product-ceramic-set.webp",
    alt: {
      ar: "أكواب وأطباق سيراميك بدرجات محايدة",
      fr: "Tasses et assiettes en céramique aux tons neutres",
      en: "Ceramic cups and plates in neutral tones",
      es: "Tazas y platos de cerámica en tonos neutros",
    },
    price: null,
    currency: "MAD",
    isDemo: true,
  },
  {
    id: "vase",
    name: {
      ar: "مزهرية فخارية مصنوعة يدوياً",
      fr: "Vase en terre cuite fait main",
      en: "Handmade terracotta vase",
      es: "Jarrón de terracota hecho a mano",
    },
    categoryId: "decor",
    image: "/images/product-vase.webp",
    alt: {
      ar: "مزهرية فخارية بنية على طاولة",
      fr: "Vase en terre cuite brune sur une table",
      en: "Brown terracotta vase on a table",
      es: "Jarrón de terracota marrón sobre una mesa",
    },
    price: null,
    currency: "MAD",
    isDemo: true,
  },
  {
    id: "serving-bowls",
    name: {
      ar: "أطباق تقديم بيضاء",
      fr: "Bols de service blancs",
      en: "White serving bowls",
      es: "Cuencos de servir blancos",
    },
    categoryId: "tableware",
    image: "/images/product-bowls.webp",
    alt: {
      ar: "أطباق سيراميك بيضاء دائرية",
      fr: "Bols en céramique blanche",
      en: "Round white ceramic bowls",
      es: "Cuencos redondos de cerámica blanca",
    },
    price: null,
    currency: "MAD",
    isDemo: true,
  },
  {
    id: "tray",
    name: {
      ar: "صينية تقديم مزخرفة",
      fr: "Plateau de service décoratif",
      en: "Decorative serving tray",
      es: "Bandeja de servir decorativa",
    },
    categoryId: "decor",
    image: "/images/product-tray.webp",
    alt: {
      ar: "صينية معدنية تحمل أطباقاً بيضاء وذهبية",
      fr: "Plateau métallique avec assiettes blanches et dorées",
      en: "Metal tray holding white and gold plates",
      es: "Bandeja metálica con platos blancos y dorados",
    },
    price: null,
    currency: "MAD",
    isDemo: true,
  },
  {
    id: "lantern",
    name: {
      ar: "فانوس نحاسي",
      fr: "Lanterne en laiton",
      en: "Brass lantern",
      es: "Farol de latón",
    },
    categoryId: "decor",
    image: "/images/product-lantern.webp",
    alt: {
      ar: "فانوس معدني مزخرف في تجويف جداري دافئ",
      fr: "Lanterne en métal ouvragé dans une niche chaleureuse",
      en: "Ornate metal lantern in a warm wall niche",
      es: "Farol de metal ornamentado en un nicho cálido",
    },
    price: null,
    currency: "MAD",
    isDemo: true,
  },
  {
    id: "wooden-tools",
    name: {
      ar: "أدوات تقديم من الخشب",
      fr: "Ustensiles de service en bois",
      en: "Wooden serving tools",
      es: "Utensilios de servir de madera",
    },
    categoryId: "kitchen-tools",
    image: "/images/product-wooden.webp",
    alt: {
      ar: "أوعية وأدوات تقديم خشبية متراصة",
      fr: "Ustensiles et bols de service en bois empilés",
      en: "Wooden serving bowls and tools stacked together",
      es: "Cuencos y utensilios de servir de madera apilados",
    },
    price: null,
    currency: "MAD",
    isDemo: true,
  },
  {
    id: "glassware",
    name: {
      ar: "كؤوس زجاجية للمائدة",
      fr: "Verres de table en verre",
      en: "Glass tableware",
      es: "Vasos de cristal para la mesa",
    },
    categoryId: "tableware",
    image: "/images/product-glasses.webp",
    alt: {
      ar: "كؤوس زجاجية على طاولة داكنة",
      fr: "Verres en verre sur une table sombre",
      en: "Glass tumblers on a dark table",
      es: "Vasos de cristal sobre una mesa oscura",
    },
    price: null,
    currency: "MAD",
    isDemo: true,
  },
  {
    id: "mug",
    name: {
      ar: "كوب سيراميك حرفي",
      fr: "Mug en céramique artisanale",
      en: "Artisan ceramic mug",
      es: "Taza de cerámica artesanal",
    },
    categoryId: "tableware",
    image: "/images/product-mug.webp",
    alt: {
      ar: "كوب سيراميك أبيض على صينية خشبية",
      fr: "Mug en céramique blanche sur un plateau en bois",
      en: "White ceramic mug on a wooden tray",
      es: "Taza de cerámica blanca sobre una bandeja de madera",
    },
    price: null,
    currency: "MAD",
    isDemo: true,
  },
];

const PRICE_LOCALES = {
  ar: "ar-MA",
  fr: "fr-MA",
  en: "en-MA",
  es: "es-ES",
};

export function formatProductPrice(product, language = "ar") {
  if (product.price == null) return null;
  return new Intl.NumberFormat(PRICE_LOCALES[language] ?? PRICE_LOCALES.ar, {
    style: "currency",
    currency: product.currency || "MAD",
    maximumFractionDigits: 0,
  }).format(product.price);
}
