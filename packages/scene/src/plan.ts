import type { Hop, LinkPart, NodePart, PacketPart, Scene } from "./model.ts";

/** What happens to one part between two scenes. */
export type Change<T> =
  | { readonly kind: "enter"; readonly to: T }
  | { readonly kind: "leave"; readonly from: T }
  | { readonly kind: "stay"; readonly from: T; readonly to: T };

export interface Transition {
  /** The flow of each scene. A flow does not change part by part. */
  readonly flow: {
    readonly from: readonly Hop[];
    readonly to: readonly Hop[];
  };
  readonly links: readonly Change<LinkPart>[];
  readonly nodes: readonly Change<NodePart>[];
  readonly packets: readonly Change<PacketPart>[];
}

const changes = <T extends { readonly id: string }>(
  from: readonly T[],
  to: readonly T[]
): Change<T>[] => {
  const before = new Map(from.map((part) => [part.id, part]));
  const after = new Set(to.map((part) => part.id));
  const result: Change<T>[] = [];
  for (const part of to) {
    const earlier = before.get(part.id);
    result.push(
      earlier === undefined
        ? { kind: "enter", to: part }
        : { from: earlier, kind: "stay", to: part }
    );
  }
  for (const part of from) {
    if (!after.has(part.id)) {
      result.push({ from: part, kind: "leave" });
    }
  }
  return result;
};

/**
 * Work out the change from one scene to the next. Parts are matched by id:
 * a part in both scenes stays (and may move or change), a part only in `to`
 * enters, a part only in `from` leaves.
 */
export const plan = (from: Scene, to: Scene): Transition => ({
  flow: { from: from.flow, to: to.flow },
  links: changes(from.links, to.links),
  nodes: changes(from.nodes, to.nodes),
  packets: changes(from.packets, to.packets),
});
