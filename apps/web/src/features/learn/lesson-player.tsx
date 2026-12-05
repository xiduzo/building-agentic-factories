import type { Asked } from "@factories/curriculum/course";
import { nextLesson, recallFor } from "@factories/curriculum/course";
import type { Lesson, Step } from "@factories/curriculum/schema";
import { wordsOf } from "@factories/curriculum/schema";
import { Button } from "@factories/ui/components/button";
import { cn } from "@factories/ui/lib/utils";
import { Link, useNavigate } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Eye } from "lucide-react";
import type { ReactNode } from "react";
import { useCallback, useEffect, useMemo, useState } from "react";
import Header from "@/components/header";
import { lessonNumber, twoDigits } from "@/features/course/numbering";
import { useProgress } from "@/features/progress/store";
import { Stage } from "@/features/stage/stage";
import type { Change, Note, Reading } from "./changes";
import { changesOf, marksOf, noteMarks, notesOf, readingsOf } from "./changes";
import { DiagnosePanel } from "./diagnose-panel";
import { ExplainPanel } from "./explain-panel";
import { LeverPanel } from "./lever-panel";
import type { PlayerEvent, PlayerState } from "./player";
import { reduce, start, viewOf } from "./player";
import { RecallPanel } from "./recall-panel";
import { LABEL, LARGE, Option, Words } from "./words";
import type { Written } from "./work";
import { answerRecall, openLesson, stepKey, write } from "./work";
import { useWork } from "./work-store";

const NUMBER = new Intl.NumberFormat("en");

/** Parts of the figure to put in the spot. */
type Spot = readonly string[];

const figure = (value: number | string): string =>
  typeof value === "number" ? NUMBER.format(value) : value;

/** What the learner points at: a line, and its parts of the figure. */
interface Pointer {
  readonly onPoint: (parts: readonly string[] | undefined) => void;
}

/**
 * A line that belongs to parts of the figure: point at it or give it focus
 * to find those parts. With a number, the figure shows the same number.
 */
function PointLine({
  children,
  number,
  onPoint,
  parts,
}: Pointer & {
  readonly children: ReactNode;
  /** The number of the line; 0 gives a dash. */
  readonly number: number;
  readonly parts: readonly string[];
}) {
  const point = useCallback(() => onPoint(parts), [parts, onPoint]);
  const leave = useCallback(() => onPoint(undefined), [onPoint]);
  return (
    <Button
      className="-mx-2 h-auto w-[calc(100%+1rem)] items-start justify-start gap-3 px-2 py-1.5 text-left text-[15px] leading-6 font-normal whitespace-normal"
      onBlur={leave}
      onFocus={point}
      onPointerEnter={point}
      onPointerLeave={leave}
      title="Show this in the figure"
      variant="ghost"
    >
      {number > 0 ? (
        <span
          aria-hidden="true"
          className="bg-signal text-background mt-0.5 grid size-5 flex-none place-items-center rounded-full font-mono text-[11px] font-bold"
        >
          {number}
        </span>
      ) : (
        <span
          aria-hidden="true"
          className="text-muted-foreground w-5 flex-none text-center"
        >
          –
        </span>
      )}
      <span className="min-w-0 flex-1">{children}</span>
    </Button>
  );
}

/**
 * The text of a step. A note carries the name of its part and a number
 * that the figure repeats at that part.
 */
function Narration({
  notes,
  ...pointer
}: Pointer & { readonly notes: readonly Note[] }) {
  return (
    <div aria-live="polite" className="grid gap-4">
      {notes.map((note) =>
        note.number === 0 ? (
          <p className="text-[15px] leading-6 text-pretty" key={note.text}>
            <Words text={note.text} />
          </p>
        ) : (
          <PointLine
            key={note.text}
            number={note.number}
            parts={note.parts}
            {...pointer}
          >
            {note.name === undefined ? null : (
              <span className={cn(LABEL, "block")}>{note.name}</span>
            )}
            <span className="block text-pretty">
              <Words text={note.text} />
            </span>
          </PointLine>
        )
      )}
    </div>
  );
}

/**
 * What this step changed, one line each. A line the learner points at
 * puts its parts of the figure in the spot. The lines carry the
 * numbers of the figure only when the step has no notes.
 */
function WhatChanged({
  changes,
  numbered,
  ...pointer
}: Pointer & {
  readonly changes: readonly Change[];
  readonly numbered: boolean;
}) {
  if (changes.length === 0) {
    return null;
  }
  return (
    <section className="grid gap-2">
      <h2 className={LABEL}>What changed</h2>
      <ol className="grid">
        {changes.map((change, index) => (
          <li key={change.text}>
            <PointLine
              number={numbered ? index + 1 : 0}
              parts={change.parts}
              {...pointer}
            >
              <span className="font-medium">
                <Words text={change.text} />
              </span>
            </PointLine>
          </li>
        ))}
      </ol>
    </section>
  );
}

/** The sentence to keep from a step. On the recap it says what comes next. */
function KeepThis({ step }: { readonly step: Step }) {
  return (
    <p className={`border-signal border-l-2 pl-4 ${LARGE}`}>
      <Words text={step.callout} />
    </p>
  );
}

/** On the recap: the sentence of every step before it, each a way back. */
function KeptSoFar({ lesson }: { readonly lesson: Lesson }) {
  return (
    <section aria-label="Summary of this lesson" className="border-t pt-5">
      <ol className="grid gap-2">
        {lesson.steps.map((step, index) =>
          step.chapter === "recap" ? null : (
            <li className="flex gap-3" key={step.id}>
              <span className="text-muted-foreground w-6 flex-none pt-1.5 font-mono text-[11px] font-bold tabular-nums">
                {twoDigits(index + 1)}
              </span>
              <Link
                className="hover:text-signal text-[15px] leading-6 font-medium text-pretty transition-colors"
                params={{ lesson: lesson.id, step: String(index + 1) }}
                to="/learn/$lesson/$step"
              >
                <Words text={step.callout} />
              </Link>
            </li>
          )
        )}
      </ol>
    </section>
  );
}

/** The question of a step, asked before the step shows what it holds. */
function Question({
  onPick,
  onReveal,
  step,
}: {
  readonly onPick: (index: number) => void;
  readonly onReveal: () => void;
  readonly step: Step;
}) {
  if (step.predict === undefined) {
    return null;
  }
  const { options } = step.predict;
  return (
    <section className="grid justify-items-start gap-4">
      <h2 className={LABEL}>Predict · before you go on</h2>
      <p className={LARGE}>
        <Words text={step.predict.question} />
      </p>
      <p className="text-muted-foreground text-[15px] leading-6">
        {options === undefined
          ? "The figure still shows the step before. Think of an answer, then look."
          : "The figure still shows the step before. Pick the answer you think is right."}
      </p>
      {options === undefined ? (
        <Button onClick={onReveal} size="lg">
          Show the answer <Eye />
        </Button>
      ) : (
        <ol className="grid w-full gap-2">
          {options.map((option, index) => (
            <li key={option}>
              <Option index={index} onPick={onPick} text={option} />
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}

/** The verdict on the option the learner picked, if they picked one. */
function Verdict({
  picked,
  step,
}: {
  readonly picked: number | undefined;
  readonly step: Step;
}) {
  const choice = step.predict?.options?.[picked ?? -1];
  if (choice === undefined) {
    return null;
  }
  const right = picked === step.predict?.right;
  return (
    <p className="text-[15px] leading-6 text-pretty">
      <span className="text-muted-foreground">You picked: </span>
      <Words text={choice} />{" "}
      <strong className={right ? "text-signal" : undefined}>
        {right ? "That is right." : "Not this one."}
      </strong>
    </p>
  );
}

function Answer({
  picked,
  step,
}: {
  readonly picked: number | undefined;
  readonly step: Step;
}) {
  if (step.predict === undefined) {
    return null;
  }
  return (
    <section className="grid gap-2">
      <h2 className={LABEL}>You were asked</h2>
      <p className="text-muted-foreground text-[15px] leading-6 text-pretty">
        <Words text={step.predict.question} />
      </p>
      <Verdict picked={picked} step={step} />
      <p className="text-[15px] leading-6 font-medium text-pretty">
        <Words text={step.predict.answer} />
      </p>
    </section>
  );
}

/** Each metric of the lesson; one that moved in this step stands in blue. */
function Metrics({ readings }: { readonly readings: readonly Reading[] }) {
  return (
    <dl className="flex flex-wrap gap-x-10 gap-y-3">
      {readings.map((reading) => (
        <div className="flex min-w-0 flex-col-reverse gap-0.5" key={reading.id}>
          <dt className="text-muted-foreground text-xs leading-snug">
            {reading.label}
            {reading.moved && reading.was !== undefined ? (
              <span className="font-mono"> · was {figure(reading.was)}</span>
            ) : null}
          </dt>
          <dd
            className={cn(
              "font-mono text-base leading-none font-bold whitespace-nowrap tabular-nums",
              reading.moved && "text-signal"
            )}
          >
            {figure(reading.value)}
            {reading.unit && typeof reading.value === "number"
              ? ` ${reading.unit}`
              : null}
          </dd>
        </div>
      ))}
    </dl>
  );
}

/** One tick per step, each a link: done thin and black, current thick. */
function Ticks({
  current,
  lesson,
}: {
  readonly current: number;
  readonly lesson: Lesson;
}) {
  return (
    <ol className="hidden min-w-0 flex-1 items-center gap-1 sm:flex">
      {lesson.steps.map((step, index) => (
        <li className="min-w-0 flex-1" key={step.id}>
          <Link
            aria-current={index === current ? "step" : undefined}
            aria-label={`Step ${index + 1}: ${step.label}`}
            className="group flex h-8 items-center"
            params={{ lesson: lesson.id, step: String(index + 1) }}
            title={step.label}
            to="/learn/$lesson/$step"
          >
            <span
              className={cn(
                "group-hover:bg-signal h-0.5 w-full transition-colors",
                index <= current ? "bg-foreground" : "bg-muted-foreground/30",
                index === current && "h-1.5"
              )}
            />
          </Link>
        </li>
      ))}
    </ol>
  );
}

/** The two lines of a way on or back: the direction, and where it leads. */
const WAY =
  "h-auto max-w-[40%] flex-none flex-col gap-0.5 px-0 py-1 hover:bg-transparent sm:max-w-64";
const WAY_LABEL =
  "text-muted-foreground flex items-center gap-1.5 font-mono text-[11px] tracking-wider uppercase";
const WAY_TITLE =
  "group-hover/button:text-signal w-full truncate text-sm font-bold transition-colors";

/** The way back, the ticks and the way on, at the bottom of the screen. */
function Ways({
  held,
  lesson,
  onBack,
  onNext,
  step,
}: {
  /** What "Next" does first while the step holds something back. */
  readonly held: string | undefined;
  readonly lesson: Lesson;
  readonly onBack: () => void;
  readonly onNext: () => void;
  readonly step: number;
}) {
  const before = lesson.steps[step - 1];
  const after = lesson.steps[step + 1];
  const following = nextLesson(lesson.id);
  const leaves = after === undefined && held === undefined;
  return (
    <nav
      aria-label="Steps of this lesson"
      className="bg-background sticky bottom-0 z-10 border-t"
    >
      <div className="max-w-page mx-auto flex w-full items-center justify-between gap-6 px-6 py-3 sm:px-12 2xl:px-24">
        <Button
          className={cn(
            WAY,
            "items-start",
            before === undefined && "invisible"
          )}
          disabled={before === undefined}
          onClick={onBack}
          variant="ghost"
        >
          <span className={WAY_LABEL}>
            <ArrowLeft /> Previous
          </span>
          <span className={cn(WAY_TITLE, "text-left")}>{before?.label}</span>
        </Button>
        <Ticks current={step} lesson={lesson} />
        {leaves ? (
          <Button
            className={cn(WAY, "items-end")}
            nativeButton={false}
            render={
              following === undefined ? (
                <Link to="/map" />
              ) : (
                <Link
                  params={{ lesson: following.id, step: "1" }}
                  to="/learn/$lesson/$step"
                />
              )
            }
            variant="ghost"
          >
            <span className={WAY_LABEL}>
              {following === undefined ? "Done" : "Next lesson"} <ArrowRight />
            </span>
            <span className={cn(WAY_TITLE, "text-right")}>
              {following?.title ?? "Back to the course map"}
            </span>
          </Button>
        ) : (
          <Button
            className={cn(WAY, "items-end")}
            onClick={onNext}
            variant="ghost"
          >
            <span className={WAY_LABEL}>
              Next <ArrowRight />
            </span>
            <span className={cn(WAY_TITLE, "text-right")}>
              {held ?? after?.label}
            </span>
          </Button>
        )}
      </div>
    </nav>
  );
}

/** What the learner does in a step, apart from reading it. */
interface Tasks {
  /** The recall questions still to go through, before the lesson starts. */
  readonly asked: readonly Asked[];
  /** True when the learner went on without finding the fault. */
  readonly given: boolean;
  /** True while the step holds back its text for a fault to find. */
  readonly hunting: boolean;
  readonly onFound: () => void;
  readonly onRecall: (key: string, right: boolean) => void;
  readonly onRecalled: () => void;
  readonly onSave: (written: Written) => void;
  /** The answer the learner wrote in this step before, if any. */
  readonly saved: Written | undefined;
}

/**
 * The left of the page: the recall questions, or the question of the step,
 * or else everything the step says.
 */
function Content({
  asking,
  changes,
  lesson,
  notes,
  onPick,
  onReveal,
  onSpot,
  picked,
  step,
  tasks,
  ...pointer
}: Pointer & {
  readonly asking: boolean;
  readonly changes: readonly Change[];
  readonly lesson: Lesson;
  readonly notes: readonly Note[];
  readonly onPick: (index: number) => void;
  readonly onReveal: () => void;
  readonly onSpot: (parts: readonly string[] | undefined) => void;
  readonly picked: number | undefined;
  readonly step: Step;
  readonly tasks: Tasks;
}) {
  if (tasks.asked.length > 0) {
    return (
      <RecallPanel
        asked={tasks.asked}
        onAnswer={tasks.onRecall}
        onDone={tasks.onRecalled}
      />
    );
  }
  if (asking) {
    return <Question onPick={onPick} onReveal={onReveal} step={step} />;
  }
  const fault =
    step.diagnose === undefined ? null : (
      <DiagnosePanel
        diagnose={step.diagnose}
        given={tasks.given}
        key={step.id}
        onFound={tasks.onFound}
        onSpot={onSpot}
        scene={step.scene}
      />
    );
  if (tasks.hunting) {
    return (
      <>
        <Answer picked={picked} step={step} />
        {fault}
      </>
    );
  }
  return (
    <>
      <Answer picked={picked} step={step} />
      {fault}
      <Narration notes={notes} {...pointer} />
      <WhatChanged
        changes={changes}
        numbered={notes.every((note) => note.number === 0)}
        {...pointer}
      />
      {step.lever === undefined ? null : (
        <LeverPanel key={step.id} lever={step.lever} onSpot={onSpot} />
      )}
      {step.explain === undefined ? null : (
        <ExplainPanel
          explain={step.explain}
          // The stored answer arrives after the first draw: start again with it.
          key={`${step.id}:${tasks.saved === undefined ? "new" : "kept"}`}
          onSave={tasks.onSave}
          saved={tasks.saved}
        />
      )}
      {step.chapter === "recap" ? <KeptSoFar lesson={lesson} /> : null}
      <KeepThis step={step} />
    </>
  );
}

/** A key pressed inside a control belongs to that control, not to the step. */
const isInControl = (target: EventTarget | null): boolean =>
  target instanceof HTMLElement &&
  target.closest("input, textarea, select, [role='slider'], [data-lever]") !==
    null;

interface LessonPlayerProps {
  readonly lesson: Lesson;
  /** The step in the address, counted from 0. */
  readonly step: number;
}

/**
 * The lesson screen, an open page with no panels: the name of the step
 * large at the top; under it the text, what changed and the sentence to
 * keep on the left, and the figure with its metrics on the right, where it
 * stays in view. The way on and back is at the bottom.
 */
export function LessonPlayer({ lesson, step: addressed }: LessonPlayerProps) {
  const navigate = useNavigate();
  const { complete } = useProgress();
  // The address holds the step. This component adds what the address does
  // not hold: the step shown before, whether the answer is revealed, and
  // the line of "what changed" the learner points at.
  const [shown, setShown] = useState({ from: addressed, step: addressed });
  const [revealed, setRevealed] = useState(false);
  const [picked, setPicked] = useState<number | undefined>(undefined);
  const [pointed, setPointed] = useState<Spot | undefined>(undefined);
  const [tried, setTried] = useState<Spot | undefined>(undefined);
  // A step with a fault to find: whether the learner found it, or went on.
  const [fault, setFault] = useState<"found" | "given" | undefined>(undefined);
  if (shown.step !== addressed) {
    setShown({ from: shown.step, step: addressed });
    setRevealed(false);
    setPicked(undefined);
    setPointed(undefined);
    setTried(undefined);
    setFault(undefined);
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
  const view = useMemo(() => viewOf(lesson, state), [lesson, state]);

  // A lesson opens with questions about earlier lessons, once. They stand
  // before its first step, and the learner can go past them.
  const { change, work } = useWork();
  const asked = useMemo(() => recallFor(lesson.id), [lesson.id]);
  const recalling =
    addressed === 0 && asked.length > 0 && !work.opened.includes(lesson.id);
  const recalled = useCallback(
    () => change((kept) => openLesson(kept, lesson.id)),
    [change, lesson.id]
  );
  const recall = useCallback(
    (key: string, right: boolean) =>
      change((kept) => answerRecall(kept, key, right)),
    [change]
  );
  const hunting =
    !recalling &&
    view !== undefined &&
    !view.asking &&
    view.step.diagnose !== undefined &&
    fault === undefined;
  const found = useCallback(() => setFault("found"), []);
  const written = view === undefined ? "" : stepKey(lesson.id, view.step.id);
  const save = useCallback(
    (answer: Written) => change((kept) => write(kept, written, answer)),
    [change, written]
  );

  const goBack = useCallback(() => apply({ type: "back" }), [apply]);
  // What a step holds back comes first: the learner never walks past it
  // without seeing it.
  const goNext = useCallback(() => {
    if (recalling) {
      recalled();
    } else if (hunting) {
      setFault("given");
    } else {
      apply({ type: "next" });
    }
  }, [apply, hunting, recalled, recalling]);
  const reveal = useCallback(() => apply({ type: "reveal" }), [apply]);
  const pick = useCallback(
    (index: number) => {
      setPicked(index);
      apply({ type: "reveal" });
    },
    [apply]
  );

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (isInControl(event.target)) {
        return;
      }
      if (event.key === "ArrowRight") {
        goNext();
      } else if (event.key === "ArrowLeft") {
        goBack();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [goBack, goNext]);

  const changes = useMemo(
    () => (view === undefined ? [] : changesOf(view.step, view.before.scene)),
    [view]
  );
  const notes = useMemo(
    () => (view === undefined ? [] : notesOf(view.step)),
    [view]
  );
  // The numbers in the figure belong to the notes. A step with no note
  // gives them to the lines of "what changed".
  const marks = useMemo(() => {
    const noted = noteMarks(notes);
    return noted.size > 0 ? noted : marksOf(changes);
  }, [changes, notes]);

  useEffect(() => {
    if (view !== undefined && !recalling) {
      complete(lesson.id, view.step.id);
    }
  }, [complete, lesson.id, recalling, view]);

  if (view === undefined) {
    return null;
  }
  const { asking, drawn, step } = view;
  // The figure gives no hint while the step holds something back.
  const quiet = asking || recalling || hunting;
  let held: string | undefined;
  if (recalling) {
    held = "Start the lesson";
  } else if (asking) {
    held = "Show the answer";
  } else if (hunting) {
    held = "Show the fault";
  }
  const tasks: Tasks = {
    asked: recalling ? asked : [],
    given: fault === "given",
    hunting,
    onFound: found,
    onRecall: recall,
    onRecalled: recalled,
    onSave: save,
    saved: work.written[written],
  };
  const number = twoDigits(lessonNumber(lesson.id));

  return (
    <div className="flex min-h-svh flex-col">
      <Header />
      <main className="max-w-page mx-auto w-full flex-1 px-6 pt-6 pb-12 sm:px-12 2xl:px-24">
        <header
          className="grid gap-1.5 border-b pb-4"
          data-chapter={step.chapter}
        >
          <p className="flex flex-wrap gap-x-3 gap-y-1 font-mono text-xs font-bold tracking-widest uppercase">
            <Link className="text-signal hover:underline" to="/map">
              Lesson {number} · {lesson.title}
            </Link>
            <span className="text-(--chapter)">{step.chapter}</span>
            <span className="text-muted-foreground font-normal">
              Step {state.step + 1} of {lesson.steps.length}
            </span>
          </p>
          <h1 className="font-display text-2xl leading-tight font-bold tracking-[-0.5px] text-balance">
            {step.label}
          </h1>
        </header>
        <div className="grid gap-x-16 gap-y-8 pt-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <article className="grid content-start gap-7">
            <Content
              asking={asking}
              changes={changes}
              lesson={lesson}
              notes={notes}
              onPick={pick}
              onPoint={setPointed}
              onReveal={reveal}
              onSpot={setTried}
              picked={picked}
              step={step}
              tasks={tasks}
            />
          </article>
          <figure className="order-first flex flex-col gap-4 lg:sticky lg:top-24 lg:order-none lg:h-[calc(100svh-20rem)] lg:min-h-[28rem] lg:self-start">
            <Metrics readings={readingsOf(lesson, drawn, view.drawnBefore)} />
            <div className="relative h-[70vw] max-h-[30rem] flex-none border-y lg:h-auto lg:max-h-none lg:min-h-0 lg:flex-1">
              <Stage
                description={`${drawn.label}. ${drawn.body.map(wordsOf).join(" ")}`}
                fill
                fit={scenes}
                from={view.drawnFrom.scene}
                marks={quiet ? undefined : marks}
                spot={asking || recalling ? undefined : (pointed ?? tried)}
                to={drawn.scene}
              />
            </div>
            <figcaption className="text-muted-foreground text-sm italic">
              Fig. {Number(number)}.{state.step + (asking ? 0 : 1)} —{" "}
              {drawn.label}.
              {!quiet && marks.size > 0
                ? " The numbers match the numbered lines on the left."
                : null}
            </figcaption>
          </figure>
        </div>
      </main>
      <Ways
        held={held}
        lesson={lesson}
        onBack={goBack}
        onNext={goNext}
        step={state.step}
      />
    </div>
  );
}
