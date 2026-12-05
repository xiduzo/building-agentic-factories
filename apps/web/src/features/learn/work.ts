/**
 * What the learner made in this browser, apart from progress: the answers
 * they wrote, the options they picked, and how they did on recall
 * questions. Pure functions;
 * `work-store.ts` does the reading and writing. Nothing here leaves the
 * browser, and nothing here is a score.
 */

/** An answer in the learner's own words, and the criteria they ticked. */
export interface Written {
  /** The places of the criteria the learner says the answer meets. */
  readonly met: readonly number[];
  readonly text: string;
}

/** How often a recall question was asked, and how often answered right. */
export interface Tally {
  readonly asked: number;
  readonly right: number;
}

export interface Work {
  /** The lessons whose opening recall questions the learner went through. */
  readonly opened: readonly string[];
  /**
   * Step to the option picked for its prediction, or `SHOWN` for a
   * prediction with no options whose answer the learner looked at. A step
   * with an answered prediction does not ask it again. See `stepKey`.
   */
  readonly predicted: Readonly<Record<string, number>>;
  /** Recall question to its tally. See `recallKey`. */
  readonly recall: Readonly<Record<string, Tally>>;
  readonly version: 1;
  /** Step to the answer written there. See `stepKey`. */
  readonly written: Readonly<Record<string, Written>>;
}

/** A prediction with no options: the learner thought, then looked. */
export const SHOWN = -1;

export const EMPTY: Work = {
  opened: [],
  predicted: {},
  recall: {},
  version: 1,
  written: {},
};

/** An answer of fewer letters than this is not yet an answer to compare. */
export const MIN_ANSWER = 20;

export const recallKey = (lesson: string, at: number): string =>
  `${lesson}:${at}`;

export const stepKey = (lesson: string, step: string): string =>
  `${lesson}/${step}`;

/** True when the text is long enough to compare with a sample answer. */
export const isAnswer = (text: string): boolean =>
  text.replaceAll(/\s/gu, "").length >= MIN_ANSWER;

export const answerRecall = (work: Work, key: string, right: boolean): Work => {
  const tally = work.recall[key] ?? { asked: 0, right: 0 };
  return {
    ...work,
    recall: {
      ...work.recall,
      [key]: {
        asked: tally.asked + 1,
        right: tally.right + (right ? 1 : 0),
      },
    },
  };
};

export const openLesson = (work: Work, lesson: string): Work =>
  work.opened.includes(lesson)
    ? work
    : { ...work, opened: [...work.opened, lesson] };

/** Keep the learner's answer to a step's prediction; a new pick replaces it. */
export const predict = (work: Work, key: string, picked: number): Work =>
  work.predicted[key] === picked
    ? work
    : { ...work, predicted: { ...work.predicted, [key]: picked } };

export const write = (work: Work, key: string, written: Written): Work => ({
  ...work,
  written: { ...work.written, [key]: written },
});

/** Tick a criterion, or take the tick away. */
export const toggle = (met: readonly number[], at: number): number[] =>
  met.includes(at)
    ? met.filter((place) => place !== at)
    : [...met, at].toSorted((first, second) => first - second);

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);

const isCount = (value: unknown): value is number =>
  typeof value === "number" && Number.isInteger(value) && value >= 0;

const tallies = (value: unknown): Record<string, Tally> => {
  const found: Record<string, Tally> = {};
  if (!isRecord(value)) {
    return found;
  }
  for (const [key, tally] of Object.entries(value)) {
    if (isRecord(tally) && isCount(tally.asked) && isCount(tally.right)) {
      found[key] = { asked: tally.asked, right: tally.right };
    }
  }
  return found;
};

const picks = (value: unknown): Record<string, number> => {
  const found: Record<string, number> = {};
  if (!isRecord(value)) {
    return found;
  }
  for (const [key, picked] of Object.entries(value)) {
    if (picked === SHOWN || isCount(picked)) {
      found[key] = picked;
    }
  }
  return found;
};

const answers = (value: unknown): Record<string, Written> => {
  const found: Record<string, Written> = {};
  if (!isRecord(value)) {
    return found;
  }
  for (const [key, written] of Object.entries(value)) {
    if (
      isRecord(written) &&
      typeof written.text === "string" &&
      Array.isArray(written.met)
    ) {
      found[key] = { met: written.met.filter(isCount), text: written.text };
    }
  }
  return found;
};

/** Read stored text. Anything we do not recognise gives empty work. */
export const parse = (text: string | null): Work => {
  if (text === null) {
    return EMPTY;
  }
  try {
    const value: unknown = JSON.parse(text);
    if (!isRecord(value) || value.version !== 1) {
      return EMPTY;
    }
    return {
      opened: Array.isArray(value.opened)
        ? value.opened.filter((item) => typeof item === "string")
        : [],
      predicted: picks(value.predicted),
      recall: tallies(value.recall),
      version: 1,
      written: answers(value.written),
    };
  } catch {
    return EMPTY;
  }
};
