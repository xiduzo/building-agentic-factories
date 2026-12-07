/** The scene model: the full state of a diagram at one step. */

export interface Point {
  readonly x: number;
  readonly y: number;
}

export type Tone = "neutral" | "blue" | "green" | "amber" | "red" | "violet";

export type Shape = "box" | "pill" | "cylinder" | "diamond" | "stack" | "meter";

/**
 * The isometric object a part is drawn as. Every kind has a block of its
 * own; a part names another block when its kind covers things that look
 * different, such as a calendar and a mail tool.
 */
export type Block =
  | "agent"
  | "calendar"
  | "checklist"
  | "console"
  | "controls"
  | "core"
  | "decider"
  | "crew"
  | "drum"
  | "envelope"
  | "filebox"
  | "judge"
  | "keycard"
  | "ledger"
  | "machine"
  | "model"
  | "page"
  | "pen"
  | "person"
  | "press"
  | "queue"
  | "rack"
  | "rail"
  | "server"
  | "sheets"
  | "table"
  | "team"
  | "terminal"
  | "toolbox"
  | "tray";

/** A part that stands somewhere. `at` is a grid position, not pixels. */
export interface NodePart {
  readonly at: Point;
  /** The object the isometric stage draws. The flat drawing ignores it. */
  readonly block: Block;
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

/**
 * One message of the flow: work that runs along a link one time. `label`
 * names the work; empty takes the name from the link.
 */
export interface Hop {
  readonly label: string;
  readonly on: string;
  /** The colour of the work of this message. Red: a negative outcome. */
  readonly tone?: Tone;
}

/**
 * The flow of a scene, written out: every message in its order. A link can
 * carry work more than one time, as in a loop.
 */
export interface FlowPart {
  readonly hops: readonly Hop[];
  readonly id: "flow";
  readonly type: "flow";
}

export type Part = NodePart | LinkPart | PacketPart | FlowPart;

export interface Scene {
  /**
   * The messages of the flow, in their order. Empty for a scene in which
   * each link carries work one time, in the order of the links.
   */
  readonly flow: readonly Hop[];
  readonly links: readonly LinkPart[];
  readonly nodes: readonly NodePart[];
  readonly packets: readonly PacketPart[];
}
