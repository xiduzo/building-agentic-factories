import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { BLOCKS, EXAMPLES } from "./figures";
import { subjectGroups } from "./parse";
import { COLLECTIONS, READING } from "./reading";

const FILE = readFileSync(
  new URL("../../../../../GLOSSARY.md", import.meta.url),
  "utf8"
);
const GROUPS = subjectGroups(FILE);
const TERMS = GROUPS.flatMap((group) => group.terms);
const DAY = /^\d{4}-\d{2}-\d{2}$/u;
const MOST_PAGES = 3;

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

  it("gives a block, an example or a page to read only to a word that GLOSSARY.md has", () => {
    const names = new Set(TERMS.map((term) => term.name));
    const unknown = [
      ...Object.keys(BLOCKS),
      ...Object.keys(EXAMPLES),
      ...Object.keys(READING),
    ].filter((name) => !names.has(name));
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

  it("gives each page to read a title, a maker, a note and the day we read it", () => {
    const pages = [...Object.values(READING).flat(), ...COLLECTIONS];
    const poor = pages.filter(
      (page) =>
        !page.url.startsWith("https://") ||
        page.title === "" ||
        page.by === "" ||
        page.note === "" ||
        !DAY.test(page.read)
    );
    expect(poor).toEqual([]);
  });

  it("gives a word at most three pages to read, and each page only one time", () => {
    const long = Object.entries(READING).filter(
      ([, pages]) => pages.length === 0 || pages.length > MOST_PAGES
    );
    expect(long).toEqual([]);
    const urls = [...Object.values(READING).flat(), ...COLLECTIONS].map(
      (page) => page.url
    );
    expect(new Set(urls).size).toBe(urls.length);
  });
});
