/* ============================================================
   Allô USA — CATALOGUE (catégories + produits)
   ------------------------------------------------------------
   👉 C'est ici que vous gérez votre boutique.
   Pour AJOUTER un produit : copiez un bloc { ... } existant,
   collez-le, puis changez les valeurs. Gardez la virgule à la fin.

   Champs d'un produit :
     id          : identifiant unique (lettres minuscules et tirets)
     name        : nom affiché
     category    : le "slug" d'une catégorie ci-dessous (ex: "chaussures")
     price       : prix en nombre, SANS espace (ex: 68000)
     description : texte de présentation
     available   : true (disponible) ou false (rupture)
     featured    : true pour l'afficher dans "Top ventes"
     badge       : optionnel -> "Nouveau", "Promo"... ou "" pour rien
     emoji       : illustration par défaut si aucune photo
     images      : liste de photos, ex: ["assets/products/mon-image.jpg"]
                   -> laissez [] tant que vous n'avez pas de vraies photos,
                      une belle image par défaut sera générée automatiquement.
   ============================================================ */

const CATEGORIES = [
  { slug: "cosmetiques",  name: "Cosmétiques & Beauté", emoji: "💄", tagline: "Soins, parfums & maquillage" },
  { slug: "chaussures",   name: "Chaussures",           emoji: "👟", tagline: "Sneakers, sandales & plus" },
  { slug: "vetements",    name: "Vêtements",            emoji: "👕", tagline: "Homme, femme & enfant" },
  { slug: "valises",      name: "Valises",              emoji: "🧳", tagline: "Bagages & voyage" },
  { slug: "sacs",         name: "Sacs",                 emoji: "👜", tagline: "À main, à dos & pochettes" },
  { slug: "electronique", name: "Électronique",         emoji: "📱", tagline: "High-tech & accessoires" },
  { slug: "accessoires",  name: "Accessoires",          emoji: "⌚", tagline: "Montres, lunettes & bijoux" },
  { slug: "cuisine",      name: "Cuisine",              emoji: "🍳", tagline: "Électroménager & ustensiles" },
  { slug: "bebe",         name: "Bébé",                 emoji: "🍼", tagline: "Tout pour les tout-petits" },
  { slug: "auto",         name: "Auto",                 emoji: "🚗", tagline: "Accessoires automobiles" },
  { slug: "alimentation", name: "Alimentation",         emoji: "🛒", tagline: "Snacks & épicerie US" },
];

const PRODUCTS = [
  {
    id: "airpods-pro-2",
    name: "Apple AirPods Pro 2",
    category: "electronique",
    price: 145000,
    description: "Écouteurs sans fil à réduction de bruit active, son immersif et boîtier de charge USB-C. Modèle authentique importé des États-Unis.",
    available: true, featured: true, badge: "Top vente", emoji: "🎧", images: [],
  },
  {
    id: "nike-air-force-1",
    name: "Nike Air Force 1 '07",
    category: "chaussures",
    price: 68000,
    description: "L'icône intemporelle en cuir blanc. Confort, style et durabilité. Pointures disponibles sur demande.",
    available: true, featured: true, badge: "", emoji: "👟", images: [],
  },
  {
    id: "serum-vitamine-c",
    name: "Sérum Vitamine C — Éclat",
    category: "cosmetiques",
    price: 22000,
    description: "Sérum visage anti-taches et anti-âge, illumine le teint. Formule concentrée importée des USA.",
    available: true, featured: true, badge: "Nouveau", emoji: "🧴", images: [],
  },
  {
    id: "montre-fossil-homme",
    name: "Montre Fossil Homme",
    category: "accessoires",
    price: 78000,
    description: "Montre chronographe élégante, bracelet cuir véritable. Une allure raffinée au quotidien.",
    available: true, featured: true, badge: "", emoji: "⌚", images: [],
  },
  {
    id: "airfryer-cosori-5l",
    name: "Airfryer Cosori 5,5 L",
    category: "cuisine",
    price: 95000,
    description: "Friteuse sans huile, cuisson rapide et saine, écran tactile et 11 programmes. Idéale pour toute la famille.",
    available: true, featured: true, badge: "Top vente", emoji: "🍟", images: [],
  },
  {
    id: "sac-michael-kors",
    name: "Sac à main Michael Kors",
    category: "sacs",
    price: 120000,
    description: "Sac à main femme en cuir grainé, finitions dorées. Élégance américaine, 100 % authentique.",
    available: true, featured: true, badge: "", emoji: "👜", images: [],
  },
  {
    id: "hoodie-champion",
    name: "Sweat à capuche Champion",
    category: "vetements",
    price: 35000,
    description: "Hoodie unisexe en molleton épais, logo brodé. Confortable et tendance, plusieurs coloris sur demande.",
    available: true, featured: false, badge: "", emoji: "🧥", images: [],
  },
  {
    id: "valise-samsonite",
    name: "Valise Samsonite 4 roues",
    category: "valises",
    price: 135000,
    description: "Valise rigide légère, 4 roues pivotantes et serrure TSA. Parfaite pour vos voyages.",
    available: true, featured: false, badge: "", emoji: "🧳", images: [],
  },
  {
    id: "parfum-bombshell",
    name: "Parfum Bombshell (Victoria's Secret)",
    category: "cosmetiques",
    price: 42000,
    description: "Eau de parfum florale et fruitée, tenue longue durée. Le best-seller américain.",
    available: true, featured: false, badge: "", emoji: "🌸", images: [],
  },
  {
    id: "crocs-classic",
    name: "Crocs Classic",
    category: "chaussures",
    price: 28000,
    description: "Sabots légers et confortables, ultra populaires. Coloris variés selon disponibilité.",
    available: false, featured: false, badge: "", emoji: "🩴", images: [],
  },
  {
    id: "polo-ralph-lauren",
    name: "Polo Ralph Lauren",
    category: "vetements",
    price: 45000,
    description: "Polo homme en coton piqué, logo brodé emblématique. Coupe classique et intemporelle.",
    available: true, featured: false, badge: "", emoji: "👕", images: [],
  },
  {
    id: "manette-xbox",
    name: "Manette Xbox Series",
    category: "electronique",
    price: 45000,
    description: "Manette sans fil officielle, compatible Xbox et PC. Prise en main précise et confortable.",
    available: true, featured: false, badge: "", emoji: "🎮", images: [],
  },
  {
    id: "rayban-aviator",
    name: "Lunettes Ray-Ban Aviator",
    category: "accessoires",
    price: 88000,
    description: "Les lunettes de soleil légendaires, verres anti-UV, monture métal. Style garanti.",
    available: true, featured: false, badge: "", emoji: "🕶️", images: [],
  },
  {
    id: "blender-ninja",
    name: "Blender Ninja Professional",
    category: "cuisine",
    price: 72000,
    description: "Blender puissant pour smoothies, glace pilée et soupes. Bol de grande capacité.",
    available: true, featured: false, badge: "", emoji: "🥤", images: [],
  },
  {
    id: "biberons-dr-browns",
    name: "Coffret Biberons Dr. Brown's",
    category: "bebe",
    price: 30000,
    description: "Coffret de biberons anti-coliques, système de ventilation breveté. Pour le confort de bébé.",
    available: true, featured: false, badge: "", emoji: "🍼", images: [],
  },
  {
    id: "support-tel-auto",
    name: "Support téléphone voiture",
    category: "auto",
    price: 9000,
    description: "Support magnétique pour tableau de bord, fixation solide, rotation 360°. Pratique et discret.",
    available: true, featured: false, badge: "Promo", emoji: "🚗", images: [],
  },
  {
    id: "hersheys-syrup",
    name: "Sirop Hershey's Chocolate",
    category: "alimentation",
    price: 7000,
    description: "Le célèbre sirop au chocolat américain, pour desserts, laits frappés et crêpes.",
    available: true, featured: false, badge: "", emoji: "🍫", images: [],
  },
  {
    id: "sac-a-dos-herschel",
    name: "Sac à dos Herschel",
    category: "sacs",
    price: 55000,
    description: "Sac à dos urbain robuste avec compartiment ordinateur. Design soigné, très résistant.",
    available: true, featured: false, badge: "", emoji: "🎒", images: [],
  },
];
