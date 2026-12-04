import type { Module } from "@factories/curriculum/course";
import { LEVELS, MODULES } from "@factories/curriculum/course";

/** Two digits, as the manual numbers its sections: 01, 02, … */
export const twoDigits = (value: number): string =>
  String(value).padStart(2, "0");

const ORDER: readonly string[] = MODULES.flatMap((module) =>
  module.lessons.map((entry) => entry.id)
);

/** The lesson's place in the course, counted from one over its modules. */
export const lessonNumber = (lessonId: string): number => {
  const index = ORDER.indexOf(lessonId);
  return index === -1 ? 0 : index + 1;
};

export const moduleOf = (moduleId: string): Module | undefined =>
  MODULES.find((module) => module.id === moduleId);

export const rungOf = (level: number): string =>
  LEVELS.find((item) => item.number === level)?.rung ?? "";

/** "02" from a module id such as "02-from-chat-to-agent". */
export const moduleNumber = (moduleId: string): string =>
  moduleId.split("-")[0] ?? "";
