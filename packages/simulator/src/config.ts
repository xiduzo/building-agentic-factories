/** The values of all dials of a factory. */
export interface FactoryConfig {
  /** Agents that can each work on one change at a time. */
  readonly agents: number;
  /** New tickets per working day. */
  readonly arrivalsPerDay: number;
  /** Checks the pipeline can run per hour. */
  readonly checksPerHour: number;
  /** What one hour of one busy agent costs. */
  readonly costPerAgentHour: number;
  /** How many days the run covers. */
  readonly days: number;
  /** The chance that one attempt at a change has a defect, from 0 to 1. */
  readonly defectRate: number;
  /** The mean number of agent hours one attempt takes. */
  readonly hoursPerChange: number;
  /** The share of defects a review catches, from 0 to 1. */
  readonly reviewCatchRate: number;
  /** Changes people can review per working day. Zero means nobody reviews. */
  readonly reviewsPerDay: number;
  /** The share of defects the automatic checks catch, from 0 to 1. */
  readonly testStrictness: number;
}

export interface Dial {
  /**
   * True when the default has no source: it is our guess, chosen to make
   * the behaviour visible. The interface marks it.
   */
  readonly assumption: boolean;
  readonly key: keyof FactoryConfig;
  readonly label: string;
  readonly max: number;
  readonly min: number;
  readonly step: number;
}

/** Every default below is an assumption. None is a measurement. */
export const DEFAULT_CONFIG: FactoryConfig = {
  agents: 3,
  arrivalsPerDay: 12,
  checksPerHour: 4,
  costPerAgentHour: 6,
  days: 10,
  defectRate: 0.3,
  hoursPerChange: 2,
  reviewCatchRate: 0.6,
  reviewsPerDay: 8,
  testStrictness: 0.5,
};

export const DIALS: readonly Dial[] = [
  {
    assumption: true,
    key: "arrivalsPerDay",
    label: "Tickets per day",
    max: 60,
    min: 1,
    step: 1,
  },
  {
    assumption: true,
    key: "agents",
    label: "Agents",
    max: 40,
    min: 1,
    step: 1,
  },
  {
    assumption: true,
    key: "hoursPerChange",
    label: "Agent hours per attempt",
    max: 12,
    min: 1,
    step: 1,
  },
  {
    assumption: true,
    key: "defectRate",
    label: "Chance of a defect per attempt",
    max: 1,
    min: 0,
    step: 0.05,
  },
  {
    assumption: true,
    key: "testStrictness",
    label: "Share of defects the checks catch",
    max: 1,
    min: 0,
    step: 0.05,
  },
  {
    assumption: true,
    key: "checksPerHour",
    label: "Checks per hour",
    max: 40,
    min: 1,
    step: 1,
  },
  {
    assumption: true,
    key: "reviewsPerDay",
    label: "Reviews per day",
    max: 80,
    min: 0,
    step: 1,
  },
  {
    assumption: true,
    key: "reviewCatchRate",
    label: "Share of defects a review catches",
    max: 1,
    min: 0,
    step: 0.05,
  },
  {
    assumption: true,
    key: "costPerAgentHour",
    label: "Cost per agent hour",
    max: 50,
    min: 0,
    step: 1,
  },
  { assumption: true, key: "days", label: "Days", max: 60, min: 1, step: 1 },
];

/** The problems in a configuration, as sentences. Empty means it can run. */
export const configProblems = (config: FactoryConfig): string[] => {
  const problems: string[] = [];
  for (const dial of DIALS) {
    const value = config[dial.key];
    if (!Number.isFinite(value) || value < dial.min || value > dial.max) {
      problems.push(
        `${dial.label} must be between ${dial.min} and ${dial.max}`
      );
    }
  }
  for (const key of ["agents", "days"] as const) {
    if (!Number.isInteger(config[key])) {
      problems.push(`${key} must be a whole number`);
    }
  }
  return problems;
};
