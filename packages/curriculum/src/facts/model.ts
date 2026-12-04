/** The shape of a fact and of its source. */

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
