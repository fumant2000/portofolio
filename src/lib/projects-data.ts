export type ProjectStatus = "production" | "in-progress" | "prototype";

export interface Project {
  id: string;
  title: string;
  slug: string;
  /** Résumé court affiché sur les cartes */
  tagline: string;
  /** Description détaillée affichée sur la page projet */
  description: string;
  status: ProjectStatus;
  /** Rôle tenu sur le projet */
  role?: string;
  /** Période / année */
  year: string;
  /** Dégradé Tailwind pour la bannière (pas d'image à charger) */
  accent: string;
  tags: string[];
  techStack: string[];
  features: string[];
  links: {
    visit?: string;
    github?: string;
  };
}

/**
 * Projets d'Eric Tamba. Boolean Pro est le projet phare (en production) ;
 * les autres sont des projets personnels / d'apprentissage encore en cours.
 * Les slugs doivent rester uniques et URL-safe.
 */
export const projects: Project[] = [
  {
    id: "1",
    title: "Boolean Pro",
    slug: "boolean-pro",
    tagline: "Plateforme SaaS ERP / POS multi-tenant pour PME.",
    description:
      "Boolean Pro est une plateforme SaaS ERP / POS multi-tenant destinée aux PME (bar-restaurant, points de vente, retail). En tant que Tech Lead, je pilote l'équipe de développement et conçois le back-end (Symfony / PHP) ainsi qu'une partie de l'UX/UI. L'application repose sur une architecture offline-first multi-terminal (master / slave) avec synchronisation temps réel (Mercure / WebSocket) et persistance locale (ObjectBox), déployée en production sur données réelles avec des migrations non destructives. C'est mon plus gros succès à ce jour, et le projet sur lequel je continue de me concentrer.",
    status: "production",
    role: "Tech Lead & Développeur Full-Stack",
    year: "2023 — présent",
    accent: "from-indigo-500/30 via-violet-500/20 to-fuchsia-500/30",
    tags: ["SaaS", "ERP / POS", "Multi-tenant", "Offline-first"],
    techStack: [
      "Symfony",
      "PHP",
      "Flutter",
      "Vue.js",
      "Mercure",
      "WebSocket",
      "ObjectBox",
      "Docker",
    ],
    features: [
      "Architecture offline-first multi-terminal (master / slave)",
      "Synchronisation temps réel via Mercure / WebSocket",
      "Persistance locale des données (ObjectBox)",
      "Isolation multi-tenant pour plusieurs établissements",
      "Migrations non destructives sur données réelles en production",
      "Déploiement back-end, web et mobile (Play Store)",
    ],
    links: {},
  },
  {
    id: "2",
    title: "EduGrade",
    slug: "edugrade",
    tagline: "Outil de gestion et de suivi des notes scolaires.",
    description:
      "EduGrade est un projet personnel visant à faciliter la saisie, le calcul et le suivi des notes et évaluations. Il me sert de terrain d'expérimentation autour de la gestion de données scolaires et de la présentation de résultats. Le projet est encore en cours de développement.",
    status: "in-progress",
    year: "2024",
    accent: "from-emerald-500/30 via-teal-500/20 to-cyan-500/30",
    tags: ["Éducation", "Web", "Gestion"],
    techStack: ["HTML", "CSS", "JavaScript"],
    features: [
      "Saisie et organisation des notes par élève",
      "Calcul automatique des moyennes",
      "Suivi et visualisation des résultats",
    ],
    links: { github: "https://github.com/fumant2000/EduGrade" },
  },
  {
    id: "3",
    title: "SmartSpend",
    slug: "smartspend",
    tagline: "Application de suivi des dépenses personnelles.",
    description:
      "SmartSpend est une application de gestion des dépenses personnelles permettant d'enregistrer ses transactions, de les catégoriser et de garder un œil sur son budget. C'est un projet d'apprentissage encore en cours, l'occasion d'explorer le développement d'applications de gestion financière.",
    status: "in-progress",
    year: "2024",
    accent: "from-amber-500/30 via-orange-500/20 to-rose-500/30",
    tags: ["Finance", "Budget", "Desktop"],
    techStack: ["C#", ".NET"],
    features: [
      "Enregistrement et catégorisation des dépenses",
      "Suivi du budget par période",
      "Vue synthétique des transactions",
    ],
    links: { github: "https://github.com/fumant2000/SmartSpendv2" },
  },
  {
    id: "4",
    title: "Event Pass",
    slug: "event-pass",
    tagline: "Gestion de billets et d'accès pour événements.",
    description:
      "Event Pass explore la gestion des billets et le contrôle d'accès pour des événements : génération de billets, vérification et suivi des entrées. Un projet personnel en cours qui me permet de travailler la logique métier autour de la billetterie.",
    status: "in-progress",
    year: "2023",
    accent: "from-sky-500/30 via-blue-500/20 to-indigo-500/30",
    tags: ["Événementiel", "Mobile", "Billetterie"],
    techStack: ["Java", "Android"],
    features: [
      "Génération de billets pour un événement",
      "Vérification et contrôle des accès",
      "Suivi des entrées",
    ],
    links: { github: "https://github.com/fumant2000/event_pass" },
  },
  {
    id: "5",
    title: "Blog App",
    slug: "blog-app",
    tagline: "Application mobile de blog en Flutter (architecture BLoC).",
    description:
      "Blog App est une application mobile développée en Flutter pour mettre en pratique l'architecture BLoC et la gestion d'état. Elle permet de rédiger, consulter et organiser des articles. Un prototype qui consolide mes bases sur l'écosystème Flutter.",
    status: "prototype",
    year: "2023",
    accent: "from-cyan-500/30 via-sky-500/20 to-blue-500/30",
    tags: ["Mobile", "Flutter", "BLoC"],
    techStack: ["Flutter", "Dart", "BLoC"],
    features: [
      "Rédaction et consultation d'articles",
      "Gestion d'état avec le pattern BLoC",
      "Interface mobile responsive",
    ],
    links: { github: "https://github.com/fumant2000/blog_app" },
  },
  {
    id: "6",
    title: "Cook App",
    slug: "cook-app",
    tagline: "Site vitrine de recettes et plats camerounais.",
    description:
      "Cook App est un site vitrine dédié à la présentation de recettes et de plats camerounais. C'est un prototype qui met en avant la culture culinaire locale à travers une interface web simple et un back-end PHP.",
    status: "prototype",
    year: "2022",
    accent: "from-rose-500/30 via-red-500/20 to-orange-500/30",
    tags: ["Web", "Vitrine", "Cuisine"],
    techStack: ["PHP", "HTML", "CSS"],
    features: [
      "Présentation de recettes et plats locaux",
      "Interface vitrine responsive",
      "Back-end PHP",
    ],
    links: { github: "https://github.com/fumant2000/cook-app" },
  },
];

/** Métadonnées d'affichage par statut (libellé + couleurs) */
export const statusMeta: Record<
  ProjectStatus,
  { label: string; badge: string; dot: string }
> = {
  production: {
    label: "En production",
    badge: "bg-green-500/10 text-green-400 ring-1 ring-green-500/20",
    dot: "bg-green-500",
  },
  "in-progress": {
    label: "En cours",
    badge: "bg-amber-500/10 text-amber-400 ring-1 ring-amber-500/20",
    dot: "bg-amber-500",
  },
  prototype: {
    label: "Prototype",
    badge: "bg-sky-500/10 text-sky-400 ring-1 ring-sky-500/20",
    dot: "bg-sky-500",
  },
};

/** Retourne un projet par slug, ou null */
export function getProjectBySlug(slug: string | undefined | null): Project | null {
  const normalized = decodeURIComponent(String(slug ?? "")).trim();
  if (!normalized) return null;
  return projects.find((p) => p.slug === normalized) ?? null;
}

/** Retourne tous les slugs (utile pour generateStaticParams) */
export function getAllProjectSlugs(): string[] {
  return projects.map((p) => p.slug);
}

/** Retourne tous les projets (copie superficielle) */
export function getAllProjects(): Project[] {
  return [...projects];
}
