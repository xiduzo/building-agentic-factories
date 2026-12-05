import type { Explanation } from "@factories/curriculum/schema";
import { Button } from "@factories/ui/components/button";
import { Checkbox } from "@factories/ui/components/checkbox";
import { Label } from "@factories/ui/components/label";
import { Textarea } from "@factories/ui/components/textarea";
import type { ChangeEvent } from "react";
import { useCallback, useId, useState } from "react";
import { LABEL, PROMPT, Words } from "./words";
import type { Written } from "./work";
import { isAnswer, toggle } from "./work";

/** One thing a good answer holds, for the learner to tick. */
function Criterion({
  at,
  met,
  onTick,
  text,
}: {
  readonly at: number;
  readonly met: boolean;
  readonly onTick: (at: number) => void;
  readonly text: string;
}) {
  const id = useId();
  const tick = useCallback(() => onTick(at), [at, onTick]);
  return (
    <li className="flex items-start gap-3">
      <Checkbox
        checked={met}
        className="mt-1 rounded-none"
        id={id}
        onCheckedChange={tick}
      />
      <Label className="text-[15px] leading-6 font-normal" htmlFor={id}>
        <Words text={text} />
      </Label>
    </li>
  );
}

/**
 * A question the learner answers in words of their own. The sample answer
 * shows only after they wrote something. They then tick what their answer
 * holds; nothing grades the text and nothing sends it anywhere.
 */
export function ExplainPanel({
  explain,
  onSave,
  saved,
}: {
  readonly explain: Explanation;
  readonly onSave: (written: Written) => void;
  /** The answer the learner wrote here before, if any. */
  readonly saved: Written | undefined;
}) {
  const id = useId();
  const [text, setText] = useState(saved?.text ?? "");
  const [compared, setCompared] = useState(saved !== undefined);
  const met = saved?.met ?? [];
  const type = useCallback(
    (event: ChangeEvent<HTMLTextAreaElement>) => setText(event.target.value),
    []
  );
  const compare = useCallback(() => {
    setCompared(true);
    onSave({ met: [], text });
  }, [onSave, text]);
  const rewrite = useCallback(() => setCompared(false), []);
  const tick = useCallback(
    (at: number) => onSave({ met: toggle(met, at), text }),
    [met, onSave, text]
  );
  return (
    <section
      aria-label="In your own words"
      className="border-foreground grid gap-4 border p-5"
      data-lever=""
    >
      <div className="flex items-baseline justify-between gap-4">
        <h2 className={LABEL}>In your own words</h2>
        <p className="text-muted-foreground text-sm">Write, then compare</p>
      </div>
      <Label className={PROMPT} htmlFor={id}>
        <Words text={explain.question} />
      </Label>
      <Textarea
        className="min-h-24 text-[15px] leading-6 md:text-[15px]"
        disabled={compared}
        id={id}
        onChange={type}
        placeholder="Two sentences are enough."
        value={text}
      />
      {compared ? (
        <div aria-live="polite" className="grid gap-4 border-t pt-4">
          <div className="grid gap-1">
            <h3 className={LABEL}>A sample answer</h3>
            <p className="text-[15px] leading-6 text-pretty">
              <Words text={explain.sample} />
            </p>
          </div>
          <div className="grid gap-2">
            <h3 className={LABEL}>Tick what your answer holds</h3>
            <ul className="grid gap-2">
              {explain.criteria.map((criterion, at) => (
                <Criterion
                  at={at}
                  key={criterion}
                  met={met.includes(at)}
                  onTick={tick}
                  text={criterion}
                />
              ))}
            </ul>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-muted-foreground text-sm">
              Your answer stays in this browser. Nothing grades it.
            </p>
            <Button onClick={rewrite} size="sm" variant="outline">
              Change my answer
            </Button>
          </div>
        </div>
      ) : (
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-muted-foreground text-sm">
            The sample answer shows after you write yours.
          </p>
          <Button disabled={!isAnswer(text)} onClick={compare}>
            Compare with a sample answer
          </Button>
        </div>
      )}
    </section>
  );
}
