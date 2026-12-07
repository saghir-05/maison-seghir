<?php

namespace Database\Seeders;

use App\Models\Category;
use App\Models\Product;
use Illuminate\Database\Seeder;

class CatalogSeeder extends Seeder
{
    public function run(): void
    {
        $categories = [
            [
                'slug' => 'decor',
                'name' => ['ar' => 'الديكور', 'fr' => 'Décoration', 'en' => 'Décor', 'es' => 'Decoración'],
                'latin' => ['ar' => 'Décor', 'fr' => 'Décor', 'en' => 'Décor', 'es' => 'Decoración'],
                'description' => [
                    'ar' => 'قطع تُضيف عمقاً وهدوءاً إلى المساحات، بلمسات من الحرفة المغربية ودفء التصميم المعاصر.',
                    'fr' => 'Des pièces qui apportent profondeur et sérénité aux espaces, entre savoir-faire marocain et chaleur du design contemporain.',
                    'en' => 'Pieces that bring depth and calm to a space, blending Moroccan craft with the warmth of contemporary design.',
                    'es' => 'Piezas que aportan profundidad y serenidad a los espacios, entre la artesanía marroquí y la calidez del diseño contemporáneo.',
                ],
                'image' => '/images/category-decor.webp',
                'alt' => [
                    'ar' => 'وحدة جدارية خشبية فاتحة مع رفوف وأبواب',
                    'fr' => 'Meuble mural en bois clair avec étagères et portes',
                    'en' => 'Light wooden wall unit with shelves and doors',
                    'es' => 'Mueble de pared de madera clara con estantes y puertas',
                ],
                'sort_order' => 1,
                'is_active' => true,
            ],
            [
                'slug' => 'tableware',
                'name' => ['ar' => 'فنون المائدة', 'fr' => 'Arts de la table', 'en' => 'Tableware', 'es' => 'Arte de la mesa'],
                'latin' => ['ar' => 'Art de la table', 'fr' => 'Art de la table', 'en' => 'Table art', 'es' => 'Arte de la mesa'],
                'description' => [
                    'ar' => 'أطباق وأدوات تقديم تحتفي بجمال الضيافة: ألوان هادئة، ملمس طبيعي، وتفاصيل تُروى على كل طاولة.',
                    'fr' => "Assiettes et pièces de service qui célèbrent l'art de recevoir : teintes douces, matières naturelles et détails à raconter.",
                    'en' => 'Plates and serving pieces that celebrate the art of hosting: soft tones, natural textures and details worth sharing.',
                    'es' => 'Platos y piezas de servir que celebran el arte de recibir: tonos suaves, texturas naturales y detalles que contar.',
                ],
                'image' => '/images/category-table.webp',
                'alt' => [
                    'ar' => 'طبق أبيض بسيط على خلفية دافئة',
                    'fr' => 'Assiette blanche épurée sur un fond chaleureux',
                    'en' => 'Simple white plate on a warm background',
                    'es' => 'Plato blanco sencillo sobre un fondo cálido',
                ],
                'sort_order' => 2,
                'is_active' => true,
            ],
            [
                'slug' => 'kitchen-tools',
                'name' => ['ar' => 'أدوات المطبخ', 'fr' => 'Ustensiles de cuisine', 'en' => 'Kitchen tools', 'es' => 'Utensilios de cocina'],
                'latin' => ['ar' => 'Cuisine', 'fr' => 'Cuisine', 'en' => 'Kitchen', 'es' => 'Cocina'],
                'description' => [
                    'ar' => 'أدوات مدروسة للمطبخ تجمع بين الوظيفة والأناقة، لتمنح روتينكم اليومي إيقاعاً أجمل.',
                    'fr' => "Des ustensiles pensés pour la cuisine, qui allient fonction et élégance pour un quotidien plus doux.",
                    'en' => 'Considered kitchen tools that combine function and elegance for a gentler everyday rhythm.',
                    'es' => 'Utensilios pensados para la cocina que combinan función y elegancia para un día a día más amable.',
                ],
                'image' => '/images/category-kitchen-tools.webp',
                'alt' => [
                    'ar' => 'غلاية نحاسية ولوح تقطيع خشبي معلقان على الحائط',
                    'fr' => 'Bouilloire en laiton et planche à découper en bois suspendues au mur',
                    'en' => 'Brass kettle and wooden cutting board hanging on a wall',
                    'es' => 'Tetera de latón y tabla de cortar de madera colgadas en la pared',
                ],
                'sort_order' => 3,
                'is_active' => true,
            ],
            [
                'slug' => 'appliances',
                'name' => ['ar' => 'الأجهزة المنزلية', 'fr' => 'Électroménager', 'en' => 'Home appliances', 'es' => 'Electrodomésticos'],
                'latin' => ['ar' => 'Électroménager', 'fr' => 'Électroménager', 'en' => 'Appliances', 'es' => 'Electrodomésticos'],
                'description' => [
                    'ar' => 'أجهزة منزلية مختارة بعناية، تحافظ على هدوء المطبخ وتضيف لمسة عملية وأنيقة.',
                    'fr' => "Des appareils choisis avec soin pour préserver le calme de la cuisine et apporter une touche pratique et élégante.",
                    'en' => 'Carefully selected home appliances that keep the kitchen calm while adding a practical, elegant touch.',
                    'es' => 'Electrodomésticos elegidos con cuidado que mantienen la calma en la cocina y aportan un toque práctico y elegante.',
                ],
                'image' => '/images/category-appliances.webp',
                'alt' => [
                    'ar' => 'سطح مطبخ مع أدوات طهي وموقد',
                    'fr' => 'Plan de travail avec ustensiles de cuisson et plaque',
                    'en' => 'Kitchen counter with cookware and a hob',
                    'es' => 'Encimera con utensilios de cocina y fogones',
                ],
                'sort_order' => 4,
                'is_active' => true,
            ],
            [
                'slug' => 'storage',
                'name' => ['ar' => 'التخزين والتنظيم', 'fr' => "Rangement & organisation", 'en' => 'Storage & organisation', 'es' => 'Almacenaje y organización'],
                'latin' => ['ar' => 'Rangement', 'fr' => 'Rangement', 'en' => 'Storage', 'es' => 'Almacenaje'],
                'description' => [
                    'ar' => 'حلول تخزين وتنظيم تحوّل الفوضى اليومية إلى مساحات مرتبة وهادئة.',
                    'fr' => "Des solutions de rangement et d'organisation qui transforment le quotidien en espaces ordonnés et sereins.",
                    'en' => 'Storage and organisation solutions that turn everyday clutter into calm, considered spaces.',
                    'es' => 'Soluciones de almacenaje y organización que convierten el desorden cotidiano en espacios ordenados y serenos.',
                ],
                'image' => '/images/category-storage.webp',
                'alt' => [
                    'ar' => 'مخزن عصري برفوف مفتوحة وخزائن مرتبة',
                    'fr' => 'Rangement contemporain avec étagères ouvertes et placards ordonnés',
                    'en' => 'Contemporary storage with open shelves and tidy cupboards',
                    'es' => 'Almacenaje contemporáneo con estantes abiertos y armarios ordenados',
                ],
                'sort_order' => 5,
                'is_active' => true,
            ],
            [
                'slug' => 'essentials',
                'name' => ['ar' => 'مستلزمات المنزل', 'fr' => 'Essentiels maison', 'en' => 'Home essentials', 'es' => 'Esenciales del hogar'],
                'latin' => ['ar' => 'Maison', 'fr' => 'Maison', 'en' => 'Home', 'es' => 'Hogar'],
                'description' => [
                    'ar' => 'مستلزمات يومية صغيرة تصنع الفرق: تفاصيل دافئة، مواد طبيعية، وحضور هادئ.',
                    'fr' => 'Des essentiels du quotidien qui font la différence : détails chaleureux, matières naturelles et présence discrète.',
                    'en' => 'Small everyday essentials that make a difference: warm details, natural materials and a quiet presence.',
                    'es' => 'Pequeños esenciales del día a día que marcan la diferencia: detalles cálidos, materiales naturales y una presencia serena.',
                ],
                'image' => '/images/category-essentials.webp',
                'alt' => [
                    'ar' => 'صينية خشبية تحمل مرطبانات وزهوراً مجففة',
                    'fr' => 'Plateau en bois avec bocaux et fleurs séchées',
                    'en' => 'Wooden tray with jars and dried flowers',
                    'es' => 'Bandeja de madera con tarros y flores secas',
                ],
                'sort_order' => 6,
                'is_active' => true,
            ],
        ];

        $categoryIds = [];
        foreach ($categories as $category) {
            $model = Category::query()->updateOrCreate(['slug' => $category['slug']], $category);
            $categoryIds[$category['slug']] = $model->id;
        }

        $products = [
            [
                'category_slug' => 'tableware',
                'slug' => 'ceramic-set',
                'name' => ['ar' => 'طقم أطباق وأكواب سيراميك', 'fr' => "Service d'assiettes et tasses en céramique", 'en' => 'Ceramic plates and cups set', 'es' => 'Juego de platos y tazas de cerámica'],
                'description' => [
                    'ar' => 'طقم من السيراميك بدرجات محايدة، يجمع بين دفء المائدة المغربية وهدوء التصميم المعاصر.',
                    'fr' => 'Un service en céramique aux tons neutres, entre la chaleur de la table marocaine et la sobriété du design contemporain.',
                    'en' => 'A ceramic set in neutral tones, blending the warmth of the Moroccan table with contemporary restraint.',
                    'es' => 'Un juego de cerámica en tonos neutros, entre la calidez de la mesa marroquí y la serenidad del diseño contemporáneo.',
                ],
                'materials' => ['ar' => 'سيراميك مطلي يدوياً', 'fr' => 'Céramique émaillée à la main', 'en' => 'Hand-glazed ceramic', 'es' => 'Cerámica esmaltada a mano'],
                'image' => '/images/product-ceramic-set.webp',
                'alt' => ['ar' => 'أكواب وأطباق سيراميك بدرجات محايدة', 'fr' => 'Tasses et assiettes en céramique aux tons neutres', 'en' => 'Ceramic cups and plates in neutral tones', 'es' => 'Tazas y platos de cerámica en tonos neutros'],
                'price' => null,
                'currency' => 'MAD',
                'is_demo' => true,
                'sort_order' => 1,
                'is_active' => true,
            ],
            [
                'category_slug' => 'decor',
                'slug' => 'vase',
                'name' => ['ar' => 'مزهرية فخارية مصنوعة يدوياً', 'fr' => 'Vase en terre cuite fait main', 'en' => 'Handmade terracotta vase', 'es' => 'Jarrón de terracota hecho a mano'],
                'description' => [
                    'ar' => 'مزهرية فخارية بلمسة حرفية، تحتفي بالملمس الطبيعي والظلال الدافئة.',
                    'fr' => 'Un vase en terre cuite à la finition artisanale, qui célèbre la matière naturelle et les ombres chaleureuses.',
                    'en' => 'A terracotta vase with an artisanal finish, celebrating natural texture and warm shadows.',
                    'es' => 'Un jarrón de terracota con acabado artesanal que celebra la textura natural y las sombras cálidas.',
                ],
                'materials' => ['ar' => 'فخار طبيعي', 'fr' => 'Terre cuite naturelle', 'en' => 'Natural terracotta', 'es' => 'Terracota natural'],
                'image' => '/images/product-vase.webp',
                'alt' => ['ar' => 'مزهرية فخارية بنية على طاولة', 'fr' => 'Vase en terre cuite brune sur une table', 'en' => 'Brown terracotta vase on a table', 'es' => 'Jarrón de terracota marrón sobre una mesa'],
                'price' => null,
                'currency' => 'MAD',
                'is_demo' => true,
                'sort_order' => 2,
                'is_active' => true,
            ],
            [
                'category_slug' => 'tableware',
                'slug' => 'serving-bowls',
                'name' => ['ar' => 'أطباق تقديم بيضاء', 'fr' => 'Bols de service blancs', 'en' => 'White serving bowls', 'es' => 'Cuencos de servir blancos'],
                'description' => [
                    'ar' => 'أطباق تقديم بيضاء بخطوط بسيطة، مصممة للمشاركة والضيافة اليومية.',
                    'fr' => "Des bols de service blancs aux lignes simples, pensés pour le partage et l'hospitalité du quotidien.",
                    'en' => 'White serving bowls with simple lines, made for sharing and everyday hospitality.',
                    'es' => 'Cuencos de servir blancos de líneas sencillas, pensados para compartir y para la hospitalidad diaria.',
                ],
                'materials' => ['ar' => 'سيراميك أبيض', 'fr' => 'Céramique blanche', 'en' => 'White ceramic', 'es' => 'Cerámica blanca'],
                'image' => '/images/product-bowls.webp',
                'alt' => ['ar' => 'أطباق سيراميك بيضاء دائرية', 'fr' => 'Bols en céramique blanche', 'en' => 'Round white ceramic bowls', 'es' => 'Cuencos redondos de cerámica blanca'],
                'price' => null,
                'currency' => 'MAD',
                'is_demo' => true,
                'sort_order' => 3,
                'is_active' => true,
            ],
            [
                'category_slug' => 'decor',
                'slug' => 'tray',
                'name' => ['ar' => 'صينية تقديم مزخرفة', 'fr' => 'Plateau de service décoratif', 'en' => 'Decorative serving tray', 'es' => 'Bandeja de servir decorativa'],
                'description' => [
                    'ar' => 'صينية تقديم مزخرفة تجمع بين المعدن الدافئ والتفاصيل اليدوية.',
                    'fr' => 'Un plateau de service décoratif qui marie le métal chaleureux aux détails faits main.',
                    'en' => 'A decorative serving tray that pairs warm metal with hand-finished details.',
                    'es' => 'Una bandeja de servir decorativa que combina el metal cálido con detalles hechos a mano.',
                ],
                'materials' => ['ar' => 'معدن مطلي', 'fr' => 'Métal laqué', 'en' => 'Lacquered metal', 'es' => 'Metal lacado'],
                'image' => '/images/product-tray.webp',
                'alt' => ['ar' => 'صينية معدنية تحمل أطباقاً بيضاء وذهبية', 'fr' => 'Plateau métallique avec assiettes blanches et dorées', 'en' => 'Metal tray holding white and gold plates', 'es' => 'Bandeja metálica con platos blancos y dorados'],
                'price' => null,
                'currency' => 'MAD',
                'is_demo' => true,
                'sort_order' => 4,
                'is_active' => true,
            ],
            [
                'category_slug' => 'decor',
                'slug' => 'lantern',
                'name' => ['ar' => 'فانوس نحاسي', 'fr' => 'Lanterne en laiton', 'en' => 'Brass lantern', 'es' => 'Farol de latón'],
                'description' => [
                    'ar' => 'فانوس نحاسي ينشر ضوءاً دافئاً ويضيف عمقاً إلى المساء.',
                    'fr' => 'Une lanterne en laiton qui diffuse une lumière chaude et donne de la profondeur aux soirées.',
                    'en' => 'A brass lantern that casts a warm light and adds depth to the evening.',
                    'es' => 'Un farol de latón que difunde una luz cálida y aporta profundidad a las noches.',
                ],
                'materials' => ['ar' => 'نحاس', 'fr' => 'Laiton', 'en' => 'Brass', 'es' => 'Latón'],
                'image' => '/images/product-lantern.webp',
                'alt' => ['ar' => 'فانوس معدني مزخرف في تجويف جداري دافئ', 'fr' => 'Lanterne en métal ouvragé dans une niche chaleureuse', 'en' => 'Ornate metal lantern in a warm wall niche', 'es' => 'Farol de metal ornamentado en un nicho cálido'],
                'price' => null,
                'currency' => 'MAD',
                'is_demo' => true,
                'sort_order' => 5,
                'is_active' => true,
            ],
            [
                'category_slug' => 'kitchen-tools',
                'slug' => 'wooden-tools',
                'name' => ['ar' => 'أدوات تقديم من الخشب', 'fr' => 'Ustensiles de service en bois', 'en' => 'Wooden serving tools', 'es' => 'Utensilios de servir de madera'],
                'description' => [
                    'ar' => 'أدوات تقديم من الخشب الطبيعي، خفيفة ودافئة على المائدة.',
                    'fr' => 'Des ustensiles de service en bois naturel, légers et chaleureux sur la table.',
                    'en' => 'Serving tools in natural wood, light and warm on the table.',
                    'es' => 'Utensilios de servir de madera natural, ligeros y cálidos en la mesa.',
                ],
                'materials' => ['ar' => 'خشب طبيعي', 'fr' => 'Bois naturel', 'en' => 'Natural wood', 'es' => 'Madera natural'],
                'image' => '/images/product-wooden.webp',
                'alt' => ['ar' => 'أوعية وأدوات تقديم خشبية متراصة', 'fr' => 'Ustensiles et bols de service en bois empilés', 'en' => 'Wooden serving bowls and tools stacked together', 'es' => 'Cuencos y utensilios de servir de madera apilados'],
                'price' => null,
                'currency' => 'MAD',
                'is_demo' => true,
                'sort_order' => 6,
                'is_active' => true,
            ],
            [
                'category_slug' => 'tableware',
                'slug' => 'glassware',
                'name' => ['ar' => 'كؤوس زجاجية للمائدة', 'fr' => 'Verres de table en verre', 'en' => 'Glass tableware', 'es' => 'Vasos de cristal para la mesa'],
                'description' => [
                    'ar' => 'كؤوس زجاجية شفافة بخطوط هادئة، تبرز جمال المائدة دون ضجيج.',
                    'fr' => 'Des verres transparents aux lignes apaisées, qui révèlent la beauté de la table sans bruit.',
                    'en' => 'Clear glass tumblers with quiet lines that reveal the beauty of the table without noise.',
                    'es' => 'Vasos transparentes de líneas serenas que revelan la belleza de la mesa sin ruido.',
                ],
                'materials' => ['ar' => 'زجاج', 'fr' => 'Verre', 'en' => 'Glass', 'es' => 'Cristal'],
                'image' => '/images/product-glasses.webp',
                'alt' => ['ar' => 'كؤوس زجاجية على طاولة داكنة', 'fr' => 'Verres en verre sur une table sombre', 'en' => 'Glass tumblers on a dark table', 'es' => 'Vasos de cristal sobre una mesa oscura'],
                'price' => null,
                'currency' => 'MAD',
                'is_demo' => true,
                'sort_order' => 7,
                'is_active' => true,
            ],
            [
                'category_slug' => 'tableware',
                'slug' => 'mug',
                'name' => ['ar' => 'كوب سيراميك حرفي', 'fr' => 'Mug en céramique artisanale', 'en' => 'Artisan ceramic mug', 'es' => 'Taza de cerámica artesanal'],
                'description' => [
                    'ar' => 'كوب سيراميك حرفي بحجم مريح، يرافق لحظات القهوة والشاي.',
                    'fr' => 'Un mug en céramique artisanale au format confortable, pour accompagner café et thé.',
                    'en' => 'An artisan ceramic mug in a comfortable size, made for coffee and tea moments.',
                    'es' => 'Una taza de cerámica artesanal de tamaño cómodo, para acompañar el café y el té.',
                ],
                'materials' => ['ar' => 'سيراميك حرفي', 'fr' => 'Céramique artisanale', 'en' => 'Artisan ceramic', 'es' => 'Cerámica artesanal'],
                'image' => '/images/product-mug.webp',
                'alt' => ['ar' => 'كوب سيراميك أبيض على صينية خشبية', 'fr' => 'Mug en céramique blanche sur un plateau en bois', 'en' => 'White ceramic mug on a wooden tray', 'es' => 'Taza de cerámica blanca sobre una bandeja de madera'],
                'price' => null,
                'currency' => 'MAD',
                'is_demo' => true,
                'sort_order' => 8,
                'is_active' => true,
            ],
        ];

        foreach ($products as $product) {
            $categoryId = $categoryIds[$product['category_slug']] ?? null;
            if (! $categoryId) {
                continue;
            }

            unset($product['category_slug']);
            $product['category_id'] = $categoryId;
            Product::query()->updateOrCreate(['slug' => $product['slug']], $product);
        }
    }
}
