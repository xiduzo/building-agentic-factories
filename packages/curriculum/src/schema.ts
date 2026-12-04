import type { Scene } from "@factories/scene/model";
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
const MAX_CHANGES = 4;
const MIN_STEPS = 3;

/** Lower-case words joined by hyphens. Ids are part of links and of progress. */
const id = z.string().regex(/^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/u);

const day = z.string().regex(/^\d{4}-\d{2}-\d{2}$/u);

const isScene = (value: unknown): value is Scene =>
  typeof value === "object" &&
  value !== null &&
  "nodes" in value &&
  "links" in value &&
  "packets" in value;

export const metricSchema = z.object({
  id,
  label: z.string().min(1),
  unit: z.string().optional(),
});

export const predictionSchema = z.object({
  /** What the learner should have thought of. Shown after they answer. */
  answer: z.string().min(1),
  question: z.string().min(1),
});

export const stepSchema = z.object({
  body: z.array(z.string().min(1)).min(1).max(MAX_PARAGRAPHS),
  callout: z.string().min(1),
  /** What is different from the step before, as short phrases. */
  changed: z.array(z.string().min(1)).max(MAX_CHANGES),
  chapter: z.enum(CHAPTERS),
  id,
  label: z.string().min(1).max(MAX_LABEL),
  /** The value of every metric of the lesson at this step. */
  metrics: z.record(z.string(), z.union([z.number(), z.string()])),
  /** Asked before this step is shown. */
  predict: predictionSchema.optional(),
  /** The full state of the diagram at this step. */
  scene: z.custom<Scene>(isScene, "a scene built with scene(...)"),
});

export const lessonSchema = z.object({
  difficulty: z.enum(DIFFICULTIES),
  id,
  metrics: z.array(metricSchema),
  minutes: z.number().int().positive(),
  /** The id of the module in the course, such as "01-the-model-call". */
  module: z.string().min(1),
  /** The day a person last confirmed the lesson, as YYYY-MM-DD. */
  reviewedAt: day,
  steps: z.array(stepSchema).min(MIN_STEPS),
  subtitle: z.string().min(1),
  title: z.string().min(1),
  volatility: z.enum(VOLATILITIES),
});

export type Chapter = (typeof CHAPTERS)[number];
export type Metric = z.infer<typeof metricSchema>;
export type Prediction = z.infer<typeof predictionSchema>;
export type Step = z.infer<typeof stepSchema>;
export type Lesson = z.infer<typeof lessonSchema>;
