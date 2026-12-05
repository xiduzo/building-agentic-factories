import type { FactRegistry } from "./model.ts";

/** The facts of module 09-trust-at-volume. Every id starts with "m09.". */
export const FACTS_09 = {
  "m09.agent-approved-reverts": {
    asOf: "2026-04",
    reviewedAt: "2026-12-04",
    source: {
      read: "2026-12-04",
      standing: "primary",
      url: "https://intercom.com/blog/ai-is-approving-our-pull-requests-heres-how-we-made-it-safe",
    },
    value: "no revert in a pilot of more than a hundred",
    volatility: "fast",
  },
  "m09.ai-act-hiring": {
    asOf: "2026-07",
    reviewedAt: "2026-12-04",
    source: {
      read: "2026-12-04",
      standing: "secondary",
      url: "https://www.cuatrecasas.com/en/global/intellectual-property/art/digital-omnibus-ai-has-been-published",
    },
    value: "2 December 2027",
    volatility: "fast",
  },
  "m09.ai-act-oversight": {
    asOf: "2026-08",
    reviewedAt: "2026-12-04",
    source: {
      read: "2026-12-04",
      standing: "primary",
      url: "https://artificialintelligenceact.eu/article/14/",
    },
    value: "effective oversight by people while it is in use",
    volatility: "fast",
  },
  "m09.ai-act-public-text": {
    asOf: "2026-08",
    reviewedAt: "2026-12-04",
    source: {
      read: "2026-12-04",
      standing: "primary",
      url: "https://artificialintelligenceact.eu/article/50/",
    },
    value: "Article 50(4) of the EU AI Act, from 2 August 2026",
    volatility: "fast",
  },
  "m09.drift-eval-drop": {
    asOf: "2026-04",
    reviewedAt: "2026-12-04",
    source: {
      read: "2026-12-04",
      standing: "primary",
      url: "https://www.anthropic.com/research/april-23-postmortem",
    },
    value: "3 percent",
    volatility: "evergreen",
  },
  "m09.drift-span": {
    asOf: "2026-04",
    reviewedAt: "2026-12-04",
    source: {
      read: "2026-12-04",
      standing: "primary",
      url: "https://www.anthropic.com/research/april-23-postmortem",
    },
    value: "about seven weeks",
    volatility: "evergreen",
  },
  "m09.drift-changes": {
    asOf: "2026-04",
    reviewedAt: "2026-12-04",
    source: {
      read: "2026-12-04",
      standing: "primary",
      url: "https://www.anthropic.com/research/april-23-postmortem",
    },
    value: "three separate changes",
    volatility: "evergreen",
  },
  "m09.rollout-practice": {
    asOf: "2026-04",
    reviewedAt: "2026-12-04",
    source: {
      read: "2026-12-04",
      standing: "primary",
      url: "https://www.anthropic.com/research/april-23-postmortem",
    },
    value: "soak periods, a broader eval suite and gradual rollouts",
    volatility: "fast",
  },
  "m09.sod-collapse": {
    asOf: "2026-04",
    reviewedAt: "2026-12-04",
    source: {
      read: "2026-12-04",
      standing: "primary",
      url: "https://kpmg.com/kpmg-us/content/dam/kpmg/frv/pdf/2026/agentic-ai-workflows-in-financial-reporting.pdf",
    },
    value: "can collapse roles that the control keeps apart into one process",
    volatility: "fast",
  },
  "m09.backup-age": {
    asOf: "2026-04",
    reviewedAt: "2026-12-04",
    source: {
      read: "2026-12-04",
      standing: "primary",
      url: "https://x.com/lifeof_jer/status/2048103471019434248",
    },
    value: "three months",
    volatility: "evergreen",
  },
  "m09.broken-benchmark-tasks": {
    asOf: "2026-07",
    reviewedAt: "2026-12-04",
    source: {
      read: "2026-12-04",
      standing: "primary",
      url: "https://openai.com/index/separating-signal-from-noise-coding-evaluations",
    },
    value: "about three in ten",
    volatility: "evergreen",
  },
  "m09.delete-delay": {
    asOf: "2026-11",
    reviewedAt: "2026-12-04",
    source: {
      read: "2026-12-04",
      standing: "secondary",
      url: "https://devops-daily.com/posts/ai-agent-deleted-database-and-backups-what-survives",
    },
    value: "forty-eight hours",
    volatility: "fast",
  },
  "m09.deletion-time": {
    asOf: "2026-04",
    reviewedAt: "2026-12-04",
    source: {
      read: "2026-12-04",
      standing: "primary",
      url: "https://x.com/lifeof_jer/status/2048103471019434248",
    },
    value: "nine seconds",
    volatility: "evergreen",
  },
  "m09.eval-starting-size": {
    asOf: "2026-01",
    reviewedAt: "2026-12-04",
    source: {
      read: "2026-12-04",
      standing: "primary",
      url: "https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents",
    },
    value: "twenty to fifty",
    volatility: "fast",
  },
  "m09.first-review-wait": {
    asOf: "2026-09",
    reviewedAt: "2026-12-04",
    source: {
      read: "2026-12-04",
      standing: "primary",
      url: "https://getdx.com/uploads/state-of-ai-impact-in-engineering-q3-report.pdf",
    },
    value: "more than twice as long",
    volatility: "fast",
  },
  "m09.flawed-benchmark-tests": {
    asOf: "2026-02",
    reviewedAt: "2026-12-04",
    source: {
      read: "2026-12-04",
      standing: "primary",
      url: "https://openai.com/index/why-we-no-longer-evaluate-swe-bench-verified/",
    },
    value: "nearly six in ten",
    volatility: "evergreen",
  },
  "m09.incidents-first-report": {
    asOf: "2026-04",
    reviewedAt: "2026-12-04",
    source: {
      read: "2026-12-04",
      standing: "primary",
      url: "https://www.faros.ai/research/ai-acceleration-whiplash",
    },
    value: "more than tripled",
    volatility: "fast",
  },
  "m09.incidents-second-report": {
    asOf: "2026-09",
    reviewedAt: "2026-12-04",
    source: {
      read: "2026-12-04",
      standing: "primary",
      url: "https://www.faros.ai/blog/ai-speed-trap-takeaways",
    },
    value: "about 15 percent",
    volatility: "fast",
  },
  "m09.incidents-total-second-report": {
    asOf: "2026-09",
    reviewedAt: "2026-12-04",
    source: {
      read: "2026-12-04",
      standing: "primary",
      url: "https://www.faros.ai/blog/ai-speed-trap-takeaways",
    },
    value: "more than doubled",
    volatility: "fast",
  },
  "m09.judge-generosity": {
    asOf: "2026-11",
    reviewedAt: "2026-12-04",
    source: {
      read: "2026-12-04",
      standing: "primary",
      url: "https://metr.org/blog/2026-11-20-q4-2026-capability-update/",
    },
    value: "about a fifth of the scale",
    volatility: "fast",
  },
  "m09.no-human-comment": {
    asOf: "2026-11",
    reviewedAt: "2026-12-04",
    source: {
      read: "2026-12-04",
      standing: "primary",
      url: "https://rootly.com/blog/when-should-ai-be-allowed-to-approve-a-pull-request",
    },
    value: "about nine in ten",
    volatility: "fast",
  },
  "m09.quiz-scores": {
    asOf: "2026-01",
    reviewedAt: "2026-12-04",
    source: {
      read: "2026-12-04",
      standing: "primary",
      url: "https://www.anthropic.com/research/AI-assistance-coding-skills",
    },
    value: "50 percent against 67 percent",
    volatility: "evergreen",
  },
  "m09.rebuild-token-use": {
    asOf: "2026-11",
    reviewedAt: "2026-12-04",
    source: {
      read: "2026-12-04",
      standing: "primary",
      url: "https://devops-daily.com/posts/ai-agent-deleted-database-and-backups-what-survives",
    },
    value: "all ten runs",
    volatility: "evergreen",
  },
  "m09.reviewer-recall": {
    asOf: "2026-06",
    reviewedAt: "2026-12-04",
    source: {
      read: "2026-12-04",
      standing: "primary",
      url: "https://www.augmentcode.com/blog/we-benchmarked-7-ai-code-review-tools-on-real-world-prs-here-are-the-results",
    },
    value: "a little over half",
    volatility: "fast",
  },
} as const satisfies FactRegistry;
