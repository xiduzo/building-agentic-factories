import type { Frame, FrameNode, FramePacket } from "@factories/scene/frame";
import { frame, still } from "@factories/scene/frame";
import type { NodePart, Scene } from "@factories/scene/model";
import { plan } from "@factories/scene/plan";
import { Button } from "@factories/ui/components/button";
import { Play } from "lucide-react";
import type { ReactNode } from "react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { Box3, Vec3 } from "react-isokit";
import { Box, Plate, Press, path, project, Signal } from "react-isokit";
import { boundsOf, CELL, crownOf, heightOf, PartBody } from "./parts";

/** How long one step takes to change into the next. */
const DURATION_MS = 700;
/** The flow: a pulse runs along each link in turn, this far apart. */
const STEP_MS = 650;
/** How long a pulse takes to run along one link. */
const PULSE_MS = 600;
/** A part that a pulse reaches bobs for this share of a pulse. */
const HIT_FROM = 0.85;
const HIT_TO = 1.3;
const HIT_LIFT = 5;
/** Room above a part for its name and note. */
const HEADROOM = 44;
const PACKET = 14;
const NAME_RISE = 20;
const NOTE_RISE = 7;
const MARK_RADIUS = 9;
const MARK_OFFSET = 40;
const TAG_CHAR = 6.2;

/** What each kind of part is, for the read-out when a reader presses it. */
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
  return node.kind === "model" ? "solid" : "";
};

const lerp = (from: Vec3, to: Vec3, t: number): Vec3 => [
  from[0] + (to[0] - from[0]) * t,
  from[1] + (to[1] - from[1]) * t,
  0,
];

function Solid({
  hit,
  node,
  onPress,
}: {
  readonly hit: boolean;
  readonly node: FrameNode;
  readonly onPress: (id: string) => void;
}) {
  const press = useCallback(() => onPress(node.id), [node.id, onPress]);
  return (
    <Press
      label={node.note === "" ? node.label : `${node.label}, ${node.note}`}
      onPress={press}
      sound={false}
    >
      <g
        className={`fig-part ${classOf(node)}`}
        opacity={node.opacity}
        transform={hit ? `translate(0 ${-HIT_LIFT})` : undefined}
      >
        <PartBody node={node} />
      </g>
    </Press>
  );
}

function Caption({
  node,
  mark,
}: {
  readonly node: FrameNode;
  readonly mark: number;
}) {
  const [x] = project(node.at.x * CELL, node.at.y * CELL, 0);
  const y = crownOf(node);
  return (
    <g className={classOf(node)} opacity={node.opacity}>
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
 * A piece of work on a link, with its tag. While the flow plays, it waits
 * for its link's turn, then travels from the start of the link to its place.
 */
function Packet({
  flow,
  from,
  packet,
  to,
  turn,
}: {
  readonly flow: number | undefined;
  readonly from: FrameNode;
  readonly packet: FramePacket;
  readonly to: FrameNode;
  readonly turn: number;
}) {
  const pulse = flow === undefined ? 1 : pulseAt(turn, flow);
  if (pulse < 0) {
    return null;
  }
  const along = packet.at * ease(Math.min(1, pulse));
  const [px, py] = lerp(centre(from), centre(to), along);
  const [lx, ly] = project(px, py, PACKET);
  const alarm = packet.tone === "red";
  return (
    <g opacity={packet.opacity}>
      <g className={alarm ? "alarm" : "live"}>
        <Box
          d={PACKET}
          h={PACKET}
          w={PACKET}
          x={px - PACKET / 2}
          y={py - PACKET / 2}
          z={0}
        />
      </g>
      {packet.label === "" ? null : (
        <g className={alarm ? "alarm" : ""}>
          <rect
            className="fig-tag"
            height={16}
            width={packet.label.length * TAG_CHAR + 12}
            x={lx + 12}
            y={ly - 14}
          />
          <text className="fig-tag-text" x={lx + 18} y={ly - 3}>
            {packet.label}
          </text>
        </g>
      )}
    </g>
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
  readonly signals: ReactNode[];
}

/** The lines, pulses and names of a frame's links. */
const linkMarks = (
  current: Frame,
  byId: ReadonlyMap<string, FrameNode>,
  flow: number | undefined,
  run: number
): LinkMarks => {
  const hits = new Set<string>();
  const links: ReactNode[] = [];
  const signals: ReactNode[] = [];
  const labels: ReactNode[] = [];
  for (const [index, link] of current.links.entries()) {
    const from = byId.get(link.from);
    const to = byId.get(link.to);
    if (from === undefined || to === undefined) {
      continue;
    }
    const points = [centre(from), centre(to)];
    const { hit, running } = pulseState(index, flow);
    if (hit) {
      hits.add(link.to);
    }
    const live = link.highlight || running;
    const style = [
      live ? "ik-live" : "ik-line",
      link.dashed ? "fig-dashed" : "",
    ];
    links.push(
      <path
        className={style.join(" ").trim()}
        d={path(points)}
        key={link.id}
        opacity={link.opacity}
      />
    );
    if (flow !== undefined) {
      signals.push(
        <Signal
          delay={index * STEP_MS}
          duration={PULSE_MS}
          key={`${link.id}-${run}`}
          points={points}
        />
      );
    }
    if (link.label !== "") {
      const [x, y] = project(
        ...lerp(points[0] ?? [0, 0, 0], points[1] ?? [0, 0, 0], 0.5)
      );
      labels.push(
        <text
          className="fig-link"
          key={`${link.id}-label`}
          opacity={link.opacity}
          textAnchor="middle"
          x={x}
          y={y - 6}
        >
          {link.label}
        </text>
      );
    }
  }
  return { hits, labels, links, signals };
};

/**
 * The figure for one frame, back to front. While the flow plays, `flow` is
 * the time since it started: pulses run along the links in turn, a packet
 * travels to its place when its link's turn comes, and a part bobs when a
 * pulse reaches it.
 */
function Drawing({
  current,
  flow,
  marked,
  onPress,
  run,
}: {
  readonly current: Frame;
  readonly flow: number | undefined;
  readonly marked: boolean;
  readonly onPress: (id: string) => void;
  readonly run: number;
}) {
  const byId = new Map(current.nodes.map((node) => [node.id, node]));
  const nodes = current.nodes.toSorted(
    (a, b) => a.at.x + a.at.y - (b.at.x + b.at.y)
  );
  const marks = new Map(
    marked
      ? current.nodes
          .filter((node) => node.highlight)
          .map((node, index) => [node.id, index + 1])
      : []
  );
  const turnOf = new Map(current.links.map((link, index) => [link.id, index]));
  const { hits, labels, links, signals } = linkMarks(current, byId, flow, run);
  const packets = current.packets.map((packet) => {
    const link = current.links.find((item) => item.id === packet.on);
    const from = link ? byId.get(link.from) : undefined;
    const to = link ? byId.get(link.to) : undefined;
    return from === undefined || to === undefined ? null : (
      <Packet
        flow={flow}
        from={from}
        key={packet.id}
        packet={packet}
        to={to}
        turn={turnOf.get(packet.on) ?? 0}
      />
    );
  });
  return (
    <>
      {links}
      {signals}
      {labels}
      {nodes.map((node) => (
        <Solid
          hit={hits.has(node.id)}
          key={node.id}
          node={node}
          onPress={onPress}
        />
      ))}
      {packets}
      {nodes.map((node) => (
        <Caption key={node.id} mark={marks.get(node.id) ?? 0} node={node} />
      ))}
    </>
  );
}

interface StageProps {
  /** Wider for a line of parts, squarer for a cluster. */
  readonly aspect?: number;
  /** Play the flow by itself when the scene changes. Default: yes. */
  readonly autoplay?: boolean;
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
  /** Number the highlighted parts, to match a list of what changed. */
  readonly marked?: boolean;
  readonly name?: string;
  readonly to: Scene;
}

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
 * The flow clock: the time since the flow last started, or undefined when
 * it is not playing. Each call of `play` starts it again from zero.
 */
const useFlow = (length: number) => {
  const [run, setRun] = useState(0);
  const [elapsed, setElapsed] = useState<number | undefined>(undefined);
  useEffect(() => {
    if (run === 0 || length === 0) {
      return;
    }
    let request = 0;
    let startedAt: number | undefined;
    const tick = (now: number) => {
      startedAt ??= now;
      const time = now - startedAt;
      if (time >= length + PULSE_MS * (HIT_TO - 1)) {
        setElapsed(undefined);
        return;
      }
      setElapsed(time);
      request = requestAnimationFrame(tick);
    };
    request = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(request);
  }, [run, length]);
  const play = useCallback(() => setRun((value) => value + 1), []);
  return { elapsed, play, run };
};

/**
 * The stage: draws a scene as an isometric figure with react-isokit. The
 * scene engine computes each frame of a change; this component only draws
 * it. A reader can press any part to read what it is, and play the flow of
 * the step again.
 */
export function Stage({
  aspect = 1.6,
  autoplay = true,
  description,
  fig,
  fill = false,
  fit,
  from,
  marked = false,
  name,
  to,
}: StageProps) {
  const measured = useBoxAspect(fill);
  const resting = useMemo(() => still(to), [to]);
  const [current, setCurrent] = useState<Frame>(resting);
  const [picked, setPicked] = useState<string | undefined>(undefined);
  const fitted = useMemo(() => fitOf(fit), [fit]);
  const flow = useFlow(flowLength(to));
  const { play } = flow;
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

  // Each new scene plays its flow once, unless the reader asked for less
  // motion. The button plays it again at any time.
  useEffect(() => {
    if (autoplay && to.links.length > 0 && !prefersStillness()) {
      play();
    }
  }, [autoplay, play, to]);

  const pickedNode = to.nodes.find((node) => node.id === picked);
  const readout =
    pickedNode === undefined
      ? undefined
      : `${pickedNode.label}: ${pickedNode.note === "" ? (KIND_TEXT[pickedNode.kind] ?? pickedNode.kind) : pickedNode.note}`;

  const plate = (
    <Plate
      aspect={measured.aspect ?? aspect}
      className={fill ? "fig-fill" : undefined}
      credit={false}
      fig={fig}
      fit={fitted}
      hint={readout === undefined ? "Press a part to read it" : undefined}
      label={description}
      name={name}
      readout={readout}
    >
      <Drawing
        current={current}
        flow={flow.elapsed}
        marked={marked}
        onPress={setPicked}
        run={flow.run}
      />
    </Plate>
  );
  const replay =
    to.links.length === 0 ? null : (
      <Button
        className="border-foreground bg-background absolute right-0 bottom-0"
        onClick={play}
        size="sm"
        variant="outline"
      >
        <Play /> Play the flow
      </Button>
    );
  return (
    <div className={fill ? "absolute inset-0" : "relative"} ref={measured.ref}>
      {plate}
      {replay}
    </div>
  );
}
