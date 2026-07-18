import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Check } from "lucide-react";
import {
  getAllProjectSlugs,
  getProjectBySlug,
  statusMeta,
} from "@/lib/projects-data";

// Icône GitHub (retirée de lucide-react) — SVG inline
const GithubMark = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
    <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
  </svg>
);

// Génère les pages statiques pour chaque projet au build
export function generateStaticParams() {
  return getAllProjectSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Projet introuvable" };
  return { title: project.title, description: project.tagline };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) notFound();

  const status = statusMeta[project.status];

  return (
    <div className="relative min-h-screen px-4 pb-20 pt-16 antialiased sm:px-6 lg:px-8">
      <div className="relative z-10 mx-auto max-w-5xl">
        {/* Retour */}
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 text-neutral-400 transition-colors hover:text-neutral-200"
        >
          <ArrowLeft className="h-4 w-4" />
          Retour aux projets
        </Link>

        {/* En-tête */}
        <header className="mt-8 mb-10">
          <div className="mb-4 flex flex-wrap items-center gap-4">
            <h1 className="text-3xl font-bold text-neutral-100 sm:text-4xl lg:text-5xl">
              {project.title}
            </h1>
            <span
              className={`rounded-full px-3 py-1 text-sm font-medium ${status.badge}`}
            >
              {status.label}
            </span>
          </div>
          <p className="mb-6 max-w-3xl text-lg text-neutral-400">
            {project.tagline}
          </p>

          {/* Tags */}
          <div className="mb-8 flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-neutral-800 px-3 py-1 text-sm font-medium text-neutral-300"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Actions */}
          <div className="flex flex-wrap gap-3">
            {project.links.visit && (
              <a
                href={project.links.visit}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-neutral-100 px-5 py-3 text-sm font-semibold text-neutral-900 transition-all hover:scale-105 hover:bg-white"
              >
                Voir le projet
                <ArrowUpRight className="h-4 w-4" />
              </a>
            )}
            {project.links.github && (
              <a
                href={project.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-neutral-700 bg-neutral-900 px-5 py-3 text-sm font-semibold text-neutral-300 transition-all hover:border-neutral-600 hover:bg-neutral-800 hover:text-neutral-100"
              >
                <GithubMark className="h-4 w-4" />
                Code source
              </a>
            )}
          </div>
        </header>

        {/* Bannière dégradée */}
        <div
          className={`mb-12 flex aspect-video items-center justify-center overflow-hidden rounded-2xl border border-neutral-800 bg-gradient-to-br ${project.accent}`}
        >
          <span className="text-8xl font-black tracking-tight text-white/80">
            {project.title.charAt(0)}
          </span>
        </div>

        {/* Grille principale */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          {/* Contenu principal */}
          <div className="space-y-12 lg:col-span-2">
            <section>
              <h2 className="mb-6 text-2xl font-bold text-neutral-100">
                À propos du projet
              </h2>
              <p className="leading-relaxed text-neutral-400">
                {project.description}
              </p>
            </section>

            <section>
              <h2 className="mb-6 text-2xl font-bold text-neutral-100">
                Fonctionnalités clés
              </h2>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {project.features.map((feature) => (
                  <div
                    key={feature}
                    className="rounded-lg border border-neutral-800 bg-neutral-900/50 p-4 transition-colors hover:border-neutral-700"
                  >
                    <div className="flex items-start gap-3">
                      <span className="mt-0.5 rounded-full bg-blue-500/10 p-1">
                        <Check className="h-3 w-3 text-blue-400" />
                      </span>
                      <span className="text-sm text-neutral-300">{feature}</span>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Sidebar */}
          <aside className="space-y-8">
            <div className="rounded-2xl border border-neutral-800 bg-neutral-900/50 p-6">
              <h3 className="mb-4 text-xl font-bold text-neutral-100">
                Stack technique
              </h3>
              <div className="flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md bg-neutral-800 px-3 py-1.5 text-sm font-medium text-neutral-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-neutral-800 bg-neutral-900/50 p-6">
              <h3 className="mb-4 text-xl font-bold text-neutral-100">
                Informations
              </h3>
              <dl className="space-y-4 text-sm">
                {project.role && (
                  <div>
                    <dt className="mb-1 text-neutral-500">Rôle</dt>
                    <dd className="text-neutral-300">{project.role}</dd>
                  </div>
                )}
                <div>
                  <dt className="mb-1 text-neutral-500">Période</dt>
                  <dd className="text-neutral-300">{project.year}</dd>
                </div>
                <div>
                  <dt className="mb-1 text-neutral-500">Statut</dt>
                  <dd className="text-neutral-300">{status.label}</dd>
                </div>
              </dl>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
