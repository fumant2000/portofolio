"use client";

import { useState } from "react";
import emailjs from "@emailjs/browser";
import { Mail, Send, Loader2, Check, AlertCircle } from "lucide-react";
import { cn } from "@/lib/utils";

const EMAIL = "erictiobo17@gmail.com";

const SERVICE_ID = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
const TEMPLATE_ID = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
const PUBLIC_KEY = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;
const emailjsReady = Boolean(SERVICE_ID && TEMPLATE_ID && PUBLIC_KEY);

// Icônes de marque (retirées de lucide-react) — SVG inline
const GithubMark = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
    <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
  </svg>
);

const LinkedinMark = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);

const contactMethods = [
  { label: "Email", value: EMAIL, href: `mailto:${EMAIL}`, Icon: Mail },
  {
    label: "GitHub",
    value: "github.com/fumant2000",
    href: "https://github.com/fumant2000",
    Icon: GithubMark,
  },
  {
    label: "LinkedIn",
    value: "in/eric-tamba",
    href: "https://www.linkedin.com/in/eric-tamba-159540219",
    Icon: LinkedinMark,
  },
];

type Status = "idle" | "sending" | "success" | "error";
type Fields = { name: string; email: string; subject: string; message: string };

const empty: Fields = { name: "", email: "", subject: "", message: "" };

export default function ContactPage() {
  const [form, setForm] = useState<Fields>(empty);
  const [focused, setFocused] = useState<string | null>(null);
  const [status, setStatus] = useState<Status>("idle");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const labelClass = (field: keyof Fields) =>
    cn(
      "pointer-events-none absolute left-4 transition-all",
      focused === field || form[field]
        ? "-top-2.5 rounded-2xl bg-neutral-800 px-2 text-xs text-neutral-400"
        : "top-4 text-neutral-500"
    );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");

    // Repli mailto si emailjs n'est pas configuré
    if (!emailjsReady) {
      const body = `${form.message}\n\n— ${form.name} (${form.email})`;
      window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(
        form.subject
      )}&body=${encodeURIComponent(body)}`;
      setStatus("idle");
      return;
    }

    try {
      await emailjs.send(
        SERVICE_ID!,
        TEMPLATE_ID!,
        {
          from_name: form.name,
          from_email: form.email,
          subject: form.subject,
          message: form.message,
        },
        { publicKey: PUBLIC_KEY! }
      );
      setStatus("success");
      setForm(empty);
    } catch {
      setStatus("error");
    }
  };

  return (
    <section className="flex min-h-screen w-full items-start justify-center px-6 py-16 md:px-12 md:py-20 lg:px-16">
      <div className="w-full max-w-2xl">
        {/* En-tête */}
        <div className="mb-12">
          <h1 className="text-5xl font-bold tracking-tight text-neutral-100 md:text-6xl">
            Contact
          </h1>
          <p className="mt-4 text-lg text-neutral-400">
            Ouvert aux collaborations et projets ambitieux. Écrivez-moi, je vous
            réponds rapidement.
          </p>
        </div>

        {/* Moyens de contact */}
        <div className="mb-12 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {contactMethods.map(({ label, value, href, Icon }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("mailto") ? undefined : "_blank"}
              rel="noopener noreferrer"
              className="group flex items-center gap-4 rounded-xl border border-neutral-800 bg-neutral-900/30 p-4 transition-all hover:border-neutral-700 hover:bg-neutral-900/50"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-neutral-800 text-neutral-300 transition-colors group-hover:bg-neutral-700 group-hover:text-neutral-100">
                <Icon className="h-5 w-5" />
              </span>
              <span className="min-w-0">
                <span className="block text-sm font-medium text-neutral-500">
                  {label}
                </span>
                <span className="block truncate text-neutral-200">{value}</span>
              </span>
            </a>
          ))}
        </div>

        {/* Formulaire */}
        <form
          onSubmit={handleSubmit}
          className="space-y-6 rounded-2xl border border-neutral-800 bg-neutral-900/30 p-6 md:p-8"
        >
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="relative">
              <input
                type="text"
                id="name"
                name="name"
                value={form.name}
                onChange={handleChange}
                onFocus={() => setFocused("name")}
                onBlur={() => setFocused(null)}
                required
                placeholder="Nom"
                className="peer w-full rounded-xl border border-neutral-800 bg-neutral-900/50 px-4 py-4 text-neutral-100 outline-none transition-all placeholder:text-transparent focus:border-neutral-600 focus:bg-neutral-900 focus:ring-1 focus:ring-neutral-600"
              />
              <label htmlFor="name" className={labelClass("name")}>
                Nom
              </label>
            </div>
            <div className="relative">
              <input
                type="email"
                id="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                onFocus={() => setFocused("email")}
                onBlur={() => setFocused(null)}
                required
                placeholder="Email"
                className="peer w-full rounded-xl border border-neutral-800 bg-neutral-900/50 px-4 py-4 text-neutral-100 outline-none transition-all placeholder:text-transparent focus:border-neutral-600 focus:bg-neutral-900 focus:ring-1 focus:ring-neutral-600"
              />
              <label htmlFor="email" className={labelClass("email")}>
                Email
              </label>
            </div>
          </div>

          <div className="relative">
            <input
              type="text"
              id="subject"
              name="subject"
              value={form.subject}
              onChange={handleChange}
              onFocus={() => setFocused("subject")}
              onBlur={() => setFocused(null)}
              required
              placeholder="Sujet"
              className="peer w-full rounded-xl border border-neutral-800 bg-neutral-900/50 px-4 py-4 text-neutral-100 outline-none transition-all placeholder:text-transparent focus:border-neutral-600 focus:bg-neutral-900 focus:ring-1 focus:ring-neutral-600"
            />
            <label htmlFor="subject" className={labelClass("subject")}>
              Sujet
            </label>
          </div>

          <div className="relative">
            <textarea
              id="message"
              name="message"
              value={form.message}
              onChange={handleChange}
              onFocus={() => setFocused("message")}
              onBlur={() => setFocused(null)}
              required
              rows={6}
              placeholder="Message"
              className="peer w-full resize-none rounded-xl border border-neutral-800 bg-neutral-900/50 px-4 py-4 text-neutral-100 outline-none transition-all placeholder:text-transparent focus:border-neutral-600 focus:bg-neutral-900 focus:ring-1 focus:ring-neutral-600"
            />
            <label htmlFor="message" className={labelClass("message")}>
              Message
            </label>
          </div>

          {/* États */}
          {status === "success" && (
            <p className="flex items-center gap-2 text-sm text-green-400">
              <Check className="h-4 w-4" />
              Message envoyé, merci ! Je vous réponds au plus vite.
            </p>
          )}
          {status === "error" && (
            <p className="flex items-center gap-2 text-sm text-red-400">
              <AlertCircle className="h-4 w-4" />
              Une erreur est survenue. Réessayez ou écrivez-moi directement.
            </p>
          )}

          <button
            type="submit"
            disabled={status === "sending"}
            className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-neutral-100 px-8 py-4 text-sm font-semibold text-neutral-950 transition-all hover:bg-white active:scale-[0.98] disabled:opacity-60 md:w-auto"
          >
            {status === "sending" ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Envoi…
              </>
            ) : (
              <>
                Envoyer le message
                <Send className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </>
            )}
          </button>

          {!emailjsReady && (
            <p className="text-center text-xs text-neutral-500">
              Astuce : configurez EmailJS pour l&apos;envoi direct, sinon le
              bouton ouvre votre messagerie.
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
