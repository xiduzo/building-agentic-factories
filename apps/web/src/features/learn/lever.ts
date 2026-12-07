import type {
  Choice,
  Cut,
  Dial,
  Lever,
  LeverToken,
  LeverReading as Shown,
  Switches,
} from "@factories/curriculum/schema";
import { LEVER_TOKENS } from "@factories/curriculum/schema";
import type { SceneChange } from "@factories/scene/build";
import { alter } from "@factories/scene/build";
import type { Scene } from "@factories/scene/model";

/**
 * A lever: the control of a step that the learner works. This file works
 * out what each place of a lever shows. Pure.
 */

/** What a cut reads at one place. */
export type LeverReading = Readonly<Record<LeverToken, number>>;

/** A piece of a lever's sentence: plain words, or a number that was filled in. */
export interface Piece {
  readonly text: string;
  readonly token: LeverToken | undefined;
}

const NUMBER = new Intl.NumberFormat("en");
const PERCENT = new Intl.NumberFormat("en", {
  maximumFractionDigits: 0,
  style: "percent",
});
const TOKEN = /\{\{(?<token>[a-z]+)\}\}/gu;

const isToken = (word: string | undefined): word is LeverToken =>
  LEVER_TOKENS.some((token) => token === word);

const total = (bars: readonly number[]): number =>
  bars.reduce((sum, bar) => sum + bar, 0);

/** The cut, kept on a whole bar and inside the row. */
export const clampCut = (lever: Cut, value: number): number =>
  Math.min(
    lever.bars.length,
    Math.max(1, Number.isFinite(value) ? Math.round(value) : lever.start)
  );

export const readLever = (lever: Cut, value: number): LeverReading => {
  const cut = clampCut(lever, value);
  const sum = total(lever.bars.slice(0, cut));
  return {
    rest: lever.bars.length - cut,
    share: sum / total(lever.bars),
    sum,
    value: cut,
  };
};

const figureOf = (token: LeverToken, reading: LeverReading): string =>
  token === "share"
    ? PERCENT.format(reading.share)
    : NUMBER.format(reading[token]);

/** A sentence of a lever, in pieces, with its numbers filled in. */
export const fill = (template: string, reading: LeverReading): Piece[] => {
  const pieces: Piece[] = [];
  let from = 0;
  for (const match of template.matchAll(TOKEN)) {
    const token = match.groups?.token;
    if (!isToken(token)) {
      continue;
    }
    if (match.index > from) {
      pieces.push({
        text: template.slice(from, match.index),
        token: undefined,
      });
    }
    pieces.push({ text: figureOf(token, reading), token });
    from = match.index + match[0].length;
  }
  if (from < template.length) {
    pieces.push({ text: template.slice(from), token: undefined });
  }
  return pieces;
};

/** The value of a dial, kept on a value that has a reading. */
export const clampDial = (lever: Dial, value: number): number =>
  Math.min(
    lever.min + lever.readings.length - 1,
    Math.max(
      lever.min,
      Number.isFinite(value) ? Math.round(value) : lever.start
    )
  );

export const readDial = (lever: Dial, value: number): Shown | undefined =>
  lever.readings[clampDial(lever, value) - lever.min];

/** What the picked option shows. Nothing while no option is picked. */
export const readChoice = (
  lever: Choice,
  picked: number | undefined
): Shown | undefined =>
  picked === undefined ? undefined : lever.options[picked]?.reading;

/** What the first rule that agrees with the switches shows. */
export const readSwitches = (
  lever: Switches,
  on: readonly boolean[]
): Shown => {
  const rule = lever.rules.find(
    (item) =>
      (item.on ?? []).every((at) => on[at] === true) &&
      (item.off ?? []).every((at) => on[at] !== true)
  );
  return rule === undefined ? lever.otherwise : rule.reading;
};

/** True when the learner got the reading that the lever asks them to find. */
export const reached = (lever: Lever, shown: Shown | undefined): boolean =>
  lever.kind !== "cut" &&
  lever.goal !== undefined &&
  shown === lever.goal.reading;

/** A reading as text: a number gets the unit of its lever. */
export const say = (shown: Shown, unit: string | undefined): string =>
  typeof shown === "number" ? `${NUMBER.format(shown)}${unit ?? ""}` : shown;

/** The sentence of a dial, in pieces, with the number to drag filled in. */
export const fillValue = (template: string, value: number): Piece[] =>
  fill(template, { rest: 0, share: 0, sum: 0, value });

/** Where the learner put a lever. */
export type LeverState =
  | { readonly kind: "cut"; readonly value: number }
  | { readonly kind: "dial"; readonly value: number }
  | { readonly kind: "choice"; readonly picked: number | undefined }
  | { readonly kind: "switches"; readonly on: readonly boolean[] };

/** Where a lever stands when its step opens. */
export const openState = (lever: Lever): LeverState => {
  switch (lever.kind) {
    case "cut":
    case "dial":
      return { kind: lever.kind, value: lever.start };
    case "choice":
      return { kind: "choice", picked: lever.start };
    case "switches":
      return { kind: "switches", on: lever.switches.map((item) => item.on) };
    default: {
      const unknown: never = lever;
      return unknown;
    }
  }
};

/** The change of the last step of a dragged lever that the value reached. */
const reachedScene = (scenes: Cut["scenes"], value: number): SceneChange[] => {
  const passed = (scenes ?? []).filter((item) => value >= item.from);
  const last = passed.at(-1);
  return last === undefined ? [] : [last];
};

/** How full the followed part is: a share of the largest reading. */
const levelOf = (lever: Cut | Dial, value: number): number => {
  if (lever.kind === "cut") {
    const cut = clampCut(lever, value);
    return (lever.bars[cut - 1] ?? 0) / Math.max(...lever.bars);
  }
  const at = clampDial(lever, value);
  const numbers = lever.readings.filter(
    (item): item is number => typeof item === "number"
  );
  const shown = readDial(lever, at);
  if (numbers.length === lever.readings.length && typeof shown === "number") {
    const most = Math.max(...numbers.map(Math.abs));
    return most === 0 ? 0 : Math.abs(shown) / most;
  }
  return (at - lever.min) / (lever.readings.length - 1);
};

/** The note of the followed part, with the numbers of the lever filled in. */
const noteOf = (lever: Cut | Dial, template: string, value: number): string =>
  fill(
    template,
    lever.kind === "cut"
      ? readLever(lever, value)
      : { rest: 0, share: 0, sum: 0, value: clampDial(lever, value) }
  )
    .map((piece) => piece.text)
    .join("");

const followed = (base: Scene, lever: Cut | Dial, value: number): Scene => {
  const { follow } = lever;
  if (follow === undefined) {
    return base;
  }
  const level = Math.min(1, Math.max(0, levelOf(lever, value)));
  return {
    ...base,
    nodes: base.nodes.map((node) =>
      node.id === follow.part
        ? {
            ...node,
            level,
            note:
              follow.note === undefined
                ? node.note
                : noteOf(lever, follow.note, value),
          }
        : node
    ),
  };
};

const switchedOn = (lever: Switches, on: readonly boolean[]): SceneChange[] => {
  const changes: SceneChange[] = lever.switches.flatMap((item, at) => {
    const change = on[at] === true ? item.scene : item.without;
    return change === undefined ? [] : [change];
  });
  const rule = lever.rules.find(
    (item) =>
      (item.on ?? []).every((at) => on[at] === true) &&
      (item.off ?? []).every((at) => on[at] !== true)
  );
  return rule?.scene === undefined ? changes : [...changes, rule.scene];
};

/**
 * The scene of a step with its lever where the learner put it. The step's
 * own scene is the figure with no change made; the lever only adds to it.
 */
export const leverScene = (
  base: Scene,
  lever: Lever,
  state: LeverState
): Scene => {
  if (lever.kind === "cut" && state.kind === "cut") {
    return followed(
      alter(base, ...reachedScene(lever.scenes, state.value)),
      lever,
      state.value
    );
  }
  if (lever.kind === "dial" && state.kind === "dial") {
    return followed(
      alter(base, ...reachedScene(lever.scenes, state.value)),
      lever,
      state.value
    );
  }
  if (lever.kind === "choice" && state.kind === "choice") {
    const option =
      state.picked === undefined ? undefined : lever.options[state.picked];
    return option?.scene === undefined ? base : alter(base, option.scene);
  }
  if (lever.kind === "switches" && state.kind === "switches") {
    return alter(base, ...switchedOn(lever, state.on));
  }
  return base;
};

/** Every change a lever can make, alone: for framing the figure. */
const changesOf = (lever: Lever): SceneChange[] => {
  switch (lever.kind) {
    case "cut":
    case "dial":
      return lever.scenes ?? [];
    case "choice":
      return lever.options.flatMap((option) =>
        option.scene === undefined ? [] : [option.scene]
      );
    case "switches":
      return [
        ...lever.switches.flatMap((item) => [item.scene, item.without]),
        ...lever.rules.map((item) => item.scene),
      ].filter((item) => item !== undefined);
    default: {
      const unknown: never = lever;
      return unknown;
    }
  }
};

/**
 * The scenes a step can show: its own, and one for each change its lever
 * can make. The figure frames them all, so a part a lever puts in fits.
 */
export const reachOf = (base: Scene, lever: Lever | undefined): Scene[] =>
  lever === undefined
    ? [base]
    : [base, ...changesOf(lever).map((item) => alter(base, item))];
