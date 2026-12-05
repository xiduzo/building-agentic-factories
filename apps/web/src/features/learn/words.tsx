import type { FactRegistry } from "@factories/curriculum/facts";
import { FACTS } from "@factories/curriculum/facts";
import { Button } from "@factories/ui/components/button";
import { useCallback } from "react";

const FACT = /\{\{fact:(?<id>[a-z0-9.-]+)\}\}/u;
const registry: FactRegistry = FACTS;
const LETTER_A = 65;

/**
 * The small grey capitals that name a section of the page: what changed,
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
