import type { Metadata } from "next";
import Link from "next/link";
import { Mail } from "lucide-react";

export const metadata: Metadata = { title: "À propos" };

const interests = [
  "FULL-STACK",
  "INGÉNIERIE IA",
  "SAAS / ERP",
  "OFFLINE-FIRST",
  "VEILLE TECH",
  "SPORT",
  "CINÉMA",
];

const techStack = [
  "Symfony",
  "PHP",
  "Flutter",
  "Vue.js",
  "Next.js",
  "Node.js",
  "Nest.js",
  "Docker",
  "PostgreSQL",
  "Mercure / WebSocket",
];

const email = "erictiobo17@gmail.com";

export default function AboutPage() {
  const gmailComposeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    email
  )}`;

  return (
    <section className="flex min-h-screen w-full items-start justify-center px-6 py-16 md:px-12 md:py-20 lg:px-16">
      <div className="w-full max-w-3xl">
        <h1 className="text-5xl font-bold tracking-tight text-neutral-100 md:text-6xl lg:text-7xl">
          À propos
        </h1>

        {/* Centres d'intérêt */}
        <div className="mt-6 flex flex-wrap gap-x-3 gap-y-2 text-sm font-medium tracking-wide text-neutral-400">
          {interests.map((item, i) => (
            <span key={item} className="flex items-center">
              {item}
              {i < interests.length - 1 && (
                <span className="ml-3 text-neutral-600">·</span>
              )}
            </span>
          ))}
        </div>

        {/* Stack technique */}
        <div className="mt-8 flex flex-wrap gap-3">
          {techStack.map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-neutral-800 bg-neutral-900/50 px-4 py-1.5 text-sm text-neutral-300 transition-colors hover:border-neutral-700 hover:text-neutral-100"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Sections */}
        <div className="mt-16 space-y-12">
          <section>
            <h2 className="text-2xl font-bold text-neutral-100">Qui suis-je</h2>
            <p className="mt-4 leading-relaxed text-neutral-400">
              Bonjour ! Je suis Eric, Tech Lead &amp; développeur full-stack basé
              à Douala, au Cameroun. Je conçois des logiciels depuis plusieurs
              années, de l&apos;architecture back-end aux interfaces mobiles et
              web, et je poursuis actuellement un Master en Génie Informatique à
              l&apos;ENSPD.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-neutral-100">
              Ce que je fais
            </h2>
            <p className="mt-4 leading-relaxed text-neutral-400">
              Je suis Tech Lead chez{" "}
              <span className="text-neutral-200">Boolean Pro</span>, où je pilote
              le développement et l&apos;architecture d&apos;une plateforme SaaS
              ERP / POS multi-tenant pour les PME (bar-restaurant, points de
              vente, retail). Je me concentre sur des produits réellement
              utilisés en conditions réelles — moins de démos, plus de
              production.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-neutral-100">Mon parcours</h2>
            <p className="mt-4 leading-relaxed text-neutral-400">
              Chez Boolean Pro (depuis 2023), j&apos;ai conçu une architecture
              offline-first multi-terminal (master / slave) avec synchronisation
              temps réel (Mercure / WebSocket) et persistance locale (ObjectBox),
              puis assuré la mise en production sur données réelles. Auparavant,
              j&apos;ai fait mes armes en support IT et intégration de solutions
              ERP chez Toltec Consulting et GESSIA.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-neutral-100">Vision</h2>
            <p className="mt-4 leading-relaxed text-neutral-400">
              Les LLM et les agents IA (Claude, Kimi) transforment la manière
              dont on construit les logiciels. Je m&apos;efforce de rester à la
              pointe de cette évolution pour automatiser le superflu et livrer
              plus vite, sans sacrifier la rigueur technique.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-neutral-100">
              En dehors du code
            </h2>
            <p className="mt-4 leading-relaxed text-neutral-400">
              Passionné de veille technologique, je pratique le sport et je suis
              amateur de cinéma. Leadership, travail d&apos;équipe et autonomie
              sont au cœur de ma façon de travailler.
            </p>
          </section>
        </div>

        {/* CTA */}
        <div className="mt-16 flex flex-wrap gap-4">
          <Link
            href="/contact"
            className="rounded-lg bg-neutral-100 px-6 py-3 text-sm font-semibold text-neutral-950 transition-all hover:scale-105 hover:bg-white active:scale-95"
          >
            Me contacter
          </Link>
          <a
            href={gmailComposeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 rounded-lg border border-neutral-800 bg-neutral-900 px-6 py-3 text-sm font-semibold text-neutral-100 transition-all hover:border-neutral-700 hover:bg-neutral-800"
          >
            <Mail className="h-4 w-4" />
            E-mail
          </a>
        </div>
      </div>
    </section>
  );
}
