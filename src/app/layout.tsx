import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Sidebar } from "@/components/Sidebar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Eric Tamba — Tech Lead & Développeur Full-Stack",
    template: "%s | Eric Tamba",
  },
  description:
    "Tech Lead & développeur full-stack. Je conçois et déploie des plateformes SaaS multi-tenant (ERP / POS) et j'intègre des agents IA pour accélérer le cycle de développement.",
  authors: [{ name: "Eric Tamba" }],
  keywords: [
    "Eric Tamba",
    "Tech Lead",
    "Full-Stack",
    "Symfony",
    "Flutter",
    "Next.js",
    "Boolean Pro",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <div className="flex min-h-screen">
          <Sidebar />
          <main className="flex-1 md:ml-64">{children}</main>
        </div>
      </body>
    </html>
  );
}
