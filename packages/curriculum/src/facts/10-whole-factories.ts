import type { FactRegistry } from "./model.ts";

/** The facts of module 10-whole-factories. Every id starts with "m10.". */
export const FACTS_10 = {
  "m10.human-read-changes-weekly": {
    asOf: "2026-02",
    reviewedAt: "2026-12-04",
    source: {
      read: "2026-12-04",
      standing: "primary",
      url: "https://stripe.dev/blog/minions-stripes-one-shot-end-to-end-coding-agents-part-2",
    },
    value: "more than 1,300",
    volatility: "fast",
  },
  "m10.independent-found": {
    asOf: "2026-11",
    reviewedAt: "2026-12-04",
    source: {
      read: "2026-12-04",
      standing: "primary",
      url: "https://arxiv.org/abs/2611.38501",
    },
    value: "eight",
    volatility: "evergreen",
  },
  "m10.known-good-baselines": {
    asOf: "2026-12",
    reviewedAt: "2026-12-04",
    source: {
      read: "2026-12-04",
      standing: "primary",
      url: "https://kpmg.com/kpmg-us/content/dam/kpmg/frv/pdf/2026/agentic-ai-workflows-in-financial-reporting.pdf",
    },
    value: "test the output against known-good results",
    volatility: "fast",
  },
  "m10.own-harness-found": {
    asOf: "2026-11",
    reviewedAt: "2026-12-04",
    source: {
      read: "2026-12-04",
      standing: "primary",
      url: "https://arxiv.org/abs/2611.38501",
    },
    value: "none of the ten faults that the study recorded",
    volatility: "evergreen",
  },
  "m10.proposals-per-task": {
    asOf: "2026-11",
    reviewedAt: "2026-12-04",
    source: {
      read: "2026-12-04",
      standing: "primary",
      url: "https://arxiv.org/abs/2611.38501",
    },
    value: "from 0.40 to 1.50",
    volatility: "evergreen",
  },
  "m10.read-not-pay": {
    asOf: "2026-12",
    reviewedAt: "2026-12-04",
    source: {
      read: "2026-12-04",
      standing: "secondary",
      url: "https://www.cfo.com/news/your-forecast-is-now-an-attack-surface/875230/",
    },
    value: "should not also approve, post or pay",
    volatility: "fast",
  },
  "m10.shared-account-trail": {
    asOf: "2026-12",
    reviewedAt: "2026-12-04",
    source: {
      read: "2026-12-04",
      standing: "primary",
      url: "https://kpmg.com/kpmg-us/content/dam/kpmg/frv/pdf/2026/agentic-ai-workflows-in-financial-reporting.pdf",
    },
    value: "makes the audit trail weaker",
    volatility: "fast",
  },
  "m10.shared-model-flaw": {
    asOf: "2026-12",
    reviewedAt: "2026-12-04",
    source: {
      read: "2026-12-04",
      standing: "primary",
      url: "https://kpmg.com/kpmg-us/content/dam/kpmg/frv/pdf/2026/agentic-ai-workflows-in-financial-reporting.pdf",
    },
    value: "one flaw can affect all of them",
    volatility: "fast",
  },
  "m10.three-way-match-example": {
    asOf: "2026-12",
    reviewedAt: "2026-12-04",
    source: {
      read: "2026-12-04",
      standing: "primary",
      url: "https://kpmg.com/kpmg-us/content/dam/kpmg/frv/pdf/2026/agentic-ai-workflows-in-financial-reporting.pdf",
    },
    value: "uses this job as its example of an agent",
    volatility: "fast",
  },
  "m10.judge-agreement": {
    asOf: "2026-11",
    reviewedAt: "2026-12-05",
    source: {
      read: "2026-12-05",
      standing: "primary",
      url: "https://www.youtube.com/watch?v=yH7_SIIgI-Y",
    },
    value:
      "about 55 percent on the weakest work and about 80 percent on the best work",
    volatility: "evergreen",
  },
  "m10.dark-factory-rules": {
    asOf: "2026-02",
    reviewedAt: "2026-12-05",
    source: {
      read: "2026-12-05",
      standing: "primary",
      url: "https://factory.strongdm.ai/",
    },
    value: "no person writes the code, and no person reviews it",
    volatility: "evergreen",
  },
  "m10.dark-factory-guests": {
    asOf: "2026-02",
    reviewedAt: "2026-12-05",
    source: {
      read: "2026-12-05",
      standing: "secondary",
      url: "https://simonwillison.net/2026/Feb/7/software-factory/",
    },
    value: "a small group of invited guests",
    volatility: "evergreen",
  },
  "m10.factory-built-itself": {
    asOf: "2026-08",
    reviewedAt: "2026-12-05",
    source: {
      read: "2026-12-05",
      standing: "secondary",
      url: "https://simonwillison.net/2026/Aug/4/steve-yegge/",
    },
    value: "used it only to build the factory itself",
    volatility: "evergreen",
  },
  "m10.unread-code-months": {
    asOf: "2026-08",
    reviewedAt: "2026-12-05",
    source: {
      read: "2026-12-05",
      standing: "primary",
      url: "https://www.youtube.com/watch?v=Ib5GBkD555M",
    },
    value: "three months",
    volatility: "evergreen",
  },
} as const satisfies FactRegistry;
