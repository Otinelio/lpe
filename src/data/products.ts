export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  origin: "local" | "imported";
  image: string;
  inStock?: boolean;
}

const img = (q: string) =>
  `https://images.unsplash.com/${q}?auto=format&fit=crop&w=800&q=80`;

export const PRODUCT_CATEGORIES = [
  "Tous",
  "Épices & Condiments",
  "Charcuterie",
  "Fromagerie",
  "Vins & Spiritueux",
  "Produits Locaux",
  "Paniers Cadeaux",
] as const;

export const PRODUCTS: Product[] = [
  // Épices
  { id: "p1", name: "Piment Sec du Togo", description: "Sachet 100g, intensité élevée", price: 1200, category: "Épices & Condiments", origin: "local", image: img("photo-1599909533174-c1f2e1d4dd1f") },
  { id: "p2", name: "Mélange Épices Africaines", description: "Sachet 150g, blend maison", price: 2500, category: "Épices & Condiments", origin: "local", image: img("photo-1596040033229-a9821ebd058d") },
  { id: "p3", name: "Curcuma Pur", description: "100g, racine moulue", price: 1800, category: "Épices & Condiments", origin: "local", image: img("photo-1615485500704-8e990f9900f6") },
  { id: "p4", name: "Gingembre Moulu", description: "100g, parfum vif", price: 1500, category: "Épices & Condiments", origin: "local", image: img("photo-1599909366516-6c1b7c0c66be") },
  { id: "p5", name: "Poivre Noir de Madagascar", description: "80g, grains entiers", price: 3200, category: "Épices & Condiments", origin: "imported", image: img("photo-1599909366516-6c1b7c0c66be") },
  { id: "p6", name: "Herbes de Provence", description: "50g, mélange traditionnel", price: 2800, category: "Épices & Condiments", origin: "imported", image: img("photo-1466637574441-749b8f19452f") },
  { id: "p7", name: "Fleur de Sel de Guérande", description: "125g, récolte artisanale", price: 3500, category: "Épices & Condiments", origin: "imported", image: img("photo-1518110925495-b37653a99e69") },
  { id: "p8", name: "Mélange 5 Épices", description: "80g, blend chinois", price: 2200, category: "Épices & Condiments", origin: "imported", image: img("photo-1596040033229-a9821ebd058d") },
  { id: "p9", name: "Paprika Fumé", description: "80g, doux et boisé", price: 2500, category: "Épices & Condiments", origin: "imported", image: img("photo-1599909533174-c1f2e1d4dd1f") },
  { id: "p10", name: "Cannelle de Ceylan", description: "50g, bâtons fins", price: 2000, category: "Épices & Condiments", origin: "imported", image: img("photo-1599909366516-6c1b7c0c66be") },

  // Charcuterie
  { id: "p11", name: "Jambon Serrano", description: "100g, affinage 12 mois", price: 6500, category: "Charcuterie", origin: "imported", image: img("photo-1565299543923-37dd37887442") },
  { id: "p12", name: "Salami Milano", description: "100g, classique italien", price: 5800, category: "Charcuterie", origin: "imported", image: img("photo-1452195100486-9cc805987862") },
  { id: "p13", name: "Chorizo Doux", description: "100g, fumé léger", price: 5500, category: "Charcuterie", origin: "imported", image: img("photo-1565299543923-37dd37887442") },
  { id: "p14", name: "Rillettes de Canard", description: "Pot 180g, recette du Sud-Ouest", price: 7000, category: "Charcuterie", origin: "imported", image: img("photo-1601001815853-3835274403b3") },
  { id: "p15", name: "Saucisson Sec Artisanal", description: "100g, séchage traditionnel", price: 6200, category: "Charcuterie", origin: "imported", image: img("photo-1452195100486-9cc805987862") },

  // Fromagerie
  { id: "p16", name: "Comté AOP", description: "150g, affinage 18 mois", price: 8500, category: "Fromagerie", origin: "imported", image: img("photo-1486297678162-eb2a19b0a32d") },
  { id: "p17", name: "Camembert de Normandie", description: "Pièce entière 250g", price: 7000, category: "Fromagerie", origin: "imported", image: img("photo-1486297678162-eb2a19b0a32d") },
  { id: "p18", name: "Fromage de Chèvre affiné", description: "120g, cendré", price: 6500, category: "Fromagerie", origin: "imported", image: img("photo-1452195100486-9cc805987862") },
  { id: "p19", name: "Parmesan Reggiano", description: "150g, 24 mois", price: 9000, category: "Fromagerie", origin: "imported", image: img("photo-1486297678162-eb2a19b0a32d") },
  { id: "p20", name: "Brie de Meaux", description: "150g, crémeux", price: 8000, category: "Fromagerie", origin: "imported", image: img("photo-1486297678162-eb2a19b0a32d") },

  // Vins
  { id: "p21", name: "Côtes du Rhône Rouge", description: "Bouteille 75cl, fruité", price: 14500, category: "Vins & Spiritueux", origin: "imported", image: img("photo-1510812431401-41d2bd2722f3") },
  { id: "p22", name: "Bordeaux Blanc Sec", description: "Bouteille 75cl, vif", price: 13000, category: "Vins & Spiritueux", origin: "imported", image: img("photo-1566995541428-f63b78cf6c54") },
  { id: "p23", name: "Rosé Provence", description: "Bouteille 75cl, élégant", price: 13500, category: "Vins & Spiritueux", origin: "imported", image: img("photo-1558346489-19413928158b") },
  { id: "p24", name: "Champagne Brut", description: "Bouteille 75cl, fines bulles", price: 45000, category: "Vins & Spiritueux", origin: "imported", image: img("photo-1547595628-c61a29f496f0") },
  { id: "p25", name: "Prosecco DOC", description: "Bouteille 75cl, italien", price: 22000, category: "Vins & Spiritueux", origin: "imported", image: img("photo-1547595628-c61a29f496f0") },

  // Locaux
  { id: "p26", name: "Miel Pur du Togo", description: "Pot 300g, récolte locale", price: 4500, category: "Produits Locaux", origin: "local", image: img("photo-1587049352846-4a222e784d38") },
  { id: "p27", name: "Café Torréfié du Togo", description: "250g, en grains", price: 5500, category: "Produits Locaux", origin: "local", image: img("photo-1559056199-641a0ac8b55e") },
  { id: "p28", name: "Huile de Palme Rouge", description: "500ml, artisanale", price: 3000, category: "Produits Locaux", origin: "local", image: img("photo-1474979266404-7eaacbcd87c5") },
  { id: "p29", name: "Noix de Cajou Grillées", description: "200g, croquantes", price: 3500, category: "Produits Locaux", origin: "local", image: img("photo-1599909533174-c1f2e1d4dd1f") },
  { id: "p30", name: "Confiture Mangue-Gingembre", description: "Pot 200g, maison", price: 4000, category: "Produits Locaux", origin: "local", image: img("photo-1622484212850-eb596d769edc") },

  // Paniers
  { id: "p31", name: "Panier Épicurien Classique", description: "Charcuterie, fromage, vin", price: 45000, category: "Paniers Cadeaux", origin: "imported", image: img("photo-1607920591413-4ec007e70023") },
  { id: "p32", name: "Panier Épices & Terroir", description: "6 épices locales + miel + café", price: 18000, category: "Paniers Cadeaux", origin: "local", image: img("photo-1607920591413-4ec007e70023") },
  { id: "p33", name: "Panier Vin & Fromages", description: "2 fromages + bouteille de vin", price: 28000, category: "Paniers Cadeaux", origin: "imported", image: img("photo-1510812431401-41d2bd2722f3") },
  { id: "p34", name: "Panier Prestige", description: "Sélection premium complète", price: 85000, category: "Paniers Cadeaux", origin: "imported", image: img("photo-1607920591413-4ec007e70023") },
];
