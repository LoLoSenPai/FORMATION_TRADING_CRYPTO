import Link from "next/link";
import { ArrowLeft, Clock3, GraduationCap } from "lucide-react";
import { notFound } from "next/navigation";

import { BacktestChart } from "@/components/charts/BacktestChart";
import { FundingChart } from "@/components/charts/FundingChart";
import { LiquidationsChart } from "@/components/charts/LiquidationsChart";
import { OpenInterestChart } from "@/components/charts/OpenInterestChart";
import { OverfitChart } from "@/components/charts/OverfitChart";
import { RiskManagementChart } from "@/components/charts/RiskManagementChart";
import { SupportResistanceChart } from "@/components/charts/SupportResistanceChart";
import { TrendChart } from "@/components/charts/TrendChart";
import { VolatilityChart } from "@/components/charts/VolatilityChart";
import { VolumeChart } from "@/components/charts/VolumeChart";
import { LessonQuiz } from "@/components/lesson/LessonQuiz";
import { LessonSection } from "@/components/lesson/LessonSection";
import { ModuleNavigation } from "@/components/lesson/ModuleNavigation";
import { ProgressCard } from "@/components/lesson/ProgressCard";
import { StrategyBuilderCta } from "@/components/strategy/StrategyBuilderCta";
import { getModuleBySlug, modules } from "@/data/modules";
import type { LessonChartKind } from "@/types/modules";

type ModuleDetailPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

const chartComponents: Record<LessonChartKind, React.ComponentType> = {
  trend: TrendChart,
  volatility: VolatilityChart,
  volume: VolumeChart,
  "support-resistance": SupportResistanceChart,
  funding: FundingChart,
  "open-interest": OpenInterestChart,
  liquidations: LiquidationsChart,
  "risk-management": RiskManagementChart,
  backtest: BacktestChart,
  overfit: OverfitChart
};

export function generateStaticParams() {
  return modules
    .filter((module) => module.status === "available")
    .map((module) => ({
      slug: module.slug
    }));
}

export default async function ModuleDetailPage({ params }: ModuleDetailPageProps) {
  const { slug } = await params;
  const module = getModuleBySlug(slug);

  if (!module?.content) {
    notFound();
  }

  const Chart = chartComponents[module.content.chart];
  const availableModules = modules.filter((item) => item.status === "available");
  const moduleIndex = availableModules.findIndex((item) => item.slug === module.slug);
  const previousModule = moduleIndex > 0 ? availableModules[moduleIndex - 1] : undefined;
  const nextModule =
    moduleIndex >= 0 && moduleIndex < availableModules.length - 1
      ? availableModules[moduleIndex + 1]
      : undefined;
  const showStrategyBuilderCta =
    module.slug === "backtest" || module.slug === "bot-overfit";

  return (
    <main className="mx-auto max-w-6xl px-5 py-10">
      <Link
        className="inline-flex items-center gap-2 text-sm font-medium text-white/58 transition hover:text-white"
        href="/modules"
      >
        <ArrowLeft size={16} />
        Retour aux modules
      </Link>

      <section className="mt-8 grid gap-8 lg:grid-cols-[1fr_320px]">
        <div>
          <div className="flex flex-wrap gap-3 text-sm text-white/58">
            <span className="inline-flex items-center gap-2 rounded-md border border-white/10 bg-white/[0.04] px-3 py-2">
              <Clock3 size={15} className="text-signal-cyan" />
              {module.content.duration}
            </span>
            <span className="inline-flex items-center gap-2 rounded-md border border-white/10 bg-white/[0.04] px-3 py-2">
              <GraduationCap size={15} className="text-signal-green" />
              {module.content.level}
            </span>
          </div>
          <h1 className="mt-5 max-w-3xl text-4xl font-semibold text-white md:text-5xl">
            {module.title}
          </h1>
          <p className="mt-5 max-w-3xl text-base leading-8 text-white/68 md:text-lg">
            {module.content.intro}
          </p>

          <div className="mt-7 grid gap-3 md:grid-cols-3">
            {module.content.learningGoals.map((goal) => (
              <div
                className="rounded-lg border border-white/10 bg-white/[0.04] p-4 text-sm leading-6 text-white/68"
                key={goal}
              >
                {goal}
              </div>
            ))}
          </div>
        </div>

        <ProgressCard
          moduleSlug={module.slug}
          totalQuestions={module.content.quiz.length}
        />
      </section>

      <div className="mt-10 grid gap-6">
        <Chart />

        {module.content.sections.map((section) => (
          <LessonSection key={section.id} section={section} />
        ))}

        <div className="rounded-lg border border-signal-amber/25 bg-signal-amber/10 p-6">
          <h2 className="text-xl font-semibold text-white">
            Rappel important
          </h2>
          <p className="mt-3 max-w-3xl text-sm leading-7 text-white/72 md:text-base">
            Une bougie, un indicateur ou un niveau technique ne sont jamais des
            signaux magiques. Le but du MVP est d'apprendre à construire une
            hypothèse testable, pas à deviner le marché.
          </p>
        </div>

        {showStrategyBuilderCta ? <StrategyBuilderCta compact /> : null}

        <LessonQuiz moduleSlug={module.slug} questions={module.content.quiz} />

        <ModuleNavigation
          nextModule={nextModule}
          previousModule={previousModule}
        />
      </div>
    </main>
  );
}
