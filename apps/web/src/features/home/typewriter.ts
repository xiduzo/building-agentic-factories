/**
 * The word in the home headline: "How software gets built by agents." The
 * word types itself out, rests, deletes itself and makes room for the
 * next thing agents build. Pure, so it can be tested without a browser
 * and the prerendered page shows the first word whole.
 */

/** Things a factory of agents can build, software first. */
export const WORDS = [
  "software",
  "a report",
  "a campaign",
  "a lesson plan",
  "a pitch deck",
  "a legal brief",
  "a budget",
  "a newsletter",
] as const;

export interface Typing {
  readonly deleting: boolean;
  /** How many of its letters show. */
  readonly shown: number;
  /** The word being typed or deleted, as an index into WORDS. */
  readonly word: number;
}

/** Milliseconds per letter typed and deleted, and the rests between. */
const TYPE_MS = 70;
const DELETE_MS = 35;
const REST_MS = 5000;
const EMPTY_MS = 400;

const wordOf = (typing: Typing): string => WORDS[typing.word] ?? "";

/** The page starts with the first word typed out in full. */
export const START: Typing = {
  deleting: false,
  shown: wordOf({ deleting: false, shown: 0, word: 0 }).length,
  word: 0,
};

/** The letters of the word that show. */
export const textOf = (typing: Typing): string =>
  wordOf(typing).slice(0, typing.shown);

/** The whole word shows and is not yet being deleted. */
export const resting = (typing: Typing): boolean =>
  !typing.deleting && typing.shown === wordOf(typing).length;

/** How long the headline holds this state before the next one. */
export const holdOf = (typing: Typing): number => {
  if (resting(typing)) {
    return REST_MS;
  }
  if (typing.deleting) {
    return typing.shown === 0 ? EMPTY_MS : DELETE_MS;
  }
  return TYPE_MS;
};

/** One letter later: typed, deleted, or on to the next word. */
export const nextOf = (typing: Typing): Typing => {
  if (!typing.deleting) {
    return resting(typing)
      ? { ...typing, deleting: true }
      : { ...typing, shown: typing.shown + 1 };
  }
  if (typing.shown > 0) {
    return { ...typing, shown: typing.shown - 1 };
  }
  return { deleting: false, shown: 0, word: (typing.word + 1) % WORDS.length };
};
