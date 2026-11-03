/**
 * Category taxonomy for the Maison Seghir concept catalogue.
 *
 * Every text field is an object keyed by locale so a future Laravel API can
 * return the same shape. The decorative `latin` label is localised too.
 *
 * `slug` is the public URL segment (`/:lang/category/:slug`). It mirrors `id`
 * for now, but keeping it explicit means the API can change one without
 * breaking the other.
 */
export const categories = [
  {
    id: "decor",
    slug: "decor",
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
    description: {
      ar: "قطع تُضيف عمقاً وهدوءاً إلى المساحات، بلمسات من الحرفة المغربية ودفء التصميم المعاصر.",
      fr: "Des pièces qui apportent profondeur et sérénité aux espaces, entre savoir-faire marocain et chaleur du design contemporain.",
      en: "Pieces that bring depth and calm to a space, blending Moroccan craft with the warmth of contemporary design.",
      es: "Piezas que aportan profundidad y serenidad a los espacios, entre la artesanía marroquí y la calidez del diseño contemporáneo.",
    },
    image: "/images/category-decor.webp",
    alt: {
      ar: "وحدة جدارية خشبية فاتحة مع رفوف وأبواب",
      fr: "Meuble mural en bois clair avec étagères et portes",
      en: "Light wooden wall unit with shelves and doors",
      es: "Mueble de pared de madera clara con estantes y puertas",
    },
    href: "/category/decor",
  },
  {
    id: "tableware",
    slug: "tableware",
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
    description: {
      ar: "أطباق وأدوات تقديم تحتفي بجمال الضيافة: ألوان هادئة، ملمس طبيعي، وتفاصيل تُروى على كل طاولة.",
      fr: "Assiettes et pièces de service qui célèbrent l'art de recevoir : teintes douces, matières naturelles et détails à raconter.",
      en: "Plates and serving pieces that celebrate the art of hosting: soft tones, natural textures and details worth sharing.",
      es: "Platos y piezas de servir que celebran el arte de recibir: tonos suaves, texturas naturales y detalles que contar.",
    },
    image: "/images/category-table.webp",
    alt: {
      ar: "طبق أبيض بسيط على خلفية دافئة",
      fr: "Assiette blanche épurée sur un fond chaleureux",
      en: "Simple white plate on a warm background",
      es: "Plato blanco sencillo sobre un fondo cálido",
    },
    href: "/category/tableware",
  },
  {
    id: "kitchen-tools",
    slug: "kitchen-tools",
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
    description: {
      ar: "أدوات مدروسة للمطبخ تجمع بين الوظيفة والأناقة، لتمنح روتينكم اليومي إيقاعاً أجمل.",
      fr: "Des ustensiles pensés pour la cuisine, qui allient fonction et élégance pour un quotidien plus doux.",
      en: "Considered kitchen tools that combine function and elegance for a gentler everyday rhythm.",
      es: "Utensilios pensados para la cocina que combinan función y elegancia para un día a día más amable.",
    },
    image: "/images/category-kitchen-tools.webp",
    alt: {
      ar: "غلاية نحاسية ولوح تقطيع خشبي معلقان على الحائط",
      fr: "Bouilloire en laiton et planche à découper en bois suspendues au mur",
      en: "Brass kettle and wooden cutting board hanging on a wall",
      es: "Tetera de latón y tabla de cortar de madera colgadas en la pared",
    },
    href: "/category/kitchen-tools",
  },
  {
    id: "appliances",
    slug: "appliances",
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
    description: {
      ar: "أجهزة منزلية مختارة بعناية، تحافظ على هدوء المطبخ وتضيف لمسة عملية وأنيقة.",
      fr: "Des appareils choisis avec soin pour préserver le calme de la cuisine et apporter une touche pratique et élégante.",
      en: "Carefully selected home appliances that keep the kitchen calm while adding a practical, elegant touch.",
      es: "Electrodomésticos elegidos con cuidado que mantienen la calma en la cocina y aportan un toque práctico y elegante.",
    },
    image: "/images/category-appliances.webp",
    alt: {
      ar: "سطح مطبخ مع أدوات طهي وموقد",
      fr: "Plan de travail avec ustensiles de cuisson et plaque",
      en: "Kitchen counter with cookware and a hob",
      es: "Encimera con utensilios de cocina y fogones",
    },
    href: "/category/appliances",
  },
  {
    id: "storage",
    slug: "storage",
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
    description: {
      ar: "حلول تخزين وتنظيم تحوّل الفوضى اليومية إلى مساحات مرتبة وهادئة.",
      fr: "Des solutions de rangement et d'organisation qui transforment le quotidien en espaces ordonnés et sereins.",
      en: "Storage and organisation solutions that turn everyday clutter into calm, considered spaces.",
      es: "Soluciones de almacenaje y organización que convierten el desorden cotidiano en espacios ordenados y serenos.",
    },
    image: "/images/category-storage.webp",
    alt: {
      ar: "مخزن عصري برفوف مفتوحة وخزائن مرتبة",
      fr: "Rangement contemporain avec étagères ouvertes et placards ordonnés",
      en: "Contemporary storage with open shelves and tidy cupboards",
      es: "Almacenaje contemporáneo con estantes abiertos y armarios ordenados",
    },
    href: "/category/storage",
  },
  {
    id: "essentials",
    slug: "essentials",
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
    description: {
      ar: "مستلزمات يومية صغيرة تصنع الفرق: تفاصيل دافئة، مواد طبيعية، وحضور هادئ.",
      fr: "Des essentiels du quotidien qui font la différence : détails chaleureux, matières naturelles et présence discrète.",
      en: "Small everyday essentials that make a difference: warm details, natural materials and a quiet presence.",
      es: "Pequeños esenciales del día a día que marcan la diferencia: detalles cálidos, materiales naturales y una presencia serena.",
    },
    image: "/images/category-essentials.webp",
    alt: {
      ar: "صينية خشبية تحمل مرطبانات وزهوراً مجففة",
      fr: "Plateau en bois avec bocaux et fleurs séchées",
      en: "Wooden tray with jars and dried flowers",
      es: "Bandeja de madera con tarros y flores secas",
    },
    href: "/category/essentials",
  },
];

/** Resolve a category by id (used by product cards and product details). */
export function getCategoryById(id) {
  return categories.find((category) => category.id === id) ?? null;
}

/** Resolve a category by public URL slug. */
export function getCategoryBySlug(slug) {
  return categories.find((category) => category.slug === slug) ?? null;
}
