import type { Metadata } from "next";
import Link from "next/link";
import { BookOpenText, LayoutDashboard, PanelsTopLeft } from "lucide-react";

import "./globals.css";

export const metadata: Metadata = {
  title: "Crypto Builder Trading",
  description:
    "MVP pédagogique pour apprendre les bases du trading crypto comme un builder."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body>
        <div className="min-h-screen">
          <header className="sticky top-0 z-20 border-b border-white/10 bg-ink-950/82 backdrop-blur">
            <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
              <Link className="flex items-center gap-3" href="/">
                <span className="flex h-9 w-9 items-center justify-center rounded-md border border-signal-green/30 bg-signal-green/12 text-signal-green">
                  <PanelsTopLeft size={18} />
                </span>
                <span>
                  <span className="block text-sm font-semibold text-white">
                    Crypto Builder
                  </span>
                  <span className="block text-xs text-white/45">
                    Trading pédagogique
                  </span>
                </span>
              </Link>
              <div className="flex items-center gap-2">
                <Link
                  className="hidden rounded-md px-3 py-2 text-sm font-medium text-white/62 transition hover:text-white sm:inline-flex"
                  href="/"
                >
                  Accueil
                </Link>
                <Link
                  className="hidden items-center gap-2 rounded-md px-3 py-2 text-sm font-medium text-white/62 transition hover:text-white sm:inline-flex"
                  href="/dashboard"
                >
                  <LayoutDashboard size={16} />
                  Dashboard
                </Link>
                <Link
                  className="inline-flex items-center gap-2 rounded-md border border-white/12 px-3 py-2 text-sm font-semibold text-white/78 transition hover:border-white/28 hover:text-white"
                  href="/modules"
                >
                  <BookOpenText size={16} />
                  Modules
                </Link>
              </div>
            </nav>
          </header>
          {children}
        </div>
      </body>
    </html>
  );
}
