"use client";

import Link from "next/link";
import {
  ArrowRight,
  BookOpenCheck,
  CircleDot,
  ClipboardList,
  RotateCcw,
  ShieldAlert,
  Sparkles,
  Trophy
} from "lucide-react";
import type { ReactNode } from "react";
import { useEffect, useMemo, useState } from "react";

import { CourseProgressOverview } from "@/components/lesson/CourseProgressOverview";
import { StrategyBuilderCta } from "@/components/strategy/StrategyBuilderCta";
import {
  readProgress,
  PROGRESS_UPDATED_EVENT,
  type CourseProgress,
  type CourseProgressStats
} from "@/lib/progress";
import type { CourseModule } from "@/types/modules";

type DashboardClientProps = {
  modules: CourseModule[];
};

export function DashboardClient({ modules }: DashboardClientProps) {
  const availableModules = useMemo(
    () => modules.filter((module) => module.status === "available"),
    [modules]
  );
  const moduleSlugs = useMemo(
    () => availableModules.map((module) => module.slug),
    [availableModules]
  );
  const [progress, setProgress] = useState<CourseProgress>({});

  useEffect(() => {
    function refreshProgress() {
      setProgress(readProgress());
    }

    refreshProgress();
    window.addEventListener(PROGRESS_UPDATED_EVENT, refreshProgress);
    window.addEventListener("storage", refreshProgress);

    return () => {
      window.removeEventListener(PROGRESS_UPDATED_EVENT, refreshProgress);
      window.removeEventListener("storage", refreshProgress);
    };
  }, []);

  const stats = useMemo(
    () => getStatsFromProgress(moduleSlugs, progress),
    [moduleSlugs, progress]
  );
  const nextModule =
    availableModules.find((module) => module.slug === stats.nextModuleSlug) ??
    availableModules[0];
  const completedModules = availableModules.filter(
    (module) => progress[module.slug]?.completed
  );
  const startedModules = availableModules.filter(
    (module) => progress[module.slug]?.started && !progress[module.slug]?.completed
  );
  const untouchedModules = availableModules.filter(
    (module) => !progress[module.slug]?.started
  );
  const reviewModules = availableModules.filter((module) => {
    const moduleProgress = progress[module.slug];

    if (!moduleProgress) {
      return false;
    }

    if (!moduleProgress.completed) {
      return true;
    }

    return (
      typeof moduleProgress.quizScore === "number" &&
      typeof moduleProgress.totalQuestions === "number" &&
      moduleProgress.quizScore < moduleProgress.totalQuestions
    );
  });
  const recentQuizResults = availableModules
    .map((module) => ({
      module,
      progress: progress[module.slug]
    }))
    .filter((item) => item.progress?.completed)
    .sort((a, b) => {
      return (
        new Date(b.progress?.updatedAt ?? 0).getTime() -
        new Date(a.progress?.updatedAt ?? 0).getTime()
      );
    })
    .slice(0, 4);

  return (
    <main className="mx-auto max-w-6xl px-5 py-12">
      <section className="grid gap-8 lg:grid-cols-[1fr_360px] lg:items-start">
        <div>
          <p className="inline-flex items-center gap-2 rounded-md border border-signal-green/20 bg-signal-green/10 px-3 py-2 text-sm font-medium text-signal-green">
            <Sparkles size={16} />
            Cockpit pédagogique
          </p>
          <h1 className="mt-5 max-w-3xl text-4xl font-semibold text-white md:text-5xl">
            Dashboard de progression
          </h1>
          <p className="mt-5 max-w-3xl text-base leading-8 text-white/68 md:text-lg">
            Une vue locale pour savoir quoi reprendre, quoi continuer et où aller
            ensuite. Aucun compte, aucune donnée de marché réelle, aucun ordre.
          </p>
        </div>

        <div className="rounded-lg border border-signal-amber/25 bg-signal-amber/10 p-5 shadow-panel">
          <div className="flex items-start gap-3">
            <ShieldAlert className="mt-1 shrink-0 text-signal-amber" size={20} />
            <div>
              <h2 className="text-lg font-semibold text-white">
                Dashboard non financier
              </h2>
              <p className="mt-2 text-sm leading-6 text-white/64">
                Cet écran suit ton apprentissage. Il ne suit pas ton portefeuille
                et ne génère aucun signal d'achat ou de vente.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="mt-8">
        <CourseProgressOverview modules={modules} />
      </section>

      <section className="mt-8 grid gap-4 md:grid-cols-3">
        <DashboardMetric
          icon={<BookOpenCheck size={20} />}
          label="Modules terminés"
          value={`${completedModules.length}/${availableModules.length}`}
        />
        <DashboardMetric
          icon={<CircleDot size={20} />}
          label="En cours"
          value={startedModules.length.toString()}
        />
        <DashboardMetric
          icon={<RotateCcw size={20} />}
          label="À revoir"
          value={reviewModules.length.toString()}
        />
      </section>

      <section className="mt-8 grid gap-6 lg:grid-cols-[1fr_0.9fr]">
        <div className="rounded-lg border border-white/10 bg-ink-800/80 p-5 shadow-panel">
          <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
            <div>
              <p className="text-sm font-medium text-signal-cyan">
                Prochain module conseillé
              </p>
              <h2 className="mt-2 text-2xl font-semibold text-white">
                {nextModule?.title ?? "Parcours terminé"}
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-white/62">
                {nextModule?.description ??
                  "Tous les modules du MVP sont terminés. Le bon réflexe maintenant : refaire les quiz les moins solides."}
              </p>
            </div>
            {nextModule ? (
              <Link
                className="inline-flex items-center justify-center gap-2 rounded-md bg-signal-green px-4 py-3 text-sm font-semibold text-black transition hover:bg-white"
                href={`/modules/${nextModule.slug}`}
              >
                Continuer
                <ArrowRight size={16} />
              </Link>
            ) : null}
          </div>

          <div className="mt-6 grid gap-3">
            <NextAction text="Lire le module courtement, sans chercher à tout mémoriser." />
            <NextAction text="Survoler le graphique pour relier les chiffres au concept." />
            <NextAction text="Faire le quiz et revenir uniquement sur les points faibles." />
          </div>
        </div>

        <div className="rounded-lg border border-white/10 bg-white/[0.035] p-5 shadow-panel">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-medium text-signal-amber">À revoir</p>
              <h2 className="mt-2 text-2xl font-semibold text-white">
                Points fragiles
              </h2>
            </div>
            <RotateCcw className="text-signal-amber" size={24} />
          </div>

          <div className="mt-5 grid gap-3">
            {reviewModules.length > 0 ? (
              reviewModules.slice(0, 4).map((module) => (
                <DashboardModuleRow
                  key={module.slug}
                  module={module}
                  status={formatModuleStatus(progress[module.slug])}
                />
              ))
            ) : (
              <p className="rounded-md border border-white/10 bg-black/20 p-4 text-sm leading-6 text-white/58">
                Rien à revoir pour l'instant. Termine un quiz ou reprends un module
                commencé pour alimenter cette liste.
              </p>
            )}
          </div>
        </div>
      </section>

      <section className="mt-8">
        <StrategyBuilderCta />
      </section>

      <section className="mt-8 grid gap-6 lg:grid-cols-[0.9fr_1fr]">
        <div className="rounded-lg border border-white/10 bg-white/[0.035] p-5 shadow-panel">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-medium text-signal-green">Derniers quiz</p>
              <h2 className="mt-2 text-2xl font-semibold text-white">
                Scores récents
              </h2>
            </div>
            <Trophy className="text-signal-green" size={24} />
          </div>

          <div className="mt-5 grid gap-3">
            {recentQuizResults.length > 0 ? (
              recentQuizResults.map(({ module, progress: moduleProgress }) => (
                <DashboardModuleRow
                  key={module.slug}
                  module={module}
                  status={`${moduleProgress?.quizScore ?? 0}/${
                    moduleProgress?.totalQuestions ?? module.content?.quiz.length ?? 3
                  }`}
                />
              ))
            ) : (
              <p className="rounded-md border border-white/10 bg-black/20 p-4 text-sm leading-6 text-white/58">
                Aucun quiz terminé pour l'instant. Le premier score apparaîtra ici
                après validation.
              </p>
            )}
          </div>
        </div>

        <div className="rounded-lg border border-white/10 bg-ink-800/80 p-5 shadow-panel">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-medium text-signal-cyan">Carte des concepts</p>
              <h2 className="mt-2 text-2xl font-semibold text-white">
                Maîtrise du parcours
              </h2>
            </div>
            <ClipboardList className="text-signal-cyan" size={24} />
          </div>

          <div className="mt-5 grid gap-4 md:grid-cols-3">
            <ConceptColumn
              modules={completedModules}
              title="Maîtrisés"
              empty="Aucun module terminé"
            />
            <ConceptColumn
              modules={startedModules}
              title="En cours"
              empty="Aucun module en cours"
            />
            <ConceptColumn
              modules={untouchedModules}
              title="À découvrir"
              empty="Tout est commencé"
            />
          </div>
        </div>
      </section>
    </main>
  );
}

function DashboardMetric({
  icon,
  label,
  value
}: {
  icon: ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-lg border border-white/10 bg-black/20 p-5 shadow-panel">
      <div className="flex items-center justify-between gap-4">
        <p className="text-sm text-white/52">{label}</p>
        <span className="text-signal-green">{icon}</span>
      </div>
      <p className="mt-3 text-3xl font-semibold text-white">{value}</p>
    </div>
  );
}

function NextAction({ text }: { text: string }) {
  return (
    <div className="flex items-start gap-3 rounded-md border border-white/10 bg-black/20 p-3 text-sm leading-6 text-white/68">
      <CircleDot className="mt-1 shrink-0 text-signal-cyan" size={15} />
      {text}
    </div>
  );
}

function DashboardModuleRow({
  module,
  status
}: {
  module: CourseModule;
  status: string;
}) {
  return (
    <Link
      className="flex items-center justify-between gap-4 rounded-md border border-white/10 bg-black/20 p-4 transition hover:border-white/24 hover:bg-white/[0.055]"
      href={`/modules/${module.slug}`}
    >
      <span>
        <span className="block text-sm font-semibold text-white">{module.shortTitle}</span>
        <span className="mt-1 block text-xs text-white/45">Module {module.order}</span>
      </span>
      <span className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1.5 text-xs font-semibold text-white/68">
        {status}
      </span>
    </Link>
  );
}

function ConceptColumn({
  empty,
  modules,
  title
}: {
  empty: string;
  modules: CourseModule[];
  title: string;
}) {
  return (
    <div>
      <h3 className="text-sm font-semibold text-white">{title}</h3>
      <div className="mt-3 grid gap-2">
        {modules.length > 0 ? (
          modules.map((module) => (
            <Link
              className="rounded-md border border-white/10 bg-black/20 px-3 py-2 text-sm text-white/64 transition hover:border-white/24 hover:text-white"
              href={`/modules/${module.slug}`}
              key={module.slug}
            >
              {module.shortTitle}
            </Link>
          ))
        ) : (
          <p className="rounded-md border border-white/10 bg-black/20 px-3 py-2 text-sm text-white/38">
            {empty}
          </p>
        )}
      </div>
    </div>
  );
}

function formatModuleStatus(progress?: CourseProgress[string]) {
  if (!progress) {
    return "À faire";
  }

  if (!progress.completed) {
    return "En cours";
  }

  return `${progress.quizScore ?? 0}/${progress.totalQuestions ?? 3}`;
}

function getStatsFromProgress(
  moduleSlugs: string[],
  progress: CourseProgress
): CourseProgressStats {
  const availableCount = moduleSlugs.length;
  const completedCount = moduleSlugs.filter((slug) => progress[slug]?.completed).length;
  const startedCount = moduleSlugs.filter((slug) => progress[slug]?.started).length;
  const nextModuleSlug = moduleSlugs.find((slug) => !progress[slug]?.completed);

  return {
    availableCount,
    completedCount,
    nextModuleSlug,
    startedCount,
    progressPercent:
      availableCount > 0 ? Math.round((completedCount / availableCount) * 100) : 0
  };
}
