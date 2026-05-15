import Link from "next/link";
import { ArrowRight, Clock3, Lock, PlayCircle } from "lucide-react";

import { CourseProgressOverview } from "@/components/lesson/CourseProgressOverview";
import { modules } from "@/data/modules";

const availableModules = modules.filter((module) => module.status === "available");

export default function ModulesPage() {
  return (
    <main className="mx-auto max-w-6xl px-5 py-12">
      <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-sm font-medium text-signal-green">Parcours MVP</p>
          <h1 className="mt-2 text-4xl font-semibold text-white">Modules</h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-white/64">
            {availableModules.length} modules courts pour comprendre les signaux
            crypto avant de penser dashboard, backtest ou automatisation.
          </p>
        </div>
        <Link
          className="inline-flex items-center justify-center gap-2 rounded-md bg-signal-green px-5 py-3 text-sm font-semibold text-black transition hover:bg-white"
          href="/modules/tendance"
        >
          Reprendre le premier module
          <ArrowRight size={17} />
        </Link>
      </div>

      <div className="mt-8">
        <CourseProgressOverview modules={modules} />
      </div>

      <div className="mt-10 grid gap-4 md:grid-cols-2">
        {modules.map((module) => {
          const isAvailable = module.status === "available";

          return (
            <article
              className={`rounded-lg border p-5 shadow-panel ${
                isAvailable
                  ? "border-signal-green/25 bg-signal-green/10"
                  : "border-white/10 bg-white/[0.035]"
              }`}
              key={module.slug}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm text-white/45">
                    Module {module.order.toString().padStart(2, "0")}
                  </p>
                  <h2 className="mt-2 text-xl font-semibold text-white">
                    {module.title}
                  </h2>
                </div>
                <div
                  className={`rounded-md border p-2 ${
                    isAvailable
                      ? "border-signal-green/25 text-signal-green"
                      : "border-white/10 text-white/35"
                  }`}
                >
                  {isAvailable ? <PlayCircle size={20} /> : <Lock size={20} />}
                </div>
              </div>

              <p className="mt-4 min-h-12 text-sm leading-6 text-white/62">
                {module.description}
              </p>

              <div className="mt-5 flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.16em] text-white/42">
                  <Clock3 size={14} />
                  {isAvailable ? "Disponible" : "Bientôt"}
                </span>
                {isAvailable ? (
                  <Link
                    className="inline-flex items-center gap-2 rounded-md border border-white/12 px-3 py-2 text-sm font-semibold text-white/78 transition hover:border-white/28 hover:text-white"
                    href={`/modules/${module.slug}`}
                  >
                    Ouvrir
                    <ArrowRight size={15} />
                  </Link>
                ) : null}
              </div>
            </article>
          );
        })}
      </div>
    </main>
  );
}
