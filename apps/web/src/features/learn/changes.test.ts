import { findLesson } from "@factories/curriculum/course";
import { scene } from "@factories/scene/build";
import { app, human, link, model } from "@factories/scene/kit";
import { describe, expect, it } from "vitest";
import {
  changedParts,
  changesOf,
  marksOf,
  noteMarks,
  notesOf,
  partsNamed,
  readingsOf,
} from "./changes";
import {
  clampCut,
  clampDial,
  fill,
  reached,
  readChoice,
  readDial,
  readLever,
  readSwitches,
  say,
} from "./lever";

const before = scene(
  human("you", { at: [0, 0] }),
  model("model", { at: [2, 0] }),
  link("ask", "you", "model")
);
const after = scene(
  human("you", { at: [0, 0] }),
  app("harness", { at: [1, 0], label: "Harness" }),
  model("model", { at: [2, 0], note: "asks" }),
  link("ask", "you", "harness"),
  link("call", "harness", "model")
);

describe("what a step changed", () => {
  it("finds the parts that are new or look different", () => {
    expect(changedParts(before, after)).toEqual(["harness", "model"]);
    expect(changedParts(after, after)).toEqual([]);
  });

  it("finds the parts a line names, as whole words", () => {
    expect(partsNamed("The harness calls the model", after)).toEqual([
      "harness",
      "model",
    ]);
    expect(partsNamed("A remodelled room", after)).toEqual([]);
  });

  it("points a line that names no part at everything that changed", () => {
    const lesson = findLesson("the-loop");
    const step = lesson?.steps[1];
    const earlier = lesson?.steps[0];
    if (step === undefined || earlier === undefined) {
      throw new Error("the loop lesson has no second step");
    }
    const changes = changesOf(step, earlier.scene);
    expect(changes.map((change) => change.text)).toEqual(step.changed);
    for (const change of changes) {
      expect(change.parts.length).toBeGreaterThan(0);
    }
  });

  it("numbers a part by the first line that names it", () => {
    const marks = marksOf([
      { named: false, parts: ["you"], text: "Many turns later" },
      { named: true, parts: ["harness", "model"], text: "The harness calls" },
      { named: true, parts: ["model"], text: "The model asks" },
    ]);
    expect([...marks]).toEqual([
      ["harness", 2],
      ["model", 2],
    ]);
  });

  it("sets every metric next to its value one step earlier", () => {
    const lesson = findLesson("the-loop");
    const [first, second] = lesson?.steps ?? [];
    if (lesson === undefined || first === undefined || second === undefined) {
      throw new Error("the loop lesson has no two steps");
    }
    const readings = readingsOf(lesson, second, first);
    expect(readings.map((reading) => reading.id)).toEqual(
      lesson.metrics.map((metric) => metric.id)
    );
    expect(readings.find((reading) => reading.id === "calls")).toMatchObject({
      moved: true,
      value: 2,
      was: 0,
    });
    expect(readingsOf(lesson, first, undefined).some((r) => r.moved)).toBe(
      false
    );
  });
});

const lever = {
  kind: "cut" as const,
  bars: [1, 2, 3, 4],
  label: "Input sent",
  outcome: "Stops at {{value}}. Never run: {{rest}}. Paid: {{share}}.",
  prompt: "A limit of {{value}} turns.",
  start: 2,
  unit: "Turn",
};

describe("a lever", () => {
  it("keeps the cut on a whole bar inside the row", () => {
    expect(clampCut(lever, 0)).toBe(1);
    expect(clampCut(lever, 2.6)).toBe(3);
    expect(clampCut(lever, 99)).toBe(4);
    expect(clampCut(lever, Number.NaN)).toBe(2);
  });

  it("reads the bars before and after the cut", () => {
    expect(readLever(lever, 2)).toEqual({
      rest: 2,
      share: 0.3,
      sum: 3,
      value: 2,
    });
    expect(readLever(lever, 4)).toMatchObject({ rest: 0, share: 1, sum: 10 });
  });

  it("fills the numbers into a sentence", () => {
    const pieces = fill(lever.outcome, readLever(lever, 2));
    expect(pieces.map((piece) => piece.text).join("")).toBe(
      "Stops at 2. Never run: 2. Paid: 30%."
    );
    expect(pieces.filter((piece) => piece.token).map((p) => p.token)).toEqual([
      "value",
      "rest",
      "share",
    ]);
  });
});

const dial = {
  goal: { found: "Found.", reading: "stopped" },
  kind: "dial" as const,
  min: 0,
  outcome: "How the run ends",
  prompt: "Stop after {{value}} rounds.",
  readings: ["never checked", 12, "stopped"],
  start: 1,
  unit: "×",
};

const switches = {
  kind: "switches" as const,
  otherwise: "no",
  outcome: "The harm can complete",
  prompt: "Abilities",
  rules: [
    { off: [2], on: [0, 1], reading: "nearly" },
    { on: [0, 1, 2], reading: "yes" },
  ],
  switches: [
    { label: "Files", on: true },
    { label: "Inbox", on: true },
    { label: "Mail", on: true },
  ],
};

describe("the other levers", () => {
  it("reads a dial at a value that has a reading", () => {
    expect(clampDial(dial, -4)).toBe(0);
    expect(clampDial(dial, 9)).toBe(2);
    expect(readDial(dial, 1)).toBe(12);
    expect(say(12, dial.unit)).toBe("12×");
    expect(say("stopped", dial.unit)).toBe("stopped");
  });

  it("knows when the learner got the reading to find", () => {
    expect(reached(dial, readDial(dial, 1))).toBe(false);
    expect(reached(dial, readDial(dial, 2))).toBe(true);
    expect(reached(lever, 3)).toBe(false);
  });

  it("reads a choice only once an option is picked", () => {
    const choice = {
      kind: "choice" as const,
      options: [
        { label: "Spelling", reading: "merges on evidence" },
        { label: "Payments", reading: "a person, always" },
      ],
      outcome: "Where it goes",
      prompt: "This change touches",
    };
    expect(readChoice(choice, undefined)).toBeUndefined();
    expect(readChoice(choice, 1)).toBe("a person, always");
  });

  it("reads switches by the first rule that agrees", () => {
    expect(readSwitches(switches, [true, true, true])).toBe("yes");
    expect(readSwitches(switches, [true, true, false])).toBe("nearly");
    expect(readSwitches(switches, [false, true, true])).toBe("no");
  });
});

describe("the notes of a step", () => {
  it("numbers the paragraphs that are about a part", () => {
    const first = findLesson("one-call-no-memory")?.steps[0];
    if (first === undefined) {
      throw new Error("the lesson has no first step");
    }
    const notes = notesOf({
      ...first,
      body: ["Plain.", { at: "model", text: "About the model." }],
      scene: after,
    });
    expect(notes[1]?.name).toBe("Model");
    expect(notes.map((note) => note.number)).toEqual([0, 1]);
    expect(noteMarks(notes)).toEqual(new Map([["model", 1]]));
  });
});
