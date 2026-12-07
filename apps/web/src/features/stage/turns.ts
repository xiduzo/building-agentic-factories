import type { Scene } from "@factories/scene/model";

/** One turn of a link: its place in the flow and the name of its work. */
export interface Turn {
  readonly at: number;
  /** The name of the work, or empty when the flow gives none. */
  readonly label: string;
}

export interface Turns {
  /** The turns of each link that carries work, by link id. */
  readonly byLink: ReadonlyMap<string, readonly Turn[]>;
  /** How many turns the flow has. */
  readonly size: number;
}

/**
 * The turns of each link in the flow, by link id. A scene with a flow has
 * one turn for each of its messages, so a link can have many. Without a
 * flow, the links that carry work have one turn each, in the order the
 * lesson lists them. A dashed link carries no work in its step, so it has
 * no turn: no block runs along it and nothing arrives at its end.
 */
export const turnsOf = (current: {
  readonly flow: Scene["flow"];
  readonly links: readonly {
    readonly dashed: boolean;
    readonly id: string;
  }[];
}): Turns => {
  const live = new Set(
    current.links.filter((link) => !link.dashed).map((link) => link.id)
  );
  const hops =
    current.flow.length > 0
      ? current.flow.filter((each) => live.has(each.on))
      : [...live].map((on) => ({ label: "", on }));
  const byLink = new Map<string, Turn[]>();
  for (const [at, each] of hops.entries()) {
    byLink.set(each.on, [
      ...(byLink.get(each.on) ?? []),
      { at, label: each.label },
    ]);
  }
  return { byLink, size: hops.length };
};

/** The first time the flow touches a part. */
export interface Touch {
  /** Work arrives at the part. If not, the part sends it. */
  readonly arrives: boolean;
  /** The turn of that work. */
  readonly at: number;
}

/**
 * The first touch of each part the flow touches, by part id: the first
 * turn that brings work to it or that it sends work in. A part that no
 * turn touches is not in the map.
 */
export const touchesOf = (current: {
  readonly flow: Scene["flow"];
  readonly links: readonly {
    readonly dashed: boolean;
    readonly from: string;
    readonly id: string;
    readonly to: string;
  }[];
}): ReadonlyMap<string, Touch> => {
  const { byLink } = turnsOf(current);
  const touches = new Map<string, Touch>();
  const touch = (part: string, next: Touch) => {
    const before = touches.get(part);
    if (before === undefined || next.at < before.at) {
      touches.set(part, next);
    }
  };
  for (const link of current.links) {
    const first = byLink.get(link.id)?.[0];
    if (first !== undefined) {
      touch(link.from, { arrives: false, at: first.at });
      touch(link.to, { arrives: true, at: first.at });
    }
  }
  return touches;
};
