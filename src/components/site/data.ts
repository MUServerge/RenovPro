// Content for the public site. Facts (contacts, projects, team, services)
// come from renovprofrance.fr; edit here to update the page.

export const CONTACT = {
  phoneFixed: "+33 1 77 11 34 86",
  phoneFixedHref: "tel:+33177113486",
  phoneMobile: "+33 6 35 58 41 94",
  phoneMobileHref: "tel:+33635584194",
  email: "renovprocontact@renovprofrance.fr",
  address: "155 rue du Président Roosevelt, 78100 Saint-Germain-en-Laye",
  mapsHref:
    "https://www.google.com/maps/search/?api=1&query=155+rue+du+Pr%C3%A9sident+Roosevelt+78100+Saint-Germain-en-Laye",
  hours: [
    ["Lundi – Vendredi", "9 h – 18 h"],
    ["Samedi", "10 h – 16 h"],
  ],
  instagram: "https://www.instagram.com/renovpro.france/",
  facebook: "https://www.facebook.com/renov.pro.5",
};

export const SERVICES = [
  { name: "Peinture et enduit", img: "svc-peinture", text: "Préparation des supports, enduits de lissage et finitions soignées, à la brosse comme au pistolet." },
  { name: "Béton ciré", img: "svc-beton", text: "Sols, murs, plans de travail et même escaliers : une matière continue, sans joints." },
  { name: "Isolation thermique par l'intérieur", img: "svc-iti", text: "Doublages isolants des murs et des combles, laine de roche sur ossature." },
  { name: "Mousse PU", img: "svc-pu", text: "Isolation par projection de mousse polyuréthane, jusque dans les recoins de la charpente." },
  { name: "Carrelage", img: "svc-carrelage", text: "Pose de carrelage, faïence, pierre et zellige, calepinage au millimètre." },
  { name: "Parquet", img: "svc-parquet", text: "Pose collée, bâton rompu, rénovation et finition du parquet massif." },
  { name: "Menuiserie intérieure", img: "svc-menuiserie", text: "Portes, placards, dressings et agencements fabriqués sur mesure." },
  { name: "Plâtrerie", img: "svc-platrerie", text: "Cloisons, plafonds et doublages en plaques de plâtre, bandes parfaitement planes." },
  { name: "Électricité", img: "svc-elec", text: "Installation complète, mise aux normes et éclairage, tracés au laser." },
  { name: "Chauffage et plomberie", img: "svc-plomberie", text: "Chaudières, réseaux, salles de bain et cuisines." },
];

// Photos and captions as published on renovprofrance.fr/renovation
export const PROJECTS = [
  {
    key: "p14",
    place: "Paris 14e",
    title: "Rénovation complète d'un appartement parisien",
    text: "Des couleurs « Pink », des façades Plum, un plan de travail en marbre et un cache-radiateur ajouré sur mesure.",
    caps: ["Cuisine pink", "Façades Plum et marbre", "Chambre parentale"],
  },
  {
    key: "asn",
    place: "Asnières-sur-Seine",
    title: "Hôtel particulier haut de gamme",
    text: "Beaucoup d'objets d'occasion ont été restaurés par nos soins, jusqu'à l'éclairage de la façade.",
    caps: ["Illumination de la façade", "Chambre style Marquis", "Salle de bain industrielle"],
  },
  {
    key: "bou",
    place: "Boulogne-Billancourt",
    title: "Un appartement pour une jeune famille",
    text: "Rénovation complète d'un appartement, pensée pour un jeune couple et ses deux enfants.",
    caps: ["Salle de bain", "Baignoire et faïence", "Étagère suspendue en bois"],
  },
  {
    key: "p5",
    place: "Paris 5e",
    title: "Un peu de nature au cœur de Paris",
    text: "Cuisine sur mesure en bois massif et salle de bain en travertin, pour garder le charme parisien.",
    caps: ["Plan de travail en bois massif", "Îlot sur mesure", "Salle de bain en travertin"],
  },
  {
    key: "gar",
    place: "Garches",
    title: "Un coup d'éclat",
    text: "Murs repeints, sols clairs, et une salle de bain supprimée pour agrandir une chambre.",
    caps: ["Parquet à bâton rompu", "Escalier en béton ciré", "Terrasse en zellige"],
  },
];

export const TEAM = [
  { name: "Nazarii", role: "Gérant · Responsable de clientèle" },
  { name: "Victor", role: "Gérant · Conducteur de travaux" },
  { name: "Christina", role: "Responsable d'achats" },
  { name: "Victor", role: "Plombier · Carreleur" },
  { name: "Basil", role: "Maçon · Carreleur" },
  { name: "Ruslan", role: "Électricien · Menuisier" },
  { name: "Ivan", role: "Plaquiste · Peintre" },
  { name: "Pavel", role: "Plaquiste · Peintre" },
];

/* ---------- 3D apartment: the renovation told by scroll ---------- */

export type FloorId = "parquet" | "beton" | "damier";
export const FLOORS: { id: FloorId; label: string; swatch: string }[] = [
  { id: "parquet", label: "Parquet bâton rompu", swatch: "repeating-linear-gradient(45deg,#b98a5b 0 5px,#9c6f43 5px 10px)" },
  { id: "beton", label: "Béton ciré", swatch: "linear-gradient(135deg,#c9c1b4,#a79f92)" },
  { id: "damier", label: "Carrelage damier", swatch: "conic-gradient(#efe6d6 25%,#2b2a28 0 50%,#efe6d6 0 75%,#2b2a28 0) 0 0/12px 12px" },
];
export const PAINTS = [
  { label: "Blanc cassé", hex: "#efe8dc" },
  { label: "Pink", hex: "#e6b3ab" },
  { label: "Sauge", hex: "#a8b39b" },
  { label: "Terracotta", hex: "#c8805c" },
];

export const CHAPTERS = [
  { k: "", t: "", d: "", tags: [] as string[] },
  { k: "L'existant", t: "On commence par regarder.", d: "Une cuisine fermée, des sols fatigués, une salle de bain d'un autre âge. Nous relevons chaque cote avant de toucher à quoi que ce soit.", tags: ["Visite", "Relevé", "Devis détaillé"] },
  { k: "Démolition", t: "La cloison tombe.", d: "En jaune, ce qui disparaît. La cuisine s'ouvre sur le séjour et la lumière traverse enfin l'appartement.", tags: ["Dépose", "Évacuation", "Protection"] },
  { k: "Construction", t: "Un mur neuf se lève.", d: "En rouge, ce qui se construit : la cloison d'une douche à l'italienne. Les réseaux passent avant de refermer.", tags: ["Plâtrerie", "Plomberie", "Électricité"] },
  { k: "Sols", t: "Pièce après pièce, le sol arrive.", d: "Parquet à bâton rompu dans les pièces de vie, carrelage dans la salle de bain.", tags: ["Parquet", "Carrelage", "Béton ciré"] },
  { k: "Peinture", t: "Les murs prennent leur couleur.", d: "Enduit, ponçage, puis deux couches. La finition est la seule chose que vous verrez — elle doit être parfaite.", tags: ["Enduit", "Peinture"] },
  { k: "Agencement", t: "Et la vie s'installe.", d: "Cuisine, dressing et rangements fabriqués sur mesure. Les matériaux sont calculés et livrés au plus tôt.", tags: ["Menuiserie", "Livraison"] },
  { k: "À vous", t: "Maintenant, c'est votre projet.", d: "Faites tourner l'appartement, changez le sol et la couleur des murs.", tags: [] },
];

/* ---------- Floor plan (1 unit = 2 cm) ---------- */

export type WallKind = "keep" | "demo" | "new";
export type Wall = { x1: number; y1: number; x2: number; y2: number; kind: WallKind; outer?: boolean };

const o = (x1: number, y1: number, x2: number, y2: number): Wall => ({ x1, y1, x2, y2, kind: "keep", outer: true });
const i = (x1: number, y1: number, x2: number, y2: number, kind: WallKind = "keep"): Wall => ({ x1, y1, x2, y2, kind });

export const WALLS: Wall[] = [
  // outer shell, broken at windows and the entrance door
  o(20, 20, 100, 20), o(260, 20, 400, 20), o(520, 20, 580, 20),
  o(580, 20, 580, 400),
  o(580, 400, 530, 400), o(450, 400, 350, 400), o(310, 400, 20, 400),
  o(20, 400, 20, 360), o(20, 290, 20, 20),
  // partitions
  i(340, 20, 340, 250, "demo"),
  i(20, 250, 290, 250), i(330, 250, 350, 250), i(390, 250, 580, 250),
  i(260, 250, 260, 300), i(260, 340, 260, 400),
  i(400, 250, 400, 300), i(400, 340, 400, 400),
  i(500, 250, 500, 340, "new"),
];

export const WINDOWS = [
  { x1: 100, y1: 20, x2: 260, y2: 20 },
  { x1: 400, y1: 20, x2: 520, y2: 20 },
  { x1: 450, y1: 400, x2: 530, y2: 400 },
  { x1: 20, y1: 290, x2: 20, y2: 360 },
];

export const PLAN_ROOMS = [
  { id: "sejour", x: 20, y: 20, w: 320, h: 230 },
  { id: "cuisine", x: 340, y: 20, w: 240, h: 230 },
  { id: "chambre", x: 20, y: 250, w: 240, h: 150 },
  { id: "entree", x: 260, y: 250, w: 140, h: 150 },
  { id: "sdb", x: 400, y: 250, w: 180, h: 150 },
];
