import type { NodePart } from "@factories/scene/model";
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
export const CELL = 200;

/** The solids a part is drawn with, back to front. */
export const solidsOf = (node: NodePart): Solid[] =>
  solidsOfBlock(node.block, {
    alarm: node.tone === "red",
    cx: node.at.x * CELL,
    cy: node.at.y * CELL,
    level: node.level,
  });

/** The boxes that hold a part, to keep it in view. */
export const boundsOf = (node: NodePart): Box3[] => solidsOf(node).map(boundOf);

/** How high a part stands, for the name above it. */
export const heightOf = (node: NodePart): number =>
  Math.max(...boundsOf(node).map((bound) => bound.z + bound.h));

/**
 * The highest point of a part on the page: the back corner of its tallest
 * solid. A part's name goes just above it, clear of the object.
 */
export const crownOf = (node: NodePart): number =>
  Math.min(
    ...boundsOf(node).map(
      (bound) => project(bound.x, bound.y, bound.z + bound.h)[1]
    )
  );

/**
 * The object for one part. It draws again only when the part changes, so a
 * figure with many parts stays light while the flow plays.
 */
function Body({ node }: { readonly node: NodePart }) {
  return <Solids solids={solidsOf(node)} />;
}

export const PartBody = memo(Body);
