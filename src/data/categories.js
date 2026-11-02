/**
 * Category taxonomy for the Maison Seghir concept catalogue.
 *
 * Every text field is an object keyed by locale so a future Laravel API can
 * return the same shape. The decorative `latin` label is localised too.
 */
export const categories = [
  {
    id: "decor",
    name: {
      ar: "الديكور",
      fr: "Décoration",
      en: "Décor",
      es: "Decoración",
    },
    latin: {
      ar: "Décor",
      fr: "Décor",
      en: "Décor",
      es: "Decoración",
    },
    image: "/images/category-decor.webp",
    alt: {
      ar: "وحدة جدارية خشبية فاتحة مع رفوف وأبواب",
      fr: "Meuble mural en bois clair avec étagères et portes",
      en: "Light wooden wall unit with shelves and doors",
      es: "Mueble de pared de madera clara con estantes y puertas",
    },
    href: "#products",
  },
  {
    id: "tableware",
    name: {
      ar: "فنون المائدة",
      fr: "Arts de la table",
      en: "Tableware",
      es: "Arte de la mesa",
    },
    latin: {
      ar: "Art de la table",
      fr: "Art de la table",
      en: "Table art",
      es: "Arte de la mesa",
    },
    image: "/images/category-table.webp",
    alt: {
      ar: "طبق أبيض بسيط على خلفية دافئة",
      fr: "Assiette blanche épurée sur un fond chaleureux",
      en: "Simple white plate on a warm background",
      es: "Plato blanco sencillo sobre un fondo cálido",
    },
    href: "#products",
  },
  {
    id: "kitchen-tools",
    name: {
      ar: "أدوات المطبخ",
      fr: "Ustensiles de cuisine",
      en: "Kitchen tools",
      es: "Utensilios de cocina",
    },
    latin: {
      ar: "Cuisine",
      fr: "Cuisine",
      en: "Kitchen",
      es: "Cocina",
    },
    image: "/images/category-kitchen-tools.webp",
    alt: {
      ar: "غلاية نحاسية ولوح تقطيع خشبي معلقان على الحائط",
      fr: "Bouilloire en laiton et planche à découper en bois suspendues au mur",
      en: "Brass kettle and wooden cutting board hanging on a wall",
      es: "Tetera de latón y tabla de cortar de madera colgadas en la pared",
    },
    href: "#products",
  },
  {
    id: "appliances",
    name: {
      ar: "الأجهزة المنزلية",
      fr: "Électroménager",
      en: "Home appliances",
      es: "Electrodomésticos",
    },
    latin: {
      ar: "Électroménager",
      fr: "Électroménager",
      en: "Appliances",
      es: "Electrodomésticos",
    },
    image: "/images/category-appliances.webp",
    alt: {
      ar: "سطح مطبخ مع أدوات طهي وموقد",
      fr: "Plan de travail avec ustensiles de cuisson et plaque",
      en: "Kitchen counter with cookware and a hob",
      es: "Encimera con utensilios de cocina y fogones",
    },
    href: "#products",
  },
  {
    id: "storage",
    name: {
      ar: "التخزين والتنظيم",
      fr: "Rangement & organisation",
      en: "Storage & organisation",
      es: "Almacenaje y organización",
    },
    latin: {
      ar: "Rangement",
      fr: "Rangement",
      en: "Storage",
      es: "Almacenaje",
    },
    image: "/images/category-storage.webp",
    alt: {
      ar: "مخزن عصري برفوف مفتوحة وخزائن مرتبة",
      fr: "Rangement contemporain avec étagères ouvertes et placards ordonnés",
      en: "Contemporary storage with open shelves and tidy cupboards",
      es: "Almacenaje contemporáneo con estantes abiertos y armarios ordenados",
    },
    href: "#products",
  },
  {
    id: "essentials",
    name: {
      ar: "مستلزمات المنزل",
      fr: "Essentiels maison",
      en: "Home essentials",
      es: "Esenciales del hogar",
    },
    latin: {
      ar: "Maison",
      fr: "Maison",
      en: "Home",
      es: "Hogar",
    },
    image: "/images/category-essentials.webp",
    alt: {
      ar: "صينية خشبية تحمل مرطبانات وزهوراً مجففة",
      fr: "Plateau en bois avec bocaux et fleurs séchées",
      en: "Wooden tray with jars and dried flowers",
      es: "Bandeja de madera con tarros y flores secas",
    },
    href: "#products",
  },
];

/** Resolve a category by id (used by product cards). */
export function getCategoryById(id) {
  return categories.find((category) => category.id === id) ?? null;
}
