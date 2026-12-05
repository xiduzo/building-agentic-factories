import type { Asked } from "@factories/curriculum/course";
import { Button } from "@factories/ui/components/button";
import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { useCallback, useState } from "react";
import { lessonNumber, twoDigits } from "@/features/course/numbering";
import { LABEL, LARGE, Option, useOptionKeys, Words } from "./words";
import { recallKey } from "./work";

/** What the learner picked, the verdict, and why the right option is right. */
function Outcome({
  item,
  picked,
}: {
  readonly item: Asked;
  readonly picked: number;
}) {
  const right = picked === item.question.right;
  return (
    <div aria-live="polite" className="grid gap-2">
      <p className="text-pretty">
        <span className="text-muted-foreground">You picked: </span>
        <Words text={item.question.options[picked] ?? ""} />{" "}
        <strong className={right ? "text-signal" : undefined}>
          {right ? "That is right." : "Not this one."}
        </strong>
      </p>
      <p className="font-medium text-pretty">
        <Words text={item.question.answer} />
      </p>
      {right ? null : (
        <p className="text-muted-foreground text-sm">
          <Link
            className="hover:text-signal underline decoration-dotted"
            params={{ lesson: item.lesson.id, step: "1" }}
            to="/learn/$lesson/$step"
          >
            Read lesson {twoDigits(lessonNumber(item.lesson.id))} again
          </Link>
        </p>
      )}
    </div>
  );
}

/**
 * The questions a lesson opens with, one at a time. Each is about an
 * earlier lesson, and the learner answers it from memory: the lesson it
 * comes from is not in view.
 */
export function RecallPanel({
  asked,
  onAnswer,
  onDone,
}: {
  readonly asked: readonly Asked[];
  /** Called once for each question, when the learner picks an option. */
  readonly onAnswer: (key: string, right: boolean) => void;
  readonly onDone: () => void;
}) {
  const [at, setAt] = useState(0);
  const [picked, setPicked] = useState<number | undefined>(undefined);
  const item = asked[at];
  const last = at >= asked.length - 1;
  const pick = useCallback(
    (index: number) => {
      if (item === undefined) {
        return;
      }
      setPicked(index);
      onAnswer(
        recallKey(item.lesson.id, item.at),
        index === item.question.right
      );
    },
    [item, onAnswer]
  );
  const next = useCallback(() => {
    if (last) {
      onDone();
      return;
    }
    setAt(at + 1);
    setPicked(undefined);
  }, [at, last, onDone]);
  useOptionKeys(
    item === undefined || picked !== undefined
      ? 0
      : item.question.options.length,
    pick
  );
  if (item === undefined) {
    return null;
  }
  return (
    <section className="grid justify-items-start gap-4" data-lever="">
      <h2 className={LABEL}>
        Recall · question {at + 1} of {asked.length}
      </h2>
      <p className="text-muted-foreground text-pretty">
        From lesson {twoDigits(lessonNumber(item.lesson.id))},{" "}
        {item.lesson.title}. Answer from memory. An answer that you must search
        for stays with you longer.
      </p>
      <p className={LARGE}>
        <Words text={item.question.question} />
      </p>
      {picked === undefined ? (
        <ol className="not-typeset grid w-full gap-2">
          {item.question.options.map((option, index) => (
            <li key={option}>
              <Option index={index} onPick={pick} text={option} />
            </li>
          ))}
        </ol>
      ) : (
        <>
          <Outcome item={item} picked={picked} />
          <Button onClick={next} size="lg">
            {last ? "Start the lesson" : "Next question"} <ArrowRight />
          </Button>
        </>
      )}
    </section>
  );
}
