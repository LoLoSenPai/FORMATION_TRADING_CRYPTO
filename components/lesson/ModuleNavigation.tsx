import Link from "next/link";
import { ArrowLeft, ArrowRight, ListChecks } from "lucide-react";

type ModuleNavigationItem = {
  slug: string;
  title: string;
};

type ModuleNavigationProps = {
  previousModule?: ModuleNavigationItem;
  nextModule?: ModuleNavigationItem;
};

export function ModuleNavigation({
  previousModule,
  nextModule
}: ModuleNavigationProps) {
  return (
    <nav className="grid gap-3 rounded-lg border border-white/10 bg-white/[0.035] p-4 shadow-panel md:grid-cols-3">
      {previousModule ? (
        <Link
          className="flex items-center gap-3 rounded-md border border-white/10 bg-black/20 p-4 text-left transition hover:border-white/24 hover:bg-white/[0.055]"
          href={`/modules/${previousModule.slug}`}
        >
          <ArrowLeft className="shrink-0 text-white/55" size={18} />
          <span>
            <span className="block text-xs uppercase tracking-[0.16em] text-white/42">
              Précédent
            </span>
            <span className="mt-1 block text-sm font-semibold text-white">
              {previousModule.title}
            </span>
          </span>
        </Link>
      ) : (
        <div className="hidden md:block" />
      )}

      <Link
        className="flex items-center justify-center gap-2 rounded-md border border-white/10 bg-black/20 p-4 text-sm font-semibold text-white/74 transition hover:border-white/24 hover:text-white"
        href="/modules"
      >
        <ListChecks size={18} />
        Tous les modules
      </Link>

      {nextModule ? (
        <Link
          className="flex items-center justify-between gap-3 rounded-md border border-signal-green/25 bg-signal-green/10 p-4 text-left transition hover:border-signal-green/45 hover:bg-signal-green/15"
          href={`/modules/${nextModule.slug}`}
        >
          <span>
            <span className="block text-xs uppercase tracking-[0.16em] text-signal-green/80">
              Suivant
            </span>
            <span className="mt-1 block text-sm font-semibold text-white">
              {nextModule.title}
            </span>
          </span>
          <ArrowRight className="shrink-0 text-signal-green" size={18} />
        </Link>
      ) : (
        <div className="rounded-md border border-signal-green/20 bg-signal-green/10 p-4 text-sm font-semibold text-signal-green">
          Parcours MVP terminé
        </div>
      )}
    </nav>
  );
}
