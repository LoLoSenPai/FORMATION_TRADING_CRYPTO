"use client";

import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Clipboard,
  RotateCcw,
  ShieldAlert,
  Sparkles,
  Workflow,
  XCircle
} from "lucide-react";
import type { ReactNode } from "react";
import { useEffect, useMemo, useState } from "react";

import {
  defaultStrategyDraft,
  regimeLabels,
  reviewStrategyDraft,
  STRATEGY_DRAFT_STORAGE_KEY
} from "@/lib/strategy-builder";
import type { MarketRegime, StrategyDraft } from "@/types/strategy";

const conceptOptions = [
  "Tendance + EMA 200",
  "Cassure avec volume",
  "Support / résistance",
  "Funding extrême",
  "Open Interest en hausse",
  "Liquidations",
  "Risk management",
  "Backtest simple"
];

const timeframeOptions = ["15m", "1H", "4H", "1D", "1W"];
const assetOptions = ["BTC fictif", "ETH fictif", "SOL fictif", "Panier crypto fictif"];

export function StrategyBuilderClient() {
  const [draft, setDraft] = useState<StrategyDraft>(defaultStrategyDraft);
  const [hydrated, setHydrated] = useState(false);
  const [copied, setCopied] = useState(false);
  const review = useMemo(() => reviewStrategyDraft(draft), [draft]);

  useEffect(() => {
    try {
      const rawDraft = window.localStorage.getItem(STRATEGY_DRAFT_STORAGE_KEY);

      if (rawDraft) {
        setDraft({
          ...defaultStrategyDraft,
          ...(JSON.parse(rawDraft) as Partial<StrategyDraft>)
        });
      }
    } catch {
      setDraft(defaultStrategyDraft);
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) {
      return;
    }

    window.localStorage.setItem(STRATEGY_DRAFT_STORAGE_KEY, JSON.stringify(draft));
  }, [draft, hydrated]);

  function updateDraft<Key extends keyof StrategyDraft>(
    key: Key,
    value: StrategyDraft[Key]
  ) {
    setCopied(false);
    setDraft((current) => ({
      ...current,
      [key]: value
    }));
  }

  async function copyPrompt() {
    await navigator.clipboard.writeText(review.prompt);
    setCopied(true);
  }

  function resetDraft() {
    setCopied(false);
    setDraft(defaultStrategyDraft);
  }

  return (
    <main className="mx-auto max-w-6xl px-5 py-12">
      <section className="grid gap-8 lg:grid-cols-[1fr_340px] lg:items-start">
        <div>
          <p className="inline-flex items-center gap-2 rounded-md border border-signal-green/20 bg-signal-green/10 px-3 py-2 text-sm font-medium text-signal-green">
            <Workflow size={16} />
            Strategy Builder pédagogique
          </p>
          <h1 className="mt-5 max-w-3xl text-4xl font-semibold text-white md:text-5xl">
            Transformer une idée en stratégie testable
          </h1>
          <p className="mt-5 max-w-3xl text-base leading-8 text-white/68 md:text-lg">
            Écris une hypothèse simple, verrouille le risque, puis génère un prompt
            IA qui demande un backtest propre au lieu d'une promesse de gains.
          </p>
        </div>

        <aside className="rounded-lg border border-signal-amber/25 bg-signal-amber/10 p-5 shadow-panel">
          <div className="flex gap-3">
            <ShieldAlert className="mt-1 shrink-0 text-signal-amber" size={20} />
            <div>
              <h2 className="text-lg font-semibold text-white">Pas un bot</h2>
              <p className="mt-2 text-sm leading-6 text-white/64">
                Le builder produit une règle à critiquer. Il ne connecte aucun exchange
                et ne déclenche aucun ordre.
              </p>
            </div>
          </div>
        </aside>
      </section>

      <section className="mt-8 grid gap-3 md:grid-cols-4">
        {[
          "1. Contexte",
          "2. Hypothèse",
          "3. Checklist qualité",
          "4. Prompt IA"
        ].map((step) => (
          <div
            className="rounded-md border border-white/10 bg-white/[0.035] px-4 py-3 text-sm font-semibold text-white/72"
            key={step}
          >
            {step}
          </div>
        ))}
      </section>

      <section className="mt-8 grid gap-6 lg:grid-cols-[1fr_360px]">
        <div className="grid gap-6">
          <BuilderPanel
            description="Décris le marché fictif sur lequel tu veux raisonner."
            step="Étape 1"
            title="Contexte"
          >
            <div className="grid gap-4 md:grid-cols-2">
              <Field label="Nom de l'hypothèse">
                <input
                  className={inputClassName}
                  onChange={(event) => updateDraft("name", event.target.value)}
                  value={draft.name}
                />
              </Field>
              <Field label="Actif fictif">
                <Select
                  onChange={(value) => updateDraft("asset", value)}
                  options={assetOptions}
                  value={draft.asset}
                />
              </Field>
              <Field label="Timeframe">
                <Select
                  onChange={(value) => updateDraft("timeframe", value)}
                  options={timeframeOptions}
                  value={draft.timeframe}
                />
              </Field>
              <Field label="Régime de marché">
                <select
                  className={inputClassName}
                  onChange={(event) =>
                    updateDraft("regime", event.target.value as MarketRegime)
                  }
                  value={draft.regime}
                >
                  {Object.entries(regimeLabels).map(([value, label]) => (
                    <option key={value} value={value}>
                      {label}
                    </option>
                  ))}
                </select>
              </Field>
            </div>
            <Field label="Concept principal">
              <Select
                onChange={(value) => updateDraft("concept", value)}
                options={conceptOptions}
                value={draft.concept}
              />
            </Field>
          </BuilderPanel>

          <BuilderPanel
            description="Force l'idée à devenir observable, invalidable et limitée en risque."
            step="Étape 2"
            title="Hypothèse"
          >
            <Field label="Hypothèse">
              <textarea
                className={textareaClassName}
                onChange={(event) => updateDraft("hypothesis", event.target.value)}
                rows={4}
                value={draft.hypothesis}
              />
            </Field>
            <div className="grid gap-4 md:grid-cols-2">
              <Field label="Condition d'entrée">
                <textarea
                  className={textareaClassName}
                  onChange={(event) =>
                    updateDraft("entryCondition", event.target.value)
                  }
                  rows={4}
                  value={draft.entryCondition}
                />
              </Field>
              <Field label="Filtre">
                <textarea
                  className={textareaClassName}
                  onChange={(event) =>
                    updateDraft("filterCondition", event.target.value)
                  }
                  rows={4}
                  value={draft.filterCondition}
                />
              </Field>
              <Field label="Invalidation">
                <textarea
                  className={textareaClassName}
                  onChange={(event) => updateDraft("invalidation", event.target.value)}
                  rows={4}
                  value={draft.invalidation}
                />
              </Field>
              <Field label="Sortie">
                <textarea
                  className={textareaClassName}
                  onChange={(event) => updateDraft("exitCondition", event.target.value)}
                  rows={4}
                  value={draft.exitCondition}
                />
              </Field>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <Field label="Risque par trade">
                <input
                  className={inputClassName}
                  onChange={(event) => updateDraft("riskPerTrade", event.target.value)}
                  value={draft.riskPerTrade}
                />
              </Field>
              <Field label="Frais et slippage">
                <input
                  className={inputClassName}
                  onChange={(event) =>
                    updateDraft("feesAndSlippage", event.target.value)
                  }
                  value={draft.feesAndSlippage}
                />
              </Field>
            </div>
            <Field label="Pièges attendus">
              <textarea
                className={textareaClassName}
                onChange={(event) => updateDraft("expectedTraps", event.target.value)}
                rows={3}
                value={draft.expectedTraps}
              />
            </Field>
          </BuilderPanel>

          <BuilderPanel
            description="Le but n'est pas d'avoir raison, mais de savoir si l'idée peut être testée proprement."
            step="Étape 3"
            title="Checklist qualité"
          >
            <div className="grid gap-4 md:grid-cols-[220px_1fr]">
              <div className="rounded-lg border border-white/10 bg-black/20 p-5">
                <p className="text-sm text-white/50">Score de testabilité</p>
                <p className="mt-3 text-5xl font-semibold text-white">
                  {review.score}
                  <span className="text-xl text-white/42">/100</span>
                </p>
                <div className="mt-4 h-2 overflow-hidden rounded-full bg-white/10">
                  <div
                    className="h-full rounded-full bg-signal-green transition-all duration-500"
                    style={{ width: `${review.score}%` }}
                  />
                </div>
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                <ReviewList
                  icon="strength"
                  items={review.strengths}
                  title="Points solides"
                />
                <ReviewList
                  icon="warning"
                  items={review.warnings}
                  title="Warnings"
                />
              </div>
            </div>
          </BuilderPanel>

          <BuilderPanel
            description="Prompt à donner à une IA pour formaliser, tester et critiquer l'idée."
            step="Étape 4"
            title="Prompt IA"
          >
            <div className="rounded-lg border border-white/10 bg-black/30 p-4">
              <pre className="max-h-[420px] overflow-auto whitespace-pre-wrap text-sm leading-6 text-white/72">
                {review.prompt}
              </pre>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <button
                className="inline-flex items-center justify-center gap-2 rounded-md bg-signal-green px-5 py-3 text-sm font-semibold text-black transition hover:bg-white"
                onClick={copyPrompt}
                type="button"
              >
                <Clipboard size={16} />
                {copied ? "Prompt copié" : "Copier le prompt"}
              </button>
              <button
                className="inline-flex items-center justify-center gap-2 rounded-md border border-white/12 px-5 py-3 text-sm font-semibold text-white/78 transition hover:border-white/28 hover:text-white"
                onClick={resetDraft}
                type="button"
              >
                <RotateCcw size={16} />
                Réinitialiser l'exemple
              </button>
            </div>
          </BuilderPanel>
        </div>

        <aside className="grid h-fit gap-4 lg:sticky lg:top-24">
          <div className="rounded-lg border border-white/10 bg-ink-800/80 p-5 shadow-panel">
            <p className="flex items-center gap-2 text-sm font-medium text-signal-green">
              <Sparkles size={16} />
              Sauvegarde locale
            </p>
            <h2 className="mt-2 text-2xl font-semibold text-white">
              Brouillon auto-sauvegardé
            </h2>
            <p className="mt-3 text-sm leading-6 text-white/58">
              Le dernier brouillon reste sur cet appareil via localStorage. Rien
              n'est envoyé à un serveur.
            </p>
          </div>

          <div className="rounded-lg border border-signal-cyan/20 bg-signal-cyan/10 p-5 shadow-panel">
            <p className="text-sm font-medium text-signal-cyan">
              Sortie attendue
            </p>
            <h2 className="mt-2 text-xl font-semibold text-white">
              Une règle critiquable
            </h2>
            <p className="mt-3 text-sm leading-6 text-white/62">
              Si l'IA ne peut pas transformer ton idée en pseudo-code clair, la
              stratégie n'est probablement pas encore assez précise.
            </p>
          </div>

          <Link
            className="inline-flex items-center justify-center gap-2 rounded-md border border-white/12 px-5 py-3 text-sm font-semibold text-white/78 transition hover:border-white/28 hover:text-white"
            href="/dashboard"
          >
            Retour dashboard
            <ArrowRight size={16} />
          </Link>
        </aside>
      </section>
    </main>
  );
}

const inputClassName =
  "w-full rounded-md border border-white/10 bg-black/24 px-3 py-3 text-sm text-white outline-none transition placeholder:text-white/30 focus:border-signal-cyan/50";

const textareaClassName = `${inputClassName} min-h-28 resize-y leading-6`;

function BuilderPanel({
  children,
  description,
  step,
  title
}: {
  children: ReactNode;
  description: string;
  step: string;
  title: string;
}) {
  return (
    <section className="rounded-lg border border-white/10 bg-ink-800/80 p-5 shadow-panel">
      <div>
        <p className="text-sm font-medium text-signal-cyan">{step}</p>
        <h2 className="mt-1 text-2xl font-semibold text-white">{title}</h2>
        <p className="mt-2 text-sm leading-6 text-white/58">{description}</p>
      </div>
      <div className="mt-5 grid gap-4">{children}</div>
    </section>
  );
}

function Field({
  children,
  label
}: {
  children: ReactNode;
  label: string;
}) {
  return (
    <label className="grid gap-2">
      <span className="text-sm font-medium text-white/64">{label}</span>
      {children}
    </label>
  );
}

function Select({
  onChange,
  options,
  value
}: {
  onChange: (value: string) => void;
  options: string[];
  value: string;
}) {
  return (
    <select
      className={inputClassName}
      onChange={(event) => onChange(event.target.value)}
      value={value}
    >
      {options.map((option) => (
        <option key={option} value={option}>
          {option}
        </option>
      ))}
    </select>
  );
}

function ReviewList({
  icon,
  items,
  title
}: {
  icon: "strength" | "warning";
  items: string[];
  title: string;
}) {
  const isStrength = icon === "strength";

  return (
    <div className="rounded-lg border border-white/10 bg-black/20 p-4">
      <h3 className="text-sm font-semibold text-white">{title}</h3>
      <div className="mt-3 grid gap-2">
        {items.length > 0 ? (
          items.map((item) => (
            <p
              className="flex gap-2 rounded-md border border-white/10 bg-white/[0.03] p-3 text-sm leading-6 text-white/64"
              key={item}
            >
              {isStrength ? (
                <CheckCircle2 className="mt-1 shrink-0 text-signal-green" size={15} />
              ) : (
                <XCircle className="mt-1 shrink-0 text-signal-amber" size={15} />
              )}
              {item}
            </p>
          ))
        ) : (
          <p className="rounded-md border border-white/10 bg-white/[0.03] p-3 text-sm leading-6 text-white/42">
            Rien à signaler pour l'instant.
          </p>
        )}
      </div>
    </div>
  );
}
