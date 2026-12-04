import type { FactoryConfig } from "./config.ts";
import { seeded } from "./random.ts";

/**
 * The factory simulation. Time moves in hours. A ticket waits in the
 * backlog, an agent works on it, the checks run, a person reviews it and it
 * is merged. A caught defect sends the change back to the backlog.
 *
 * Agents and checks run all day. People work WORK_HOURS a day, and tickets
 * arrive in those hours.
 */

const HOURS_PER_DAY = 24;
const WORK_HOURS = 8;
const HALF = 0.5;

/** The factory at the end of one hour. */
export interface FactoryState {
  /** Tickets that have arrived so far. */
  readonly arrived: number;
  /** Changes waiting for an agent. */
  readonly backlog: number;
  /** Changes waiting for the checks. */
  readonly checking: number;
  /** Merged changes that still had a defect. */
  readonly escaped: number;
  readonly hour: number;
  readonly merged: number;
  /** Changes waiting for a person. */
  readonly reviewing: number;
  /** Changes that were sent back so far. */
  readonly sentBack: number;
  /** Money spent on agent hours so far. */
  readonly spent: number;
  /** Changes an agent is working on. */
  readonly working: number;
}

export interface Summary {
  /** Zero when nothing was merged. */
  readonly costPerMergedChange: number;
  readonly escapedDefects: number;
  /** From arrival to merge, over the merged changes. Zero when none. */
  readonly meanHoursToMerge: number;
  readonly merged: number;
  readonly mergedPerDay: number;
  readonly peakReviewQueue: number;
  readonly unfinished: number;
}

export interface Run {
  readonly summary: Summary;
  /** One state per hour, in order. */
  readonly ticks: readonly FactoryState[];
}

interface Change {
  readonly arrivedAt: number;
  defect: boolean;
  hoursLeft: number;
}

interface Floor {
  arrived: number;
  readonly backlog: Change[];
  readonly checking: Change[];
  escaped: number;
  hoursToMerge: number;
  merged: number;
  readonly reviewing: Change[];
  sentBack: number;
  spent: number;
  readonly working: Change[];
}

/** Hands out whole units of a rate that may be a fraction per hour. */
const meter = (perHour: number): (() => number) => {
  let owed = 0;
  return () => {
    owed += perHour;
    const whole = Math.floor(owed);
    owed -= whole;
    return whole;
  };
};

const isWorkHour = (hour: number): boolean => hour % HOURS_PER_DAY < WORK_HOURS;

const merge = (floor: Floor, change: Change, hour: number): void => {
  floor.merged += 1;
  floor.hoursToMerge += hour + 1 - change.arrivedAt;
  if (change.defect) {
    floor.escaped += 1;
  }
};

const sendBack = (floor: Floor, change: Change): void => {
  floor.sentBack += 1;
  floor.backlog.unshift(change);
};

const snapshot = (floor: Floor, hour: number): FactoryState => ({
  arrived: floor.arrived,
  backlog: floor.backlog.length,
  checking: floor.checking.length,
  escaped: floor.escaped,
  hour,
  merged: floor.merged,
  reviewing: floor.reviewing.length,
  sentBack: floor.sentBack,
  spent: floor.spent,
  working: floor.working.length,
});

const summarise = (
  floor: Floor,
  ticks: readonly FactoryState[],
  days: number
): Summary => ({
  costPerMergedChange: floor.merged === 0 ? 0 : floor.spent / floor.merged,
  escapedDefects: floor.escaped,
  meanHoursToMerge: floor.merged === 0 ? 0 : floor.hoursToMerge / floor.merged,
  merged: floor.merged,
  mergedPerDay: floor.merged / days,
  peakReviewQueue: Math.max(0, ...ticks.map((tick) => tick.reviewing)),
  unfinished: floor.arrived - floor.merged,
});

/**
 * Run a factory. The same configuration and seed give the same run. The
 * function reads no clock and no global random source.
 */
export const simulate = (config: FactoryConfig, seed: number): Run => {
  const random = seeded(seed);
  const arrivals = meter(config.arrivalsPerDay / WORK_HOURS);
  const reviews = meter(config.reviewsPerDay / WORK_HOURS);
  const checks = meter(config.checksPerHour);
  const floor: Floor = {
    arrived: 0,
    backlog: [],
    checking: [],
    escaped: 0,
    hoursToMerge: 0,
    merged: 0,
    reviewing: [],
    sentBack: 0,
    spent: 0,
    working: [],
  };
  const ticks: FactoryState[] = [];

  const arrive = (hour: number): void => {
    if (!isWorkHour(hour)) {
      return;
    }
    for (let count = arrivals(); count > 0; count -= 1) {
      floor.arrived += 1;
      floor.backlog.push({ arrivedAt: hour, defect: false, hoursLeft: 0 });
    }
  };

  const assign = (): void => {
    while (floor.working.length < config.agents) {
      const change = floor.backlog.shift();
      if (change === undefined) {
        return;
      }
      // Each attempt takes between half and one and a half times the mean.
      change.hoursLeft = Math.max(
        1,
        Math.round(config.hoursPerChange * (HALF + random()))
      );
      change.defect = random() < config.defectRate;
      floor.working.push(change);
    }
  };

  const work = (): void => {
    floor.spent += floor.working.length * config.costPerAgentHour;
    for (const change of floor.working) {
      change.hoursLeft -= 1;
    }
    const done = floor.working.filter((change) => change.hoursLeft <= 0);
    const busy = floor.working.filter((change) => change.hoursLeft > 0);
    floor.working.length = 0;
    floor.working.push(...busy);
    floor.checking.push(...done);
  };

  const runChecks = (hour: number): void => {
    for (let count = checks(); count > 0; count -= 1) {
      const change = floor.checking.shift();
      if (change === undefined) {
        return;
      }
      if (change.defect && random() < config.testStrictness) {
        sendBack(floor, change);
      } else if (config.reviewsPerDay === 0) {
        merge(floor, change, hour);
      } else {
        floor.reviewing.push(change);
      }
    }
  };

  const review = (hour: number): void => {
    if (!isWorkHour(hour)) {
      return;
    }
    for (let count = reviews(); count > 0; count -= 1) {
      const change = floor.reviewing.shift();
      if (change === undefined) {
        return;
      }
      if (change.defect && random() < config.reviewCatchRate) {
        sendBack(floor, change);
      } else {
        merge(floor, change, hour);
      }
    }
  };

  for (let hour = 0; hour < config.days * HOURS_PER_DAY; hour += 1) {
    arrive(hour);
    assign();
    work();
    runChecks(hour);
    review(hour);
    ticks.push(snapshot(floor, hour));
  }

  return { summary: summarise(floor, ticks, config.days), ticks };
};
