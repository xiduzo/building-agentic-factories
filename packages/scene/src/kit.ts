import type {
  Block,
  LinkPart,
  NodePart,
  PacketPart,
  Shape,
  Tone,
} from "./model.ts";

/**
 * The kit: the fixed set of node, link and packet kinds this course draws
 * with. A lesson uses these builders and nothing else from the engine.
 */

export interface NodeOptions {
  /** Grid position as [column, row]. */
  readonly at: readonly [number, number];
  /** Another object than the one the kind is drawn as by default. */
  readonly block?: Block;
  readonly highlight?: boolean;
  readonly label?: string;
  readonly level?: number;
  readonly note?: string;
  readonly tone?: Tone;
}

type NodeBuilder = (id: string, options: NodeOptions) => NodePart;

interface Kind {
  /** The object a part of this kind is drawn as, unless it names another. */
  readonly block: Block;
  /** Path data in a box of 24 by 24. */
  readonly glyph?: string;
  readonly label: string;
  readonly name: string;
  readonly shape: Shape;
  readonly tone: Tone;
}

const nodeKind =
  (kind: Kind): NodeBuilder =>
  (id, options) => ({
    at: { x: options.at[0], y: options.at[1] },
    block: options.block ?? kind.block,
    glyph: kind.glyph ?? "",
    highlight: options.highlight ?? false,
    id,
    kind: kind.name,
    label: options.label ?? kind.label,
    level: options.level ?? 0,
    note: options.note ?? "",
    shape: kind.shape,
    tone: options.tone ?? kind.tone,
    type: "node",
  });

/** A person: the learner's stand-in, a reviewer, an approver. */
export const human = nodeKind({
  block: "person",
  glyph:
    "M12 11a3.5 3.5 0 1 0 0-7a3.5 3.5 0 0 0 0 7zM5 20c.8-3.6 3.6-5.5 7-5.5s6.2 1.9 7 5.5",
  label: "You",
  name: "human",
  shape: "pill",
  tone: "amber",
});
/** A language model: text in, text out. */
export const model = nodeKind({
  block: "model",
  glyph: "M12 3l2.2 6.8L21 12l-6.8 2.2L12 21l-2.2-6.8L3 12l6.8-2.2z",
  label: "Model",
  name: "model",
  shape: "diamond",
  tone: "violet",
});
/** A program around the model: a chat app, a harness. */
export const app = nodeKind({
  block: "console",
  glyph: "M4 6h16v12H4zM4 10h16M7 8h.01M10 8h.01",
  label: "App",
  name: "app",
  shape: "box",
  tone: "blue",
});
/** Something an agent can call. */
export const tool = nodeKind({
  block: "toolbox",
  glyph: "M13 3L6 13h5l-1 8l7-10h-5z",
  label: "Tool",
  name: "tool",
  shape: "box",
  tone: "green",
});
/** A model in a loop with tools. */
export const agent = nodeKind({
  block: "agent",
  glyph: "M5 12a7 7 0 0 1 12-5M19 12a7 7 0 0 1-12 5M17 3v4h-4M7 21v-4h4",
  label: "Agent",
  name: "agent",
  shape: "pill",
  tone: "violet",
});
/** Work that waits. `level` is how full it is. */
export const queue = nodeKind({
  block: "queue",
  label: "Queue",
  name: "queue",
  shape: "stack",
  tone: "neutral",
});
/** A fixed step of a factory line. */
export const station = nodeKind({
  block: "machine",
  glyph: "M4 19h16M6 19V10l4 3v-3l4 3V6h4v13",
  label: "Station",
  name: "station",
  shape: "box",
  tone: "neutral",
});
/** A check that lets work through or sends it back. */
export const gate = nodeKind({
  block: "gate",
  glyph:
    "M12 4l6 2.5V11c0 3.8-2.5 6.8-6 8.5C8.5 17.8 6 14.8 6 11V6.5zM9.5 11.5l2 2l3.5-3.5",
  label: "Gate",
  name: "gate",
  shape: "diamond",
  tone: "amber",
});
/** A closed place where an agent may act. */
export const sandbox = nodeKind({
  block: "pen",
  glyph: "M4 4h16v16H4zM9 9h6v6H9z",
  label: "Sandbox",
  name: "sandbox",
  shape: "box",
  tone: "green",
});
/** Stored code or stored state. */
export const repository = nodeKind({
  block: "drum",
  label: "Repository",
  name: "repository",
  shape: "cylinder",
  tone: "blue",
});
/** Written text the model reads: an instruction file, a skill. */
export const instructions = nodeKind({
  block: "sheets",
  glyph: "M7 3h7l4 4v14H7zM14 3v4h4M10 12h5M10 16h5",
  label: "Instructions",
  name: "instructions",
  shape: "box",
  tone: "amber",
});
/** A context window. `level` is how full it is. */
export const contextWindow = nodeKind({
  block: "tray",
  label: "Window",
  name: "window",
  shape: "meter",
  tone: "blue",
});

export interface LinkOptions {
  readonly dashed?: boolean;
  readonly highlight?: boolean;
  readonly label?: string;
}

export const link = (
  id: string,
  from: string,
  to: string,
  options: LinkOptions = {}
): LinkPart => ({
  dashed: options.dashed ?? false,
  from,
  highlight: options.highlight ?? false,
  id,
  label: options.label ?? "",
  to,
  type: "link",
});

const HALFWAY = 0.5;

export interface PacketOptions {
  /** Where on the link, from 0 (start) to 1 (end). Default: halfway. */
  readonly at?: number;
  readonly label?: string;
  readonly tone?: Tone;
}

export const packet = (
  id: string,
  on: string,
  options: PacketOptions = {}
): PacketPart => ({
  at: options.at ?? HALFWAY,
  id,
  label: options.label ?? "",
  on,
  tone: options.tone ?? "amber",
  type: "packet",
});
