import type { FactRegistry } from "./model.ts";

/** The facts of module 01-the-model-call. Every id starts with "m01.". */
export const FACTS_01 = {
  "m01.cached-read-price": {
    asOf: "2026-12",
    reviewedAt: "2026-12-04",
    source: {
      read: "2026-12-04",
      standing: "primary",
      url: "https://platform.claude.com/docs/en/build-with-claude/prompt-caching",
    },
    value: "about a tenth of the normal input price, or less",
    volatility: "fast",
  },
  "m01.context-length-tests": {
    asOf: "2025-07",
    reviewedAt: "2026-12-05",
    source: {
      read: "2026-12-05",
      standing: "primary",
      url: "https://research.trychroma.com/context-rot",
    },
    value: "Tests on many models",
    volatility: "fast",
  },
  "m01.model-choice-guide": {
    asOf: "2025-04",
    reviewedAt: "2026-12-04",
    source: {
      read: "2026-12-04",
      standing: "primary",
      url: "https://cdn.openai.com/business-guides-and-resources/a-practical-guide-to-building-agents.pdf",
    },
    value: "A guide from one model provider",
    volatility: "evergreen",
  },
  "m01.prompt-ritual-advice": {
    asOf: "2026-11",
    reviewedAt: "2026-12-05",
    source: {
      read: "2026-12-05",
      standing: "primary",
      url: "https://www.youtube.com/watch?v=ys6YQ2yfBpM",
    },
    value: "An engineer at one model maker",
    volatility: "fast",
  },
} as const satisfies FactRegistry;
