import type { NodePart } from "@factories/scene/model";
import type { ReactNode } from "react";
import type { Box3, Vec3 } from "react-isokit";
import { Box, project } from "react-isokit";

/**
 * The parts of a figure: one isometric object for each kind of part, so a
 * reader tells a person from a tool from a model by its shape alone. Each
 * kind is a short list of solids, painted back to front.
 */

/** World units between two grid positions. */
export const CELL = 120;
/** World units of a part's footprint. */
export const SIZE = 64;
const HALF = SIZE / 2;

/** The horizontal half-axis of a projected circle of radius 1. */
const ELLIPSE_X = Math.SQRT2 * Math.cos(Math.PI / 6);
/** The vertical half-axis of a projected circle of radius 1. */
const ELLIPSE_Y = Math.SQRT2 * Math.sin(Math.PI / 6);

type Solid =
  | {
      readonly box: Box3;
      readonly front?: ReactNode;
      readonly side?: ReactNode;
      readonly top?: ReactNode;
      readonly type: "box";
    }
  | {
      /** The centre of the bottom face. */
      readonly at: Vec3;
      readonly h: number;
      readonly r: number;
      /** Lines around the drum, as on a stack of disks. */
      readonly rings: number;
      readonly type: "drum";
    }
  | { readonly at: Vec3; readonly r: number; readonly type: "ball" };

const box = (
  b: Box3,
  faces: Pick<Extract<Solid, { type: "box" }>, "front" | "side" | "top"> = {}
): Solid => ({ box: b, type: "box", ...faces });

/** A line across a face, in the face's own units. */
const rule = (x1: number, y: number, x2: number) => (
  <path className="ik-line" d={`M${x1} ${y}H${x2}`} key={`${x1}-${y}`} />
);

/** The solids a part is drawn with, back to front. */
export const solidsOf = (node: NodePart): Solid[] => {
  const cx = node.at.x * CELL;
  const cy = node.at.y * CELL;
  /** A box of the given size, centred on the part. */
  const centred = (w: number, d: number, h: number, z = 0): Box3 => ({
    d,
    h,
    w,
    x: cx - w / 2,
    y: cy - d / 2,
    z,
  });
  switch (node.kind) {
    case "human":
      // A figure: a body and a head.
      return [
        { at: [cx, cy, 0], h: 30, r: 15, rings: 0, type: "drum" },
        { at: [cx, cy, 42], r: 11, type: "ball" },
      ];
    case "model":
      // The tallest block, with a black lid.
      return [box(centred(58, 58, 58))];
    case "app": {
      // A cabinet with a screen on its front.
      const w = 62;
      const h = 40;
      return [
        box(centred(w, 44, h), {
          front: (
            <rect
              className="fig-screen"
              height={h - 14}
              width={w - 14}
              x={7}
              y={6}
            />
          ),
        }),
      ];
    }
    case "window": {
      // A tray that fills up: the blue bar is how full it is.
      const inner = SIZE - 12;
      return [
        box(centred(SIZE, SIZE, 10), {
          top: (
            <>
              <rect
                className="ik-well"
                height={inner}
                width={inner}
                x={6}
                y={6}
              />
              <rect
                className="fig-level"
                height={inner}
                width={inner * Math.min(1, Math.max(0, node.level))}
                x={6}
                y={6}
              />
            </>
          ),
        }),
      ];
    }
    case "tool": {
      // A low toolbox with a lid seam and a handle.
      const w = 56;
      const d = 40;
      return [
        box(centred(w, d, 22), {
          front: rule(0, 7, w),
          side: rule(0, 7, d),
        }),
        box(centred(26, 6, 6, 22)),
      ];
    }
    case "instructions": {
      // A few sheets of paper, the top one written on.
      const w = 46;
      const d = 58;
      const lines = [12, 22, 32, 42].map((y, index) =>
        rule(8, y, index === 3 ? w / 2 : w - 8)
      );
      return [
        box({ ...centred(w, d, 3), x: cx - w / 2 - 4, y: cy - d / 2 + 4 }),
        box({ ...centred(w, d, 3, 6), x: cx - w / 2 - 2, y: cy - d / 2 + 2 }),
        box(centred(w, d, 3, 12), { top: lines }),
      ];
    }
    case "gate": {
      // Two posts and a beam: work passes under it, or it does not.
      const span = 62;
      const post = 10;
      const d = 18;
      const h = 44;
      return [
        box({ ...centred(post, d, h), x: cx - span / 2 }),
        box({ ...centred(post, d, h), x: cx + span / 2 - post }),
        box(centred(span, d, 8, h)),
      ];
    }
    case "repository":
      // A drum of stored disks.
      return [{ at: [cx, cy, 0], h: 40, r: 26, rings: 2, type: "drum" }];
    case "queue": {
      // Work waiting in a row: one block per item.
      const count = Math.max(1, Math.round(node.level * 4));
      const w = 12;
      const gap = 4;
      const start = cx - (4 * w + 3 * gap) / 2;
      return Array.from({ length: count }, (_, index) =>
        box({ ...centred(w, 40, 18), x: start + index * (w + gap) })
      );
    }
    case "sandbox": {
      // An open box: the agent works inside its walls.
      const wall = 4;
      const h = 24;
      const x = cx - HALF;
      const y = cy - HALF;
      return [
        box(centred(SIZE, SIZE, 4)),
        box({ d: wall, h, w: SIZE, x, y, z: 0 }),
        box({ d: SIZE, h, w: wall, x, y, z: 0 }),
        box({ d: SIZE, h, w: wall, x: x + SIZE - wall, y, z: 0 }),
        box({ d: wall, h, w: SIZE, x, y: y + SIZE - wall, z: 0 }),
      ];
    }
    case "agent": {
      // A model with a loop on its lid.
      const side = 52;
      return [
        box(centred(side, side, 46), {
          top: (
            <>
              <circle className="ik-line" cx={side / 2} cy={side / 2} r={15} />
              <path
                className="ik-line"
                d={`M${side / 2 + 15} ${side / 2 - 5}l0 6l5 -4`}
              />
            </>
          ),
        }),
      ];
    }
    case "station":
      // A machine on a plinth, with a stack.
      return [
        box(centred(SIZE, SIZE, 14)),
        box({ ...centred(40, 40, 24, 14), x: cx - HALF + 4, y: cy - HALF + 4 }),
        box({ ...centred(10, 10, 20, 38), x: cx - HALF + 8, y: cy - HALF + 8 }),
      ];
    default:
      return [box(centred(SIZE, SIZE, SIZE * 0.6))];
  }
};

const boundOf = (solid: Solid): Box3 => {
  switch (solid.type) {
    case "box":
      return solid.box;
    case "drum":
      return {
        d: solid.r * 2,
        h: solid.h,
        w: solid.r * 2,
        x: solid.at[0] - solid.r,
        y: solid.at[1] - solid.r,
        z: solid.at[2],
      };
    case "ball":
      return {
        d: solid.r * 2,
        h: solid.r * 2,
        w: solid.r * 2,
        x: solid.at[0] - solid.r,
        y: solid.at[1] - solid.r,
        z: solid.at[2] - solid.r,
      };
    default: {
      const unknown: never = solid;
      return unknown;
    }
  }
};

/** The boxes that hold a part, to keep it in view. */
export const boundsOf = (node: NodePart): Box3[] => solidsOf(node).map(boundOf);

/** How high a part stands, for the name above it. */
export const heightOf = (node: NodePart): number =>
  Math.max(...boundsOf(node).map((bound) => bound.z + bound.h));

/**
 * The highest point of a part on the page: the back corner of its tallest
 * solid. A part's name goes just above it, clear of the object.
 */
export const crownOf = (node: NodePart): number =>
  Math.min(
    ...boundsOf(node).map(
      (bound) => project(bound.x, bound.y, bound.z + bound.h)[1]
    )
  );

/** An upright drum, drawn from the projection of its two circles. */
function Drum({
  at,
  h,
  r,
  rings,
}: {
  readonly at: Vec3;
  readonly h: number;
  readonly r: number;
  readonly rings: number;
}) {
  const a = r * ELLIPSE_X;
  const b = r * ELLIPSE_Y;
  const [x, bottom] = project(at[0], at[1], at[2]);
  const [, lid] = project(at[0], at[1], at[2] + h);
  const wall = `M${x - a} ${lid}V${bottom}A${a} ${b} 0 0 0 ${x + a} ${bottom}V${lid}Z`;
  const shade = `M${x} ${lid}H${x + a}V${bottom}A${a} ${b} 0 0 1 ${x} ${bottom + b}Z`;
  return (
    <g>
      <path className="ik-face" d={wall} />
      <path className="ik-tint" d={shade} />
      {Array.from({ length: rings }, (_, index) => {
        const ring = lid + ((bottom - lid) * (index + 1)) / (rings + 1);
        return (
          <path
            className="ik-line"
            d={`M${x - a} ${ring}A${a} ${b} 0 0 0 ${x + a} ${ring}`}
            // biome-ignore lint/suspicious/noArrayIndexKey: a ring is only its place
            key={index}
          />
        );
      })}
      <path className="ik-edge" d={wall} />
      <ellipse className="ik-face ik-top" cx={x} cy={lid} rx={a} ry={b} />
    </g>
  );
}

/** A round head: a circle, with a lid-coloured face. */
function Ball({ at, r }: { readonly at: Vec3; readonly r: number }) {
  const [x, y] = project(...at);
  return (
    <g>
      <circle className="ik-face ik-top" cx={x} cy={y} r={r} />
      <circle className="ik-edge" cx={x} cy={y} r={r} />
    </g>
  );
}

/** The object for one part. */
export function PartBody({ node }: { readonly node: NodePart }) {
  return solidsOf(node).map((solid, index) => {
    const key = `${solid.type}-${index}`;
    switch (solid.type) {
      case "box":
        return (
          <Box
            key={key}
            {...solid.box}
            front={solid.front}
            side={solid.side}
            top={solid.top}
          />
        );
      case "drum":
        return (
          <Drum
            at={solid.at}
            h={solid.h}
            key={key}
            r={solid.r}
            rings={solid.rings}
          />
        );
      case "ball":
        return <Ball at={solid.at} key={key} r={solid.r} />;
      default: {
        const unknown: never = solid;
        return unknown;
      }
    }
  });
}
