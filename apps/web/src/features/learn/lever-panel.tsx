import type {
  Choice,
  Cut,
  Dial,
  Lever,
  LeverReading,
  Switches,
} from "@factories/curriculum/schema";
import { Label } from "@factories/ui/components/label";
import {
  RadioGroup,
  RadioGroupItem,
} from "@factories/ui/components/radio-group";
import { Slider } from "@factories/ui/components/slider";
import { Switch } from "@factories/ui/components/switch";
import { cn } from "@factories/ui/lib/utils";
import { Check } from "lucide-react";
import type { ReactNode } from "react";
import { useCallback, useEffect, useId, useState } from "react";
import type { LeverState, Piece } from "./lever";
import {
  clampCut,
  clampDial,
  fill,
  fillValue,
  reached,
  readChoice,
  readDial,
  readLever,
  readSwitches,
  say,
} from "./lever";
import { LABEL, PROMPT } from "./words";

type Move = (state: LeverState) => void;

/** What the learner does with each kind of lever. */
const HINT: Readonly<Record<Lever["kind"], string>> = {
  choice: "Pick one",
  cut: "Drag the handle",
  dial: "Drag the handle",
  switches: "Flip a switch",
};

/** A sentence of the lever, with the numbers that follow the drag in blue. */
function Sentence({ pieces }: { readonly pieces: readonly Piece[] }) {
  return pieces.map((piece, index) =>
    piece.token === undefined ? (
      piece.text
    ) : (
      <strong
        className="text-signal font-mono font-bold tabular-nums"
        // biome-ignore lint/suspicious/noArrayIndexKey: a piece is only its place
        key={index}
      >
        {piece.text}
      </strong>
    )
  );
}

/** What the lever leads to: the name of the reading, and the reading in blue. */
function Outcome({
  lever,
  shown,
}: {
  readonly lever: Choice | Dial | Switches;
  readonly shown: LeverReading | undefined;
}) {
  const unit = lever.kind === "dial" ? lever.unit : undefined;
  const found = reached(lever, shown);
  return (
    <div aria-live="polite" className="grid gap-3 border-t pt-4">
      <p className="text-pretty">
        {lever.outcome}:{" "}
        <strong className="text-signal font-bold">
          {shown === undefined ? "—" : say(shown, unit)}
        </strong>
      </p>
      {found && lever.goal !== undefined ? (
        <p className="flex gap-2 font-medium text-pretty">
          <Check
            aria-hidden="true"
            className="text-signal mt-1 size-4 flex-none"
          />
          <span>{lever.goal.found}</span>
        </p>
      ) : null}
    </div>
  );
}

const barClass = (index: number, cut: number): string => {
  if (index === cut - 1) {
    return "bg-signal";
  }
  return index < cut ? "bg-foreground" : "border-foreground/50 border";
};

const first = (next: number | readonly number[]): number | undefined =>
  typeof next === "number" ? next : next[0];

/**
 * A row of bars cut in two. The bars before the cut stand solid, the bars
 * after it hollow, and the sentence under them says what the cut leads to.
 */
function CutControl({
  lever,
  onMove,
}: {
  readonly lever: Cut;
  readonly onMove: Move;
}) {
  const [value, setValue] = useState(lever.start);
  const change = useCallback(
    (next: number | readonly number[]) => {
      const cut = clampCut(lever, first(next) ?? lever.start);
      setValue(cut);
      onMove({ kind: "cut", value: cut });
    },
    [lever, onMove]
  );
  const reading = readLever(lever, value);
  const tallest = Math.max(...lever.bars);
  const last = lever.bars.length;
  return (
    <>
      <p className={PROMPT}>
        <Sentence pieces={fill(lever.prompt, reading)} />
      </p>
      <figure className="not-typeset grid gap-2">
        <div aria-hidden="true" className="flex h-24 items-end gap-[3px]">
          {lever.bars.map((bar, index) => (
            <span
              className={cn(
                "min-w-0 flex-1 transition-colors",
                barClass(index, reading.value)
              )}
              // biome-ignore lint/suspicious/noArrayIndexKey: a bar is only its place
              key={index}
              style={{ height: `${(bar / tallest) * 100}%` }}
            />
          ))}
        </div>
        <Slider
          aria-label={`${lever.unit}, from 1 to ${last}`}
          max={last}
          min={1}
          onValueChange={change}
          value={[reading.value]}
        />
        <figcaption className="text-muted-foreground flex justify-between gap-4 font-mono text-[11px] uppercase">
          <span>{lever.unit} 1</span>
          <span className="text-foreground font-bold">{lever.label}</span>
          <span>
            {lever.unit} {last}
          </span>
        </figcaption>
      </figure>
      <p aria-live="polite" className="border-t pt-4 text-pretty">
        <Sentence pieces={fill(lever.outcome, reading)} />
      </p>
    </>
  );
}

/** One number to drag, and what that number leads to. */
function DialControl({
  lever,
  onMove,
}: {
  readonly lever: Dial;
  readonly onMove: Move;
}) {
  const [value, setValue] = useState(lever.start);
  const change = useCallback(
    (next: number | readonly number[]) => {
      const at = clampDial(lever, first(next) ?? lever.start);
      setValue(at);
      onMove({ kind: "dial", value: at });
    },
    [lever, onMove]
  );
  const at = clampDial(lever, value);
  const last = lever.min + lever.readings.length - 1;
  return (
    <>
      <p className={PROMPT}>
        <Sentence pieces={fillValue(lever.prompt, at)} />
      </p>
      <div className="grid gap-2">
        <Slider
          aria-label={`From ${lever.min} to ${last}`}
          max={last}
          min={lever.min}
          onValueChange={change}
          value={[at]}
        />
        <p
          aria-hidden="true"
          className="text-muted-foreground flex justify-between font-mono text-[11px]"
        >
          <span>{lever.min}</span>
          <span>{last}</span>
        </p>
      </div>
      <Outcome lever={lever} shown={readDial(lever, at)} />
    </>
  );
}

/**
 * One option of a choice: a full-width row, so a long label wraps inside its
 * own row. Every row reads as live; the picked row takes the signal colour.
 */
function ChoiceLine({
  index,
  label,
}: {
  readonly index: number;
  readonly label: string;
}) {
  return (
    // biome-ignore lint/a11y/noLabelWithoutControl: the radio is inside the label
    <label className="border-border hover:border-foreground/60 hover:bg-muted/50 has-data-checked:border-signal has-data-checked:bg-signal/10 has-focus-visible:ring-ring/50 flex min-w-0 cursor-pointer items-center gap-3 border px-3 py-2.5 transition-colors has-focus-visible:ring-3">
      <RadioGroupItem
        className="data-checked:border-signal data-checked:bg-signal"
        value={index}
      />
      <span className="min-w-0 flex-1 text-sm leading-snug font-medium text-pretty">
        {label}
      </span>
    </label>
  );
}

/** A few options, of which the learner picks one. */
function ChoiceControl({
  lever,
  onMove,
  onSpot,
}: {
  readonly lever: Choice;
  readonly onMove: Move;
  readonly onSpot: (parts: readonly string[] | undefined) => void;
}) {
  const [picked, setPicked] = useState(lever.start);
  const change = useCallback(
    (next: unknown) => {
      const at = typeof next === "number" ? next : undefined;
      setPicked(at);
      onMove({ kind: "choice", picked: at });
    },
    [onMove]
  );
  const spot = picked === undefined ? undefined : lever.options[picked]?.spot;
  useEffect(() => {
    onSpot(spot);
    return () => onSpot(undefined);
  }, [onSpot, spot]);
  return (
    <>
      <p className={PROMPT}>{lever.prompt}</p>
      <RadioGroup
        aria-label={lever.prompt}
        className="gap-2"
        onValueChange={change}
        value={picked ?? null}
      >
        {lever.options.map((option, index) => (
          <ChoiceLine index={index} key={option.label} label={option.label} />
        ))}
      </RadioGroup>
      <Outcome lever={lever} shown={readChoice(lever, picked)} />
    </>
  );
}

function SwitchLine({
  index,
  label,
  on,
  onFlip,
}: {
  readonly index: number;
  readonly label: string;
  readonly on: boolean;
  readonly onFlip: (index: number, on: boolean) => void;
}) {
  const id = useId();
  const flip = useCallback(
    (next: boolean) => onFlip(index, next),
    [index, onFlip]
  );
  return (
    <div
      className={cn(
        "flex min-w-0 items-center gap-3 border px-3 py-2.5 transition-colors",
        on ? "border-foreground" : "bg-muted text-muted-foreground"
      )}
    >
      <Switch
        checked={on}
        className="data-checked:bg-signal"
        id={id}
        onCheckedChange={flip}
      />
      <Label className="min-w-0 flex-1 leading-snug" htmlFor={id}>
        {label}
      </Label>
    </div>
  );
}

/** A list of switches, one on each line, and what their positions lead to together. */
function SwitchesControl({
  lever,
  onMove,
}: {
  readonly lever: Switches;
  readonly onMove: Move;
}) {
  const [on, setOn] = useState(() => lever.switches.map((item) => item.on));
  const flip = useCallback(
    (index: number, next: boolean) => {
      const flipped = on.map((value, at) => (at === index ? next : value));
      setOn(flipped);
      onMove({ kind: "switches", on: flipped });
    },
    [on, onMove]
  );
  return (
    <>
      <p className={PROMPT}>{lever.prompt}</p>
      <div className="grid gap-2">
        {lever.switches.map((item, index) => (
          <SwitchLine
            index={index}
            key={item.label}
            label={item.label}
            on={on[index] === true}
            onFlip={flip}
          />
        ))}
      </div>
      <Outcome lever={lever} shown={readSwitches(lever, on)} />
    </>
  );
}

const control = (
  lever: Lever,
  onMove: Move,
  onSpot: (parts: readonly string[] | undefined) => void
): ReactNode => {
  switch (lever.kind) {
    case "cut":
      return <CutControl lever={lever} onMove={onMove} />;
    case "dial":
      return <DialControl lever={lever} onMove={onMove} />;
    case "choice":
      return <ChoiceControl lever={lever} onMove={onMove} onSpot={onSpot} />;
    case "switches":
      return <SwitchesControl lever={lever} onMove={onMove} />;
    default: {
      const unknown: never = lever;
      return unknown;
    }
  }
};

/**
 * The lever of a step: the one framed part of the lesson screen, because it
 * is the one part the learner works. It says what to find out, holds the
 * control, and shows what the control leads to.
 */
export function LeverPanel({
  lever,
  onMove,
  onSpot,
}: {
  readonly lever: Lever;
  /** Tells the figure where the learner put the lever, so it can follow. */
  readonly onMove: Move;
  /** Puts parts of the figure in the spot; a choice does this for its options. */
  readonly onSpot: (parts: readonly string[] | undefined) => void;
}) {
  return (
    <section
      aria-label="Try it"
      className="border-foreground grid gap-4 border p-5"
      data-lever=""
    >
      <div className="flex items-baseline justify-between gap-4">
        <h2 className={LABEL}>Try it</h2>
        <p className="text-muted-foreground text-sm">{HINT[lever.kind]}</p>
      </div>
      {lever.task === undefined ? null : (
        <p className="text-pretty">{lever.task}</p>
      )}
      {control(lever, onMove, onSpot)}
    </section>
  );
}
