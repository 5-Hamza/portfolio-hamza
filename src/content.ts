export type ProjectLink = {
  label: string;
  href: string;
};

export type Project = {
  title: string;
  year: string;
  kind: string;
  description: string;
  tags: string[];
  image: string;
  imageAlt: string;
  links: ProjectLink[];
  featured?: boolean;
};

export const email = "hamzamahamattahir5@gmail.com";

export const tools = [
  "React",
  "Django",
  "Flutter",
  "React Native",
  "Next.js",
  "TypeScript",
  "Python",
  "Node.js",
  "Tailwind",
  "Git",
  "Linux",
];

export const projects: Project[] = [
  {
    title: "DetteApp",
    year: "2026",
    kind: "Mobile · Web",
    description:
      "Application de suivi des impayés : dettes, paiements et relances clients au même endroit. Application Android avec son site vitrine de présentation et de téléchargement.",
    tags: ["Android", "Next.js", "Landing page"],
    image: "/images/detteapp.jpg",
    imageAlt: "Aperçu de DetteApp",
    links: [{ label: "Voir le site", href: "https://detteapp.netlify.app" }],
    featured: true,
  },
  {
    title: "EduAfrica — Portail Admin",
    year: "2026",
    kind: "Web",
    description:
      "Tableau de bord d'administration scolaire : élèves, classes, paiements en FCFA, notes, présences, emploi du temps et messagerie.",
    tags: ["React", "Vite", "Dashboard"],
    image: "/images/shoola.jpg",
    imageAlt: "Aperçu de EduAfrica",
    links: [{ label: "Démo", href: "https://shoola.netlify.app" }],
  },
  {
    title: "ÉcoleApp",
    year: "2026",
    kind: "Web",
    description:
      "Gestion scolaire simplifiée avec trois espaces (admin, parent, élève) : gestion des élèves, saisie des notes, moyennes et évolution par trimestre.",
    tags: ["React", "TypeScript", "Tailwind"],
    image: "/images/mackdo.jpg",
    imageAlt: "Aperçu de ÉcoleApp",
    links: [
      { label: "Démo", href: "https://mackdo.netlify.app" },
      { label: "Code", href: "https://github.com/5-Hamza/melody-maker-app" },
    ],
  },
  {
    title: "Voyago Explore",
    year: "2026",
    kind: "Web",
    description:
      "Site d'agence de voyage premium : circuits sur-mesure (Paris, Bali, Maldives, safari au Kenya, Marrakech) avec programme détaillé jour par jour.",
    tags: ["React", "TypeScript", "Tailwind"],
    image: "/images/vayage.jpg",
    imageAlt: "Aperçu de Voyago",
    links: [
      { label: "Démo", href: "https://vayage.netlify.app" },
      { label: "Code", href: "https://github.com/5-Hamza/voyago-explore" },
    ],
  },
  {
    title: "Gestion Agent",
    year: "2026",
    kind: "Web",
    description:
      "Interface de gestion d'agents : formulaires, alertes, modales et boutons, réalisée en HTML, CSS et JavaScript.",
    tags: ["HTML", "CSS", "JavaScript"],
    image: "/images/gestionagent.jpg",
    imageAlt: "Aperçu de Gestion Agent",
    links: [
      { label: "Démo", href: "https://gestionagent.netlify.app" },
      { label: "Code", href: "https://github.com/5-Hamza/gestion_agent" },
    ],
  },
];

export const otherWorks: { title: string; stack: string; href?: string }[] = [
  { title: "Gestion des élèves", stack: "Django" },
  { title: "Plateforme E-learning", stack: "Django" },
  { title: "ToDo list full-stack", stack: "React · Django" },
  { title: "Site de restaurant (e-commerce)", stack: "Web" },
  {
    title: "Portfolio v1",
    stack: "React · Tailwind",
    href: "https://portfoliohamzamahamat.netlify.app",
  },
];

export const skills = [
  {
    kicker: "Front",
    title: "Développement Frontend",
    text: "Interfaces modernes et responsives.",
    tech: "React · Next.js · TypeScript · Tailwind · Bootstrap",
  },
  {
    kicker: "Back",
    title: "Développement Backend",
    text: "APIs, bases de données et logique métier.",
    tech: "Django · Python · Node.js",
  },
  {
    kicker: "Mobile",
    title: "Développement Mobile",
    text: "Applications Android et multiplateformes.",
    tech: "Flutter · React Native",
  },
];

export const education = [
  {
    year: "2024",
    title:
      "Licence en Génie Électrique — option Systèmes Informatiques et Logiciels",
    place: "UATM GASA-Formation, Bénin",
  },
  {
    year: "2021",
    title: "Baccalauréat scientifique, série D",
    place: "École scientifique La Renaissance, N'Djamena, Tchad",
  },
  {
    year: "2018",
    title: "Brevet d'Études du Premier Cycle (BEPC)",
    place: "École scientifique La Renaissance, N'Djamena, Tchad",
  },
  {
    year: "2014",
    title: "Certificat d'Études Primaires (CEP)",
    place: "École scientifique La Renaissance, N'Djamena, Tchad",
  },
];
