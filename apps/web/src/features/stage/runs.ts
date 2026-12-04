import type { Vec3 } from "react-isokit";
import { project } from "react-isokit";
import { PAD } from "./blocks";

/**
 * The run of a link: the stretch of floor between two pads that its line
 * covers, and that the work travels. A link starts clear of the pad it
 * leaves and ends, with an arrowhead, clear of the pad it reaches.
 */

/** The floor left free between a pad and the end of a line. */
const CLEAR = 8;
/** How far a line steps aside when another runs the other way. */
const LANE = 12;
/** A run never takes more than this share of the way from each end. */
const MOST = 0.45;
const HEAD_LENGTH = 11;
const HEAD_HALF = 4.5;

export interface Run {
  readonly from: Vec3;
  /** For a two-way link: the unit step on the floor to its own lane. */
  readonly side?: Vec3;
  readonly to: Vec3;
}

interface Ends {
  readonly from: string;
  readonly id: string;
  readonly to: string;
}

/**
 * The links that share their two parts with a link the other way. Each of
 * the two keeps to its own side, so a reader sees both.
 */
export const twoWayOf = (links: readonly Ends[]): ReadonlySet<string> => {
  const ways = new Set(links.map((link) => `${link.from}>${link.to}`));
  return new Set(
    links
      .filter((link) => ways.has(`${link.to}>${link.from}`))
      .map((link) => link.id)
  );
};

/** The run between the centres of two pads. */
export const runOf = (from: Vec3, to: Vec3, twoWay: boolean): Run => {
  const dx = to[0] - from[0];
  const dy = to[1] - from[1];
  const length = Math.hypot(dx, dy);
  if (length === 0) {
    return { from, to };
  }
  const reach = Math.min(
    MOST,
    (PAD / 2 + CLEAR) / Math.max(Math.abs(dx), Math.abs(dy))
  );
  const aside = twoWay ? LANE / length : 0;
  const ax = -dy * aside;
  const ay = dx * aside;
  const ends: Run = {
    from: [from[0] + dx * reach + ax, from[1] + dy * reach + ay, 0],
    to: [to[0] - dx * reach + ax, to[1] - dy * reach + ay, 0],
  };
  return twoWay ? { ...ends, side: [-dy / length, dx / length, 0] } : ends;
};

/** A place on a run, from 0 (its start) to 1 (its end). */
export const along = (run: Run, t: number): Vec3 => [
  run.from[0] + (run.to[0] - run.from[0]) * t,
  run.from[1] + (run.to[1] - run.from[1]) * t,
  0,
];

/** The arrowhead at the end of a run, flat on the floor, as path data. */
export const headOf = (run: Run): string => {
  const dx = run.to[0] - run.from[0];
  const dy = run.to[1] - run.from[1];
  const length = Math.hypot(dx, dy);
  if (length === 0) {
    return "";
  }
  const ux = dx / length;
  const uy = dy / length;
  const bx = run.to[0] - ux * HEAD_LENGTH;
  const by = run.to[1] - uy * HEAD_LENGTH;
  const corners = [
    project(run.to[0], run.to[1], 0),
    project(bx - uy * HEAD_HALF, by + ux * HEAD_HALF, 0),
    project(bx + uy * HEAD_HALF, by - ux * HEAD_HALF, 0),
  ];
  return `M${corners.map(([x, y]) => `${x} ${y}`).join("L")}Z`;
};
