import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { BLOCKS, EXAMPLES } from "./figures";
import { subjectGroups } from "./parse";

const FILE = readFileSync(
  new URL("../../../../../GLOSSARY.md", import.meta.url),
  "utf8"
);
const GROUPS = subjectGroups(FILE);
const TERMS = GROUPS.flatMap((group) => group.terms);

describe("the glossary page", () => {
  it("reads a term, its meaning and the words to avoid", () => {
    const groups = subjectGroups(
      [
        "# Words",
        "",
        "## The subject",
        "",
        "### One call",
        "",
        "**Model**:",
        "A program that reads text",
        "and writes text.",
        "_Avoid_: LLM,",
        "brain",
        "",
        "**Planner** and **worker**:",
        "A pair.",
        "",
        "## The application",
        "",
        "### The course",
        "",
        "**Lesson**:",
        "One sitting.",
      ].join("\n")
    );
    expect(groups).toEqual([
      {
        terms: [
          {
            avoid: "LLM, brain",
            id: "model",
            meaning: "A program that reads text and writes text.",
            name: "Model",
          },
          {
            avoid: "",
            id: "planner-and-worker",
            meaning: "A pair.",
            name: "Planner and worker",
          },
        ],
        title: "One call",
      },
    ]);
  });

  it("finds the subject words of GLOSSARY.md, each with a meaning and an id of its own", () => {
    expect(GROUPS.map((group) => group.title)).toEqual([
      "One call",
      "One agent",
      "Many agents and a factory",
    ]);
    expect(TERMS.filter((term) => term.meaning === "")).toEqual([]);
    expect(new Set(TERMS.map((term) => term.id)).size).toBe(TERMS.length);
  });

  it("gives a block or an example only to a word that GLOSSARY.md has", () => {
    const names = new Set(TERMS.map((term) => term.name));
    const unknown = [...Object.keys(BLOCKS), ...Object.keys(EXAMPLES)].filter(
      (name) => !names.has(name)
    );
    expect(unknown).toEqual([]);
  });

  it("gives each example a source that is read and a note", () => {
    const poor = Object.values(EXAMPLES)
      .flat()
      .filter(
        (example) =>
          !example.source.url.startsWith("https://") ||
          example.note === "" ||
          example.value === ""
      );
    expect(poor).toEqual([]);
  });
});
