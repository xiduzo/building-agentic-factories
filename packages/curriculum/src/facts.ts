/**
 * The fact registry: every claim with a number, a date, a price or a product
 * name, with its source and the month it was true. Lessons refer to a fact
 * by id; they never state such a claim in their own words.
 */

export interface Source {
  /** The day we read the page, as YYYY-MM-DD. */
  readonly read: string;
  /** primary: the party itself. secondary: a report about it. */
  readonly standing: "primary" | "secondary";
  readonly url: string;
}

export interface Fact {
  /** The month the value was true, as YYYY-MM. */
  readonly asOf: string;
  /** The day a person last read the source again, as YYYY-MM-DD. */
  readonly reviewedAt: string;
  readonly source: Source;
  /** The words a lesson shows, such as "about 40 hours". */
  readonly value: string;
  readonly volatility: "evergreen" | "fast";
}

export type FactRegistry = Readonly<Record<string, Fact>>;

/**
 * The registry is empty until the first lesson needs a fact. Add a fact only
 * after you have read its source yourself.
 */
export const FACTS = {} as const satisfies FactRegistry;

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
