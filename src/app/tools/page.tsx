"use client";

import Image from "next/image";
import { CometCard } from "@/components/ui/comet-card";

interface Tool {
  name: string;
  category: string;
  href: string;
  /** Icône webp dans /public ; sinon on affiche une tuile de repli */
  icon?: string;
  /** Dégradé Tailwind pour la tuile de repli */
  accent?: string;
}

const tools: Tool[] = [
  { name: "Claude AI", category: "Agent IA", icon: "/claude.webp", href: "https://claude.ai" },
  { name: "Kimi", category: "Agent IA", icon: "/kimi-color.png", href: "https://kimi.moonshot.cn" },
  { name: "Cursor", category: "IDE", icon: "/cursor.webp", href: "https://cursor.sh" },
  { name: "VS Code", category: "IDE", icon: "/vscode.webp", href: "https://code.visualstudio.com" },
  { name: "Android Studio", category: "IDE · Flutter", icon: "/android.webp", href: "https://developer.android.com/studio" },
  { name: "ChatGPT", category: "Assistant IA", icon: "/chatgpt.webp", href: "https://chat.openai.com" },
  { name: "Gemini", category: "Assistant IA", icon: "/gemini.webp", href: "https://gemini.google.com" },
  { name: "Perplexity", category: "Recherche", icon: "/perplexity.webp", href: "https://perplexity.ai" },
  { name: "Docker", category: "DevOps", icon: "/docker.png", href: "https://www.docker.com" },
  { name: "Grafana", category: "Monitoring", icon: "/graphana.jpeg", href: "https://grafana.com" },
  { name: "Squash TM", category: "Tests / QA", icon: "/squash.png", href: "https://www.squashtest.com" },
  { name: "Notion", category: "Productivité", icon: "/notion.webp", href: "https://notion.so" },
  { name: "Slack", category: "Communication", icon: "/slack.webp", href: "https://slack.com" },
];

export default function ToolsPage() {
  return (
    <section className="flex min-h-screen w-full justify-center px-6 py-16 md:px-12 md:py-20 lg:px-16">
      <div className="w-full max-w-6xl">
        {/* En-tête */}
        <div className="mb-12">
          <h1 className="mb-2 text-4xl font-bold leading-none tracking-tight text-neutral-100 md:text-5xl">
            Outils
          </h1>
          <p className="text-neutral-400">
            Les outils et plateformes que j&apos;utilise au quotidien pour
            concevoir, coder, tester et déployer — avec une place grandissante
            pour les agents IA.
          </p>
        </div>

        {/* Grille */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {tools.map((tool) => (
            <CometCard key={tool.name}>
              <a
                href={tool.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex w-full cursor-pointer items-center gap-4 rounded-2xl border border-white/10 bg-neutral-900/40 p-4 transition-all duration-300 hover:bg-neutral-900/70"
              >
                <div className="relative h-12 w-12 shrink-0">
                  {tool.icon ? (
                    <Image
                      src={tool.icon}
                      alt={tool.name}
                      fill
                      sizes="48px"
                      className="rounded-lg object-contain transition-transform duration-300 group-hover:scale-110"
                    />
                  ) : (
                    <span
                      className={`flex h-full w-full items-center justify-center rounded-lg bg-gradient-to-br ${
                        tool.accent ?? "from-neutral-700 to-neutral-800"
                      } text-lg font-bold text-white transition-transform duration-300 group-hover:scale-110`}
                    >
                      {tool.name.charAt(0)}
                    </span>
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-base font-medium text-neutral-100">
                    {tool.name}
                  </p>
                  <p className="text-xs text-neutral-500 group-hover:text-neutral-400">
                    {tool.category}
                  </p>
                </div>
              </a>
            </CometCard>
          ))}
        </div>
      </div>
    </section>
  );
}
