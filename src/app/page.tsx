import Link from "next/link";
import { ArrowRight, Mail, Sparkles } from "lucide-react";
import { Spotlight } from "@/components/ui/spotlight";

const techStack = [
  "Symfony / PHP",
  "Flutter / Dart",
  "Vue.js / Next.js",
  "Node.js / Nest.js",
  "Docker",
  "Agents IA",
];

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-neutral-950">
      {/* Grille de fond */}
      <div className="pointer-events-none absolute inset-0 -z-20 select-none [background-image:linear-gradient(to_right,#171717_1px,transparent_1px),linear-gradient(to_bottom,#171717_1px,transparent_1px)] [background-size:40px_40px]" />
      {/* Dégradé de fond */}
      <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-black/40 via-transparent to-black/60" />
      {/* Spotlight */}
      <Spotlight
        className="-top-40 left-0 md:-top-20 md:left-60"
        fill="white"
      />

      <section className="relative z-10 mx-auto max-w-4xl px-6 pt-24 pb-20 md:px-12 md:pt-28">
        {/* Badge disponibilité */}
        <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-sm text-neutral-300 backdrop-blur">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
          </span>
          Douala, Cameroun · Ouvert aux collaborations
        </div>

        {/* Hero */}
        <h1 className="mt-8 text-5xl font-extrabold leading-[0.95] tracking-tight text-neutral-100 md:text-7xl">
          Eric Tamba
        </h1>
        <h2 className="mt-4 text-2xl font-medium text-neutral-300 md:text-3xl">
          Tech Lead &amp; Développeur Full-Stack
        </h2>

        {/* Paragraphe */}
        <p className="mt-6 max-w-2xl text-base leading-7 text-neutral-300 md:text-lg">
          Je transforme des idées floues en produits en{" "}
          <em className="not-italic text-white">production</em>. Je conçois et
          déploie des plateformes SaaS multi-tenant (ERP / POS), du back-end aux
          interfaces mobiles et web. J&apos;intègre aujourd&apos;hui des agents
          IA (Claude, Kimi) pour accélérer le cycle de développement.
        </p>

        {/* Carte Boolean Pro mise en avant */}
        <Link
          href="/projects"
          className="group mt-8 block max-w-2xl rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-sm transition-all hover:border-white/25 hover:bg-white/10"
        >
          <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-neutral-400">
            <Sparkles size={14} className="text-amber-300" />
            Projet phare
          </div>
          <div className="mt-2 flex items-center justify-between gap-4">
            <div className="min-w-0">
              <p className="text-lg font-semibold text-white">Boolean Pro</p>
              <p className="mt-1 text-sm text-neutral-400">
                Plateforme SaaS ERP / POS multi-tenant, offline-first et
                synchronisée en temps réel. Mon plus gros succès à ce jour.
              </p>
            </div>
            <ArrowRight
              size={20}
              className="shrink-0 text-neutral-400 transition-transform group-hover:translate-x-1 group-hover:text-white"
            />
          </div>
        </Link>

        {/* Stack technique */}
        <div className="mt-10 flex flex-wrap gap-3">
          {techStack.map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-neutral-800 bg-neutral-900/50 px-4 py-1.5 text-sm text-neutral-300 transition-colors hover:border-neutral-700 hover:text-neutral-100"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-12 flex flex-wrap gap-4">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 rounded-lg bg-neutral-100 px-6 py-3 text-sm font-semibold text-neutral-950 transition-all hover:scale-105 hover:bg-white active:scale-95"
          >
            Voir mes projets
            <ArrowRight size={16} />
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-lg border border-neutral-800 bg-neutral-900 px-6 py-3 text-sm font-semibold text-neutral-100 transition-all hover:border-neutral-700 hover:bg-neutral-800"
          >
            <Mail size={16} />
            Me contacter
          </Link>
        </div>
      </section>
    </div>
  );
}
