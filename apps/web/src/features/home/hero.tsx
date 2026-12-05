import { LESSONS } from "@factories/curriculum/course";
import { Button } from "@factories/ui/components/button";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  InputGroupText,
} from "@factories/ui/components/input-group";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Pause, Play } from "lucide-react";
import type { ChangeEvent, RefObject, SyntheticEvent } from "react";
import {
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import type { Factory } from "./factory";
import {
  CAPACITY,
  capacityOf,
  INITIAL,
  promptOf,
  send,
  status,
  tick,
} from "./factory";
import type { Part } from "./factory-figure";
import { FactoryFigure, PART_LABEL } from "./factory-figure";
import { SoundSwitch, sound, useFactorySound } from "./factory-sound";
import { ROW_PX, StatusTicker } from "./status-ticker";
import type { Typing } from "./typewriter";
import { holdOf, nextOf, resting, START, textOf } from "./typewriter";

/** How long one tick of the factory takes on screen. */
const TICK_MS = 280;

/** What each part of the factory does, shown when the reader points at it. */
const PART_NOTE: Readonly<Record<Part, string>> = {
  agents:
    "Each task goes to its own agent, which works in a loop until it thinks it is done. A task that turns out too big goes back up to the orchestrator.",
  checks:
    "Evals, review and policy run side by side on the work of the agents. A failed check sends the work back up to its agent. The model decides, the harness enforces.",
  delivered:
    "The work the checks passed comes together here as one result, and leaves the factory.",
  escalation:
    "Behind the factory. Any layer can escalate work that keeps coming back. A person, or an agent with more say, settles it and sends it back to that layer.",
  intake:
    "Anyone can bring in work at any moment: a colleague with an idea, a client with a request, or a watcher agent that spots a problem in work that went out. An unclear request comes back here for a clearer description.",
  orchestrator:
    "Splits the spec into one to three tasks and hands each to an agent. An unclear spec goes back up to specs.",
  specs:
    "Writes the request down as a spec the work can be held to. A request it cannot make sense of goes back up to intake.",
};

/**
 * Air the copy keeps above and below it, in pixels, before a row is added.
 * The link to the course at the foot of the column stands in that air.
 */
const AIR_PX = 160;
const WIDE = "(width >= 64rem)";

/**
 * How many requests the list holds: more on a tall screen, where the hero
 * is one screen high and the copy would leave the room unused. The copy
 * is measured, so the count follows the text and not a guess at its size.
 */
function useCapacity(copy: RefObject<HTMLDivElement | null>): number {
  const [capacity, setCapacity] = useState(CAPACITY);
  useLayoutEffect(() => {
    const measure = () => {
      const column = copy.current?.parentElement;
      if (!(copy.current && column && window.matchMedia(WIDE).matches)) {
        setCapacity(CAPACITY);
        return;
      }
      const height = copy.current.offsetHeight;
      setCapacity((before) => {
        const rest = height - before * ROW_PX;
        return capacityOf((column.clientHeight - AIR_PX - rest) / ROW_PX);
      });
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [copy]);
  return capacity;
}

/** Plays the factory, unless the reader asked for less motion or paused. */
function useFactory(capacity: number) {
  const [factory, setFactory] = useState<Factory>(INITIAL);
  const [playing, setPlaying] = useState(true);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setPlaying(false);
    }
  }, []);
  useEffect(() => {
    if (!playing) {
      return;
    }
    const timer = window.setInterval(
      () => setFactory((before) => tick(before, capacity)),
      TICK_MS
    );
    return () => window.clearInterval(timer);
  }, [capacity, playing]);
  return { factory, playing, setFactory, setPlaying };
}

/** Types the headline's word while the factory plays. */
function useTyping(playing: boolean): Typing {
  const [typing, setTyping] = useState<Typing>(START);
  useEffect(() => {
    if (!playing) {
      return;
    }
    const timer = window.setTimeout(() => setTyping(nextOf), holdOf(typing));
    return () => window.clearTimeout(timer);
  }, [playing, typing]);
  return typing;
}

/**
 * "How software gets built by agents.", with the thing being built typed
 * out in turn. A screen reader hears one sentence that does not change.
 */
function Headline({ playing }: { readonly playing: boolean }) {
  const typing = useTyping(playing);
  return (
    <h1 className="font-display text-5xl leading-[1.02] font-semibold tracking-tight sm:text-6xl lg:text-5xl 2xl:text-6xl">
      <span className="sr-only">
        How software, reports, campaigns and more get built by agents.
      </span>
      <span aria-hidden="true">
        How <span className="text-signal">{textOf(typing)}</span>
        <span
          className="headline-caret text-signal"
          data-resting={resting(typing) || undefined}
        />
        <br />
        gets built by agents.
      </span>
    </h1>
  );
}

/** Isometric drafting lines behind the whole hero, as on a drawing board. */
function DraftingGrid() {
  const id = useId();
  return (
    <svg
      aria-hidden="true"
      className="hero-grid text-foreground pointer-events-none absolute inset-0 -z-10 hidden size-full lg:block"
    >
      <defs>
        <pattern
          height={24}
          id={id}
          patternUnits="userSpaceOnUse"
          width={41.569}
        >
          <path
            d="M0 0L41.569 24M0 24L41.569 0"
            fill="none"
            stroke="currentColor"
            strokeOpacity={0.08}
          />
        </pattern>
      </defs>
      <rect fill={`url(#${id})`} height="100%" width="100%" />
    </svg>
  );
}

/**
 * The whole home page: one statement, a request the reader can send, and
 * the factory that handles it.
 */
export function Hero() {
  const copy = useRef<HTMLDivElement>(null);
  const capacity = useCapacity(copy);
  const { factory, playing, setFactory, setPlaying } = useFactory(capacity);
  useFactorySound(factory);
  const [draft, setDraft] = useState("");
  // How many requests the input has offered. The next one is offered after
  // each send, and behind the reader's own text as soon as they type.
  const [offered, setOffered] = useState(0);
  const placeholder = promptOf(offered);
  const [hover, setHover] = useState<Part | undefined>();
  const [pinned, setPinned] = useState<Part | undefined>();
  const focus = hover ?? pinned;
  const [first] = LESSONS;
  const mine = factory.jobs.findLast((item) => item.mine);

  const submit = useCallback(
    (event: SyntheticEvent<HTMLFormElement>) => {
      event.preventDefault();
      setFactory((before) => send(before, draft || placeholder, capacity));
      setDraft("");
      setOffered((before) => before + 1);
      setPlaying(true);
    },
    [capacity, draft, placeholder, setFactory, setPlaying]
  );
  const type = useCallback(
    (event: ChangeEvent<HTMLInputElement>) => {
      const { value } = event.currentTarget;
      if (draft === "" && value !== "") {
        setOffered((before) => before + 1);
      }
      setDraft(value);
    },
    [draft]
  );
  const togglePlay = useCallback(
    () => setPlaying((before) => !before),
    [setPlaying]
  );
  const pick = useCallback((part: Part) => {
    sound("pressed");
    setPinned((before) => (before === part ? undefined : part));
  }, []);
  // The part the pointer or the focus is on. It sounds once per part, also
  // when a press gives the part the focus the pointer already had.
  const pointed = useRef<Part | undefined>(undefined);
  const point = useCallback((part: Part | undefined) => {
    if (part !== undefined && part !== pointed.current) {
      sound("pointed");
    }
    pointed.current = part;
    setHover(part);
  }, []);

  return (
    <section className="hero relative isolate overflow-hidden">
      <DraftingGrid />
      <div className="hero-frame max-w-page mx-auto w-full">
        <div className="hero-copy-column grid min-h-[calc(100svh-4rem)] grid-rows-[1fr_auto] items-center gap-6 px-6 py-10 sm:px-12 lg:min-h-0 lg:py-6 lg:pr-8 2xl:pl-24">
          <div
            className="hero-copy grid w-full max-w-xl content-center gap-8 lg:max-w-[44rem] lg:gap-6 xl:gap-8"
            ref={copy}
          >
            <div className="grid gap-5">
              <Headline playing={playing} />
              <p className="text-muted-foreground max-w-xl text-lg leading-relaxed">
                A free visual course, from one model call to a whole factory.
                Send the factory a request and watch each layer handle it.
              </p>
            </div>

            <form onSubmit={submit}>
              <InputGroup className="bg-panel dark:bg-panel h-12">
                <InputGroupAddon>
                  <InputGroupText className="font-mono text-sm">
                    ›
                  </InputGroupText>
                </InputGroupAddon>
                <InputGroupInput
                  aria-label="A request for the factory"
                  className="h-full font-mono text-sm"
                  maxLength={60}
                  onChange={type}
                  placeholder={placeholder}
                  value={draft}
                />
                <InputGroupAddon align="inline-end">
                  <InputGroupButton
                    className="h-9 px-4 text-sm"
                    type="submit"
                    variant="default"
                  >
                    Send request
                  </InputGroupButton>
                </InputGroupAddon>
              </InputGroup>
            </form>

            <div className="grid">
              <div className="text-muted-foreground flex items-center justify-between border-b pb-2 font-mono text-xs">
                <span className="tracking-[0.18em] uppercase">
                  Requests in the factory
                </span>
                <span className="flex items-center gap-1">
                  <span className="mr-2 tabular-nums">
                    {factory.jobs.length} of {capacity}
                  </span>
                  <SoundSwitch />
                  <Button
                    aria-label={
                      playing ? "Pause the factory" : "Play the factory"
                    }
                    onClick={togglePlay}
                    size="icon-xs"
                    variant="ghost"
                  >
                    {playing ? <Pause /> : <Play />}
                  </Button>
                </span>
              </div>
              <StatusTicker capacity={capacity} jobs={factory.jobs} />
              <p aria-live="polite" className="sr-only">
                {mine ? `Your request: ${status(mine).text}` : ""}
              </p>
            </div>
          </div>
          {first ? (
            <div className="hero-course pointer-events-auto">
              <Button
                className="h-auto p-0 text-sm"
                nativeButton={false}
                render={
                  <Link
                    params={{ lesson: first.id, step: "1" }}
                    to="/learn/$lesson/$step"
                  />
                }
                variant="link"
              >
                Start the course <ArrowRight />
              </Button>
            </div>
          ) : null}
        </div>

        <div className="hero-figure flex flex-col gap-4 px-6 pb-12 sm:px-12 lg:p-0">
          <FactoryFigure
            factory={factory}
            focus={focus}
            onFocus={point}
            onPick={pick}
          />
          <div className="hero-caption flex h-32 flex-none items-start border-t pt-4">
            <div
              aria-live="polite"
              className="grid max-w-md min-w-0 flex-1 content-start gap-1 text-sm"
            >
              {focus ? (
                <>
                  <p className="text-signal font-mono">{PART_LABEL[focus]}</p>
                  <p>{PART_NOTE[focus]}</p>
                </>
              ) : null}
              {focus ? null : (
                <p className="text-muted-foreground">
                  Point at a part of the factory to see what it does.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
