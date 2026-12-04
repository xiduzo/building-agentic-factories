import type { Block } from "@factories/scene/model";
import { area, cross, grid, lamps, ring, rules, stroke, tick } from "./details";
import type { Faces, Solid } from "./solids";

/**
 * The blocks: one isometric object for each name in the kit, so a reader
 * tells a person from a tool from a model by its shape alone. A block is a
 * short list of solids on a pad, painted back to front. Every block is
 * built from the same solids and the same details, and fits the same pad.
 *
 * In a block, x runs to the lower right and y to the lower left, both from
 * the centre of the pad. The face a reader sees on the left is the front
 * (the side with the largest y); the one on the right is the side.
 */

/** World units of the pad a part stands on. */
export const PAD = 100;
/** How thick the pad is: every object starts this high. */
export const PAD_HEIGHT = 4;

/** What a block needs to know about the part it draws. */
export interface Site {
  /** The part's tone is red: a gate is shut, a window is too full. */
  readonly alarm: boolean;
  /** The centre of the pad. */
  readonly cx: number;
  readonly cy: number;
  /** How full the part is, from 0 to 1. */
  readonly level: number;
}

interface Place {
  /** The centre of the box, from the centre of the pad. */
  readonly x?: number;
  readonly y?: number;
  /** The foot of the box, above the pad. */
  readonly z?: number;
}

/** A box of the given size, placed from the centre of the pad. */
const box = (
  site: Site,
  w: number,
  d: number,
  h: number,
  place: Place = {},
  faces: Faces = {},
  className?: string
): Solid => ({
  box: {
    d,
    h,
    w,
    x: site.cx + (place.x ?? 0) - w / 2,
    y: site.cy + (place.y ?? 0) - d / 2,
    z: PAD_HEIGHT + (place.z ?? 0),
  },
  className,
  type: "box",
  ...faces,
});

/** The pad: the tile every part stands on, and every link runs up to. */
const pad = (site: Site): Solid => ({
  box: {
    d: PAD,
    h: PAD_HEIGHT,
    w: PAD,
    x: site.cx - PAD / 2,
    y: site.cy - PAD / 2,
    z: 0,
  },
  className: "fig-pad",
  type: "box",
});

/** Where the small copies stand when a block shows three of a thing. */
const THREE: readonly Place[] = [
  { x: -20, y: -16 },
  { x: 18, y: -18 },
  { x: 2, y: 20 },
];

/** A figure: a foot, a body that narrows, a head. */
const figure = (site: Site, scale = 1, place: Place = {}): Solid[] => {
  const x = site.cx + (place.x ?? 0);
  const y = site.cy + (place.y ?? 0);
  const foot = 3 * scale;
  const body = 30 * scale;
  return [
    {
      at: [x, y, PAD_HEIGHT],
      h: foot,
      inset: 0,
      r: 16 * scale,
      rings: 0,
      rTop: 16 * scale,
      type: "drum",
    },
    {
      at: [x, y, PAD_HEIGHT + foot],
      h: body,
      inset: 0,
      r: 12 * scale,
      rings: 0,
      rTop: 7 * scale,
      type: "drum",
    },
    {
      at: [x, y, PAD_HEIGHT + foot + body + 7 * scale],
      r: 10 * scale,
      type: "ball",
    },
  ];
};

/** The loop on an agent's lid, around the model it runs. */
const LOOP =
  "M29 10A19 19 0 0 1 48 29M44 25l4 4l4-4M29 48A19 19 0 0 1 10 29M6 33l4-4l4 4";

/** A model in a loop: a block with the model as a core and a loop on it. */
const looper = (site: Site, scale = 1, place: Place = {}): Solid => {
  const side = 58 * scale;
  const h = 46 * scale;
  return box(site, side, side, h, place, {
    front: [
      rules(0, 8 * scale, side, 1, 0, "ik-line"),
      lamps(side - 8 * scale, h - 8 * scale),
    ],
    side: rules(0, 8 * scale, side, 1, 0, "ik-line"),
    top: (
      <g transform={`scale(${scale})`}>
        {area(21, 21, 16, 16, "fig-ink")}
        {stroke(LOOP)}
      </g>
    ),
  });
};

/** An upright panel on a foot, with a drawing on its front. */
const panel = (site: Site, front: Faces["front"], foot = 30): Solid[] => [
  box(site, 66, foot, 5, { y: 4 }),
  box(site, 62, 9, 48, { y: -2, z: 5 }, { front }),
];

/** The four-pointed star of the model, from the kit's glyph. */
const STAR = "M12 3l2.2 6.8L21 12l-6.8 2.2L12 21l-2.2-6.8L3 12l6.8-2.2z";

type Draw = (site: Site) => Solid[];

const BLOCKS: Readonly<Record<Block, Draw>> = {
  // A model in a loop with tools.
  agent: (site) => [looper(site)],

  // A leaf of days on a foot, with today marked.
  calendar: (site) =>
    panel(
      site,
      [
        area(0, 0, 62, 11, "fig-ink"),
        stroke("M18 3v5M44 3v5", "fig-cut"),
        grid(7, 17, 48, 26, 4, 3),
        area(31, 25.67, 12, 8.67, "fig-level"),
      ],
      26
    ),

  // A board with a clip and a sheet of boxes, some ticked.
  checklist: (site) => [
    box(site, 58, 72, 4),
    box(
      site,
      48,
      60,
      1.5,
      { y: 3, z: 4 },
      {
        top: [10, 22, 34, 46].flatMap((y, row) => [
          area(6, y - 3.5, 7, 7, "fig-plate"),
          rules(18, y, row === 3 ? 14 : 24),
          row < 2 ? tick(7, y - 2.5, 5) : null,
        ]),
      }
    ),
    box(site, 22, 7, 5, { y: -30, z: 4 }),
  ],

  // A program a person looks at: a screen and a keyboard.
  console: (site) => [
    box(site, 74, 58, 5),
    box(
      site,
      62,
      10,
      46,
      { y: -14, z: 5 },
      {
        front: [
          area(5, 5, 52, 30, "fig-screen"),
          rules(10, 12, 30, 2, 6, "fig-fine"),
          rules(10, 24, 18, 1, 0, "fig-fine"),
          lamps(52, 40.5),
        ],
      }
    ),
    box(site, 46, 18, 3, { y: 15, z: 5 }, { top: grid(3, 3, 40, 12, 8, 3) }),
  ],

  // Several agents at work.
  crew: (site) => THREE.map((place) => looper(site, 0.56, place)),

  // Stored state: a drum of disks.
  drum: (site) => [
    {
      at: [site.cx, site.cy, PAD_HEIGHT],
      h: 46,
      inset: 0.7,
      r: 30,
      rings: 2,
      rTop: 30,
      type: "drum",
    },
  ],

  // Mail: two envelopes, the top one with its flap.
  envelope: (site) => [
    box(site, 66, 44, 6, { x: -4, y: 4 }),
    box(
      site,
      66,
      44,
      6,
      { x: 3, y: -3, z: 6 },
      {
        top: [
          stroke("M0 0L33 26L66 0"),
          stroke("M0 44L25 20M66 44L41 20", "ik-detail"),
        ],
      }
    ),
  ],

  // Files: an open box with folders standing in it.
  filebox: (site) => [
    box(
      site,
      60,
      46,
      26,
      {},
      {
        front: [area(18, 8, 24, 9, "fig-plate"), rules(22, 12.5, 16)],
        top: area(4, 4, 52, 38, "ik-well"),
      }
    ),
    ...[-12, 0, 12].flatMap((y, index) => [
      box(site, 50, 3, 7, { y, z: 26 }),
      box(site, 14, 3, 4, { x: -14 + index * 14, y, z: 33 }),
    ]),
  ],

  // A check: two posts and a beam. Work passes under it, or it does not.
  gate: (site) => [
    box(site, 10, 20, 52, { x: -31 }),
    ...(site.alarm ? [box(site, 52, 4, 5, { z: 22 })] : []),
    box(site, 10, 20, 52, { x: 31 }),
    box(
      site,
      72,
      20,
      13,
      { z: 52 },
      {
        front: [
          area(26, 1.5, 20, 10, "fig-plate"),
          site.alarm ? cross(32.5, 3, 7) : tick(31.5, 2.5, 8),
        ],
      }
    ),
  ],

  // A secret: a card with a key on it.
  keycard: (site) => [
    box(site, 56, 36, 4, { x: -4, y: 5 }),
    box(
      site,
      56,
      36,
      4,
      { x: 4, y: -4, z: 4 },
      {
        top: [
          ring(15, 18, 6.5),
          ring(15, 18, 2, "ik-detail"),
          stroke("M21.5 18H45M38 18v6M43.5 18v5"),
        ],
      }
    ),
  ],

  // A record that only grows: a thick book with dated lines.
  ledger: (site) => [
    box(
      site,
      62,
      48,
      16,
      {},
      {
        front: rules(0, 5.5, 62, 2, 5),
        side: rules(0, 5.5, 48, 2, 5),
        top: [48, 40, 52, 36, 44].flatMap((length, row) => [
          ring(8, 8 + row * 8, 1.4),
          rules(14, 8 + row * 8, length - 14),
        ]),
      }
    ),
  ],

  // A fixed step of the line: a bed, a housing with a dial, a workpiece.
  machine: (site) => [
    box(
      site,
      78,
      60,
      14,
      {},
      { front: rules(0, 5, 78), side: rules(8, 5, 44, 2, 4) }
    ),
    box(
      site,
      78,
      22,
      40,
      { y: -19, z: 14 },
      {
        front: [
          ring(17, 17, 8),
          stroke("M17 17l5-5"),
          area(34, 8, 18, 9, "fig-screen"),
          lamps(60, 12.5, 2, 7),
          rules(34, 26, 34, 2, 5),
        ],
      }
    ),
    box(site, 18, 18, 8, { x: 10, y: 11, z: 14 }),
  ],

  // The model: a sealed block with a black lid. Text in, text out.
  model: (site) => [
    box(
      site,
      64,
      64,
      58,
      {},
      {
        front: [
          rules(0, 10, 64, 1, 0, "ik-line"),
          area(22, 30, 20, 4, "ik-well"),
        ],
        side: rules(0, 10, 64, 1, 0, "ik-line"),
        top: (
          <g transform="translate(14 14) scale(1.5)">
            {stroke(STAR, "fig-cut")}
          </g>
        ),
      },
      "solid"
    ),
  ],

  // What gets built: a page with a bar, a picture and two cards.
  page: (site) =>
    panel(site, [
      rules(0, 9, 62, 1, 0, "ik-line"),
      lamps(5, 4.5, 3, 5, 0),
      area(6, 14, 50, 14, "fig-screen"),
      area(6, 32, 23, 11, "ik-detail"),
      area(33, 32, 23, 11, "ik-detail"),
    ]),

  // A closed place to act in: a floor with a wall around it.
  pen: (site) => [
    box(site, 88, 88, 3, {}, { top: area(6, 6, 76, 76, "ik-well") }),
    box(site, 88, 4, 22, { y: -42, z: 3 }),
    box(site, 4, 80, 22, { x: -42, z: 3 }),
    box(site, 4, 80, 22, { x: 42, z: 3 }),
    box(site, 88, 4, 22, { y: 42, z: 3 }),
  ],

  // A person.
  person: (site) => figure(site, 1.35),

  // Work that waits: a rack of cards. `level` is how many stand in it.
  queue: (site) => {
    const slots = [0, 1, 2, 3, 4].map((slot) => -30 + slot * 15);
    const waiting = Math.max(1, Math.round(site.level * slots.length));
    return [
      box(
        site,
        84,
        46,
        6,
        {},
        { top: slots.map((x) => area(x + 38, 6, 8, 34, "ik-detail")) }
      ),
      ...slots
        .slice(0, waiting)
        .map((x) =>
          box(site, 8, 34, 24, { x, z: 6 }, { side: rules(6, 7, 22, 2, 6) })
        ),
    ];
  },

  // The program around the model: a cabinet of bays, each one a job it does.
  rack: (site) => [
    box(site, 74, 62, 4),
    box(
      site,
      66,
      54,
      56,
      { z: 4 },
      {
        front: [0, 1, 2].flatMap((bay) => [
          area(6, 6 + bay * 16, 54, 12, "ik-well"),
          rules(11, 12 + bay * 16, 26, 1, 0, "fig-fine"),
          lamps(54, 12 + bay * 16),
        ]),
        side: rules(8, 12, 38, 5, 8),
        top: area(6, 6, 54, 42, "ik-detail"),
      }
    ),
  ],

  // A computer to run things on: a tower with drives and vents.
  server: (site) => [
    box(site, 54, 72, 4),
    box(
      site,
      46,
      64,
      62,
      { z: 4 },
      {
        front: [
          ...[0, 1, 2].map((bay) => area(6, 6 + bay * 12, 34, 8, "ik-well")),
          ring(12, 51, 3.5),
          lamps(36, 51),
        ],
        side: rules(8, 10, 48, 6, 8),
        top: area(6, 6, 34, 52, "ik-detail"),
      }
    ),
  ],

  // Written text the model reads: a few sheets, the top one written on.
  sheets: (site) => [
    box(site, 52, 66, 2.5, { x: -5, y: 5 }),
    box(site, 52, 66, 2.5, { x: -1, y: 1.5, z: 2.5 }),
    box(
      site,
      52,
      66,
      2.5,
      { x: 3, y: -2, z: 5 },
      {
        top: [
          rules(8, 11, 22, 1, 0, "ik-line"),
          rules(8, 21, 36, 4, 8),
          rules(8, 53, 20),
        ],
      }
    ),
  ],

  // Rows and columns: a sheet of figures, an order book.
  table: (site) => [
    box(
      site,
      76,
      58,
      9,
      {},
      {
        front: rules(0, 4.5, 76),
        side: rules(0, 4.5, 58),
        top: [
          area(6, 6, 64, 9.2, "ik-fill"),
          area(6, 6, 16, 46, "ik-fill"),
          grid(6, 6, 64, 46, 4, 5),
        ],
      }
    ),
  ],

  // Several people.
  team: (site) => THREE.flatMap((place) => figure(site, 0.95, place)),

  // Commands: a dark screen with a prompt.
  terminal: (site) =>
    panel(site, [
      area(5, 5, 52, 38, "fig-ink"),
      stroke("M12 14l8 6l-8 6M24 29h12", "fig-cut"),
    ]),

  // Something an agent can call: a box with a lid, a latch and a handle.
  toolbox: (site) => [
    box(
      site,
      64,
      42,
      26,
      {},
      {
        front: [
          rules(0, 9, 64, 1, 0, "ik-line"),
          area(28, 5, 8, 8, "fig-plate"),
        ],
        side: rules(0, 9, 42, 1, 0, "ik-line"),
      }
    ),
    box(site, 4, 6, 7, { x: -15, z: 26 }),
    box(site, 4, 6, 7, { x: 15, z: 26 }),
    box(site, 38, 6, 4, { z: 33 }),
  ],

  // Everything the model reads in one call: a tray that fills up.
  tray: (site) => {
    const inner = 84;
    const filled = inner * Math.min(1, Math.max(0, site.level));
    return [
      box(site, 94, 58, 5, {}, { top: area(5, 5, inner, 48, "ik-well") }),
      box(site, 94, 4, 9, { y: -27, z: 5 }),
      box(site, 4, 50, 9, { x: -45, z: 5 }),
      ...(filled > 1
        ? [
            box(
              site,
              filled,
              48,
              6,
              { x: (filled - inner) / 2, z: 5 },
              {},
              site.alarm ? "alarm" : "live"
            ),
          ]
        : []),
      box(site, 4, 50, 9, { x: 45, z: 5 }),
      box(
        site,
        94,
        4,
        9,
        { y: 27, z: 5 },
        { front: stroke("M26 0v4M47 0v5.5M68 0v4", "fig-fine") }
      ),
    ];
  },
};

/** Every block in the kit, by name. */
export const BLOCK_NAMES = Object.keys(BLOCKS) as readonly Block[];

/** The solids of a block at a place, with its pad, back to front. */
export const solidsOfBlock = (block: Block, site: Site): Solid[] => [
  pad(site),
  ...BLOCKS[block](site),
];
