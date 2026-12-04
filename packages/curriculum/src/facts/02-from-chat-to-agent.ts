import type { FactRegistry } from "./model.ts";

/** The facts of module 02-from-chat-to-agent. Every id starts with "m02.". */
export const FACTS_02 = {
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
} as const satisfies FactRegistry;
