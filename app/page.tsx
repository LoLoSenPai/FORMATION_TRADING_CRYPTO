import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  BotOff,
  BrainCircuit,
  CheckCircle2,
  LineChart,
  ShieldAlert
} from "lucide-react";

import { CourseProgressOverview } from "@/components/lesson/CourseProgressOverview";
import { modules } from "@/data/modules";

const firstModule = modules.find((module) => module.slug === "tendance");

export default function HomePage() {
  return (
    <main>
      <section className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-[1.1fr_0.9fr] md:items-center md:py-20">
        <div>
          <div className="mb-6 inline-flex items-center gap-2 rounded-md border border-white/10 bg-white/[0.04] px-3 py-2 text-sm text-white/64">
            <BrainCircuit size={16} className="text-signal-green" />
            Formation courte pour débutants techniques
          </div>
          <h1 className="max-w-3xl text-4xl font-semibold tracking-normal text-white md:text-6xl">
            Apprendre le trading crypto comme un builder.
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-8 text-white/68 md:text-lg">
            Comprendre les signaux, les tester, et construire son propre système
            avec l'IA. Sans promesse de gains, sans bot magique, sans dashboard
            surchargé.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              className="inline-flex items-center justify-center gap-2 rounded-md bg-signal-green px-5 py-3 text-sm font-semibold text-black transition hover:bg-white"
              href="/modules/tendance"
            >
              Commencer la tendance
              <ArrowRight size={17} />
            </Link>
            <Link
              className="inline-flex items-center justify-center rounded-md border border-white/12 px-5 py-3 text-sm font-semibold text-white/78 transition hover:border-white/28 hover:text-white"
              href="/dashboard"
            >
              Voir le dashboard
            </Link>
          </div>
        </div>

        <div className="grid gap-4">
          <div className="rounded-lg border border-white/10 bg-ink-800/80 p-5 shadow-panel">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm text-white/50">Premier module</p>
                <h2 className="mt-1 text-2xl font-semibold text-white">
                  {firstModule?.title}
                </h2>
              </div>
              <LineChart className="text-signal-cyan" size={28} />
            </div>
            <div className="mt-6 grid gap-3">
              {[
                "Définition simple",
                "Graphique BTC fictif",
                "EMA 50 / EMA 200",
                "Mini quiz"
              ].map((item) => (
                <div
                  className="flex items-center gap-3 rounded-md border border-white/10 bg-black/20 p-3 text-sm text-white/72"
                  key={item}
                >
                  <CheckCircle2 className="text-signal-green" size={17} />
                  {item}
                </div>
              ))}
            </div>
          </div>
          <CourseProgressOverview modules={modules} />
        </div>
      </section>

      <section className="border-y border-white/10 bg-white/[0.025]">
        <div className="mx-auto grid max-w-6xl gap-4 px-5 py-10 md:grid-cols-3">
          <div className="rounded-lg border border-white/10 bg-black/20 p-5">
            <BarChart3 className="text-signal-cyan" size={24} />
            <h2 className="mt-4 text-lg font-semibold text-white">
              Concepts courts
            </h2>
            <p className="mt-2 text-sm leading-6 text-white/60">
              Chaque module répond à quoi, pourquoi, comment l'observer, ce
              qu'on peut en déduire et quand ça échoue.
            </p>
          </div>
          <div className="rounded-lg border border-white/10 bg-black/20 p-5">
            <ShieldAlert className="text-signal-amber" size={24} />
            <h2 className="mt-4 text-lg font-semibold text-white">
              Pas de gourou
            </h2>
            <p className="mt-2 text-sm leading-6 text-white/60">
              Les indicateurs sont traités comme des outils de contexte, jamais
              comme des signaux magiques.
            </p>
          </div>
          <div className="rounded-lg border border-white/10 bg-black/20 p-5">
            <BotOff className="text-signal-green" size={24} />
            <h2 className="mt-4 text-lg font-semibold text-white">
              Pas un bot
            </h2>
            <p className="mt-2 text-sm leading-6 text-white/60">
              Le MVP apprend à raisonner et tester. Aucune donnée réelle, aucun
              ordre, aucune promesse de performance.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
