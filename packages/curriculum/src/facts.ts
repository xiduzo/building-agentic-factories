import { FACTS_01 } from "./facts/01-the-model-call.ts";
import { FACTS_02 } from "./facts/02-from-chat-to-agent.ts";
import { FACTS_03 } from "./facts/03-context-engineering.ts";
import { FACTS_04 } from "./facts/04-the-harness.ts";
import { FACTS_05 } from "./facts/05-proving-the-work.ts";
import { FACTS_06 } from "./facts/06-long-running-agents.ts";
import { FACTS_07 } from "./facts/07-many-agents.ts";
import { FACTS_08 } from "./facts/08-the-factory-line.ts";
import { FACTS_09 } from "./facts/09-trust-at-volume.ts";
import { FACTS_10 } from "./facts/10-whole-factories.ts";
import type { FactRegistry } from "./facts/model.ts";

/**
 * The fact registry: every claim with a number, a date, a price or a product
 * name, with its source and the month it was true. Lessons refer to a fact
 * by id; they never state such a claim in their own words.
 */

export type { Fact, FactRegistry, Source } from "./facts/model.ts";

/**
 * Each module keeps its facts in a file of its own under `facts/`. Add a
 * fact only after you have read its source yourself.
 */
export const FACTS = {
  ...FACTS_01,
  ...FACTS_02,
  ...FACTS_03,
  ...FACTS_04,
  ...FACTS_05,
  ...FACTS_06,
  ...FACTS_07,
  ...FACTS_08,
  ...FACTS_09,
  ...FACTS_10,
} as const satisfies FactRegistry;

export type FactId = keyof typeof FACTS;

const TOKEN = /\{\{fact:(?<id>[a-z0-9.-]+)\}\}/gu;

/** Put a fact in lesson text: `It runs for ${fact("some.id")}.` */
export const fact = (factId: FactId): string => `{{fact:${String(factId)}}}`;

/** The ids of the facts a text refers to. */
export const factIdsIn = (text: string): string[] =>
  [...text.matchAll(TOKEN)].map((match) => match.groups?.id ?? "");

/** The text with every fact reference taken out. */
export const withoutFacts = (text: string): string => text.replace(TOKEN, "");

const DAY_MS = 86_400_000;

/**
 * The ids of the fast facts that nobody reviewed in the last `maxDays` days.
 * `today` is an argument so the answer does not depend on the clock.
 */
export const staleFacts = (
  registry: FactRegistry,
  today: string,
  maxDays: number
): string[] => {
  const now = Date.parse(today);
  return Object.entries(registry)
    .filter(
      ([, entry]) =>
        entry.volatility === "fast" &&
        (now - Date.parse(entry.reviewedAt)) / DAY_MS > maxDays
    )
    .map(([factId]) => factId);
};
