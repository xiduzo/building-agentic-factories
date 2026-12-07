import type { Hop, LinkPart, NodePart, PacketPart, Scene } from "./model.ts";
import type { Change, Transition } from "./plan.ts";
import { plan } from "./plan.ts";

export type FrameNode = NodePart & { readonly opacity: number };
export type FrameLink = LinkPart & { readonly opacity: number };
export type FramePacket = PacketPart & { readonly opacity: number };

/** The picture at one moment of a transition. */
export interface Frame {
  /** The flow of the scene whose links the frame shows. */
  readonly flow: readonly Hop[];
  readonly links: readonly FrameLink[];
  readonly nodes: readonly FrameNode[];
  readonly packets: readonly FramePacket[];
}

const HALF = 0.5;
const PACKET_FADE = 4;

const clamp = (value: number): number => Math.min(1, Math.max(0, value));

/** Slow start, slow end. */
const ease = (t: number): number =>
  t < HALF ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2;

const lerp = (from: number, to: number, t: number): number =>
  from + (to - from) * t;

const nodeAt = (change: Change<NodePart>, t: number): FrameNode => {
  if (change.kind === "enter") {
    return { ...change.to, opacity: t };
  }
  if (change.kind === "leave") {
    return { ...change.from, opacity: 1 - t };
  }
  // Position and level move smoothly. Words and colours switch halfway.
  const words = t < HALF ? change.from : change.to;
  return {
    ...words,
    at: {
      x: lerp(change.from.at.x, change.to.at.x, t),
      y: lerp(change.from.at.y, change.to.at.y, t),
    },
    level: lerp(change.from.level, change.to.level, t),
    opacity: 1,
  };
};

const linkAt = (change: Change<LinkPart>, t: number): FrameLink => {
  if (change.kind === "enter") {
    return { ...change.to, opacity: t };
  }
  if (change.kind === "leave") {
    return { ...change.from, opacity: 1 - t };
  }
  return { ...(t < HALF ? change.from : change.to), opacity: 1 };
};

const packetAt = (change: Change<PacketPart>, t: number): FramePacket => {
  if (change.kind === "enter") {
    // A new packet travels from the start of its link to its place.
    return {
      ...change.to,
      at: lerp(0, change.to.at, t),
      opacity: clamp(t * PACKET_FADE),
    };
  }
  if (change.kind === "leave") {
    return { ...change.from, opacity: 1 - t };
  }
  if (change.from.on !== change.to.on) {
    return { ...(t < HALF ? change.from : change.to), opacity: 1 };
  }
  return {
    ...(t < HALF ? change.from : change.to),
    at: lerp(change.from.at, change.to.at, t),
    opacity: 1,
  };
};

/**
 * The picture at time `t` of a transition, where 0 is the first scene and 1
 * is the second. Time outside 0..1 is clamped.
 */
export const frame = (transition: Transition, t: number): Frame => {
  const eased = ease(clamp(t));
  return {
    flow: eased < HALF ? transition.flow.from : transition.flow.to,
    links: transition.links.map((change) => linkAt(change, eased)),
    nodes: transition.nodes.map((change) => nodeAt(change, eased)),
    packets: transition.packets.map((change) => packetAt(change, eased)),
  };
};

/** A scene at rest, as a frame. */
export const still = (input: Scene): Frame => frame(plan(input, input), 1);
