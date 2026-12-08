import { LESSONS } from "@factories/curriculum/course";
import type { Lesson } from "@factories/curriculum/schema";
import { describe, expect, it } from "vitest";
import {
  completedSteps,
  completeStep,
  EMPTY,
  isComplete,
  parse,
  resumeStep,
} from "./progress";

const [first] = LESSONS;
if (first === undefined) {
  throw new Error("the course has no lesson");
}
const lesson: Lesson = first;

const all = lesson.steps.reduce(
  (progress, step) => completeStep(progress, lesson.id, step.id),
  EMPTY
);

describe("progress", () => {
  it("adds a completed step and remembers the last position", () => {
    expect(completeStep(EMPTY, "a", "one")).toEqual({
      last: { lesson: "a", step: "one" },
      lessons: { a: ["one"] },
      version: 1,
    });
  });

  it("only grows: a step completed twice is counted once", () => {
    const once = completeStep(EMPTY, "a", "one");
    expect(completeStep(once, "a", "one").lessons).toEqual(once.lessons);
  });

  it("calls a lesson complete when every step of today is done", () => {
    expect(isComplete(EMPTY, lesson)).toBe(false);
    expect(isComplete(all, lesson)).toBe(true);
    expect(completedSteps(all, lesson)).toBe(lesson.steps.length);
  });

  it("opens a lesson at the step the learner is on", () => {
    const [one, two] = lesson.steps;
    if (one === undefined || two === undefined) {
      throw new Error("the lesson has fewer than two steps");
    }
    expect(resumeStep(EMPTY, lesson)).toBe(1);
    const started = completeStep(EMPTY, lesson.id, one.id);
    expect(resumeStep(started, lesson)).toBe(1);
    expect(resumeStep(completeStep(started, lesson.id, two.id), lesson)).toBe(
      2
    );
    expect(resumeStep(all, lesson)).toBe(lesson.steps.length);
  });

  it("makes a lesson incomplete again when it gains a step", () => {
    const [step] = lesson.steps;
    if (step === undefined) {
      throw new Error("the lesson has no step");
    }
    const longer: Lesson = {
      ...lesson,
      steps: [...lesson.steps, { ...step, id: "a-new-step" }],
    };
    expect(isComplete(all, longer)).toBe(false);
    expect(completedSteps(all, longer)).toBe(lesson.steps.length);
  });

  it("reads back what it wrote", () => {
    expect(parse(JSON.stringify(all)).lessons).toEqual(all.lessons);
  });

  it("gives empty progress for text it does not recognise", () => {
    expect(parse(null)).toBe(EMPTY);
    expect(parse("not json")).toBe(EMPTY);
    expect(parse('{"version":2,"lessons":{}}')).toBe(EMPTY);
    expect(parse('{"version":1,"lessons":null}')).toBe(EMPTY);
    expect(
      parse('{"version":1,"lessons":{"a":[1],"b":["x"]}}').lessons
    ).toEqual({ b: ["x"] });
  });
});
