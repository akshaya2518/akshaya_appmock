import AsyncStorage from '@react-native-async-storage/async-storage';

export interface QuizAttempt {
  score: number;
  total: number;
  percent: number;
  date: string;
}

export interface LearningProgress {
  completedLessons: string[];
  quizAttempts: QuizAttempt[];
  bestQuizPercent: number;
  streakDays: number;
  lastActiveDate: string | null;
}

export const TOTAL_LESSONS = 7;

const DEFAULT_PROGRESS: LearningProgress = {
  completedLessons: [],
  quizAttempts: [],
  bestQuizPercent: 0,
  streakDays: 0,
  lastActiveDate: null,
};

function getStorageKey(userId?: string | null): string {
  return `@webora/progress/${userId ?? 'guest'}`;
}

function todayKey(): string {
  return new Date().toISOString().slice(0, 10);
}

function computeNextStreak(prev: LearningProgress): number {
  const today = todayKey();
  if (!prev.lastActiveDate) return 1;
  if (prev.lastActiveDate === today) return Math.max(1, prev.streakDays);

  const prevDate = new Date(prev.lastActiveDate);
  const currDate = new Date(today);
  const diffDays = Math.round(
    (currDate.getTime() - prevDate.getTime()) / (1000 * 60 * 60 * 24)
  );
  return diffDays === 1 ? prev.streakDays + 1 : 1;
}

export async function loadProgress(userId?: string | null): Promise<LearningProgress> {
  try {
    const raw = await AsyncStorage.getItem(getStorageKey(userId));
    if (!raw) return DEFAULT_PROGRESS;
    return { ...DEFAULT_PROGRESS, ...(JSON.parse(raw) as Partial<LearningProgress>) };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export async function saveProgress(
  progress: LearningProgress,
  userId?: string | null
): Promise<void> {
  try {
    await AsyncStorage.setItem(getStorageKey(userId), JSON.stringify(progress));
  } catch {
    // Ignore non-critical storage write errors.
  }
}

export async function toggleLessonCompleted(
  lessonId: string,
  userId?: string | null
): Promise<LearningProgress> {
  const current = await loadProgress(userId);
  const exists = current.completedLessons.includes(lessonId);
  const completedLessons = exists
    ? current.completedLessons.filter((id) => id !== lessonId)
    : [...current.completedLessons, lessonId];

  const updated: LearningProgress = {
    ...current,
    completedLessons,
    streakDays: exists ? current.streakDays : computeNextStreak(current),
    lastActiveDate: exists ? current.lastActiveDate : todayKey(),
  };

  await saveProgress(updated, userId);
  return updated;
}

export async function recordQuizAttempt(
  score: number,
  total: number,
  userId?: string | null
): Promise<LearningProgress> {
  const current = await loadProgress(userId);
  const percent = total > 0 ? Math.round((score / total) * 100) : 0;
  const attempt: QuizAttempt = {
    score,
    total,
    percent,
    date: new Date().toLocaleDateString(),
  };

  const updated: LearningProgress = {
    ...current,
    quizAttempts: [attempt, ...current.quizAttempts].slice(0, 10),
    bestQuizPercent: Math.max(current.bestQuizPercent, percent),
    streakDays: computeNextStreak(current),
    lastActiveDate: todayKey(),
  };

  await saveProgress(updated, userId);
  return updated;
}
