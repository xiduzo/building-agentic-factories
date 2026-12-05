import type { Step } from "@factories/curriculum/schema";

/** A paragraph of a step. A note has a number and the part it is about. */
export interface Note {
  /** The label of the part, or nothing for a plain paragraph. */
  readonly name: string | undefined;
  /** The number of the note, counted from 1; 0 for a plain paragraph. */
  readonly number: number;
  readonly parts: readonly string[];
  readonly text: string;
}

/** The paragraphs of a step, with a number for each one that is a note. */
export const notesOf = (step: Step): Note[] => {
  let number = 0;
  return step.body.map((paragraph) => {
    if (typeof paragraph === "string") {
      return { name: undefined, number: 0, parts: [], text: paragraph };
    }
    number += 1;
    const part = step.scene.nodes.find((node) => node.id === paragraph.at);
    return {
      name: part?.label,
      number,
      parts: [paragraph.at],
      text: paragraph.text,
    };
  });
};

/** The number to draw at each part that a note is about. */
export const noteMarks = (notes: readonly Note[]): Map<string, number> =>
  new Map(
    notes.flatMap((note) =>
      note.parts.map((part): [string, number] => [part, note.number])
    )
  );
