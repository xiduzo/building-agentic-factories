/**
 * How full a context is while the flow plays. Each loop of the flow starts
 * with an empty context. Every message that runs into it adds its share
 * when it lands, and a reply the model writes adds its share token by
 * token. At the end of the loop the context drains, so the next loop
 * starts empty again.
 */

/**
 * A context this full or fuller shows the level of its step. It is low, so
 * a short context still looks short next to a long one.
 */
export const FLOW_FILL = 0.1;
/**
 * How full the context of a harness or an agent is when its part gives no
 * level: such a block holds a context, and an empty layer does not show it.
 */
export const HELD_FILL = 0.4;
/** A reply the model writes fills in this many steps, one per token. */
const TOKENS = 8;

/** A message that runs into the context in this loop. */
export interface Arrival {
  /** Where its pulse is: below 0 not left, 0 to 1 on its way, above 1 in. */
  readonly pulse: number;
  /** The model writes it, token by token. */
  readonly tokens: boolean;
}

const clamp = (value: number): number => Math.min(1, Math.max(0, value));

/** How much of one message is in the context, from 0 to 1. */
const shareIn = (arrival: Arrival): number => {
  if (arrival.tokens) {
    return Math.floor(clamp(arrival.pulse) * TOKENS) / TOKENS;
  }
  // A message that is handed in lands all at once, at the end of its run.
  return clamp((arrival.pulse - 0.75) / 0.25);
};

/**
 * The level of a context at a moment of the flow. `level` is the level of
 * the step; a context that the step leaves empty stays empty. A context
 * with a very low level fills to `FLOW_FILL`, so the reader sees it fill.
 * `drain` is how far the context has drained at the end of the loop, from
 * 0 (full) to 1 (empty).
 */
export const fillAt = (
  level: number,
  arrivals: readonly Arrival[],
  drain: number
): number => {
  if (level <= 0 || arrivals.length === 0) {
    return level;
  }
  const top = Math.max(level, FLOW_FILL);
  const each = top / arrivals.length;
  const sum = arrivals.reduce((total, item) => total + each * shareIn(item), 0);
  return sum * (1 - clamp(drain));
};
