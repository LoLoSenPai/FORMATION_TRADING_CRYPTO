"use client";

import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  CircleDot,
  Clock3,
  Lock,
  PlayCircle
} from "lucide-react";
import { useEffect, useState } from "react";

import {
  getModuleProgress,
  PROGRESS_UPDATED_EVENT,
  type ModuleProgress
} from "@/lib/progress";
import type { CourseModule } from "@/types/modules";

type ModuleCardProps = {
  module: CourseModule;
};

export function ModuleCard({ module }: ModuleCardProps) {
  const [progress, setProgress] = useState<ModuleProgress | null>(null);
  const isAvailable = module.status === "available";
  const isCompleted = progress?.completed ?? false;
  const hasStarted = progress?.started ?? false;
  const totalQuestions = module.content?.quiz.length ?? 0;

  useEffect(() => {
    function refreshProgress() {
      setProgress(getModuleProgress(module.slug));
    }

    refreshProgress();
    window.addEventListener(PROGRESS_UPDATED_EVENT, refreshProgress);
    window.addEventListener("storage", refreshProgress);

    return () => {
      window.removeEventListener(PROGRESS_UPDATED_EVENT, refreshProgress);
      window.removeEventListener("storage", refreshProgress);
    };
  }, [module.slug]);

  const statusLabel = !isAvailable
    ? "Bientôt"
    : isCompleted
      ? `Terminé ${progress?.quizScore ?? 0}/${totalQuestions}`
      : hasStarted
        ? "Commencé"
        : "Disponible";

  return (
    <article
      className={`rounded-lg border p-5 shadow-panel ${
        isCompleted
          ? "border-signal-green/35 bg-signal-green/12"
          : isAvailable
            ? "border-white/10 bg-white/[0.04]"
            : "border-white/10 bg-white/[0.035]"
      }`}
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm text-white/45">
            Module {module.order.toString().padStart(2, "0")}
          </p>
          <h2 className="mt-2 text-xl font-semibold text-white">{module.title}</h2>
        </div>
        <div
          className={`rounded-md border p-2 ${
            isCompleted
              ? "border-signal-green/35 text-signal-green"
              : hasStarted
                ? "border-signal-cyan/30 text-signal-cyan"
                : isAvailable
                  ? "border-white/12 text-white/62"
                  : "border-white/10 text-white/35"
          }`}
        >
          {isCompleted ? (
            <CheckCircle2 size={20} />
          ) : hasStarted ? (
            <CircleDot size={20} />
          ) : isAvailable ? (
            <PlayCircle size={20} />
          ) : (
            <Lock size={20} />
          )}
        </div>
      </div>

      <p className="mt-4 min-h-12 text-sm leading-6 text-white/62">
        {module.description}
      </p>

      <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <span
          className={`inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.16em] ${
            isCompleted
              ? "text-signal-green"
              : hasStarted
                ? "text-signal-cyan"
                : "text-white/42"
          }`}
        >
          <Clock3 size={14} />
          {statusLabel}
        </span>
        {isAvailable ? (
          <Link
            className="inline-flex items-center justify-center gap-2 rounded-md border border-white/12 px-3 py-2 text-sm font-semibold text-white/78 transition hover:border-white/28 hover:text-white"
            href={`/modules/${module.slug}`}
          >
            {hasStarted || isCompleted ? "Continuer" : "Ouvrir"}
            <ArrowRight size={15} />
          </Link>
        ) : null}
      </div>
    </article>
  );
}
