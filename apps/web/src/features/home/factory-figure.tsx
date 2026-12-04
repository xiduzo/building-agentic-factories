import { cn } from "@factories/ui/lib/utils";
import type { CSSProperties, FocusEvent, ReactNode } from "react";
import { useCallback } from "react";
import type { Box3, Vec3 } from "react-isokit";
import { Box, outline, Plate, Press, project } from "react-isokit";
import type { Factory, Job, Layer, Tone } from "./factory";
import {
  AGENTS,
  arrivalOf,
  CHECKS,
  checkDone,
  durationOf,
  escalates,
  isLayer,
  LAYERS,
  SOURCES,
  STRIDE,
  TASKS,
  taskDone,
  travelOf,
  triaged,
} from "./factory";

/** What a reader can point at: a layer, the escalation desk or the output. */
export type Part = Layer | "escalation" | "delivered";

const PARTS: readonly Part[] = [...LAYERS, "delivered", "escalation"];

/** Width (along x) and depth (along y) of one layer. */
const W = 220;
const D = 160;
const THICK = 6;
/** Height between two layers of the exploded stack. */
const STEP = 88;
/** Leaders run along the grid, from a corner out along x. */
const LEADER = 56;
const TEXT_GAP = 8;
const PACKET = 14;
/** Roughly how wide a label is drawn, per character. */
const CHAR = 7.6;

/** Bottom to top, so the paint order is back to front. */
const BOTTOM_UP: readonly Layer[] = [...LAYERS].reverse();
const TOP: Layer = "intake";
const BOTTOM: Layer = "checks";

const zOf = (layer: Layer): number =>
  (LAYERS.length - 1 - LAYERS.indexOf(layer)) * STEP;

/** The height of a layer's top, where tiles and traces sit. */
const lidOf = (layer: Layer): number => zOf(layer) + THICK;

/** The layer above this one, if any. */
const aboveOf = (layer: Layer): Layer | undefined =>
  LAYERS[LAYERS.indexOf(layer) - 1];

export const PART_LABEL: Readonly<Record<Part, string>> = {
  agents: "agents",
  checks: "checks + guardrails",
  delivered: "delivered",
  escalation: "escalation",
  intake: "intake",
  orchestrator: "orchestrator",
  specs: "specs",
};

type XY = readonly [number, number];

/**
 * Points on every layer, in layer coordinates. Work sinks to the next
 * layer through the down shaft and climbs back through the up shaft; both
 * stand near the front, where the layer above does not cover them.
 * Escalated work leaves over the back edge.
 */
const DOWN: XY = [194, 132];
const UP: XY = [200, 62];
const BACK_EDGE: XY = [160, 10];
/** Where a single piece of work sits on specs and the orchestrator. */
const SPOT: XY = [100, 132];
/** The three bays on agents and checks: one per agent, one per check. */
const BAYS: readonly XY[] = [
  [52, 118],
  [112, 128],
  [158, 86],
];
/**
 * Intake is the top layer, so all of it shows: work comes in at a source
 * along the back, moves forward to triage, then sinks down the shaft.
 */
const SOURCE_BAYS: readonly XY[] = [
  [38, 46],
  [98, 46],
  [158, 46],
];
const TRIAGE: XY = [124, 112];

/**
 * The escalation riser stands behind the stack. A stub runs back to it
 * from every layer; at the top it runs on back to the desk.
 */
const RISER: XY = [BACK_EDGE[0], -40];
const DESK: Box3 = {
  d: 26,
  h: 12,
  w: 26,
  x: RISER[0] - 13,
  y: -105,
  z: zOf(TOP),
};
const DESK_TOP: Vec3 = [RISER[0], DESK.y + DESK.d / 2, DESK.z + DESK.h];

/**
 * Delivered work leaves the checks over the front edge, along y, to the
 * output in front of the stack.
 */
const OUT_EDGE: XY = [140, 150];
const OUT: Box3 = { d: 70, h: THICK, w: 70, x: 105, y: 205, z: 0 };
const OUT_TOP: Vec3 = [OUT.x + OUT.w / 2, OUT.y + OUT.d / 2, OUT.h];
const OUT_GONE: Vec3 = [OUT_TOP[0], OUT_TOP[1], -30];
/** Ticks delivered work rests on the output before it leaves. */
const DOCKED = 4;

/** The corner of a part where its label's leader starts. */
const cornerOf = (part: Part): Vec3 => {
  switch (part) {
    case "delivered":
      return [OUT.x + OUT.w, OUT.y, OUT.z + THICK / 2];
    case "escalation":
      return [DESK.x + DESK.w, DESK.y, DESK.z + DESK.h / 2];
    default:
      return [W, 0, zOf(part) + THICK / 2];
  }
};

/** A label's leader, along the grid: from its corner out along x. */
const leaderOf = (part: Part): readonly [Vec3, Vec3] => {
  const [x, y, z] = cornerOf(part);
  return [
    [x, y, z],
    [x + LEADER, y, z],
  ];
};

const labelLength = (part: Part): number =>
  TEXT_GAP + PART_LABEL[part].length * CHAR;

/** A world point moved right on screen by `shift`, along neither axis. */
const right = ([x, y, z]: Vec3, shift: number): Vec3 => {
  const a = shift / (2 * Math.cos(Math.PI / 6));
  return [x + a, y - a, z];
};

const FIT: readonly (Box3 | Vec3)[] = [
  ...LAYERS.map((layer) => ({
    d: D,
    h: THICK,
    w: W,
    x: 0,
    y: 0,
    z: zOf(layer),
  })),
  [0, 0, lidOf(TOP) + 16],
  OUT,
  DESK,
  OUT_GONE,
  ...PARTS.map((part) => right(leaderOf(part)[1], labelLength(part) + 4)),
];

/** Width over height of the drawing, so the figure needs no padding. */
const ASPECT = (() => {
  const points = FIT.flatMap((item): Vec3[] =>
    Array.isArray(item)
      ? [item as Vec3]
      : [0, 1].flatMap((i) =>
          [0, 1].flatMap((j) =>
            [0, 1].map((k): Vec3 => {
              const box = item as Box3;
              return [box.x + i * box.w, box.y + j * box.d, box.z + k * box.h];
            })
          )
        )
  );
  const screen = points.map((point) => project(...point));
  const xs = screen.map(([x]) => x);
  const ys = screen.map(([, y]) => y);
  return (
    (Math.max(...xs) - Math.min(...xs)) / (Math.max(...ys) - Math.min(...ys))
  );
})();

/** Where a world point lands as SVG coordinates. */
const at = (point: Vec3): readonly [number, number] => project(...point);

/** A straight line between two world points. */
const line = (from: Vec3, to: Vec3): string => {
  const [ax, ay] = at(from);
  const [bx, by] = at(to);
  return `M${ax} ${ay}L${bx} ${by}`;
};

/** An arrowhead at `tip`, for a line that comes from `from`. */
const head = (from: Vec3, tip: Vec3): string => {
  const [ax, ay] = at(from);
  const [tx, ty] = at(tip);
  const length = Math.hypot(tx - ax, ty - ay) || 1;
  const [ux, uy] = [(tx - ax) / length, (ty - ay) / length];
  const wing = (turn: number): string => {
    const cos = Math.cos(turn);
    const sin = Math.sin(turn);
    return `${tx - 6 * (ux * cos - uy * sin)} ${ty - 6 * (ux * sin + uy * cos)}`;
  };
  return `M${wing(0.5)}L${tx} ${ty}L${wing(-0.5)}`;
};

/** An arrow along a line between two world points. */
function Arrow({
  className,
  from,
  tip,
  to,
}: {
  readonly className?: string;
  readonly from: Vec3;
  /** Where the head sits, on the line; the line's end by default. */
  readonly tip?: Vec3;
  readonly to: Vec3;
}) {
  return (
    <g className={cn("fig-loop", className)}>
      <path d={line(from, to)} />
      <path className="fig-head" d={head(from, tip ?? to)} />
    </g>
  );
}

const BAY_LIST: readonly number[] = Array.from(
  { length: Math.max(TASKS, CHECKS.length, SOURCES.length) },
  (_, index) => index
);

/** A small square on a layer where a shaft passes through it. */
function Hole({ point }: { readonly point: XY }) {
  const [x, y] = point;
  return (
    <rect className="ik-detail" height={16} width={16} x={x - 8} y={y - 8} />
  );
}

/** The bays of a layer that has them, with their names. */
function Bays({
  at: places = BAYS,
  lifted,
  names,
}: {
  readonly at?: readonly XY[];
  readonly lifted: boolean;
  readonly names: readonly string[];
}) {
  return (
    <>
      {names.map((name, index) => {
        const [x, y] = places[index] ?? [0, 0];
        return (
          <g key={name}>
            <rect
              className={lifted ? "ik-live" : "ik-detail"}
              height={34}
              width={58}
              x={x - 29}
              y={y - 17}
            />
            <text className="fig-bay" x={x - 25} y={y + 13}>
              {name}
            </text>
          </g>
        );
      })}
    </>
  );
}

/** What the top of each layer shows besides its shafts. */
function Detail({
  layer,
  lifted,
}: {
  readonly layer: Layer;
  readonly lifted: boolean;
}) {
  switch (layer) {
    case "intake":
      return (
        <>
          <Bays at={SOURCE_BAYS} lifted={lifted} names={SOURCES} />
          <Bays at={[TRIAGE]} lifted={lifted} names={["triage"]} />
        </>
      );
    case "specs":
      return (
        <>
          <rect className="ik-detail" height={64} width={92} x={40} y={20} />
          <rect className="ik-detail" height={64} width={92} x={48} y={28} />
          <rect className="ik-detail" height={64} width={92} x={56} y={36} />
        </>
      );
    case "orchestrator":
      return (
        <>
          <rect className="ik-detail" height={76} width={120} x={30} y={36} />
          <rect className="ik-detail" height={24} width={44} x={20} y={124} />
        </>
      );
    case "agents":
      return (
        <Bays lifted={lifted} names={AGENTS.map((agent) => `agent ${agent}`)} />
      );
    case "checks":
      return <Bays lifted={lifted} names={CHECKS} />;
    default: {
      const never: never = layer;
      return never;
    }
  }
}

/**
 * Where a tile is drawn: behind the stack, on a layer (or under the one
 * above it), or on the output. Drawn in that order, a tile that sinks to
 * the next layer passes behind the layer it leaves.
 */
type Group = Layer | "back" | "out";

interface Point {
  readonly at: Vec3;
  readonly group: Group;
}

const on = (layer: Layer, [x, y]: XY): Point => ({
  at: [x, y, lidOf(layer)],
  group: layer,
});
const riserAt = (layer: Layer): Point => ({
  at: [RISER[0], RISER[1], lidOf(layer)],
  group: "back",
});
const DESK_POINT: Point = { at: DESK_TOP, group: "back" };
const PAD_POINT: Point = { at: OUT_TOP, group: "out" };

/**
 * The path work takes into the stage it is in, from the point where it
 * left the last stage. The model gives each leg STRIDE ticks.
 */
const pathOf = (item: Job): readonly Point[] => {
  const { escalated, previous, stage } = item;
  const arrival = arrivalOf(item);
  if (arrival === "out") {
    return [on(BOTTOM, OUT_EDGE), PAD_POINT];
  }
  if (arrival === "escalate") {
    return escalated === undefined
      ? []
      : [
          on(escalated, BACK_EDGE),
          riserAt(escalated),
          riserAt(TOP),
          DESK_POINT,
        ];
  }
  if (!isLayer(stage)) {
    return [];
  }
  if (arrival === "return") {
    return [DESK_POINT, riserAt(TOP), riserAt(stage), on(stage, BACK_EDGE)];
  }
  if (!isLayer(previous)) {
    return [];
  }
  if (arrival === "down") {
    return [on(previous, DOWN), { at: [...DOWN, lidOf(stage)], group: stage }];
  }
  if (arrival === "up") {
    return [
      on(previous, UP),
      { at: [...UP, zOf(stage) - 8], group: previous },
      on(stage, UP),
    ];
  }
  return [];
};

/** Where a layer's work leaves it, given what happens to it next. */
const exitOf = (item: Job, layer: Layer): Point => {
  if (item.caught) {
    return on(layer, escalates(item) ? BACK_EDGE : UP);
  }
  return on(layer, layer === BOTTOM ? OUT_EDGE : DOWN);
};

/** Ticks a layer's work spends on its exit point before it leaves. */
const EXIT = 2;

/**
 * How many tiles a request shows while it is worked on: one per task or
 * check. Everywhere else, and on the way, it is one tile.
 */
const shownOf = (item: Job): number => {
  switch (item.stage) {
    case "agents":
      return item.tasks;
    case "checks":
      return CHECKS.length;
    case "intake":
    case "specs":
    case "orchestrator":
    case "human":
    case "delivered":
      return 1;
    default: {
      const never: never = item.stage;
      return never;
    }
  }
};

/** Where tile `index` is worked on in the stage the request is at. */
const workOf = (item: Job, index: number): Point => {
  const { stage } = item;
  switch (stage) {
    // It lands at its source, then an agent triages it in the middle.
    case "intake":
      return on(
        stage,
        triaged(item) ? TRIAGE : (SOURCE_BAYS[item.source] ?? TRIAGE)
      );
    case "specs":
    case "orchestrator":
      return on(stage, SPOT);
    case "agents":
    case "checks":
      return on(stage, BAYS[index] ?? SPOT);
    case "human":
      return DESK_POINT;
    case "delivered":
      return item.ticks < travelOf(item) + DOCKED
        ? PAD_POINT
        : { at: OUT_GONE, group: "out" };
    default: {
      const never: never = stage;
      return never;
    }
  }
};

/** A tile's tone: a request's tones, or idle while it waits for another. */
type TileTone = Tone | "idle";

/** The tone of one tile that shows. */
const toneOf = (item: Job, index: number): TileTone => {
  switch (item.stage) {
    case "intake":
    case "specs":
    case "orchestrator":
      return item.caught ? "alarm" : "busy";
    case "agents":
      if (item.caught) {
        return "alarm";
      }
      // Back from the checks, only the failed task is redone.
      if (item.failed.checks > 0) {
        return index === item.task ? "busy" : "idle";
      }
      return taskDone(item, index) ? "done" : "busy";
    case "checks":
      if (item.caught) {
        return index === item.check ? "alarm" : "idle";
      }
      return checkDone(item, index) ? "done" : "busy";
    case "human":
      return "alarm";
    case "delivered":
      return "done";
    default: {
      const never: never = item.stage;
      return never;
    }
  }
};

interface Tile {
  /** Folded into another tile of its request: there, but not seen. */
  readonly folded: boolean;
  /** It just came in: it drops in from above and fades in. */
  readonly fresh: boolean;
  /** Where the tile glides in from when it is first drawn in its group. */
  readonly from: Vec3;
  /** It is leaving the factory, and fades. */
  readonly gone: boolean;
  readonly group: Group;
  readonly key: string;
  readonly to: Vec3;
  readonly tone: TileTone;
}

/**
 * Where a request's tiles stand now, and where each came from. On the way
 * a request is one tile; where it is worked on it unfolds into one tile
 * per task or check, and before it leaves it folds back into one.
 */
function tilesOf(item: Job): readonly Tile[] {
  const { stage } = item;
  const path = pathOf(item);
  const travelling = path.length > 1 && item.ticks < travelOf(item);
  const leg = Math.min(path.length - 1, 1 + Math.floor(item.ticks / STRIDE));
  const leaving = isLayer(stage) && durationOf(item) - item.ticks <= EXIT;
  const shown = travelling || leaving ? 1 : shownOf(item);
  const placeOf = (index: number): { before: Point; now: Point } => {
    if (travelling) {
      const now = path[leg] ?? DESK_POINT;
      return { before: path[leg - 1] ?? now, now };
    }
    if (isLayer(stage) && leaving) {
      const now = exitOf(item, stage);
      return { before: now, now };
    }
    const now = workOf(item, index);
    return { before: path.at(-1) ?? now, now };
  };
  // On the way, work going back or out to escalation reads as a problem;
  // leaving a layer, the work is done there unless the layer caught one.
  const arrival = arrivalOf(item);
  const tone = (index: number): TileTone => {
    if (travelling) {
      return arrival === "up" || arrival === "escalate" ? "alarm" : "busy";
    }
    if (leaving) {
      return item.caught ? "alarm" : "done";
    }
    return toneOf(item, index);
  };
  const fresh = item.previous === undefined && stage === TOP;
  const [ix, iy] = SOURCE_BAYS[item.source] ?? TRIAGE;
  return BAY_LIST.map((index) => {
    const folded = index >= shown;
    const { before, now } = placeOf(folded ? 0 : index);
    return {
      folded,
      fresh,
      from: fresh ? [ix, iy, lidOf(TOP) + 60] : before.at,
      gone: stage === "delivered" && item.ticks >= travelOf(item) + DOCKED,
      group: now.group,
      key: `${item.id}-${index}`,
      to: now.at,
      tone: folded ? "idle" : tone(index),
    };
  });
}

/** The part a group of tiles belongs to: it lifts and dims with it. */
const partOf = (group: Group): Part => {
  switch (group) {
    case "back":
      return "escalation";
    case "out":
      return "delivered";
    default:
      return group;
  }
};

/** Where a world point lands on screen, relative to the world origin. */
const ORIGIN = project(0, 0, 0);
const px = (x: number, y: number, z: number): string => {
  const [sx, sy] = project(x, y, z);
  return `${sx - ORIGIN[0]}px, ${sy - ORIGIN[1]}px`;
};

/** One tile, gliding to where it stands now. */
function TileView({ tile }: { readonly tile: Tile }) {
  const [tx, ty, tz] = tile.to;
  const [fx, fy, fz] = tile.from;
  const style = {
    "--from": px(fx, fy, fz),
    transform: `translate(${px(tx, ty, tz)})`,
  } as CSSProperties;
  return (
    <g
      className={cn(
        "fig-tile",
        tile.fresh && "fresh",
        tile.folded && "folded",
        tile.gone && "gone"
      )}
      style={style}
    >
      <g className={cn("fig-packet", tile.tone !== "idle" && tile.tone)}>
        <Box
          d={PACKET}
          h={4}
          w={PACKET}
          x={-PACKET / 2}
          y={-PACKET / 2}
          z={0}
        />
      </g>
    </g>
  );
}

/**
 * The tiles of one group. A tile that changes group is drawn anew in the
 * next one, and glides on from where it was.
 */
function Tiles({
  focus,
  group,
  tiles,
}: {
  readonly focus: Part | undefined;
  readonly group: Group;
  readonly tiles: readonly Tile[];
}) {
  const part = partOf(group);
  return (
    <g
      className={cn(
        "fig-tiles",
        focus === part && (part === "escalation" ? "live" : "live lift"),
        focus !== undefined && focus !== part && "dim"
      )}
    >
      {tiles
        .filter((tile) => tile.group === group)
        .map((tile) => (
          <TileView key={`${tile.key}@${group}`} tile={tile} />
        ))}
    </g>
  );
}

/**
 * The shafts between a layer and the one above it: down to this layer,
 * and back up. A shaft runs on under the layer above, so work sinks out
 * of sight through it. The up shaft lights up while work goes back.
 * The shafts lift with the layer they land on, and stay lit while the
 * reader points at either layer they join.
 */
function Shafts({
  back,
  focus,
  layer,
}: {
  readonly back: boolean;
  readonly focus: Part | undefined;
  readonly layer: Layer;
}) {
  const above = aboveOf(layer);
  if (above === undefined) {
    return null;
  }
  const top = zOf(above);
  const low = lidOf(layer);
  const live = focus === layer || focus === above;
  return (
    <g
      className={cn(
        "fig-loops",
        live && "live",
        focus === layer && "lift",
        focus !== undefined && !live && "dim"
      )}
    >
      <Arrow from={[...DOWN, top]} to={[...DOWN, low]} />
      <Arrow
        className={cn("back", back && "alarm")}
        from={[...UP, low]}
        tip={[...UP, top - 26]}
        to={[...UP, top]}
      />
    </g>
  );
}

/** A label on the grid: a leader along x from a corner, then the text. */
function PartLabel({
  live,
  part,
}: {
  readonly live: boolean;
  readonly part: Part;
}) {
  const [from, to] = leaderOf(part);
  const [ex, ey] = at(to);
  return (
    <>
      <path className={live ? "ik-live" : "ik-detail"} d={line(from, to)} />
      <text className="fig-label" x={ex + TEXT_GAP} y={ey + 4}>
        {PART_LABEL[part]}
      </text>
    </>
  );
}

/**
 * Where work goes that a layer cannot settle: a person, or another agent
 * with more say. It stands behind the stack. Every layer has a stub back
 * to the riser, which runs up and back to the desk. A stub lights up
 * while its layer escalates, and lifts with its layer.
 */
function Escalation({
  focus,
  from,
}: {
  readonly focus: Part | undefined;
  /** The layers escalating now, or with work at or from the desk. */
  readonly from: ReadonlySet<Layer>;
}) {
  const lifted = focus === "escalation";
  const dim = focus !== undefined && !lifted;
  const [rx, ry] = RISER;
  const top: Vec3 = [rx, ry, lidOf(TOP)];
  return (
    <g
      className={cn(
        "fig-person",
        from.size > 0 && "alarm",
        lifted && "live lift",
        dim && "dim"
      )}
    >
      <path
        className="fig-route fig-riser"
        d={`${line([rx, ry, lidOf(BOTTOM)], top)}${line(top, [rx, DESK.y + DESK.d, lidOf(TOP)])}`}
      />
      {LAYERS.map((layer) => (
        <path
          className={cn(
            "fig-route fig-stub",
            from.has(layer) && "on",
            focus === layer && "live lift"
          )}
          d={line([rx, 0, lidOf(layer)], [rx, ry, lidOf(layer)])}
          key={layer}
        />
      ))}
      <g className="fig-desk">
        <Box
          {...DESK}
          top={<path className="ik-detail" d="M7 13l6-6 6 6M7 20l6-6 6 6" />}
        />
      </g>
      <PartLabel live={lifted} part="escalation" />
    </g>
  );
}

/** The output in front of the stack, where checked work comes together. */
function Output({
  dim,
  lifted,
}: {
  readonly dim: boolean;
  readonly lifted: boolean;
}) {
  return (
    <g
      className={cn(
        "fig-layer fig-output",
        lifted && "live lift",
        dim && "dim"
      )}
    >
      <Arrow
        from={[OUT_EDGE[0], D, lidOf(BOTTOM)]}
        to={[OUT_EDGE[0], OUT.y - 4, OUT.h]}
      />
      <Box
        {...OUT}
        top={
          <rect className="ik-detail" height={40} width={40} x={15} y={15} />
        }
      />
      <PartLabel live={lifted} part="delivered" />
    </g>
  );
}

/** One layer as drawn: it lifts and dims, but takes no pointer. */
function LayerPlate({
  dim,
  layer,
  lifted,
}: {
  readonly dim: boolean;
  readonly layer: Layer;
  readonly lifted: boolean;
}) {
  return (
    <g className={cn("fig-layer", lifted && "live lift", dim && "dim")}>
      <Box
        d={D}
        h={THICK}
        top={
          <>
            <Hole point={DOWN} />
            <Hole point={UP} />
            <Detail layer={layer} lifted={lifted} />
          </>
        }
        w={W}
        x={0}
        y={0}
        z={zOf(layer)}
      />
      <PartLabel live={lifted} part={layer} />
    </g>
  );
}

/**
 * Where a part takes the pointer: its outline and its label, at rest. It
 * never moves, so a lifted part cannot slide out from under the pointer.
 */
function PartHit({
  area,
  onFocus,
  onPick,
  part,
}: {
  readonly area: string;
  readonly onFocus: (part: Part | undefined) => void;
  readonly onPick: (part: Part) => void;
  readonly part: Part;
}) {
  const enter = useCallback(() => onFocus(part), [part, onFocus]);
  const blur = useCallback(
    (_event: FocusEvent<SVGGElement>) => onFocus(undefined),
    [onFocus]
  );
  const pick = useCallback(() => onPick(part), [part, onPick]);
  const [from, to] = leaderOf(part);
  const [ax, ay] = at(from);
  const [bx, by] = at(to);
  return (
    <Press
      className="fig-hit"
      label={`${PART_LABEL[part]}: show what it does`}
      onBlur={blur}
      onFocus={enter}
      onPointerEnter={enter}
      onPress={pick}
      sound={false}
    >
      <g>
        <path className="fig-hit-area" d={area} />
        <rect
          className="fig-hit-label"
          height={by - ay + 24}
          width={bx - ax + labelLength(part) + 8}
          x={ax}
          y={ay - 12}
        />
      </g>
    </Press>
  );
}

/** The layers sending work back up now, and those escalating. */
const flowsOf = (
  jobs: readonly Job[]
): { back: Set<Layer>; up: Set<Layer> } => {
  const back = new Set<Layer>();
  const up = new Set<Layer>();
  for (const item of jobs) {
    const { previous, stage } = item;
    const arrival = arrivalOf(item);
    const travelling = item.ticks < travelOf(item);
    if (stage === "human") {
      up.add(item.escalated ?? TOP);
    } else if (!isLayer(stage)) {
      // Nothing flows back from the output.
    } else if (item.caught) {
      (escalates(item) ? up : back).add(stage);
    } else if (travelling && arrival === "return") {
      up.add(stage);
    } else if (travelling && arrival === "up" && isLayer(previous)) {
      back.add(previous);
    }
  }
  return { back, up };
};

/**
 * Paints one layer: its plate, the shafts from the layer above down to
 * it, and what stands on it.
 */
function LayerGroup({
  back,
  children,
  focus,
  layer,
}: {
  readonly back: boolean;
  readonly children: ReactNode;
  readonly focus: Part | undefined;
  readonly layer: Layer;
}) {
  return (
    <>
      <LayerPlate
        dim={focus !== undefined && focus !== layer}
        layer={layer}
        lifted={focus === layer}
      />
      <Shafts back={back} focus={focus} layer={layer} />
      {children}
    </>
  );
}

/**
 * Figure one on the home page: a factory as five layers. Requests come in
 * at intake, sink down through the layers, split out to agents a, b and c,
 * through the checks side by side, and come together on the output in
 * front. Work climbs back up between layers; escalation stands behind.
 * A reader points at a part to lift it out.
 */
export function FactoryFigure({
  factory,
  focus,
  onFocus,
  onPick,
}: {
  readonly factory: Factory;
  readonly focus: Part | undefined;
  readonly onFocus: (part: Part | undefined) => void;
  readonly onPick: (part: Part) => void;
}) {
  // Moving between parts keeps the last one; only leaving the figure clears.
  const leave = useCallback(() => onFocus(undefined), [onFocus]);
  const { back, up } = flowsOf(factory.jobs);
  const tiles = factory.jobs.flatMap(tilesOf);
  return (
    <Plate
      aspect={ASPECT}
      className="fig-factory fig-fill"
      credit={false}
      fit={FIT}
      label="An agentic factory as five layers: intake, where the team, clients and watcher agents bring in work; specs; the orchestrator; agents a, b and c; and checks with guardrails. Work sinks from layer to layer. The orchestrator splits each request into one to three tasks, one per agent. Evals, review and policy run side by side on the work, which comes together again on the delivered output in front. Each layer can send work back up to the layer before it, and any layer can escalate work to the escalation desk behind the factory. Press a part to read what it does."
      onPointerLeave={leave}
      pad={0.01}
    >
      <Escalation focus={focus} from={up} />
      <Tiles focus={focus} group="back" tiles={tiles} />
      {BOTTOM_UP.map((layer) => (
        <LayerGroup
          back={back.has(layer)}
          focus={focus}
          key={layer}
          layer={layer}
        >
          <Tiles focus={focus} group={layer} tiles={tiles} />
          {layer === BOTTOM ? (
            <>
              <Output
                dim={focus !== undefined && focus !== "delivered"}
                lifted={focus === "delivered"}
              />
              <Tiles focus={focus} group="out" tiles={tiles} />
            </>
          ) : null}
        </LayerGroup>
      ))}
      {BOTTOM_UP.map((layer) => (
        <PartHit
          area={outline({ d: D, h: THICK, w: W, x: 0, y: 0, z: zOf(layer) }, 0)}
          key={layer}
          onFocus={onFocus}
          onPick={onPick}
          part={layer}
        />
      ))}
      <PartHit
        area={outline(OUT, 4)}
        onFocus={onFocus}
        onPick={onPick}
        part="delivered"
      />
      <PartHit
        area={outline(DESK, 6)}
        onFocus={onFocus}
        onPick={onPick}
        part="escalation"
      />
    </Plate>
  );
}
