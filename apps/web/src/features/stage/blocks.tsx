import type { Block } from "@factories/scene/model";
import type { ReactNode } from "react";
import {
  area,
  cross,
  grid,
  lamps,
  ring,
  rules,
  stroke,
  stud,
  tick,
} from "./details";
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
  /**
   * The part's tone is red: a check fails, a guardrail stops an action, a
   * window is too full.
   */
  readonly alarm: boolean;
  /**
   * For a harness or an agent: its context stands beside it as a part of
   * its own, so the cabinet shows no context layer. A figure must not show
   * the same context twice.
   */
  readonly apart?: boolean;
  /** The centre of the pad. */
  readonly cx: number;
  readonly cy: number;
  /** How full the part is, from 0 to 1. */
  readonly level: number;
  /**
   * For a tool: the object it acts on, picked out of its toolbox. For a
   * check or a judge: the one who decides, when the part names one.
   */
  readonly sign?: Block;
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

/**
 * The classes that move a piece of a block while work reaches the part or
 * leaves it. Each moves only inside the block; `index.css` animates them.
 * A number after a motion makes it start a little later than the one
 * before, so the pieces move one after another.
 */
const motion = (name: string, order = 0): string =>
  order === 0 ? name : `${name} fig-d${order}`;

/** A group of face marks with a motion of their own. */
const moving = (name: string, key: string, marks: ReactNode): ReactNode => (
  <g className={name} key={key}>
    {marks}
  </g>
);

/** A figure: a foot, a body that narrows, a head. */
const figure = (
  site: Site,
  scale = 1,
  place: Place = {},
  order = 0
): Solid[] => {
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
      className: motion("fig-nod", order),
      r: 10 * scale,
      type: "ball",
    },
  ];
};

/** The four-pointed star of the model, from the kit's glyph. */
const STAR = "M12 3l2.2 6.8L21 12l-6.8 2.2L12 21l-2.2-6.8L3 12l6.8-2.2z";

/** The tick on the lid of a decision model, in a box of 24 by 24. */
const TICK = "M5 12.5l4.5 4.5L19 7.5";

/** The loop on the plate under an agent's model, in a box of 62 by 62. */
const LOOP =
  "M31 7A24 24 0 0 1 55 31M51 27l4 4l4-4M31 55A24 24 0 0 1 7 31M3 35l4-4l4 4";

/** How high the cabinet of a harness stands above its pad. */
const RACK_HEIGHT = 52;
/** The loop plate on the lid of the cabinet, and how thick it is. */
const LOOP_PLATE = 60;
const PLATE_HEIGHT = 2;
/** How thick the model layer of an agent is. */
const MODEL_LAYER = 18;

/** A small copy of a block, standing at a point of its site. */
const small = (
  site: Site,
  block: Block,
  scale: number,
  at: Place = {},
  className?: string
): Solid => ({
  className,
  from: [site.cx, site.cy, PAD_HEIGHT],
  scale,
  // The copy draws the block plainly: a toolbox in it holds no object, and
  // a verdict station in it has its usual decider.
  solids: BLOCKS[block]({ ...site, sign: undefined }),
  to: [site.cx + (at.x ?? 0), site.cy + (at.y ?? 0), PAD_HEIGHT + (at.z ?? 0)],
  type: "small",
});

/** How high one layer of the cabinet is: the history, and the context. */
const LAYER = (RACK_HEIGHT - 4) / 2;

/** The space between two messages of a history. `index.css` slides by it. */
const SAY_GAP = 3;

/**
 * The messages of a chat: short lines, from the left and from the right in
 * turn. While the part works the chat slides up by a message and its
 * reply: the two at the top go out and two new ones come in at the bottom.
 * The two lines above the first one show only in that slide.
 */
const chat = (
  x: number,
  y: number,
  width: number,
  count: number
): ReactNode => {
  const lines = Array.from({ length: count + 2 }, (_, index) => {
    const line = index - 2;
    const length = width * (index % 2 === 0 ? 0.65 : 0.45);
    const start = index % 2 === 0 ? x : x + width - length;
    const d = `M${start} ${y + line * SAY_GAP}h${length}`;
    const late = index % 2 === 1 ? " fig-late" : "";
    let part = "";
    if (line < 0) {
      part = ` fig-say-out${late}`;
    } else if (line >= count - 2) {
      part = ` fig-say-in${late}`;
    }
    return <path className={`fig-fine${part}`} d={d} key={d} />;
  });
  return (
    <g className="fig-say" key="chat">
      {lines}
    </g>
  );
};

/** The history: the messages that were saved, as a chat. */
const historyFront = (): ReactNode[] => [
  area(6, 6, 54, 12, "ik-well"),
  chat(11, 9, 44, 3),
];

/** The history alone, when it is the one layer of the cabinet. */
const tallHistoryFront = (): ReactNode[] => [
  area(6, 6, 54, 2 * LAYER - 12, "ik-well"),
  chat(11, 9, 44, 11),
];

/** The context: the bar that fills, as in the tray. `level` is how full. */
const contextFront = (site: Site): ReactNode[] => {
  const level = Math.min(1, Math.max(0, site.level));
  return [
    area(6, 6, 54, 12, "ik-well"),
    <rect
      className="fig-level"
      height={8}
      key="context"
      width={50 * level}
      x={8}
      y={8}
    />,
  ];
};

/** Where the tools hang: just off the side wall of the cabinet. */
const HUNG_X = 35.5;
/** How thick a hung tool is, and how high the rail is that holds them. */
const HUNG_THICK = 4;
const RAIL_Z = 43;

/** One piece of a hung tool: `d` wide along the wall, from `z` up by `h`. */
const hung = (
  site: Site,
  y: number,
  d: number,
  z: number,
  h: number,
  order: number
): Solid =>
  box(
    site,
    HUNG_THICK,
    d,
    h,
    { x: HUNG_X, y, z },
    {},
    motion("fig-use", order)
  );

/**
 * The tools: a hammer, a spanner and a screwdriver that hang from a rail
 * on the side wall of the cabinet. They are not a layer: the harness holds
 * the tools beside the things it keeps. They move only while the harness
 * sends a request to a tool, not each time it works.
 */
const hungTools = (site: Site): Solid[] => [
  box(site, 3, 48, 3, { x: 34.5, z: RAIL_Z }),
  // The hammer: a handle under a wide head.
  hung(site, -16, 4, 15, 20, 0),
  hung(site, -16, 13, 35, 7, 0),
  // The spanner: a shaft with a jaw at each end.
  hung(site, 0, 4, 20, 17, 1),
  hung(site, 0, 9, 14, 6, 1),
  hung(site, 0, 9, 37, 6, 1),
  // The screwdriver: a thin blade under a thick grip.
  hung(site, 16, 2, 14, 16, 2),
  hung(site, 16, 7, 30, 12, 2),
];

/**
 * The layers of the cabinet. With its context apart, the cabinet keeps
 * only the history: one layer, as high as the two.
 */
const layers = (site: Site): Solid[] =>
  site.apart === true
    ? [box(site, 66, 54, 2 * LAYER, { z: 4 }, { front: tallHistoryFront() })]
    : [
        box(site, 66, 54, LAYER, { z: 4 }, { front: historyFront() }),
        box(
          site,
          66,
          54,
          LAYER,
          { z: 4 + LAYER },
          { front: contextFront(site) }
        ),
      ];

/**
 * The cabinet of a harness: a foot, a layer for the history and a layer
 * for the context on it, and the tools on its side.
 */
const cabinet = (site: Site): Solid[] => [
  box(site, 74, 62, 4),
  ...layers(site),
  ...hungTools(site),
];

/**
 * A harness: one cabinet with the loop on its lid. Each layer is a thing
 * that the harness keeps: the history, and the context on it. The tools
 * hang on its side. The loop is empty: a harness alone has no model.
 */
const harnessOf = (site: Site): Solid[] => [
  ...cabinet(site),
  box(
    site,
    LOOP_PLATE,
    LOOP_PLATE * 0.8,
    PLATE_HEIGHT,
    { z: RACK_HEIGHT },
    {
      top: (
        <g transform={`scale(${LOOP_PLATE / 62} ${(LOOP_PLATE * 0.8) / 62})`}>
          <g className="fig-turn">{stroke(LOOP)}</g>
        </g>
      ),
    }
  ),
];

/** Where the two settings of a model are on the side of its body. */
interface Settings {
  /** The centre of the knob, its radius and how far it stands out. */
  readonly knob: readonly [u: number, v: number, r: number, out: number];
  /** The start of the track of the slider, and its length. */
  readonly track: readonly [u: number, v: number, length: number];
}

/**
 * The settings of a model, drawn on the side of its body as they are on a
 * setting part: the track of a slider, filled to the middle, and a knob
 * that stands out of the wall.
 */
const settingMarks = ({ knob, track }: Settings): ReactNode[] => {
  const [u, v, length] = track;
  return [
    stroke(`M${u} ${v}h${length}`),
    area(u, v - 1.5, length / 2, 3, "fig-level"),
    stud(...knob),
  ];
};

/**
 * The grip of the slider: a small box that stands out of the side wall, at
 * the middle of the track. `w`, `d` and `top` are of the body it is on.
 */
const sliderGrip = (
  site: Site,
  body: { readonly d: number; readonly top: number; readonly w: number },
  { track }: Settings,
  place: Place = {}
): Solid => {
  const [u, v, length] = track;
  const tall = Math.min(9, length / 3);
  return box(
    site,
    3,
    5,
    tall,
    {
      x: (place.x ?? 0) + body.w / 2 + 1.5,
      y: (place.y ?? 0) + body.d / 2 - (u + length / 2),
      z: body.top - v - tall / 2,
    },
    {},
    "fig-slide-wall"
  );
};

/** The settings on the model layer of an agent, in a side of 54 by 18. */
const LAYER_SETTINGS: Settings = { knob: [40, 8, 4.5, 3], track: [7, 10, 20] };
/** The settings on the model block, in a side of 64 by 58. */
const MODEL_SETTINGS: Settings = { knob: [48, 28, 7, 4], track: [9, 32, 26] };

/**
 * An agent: a harness with a model in it. The model is one more layer of
 * the cabinet, as wide as the cabinet: the sealed body and the black lid
 * of the model block, with its star, and its two settings on its side. The
 * loop of the harness turns on that lid, around the star.
 */
const agentOf = (site: Site): Solid[] => [
  ...cabinet(site),
  box(
    site,
    66,
    54,
    MODEL_LAYER,
    { z: RACK_HEIGHT },
    {
      front: rules(0, 6, 66, 1, 0, "ik-line"),
      side: settingMarks(LAYER_SETTINGS),
      top: [
        <g key="loop" transform="translate(4 4) scale(0.9355 0.742)">
          <g className="fig-turn">{stroke(LOOP, "fig-cut")}</g>
        </g>,
        <g key="star" transform="translate(22.2 16.2) scale(0.9)">
          <g className="fig-turn fig-slow">{stroke(STAR, "fig-cut")}</g>
        </g>,
      ],
    },
    "solid"
  ),
  sliderGrip(
    site,
    { d: 54, top: RACK_HEIGHT + MODEL_LAYER, w: 66 },
    LAYER_SETTINGS
  ),
];

/** The side of a language model alone, and of a decision model: it is smaller. */
const CORE_SIZE = 64;
const DECIDER_SIZE = 46;
/** The side of the square a lid mark is drawn in, and how much of the lid it takes. */
const MARK_BOX = 24;
const MARK_SHARE = 0.5625;

/**
 * A model alone: a sealed block with a black lid and a mark on it. The
 * mark says which model it is; the size says how large it is. Every
 * measure follows the side, so a small block is the same block.
 */
const sealed = (site: Site, side: number, mark: ReactNode): Solid => {
  const scale = (side * MARK_SHARE) / MARK_BOX;
  const inset = (side - MARK_BOX * scale) / 2;
  const unit = side / CORE_SIZE;
  return box(
    site,
    side,
    side,
    58 * unit,
    {},
    {
      front: [
        rules(0, 10 * unit, side, 1, 0, "ik-line"),
        area(22 * unit, 30 * unit, 20 * unit, 4 * unit, "ik-well"),
      ],
      side: rules(0, 10 * unit, side, 1, 0, "ik-line"),
      top: (
        <g transform={`translate(${inset} ${inset}) scale(${scale})`}>{mark}</g>
      ),
    },
    "solid"
  );
};

/** Where the verdict card lies: front and right of the plate. */
const CARD_AT: Place = { x: 18, y: 18, z: 6 };
/** Where the one who decides stands: on a seat at the back of the plate. */
const SEAT_AT: Place = { x: -16, y: -16, z: 6 };
const SEAT_HEIGHT = 3;
/** How large the one who decides is drawn. People are slight, so larger. */
const DECIDER_SCALE = 0.5;
const PEOPLE_SCALE = 0.65;
const PEOPLE: readonly Block[] = ["person", "team"];

/**
 * Who can give a verdict: a script (the terminal), a language model alone
 * or with its settings, another machine, a person or a team.
 */
const DECIDERS: readonly Block[] = [
  "terminal",
  "core",
  "model",
  "machine",
  "person",
  "team",
];

/** The card a verdict is stamped on: a tick, or a cross when it failed. */
const verdict = (site: Site, at: Place = CARD_AT): Solid =>
  box(
    site,
    34,
    34,
    2,
    at,
    {
      top: [
        area(3, 3, 28, 28, "fig-plate"),
        moving(
          "fig-draw",
          "verdict",
          site.alarm ? cross(9, 9, 16) : tick(8, 7, 18)
        ),
      ],
    },
    site.alarm ? "fig-shake" : "fig-slide"
  );

/**
 * A verdict station: a plate, a seat at the back with the one who decides
 * on it, and the verdict card at the front. A check and a judge are this
 * same station; only who is on the seat differs. `usual` is who decides
 * when the part names no one.
 */
const stationOf = (site: Site, usual: Block): Solid[] => {
  const decider =
    site.sign !== undefined && DECIDERS.includes(site.sign) ? site.sign : usual;
  return [
    box(site, 82, 82, 6),
    box(site, 40, 40, SEAT_HEIGHT, SEAT_AT),
    small(
      site,
      decider,
      PEOPLE.includes(decider) ? PEOPLE_SCALE : DECIDER_SCALE,
      { ...SEAT_AT, z: (SEAT_AT.z ?? 0) + SEAT_HEIGHT },
      motion("fig-nod")
    ),
    verdict(site),
  ];
};

/** The body of a breaker: how wide, how deep and how high. */
const BREAKER_WIDTH = 46;
const BREAKER_DEPTH = 30;
const BREAKER_HEIGHT = 50;
/** The track the lever runs in, on the front of the body. */
const TRACK_X = 16;
const TRACK_Y = 9;
const TRACK_WIDTH = 14;
const TRACK_HEIGHT = 32;
/** The lever: how high it is, and how far it stands out of the body. */
const LEVER_HEIGHT = 8;
const LEVER_OUT = 10;

/**
 * A guardrail: a breaker, a box with one lever on its front. The lever is
 * up while actions go through: when an action reaches the part, the lever
 * goes down and up again. When the guardrail stops an action, the lever
 * trips: it drops to the foot of its track and stays there.
 */
const railOf = (site: Site): Solid[] => [
  box(site, 62, 46, 4, { y: 2 }),
  box(
    site,
    BREAKER_WIDTH,
    BREAKER_DEPTH,
    BREAKER_HEIGHT,
    { z: 4 },
    {
      front: [
        area(TRACK_X, TRACK_Y, TRACK_WIDTH, TRACK_HEIGHT, "ik-well"),
        rules(TRACK_X + TRACK_WIDTH + 4, TRACK_Y + 4, 6, 1, 0, "ik-line"),
        ring(TRACK_X + TRACK_WIDTH + 7, TRACK_Y + TRACK_HEIGHT - 4, 2.4),
        lamps(8, TRACK_Y + 4),
      ],
      side: rules(6, 38, 18, 3, 3),
    }
  ),
  box(
    site,
    TRACK_WIDTH - 2,
    LEVER_OUT,
    LEVER_HEIGHT,
    {
      x: TRACK_X + TRACK_WIDTH / 2 - BREAKER_WIDTH / 2,
      y: (BREAKER_DEPTH + LEVER_OUT) / 2,
      z:
        4 +
        (site.alarm
          ? BREAKER_HEIGHT - TRACK_Y - TRACK_HEIGHT + 1
          : BREAKER_HEIGHT - TRACK_Y - LEVER_HEIGHT - 1),
    },
    site.alarm
      ? { front: area(0, 0, TRACK_WIDTH - 2, LEVER_HEIGHT, "fig-level") }
      : {},
    site.alarm ? "fig-trip" : "fig-throw"
  ),
];

/** An upright panel on a foot, with a drawing on its front. */
const panel = (site: Site, front: Faces["front"], foot = 30): Solid[] => [
  box(site, 66, foot, 5, { y: 4 }),
  box(site, 62, 9, 48, { y: -2, z: 5 }, { front }),
];

/** The objects a tool can hold: what it acts on, shown inside it. */
const HELD: readonly Block[] = [
  "calendar",
  "checklist",
  "drum",
  "envelope",
  "filebox",
  "keycard",
  "ledger",
  "page",
  "table",
  "terminal",
];

/** How large the object of a tool stands, and how small its toolbox. */
const PICKED_SCALE = 0.74;
const KIT_SCALE = 0.42;

/**
 * A tool that acts on an object: the object, picked out of a small
 * toolbox that stands beside it, at the front. A reader sees what the tool works on, and
 * the toolbox says that it is a tool and not the object itself. When the
 * tool works, the object lifts out once more.
 */
const pickedTool = (site: Site, held: Block): Solid[] => [
  small(site, held, PICKED_SCALE, { x: 9, y: -9 }, motion("fig-rise")),
  small(site, "toolbox", KIT_SCALE, { x: -28, y: 28 }),
];

type Draw = (site: Site) => Solid[];

const BLOCKS: Readonly<Record<Block, Draw>> = {
  // A harness with a model in it: the cabinet with a model layer on it,
  // and the settings of the model on the side of that layer.
  agent: (site) => agentOf(site),

  // A leaf of days on a foot, with today marked.
  calendar: (site) =>
    panel(
      site,
      [
        area(0, 0, 62, 11, "fig-ink"),
        stroke("M18 3v5M44 3v5", "fig-cut"),
        grid(7, 17, 48, 26, 4, 3),
        moving("fig-pop", "today", area(31, 25.67, 12, 8.67, "fig-level")),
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
          row < 2
            ? moving("fig-draw", `tick-${row}`, tick(7, y - 2.5, 5))
            : null,
          row === 2
            ? moving("fig-new fig-draw", "tick-new", tick(7, y - 2.5, 5))
            : null,
        ]),
      }
    ),
    box(site, 22, 7, 5, { y: -30, z: 4 }, {}, motion("fig-nod")),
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

  // A setting: a panel with a slider and a knob that turns. `level` is
  // where the slider stands. Nothing on it is text: a setting is a value, not advice.
  controls: (site) => {
    const travel = 40;
    const at = Math.min(1, Math.max(0, site.level)) * travel;
    return [
      box(
        site,
        80,
        60,
        16,
        {},
        {
          front: [area(8, 5, 30, 7, "fig-screen"), lamps(62, 8.5, 3, 6)],
          side: rules(8, 8, 44),
          top: [
            stroke(`M10 18h${travel}`),
            stroke("M10 13v3M20 14v2M30 13v3M40 14v2M50 13v3", "ik-detail"),
            area(10, 16.5, at, 3, "fig-level"),
            grid(10, 34, 40, 14, 4, 1),
            moving("fig-pop", "picked", area(30, 34, 10, 14, "ik-fill")),
          ],
        }
      ),
      box(site, 7, 12, 6, { x: -30 + at, y: -12, z: 16 }, {}, "fig-slide"),
      {
        at: [site.cx + 25, site.cy + 2, PAD_HEIGHT + 16],
        h: 7,
        inset: 0,
        mark: true,
        r: 10,
        rings: 0,
        rTop: 10,
        type: "drum",
      },
    ];
  },

  // The model alone: a sealed block with a black lid. Text in, text out.
  // The course draws it until a lesson shows the settings of a call.
  core: (site) => [
    sealed(
      site,
      CORE_SIZE,
      <g className="fig-turn fig-slow">{stroke(STAR, "fig-cut")}</g>
    ),
  ],

  // A decision model: the same sealed block, smaller, with a tick on the
  // lid where a language model has its star. It only picks.
  decider: (site) => [
    sealed(
      site,
      DECIDER_SIZE,
      moving("fig-draw", "tick", stroke(TICK, "fig-cut"))
    ),
  ],

  // Several agents at work.
  crew: (site) =>
    THREE.map((place, index) =>
      small(site, "agent", 0.5, place, motion("fig-rise", index))
    ),

  // Stored state: a drum of disks.
  drum: (site) => [
    {
      at: [site.cx, site.cy, PAD_HEIGHT],
      className: "fig-disks",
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
      },
      motion("fig-rise")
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
    // A file goes down into the box: when it jumps out, the whole file shows.
    ...[-12, 0, 12].flatMap((y, index) => [
      {
        ...box(site, 50, 3, 7, { y, z: 26 }, {}, motion("fig-pull", index)),
        sunk: 16,
      },
      box(
        site,
        14,
        3,
        4,
        { x: -14 + index * 14, y, z: 33 },
        {},
        motion("fig-pull", index)
      ),
    ]),
  ],

  // A judge: the verdict station with a model on its seat.
  judge: (site) => stationOf(site, "core"),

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
          moving("fig-draw", "key", stroke("M21.5 18H45M38 18v6M43.5 18v5")),
        ],
      },
      motion("fig-slide")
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
          row === 4
            ? moving(
                "fig-new fig-draw",
                "line-new",
                rules(14, 8 + row * 8, length - 14, 1, 0, "ik-line")
              )
            : rules(14, 8 + row * 8, length - 14),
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
          <g key="needle" transform="translate(17 17)">
            <g className="fig-needle">{stroke("M0 0l5-5")}</g>
          </g>,
          area(34, 8, 18, 9, "fig-screen"),
          lamps(60, 12.5, 2, 7),
          rules(34, 26, 34, 2, 5),
        ],
      }
    ),
    box(site, 18, 18, 8, { x: 10, y: 11, z: 14 }, {}, motion("fig-slide")),
  ],

  // The model with its settings: the sealed block with a black lid, and
  // on its side a slider and a knob, as on a setting part.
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
        side: [
          rules(0, 10, 64, 1, 0, "ik-line"),
          ...settingMarks(MODEL_SETTINGS),
        ],
        top: (
          <g transform="translate(14 14) scale(1.5)">
            <g className="fig-turn fig-slow">{stroke(STAR, "fig-cut")}</g>
          </g>
        ),
      },
      "solid"
    ),
    sliderGrip(site, { d: 64, top: 58, w: 64 }, MODEL_SETTINGS),
  ],

  // What gets built: a page with a bar, a picture and two cards.
  page: (site) =>
    panel(site, [
      rules(0, 9, 62, 1, 0, "ik-line"),
      lamps(5, 4.5, 3, 5, 0),
      area(6, 14, 50, 14, "fig-screen"),
      moving(motion("fig-pop", 1), "card-1", area(6, 32, 23, 11, "ik-detail")),
      moving(motion("fig-pop", 2), "card-2", area(33, 32, 23, 11, "ik-detail")),
    ]),

  // A closed place to act in: a floor with a wall around it.
  pen: (site) => [
    box(
      site,
      88,
      88,
      3,
      {},
      {
        top: [
          area(6, 6, 76, 76, "ik-well"),
          moving("fig-sweep", "sweep", stroke("M6 6h76")),
        ],
      }
    ),
    box(site, 88, 4, 22, { y: -42, z: 3 }),
    box(site, 4, 80, 22, { x: -42, z: 3 }),
    box(site, 4, 80, 22, { x: 42, z: 3 }),
    box(site, 88, 4, 22, { y: 42, z: 3 }),
  ],

  // A hard check: the verdict station with a script on its seat.
  press: (site) => stationOf(site, "terminal"),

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
        .map((x, index) =>
          box(
            site,
            8,
            34,
            24,
            { x, z: 6 },
            { side: rules(6, 7, 22, 2, 6) },
            motion("fig-rise", index)
          )
        ),
    ];
  },

  // The program around the model: a cabinet with a layer each for the
  // history and the context, the tools on its side and the loop on its lid.
  rack: (site) => harnessOf(site),

  // A rule applied before an action: a breaker, with a lever that trips.
  rail: (site) => railOf(site),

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
          ...[0, 1, 2].map((bay) =>
            moving(
              motion("fig-pop", bay),
              `drive-${bay}`,
              area(6, 6 + bay * 12, 34, 8, "ik-well")
            )
          ),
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
          moving("fig-draw", "last", rules(8, 53, 20, 1, 0, "ik-line")),
        ],
      },
      motion("fig-rise")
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
          moving("fig-pop", "head", area(6, 6, 64, 9.2, "ik-fill")),
          moving(motion("fig-pop", 1), "keys", area(6, 6, 16, 46, "ik-fill")),
          grid(6, 6, 64, 46, 4, 5),
        ],
      }
    ),
  ],

  // Several people.
  team: (site) =>
    THREE.flatMap((place, index) => figure(site, 0.95, place, index)),

  // Commands: a dark screen with a prompt.
  terminal: (site) =>
    panel(site, [
      area(5, 5, 52, 38, "fig-ink"),
      moving("fig-draw", "prompt", stroke("M12 14l8 6l-8 6", "fig-cut")),
      <g className="fig-blink" key="cursor">
        {stroke("M24 29h12", "fig-cut")}
      </g>,
    ]),

  // Something an agent can call: a box with a lid, a latch and a handle.
  // A tool that acts on an object is that object, picked out of a small
  // toolbox beside it.
  toolbox: (site) =>
    site.sign !== undefined && HELD.includes(site.sign)
      ? pickedTool(site, site.sign)
      : [
          box(
            site,
            64,
            42,
            26,
            {},
            {
              front: [
                rules(0, 9, 64, 1, 0, "ik-line"),
                moving("fig-nod", "latch", area(28, 5, 8, 8, "fig-plate")),
              ],
              side: rules(0, 9, 42, 1, 0, "ik-line"),
            }
          ),
          box(site, 4, 6, 7, { x: -15, z: 26 }, {}, motion("fig-rise")),
          box(site, 4, 6, 7, { x: 15, z: 26 }, {}, motion("fig-rise")),
          box(site, 38, 6, 4, { z: 33 }, {}, motion("fig-rise")),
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
              site.alarm ? "alarm fig-fill" : "live fig-fill"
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

/** Every object a tool can carry the sign of. */
export const SIGN_NAMES = HELD;

/** Everyone who can stand on the seat of a verdict station. */
export const DECIDER_NAMES = DECIDERS;

/** The solids of a block at a place, with its pad, back to front. */
export const solidsOfBlock = (block: Block, site: Site): Solid[] => [
  pad(site),
  ...BLOCKS[block](site),
];
