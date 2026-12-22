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

// Texts below are taken from renovprofrance.fr (spelling lightly corrected).
export const SERVICES = [
  { name: "Peinture et enduit", img: "svc-peinture", text: "Spécialisée dans l'application des peintures et des enduits au pistolet, Renov PRO accompagne les particuliers comme les professionnels dans tous leurs projets." },
  { name: "Béton ciré", img: "svc-beton", text: "Spatulable ou taloché, en épaisseur de 2 à 3 mm, le béton ciré se distingue par ses aspects de matière et de nuances, aussi bien sur sols, murs et escaliers." },
  { name: "Isolation thermique par l'intérieur", img: "svc-iti", text: "" },
  { name: "Mousse PU", img: "svc-pu", text: "" },
  { name: "Carrelage", img: "svc-carrelage", text: "Le savoir-faire artisanal de nos carreleurs vous garantit une pose soignée, des joints fins et un rendu harmonieux." },
  { name: "Parquet", img: "svc-parquet", text: "Naturel, noble et robuste, le parquet massif est le revêtement idéal pour conférer à son intérieur chaleur, charme et élégance." },
  { name: "Menuiserie intérieure", img: "svc-menuiserie", text: "Grâce à notre atelier mobile de fabrication, nous pouvons vous fabriquer des meubles sur mesure afin de répondre parfaitement à vos besoins." },
  { name: "Plâtrerie", img: "svc-platrerie", text: "" },
  { name: "Électricité", img: "svc-elec", text: "Renov PRO réalise des travaux d'installations électriques neuves et des mises aux normes lors des travaux de rénovation." },
  { name: "Chauffage et plomberie", img: "svc-plomberie", text: "" },
];

export const PROJECTS = [
  {
    key: "p14",
    place: "Paris 14e",
    text: "Rénovation complète d'un appartement parisien dans le 14e arrondissement, avec ces jolies couleurs Pink.",
    caps: ["Cuisine pink", "Façades Plum, plan de travail en marbre", "Chambre parentale"],
  },
  {
    key: "asn",
    place: "Asnières-sur-Seine",
    text: "Rénovation d'un hôtel particulier haut de gamme. Beaucoup d'objets d'occasion ont été restaurés par nos soins.",
    caps: ["Illumination de la façade", "Chambre style Marquis", "Salle de bain style industriel"],
  },
  {
    key: "bou",
    place: "Boulogne-Billancourt",
    text: "Rénovation complète d'un appartement afin qu'il soit bien adapté pour un jeune couple avec deux petits anges.",
    caps: ["Rénovation d'une salle de bain", "Salle de bain", "Étagère suspendue en bois"],
  },
  {
    key: "p5",
    place: "Paris 5e",
    text: "Un appartement au cœur de Paris. La décision a été prise d'apporter un peu de nature à ce projet afin de garder du charme parisien.",
    caps: ["Cuisine sur mesure en bois massif", "Cuisine sur mesure en bois massif", "Salle de bain en travertin"],
  },
  {
    key: "gar",
    place: "Garches",
    text: "Notre mission principale : redonner un coup d'éclat. À la demande de notre cliente, une salle de bain a été supprimée afin d'agrandir une chambre.",
    caps: ["Parquet à bâton rompu", "Escalier en béton ciré", "Terrasse en zellige (bejmat)"],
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
  { label: "Rose", hex: "#e6b3ab" },
  { label: "Sauge", hex: "#a8b39b" },
  { label: "Terracotta", hex: "#c8805c" },
];

// Steps of the 3D demonstration (illustrative apartment).
export const CHAPTERS = [
  { k: "", t: "", d: "", tags: [] as string[] },
  { k: "État existant", t: "État existant", d: "L'appartement avant travaux : cuisine fermée, anciens revêtements.", tags: [] },
  { k: "Démolition", t: "Démolition", d: "La cloison entre la cuisine et le séjour est déposée.", tags: [] },
  { k: "Plâtrerie", t: "Plâtrerie", d: "Une nouvelle cloison est montée dans la salle de bain.", tags: ["Plâtrerie", "Chauffage et plomberie", "Électricité"] },
  { k: "Sols", t: "Revêtements de sol", d: "Pose du parquet dans les pièces de vie et du carrelage dans la salle de bain.", tags: ["Parquet", "Carrelage", "Béton ciré"] },
  { k: "Peinture", t: "Peinture et enduit", d: "Enduit, puis mise en peinture des murs.", tags: ["Peinture et enduit"] },
  { k: "Agencement", t: "Menuiserie intérieure", d: "Cuisine, placards et meubles sur mesure.", tags: ["Menuiserie intérieure"] },
  { k: "À vous", t: "Essayez vous-même", d: "Faites tourner l'appartement, changez le sol et la couleur des murs.", tags: [] },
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
