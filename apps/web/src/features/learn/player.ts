import type { Lesson, Step } from "@factories/curriculum/schema";

/**
 * The player: where a learner is in a lesson. A pure reducer with no
 * effects; the route applies it and the stage plays the result.
 */

export interface PlayerState {
  /** The step shown before this one, for the transition. */
  readonly from: number;
  /** True once the answer to this step's prediction is on screen. */
  readonly revealed: boolean;
  /** The step on screen, counted from 0. */
  readonly step: number;
}

export type PlayerEvent =
  | { readonly type: "back" }
  | { readonly type: "go"; readonly step: number }
  | { readonly type: "next" }
  | { readonly type: "reveal" };

const clamp = (lesson: Lesson, step: number): number =>
  Math.min(lesson.steps.length - 1, Math.max(0, Math.trunc(step)));

export const start = (lesson: Lesson, step: number): PlayerState => {
  const at = Number.isFinite(step) ? clamp(lesson, step) : 0;
  return { from: at, revealed: false, step: at };
};

/** A step always opens with its prediction asked, not answered. */
const show = (state: PlayerState, step: number): PlayerState => ({
  from: state.step,
  revealed: false,
  step,
});

/** True while the step's prediction is asked and not yet answered. */
export const asks = (lesson: Lesson, state: PlayerState): boolean =>
  lesson.steps[state.step]?.predict !== undefined && !state.revealed;

export const reduce = (
  lesson: Lesson,
  state: PlayerState,
  event: PlayerEvent
): PlayerState => {
  switch (event.type) {
    case "next":
      // A question still open is answered first: the learner never walks
      // past a step without seeing what it holds.
      if (asks(lesson, state)) {
        return { ...state, revealed: true };
      }
      return state.step === lesson.steps.length - 1
        ? state
        : show(state, state.step + 1);
    case "back":
      return state.step === 0 ? state : show(state, state.step - 1);
    case "go": {
      const step = clamp(lesson, event.step);
      return step === state.step ? state : show(state, step);
    }
    case "reveal":
      // Only a step that asks something has an answer to show.
      return asks(lesson, state) ? { ...state, revealed: true } : state;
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
  /** True while the step's question is open. */
  readonly asking: boolean;
  /** The step before this one in the lesson: what "changed" compares with. */
  readonly before: Step;
  /** The step whose figure and metrics are on screen. */
  readonly drawn: Step;
  /** The step before the drawn one, for the metrics that moved. */
  readonly drawnBefore: Step | undefined;
  /** The step the figure moves from. */
  readonly drawnFrom: Step;
  readonly step: Step;
}

/**
 * While a question is open, the figure and the metrics stay one step back;
 * the answer then plays the change. A step that asks nothing moves from the
 * step the learner came from.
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
  const asking = asks(lesson, state);
  if (asking) {
    return {
      asking,
      before,
      drawn: before,
      drawnBefore: lesson.steps[state.step - 2],
      drawnFrom: left,
      step,
    };
  }
  return {
    asking,
    before,
    drawn: step,
    drawnBefore: lesson.steps[state.step - 1],
    drawnFrom: step.predict === undefined ? left : before,
    step,
  };
};
