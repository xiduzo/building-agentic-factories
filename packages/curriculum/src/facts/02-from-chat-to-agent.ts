import type { FactRegistry } from "./model.ts";

/** The facts of module 02-from-chat-to-agent. Every id starts with "m02.". */
export const FACTS_02 = {
  "m02.connector-standard-name": {
    asOf: "2026-12",
    reviewedAt: "2026-12-08",
    source: {
      read: "2026-12-08",
      standing: "primary",
      url: "https://modelcontextprotocol.io/docs/getting-started/intro",
    },
    value: "Model Context Protocol, or MCP for short",
    volatility: "fast",
  },
  "m02.connector-standard-stateless": {
    asOf: "2026-07",
    reviewedAt: "2026-12-04",
    source: {
      read: "2026-12-04",
      standing: "primary",
      url: "https://blog.modelcontextprotocol.io/posts/2026-07-28/",
    },
    value: "July 2026",
    volatility: "fast",
  },
  "m02.lazy-tool-loading-default": {
    asOf: "2026-12",
    reviewedAt: "2026-12-04",
    source: {
      read: "2026-12-04",
      standing: "primary",
      url: "https://code.claude.com/docs/en/mcp",
    },
    value: "At least one widely used harness",
    volatility: "fast",
  },
  "m02.decision-model": {
    asOf: "2026-09",
    reviewedAt: "2026-12-07",
    source: {
      read: "2026-12-07",
      standing: "primary",
      url: "https://docs.typesafe.ai/concepts/system-one.md",
    },
    value: "A decision model",
    volatility: "fast",
  },
  "m02.lowest-complexity": {
    asOf: "2026-02",
    reviewedAt: "2026-12-04",
    source: {
      read: "2026-12-04",
      standing: "primary",
      url: "https://learn.microsoft.com/azure/architecture/ai-ml/guide/ai-agent-design-patterns",
    },
    value: "A design guide from one cloud provider",
    volatility: "evergreen",
  },
  "m02.screen-agents": {
    asOf: "2026-12",
    reviewedAt: "2026-12-04",
    source: {
      read: "2026-12-04",
      standing: "primary",
      url: "https://platform.claude.com/docs/en/agents-and-tools/tool-use/computer-use-tool",
    },
    value: "Some desktop agents",
    volatility: "fast",
  },
  "m02.regulator-chatbot-breaches": {
    asOf: "2025-12",
    reviewedAt: "2026-12-04",
    source: {
      read: "2026-12-04",
      standing: "secondary",
      url: "https://www.accountant.nl/nieuws/2025/12/ap-slaat-alarm-over-datalekken-door-ai/",
    },
    value: "One national privacy regulator",
    volatility: "fast",
  },
  "m02.doctor-practice-paste": {
    asOf: "2024-08",
    reviewedAt: "2026-12-04",
    source: {
      read: "2026-12-04",
      standing: "secondary",
      url: "https://nos.nl/l/2532234",
    },
    value: "In one case that the same regulator reported",
    volatility: "evergreen",
  },
  "m02.business-plans-no-training": {
    asOf: "2026-08",
    reviewedAt: "2026-12-04",
    source: {
      read: "2026-12-04",
      standing: "primary",
      url: "https://privacy.claude.com/en/articles/7996868-is-my-data-used-for-model-training",
    },
    value: "One large model provider",
    volatility: "fast",
  },
  "m02.personal-plans-setting": {
    asOf: "2026-03",
    reviewedAt: "2026-12-04",
    source: {
      read: "2026-12-04",
      standing: "primary",
      url: "https://privacy.claude.com/en/articles/10023580-is-my-data-used-for-model-training",
    },
    value: "a privacy setting",
    volatility: "fast",
  },
} as const satisfies FactRegistry;
