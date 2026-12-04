import type { FactRegistry } from "./model.ts";

/** The facts of module 10-whole-factories. Every id starts with "m10.". */
export const FACTS_10 = {
  "m10.check-rounds-cap": {
    asOf: "2026-02",
    reviewedAt: "2026-12-04",
    source: {
      read: "2026-12-04",
      standing: "primary",
      url: "https://stripe.dev/blog/minions-stripes-one-shot-end-to-end-coding-agents-part-2",
    },
    value: "two",
    volatility: "fast",
  },
  "m10.human-read-changes-weekly": {
    asOf: "2026-02",
    reviewedAt: "2026-12-04",
    source: {
      read: "2026-12-04",
      standing: "primary",
      url: "https://stripe.dev/blog/minions-stripes-one-shot-end-to-end-coding-agents-part-2",
    },
    value: "more than 1,300",
    volatility: "fast",
  },
  "m10.independent-found": {
    asOf: "2026-11",
    reviewedAt: "2026-12-04",
    source: {
      read: "2026-12-04",
      standing: "primary",
      url: "https://arxiv.org/abs/2611.38501",
    },
    value: "eight",
    volatility: "evergreen",
  },
  "m10.own-harness-found": {
    asOf: "2026-11",
    reviewedAt: "2026-12-04",
    source: {
      read: "2026-12-04",
      standing: "primary",
      url: "https://arxiv.org/abs/2611.38501",
    },
    value: "none of ten known faults",
    volatility: "evergreen",
  },
  "m10.proposals-per-task": {
    asOf: "2026-11",
    reviewedAt: "2026-12-04",
    source: {
      read: "2026-12-04",
      standing: "primary",
      url: "https://arxiv.org/abs/2611.38501",
    },
    value: "from 0.40 to 1.50",
    volatility: "evergreen",
  },
  "m10.sandbox-ready": {
    asOf: "2026-02",
    reviewedAt: "2026-12-04",
    source: {
      read: "2026-12-04",
      standing: "primary",
      url: "https://stripe.dev/blog/minions-stripes-one-shot-end-to-end-coding-agents-part-2",
    },
    value: "ten seconds",
    volatility: "fast",
  },
  "m10.small-team-rework": {
    asOf: "2026-10",
    reviewedAt: "2026-12-04",
    source: {
      read: "2026-12-04",
      standing: "primary",
      url: "https://madewithlove.com/blog/owning-the-software-factory/",
    },
    value: "about half",
    volatility: "fast",
  },
} as const satisfies FactRegistry;
