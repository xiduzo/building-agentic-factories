import type { Asked } from "@factories/curriculum/course";
import { nextLesson, recallFor } from "@factories/curriculum/course";
import type { Lesson, Step } from "@factories/curriculum/schema";
import { partlyWhy, wordsOf, wrongWhy } from "@factories/curriculum/schema";
import { alter } from "@factories/scene/build";
import type { Scene } from "@factories/scene/model";
import { Button } from "@factories/ui/components/button";
import { Kbd } from "@factories/ui/components/kbd";
import { ScrollArea } from "@factories/ui/components/scroll-area";
import { cn } from "@factories/ui/lib/utils";
import { Link, useNavigate } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Eye } from "lucide-react";
import type { ReactNode } from "react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Header from "@/components/header";
import { lessonNumber, twoDigits } from "@/features/course/numbering";
import { isOpen } from "@/features/course/open";
import { useProgress } from "@/features/progress/store";
import { Stage } from "@/features/stage/stage";
import type { Note } from "./changes";
import { noteMarks, notesOf } from "./changes";
import { DiagnosePanel } from "./diagnose-panel";
import { ExplainPanel } from "./explain-panel";
import type { LeverState } from "./lever";
import { leverScene, openState, reachOf } from "./lever";
import { LeverPanel } from "./lever-panel";
import { orderOf } from "./order";
import type { Part, PlayerEvent, PlayerState } from "./player";
import { partsOf, reduce, start, viewOf } from "./player";
import { RecallPanel } from "./recall-panel";
import {
  LABEL,
  LARGE,
  Option,
  OptionShown,
  PART,
  useOptionKeys,
  Words,
} from "./words";
import type { Written } from "./work";
import {
  answerRecall,
  openLesson,
  predict,
  SHOWN,
  stepKey,
  write,
} from "./work";
import { useWork } from "./work-store";

/** Parts of the figure to put in the spot. */
type Spot = readonly string[];

/** The lever of a step where the learner put it, and the figure before. */
interface Moved {
  readonly from: Scene;
  readonly state: LeverState;
  readonly step: string;
}

/** The figure of a step with its lever where it stands when the step opens. */
const opened = (step: Step): Scene =>
  step.lever === undefined
    ? step.scene
    : leverScene(step.scene, step.lever, openState(step.lever));

/**
 * The figure while a step asks its question: the step before, with what the
 * question tells of put in.
 */
const questionScene = (step: Step, before: Step): Scene =>
  step.predict?.scene === undefined
    ? opened(before)
    : alter(opened(before), step.predict.scene);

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
      className="text-typeset -mx-2 h-auto w-[calc(100%+1rem)] items-start justify-start gap-3 px-2 py-1.5 text-left font-normal whitespace-normal sm:-ml-10 sm:w-[calc(100%+3rem)]"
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
          <p className="text-pretty" key={note.text}>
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
              <span className={cn(PART, "block")}>{note.name}</span>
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

/** The sentence to keep from a step. On the recap it says what comes next. */
function KeepThis({ step }: { readonly step: Step }) {
  return (
    <section className="grid gap-2 border-t pt-6">
      <h2 className={LABEL}>
        {step.chapter === "recap" ? "Up next" : "Keep this"}
      </h2>
      <p className={LARGE}>
        <Words text={step.callout} />
      </p>
    </section>
  );
}

/** On the recap: the sentence of every step before it, each a way back. */
function KeptSoFar({ lesson }: { readonly lesson: Lesson }) {
  return (
    <section aria-label="Summary of this lesson" className="border-t pt-5">
      <ol className="not-typeset grid gap-2">
        {lesson.steps.map((step, index) =>
          step.chapter === "recap" ? null : (
            <li className="flex gap-3" key={step.id}>
              <span className="text-muted-foreground w-6 flex-none pt-1.5 font-mono text-[11px] font-bold tabular-nums">
                {twoDigits(index + 1)}
              </span>
              <Link
                className="hover:text-signal font-medium text-pretty transition-colors"
                params={{ lesson: lesson.id, step: String(index + 1) }}
                resetScroll={false}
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

/** The way on from an answer. It takes the focus, so Enter goes on too. */
function Continue({ onContinue }: { readonly onContinue: () => void }) {
  const way = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    way.current?.focus({ preventScroll: true });
  }, []);
  return (
    <Button
      className="answer-continue justify-self-end"
      onClick={onContinue}
      ref={way}
      size="lg"
      variant="ghost"
    >
      Continue
      <Kbd>→</Kbd>
    </Button>
  );
}

/**
 * The question of a step, asked before the step shows what it holds. Once
 * answered it stays: the options stay in place with the pick marked, and
 * each shows why it is right or wrong. The figure still shows the step before;
 * "Continue" plays the change and shows the rest of the step.
 */
function Question({
  answered,
  onContinue,
  onPick,
  onReveal,
  picked,
  step,
}: {
  readonly answered: boolean;
  readonly onContinue: () => void;
  readonly onPick: (index: number) => void;
  readonly onReveal: () => void;
  readonly picked: number | undefined;
  readonly step: Step;
}) {
  const options = step.predict?.options;
  // The options show in an order of their own. A pick is the place of the
  // option in the lesson, not on the screen.
  const order = useMemo(
    () => orderOf(step.predict?.question ?? "", options?.length ?? 0),
    [step.predict?.question, options?.length]
  );
  const pickShown = useCallback(
    (shown: number) => onPick(order[shown] ?? shown),
    [onPick, order]
  );
  useOptionKeys(answered ? 0 : (options?.length ?? 0), pickShown);
  if (step.predict === undefined) {
    return null;
  }
  const { right } = step.predict;
  // Only a question with no options needs a word on what to do. The line
  // stays when the answer shows, so the page does not jump.
  const lead =
    options === undefined ? "Think of an answer before you look." : undefined;
  return (
    <section className="grid justify-items-start gap-4">
      <h2 className={LABEL}>Predict · before you go on</h2>
      <p className={LARGE}>
        <Words text={step.predict.question} />
      </p>
      {lead === undefined ? null : (
        <p className="text-muted-foreground">{lead}</p>
      )}
      {options === undefined && !answered ? (
        <Button onClick={onReveal} size="lg">
          Show the answer <Eye />
        </Button>
      ) : null}
      {options === undefined ? null : (
        <ol className="not-typeset grid w-full gap-2">
          {order.map((at, shown) => (
            <li key={options[at]}>
              {answered ? (
                <OptionShown
                  index={shown}
                  partly={partlyWhy(step.predict ?? {}, at) !== undefined}
                  picked={at === picked}
                  right={at === right}
                  text={options[at] ?? ""}
                  why={
                    at === right
                      ? step.predict?.answer
                      : (partlyWhy(step.predict ?? {}, at) ??
                        wrongWhy(step.predict ?? {}, at))
                  }
                />
              ) : (
                <Option
                  index={shown}
                  onPick={pickShown}
                  text={options[at] ?? ""}
                />
              )}
            </li>
          ))}
        </ol>
      )}
      {answered ? (
        <div
          aria-live="polite"
          className="grid w-full justify-items-start gap-4 pt-2"
        >
          {options === undefined ? (
            <p className="font-medium text-pretty">
              <Words text={step.predict.answer} />
            </p>
          ) : null}
          <Continue onContinue={onContinue} />
        </div>
      ) : null}
    </section>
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
            resetScroll={false}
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

/**
 * The two lines of a way on or back: the direction, and where it leads.
 * A fixed width, so a long or short title does not move the ticks.
 */
const WAY =
  "h-auto w-[40%] flex-none flex-col gap-0.5 px-4 py-2 hover:bg-transparent sm:w-64";
const WAY_LABEL =
  "text-muted-foreground flex items-center gap-1.5 font-mono text-[11px] tracking-wider uppercase";
const WAY_TITLE =
  "group-hover/button:text-signal w-full truncate text-sm font-bold transition-colors";

/** The way back, the ticks and the way on, at the bottom of the screen. */
function Ways({
  blocked,
  held,
  lesson,
  onBack,
  onNext,
  step,
}: {
  /** True while the step asks a question that must be answered first. */
  readonly blocked: boolean;
  /** What "Next" does first while the step holds something back. */
  readonly held: string | undefined;
  readonly lesson: Lesson;
  readonly onBack: () => void;
  readonly onNext: () => void;
  readonly step: number;
}) {
  const before = lesson.steps[step - 1];
  const after = lesson.steps[step + 1];
  // A next lesson that is not open yet sends the learner to the course map.
  const next = nextLesson(lesson.id);
  const following = next !== undefined && isOpen(next.id) ? next : undefined;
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
              {following?.title ??
                (next === undefined
                  ? "Back to the course map"
                  : "The next lesson is being made")}
            </span>
          </Button>
        ) : (
          <Button
            className={cn(WAY, "items-end")}
            disabled={blocked}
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
  lesson,
  notes,
  onContinue,
  onPick,
  onMove,
  onReveal,
  onSpot,
  part,
  picked,
  step,
  tasks,
  ...pointer
}: Pointer & {
  readonly lesson: Lesson;
  readonly notes: readonly Note[];
  readonly onContinue: () => void;
  readonly onPick: (index: number) => void;
  readonly onReveal: () => void;
  readonly onMove: (state: LeverState) => void;
  readonly onSpot: (parts: readonly string[] | undefined) => void;
  readonly part: Part;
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
  if (part !== "body") {
    return (
      <Question
        answered={part === "answer"}
        onContinue={onContinue}
        onPick={onPick}
        onReveal={onReveal}
        picked={picked}
        step={step}
      />
    );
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
    return fault;
  }
  return (
    <>
      {fault}
      <Narration notes={notes} {...pointer} />
      {step.lever === undefined ? null : (
        <LeverPanel
          key={step.id}
          lever={step.lever}
          onMove={onMove}
          onSpot={onSpot}
        />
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

/** What "Next" does first while the step holds something back, if anything. */
const heldBack = (
  recalling: boolean,
  part: Part,
  hunting: boolean
): string | undefined => {
  if (recalling) {
    return "Start the lesson";
  }
  if (part === "ask") {
    return "Show the answer";
  }
  if (part === "answer") {
    return "Continue";
  }
  return hunting ? "Show the fault" : undefined;
};

/** The key under which the learner's work in a step is kept. */
const keyOf = (lesson: Lesson, addressed: number): string => {
  const step = lesson.steps[start(lesson, addressed).step];
  return step === undefined ? "" : stepKey(lesson.id, step.id);
};

/** Forward, a step opens at its first part; back, at its last. */
const entry = (lesson: Lesson, step: number, from: number): Part => {
  const parts = partsOf(lesson.steps[step]);
  return (step < from ? parts.at(-1) : parts[0]) ?? "body";
};

/**
 * A new step, and the rest of a step after its question, start at the top
 * of the text. The text scrolls there; it does not jump. Gives the ref for
 * the text; `place` names what is on screen.
 */
const useTop = (place: string) => {
  const text = useRef<HTMLElement>(null);
  const placed = useRef(place);
  useEffect(() => {
    if (placed.current === place) {
      return;
    }
    placed.current = place;
    const behavior = window.matchMedia("(prefers-reduced-motion: reduce)")
      .matches
      ? "auto"
      : "smooth";
    // From lg up the text scrolls in its column; below that the page does.
    text.current
      ?.closest("[data-slot='scroll-area-viewport']")
      ?.scrollTo({ behavior, top: 0 });
    window.scrollTo({ behavior, top: 0 });
  }, [place]);
  return text;
};

/**
 * The step whose question is settled when a step opens. A step that opens
 * at its question has none: an answered question is then not asked again.
 * A step that opens further on is settled, so the learner who goes back to
 * its question can answer it again.
 */
const settledAt = (into: Part, key: string): string | undefined =>
  into === "ask" ? undefined : key;

interface LessonPlayerProps {
  readonly lesson: Lesson;
  /** The step in the address, counted from 0. */
  readonly step: number;
}

/**
 * The lesson screen, an open page with no panels: the name of the step
 * large at the top; under it the text and the sentence to
 * keep on the left, and the figure on the right, where it
 * stays in view. The way on and back is at the bottom.
 */
export function LessonPlayer({ lesson, step: addressed }: LessonPlayerProps) {
  const navigate = useNavigate();
  const { complete } = useProgress();
  // The address holds the step. This component adds what the address does
  // not hold: the step shown before, the part of the step on screen, and
  // the line the learner points at.
  const [shown, setShown] = useState({ from: addressed, step: addressed });
  const [part, setPart] = useState<Part>(() => start(lesson, addressed).part);
  const [picked, setPicked] = useState<number | undefined>(undefined);
  const [pointed, setPointed] = useState<Spot | undefined>(undefined);
  const [tried, setTried] = useState<Spot | undefined>(undefined);
  // Where the learner put the lever of the step, and the figure it moves from.
  const [moved, setMoved] = useState<Moved | undefined>(undefined);
  // A step with a fault to find: whether the learner found it, or went on.
  const [fault, setFault] = useState<"found" | "given" | undefined>(undefined);
  // The step whose stored answer was already put on screen, so that a
  // learner who goes back to the question can ask it again. A step that
  // opens at its question forgets this: an answered question is not asked
  // again on the way forward, however often the learner comes by.
  const [settled, setSettled] = useState<string | undefined>(undefined);
  const { change, work } = useWork();
  const key = keyOf(lesson, addressed);
  const pickedBefore = work.predicted[key];
  if (shown.step !== addressed) {
    setShown({ from: shown.step, step: addressed });
    const into = entry(lesson, addressed, shown.step);
    setPart(into);
    setSettled(settledAt(into, key));
    setPicked(pickedBefore);
    setPointed(undefined);
    setTried(undefined);
    setMoved(undefined);
    setFault(undefined);
  }
  // A question the learner answered before, on an earlier visit, is not
  // asked again: the step opens at the rest of what it holds.
  if (part === "ask" && pickedBefore !== undefined && settled !== key) {
    setSettled(key);
    setPart("body");
    setPicked(pickedBefore);
  }
  const state: PlayerState = useMemo(
    () => ({ from: shown.from, part, step: start(lesson, addressed).step }),
    [part, shown.from, lesson, addressed]
  );
  const scenes = useMemo(
    () => lesson.steps.flatMap((item) => reachOf(item.scene, item.lever)),
    [lesson]
  );

  const apply = useCallback(
    (event: PlayerEvent) => {
      const next = reduce(lesson, state, event);
      if (next.step === state.step) {
        if (next.from !== shown.from) {
          setShown({ from: next.from, step: next.step });
        }
        setPart(next.part);
        if (next.part === "ask") {
          setPicked(undefined);
        }
      } else {
        navigate({
          params: { lesson: lesson.id, step: String(next.step + 1) },
          resetScroll: false,
          to: "/learn/$lesson/$step",
        });
      }
    },
    [lesson, state, navigate, shown.from]
  );
  const view = useMemo(() => viewOf(lesson, state), [lesson, state]);

  // A lesson opens with questions about earlier lessons, once. They stand
  // before its first step, and the learner can go past them.
  const asked = useMemo(() => recallFor(lesson.id), [lesson.id]);
  const recalling =
    addressed === 0 && asked.length > 0 && !work.opened.includes(lesson.id);
  const recalled = useCallback(
    () => change((kept) => openLesson(kept, lesson.id)),
    [change, lesson.id]
  );
  const recall = useCallback(
    (recallId: string, right: boolean) =>
      change((kept) => answerRecall(kept, recallId, right)),
    [change]
  );
  const hunting =
    !recalling &&
    view !== undefined &&
    !view.held &&
    view.step.diagnose !== undefined &&
    fault === undefined;
  const found = useCallback(() => setFault("found"), []);
  const written = view === undefined ? "" : stepKey(lesson.id, view.step.id);
  const save = useCallback(
    (answer: Written) => change((kept) => write(kept, written, answer)),
    [change, written]
  );

  const stepNow = lesson.steps[state.step];
  const move = useCallback(
    (lever: LeverState) => {
      if (stepNow?.lever === undefined) {
        return;
      }
      const { lever: control, scene: base } = stepNow;
      setMoved((before) => ({
        from:
          before?.step === stepNow.id
            ? leverScene(base, control, before.state)
            : opened(stepNow),
        state: lever,
        step: stepNow.id,
      }));
    },
    [stepNow]
  );

  const goBack = useCallback(() => apply({ type: "back" }), [apply]);
  // What a step holds back comes first: the learner never walks past it
  // without seeing it.
  // A question with options must be answered: "Next" does not pass it.
  // One the learner answered before shows that answer again.
  const optioned = lesson.steps[state.step]?.predict?.options !== undefined;
  const blocked =
    !recalling && part === "ask" && optioned && pickedBefore === undefined;
  const goNext = useCallback(() => {
    if (blocked) {
      return;
    }
    if (recalling) {
      recalled();
    } else if (hunting) {
      setFault("given");
    } else {
      if (part === "ask" && optioned) {
        setPicked(pickedBefore);
      } else if (part === "ask") {
        // Looking at the answer of a question with no options answers it.
        setSettled(key);
        change((kept) => predict(kept, key, SHOWN));
      }
      apply({ type: "next" });
    }
  }, [
    apply,
    blocked,
    change,
    hunting,
    key,
    optioned,
    part,
    pickedBefore,
    recalled,
    recalling,
  ]);
  const reveal = useCallback(() => {
    setSettled(key);
    change((kept) => predict(kept, key, SHOWN));
    apply({ type: "reveal" });
  }, [apply, change, key]);
  const pick = useCallback(
    (index: number) => {
      setPicked(index);
      setSettled(key);
      change((kept) => predict(kept, key, index));
      apply({ type: "reveal" });
    },
    [apply, change, key]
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

  const notes = useMemo(
    () => (view === undefined ? [] : notesOf(view.step)),
    [view]
  );
  // The numbers in the figure belong to the notes.
  const marks = useMemo(() => noteMarks(notes), [notes]);

  const text = useTop(`${addressed}/${part === "body"}/${recalling}`);

  useEffect(() => {
    if (view !== undefined && !recalling) {
      complete(lesson.id, view.step.id);
    }
  }, [complete, lesson.id, recalling, view]);

  // The figure follows the lever once the learner moves it; until then a
  // step shows its lever where it stands when the step opens.
  const figure = useMemo(() => {
    if (view === undefined) {
      return;
    }
    const live =
      !view.held &&
      moved !== undefined &&
      moved.step === view.step.id &&
      view.step.lever !== undefined;
    if (live && view.step.lever !== undefined) {
      return {
        from: moved.from,
        to: leverScene(view.step.scene, view.step.lever, moved.state),
      };
    }
    const question = questionScene(view.step, view.before);
    if (view.held) {
      // Between the question and its answer the figure stays still.
      const still = state.from === state.step;
      return { from: still ? question : opened(view.drawnFrom), to: question };
    }
    // The change plays from the question, but for a learner who comes
    // back from a later step: the figure moves from that step.
    return {
      from: view.answers ? question : opened(view.drawnFrom),
      to: opened(view.drawn),
    };
  }, [moved, state.from, state.step, view]);

  if (view === undefined || figure === undefined) {
    return null;
  }
  const { drawn, step } = view;
  const holding = view.held;
  // The figure gives no hint while the step holds something back.
  const quiet = holding || recalling || hunting;
  const held = heldBack(recalling, view.part, hunting);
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
    <div className="flex min-h-svh flex-col lg:h-svh lg:overflow-hidden">
      <Header />
      <main className="max-w-page mx-auto w-full flex-1 px-6 pt-6 pb-12 sm:px-12 lg:flex lg:min-h-0 lg:flex-col lg:pb-6 2xl:px-24">
        <header
          className="border-foreground grid gap-3 border-b-2 pb-5"
          data-chapter={step.chapter}
        >
          <p className="text-muted-foreground flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[11px] tracking-wider uppercase">
            <Link className="hover:text-foreground transition-colors" to="/map">
              Lesson {number} · {lesson.title}
            </Link>
            <span aria-hidden="true">/</span>
            <span>
              Step {state.step + 1} of {lesson.steps.length}
            </span>
            <span aria-hidden="true">/</span>
            <span className="font-bold text-(--chapter)">{step.chapter}</span>
          </p>
          <h1 className="font-display text-3xl leading-[1.1] font-bold tracking-[-0.8px] text-balance sm:text-4xl">
            {step.label}
          </h1>
        </header>
        {/*
         * From lg up the page is one screen high: the text scrolls in its
         * column and the figure stays in view. The scroll area reaches into
         * the page margin so the numbers that hang left are not cut off.
         */}
        <div className="grid gap-x-16 gap-y-8 pt-6 lg:min-h-0 lg:flex-1 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:grid-rows-[minmax(0,1fr)]">
          <ScrollArea className="lg:-ml-12 lg:h-full">
            <article
              className="typeset typeset-lesson grid content-start gap-7 lg:pr-4 lg:pb-2 lg:pl-12"
              ref={text}
            >
              <Content
                lesson={lesson}
                notes={notes}
                onContinue={goNext}
                onMove={move}
                onPick={pick}
                onPoint={setPointed}
                onReveal={reveal}
                onSpot={setTried}
                part={view.part}
                picked={picked}
                step={step}
                tasks={tasks}
              />
            </article>
          </ScrollArea>
          <figure className="order-first flex flex-col gap-4 lg:order-none lg:h-full lg:min-h-0">
            <div className="relative h-[70vw] max-h-[30rem] flex-none border-b lg:h-auto lg:max-h-none lg:min-h-0 lg:flex-1">
              <Stage
                description={`${drawn.label}. ${drawn.body.map(wordsOf).join(" ")}`}
                fill
                fit={scenes}
                from={figure.from}
                marks={quiet ? undefined : marks}
                spot={holding || recalling ? undefined : (pointed ?? tried)}
                to={figure.to}
              />
            </div>
            <figcaption className="text-muted-foreground text-sm italic">
              Fig. {Number(number)}.{state.step + (holding ? 0 : 1)} —{" "}
              {drawn.label}.
              {!quiet && marks.size > 0
                ? " The numbers match the numbered lines on the left."
                : null}
            </figcaption>
          </figure>
        </div>
      </main>
      <Ways
        blocked={blocked}
        held={blocked ? "Pick an answer first" : held}
        lesson={lesson}
        onBack={goBack}
        onNext={goNext}
        step={state.step}
      />
    </div>
  );
}
