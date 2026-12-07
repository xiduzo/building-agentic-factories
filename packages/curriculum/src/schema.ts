import type { Part, Scene } from "@factories/scene/model";
import { z } from "zod";

export const CHAPTERS = [
  "setup",
  "problem",
  "technique",
  "solution",
  "trade-off",
  "insight",
  "recap",
] as const;

export const DIFFICULTIES = ["beginner", "intermediate", "advanced"] as const;

export const VOLATILITIES = ["evergreen", "fast"] as const;

const MAX_LABEL = 60;
const MAX_PARAGRAPHS = 3;
const MIN_STEPS = 3;
const MAX_BARS = 40;
const MAX_OPTIONS = 4;
const MAX_OPTION_LABEL = 24;
const MIN_CRITERIA = 2;
const MAX_CRITERIA = 4;
/** Every lesson gives this many recall questions, so later lessons can ask them. */
export const RECALL_QUESTIONS = 2;

/** Lower-case words joined by hyphens. Ids are part of links and of progress. */
const id = z.string().regex(/^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/u);

const day = z.string().regex(/^\d{4}-\d{2}-\d{2}$/u);

const isScene = (value: unknown): value is Scene =>
  typeof value === "object" &&
  value !== null &&
  "nodes" in value &&
  "links" in value &&
  "packets" in value;

const isPart = (value: unknown): value is Part =>
  typeof value === "object" &&
  value !== null &&
  "id" in value &&
  "type" in value;

/**
 * What a state of a lever changes in the figure: parts to put in, each in
 * the place of the part with the same id, and ids of parts to take out.
 * Build the parts with the kit, as in a scene.
 */
export const sceneChangeSchema = z.object({
  put: z.array(z.custom<Part>(isPart, "a part built with the kit")).optional(),
  take: z.array(id).optional(),
});

/**
 * How the figure follows a lever that drags a number. `scenes` holds
 * changes from a value on: the last whose `from` the value reached is made.
 * `follow` names a node whose level follows the number, with a note that
 * may hold the tokens of the lever.
 */
const dragged = {
  follow: z.object({ note: z.string().min(1).optional(), part: id }).optional(),
  scenes: z
    .array(sceneChangeSchema.extend({ from: z.number().int() }))
    .optional(),
};

/** A value a lever shows: a number, or a few words. */
const reading = z.union([z.number(), z.string().min(1)]);

/** A place in a list, counted from 0. */
const place = z.number().int().min(0);

/** An option of a question, by its place, and a sentence about it. */
const reasons = z.array(z.object({ at: place, why: z.string().min(1) }));

export const predictionSchema = z.object({
  /** What the learner should have thought of. Shown after they answer. */
  answer: z.string().min(1),
  /**
   * Answers to choose from. With options the learner must pick one before
   * the answer shows. `right` is the place of the correct option.
   */
  options: z.array(z.string().min(1)).min(2).max(MAX_OPTIONS).optional(),
  /**
   * The options that are right in part, with a better option next to them.
   * `why` says what is right in the option and what it misses. They count
   * as not right.
   */
  partly: reasons.optional(),
  question: z.string().min(1),
  right: place.optional(),
  /**
   * While the question is asked, the figure stays on the step before. This
   * change puts in what the question tells of, so the figure shows the
   * question: the setup, never the answer.
   */
  scene: sceneChangeSchema.optional(),
  /** The options that are wrong. `why` says what the mistake in the option is. */
  wrong: reasons.optional(),
});

/**
 * A question about a lesson that the player asks at the start of a later
 * lesson. It stands alone: the learner reads it with no figure and no text
 * of the lesson in view, so it must not point at either.
 */
export const recallSchema = z.object({
  /** Why the right option is right. Shown after the learner picks. */
  answer: z.string().min(1),
  options: z.array(z.string().min(1)).min(2).max(MAX_OPTIONS),
  /**
   * The options that are right in part, with a better option next to them.
   * `why` says what is right in the option and what it misses. They count
   * as not right.
   */
  partly: reasons.optional(),
  question: z.string().min(1),
  right: place,
  /** The options that are wrong. `why` says what the mistake in the option is. */
  wrong: reasons.optional(),
});

/**
 * A question the learner answers in words of their own. The player then
 * shows a sample answer and the criteria, and the learner ticks the criteria
 * that their answer meets. Nothing grades the text.
 */
export const explanationSchema = z.object({
  /** What a good answer holds, each as one short sentence to tick. */
  criteria: z.array(z.string().min(1)).min(MIN_CRITERIA).max(MAX_CRITERIA),
  question: z.string().min(1),
  /** One good answer, to compare with. */
  sample: z.string().min(1),
});

/**
 * A fault to find in the figure. The learner picks the part where the work
 * first went wrong; any part of the scene can be picked.
 */
export const diagnosisSchema = z.object({
  /** What to say about a wrong part that needs words of its own. */
  clues: z.record(id, z.string().min(1)).optional(),
  /** The id of the part where the work first went wrong. */
  fault: id,
  /** Why that part is the fault. Shown when the learner finds it. */
  found: z.string().min(1),
  /** What to say about any other wrong part. */
  otherwise: z.string().min(1),
  /** What went wrong, and what to look for. */
  task: z.string().min(1),
});

/** The words the sentences of a cut may hold in double braces. */
export const LEVER_TOKENS = ["value", "rest", "sum", "share"] as const;

/** What every lever can hold on top of its control. */
const guidance = {
  /**
   * The reading the learner looks for, and what to say when they get it.
   * It turns the lever from a display into a thing to find out.
   */
  goal: z.object({ found: z.string().min(1), reading }).optional(),
  /** What the learner is to find out with the lever, as one instruction. */
  task: z.string().min(1).optional(),
};

/**
 * A row of bars that the learner cuts in two by dragging a number. The
 * player works out the rest: how many bars fall after the cut (`rest`), the
 * total of the bars before it (`sum`) and that total as a share of all bars
 * (`share`).
 */
const cutSchema = z.object({
  /** The height of each bar, in order. */
  bars: z.array(z.number().positive()).min(2).max(MAX_BARS),
  ...dragged,
  kind: z.literal("cut"),
  /** What the bars show, as the title of the chart. */
  label: z.string().min(1),
  /** What the cut leads to. It may hold any token of `LEVER_TOKENS`. */
  outcome: z.string().min(1),
  /** The sentence with the number to drag, written as `{{value}}`. */
  prompt: z.string().min(1),
  /** How many bars stand before the cut when the step opens. */
  start: z.number().int().positive(),
  task: guidance.task,
  /** What one bar is, such as "Turn". */
  unit: z.string().min(1),
});

/**
 * One number that the learner drags, with one reading for each value it
 * can have. The first reading belongs to `min`, the next to `min` plus one.
 */
const dialSchema = z.object({
  ...guidance,
  ...dragged,
  kind: z.literal("dial"),
  /** The value that the first reading belongs to. */
  min: z.number().int(),
  /** What the reading is, such as "Cost against one agent". */
  outcome: z.string().min(1),
  /** The sentence with the number to drag, written as `{{value}}`. */
  prompt: z.string().min(1),
  readings: z.array(reading).min(2).max(MAX_BARS),
  /** The value when the step opens. */
  start: z.number().int(),
  /** Set after a reading that is a number, such as "×". */
  unit: z.string().min(1).optional(),
});

/** A few options of which the learner picks one, each with its reading. */
const choiceSchema = z.object({
  ...guidance,
  kind: z.literal("choice"),
  options: z
    .array(
      z.object({
        label: z.string().min(1).max(MAX_OPTION_LABEL),
        reading,
        /** What the figure changes while this option is picked. */
        scene: sceneChangeSchema.optional(),
        /** The ids of the parts of the figure that this option is about. */
        spot: z.array(id).optional(),
      })
    )
    .min(2)
    .max(MAX_OPTIONS),
  outcome: z.string().min(1),
  /** What the options are, such as "This change touches". */
  prompt: z.string().min(1),
  /** The place of the option picked when the step opens. Leave it out to open with none. */
  start: place.optional(),
});

/**
 * A row of switches. The first rule that agrees with the switches gives
 * the reading; `otherwise` gives it when no rule agrees.
 */
const switchesSchema = z.object({
  ...guidance,
  kind: z.literal("switches"),
  otherwise: reading,
  outcome: z.string().min(1),
  /** What the switches are, such as "Abilities in this session". */
  prompt: z.string().min(1),
  rules: z
    .array(
      z.object({
        /** The places of the switches that must be off. */
        off: z.array(place).optional(),
        /** The places of the switches that must be on. */
        on: z.array(place).optional(),
        reading,
        /** What the figure changes while this rule gives the reading. */
        scene: sceneChangeSchema.optional(),
      })
    )
    .min(1),
  switches: z
    .array(
      z.object({
        label: z.string().min(1).max(MAX_OPTION_LABEL),
        /** Whether the switch is on when the step opens. */
        on: z.boolean(),
        /** What the figure changes while the switch is on. */
        scene: sceneChangeSchema.optional(),
        /**
         * What the figure changes while the switch is off. The changes of
         * all switches are made together, in the order of the switches, so
         * two switches that are off both show.
         */
        without: sceneChangeSchema.optional(),
      })
    )
    .min(2)
    .max(MAX_OPTIONS),
});

/** The control of a step that the learner works, to see what it leads to. */
export const leverSchema = z.discriminatedUnion("kind", [
  cutSchema,
  dialSchema,
  choiceSchema,
  switchesSchema,
]);

/**
 * A paragraph of a step. A note is a paragraph about one part of the
 * figure: the player gives both the same number.
 */
export const paragraphSchema = z.union([
  z.string().min(1),
  z.object({ at: id, text: z.string().min(1) }),
]);

export const stepSchema = z.object({
  body: z.array(paragraphSchema).min(1).max(MAX_PARAGRAPHS),
  callout: z.string().min(1),
  chapter: z.enum(CHAPTERS),
  /** A fault for the learner to find in the figure of this step. */
  diagnose: diagnosisSchema.optional(),
  /** A question the learner answers in words of their own. */
  explain: explanationSchema.optional(),
  id,
  label: z.string().min(1).max(MAX_LABEL),
  /** The control of this step that the learner works. */
  lever: leverSchema.optional(),
  /** Asked before this step is shown. */
  predict: predictionSchema.optional(),
  /** The full state of the diagram at this step. */
  scene: z.custom<Scene>(isScene, "a scene built with scene(...)"),
});

export const lessonSchema = z.object({
  difficulty: z.enum(DIFFICULTIES),
  id,
  minutes: z.number().int().positive(),
  /** The id of the module in the course, such as "01-the-model-call". */
  module: z.string().min(1),
  /** The questions about this lesson that later lessons ask. */
  recall: z.array(recallSchema).length(RECALL_QUESTIONS),
  /** The day a person last confirmed the lesson, as YYYY-MM-DD. */
  reviewedAt: day,
  steps: z.array(stepSchema).min(MIN_STEPS),
  subtitle: z.string().min(1),
  title: z.string().min(1),
  volatility: z.enum(VOLATILITIES),
});

export type Chapter = (typeof CHAPTERS)[number];
export type Cut = z.infer<typeof cutSchema>;
export type Dial = z.infer<typeof dialSchema>;
export type Choice = z.infer<typeof choiceSchema>;
export type Switches = z.infer<typeof switchesSchema>;
export type Lever = z.infer<typeof leverSchema>;
export type LeverSceneChange = z.infer<typeof sceneChangeSchema>;
export type LeverReading = z.infer<typeof reading>;
export type Paragraph = z.infer<typeof paragraphSchema>;
export type LeverToken = (typeof LEVER_TOKENS)[number];
export type Prediction = z.infer<typeof predictionSchema>;
export type Recall = z.infer<typeof recallSchema>;
export type Explanation = z.infer<typeof explanationSchema>;
export type Diagnosis = z.infer<typeof diagnosisSchema>;
export type Step = z.infer<typeof stepSchema>;
export type Lesson = z.infer<typeof lessonSchema>;

/** A sentence about one option of a question. */
export interface Reason {
  readonly at: number;
  readonly why: string;
}

/** The options and the answers of a question, for a prediction or a recall. */
export interface Question {
  readonly options?: readonly string[] | undefined;
  readonly partly?: readonly Reason[] | undefined;
  readonly right?: number | undefined;
  readonly wrong?: readonly Reason[] | undefined;
}

/** Why an option is right only in part, or nothing when it is not such an option. */
export const partlyWhy = (question: Question, at: number): string | undefined =>
  question.partly?.find((item) => item.at === at)?.why;

/** Why an option is wrong, or nothing when the lesson does not say. */
export const wrongWhy = (question: Question, at: number): string | undefined =>
  question.wrong?.find((item) => item.at === at)?.why;

/** The words of a paragraph, whether it is a note or not. */
export const wordsOf = (paragraph: Paragraph): string =>
  typeof paragraph === "string" ? paragraph : paragraph.text;
