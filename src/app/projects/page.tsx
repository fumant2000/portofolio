import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getAllProjects, statusMeta } from "@/lib/projects-data";

export const metadata: Metadata = { title: "Projets" };

// Icône GitHub (retirée de lucide-react) — SVG inline
const GithubMark = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
    <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
  </svg>
);

export default function ProjectsPage() {
  const projects = getAllProjects();

  return (
    <section className="flex min-h-screen w-full justify-center px-6 py-16 md:px-12 md:py-20 lg:px-16">
      <div className="w-full max-w-6xl">
        {/* En-tête */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold tracking-tight text-neutral-100 md:text-5xl">
            Projets
          </h1>
          <p className="mt-2 max-w-2xl text-neutral-400">
            Une sélection de projets — de Boolean Pro, ma plateforme SaaS en
            production, à mes projets personnels encore en cours. Certains sont
            volontairement présentés en l&apos;état, car toujours en évolution.
          </p>
        </div>

        {/* Grille */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((project) => {
            const status = statusMeta[project.status];
            return (
              <div
                key={project.id}
                className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-neutral-800 bg-neutral-900/50 transition-all duration-300 hover:border-neutral-700 hover:bg-neutral-900 hover:shadow-2xl hover:shadow-black/50"
              >
                {/* Bannière dégradée */}
                <Link
                  href={`/projects/${project.slug}`}
                  className={`relative flex aspect-[16/10] items-center justify-center bg-gradient-to-br ${project.accent}`}
                >
                  <span className="text-5xl font-black tracking-tight text-white/80">
                    {project.title.charAt(0)}
                  </span>
                  <span className="absolute right-3 top-3">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-medium backdrop-blur-md ${status.badge}`}
                    >
                      {status.label}
                    </span>
                  </span>
                </Link>

                {/* Contenu */}
                <div className="flex flex-1 flex-col p-6">
                  <Link href={`/projects/${project.slug}`}>
                    <h2 className="text-xl font-bold text-neutral-100 transition-colors group-hover:text-white">
                      {project.title}
                    </h2>
                  </Link>
                  <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-neutral-400">
                    {project.tagline}
                  </p>

                  {/* Tags */}
                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md bg-neutral-800 px-2.5 py-1 text-xs font-medium text-neutral-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Actions */}
                  <div className="mt-6 flex items-center justify-between border-t border-neutral-800 pt-4">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="inline-flex items-center gap-1 text-sm font-semibold text-neutral-200 transition-colors hover:text-white"
                    >
                      Détails
                      <ArrowUpRight size={16} />
                    </Link>
                    {project.links.github && (
                      <a
                        href={project.links.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Code source de ${project.title}`}
                        className="text-neutral-400 transition-colors hover:text-white"
                      >
                        <GithubMark className="h-5 w-5" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
