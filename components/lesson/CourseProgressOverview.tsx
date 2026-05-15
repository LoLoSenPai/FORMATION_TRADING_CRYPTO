"use client";

import Link from "next/link";
import { ArrowRight, BookOpenCheck, CircleDot, Trophy } from "lucide-react";
import { useEffect, useMemo, useState } from "react";

import {
  getCourseProgressStats,
  PROGRESS_UPDATED_EVENT,
  type CourseProgressStats
} from "@/lib/progress";
import type { CourseModule } from "@/types/modules";

type CourseProgressOverviewProps = {
  modules: CourseModule[];
};

export function CourseProgressOverview({ modules }: CourseProgressOverviewProps) {
  const availableModules = useMemo(
    () => modules.filter((module) => module.status === "available"),
    [modules]
  );
  const moduleSlugs = useMemo(
    () => availableModules.map((module) => module.slug),
    [availableModules]
  );
  const [stats, setStats] = useState<CourseProgressStats>(() => ({
    availableCount: availableModules.length,
    completedCount: 0,
    nextModuleSlug: availableModules[0]?.slug,
    startedCount: 0,
    progressPercent: 0
  }));

  useEffect(() => {
    function refreshStats() {
      setStats(getCourseProgressStats(moduleSlugs));
    }

    refreshStats();
    window.addEventListener(PROGRESS_UPDATED_EVENT, refreshStats);
    window.addEventListener("storage", refreshStats);

    return () => {
      window.removeEventListener(PROGRESS_UPDATED_EVENT, refreshStats);
      window.removeEventListener("storage", refreshStats);
    };
  }, [moduleSlugs]);

  const nextModule =
    availableModules.find((module) => module.slug === stats.nextModuleSlug) ??
    availableModules[0];

  return (
    <section className="rounded-lg border border-white/10 bg-ink-800/80 p-5 shadow-panel">
      <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
        <div>
          <p className="flex items-center gap-2 text-sm font-medium text-signal-green">
            <BookOpenCheck size={16} />
            Progression du parcours
          </p>
          <h2 className="mt-2 text-2xl font-semibold text-white">
            {stats.progressPercent}% complété
          </h2>
          <p className="mt-2 text-sm leading-6 text-white/58">
            {stats.completedCount}/{stats.availableCount} modules terminés sur cet appareil.
          </p>
        </div>

        <Link
          className="inline-flex items-center justify-center gap-2 rounded-md border border-white/12 px-4 py-3 text-sm font-semibold text-white/78 transition hover:border-white/28 hover:text-white"
          href={`/modules/${nextModule?.slug ?? "tendance"}`}
        >
          Continuer
          <ArrowRight size={16} />
        </Link>
      </div>

      <div className="mt-5 h-2 overflow-hidden rounded-full bg-white/10">
        <div
          className="h-full rounded-full bg-signal-green transition-all duration-500"
          style={{ width: `${stats.progressPercent}%` }}
        />
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-3">
        <div className="rounded-md border border-white/10 bg-black/20 p-3">
          <p className="text-xs text-white/48">Disponibles</p>
          <p className="mt-1 text-lg font-semibold text-white">
            {stats.availableCount}/{modules.length}
          </p>
        </div>
        <div className="rounded-md border border-white/10 bg-black/20 p-3">
          <p className="text-xs text-white/48">Commencés</p>
          <p className="mt-1 flex items-center gap-2 text-lg font-semibold text-white">
            <CircleDot size={16} className="text-signal-cyan" />
            {stats.startedCount}
          </p>
        </div>
        <div className="rounded-md border border-white/10 bg-black/20 p-3">
          <p className="text-xs text-white/48">Terminés</p>
          <p className="mt-1 flex items-center gap-2 text-lg font-semibold text-white">
            <Trophy size={16} className="text-signal-amber" />
            {stats.completedCount}
          </p>
        </div>
      </div>
    </section>
  );
}
