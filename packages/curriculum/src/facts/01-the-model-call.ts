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
} as const satisfies FactRegistry;
