import type { FactRegistry } from "@factories/curriculum/facts";
import { FACTS } from "@factories/curriculum/facts";
import { Badge } from "@factories/ui/components/badge";
import { Button } from "@factories/ui/components/button";
import { Kbd } from "@factories/ui/components/kbd";
import { cn } from "@factories/ui/lib/utils";
import { Check, Minus, X } from "lucide-react";
import type { CSSProperties } from "react";
import { useCallback, useEffect } from "react";

const FACT = /\{\{fact:(?<id>[a-z0-9.-]+)\}\}/u;
const registry: FactRegistry = FACTS;
const DIGIT = /^[1-9]$/u;

/**
 * The small grey capitals that name a section of the page:
 * keep this, the question. Structure, so it stays quiet.
 */
export const LABEL =
  "text-muted-foreground font-mono text-[11px] font-bold uppercase tracking-wider";

/**
 * The small blue capitals that name a part of the figure. Blue on this page
 * means "this is in the figure".
 */
export const PART =
  "text-signal font-mono text-[11px] font-bold uppercase tracking-wider";

/** The one sentence set large: the callout, a question. */
export const LARGE =
  "font-display text-2xl leading-snug font-bold tracking-[-0.4px] text-pretty";

/** The sentence that leads a panel the learner works. */
export const PROMPT =
  "font-display text-lg leading-snug font-bold tracking-tight text-pretty";

/** Lesson text, with each fact reference shown as its value and its source. */
export function Words({ text }: { readonly text: string }) {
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

/** One answer to choose from. */
export function Option({
  disabled = false,
  index,
  onPick,
  text,
}: {
  readonly disabled?: boolean;
  readonly index: number;
  readonly onPick: (index: number) => void;
  readonly text: string;
}) {
  const pick = useCallback(() => onPick(index), [index, onPick]);
  return (
    <Button
      className="text-typeset h-auto w-full items-start justify-start gap-3 px-3 py-2.5 text-left font-medium whitespace-normal"
      disabled={disabled}
      onClick={pick}
      variant="outline"
    >
      <span className="flex h-lh flex-none items-center">
        <Kbd aria-hidden="true">{index + 1}</Kbd>
      </span>
      <span className="min-w-0 flex-1">
        <Words text={text} />
      </span>
    </Button>
  );
}

/** A key pressed inside a field belongs to that field, not to the page. */
const isTyping = (target: EventTarget | null): boolean =>
  target instanceof HTMLElement &&
  target.closest("input, textarea, select, [contenteditable='true']") !== null;

/**
 * Pick an option from the keyboard: the number on it, 1 to 9.
 * Only while `count` options are on screen; 0 turns the keys off.
 */
export function useOptionKeys(
  count: number,
  onPick: (index: number) => void
): void {
  useEffect(() => {
    if (count === 0) {
      return;
    }
    const onKey = (event: KeyboardEvent) => {
      if (
        event.altKey ||
        event.ctrlKey ||
        event.metaKey ||
        isTyping(event.target)
      ) {
        return;
      }
      if (!DIGIT.test(event.key)) {
        return;
      }
      const index = Number(event.key) - 1;
      if (index < count) {
        event.preventDefault();
        onPick(index);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [count, onPick]);
}

/** The words next to an option after the pick, or none for an option with no reason. */
const noteOf = (option: {
  readonly close: boolean;
  readonly picked: boolean;
  readonly right: boolean;
  readonly wrong: boolean;
}): string | undefined => {
  if (option.right) {
    return option.picked ? "Right" : "The right answer";
  }
  if (option.close) {
    return "Right in part";
  }
  return option.wrong || option.picked ? "Wrong" : undefined;
};

/** The sign next to an option after the pick: right, right in part, or wrong. */
function Mark({
  close,
  right,
}: {
  readonly close: boolean;
  readonly right: boolean;
}) {
  if (right) {
    return <Check className="size-3.5" />;
  }
  return close ? <Minus className="size-3.5" /> : <X className="size-3.5" />;
}

/**
 * An option after the learner picked: it stays where it was, so the
 * learner sees their pick next to the right answer. The colour says only
 * the verdict, the same for each option: blue for right, amber for right
 * in part, red text for wrong. The stamp alone says which one is the pick.
 */
export function OptionShown({
  index,
  partly = false,
  picked,
  right,
  text,
  why,
}: {
  readonly index: number;
  /** True for an option that is right in part, with a better one next to it. */
  readonly partly?: boolean;
  /** True for the option the learner picked. */
  readonly picked: boolean;
  /** True for the right option. */
  readonly right: boolean;
  readonly text: string;
  /** Why the option is right, wrong, or right only in part. Shown under it. */
  readonly why?: string | undefined;
}) {
  const close = partly && !right;
  const note = noteOf({ close, picked, right, wrong: why !== undefined });
  return (
    <div
      className={cn(
        "text-typeset flex w-full items-start gap-3 rounded-none border px-3 py-2.5 text-sm font-medium",
        right && "border-signal bg-signal/10",
        close && "border-busy/70",
        !(right || close || picked || why !== undefined) &&
          "text-muted-foreground opacity-60"
      )}
      style={{ "--at": index } as CSSProperties}
    >
      <span className="flex h-lh flex-none items-center">
        <Kbd aria-hidden="true">{index + 1}</Kbd>
      </span>
      <span className="grid min-w-0 flex-1">
        <span className="flex items-start justify-between gap-3">
          <span>
            <Words text={text} />
          </span>
          {picked ? (
            <Badge className="answer-stamp rounded-none font-mono text-[10px] font-bold tracking-wider uppercase">
              Your answer
            </Badge>
          ) : null}
        </span>
        {note === undefined ? null : (
          <span
            className={cn(
              "answer-note flex items-center gap-1 pt-1 font-mono text-[11px] font-bold tracking-wider uppercase",
              right && "text-signal",
              close && "text-busy",
              !(right || close) && "text-destructive"
            )}
          >
            <Mark close={close} right={right} />
            {note}
          </span>
        )}
        {why === undefined ? null : (
          <span className="answer-why grid">
            <span className="text-muted-foreground min-h-0 overflow-hidden pt-1 font-normal text-pretty">
              <Words text={why} />
            </span>
          </span>
        )}
      </span>
    </div>
  );
}
