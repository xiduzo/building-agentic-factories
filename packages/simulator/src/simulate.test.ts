import fc from "fast-check";
import { describe, expect, it } from "vitest";
import type { FactoryConfig } from "./config.ts";
import { configProblems, DEFAULT_CONFIG, DIALS } from "./config.ts";
import { seeded } from "./random.ts";
import { simulate } from "./simulate.ts";

const anyConfig: fc.Arbitrary<FactoryConfig> = fc.record({
  agents: fc.integer({ max: 40, min: 1 }),
  arrivalsPerDay: fc.integer({ max: 60, min: 1 }),
  checksPerHour: fc.integer({ max: 40, min: 1 }),
  costPerAgentHour: fc.integer({ max: 50, min: 0 }),
  days: fc.integer({ max: 15, min: 1 }),
  defectRate: fc.double({ max: 1, min: 0, noNaN: true }),
  hoursPerChange: fc.integer({ max: 12, min: 1 }),
  reviewCatchRate: fc.double({ max: 1, min: 0, noNaN: true }),
  reviewsPerDay: fc.integer({ max: 80, min: 0 }),
  testStrictness: fc.double({ max: 1, min: 0, noNaN: true }),
});

const anySeed = fc.integer({ max: 2 ** 31, min: 0 });

describe("seeded", () => {
  it("gives the same numbers for the same seed, between 0 and 1", () => {
    const first = seeded(42);
    const second = seeded(42);
    for (let count = 0; count < 100; count += 1) {
      const value = first();
      expect(value).toBe(second());
      expect(value).toBeGreaterThanOrEqual(0);
      expect(value).toBeLessThan(1);
    }
  });

  it("gives other numbers for another seed", () => {
    expect(seeded(1)()).not.toBe(seeded(2)());
  });
});

describe("simulate", () => {
  it("gives the same run for the same configuration and seed", () => {
    fc.assert(
      fc.property(anyConfig, anySeed, (config, seed) => {
        expect(simulate(config, seed)).toEqual(simulate(config, seed));
      })
    );
  });

  it("loses no work: every ticket is somewhere in the factory", () => {
    fc.assert(
      fc.property(anyConfig, anySeed, (config, seed) => {
        for (const tick of simulate(config, seed).ticks) {
          expect(
            tick.backlog +
              tick.working +
              tick.checking +
              tick.reviewing +
              tick.merged
          ).toBe(tick.arrived);
        }
      })
    );
  });

  it("never uses more agents than it has, and never counts backwards", () => {
    fc.assert(
      fc.property(anyConfig, anySeed, (config, seed) => {
        const { ticks } = simulate(config, seed);
        let [before] = ticks;
        for (const tick of ticks) {
          expect(tick.working).toBeLessThanOrEqual(config.agents);
          expect(tick.escaped).toBeLessThanOrEqual(tick.merged);
          expect(tick.merged).toBeGreaterThanOrEqual(before?.merged ?? 0);
          expect(tick.spent).toBeGreaterThanOrEqual(before?.spent ?? 0);
          before = tick;
        }
      })
    );
  });

  it("has one tick per hour", () => {
    expect(simulate(DEFAULT_CONFIG, 1).ticks).toHaveLength(
      DEFAULT_CONFIG.days * 24
    );
  });

  it("lets no defect escape when the checks catch every defect", () => {
    fc.assert(
      fc.property(anyConfig, anySeed, (config, seed) => {
        const run = simulate({ ...config, testStrictness: 1 }, seed);
        expect(run.summary.escapedDefects).toBe(0);
      })
    );
  });

  it("merges without a review queue when nobody reviews", () => {
    const run = simulate({ ...DEFAULT_CONFIG, reviewsPerDay: 0 }, 7);
    expect(run.summary.peakReviewQueue).toBe(0);
    expect(run.summary.merged).toBeGreaterThan(0);
  });

  it("shows the review bottleneck: more agents fill the review queue, not the merge count", () => {
    const few = simulate({ ...DEFAULT_CONFIG, agents: 3 }, 7).summary;
    const many = simulate(
      { ...DEFAULT_CONFIG, agents: 30, arrivalsPerDay: 60 },
      7
    ).summary;
    expect(many.peakReviewQueue).toBeGreaterThan(few.peakReviewQueue * 5);
    expect(many.merged).toBeLessThanOrEqual(
      DEFAULT_CONFIG.reviewsPerDay * DEFAULT_CONFIG.days
    );
  });

  it("reports zero cost per change when nothing was merged", () => {
    const run = simulate({ ...DEFAULT_CONFIG, days: 1, hoursPerChange: 12 }, 1);
    expect(run.summary.merged).toBe(0);
    expect(run.summary.costPerMergedChange).toBe(0);
    expect(run.summary.meanHoursToMerge).toBe(0);
  });
});

describe("configProblems", () => {
  it("accepts the default configuration", () => {
    expect(configProblems(DEFAULT_CONFIG)).toEqual([]);
  });

  it("names a dial that is out of range or not a whole number", () => {
    expect(configProblems({ ...DEFAULT_CONFIG, agents: 0 })).toEqual([
      "Agents must be between 1 and 40",
    ]);
    expect(configProblems({ ...DEFAULT_CONFIG, days: 1.5 })).toEqual([
      "days must be a whole number",
    ]);
  });

  it("has a dial for every setting", () => {
    expect(new Set(DIALS.map((dial) => dial.key))).toEqual(
      new Set(Object.keys(DEFAULT_CONFIG))
    );
    expect(DIALS).toHaveLength(Object.keys(DEFAULT_CONFIG).length);
  });
});
