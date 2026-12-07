import { findLesson, LESSONS } from "@factories/curriculum/course";
import { check, scene } from "@factories/scene/build";
import { app, human, link, model } from "@factories/scene/kit";
import { describe, expect, it } from "vitest";
import { noteMarks, notesOf } from "./changes";
import {
  clampCut,
  clampDial,
  fill,
  leverScene,
  openState,
  reached,
  readChoice,
  readDial,
  readLever,
  readSwitches,
  say,
} from "./lever";

const after = scene(
  human("you", { at: [0, 0] }),
  app("harness", { at: [1, 0], label: "Harness" }),
  model("model", { at: [2, 0], note: "asks" }),
  link("ask", "you", "harness"),
  link("call", "harness", "model")
);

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

describe("the figure of a lever", () => {
  const window = scene(
    human("you", { at: [0, 0] }),
    model("model", { at: [1, 0] }),
    link("ask", "you", "model")
  );

  it("fills the followed part with the number, and makes the reached change", () => {
    const turns = {
      follow: { note: "{{value}} turns", part: "model" },
      kind: "dial" as const,
      min: 1,
      outcome: "Read",
      prompt: "Run {{value}} turns",
      readings: [1, 2, 4],
      scenes: [{ from: 3, put: [app("app", { at: [2, 0] })] }],
      start: 1,
    };
    const low = leverScene(window, turns, openState(turns));
    expect(low.nodes[1]).toMatchObject({ level: 0.25, note: "1 turns" });
    expect(low.nodes).toHaveLength(2);
    const high = leverScene(window, turns, { kind: "dial", value: 3 });
    expect(high.nodes[1]).toMatchObject({ level: 1, note: "3 turns" });
    expect(high.nodes.map((node) => node.id)).toContain("app");
  });

  it("makes the change of each switch that is on, then of the rule", () => {
    const abilities = {
      kind: "switches" as const,
      otherwise: "safe",
      outcome: "Risk",
      prompt: "Abilities",
      rules: [{ on: [0, 1], reading: "leak", scene: { take: ["ask"] } }],
      switches: [
        {
          label: "Read",
          on: false,
          scene: { put: [app("app", { at: [2, 0] })] },
        },
        { label: "Send", on: false },
      ],
    };
    expect(leverScene(window, abilities, openState(abilities))).toBe(window);
    const both = leverScene(window, abilities, {
      kind: "switches",
      on: [true, true],
    });
    expect(both.nodes.map((node) => node.id)).toEqual(["you", "model", "app"]);
    expect(both.links).toEqual([]);
  });

  it("makes the change of each switch that is off, so two show together", () => {
    const parts = {
      kind: "switches" as const,
      otherwise: "less",
      outcome: "You have",
      prompt: "The system has",
      rules: [{ on: [0, 1], reading: "all" }],
      switches: [
        { label: "A person", on: true, without: { take: ["you"] } },
        { label: "A model", on: true, without: { take: ["model"] } },
      ],
    };
    expect(leverScene(window, parts, openState(parts))).toBe(window);
    const one = leverScene(window, parts, {
      kind: "switches",
      on: [true, false],
    });
    expect(one.nodes.map((node) => node.id)).toEqual(["you"]);
    const none = leverScene(window, parts, {
      kind: "switches",
      on: [false, false],
    });
    expect(none.nodes).toEqual([]);
  });

  it("leaves a sound scene for every position of every row of switches", () => {
    const problems = LESSONS.flatMap((lesson) =>
      lesson.steps.flatMap((step) => {
        const row = step.lever;
        if (row?.kind !== "switches") {
          return [];
        }
        const positions = Array.from(
          { length: 2 ** row.switches.length },
          (_, position) =>
            row.switches.map(
              (__, at) => Math.floor(position / 2 ** at) % 2 === 1
            )
        );
        return positions.flatMap((on) =>
          check(leverScene(step.scene, row, { kind: "switches", on })).map(
            (problem) => `${lesson.id}, step "${step.id}": ${problem}`
          )
        );
      })
    );
    expect(problems).toEqual([]);
  });
});
