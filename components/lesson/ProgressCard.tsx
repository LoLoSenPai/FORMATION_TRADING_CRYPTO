"use client";

import { useEffect, useState } from "react";
import { CircleCheck, CircleDashed, RotateCcw } from "lucide-react";

import {
  getModuleProgress,
  markModuleStarted,
  PROGRESS_UPDATED_EVENT,
  type ModuleProgress
} from "@/lib/progress";

type ProgressCardProps = {
  moduleSlug: string;
  totalQuestions: number;
  markStarted?: boolean;
};

export function ProgressCard({
  moduleSlug,
  totalQuestions,
  markStarted = true
}: ProgressCardProps) {
  const [progress, setProgress] = useState<ModuleProgress | null>(null);

  useEffect(() => {
    setProgress(
      markStarted ? markModuleStarted(moduleSlug) : getModuleProgress(moduleSlug)
    );

    function handleProgressUpdate() {
      setProgress(getModuleProgress(moduleSlug));
    }

    window.addEventListener(PROGRESS_UPDATED_EVENT, handleProgressUpdate);
    return () => {
      window.removeEventListener(PROGRESS_UPDATED_EVENT, handleProgressUpdate);
    };
  }, [moduleSlug]);

  const hasStarted = progress?.started ?? false;
  const score = progress?.quizScore ?? 0;
  const isCompleted = progress?.completed ?? false;
  const progressValue = isCompleted ? 100 : hasStarted ? 35 : 0;

  return (
    <aside className="rounded-lg border border-white/10 bg-ink-800/80 p-5 shadow-panel">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-white/55">Progression locale</p>
          <h2 className="mt-1 text-2xl font-semibold text-white">
            {isCompleted
              ? "Module terminé"
              : hasStarted
                ? "Module commencé"
                : "Pas encore commencé"}
          </h2>
        </div>
        <div className="rounded-md border border-white/10 bg-white/[0.04] p-2 text-signal-green">
          {isCompleted ? <CircleCheck size={22} /> : <CircleDashed size={22} />}
        </div>
      </div>

      <div className="mt-5 h-2 overflow-hidden rounded-full bg-white/10">
        <div
          className="h-full rounded-full bg-signal-green transition-all duration-500"
          style={{ width: `${progressValue}%` }}
        />
      </div>

      <div className="mt-5 grid grid-cols-2 gap-3 text-sm">
        <div className="rounded-md border border-white/10 bg-black/20 p-3">
          <p className="text-white/48">Quiz</p>
          <p className="mt-1 font-semibold text-white">
            {isCompleted ? `${score}/${totalQuestions}` : "À faire"}
          </p>
        </div>
        <div className="rounded-md border border-white/10 bg-black/20 p-3">
          <p className="text-white/48">Stockage</p>
          <p className="mt-1 font-semibold text-white">localStorage</p>
        </div>
      </div>

      <p className="mt-4 flex gap-2 text-xs leading-5 text-white/45">
        <RotateCcw className="mt-0.5 shrink-0" size={14} />
        La progression reste sur cet appareil. Aucun compte n'est requis pour le MVP.
      </p>
    </aside>
  );
}
