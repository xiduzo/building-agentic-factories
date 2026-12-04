import { describe, expect, it } from "vitest";
import { PAD } from "./blocks";
import { along, headOf, runOf, twoWayOf } from "./runs";

const CELL = 200;

describe("the run of a link", () => {
  it("starts and ends clear of the two pads", () => {
    const run = runOf([0, 0, 0], [CELL, 0, 0], false);
    expect(run.from[0]).toBeGreaterThan(PAD / 2);
    expect(run.to[0]).toBeLessThan(CELL - PAD / 2);
    expect(run.from[1]).toBe(0);
    expect(run.to[1]).toBe(0);
  });

  it("leaves a pad on a slant at the same distance from its edge", () => {
    const straight = runOf([0, 0, 0], [CELL, 0, 0], false);
    const slanted = runOf([0, 0, 0], [CELL, CELL, 0], false);
    expect(slanted.from[0]).toBe(straight.from[0]);
    expect(slanted.from[1]).toBe(straight.from[0]);
  });

  it("keeps a length when two parts stand on the same place", () => {
    const run = runOf([0, 0, 0], [0, 0, 0], false);
    expect(run).toEqual({ from: [0, 0, 0], to: [0, 0, 0] });
    expect(headOf(run)).toBe("");
  });

  it("gives each of two links between the same parts its own side", () => {
    const out = runOf([0, 0, 0], [CELL, 0, 0], true);
    const back = runOf([CELL, 0, 0], [0, 0, 0], true);
    expect(out.from[1]).toBeGreaterThan(0);
    expect(back.from[1]).toBeLessThan(0);
    expect(out.from[1]).toBe(-back.from[1]);
  });

  it("finds the links that have a link the other way", () => {
    const twoWay = twoWayOf([
      { from: "a", id: "out", to: "b" },
      { from: "b", id: "back", to: "a" },
      { from: "b", id: "on", to: "c" },
    ]);
    expect([...twoWay].toSorted((a, b) => a.localeCompare(b))).toEqual([
      "back",
      "out",
    ]);
  });

  it("puts work at its start, its middle and its end", () => {
    const run = runOf([0, 0, 0], [CELL, 0, 0], false);
    expect(along(run, 0)).toEqual(run.from);
    expect(along(run, 1)).toEqual(run.to);
    expect(along(run, 0.5)[0]).toBe(CELL / 2);
  });
});
