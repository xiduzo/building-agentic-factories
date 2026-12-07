import { findLesson } from "@factories/curriculum/course";
import { createFileRoute, notFound } from "@tanstack/react-router";
import { isOpen } from "@/features/course/open";
import { LessonPlayer } from "@/features/learn/lesson-player";

/** The step in the address counts from 1; the player counts from 0. */
const stepIndex = (step: string): number => Number(step) - 1;

export const Route = createFileRoute("/learn/$lesson/$step")({
  // A lesson or a step that does not exist is a missing page. So is a
  // lesson that is not open yet.
  beforeLoad: ({ params }) => {
    const lesson = findLesson(params.lesson);
    if (
      lesson?.steps[stepIndex(params.step)] === undefined ||
      !isOpen(lesson.id)
    ) {
      throw notFound();
    }
  },
  component: LessonRoute,
  head: ({ params }) => {
    const lesson = findLesson(params.lesson);
    const step = lesson?.steps[stepIndex(params.step)];
    return {
      meta:
        lesson && step
          ? [
              { title: `${lesson.title}: ${step.label}` },
              { content: lesson.subtitle, name: "description" },
            ]
          : [],
    };
  },
});

function LessonRoute() {
  const params = Route.useParams();
  const lesson = findLesson(params.lesson);
  if (lesson === undefined) {
    return null;
  }
  return (
    <LessonPlayer
      key={lesson.id}
      lesson={lesson}
      step={stepIndex(params.step)}
    />
  );
}
