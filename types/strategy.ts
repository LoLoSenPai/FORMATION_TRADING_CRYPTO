export type MarketRegime =
  | "trend-up"
  | "trend-down"
  | "range"
  | "volatile"
  | "unknown";

export type StrategyDraft = {
  name: string;
  asset: string;
  timeframe: string;
  regime: MarketRegime;
  concept: string;
  hypothesis: string;
  entryCondition: string;
  filterCondition: string;
  invalidation: string;
  exitCondition: string;
  riskPerTrade: string;
  feesAndSlippage: string;
  expectedTraps: string;
};

export type StrategyReview = {
  score: number;
  strengths: string[];
  warnings: string[];
  prompt: string;
};
