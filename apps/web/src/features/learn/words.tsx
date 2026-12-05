import type { FactRegistry } from "@factories/curriculum/facts";
import { FACTS } from "@factories/curriculum/facts";
import { Button } from "@factories/ui/components/button";
import { cn } from "@factories/ui/lib/utils";
import { Check, X } from "lucide-react";
import { useCallback, useEffect } from "react";

const FACT = /\{\{fact:(?<id>[a-z0-9.-]+)\}\}/u;
const registry: FactRegistry = FACTS;
const LETTER_A = 65;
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
      className="text-typeset h-auto w-full justify-start gap-3 px-3 py-2.5 text-left font-medium whitespace-normal"
      disabled={disabled}
      onClick={pick}
      variant="outline"
    >
      <span
        aria-hidden="true"
        className="text-muted-foreground font-mono text-[11px] font-bold"
      >
        {String.fromCodePoint(LETTER_A + index)}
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
 * Pick an option from the keyboard: the letter on it, or its number.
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
      const key = event.key.toUpperCase();
      const letter = key.length === 1 ? (key.codePointAt(0) ?? 0) : 0;
      const index = DIGIT.test(key) ? Number(key) - 1 : letter - LETTER_A;
      if (index >= 0 && index < count) {
        event.preventDefault();
        onPick(index);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [count, onPick]);
}

/**
 * An option after the learner picked: it stays where it was, so the
 * learner sees their pick next to the right answer. The pick is marked
 * right or wrong; a wrong pick also marks the right option.
 */
export function OptionShown({
  index,
  picked,
  right,
  text,
}: {
  readonly index: number;
  /** True for the option the learner picked. */
  readonly picked: boolean;
  /** True for the right option. */
  readonly right: boolean;
  readonly text: string;
}) {
  let note: string | undefined;
  if (picked) {
    note = right ? "Your answer · right" : "Your answer";
  } else if (right) {
    note = "The right answer";
  }
  return (
    <div
      className={cn(
        "text-typeset flex w-full items-start gap-3 rounded-none border px-3 py-2.5 text-sm font-medium",
        right && "border-signal bg-signal/10",
        picked && !right && "border-destructive bg-destructive/10",
        !(picked || right) && "text-muted-foreground opacity-60"
      )}
    >
      <span
        aria-hidden="true"
        className="text-muted-foreground pt-0.5 font-mono text-[11px] font-bold"
      >
        {String.fromCodePoint(LETTER_A + index)}
      </span>
      <span className="min-w-0 flex-1">
        <Words text={text} />
      </span>
      {note === undefined ? null : (
        <span
          className={cn(
            "flex flex-none items-center gap-1 pt-0.5 font-mono text-[11px] font-bold tracking-wider uppercase",
            right ? "text-signal" : "text-destructive"
          )}
        >
          {right ? <Check className="size-3.5" /> : <X className="size-3.5" />}
          {note}
        </span>
      )}
    </div>
  );
}
