import { MODULES } from "@factories/curriculum/course";
import { FACTS } from "@factories/curriculum/facts";
import { describe, expect, it } from "vitest";
import { EXAMPLES } from "./figures";
import { COLLECTIONS, READING } from "./reading";
import { placeOf, sourceGroups } from "./sources";

const GROUPS = sourceGroups({
  collections: COLLECTIONS,
  examples: EXAMPLES,
  modules: MODULES,
  reading: READING,
  registry: FACTS,
});

describe("the sources page", () => {
  it("lists the source of every fact under its module", () => {
    const listed = new Set(
      GROUPS.filter((group) => group.id.startsWith("module-")).flatMap(
        (group) => group.sources.map((source) => source.url)
      )
    );
    for (const entry of Object.values(FACTS)) {
      expect(listed).toContain(entry.source.url);
    }
  });

  it("shows a page once in a group, with every fact it backs", () => {
    const groups = sourceGroups({
      collections: [],
      examples: {},
      modules: [
        { id: "01-one", lessons: [], level: 1, outcomes: [], title: "One" },
      ],
      reading: {},
      registry: {
        "m01.a": {
          asOf: "2026-12",
          reviewedAt: "2026-12-01",
          source: {
            read: "2026-12-01",
            standing: "primary",
            url: "https://www.example.com/a/",
          },
          value: "first",
          volatility: "fast",
        },
        "m01.b": {
          asOf: "2026-12",
          reviewedAt: "2026-12-01",
          source: {
            read: "2026-12-01",
            standing: "primary",
            url: "https://www.example.com/a/",
          },
          value: "second",
          volatility: "fast",
        },
      },
    });
    expect(groups).toEqual([
      {
        id: "module-01-one",
        sources: [
          {
            claims: ["first", "second"],
            read: "2026-12-01",
            title: "example.com/a",
            url: "https://www.example.com/a/",
          },
        ],
        title: "One",
      },
    ]);
  });

  it("lists every page that goes deeper and every product page", () => {
    const urls = (id: string) =>
      GROUPS.find((group) => group.id === id)?.sources.map(
        (source) => source.url
      ) ?? [];
    for (const page of [...Object.values(READING).flat(), ...COLLECTIONS]) {
      expect(urls("read-more")).toContain(page.url);
    }
    for (const example of Object.values(EXAMPLES).flat()) {
      expect(urls("products")).toContain(example.source.url);
    }
  });

  it("names a page by its site and path", () => {
    expect(placeOf("https://www.anthropic.com/engineering/x/")).toBe(
      "anthropic.com/engineering/x"
    );
  });
});
