import type { FactRegistry } from "./model.ts";

/** The facts of module 06-long-running-agents. Every id starts with "m06.". */
export const FACTS_06 = {
  "m06.auto-compaction": {
    asOf: "2026-12",
    reviewedAt: "2026-12-04",
    source: {
      read: "2026-12-04",
      standing: "primary",
      url: "https://code.claude.com/docs/en/how-claude-code-works",
    },
    value:
      "compact a long session automatically when the window is almost full",
    volatility: "fast",
  },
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
  "m06.horizon-eighty": {
    asOf: "2026-09",
    reviewedAt: "2026-12-04",
    source: {
      read: "2026-12-04",
      standing: "primary",
      url: "https://metr.org/time-horizons/",
    },
    value: "80%",
    volatility: "fast",
  },
  "m06.horizon-eighty-shorter": {
    asOf: "2025-03",
    reviewedAt: "2026-12-04",
    source: {
      read: "2026-12-04",
      standing: "primary",
      url: "https://arxiv.org/html/2503.14499v3",
    },
    value: "about five times shorter",
    volatility: "fast",
  },
  "m06.horizon-holistic-drop": {
    asOf: "2025-08",
    reviewedAt: "2026-12-04",
    source: {
      read: "2026-12-04",
      standing: "primary",
      url: "https://metr.org/time-horizons/",
    },
    value: "drop substantially",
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
  "m06.horizon-verifiable": {
    asOf: "2026-11",
    reviewedAt: "2026-12-04",
    source: {
      read: "2026-12-04",
      standing: "primary",
      url: "https://metr.org/blog/2026-11-20-q4-2026-capability-update/",
    },
    value: "about 27 hours",
    volatility: "fast",
  },
  "m06.loop-author-expectation": {
    asOf: "2025-07",
    reviewedAt: "2026-12-05",
    source: {
      read: "2026-12-05",
      standing: "primary",
      url: "https://ghuntley.com/ralph/",
    },
    value: "about 90% of the way",
    volatility: "fast",
  },
  "m06.recipe-one-run": {
    asOf: "2026-03",
    reviewedAt: "2026-12-05",
    source: {
      read: "2026-12-05",
      standing: "primary",
      url: "https://www.anthropic.com/engineering/harness-design-long-running-apps",
    },
    value:
      "as one continuous run, with compaction in place of the fresh starts",
    volatility: "fast",
  },
  "m06.schedule-own-session": {
    asOf: "2026-12",
    reviewedAt: "2026-12-04",
    source: {
      read: "2026-12-04",
      standing: "primary",
      url: "https://support.claude.com/en/articles/13854387",
    },
    value: "as its own session",
    volatility: "fast",
  },
} as const satisfies FactRegistry;
