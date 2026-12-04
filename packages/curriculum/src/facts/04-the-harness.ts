import type { FactRegistry } from "./model.ts";

/** The facts of module 04-the-harness. Every id starts with "m04.". */
export const FACTS_04 = {
  "m04.approver-caught": {
    asOf: "2026-08",
    reviewedAt: "2026-12-04",
    source: {
      read: "2026-12-04",
      standing: "primary",
      url: "https://claude.com/blog/auto-mode-default-in-claude-code",
    },
    value: "89 in 100",
    volatility: "fast",
  },
  "m04.humans-caught": {
    asOf: "2026-08",
    reviewedAt: "2026-12-04",
    source: {
      read: "2026-12-04",
      standing: "primary",
      url: "https://claude.com/blog/auto-mode-default-in-claude-code",
    },
    value: "about 14 in 100",
    volatility: "fast",
  },
  "m04.infra-gap": {
    asOf: "2026-02",
    reviewedAt: "2026-12-04",
    source: {
      read: "2026-12-04",
      standing: "primary",
      url: "https://www.anthropic.com/engineering/infrastructure-noise",
    },
    value: "6 percentage points",
    volatility: "fast",
  },
  "m04.leaderboard-doubt": {
    asOf: "2026-02",
    reviewedAt: "2026-12-04",
    source: {
      read: "2026-12-04",
      standing: "primary",
      url: "https://www.anthropic.com/engineering/infrastructure-noise",
    },
    value: "3 percentage points",
    volatility: "fast",
  },
  "m04.plans-rejected": {
    asOf: "2026-08",
    reviewedAt: "2026-12-04",
    source: {
      read: "2026-12-04",
      standing: "primary",
      url: "https://claude.com/blog/auto-mode-default-in-claude-code",
    },
    value: "about 4 in 10",
    volatility: "fast",
  },
  "m04.prompts-approved": {
    asOf: "2026-08",
    reviewedAt: "2026-12-04",
    source: {
      read: "2026-12-04",
      standing: "primary",
      url: "https://claude.com/blog/auto-mode-default-in-claude-code",
    },
    value: "97 in 100",
    volatility: "fast",
  },
  "m04.prompts-rejected": {
    asOf: "2026-08",
    reviewedAt: "2026-12-04",
    source: {
      read: "2026-12-04",
      standing: "primary",
      url: "https://claude.com/blog/auto-mode-default-in-claude-code",
    },
    value: "3 in 100",
    volatility: "fast",
  },
} as const satisfies FactRegistry;
