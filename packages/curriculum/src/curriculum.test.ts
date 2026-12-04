import { scene } from "@factories/scene/build";
import { still } from "@factories/scene/frame";
import { app, human, link, model } from "@factories/scene/kit";
import { extentOf, toSvg } from "@factories/scene/svg";
import { lightTheme } from "@factories/scene/theme";
import { describe, expect, it } from "vitest";
import { LESSONS, LEVELS, MODULES } from "./course.ts";
import type { FactRegistry } from "./facts.ts";
import { FACTS, factIdsIn, staleFacts, withoutFacts } from "./facts.ts";
import { lessonProblems } from "./rules.ts";
import type { Lesson } from "./schema.ts";

const picture = scene(
  human("you", { at: [0, 0] }),
  model("model", { at: [1, 0] }),
  link("ask", "you", "model")
);

const sound: Lesson = {
  difficulty: "beginner",
  id: "a-lesson",
  metrics: [{ id: "turns", label: "Turns" }],
  minutes: 5,
  module: "01-the-model-call",
  reviewedAt: "2026-12-04",
  steps: [
    {
      body: ["A first step."],
      callout: "A remark.",
      changed: [],
      chapter: "setup",
      id: "first",
      label: "First",
      metrics: { turns: 1 },
      scene: picture,
    },
    {
      body: ["A second step."],
      callout: "A remark.",
      changed: [],
      chapter: "problem",
      id: "second",
      label: "Second",
      metrics: { turns: 2 },
      scene: picture,
    },
    {
      body: ["A last step."],
      callout: "A remark.",
      changed: [],
      chapter: "recap",
      id: "last",
      label: "Last",
      metrics: { turns: 2 },
      scene: picture,
    },
  ],
  subtitle: "A subtitle",
  title: "A lesson",
  volatility: "evergreen",
};

const withStep = (
  index: number,
  change: Partial<Lesson["steps"][number]>
): Lesson => ({
  ...sound,
  steps: sound.steps.map((step, at) =>
    at === index ? { ...step, ...change } : step
  ),
});

const someFacts: FactRegistry = {
  "old.fast": {
    asOf: "2026-01",
    reviewedAt: "2026-01-10",
    source: { read: "2026-01-10", standing: "primary", url: "https://a.test" },
    value: "about forty hours",
    volatility: "fast",
  },
  "old.evergreen": {
    asOf: "2020-01",
    reviewedAt: "2020-01-10",
    source: { read: "2020-01-10", standing: "primary", url: "https://b.test" },
    value: "stateless",
    volatility: "evergreen",
  },
  "new.fast": {
    asOf: "2026-11",
    reviewedAt: "2026-11-20",
    source: {
      read: "2026-11-20",
      standing: "secondary",
      url: "https://c.test",
    },
    value: "a few",
    volatility: "fast",
  },
};

describe("the content rules", () => {
  it("accept a sound lesson", () => {
    expect(lessonProblems(sound, {})).toEqual([]);
  });

  it("reject a lesson that does not match the schema", () => {
    expect(lessonProblems({ ...sound, id: "Not An Id" }, {})).not.toEqual([]);
    expect(lessonProblems({ ...sound, steps: [] }, {})).not.toEqual([]);
  });

  it("want a recap as the last step", () => {
    expect(lessonProblems(withStep(2, { chapter: "insight" }), {})).toEqual([
      "the last step is not a recap",
    ]);
  });

  it("want unique step ids", () => {
    expect(lessonProblems(withStep(1, { id: "first" }), {})).toEqual([
      'step id "first" is used more than once',
    ]);
  });

  it("want a value for every metric, and no other", () => {
    expect(lessonProblems(withStep(0, { metrics: { cost: 1 } }), {})).toEqual([
      'step "first" has no value for metric "turns"',
      'step "first" has a value for unknown metric "cost"',
    ]);
  });

  it("refuse a number in the text", () => {
    const problems = lessonProblems(
      withStep(0, { body: ["It runs for 40 hours."] }),
      {}
    );
    expect(problems).toHaveLength(1);
    expect(problems[0]).toContain("make it a fact");
  });

  it("accept a number that comes from a known fact", () => {
    const body = ["It runs for {{fact:old.fast}}."];
    expect(lessonProblems(withStep(0, { body }), someFacts)).toEqual([]);
    expect(lessonProblems(withStep(0, { body }), {})).toEqual([
      'step "first" refers to unknown fact "old.fast"',
    ]);
  });

  it("limit the length of a paragraph and of a callout", () => {
    const long = Array.from({ length: 50 }, () => "word").join(" ");
    expect(lessonProblems(withStep(0, { body: [long] }), {})).toHaveLength(1);
    expect(lessonProblems(withStep(0, { callout: long }), {})).toHaveLength(1);
  });

  it("accept a lever whose numbers stand in its tokens", () => {
    const lever = {
      kind: "cut" as const,
      bars: [1, 2, 3],
      label: "Input sent, turn by turn",
      outcome: "It stops at turn {{value}}. Turns never sent: {{rest}}.",
      prompt: "A limit of {{value}} turns.",
      start: 2,
      unit: "Turn",
    };
    expect(lessonProblems(withStep(1, { lever }), {})).toEqual([]);
  });

  it("refuse a lever that starts past its bars, names no number or an unknown token", () => {
    const lever = {
      kind: "cut" as const,
      bars: [1, 2, 3],
      label: "Input sent",
      outcome: "It stops at turn {{turn}}.",
      prompt: "A limit of some turns.",
      start: 4,
      unit: "Turn",
    };
    const problems = lessonProblems(withStep(1, { lever }), {});
    expect(problems.some((text) => text.includes("past the last"))).toBe(true);
    expect(problems.some((text) => text.includes("no {{value}}"))).toBe(true);
    expect(problems.some((text) => text.includes("does not know"))).toBe(true);
  });

  it("refuse a number in the text of a lever", () => {
    const lever = {
      kind: "cut" as const,
      bars: [1, 2, 3],
      label: "Input sent",
      outcome: "It stops at turn {{value}} of 3.",
      prompt: "A limit of {{value}} turns.",
      start: 2,
      unit: "Turn",
    };
    expect(lessonProblems(withStep(1, { lever }), {})).toHaveLength(1);
  });

  it("accept a dial, a choice and a row of switches", () => {
    const dial = {
      goal: { found: "Two turns cost the least.", reading: "cheap" },
      kind: "dial" as const,
      min: 1,
      outcome: "The cost",
      prompt: "Run {{value}} turns.",
      readings: ["cheap", 4, 9],
      start: 2,
      task: "Find the cheap run.",
      unit: "×",
    };
    const choice = {
      kind: "choice" as const,
      options: [
        { label: "You", reading: "asks", spot: ["you"] },
        { label: "Model", reading: "answers" },
      ],
      outcome: "What it does",
      prompt: "Pick a part",
    };
    const switches = {
      kind: "switches" as const,
      otherwise: "no",
      outcome: "The harm can complete",
      prompt: "Abilities",
      rules: [{ on: [0, 1], reading: "yes" }],
      switches: [
        { label: "Files", on: true },
        { label: "Mail", on: false },
      ],
    };
    for (const lever of [dial, choice, switches]) {
      expect(lessonProblems(withStep(1, { lever }), {})).toEqual([]);
    }
  });

  it("refuse a lever that starts off its values, or has a goal out of reach", () => {
    const lever = {
      goal: { found: "Found.", reading: "never" },
      kind: "dial" as const,
      min: 1,
      outcome: "The cost",
      prompt: "Run {{value}} turns.",
      readings: ["cheap", "costly"],
      start: 3,
    };
    const problems = lessonProblems(withStep(1, { lever }), {});
    expect(problems.some((text) => text.includes("no reading"))).toBe(true);
    expect(problems.some((text) => text.includes("can reach"))).toBe(true);
  });

  it("refuse a lever that opens on its goal", () => {
    const lever = {
      goal: { found: "Found.", reading: "cheap" },
      kind: "dial" as const,
      min: 1,
      outcome: "The cost",
      prompt: "Run {{value}} turns.",
      readings: ["cheap", "costly"],
      start: 1,
    };
    const problems = lessonProblems(withStep(1, { lever }), {});
    expect(problems.some((text) => text.includes("nothing to find"))).toBe(
      true
    );
  });

  it("refuse an option or a rule that points at nothing", () => {
    const choice = {
      kind: "choice" as const,
      options: [
        { label: "You", reading: "asks", spot: ["nobody"] },
        { label: "Model", reading: "answers" },
      ],
      outcome: "What it does",
      prompt: "Pick a part",
      start: 2,
    };
    const switches = {
      kind: "switches" as const,
      otherwise: "no",
      outcome: "The harm",
      prompt: "Abilities",
      rules: [{ on: [2], reading: "yes" }],
      switches: [
        { label: "Files", on: true },
        { label: "Mail", on: false },
      ],
    };
    expect(lessonProblems(withStep(1, { lever: choice }), {})).toHaveLength(2);
    expect(lessonProblems(withStep(1, { lever: switches }), {})).toHaveLength(
      1
    );
  });

  it("want a note at a part of the scene, one note for each part", () => {
    const note = (at: string) => ({ at, text: "About this part." });
    expect(lessonProblems(withStep(1, { body: [note("you")] }), {})).toEqual(
      []
    );
    expect(
      lessonProblems(withStep(1, { body: [note("nobody")] }), {})
    ).toHaveLength(1);
    expect(
      lessonProblems(withStep(1, { body: [note("you"), note("you")] }), {})
    ).toHaveLength(1);
  });

  it("want the options of a prediction and the right one together", () => {
    const predict = { answer: "The model.", question: "Who answers?" };
    const options = ["You", "The model"];
    expect(
      lessonProblems(withStep(1, { predict: { ...predict, options } }), {})
    ).toHaveLength(1);
    expect(
      lessonProblems(
        withStep(1, { predict: { ...predict, options, right: 2 } }),
        {}
      )
    ).toHaveLength(1);
    expect(
      lessonProblems(
        withStep(1, { predict: { ...predict, options, right: 1 } }),
        {}
      )
    ).toEqual([]);
  });

  it("report a broken scene with its step", () => {
    const broken = scene(human("you", { at: [0, 0] }), link("ask", "you", "x"));
    expect(lessonProblems(withStep(1, { scene: broken }), {})).toEqual([
      'step "second": link "ask" joins "x", which is not a node',
    ]);
  });

  it("want a part to keep its kind through a lesson", () => {
    const changed = scene(
      app("you", { at: [0, 0] }),
      model("model", { at: [1, 0] }),
      link("ask", "you", "model")
    );
    expect(lessonProblems(withStep(1, { scene: changed }), {})).toEqual([
      'part "you" is a human and later a app (step "second")',
      'part "you" is a app and later a human (step "last")',
    ]);
  });
});

describe("facts", () => {
  it("finds and removes fact references in a text", () => {
    const text = "From {{fact:a.b}} to {{fact:c-d}}.";
    expect(factIdsIn(text)).toEqual(["a.b", "c-d"]);
    expect(withoutFacts(text)).toBe("From  to .");
  });

  it("calls a fast fact stale after the limit, and never an evergreen one", () => {
    expect(staleFacts(someFacts, "2026-12-04", 90)).toEqual(["old.fast"]);
    expect(staleFacts(someFacts, "2026-11-21", 90)).toEqual(["old.fast"]);
    expect(staleFacts(someFacts, "2026-02-01", 90)).toEqual([]);
  });
});

describe("the course", () => {
  it("has at least one lesson", () => {
    expect(LESSONS.length).toBeGreaterThan(0);
  });

  it("gives every lesson an id of its own", () => {
    const ids = LESSONS.map((lesson) => lesson.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("puts every module on a level that exists", () => {
    const levels = new Set(LEVELS.map((level) => level.number));
    expect(MODULES.every((module) => levels.has(module.level))).toBe(true);
  });

  it("gives every lesson of every module an id of its own", () => {
    const ids = MODULES.flatMap((module) =>
      module.lessons.map((lesson) => lesson.id)
    );
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("keeps published lessons in the order of the modules", () => {
    const order = MODULES.flatMap((module) =>
      module.lessons.map((lesson) => lesson.id)
    );
    const places = LESSONS.map((lesson) => order.indexOf(lesson.id));
    expect(places).toEqual(places.toSorted((first, second) => first - second));
  });

  describe.each(LESSONS.map((lesson) => [lesson.id, lesson] as const))(
    "lesson %s",
    (_id, lesson) => {
      it("passes every content rule", () => {
        expect(lessonProblems(lesson, FACTS)).toEqual([]);
      });

      it("is listed in its module under its own id and title", () => {
        const listed = MODULES.find(
          (module) => module.id === lesson.module
        )?.lessons.find((entry) => entry.id === lesson.id);
        expect(listed?.title).toBe(lesson.title);
      });

      it("draws the first frame of every step as before", () => {
        const view = {
          extent: extentOf(lesson.steps.map((step) => step.scene)),
          projection: "flat",
          theme: lightTheme,
        } as const;
        for (const step of lesson.steps) {
          expect(toSvg(still(step.scene), view)).toMatchSnapshot(step.id);
        }
      });
    }
  );
});
