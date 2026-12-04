const UINT32 = 4_294_967_296;
const STEP = 0x6d_2b_79_f5;

/**
 * A seeded random number generator (mulberry32). The same seed gives the
 * same numbers on every machine, which `Math.random` does not.
 */
export const seeded = (seed: number): (() => number) => {
  // biome-ignore lint/suspicious/noBitwiseOperators: the generator is defined on 32-bit integers
  let state = seed >>> 0;
  return () => {
    /* biome-ignore-start lint/suspicious/noBitwiseOperators: the generator is defined on 32-bit integers */
    state = (state + STEP) >>> 0;
    let mixed = state;
    mixed = Math.imul(mixed ^ (mixed >>> 15), mixed | 1);
    mixed ^= mixed + Math.imul(mixed ^ (mixed >>> 7), mixed | 61);
    const result = (mixed ^ (mixed >>> 14)) >>> 0;
    /* biome-ignore-end lint/suspicious/noBitwiseOperators: the generator is defined on 32-bit integers */
    return result / UINT32;
  };
};
