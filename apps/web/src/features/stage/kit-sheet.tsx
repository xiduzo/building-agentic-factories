import { LESSONS } from "@factories/curriculum/course";
import type { Block, NodePart, Scene, Tone } from "@factories/scene/model";
import { cn } from "@factories/ui/lib/utils";
import { Plate } from "react-isokit";
import { BLOCK_NAMES } from "./blocks";
import { boundsOf, PartBody } from "./parts";
import { Stage } from "./stage";

/**
 * The kit sheet: every block of the kit, drawn once in each state. It is
 * the page to look at after a change to a block or to the look of the
 * figures.
 */

const STATES = [
  { className: "", name: "at rest", tone: "neutral" },
  { className: "live", name: "live", tone: "neutral" },
  { className: "alarm", name: "alarm", tone: "red" },
] as const satisfies readonly {
  className: string;
  name: string;
  tone: Tone;
}[];

/** How full the blocks that fill up are drawn on the sheet. */
const SHOWN_LEVEL = 0.6;

const sample = (block: Block, tone: Tone): NodePart => ({
  at: { x: 0, y: 0 },
  block,
  glyph: "",
  highlight: false,
  id: block,
  kind: block,
  label: block,
  level: SHOWN_LEVEL,
  note: "",
  shape: "box",
  tone,
  type: "node",
});

/** The scene of a lesson with the most parts: its fullest figure. */
const fullest = (scenes: readonly Scene[]): Scene | undefined =>
  scenes.toSorted((a, b) => b.nodes.length - a.nodes.length)[0];

const FIGURES = LESSONS.flatMap((lesson) => {
  const scenes = lesson.steps.map((step) => step.scene);
  const scene = fullest(scenes);
  return scene === undefined ? [] : [{ lesson, scene, scenes }];
});

export function KitSheet() {
  return (
    <div className="mx-auto grid w-full max-w-[1440px] gap-10 px-6 py-10 md:px-12">
      <header className="grid gap-2">
        <p className="text-signal font-mono text-xs tracking-widest uppercase">
          The kit
        </p>
        <h1 className="text-4xl font-bold tracking-tight">Blocks</h1>
        <p className="text-muted-foreground max-w-prose">
          Every object a figure is built from, at rest, live and in alarm. All
          blocks stand on the same pad and use the same solids and details.
        </p>
      </header>
      <ul className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-3 xl:grid-cols-4">
        {BLOCK_NAMES.map((block) => (
          <li className="border-border grid gap-2 border-t pt-3" key={block}>
            <p className="font-mono text-xs tracking-widest uppercase">
              {block}
            </p>
            <div className="grid grid-cols-[2fr_1fr] grid-rows-2 gap-1 [&>:first-child]:row-span-2">
              {STATES.map((state) => {
                const node = sample(block, state.tone);
                return (
                  <Plate
                    aspect={0.8}
                    credit={false}
                    fit={boundsOf(node)}
                    key={state.name}
                    label={`The ${block} block, ${state.name}.`}
                    pad={0.06}
                    role="img"
                  >
                    <g className={cn("fig-part", state.className)}>
                      <PartBody node={node} />
                    </g>
                  </Plate>
                );
              })}
            </div>
          </li>
        ))}
      </ul>
      <header className="grid gap-2">
        <h2 className="text-3xl font-bold tracking-tight">Figures</h2>
        <p className="text-muted-foreground max-w-prose">
          The fullest figure of every lesson, in the order of the course.
        </p>
      </header>
      <ul className="grid gap-x-6 gap-y-10 lg:grid-cols-2">
        {FIGURES.map(({ lesson, scene, scenes }, index) => (
          <li
            className="border-border grid gap-2 border-t pt-3"
            key={lesson.id}
          >
            <p className="font-mono text-xs tracking-widest uppercase">
              {String(index + 1).padStart(2, "0")} · {lesson.title}
            </p>
            <Stage
              description={lesson.title}
              fit={scenes}
              from={scene}
              to={scene}
            />
          </li>
        ))}
      </ul>
    </div>
  );
}
