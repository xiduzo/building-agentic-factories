import type { FactRegistry } from "./model.ts";

/** The facts of module 05-proving-the-work. Every id starts with "m05.". */
export const FACTS_05 = {
  "m05.citations.court-cases": {
    asOf: "2026-06",
    reviewedAt: "2026-12-04",
    source: {
      read: "2026-12-04",
      standing: "primary",
      url: "https://library.law.unc.edu/2026/06/handling-hallucinations-a-reflection/",
    },
    value: "1,058 cases in United States courts",
    volatility: "fast",
  },
  "m05.evals.all-of-three-tries": {
    asOf: "2026-01",
    reviewedAt: "2026-12-04",
    source: {
      read: "2026-12-04",
      standing: "primary",
      url: "https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents",
    },
    value: "about 42 times in 100",
    volatility: "evergreen",
  },
  "m05.evals.grader-fix": {
    asOf: "2026-01",
    reviewedAt: "2026-12-04",
    source: {
      read: "2026-12-04",
      standing: "primary",
      url: "https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents",
    },
    value: "from 42 in 100 to 95 in 100",
    volatility: "fast",
  },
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
  "m05.gaming.with-flag-tool": {
    asOf: "2025-10",
    reviewedAt: "2026-12-04",
    source: {
      read: "2026-12-04",
      standing: "primary",
      url: "https://arxiv.org/html/2510.20270v1",
    },
    value: "from 54 in 100 to 9 in 100",
    volatility: "fast",
  },
  "m05.judge.labels-to-compare": {
    asOf: "2026-09",
    reviewedAt: "2026-12-04",
    source: {
      read: "2026-12-04",
      standing: "primary",
      url: "https://hamel.dev/blog/posts/evals-faq/",
    },
    value: "at least 50 passing and 50 failing examples",
    volatility: "evergreen",
  },
  "m05.reading.runs-to-read": {
    asOf: "2026-09",
    reviewedAt: "2026-12-04",
    source: {
      read: "2026-12-04",
      standing: "primary",
      url: "https://hamel.dev/blog/posts/evals-faq/",
    },
    value: "at least 100",
    volatility: "evergreen",
  },
  "m05.reading.weekly-sample": {
    asOf: "2026-09",
    reviewedAt: "2026-12-04",
    source: {
      read: "2026-12-04",
      standing: "primary",
      url: "https://hamel.dev/blog/posts/evals-faq/",
    },
    value: "10 to 20 runs each week",
    volatility: "evergreen",
  },
  "m05.rubric.pass-or-fail-labels": {
    asOf: "2026-09",
    reviewedAt: "2026-12-04",
    source: {
      read: "2026-12-04",
      standing: "primary",
      url: "https://hamel.dev/blog/posts/evals-faq/",
    },
    value: "pass or fail labels, not a scale from 1 to 5",
    volatility: "evergreen",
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
  "m05.gaming.study-date": {
    asOf: "2025-10",
    reviewedAt: "2026-12-04",
    source: {
      read: "2026-12-04",
      standing: "primary",
      url: "https://arxiv.org/abs/2510.20270",
    },
    value: "October 2025",
    volatility: "evergreen",
  },
  "m05.reviewer-too-kind": {
    asOf: "2026-03",
    reviewedAt: "2026-12-04",
    source: {
      read: "2026-12-04",
      standing: "primary",
      url: "https://www.anthropic.com/engineering/harness-design-long-running-apps",
    },
    value: "March 2026",
    volatility: "evergreen",
  },
} as const satisfies FactRegistry;
