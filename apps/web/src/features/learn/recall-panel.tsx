import type { Asked } from "@factories/curriculum/course";
import { partlyWhy, wrongWhy } from "@factories/curriculum/schema";
import { Button } from "@factories/ui/components/button";
import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { useCallback, useMemo, useState } from "react";
import { lessonNumber, twoDigits } from "@/features/course/numbering";
import { orderOf } from "./order";
import {
  LABEL,
  LARGE,
  Option,
  OptionShown,
  useOptionKeys,
  Words,
} from "./words";
import { recallKey } from "./work";

/**
 * The options after the pick, each with why it is wrong or right only in
 * part, or why it is right. After a wrong pick, a link back to the lesson.
 */
function Outcome({
  item,
  order,
  picked,
}: {
  readonly item: Asked;
  /** The places of the options in the order on screen. */
  readonly order: readonly number[];
  readonly picked: number;
}) {
  const { question } = item;
  const right = picked === question.right;
  const close = partlyWhy(question, picked) !== undefined;
  return (
    <div aria-live="polite" className="grid w-full gap-4">
      <ol className="not-typeset grid w-full gap-2">
        {order.map((place, shown) => (
          <li key={question.options[place]}>
            <OptionShown
              index={shown}
              partly={partlyWhy(question, place) !== undefined}
              picked={place === picked}
              right={place === question.right}
              text={question.options[place] ?? ""}
              why={
                place === question.right
                  ? question.answer
                  : (partlyWhy(question, place) ?? wrongWhy(question, place))
              }
            />
          </li>
        ))}
      </ol>
      {right || close ? null : (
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
  // The options show in an order of their own. A pick is the place of the
  // option in the lesson, not on the screen.
  const order = useMemo(
    () =>
      orderOf(
        item?.question.question ?? "",
        item?.question.options.length ?? 0
      ),
    [item]
  );
  const pick = useCallback(
    (shown: number) => {
      if (item === undefined) {
        return;
      }
      const index = order[shown] ?? shown;
      setPicked(index);
      onAnswer(
        recallKey(item.lesson.id, item.at),
        index === item.question.right
      );
    },
    [item, onAnswer, order]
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
          {order.map((place, shown) => (
            <li key={item.question.options[place]}>
              <Option
                index={shown}
                onPick={pick}
                text={item.question.options[place] ?? ""}
              />
            </li>
          ))}
        </ol>
      ) : (
        <>
          <Outcome item={item} order={order} picked={picked} />
          <Button
            className="answer-continue justify-self-end"
            onClick={next}
            size="lg"
            variant="ghost"
          >
            {last ? "Start the lesson" : "Next question"} <ArrowRight />
          </Button>
        </>
      )}
    </section>
  );
}
