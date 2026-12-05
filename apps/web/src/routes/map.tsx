import type { Entry, Module } from "@factories/curriculum/course";
import { findLesson, LEVELS, MODULES } from "@factories/curriculum/course";
import type { Lesson } from "@factories/curriculum/schema";
import {
  Item,
  ItemActions,
  ItemContent,
  ItemGroup,
  ItemTitle,
} from "@factories/ui/components/item";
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
    meta: [{ title: "Course map · Building Agentic Factories" }],
  }),
});

const LABEL = "font-mono text-muted-foreground text-xs";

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
    <span className="flex items-center gap-1 font-mono text-xs">
      {lesson.minutes} min <ArrowRight className="size-3" />
    </span>
  );
  if (complete) {
    status = <Check aria-label="Done" className="size-4" />;
  } else if (going) {
    status = (
      <span className="text-signal flex items-center gap-1.5 font-mono text-xs">
        <span className="bg-signal size-1.5 rounded-full" />
        step {done} of {lesson.steps.length}
      </span>
    );
  }
  return (
    <Item
      className={cn("border-0 border-b px-2 py-2", going && "bg-signal-tint")}
      render={
        <Link
          params={{ lesson: lesson.id, step: "1" }}
          to="/learn/$lesson/$step"
        />
      }
      size="xs"
    >
      <ItemContent>
        <ItemTitle>
          <span className="mr-3 font-mono text-xs tabular-nums">
            {twoDigits(number)}
          </span>
          {lesson.title}
        </ItemTitle>
      </ItemContent>
      <ItemActions>{status}</ItemActions>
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
      className="text-muted-foreground border-0 border-b px-2 py-2"
      size="xs"
    >
      <ItemContent>
        <ItemTitle className="font-normal">
          <span className="text-muted-foreground/60 mr-3 font-mono text-xs tabular-nums">
            {twoDigits(number)}
          </span>
          {entry.title}
        </ItemTitle>
      </ItemContent>
      <ItemActions>
        <span className="text-muted-foreground/60 font-mono text-xs">
          planned
        </span>
      </ItemActions>
    </Item>
  );
}

function ModuleList({ module }: { readonly module: Module }) {
  return (
    <section className="grid content-start">
      <h3 className="border-foreground flex items-baseline gap-3 border-b-2 pb-2">
        <span className={LABEL}>{moduleNumber(module.id)}</span>
        <span className="font-display text-xl font-semibold tracking-tight">
          {module.title}
        </span>
      </h3>
      <div className="grid gap-1.5 border-b py-3">
        <p className={cn(LABEL, "tracking-wider uppercase")}>
          After this module you can
        </p>
        <ul className="grid gap-1 text-sm text-pretty">
          {module.outcomes.map((outcome) => (
            <li className="flex gap-2" key={outcome}>
              <span aria-hidden="true" className="text-muted-foreground">
                –
              </span>
              {outcome}
            </li>
          ))}
        </ul>
      </div>
      <ItemGroup className="gap-0">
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
    <div className="grid gap-2 justify-self-end">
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
  const total = MODULES.reduce((sum, module) => sum + module.lessons.length, 0);
  return (
    <main className="max-w-page mx-auto w-full px-6 pb-24 sm:px-12 2xl:px-24">
      <header className="border-foreground grid gap-8 border-b py-12 md:grid-cols-[1fr_auto]">
        <div className="grid gap-2">
          <h1 className="font-display text-5xl font-bold tracking-tight sm:text-6xl">
            Course map
          </h1>
          <p className="text-muted-foreground text-lg">
            Seven levels, {MODULES.length} modules, {total} lessons. Start at
            level zero and climb.
          </p>
        </div>
        <YourProgress modules={MODULES} />
        <div className="md:col-start-2 md:justify-self-end">
          <Legend />
        </div>
      </header>
      {LEVELS.map((level) => {
        const onLevel = MODULES.filter(
          (module) => module.level === level.number
        );
        return onLevel.length > 0 ? (
          <section
            className="grid gap-8 border-b py-10 md:grid-cols-[14rem_minmax(0,1fr)]"
            key={level.number}
          >
            <div className="grid content-start gap-3">
              <h2 className="grid gap-1">
                <span className="font-display text-6xl leading-none font-bold">
                  <span className="sr-only">Level </span>
                  {level.number}
                </span>
                <span className="font-display text-xl font-semibold">
                  {level.rung}
                </span>
              </h2>
              <p className="text-muted-foreground text-sm text-pretty">
                {level.summary}
              </p>
            </div>
            <div className="grid gap-10 lg:grid-cols-2">
              {onLevel.map((module) => (
                <ModuleList key={module.id} module={module} />
              ))}
            </div>
          </section>
        ) : null;
      })}
    </main>
  );
}
