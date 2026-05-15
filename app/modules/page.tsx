import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { CourseProgressOverview } from "@/components/lesson/CourseProgressOverview";
import { ModuleCard } from "@/components/lesson/ModuleCard";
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
          return <ModuleCard key={module.slug} module={module} />;
        })}
      </div>
    </main>
  );
}
