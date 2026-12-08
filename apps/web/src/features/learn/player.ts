import type { Lesson, Step } from "@factories/curriculum/schema";

/**
 * The player: where a learner is in a lesson. A pure reducer with no
 * effects; the route applies it and the stage plays the result.
 */

/**
 * A step plays in parts. A step with a prediction asks it, then shows the
 * answer, then shows the rest of the step. A step that asks nothing has one
 * part.
 */
export type Part = "answer" | "ask" | "body";

export interface PlayerState {
  /** The step shown before this one, for the transition. */
  readonly from: number;
  /** The part of the step on screen. */
  readonly part: Part;
  /** The step on screen, counted from 0. */
  readonly step: number;
}

export type PlayerEvent =
  | { readonly type: "back" }
  | { readonly type: "go"; readonly step: number }
  | { readonly type: "next" }
  | { readonly type: "reveal" };

const ASKED: readonly Part[] = ["ask", "answer", "body"];
const PLAIN: readonly Part[] = ["body"];

/** The parts of a step, in the order the learner meets them. */
export const partsOf = (step: Step | undefined): readonly Part[] =>
  step?.predict === undefined ? PLAIN : ASKED;

const clamp = (lesson: Lesson, step: number): number =>
  Math.min(lesson.steps.length - 1, Math.max(0, Math.trunc(step)));

const first = (lesson: Lesson, step: number): Part =>
  partsOf(lesson.steps[step])[0] ?? "body";

const last = (lesson: Lesson, step: number): Part =>
  partsOf(lesson.steps[step]).at(-1) ?? "body";

export const start = (lesson: Lesson, step: number): PlayerState => {
  const at = Number.isFinite(step) ? clamp(lesson, step) : 0;
  return { from: at, part: first(lesson, at), step: at };
};

/**
 * Going forward, a step opens at its first part: its question is asked,
 * not answered. Going back, it opens at its last part: the learner has seen
 * it all already.
 */
const show = (
  lesson: Lesson,
  state: PlayerState,
  step: number
): PlayerState => ({
  from: state.step,
  part: step < state.step ? last(lesson, step) : first(lesson, step),
  step,
});

/** The part before or after this one in the step, if there is one. */
const shift = (
  lesson: Lesson,
  state: PlayerState,
  by: number
): Part | undefined => {
  const parts = partsOf(lesson.steps[state.step]);
  return parts[parts.indexOf(state.part) + by];
};

/** True while the step's prediction is asked and not yet answered. */
export const asks = (state: PlayerState): boolean => state.part === "ask";

/** True while the step holds back its text and its figure. */
export const holds = (state: PlayerState): boolean => state.part !== "body";

export const reduce = (
  lesson: Lesson,
  state: PlayerState,
  event: PlayerEvent
): PlayerState => {
  switch (event.type) {
    case "next": {
      // The parts of a step come first: the learner never walks past a
      // step without seeing what it holds.
      const part = shift(lesson, state, 1);
      if (part !== undefined) {
        return { ...state, part };
      }
      return state.step === lesson.steps.length - 1
        ? state
        : show(lesson, state, state.step + 1);
    }
    case "back": {
      const part = shift(lesson, state, -1);
      if (part !== undefined) {
        // The figure goes back with the text, so it plays no transition.
        return { from: state.step, part, step: state.step };
      }
      return state.step === 0 ? state : show(lesson, state, state.step - 1);
    }
    case "go": {
      const step = clamp(lesson, event.step);
      return step === state.step ? state : show(lesson, state, step);
    }
    case "reveal":
      // Only a step that asks something has an answer to show.
      return asks(state) ? { ...state, part: "answer" } : state;
    default: {
      const unknown: never = event;
      return unknown;
    }
  }
};

export const isLastStep = (lesson: Lesson, state: PlayerState): boolean =>
  state.step === lesson.steps.length - 1;

/** What the screen shows for a place in a lesson. */
export interface View {
  /** True when the figure plays the answer to the question of the step. */
  readonly answers: boolean;
  /** The step before this one in the lesson: what "changed" compares with. */
  readonly before: Step;
  /** The step whose figure is on screen. */
  readonly drawn: Step;
  /** The step the figure moves from. */
  readonly drawnFrom: Step;
  /** True while the figure stays one step back: the question and its answer. */
  readonly held: boolean;
  readonly part: Part;
  readonly step: Step;
}

/**
 * While a question and its answer are on screen, the figure stays one step
 * back; the rest of the step then plays the change. A step that asks
 * nothing moves from the step the learner came from, and so does any step
 * the learner comes back to from a later one.
 */
export const viewOf = (
  lesson: Lesson,
  state: PlayerState
): View | undefined => {
  const step = lesson.steps[state.step];
  if (step === undefined) {
    return;
  }
  const before = lesson.steps[state.step - 1] ?? step;
  const left = lesson.steps[state.from] ?? step;
  const held = holds(state);
  // A learner who comes back from a later step sees no answer play.
  const answers = step.predict !== undefined && state.from <= state.step;
  if (held) {
    return {
      answers: false,
      before,
      drawn: before,
      drawnFrom: state.from === state.step ? before : left,
      held,
      part: state.part,
      step,
    };
  }
  return {
    answers,
    before,
    drawn: step,
    drawnFrom: answers ? before : left,
    held,
    part: state.part,
    step,
  };
};
