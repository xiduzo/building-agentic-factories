import { scene } from "@factories/scene/build";
import {
  gate,
  human,
  link,
  packet,
  queue,
  repository,
  sandbox,
  station,
} from "@factories/scene/kit";
import { defineLesson } from "../../src/define-lesson.ts";
import { fact } from "../../src/facts.ts";

export default defineLesson({
  difficulty: "advanced",
  id: "a-background-agent-platform",
  metrics: [
    { id: "start", label: "Minutes until an agent starts" },
    { id: "rounds", label: "Full check rounds per change" },
    { id: "merge", label: "Hours waiting to merge" },
    { id: "reads", label: "Who merges" },
  ],
  minutes: 10,
  module: "10-whole-factories",
  reviewedAt: "2026-12-04",
  steps: [
    {
      body: [
        "Now design for a company with hundreds of engineers. Each person can send a task from chat, a ticket or a schedule. An agent works on the task unattended and returns a pull request with evidence. A person merges.",
        "The published platforms of this kind have that shape. The numbers differ from the small team. There are hundreds of tasks each day and a very large set of tests. Each change must join one main line.",
      ],
      callout:
        "The brief is the same as for the small team. At this volume the design is about queues.",
      changed: [],
      chapter: "setup",
      id: "the-brief-and-the-numbers",
      label: "The brief and the numbers",
      metrics: { merge: "—", reads: "a person", rounds: "—", start: "—" },
      scene: scene(
        queue("tasks", {
          at: [0, 1],
          highlight: true,
          label: "Tasks",
          level: 0.6,
        }),
        sandbox("box", { at: [1, 1], label: "Sandbox", note: "agent inside" }),
        gate("checks", { at: [3, 1], label: "Checks" }),
        human("reviewer", { at: [4, 0], label: "Reviewer" }),
        repository("main", { at: [5, 1], label: "Main line" }),
        link("task", "tasks", "box"),
        link("gap", "box", "checks", { dashed: true, label: "?" }),
        link("toreview", "checks", "reviewer", { label: "evidence" }),
        link("gapmerge", "reviewer", "main", { dashed: true, label: "?" })
      ),
    },
    {
      body: [
        {
          at: "box",
          text: "For each task, build a fresh sandbox: a closed machine with a copy of the repository and its tools. Run the agent loop inside. Push the change and run each automatic check. Repeat until all checks pass.",
        },
        {
          at: "mq",
          text: "Then a person reviews, and the merge queue lands the change on the main line.",
        },
        "Work waits in three places: before the sandboxes, before the checks and before the merge.",
      ],
      callout: "Draw each place where work waits. One of them will fill first.",
      changed: [
        "A check queue stands before the checks",
        "A merge queue stands before the main line",
      ],
      chapter: "technique",
      id: "the-first-draft",
      label: "The simplest first draft",
      metrics: { merge: 1, reads: "a person", rounds: 5, start: 15 },
      scene: scene(
        queue("tasks", { at: [0, 1], label: "Tasks", level: 0.3 }),
        sandbox("box", { at: [1, 1], label: "Sandbox", note: "built fresh" }),
        queue("ciq", { at: [2, 1], label: "Check queue", level: 0.2 }),
        gate("checks", { at: [3, 1], label: "Checks" }),
        human("reviewer", { at: [4, 0], label: "Reviewer" }),
        queue("mq", { at: [4, 1], label: "Merge queue", level: 0.2 }),
        repository("main", { at: [5, 1], label: "Main line" }),
        link("task", "tasks", "box"),
        link("push", "box", "ciq", { label: "push" }),
        link("run", "ciq", "checks"),
        link("toreview", "checks", "reviewer", { label: "evidence" }),
        link("approve", "reviewer", "mq", { label: "approves" }),
        link("land", "mq", "main", { label: "lands" }),
        packet("change", "push", { label: "a change" })
      ),
    },
    {
      body: [
        {
          at: "box",
          text: "To build a sandbox from nothing takes many minutes: copy a large repository, install the tools, fill the caches. One task can wait that long. Hundreds of tasks at the same time cannot.",
        },
        {
          at: "tasks",
          text: "Tasks collect before an agent starts. People who wait a quarter of an hour for a start send no more tasks.",
        },
      ],
      callout: "A slow start is a queue before the whole factory.",
      changed: ["Tasks collect before the sandboxes"],
      chapter: "problem",
      id: "sandboxes-break-first",
      label: "The closed machines break first",
      metrics: { merge: 1, reads: "a person", rounds: 5, start: 40 },
      scene: scene(
        queue("tasks", {
          at: [0, 1],
          highlight: true,
          label: "Tasks",
          level: 1,
          tone: "red",
        }),
        sandbox("box", {
          at: [1, 1],
          highlight: true,
          label: "Sandbox",
          note: "still building",
          tone: "red",
        }),
        queue("ciq", { at: [2, 1], label: "Check queue", level: 0.1 }),
        gate("checks", { at: [3, 1], label: "Checks" }),
        human("reviewer", { at: [4, 0], label: "Reviewer" }),
        queue("mq", { at: [4, 1], label: "Merge queue", level: 0.1 }),
        repository("main", { at: [5, 1], label: "Main line" }),
        link("task", "tasks", "box", { highlight: true }),
        link("push", "box", "ciq", { label: "push" }),
        link("run", "ciq", "checks"),
        link("toreview", "checks", "reviewer", { label: "evidence" }),
        link("approve", "reviewer", "mq", { label: "approves" }),
        link("land", "mq", "main", { label: "lands" }),
        packet("stuck", "task", { at: 0.2, label: "waiting", tone: "red" })
      ),
    },
    {
      body: [
        {
          at: "pool",
          text: `Prepare the machines before the tasks arrive. A warm pool holds sandboxes with the repository copied and the caches filled. A task takes one and starts immediately. One published platform aims to have a machine ready within ${fact("m10.sandbox-ready")}.`,
        },
        {
          at: "box",
          text: "A task uses a sandbox one time, and then the platform discards it. The sandbox cannot reach production or real customer data. Thus the agent inside can work without approval prompts.",
        },
      ],
      callout:
        "Prepare before the task what each task needs. Keep each sandbox disposable and without access to production.",
      changed: ["A warm pool gives ready sandboxes", "Tasks start immediately"],
      chapter: "solution",
      id: "a-warm-pool",
      label: "A warm pool",
      lever: {
        goal: {
          found:
            "The pool must be as large as the largest group of tasks. A smaller pool makes tasks wait for a build. A larger pool holds sandboxes that wait for a task.",
          reading: "no task waits, no sandbox is idle",
        },
        kind: "dial",
        min: 2,
        outcome: "Result",
        prompt: "The warm pool holds {{value}} ready sandboxes.",
        readings: [
          "three tasks wait for a build",
          "two tasks wait for a build",
          "one task waits for a build",
          "no task waits, no sandbox is idle",
          "no task waits, one sandbox is idle",
          "no task waits, two sandboxes are idle",
          "no task waits, three sandboxes are idle",
        ],
        start: 2,
        task: "The numbers are an example. Five tasks arrive at the same time. Find the pool size where no task waits and no sandbox is idle.",
      },
      metrics: { merge: 1, reads: "a person", rounds: 5, start: 0.2 },
      predict: {
        answer:
          "Build the sandboxes before the tasks need them. Keep a pool of ready sandboxes, give one to each task, and discard it after use.",
        options: [
          "Let the agents share one sandbox",
          "Build sandboxes before the tasks arrive",
          "Run the agents without a sandbox",
        ],
        question:
          "Each sandbox takes many minutes to build, and tasks arrive all day. How do you make the start fast, while each agent still gets its own machine?",
        right: 1,
      },
      scene: scene(
        queue("tasks", { at: [0, 1], label: "Tasks", level: 0.1 }),
        queue("pool", {
          at: [1, 2],
          highlight: true,
          label: "Warm pool",
          level: 0.7,
          tone: "green",
        }),
        sandbox("box", { at: [1, 1], label: "Sandbox", note: "ready" }),
        queue("ciq", { at: [2, 1], label: "Check queue", level: 0.3 }),
        gate("checks", { at: [3, 1], label: "Checks" }),
        human("reviewer", { at: [4, 0], label: "Reviewer" }),
        queue("mq", { at: [4, 1], label: "Merge queue", level: 0.2 }),
        repository("main", { at: [5, 1], label: "Main line" }),
        link("task", "tasks", "box"),
        link("handout", "pool", "box", { highlight: true, label: "hands out" }),
        link("push", "box", "ciq", { label: "push" }),
        link("run", "ciq", "checks"),
        link("toreview", "checks", "reviewer", { label: "evidence" }),
        link("approve", "reviewer", "mq", { label: "approves" }),
        link("land", "mq", "main", { label: "lands" }),
        packet("ready", "handout", { label: "ready", tone: "green" })
      ),
    },
    {
      body: [
        {
          at: "box",
          text: "Agents now start immediately, so more changes reach the checks. Each agent pushes, waits for the full set of tests, reads the failures and pushes again.",
        },
        {
          at: "ciq",
          text: "A full round costs machine time and model tokens. People use the same check capacity, so the check queue grows for everybody.",
        },
        {
          at: "checks",
          text: "The agents use the most expensive check as their first feedback.",
        },
      ],
      callout:
        "When the start becomes fast, the queue moves to the next shared resource.",
      changed: ["The check queue is full", "Each change takes many rounds"],
      chapter: "problem",
      id: "the-checks-break-next",
      label: "Then the automatic checks",
      metrics: { merge: 1, reads: "a person", rounds: 6, start: 0.2 },
      predict: {
        answer:
          "The check queue. More changes reach the checks, and each change takes many full rounds. People use the same check capacity.",
        options: ["The task queue, again", "The check queue", "The warm pool"],
        question:
          "Agents now start immediately. Each agent pushes its change, waits for the full set of tests and pushes again. Which place fills next?",
        right: 1,
      },
      scene: scene(
        queue("tasks", { at: [0, 1], label: "Tasks", level: 0.1 }),
        queue("pool", {
          at: [1, 2],
          label: "Warm pool",
          level: 0.7,
          tone: "green",
        }),
        sandbox("box", { at: [1, 1], label: "Sandbox" }),
        queue("ciq", {
          at: [2, 1],
          highlight: true,
          label: "Check queue",
          level: 1,
          tone: "red",
        }),
        gate("checks", {
          at: [3, 1],
          label: "Checks",
          note: "round after round",
          tone: "red",
        }),
        human("reviewer", { at: [4, 0], label: "Reviewer" }),
        queue("mq", { at: [4, 1], label: "Merge queue", level: 0.2 }),
        repository("main", { at: [5, 1], label: "Main line" }),
        link("task", "tasks", "box"),
        link("handout", "pool", "box", { label: "hands out" }),
        link("push", "box", "ciq", { highlight: true, label: "push again" }),
        link("run", "ciq", "checks"),
        link("toreview", "checks", "reviewer", { label: "evidence" }),
        link("approve", "reviewer", "mq", { label: "approves" }),
        link("land", "mq", "main", { label: "lands" }),
        packet("again", "push", { label: "untested", tone: "red" })
      ),
    },
    {
      body: [
        {
          at: "local",
          text: "Add fixed steps, as on the factory line. A station runs the fast checks in the sandbox, and the agent loops there until they pass. Only then the change goes to the full set.",
        },
        {
          at: "checks",
          text: `Cap the full rounds. One published platform allows ${fact("m10.check-rounds-cap")}. After the last round the change goes to a person, finished or not. Its builders judge that more rounds give little for their cost.`,
        },
      ],
      callout:
        "Give fast feedback early, and put a hard limit on the expensive loop.",
      changed: [
        "A station runs fast checks in the sandbox",
        "A cap limits the full rounds",
      ],
      chapter: "solution",
      id: "cheap-checks-first",
      label: "Cheap checks first, and a cap",
      lever: {
        goal: {
          found:
            "The fast checks give the first feedback in the sandbox. The cap puts a hard limit on the expensive loop. The design uses both.",
          reading: "few full rounds, and a hard limit",
        },
        kind: "switches",
        otherwise: "many full rounds, and no limit",
        outcome: "Full rounds",
        prompt: "The platform has",
        rules: [
          { on: [0, 1], reading: "few full rounds, and a hard limit" },
          { on: [0], reading: "fewer full rounds, but no limit" },
          {
            on: [1],
            reading: "a limit, but full rounds still give the first feedback",
          },
        ],
        switches: [
          { label: "Fast checks first", on: false },
          { label: "A cap on full rounds", on: false },
        ],
        task: "Set each switch alone, then both. Find what each switch does to the expensive loop.",
      },
      metrics: { merge: 2, reads: "a person", rounds: 2, start: 0.2 },
      scene: scene(
        queue("tasks", { at: [0, 1], label: "Tasks", level: 0.1 }),
        queue("pool", {
          at: [1, 2],
          label: "Warm pool",
          level: 0.7,
          tone: "green",
        }),
        sandbox("box", { at: [1, 1], label: "Sandbox" }),
        station("local", {
          at: [2, 0],
          highlight: true,
          label: "Fast checks",
          tone: "green",
        }),
        queue("ciq", { at: [2, 1], label: "Check queue", level: 0.3 }),
        gate("checks", { at: [3, 1], label: "Checks", note: "capped" }),
        human("reviewer", { at: [4, 0], label: "Reviewer" }),
        queue("mq", { at: [4, 1], label: "Merge queue", level: 0.4 }),
        repository("main", { at: [5, 1], label: "Main line" }),
        link("task", "tasks", "box"),
        link("handout", "pool", "box", { label: "hands out" }),
        link("fast", "box", "local", { highlight: true, label: "loops here" }),
        link("full", "local", "ciq", { label: "then push" }),
        link("run", "ciq", "checks"),
        link("toreview", "checks", "reviewer", { label: "evidence" }),
        link("approve", "reviewer", "mq", { label: "approves" }),
        link("land", "mq", "main", { label: "lands" }),
        packet("clean", "full", { label: "passes fast checks", tone: "green" })
      ),
    },
    {
      body: [
        {
          at: "mq",
          text: "More changes now pass, and each must join one main line. A merge queue tests each change on top of the changes before it. If one test run takes half an hour, the queue lands a fixed number each day.",
        },
        "Fixes exist. Test changes in batches. Let the agent keep its own change current and try again the checks that fail at random.",
        "No published account measures a merge queue under agent load. The reasoning here is arithmetic.",
      ],
      callout:
        "A queue lands what its slowest step allows. More agents increase the arrivals, not the capacity.",
      changed: ["The merge queue is full"],
      chapter: "problem",
      id: "the-merge-queue-breaks-last",
      label: "Last, the merge queue",
      lever: {
        goal: {
          found:
            "The queue lands two changes each hour, whatever arrives. Each additional change adds half an hour to the wait of the last one.",
          reading: 4,
        },
        kind: "dial",
        min: 1,
        outcome: "The last change lands after",
        prompt: "In one hour, {{value}} changes arrive.",
        readings: [0.5, 1, 1.5, 2, 2.5, 3, 3.5, 4],
        start: 2,
        task: "The numbers are an example. One test run takes half an hour, and the queue tests one change at a time. Send as many changes as you can. Look at the wait.",
        unit: "hours",
      },
      metrics: { merge: 9, reads: "a person", rounds: 2, start: 0.2 },
      scene: scene(
        queue("tasks", { at: [0, 1], label: "Tasks", level: 0.1 }),
        queue("pool", {
          at: [1, 2],
          label: "Warm pool",
          level: 0.7,
          tone: "green",
        }),
        sandbox("box", { at: [1, 1], label: "Sandbox" }),
        station("local", { at: [2, 0], label: "Fast checks", tone: "green" }),
        queue("ciq", { at: [2, 1], label: "Check queue", level: 0.3 }),
        gate("checks", { at: [3, 1], label: "Checks" }),
        human("reviewer", { at: [4, 0], label: "Reviewer" }),
        queue("mq", {
          at: [4, 1],
          highlight: true,
          label: "Merge queue",
          level: 1,
          tone: "red",
        }),
        repository("main", { at: [5, 1], label: "Main line" }),
        link("task", "tasks", "box"),
        link("handout", "pool", "box", { label: "hands out" }),
        link("fast", "box", "local", { label: "loops here" }),
        link("full", "local", "ciq", { label: "then push" }),
        link("run", "ciq", "checks"),
        link("toreview", "checks", "reviewer", { label: "evidence" }),
        link("approve", "reviewer", "mq", { label: "approves" }),
        link("land", "mq", "main", { highlight: true, label: "one by one" }),
        packet("slow", "land", { label: "waiting", tone: "red" })
      ),
    },
    {
      body: [
        {
          at: "pool",
          text: "Each fix has a price. You pay for the machines in the warm pool while they wait. The cap sends unfinished work to people. Batches make it harder to find the change that broke the line.",
        },
        {
          at: "reviewer",
          text: "The platform is a product with its own team. And all of it still ends at a person who merges, so review stays the last limit.",
        },
        "Be careful with published shares of agent-written changes. Companies count different things, and each company counts its own.",
      ],
      callout:
        "At scale you operate queues. The bottleneck moves each time you fix one.",
      changed: [
        "The merge queue lands batches",
        "Work now waits for the reviewer",
      ],
      chapter: "trade-off",
      id: "operating-the-platform",
      label: "Operating the platform",
      metrics: { merge: 3, reads: "a person", rounds: 2, start: 0.2 },
      predict: {
        answer:
          "At the reviewer. All of the work still ends at a person who merges, so review stays the last limit.",
        options: [
          "Nowhere: all queues are empty",
          "At the reviewer",
          "At the warm pool",
        ],
        question:
          "You fixed the start, the checks and the merge queue. A person still approves each change. Where does work wait now?",
        right: 1,
      },
      scene: scene(
        queue("tasks", { at: [0, 1], label: "Tasks", level: 0.1 }),
        queue("pool", {
          at: [1, 2],
          label: "Warm pool",
          level: 0.7,
          note: "paid while idle",
          tone: "amber",
        }),
        sandbox("box", { at: [1, 1], label: "Sandbox" }),
        station("local", { at: [2, 0], label: "Fast checks", tone: "green" }),
        queue("ciq", { at: [2, 1], label: "Check queue", level: 0.3 }),
        gate("checks", { at: [3, 1], label: "Checks", note: "capped" }),
        human("reviewer", {
          at: [4, 0],
          highlight: true,
          label: "Reviewer",
          note: "the last limit",
        }),
        queue("mq", { at: [4, 1], label: "Merge queue", level: 0.4 }),
        repository("main", { at: [5, 1], label: "Main line" }),
        link("task", "tasks", "box"),
        link("handout", "pool", "box", { label: "hands out" }),
        link("fast", "box", "local", { label: "loops here" }),
        link("full", "local", "ciq", { label: "then push" }),
        link("run", "ciq", "checks"),
        link("toreview", "checks", "reviewer", {
          highlight: true,
          label: "evidence",
        }),
        link("approve", "reviewer", "mq", { label: "approves" }),
        link("land", "mq", "main", { label: "in batches" }),
        packet("unfinished", "toreview", { label: "unfinished", tone: "amber" })
      ),
    },
    {
      body: [
        "Where does the agent work? In a disposable sandbox from a warm pool, with no access to production. Starts must be fast and mistakes must stay inside.",
        "How does it get feedback? Fast checks in the sandbox first, then a capped number of full rounds. All users share the check capacity.",
        "Who merges? A person, with evidence, through a merge queue. One main line limits how much can land.",
      ],
      callout:
        "Next: remove the person. Design a dark factory, then see what happens to it during months.",
      changed: [],
      chapter: "recap",
      id: "recap",
      label: "What to keep",
      metrics: { merge: 3, reads: "a person", rounds: 2, start: 0.2 },
      scene: scene(
        queue("tasks", { at: [0, 1], label: "Tasks", level: 0.1 }),
        queue("pool", {
          at: [1, 2],
          label: "Warm pool",
          level: 0.7,
          tone: "green",
        }),
        sandbox("box", { at: [1, 1], label: "Sandbox" }),
        station("local", { at: [2, 0], label: "Fast checks", tone: "green" }),
        queue("ciq", { at: [2, 1], label: "Check queue", level: 0.3 }),
        gate("checks", { at: [3, 1], label: "Checks" }),
        human("reviewer", { at: [4, 0], label: "Reviewer" }),
        queue("mq", { at: [4, 1], label: "Merge queue", level: 0.4 }),
        repository("main", { at: [5, 1], label: "Main line" }),
        link("task", "tasks", "box"),
        link("handout", "pool", "box", { label: "hands out" }),
        link("fast", "box", "local", { label: "loops here" }),
        link("full", "local", "ciq", { label: "then push" }),
        link("run", "ciq", "checks"),
        link("toreview", "checks", "reviewer", { label: "evidence" }),
        link("approve", "reviewer", "mq", { label: "approves" }),
        link("land", "mq", "main", { label: "lands" })
      ),
    },
  ],
  subtitle:
    "A capstone at company scale: the sandboxes, the checks and the merge queue break in turn",
  title: "Design a background-agent platform",
  volatility: "fast",
});
