import { describe, expect, it } from "vitest";
import { FLOW_FILL, fillAt } from "./fill";

const handed = (pulse: number) => ({ pulse, tokens: false });
const written = (pulse: number) => ({ pulse, tokens: true });

describe("the fill of a context while the flow plays", () => {
  it("starts each loop empty", () => {
    expect(fillAt(0.6, [handed(-1), written(-3)], 0)).toBe(0);
  });

  it("fills to the level of the step when every message is in", () => {
    expect(fillAt(0.6, [handed(2), written(1.2)], 0)).toBeCloseTo(0.6);
  });

  it("fills a nearly empty context far enough to see", () => {
    expect(fillAt(0.02, [handed(2)], 0)).toBeCloseTo(FLOW_FILL);
  });

  it("adds a written reply token by token", () => {
    const levels = [0.1, 0.3, 0.5, 0.7, 0.9].map((pulse) =>
      fillAt(0.8, [written(pulse)], 0)
    );
    expect(levels).toEqual(levels.toSorted((a, b) => a - b));
    expect(new Set(levels).size).toBe(levels.length);
  });

  it("drains at the end of the loop", () => {
    expect(fillAt(0.6, [handed(2)], 1)).toBe(0);
  });

  it("keeps a context that the step leaves empty empty", () => {
    expect(fillAt(0, [handed(2)], 0)).toBe(0);
  });

  it("keeps the level of a context that nothing runs into", () => {
    expect(fillAt(0.4, [], 0)).toBe(0.4);
  });
});
