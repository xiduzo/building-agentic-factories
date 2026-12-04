/** The scene model: the full state of a diagram at one step. */

export interface Point {
  readonly x: number;
  readonly y: number;
}

export type Tone = "neutral" | "blue" | "green" | "amber" | "red" | "violet";

export type Shape = "box" | "pill" | "cylinder" | "diamond" | "stack" | "meter";

/** A part that stands somewhere. `at` is a grid position, not pixels. */
export interface NodePart {
  readonly at: Point;
  /**
   * A small line drawing inside the node, as SVG path data in a box of 24
   * by 24. Empty for none.
   */
  readonly glyph: string;
  readonly highlight: boolean;
  readonly id: string;
  /** The word from the kit, such as "model" or "queue". */
  readonly kind: string;
  readonly label: string;
  /** How full a meter or a stack is, from 0 to 1. */
  readonly level: number;
  /** A short remark drawn above the node. Empty for none. */
  readonly note: string;
  readonly shape: Shape;
  readonly tone: Tone;
  readonly type: "node";
}

/** A part that joins two nodes. */
export interface LinkPart {
  readonly dashed: boolean;
  readonly from: string;
  readonly highlight: boolean;
  readonly id: string;
  readonly label: string;
  readonly to: string;
  readonly type: "link";
}

/** A part that travels along a link. `at` runs from 0 (start) to 1 (end). */
export interface PacketPart {
  readonly at: number;
  readonly id: string;
  readonly label: string;
  readonly on: string;
  readonly tone: Tone;
  readonly type: "packet";
}

export type Part = NodePart | LinkPart | PacketPart;

export interface Scene {
  readonly links: readonly LinkPart[];
  readonly nodes: readonly NodePart[];
  readonly packets: readonly PacketPart[];
}
