import { LESSONS } from "@factories/curriculum/course";
import type { Lesson } from "@factories/curriculum/schema";
import { describe, expect, it } from "vitest";
import type { PlayerEvent, PlayerState } from "./player";
import {
  asks,
  holds,
  isLastStep,
  partsOf,
  reduce,
  start,
  viewOf,
} from "./player";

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
    expect(start(lesson, 0)).toEqual({ from: 0, part: "body", step: 0 });
    expect(start(lesson, predicted).part).toBe("ask");
    expect(start(lesson, 999).step).toBe(last);
    expect(start(lesson, -3).step).toBe(0);
    expect(start(lesson, Number.NaN).step).toBe(0);
  });

  it("moves one step forward and remembers where it came from", () => {
    expect(play(start(lesson, 0), { type: "next" })).toEqual({
      from: 0,
      part: partsOf(lesson.steps[1])[0],
      step: 1,
    });
  });

  it("moves one step back, and stays at the first step", () => {
    expect(play(start(lesson, 1), { type: "back" }).step).toBe(0);
    const atStart = start(lesson, 0);
    expect(play(atStart, { type: "back" })).toBe(atStart);
  });

  it("stays at the last step", () => {
    const atEnd = { ...start(lesson, last), part: "body" as const };
    expect(play(atEnd, { type: "next" })).toBe(atEnd);
    expect(isLastStep(lesson, atEnd)).toBe(true);
    expect(isLastStep(lesson, start(lesson, 0))).toBe(false);
  });

  it("plays a step with a prediction in three parts: ask, answer, body", () => {
    expect(predicted).toBeGreaterThan(0);
    const asked = play(start(lesson, predicted - 1), { type: "next" });
    expect(asked).toEqual({
      from: predicted - 1,
      part: "ask",
      step: predicted,
    });
    expect(asks(asked)).toBe(true);
    const answered = play(asked, { type: "next" });
    expect(answered.part).toBe("answer");
    expect(holds(answered)).toBe(true);
    const body = play(answered, { type: "next" });
    expect(body).toEqual({ ...asked, part: "body" });
    expect(holds(body)).toBe(false);
    expect(play(body, { type: "next" }).step).toBe(predicted + 1);
  });

  it("reveals the answer once, and only when a question is open", () => {
    const answered = play(start(lesson, predicted), { type: "reveal" });
    expect(answered.part).toBe("answer");
    expect(play(answered, { type: "reveal" })).toBe(answered);
    const plain = lesson.steps.findIndex((step) => step.predict === undefined);
    const state = start(lesson, plain);
    expect(play(state, { type: "reveal" })).toBe(state);
  });

  it("goes back a part inside a step before it leaves the step", () => {
    const body = play(
      start(lesson, predicted),
      { type: "next" },
      { type: "next" }
    );
    const answer = play(body, { type: "back" });
    expect(answer).toEqual({
      from: predicted,
      part: "answer",
      step: predicted,
    });
    const asked = play(answer, { type: "back" });
    expect(asked.part).toBe("ask");
    expect(play(asked, { type: "back" }).step).toBe(predicted - 1);
  });

  it("opens a step at its last part when the learner comes back to it", () => {
    const back = play(start(lesson, predicted + 1), { type: "back" });
    expect(back).toEqual({
      from: predicted + 1,
      part: "body",
      step: predicted,
    });
  });

  it("jumps to a step, inside the lesson", () => {
    expect(play(start(lesson, 0), { step: 3, type: "go" })).toEqual({
      from: 0,
      part: partsOf(lesson.steps[3])[0],
      step: 3,
    });
    expect(play(start(lesson, 0), { step: 999, type: "go" }).step).toBe(last);
  });

  it("does nothing on a jump to the step it is on", () => {
    const state = start(lesson, 2);
    expect(play(state, { step: 2, type: "go" })).toBe(state);
  });

  it("keeps the figure one step back while the question and its answer show", () => {
    const asked = play(start(lesson, predicted - 1), { type: "next" });
    const open = viewOf(lesson, asked);
    expect(open?.held).toBe(true);
    expect(open?.drawn).toBe(lesson.steps[predicted - 1]);
    const answered = viewOf(lesson, play(asked, { type: "reveal" }));
    expect(answered?.held).toBe(true);
    expect(answered?.drawn).toBe(lesson.steps[predicted - 1]);
    const body = viewOf(
      lesson,
      play(asked, { type: "reveal" }, { type: "next" })
    );
    expect(body?.held).toBe(false);
    expect(body?.drawn).toBe(lesson.steps[predicted]);
    expect(body?.drawnFrom).toBe(lesson.steps[predicted - 1]);
  });

  it("draws a step with a question from the later step the learner came back from", () => {
    const back = play(start(lesson, predicted + 1), { type: "back" });
    const view = viewOf(lesson, back);
    expect(view?.held).toBe(false);
    expect(view?.drawn).toBe(lesson.steps[predicted]);
    expect(view?.drawnFrom).toBe(lesson.steps[predicted + 1]);
  });

  it("draws a step that asks nothing from the step the learner left", () => {
    const view = viewOf(lesson, play(start(lesson, 0), { type: "next" }));
    expect(view?.drawn).toBe(lesson.steps[1]);
    expect(view?.drawnFrom).toBe(lesson.steps[0]);
  });
});
