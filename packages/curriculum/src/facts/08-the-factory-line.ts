import type { FactRegistry } from "./model.ts";

/** The facts of module 08-the-factory-line. Every id starts with "m08.". */
export const FACTS_08 = {
  "m08.ai-share-of-change": {
    asOf: "2026-08",
    reviewedAt: "2026-12-05",
    source: {
      read: "2026-12-05",
      standing: "primary",
      url: "https://www.youtube.com/watch?v=U7ZYBCcdJPg",
    },
    value: "about 2.5 percent",
    volatility: "fast",
  },
  "m08.baseline-self-disagreement": {
    asOf: "2026-11",
    reviewedAt: "2026-12-05",
    source: {
      read: "2026-12-05",
      standing: "primary",
      url: "https://www.youtube.com/watch?v=8g1N_a3h9H0",
    },
    value: "about 7 in 100 answers",
    volatility: "fast",
  },
  "m08.candidate-disagreement": {
    asOf: "2026-11",
    reviewedAt: "2026-12-05",
    source: {
      read: "2026-12-05",
      standing: "primary",
      url: "https://www.youtube.com/watch?v=8g1N_a3h9H0",
    },
    value: "about 18 in 100 answers",
    volatility: "fast",
  },
  "m08.built-for-people": {
    asOf: "2026-02",
    reviewedAt: "2026-12-04",
    source: {
      read: "2026-12-04",
      standing: "primary",
      url: "https://stripe.dev/blog/minions-stripes-one-shot-end-to-end-coding-agents-part-2",
    },
    value: "before agents existed",
    volatility: "evergreen",
  },
  "m08.cleanup-day": {
    asOf: "2026-02",
    reviewedAt: "2026-12-04",
    source: {
      read: "2026-12-04",
      standing: "primary",
      url: "https://openai.com/index/harness-engineering/",
    },
    value: "one day each week",
    volatility: "fast",
  },
  "m08.early-progress": {
    asOf: "2026-02",
    reviewedAt: "2026-12-04",
    source: {
      read: "2026-12-04",
      standing: "primary",
      url: "https://openai.com/index/harness-engineering/",
    },
    value: "slower than it expected",
    volatility: "evergreen",
  },
  "m08.follow-up-share": {
    asOf: "2026-10",
    reviewedAt: "2026-12-04",
    source: {
      read: "2026-12-04",
      standing: "primary",
      url: "https://madewithlove.com/blog/owning-the-software-factory/",
    },
    value: "about half of its first fifty-nine pull requests",
    volatility: "fast",
  },
  "m08.generalize-warning": {
    asOf: "2026-02",
    reviewedAt: "2026-12-04",
    source: {
      read: "2026-12-04",
      standing: "primary",
      url: "https://openai.com/index/harness-engineering/",
    },
    value: "without similar investment",
    volatility: "evergreen",
  },
  "m08.map-file-length": {
    asOf: "2026-02",
    reviewedAt: "2026-12-04",
    source: {
      read: "2026-12-04",
      standing: "primary",
      url: "https://openai.com/index/harness-engineering/",
    },
    value: "about a hundred lines",
    volatility: "fast",
  },
  "m08.retry-duplicates": {
    asOf: "2026-11",
    reviewedAt: "2026-12-05",
    source: {
      read: "2026-12-05",
      standing: "primary",
      url: "https://www.youtube.com/watch?v=BT1Mo-fD-g0",
    },
    value: "about half",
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
    value: "aims for at most ten seconds",
    volatility: "fast",
  },
  "m08.rigid-steps": {
    asOf: "2026-04",
    reviewedAt: "2026-12-04",
    source: {
      read: "2026-12-04",
      standing: "primary",
      url: "https://openai.com/index/open-source-codex-orchestration-symphony/",
    },
    value: "agents as rigid parts of a fixed line do not work well",
    volatility: "evergreen",
  },
  "m08.fixed-steps-gain": {
    asOf: "2026-02",
    reviewedAt: "2026-12-04",
    source: {
      read: "2026-12-04",
      standing: "primary",
      url: "https://stripe.dev/blog/minions-stripes-one-shot-end-to-end-coding-agents-part-2",
    },
    value:
      "save tokens and give the agent a little less opportunity to get things wrong",
    volatility: "evergreen",
  },
  "m08.orchestrator-no-database": {
    asOf: "2026-04",
    reviewedAt: "2026-12-05",
    source: {
      read: "2026-12-05",
      standing: "primary",
      url: "https://openai.com/index/open-source-codex-orchestration-symphony/",
    },
    value: "keeps no database",
    volatility: "fast",
  },
  "m08.cost-report-per-run": {
    asOf: "2026-10",
    reviewedAt: "2026-12-05",
    source: {
      read: "2026-12-05",
      standing: "primary",
      url: "https://madewithlove.com/blog/owning-the-software-factory/",
    },
    value: "a cost for each run",
    volatility: "fast",
  },
  "m08.cost-report-per-engineer-day": {
    asOf: "2026-02",
    reviewedAt: "2026-12-05",
    source: {
      read: "2026-12-05",
      standing: "primary",
      url: "https://factory.strongdm.ai/",
    },
    value: "a spend for each engineer for each day",
    volatility: "fast",
  },
  "m08.cost-report-tokens-per-day": {
    asOf: "2026-05",
    reviewedAt: "2026-12-05",
    source: {
      read: "2026-12-05",
      standing: "secondary",
      url: "https://every.to/context-window/inside-the-100-agent-software-factory",
    },
    value: "the tokens that it uses each day",
    volatility: "fast",
  },
} as const satisfies FactRegistry;
