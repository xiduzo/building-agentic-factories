import type { FactRegistry } from "./model.ts";

/** The facts of module 07-many-agents. Every id starts with "m07.". */
export const FACTS_07 = {
  "m07.agent-token-multiple": {
    asOf: "2025-06",
    reviewedAt: "2026-12-04",
    source: {
      read: "2026-12-04",
      standing: "primary",
      url: "https://www.anthropic.com/engineering/multi-agent-research-system",
    },
    value: "about four times",
    volatility: "fast",
  },
  "m07.equal-budget-result": {
    asOf: "2026-04",
    reviewedAt: "2026-12-04",
    source: {
      read: "2026-12-04",
      standing: "primary",
      url: "https://arxiv.org/abs/2604.02460",
    },
    value: "as well or better",
    volatility: "fast",
  },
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
  "m07.known-good-version": {
    asOf: "2026-02",
    reviewedAt: "2026-12-05",
    source: {
      read: "2026-12-05",
      standing: "primary",
      url: "https://www.anthropic.com/engineering/building-c-compiler",
    },
    value:
      "built most of the whole with the trusted version, and only a part, picked at random, with the new work",
    volatility: "evergreen",
  },
  "m07.reviewer-leniency": {
    asOf: "2026-03",
    reviewedAt: "2026-12-05",
    source: {
      read: "2026-12-05",
      standing: "primary",
      url: "https://www.anthropic.com/engineering/harness-design-long-running-apps",
    },
    value: "tends to be generous to work that a model made",
    volatility: "fast",
  },
  "m07.strong-planner-saving": {
    asOf: "2026-11",
    reviewedAt: "2026-12-05",
    source: {
      read: "2026-12-05",
      standing: "primary",
      url: "https://www.youtube.com/watch?v=maitMe9HCvw",
    },
    value: "about 60 percent less",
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
  "m07.single-writer-follow-up": {
    asOf: "2026-04",
    reviewedAt: "2026-12-04",
    source: {
      read: "2026-12-04",
      standing: "primary",
      url: "https://cognition.com/blog/multi-agents-working",
    },
    value: "about ten months later",
    volatility: "fast",
  },
  "m07.task-status-lag": {
    asOf: "2026-12",
    reviewedAt: "2026-12-04",
    source: {
      read: "2026-12-04",
      standing: "primary",
      url: "https://code.claude.com/docs/en/agent-teams",
    },
    value: "sometimes",
    volatility: "fast",
  },
  "m07.lead-agent-gain": {
    asOf: "2025-06",
    reviewedAt: "2026-12-04",
    source: {
      read: "2026-12-04",
      standing: "primary",
      url: "https://www.anthropic.com/engineering/multi-agent-research-system",
    },
    value: "about 90 percent higher",
    volatility: "fast",
  },
} as const satisfies FactRegistry;
