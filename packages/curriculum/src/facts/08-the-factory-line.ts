import type { FactRegistry } from "./model.ts";

/** The facts of module 08-the-factory-line. Every id starts with "m08.". */
export const FACTS_08 = {
  "m08.follow-up-share": {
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
  "m08.sessions-a-person-follows": {
    asOf: "2026-04",
    reviewedAt: "2026-12-04",
    source: {
      read: "2026-12-04",
      standing: "primary",
      url: "https://openai.com/index/open-source-codex-orchestration-symphony/",
    },
    value: "three to five",
    volatility: "fast",
  },
  "m08.warm-machine-ready": {
    asOf: "2026-02",
    reviewedAt: "2026-12-04",
    source: {
      read: "2026-12-04",
      standing: "primary",
      url: "https://stripe.dev/blog/minions-stripes-one-shot-end-to-end-coding-agents-part-2",
    },
    value: "about ten seconds",
    volatility: "fast",
  },
} as const satisfies FactRegistry;
