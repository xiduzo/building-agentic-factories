import { LESSONS } from "@factories/curriculum/course";
import type { Lesson } from "@factories/curriculum/schema";
import { describe, expect, it } from "vitest";
import type { PlayerEvent, PlayerState } from "./player";
import { asks, isLastStep, reduce, start, viewOf } from "./player";

const [first] = LESSONS;
if (first === undefined) {
  throw new Error("the course has no lesson");
}
const lesson: Lesson = first;
const predicted = lesson.steps.findIndex((step) => step.predict !== undefined);
const last = lesson.steps.length - 1;

const play = (state: PlayerState, ...events: PlayerEvent[]): PlayerState =>
  events.reduce((current, event) => reduce(lesson, current, event), state);

describe("the player", () => {
  it("starts at the given step, inside the lesson", () => {
    expect(start(lesson, 2)).toEqual({ from: 2, revealed: false, step: 2 });
    expect(start(lesson, 999).step).toBe(last);
    expect(start(lesson, -3).step).toBe(0);
    expect(start(lesson, Number.NaN).step).toBe(0);
  });

  it("moves one step forward and remembers where it came from", () => {
    expect(play(start(lesson, 0), { type: "next" })).toEqual({
      from: 0,
      revealed: false,
      step: 1,
    });
  });

  it("moves one step back, and stays at the first step", () => {
    expect(play(start(lesson, 1), { type: "back" }).step).toBe(0);
    const atStart = start(lesson, 0);
    expect(play(atStart, { type: "back" })).toBe(atStart);
  });

  it("stays at the last step", () => {
    const atEnd = start(lesson, last);
    expect(play(atEnd, { type: "next" })).toBe(atEnd);
    expect(isLastStep(lesson, atEnd)).toBe(true);
    expect(isLastStep(lesson, start(lesson, 0))).toBe(false);
  });

  it("opens a step with its prediction asked, and reveals the answer", () => {
    expect(predicted).toBeGreaterThan(0);
    const asked = play(start(lesson, predicted - 1), { type: "next" });
    expect(asked).toEqual({
      from: predicted - 1,
      revealed: false,
      step: predicted,
    });
    const answered = play(asked, { type: "reveal" });
    expect(answered).toEqual({ ...asked, revealed: true });
    expect(play(answered, { type: "reveal" })).toBe(answered);
  });

  it("answers an open prediction before it moves on", () => {
    const asked = start(lesson, predicted);
    expect(asks(lesson, asked)).toBe(true);
    const answered = play(asked, { type: "next" });
    expect(answered).toEqual({ ...asked, revealed: true });
    expect(asks(lesson, answered)).toBe(false);
    expect(play(answered, { type: "next" }).step).toBe(predicted + 1);
  });

  it("reveals nothing on a step that asks nothing", () => {
    const plain = lesson.steps.findIndex((step) => step.predict === undefined);
    const state = start(lesson, plain);
    expect(play(state, { type: "reveal" })).toBe(state);
  });

  it("asks again when the learner comes back to the step", () => {
    const answered = play(start(lesson, predicted), { type: "reveal" });
    const back = play(answered, { type: "next" }, { type: "back" });
    expect(back.step).toBe(predicted);
    expect(back.revealed).toBe(false);
  });

  it("jumps to a step, inside the lesson", () => {
    expect(play(start(lesson, 0), { step: 3, type: "go" })).toEqual({
      from: 0,
      revealed: false,
      step: 3,
    });
    expect(play(start(lesson, 0), { step: 999, type: "go" }).step).toBe(last);
  });

  it("does nothing on a jump to the step it is on", () => {
    const state = start(lesson, 2);
    expect(play(state, { step: 2, type: "go" })).toBe(state);
  });

  it("keeps the figure one step back while a question is open", () => {
    const asked = play(start(lesson, predicted - 1), { type: "next" });
    const open = viewOf(lesson, asked);
    expect(open?.asking).toBe(true);
    expect(open?.drawn).toBe(lesson.steps[predicted - 1]);
    const answered = viewOf(lesson, play(asked, { type: "reveal" }));
    expect(answered?.asking).toBe(false);
    expect(answered?.drawn).toBe(lesson.steps[predicted]);
    expect(answered?.drawnFrom).toBe(lesson.steps[predicted - 1]);
  });

  it("draws a step that asks nothing from the step the learner left", () => {
    const view = viewOf(lesson, play(start(lesson, 0), { type: "next" }));
    expect(view?.drawn).toBe(lesson.steps[1]);
    expect(view?.drawnFrom).toBe(lesson.steps[0]);
    expect(view?.drawnBefore).toBe(lesson.steps[0]);
  });
});
