import type {
  Block,
  FlowPart,
  Hop,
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
/**
 * A language model: text in, text out. Its block shows the two settings of
 * a call on it. A part names the `core` block for a model alone, until the
 * course has shown those settings.
 */
export const model = nodeKind({
  block: "model",
  glyph: "M12 3l2.2 6.8L21 12l-6.8 2.2L12 21l-2.2-6.8L3 12l6.8-2.2z",
  label: "Model",
  name: "model",
  shape: "diamond",
  tone: "violet",
});
/**
 * A decision model: a model that only picks. It reads a text and questions
 * with fixed answers, and returns one answer and a probability for each.
 * It writes no text and calls no tool. It has no settings of a call, so
 * its block is the sealed block with a tick on its lid, not a star.
 */
export const decider = nodeKind({
  block: "decider",
  glyph: "M12 3l9 9l-9 9l-9-9zM8 12l3 3l5-6",
  label: "Decision model",
  name: "decider",
  shape: "diamond",
  tone: "violet",
});
/**
 * A program a person uses that calls a model: a chat app. It holds no loop
 * and no tools; a program that does is a harness.
 */
export const app = nodeKind({
  block: "console",
  glyph: "M4 6h16v12H4zM4 10h16M7 8h.01M10 8h.01",
  label: "App",
  name: "app",
  shape: "box",
  tone: "blue",
});
/**
 * The program that runs a model in a loop: it calls the model, runs the
 * tools that the model asks for, keeps the context and applies the
 * guardrails. A model and a harness together make an agent.
 */
export const harness = nodeKind({
  block: "rack",
  glyph: "M5 4h14v16H5zM5 9h14M5 14h14M15 6.5h.01M15 11.5h.01M15 16.5h.01",
  label: "Harness",
  name: "harness",
  shape: "box",
  tone: "blue",
});
/**
 * Plain code: it runs the same way every time, and no model chooses what
 * it does. A rule, a router, a schedule, an orchestrator, a step of a
 * workflow. A step that needs a model has a link to that model. It is
 * drawn as the machine, as a station is: all plain code has one block.
 */
export const script = nodeKind({
  block: "machine",
  glyph: "M4 5h16v14H4zM7 10l3 2l-3 2M12 15h5",
  label: "Script",
  name: "script",
  shape: "box",
  tone: "neutral",
});
/**
 * A system outside the factory that the work goes into or comes from: a
 * ticket system, a bank, a team chat.
 */
export const system = nodeKind({
  block: "console",
  glyph: "M4 5h16v10H4zM9 19h6M12 15v4",
  label: "System",
  name: "system",
  shape: "box",
  tone: "neutral",
});
/**
 * Something an agent can call: an action. It is drawn as a toolbox with
 * the sign of what it acts on; `block` names that object.
 */
export const tool = nodeKind({
  block: "toolbox",
  glyph: "M13 3L6 13h5l-1 8l7-10h-5z",
  label: "Tool",
  name: "tool",
  shape: "box",
  tone: "green",
});
/**
 * A model and a harness that runs it on a task: the model decides, the
 * harness loops, runs the tools and applies the guardrails. The agent
 * block is the cabinet of the harness with a model layer on it.
 */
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
/** A fixed step of a factory line: plain code that calls no model. */
export const station = nodeKind({
  block: "machine",
  glyph: "M4 19h16M6 19V10l4 3v-3l4 3V6h4v13",
  label: "Station",
  name: "station",
  shape: "box",
  tone: "neutral",
});
/**
 * A hard check: code that passes or fails work, the same way every time,
 * such as lint, a type check or a test. Nothing it checks for gets past,
 * but it can check only what code can test. It is drawn as a verdict
 * station with a script on its seat; `block` names another decider.
 */
export const check = nodeKind({
  block: "press",
  glyph: "M5 5h14v14H5zM8.5 12l2.5 2.5l4.5-5",
  label: "Check",
  name: "check",
  shape: "diamond",
  tone: "amber",
});
/**
 * A judge: a model that reads work and passes or fails it. It covers what
 * code cannot test, and it can be wrong. It is drawn as the same verdict
 * station as a check, with a model on its seat; `block` names another
 * decider, such as `person`.
 */
export const judge = nodeKind({
  block: "judge",
  glyph:
    "M12 3l1.6 4.9l4.9 1.6l-4.9 1.6L12 16l-1.6-4.9l-4.9-1.6l4.9-1.6zM6 20h12",
  label: "Judge",
  name: "judge",
  shape: "diamond",
  tone: "amber",
});
/**
 * A guardrail: a rule the harness applies before an action, such as a
 * permission, a limit or a lock. The action goes through or it stops.
 */
export const guardrail = nodeKind({
  block: "rail",
  glyph: "M6 3h12v18H6zM10 7h4v10h-4zM10 7h4v4h-4z",
  label: "Guardrail",
  name: "guardrail",
  shape: "diamond",
  tone: "amber",
});
/** A computer that work runs on: a laptop, a build machine. */
export const machine = nodeKind({
  block: "server",
  glyph: "M6 3h12v18H6zM9 7h6M9 10h6M12 17h.01",
  label: "Machine",
  name: "machine",
  shape: "box",
  tone: "neutral",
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
/**
 * Written text the model reads: an instruction file, a skill. It is
 * advice: it changes what the model does, but it stops nothing.
 */
export const instructions = nodeKind({
  block: "sheets",
  glyph: "M7 3h7l4 4v14H7zM14 3v4h4M10 12h5M10 16h5",
  label: "Instructions",
  name: "instructions",
  shape: "box",
  tone: "amber",
});
/**
 * A value the sender gives with a call: which model, how much effort. It
 * is not text the model reads. `level` is where the setting stands, from
 * its lowest value (0) to its highest (1).
 */
export const setting = nodeKind({
  block: "controls",
  glyph: "M4 7h16M4 12h16M4 17h16M9 5v4M15 10v4M7 15v4",
  label: "Setting",
  name: "setting",
  shape: "box",
  tone: "neutral",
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

/**
 * One message of a flow: work on a link, with a name of its own or the link's.
 * Give it the tone "red" when the message is a negative outcome.
 */
export const hop = (on: string, label = "", tone?: Tone): Hop =>
  tone === undefined ? { label, on } : { label, on, tone };

/**
 * The flow of a scene, written out message by message. Use it when a link
 * carries work more than one time: a loop that calls the model again after
 * each tool result. Without it, each link carries work one time, in the
 * order of the links.
 */
export const flow = (...hops: readonly Hop[]): FlowPart => ({
  hops,
  id: "flow",
  type: "flow",
});
