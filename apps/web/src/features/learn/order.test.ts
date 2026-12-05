import { LESSONS } from "@factories/curriculum/course";
import { describe, expect, it } from "vitest";
import { orderOf } from "./order";

const LEAST_SHARE = 0.2;
const THREE = 3;

describe("the order of the options", () => {
  it("holds every option one time", () => {
    for (const count of [2, THREE, 4]) {
      expect(orderOf("Who answers?", count).toSorted((a, b) => a - b)).toEqual(
        Array.from({ length: count }, (_item, at) => at)
      );
    }
  });

  it("is the same each time for one question", () => {
    expect(orderOf("Who says done?", THREE)).toEqual(
      orderOf("Who says done?", THREE)
    );
  });

  it("puts the right option of the course in each place about as often", () => {
    const questions = LESSONS.flatMap((lesson) => [
      ...lesson.steps.flatMap((step) =>
        step.predict?.options === undefined ? [] : [step.predict]
      ),
      ...lesson.recall,
    ]).filter((question) => question.options?.length === THREE);
    const places = [0, 0, 0];
    for (const question of questions) {
      const place = orderOf(question.question, THREE).indexOf(
        question.right ?? 0
      );
      places[place] = (places[place] ?? 0) + 1;
    }
    for (const count of places) {
      expect(count / questions.length).toBeGreaterThan(LEAST_SHARE);
    }
  });
});
