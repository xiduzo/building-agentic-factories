import type { Lesson } from "./schema.ts";

/**
 * The one way to write a lesson. It adds nothing at run time: it gives the
 * lesson file its type. The content rules in `rules.ts` do the checking.
 */
export const defineLesson = (lesson: Lesson): Lesson => lesson;
