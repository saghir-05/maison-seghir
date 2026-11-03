/**
 * DEMO CATALOGUE — fictional products for the Maison Seghir concept.
 *
 * Names, imagery, descriptions and categories are placeholders. `price` is
 * deliberately null: no commercial figure is invented. When real data exists,
 * add `price` and `currency` (MAD) — the card already renders a verified price.
 *
 * Localised fields use the same { ar, fr, en, es } shape a future API can
 * return. `categoryId` points at src/data/categories.js, while `slug` is the
 * public URL segment (`/:lang/product/:slug`).
 */
export const products = [
  {
    id: "ceramic-set",
    slug: "ceramic-set",
    name: {
      ar: "طقم أطباق وأكواب سيراميك",
      fr: "Service d'assiettes et tasses en céramique",
      en: "Ceramic plates and cups set",
      es: "Juego de platos y tazas de cerámica",
    },
    description: {
      ar: "طقم من السيراميك بدرجات محايدة، يجمع بين دفء المائدة المغربية وهدوء التصميم المعاصر.",
      fr: "Un service en céramique aux tons neutres, entre la chaleur de la table marocaine et la sobriété du design contemporain.",
      en: "A ceramic set in neutral tones, blending the warmth of the Moroccan table with contemporary restraint.",
      es: "Un juego de cerámica en tonos neutros, entre la calidez de la mesa marroquí y la serenidad del diseño contemporáneo.",
    },
    materials: {
      ar: "سيراميك مطلي يدوياً",
      fr: "Céramique émaillée à la main",
      en: "Hand-glazed ceramic",
      es: "Cerámica esmaltada a mano",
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
    slug: "vase",
    name: {
      ar: "مزهرية فخارية مصنوعة يدوياً",
      fr: "Vase en terre cuite fait main",
      en: "Handmade terracotta vase",
      es: "Jarrón de terracota hecho a mano",
    },
    description: {
      ar: "مزهرية فخارية بلمسة حرفية، تحتفي بالملمس الطبيعي والظلال الدافئة.",
      fr: "Un vase en terre cuite à la finition artisanale, qui célèbre la matière naturelle et les ombres chaleureuses.",
      en: "A terracotta vase with an artisanal finish, celebrating natural texture and warm shadows.",
      es: "Un jarrón de terracota con acabado artesanal que celebra la textura natural y las sombras cálidas.",
    },
    materials: {
      ar: "فخار طبيعي",
      fr: "Terre cuite naturelle",
      en: "Natural terracotta",
      es: "Terracota natural",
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
    slug: "serving-bowls",
    name: {
      ar: "أطباق تقديم بيضاء",
      fr: "Bols de service blancs",
      en: "White serving bowls",
      es: "Cuencos de servir blancos",
    },
    description: {
      ar: "أطباق تقديم بيضاء بخطوط بسيطة، مصممة للمشاركة والضيافة اليومية.",
      fr: "Des bols de service blancs aux lignes simples, pensés pour le partage et l'hospitalité du quotidien.",
      en: "White serving bowls with simple lines, made for sharing and everyday hospitality.",
      es: "Cuencos de servir blancos de líneas sencillas, pensados para compartir y para la hospitalidad diaria.",
    },
    materials: {
      ar: "سيراميك أبيض",
      fr: "Céramique blanche",
      en: "White ceramic",
      es: "Cerámica blanca",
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
    slug: "tray",
    name: {
      ar: "صينية تقديم مزخرفة",
      fr: "Plateau de service décoratif",
      en: "Decorative serving tray",
      es: "Bandeja de servir decorativa",
    },
    description: {
      ar: "صينية تقديم مزخرفة تجمع بين المعدن الدافئ والتفاصيل اليدوية.",
      fr: "Un plateau de service décoratif qui marie le métal chaleureux aux détails faits main.",
      en: "A decorative serving tray that pairs warm metal with hand-finished details.",
      es: "Una bandeja de servir decorativa que combina el metal cálido con detalles hechos a mano.",
    },
    materials: {
      ar: "معدن مطلي",
      fr: "Métal laqué",
      en: "Lacquered metal",
      es: "Metal lacado",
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
    slug: "lantern",
    name: {
      ar: "فانوس نحاسي",
      fr: "Lanterne en laiton",
      en: "Brass lantern",
      es: "Farol de latón",
    },
    description: {
      ar: "فانوس نحاسي ينشر ضوءاً دافئاً ويضيف عمقاً إلى المساء.",
      fr: "Une lanterne en laiton qui diffuse une lumière chaude et donne de la profondeur aux soirées.",
      en: "A brass lantern that casts a warm light and adds depth to the evening.",
      es: "Un farol de latón que difunde una luz cálida y aporta profundidad a las noches.",
    },
    materials: {
      ar: "نحاس",
      fr: "Laiton",
      en: "Brass",
      es: "Latón",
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
    slug: "wooden-tools",
    name: {
      ar: "أدوات تقديم من الخشب",
      fr: "Ustensiles de service en bois",
      en: "Wooden serving tools",
      es: "Utensilios de servir de madera",
    },
    description: {
      ar: "أدوات تقديم من الخشب الطبيعي، خفيفة ودافئة على المائدة.",
      fr: "Des ustensiles de service en bois naturel, légers et chaleureux sur la table.",
      en: "Serving tools in natural wood, light and warm on the table.",
      es: "Utensilios de servir de madera natural, ligeros y cálidos en la mesa.",
    },
    materials: {
      ar: "خشب طبيعي",
      fr: "Bois naturel",
      en: "Natural wood",
      es: "Madera natural",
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
    slug: "glassware",
    name: {
      ar: "كؤوس زجاجية للمائدة",
      fr: "Verres de table en verre",
      en: "Glass tableware",
      es: "Vasos de cristal para la mesa",
    },
    description: {
      ar: "كؤوس زجاجية شفافة بخطوط هادئة، تبرز جمال المائدة دون ضجيج.",
      fr: "Des verres transparents aux lignes apaisées, qui révèlent la beauté de la table sans bruit.",
      en: "Clear glass tumblers with quiet lines that reveal the beauty of the table without noise.",
      es: "Vasos transparentes de líneas serenas que revelan la belleza de la mesa sin ruido.",
    },
    materials: {
      ar: "زجاج",
      fr: "Verre",
      en: "Glass",
      es: "Cristal",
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
    slug: "mug",
    name: {
      ar: "كوب سيراميك حرفي",
      fr: "Mug en céramique artisanale",
      en: "Artisan ceramic mug",
      es: "Taza de cerámica artesanal",
    },
    description: {
      ar: "كوب سيراميك حرفي بحجم مريح، يرافق لحظات القهوة والشاي.",
      fr: "Un mug en céramique artisanale au format confortable, pour accompagner café et thé.",
      en: "An artisan ceramic mug in a comfortable size, made for coffee and tea moments.",
      es: "Una taza de cerámica artesanal de tamaño cómodo, para acompañar el café y el té.",
    },
    materials: {
      ar: "سيراميك حرفي",
      fr: "Céramique artisanale",
      en: "Artisan ceramic",
      es: "Cerámica artesanal",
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

/** Resolve a product by public URL slug. */
export function getProductBySlug(slug) {
  return products.find((product) => product.slug === slug) ?? null;
}

/** All products belonging to one category, in catalogue order. */
export function getProductsByCategory(categoryId) {
  return products.filter((product) => product.categoryId === categoryId);
}

/** Same-category products first, then other pieces, capped for the detail page. */
export function getRelatedProducts(product, limit = 3) {
  if (!product) return [];
  const sameCategory = products.filter(
    (item) => item.categoryId === product.categoryId && item.id !== product.id,
  );
  const others = products.filter(
    (item) => item.categoryId !== product.categoryId && item.id !== product.id,
  );
  return [...sameCategory, ...others].slice(0, limit);
}
