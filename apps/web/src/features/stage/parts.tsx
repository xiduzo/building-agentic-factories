import type { Block, NodePart } from "@factories/scene/model";
import { memo } from "react";
import type { Box3 } from "react-isokit";
import { project } from "react-isokit";
import { solidsOfBlock } from "./blocks";
import type { Solid } from "./solids";
import { boundOf, Solids } from "./solids";

/**
 * A part of a figure: the block its kind (or the part itself) names, put
 * at the part's place on the grid.
 */

/** World units between two grid positions. */
export const CELL = 240;

/** The kinds that are always drawn as one block, whatever block they name. */
const FIXED: Readonly<Record<string, Block>> = {
  check: "press",
  judge: "judge",
  tool: "toolbox",
};

/**
 * A part as the stage shows it. `apart` is for a harness or an agent whose
 * context stands beside it as a part of its own.
 */
export type ShownPart = NodePart & { readonly apart?: boolean };

/**
 * The solids a part is drawn with, back to front. A tool is an action, so
 * it is always a toolbox; the object it names is picked out of it. A check
 * or a judge is always a verdict station; the block it names is the one
 * who decides: a script, a model, a person.
 */
export const solidsOf = (node: ShownPart): Solid[] => {
  const fixed = FIXED[node.kind];
  return solidsOfBlock(fixed ?? node.block, {
    alarm: node.tone === "red",
    apart: node.apart === true,
    cx: node.at.x * CELL,
    cy: node.at.y * CELL,
    level: node.level,
    sign: fixed !== undefined && node.block !== fixed ? node.block : undefined,
  });
};

/** The boxes that hold a part, to keep it in view. */
export const boundsOf = (node: ShownPart): Box3[] =>
  solidsOf(node).map(boundOf);

/** How high a part stands, for the name above it. */
export const heightOf = (node: ShownPart): number =>
  Math.max(...boundsOf(node).map((bound) => bound.z + bound.h));

/**
 * The highest point of a part on the page: the back corner of its tallest
 * solid. A part's name goes just above it, clear of the object.
 */
export const crownOf = (node: ShownPart): number =>
  Math.min(
    ...boundsOf(node).map(
      (bound) => project(bound.x, bound.y, bound.z + bound.h)[1]
    )
  );

/**
 * The object for one part. It draws again only when the part changes, so a
 * figure with many parts stays light while the flow plays.
 */
function Body({ node }: { readonly node: ShownPart }) {
  return <Solids solids={solidsOf(node)} />;
}

export const PartBody = memo(Body);
