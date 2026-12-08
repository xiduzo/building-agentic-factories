import type { Entry, Module } from "@factories/curriculum/course";
import { findLesson, LEVELS, MODULES } from "@factories/curriculum/course";
import type { Lesson } from "@factories/curriculum/schema";
import { Item, ItemGroup } from "@factories/ui/components/item";
import { Kbd } from "@factories/ui/components/kbd";
import { cn } from "@factories/ui/lib/utils";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";
import { useEffect } from "react";
import {
  lessonNumber,
  moduleNumber,
  twoDigits,
} from "@/features/course/numbering";
import { isOpen } from "@/features/course/open";
import type { Progress } from "@/features/progress/progress";
import {
  completedSteps,
  isComplete,
  resumeStep,
} from "@/features/progress/progress";
import { useProgress } from "@/features/progress/store";

export const Route = createFileRoute("/map")({
  component: CourseMap,
  head: () => ({
    meta: [{ title: "The course · Building Agentic Factories" }],
  }),
});

const LABEL = "font-mono text-muted-foreground text-xs";

/* Thin slanted lines: a lesson that is written but not open yet. */
const HATCH =
  "bg-[repeating-linear-gradient(135deg,var(--muted-foreground)_0_1px,transparent_1px_4px)] opacity-60";

const ENTRIES = MODULES.flatMap((module) => module.lessons);

/* The lessons a learner can open, and how many are still being made. */
const OPEN = ENTRIES.filter((entry) => isOpen(entry.id));
const BEING_MADE = ENTRIES.length - OPEN.length;

/* The dashed rule that leads the eye from a title to its state. */
function Leader() {
  return (
    <span
      aria-hidden="true"
      className="border-border min-w-6 flex-1 border-b border-dashed"
    />
  );
}

function PublishedRow({
  lesson,
  number,
}: {
  readonly lesson: Lesson;
  readonly number: number;
}) {
  const { progress } = useProgress();
  const done = completedSteps(progress, lesson);
  const complete = isComplete(progress, lesson);
  const going = done > 0 && !complete;
  let status = (
    <span className="text-muted-foreground flex items-center gap-1">
      {lesson.minutes} min <ArrowRight className="size-3" />
    </span>
  );
  if (complete) {
    status = (
      <span className="flex items-center gap-1">
        <Check className="size-3" /> done
      </span>
    );
  } else if (going) {
    status = (
      <span className="text-signal flex items-center gap-1.5">
        <span className="bg-signal size-1.5 rounded-full" />
        step {done} of {lesson.steps.length}
      </span>
    );
  }
  return (
    <Item
      className="-mx-2 flex-nowrap items-baseline gap-2.5 px-2 py-1.5"
      render={
        <Link
          params={{
            lesson: lesson.id,
            step: complete ? "1" : String(resumeStep(progress, lesson)),
          }}
          to="/learn/$lesson/$step"
        />
      }
      role="listitem"
      size="xs"
    >
      <span
        className={cn(
          "font-mono text-xs font-semibold tabular-nums",
          going && "text-signal"
        )}
      >
        {twoDigits(number)}
      </span>
      <span className="text-[15px] font-medium">{lesson.title}</span>
      <Leader />
      <span className="shrink-0 font-mono text-[10px]">{status}</span>
    </Item>
  );
}

/* A lesson that a learner cannot open yet: planned, or being made. */
function ClosedRow({
  entry,
  number,
  state,
}: {
  readonly entry: Entry;
  readonly number: number;
  readonly state: "being made" | "planned";
}) {
  return (
    <Item
      className="text-muted-foreground -mx-2 flex-nowrap items-baseline gap-2.5 px-2 py-1.5"
      role="listitem"
      size="xs"
    >
      <span className="text-muted-foreground/60 font-mono text-xs tabular-nums">
        {twoDigits(number)}
      </span>
      <span className="text-[15px]">{entry.title}</span>
      <Leader />
      <span className="text-muted-foreground/60 shrink-0 font-mono text-[10px]">
        {state}
      </span>
    </Item>
  );
}

const FINAL_STOP = /\.$/u;

/* "After this module you can" + the outcomes as one sentence. */
const canDo = (outcomes: readonly string[]): string =>
  `After this module you can ${outcomes
    .map(
      (outcome) =>
        outcome.charAt(0).toLowerCase() +
        outcome.slice(1).replace(FINAL_STOP, "")
    )
    .join("; ")}.`;

function ModuleList({ module }: { readonly module: Module }) {
  return (
    <section className="grid gap-1.5 sm:pl-11">
      <h3 className="flex items-baseline gap-3">
        <span className={LABEL}>{moduleNumber(module.id)}</span>
        <span className="font-display text-xl font-bold">{module.title}</span>
      </h3>
      <p className="text-muted-foreground text-[15px] leading-relaxed text-pretty">
        {canDo(module.outcomes)}
      </p>
      <ItemGroup className="gap-0 pt-2.5">
        {module.lessons.map((entry) => {
          const lesson = findLesson(entry.id);
          const number = lessonNumber(entry.id);
          return lesson && isOpen(entry.id) ? (
            <PublishedRow key={entry.id} lesson={lesson} number={number} />
          ) : (
            <ClosedRow
              entry={entry}
              key={entry.id}
              number={number}
              state={lesson ? "being made" : "planned"}
            />
          );
        })}
      </ItemGroup>
    </section>
  );
}

interface Here {
  readonly lesson: Lesson;
  readonly module: Module;
  readonly step: string;
}

/* The first open lesson in course order that is not complete, and where to open it. */
const hereOf = (progress: Progress): Here | undefined => {
  for (const module of MODULES) {
    for (const entry of module.lessons) {
      const lesson = findLesson(entry.id);
      if (
        lesson !== undefined &&
        isOpen(lesson.id) &&
        !isComplete(progress, lesson)
      ) {
        return {
          lesson,
          module,
          step: String(resumeStep(progress, lesson)),
        };
      }
    }
  }
  return undefined;
};

const isDone = (progress: Progress, lessonId: string): boolean => {
  const lesson = findLesson(lessonId);
  return lesson !== undefined && isComplete(progress, lesson);
};

/* How much of a lesson is done, from nothing (0) to all of it (1). */
const shareDone = (progress: Progress, lessonId: string): number => {
  const lesson = findLesson(lessonId);
  if (lesson === undefined || lesson.steps.length === 0) {
    return 0;
  }
  return completedSteps(progress, lesson) / lesson.steps.length;
};

/*
 * One cell per lesson, grouped per module; the groups are as wide as their
 * lesson count. A done lesson fills its cell; a lesson in progress fills it
 * in signal blue, as far as the learner got. A lesson that is being made
 * has slanted lines.
 */
function CourseBar() {
  const { progress } = useProgress();
  return (
    <div aria-hidden="true" className="flex h-3 min-w-0 flex-1 gap-1.5">
      {MODULES.map((module) => (
        <div
          className="flex min-w-0 gap-px"
          key={module.id}
          style={{ flexBasis: 0, flexGrow: module.lessons.length }}
        >
          {module.lessons.map((entry) => {
            if (!isOpen(entry.id)) {
              return (
                <span className={cn("min-w-0 flex-1", HATCH)} key={entry.id} />
              );
            }
            const share = shareDone(progress, entry.id);
            return (
              <span
                className="bg-border relative min-w-0 flex-1"
                key={entry.id}
              >
                {share > 0 ? (
                  <span
                    className={cn(
                      "absolute inset-y-0 left-0",
                      share < 1 ? "bg-signal" : "bg-foreground"
                    )}
                    style={{ width: `${share * 100}%` }}
                  />
                ) : null}
              </span>
            );
          })}
        </div>
      ))}
    </div>
  );
}

const isTyping = (target: EventTarget | null): boolean =>
  target instanceof HTMLElement &&
  (target.isContentEditable ||
    ["INPUT", "TEXTAREA", "SELECT", "BUTTON", "A"].includes(target.tagName));

function ProgressBand() {
  const { progress } = useProgress();
  const navigate = useNavigate();
  // The count is over the open lessons: a learner cannot do the others.
  const total = OPEN.length;
  const done = OPEN.filter((entry) => isDone(progress, entry.id)).length;
  const percent = total === 0 ? 0 : Math.round((done / total) * 100);
  const here = hereOf(progress);
  const moduleDone = here
    ? here.module.lessons.filter((entry) => isDone(progress, entry.id)).length
    : 0;

  const hereLesson = here?.lesson.id;
  const hereStep = here?.step;
  useEffect(() => {
    if (hereLesson === undefined || hereStep === undefined) {
      return;
    }
    const onKey = (event: KeyboardEvent) => {
      if (
        event.key !== "Enter" ||
        event.metaKey ||
        event.ctrlKey ||
        event.altKey ||
        event.shiftKey ||
        isTyping(event.target)
      ) {
        return;
      }
      event.preventDefault();
      navigate({
        params: { lesson: hereLesson, step: hereStep },
        to: "/learn/$lesson/$step",
      });
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [hereLesson, hereStep, navigate]);

  const frame = "max-w-page mx-auto w-full px-6 sm:px-12 2xl:px-24";
  return (
    <div className="font-mono text-xs">
      <div className="bg-muted/40 border-b">
        <div className={cn(frame, "flex h-11 items-center gap-4")}>
          <h1 className="sr-only">The course</h1>
          <span className="flex-none tabular-nums">
            {done}/{total}
            <span className="text-muted-foreground ml-2">{percent}%</span>
          </span>
          <CourseBar />
          {here ? (
            <span className="text-muted-foreground hidden flex-none border-l pl-4 tabular-nums md:inline">
              mod{" "}
              <span className="text-signal">
                {Number(moduleNumber(here.module.id))} · {moduleDone}/
                {here.module.lessons.filter((entry) => isOpen(entry.id)).length}
              </span>
            </span>
          ) : null}
        </div>
      </div>
      <div
        className={cn(
          frame,
          "text-muted-foreground flex items-center justify-between gap-4 py-2 text-[10px]"
        )}
      >
        <ul className="flex gap-4">
          <li className="flex items-center gap-1.5">
            <span className="bg-foreground h-2.5 w-1.5" /> done
          </li>
          <li className="flex items-center gap-1.5">
            <span className="bg-signal h-2.5 w-1.5" /> in progress
          </li>
          <li className="flex items-center gap-1.5">
            <span className="bg-border h-2.5 w-1.5" /> to do
          </li>
          {BEING_MADE > 0 ? (
            <li className="flex items-center gap-1.5">
              <span className={cn("h-2.5 w-1.5", HATCH)} /> being made
            </li>
          ) : null}
        </ul>
        {here ? (
          <Link
            className="flex min-w-0 items-center gap-2"
            params={{ lesson: here.lesson.id, step: here.step }}
            to="/learn/$lesson/$step"
          >
            <span>next</span>
            <span className="text-foreground truncate font-sans text-xs font-medium">
              {here.lesson.title}
            </span>
            <Kbd className="rounded-none border">↵</Kbd>
          </Link>
        ) : (
          <span>
            {BEING_MADE > 0 ? "more lessons are being made" : "course done"}
          </span>
        )}
      </div>
    </div>
  );
}

function CourseMap() {
  return (
    <main className="w-full flex-1">
      {/* Sticks under the site header (h-16 and its border). */}
      <header className="bg-background sticky top-[calc(4rem+1px)] z-10 border-b">
        <ProgressBand />
      </header>
      <div className="mx-auto max-w-[820px] px-6 pb-24">
        {LEVELS.map((level) => {
          const onLevel = MODULES.filter(
            (module) => module.level === level.number
          );
          return onLevel.length > 0 ? (
            <section
              className="grid gap-9 border-b pt-14 pb-12"
              key={level.number}
            >
              <h2 className="flex items-end gap-5">
                <span className="font-display text-6xl leading-[0.85] font-bold slashed-zero tabular-nums">
                  <span className="sr-only">Level </span>
                  {level.number}
                </span>
                <span className="grid gap-1">
                  <span className="font-display text-[22px] font-bold">
                    {level.rung}
                  </span>
                  <span className="text-muted-foreground text-sm font-normal text-pretty">
                    {level.summary}
                  </span>
                </span>
              </h2>
              {onLevel.map((module) => (
                <ModuleList key={module.id} module={module} />
              ))}
            </section>
          ) : null;
        })}
      </div>
    </main>
  );
}
