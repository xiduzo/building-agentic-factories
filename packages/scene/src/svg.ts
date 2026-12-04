import type { Frame, FrameLink, FrameNode, FramePacket } from "./frame.ts";
import type { Point, Scene } from "./model.ts";
import type { Theme } from "./theme.ts";

export type Projection = "flat" | "isometric";

/** The grid area a drawing covers, so every frame of a lesson fits one box. */
export interface Extent {
  readonly maxX: number;
  readonly maxY: number;
  readonly minX: number;
  readonly minY: number;
}

export interface View {
  readonly extent: Extent;
  readonly projection: Projection;
  readonly theme: Theme;
}

const CELL_WIDTH = 190;
const CELL_HEIGHT = 180;
const ISO_X = 0.62;
const ISO_Y = 0.5;
const PADDING_X = 90;
const PADDING_TOP = 70;
const PADDING_BOTTOM = 80;
const NODE_WIDTH = 116;
const NODE_HEIGHT = 56;
const METER_WIDTH = 60;
const METER_HEIGHT = 92;
const CORNER = 4;
const STACK_ROWS = 4;
const CAP = 9;
const PACKET_RADIUS = 8;
const LABEL_GAP = 20;
const LABEL_ROOM = 26;
const SIDE_GAP = 14;
const NOTE_GAP = 12;
/** How far a line steps aside when another link runs the other way. */
const LANE = 7;
const PRECISION = 100;

const round = (value: number): number =>
  Math.round(value * PRECISION) / PRECISION;

const ESCAPES: Readonly<Record<string, string>> = {
  '"': "&quot;",
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
};

const escapeText = (raw: string): string =>
  raw.replace(/[&<>"]/gu, (character) => ESCAPES[character] ?? character);

const project = (point: Point, projection: Projection): Point =>
  projection === "flat"
    ? { x: point.x * CELL_WIDTH, y: point.y * CELL_HEIGHT }
    : {
        x: (point.x - point.y) * CELL_WIDTH * ISO_X,
        y: (point.x + point.y) * CELL_HEIGHT * ISO_Y,
      };

/** The grid area that holds every node of every given scene. */
export const extentOf = (scenes: readonly Scene[]): Extent => {
  const points = scenes.flatMap((item) => item.nodes.map((node) => node.at));
  if (points.length === 0) {
    return { maxX: 0, maxY: 0, minX: 0, minY: 0 };
  }
  const xs = points.map((point) => point.x);
  const ys = points.map((point) => point.y);
  return {
    maxX: Math.max(...xs),
    maxY: Math.max(...ys),
    minX: Math.min(...xs),
    minY: Math.min(...ys),
  };
};

const viewBox = (extent: Extent, projection: Projection): string => {
  const corners = [
    { x: extent.minX, y: extent.minY },
    { x: extent.maxX, y: extent.minY },
    { x: extent.minX, y: extent.maxY },
    { x: extent.maxX, y: extent.maxY },
  ].map((corner) => project(corner, projection));
  const xs = corners.map((corner) => corner.x);
  const ys = corners.map((corner) => corner.y);
  const left = Math.min(...xs) - PADDING_X;
  const top = Math.min(...ys) - PADDING_TOP;
  const width = Math.max(...xs) + PADDING_X - left;
  const height = Math.max(...ys) + PADDING_BOTTOM - top;
  return [left, top, width, height].map(round).join(" ");
};

const halfSize = (node: FrameNode): { height: number; width: number } =>
  node.shape === "meter"
    ? { height: METER_HEIGHT / 2, width: METER_WIDTH / 2 }
    : { height: NODE_HEIGHT / 2, width: NODE_WIDTH / 2 };

/** The outline of a node in the given paint. */
const outline = (
  node: FrameNode,
  centre: Point,
  theme: Theme,
  paint: string
): string => {
  const colours = theme.tones[node.tone];
  const stroke = node.highlight ? theme.accent : theme.ink;
  const half = halfSize(node);
  const left = round(centre.x - half.width);
  const top = round(centre.y - half.height);
  const width = half.width * 2;
  const height = half.height * 2;
  switch (node.shape) {
    case "box":
      return `<rect x="${left}" y="${top}" width="${width}" height="${height}" rx="${CORNER}" ${paint}/>`;
    case "pill":
      return `<rect x="${left}" y="${top}" width="${width}" height="${height}" rx="${half.height}" ${paint}/>`;
    case "diamond": {
      const points = [
        [centre.x, centre.y - half.height - CAP],
        [centre.x + half.width, centre.y],
        [centre.x, centre.y + half.height + CAP],
        [centre.x - half.width, centre.y],
      ]
        .map(([x = 0, y = 0]) => `${round(x)},${round(y)}`)
        .join(" ");
      return `<polygon points="${points}" ${paint}/>`;
    }
    case "cylinder":
      return [
        `<rect x="${left}" y="${top}" width="${width}" height="${height}" ${paint}/>`,
        `<ellipse cx="${round(centre.x)}" cy="${round(centre.y + half.height)}" rx="${half.width}" ry="${CAP}" ${paint}/>`,
        `<ellipse cx="${round(centre.x)}" cy="${top}" rx="${half.width}" ry="${CAP}" ${paint}/>`,
      ].join("");
    case "stack": {
      const rowHeight = height / STACK_ROWS;
      const filled = Math.round(node.level * STACK_ROWS);
      const rows: string[] = [];
      for (let row = 0; row < STACK_ROWS; row += 1) {
        const isFilled = STACK_ROWS - row <= filled;
        rows.push(
          `<rect x="${left}" y="${round(top + row * rowHeight)}" width="${width}" height="${round(rowHeight - 3)}" rx="4" fill="${isFilled ? colours.stroke : colours.fill}" stroke="${stroke}" stroke-width="${node.highlight ? HEAVY_LINE : LINE}"/>`
        );
      }
      return rows.join("");
    }
    case "meter": {
      const fillHeight = round(height * node.level);
      return [
        `<rect x="${left}" y="${top}" width="${width}" height="${height}" rx="${CORNER}" ${paint}/>`,
        `<rect x="${left}" y="${round(top + height - fillHeight)}" width="${width}" height="${fillHeight}" rx="${CORNER}" fill="${colours.stroke}" opacity="0.75"/>`,
      ].join("");
    }
    default: {
      const unknown: never = node.shape;
      return unknown;
    }
  }
};

const GLYPH_BOX = 24;
const GLYPH_SCALE = 1.25;
const LINE = 1.5;
const HEAVY_LINE = 2.75;

/**
 * A node as a technical drawing: an ink outline, a flat fill in the node's
 * tone, and its glyph in ink.
 */
const body = (node: FrameNode, centre: Point, theme: Theme): string => {
  const colours = theme.tones[node.tone];
  const stroke = node.highlight ? theme.accent : theme.ink;
  const paint = `fill="${colours.fill}" stroke="${stroke}" stroke-width="${node.highlight ? HEAVY_LINE : LINE}" stroke-linejoin="round"`;
  const offset = (GLYPH_BOX * GLYPH_SCALE) / 2;
  const glyph =
    node.glyph === ""
      ? ""
      : `<path d="${escapeText(node.glyph)}" transform="translate(${round(centre.x - offset)} ${round(centre.y - offset)}) scale(${GLYPH_SCALE})" fill="none" stroke="${theme.ink}" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/>`;
  return `${outline(node, centre, theme, paint)}${glyph}`;
};

const drawText = (
  words: string,
  at: Point,
  theme: Theme,
  options: {
    /** Where the words start from the point. Default: centred on it. */
    readonly anchor?: "start" | "middle" | "end";
    readonly colour: string;
    readonly size: number;
    readonly weight: number;
  }
): string =>
  words === ""
    ? ""
    : `<text x="${round(at.x)}" y="${round(at.y)}" text-anchor="${options.anchor ?? "middle"}" font-family="${theme.font}" font-size="${options.size}" font-weight="${options.weight}" fill="${options.colour}">${escapeText(words)}</text>`;

const drawNode = (node: FrameNode, view: View): string => {
  const centre = project(node.at, view.projection);
  const half = halfSize(node);
  const label = drawText(
    node.label,
    { x: centre.x, y: centre.y + half.height + CAP + LABEL_GAP },
    view.theme,
    { colour: view.theme.ink, size: 15, weight: 600 }
  );
  const note = drawText(
    node.note,
    { x: centre.x, y: centre.y - half.height - CAP - NOTE_GAP },
    view.theme,
    { colour: view.theme.accent, size: 13, weight: 600 }
  );
  return `<g data-part="${escapeText(node.id)}" data-kind="${escapeText(node.kind)}" opacity="${round(node.opacity)}">${body(node, centre, view.theme)}${label}${note}</g>`;
};

interface Segment {
  readonly from: Point;
  /** For a link with a partner the other way: the unit step to its own side. */
  readonly side?: Point;
  readonly to: Point;
}

/** The ids of the links that share their two nodes with a link the other way. */
const twoWayOf = (links: readonly FrameLink[]): ReadonlySet<string> => {
  const ways = new Set(links.map((link) => `${link.from}>${link.to}`));
  return new Set(
    links
      .filter((link) => ways.has(`${link.to}>${link.from}`))
      .map((link) => link.id)
  );
};

/** Move a segment to its own lane, so that two links the other way both show. */
const toLane = (line: Segment): Segment => {
  const dx = line.to.x - line.from.x;
  const dy = line.to.y - line.from.y;
  const length = Math.hypot(dx, dy);
  if (length === 0) {
    return line;
  }
  const side = { x: -dy / length, y: dx / length };
  return {
    from: { x: line.from.x + side.x * LANE, y: line.from.y + side.y * LANE },
    side,
    to: { x: line.to.x + side.x * LANE, y: line.to.y + side.y * LANE },
  };
};

/** The visible stretch of a link: from the edge of one node to the edge of the other. */
const segment = (
  link: FrameLink,
  nodes: ReadonlyMap<string, FrameNode>,
  projection: Projection
): Segment | undefined => {
  const start = nodes.get(link.from);
  const end = nodes.get(link.to);
  if (start === undefined || end === undefined) {
    return;
  }
  const a = project(start.at, projection);
  const b = project(end.at, projection);
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  if (dx === 0 && dy === 0) {
    return { from: a, to: b };
  }
  // A link that passes under a node stops short of that node's label.
  const inset = (node: FrameNode, passesLabel: boolean): number => {
    const half = halfSize(node);
    const reach = Math.hypot(
      dx / (half.width + CAP),
      dy / (half.height + CAP + CAP + (passesLabel ? LABEL_ROOM : 0))
    );
    return Math.min(HALF_WAY, 1 / reach);
  };
  const startInset = inset(start, dy > 0 && start.label !== "");
  const endInset = inset(end, dy < 0 && end.label !== "");
  return {
    from: { x: a.x + dx * startInset, y: a.y + dy * startInset },
    to: { x: b.x - dx * endInset, y: b.y - dy * endInset },
  };
};

const HALF_WAY = 0.45;
/** Text below a line needs room for its own height. */
const TEXT_DROP = 16;

/** How the words of a link line up with their place. */
const anchorOf = (
  upright: boolean,
  away: boolean
): "start" | "middle" | "end" => {
  if (!upright) {
    return "middle";
  }
  return away ? "end" : "start";
};

/** Where the words of a link stand: on its usual side, or `away` from it. */
const labelPlace = (centre: Point, upright: boolean, away: boolean): Point => {
  if (upright) {
    return { x: centre.x + (away ? -SIDE_GAP : SIDE_GAP), y: centre.y + 4 };
  }
  return { x: centre.x, y: centre.y + (away ? TEXT_DROP : -NOTE_GAP) };
};

const drawLink = (link: FrameLink, line: Segment, theme: Theme): string => {
  const stroke = link.highlight ? theme.accent : theme.ink;
  const dash = link.dashed ? ' stroke-dasharray="7 6"' : "";
  const centre = {
    x: (line.from.x + line.to.x) / 2,
    y: (line.from.y + line.to.y) / 2,
  };
  // The words sit above a level link and beside an upright one. A link in a
  // lane has its words on the outer side of that lane.
  const upright =
    Math.abs(line.to.y - line.from.y) > Math.abs(line.to.x - line.from.x);
  const outward = line.side;
  const away =
    outward !== undefined && (upright ? outward.x < 0 : outward.y > 0);
  const middle = labelPlace(centre, upright, away);
  const label = drawText(link.label, middle, theme, {
    anchor: anchorOf(upright, away),
    colour: theme.muted,
    size: 12,
    weight: 500,
  });
  return `<g data-part="${escapeText(link.id)}" opacity="${round(link.opacity)}"><line x1="${round(line.from.x)}" y1="${round(line.from.y)}" x2="${round(line.to.x)}" y2="${round(line.to.y)}" stroke="${stroke}" stroke-width="${link.highlight ? 2.75 : 1.25}" stroke-linecap="round"${dash} marker-end="url(#scene-arrow)"/>${label}</g>`;
};

const drawPacket = (
  packet: FramePacket,
  line: Segment,
  theme: Theme
): string => {
  const at = {
    x: line.from.x + (line.to.x - line.from.x) * packet.at,
    y: line.from.y + (line.to.y - line.from.y) * packet.at,
  };
  const colours = theme.tones[packet.tone];
  // The words sit under a packet on a level link, and to the left of one on
  // an upright link, where the link's own words are on the right.
  const upright =
    Math.abs(line.to.y - line.from.y) > Math.abs(line.to.x - line.from.x);
  const label = drawText(
    packet.label,
    upright
      ? { x: at.x - SIDE_GAP, y: at.y + 4 }
      : { x: at.x, y: at.y + PACKET_RADIUS + LABEL_GAP - 4 },
    theme,
    {
      anchor: upright ? "end" : "middle",
      colour: theme.ink,
      size: 12,
      weight: 500,
    }
  );
  return `<g data-part="${escapeText(packet.id)}" data-type="packet" opacity="${round(packet.opacity)}"><circle cx="${round(at.x)}" cy="${round(at.y)}" r="${PACKET_RADIUS}" fill="${colours.stroke}" stroke="${theme.ink}" stroke-width="1.25"/>${label}</g>`;
};

/**
 * Draw a frame as SVG markup. The same input gives the same string on the
 * server and in the browser. All text is escaped.
 */
export const toSvg = (input: Frame, view: View): string => {
  const nodes = new Map(input.nodes.map((node) => [node.id, node]));
  const lines = new Map<string, Segment>();
  const links: string[] = [];
  const twoWay = twoWayOf(input.links);
  for (const link of input.links) {
    const found = segment(link, nodes, view.projection);
    const line =
      found !== undefined && twoWay.has(link.id) ? toLane(found) : found;
    if (line !== undefined) {
      lines.set(link.id, line);
      links.push(drawLink(link, line, view.theme));
    }
  }
  const packets: string[] = [];
  for (const packet of input.packets) {
    const line = lines.get(packet.on);
    if (line !== undefined) {
      packets.push(drawPacket(packet, line, view.theme));
    }
  }
  const drawnNodes = input.nodes.map((node) => drawNode(node, view));
  const arrow = `<defs><marker id="scene-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerUnits="userSpaceOnUse" markerWidth="10" markerHeight="10" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="context-stroke"/></marker></defs>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox(view.extent, view.projection)}" role="img">${arrow}${links.join("")}${drawnNodes.join("")}${packets.join("")}</svg>`;
};
