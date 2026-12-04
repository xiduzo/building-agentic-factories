import type { Lesson, Step } from "@factories/curriculum/schema";
import type { NodePart, Scene } from "@factories/scene/model";

/**
 * What a step changed, worked out from the lesson: the author writes each
 * step in full, and the player finds the difference. Pure.
 */

/** One line of "what changed", with the parts of the figure it is about. */
export interface Change {
  /** True when the line names its parts; false when the figure was compared. */
  readonly named: boolean;
  readonly parts: readonly string[];
  readonly text: string;
}

/** A metric of a step, with the value it had one step earlier. */
export interface Reading {
  readonly id: string;
  readonly label: string;
  readonly moved: boolean;
  readonly unit: string | undefined;
  readonly value: number | string;
  readonly was: number | string | undefined;
}

const LETTER = /[a-z0-9]/u;

const differs = (before: NodePart, after: NodePart): boolean =>
  before.label !== after.label ||
  before.note !== after.note ||
  before.level !== after.level ||
  before.tone !== after.tone ||
  before.at.x !== after.at.x ||
  before.at.y !== after.at.y ||
  (after.highlight && !before.highlight);

/**
 * The parts of a scene that are new or look different from the scene
 * before, and the parts a new link runs to.
 */
export const changedParts = (before: Scene, after: Scene): string[] => {
  const earlier = new Map(before.nodes.map((node) => [node.id, node]));
  const links = new Set(before.links.map((link) => link.id));
  const reached = new Set(
    after.links.filter((link) => !links.has(link.id)).map((link) => link.to)
  );
  return after.nodes
    .filter((node) => {
      const old = earlier.get(node.id);
      return old === undefined || differs(old, node) || reached.has(node.id);
    })
    .map((node) => node.id);
};

/** Whether a text holds a name as a word of its own, or as its start. */
const names = (text: string, name: string): boolean => {
  if (name === "") {
    return false;
  }
  const at = text.indexOf(name);
  return at >= 0 && !LETTER.test(text[at - 1] ?? " ");
};

/** The parts of a scene that a line of text names by their label. */
export const partsNamed = (text: string, scene: Scene): string[] => {
  const lower = text.toLowerCase();
  return scene.nodes
    .filter((node) => names(lower, node.label.toLowerCase()))
    .map((node) => node.id);
};

/**
 * The lines of "what changed" of a step. A line that names parts points at
 * those; any other line points at everything that changed in the figure.
 */
export const changesOf = (step: Step, before: Scene): Change[] => {
  const changed = changedParts(before, step.scene);
  const fallback =
    changed.length > 0
      ? changed
      : step.scene.nodes
          .filter((node) => node.highlight)
          .map((node) => node.id);
  return step.changed.map((text) => {
    const named = partsNamed(text, step.scene);
    return named.length > 0
      ? { named: true, parts: named, text }
      : { named: false, parts: fallback, text };
  });
};

/**
 * The number to draw at each part: the place of the first line that names
 * it, counted from 1. A part no line names gets no number.
 */
export const marksOf = (changes: readonly Change[]): Map<string, number> => {
  const marks = new Map<string, number>();
  for (const [index, change] of changes.entries()) {
    if (!change.named) {
      continue;
    }
    for (const part of change.parts) {
      if (!marks.has(part)) {
        marks.set(part, index + 1);
      }
    }
  }
  return marks;
};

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

/** Every metric of a step, next to its value one step earlier. */
export const readingsOf = (
  lesson: Lesson,
  step: Step,
  before: Step | undefined
): Reading[] =>
  lesson.metrics.flatMap((metric) => {
    const value = step.metrics[metric.id];
    if (value === undefined) {
      return [];
    }
    const was = before?.metrics[metric.id];
    return [
      {
        id: metric.id,
        label: metric.label,
        moved: was !== undefined && was !== value,
        unit: metric.unit,
        value,
        was,
      },
    ];
  });
