import type { FactRegistry } from "./model.ts";

/** The facts of module 03-context-engineering. Every id starts with "m03.". */
export const FACTS_03 = {
  "m03.compaction-lost-rule": {
    asOf: "2026-02",
    reviewedAt: "2026-12-05",
    source: {
      read: "2026-12-05",
      standing: "secondary",
      url: "https://simonwillison.net/2026/feb/23/summer-yue",
    },
    value: "In one case from February 2026",
    volatility: "evergreen",
  },
  "m03.eval-name": {
    asOf: "2026-01",
    reviewedAt: "2026-12-08",
    source: {
      read: "2026-12-08",
      standing: "primary",
      url: "https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents",
    },
    value: "evaluation, or eval",
    volatility: "evergreen",
  },
  "m03.hybrid-fit": {
    asOf: "2025-09",
    reviewedAt: "2026-12-04",
    source: {
      read: "2026-12-04",
      standing: "primary",
      url: "https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents",
    },
    value: "legal or finance work",
    volatility: "evergreen",
  },
  "m03.index-search-cost": {
    asOf: "2026-11",
    reviewedAt: "2026-12-05",
    source: {
      read: "2026-12-05",
      standing: "primary",
      url: "https://www.youtube.com/watch?v=T3SS931wU0I",
    },
    value: "about four times as much",
    volatility: "evergreen",
  },
  "m03.instruction-file-name": {
    asOf: "2026-12",
    reviewedAt: "2026-12-08",
    source: {
      read: "2026-12-08",
      standing: "primary",
      url: "https://agents.md",
    },
    value: "AGENTS.md",
    volatility: "evergreen",
  },
  "m03.memory-poisoning": {
    asOf: "2026-06",
    reviewedAt: "2026-12-04",
    source: {
      read: "2026-12-04",
      standing: "primary",
      url: "https://www.microsoft.com/en-us/security/blog/2026/06/04/updating-taxonomy-failure-modes-agentic-ai-systems-year-red-teaming-taught-us",
    },
    value: "one planted instruction",
    volatility: "fast",
  },
  "m03.multi-agent-tokens": {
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
  "m03.resets-removed": {
    asOf: "2026-03",
    reviewedAt: "2026-12-04",
    source: {
      read: "2026-12-04",
      standing: "primary",
      url: "https://www.anthropic.com/engineering/harness-design-long-running-apps",
    },
    value: "March 2026",
    volatility: "fast",
  },
  "m03.skill-evals-first": {
    asOf: "2026-12",
    reviewedAt: "2026-12-08",
    source: {
      read: "2026-12-08",
      standing: "primary",
      url: "https://platform.claude.com/docs/en/agents-and-tools/agent-skills/best-practices",
    },
    value: "three",
    volatility: "evergreen",
  },
  "m03.tool-search-after": {
    asOf: "2025-11",
    reviewedAt: "2026-12-04",
    source: {
      read: "2026-12-04",
      standing: "primary",
      url: "https://www.anthropic.com/engineering/advanced-tool-use",
    },
    value: "about three in four",
    volatility: "fast",
  },
  "m03.tool-search-before": {
    asOf: "2025-11",
    reviewedAt: "2026-12-04",
    source: {
      read: "2026-12-04",
      standing: "primary",
      url: "https://www.anthropic.com/engineering/advanced-tool-use",
    },
    value: "about half",
    volatility: "fast",
  },
} as const satisfies FactRegistry;
