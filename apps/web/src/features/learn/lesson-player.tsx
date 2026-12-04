import { nextLesson } from "@factories/curriculum/course";
import type { FactRegistry } from "@factories/curriculum/facts";
import { FACTS } from "@factories/curriculum/facts";
import type { Lesson, Step } from "@factories/curriculum/schema";
import {
  Alert,
  AlertDescription,
  AlertTitle,
} from "@factories/ui/components/alert";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@factories/ui/components/breadcrumb";
import { Button } from "@factories/ui/components/button";
import { cn } from "@factories/ui/lib/utils";
import { Link, useNavigate } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Eye } from "lucide-react";
import { useCallback, useEffect, useMemo, useState } from "react";
import Header from "@/components/header";
import {
  lessonNumber,
  moduleNumber,
  moduleOf,
  rungOf,
  twoDigits,
} from "@/features/course/numbering";
import { useProgress } from "@/features/progress/store";
import { Stage } from "@/features/stage/stage";
import type { PlayerEvent, PlayerState } from "./player";
import { isLastStep, reduce, start } from "./player";

const FACT = /\{\{fact:(?<id>[a-z0-9.-]+)\}\}/u;
const registry: FactRegistry = FACTS;

/** Lesson text, with each fact reference shown as its value and its source. */
function Words({ text }: { readonly text: string }) {
  const match = FACT.exec(text);
  const id = match?.groups?.id;
  if (match === null || id === undefined) {
    return text;
  }
  const entry = registry[id];
  const rest = text.slice(match.index + match[0].length);
  return (
    <>
      {text.slice(0, match.index)}
      {entry === undefined ? null : (
        <a
          className="underline decoration-dotted"
          href={entry.source.url}
          rel="noopener"
          title={`As of ${entry.asOf}`}
        >
          {entry.value}
        </a>
      )}
      <Words text={rest} />
    </>
  );
}

const NUMBER = new Intl.NumberFormat("en");

/** The small blue capitals that name a block: KEEP THIS, ANSWER, … */
const LABEL =
  "text-signal font-mono text-[10px] font-bold uppercase tracking-wider";

/** Where the learner is, in the header: level, module, lesson, chapter. */
function Crumb({
  lesson,
  number,
  step,
}: {
  readonly lesson: Lesson;
  readonly number: string;
  readonly step: Step;
}) {
  const module = moduleOf(lesson.module);
  const parts = [
    module === undefined
      ? undefined
      : `Level ${module.level} · ${rungOf(module.level)}`,
    module === undefined
      ? undefined
      : `Module ${moduleNumber(lesson.module)} · ${module.title}`,
    `Lesson ${number}`,
  ].filter((part) => part !== undefined);
  return (
    <Breadcrumb aria-label="Where you are" className="min-w-0">
      <BreadcrumbList className="flex-nowrap gap-1.5 font-mono text-[10px] tracking-wide whitespace-nowrap uppercase sm:gap-2">
        {parts.flatMap((part, index) => [
          <BreadcrumbItem className="min-w-0" key={part}>
            {index === 1 ? (
              <BreadcrumbLink className="truncate" render={<Link to="/map" />}>
                {part}
              </BreadcrumbLink>
            ) : (
              <span className="truncate">{part}</span>
            )}
          </BreadcrumbItem>,
          <BreadcrumbSeparator key={`${part}/`}>/</BreadcrumbSeparator>,
        ])}
        <BreadcrumbItem>
          <BreadcrumbPage className="text-muted-foreground">
            {step.chapter}
          </BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  );
}

/** Every step of the lesson, as links; the current one set large. */
function Steps({
  current,
  lesson,
}: {
  readonly current: number;
  readonly lesson: Lesson;
}) {
  return (
    <ol className="grid gap-1.5 py-2.5">
      {lesson.steps.map((item, index) => (
        <li key={item.id}>
          <Link
            aria-current={index === current ? "step" : undefined}
            className={cn(
              "hover:text-foreground block text-[15px] leading-snug transition-colors",
              index < current && "text-muted-foreground",
              index > current && "text-muted-foreground/60",
              index === current &&
                "font-display text-foreground text-2xl leading-tight font-bold tracking-[-0.6px]"
            )}
            params={{ lesson: lesson.id, step: String(index + 1) }}
            to="/learn/$lesson/$step"
          >
            {item.label}
          </Link>
        </li>
      ))}
    </ol>
  );
}

function Narration({ step }: { readonly step: Step }) {
  return (
    <div aria-live="polite" className="grid gap-[23px]">
      {step.body.map((paragraph) => (
        <p className="text-[15px] leading-[23px]" key={paragraph}>
          <Words text={paragraph} />
        </p>
      ))}
    </div>
  );
}

/** What this step added to the figure. Nothing when nothing changed. */
function Changed({ step }: { readonly step: Step }) {
  if (step.changed.length === 0) {
    return null;
  }
  return (
    <div className="grid gap-1.5 border-t pt-3">
      <h2 className={LABEL}>What changed</h2>
      <ul className="text-muted-foreground grid gap-1.5 text-[13px] leading-snug">
        {step.changed.map((change) => (
          <li key={change}>
            + <Words text={change} />
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Each metric of the lesson, with its value in this step. */
function Metrics({
  lesson,
  step,
}: {
  readonly lesson: Lesson;
  readonly step: Step;
}) {
  return (
    <dl className="border-foreground flex flex-none border">
      {lesson.metrics.map((metric) => {
        const value = step.metrics[metric.id];
        const shown = typeof value === "number" ? NUMBER.format(value) : value;
        return (
          <div
            className="border-foreground flex min-w-0 flex-1 flex-col-reverse justify-end gap-0.5 border-l px-4 py-3.5 first:border-l-0"
            key={metric.id}
          >
            <dt className="text-muted-foreground text-xs leading-snug">
              {metric.label}
            </dt>
            <dd className="font-mono text-xl font-bold whitespace-nowrap">
              {shown}
              {metric.unit && typeof value === "number"
                ? ` ${metric.unit}`
                : null}
            </dd>
          </div>
        );
      })}
    </dl>
  );
}

const BOX = "border-foreground flex-none border p-5";

/** The sentence to keep from a step, under the figure. */
function Callout({ step }: { readonly step: Step }) {
  return (
    <Alert className={cn(BOX, "flex items-center gap-6")}>
      <AlertTitle className={cn(LABEL, "flex-none")}>
        {step.chapter === "recap" ? "Next" : "Keep this"}
      </AlertTitle>
      <AlertDescription className="font-display text-foreground flex-1 text-[22px] leading-[26px] font-bold tracking-[-0.4px] text-pretty">
        <Words text={step.callout} />
      </AlertDescription>
    </Alert>
  );
}

/**
 * A step that asks something first shows the question; the learner thinks,
 * then reveals the answer and the sentence to keep.
 */
function Prediction({
  onReveal,
  revealed,
  step,
}: {
  readonly onReveal: () => void;
  readonly revealed: boolean;
  readonly step: Step;
}) {
  if (step.predict === undefined) {
    return null;
  }
  return (
    <Alert className={cn(BOX, "flex flex-wrap items-center gap-6")}>
      <div className="grid min-w-64 flex-1 gap-1.5">
        <AlertTitle className={LABEL}>Predict · before you go on</AlertTitle>
        <AlertDescription className="font-display text-foreground text-lg leading-[23px] font-bold">
          <Words text={step.predict.question} />
        </AlertDescription>
      </div>
      {revealed ? (
        <div className="border-signal grid min-w-64 flex-1 gap-1.5 border-l-2 pl-5">
          <p className={LABEL}>Answer</p>
          <p className="text-[15px] leading-[21px]">
            <Words text={step.predict.answer} />
          </p>
          <p className="text-[13px] leading-[18px] font-bold">
            <Words text={step.callout} />
          </p>
        </div>
      ) : (
        <Button className="flex-none" onClick={onReveal} size="lg">
          Think first, then reveal <Eye />
        </Button>
      )}
    </Alert>
  );
}

/** One tick per step: done thin and black, current thick, to come grey. */
function Ticks({
  current,
  total,
}: {
  readonly current: number;
  readonly total: number;
}) {
  return (
    <div aria-hidden="true" className="flex flex-1 items-center gap-1">
      {Array.from({ length: total }, (_, index) => (
        <span
          className={cn(
            "h-0.5 flex-1",
            index <= current ? "bg-foreground" : "bg-muted-foreground/30",
            index === current && "h-1.5"
          )}
          // biome-ignore lint/suspicious/noArrayIndexKey: a tick is only its place
          key={index}
        />
      ))}
    </div>
  );
}

const KEYS: Readonly<Record<string, PlayerEvent>> = {
  ArrowLeft: { type: "back" },
  ArrowRight: { type: "next" },
};

interface LessonPlayerProps {
  readonly lesson: Lesson;
  /** The step in the address, counted from 0. */
  readonly step: number;
}

/**
 * The lesson screen, an assembly sheet that fills the window: the step
 * index and the text on the left; the metrics, the figure and the sentence
 * to keep on the right; the step bar at the bottom.
 */
export function LessonPlayer({ lesson, step: addressed }: LessonPlayerProps) {
  const navigate = useNavigate();
  const { complete } = useProgress();
  // The address holds the step. This component adds what the address does
  // not hold: the step shown before, and whether the answer is revealed.
  const [shown, setShown] = useState({ from: addressed, step: addressed });
  const [revealed, setRevealed] = useState(false);
  if (shown.step !== addressed) {
    setShown({ from: shown.step, step: addressed });
    setRevealed(false);
  }
  const state: PlayerState = useMemo(
    () => ({ from: shown.from, revealed, step: start(lesson, addressed).step }),
    [revealed, shown.from, lesson, addressed]
  );
  const scenes = useMemo(
    () => lesson.steps.map((item) => item.scene),
    [lesson]
  );

  const apply = useCallback(
    (event: PlayerEvent) => {
      const next = reduce(lesson, state, event);
      setRevealed(next.revealed);
      if (next.step !== state.step) {
        navigate({
          params: { lesson: lesson.id, step: String(next.step + 1) },
          to: "/learn/$lesson/$step",
        });
      }
    },
    [lesson, state, navigate]
  );
  const goBack = useCallback(() => apply({ type: "back" }), [apply]);
  const goNext = useCallback(() => apply({ type: "next" }), [apply]);
  const reveal = useCallback(() => apply({ type: "reveal" }), [apply]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const move = KEYS[event.key];
      if (move !== undefined) {
        apply(move);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [apply]);

  const current = lesson.steps[state.step];
  const previous = lesson.steps[state.from] ?? current;

  useEffect(() => {
    if (current !== undefined) {
      complete(lesson.id, current.id);
    }
  }, [complete, lesson.id, current]);

  if (current === undefined || previous === undefined) {
    return null;
  }
  const following = nextLesson(lesson.id);
  const atEnd = isLastStep(lesson, state);
  const number = twoDigits(lessonNumber(lesson.id));

  return (
    <div className="flex min-h-svh flex-col lg:h-svh">
      <Header
        crumb={<Crumb lesson={lesson} number={number} step={current} />}
      />
      <main className="mx-auto flex w-full max-w-[90rem] flex-1 flex-col gap-8 px-6 py-8 sm:px-12 lg:min-h-0 lg:flex-row lg:gap-12">
        <aside className="flex flex-col gap-2 lg:w-64 lg:flex-none lg:overflow-y-auto xl:w-72">
          <h1 className="grid gap-2">
            <span className="font-mono text-[44px] leading-none font-bold tracking-[-2px]">
              {number}
            </span>
            <span className="text-muted-foreground text-[13px]">
              {lesson.title}
            </span>
          </h1>
          <div className="bg-foreground h-px flex-none" />
          <nav aria-label="Steps of this lesson">
            <Steps current={state.step} lesson={lesson} />
          </nav>
          <div className="flex-1" />
          <Narration step={current} />
          <Changed step={current} />
        </aside>
        <section
          aria-label="Figure"
          className="flex min-w-0 flex-1 flex-col gap-6"
        >
          <Metrics lesson={lesson} step={current} />
          <div className="border-foreground flex h-[60vw] max-h-[32rem] flex-none overflow-hidden border p-4 lg:h-auto lg:max-h-none lg:min-h-0 lg:flex-1">
            <div className="relative min-w-0 flex-1">
              <Stage
                description={`${current.label}. ${current.body.join(" ")}`}
                fig={`FIG. ${Number(number)}.${state.step + 1}`}
                fill
                fit={scenes}
                from={previous.scene}
                name={current.label}
                to={current.scene}
              />
            </div>
          </div>
          {current.predict === undefined ? (
            <Callout step={current} />
          ) : (
            <Prediction
              onReveal={reveal}
              revealed={state.revealed}
              step={current}
            />
          )}
        </section>
      </main>
      <nav aria-label="Steps" className="bg-background border-t">
        <div className="mx-auto flex w-full max-w-[90rem] items-center gap-6 px-6 py-4 sm:px-12">
          <Button
            className="border-foreground"
            disabled={state.step === 0}
            onClick={goBack}
            size="lg"
            variant="outline"
          >
            <ArrowLeft /> Back
          </Button>
          <Ticks current={state.step} total={lesson.steps.length} />
          <span className="font-mono text-[11px] tabular-nums">
            {state.step + 1} / {lesson.steps.length}
          </span>
          {atEnd ? null : (
            <Button onClick={goNext} size="lg">
              Next step <ArrowRight />
            </Button>
          )}
          {atEnd && following !== undefined ? (
            <Button
              nativeButton={false}
              render={
                <Link
                  params={{ lesson: following.id, step: "1" }}
                  to="/learn/$lesson/$step"
                />
              }
              size="lg"
            >
              Next lesson <ArrowRight />
            </Button>
          ) : null}
          {atEnd && following === undefined ? (
            <Button nativeButton={false} render={<Link to="/map" />} size="lg">
              Back to the course map
            </Button>
          ) : null}
        </div>
      </nav>
    </div>
  );
}
