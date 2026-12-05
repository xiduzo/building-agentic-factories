import { describe, expect, it } from "vitest";
import {
  answerRecall,
  EMPTY,
  isAnswer,
  openLesson,
  parse,
  predict,
  recallKey,
  SHOWN,
  stepKey,
  toggle,
  write,
} from "./work";

describe("the learner's work", () => {
  it("counts each answer to a recall question", () => {
    const key = recallKey("the-loop", 1);
    const once = answerRecall(EMPTY, key, false);
    const twice = answerRecall(once, key, true);
    expect(key).toBe("the-loop:1");
    expect(once.recall[key]).toEqual({ asked: 1, right: 0 });
    expect(twice.recall[key]).toEqual({ asked: 2, right: 1 });
  });

  it("opens a lesson once", () => {
    const once = openLesson(EMPTY, "the-loop");
    expect(once.opened).toEqual(["the-loop"]);
    expect(openLesson(once, "the-loop")).toBe(once);
  });

  it("keeps the last answer written in a step", () => {
    const key = stepKey("the-loop", "first");
    const first = write(EMPTY, key, { met: [], text: "A first answer." });
    const second = write(first, key, { met: [0, 2], text: "A second." });
    expect(second.written).toEqual({
      "the-loop/first": { met: [0, 2], text: "A second." },
    });
  });

  it("ticks a criterion, and takes the tick away", () => {
    expect(toggle([2], 0)).toEqual([0, 2]);
    expect(toggle([0, 2], 0)).toEqual([2]);
  });

  it("wants some letters before it calls a text an answer", () => {
    expect(isAnswer("   \n  ")).toBe(false);
    expect(isAnswer("Too short.")).toBe(false);
    expect(isAnswer("The model reads only this call.")).toBe(true);
  });

  it("keeps the pick of a prediction, and a new pick replaces it", () => {
    const once = predict(EMPTY, "a/one", 2);
    expect(once.predicted).toEqual({ "a/one": 2 });
    expect(predict(once, "a/one", 2)).toBe(once);
    expect(predict(once, "a/one", SHOWN).predicted).toEqual({ "a/one": SHOWN });
  });

  it("reads back what it stored, and nothing it does not know", () => {
    const work = write(
      openLesson(predict(answerRecall(EMPTY, "a:0", true), "b/one", 1), "b"),
      "b/one",
      { met: [1], text: "Words." }
    );
    expect(parse(JSON.stringify(work))).toEqual(work);
    expect(parse(null)).toBe(EMPTY);
    expect(parse("not json")).toBe(EMPTY);
    expect(parse(JSON.stringify({ version: 2 }))).toBe(EMPTY);
    expect(
      parse(
        JSON.stringify({
          opened: ["a", 3],
          predicted: { "a/one": "x", "a/two": -4 },
          recall: { "a:0": { asked: "one", right: 0 } },
          version: 1,
          written: { "a/one": { met: [0, "x"], text: "Kept." }, bad: 4 },
        })
      )
    ).toEqual({
      opened: ["a"],
      predicted: {},
      recall: {},
      version: 1,
      written: { "a/one": { met: [0], text: "Kept." } },
    });
  });
});
