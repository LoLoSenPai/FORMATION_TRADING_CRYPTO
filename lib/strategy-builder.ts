import type { MarketRegime, StrategyDraft, StrategyReview } from "@/types/strategy";

export const STRATEGY_DRAFT_STORAGE_KEY = "crypto-builder-strategy-draft";

export const defaultStrategyDraft: StrategyDraft = {
  name: "Hypothèse tendance BTC",
  asset: "BTC fictif",
  timeframe: "1D",
  regime: "trend-up",
  concept: "Tendance + EMA 200",
  hypothesis:
    "Si BTC reste au-dessus de l'EMA 200, je veux tester uniquement des scénarios longs après pullback.",
  entryCondition:
    "Entrée fictive si le prix clôture au-dessus de l'EMA 200 après un pullback et reprend l'EMA 50.",
  filterCondition:
    "Filtrer si le volume de cassure est inférieur au volume moyen récent ou si le marché est en range.",
  invalidation:
    "Invalidation si le prix clôture sous l'EMA 200 ou casse le dernier creux du pullback.",
  exitCondition:
    "Sortie fictive sur objectif 2R, retour sous EMA 50, ou signal de range.",
  riskPerTrade: "1% maximum du capital fictif par trade.",
  feesAndSlippage: "Inclure 0,10% de frais et 0,05% de slippage par ordre.",
  expectedTraps:
    "Faux signaux en range, entrée tardive après une grande bougie, sur-optimisation des EMA."
};

export const regimeLabels: Record<MarketRegime, string> = {
  "trend-down": "Tendance baissière",
  "trend-up": "Tendance haussière",
  range: "Range",
  unknown: "Indécis",
  volatile: "Volatil"
};

export function reviewStrategyDraft(draft: StrategyDraft): StrategyReview {
  const strengths: string[] = [];
  const warnings: string[] = [];
  let score = 0;

  if (isFilled(draft.name) && isFilled(draft.asset) && isFilled(draft.timeframe)) {
    score += 12;
    strengths.push("Le contexte de test est identifié.");
  } else {
    warnings.push("Précise le nom, l'actif fictif et le timeframe avant de tester.");
  }

  if (isFilled(draft.regime) && isFilled(draft.concept)) {
    score += 12;
    strengths.push("Le régime de marché et le concept principal sont reliés.");
  } else {
    warnings.push("Relie la règle à un concept précis : tendance, volume, funding, OI, risque.");
  }

  if (longEnough(draft.hypothesis, 40)) {
    score += 14;
    strengths.push("L'hypothèse est formulée comme une idée testable.");
  } else {
    warnings.push("Transforme l'intuition en hypothèse explicite : si X, alors je teste Y.");
  }

  if (longEnough(draft.entryCondition, 35)) {
    score += 12;
    strengths.push("La condition d'entrée est observable.");
  } else {
    warnings.push("La condition d'entrée doit être observable sur une bougie clôturée.");
  }

  if (longEnough(draft.filterCondition, 25)) {
    score += 8;
  } else {
    warnings.push("Ajoute un filtre pour éviter de prendre la règle dans tous les régimes.");
  }

  if (longEnough(draft.invalidation, 30)) {
    score += 14;
    strengths.push("L'invalidation est définie avant le résultat.");
  } else {
    warnings.push("Définis clairement quand l'idée devient fausse.");
  }

  if (longEnough(draft.exitCondition, 25)) {
    score += 8;
  } else {
    warnings.push("Ajoute une règle de sortie, sinon le backtest sera trop subjectif.");
  }

  if (containsRiskNumber(draft.riskPerTrade)) {
    score += 8;
    strengths.push("Le risque par trade est limité.");
  } else {
    warnings.push("Exprime le risque par trade avec un chiffre, par exemple 0,5% ou 1%.");
  }

  if (longEnough(draft.feesAndSlippage, 15)) {
    score += 6;
    strengths.push("Les coûts de trading sont prévus.");
  } else {
    warnings.push("Ajoute les frais et le slippage pour éviter un backtest trop optimiste.");
  }

  if (longEnough(draft.expectedTraps, 30)) {
    score += 6;
    strengths.push("Les pièges attendus sont nommés.");
  } else {
    warnings.push("Liste les pièges possibles : range, faux breakout, lookahead, overfit.");
  }

  if (!mentionsNoLookahead(draft)) {
    warnings.push("Demande explicitement à l'IA d'éviter le lookahead bias.");
  }

  if (!mentionsOutOfSample(draft)) {
    warnings.push("Prévois une séparation train/test ou une période hors échantillon.");
  }

  return {
    score: Math.min(score, 100),
    strengths,
    warnings,
    prompt: buildStrategyPrompt(draft)
  };
}

function buildStrategyPrompt(draft: StrategyDraft) {
  return `Tu es un assistant de recherche pour stratégie crypto éducative. Ne donne pas de conseil financier et ne promets aucune performance.

Objectif : transformer l'hypothèse ci-dessous en règle testable, puis la critiquer.

Contexte :
- Nom : ${draft.name || "à compléter"}
- Actif : ${draft.asset || "actif fictif"}
- Timeframe : ${draft.timeframe || "à compléter"}
- Régime de marché : ${regimeLabels[draft.regime] ?? draft.regime}
- Concept principal : ${draft.concept || "à compléter"}

Hypothèse :
${draft.hypothesis || "à compléter"}

Règles à formaliser :
- Entrée : ${draft.entryCondition || "à compléter"}
- Filtre : ${draft.filterCondition || "à compléter"}
- Invalidation / stop logique : ${draft.invalidation || "à compléter"}
- Sortie : ${draft.exitCondition || "à compléter"}
- Risque par trade : ${draft.riskPerTrade || "à compléter"}
- Frais et slippage : ${draft.feesAndSlippage || "à compléter"}
- Pièges attendus : ${draft.expectedTraps || "à compléter"}

Contraintes de test :
1. Utiliser uniquement les informations disponibles à la clôture de chaque bougie.
2. Éviter tout lookahead bias ou fuite de données futures.
3. Inclure frais, slippage et règles de position sizing.
4. Séparer au minimum une période de calibration et une période hors échantillon.
5. Décrire les cas où la règle échoue : range, volatilité extrême, faux breakout, faible liquidité.
6. Expliquer les métriques à regarder : nombre de trades, expectancy, drawdown, distribution des pertes, robustesse par régime.
7. Proposer une version simple avant toute optimisation.

Réponse attendue :
- règle précise en pseudo-code
- checklist de backtest
- risques de biais
- questions à poser avant d'automatiser
- verdict pédagogique : testable / pas encore testable, avec raisons.`;
}

function isFilled(value: string) {
  return value.trim().length > 0;
}

function longEnough(value: string, minimumLength: number) {
  return value.trim().length >= minimumLength;
}

function containsRiskNumber(value: string) {
  return /(\d+([,.]\d+)?)\s*%/.test(value);
}

function mentionsNoLookahead(draft: StrategyDraft) {
  return stringifyDraft(draft).includes("lookahead");
}

function mentionsOutOfSample(draft: StrategyDraft) {
  const content = stringifyDraft(draft);

  return (
    content.includes("hors échantillon") ||
    content.includes("out of sample") ||
    content.includes("train/test") ||
    content.includes("forward")
  );
}

function stringifyDraft(draft: StrategyDraft) {
  return Object.values(draft).join(" ").toLocaleLowerCase("fr-FR");
}
