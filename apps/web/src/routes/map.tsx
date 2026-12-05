import type { Entry, Module } from "@factories/curriculum/course";
import { findLesson, LEVELS, MODULES } from "@factories/curriculum/course";
import type { Lesson } from "@factories/curriculum/schema";
import { Item, ItemGroup } from "@factories/ui/components/item";
import { cn } from "@factories/ui/lib/utils";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";
import {
  lessonNumber,
  moduleNumber,
  twoDigits,
} from "@/features/course/numbering";
import type { Progress } from "@/features/progress/progress";
import { completedSteps, isComplete } from "@/features/progress/progress";
import { useProgress } from "@/features/progress/store";

export const Route = createFileRoute("/map")({
  component: CourseMap,
  head: () => ({
    meta: [{ title: "The course · Building Agentic Factories" }],
  }),
});

const LABEL = "font-mono text-muted-foreground text-xs";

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
          params={{ lesson: lesson.id, step: "1" }}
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

function PlannedRow({
  entry,
  number,
}: {
  readonly entry: Entry;
  readonly number: number;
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
        planned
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
          return lesson ? (
            <PublishedRow key={entry.id} lesson={lesson} number={number} />
          ) : (
            <PlannedRow entry={entry} key={entry.id} number={number} />
          );
        })}
      </ItemGroup>
    </section>
  );
}

const doneCount = (progress: Progress, modules: readonly Module[]): number =>
  modules
    .flatMap((module) => module.lessons)
    .filter((entry) => {
      const lesson = findLesson(entry.id);
      return lesson !== undefined && isComplete(progress, lesson);
    }).length;

function YourProgress({ modules }: { readonly modules: readonly Module[] }) {
  const { progress } = useProgress();
  const total = modules.reduce((sum, module) => sum + module.lessons.length, 0);
  const done = doneCount(progress, modules);
  return (
    <div className="grid gap-2">
      <p className="font-mono text-xs">
        <span className="font-medium tracking-wider uppercase">
          Your progress
        </span>
        <span className="text-muted-foreground ml-3">
          {done} of {total} · in this browser
        </span>
      </p>
      <div aria-hidden="true" className="flex h-1.5 gap-px">
        {Array.from({ length: total }, (_, index) => (
          <span
            className={cn(
              "w-1 flex-none",
              index < done ? "bg-foreground" : "bg-border"
            )}
            // biome-ignore lint/suspicious/noArrayIndexKey: the cells have no identity but their place
            key={index}
          />
        ))}
      </div>
    </div>
  );
}

function Legend() {
  return (
    <ul className={cn(LABEL, "flex flex-wrap gap-5")}>
      <li className="flex items-center gap-1.5">
        <Check className="size-3" /> done
      </li>
      <li className="flex items-center gap-1.5">
        <span className="bg-signal size-2 rounded-full" /> in progress
      </li>
      <li className="flex items-center gap-1.5">
        <span className="bg-muted-foreground h-px w-3" /> planned
      </li>
    </ul>
  );
}

function CourseMap() {
  return (
    <main className="w-full flex-1">
      {/* Sticks under the site header (h-16 and its border). */}
      <header className="border-foreground bg-background sticky top-[calc(4rem+1px)] z-10 border-b">
        <div className="mx-auto flex max-w-[820px] flex-wrap items-end justify-between gap-6 px-6 pt-12 pb-8">
          <h1 className="sr-only">The course</h1>
          <YourProgress modules={MODULES} />
          <Legend />
        </div>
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
