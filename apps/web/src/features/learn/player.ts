import type { Lesson } from "@factories/curriculum/schema";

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

export const reduce = (
  lesson: Lesson,
  state: PlayerState,
  event: PlayerEvent
): PlayerState => {
  switch (event.type) {
    case "next":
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
      return lesson.steps[state.step]?.predict === undefined || state.revealed
        ? state
        : { ...state, revealed: true };
    default: {
      const unknown: never = event;
      return unknown;
    }
  }
};

export const isLastStep = (lesson: Lesson, state: PlayerState): boolean =>
  state.step === lesson.steps.length - 1;
