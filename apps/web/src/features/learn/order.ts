/**
 * The order in which the player shows the options of a question. A lesson
 * holds its options in the order its writer gave them, and writers put the
 * right one in the middle too often. So the player moves them: each
 * question gets an order of its own, made from its words. The same question
 * shows the same order each time and to every learner, so a page made on
 * the server and the page in the browser agree. Pure.
 */

const MODULUS = 2_147_483_647;
const MULTIPLIER = 48_271;
const SPREAD = 31;

/** A number made from a text. The same text gives the same number. */
const seedOf = (text: string): number => {
  let seed = 1;
  for (const letter of text) {
    seed = (seed * SPREAD + (letter.codePointAt(0) ?? 0)) % MODULUS;
  }
  return seed === 0 ? 1 : seed;
};

/**
 * The places of `count` options in the order to show them: `orderOf(q, 3)`
 * can give `[2, 0, 1]`, which shows the third option first.
 */
export const orderOf = (question: string, count: number): number[] => {
  const order = Array.from({ length: count }, (_item, at) => at);
  let seed = seedOf(question);
  for (let last = count - 1; last > 0; last -= 1) {
    seed = (seed * MULTIPLIER) % MODULUS;
    const other = seed % (last + 1);
    const moved = order[last] ?? last;
    order[last] = order[other] ?? other;
    order[other] = moved;
  }
  return order;
};
