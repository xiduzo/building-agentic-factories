import { describe, expect, it } from "vitest";
import type { Cue } from "./cues";
import { cuesOf } from "./cues";
import type { Factory } from "./factory";
import { INITIAL, send, tick } from "./factory";

/** Every cue of a number of ticks, in the order they sound. */
const play = (from: Factory, ticks: number): readonly Cue[] => {
  const heard: Cue[] = [];
  let factory = from;
  for (let index = 0; index < ticks; index += 1) {
    const next = tick(factory);
    heard.push(...cuesOf(factory, next));
    factory = next;
  }
  return heard;
};

describe("the cues of the factory", () => {
  it("is silent when nothing changed", () => {
    expect(cuesOf(INITIAL, INITIAL)).toEqual([]);
  });

  it("sounds when the reader sends a request", () => {
    expect(cuesOf(INITIAL, send(INITIAL, "a report"))).toEqual(["sent"]);
  });

  it("sounds on every move of a request", () => {
    const heard = play(INITIAL, 400);
    for (const cue of [
      "arrived",
      "moved",
      "caught",
      "back",
      "escalated",
      "settled",
      "delivered",
    ] as const) {
      expect(heard).toContain(cue);
    }
  });

  it("keeps two cues for the reader's own request", () => {
    const heard = play(INITIAL, 400);
    expect(heard).not.toContain("stepped");
    expect(heard).not.toContain("finished");
  });

  it("follows the reader's request to its delivery", () => {
    const heard = play(send(INITIAL, "a report"), 200);
    expect(heard).toContain("stepped");
    expect(heard).toContain("caught");
    expect(heard).toContain("back");
    expect(heard.filter((cue) => cue === "finished")).toHaveLength(1);
  });
});
