import type { Frame, FrameNode, FramePacket } from "@factories/scene/frame";
import { frame, still } from "@factories/scene/frame";
import type { NodePart, Scene } from "@factories/scene/model";
import { plan } from "@factories/scene/plan";
import { cn } from "@factories/ui/lib/utils";
import type { FocusEvent, ReactNode } from "react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { Box3, Vec3 } from "react-isokit";
import { Box, corners, hull, Plate, Press, path, project } from "react-isokit";
import { boundsOf, CELL, crownOf, heightOf, PartBody } from "./parts";
import type { Run } from "./runs";
import { along, headOf, runOf, twoWayOf } from "./runs";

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
/** A part that a pulse reaches bobs for this share of a pulse. */
const HIT_FROM = 0.85;
const HIT_TO = 1.3;
const HIT_LIFT = 5;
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
const MARK_OFFSET = 52;
const TAG_CHAR = 7.4;

/** What each kind of part is, for the caption when a reader points at it. */
const KIND_TEXT: Readonly<Record<string, string>> = {
  agent: "a model in a loop with tools",
  app: "a program around the model",
  gate: "a check that lets work through or sends it back",
  human: "a person",
  instructions: "written text the model reads",
  model: "a language model: text in, text out",
  queue: "work that waits",
  repository: "stored code or stored state",
  sandbox: "a closed place where an agent may act",
  station: "a fixed step of the line",
  tool: "something an agent can call",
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

/**
 * How long the flow of a scene takes: one pulse per link, in the order the
 * lesson lists its links.
 */
export const flowLength = (scene: Scene): number =>
  scene.links.length === 0 ? 0 : (scene.links.length - 1) * STEP_MS + PULSE_MS;

/**
 * Where the pulse of a link is at a moment of the flow: below 0 it has not
 * left, from 0 to 1 it runs, above 1 it has arrived.
 */
const pulseAt = (index: number, elapsed: number): number =>
  (elapsed - index * STEP_MS) / PULSE_MS;

const ease = (t: number): number =>
  t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2;

const classOf = (node: NodePart): string => {
  if (node.highlight) {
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
  hit,
  node,
  pointing,
}: {
  readonly hit: boolean;
  readonly node: FrameNode;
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
  const lift = (focus === node.id ? FOCUS_LIFT : 0) + (hit ? HIT_LIFT : 0);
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
        className={cn("fig-part", classOf(node), focusClass(node.id, pointing))}
        opacity={node.opacity}
        transform={`translate(0 ${-lift})`}
      >
        <PartBody node={node} />
      </g>
    </Press>
  );
}

function Caption({
  node,
  mark,
  pointing,
}: {
  readonly node: FrameNode;
  readonly mark: number;
  readonly pointing: Pointing;
}) {
  const { focus } = pointing;
  const [x] = project(node.at.x * CELL, node.at.y * CELL, 0);
  const y = crownOf(node);
  return (
    <g
      className={cn(
        "fig-caption",
        classOf(node),
        focusClass(node.id, pointing)
      )}
      opacity={node.opacity}
      transform={`translate(0 ${focus === node.id ? -FOCUS_LIFT : 0})`}
    >
      <text
        className="fig-name"
        textAnchor="middle"
        x={x}
        y={y - (node.note === "" ? NOTE_RISE : NAME_RISE)}
      >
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
            cx={x + MARK_OFFSET}
            cy={y - NAME_RISE + 4}
            r={MARK_RADIUS}
          />
          <text
            className="fig-mark-text"
            dominantBaseline="central"
            textAnchor="middle"
            x={x + MARK_OFFSET}
            y={y - NAME_RISE + 4}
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
  const [px, py] = along(run, ease(Math.min(1, pulse)));
  return (
    <g>
      <Work alarm={alarm} x={px} y={py} />
      <Tag alarm={alarm} label={label} x={px} y={py} />
    </g>
  );
}

/** A piece of work: a small tile, in the live colour or the alarm colour. */
function Work({
  alarm,
  x,
  y,
}: {
  readonly alarm: boolean;
  readonly x: number;
  readonly y: number;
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
        z={0}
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
}: {
  readonly alarm: boolean;
  readonly label: string;
  readonly x: number;
  readonly y: number;
}) {
  if (label === "") {
    return null;
  }
  const [lx, ly] = project(x, y, PACKET_HEIGHT);
  return (
    <g className={alarm ? "alarm" : ""}>
      <rect
        className="fig-tag"
        height={19}
        width={label.length * TAG_CHAR + 14}
        x={lx + 14}
        y={ly - 17}
      />
      <text className="fig-tag-text" x={lx + 21} y={ly - 4}>
        {label}
      </text>
    </g>
  );
}

/**
 * A piece of work at rest on a link, with its tag. While the flow plays, it
 * stays out of sight until the block has run its link.
 */
function Packet({
  flow,
  packet,
  run,
  turn,
}: {
  readonly flow: number | undefined;
  readonly packet: FramePacket;
  readonly run: Run;
  readonly turn: number;
}) {
  const pulse = flow === undefined ? 1 : pulseAt(turn, flow);
  if (pulse < STEP_MS / PULSE_MS) {
    return null;
  }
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

/** Whether a link's pulse runs now, and whether it is reaching its end. */
const pulseState = (
  index: number,
  flow: number | undefined
): { readonly hit: boolean; readonly running: boolean } => {
  if (flow === undefined) {
    return { hit: false, running: false };
  }
  const pulse = pulseAt(index, flow);
  return {
    hit: pulse >= HIT_FROM && pulse < HIT_TO,
    running: pulse >= 0 && pulse < 1,
  };
};

interface LinkMarks {
  /** The parts a pulse is reaching now. */
  readonly hits: ReadonlySet<string>;
  readonly labels: ReactNode[];
  readonly links: ReactNode[];
}

/** The lines, pulses and names of a frame's links. */
const linkMarks = (
  current: Frame,
  runs: ReadonlyMap<string, Run>,
  flow: number | undefined
): LinkMarks => {
  const hits = new Set<string>();
  const links: ReactNode[] = [];
  const labels: ReactNode[] = [];
  for (const [index, link] of current.links.entries()) {
    const run = runs.get(link.id);
    if (run === undefined) {
      continue;
    }
    const { hit, running } = pulseState(index, flow);
    if (hit) {
      hits.add(link.to);
    }
    const live = link.highlight || running;
    links.push(
      <g
        className={cn("fig-run", live && "live")}
        key={link.id}
        opacity={link.opacity}
      >
        <path
          className={cn("fig-track", link.dashed && "fig-dashed")}
          d={path([run.from, run.to])}
        />
        <path className="fig-head" d={headOf(run)} />
      </g>
    );
    if (link.label !== "") {
      labels.push(
        <LinkName
          key={`${link.id}-label`}
          label={link.label}
          opacity={link.opacity}
          run={run}
        />
      );
    }
  }
  return { hits, labels, links };
};

/** The run of every link whose two parts are in the frame, by link id. */
const runsOf = (
  current: Frame,
  byId: ReadonlyMap<string, FrameNode>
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
 * the time since it started: a block runs along each link in turn, a packet
 * shows at its place once the block on its link gets there, and a part bobs
 * when a block reaches it.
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
  const nodes = current.nodes.toSorted(
    (a, b) => a.at.x + a.at.y - (b.at.x + b.at.y)
  );
  const turnOf = new Map(current.links.map((link, index) => [link.id, index]));
  const runs = runsOf(current, byId);
  const { hits, labels, links } = linkMarks(current, runs, flow);
  const packets = current.packets.map((packet) => {
    const run = runs.get(packet.on);
    return run === undefined ? null : (
      <Packet
        flow={flow}
        key={packet.id}
        packet={packet}
        run={run}
        turn={turnOf.get(packet.on) ?? 0}
      />
    );
  });
  const carriers =
    flow === undefined
      ? []
      : current.links.map((link, index) => {
          const pulse = pulseAt(index, flow);
          const run = runs.get(link.id);
          if (pulse < 0 || pulse >= STEP_MS / PULSE_MS || !run) {
            return null;
          }
          const carried = current.packets.find((item) => item.on === link.id);
          return (
            <Carrier
              alarm={carried?.tone === "red"}
              key={`${link.id}-carrier`}
              label={carried?.label || link.label}
              pulse={pulse}
              run={run}
            />
          );
        });
  return (
    <>
      {links}
      {nodes.map((node) => (
        <Solid
          hit={hits.has(node.id)}
          key={node.id}
          node={node}
          pointing={pointing}
        />
      ))}
      {labels}
      {carriers}
      {packets}
      {nodes.map((node) => (
        <Caption
          key={node.id}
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

/** The pause after the last part bobs, before the flow starts again. */
const REST_MS = 1200;

/**
 * The flow clock: the time since the current loop of the flow started, or
 * undefined in the pause between loops. The flow plays on a loop for as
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
      const active = lengthRef.current + PULSE_MS * (HIT_TO - 1);
      const time = (now - startedAt) % (active + REST_MS);
      setElapsed(time < active ? time : undefined);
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
      setCurrent(frame(transition, t));
      if (t < 1) {
        request = requestAnimationFrame(draw);
      }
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
    <div aria-live="polite" className="grid min-w-0 gap-1 text-sm">
      {focused === undefined ? (
        <p className="text-muted-foreground">
          Point at a part to see what it is.
        </p>
      ) : (
        <>
          <p className="text-signal font-mono">{focused.label}</p>
          <p>
            {focused.note === ""
              ? (KIND_TEXT[focused.kind] ?? focused.kind)
              : focused.note}
          </p>
        </>
      )}
    </div>
  );
  return (
    <div
      className={fill ? "absolute inset-0" : "relative grid gap-3"}
      ref={measured.ref}
    >
      {plate}
      <div
        className={cn(
          "flex items-end justify-between gap-4",
          fill && "pointer-events-none absolute inset-x-0 bottom-0"
        )}
      >
        {caption}
      </div>
    </div>
  );
}
