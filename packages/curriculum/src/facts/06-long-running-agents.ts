import type { FactRegistry } from "./model.ts";

/** The facts of module 06-long-running-agents. Every id starts with "m06.". */
export const FACTS_06 = {
  "m06.horizon-baselined": {
    asOf: "2026-11",
    reviewedAt: "2026-12-04",
    source: {
      read: "2026-12-04",
      standing: "primary",
      url: "https://metr.org/blog/2026-11-20-q4-2026-capability-update/",
    },
    value: "9%",
    volatility: "fast",
  },
  "m06.horizon-best": {
    asOf: "2026-11",
    reviewedAt: "2026-12-04",
    source: {
      read: "2026-12-04",
      standing: "primary",
      url: "https://metr.org/blog/2026-11-20-q4-2026-capability-update/",
    },
    value: "about 40 hours",
    volatility: "fast",
  },
  "m06.horizon-doubling": {
    asOf: "2026-11",
    reviewedAt: "2026-12-04",
    source: {
      read: "2026-12-04",
      standing: "primary",
      url: "https://metr.org/blog/2026-11-20-q4-2026-capability-update/",
    },
    value: "about every 3.6 months",
    volatility: "fast",
  },
  "m06.horizon-interval": {
    asOf: "2026-11",
    reviewedAt: "2026-12-04",
    source: {
      read: "2026-12-04",
      standing: "primary",
      url: "https://metr.org/blog/2026-11-20-q4-2026-capability-update/",
    },
    value: "from 13 hours to more than 2,600 hours",
    volatility: "fast",
  },
} as const satisfies FactRegistry;
