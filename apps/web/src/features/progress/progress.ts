import type { Lesson } from "@factories/curriculum/schema";

/**
 * Progress in the browser: per lesson the ids of the completed steps, and
 * where the learner last was. Pure functions; `store.ts` does the reading
 * and writing.
 */

export interface Position {
  readonly lesson: string;
  readonly step: string;
}

export interface Progress {
  readonly last?: Position;
  /** Lesson id to the ids of its completed steps. */
  readonly lessons: Readonly<Record<string, readonly string[]>>;
  readonly version: 1;
}

export const EMPTY: Progress = { lessons: {}, version: 1 };

/** Progress only grows: completing a step twice changes nothing but `last`. */
export const completeStep = (
  progress: Progress,
  lesson: string,
  step: string
): Progress => {
  const done = progress.lessons[lesson] ?? [];
  return {
    last: { lesson, step },
    lessons: {
      ...progress.lessons,
      [lesson]: done.includes(step) ? done : [...done, step],
    },
    version: 1,
  };
};

/** A lesson is complete when every step it has today is in the progress. */
export const isComplete = (progress: Progress, lesson: Lesson): boolean => {
  const done = progress.lessons[lesson.id] ?? [];
  return lesson.steps.every((step) => done.includes(step.id));
};

/** How many of the lesson's steps of today are completed. */
export const completedSteps = (progress: Progress, lesson: Lesson): number => {
  const done = progress.lessons[lesson.id] ?? [];
  return lesson.steps.filter((step) => done.includes(step.id)).length;
};

/**
 * The step to open a lesson at, counted from 1 as in the address: the step
 * the map names in "step X of Y", and the first step of a lesson not started.
 */
export const resumeStep = (progress: Progress, lesson: Lesson): number =>
  Math.max(1, completedSteps(progress, lesson));

const isStringList = (value: unknown): value is string[] =>
  Array.isArray(value) && value.every((item) => typeof item === "string");

/** Read stored text. Anything we do not recognise gives empty progress. */
export const parse = (text: string | null): Progress => {
  if (text === null) {
    return EMPTY;
  }
  try {
    const value: unknown = JSON.parse(text);
    if (
      typeof value !== "object" ||
      value === null ||
      !("version" in value) ||
      value.version !== 1 ||
      !("lessons" in value) ||
      typeof value.lessons !== "object" ||
      value.lessons === null
    ) {
      return EMPTY;
    }
    const lessons: Record<string, string[]> = {};
    for (const [lesson, steps] of Object.entries(value.lessons)) {
      if (isStringList(steps)) {
        lessons[lesson] = steps;
      }
    }
    return { lessons, version: 1 };
  } catch {
    return EMPTY;
  }
};
