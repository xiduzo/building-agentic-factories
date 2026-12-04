import { describe, expect, it } from "vitest";
import type { Typing } from "./typewriter";
import { holdOf, nextOf, resting, START, textOf, WORDS } from "./typewriter";

/** Every state from `from` until the headline next rests on a whole word. */
const untilRest = (from: Typing): readonly Typing[] => {
  const seen: Typing[] = [];
  let typing = nextOf(from);
  while (!resting(typing)) {
    seen.push(typing);
    typing = nextOf(typing);
  }
  return [...seen, typing];
};

describe("the headline typewriter", () => {
  it("starts with software, typed out in full", () => {
    expect(textOf(START)).toBe("software");
    expect(resting(START)).toBe(true);
  });

  it("deletes a word letter by letter, then types the next one", () => {
    const texts = untilRest(START).map(textOf);
    expect(texts.at(-1)).toBe(WORDS[1]);
    expect(texts).toContain("");
    expect(texts).toContain("softwar");
    expect(texts).toContain("a repor");
  });

  it("rests longest on a whole word", () => {
    const holds = untilRest(START).map(holdOf);
    expect(Math.max(...holds)).toBe(holdOf(START));
  });

  it("comes back to software after the last word", () => {
    let typing = START;
    for (const _ of WORDS) {
      typing = untilRest(typing).at(-1) ?? typing;
    }
    expect(typing).toEqual(START);
  });
});
