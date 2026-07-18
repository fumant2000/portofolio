import type { Metadata } from "next";
import { Timeline } from "@/components/ui/timeline";

export const metadata: Metadata = { title: "Expérience" };

interface Item {
  role: string;
  company: string;
  location: string;
  period: string;
  points: string[];
  tags?: string[];
}

// Une entrée de timeline : carte détaillée d'une expérience
function EntryCard({ item }: { item: Item }) {
  return (
    <div className="rounded-2xl border border-neutral-800 bg-neutral-900/50 p-6">
      <h4 className="text-lg font-bold text-neutral-100">{item.role}</h4>
      <p className="mt-1 text-sm text-neutral-400">
        <span className="text-neutral-200">{item.company}</span> · {item.location}
      </p>
      <p className="mt-0.5 text-xs uppercase tracking-widest text-neutral-500">
        {item.period}
      </p>
      <ul className="mt-4 space-y-2">
        {item.points.map((point) => (
          <li
            key={point}
            className="flex items-start gap-3 text-sm leading-relaxed text-neutral-400"
          >
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-neutral-600" />
            {point}
          </li>
        ))}
      </ul>
      {item.tags && (
        <div className="mt-4 flex flex-wrap gap-2">
          {item.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-md bg-neutral-800 px-2.5 py-1 text-xs font-medium text-neutral-300"
            >
              {tag}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

const experiences: { title: string; item: Item }[] = [
  {
    title: "2023 — Présent",
    item: {
      role: "Tech Lead & Développeur Full-Stack",
      company: "Boolean Pro",
      location: "Douala",
      period: "Août 2023 — Présent",
      points: [
        "Pilotage technique et management de l'équipe de développement des produits logiciels.",
        "Conception et déploiement du back-end (Symfony / PHP) et d'une partie de l'UX/UI de la plateforme SaaS ERP / POS multi-tenant.",
        "Architecture offline-first multi-terminal (master / slave) avec synchronisation temps réel (Mercure / WebSocket) et persistance locale (ObjectBox).",
        "Mise en production de l'infrastructure (back-end, web, Play Store) avec migrations non destructives sur données réelles.",
        "Collaboration avec les équipes commerciales pour le déploiement terrain et la formation des clients.",
      ],
      tags: ["Symfony", "Flutter", "Mercure", "ObjectBox", "Docker"],
    },
  },
  {
    title: "2023",
    item: {
      role: "Stagiaire Technicien IT & Support client",
      company: "Toltec Consulting",
      location: "Douala",
      period: "Juin 2023 — Août 2023",
      points: [
        "Installation et configuration de solutions internes chez différents clients.",
        "Assistance et intégration des solutions de l'entreprise auprès des clients.",
      ],
      tags: ["Support IT", "Déploiement"],
    },
  },
  {
    title: "2022 — 2023",
    item: {
      role: "Stagiaire IT & Développement logiciel",
      company: "GESSIA SARL",
      location: "Douala",
      period: "Juillet 2022 — Juin 2023",
      points: [
        "Intervention et installation de réseaux clients.",
        "Intégration d'une solution ERP de gestion (déploiement serveur et postes clients).",
        "Montée en compétences en développement logiciel.",
      ],
      tags: ["ERP", "Réseaux"],
    },
  },
  {
    title: "Formation",
    item: {
      role: "Master 1 — Génie Informatique / Software Engineering",
      company: "ENSPD (École Nationale Supérieure Polytechnique de Douala)",
      location: "Douala",
      period: "En cours — 2026",
      points: [
        "Ingénierie logicielle : architecture, conception et étude des roadmaps de développement.",
        "Ergonomie logicielle (personas, prototypage) et forensic / DFIR.",
        "Licence en Génie Informatique — IUT Fotso Victor, Bandjoun (2019). Projet de fin d'études : serre intelligente (Arduino) pilotée via une application mobile Flutter.",
      ],
      tags: ["Software Engineering", "DFIR"],
    },
  },
];

export default function ExperiencePage() {
  const data = experiences.map(({ title, item }) => ({
    title,
    content: <EntryCard item={item} />,
  }));

  return (
    <div className="min-h-screen pt-16">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <h1 className="text-4xl font-bold tracking-tight text-neutral-100 md:text-5xl">
          Expérience
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-neutral-400">
          Mon parcours professionnel et académique — du support IT à la
          direction technique de Boolean Pro.
        </p>
      </div>
      <Timeline data={data} />
    </div>
  );
}
