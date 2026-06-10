export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
  tags?: string[];
}

const img = (q: string) =>
  `https://images.unsplash.com/${q}?auto=format&fit=crop&w=900&q=80`;

export const MENU_CATEGORIES = [
  "Entrées",
  "Plats",
  "Sushis & Spécialités",
  "Crêpes & Gaufres",
  "Charcuterie & Fromages",
  "Vins & Boissons",
] as const;

export const MENU: MenuItem[] = [
  { id: "m1", name: "Soupe du Jour", description: "Soupe maison selon arrivages", price: 2500, category: "Entrées", image: img("photo-1547592180-85f173990554") },
  { id: "m2", name: "Salade Fraîcheur", description: "Salade verte, avocat, tomates, vinaigrette maison", price: 3000, category: "Entrées", image: img("photo-1512621776951-a57141f2eefd"), tags: ["Végétarien"] },
  { id: "m3", name: "Planche Charcuterie", description: "Sélection de charcuteries importées", price: 6500, category: "Entrées", image: img("photo-1452195100486-9cc805987862") },
  { id: "m4", name: "Planche Fromages", description: "Sélection de fromages affinés", price: 7000, category: "Entrées", image: img("photo-1486297678162-eb2a19b0a32d") },

  { id: "m5", name: "Suggestion du Chef", description: "Plat du jour selon inspiration et arrivages", price: 0, category: "Plats", image: img("photo-1546833999-b9f581a1996d"), tags: ["Signature"] },
  { id: "m6", name: "Panini Premium", description: "Panini artisanal garni charcuterie et fromage", price: 3200, category: "Plats", image: img("photo-1528735602780-2552fd46c7af") },
  { id: "m7", name: "Plat Bistronomique", description: "Plat signature de saison", price: 6500, category: "Plats", image: img("photo-1467003909585-2f8a72700288"), tags: ["Signature"] },

  { id: "m8", name: "Sushis Maison (8 pièces)", description: "Sélection du chef", price: 7000, category: "Sushis & Spécialités", image: img("photo-1579871494447-9811cf80d66c") },
  { id: "m9", name: "Sushis Maison (16 pièces)", description: "Pour partager", price: 13000, category: "Sushis & Spécialités", image: img("photo-1553621042-f6e147245754") },
  { id: "m10", name: "Maki Avocat-Saumon (6 pièces)", description: "Frais et délicat", price: 4500, category: "Sushis & Spécialités", image: img("photo-1617196034796-73dfa7b1fd56") },

  { id: "m11", name: "Crêpe Salée Signature", description: "Chèvre, jambon, roquette", price: 3500, category: "Crêpes & Gaufres", image: img("photo-1519676867240-f03562e64548"), tags: ["Signature"] },
  { id: "m12", name: "Crêpe Sucrée", description: "Nutella, banane, amandes effilées", price: 2800, category: "Crêpes & Gaufres", image: img("photo-1519676867240-f03562e64548") },
  { id: "m13", name: "Gaufre Gourmande", description: "Beurre, sirop d'érable, fruits frais", price: 2800, category: "Crêpes & Gaufres", image: img("photo-1562376552-0d160a2f238d") },
  { id: "m14", name: "Gaufre Salée", description: "Garniture du moment", price: 3200, category: "Crêpes & Gaufres", image: img("photo-1562376552-0d160a2f238d") },

  { id: "m15", name: "Plateau Mixte", description: "Charcuterie + fromage + condiments", price: 9500, category: "Charcuterie & Fromages", image: img("photo-1452195100486-9cc805987862"), tags: ["Signature"] },
  { id: "m16", name: "Jambon Serrano (50g)", description: "Affiné, fondant", price: 4000, category: "Charcuterie & Fromages", image: img("photo-1565299543923-37dd37887442") },
  { id: "m17", name: "Comté / Camembert / Chèvre", description: "À la coupe", price: 3500, category: "Charcuterie & Fromages", image: img("photo-1486297678162-eb2a19b0a32d") },

  { id: "m18", name: "Vin Rouge au Verre", description: "Sélection du sommelier", price: 3500, category: "Vins & Boissons", image: img("photo-1510812431401-41d2bd2722f3") },
  { id: "m19", name: "Vin Blanc au Verre", description: "Frais et minéral", price: 3200, category: "Vins & Boissons", image: img("photo-1566995541428-f63b78cf6c54") },
  { id: "m20", name: "Champagne / Prosecco", description: "À la coupe", price: 5000, category: "Vins & Boissons", image: img("photo-1547595628-c61a29f496f0") },
  { id: "m21", name: "Eau Minérale", description: "Plate ou pétillante", price: 800, category: "Vins & Boissons", image: img("photo-1559839734-2b71ea197ec2") },
  { id: "m22", name: "Jus Frais du Jour", description: "Préparation maison", price: 1500, category: "Vins & Boissons", image: img("photo-1600271886742-f049cd451bba") },
];
