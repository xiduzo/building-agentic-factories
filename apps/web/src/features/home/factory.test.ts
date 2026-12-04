import { describe, expect, it } from "vitest";
import type { Factory, Job, Layer, Stage } from "./factory";
import {
  ATTEMPTS,
  arrivalOf,
  CAPACITY,
  CHECKS,
  capacityOf,
  checkDone,
  durationOf,
  INITIAL,
  MOST,
  PROMPTS,
  promptOf,
  SAMPLES,
  segments,
  send,
  status,
  TASKS,
  taskDone,
  tasksOf,
  tick,
  travelOf,
  triaged,
} from "./factory";

const run = (factory: Factory, ticks: number): Factory =>
  Array.from({ length: ticks }).reduce<Factory>((f) => tick(f), factory);

const empty: Factory = { ...INITIAL, jobs: [], quiet: 0 };

/** Every state one request is in, tick by tick, until it leaves. */
const journey = (factory: Factory, id: number): readonly Job[] => {
  const seen: Job[] = [];
  let current = factory;
  for (let count = 0; count < 400; count += 1) {
    const item = current.jobs.find((each) => each.id === id);
    if (item === undefined && seen.length > 0) {
      break;
    }
    if (item !== undefined) {
      seen.push(item);
    }
    current = tick(current);
  }
  return seen;
};

/** The stages of a journey, with repeats in a row collapsed. */
const stages = (jobs: readonly Job[]): readonly Stage[] =>
  jobs
    .map((item) => item.stage)
    .filter((stage, index, all) => stage !== all[index - 1]);

const NONE = { agents: 0, checks: 0, intake: 0, orchestrator: 0, specs: 0 };
const ORDER = ["intake", "specs", "orchestrator", "agents", "checks"];

/** A factory holding one request at intake, with these flaws. */
const withFlaws = (flaws: Partial<Record<Layer, number>>): Factory => ({
  ...empty,
  jobs: [
    {
      caught: false,
      check: 1,
      escalated: undefined,
      failed: NONE,
      flaws: { ...NONE, ...flaws },
      id: 99,
      mine: false,
      previous: undefined,
      slot: 0,
      source: 1,
      stage: "intake",
      task: 1,
      tasks: 3,
      text: "a request",
      ticks: 0,
    },
  ],
});

describe("the hero factory", () => {
  it("gives the same run for the same start", () => {
    expect(run(INITIAL, 160)).toEqual(run(INITIAL, 160));
  });

  it("delivers a request without flaws straight through every layer", () => {
    expect(stages(journey(withFlaws({}), 99))).toEqual([
      "intake",
      "specs",
      "orchestrator",
      "agents",
      "checks",
      "delivered",
    ]);
  });

  it("sends a failed task back to its agent, then delivers it", () => {
    const trip = journey(withFlaws({ checks: 1 }), 99);
    expect(stages(trip)).toEqual([
      "intake",
      "specs",
      "orchestrator",
      "agents",
      "checks",
      "agents",
      "checks",
      "delivered",
    ]);
    expect(trip.some((item) => item.caught)).toBe(true);
    expect(trip.at(-1)?.escalated).toBeUndefined();
  });

  it("lets each layer send work back to the layer before it", () => {
    expect(stages(journey(withFlaws({ specs: 1 }), 99))).toEqual([
      "intake",
      "specs",
      "intake",
      "specs",
      "orchestrator",
      "agents",
      "checks",
      "delivered",
    ]);
    expect(stages(journey(withFlaws({ orchestrator: 1 }), 99))).toEqual([
      "intake",
      "specs",
      "orchestrator",
      "specs",
      "orchestrator",
      "agents",
      "checks",
      "delivered",
    ]);
    expect(stages(journey(withFlaws({ agents: 1 }), 99))).toEqual([
      "intake",
      "specs",
      "orchestrator",
      "agents",
      "orchestrator",
      "agents",
      "checks",
      "delivered",
    ]);
  });

  it("escalates work a layer sends back too often, from any layer", () => {
    // Escalated work goes back to the layer that escalated it.
    const after: Omit<Record<Layer, readonly Stage[]>, "intake"> = {
      agents: ["agents", "orchestrator", "agents", "human", "agents", "checks"],
      checks: ["agents", "checks", "agents", "checks", "human", "checks"],
      orchestrator: [
        "orchestrator",
        "specs",
        "orchestrator",
        "human",
        "orchestrator",
        "agents",
      ],
      specs: ["specs", "intake", "specs", "human", "specs", "orchestrator"],
    };
    for (const [layer, tail] of Object.entries(after)) {
      const trip = journey(withFlaws({ [layer]: ATTEMPTS }), 99);
      const seen = stages(trip);
      expect(seen.join(" ")).toContain(tail.join(" "));
      const human = trip.find((item) => item.stage === "human");
      expect(human?.escalated).toBe(layer);
      expect(human && status(human).tone).toBe("alarm");
      expect(human && segments(human)).toEqual(
        ORDER.map((each, index) => {
          const at = ORDER.indexOf(layer);
          if (index < at) {
            return "passed";
          }
          return each === layer ? "alarm" : "pending";
        })
      );
      expect(seen.at(-1)).toBe("delivered");
    }
  });

  it("lets a sent request fail once, so the reader sees the loop", () => {
    const sent = send(empty, "add a search box to the docs");
    const id = sent.jobs[0]?.id ?? -1;
    const trip = journey(sent, id);
    expect(trip[0]?.mine).toBe(true);
    expect(stages(trip)).toContain("delivered");
    expect(trip.some((item) => item.caught)).toBe(true);
  });

  it("splits requests into one, two or three tasks", () => {
    const counts = Array.from({ length: 60 }, (_, id) => tasksOf(id));
    expect(counts.every((count) => count >= 1 && count <= TASKS)).toBe(true);
    expect(new Set(counts)).toEqual(new Set([1, 2, 3]));
  });

  it("remembers where work came from, so the figure can draw its path", () => {
    const trip = journey(withFlaws({ checks: 1 }), 99);
    const moves = trip
      .filter((item, index) => item.stage !== trip[index - 1]?.stage)
      .map((item) => [item.previous, item.stage, arrivalOf(item)]);
    expect(moves).toEqual([
      [undefined, "intake", "new"],
      ["intake", "specs", "down"],
      ["specs", "orchestrator", "down"],
      ["orchestrator", "agents", "down"],
      ["agents", "checks", "down"],
      ["checks", "agents", "up"],
      ["agents", "checks", "down"],
      ["checks", "delivered", "out"],
    ]);
  });

  it("starts work at intake: it comes in at a source, then is triaged", () => {
    const sent = send(empty, "add a search box to the docs");
    const id = sent.jobs[0]?.id ?? -1;
    const intake = journey(sent, id).filter((item) => item.stage === "intake");
    const texts = intake
      .map((item) => status(item).text)
      .filter((text, index, all) => text !== all[index - 1]);
    expect(texts).toEqual([
      "intake · a colleague brought an idea",
      "intake · an agent triages it",
    ]);
    expect(intake.filter((item) => !triaged(item)).length).toBeGreaterThan(4);
    expect(intake.filter(triaged).length).toBeGreaterThan(4);
  });

  it("gives travel its own ticks before a layer starts work", () => {
    const back = journey(withFlaws({ checks: 1 }), 99).find(
      (item) => item.stage === "agents" && item.previous === "checks"
    );
    expect(back && travelOf(back)).toBeGreaterThan(0);
    expect(back && status(back).text).toBe("agents · agent b tries again");
  });

  it("runs every check on the work side by side", () => {
    const checks = journey(withFlaws({}), 99).filter(
      (item) => item.stage === "checks"
    );
    expect(status(checks[0] as Job).text).toBe(
      "checks · evals, review and policy running"
    );
    const doneAt = CHECKS.map((_, check) =>
      checks.findIndex((item) => checkDone(item, check))
    );
    expect(doneAt.every((when) => when > 0)).toBe(true);
    expect(new Set(doneAt).size).toBe(CHECKS.length);
  });

  it("catches a flaw when its check is done", () => {
    const caught = journey(withFlaws({ checks: 1 }), 99).find(
      (item) => item.caught
    );
    expect(caught?.stage).toBe("checks");
    expect(caught && status(caught).text).toBe(
      "checks · review failed, back to agent b"
    );
  });

  it("ignores a blank request", () => {
    expect(send(empty, "   ")).toBe(empty);
  });

  it("never shows more than its capacity", () => {
    let current = INITIAL;
    for (let count = 0; count < 200; count += 1) {
      current = send(tick(current), `request ${count}`);
      expect(current.jobs.length).toBeLessThanOrEqual(CAPACITY);
    }
  });

  it("offers the reader a different request each time, none a sample", () => {
    expect(new Set(PROMPTS).size).toBe(PROMPTS.length);
    expect(promptOf(1)).not.toBe(promptOf(0));
    expect(promptOf(PROMPTS.length)).toBe(promptOf(0));
    const samples = new Set(SAMPLES.map((sample) => sample.text));
    expect(PROMPTS.filter((text) => samples.has(text))).toEqual([]);
    expect(PROMPTS.every((text) => text.length <= 60)).toBe(true);
  });

  it("holds more requests on a taller screen, within its limits", () => {
    expect(capacityOf(1)).toBe(CAPACITY);
    expect(capacityOf(6.9)).toBe(6);
    expect(capacityOf(40)).toBe(MOST);
  });

  it("fills the room a taller screen gives it, and no more", () => {
    let current = INITIAL;
    let most = 0;
    for (let count = 0; count < 400; count += 1) {
      current = tick(current, MOST);
      most = Math.max(most, current.jobs.length);
    }
    expect(most).toBeGreaterThan(CAPACITY);
    expect(most).toBeLessThanOrEqual(MOST);
  });

  it("drops down to a smaller capacity when the reader sends", () => {
    const full = run(INITIAL, 0);
    let current = full;
    for (let count = 0; count < 400; count += 1) {
      current = tick(current, MOST);
    }
    const sent = send(current, "mine", CAPACITY);
    expect(sent.jobs.length).toBeLessThanOrEqual(CAPACITY);
    expect(sent.jobs.at(-1)?.mine).toBe(true);
  });

  it("keeps each request in its row until it leaves", () => {
    let current = INITIAL;
    for (let count = 0; count < 240; count += 1) {
      const before = new Map(current.jobs.map((item) => [item.id, item.slot]));
      current = tick(count % 29 === 0 ? send(current, `r${count}`) : current);
      const slots = current.jobs.map((item) => item.slot);
      expect(new Set(slots).size).toBe(slots.length);
      expect(slots.every((slot) => slot >= 0 && slot < CAPACITY)).toBe(true);
      const moved = current.jobs.filter(
        (item) => (before.get(item.id) ?? item.slot) !== item.slot
      );
      expect(moved).toEqual([]);
    }
  });

  it("feeds sample requests while nobody types", () => {
    const later = run(empty, 40);
    expect(later.jobs.length).toBeGreaterThan(0);
    expect(later.jobs.every((item) => !item.mine)).toBe(true);
  });

  it("finishes the tasks of a stage one after another", () => {
    const factory = run(withFlaws({}), 1);
    const agents = journey(factory, 99).filter(
      (item) => item.stage === "agents"
    );
    const doneAt = [0, 1, 2].map((task) =>
      agents.findIndex((item) => taskDone(item, task))
    );
    expect(doneAt.every((at) => at > 0)).toBe(true);
    expect(new Set(doneAt).size).toBe(3);
  });

  it("gives requests their own pace", () => {
    const one = { ...withFlaws({}).jobs[0], id: 5 } as Job;
    const other = { ...one, id: 6 };
    expect(durationOf(one)).not.toBe(durationOf(other));
  });

  it("draws one progress segment per layer", () => {
    for (const item of run(INITIAL, 28).jobs) {
      expect(segments(item)).toHaveLength(5);
    }
    const [first] = send(empty, "a").jobs;
    expect(first && segments(first)).toEqual([
      "busy",
      "pending",
      "pending",
      "pending",
      "pending",
    ]);
  });
});
