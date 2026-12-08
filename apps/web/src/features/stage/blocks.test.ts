import type { Block } from "@factories/scene/model";
import { describe, expect, it } from "vitest";
import type { Site } from "./blocks";
import {
  BLOCK_NAMES,
  DECIDER_NAMES,
  PAD,
  PAD_HEIGHT,
  solidsOfBlock,
} from "./blocks";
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

  it.each(["agent", "rack"] as const)(
    "%s with its context apart has one layer less and the same height",
    (block) => {
      const whole = boundsOf(block, site(1, false));
      const parted = boundsOf(block, { ...site(1, false), apart: true });
      const top = (bounds: typeof whole) =>
        Math.max(...bounds.map((bound) => bound.z + bound.h));
      expect(parted.length).toBe(whole.length - 1);
      expect(top(parted)).toBe(top(whole));
    }
  );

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

  it("drops the lever of a guardrail whose tone is red", () => {
    const lever = (alarm: boolean) => boundsOf("rail", site(0, alarm)).at(-1);
    expect(lever(true)?.z).toBeLessThan(lever(false)?.z ?? 0);
  });

  it("draws a check and a judge as one station with one decider each", () => {
    const shape = (block: Block, sign?: Block) =>
      solidsOfBlock(block, { ...site(0, false), sign }).map((solid) =>
        solid.type === "small" ? "decider" : boundOf(solid)
      );
    expect(shape("press")).toEqual(shape("judge"));
    expect(shape("judge", "person")).toEqual(shape("judge"));
    expect(shape("press", "person")).toEqual(shape("press"));
    expect(shape("press").filter((part) => part === "decider")).toHaveLength(1);
  });

  it.each(DECIDER_NAMES)("seats %s on a verdict station", (decider) => {
    const seated = (sign?: Block) =>
      solidsOfBlock("judge", { ...site(0, false), sign }).find(
        (solid) => solid.type === "small"
      );
    expect(seated(decider)).toMatchObject({
      solids: solidsOfBlock(decider, site(0, false)).slice(1),
    });
  });
});
