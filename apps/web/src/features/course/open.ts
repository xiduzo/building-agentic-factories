import { isChecked } from "@factories/curriculum/course";

/**
 * True for a lesson that a learner can open. The built course opens only
 * the lessons that a person checked by hand. The development server opens
 * every lesson, so a writer can read the ones that are being made.
 */
export const isOpen = (lessonId: string): boolean =>
  import.meta.env.DEV || isChecked(lessonId);
