import type { FactRegistry } from "./model.ts";

/** The facts of module 04-the-harness. Every id starts with "m04.". */
export const FACTS_04 = {
  "m04.adaptive-attacks": {
    asOf: "2025-10",
    reviewedAt: "2026-12-04",
    source: {
      read: "2026-12-04",
      standing: "primary",
      url: "https://arxiv.org/abs/2510.09023",
    },
    value: "twelve",
    volatility: "fast",
  },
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
  "m04.container-control": {
    asOf: "2026-08",
    reviewedAt: "2026-12-05",
    source: {
      read: "2026-12-05",
      standing: "primary",
      url: "https://www.youtube.com/watch?v=LqLoYksJ6do",
    },
    value: "2026",
    volatility: "evergreen",
  },
  "m04.files-deleted": {
    asOf: "2026-03",
    reviewedAt: "2026-12-04",
    source: {
      read: "2026-12-04",
      standing: "primary",
      url: "https://github.com/anthropics/claude-code/issues/32637",
    },
    value: "March 2026",
    volatility: "evergreen",
  },
  "m04.guard-file-overwritten": {
    asOf: "2025-12",
    reviewedAt: "2026-12-05",
    source: {
      read: "2026-12-05",
      standing: "primary",
      url: "https://www.youtube.com/watch?v=kv-QAuKWllQ",
    },
    value: "2025",
    volatility: "evergreen",
  },
  "m04.hidden-file-upload": {
    asOf: "2026-01",
    reviewedAt: "2026-12-04",
    source: {
      read: "2026-12-04",
      standing: "primary",
      url: "https://www.promptarmor.com/resources/claude-cowork-exfiltrates-files",
    },
    value: "January 2026",
    volatility: "evergreen",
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
  "m04.humans-caught-early": {
    asOf: "2026-08",
    reviewedAt: "2026-12-04",
    source: {
      read: "2026-12-04",
      standing: "primary",
      url: "https://claude.com/blog/auto-mode-default-in-claude-code",
    },
    value: "about 17 in 100",
    volatility: "fast",
  },
  "m04.humans-caught-late": {
    asOf: "2026-08",
    reviewedAt: "2026-12-04",
    source: {
      read: "2026-12-04",
      standing: "primary",
      url: "https://claude.com/blog/auto-mode-default-in-claude-code",
    },
    value: "about 5 in 100",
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
  "m04.part-lifetimes": {
    asOf: "2026-08",
    reviewedAt: "2026-12-05",
    source: {
      read: "2026-12-05",
      standing: "primary",
      url: "https://www.youtube.com/watch?v=X1kp-ABIIxQ",
    },
    value:
      "a prompt lasts weeks, a choice of model lasts months, and the part that runs the work can last years",
    volatility: "evergreen",
  },
  "m04.patch-removal": {
    asOf: "2026-11",
    reviewedAt: "2026-12-05",
    source: {
      read: "2026-12-05",
      standing: "primary",
      url: "https://www.youtube.com/watch?v=7Y4sbZgBdnc",
    },
    value: "2026",
    volatility: "evergreen",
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
  "m04.planted-flags-upheld": {
    asOf: "2026-08",
    reviewedAt: "2026-12-05",
    source: {
      read: "2026-12-05",
      standing: "primary",
      url: "https://www.youtube.com/watch?v=CDqzWpwkSls",
    },
    value: "half",
    volatility: "evergreen",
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
  "m04.prompts-before-late": {
    asOf: "2026-08",
    reviewedAt: "2026-12-04",
    source: {
      read: "2026-12-04",
      standing: "primary",
      url: "https://claude.com/blog/auto-mode-default-in-claude-code",
    },
    value: "fifty or more",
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
  "m04.rule-of-two": {
    asOf: "2025-10",
    reviewedAt: "2026-12-04",
    source: {
      read: "2026-12-04",
      standing: "primary",
      url: "https://ai.meta.com/blog/practical-ai-agent-security/",
    },
    value: "late 2025",
    volatility: "evergreen",
  },
  "m04.sandbox-defaults": {
    asOf: "2026-12",
    reviewedAt: "2026-12-04",
    source: {
      read: "2026-12-04",
      standing: "primary",
      url: "https://code.claude.com/docs/en/sandboxing",
    },
    value: "late 2026",
    volatility: "fast",
  },
  "m04.sod-warning": {
    asOf: "2026-04",
    reviewedAt: "2026-12-04",
    source: {
      read: "2026-12-04",
      standing: "primary",
      url: "https://kpmg.com/kpmg-us/content/dam/kpmg/frv/pdf/2026/agentic-ai-workflows-in-financial-reporting.pdf",
    },
    value: "2026",
    volatility: "evergreen",
  },
} as const satisfies FactRegistry;
