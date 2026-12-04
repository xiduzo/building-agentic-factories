/**
 * The factory in the hero figure: requests come in at the intake layer,
 * move down four more layers, one tick at a time, and leave as one
 * delivered result. A request can be any work: code, a report, a lesson,
 * a campaign. The orchestrator splits each request into one to three
 * tasks, one per agent. The checks run side by side on the work of the
 * agents; the delivered result puts it back together.
 *
 * Work does not only move forward. Each layer can send work back to the
 * layer before it: specs finds the request unclear, the orchestrator finds
 * the spec unclear, an agent finds its task too big, a check fails. Work a
 * layer sends back too often is escalated, from any layer, and returns to
 * that layer once it is settled.
 *
 * Work also takes time to travel: down to the next layer, back up, out to
 * escalation and back. The figure draws that path; the model gives it the
 * ticks.
 *
 * Pure and deterministic, so the prerendered page and the first client
 * render agree, and so it can be tested without a browser.
 */

export const LAYERS = [
  "intake",
  "specs",
  "orchestrator",
  "agents",
  "checks",
] as const;
export type Layer = (typeof LAYERS)[number];
export type Stage = Layer | "human" | "delivered";

/**
 * Where requests come from: the team, with ideas of its own; clients, who
 * ask for work; and watcher agents, which watch the work that went out
 * and bring back what they find.
 */
export const SOURCES = ["team", "clients", "watchers"] as const;
/**
 * The agents, one per task, and the checks that run on all work: evals
 * hold it to the spec, review reads it, policy holds it to the rules.
 */
export const AGENTS = ["a", "b", "c"] as const;
export const CHECKS = ["evals", "review", "policy"] as const;
/** The most tasks one request is split into: one per agent. */
export const TASKS = AGENTS.length;

/** Times a layer sends work back before the work is escalated. */
export const ATTEMPTS = 2;

/** How a status reads: still working, gone wrong, or done. */
export type Tone = "busy" | "alarm" | "done";

/** One segment per layer: not reached, passed, or where the request is. */
export type Segment = "pending" | "passed" | Tone;

/** A count for each layer. */
export type PerLayer = Readonly<Record<Layer, number>>;

export interface Job {
  /** The layer it is at just found a problem; the work is about to go back. */
  readonly caught: boolean;
  /** The check that catches the flawed task, as an index into CHECKS. */
  readonly check: number;
  /** The layer it was escalated from, once it has been. */
  readonly escalated: Layer | undefined;
  /** Times each layer sent the work back. */
  readonly failed: PerLayer;
  /** Times each layer will still send the work back before it is right. */
  readonly flaws: PerLayer;
  readonly id: number;
  /** The reader sent it. */
  readonly mine: boolean;
  /** The stage it came from, so the figure knows the path it travels. */
  readonly previous: Stage | undefined;
  /** The row of the status list it keeps from arrival until it leaves. */
  readonly slot: number;
  /** Where the request came from, as an index into SOURCES. */
  readonly source: number;
  readonly stage: Stage;
  /** The task that has a flaw, as an index into AGENTS. */
  readonly task: number;
  /** How many tasks the orchestrator splits the request into: one to three. */
  readonly tasks: number;
  readonly text: string;
  /** Ticks spent in the current stage. */
  readonly ticks: number;
}

export interface Factory {
  /** The index of the next sample request to feed in. */
  readonly feed: number;
  readonly jobs: readonly Job[];
  readonly nextId: number;
  /** Ticks since a request last came in. */
  readonly quiet: number;
}

/** The requests the status list shows at once on a screen of any height. */
export const CAPACITY = 4;
/** The most it shows, however tall the screen is. */
export const MOST = 8;

/** How many requests the list holds when it has room for this many rows. */
export const capacityOf = (rows: number): number =>
  Math.min(MOST, Math.max(CAPACITY, Math.floor(rows)));

const NONE: PerLayer = {
  agents: 0,
  checks: 0,
  intake: 0,
  orchestrator: 0,
  specs: 0,
};

/**
 * Ticks are short, so requests move at different moments rather than all
 * on one beat. A stage's work lasts this many beats of four ticks, give or
 * take a few ticks that differ per request.
 */
const BEAT = 4;
const WORK: Readonly<Record<Stage, number>> = {
  agents: 4,
  checks: 3,
  delivered: 4,
  human: 5,
  intake: 4,
  orchestrator: 2,
  specs: 3,
};
const STAGES: readonly Stage[] = [...LAYERS, "human", "delivered"];

/** Ticks work takes from one point of its path to the next. */
export const STRIDE = 2;

/** A small, fixed variation per request and stage: -3 to 3 ticks. */
const jitter = (id: number, salt: number): number =>
  ((id * 37 + salt * 11) % 7) - 3;

/** Ticks a layer shows the problem it found before the work goes back. */
const CAUGHT = 2 * BEAT;

export const isLayer = (stage: Stage | undefined): stage is Layer =>
  (LAYERS as readonly (Stage | undefined)[]).includes(stage);

/** How the work reached the stage it is in. */
export type Arrival = "new" | "down" | "up" | "out" | "escalate" | "return";

export const arrivalOf = (item: Job): Arrival => {
  const { previous, stage } = item;
  if (previous === undefined) {
    return "new";
  }
  if (stage === "human") {
    return "escalate";
  }
  if (previous === "human") {
    return "return";
  }
  if (stage === "delivered") {
    return "out";
  }
  return isLayer(previous) &&
    isLayer(stage) &&
    LAYERS.indexOf(previous) > LAYERS.indexOf(stage)
    ? "up"
    : "down";
};

/** The points of the path into a stage, after the point it starts at. */
const LEGS: Readonly<Record<Arrival, number>> = {
  down: 1,
  escalate: 3,
  new: 0,
  out: 1,
  return: 3,
  up: 2,
};

/**
 * Ticks the work travels into the stage it is in before work starts. A
 * layer that found a problem has the work already; it does not travel.
 */
export const travelOf = (item: Job): number =>
  item.caught ? 0 : LEGS[arrivalOf(item)] * STRIDE;

/** How many ticks this request stays in the stage it is in. */
export const durationOf = (item: Job): number =>
  item.caught
    ? CAUGHT
    : travelOf(item) +
      Math.max(
        2 * BEAT,
        WORK[item.stage] * BEAT + jitter(item.id, STAGES.indexOf(item.stage))
      );

/** Ticks the checks show all passed before the work moves on. */
const PASSED = 3;

/**
 * The tick of the checks stage at which check `check` is done. The checks
 * run side by side: tests are quick, review takes longer, policy longest.
 */
const checkEnd = (item: Job, check: number): number => {
  const travel = travelOf(item);
  const span = durationOf(item) - travel - PASSED;
  return travel + Math.ceil(((check + 1) * span) / CHECKS.length);
};

/** True once check `check` has passed the work of this request. */
export const checkDone = (item: Job, check: number): boolean =>
  item.stage === "checks" &&
  !item.caught &&
  item.ticks >= checkEnd(item, check);

/**
 * True once an agent triages a request at intake: it lands at its source
 * first, then moves on to triage for the second half of its time there.
 */
export const triaged = (item: Job): boolean =>
  item.stage === "intake" &&
  item.ticks >= travelOf(item) + (durationOf(item) - travelOf(item)) / 2;

/**
 * True once one task of a request is done at the agents: agents finish
 * their tasks one after another, not all at once.
 */
export const taskDone = (item: Job, task: number): boolean => {
  if (item.stage !== "agents" || item.caught) {
    return false;
  }
  const lag = ((item.id + task) % item.tasks) * 3;
  return item.ticks >= durationOf(item) - 2 - lag;
};

/**
 * A fixed, well-mixed number per request: the page has no randomness, so
 * the prerendered page and the first client render agree.
 */
const mix = (id: number, salt: number): number => {
  const prime = 1_000_003;
  const seed = (id * 7919 + salt * 104_729 + 13) % prime;
  return (seed * seed + 7) % prime;
};

/** How many tasks a request is split into: one, two or three. */
export const tasksOf = (id: number): number => 1 + (mix(id, 1) % TASKS);

/** Ticks between two sample requests, a little different each time. */
const spacingOf = (feed: number): number => 4 * BEAT + jitter(feed, 1);

/**
 * The requests the factory works on while nobody types, with the times
 * each layer sends them back. Between them, every layer sends work back
 * and every layer escalates.
 */
export const SAMPLES: readonly {
  flaws: Partial<PerLayer>;
  source: number;
  text: string;
}[] = [
  { flaws: {}, source: 1, text: "draft the quarterly board report" },
  { flaws: { checks: 1 }, source: 2, text: "fix the login redirect" },
  {
    flaws: { orchestrator: 1 },
    source: 1,
    text: "plan a week of lessons on fractions",
  },
  {
    flaws: { agents: 1, checks: 1 },
    source: 0,
    text: "translate the manual into Spanish",
  },
  { flaws: { specs: 1 }, source: 1, text: "make the pitch deck punchier" },
  {
    flaws: { checks: 2 },
    source: 2,
    text: "correct the prices in the catalogue",
  },
  { flaws: {}, source: 0, text: "answer the open refund emails" },
  { flaws: { agents: 2 }, source: 1, text: "review the supplier contract" },
  { flaws: { specs: 2 }, source: 0, text: "make it feel more like us" },
  { flaws: { orchestrator: 2 }, source: 1, text: "redo the onboarding" },
  { flaws: {}, source: 1, text: "summarize the new privacy rules" },
  { flaws: { checks: 1 }, source: 0, text: "launch the spring newsletter" },
  { flaws: {}, source: 2, text: "update the out-of-date help pages" },
  { flaws: { agents: 1 }, source: 1, text: "move the blog to a new address" },
  { flaws: { specs: 1 }, source: 0, text: "find papers on sleep and memory" },
  { flaws: {}, source: 1, text: "add a dark mode toggle" },
];

/**
 * The requests the input offers the reader, one at a time. None of them
 * is a sample, so the list never shows the same request twice.
 */
export const PROMPTS: readonly string[] = [
  "sum up this week's customer feedback",
  "write the release notes for this sprint",
  "plan the team offsite in spring",
  "turn the survey results into a report",
  "draft a job ad for a designer",
  "compare our prices with the competition",
  "write a lesson plan on photosynthesis",
  "tidy up the shared drive",
  "prepare the agenda for the board meeting",
  "rewrite the welcome email for new clients",
  "check the contract for missing clauses",
  "make a budget for the summer campaign",
];

/** The request the input offers after this many were offered before it. */
export const promptOf = (offered: number): string =>
  PROMPTS[offered % PROMPTS.length] ?? "";

/** A request the reader sends goes round two loops, so they see them. */
const MINE_FLAWS: Partial<PerLayer> = { checks: 1, orchestrator: 1 };

const job = (
  id: number,
  text: string,
  stage: Stage,
  rest: Partial<Omit<Job, "id" | "stage" | "text" | "flaws" | "failed">> & {
    readonly failed?: Partial<PerLayer>;
    readonly flaws?: Partial<PerLayer>;
  } = {}
): Job => {
  const tasks = rest.tasks ?? tasksOf(id);
  return {
    caught: false,
    check: mix(id, 2) % CHECKS.length,
    escalated: undefined,
    mine: false,
    previous: undefined,
    slot: 0,
    source: mix(id, 4) % SOURCES.length,
    task: mix(id, 3) % tasks,
    ticks: 0,
    ...rest,
    failed: { ...NONE, ...rest.failed },
    flaws: { ...NONE, ...rest.flaws },
    id,
    stage,
    tasks,
    text,
  };
};

/** The factory as the page first draws it: busy, with every kind of state. */
export const INITIAL: Factory = {
  feed: 2,
  jobs: [
    job(1, "draft the quarterly board report", "agents", {
      previous: "orchestrator",
      slot: 0,
      tasks: 2,
      ticks: 4,
    }),
    job(2, "fix the login redirect", "checks", {
      caught: true,
      check: 1,
      flaws: { checks: 1 },
      previous: "agents",
      slot: 1,
      task: 2,
      tasks: 3,
    }),
    job(3, "review the supplier contract", "human", {
      escalated: "agents",
      failed: { agents: ATTEMPTS },
      previous: "agents",
      slot: 2,
      task: 0,
      tasks: 2,
      ticks: 7,
    }),
  ],
  nextId: 4,
  quiet: 0,
};

/** Where work goes when a stage is done with it. */
const NEXT: Readonly<Record<Stage, Stage | undefined>> = {
  agents: "checks",
  checks: "delivered",
  delivered: undefined,
  human: undefined,
  intake: "specs",
  orchestrator: "agents",
  specs: "orchestrator",
};

/** Where a layer sends work back to. Input has no layer before it. */
const BACK: Readonly<Record<Layer, Layer | undefined>> = {
  agents: "orchestrator",
  checks: "agents",
  intake: undefined,
  orchestrator: "specs",
  specs: "intake",
};

/**
 * True if the problem a layer just found is escalated rather than sent
 * back: only so often does a layer send work back.
 */
export const escalates = (item: Job): boolean => {
  if (!isLayer(item.stage)) {
    return false;
  }
  return (
    BACK[item.stage] === undefined || item.failed[item.stage] + 1 >= ATTEMPTS
  );
};

/** The tick at which the layer a request is at finds its problem. */
const catchAt = (item: Job): number =>
  item.stage === "checks"
    ? checkEnd(item, item.check)
    : durationOf(item) - BEAT;

/** Moves work on to another stage, remembering where it came from. */
const move = (item: Job, stage: Stage): Job => ({
  ...item,
  caught: false,
  previous: item.stage,
  stage,
  ticks: 0,
});

/** What happens after a layer found a problem: send back, or escalate. */
const afterProblem = (item: Job, layer: Layer): Job => {
  const failed = { ...item.failed, [layer]: item.failed[layer] + 1 };
  const back = BACK[layer];
  if (back === undefined || failed[layer] >= ATTEMPTS) {
    return {
      ...move(item, "human"),
      escalated: layer,
      failed,
      flaws: { ...item.flaws, [layer]: 0 },
    };
  }
  return {
    ...move(item, back),
    failed,
    flaws: { ...item.flaws, [layer]: item.flaws[layer] - 1 },
  };
};

/** One request, one tick later, or undefined once it has left the list. */
const step = (item: Job): Job | undefined => {
  const ticks = item.ticks + 1;
  const { stage } = item;
  if (isLayer(stage) && !item.caught && item.flaws[stage] > 0) {
    // A check catches its flaw when it is done; the others go on running.
    if (ticks >= catchAt(item)) {
      return { ...item, caught: true, ticks: 0 };
    }
    return { ...item, ticks };
  }
  if (ticks < durationOf(item)) {
    return { ...item, ticks };
  }
  if (isLayer(stage) && item.caught) {
    return afterProblem(item, stage);
  }
  // Settled work goes back to the layer that escalated it.
  const next = stage === "human" ? item.escalated : NEXT[stage];
  return next === undefined ? undefined : move(item, next);
};

/** The lowest row no request holds. */
const freeSlot = (jobs: readonly Job[]): number => {
  const taken = new Set(jobs.map((item) => item.slot));
  let slot = 0;
  while (taken.has(slot)) {
    slot += 1;
  }
  return slot;
};

/** Makes room for one more request by dropping the oldest, delivered first. */
const makeRoom = (jobs: readonly Job[], capacity: number): readonly Job[] => {
  if (jobs.length < capacity) {
    return jobs;
  }
  const delivered = jobs.find((item) => item.stage === "delivered");
  const drop = delivered ?? jobs[0];
  return makeRoom(
    jobs.filter((item) => item !== drop),
    capacity
  );
};

/** The factory one tick later. Feeds a sample request when there is room. */
export const tick = (factory: Factory, capacity = CAPACITY): Factory => {
  const jobs = factory.jobs.flatMap((item) => {
    const next = step(item);
    return next === undefined ? [] : [next];
  });
  const quiet = factory.quiet + 1;
  const sample = SAMPLES[factory.feed % SAMPLES.length];
  if (
    jobs.length >= capacity ||
    quiet < spacingOf(factory.feed) ||
    sample === undefined
  ) {
    return { ...factory, jobs, quiet };
  }
  return {
    ...factory,
    feed: factory.feed + 1,
    jobs: [
      ...jobs,
      job(factory.nextId, sample.text, "intake", {
        flaws: sample.flaws,
        slot: freeSlot(jobs),
        source: sample.source,
      }),
    ],
    nextId: factory.nextId + 1,
    quiet: 0,
  };
};

/** The reader sends a request, as one of the team. Blank text is ignored. */
export const send = (
  factory: Factory,
  text: string,
  capacity = CAPACITY
): Factory => {
  const trimmed = text.trim();
  if (trimmed === "") {
    return factory;
  }
  const jobs = makeRoom(factory.jobs, capacity);
  return {
    ...factory,
    jobs: [
      ...jobs,
      job(factory.nextId, trimmed, "intake", {
        flaws: MINE_FLAWS,
        mine: true,
        slot: freeSlot(jobs),
        source: 0,
      }),
    ],
    nextId: factory.nextId + 1,
    quiet: 0,
  };
};

const agentOf = (item: Job): string => `agent ${AGENTS[item.task] ?? ""}`;
const checkOf = (item: Job): string => CHECKS[item.check] ?? "";

/** "a", "a and b", or "a, b and c". */
const listOf = (names: readonly string[]): string => {
  const last = names.at(-1) ?? "";
  return names.length > 1
    ? `${names.slice(0, -1).join(", ")} and ${last}`
    : last;
};
const agentsOf = (item: Job): string => listOf(AGENTS.slice(0, item.tasks));

const COUNT = ["no", "one", "two", "three"] as const;
const countOf = (count: number, noun: string): string =>
  `${COUNT[count] ?? count} ${noun}${count === 1 ? "" : "s"}`;

/**
 * What a layer says when it found a problem: it sends the work back, or,
 * the second time, escalates it.
 */
const PROBLEM: Readonly<
  Record<Layer, (item: Job, escalating: boolean) => string>
> = {
  agents: (_, escalating) =>
    escalating
      ? "agents · the task is still too big, escalating"
      : "agents · a task is too big, back to orchestrator",
  checks: (item, escalating) =>
    escalating
      ? `checks · ${checkOf(item)} failed again, escalating`
      : `checks · ${checkOf(item)} failed, back to ${agentOf(item)}`,
  intake: () => "intake · cannot place it, escalating",
  orchestrator: (_, escalating) =>
    escalating
      ? "orchestrator · the spec is still unclear, escalating"
      : "orchestrator · the spec is unclear, back to specs",
  specs: (_, escalating) =>
    escalating
      ? "specs · the request is still unclear, escalating"
      : "specs · the request is unclear, back to intake",
};

/** Where a request came from, as the intake layer says it. */
const FROM: readonly string[] = [
  "intake · a colleague brought an idea",
  "intake · a client asked for it",
  "intake · a watcher agent spotted it in work that went out",
];

/** What the status says while a layer works, before any problem. */
const working = (item: Job, layer: Layer): string => {
  switch (layer) {
    case "intake":
      if (item.failed.specs > 0) {
        return "intake · asking for a clearer description";
      }
      return triaged(item)
        ? "intake · an agent triages it"
        : (FROM[item.source] ?? "intake");
    case "specs":
      return item.failed.orchestrator > 0
        ? "specs · rewriting the spec"
        : "specs · writing the spec";
    case "orchestrator":
      return item.failed.agents > 0
        ? "orchestrator · splitting the work again"
        : `orchestrator · ${countOf(item.tasks, "task")} for ${item.tasks === 1 ? "agent" : "agents"} ${agentsOf(item)}`;
    case "agents":
      return item.failed.checks > 0
        ? `agents · ${agentOf(item)} tries again`
        : `agents · ${item.tasks === 1 ? "agent " : ""}${agentsOf(item)} working`;
    case "checks": {
      const running = CHECKS.filter((_, check) => !checkDone(item, check));
      return running.length === 0
        ? "checks · all passed"
        : `checks · ${listOf(running)} running`;
    }
    default: {
      const never: never = layer;
      return never;
    }
  }
};

/** What the status list says about a request, and in which tone. */
export const status = (item: Job): { tone: Tone; text: string } => {
  const { stage } = item;
  switch (stage) {
    case "intake":
    case "specs":
    case "orchestrator":
    case "agents":
    case "checks":
      if (item.caught) {
        return { text: PROBLEM[stage](item, escalates(item)), tone: "alarm" };
      }
      return { text: working(item, stage), tone: "busy" };
    case "human":
      return {
        text: `escalated · ${item.escalated ?? "a layer"} sent it back ${ATTEMPTS} times`,
        tone: "alarm",
      };
    case "delivered":
      if (item.escalated !== undefined) {
        return { text: "delivered · settled on escalation", tone: "done" };
      }
      return {
        text:
          item.tasks === 1
            ? "delivered · one result"
            : `delivered · ${countOf(item.tasks, "part")} in one`,
        tone: "done",
      };
    default: {
      const never: never = stage;
      return never;
    }
  }
};

/** The segments of a request's progress bar, one per layer. */
export const segments = (item: Job): readonly Segment[] => {
  if (item.stage === "delivered") {
    return LAYERS.map(() => "passed");
  }
  const at = LAYERS.indexOf(
    item.stage === "human" ? (item.escalated ?? "intake") : item.stage
  );
  const { tone } = status(item);
  return LAYERS.map((_, index) => {
    if (index < at) {
      return "passed";
    }
    return index === at ? tone : "pending";
  });
};
