import type { Block } from "@factories/scene/model";
import { describe, expect, it } from "vitest";
import type { Site } from "./blocks";
import { BLOCK_NAMES, PAD, PAD_HEIGHT, solidsOfBlock } from "./blocks";
import { boundOf } from "./solids";

const site = (level: number, alarm: boolean): Site => ({
  alarm,
  cx: 0,
  cy: 0,
  level,
});

const SITES = [site(0, false), site(1, false), site(1, true)];

const boundsOf = (block: Block, at: Site) =>
  solidsOfBlock(block, at).map(boundOf);

describe("the blocks of the kit", () => {
  it.each(BLOCK_NAMES)("%s stands on its pad", (block) => {
    for (const at of SITES) {
      const [pad, ...rest] = boundsOf(block, at);
      expect(pad).toEqual({
        d: PAD,
        h: PAD_HEIGHT,
        w: PAD,
        x: -PAD / 2,
        y: -PAD / 2,
        z: 0,
      });
      expect(rest.length).toBeGreaterThan(0);
      for (const bound of rest) {
        expect(bound.z).toBeGreaterThanOrEqual(PAD_HEIGHT);
      }
    }
  });

  it.each(BLOCK_NAMES)("%s stays inside its pad", (block) => {
    for (const at of SITES) {
      for (const bound of boundsOf(block, at)) {
        expect(bound.x).toBeGreaterThanOrEqual(-PAD / 2);
        expect(bound.y).toBeGreaterThanOrEqual(-PAD / 2);
        expect(bound.x + bound.w).toBeLessThanOrEqual(PAD / 2);
        expect(bound.y + bound.d).toBeLessThanOrEqual(PAD / 2);
      }
    }
  });

  it("draws a fuller tray and a longer queue for a higher level", () => {
    for (const block of ["tray", "queue"] as const) {
      expect(boundsOf(block, site(1, false)).length).toBeGreaterThan(
        boundsOf(block, site(0, false)).length
      );
    }
  });

  it("moves the slider of a setting to the right for a higher level", () => {
    const slider = (level: number) =>
      boundsOf("controls", site(level, false))[2];
    expect(slider(1)?.x).toBeGreaterThan(slider(0)?.x ?? 0);
  });

  it("closes the front of a guardrail whose tone is red", () => {
    expect(boundsOf("rail", site(0, true)).length).toBeGreaterThan(
      boundsOf("rail", site(0, false)).length
    );
  });

  it("puts a model on a judge and none on a check", () => {
    const smalls = (block: Block) =>
      solidsOfBlock(block, site(0, false)).filter(
        (solid) => solid.type === "small"
      ).length;
    expect(smalls("judge")).toBe(1);
    expect(smalls("press")).toBe(0);
  });
});
