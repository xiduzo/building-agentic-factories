import type { ReactNode } from "react";
import { useId } from "react";
import type { Box3, Vec3 } from "react-isokit";
import { Box, project, top } from "react-isokit";

/**
 * The solids: the few shapes every block is built from. A block is a list
 * of solids, painted back to front. Nothing here knows what a part means.
 */

/** The horizontal half-axis of a projected circle of radius 1. */
const ELLIPSE_X = Math.SQRT2 * Math.cos(Math.PI / 6);
/** The vertical half-axis of a projected circle of radius 1. */
const ELLIPSE_Y = Math.SQRT2 * Math.sin(Math.PI / 6);

/** What is drawn on the three faces of a box a reader can see. */
export interface Faces {
  readonly front?: ReactNode;
  readonly side?: ReactNode;
  readonly top?: ReactNode;
}

export type Solid =
  | (Faces & {
      readonly box: Box3;
      /** A class for the box: a state colour, or the pad under a part. */
      readonly className?: string;
      /**
       * How far the box goes on below its floor, out of view: a file that
       * stands in an open box. A motion that lifts the box shows this part.
       */
      readonly sunk?: number;
      readonly type: "box";
    })
  | {
      /** The centre of the bottom face. */
      readonly at: Vec3;
      /** A class for the drum: a motion of its own. */
      readonly className?: string;
      readonly h: number;
      /** A smaller circle on the lid, as a share of the lid. 0 for none. */
      readonly inset: number;
      /** A line on the lid that turns while work reaches the part: a knob. */
      readonly mark?: boolean;
      /** The radius at the bottom. */
      readonly r: number;
      /** Lines around the drum, as on a stack of disks. */
      readonly rings: number;
      /** The radius at the top: smaller than `r` for a cone. */
      readonly rTop: number;
      readonly type: "drum";
    }
  | {
      readonly at: Vec3;
      /** A class for the ball: a motion of its own. */
      readonly className?: string;
      readonly r: number;
      readonly type: "ball";
    }
  | {
      /** A class for the copy: a motion of its own. */
      readonly className?: string;
      /** The point the solids shrink towards, and where it moves to. */
      readonly from: Vec3;
      readonly scale: number;
      readonly solids: readonly Solid[];
      readonly to: Vec3;
      /** A small copy of other solids: an object inside an open box. */
      readonly type: "small";
    };

/** A point of a small copy: shrunk towards `from`, then moved to `to`. */
const shrink = (
  solid: Extract<Solid, { type: "small" }>,
  [x, y, z]: Vec3
): Vec3 => [
  solid.to[0] + (x - solid.from[0]) * solid.scale,
  solid.to[1] + (y - solid.from[1]) * solid.scale,
  solid.to[2] + (z - solid.from[2]) * solid.scale,
];

/** The box that holds a solid, to keep it in view. */
export const boundOf = (solid: Solid): Box3 => {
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
    case "small": {
      const bounds = solid.solids.map(boundOf);
      const [x0, y0, z0] = shrink(solid, [
        Math.min(...bounds.map((b) => b.x)),
        Math.min(...bounds.map((b) => b.y)),
        Math.min(...bounds.map((b) => b.z)),
      ]);
      const [x1, y1, z1] = shrink(solid, [
        Math.max(...bounds.map((b) => b.x + b.w)),
        Math.max(...bounds.map((b) => b.y + b.d)),
        Math.max(...bounds.map((b) => b.z + b.h)),
      ]);
      return { d: y1 - y0, h: z1 - z0, w: x1 - x0, x: x0, y: y0, z: z0 };
    }
    default: {
      const unknown: never = solid;
      return unknown;
    }
  }
};

/**
 * An upright drum or cone, drawn from the projection of its two circles.
 */
function Drum({ solid }: { readonly solid: Extract<Solid, { type: "drum" }> }) {
  const { at, className, h, inset, mark, r, rings, rTop } = solid;
  const a = r * ELLIPSE_X;
  const b = r * ELLIPSE_Y;
  const aTop = rTop * ELLIPSE_X;
  const bTop = rTop * ELLIPSE_Y;
  const [x, bottom] = project(at[0], at[1], at[2]);
  const [, lid] = project(at[0], at[1], at[2] + h);
  const wall = `M${x - aTop} ${lid}L${x - a} ${bottom}A${a} ${b} 0 0 0 ${x + a} ${bottom}L${x + aTop} ${lid}Z`;
  const shade = `M${x} ${lid}H${x + aTop}L${x + a} ${bottom}A${a} ${b} 0 0 1 ${x} ${bottom + b}Z`;
  return (
    <g className={className}>
      <path className="ik-face" d={wall} />
      <path className="ik-tint" d={shade} />
      {Array.from({ length: rings }, (_, index) => {
        const share = (index + 1) / (rings + 1);
        const ring = lid + (bottom - lid) * share;
        const ax = aTop + (a - aTop) * share;
        const ay = bTop + (b - bTop) * share;
        return (
          <path
            className="ik-line"
            d={`M${x - ax} ${ring}A${ax} ${ay} 0 0 0 ${x + ax} ${ring}`}
            key={share}
          />
        );
      })}
      <path className="ik-edge" d={wall} />
      <ellipse className="ik-face ik-top" cx={x} cy={lid} rx={aTop} ry={bTop} />
      {inset > 0 ? (
        <ellipse
          className="ik-detail"
          cx={x}
          cy={lid}
          rx={aTop * inset}
          ry={bTop * inset}
        />
      ) : null}
      {mark ? (
        <g transform={top(at[0], at[1], at[2] + h)}>
          <g className="fig-twist" style={{ transformOrigin: "0px 0px" }}>
            <path className="ik-line" d={`M0 0v${-rTop * 0.85}`} />
          </g>
        </g>
      ) : null}
    </g>
  );
}

/** A round head: a circle with a lid-coloured face. */
function Ball({
  at,
  className,
  r,
}: {
  readonly at: Vec3;
  readonly className?: string;
  readonly r: number;
}) {
  const [x, y] = project(...at);
  return (
    <g className={className}>
      <circle className="ik-face ik-top" cx={x} cy={y} r={r} />
      <circle className="ik-edge" cx={x} cy={y} r={r} />
    </g>
  );
}

/**
 * A box that stands in an opening: only the part above its floor shows. The
 * clip stays where it is while a motion lifts the box, so more of the box
 * comes out of the opening.
 */
function Sunk({
  solid,
  sunk,
}: {
  readonly solid: Extract<Solid, { type: "box" }>;
  readonly sunk: number;
}) {
  const id = useId();
  const { d, h, w, x, y, z } = solid.box;
  const [lx, ly] = project(x, y + d, z);
  const [bx, by] = project(x + w, y + d, z);
  const [rx, ry] = project(x + w, y, z);
  const rim = `M${lx} ${ly}L${bx} ${by}L${rx} ${ry}`;
  // Far above any lift: the opening has no upper end.
  const sky = Math.min(ly, ry) - (h + sunk) * 4;
  return (
    <g>
      <clipPath id={id}>
        <path d={`${rim}V${sky}H${lx}Z`} />
      </clipPath>
      <g clipPath={`url(#${id})`}>
        <Box
          {...solid.box}
          className={solid.className}
          front={solid.front}
          h={h + sunk}
          side={solid.side}
          top={solid.top}
          z={z - sunk}
        />
      </g>
      <path className="ik-line" d={rim} />
    </g>
  );
}

/** A list of solids as a drawing, in the order given. */
export function Solids({
  solids,
}: {
  readonly solids: readonly Solid[];
}): ReactNode {
  return solids.map((solid, index) => {
    const key = `${solid.type}-${index}`;
    switch (solid.type) {
      case "box":
        if (solid.sunk !== undefined) {
          return <Sunk key={key} solid={solid} sunk={solid.sunk} />;
        }
        return (
          <Box
            key={key}
            {...solid.box}
            className={solid.className}
            front={solid.front}
            side={solid.side}
            top={solid.top}
          />
        );
      case "drum":
        return <Drum key={key} solid={solid} />;
      case "ball":
        return (
          <Ball
            at={solid.at}
            className={solid.className}
            key={key}
            r={solid.r}
          />
        );
      case "small": {
        // The projection is linear, so a world copy that shrinks towards a
        // point is the drawing that shrinks towards that point on the page.
        const [fx, fy] = project(...solid.from);
        const [tx, ty] = project(...solid.to);
        return (
          // The class goes on an outer group: a motion sets a CSS transform,
          // which would replace the transform that makes the copy small.
          <g className={solid.className} key={key}>
            <g
              transform={`translate(${tx} ${ty}) scale(${solid.scale}) translate(${-fx} ${-fy})`}
            >
              <Solids solids={solid.solids} />
            </g>
          </g>
        );
      }
      default: {
        const unknown: never = solid;
        return unknown;
      }
    }
  });
}
