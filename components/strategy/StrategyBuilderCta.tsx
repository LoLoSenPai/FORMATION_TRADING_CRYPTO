import Link from "next/link";
import { ArrowRight, Workflow } from "lucide-react";

type StrategyBuilderCtaProps = {
  compact?: boolean;
};

export function StrategyBuilderCta({ compact = false }: StrategyBuilderCtaProps) {
  return (
    <section
      className={`rounded-lg border border-signal-cyan/20 bg-signal-cyan/10 shadow-panel ${
        compact ? "p-5" : "p-6"
      }`}
    >
      <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
        <div className="flex gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-signal-cyan/25 bg-black/20 text-signal-cyan">
            <Workflow size={20} />
          </div>
          <div>
            <p className="text-sm font-medium text-signal-cyan">
              Passer du concept à la règle
            </p>
            <h2 className="mt-1 text-xl font-semibold text-white">
              Construis une hypothèse testable
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-white/64">
              Formule une idée de stratégie, vérifie les angles morts, puis génère
              un prompt IA propre pour la tester sans surpromesse.
            </p>
          </div>
        </div>
        <Link
          className="inline-flex items-center justify-center gap-2 rounded-md bg-signal-green px-4 py-3 text-sm font-semibold text-black transition hover:bg-white"
          href="/strategy-builder"
        >
          Ouvrir le builder
          <ArrowRight size={16} />
        </Link>
      </div>
    </section>
  );
}
