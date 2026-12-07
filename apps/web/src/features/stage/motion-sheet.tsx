import type { Block, NodePart, Tone } from "@factories/scene/model";
import { Button } from "@factories/ui/components/button";
import { Label } from "@factories/ui/components/label";
import { Slider } from "@factories/ui/components/slider";
import { Switch } from "@factories/ui/components/switch";
import {
  ToggleGroup,
  ToggleGroupItem,
} from "@factories/ui/components/toggle-group";
import { cn } from "@factories/ui/lib/utils";
import { Link } from "@tanstack/react-router";
import { useCallback, useEffect, useId, useState } from "react";
import { Plate } from "react-isokit";
import { BLOCK_NAMES, DECIDER_NAMES, SIGN_NAMES } from "./blocks";
import { boundsOf, PartBody } from "./parts";

/**
 * The motion sheet: a page to debug the motion of the blocks. Every block
 * is drawn large. On a beat each block works, as when work reaches it in a
 * figure, so its own motion plays. A press on a block plays it once more.
 * The controls set the state colour, the beat and the level of the blocks
 * that fill up.
 */

/** How often the blocks work when the loop is on. */
const BEAT_MS = 1800;
/** How long a block works: as long as a pulse keeps a part working. */
const WORK_MS = 1000;
/** How long the level takes to fill and empty when it sweeps. */
const SWEEP_MS = 4000;

const STATES = {
  alarm: { className: "alarm", tone: "red" },
  live: { className: "live", tone: "neutral" },
  rest: { className: "", tone: "neutral" },
} as const satisfies Record<string, { className: string; tone: Tone }>;

type State = keyof typeof STATES;

const isState = (value: string | undefined): value is State =>
  value !== undefined && value in STATES;

/**
 * What the sheet draws: every block, then every tool with the sign of the
 * object it acts on, then the verdict station with each one who can decide.
 */
const ENTRIES: readonly {
  readonly block: Block;
  readonly kind: string;
  readonly name: string;
}[] = [
  ...BLOCK_NAMES.map((block) => ({ block, kind: block, name: block })),
  ...SIGN_NAMES.map((block) => ({
    block,
    kind: "tool",
    name: `tool · ${block}`,
  })),
  ...DECIDER_NAMES.map((block) => ({
    block,
    kind: "judge",
    name: `verdict · ${block}`,
  })),
];

const sample = (
  { block, kind }: { readonly block: Block; readonly kind: string },
  tone: Tone,
  level: number
): NodePart => ({
  at: { x: 0, y: 0 },
  block,
  glyph: "",
  highlight: false,
  id: block,
  kind,
  label: block,
  level,
  note: "",
  shape: "box",
  tone,
  type: "node",
});

/** A count that goes up on every beat while the loop is on. */
const useBeat = (on: boolean): number => {
  const [beat, setBeat] = useState(0);
  useEffect(() => {
    if (!on) {
      return;
    }
    setBeat((before) => before + 1);
    const timer = window.setInterval(
      () => setBeat((before) => before + 1),
      BEAT_MS
    );
    return () => window.clearInterval(timer);
  }, [on]);
  return beat;
};

/** A level from 0 to 1 and back, over and over, while the sweep is on. */
const useSweep = (on: boolean, fixed: number): number => {
  const [level, setLevel] = useState(fixed);
  useEffect(() => {
    if (!on) {
      setLevel(fixed);
      return;
    }
    let request = 0;
    const tick = (now: number) => {
      const phase = (now % SWEEP_MS) / SWEEP_MS;
      setLevel(1 - Math.abs(1 - phase * 2));
      request = requestAnimationFrame(tick);
    };
    request = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(request);
  }, [on, fixed]);
  return level;
};

/**
 * Whether a block works now. It works for a while after each beat and
 * after each press. A new start takes the class off for one frame, so the
 * motion plays again from its start.
 */
const useWork = (beat: number) => {
  const [working, setWorking] = useState(false);
  const [start, setStart] = useState(0);
  const press = useCallback(() => setStart((before) => before + 1), []);
  useEffect(() => {
    if (beat === 0 && start === 0) {
      return;
    }
    setWorking(false);
    const request = requestAnimationFrame(() => setWorking(true));
    const timer = window.setTimeout(() => setWorking(false), WORK_MS);
    return () => {
      cancelAnimationFrame(request);
      window.clearTimeout(timer);
    };
  }, [beat, start]);
  return { press, working };
};

function MotionCard({
  beat,
  entry,
  level,
  state,
}: {
  readonly beat: number;
  readonly entry: (typeof ENTRIES)[number];
  readonly level: number;
  readonly state: State;
}) {
  const { press, working } = useWork(beat);
  const { className, tone } = STATES[state];
  const node = sample(entry, tone, level);
  const block = entry.name;
  return (
    <li className="border-border grid gap-2 border-t pt-3">
      <div className="flex items-baseline justify-between gap-2">
        <p className="font-mono text-xs tracking-widest uppercase">{block}</p>
        <p
          className={cn(
            "font-mono text-[11px] uppercase",
            working ? "text-signal" : "text-muted-foreground"
          )}
        >
          {working ? "works" : "rests"}
        </p>
      </div>
      <button
        aria-label={`Play the motion of the ${block} block`}
        className="cursor-pointer"
        onClick={press}
        type="button"
      >
        <Plate
          aspect={1.1}
          credit={false}
          fit={boundsOf(node)}
          label={`The ${block} block.`}
          pad={0.12}
          role="img"
        >
          <g className={cn("fig-part", className, working && "hit calls")}>
            <PartBody node={node} />
          </g>
        </Plate>
      </button>
    </li>
  );
}

function SwitchField({
  checked,
  label,
  onChange,
}: {
  readonly checked: boolean;
  readonly label: string;
  readonly onChange: (next: boolean) => void;
}) {
  const id = useId();
  return (
    <div className="flex items-center gap-2">
      <Switch
        checked={checked}
        className="data-checked:bg-signal"
        id={id}
        onCheckedChange={onChange}
      />
      <Label htmlFor={id}>{label}</Label>
    </div>
  );
}

export function MotionSheet() {
  const [state, setState] = useState<State>("rest");
  const [loop, setLoop] = useState(true);
  const [sweep, setSweep] = useState(true);
  const [fixed, setFixed] = useState(0.6);
  const [once, setOnce] = useState(0);
  const beat = useBeat(loop) + once;
  const level = useSweep(sweep, fixed);
  const pickState = useCallback((next: readonly string[]) => {
    const [value] = next;
    if (isState(value)) {
      setState(value);
    }
  }, []);
  const pickLevel = useCallback((next: number | readonly number[]) => {
    const value = typeof next === "number" ? next : next[0];
    if (value !== undefined) {
      setFixed(value / 100);
    }
  }, []);
  const playAll = useCallback(() => setOnce((before) => before + 1), []);
  return (
    <div className="mx-auto grid w-full max-w-[1440px] gap-8 px-6 py-10 md:px-12">
      <header className="grid gap-2">
        <p className="text-signal font-mono text-xs tracking-widest uppercase">
          The kit · debug
        </p>
        <h1 className="text-4xl font-bold tracking-tight">Motion</h1>
        <p className="text-muted-foreground max-w-prose">
          Every block, working on a beat as it does when work reaches it in a
          figure. Press a block to play its motion once more. A browser that
          asks for less motion shows none of it.{" "}
          <Link className="text-signal underline" to="/kit">
            Back to the kit
          </Link>
          .
        </p>
      </header>
      <div className="border-border bg-background sticky top-0 z-10 flex flex-wrap items-center gap-x-8 gap-y-4 border-y py-4">
        <ToggleGroup
          aria-label="State colour"
          onValueChange={pickState}
          spacing={0}
          value={[state]}
          variant="outline"
        >
          <ToggleGroupItem value="rest">At rest</ToggleGroupItem>
          <ToggleGroupItem value="live">Live</ToggleGroupItem>
          <ToggleGroupItem value="alarm">Alarm</ToggleGroupItem>
        </ToggleGroup>
        <SwitchField checked={loop} label="Work on a beat" onChange={setLoop} />
        <Button onClick={playAll} variant="outline">
          Play all once
        </Button>
        <SwitchField
          checked={sweep}
          label="Sweep the level"
          onChange={setSweep}
        />
        <div className="flex min-w-56 items-center gap-3">
          <span className="text-muted-foreground font-mono text-xs uppercase">
            Level
          </span>
          <Slider
            aria-label="Level of the tray and the queue, in percent"
            className="flex-1"
            disabled={sweep}
            max={100}
            min={0}
            onValueChange={pickLevel}
            value={[Math.round(level * 100)]}
          />
          <span className="w-10 font-mono text-xs">
            {Math.round(level * 100)}%
          </span>
        </div>
      </div>
      <ul className="grid grid-cols-2 gap-x-6 gap-y-8 md:grid-cols-3 xl:grid-cols-4">
        {ENTRIES.map((entry) => (
          <MotionCard
            beat={beat}
            entry={entry}
            key={entry.name}
            level={level}
            state={state}
          />
        ))}
      </ul>
    </div>
  );
}
