export type ModuleStatus = "available" | "coming-soon";

export type LessonSectionKind = "concept" | "deduction" | "trap" | "example";
export type LessonChartKind =
  | "trend"
  | "volatility"
  | "volume"
  | "support-resistance"
  | "funding"
  | "open-interest"
  | "liquidations"
  | "risk-management"
  | "backtest"
  | "overfit";

export type QuizQuestion = {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
};

export type LessonSection = {
  id: string;
  kind: LessonSectionKind;
  title: string;
  body: string;
  bullets?: string[];
};

export type LessonContent = {
  intro: string;
  duration: string;
  level: string;
  chart: LessonChartKind;
  learningGoals: string[];
  sections: LessonSection[];
  quiz: QuizQuestion[];
};

export type CourseModule = {
  slug: string;
  title: string;
  shortTitle: string;
  description: string;
  status: ModuleStatus;
  order: number;
  content?: LessonContent;
};
