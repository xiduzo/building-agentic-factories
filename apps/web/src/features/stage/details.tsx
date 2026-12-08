import type { ReactNode } from "react";

/**
 * The details: marks drawn on a face of a box, in the face's own flat
 * units. A block picks from these, so a screen, a vent or a row of lamps
 * looks the same on every object.
 */

/** How a mark is inked. Each is a class in `index.css` or of the kit. */
export type Ink =
  /** A dim inner line: a seam, a vent, a line of text. */
  | "ik-detail"
  /** A line at the weight of the object's own creases. */
  | "ik-line"
  /** A thin line in the object's ink: a mark on a screen. */
  | "fig-fine"
  /** A line cut out of an inked area. */
  | "fig-cut";

/** How an area is filled. */
export type Fill =
  /** A recess. */
  | "ik-well"
  /** A flat grey area: a header row. */
  | "ik-fill"
  /** Solid ink. */
  | "fig-ink"
  /** A small raised plate: a latch, a label, a tick box. */
  | "fig-plate"
  /** A lit screen. */
  | "fig-screen"
  /** The live colour: the one thing on the object that is on. */
  | "fig-level"
  /** An outline with nothing in it. */
  | "ik-detail";

/** One or more freehand strokes. */
export const stroke = (d: string, ink: Ink = "ik-line"): ReactNode => (
  <path className={ink} d={d} key={d} />
);

/** Level lines under each other: text, vents, the pages of a book. */
export const rules = (
  x: number,
  y: number,
  width: number,
  count = 1,
  gap = 0,
  ink: Ink = "ik-detail"
): ReactNode =>
  stroke(
    Array.from(
      { length: count },
      (_, index) => `M${x} ${y + index * gap}h${width}`
    ).join(""),
    ink
  );

/** A rectangle. */
export const area = (
  x: number,
  y: number,
  width: number,
  height: number,
  fill: Fill
): ReactNode => (
  <rect
    className={fill}
    height={height}
    key={`${fill}-${x}-${y}`}
    width={width}
    x={x}
    y={y}
  />
);

/** A table of cells: its outline and the lines between the cells. */
export const grid = (
  x: number,
  y: number,
  width: number,
  height: number,
  columns: number,
  rows: number,
  ink: Ink = "ik-detail"
): ReactNode => {
  const down = Array.from(
    { length: columns - 1 },
    (_, index) => `M${x + ((index + 1) * width) / columns} ${y}v${height}`
  );
  const across = Array.from(
    { length: rows - 1 },
    (_, index) => `M${x} ${y + ((index + 1) * height) / rows}h${width}`
  );
  return stroke(
    `M${x} ${y}h${width}v${height}h${-width}z${down.join("")}${across.join("")}`,
    ink
  );
};

/** A row of small round lamps. The first `lit` of them are on. */
export const lamps = (
  x: number,
  y: number,
  count = 1,
  gap = 0,
  lit = 1
): ReactNode =>
  Array.from({ length: count }, (_, index) => ({
    cx: x + index * gap,
    on: index < lit,
  })).map((lamp) => (
    <circle
      className={lamp.on ? "fig-led" : "fig-plate"}
      cx={lamp.cx}
      cy={y}
      key={`lamp-${lamp.cx}-${y}`}
      r={1.9}
    />
  ));

/** A round mark: a dial, a ring, a button. */
export const ring = (
  cx: number,
  cy: number,
  r: number,
  ink: Ink = "ik-line"
): ReactNode => (
  <circle className={ink} cx={cx} cy={cy} key={`${cx}-${cy}-${r}`} r={r} />
);

/** A tick: this passed. */
export const tick = (x: number, y: number, size: number): ReactNode =>
  stroke(
    `M${x} ${y + size * 0.5}l${size * 0.32} ${size * 0.34}l${size * 0.6} ${-size * 0.7}`
  );

/** A cross: this did not pass. */
export const cross = (x: number, y: number, size: number): ReactNode =>
  stroke(`M${x} ${y}l${size} ${size}M${x + size} ${y}l${-size} ${size}`);

/**
 * A round knob that stands out of the side of a box, as a short cylinder.
 * On the side of a box, the way out of the wall is to the right and down
 * by the same amount, so the wall of the knob is one thick line that way.
 * The mark on the knob turns while work reaches the part.
 */
export const stud = (
  x: number,
  y: number,
  r: number,
  out: number
): ReactNode => (
  <g key={`stud-${x}-${y}`}>
    <path
      className="fig-stud-edge"
      d={`M${x} ${y}l${out} ${out}`}
      style={{ strokeWidth: r * 2 + 1 }}
    />
    <path
      className="fig-stud"
      d={`M${x} ${y}l${out} ${out}`}
      style={{ strokeWidth: r * 2 }}
    />
    <circle className="ik-face" cx={x + out} cy={y + out} r={r} />
    <circle className="ik-edge" cx={x + out} cy={y + out} r={r} />
    <g
      className="fig-twist-wall"
      style={{ transformOrigin: `${x + out}px ${y + out}px` }}
    >
      <path className="ik-line" d={`M${x + out} ${y + out}v${-r * 0.7}`} />
    </g>
  </g>
);
