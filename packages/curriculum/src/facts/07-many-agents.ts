import type { FactRegistry } from "./model.ts";

/** The facts of module 07-many-agents. Every id starts with "m07.". */
export const FACTS_07 = {
  "m07.harness-cost-multiple": {
    asOf: "2026-03",
    reviewedAt: "2026-12-04",
    source: {
      read: "2026-12-04",
      standing: "primary",
      url: "https://www.anthropic.com/engineering/harness-design-long-running-apps",
    },
    value: "more than twenty times",
    volatility: "fast",
  },
  "m07.lock-throughput": {
    asOf: "2026-02",
    reviewedAt: "2026-12-04",
    source: {
      read: "2026-12-04",
      standing: "primary",
      url: "https://cursor.com/blog/self-driving-codebases",
    },
    value: "twenty agents slowed to the pace of one to three",
    volatility: "fast",
  },
  "m07.research-token-multiple": {
    asOf: "2025-06",
    reviewedAt: "2026-12-04",
    source: {
      read: "2026-12-04",
      standing: "primary",
      url: "https://www.anthropic.com/engineering/multi-agent-research-system",
    },
    value: "about fifteen times",
    volatility: "fast",
  },
  "m07.session-ceiling": {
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
} as const satisfies FactRegistry;
