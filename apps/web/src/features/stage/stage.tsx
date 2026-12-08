import type { Frame, FrameNode, FramePacket } from "@factories/scene/frame";
import { frame, still } from "@factories/scene/frame";
import type { NodePart, Scene } from "@factories/scene/model";
import { plan } from "@factories/scene/plan";
import {
  Item,
  ItemContent,
  ItemDescription,
  ItemMedia,
  ItemTitle,
} from "@factories/ui/components/item";
import { cn } from "@factories/ui/lib/utils";
import { MousePointer2 } from "lucide-react";
import type { FocusEvent, ReactNode } from "react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { Box3, Vec3 } from "react-isokit";
import { Box, corners, hull, Plate, Press, path, project } from "react-isokit";
import type { Arrival } from "./fill";
import { fillAt, HELD_FILL } from "./fill";
import { boundsOf, CELL, crownOf, heightOf, PartBody } from "./parts";
import type { Run } from "./runs";
import { along, headOf, runOf, twoWayOf } from "./runs";
import type { Touch, Turn, Verdict } from "./turns";
import { isRed, turnsOf, verdictsOf, visitsOf } from "./turns";

/** How long one step takes to change into the next. */
const DURATION_MS = 700;
/**
 * The flow: a block runs along each link in turn, this far apart. The step
 * is longer than the run, so the block rests at a part before the next
 * link starts and only one thing moves at a time.
 */
const STEP_MS = 1150;
/** How long a block takes to run along one link. */
const PULSE_MS = 900;
/**
 * A part that a pulse reaches works for this share of a pulse: its screen
 * types, its lamps flash, its star turns. It does not move.
 */
const HIT_FROM = 0.85;
const HIT_TO = 1.9;
/** A part that sends work works too, for this share of a pulse. */
const SEND_TO = 0.35;
/** A block hops this high on its way along a link. */
const HOP = 7;
/** The share of a run in which a block fades in. */
const FADE_IN = 0.08;
/** At the end of a loop the contexts drain in this time. */
const DRAIN_MS = 450;
/** A part the reader points at lifts this far, as on the home page. */
const FOCUS_LIFT = 12;
/** The share of the frame left free around the drawing. */
const PAD = 0.12;
/** How far the name of a link stands off its line. */
const LINK_ASIDE = 14;
const LINK_BELOW = 20;
/** How far above its line the name of an upper two-way link stands. */
const LINK_ABOVE = 15;
/** Room above a part for its name and note. */
const HEADROOM = 54;
const PACKET = 20;
const PACKET_HEIGHT = 6;
const NAME_RISE = 25;
const NOTE_RISE = 9;
const MARK_RADIUS = 11;
/** How far the centre of a mark sits above the baseline of the name. */
const MARK_LIFT = 30;
/** The width of one letter of a tag: the mono face is a wide one. */
const TAG_CHAR = 8.4;
/** The room in a tag on each side of its text. */
const TAG_PAD = 10;

/** What each kind of part is, for the caption when a reader points at it. */
const KIND_TEXT: Readonly<Record<string, string>> = {
  agent: "a model and the harness that runs it on a task",
  app: "a program a person uses that calls a model",
  check: "code that passes or fails work, the same way every time",
  decider:
    "a model that only picks: one answer from a list, with a probability",
  guardrail: "a rule the harness applies before an action",
  harness: "the program that runs a model in a loop, with tools and guardrails",
  human: "a person",
  instructions: "advice the model reads: it stops nothing",
  judge: "a model that passes or fails work: it can be wrong",
  machine: "a computer that work runs on",
  model: "a language model: text in, text out",
  queue: "work that waits",
  repository: "stored code or stored state",
  sandbox: "a closed place where an agent may act",
  script: "plain code: it runs the same way every time",
  setting: "a value the sender gives with a call",
  station: "a fixed step of the line: plain code, no model call",
  system: "a system outside the factory",
  tool: "an action an agent can call",
  window: "everything the model reads in one call",
};

const centre = (node: NodePart): Vec3 => [
  node.at.x * CELL,
  node.at.y * CELL,
  0,
];

/** Every box and point a figure must keep in view, over all its scenes. */
export const fitOf = (scenes: readonly Scene[]): (Box3 | Vec3)[] =>
  scenes.flatMap((scene) =>
    scene.nodes.flatMap((node) => [
      ...boundsOf(node),
      [
        node.at.x * CELL,
        node.at.y * CELL,
        heightOf(node) + HEADROOM,
      ] satisfies Vec3,
    ])
  );

/** How long the flow of a scene takes: one pulse per link that has a turn. */
const flowOf = (links: number): number =>
  links === 0 ? 0 : (links - 1) * STEP_MS + PULSE_MS;

export const flowLength = (scene: Scene): number => flowOf(turnsOf(scene).size);

/** The pause after the last part bobs, before the flow starts again. */
const REST_MS = 1200;

/** How long one loop of the flow takes, with the pause after it. */
const loopOf = (flow: number): number =>
  flow + PULSE_MS * (HIT_TO - 1) + REST_MS;

/**
 * Where the pulse of a link is at a moment of the flow: below 0 it has not
 * left, from 0 to 1 it runs, above 1 it has arrived.
 */
const pulseAt = (index: number, elapsed: number): number =>
  (elapsed - index * STEP_MS) / PULSE_MS;

/**
 * The pulse of a link now: that of its last turn that started, or of its
 * first turn before any started. `label` is the name the flow gives the
 * work of that turn.
 */
const pulseOf = (
  turns: readonly Turn[],
  elapsed: number
): {
  readonly label: string;
  readonly pulse: number;
  readonly turn: Turn | undefined;
} => {
  const started = turns.findLastIndex((each) => pulseAt(each.at, elapsed) >= 0);
  const turn = turns[Math.max(0, started)];
  return turn === undefined
    ? { label: "", pulse: -1, turn }
    : { label: turn.label, pulse: pulseAt(turn.at, elapsed), turn };
};

const ease = (t: number): number =>
  t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2;

/**
 * Whether the highlight of a part shows now. A blue highlight says "look
 * here", so it shows only while work is at the part: from the moment work
 * arrives or leaves until that work has gone on. A red highlight is a
 * result, so it shows from the first touch and stays for the rest of the
 * loop: a part does not show its result before the work that causes it. When
 * the flow names a red message at the part, that message is the cause, so
 * the red shows from there and not from the mail that came in before it. A
 * part the flow never touches always shows its highlight, and so does every
 * part without a flow.
 */
const isLit = (
  node: NodePart,
  visits: readonly Touch[] | undefined,
  flow: number | undefined
): boolean => {
  const first = visits?.[0];
  if (flow === undefined || visits === undefined || first === undefined) {
    return true;
  }
  if (node.tone === "red") {
    const cause = visits.find((visit) => visit.red) ?? first;
    return pulseAt(cause.at, flow) >= (cause.arrives ? HIT_FROM : 0);
  }
  return visits.some((visit) => {
    const pulse = pulseAt(visit.at, flow);
    return visit.arrives
      ? pulse >= HIT_FROM && pulse < HIT_TO
      : pulse >= 0 && pulse < 1;
  });
};

/** A node of the frame, as the stage shows it. */
type Shown = FrameNode & { readonly apart?: boolean };

/**
 * The parts whose settings change now: those that a message from a setting
 * part reaches. A model moves its slider and its knob for this only, not
 * each time it works.
 */
const setsOf = (
  current: Frame,
  flow: number | undefined
): ReadonlySet<string> => {
  const settings = new Set(
    current.nodes
      .filter((node) => node.kind === "setting")
      .map((node) => node.id)
  );
  const turns = turnsOf(current);
  return new Set(
    current.links
      .filter(
        (link) =>
          settings.has(link.from) &&
          pulseState(turns.byLink.get(link.id), flow).hit
      )
      .map((link) => link.to)
  );
};

/** The failed form of each verdict station, kept so the part draws once. */
const FAILED = new WeakMap<Shown, Shown>();

/**
 * A verdict station whose last outcome is negative: red, with a cross on
 * its card. In a flow it fails when that outcome leaves it, and it recovers
 * when a later outcome passes. Without a flow it shows the failure at once.
 */
const failed = (
  node: Shown,
  verdicts: readonly Verdict[] | undefined,
  flow: number | undefined
): Shown => {
  const last =
    flow === undefined
      ? verdicts?.find((each) => each.red)
      : verdicts?.findLast((each) => pulseAt(each.at, flow) >= 0);
  if (last?.red !== true) {
    return node;
  }
  const known = FAILED.get(node);
  if (known !== undefined) {
    return known;
  }
  const red: Shown = { ...node, highlight: true, tone: "red" };
  FAILED.set(node, red);
  return red;
};

const classOf = (node: NodePart, lit: boolean): string => {
  if (node.highlight && lit) {
    return node.tone === "red" ? "alarm" : "live";
  }
  return "";
};

/** What a reader does with a part: point at it or leave it. */
interface Pointing {
  /** The part the reader points at, if it is in this scene. */
  readonly focus: string | undefined;
  readonly onFocus: (id: string | undefined) => void;
  /** The pointer left this part; the focus goes, unless it is on another. */
  readonly onLeave: (id: string) => void;
  /** The parts the page asks the reader to look at, when none is in focus. */
  readonly spot: ReadonlySet<string>;
}

/**
 * Whether a part steps forward or back: for the part the reader points at,
 * or else for the parts the page puts in the spot.
 */
const focusClass = (id: string, pointing: Pointing): string => {
  const { focus, spot } = pointing;
  if (focus !== undefined) {
    return focus === id ? "live" : "dim";
  }
  if (spot.size === 0) {
    return "";
  }
  return spot.has(id) ? "live" : "dim";
};

/**
 * How a link stands while the reader points at a part: forward with the
 * part if it joins it, back if it does not, level when no part is in focus.
 */
type Standing = "back" | "forward" | "level";

const standingOf = (
  link: Frame["links"][number],
  focus: string | undefined
): Standing => {
  if (focus === undefined) {
    return "level";
  }
  return link.from === focus || link.to === focus ? "forward" : "back";
};

const liftOf = (standing: Standing): string =>
  `translate(0 ${standing === "forward" ? -FOCUS_LIFT : 0})`;

/**
 * What stands on a link: its name, the work at rest on it, the block that
 * runs along it. It lifts and steps back with its link, as on the home page.
 */
function Raised({
  children,
  standing,
}: {
  readonly children: ReactNode;
  readonly standing: Standing;
}) {
  return (
    <g
      className={cn("fig-raise", standing === "back" && "dim")}
      transform={liftOf(standing)}
    >
      {children}
    </g>
  );
}

/**
 * Where a part takes the pointer: its outline at rest. It never moves, so a
 * lifted part cannot slide out from under the pointer.
 */
const hitAreaOf = (node: NodePart): string => {
  const points = hull(
    boundsOf(node).flatMap((bound) =>
      corners(bound).map(([x, y, z]) => project(x, y, z))
    )
  );
  return `M${points.map(([x, y]) => `${x} ${y}`).join("L")}Z`;
};

function Solid({
  calls,
  hit,
  lit,
  node,
  pointing,
  sets,
}: {
  /** Whether a setting part sets the settings of the part now. */
  readonly sets: boolean;
  /** Whether the part sends a request to a tool now. */
  readonly calls: boolean;
  readonly hit: boolean;
  /** Whether the highlight of the part shows now. */
  readonly lit: boolean;
  readonly node: Shown;
  readonly pointing: Pointing;
}) {
  const { focus, onFocus, onLeave } = pointing;
  const enter = useCallback(() => onFocus(node.id), [node.id, onFocus]);
  const leave = useCallback(() => onLeave(node.id), [node.id, onLeave]);
  const area = useMemo(() => hitAreaOf(node), [node]);
  const blur = useCallback(
    (_event: FocusEvent<SVGGElement>) => onFocus(undefined),
    [onFocus]
  );
  const lift = focus === node.id ? FOCUS_LIFT : 0;
  return (
    <Press
      className="fig-press"
      label={`${node.label}: show what it is`}
      onBlur={blur}
      onFocus={enter}
      onPointerEnter={enter}
      onPointerLeave={leave}
      onPress={enter}
      sound={false}
    >
      <path className="fig-hit-area" d={area} />
      <g
        className={cn(
          "fig-part",
          classOf(node, lit),
          focusClass(node.id, pointing),
          hit && "hit",
          calls && "calls",
          sets && "sets"
        )}
        opacity={node.opacity}
        transform={`translate(0 ${-lift})`}
      >
        <PartBody node={node} />
      </g>
    </Press>
  );
}

function Caption({
  lit,
  node,
  mark,
  pointing,
}: {
  readonly lit: boolean;
  readonly node: Shown;
  readonly mark: number;
  readonly pointing: Pointing;
}) {
  const { focus } = pointing;
  const [x] = project(node.at.x * CELL, node.at.y * CELL, 0);
  const y = crownOf(node);
  const nameY = y - (node.note === "" ? NOTE_RISE : NAME_RISE);
  return (
    <g
      className={cn(
        "fig-caption",
        classOf(node, lit),
        focusClass(node.id, pointing)
      )}
      opacity={node.opacity}
      transform={`translate(0 ${focus === node.id ? -FOCUS_LIFT : 0})`}
    >
      <text className="fig-name" textAnchor="middle" x={x} y={nameY}>
        {node.label}
      </text>
      {node.note === "" ? null : (
        <text className="fig-note" textAnchor="middle" x={x} y={y - NOTE_RISE}>
          {node.note}
        </text>
      )}
      {mark > 0 ? (
        <g>
          <circle
            className="fig-mark"
            cx={x}
            cy={nameY - MARK_LIFT}
            r={MARK_RADIUS}
          />
          <text
            className="fig-mark-text"
            dominantBaseline="central"
            textAnchor="middle"
            x={x}
            y={nameY - MARK_LIFT}
          >
            {mark}
          </text>
        </g>
      ) : null}
    </g>
  );
}

/**
 * The work on its way. While the flow plays, one block runs the whole
 * length of each link in turn, so a reader sees the work pass through every
 * part and not only where it rests.
 */
function Carrier({
  alarm,
  label,
  pulse,
  run,
}: {
  readonly alarm: boolean;
  /** What the work is on this link: the tag changes from link to link. */
  readonly label: string;
  readonly pulse: number;
  readonly run: Run;
}) {
  const t = Math.min(1, pulse);
  const [px, py] = along(run, ease(t));
  const hop = Math.sin(Math.PI * t) * HOP;
  const opacity =
    pulse > 1
      ? 1 - (pulse - 1) / (STEP_MS / PULSE_MS - 1)
      : Math.min(1, pulse / FADE_IN);
  return (
    <g opacity={Math.max(0, opacity)}>
      <Work alarm={alarm} x={px} y={py} z={hop} />
      <Tag alarm={alarm} label={label} x={px} y={py} z={hop} />
    </g>
  );
}

/** A piece of work: a small tile, in the live colour or the alarm colour. */
function Work({
  alarm,
  x,
  y,
  z = 0,
}: {
  readonly alarm: boolean;
  readonly x: number;
  readonly y: number;
  readonly z?: number;
}) {
  return (
    <g className={alarm ? "alarm" : "live"}>
      <Box
        d={PACKET}
        h={PACKET_HEIGHT}
        top={
          <path
            className="ik-line"
            d={`M4 5h${PACKET - 8}M4 9h${PACKET - 12}`}
          />
        }
        w={PACKET}
        x={x - PACKET / 2}
        y={y - PACKET / 2}
        z={z}
      />
    </g>
  );
}

/** The tag of a block: what the work is at this moment. */
function Tag({
  alarm,
  label,
  x,
  y,
  z = 0,
}: {
  readonly alarm: boolean;
  readonly label: string;
  readonly x: number;
  readonly y: number;
  readonly z?: number;
}) {
  if (label === "") {
    return null;
  }
  const [lx, ly] = project(x, y, PACKET_HEIGHT + z);
  return (
    <g className={alarm ? "alarm" : ""}>
      <rect
        className="fig-tag"
        height={19}
        width={label.length * TAG_CHAR + TAG_PAD * 2}
        x={lx + 14}
        y={ly - 17}
      />
      <text className="fig-tag-text" x={lx + 14 + TAG_PAD} y={ly - 4}>
        {label}
      </text>
    </g>
  );
}

/**
 * A piece of work at rest on a link, with its tag. Drawn only when the flow
 * does not play: while it plays, the block on the link is the work, so the
 * reader sees one piece and not two.
 */
function Packet({
  packet,
  run,
}: {
  readonly packet: FramePacket;
  readonly run: Run;
}) {
  const [px, py] = along(run, packet.at);
  const alarm = packet.tone === "red";
  return (
    <g opacity={packet.opacity}>
      <Work alarm={alarm} x={px} y={py} />
      <Tag alarm={alarm} label={packet.label} x={px} y={py} />
    </g>
  );
}

/** Whether a run is the upper one of a two-way pair, as the reader sees it. */
const isUpperLane = (run: Run): boolean => {
  if (run.side === undefined) {
    return false;
  }
  const middle = along(run, 1 / 2);
  const [, y] = project(...middle);
  const [, sideY] = project(
    middle[0] + run.side[0],
    middle[1] + run.side[1],
    0
  );
  return sideY < y;
};

/**
 * The name of a link. It stands under the line, on the side where the line
 * climbs away from it, so the two never cross. The upper link of a two-way
 * pair has its name centred above the line instead, so the two names stay
 * apart.
 */
function LinkName({
  label,
  opacity,
  run,
}: {
  readonly label: string;
  readonly opacity: number;
  readonly run: Run;
}) {
  const [ax, ay] = project(...run.from);
  const [bx, by] = project(...run.to);
  const falls = (bx - ax) * (by - ay) > 0;
  if (isUpperLane(run)) {
    return (
      <text
        className="fig-link"
        opacity={opacity}
        textAnchor="middle"
        x={(ax + bx) / 2}
        y={(ay + by) / 2 - LINK_ABOVE}
      >
        {label}
      </text>
    );
  }
  return (
    <text
      className="fig-link"
      opacity={opacity}
      textAnchor={falls ? "end" : "start"}
      x={(ax + bx) / 2 + (falls ? -LINK_ASIDE : LINK_ASIDE)}
      y={(ay + by) / 2 + LINK_BELOW}
    >
      {label}
    </text>
  );
}

/**
 * Whether a link's pulse runs now, whether it is reaching its end, and
 * whether it is just leaving its start.
 */
const pulseState = (
  turns: readonly Turn[] | undefined,
  flow: number | undefined
): {
  readonly hit: boolean;
  readonly pulse: number;
  readonly running: boolean;
  readonly sending: boolean;
} => {
  if (flow === undefined || turns === undefined) {
    return { hit: false, pulse: -1, running: false, sending: false };
  }
  const { pulse } = pulseOf(turns, flow);
  return {
    pulse,
    hit: pulse >= HIT_FROM && pulse < HIT_TO,
    running: pulse >= 0 && pulse < 1,
    sending: pulse >= 0 && pulse < SEND_TO,
  };
};

/**
 * The parts that use a tool now: those with a request on its way to a
 * tool. A harness moves its tools for this only, not each time it works.
 */
const callsOf = (
  current: Frame,
  flow: number | undefined
): ReadonlySet<string> => {
  const tools = new Set(
    current.nodes.filter((node) => node.kind === "tool").map((node) => node.id)
  );
  const turns = turnsOf(current);
  return new Set(
    current.links
      .filter(
        (link) =>
          tools.has(link.to) &&
          pulseState(turns.byLink.get(link.id), flow).running
      )
      .map((link) => link.from)
  );
};

interface LinkMarks {
  /** The parts a pulse is reaching now. */
  readonly hits: ReadonlySet<string>;
  readonly labels: ReactNode[];
  readonly links: ReactNode[];
}

/**
 * Whether a link's name stands on the figure. While the flow plays, the
 * block on a link carries its name, so a name at rest only repeats it. It
 * stays for a link the step points at (highlighted), for a link that does
 * not carry work (dashed), and for the links of the part the reader points
 * at. Without the flow every name stays, because nothing else shows it.
 */
const showsName = (
  link: Frame["links"][number],
  flow: number | undefined,
  focus: string | undefined
): boolean =>
  link.label !== "" &&
  (flow === undefined ||
    link.highlight ||
    link.dashed ||
    link.from === focus ||
    link.to === focus);

/** The lines, pulses and names of a frame's links. */
const linkMarks = (
  current: Frame,
  runs: ReadonlyMap<string, Run>,
  flow: number | undefined,
  focus: string | undefined
): LinkMarks => {
  const hits = new Set<string>();
  const links: ReactNode[] = [];

  const labels: ReactNode[] = [];
  const turns = turnsOf(current);
  for (const link of current.links) {
    const run = runs.get(link.id);
    if (run === undefined) {
      continue;
    }
    const { hit, pulse, running, sending } = pulseState(
      turns.byLink.get(link.id),
      flow
    );
    if (hit) {
      hits.add(link.to);
    }
    if (sending) {
      hits.add(link.from);
    }
    // A link lights while work runs along it. A highlighted link that
    // carries no work has no turn, so its highlight always shows, and so
    // does every highlight when the flow does not play.
    const unmoved = flow === undefined || !turns.byLink.has(link.id);
    const live = running || (link.highlight && unmoved);
    // The links of the part the reader points at light up and lift with it.
    const standing = standingOf(link, focus);
    links.push(
      <g
        className={cn(
          "fig-run",
          (live || standing === "forward") && "live",
          standing === "back" && "dim"
        )}
        key={link.id}
        opacity={link.opacity}
        transform={liftOf(standing)}
      >
        <path
          className={cn("fig-track", link.dashed && "fig-dashed")}
          d={path([run.from, run.to])}
        />
        <path className="fig-head" d={headOf(run)} />
        {running ? (
          <path
            className="fig-trail"
            d={path([run.from, along(run, ease(pulse))])}
          />
        ) : null}
      </g>
    );
    if (showsName(link, flow, focus)) {
      labels.push(
        <Raised key={`${link.id}-label`} standing={standing}>
          <LinkName label={link.label} opacity={link.opacity} run={run} />
        </Raised>
      );
    }
  }
  return { hits, labels, links };
};

/** The form of each part whose context stands apart, so the part draws once. */
const APART = new WeakMap<FrameNode, Shown>();

/** The blocks that can show their context as a layer or as a part beside them. */
const SHOWS_CONTEXT: ReadonlySet<string> = new Set(["agent", "rack"]);

/** The ids of the harnesses and agents with a link to a context of their own. */
const apartOf = (
  current: Frame,
  byId: ReadonlyMap<string, FrameNode>
): ReadonlySet<string> => {
  const ids = new Set<string>();
  for (const link of current.links) {
    const from = byId.get(link.from);
    const to = byId.get(link.to);
    if (from === undefined || to === undefined) {
      continue;
    }
    if (SHOWS_CONTEXT.has(from.block) && to.block === "tray") {
      ids.add(from.id);
    }
    if (SHOWS_CONTEXT.has(to.block) && from.block === "tray") {
      ids.add(to.id);
    }
  }
  return ids;
};

/**
 * A harness or an agent with its context beside it shows no context layer:
 * a figure must not show the same context twice.
 */
const parted = (node: FrameNode, apart: ReadonlySet<string>): Shown => {
  if (!apart.has(node.id)) {
    return node;
  }
  const known = APART.get(node);
  if (known !== undefined) {
    return known;
  }
  const shown: Shown = { ...node, apart: true };
  APART.set(node, shown);
  return shown;
};

/** The blocks that hold a context in them: a layer that fills as a tray. */
const HOLDS_CONTEXT: ReadonlySet<string> = new Set(["agent", "crew", "rack"]);

/**
 * A context fills while the flow plays: empty at the start of a loop, a
 * share for each message that lands in it, and empty again at the end.
 * The context in a harness or an agent fills the same way, from the
 * messages that run into that block.
 */
const filled = (
  part: Shown,
  current: Frame,
  byId: ReadonlyMap<string, Shown>,
  flow: number | undefined
): Shown => {
  const held = HOLDS_CONTEXT.has(part.block) && part.apart !== true;
  const node = held && part.level <= 0 ? { ...part, level: HELD_FILL } : part;
  if (flow === undefined || !(held || node.block === "tray")) {
    return node;
  }
  const turns = turnsOf(current);
  const arrivals: Arrival[] = [];
  for (const link of current.links) {
    if (link.to !== node.id) {
      continue;
    }
    for (const turn of turns.byLink.get(link.id) ?? []) {
      arrivals.push({
        pulse: pulseAt(turn.at, flow),
        tokens: byId.get(link.from)?.kind === "model",
      });
    }
  }
  const loop = loopOf(flowOf(turns.size));
  const drain = (flow - (loop - DRAIN_MS)) / DRAIN_MS;
  return { ...node, level: fillAt(node.level, arrivals, drain) };
};

/**
 * The tag of the block on a link. The flow names the work of a turn. With
 * no name from the flow, the packet that rests on the link names it, but
 * only on a link with one turn: a packet is one message. Else the link does.
 */
const carrierLabel = (
  link: Frame["links"][number],
  named: string,
  carried: string | undefined,
  turns: number
): string => named || (turns === 1 ? carried : undefined) || link.label;

/** The run of every link whose two parts are in the frame, by link id. */
const runsOf = (
  current: Frame,
  byId: ReadonlyMap<string, Shown>
): ReadonlyMap<string, Run> => {
  const twoWay = twoWayOf(current.links);
  const runs = new Map<string, Run>();
  for (const link of current.links) {
    const from = byId.get(link.from);
    const to = byId.get(link.to);
    if (from !== undefined && to !== undefined) {
      runs.set(link.id, runOf(centre(from), centre(to), twoWay.has(link.id)));
    }
  }
  return runs;
};

/**
 * The figure for one frame, back to front. While the flow plays, `flow` is
 * the time since it started: a block runs along each link in turn, with the
 * tag of the packet on that link, and a part bobs when a block reaches it.
 * Packets rest at their place only when the flow does not play.
 */
function Drawing({
  current,
  flow,
  marks,
  pointing,
}: {
  readonly current: Frame;
  readonly flow: number | undefined;
  readonly marks: ReadonlyMap<string, number>;
  readonly pointing: Pointing;
}) {
  const byId = new Map(current.nodes.map((node) => [node.id, node]));
  const verdicts = verdictsOf(current);
  const apart = apartOf(current, byId);
  const nodes = current.nodes
    .map((node) => parted(node, apart))
    .map((node) => filled(node, current, byId, flow))
    .map((node) => failed(node, verdicts.get(node.id), flow))
    .toSorted((a, b) => a.at.x + a.at.y - (b.at.x + b.at.y));
  const runs = runsOf(current, byId);
  const calls = callsOf(current, flow);
  const sets = setsOf(current, flow);
  const { hits, labels, links } = linkMarks(
    current,
    runs,
    flow,
    pointing.focus
  );
  const linkById = new Map(current.links.map((link) => [link.id, link]));
  const packets =
    flow === undefined
      ? current.packets.map((packet) => {
          const run = runs.get(packet.on);
          const link = linkById.get(packet.on);
          return run === undefined || link === undefined ? null : (
            <Raised key={packet.id} standing={standingOf(link, pointing.focus)}>
              <Packet packet={packet} run={run} />
            </Raised>
          );
        })
      : [];
  const turns = turnsOf(current);
  const visits = visitsOf(current);
  const lit = (node: NodePart) => isLit(node, visits.get(node.id), flow);
  const carriers =
    flow === undefined
      ? []
      : current.links.map((link) => {
          const own = turns.byLink.get(link.id);
          const run = runs.get(link.id);
          if (own === undefined || !run) {
            return null;
          }
          const { label, pulse, turn } = pulseOf(own, flow);
          if (pulse < 0 || pulse >= STEP_MS / PULSE_MS) {
            return null;
          }
          const carried = current.packets.find((item) => item.on === link.id);
          return (
            <Raised
              key={`${link.id}-carrier`}
              standing={standingOf(link, pointing.focus)}
            >
              <Carrier
                alarm={
                  turn !== undefined && isRed(turn, own.length, carried?.tone)
                }
                label={carrierLabel(link, label, carried?.label, own.length)}
                pulse={pulse}
                run={run}
              />
            </Raised>
          );
        });
  return (
    <>
      {links}
      {nodes.map((node) => (
        <Solid
          calls={calls.has(node.id)}
          hit={hits.has(node.id)}
          key={node.id}
          lit={lit(node)}
          node={node}
          pointing={pointing}
          sets={sets.has(node.id)}
        />
      ))}
      {labels}
      {carriers}
      {packets}
      {nodes.map((node) => (
        <Caption
          key={node.id}
          lit={lit(node)}
          mark={marks.get(node.id) ?? 0}
          node={node}
          pointing={pointing}
        />
      ))}
    </>
  );
}

interface StageProps {
  /** Wider for a line of parts, squarer for a cluster. */
  readonly aspect?: number;
  /** A sentence that says what the figure shows, for screen readers. */
  readonly description: string;
  readonly fig?: string;
  /**
   * Take the whole of the parent box and fit the drawing to its shape.
   * The parent must be positioned (`relative`) and have a size.
   */
  readonly fill?: boolean;
  /** The scenes the figure must keep in view, so it does not jump. */
  readonly fit: readonly Scene[];
  /** The scene shown before. Pass the same scene as `to` for no movement. */
  readonly from: Scene;
  /** A number to draw at a part, by part id, to match a list on the page. */
  readonly marks?: ReadonlyMap<string, number>;
  readonly name?: string;
  /**
   * Start the flow loop again from the first link when the scene changes.
   * Default: yes. Turn it off for a scene that changes all the time.
   */
  readonly restart?: boolean;
  /**
   * The parts the page points at, by id: they step forward and the others
   * step back, until the reader points at a part of their own.
   */
  readonly spot?: readonly string[];
  readonly to: Scene;
}

const NO_MARKS: ReadonlyMap<string, number> = new Map();
const NO_SPOT: readonly string[] = [];

/**
 * The shape of the drawing area of a figure that fills its box, measured
 * in the browser. Until it is measured the figure keeps its given aspect.
 */
const useBoxAspect = (on: boolean) => {
  const [aspect, setAspect] = useState<number | undefined>(undefined);
  const ref = useCallback(
    (box: HTMLDivElement | null) => {
      const drawing = box?.querySelector("svg");
      if (!(on && drawing) || typeof ResizeObserver === "undefined") {
        return;
      }
      const observer = new ResizeObserver(([entry]) => {
        const width = entry?.contentRect.width ?? 0;
        const height = entry?.contentRect.height ?? 0;
        if (width > 0 && height > 0) {
          setAspect(width / height);
        }
      });
      observer.observe(drawing);
      return () => observer.disconnect();
    },
    [on]
  );
  return { aspect: on ? aspect : undefined, ref };
};

const prefersStillness = (): boolean =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * The flow clock: the time since the current loop of the flow started. In
 * the pause between loops every block has arrived, so nothing moves. It is
 * undefined only when there is no flow. The flow plays on a loop for as
 * long as the scene has links. A change of `start` begins it again from the
 * first link. A reader who asks for less motion gets no flow.
 */
const useFlow = (length: number, start: unknown) => {
  const [elapsed, setElapsed] = useState<number | undefined>(undefined);
  // The length can change while the loop runs; the next loop takes it up.
  const lengthRef = useRef(length);
  lengthRef.current = length;
  const on = length > 0;
  // biome-ignore lint/correctness/useExhaustiveDependencies: `start` only restarts the loop; its value is not read.
  useEffect(() => {
    if (!on || prefersStillness()) {
      setElapsed(undefined);
      return;
    }
    let request = 0;
    let startedAt: number | undefined;
    const tick = (now: number) => {
      startedAt ??= now;
      const time = (now - startedAt) % loopOf(lengthRef.current);
      setElapsed(time);
      request = requestAnimationFrame(tick);
    };
    request = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(request);
  }, [on, start]);
  return elapsed;
};

/**
 * The stage: draws a scene as an isometric figure with react-isokit. The
 * scene engine computes each frame of a change; this component only draws
 * it. A reader points at a part to lift it out and read what it is, as on
 * the home page; a press keeps it. The flow of the step plays on a loop.
 */
export function Stage({
  aspect = 1.6,
  description,
  fig,
  fill = false,
  fit,
  from,
  marks = NO_MARKS,
  name,
  restart = true,
  spot = NO_SPOT,
  to,
}: StageProps) {
  const measured = useBoxAspect(fill);
  const resting = useMemo(() => still(to), [to]);
  const [current, setCurrent] = useState<Frame>(resting);
  const [hover, setHover] = useState<string | undefined>(undefined);
  const fitted = useMemo(() => fitOf(fit), [fit]);
  const flow = useFlow(flowLength(to), restart ? to : undefined);
  const last = useRef(to);

  useEffect(() => {
    if (last.current === to) {
      return;
    }
    last.current = to;
    if (from === to || prefersStillness()) {
      setCurrent(resting);
      return;
    }
    const transition = plan(from, to);
    let request = 0;
    let startedAt: number | undefined;
    const draw = (now: number) => {
      startedAt ??= now;
      const t = Math.min(1, (now - startedAt) / DURATION_MS);
      if (t < 1) {
        setCurrent(frame(transition, t));
        request = requestAnimationFrame(draw);
        return;
      }
      // The last frame of a change still holds the parts that left, at no
      // opacity. The scene at rest does not, so the flow cannot run a block
      // along a link that is gone.
      setCurrent(resting);
    };
    request = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(request);
  }, [from, to, resting]);

  const leave = useCallback(() => setHover(undefined), []);
  const leavePart = useCallback(
    (id: string) => setHover((before) => (before === id ? undefined : before)),
    []
  );
  const focused = to.nodes.find((node) => node.id === hover);
  const pointing = useMemo<Pointing>(
    () => ({
      focus: focused?.id,
      onFocus: setHover,
      onLeave: leavePart,
      spot: new Set(spot),
    }),
    [focused?.id, leavePart, spot]
  );

  const plate = (
    <Plate
      aspect={measured.aspect ?? aspect}
      className={fill ? "fig-fill" : undefined}
      credit={false}
      fig={fig}
      fit={fitted}
      label={`${description} Point at a part to read what it is.`}
      name={name}
      onPointerLeave={leave}
      pad={PAD}
    >
      <Drawing
        current={current}
        flow={flow}
        marks={marks}
        pointing={pointing}
      />
    </Plate>
  );
  const caption = (
    <Item
      aria-live="polite"
      className="max-w-sm min-w-0 items-start px-0"
      size="xs"
    >
      <ItemMedia className="text-muted-foreground" variant="icon">
        <MousePointer2 />
      </ItemMedia>
      <ItemContent>
        {focused === undefined ? (
          <ItemDescription>Point at a part to see what it is.</ItemDescription>
        ) : (
          <>
            <ItemTitle className="text-signal font-mono text-xs">
              {focused.label}
            </ItemTitle>
            <ItemDescription className="text-foreground line-clamp-none">
              {focused.note === ""
                ? (KIND_TEXT[focused.kind] ?? focused.kind)
                : focused.note}
            </ItemDescription>
          </>
        )}
      </ItemContent>
    </Item>
  );
  return (
    <div className={fill ? "absolute inset-0" : "relative"} ref={measured.ref}>
      {plate}
      <div className="pointer-events-none absolute inset-x-0 top-0 flex items-start">
        {caption}
      </div>
    </div>
  );
}
