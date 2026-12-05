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
  "m05.judge.right-on-checked-steps": {
    asOf: "2026-11",
    reviewedAt: "2026-12-05",
    source: {
      read: "2026-12-05",
      standing: "primary",
      url: "https://www.youtube.com/watch?v=DQwcuXgAIA0",
    },
    value: "65 times in 100, on 500 steps from production",
    volatility: "fast",
  },
  "m05.judge.bank-scores": {
    asOf: "2026-11",
    reviewedAt: "2026-12-05",
    source: {
      read: "2026-12-05",
      standing: "primary",
      url: "https://www.youtube.com/watch?v=5UgnatzpZ9E",
    },
    value:
      "a mean of 0.97 from the judge and 0.83 from people, on about 14,000 cases",
    volatility: "fast",
  },
  "m05.gaming.long-task-shortcuts": {
    asOf: "2026-06",
    reviewedAt: "2026-12-05",
    source: {
      read: "2026-12-05",
      standing: "primary",
      url: "https://arxiv.org/abs/2606.07682",
    },
    value: "about 14 runs in 100",
    volatility: "fast",
  },
  "m05.planted.missed-clauses": {
    asOf: "2026-11",
    reviewedAt: "2026-12-05",
    source: {
      read: "2026-12-05",
      standing: "primary",
      url: "https://www.youtube.com/watch?v=c_SPW__jF9w",
    },
    value: "most of the removed clauses",
    volatility: "fast",
  },
  "m05.plan.compliance-study-date": {
    asOf: "2026-04",
    reviewedAt: "2026-12-05",
    source: {
      read: "2026-12-05",
      standing: "primary",
      url: "https://arxiv.org/abs/2604.12147",
    },
    value: "April 2026",
    volatility: "evergreen",
  },
  "m05.plan.spreadsheet-study-size": {
    asOf: "2026-07",
    reviewedAt: "2026-12-05",
    source: {
      read: "2026-12-05",
      standing: "primary",
      url: "https://arxiv.org/abs/2607.23670",
    },
    value: "24 people",
    volatility: "fast",
  },
  "m05.reviewer.overcorrection-study-date": {
    asOf: "2026-02",
    reviewedAt: "2026-12-05",
    source: {
      read: "2026-12-05",
      standing: "primary",
      url: "https://arxiv.org/abs/2603.00539",
    },
    value: "February 2026",
    volatility: "evergreen",
  },
} as const satisfies FactRegistry;
