import type { Module, Path } from "@factories/curriculum/course";
import {
  DEFAULT_PATH,
  findPath,
  LEVELS,
  MODULES,
  modulesOf,
} from "@factories/curriculum/course";

/** Two digits, as the manual numbers its sections: 01, 02, … */
export const twoDigits = (value: number): string =>
  String(value).padStart(2, "0");

/** The lesson's place on a path, counted from one over its modules. */
export const lessonNumber = (lessonId: string, path?: Path): number => {
  const on = path ?? findPath(DEFAULT_PATH);
  const ids = on
    ? modulesOf(on).flatMap((module) => module.lessons.map((entry) => entry.id))
    : [];
  const index = ids.indexOf(lessonId);
  return index === -1 ? 0 : index + 1;
};

export const moduleOf = (moduleId: string): Module | undefined =>
  MODULES.find((module) => module.id === moduleId);

export const rungOf = (level: number): string =>
  LEVELS.find((item) => item.number === level)?.rung ?? "";

/** "02" from a module id such as "02-from-chat-to-agent". */
export const moduleNumber = (moduleId: string): string =>
  moduleId.split("-")[0] ?? "";
