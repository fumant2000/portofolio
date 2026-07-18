import { Construction } from "lucide-react";

/**
 * Écran temporaire pour les routes en cours de construction.
 * Sera remplacé par le vrai contenu dans les étapes suivantes.
 */
export function PagePlaceholder({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <section className="flex min-h-screen flex-col justify-center px-8 py-20 md:px-16">
      <p className="text-sm font-medium uppercase tracking-widest text-neutral-500">
        {title}
      </p>
      <h1 className="mt-4 text-4xl font-bold tracking-tight md:text-6xl">
        {title}
      </h1>
      <p className="mt-6 max-w-2xl text-base leading-relaxed text-neutral-300 md:text-lg">
        {description}
      </p>
      <div className="mt-8 inline-flex w-fit items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-neutral-400">
        <Construction size={16} />
        Section en construction
      </div>
    </section>
  );
}
