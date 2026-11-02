/**
 * DEMO CATALOGUE — not real inventory.
 *
 * Names, imagery and categories are placeholders pending the owner's approved
 * catalogue. `price` is deliberately null: no commercial figure is invented.
 * When real data is available, add `price` and `currency` (MAD) — the card
 * already renders a verified price when one exists.
 */
export const products = [
  {
    id: "ceramic-set",
    name: "طقم أطباق وأكواب سيراميك",
    category: "فنون المائدة",
    image: "/images/product-ceramic-set.webp",
    alt: "أكواب وأطباق سيراميك بدرجات محايدة",
    price: null,
    currency: "MAD",
    isDemo: true,
  },
  {
    id: "vase",
    name: "مزهرية فخارية مصنوعة يدوياً",
    category: "الديكور",
    image: "/images/product-vase.webp",
    alt: "مزهرية فخارية بنية على طاولة",
    price: null,
    currency: "MAD",
    isDemo: true,
  },
  {
    id: "serving-bowls",
    name: "أطباق تقديم بيضاء",
    category: "فنون المائدة",
    image: "/images/product-bowls.webp",
    alt: "أطباق سيراميك بيضاء دائرية",
    price: null,
    currency: "MAD",
    isDemo: true,
  },
  {
    id: "tray",
    name: "صينية تقديم مزخرفة",
    category: "الديكور",
    image: "/images/product-tray.webp",
    alt: "صينية معدنية تحمل أطباقاً بيضاء وذهبية",
    price: null,
    currency: "MAD",
    isDemo: true,
  },
  {
    id: "lantern",
    name: "فانوس نحاسي",
    category: "الديكور",
    image: "/images/product-lantern.webp",
    alt: "فانوس معدني مزخرف في تجويف جداري دافئ",
    price: null,
    currency: "MAD",
    isDemo: true,
  },
  {
    id: "wooden-tools",
    name: "أدوات تقديم من الخشب",
    category: "أدوات المطبخ",
    image: "/images/product-wooden.webp",
    alt: "أوعية وأدوات تقديم خشبية متراصة",
    price: null,
    currency: "MAD",
    isDemo: true,
  },
  {
    id: "glassware",
    name: "كؤوس زجاجية للمائدة",
    category: "فنون المائدة",
    image: "/images/product-glasses.webp",
    alt: "كؤوس زجاجية على طاولة داكنة",
    price: null,
    currency: "MAD",
    isDemo: true,
  },
  {
    id: "mug",
    name: "كوب سيراميك حرفي",
    category: "فنون المائدة",
    image: "/images/product-mug.webp",
    alt: "كوب سيراميك أبيض على صينية خشبية",
    price: null,
    currency: "MAD",
    isDemo: true,
  },
];

export function formatProductPrice(product) {
  if (product.price == null) return null;
  return new Intl.NumberFormat("ar-MA", {
    style: "currency",
    currency: product.currency || "MAD",
    maximumFractionDigits: 0,
  }).format(product.price);
}
