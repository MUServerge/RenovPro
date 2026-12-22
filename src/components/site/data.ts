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
  { name: "Peinture et enduit", text: "Préparation des supports, enduits de lissage et finitions soignées." },
  { name: "Béton ciré", text: "Sols, murs et plans de travail continus, sans joints." },
  { name: "Isolation thermique par l'intérieur", text: "Doublages isolants des murs et des combles, laine de roche." },
  { name: "Mousse PU", text: "Isolation par projection de mousse polyuréthane." },
  { name: "Carrelage", text: "Pose de carrelage, faïence, pierre et zellige." },
  { name: "Parquet", text: "Pose, rénovation et finition, du droit au bâton rompu." },
  { name: "Menuiserie intérieure", text: "Portes, placards, dressings et agencements sur mesure." },
  { name: "Plâtrerie", text: "Cloisons, plafonds et doublages en plaques de plâtre." },
  { name: "Électricité", text: "Installation, mise aux normes et éclairage." },
  { name: "Chauffage et plomberie", text: "Chaudières, réseaux, salles de bain et cuisines." },
];

export const PROJECTS = [
  {
    place: "Paris 14e",
    title: "Rénovation complète",
    text: "Une rénovation complète aux couleurs franches : teintes « Pink », façades Plum et plan de travail en marbre.",
    mats: [
      { label: "Pink", style: { background: "#e7b3b0" } },
      { label: "Plum", style: { background: "#5b2a45" } },
      { label: "Marbre", cls: "rp-mat-marble" },
    ],
  },
  {
    place: "Asnières-sur-Seine",
    title: "Hôtel particulier",
    text: "Rénovation d'un hôtel particulier haut de gamme, ponctuée d'objets d'occasion restaurés.",
    mats: [
      { label: "Enduit", style: { background: "#e9e2d4" } },
      { label: "Bois ancien", cls: "rp-mat-wood" },
      { label: "Laiton", style: { background: "linear-gradient(135deg,#c9a56a,#9c7a42)" } },
    ],
  },
  {
    place: "Boulogne-Billancourt",
    title: "Appartement",
    text: "Un appartement tout en matières naturelles : bois massif et travertin.",
    mats: [
      { label: "Bois massif", cls: "rp-mat-wood" },
      { label: "Travertin", cls: "rp-mat-travertine" },
      { label: "Blanc cassé", style: { background: "#efeae0" } },
    ],
  },
  {
    place: "Paris 5e",
    title: "Appartement et terrasse",
    text: "Parquet à bâton rompu à l'intérieur, terrasse habillée de zellige à l'extérieur.",
    mats: [
      { label: "Bâton rompu", cls: "rp-mat-herringbone" },
      { label: "Zellige", cls: "rp-mat-zellige" },
      { label: "Blanc", style: { background: "#f3f0ea" } },
    ],
  },
  {
    place: "Garches",
    title: "Réagencement",
    text: "Peinture, sols et redistribution : une salle de bain supprimée au profit d'une chambre.",
    mats: [
      { label: "Peinture", style: { background: "#c9cfc4" } },
      { label: "Sol", cls: "rp-mat-wood" },
      { label: "Plâtre", style: { background: "#eceae6" } },
    ],
  },
] as {
  place: string;
  title: string;
  text: string;
  mats: { label: string; cls?: string; style?: React.CSSProperties }[];
}[];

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

export const STEPS = [
  { t: "Visite et écoute", d: "Nous venons sur place, prenons les cotes et écoutons votre projet." },
  { t: "Plans et devis détaillé", d: "Chaque poste est chiffré ligne par ligne, plans à l'appui." },
  { t: "Matériaux et livraison", d: "Les fournitures sont calculées et livrées au plus tôt pour un chantier bien organisé." },
  { t: "Travaux tous corps d'état", d: "Une seule équipe coordonne tous les métiers, du gros œuvre aux finitions." },
  { t: "Réception", d: "Nous parcourons le chantier ensemble, jusqu'au dernier détail." },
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

// leaf line + swing arc
export const DOORS = [
  "M290 250V210M290 210A40 40 0 0 1 330 250",
  "M350 250V210M350 210A40 40 0 0 1 390 250",
  "M260 300H220M220 300A40 40 0 0 0 260 340",
  "M400 300H440M440 300A40 40 0 0 1 400 340",
  "M310 400V360M310 360A40 40 0 0 1 350 400",
];

export type RoomId = "sejour" | "cuisine" | "chambre" | "entree" | "sdb";
export const ROOMS: {
  id: RoomId;
  name: string;
  area: string;
  x: number; y: number; w: number; h: number;
  lx: number; ly: number; // label position, clear of walls and furniture
  intro: string;
  works: [string, string][];
}[] = [
  {
    id: "sejour", name: "Séjour", area: "29,4 m²", x: 20, y: 20, w: 320, h: 230, lx: 250, ly: 105,
    intro: "La cloison de la cuisine tombe : le séjour gagne la lumière des deux fenêtres.",
    works: [
      ["Parquet", "Pose à bâton rompu, ponçage et finition."],
      ["Peinture et enduit", "Murs et plafonds lissés, finition mate."],
      ["Menuiserie intérieure", "Bibliothèque et rangements sur mesure."],
      ["Électricité", "Éclairage repensé, prises et commandes déplacées."],
    ],
  },
  {
    id: "cuisine", name: "Cuisine", area: "22,1 m²", x: 340, y: 20, w: 240, h: 230, lx: 450, ly: 150,
    intro: "Ouverte sur le séjour, organisée autour d'un îlot central.",
    works: [
      ["Plâtrerie", "Dépose de la cloison, reprise des plafonds."],
      ["Chauffage et plomberie", "Alimentations et évacuations déplacées vers l'îlot."],
      ["Carrelage", "Sol et crédence, pierre ou zellige."],
      ["Béton ciré", "Plan de travail continu, sans joints."],
    ],
  },
  {
    id: "chambre", name: "Chambre", area: "14,4 m²", x: 20, y: 250, w: 240, h: 150, lx: 66, ly: 335,
    intro: "Une chambre calme et bien isolée, avec un dressing intégré.",
    works: [
      ["Isolation thermique par l'intérieur", "Doublage isolant du mur de façade."],
      ["Menuiserie intérieure", "Dressing toute hauteur sur mesure."],
      ["Parquet", "Continuité du sol avec le séjour."],
      ["Peinture et enduit", "Teintes choisies avec vous au showroom."],
    ],
  },
  {
    id: "entree", name: "Entrée", area: "8,4 m²", x: 260, y: 250, w: 140, h: 150, lx: 330, ly: 322,
    intro: "La première impression : des rangements discrets et une belle lumière.",
    works: [
      ["Menuiserie intérieure", "Portes et placards alignés."],
      ["Électricité", "Tableau remis aux normes, éclairage d'accueil."],
      ["Peinture et enduit", "Finitions résistantes pour un lieu de passage."],
    ],
  },
  {
    id: "sdb", name: "Salle de bain", area: "10,8 m²", x: 400, y: 250, w: 180, h: 150, lx: 490, ly: 368,
    intro: "Une cloison neuve dessine une douche à l'italienne.",
    works: [
      ["Plâtrerie", "Cloison hydrofuge de la douche."],
      ["Chauffage et plomberie", "Douche à l'italienne, vasque, sèche-serviettes."],
      ["Carrelage", "Faïence et sol, étanchéité sous carrelage."],
      ["Béton ciré", "Alternative continue pour les murs et le sol."],
    ],
  },
];
