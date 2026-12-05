import type { Diagnosis } from "@factories/curriculum/schema";
import type { NodePart, Scene } from "@factories/scene/model";
import { Button } from "@factories/ui/components/button";
import { cn } from "@factories/ui/lib/utils";
import { Check } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { LABEL, PROMPT, Words } from "./words";

type Spot = (parts: readonly string[] | undefined) => void;

/** One part of the figure that the learner can call the fault. */
function Suspect({
  onPick,
  onSpot,
  part,
  picked,
}: {
  readonly onPick: (part: string) => void;
  readonly onSpot: Spot;
  readonly part: NodePart;
  readonly picked: boolean;
}) {
  const pick = useCallback(() => onPick(part.id), [onPick, part.id]);
  const point = useCallback(() => onSpot([part.id]), [onSpot, part.id]);
  const leave = useCallback(() => onSpot(undefined), [onSpot]);
  return (
    <Button
      aria-pressed={picked}
      className={cn(
        "h-auto min-h-10 flex-1 rounded-none py-2 whitespace-normal",
        picked && "bg-foreground text-background hover:bg-foreground"
      )}
      onBlur={leave}
      onClick={pick}
      onFocus={point}
      onPointerEnter={point}
      onPointerLeave={leave}
      variant="outline"
    >
      {part.label}
    </Button>
  );
}

/** What the panel says about the part the learner picked. */
function Verdict({
  diagnose,
  given,
  name,
  picked,
}: {
  readonly diagnose: Diagnosis;
  /** True when the learner went on without finding the fault. */
  readonly given: boolean;
  /** The label of the part that is the fault. */
  readonly name: string;
  readonly picked: string | undefined;
}) {
  if (picked === diagnose.fault || given) {
    return (
      <p className="flex gap-2 text-[15px] leading-6 font-medium text-pretty">
        <Check
          aria-hidden="true"
          className="text-signal mt-1 size-4 flex-none"
        />
        <span>
          {picked === diagnose.fault ? null : `The fault is at: ${name}. `}
          <Words text={diagnose.found} />
        </span>
      </p>
    );
  }
  if (picked === undefined) {
    return (
      <p className="text-muted-foreground text-[15px] leading-6">
        The text of this step shows after you find the fault.
      </p>
    );
  }
  return (
    <p className="text-[15px] leading-6 text-pretty">
      <strong>Not this part. </strong>
      <Words text={diagnose.clues?.[picked] ?? diagnose.otherwise} />
    </p>
  );
}

/**
 * A fault to find in the figure. Each part of the figure is a suspect; to
 * point at one shows it in the figure. The step holds back its text until
 * the learner finds the fault, or goes on without it.
 */
export function DiagnosePanel({
  diagnose,
  given,
  onFound,
  onSpot,
  scene,
}: {
  readonly diagnose: Diagnosis;
  /** True when the learner went on without finding the fault. */
  readonly given: boolean;
  readonly onFound: () => void;
  readonly onSpot: Spot;
  readonly scene: Scene;
}) {
  const [picked, setPicked] = useState<string | undefined>(undefined);
  const found = picked === diagnose.fault;
  const pick = useCallback(
    (part: string) => {
      setPicked(part);
      if (part === diagnose.fault) {
        onFound();
      }
    },
    [diagnose.fault, onFound]
  );
  // Once the fault is known, it stays in the spot.
  const known = found || given;
  useEffect(() => {
    if (known) {
      onSpot([diagnose.fault]);
    }
    return () => onSpot(undefined);
  }, [diagnose.fault, known, onSpot]);
  const suspects = scene.nodes.filter((node) => node.label !== "");
  const name =
    suspects.find((node) => node.id === diagnose.fault)?.label ??
    diagnose.fault;
  return (
    <section
      aria-label="Find the fault"
      className="border-foreground grid gap-4 border p-5"
      data-lever=""
    >
      <div className="flex items-baseline justify-between gap-4">
        <h2 className={LABEL}>Find the fault</h2>
        <p className="text-muted-foreground text-sm">Pick a part</p>
      </div>
      <p className={PROMPT}>
        <Words text={diagnose.task} />
      </p>
      <div className="flex flex-wrap">
        {suspects.map((part) => (
          <Suspect
            key={part.id}
            onPick={pick}
            onSpot={onSpot}
            part={part}
            picked={picked === part.id}
          />
        ))}
      </div>
      <div aria-live="polite" className="border-t pt-4">
        <Verdict
          diagnose={diagnose}
          given={given}
          name={name}
          picked={picked}
        />
      </div>
    </section>
  );
}
