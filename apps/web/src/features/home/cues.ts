/**
 * What the factory lets a reader hear: the moments of one tick that are
 * worth a sound. The model stays silent; this compares the factory before
 * and after a change and names what happened. The hero maps each cue to a
 * sound.
 *
 * Every move of every request gives a cue. The reader's own request has
 * cues of its own, so the hero can make it stand out.
 *
 * Pure, so it can be tested without a browser.
 */

import type { Factory, Job } from "./factory";
import { arrivalOf } from "./factory";

export const CUES = [
  /** The reader sent a request. */
  "sent",
  /** A request came in from the team, a client or a watcher agent. */
  "arrived",
  /** The reader's request reached the next layer. */
  "stepped",
  /** A request reached the next layer. */
  "moved",
  /** A layer found a problem in the work. */
  "caught",
  /** A layer sent work back up to the layer before it. */
  "back",
  /** Work went out to the escalation desk. */
  "escalated",
  /** The escalation desk settled the work and sent it back. */
  "settled",
  /** A request was delivered. */
  "delivered",
  /** The reader's request was delivered. */
  "finished",
] as const;
export type Cue = (typeof CUES)[number];

/** The cue for one request, given how it was one change ago. */
const cueOf = (before: Job | undefined, after: Job): Cue | undefined => {
  if (before === undefined) {
    return after.mine ? "sent" : "arrived";
  }
  if (after.caught && !before.caught) {
    return "caught";
  }
  if (after.stage === before.stage) {
    return undefined;
  }
  if (after.stage === "human") {
    return "escalated";
  }
  if (after.stage === "delivered") {
    return after.mine ? "finished" : "delivered";
  }
  const arrival = arrivalOf(after);
  if (arrival === "up") {
    return "back";
  }
  if (arrival === "return") {
    return "settled";
  }
  return after.mine ? "stepped" : "moved";
};

/** The cues of one change to the factory, each at most once. */
export const cuesOf = (before: Factory, after: Factory): readonly Cue[] => {
  if (before === after) {
    return [];
  }
  const earlier = new Map(before.jobs.map((item) => [item.id, item]));
  const heard = new Set<Cue>();
  for (const item of after.jobs) {
    const cue = cueOf(earlier.get(item.id), item);
    if (cue !== undefined) {
      heard.add(cue);
    }
  }
  return CUES.filter((cue) => heard.has(cue));
};
