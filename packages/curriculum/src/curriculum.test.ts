import { scene } from "@factories/scene/build";
import { still } from "@factories/scene/frame";
import { app, human, link, model } from "@factories/scene/kit";
import { extentOf, toSvg } from "@factories/scene/svg";
import { lightTheme } from "@factories/scene/theme";
import { describe, expect, it } from "vitest";
import {
  DEFAULT_PATH,
  FOUNDATION,
  findPath,
  LESSONS,
  LEVELS,
  MODULES,
  modulesOf,
  PATHS,
} from "./course.ts";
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

describe("the paths", () => {
  const known = new Set(
    MODULES.flatMap((module) => module.lessons.map((lesson) => lesson.id))
  );

  it("has a default path", () => {
    expect(findPath(DEFAULT_PATH)).toBeDefined();
  });

  it("gives every path an id of its own", () => {
    const ids = PATHS.map((path) => path.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("builds the foundation from lessons of the course", () => {
    expect(FOUNDATION.filter((id) => !known.has(id))).toEqual([]);
  });

  describe.each(PATHS.map((path) => [path.id, path] as const))(
    "path %s",
    (_id, path) => {
      it("visits only lessons of the course, each once", () => {
        expect(path.lessons.filter((id) => !known.has(id))).toEqual([]);
        expect(new Set(path.lessons).size).toBe(path.lessons.length);
      });

      it("holds the whole foundation", () => {
        expect(FOUNDATION.filter((id) => !path.lessons.includes(id))).toEqual(
          []
        );
      });

      it("shows every one of its lessons in a module", () => {
        const shown = modulesOf(path).flatMap((module) =>
          module.lessons.map((lesson) => lesson.id)
        );
        expect(shown.toSorted()).toEqual(path.lessons.toSorted());
      });
    }
  );
});
