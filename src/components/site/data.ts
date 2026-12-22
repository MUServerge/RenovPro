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
// `clip` is an optional jobsite video in /public/site/video.
export const SERVICES = [
  { name: "Peinture et enduit", slug: "peinture", img: "svc-peinture", clip: "v-plafond", text: "Spécialisée dans l'application des peintures et des enduits au pistolet, Renov PRO accompagne les particuliers comme les professionnels dans tous leurs projets." },
  { name: "Béton ciré", slug: "beton-cire", img: "svc-beton", clip: "v-beton", text: "Spatulable ou taloché, en épaisseur de 2 à 3 mm, le béton ciré se distingue par ses aspects de matière et de nuances, aussi bien sur sols, murs et escaliers." },
  { name: "Isolation thermique par l'intérieur", slug: "isolation", img: "svc-iti", clip: "", text: "" },
  { name: "Mousse PU", slug: "mousse-pu", img: "svc-pu", clip: "", text: "" },
  { name: "Carrelage", slug: "carrelage", img: "svc-carrelage", clip: "", text: "Le savoir-faire artisanal de nos carreleurs vous garantit une pose soignée, des joints fins et un rendu harmonieux." },
  { name: "Parquet", slug: "parquet", img: "svc-parquet", clip: "", text: "Naturel, noble et robuste, le parquet massif est le revêtement idéal pour conférer à son intérieur chaleur, charme et élégance." },
  { name: "Menuiserie intérieure", slug: "menuiserie", img: "svc-menuiserie", clip: "", text: "Grâce à notre atelier mobile de fabrication, nous pouvons vous fabriquer des meubles sur mesure afin de répondre parfaitement à vos besoins." },
  { name: "Plâtrerie", slug: "platrerie", img: "svc-platrerie", clip: "v-platrerie", text: "" },
  { name: "Électricité", slug: "electricite", img: "svc-elec", clip: "v-elec", text: "Renov PRO réalise des travaux d'installations électriques neuves et des mises aux normes lors des travaux de rénovation." },
  { name: "Chauffage et plomberie", slug: "plomberie", img: "svc-plomberie", clip: "", text: "" },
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

/* ---------- 3D demonstration: chapters shown while scrolling ---------- */

export const CHAPTERS = [
  { t: "", d: "", tags: [] as string[] },
  { t: "Le plan", d: "Relevé et plan de l'appartement.", tags: [] },
  { t: "Les volumes", d: "Murs, cloisons et aménagements montent en maquette blanche.", tags: ["Plâtrerie", "Isolation thermique par l'intérieur", "Mousse PU"] },
  { t: "Revêtements et peinture", d: "Sols, murs et plafonds reçoivent leurs finitions.", tags: ["Parquet", "Carrelage", "Béton ciré", "Peinture et enduit"] },
  { t: "Mobilier et décoration", d: "Canapé, lits, rideaux et luminaires.", tags: ["Menuiserie intérieure", "Électricité"] },
  { t: "Séjour et cuisine", d: "", tags: ["Menuiserie intérieure", "Électricité", "Peinture et enduit"] },
  { t: "Salle de bain", d: "", tags: ["Carrelage", "Chauffage et plomberie"] },
  { t: "Explorez l'appartement", d: "Faites tourner la maquette ou choisissez une pièce.", tags: [] },
];
