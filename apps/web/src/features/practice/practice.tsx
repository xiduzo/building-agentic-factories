import type { FactoryConfig } from "@factories/simulator/config";
import { configProblems, DIALS } from "@factories/simulator/config";
import { simulate } from "@factories/simulator/simulate";
import {
  Alert,
  AlertDescription,
  AlertTitle,
} from "@factories/ui/components/alert";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@factories/ui/components/card";
import { Field, FieldGroup, FieldLabel } from "@factories/ui/components/field";
import { Input } from "@factories/ui/components/input";
import { Slider } from "@factories/ui/components/slider";
import { TriangleAlert } from "lucide-react";
import type { ChangeEvent } from "react";
import { useCallback, useMemo, useState } from "react";
import { Stage } from "@/features/stage/stage";
import { toScene } from "./to-scene";

const HOURS_PER_DAY = 24;

const formatted = (value: number): string =>
  new Intl.NumberFormat("en", { maximumFractionDigits: 1 }).format(value);

const firstOf = (value: number | readonly number[]): number =>
  typeof value === "number" ? value : (value[0] ?? 0);

interface DialProps {
  readonly label: string;
  readonly max: number;
  readonly min: number;
  readonly name: string;
  readonly onChange: (name: string, value: number) => void;
  readonly step: number;
  readonly value: number;
}

function Dial({ label, max, min, name, onChange, step, value }: DialProps) {
  const change = useCallback(
    (next: number | readonly number[]) => onChange(name, firstOf(next)),
    [name, onChange]
  );
  return (
    <Field>
      <FieldLabel className="flex justify-between">
        <span>{label}</span>
        <output className="font-mono tabular-nums">{value}</output>
      </FieldLabel>
      <Slider
        aria-label={label}
        max={max}
        min={min}
        onValueChange={change}
        step={step}
        value={[value]}
      />
    </Field>
  );
}

interface PracticeProps {
  readonly config: FactoryConfig;
  readonly onChange: (config: FactoryConfig, seed: number) => void;
  readonly seed: number;
}

/**
 * The simulator screen. The configuration and the seed live in the address,
 * so a run can be shared as a link; this component only shows them.
 */
export function Practice({ config, onChange, seed }: PracticeProps) {
  const problems = configProblems(config);
  const run = useMemo(
    () => (problems.length === 0 ? simulate(config, seed) : undefined),
    [config, seed, problems.length]
  );
  const lastHour = (run?.ticks.length ?? 1) - 1;
  const [hour, setHour] = useState<number | undefined>(undefined);
  const shown = Math.min(hour ?? lastHour, lastHour);
  const state = run?.ticks[shown];
  const drawing = useMemo(
    () => (state === undefined ? undefined : toScene(state, config)),
    [state, config]
  );

  const changeDial = useCallback(
    (key: string, value: number) => onChange({ ...config, [key]: value }, seed),
    [config, seed, onChange]
  );
  const changeSeed = useCallback(
    (event: ChangeEvent<HTMLInputElement>) =>
      onChange(config, Math.max(0, Math.trunc(Number(event.target.value)))),
    [config, onChange]
  );
  const changeHour = useCallback((value: number | readonly number[]) => {
    setHour(firstOf(value));
  }, []);

  const tiles: readonly (readonly [string, string])[] = run
    ? [
        ["Merged changes", formatted(run.summary.merged)],
        ["Merged per day", formatted(run.summary.mergedPerDay)],
        ["Cost per merged change", formatted(run.summary.costPerMergedChange)],
        ["Hours from ticket to merge", formatted(run.summary.meanHoursToMerge)],
        ["Longest review queue", formatted(run.summary.peakReviewQueue)],
        ["Defects that got through", formatted(run.summary.escapedDefects)],
        ["Tickets not finished", formatted(run.summary.unfinished)],
      ]
    : [];

  return (
    <main className="max-w-page mx-auto grid w-full gap-6 p-4 sm:p-6 lg:grid-cols-[22rem_minmax(0,1fr)]">
      <Card className="content-start self-start">
        <CardHeader>
          <CardTitle className="font-display text-2xl">Practice</CardTitle>
          <CardDescription>
            Turn the dials and see what the factory does. Every default is an
            assumption, chosen to make the behaviour visible. None is a
            measurement.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <FieldGroup>
            {DIALS.map((dial) => (
              <Dial
                key={dial.key}
                label={dial.label}
                max={dial.max}
                min={dial.min}
                name={dial.key}
                onChange={changeDial}
                step={dial.step}
                value={config[dial.key]}
              />
            ))}
            <Field>
              <FieldLabel htmlFor="seed">Seed</FieldLabel>
              <Input
                id="seed"
                min={0}
                onChange={changeSeed}
                type="number"
                value={seed}
              />
            </Field>
          </FieldGroup>
        </CardContent>
      </Card>
      <section className="grid content-start gap-4">
        {problems.length > 0 ? (
          <Alert variant="destructive">
            <TriangleAlert />
            <AlertTitle>These dials do not fit together</AlertTitle>
            <AlertDescription>
              <ul className="list-disc pl-4">
                {problems.map((problem) => (
                  <li key={problem}>{problem}</li>
                ))}
              </ul>
            </AlertDescription>
          </Alert>
        ) : null}
        {drawing && state ? (
          <Card>
            <CardHeader>
              <CardDescription className="font-mono text-xs tracking-widest uppercase">
                Day {Math.floor(state.hour / HOURS_PER_DAY) + 1}, hour{" "}
                {state.hour % HOURS_PER_DAY}
              </CardDescription>
            </CardHeader>
            <CardContent className="grid gap-4">
              <Stage
                aspect={3.2}
                description={`The factory on day ${Math.floor(state.hour / HOURS_PER_DAY) + 1}`}
                fit={[drawing]}
                from={drawing}
                // The drawing changes with every hour of the run; the flow
                // loop keeps going and does not start again each hour.
                restart={false}
                to={drawing}
              />
              <Slider
                aria-label="Hour of the run"
                max={lastHour}
                min={0}
                onValueChange={changeHour}
                value={[shown]}
              />
            </CardContent>
          </Card>
        ) : null}
        <dl className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {tiles.map(([label, value]) => (
            <Card key={label} size="sm">
              <CardHeader>
                <CardDescription>
                  <dt>{label}</dt>
                </CardDescription>
              </CardHeader>
              <CardContent>
                <dd className="font-mono text-2xl tabular-nums">{value}</dd>
              </CardContent>
            </Card>
          ))}
        </dl>
      </section>
    </main>
  );
}
