export type ModuleProgress = {
  started: boolean;
  completed: boolean;
  quizScore?: number;
  totalQuestions?: number;
  updatedAt: string;
};

export type CourseProgress = Record<string, ModuleProgress>;

export type CourseProgressStats = {
  availableCount: number;
  completedCount: number;
  startedCount: number;
  nextModuleSlug?: string;
  progressPercent: number;
};

export const PROGRESS_STORAGE_KEY = "crypto-builder-course-progress";
export const PROGRESS_UPDATED_EVENT = "crypto-builder-course-progress-updated";

export function readProgress(): CourseProgress {
  if (typeof window === "undefined") {
    return {};
  }

  try {
    const rawValue = window.localStorage.getItem(PROGRESS_STORAGE_KEY);
    return rawValue ? (JSON.parse(rawValue) as CourseProgress) : {};
  } catch {
    return {};
  }
}

export function getModuleProgress(moduleSlug: string): ModuleProgress | null {
  return readProgress()[moduleSlug] ?? null;
}

export function getCourseProgressStats(moduleSlugs: string[]): CourseProgressStats {
  const progress = readProgress();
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

export function markModuleStarted(moduleSlug: string): ModuleProgress {
  const progress = readProgress();
  const current = progress[moduleSlug];
  const next: ModuleProgress = {
    started: true,
    completed: current?.completed ?? false,
    quizScore: current?.quizScore,
    totalQuestions: current?.totalQuestions,
    updatedAt: new Date().toISOString()
  };

  writeProgress({
    ...progress,
    [moduleSlug]: next
  });

  return next;
}

export function saveQuizResult(
  moduleSlug: string,
  quizScore: number,
  totalQuestions: number
): ModuleProgress {
  const progress = readProgress();
  const next: ModuleProgress = {
    started: true,
    completed: true,
    quizScore,
    totalQuestions,
    updatedAt: new Date().toISOString()
  };

  writeProgress({
    ...progress,
    [moduleSlug]: next
  });

  return next;
}

function writeProgress(progress: CourseProgress) {
  if (typeof window === "undefined") {
    return;
  }

  window.localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(progress));
  window.dispatchEvent(new CustomEvent(PROGRESS_UPDATED_EVENT));
}
