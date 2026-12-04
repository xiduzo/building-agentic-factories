import type { ReactNode } from "react";
import type { Box3, Vec3 } from "react-isokit";
import { Box, project } from "react-isokit";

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
      readonly type: "box";
    })
  | {
      /** The centre of the bottom face. */
      readonly at: Vec3;
      readonly h: number;
      /** A smaller circle on the lid, as a share of the lid. 0 for none. */
      readonly inset: number;
      /** The radius at the bottom. */
      readonly r: number;
      /** Lines around the drum, as on a stack of disks. */
      readonly rings: number;
      /** The radius at the top: smaller than `r` for a cone. */
      readonly rTop: number;
      readonly type: "drum";
    }
  | { readonly at: Vec3; readonly r: number; readonly type: "ball" };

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
  const { at, h, inset, r, rings, rTop } = solid;
  const a = r * ELLIPSE_X;
  const b = r * ELLIPSE_Y;
  const aTop = rTop * ELLIPSE_X;
  const bTop = rTop * ELLIPSE_Y;
  const [x, bottom] = project(at[0], at[1], at[2]);
  const [, lid] = project(at[0], at[1], at[2] + h);
  const wall = `M${x - aTop} ${lid}L${x - a} ${bottom}A${a} ${b} 0 0 0 ${x + a} ${bottom}L${x + aTop} ${lid}Z`;
  const shade = `M${x} ${lid}H${x + aTop}L${x + a} ${bottom}A${a} ${b} 0 0 1 ${x} ${bottom + b}Z`;
  return (
    <g>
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
    </g>
  );
}

/** A round head: a circle with a lid-coloured face. */
function Ball({ at, r }: { readonly at: Vec3; readonly r: number }) {
  const [x, y] = project(...at);
  return (
    <g>
      <circle className="ik-face ik-top" cx={x} cy={y} r={r} />
      <circle className="ik-edge" cx={x} cy={y} r={r} />
    </g>
  );
}

/** A list of solids as a drawing, in the order given. */
export function Solids({ solids }: { readonly solids: readonly Solid[] }) {
  return solids.map((solid, index) => {
    const key = `${solid.type}-${index}`;
    switch (solid.type) {
      case "box":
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
        return <Ball at={solid.at} key={key} r={solid.r} />;
      default: {
        const unknown: never = solid;
        return unknown;
      }
    }
  });
}
