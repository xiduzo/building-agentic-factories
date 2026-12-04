import type { FactRegistry } from "./model.ts";

/** The facts of module 05-proving-the-work. Every id starts with "m05.". */
export const FACTS_05 = {
  "m05.gaming.loose-instruction": {
    asOf: "2025-10",
    reviewedAt: "2026-12-04",
    source: {
      read: "2026-12-04",
      standing: "primary",
      url: "https://arxiv.org/html/2510.20270v1",
    },
    value: "92 in 100",
    volatility: "fast",
  },
  "m05.gaming.strict-instruction": {
    asOf: "2025-10",
    reviewedAt: "2026-12-04",
    source: {
      read: "2026-12-04",
      standing: "primary",
      url: "https://arxiv.org/html/2510.20270v1",
    },
    value: "1 in 100",
    volatility: "fast",
  },
  "m05.gaming.strict-instruction-harder-tasks": {
    asOf: "2025-10",
    reviewedAt: "2026-12-04",
    source: {
      read: "2026-12-04",
      standing: "primary",
      url: "https://arxiv.org/html/2510.20270v1",
    },
    value: "about half",
    volatility: "fast",
  },
  "m05.spec.criteria-for-one-small-bug": {
    asOf: "2025-10",
    reviewedAt: "2026-12-04",
    source: {
      read: "2026-12-04",
      standing: "primary",
      url: "https://www.martinfowler.com/articles/exploring-gen-ai/sdd-3-tools.html",
    },
    value: "16 acceptance criteria",
    volatility: "fast",
  },
} as const satisfies FactRegistry;
