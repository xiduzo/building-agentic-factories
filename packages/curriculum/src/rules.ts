import { check } from "@factories/scene/build";
import type { FactRegistry } from "./facts.ts";
import { factIdsIn, withoutFacts } from "./facts.ts";
import type { Lesson, Step } from "./schema.ts";
import { lessonSchema } from "./schema.ts";

/**
 * The content rules. Each function returns the problems it finds as
 * sentences; an empty list means the lesson may be published.
 */

const MAX_PARAGRAPH_WORDS = 45;
const MAX_CALLOUT_WORDS = 30;
const DIGIT = /\d/u;
const SPACE = /\s+/u;

const words = (text: string): number =>
  text.trim().split(SPACE).filter(Boolean).length;

const textsOf = (step: Step): string[] => [
  step.label,
  ...step.body,
  step.callout,
  ...step.changed,
  ...(step.predict ? [step.predict.question, step.predict.answer] : []),
];

const textProblems = (step: Step, facts: FactRegistry): string[] => {
  const problems: string[] = [];
  for (const text of textsOf(step)) {
    for (const factId of factIdsIn(text)) {
      if (!(factId in facts)) {
        problems.push(`step "${step.id}" refers to unknown fact "${factId}"`);
      }
    }
    if (DIGIT.test(withoutFacts(text))) {
      problems.push(
        `step "${step.id}" states a number in its text ("${text}"); make it a fact`
      );
    }
  }
  for (const paragraph of step.body) {
    if (words(paragraph) > MAX_PARAGRAPH_WORDS) {
      problems.push(
        `step "${step.id}" has a paragraph of more than ${MAX_PARAGRAPH_WORDS} words`
      );
    }
  }
  if (words(step.callout) > MAX_CALLOUT_WORDS) {
    problems.push(
      `step "${step.id}" has a callout of more than ${MAX_CALLOUT_WORDS} words`
    );
  }
  return problems;
};

const metricProblems = (step: Step, lesson: Lesson): string[] => {
  const expected = lesson.metrics.map((metric) => metric.id);
  const given = Object.keys(step.metrics);
  const missing = expected.filter((id) => !given.includes(id));
  const extra = given.filter((id) => !expected.includes(id));
  return [
    ...missing.map((id) => `step "${step.id}" has no value for metric "${id}"`),
    ...extra.map(
      (id) => `step "${step.id}" has a value for unknown metric "${id}"`
    ),
  ];
};

/** A part keeps its kind for the whole lesson, so the engine can match it. */
const partProblems = (lesson: Lesson): string[] => {
  const kinds = new Map<string, string>();
  const problems: string[] = [];
  for (const step of lesson.steps) {
    for (const node of step.scene.nodes) {
      const earlier = kinds.get(node.id);
      if (earlier !== undefined && earlier !== node.kind) {
        problems.push(
          `part "${node.id}" is a ${earlier} and later a ${node.kind} (step "${step.id}")`
        );
      }
      kinds.set(node.id, node.kind);
    }
  }
  return problems;
};

const duplicateStepIds = (lesson: Lesson): string[] => {
  const seen = new Set<string>();
  const problems: string[] = [];
  for (const step of lesson.steps) {
    if (seen.has(step.id)) {
      problems.push(`step id "${step.id}" is used more than once`);
    }
    seen.add(step.id);
  }
  return problems;
};

export const lessonProblems = (
  input: unknown,
  facts: FactRegistry
): string[] => {
  const parsed = lessonSchema.safeParse(input);
  if (!parsed.success) {
    return parsed.error.issues.map(
      (issue) => `${issue.path.join(".")}: ${issue.message}`
    );
  }
  const lesson = parsed.data;
  const problems = [...duplicateStepIds(lesson), ...partProblems(lesson)];
  if (lesson.steps.at(-1)?.chapter !== "recap") {
    problems.push("the last step is not a recap");
  }
  for (const step of lesson.steps) {
    problems.push(
      ...textProblems(step, facts),
      ...metricProblems(step, lesson),
      ...check(step.scene).map((problem) => `step "${step.id}": ${problem}`)
    );
  }
  return problems;
};
