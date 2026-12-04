import { scene } from "@factories/scene/build";
import {
  agent,
  gate,
  human,
  link,
  packet,
  queue,
  repository,
  station,
} from "@factories/scene/kit";
import { defineLesson } from "../../src/define-lesson.ts";
import { fact } from "../../src/facts.ts";

export default defineLesson({
  difficulty: "advanced",
  id: "evals-for-your-factory",
  metrics: [
    { id: "published", label: "Public score of the new model" },
    { id: "own", label: "Your tasks passed in one try" },
    { id: "chain", label: "Three steps in a row succeed" },
    { id: "trust", label: "You can trust the number" },
  ],
  minutes: 9,
  module: "09-trust-at-volume",
  reviewedAt: "2026-12-04",
  steps: [
    {
      body: [
        "A new model comes out. You want to know if your factory becomes better when you change to it.",
        {
          at: "board",
          text: "You look at a public benchmark. A benchmark is a fixed set of tasks that many models tried, with a score for each model. The new model scores higher than your model. So you plan to change.",
        },
      ],
      callout:
        "A benchmark is a public set of tasks. Its score is a claim about those tasks.",
      changed: [],
      chapter: "setup",
      id: "a-higher-public-score",
      label: "A higher public score",
      metrics: {
        chain: "—",
        own: "—",
        published: "high",
        trust: "you assume so",
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        station("board", {
          at: [1, 0],
          highlight: true,
          label: "Public scores",
          note: "new model wins",
        }),
        agent("factory", { at: [2, 1], label: "Your factory" }),
        repository("record", {
          at: [3, 2],
          block: "ledger",
          label: "Transcripts",
        }),
        link("published", "board", "you", { label: "scores" }),
        link("change", "you", "factory", { dashed: true, label: "switch?" }),
        link("log", "factory", "record", { label: "writes" })
      ),
    },
    {
      body: [
        {
          at: "board",
          text: `Public scores were not reliable. A model maker examined the problems of a known coding benchmark that its model failed again and again. In ${fact("m09.flawed-benchmark-tests")} of them, the tests reject correct work. Models could also repeat the reference answers from memory.`,
        },
        `The maker stopped reporting that score and recommended a newer benchmark. Months later it judged ${fact("m09.broken-benchmark-tasks")} of the newer tasks broken, and it withdrew its recommendation.`,
      ],
      callout:
        "A public score can be wrong in two ways: the tasks are faulty, or the model saw the answers.",
      changed: ["The public scores are in doubt"],
      chapter: "problem",
      id: "public-scores-did-not-hold",
      label: "The public scores did not hold",
      metrics: { chain: "—", own: "—", published: "in doubt", trust: "no" },
      predict: {
        answer:
          "The tests of the tasks can be wrong. The maker found many tests that reject correct work.",
        options: [
          "Nothing: a failed task shows a weak model",
          "The tests of the tasks can be wrong",
          "The model can be too new for the tasks",
        ],
        question:
          "A model fails the same problems of a known coding benchmark again and again. Its maker examines those problems. What can be wrong, other than the model?",
        right: 1,
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        station("board", {
          at: [1, 0],
          highlight: true,
          label: "Public scores",
          note: "faulty tasks",
          tone: "red",
        }),
        agent("factory", { at: [2, 1], label: "Your factory" }),
        repository("record", {
          at: [3, 2],
          block: "ledger",
          label: "Transcripts",
        }),
        link("published", "board", "you", {
          dashed: true,
          highlight: true,
          label: "scores",
        }),
        link("change", "you", "factory", { dashed: true, label: "switch?" }),
        link("log", "factory", "record", { label: "writes" })
      ),
    },
    {
      body: [
        {
          at: "board",
          text: "A sound benchmark still answers a different question from yours. It measures some model, in the harness of a different team, on the tasks of a different team.",
        },
        {
          at: "factory",
          text: "Your factory is a model together with your harness, your instruction files, your skills and your tickets. You saw before that the same model behaves differently in a different harness.",
        },
      ],
      callout:
        "You never run a model alone. The harness and the tasks are part of each score.",
      changed: ["Nothing new in the drawing: the scores are about other work"],
      chapter: "insight",
      id: "their-tasks-not-yours",
      label: "Their tasks, not yours",
      lever: {
        goal: {
          found:
            "A score is about your factory only when the model, the harness and the tasks are yours. So measure the full factory, on your own work.",
          reading: "your factory",
        },
        kind: "switches",
        otherwise: "other work",
        outcome: "The score is about",
        prompt: "The same as in your factory",
        rules: [{ on: [0, 1, 2], reading: "your factory" }],
        switches: [
          { label: "The model", on: true },
          { label: "The harness", on: false },
          { label: "The tasks", on: false },
        ],
        task: "A score comes from a model, a harness and tasks. Set which of them are yours. Find when the score is about your factory.",
      },
      metrics: { chain: "—", own: "—", published: "in doubt", trust: "no" },
      scene: scene(
        human("you", { at: [0, 1] }),
        station("board", {
          at: [1, 0],
          label: "Public scores",
          note: "other work",
        }),
        agent("factory", {
          at: [2, 1],
          highlight: true,
          label: "Your factory",
          note: "model and harness",
        }),
        repository("record", {
          at: [3, 2],
          block: "ledger",
          label: "Transcripts",
        }),
        link("published", "board", "you", { dashed: true, label: "scores" }),
        link("change", "you", "factory", { dashed: true, label: "switch?" }),
        link("log", "factory", "record", { label: "writes" })
      ),
    },
    {
      body: [
        {
          at: "tasks",
          text: `Build your own eval: a set of tasks with a check for each task. One published guide says that ${fact("m09.eval-starting-size")} simple tasks are sufficient to start. Take the tasks from your real failures: bugs that customers found and tickets that the line did wrong.`,
        },
        {
          at: "grader",
          text: "Each task gets a grader. The grader checks the outcome and ignores the path. Example: does the moved booking exist in the database? Each try starts in a clean environment, and each task runs several times.",
        },
      ],
      callout:
        "An eval is a small set of your own tasks with a check for each task. You run it the same way each time.",
      changed: [
        "A set of your own tasks",
        "A grader checks each outcome",
        "The score comes from your factory",
      ],
      chapter: "technique",
      id: "tasks-from-your-failures",
      label: "Tasks from your own failures",
      metrics: {
        chain: "—",
        own: "four in ten",
        published: "in doubt",
        trust: "not yet",
      },
      predict: {
        answer:
          "From your own failures: bugs that customers found, tickets that the line did wrong, and the checks that you do by hand before a release. They are your type of work, and no model saw them.",
        options: [
          "From a newer public benchmark",
          "From your own failures",
          "From tasks that the model writes",
        ],
        question:
          "You need tasks that show if your factory became better. Where do you find tasks that fit your work and that no model saw before?",
        right: 1,
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        station("board", { at: [1, 0], label: "Public scores" }),
        queue("tasks", {
          at: [1, 1],
          highlight: true,
          label: "Your tasks",
          level: 0.4,
          note: "from failures",
          tone: "green",
        }),
        agent("factory", { at: [2, 1], label: "Your factory" }),
        gate("grader", { at: [3, 1], highlight: true, label: "Grader" }),
        repository("record", {
          at: [3, 2],
          block: "ledger",
          label: "Transcripts",
        }),
        link("published", "board", "you", { dashed: true, label: "scores" }),
        link("give", "tasks", "factory", { label: "task" }),
        link("result", "factory", "grader", { label: "outcome" }),
        link("log", "factory", "record", { label: "writes" }),
        link("score", "grader", "you", { label: "score" }),
        packet("task", "give", { label: "task" })
      ),
    },
    {
      body: [
        {
          at: "record",
          text: "The first run scores low. Before you believe the score, read the transcripts. A transcript is the full record of one try: each model call, each tool call and each result.",
        },
        {
          at: "grader",
          text: "You find that half of the failures are correct work. The grader wanted a price in one exact format, and the factory wrote the same price with one more decimal. You correct the grader, and the score rises.",
        },
      ],
      callout:
        "Do not trust a score until someone reads the transcripts behind it.",
      changed: [
        "You read the transcripts",
        "The grader was wrong, and you correct it",
      ],
      chapter: "solution",
      id: "read-the-transcripts",
      label: "Read the transcripts",
      metrics: {
        chain: "—",
        own: "three in four",
        published: "in doubt",
        trust: "more",
      },
      predict: {
        answer:
          "The grader can be wrong. The tests of the public benchmark rejected correct work, and your grader can do the same. So read the record of each try.",
        options: [
          "Nothing: the factory is weak",
          "The grader can be wrong",
          "The tasks are too few",
        ],
        question:
          "The first run of your eval passes four tasks in ten. You wrote the graders this week. What do you examine before you believe the score?",
        right: 1,
      },
      scene: scene(
        human("you", { at: [0, 1], highlight: true, note: "reads" }),
        station("board", { at: [1, 0], label: "Public scores" }),
        queue("tasks", { at: [1, 1], label: "Your tasks", level: 0.4 }),
        agent("factory", { at: [2, 1], label: "Your factory" }),
        gate("grader", {
          at: [3, 1],
          highlight: true,
          label: "Grader",
          note: "fixed",
          tone: "green",
        }),
        repository("record", {
          at: [3, 2],
          block: "ledger",
          highlight: true,
          label: "Transcripts",
        }),
        link("published", "board", "you", { dashed: true, label: "scores" }),
        link("give", "tasks", "factory", { label: "task" }),
        link("result", "factory", "grader", { label: "outcome" }),
        link("log", "factory", "record", { label: "writes" }),
        link("read", "record", "you", { highlight: true, label: "read" }),
        link("score", "grader", "you", { label: "score" })
      ),
    },
    {
      body: [
        "Your factory now passes a task three times in four. That sounds good.",
        {
          at: "factory",
          text: "But a ticket goes through three agent steps in a row: plan, build and review. Each step must succeed.",
        },
      ],
      callout:
        "Success in several steps in a row multiplies down. Measure the full chain and also each step.",
      changed: [
        "The factory runs three steps in a row",
        "The share of tasks that pass each step drops",
      ],
      chapter: "insight",
      id: "in-a-row-multiplies-down",
      label: "Steps in a row multiply down",
      lever: {
        goal: {
          found:
            "Three in four, three times in a row, gives about four in ten. More than half of the tickets fail somewhere in the line when nobody helps.",
          reading: 42,
        },
        kind: "dial",
        min: 1,
        outcome: "Tickets that pass each step",
        prompt: "A ticket goes through {{value}} agent steps in a row.",
        readings: [75, 56, 42, 32, 24],
        start: 1,
        task: "The numbers are an example: each step succeeds three times in four. Find how many tickets pass your line of three steps. Then try a longer line.",
        unit: "of a hundred",
      },
      metrics: {
        chain: "four in ten",
        own: "three in four",
        published: "in doubt",
        trust: "more",
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        station("board", { at: [1, 0], label: "Public scores" }),
        queue("tasks", { at: [1, 1], label: "Your tasks", level: 0.4 }),
        agent("factory", {
          at: [2, 1],
          highlight: true,
          label: "Your factory",
          note: "three steps in a row",
          tone: "red",
        }),
        gate("grader", { at: [3, 1], label: "Grader" }),
        repository("record", {
          at: [3, 2],
          block: "ledger",
          label: "Transcripts",
        }),
        link("published", "board", "you", { dashed: true, label: "scores" }),
        link("give", "tasks", "factory", { label: "task" }),
        link("result", "factory", "grader", {
          highlight: true,
          label: "outcome",
        }),
        link("log", "factory", "record", { label: "writes" }),
        link("read", "record", "you", { label: "read" }),
        link("score", "grader", "you", { label: "score" }),
        packet("few", "result", { label: "four in ten", tone: "red" })
      ),
    },
    {
      body: [
        {
          at: "tasks",
          text: "An eval needs upkeep. Each run costs tokens and time. A small set gives a noisy score. Tasks that pass each time tell you nothing new.",
        },
        "If you tune the factory to these tasks only, you repeat the mistake of the public benchmarks in your own factory.",
        "This method comes from the published practice of a model maker. Nobody compared it with a different method.",
      ],
      callout:
        "An eval ages as a benchmark does. Add new failures to it, and continue to read transcripts.",
      changed: [
        "Each task passes, so the set tells nothing new",
        "You add new failures to it",
      ],
      chapter: "trade-off",
      id: "an-eval-needs-upkeep",
      label: "An eval needs upkeep",
      lever: {
        goal: {
          found:
            "A model that grades can be wrong, as a grader with a wrong format was. Compare its verdicts with the verdicts of a person.",
          reading: "compare its verdicts with those of a person",
        },
        kind: "choice",
        options: [
          {
            label: "All tasks pass each time",
            reading: "keep them as a regression check, and add harder tasks",
            spot: ["tasks"],
          },
          {
            label: "One run of a small set",
            reading: "one run proves little, so run the set again",
            spot: ["tasks"],
          },
          {
            label: "A model does the grading",
            reading: "compare its verdicts with those of a person",
            spot: ["grader"],
          },
        ],
        outcome: "What to do",
        prompt: "The problem with the eval",
        task: "Pick each problem. Find the problem for which you need the verdict of a person.",
      },
      metrics: {
        chain: "four in ten",
        own: "all, always",
        published: "in doubt",
        trust: "less again",
      },
      scene: scene(
        human("you", { at: [0, 1], note: "adds failures" }),
        station("board", { at: [1, 0], label: "Public scores" }),
        queue("tasks", {
          at: [1, 1],
          highlight: true,
          label: "Your tasks",
          level: 0.4,
          note: "too easy now",
          tone: "amber",
        }),
        agent("factory", { at: [2, 1], label: "Your factory" }),
        gate("grader", { at: [3, 1], label: "Grader" }),
        repository("record", {
          at: [3, 2],
          block: "ledger",
          label: "Transcripts",
        }),
        link("published", "board", "you", { dashed: true, label: "scores" }),
        link("add", "you", "tasks", { highlight: true, label: "new failures" }),
        link("give", "tasks", "factory", { label: "task" }),
        link("result", "factory", "grader", { label: "outcome" }),
        link("log", "factory", "record", { label: "writes" }),
        link("read", "record", "you", { label: "read" }),
        link("score", "grader", "you", { label: "score" })
      ),
    },
    {
      body: [
        "A public benchmark measures the tasks of other people, and several benchmarks were faulty. Use a public score as a hint.",
        "Build a small eval from your own failures. Check outcomes, start each try clean, run each task several times, and read the transcripts before you trust the score.",
        "Measure the chain. Good steps in a row still multiply down to a weak line.",
      ],
      callout:
        "Next: credentials and blast radius. An agent finds a key that nobody intended to give it.",
      changed: [],
      chapter: "recap",
      id: "recap",
      label: "What to keep",
      metrics: {
        chain: "four in ten",
        own: "three in four",
        published: "a hint",
        trust: "after reading",
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        station("board", { at: [1, 0], label: "Public scores" }),
        queue("tasks", { at: [1, 1], label: "Your tasks", level: 0.4 }),
        agent("factory", { at: [2, 1], label: "Your factory" }),
        gate("grader", { at: [3, 1], label: "Grader" }),
        repository("record", {
          at: [3, 2],
          block: "ledger",
          label: "Transcripts",
        }),
        link("published", "board", "you", { dashed: true, label: "scores" }),
        link("add", "you", "tasks", { label: "new failures" }),
        link("give", "tasks", "factory", { label: "task" }),
        link("result", "factory", "grader", { label: "outcome" }),
        link("log", "factory", "record", { label: "writes" }),
        link("read", "record", "you", { label: "read" }),
        link("score", "grader", "you", { label: "score" })
      ),
    },
  ],
  subtitle:
    "Why public scores mislead, and how a small set of your own failures tells you more",
  title: "Evals for your own factory",
  volatility: "fast",
});
