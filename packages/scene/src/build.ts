import type {
  Hop,
  LinkPart,
  NodePart,
  PacketPart,
  Part,
  Scene,
} from "./model.ts";

/** Build a scene from its parts, in any order. */
export const scene = (...parts: readonly Part[]): Scene => {
  const nodes: NodePart[] = [];
  const links: LinkPart[] = [];
  const packets: PacketPart[] = [];
  let flow: readonly Hop[] = [];
  for (const part of parts) {
    if (part.type === "node") {
      nodes.push(part);
    } else if (part.type === "link") {
      links.push(part);
    } else if (part.type === "packet") {
      packets.push(part);
    } else {
      flow = part.hops;
    }
  }
  return { flow, links, nodes, packets };
};

const duplicates = (ids: readonly string[]): string[] => {
  const seen = new Set<string>();
  const twice = new Set<string>();
  for (const id of ids) {
    if (seen.has(id)) {
      twice.add(id);
    }
    seen.add(id);
  }
  return [...twice];
};

const inUnitRange = (value: number): boolean => value >= 0 && value <= 1;

/**
 * The problems in a scene, as sentences. An empty list means the scene is
 * sound: ids are unique, every link joins two nodes that exist, every packet
 * rides a link that exists.
 */
export const check = (input: Scene): string[] => {
  const problems: string[] = [];
  const ids = [
    ...input.nodes.map((part) => part.id),
    ...input.links.map((part) => part.id),
    ...input.packets.map((part) => part.id),
  ];
  for (const id of duplicates(ids)) {
    problems.push(`part id "${id}" is used more than once`);
  }
  const nodeIds = new Set(input.nodes.map((part) => part.id));
  const linkIds = new Set(input.links.map((part) => part.id));
  for (const node of input.nodes) {
    if (!inUnitRange(node.level)) {
      problems.push(`node "${node.id}" has a level outside 0..1`);
    }
  }
  for (const link of input.links) {
    for (const end of [link.from, link.to]) {
      if (!nodeIds.has(end)) {
        problems.push(`link "${link.id}" joins "${end}", which is not a node`);
      }
    }
  }
  for (const packet of input.packets) {
    if (!linkIds.has(packet.on)) {
      problems.push(
        `packet "${packet.id}" rides "${packet.on}", which is not a link`
      );
    }
    if (!inUnitRange(packet.at)) {
      problems.push(`packet "${packet.id}" has a position outside 0..1`);
    }
  }
  for (const hop of input.flow) {
    if (!linkIds.has(hop.on)) {
      problems.push(`the flow runs on "${hop.on}", which is not a link`);
    }
  }
  return problems;
};

/**
 * A change that a lever makes to the scene of its step: parts to put in,
 * each in the place of the part with the same id, and ids of parts to take
 * out. A node that goes takes its links with it, and a link its packets
 * and its messages in the flow. A flow that is put in takes the place of
 * the flow of the scene.
 */
export interface SceneChange {
  readonly put?: readonly Part[];
  readonly take?: readonly string[];
}

const putInto = <T extends { readonly id: string }>(
  parts: readonly T[],
  put: readonly T[]
): T[] => {
  const byId = new Map(put.map((part) => [part.id, part]));
  const kept = parts.map((part) => byId.get(part.id) ?? part);
  const known = new Set(parts.map((part) => part.id));
  return [...kept, ...put.filter((part) => !known.has(part.id))];
};

/**
 * The links with new ones put in. The flow pulses links in their order, so
 * a new link goes in before the first link that leaves the part it points
 * into: work arrives at a part before it goes on. With no such link, it goes
 * at the end.
 */
const putLinks = (
  links: readonly LinkPart[],
  put: readonly LinkPart[]
): LinkPart[] => {
  const known = new Set(links.map((part) => part.id));
  const added = put.filter((part) => !known.has(part.id));
  const before = (link: LinkPart): LinkPart[] =>
    added.filter(
      (part) => links.find((other) => other.from === part.to) === link
    );
  const placed = new Set(links.flatMap(before).map((part) => part.id));
  return [
    ...putInto(links, put)
      .filter((part) => known.has(part.id))
      .flatMap((part, at) => {
        const old = links[at];
        return old === undefined ? [part] : [...before(old), part];
      }),
    ...added.filter((part) => !placed.has(part.id)),
  ];
};

/** The scene with each change made in turn. Pure. */
export const alter = (base: Scene, ...changes: readonly SceneChange[]): Scene =>
  changes.reduce<Scene>((current, item) => {
    const put = scene(...(item.put ?? []));
    const flows = (item.put ?? []).some((part) => part.type === "flow");
    const taken = new Set(item.take ?? []);
    const nodes = putInto(current.nodes, put.nodes).filter(
      (part) => !taken.has(part.id)
    );
    const links = putLinks(current.links, put.links).filter(
      (part) =>
        !(taken.has(part.id) || taken.has(part.from) || taken.has(part.to))
    );
    const gone = new Set(
      current.links
        .filter((part) => !links.some((kept) => kept.id === part.id))
        .map((part) => part.id)
    );
    const packets = putInto(current.packets, put.packets).filter(
      (part) => !(taken.has(part.id) || gone.has(part.on))
    );
    const flow = (flows ? put.flow : current.flow).filter(
      (hop) => !gone.has(hop.on)
    );
    return { flow, links, nodes, packets };
  }, base);
