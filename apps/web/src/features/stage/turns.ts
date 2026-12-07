import type { Scene, Tone } from "@factories/scene/model";

/** One turn of a link: its place in the flow and the name of its work. */
export interface Turn {
  readonly at: number;
  /** The name of the work, or empty when the flow gives none. */
  readonly label: string;
  /** The tone the flow gives the work, if it gives one. */
  readonly tone: Tone | undefined;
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
      : [...live].map((on): Scene["flow"][number] => ({ label: "", on }));
  const byLink = new Map<string, Turn[]>();
  for (const [at, each] of hops.entries()) {
    byLink.set(each.on, [
      ...(byLink.get(each.on) ?? []),
      { at, label: each.label, tone: each.tone },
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
  /** The flow gives that work a red tone: it is a negative result. */
  readonly red: boolean;
}

/**
 * Every touch of each part the flow touches, by part id, in the order of
 * the flow: each turn that brings work to it or that it sends work in. A
 * part that no turn touches is not in the map.
 */
export const visitsOf = (current: {
  readonly flow: Scene["flow"];
  readonly links: readonly {
    readonly dashed: boolean;
    readonly from: string;
    readonly id: string;
    readonly to: string;
  }[];
}): ReadonlyMap<string, readonly Touch[]> => {
  const { byLink } = turnsOf(current);
  const all: { readonly part: string; readonly touch: Touch }[] = [];
  for (const link of current.links) {
    for (const turn of byLink.get(link.id) ?? []) {
      all.push(
        {
          part: link.from,
          touch: { arrives: false, at: turn.at, red: turn.tone === "red" },
        },
        {
          part: link.to,
          touch: { arrives: true, at: turn.at, red: turn.tone === "red" },
        }
      );
    }
  }
  const visits = new Map<string, Touch[]>();
  for (const { part, touch } of all.toSorted(
    (a, b) => a.touch.at - b.touch.at
  )) {
    visits.set(part, [...(visits.get(part) ?? []), touch]);
  }
  return visits;
};

/** The parts that give a verdict: a negative one shows on the part itself. */
const VERDICT_KINDS: ReadonlySet<string> = new Set(["check", "judge"]);

/** One outcome a verdict station sends: its turn and whether it is negative. */
export interface Verdict {
  readonly at: number;
  readonly red: boolean;
}

/**
 * Whether a turn of a link carries a negative outcome: a red message of the
 * flow, or the red packet that rests on the link. A packet is one message,
 * so it names the tone only of a link with one turn.
 */
export const isRed = (
  turn: Turn,
  turns: number,
  packet: Tone | undefined
): boolean =>
  turn.tone === "red" ||
  (turn.tone === undefined && turns === 1 && packet === "red");

/**
 * The outcomes each verdict station sends, by part id, in the order of the
 * flow: each turn of a link the station sends work in. The station shows
 * its last outcome, so it fails when a negative one leaves it and recovers
 * when a later one passes. A station that sends no negative outcome is not
 * in the map.
 */
export const verdictsOf = (current: {
  readonly flow: Scene["flow"];
  readonly links: readonly {
    readonly dashed: boolean;
    readonly from: string;
    readonly id: string;
    readonly to: string;
  }[];
  readonly nodes: readonly { readonly id: string; readonly kind: string }[];
  readonly packets: readonly { readonly on: string; readonly tone: Tone }[];
}): ReadonlyMap<string, readonly Verdict[]> => {
  const { byLink } = turnsOf(current);
  const stations = new Set(
    current.nodes
      .filter((node) => VERDICT_KINDS.has(node.kind))
      .map((node) => node.id)
  );
  const packets = new Map(
    current.packets.map((packet) => [packet.on, packet.tone])
  );
  const verdicts = new Map<string, Verdict[]>();
  for (const link of current.links) {
    if (!stations.has(link.from)) {
      continue;
    }
    const own = byLink.get(link.id) ?? [];
    verdicts.set(link.from, [
      ...(verdicts.get(link.from) ?? []),
      ...own.map((turn) => ({
        at: turn.at,
        red: isRed(turn, own.length, packets.get(link.id)),
      })),
    ]);
  }
  return new Map(
    [...verdicts]
      .filter(([, all]) => all.some((each) => each.red))
      .map(([part, all]) => [part, all.toSorted((a, b) => a.at - b.at)])
  );
};
