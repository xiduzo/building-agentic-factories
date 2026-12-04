import { scene } from "@factories/scene/build";
import {
  app,
  gate,
  human,
  instructions,
  link,
  model,
  packet,
  queue,
  sandbox,
  station,
} from "@factories/scene/kit";
import { defineLesson } from "../../src/define-lesson.ts";
import { fact } from "../../src/facts.ts";

export default defineLesson({
  difficulty: "intermediate",
  id: "same-model-different-harness",
  metrics: [
    { id: "lead", label: "The lead you chose by, in points" },
    { id: "known", label: "What you know about the setup" },
    { id: "parts", label: "Parts in your harness" },
  ],
  minutes: 10,
  module: "04-the-harness",
  reviewedAt: "2026-12-04",
  steps: [
    {
      body: [
        "You must choose a model for your team's agent. A public table ranks models by score: the share of a fixed set of test tasks that each model completes.",
        "One model leads the next model by two points. You choose the leader.",
      ],
      callout:
        "A score looks like a property of the model. Ask what else was present at the measurement.",
      changed: [],
      chapter: "setup",
      id: "choosing-by-the-table",
      label: "Choosing by the table",
      metrics: { known: "the model", lead: 2, parts: 6 },
      scene: scene(
        human("you", { at: [0, 1], note: "reads the table" }),
        queue("tasks", { at: [1, 1], label: "Test tasks", level: 0.6 }),
        app("harness", { at: [2, 1], block: "rack", label: "Harness" }),
        model("model", { at: [3, 1], highlight: true }),
        gate("score", {
          at: [4, 1],
          highlight: true,
          label: "Score",
          note: "leads by two",
        }),
        link("give", "tasks", "harness", { label: "tasks" }),
        link("call", "harness", "model", { label: "call" }),
        link("result", "model", "score", { label: "result" })
      ),
    },
    {
      body: [
        "In your harness, the leader does worse than the second model does for a colleague. Nothing is broken.",
        {
          at: "harness",
          text: "The model did not get its score alone. A harness gave it the tasks, ran its tools and decided when to stop. Settings fixed how much effort the model used.",
        },
        {
          at: "machines",
          text: "Machines ran the work, with a given amount of memory and time.",
        },
      ],
      predict: {
        answer:
          "The score belongs to the model, the harness, the settings and the machines together. The model did not do the test tasks alone.",
        options: [
          "The model alone",
          "The test tasks alone",
          "The model and all that ran it",
        ],
        question:
          "The leader got its score on the test tasks. Something gave it the tasks, ran its tools and decided when to stop. To what does the score belong?",
        right: 2,
      },
      callout:
        "A score belongs to the model, the harness, the settings and the machines together.",
      changed: [
        "The settings appear",
        "The machines appear",
        "The harness counts too",
      ],
      chapter: "problem",
      id: "not-the-tables-result",
      label: "Your result is not the table's",
      metrics: { known: "the model", lead: "unclear", parts: 6 },
      scene: scene(
        human("you", { at: [0, 1], note: "worse here" }),
        queue("tasks", { at: [1, 1], label: "Test tasks", level: 0.6 }),
        app("harness", {
          at: [2, 1],
          block: "rack",
          highlight: true,
          label: "Harness",
          tone: "red",
        }),
        model("model", { at: [3, 1] }),
        instructions("settings", {
          at: [2, 0],
          highlight: true,
          label: "Settings",
          tone: "red",
        }),
        station("machines", {
          at: [2, 2],
          highlight: true,
          label: "Machines",
          tone: "red",
        }),
        gate("score", { at: [4, 1], label: "Score", note: "whose?" }),
        link("give", "tasks", "harness", { label: "tasks" }),
        link("set", "settings", "harness", { label: "sets" }),
        link("host", "machines", "harness", { label: "runs it" }),
        link("call", "harness", "model", { label: "call" }),
        link("result", "model", "score", { label: "result" })
      ),
    },
    {
      body: [
        {
          at: "machines",
          text: `One lab ran one model in one harness on one set of tasks. It changed only the memory and processing power for each task. Between the tightest and the loosest setup, the score moved ${fact("m04.infra-gap")}.`,
        },
        {
          at: "score",
          text: "That is more than the lead that decided your choice. With tight limits, tasks failed because a machine had no memory left. The model did not fail.",
        },
        `The lab gives this advice: doubt a lead smaller than ${fact("m04.leaderboard-doubt")} until the table describes the two setups and the setups are equal.`,
      ],
      callout:
        "A small lead on a table can come from the machines, and not from the model.",
      predict: {
        answer: `The score moved ${fact("m04.infra-gap")}. That is more than your lead of two points. Tasks failed because a machine had no memory left, and the model did not fail.`,
        options: [
          "It stayed the same",
          "It moved less than your lead",
          "It moved more than your lead",
        ],
        question:
          "One lab kept the model, the harness and the tasks the same. It changed only the memory and processing power for each task. What happened to the score?",
        right: 2,
      },
      changed: ["Only the machines change", "The score moves"],
      chapter: "problem",
      id: "the-machines-moved-the-score",
      label: "The machines alone moved the score",
      metrics: { known: "the model", lead: "within noise", parts: 6 },
      scene: scene(
        human("you", { at: [0, 1] }),
        queue("tasks", { at: [1, 1], label: "Test tasks", level: 0.6 }),
        app("harness", {
          at: [2, 1],
          block: "rack",
          label: "Harness",
          note: "same",
        }),
        model("model", { at: [3, 1], note: "same" }),
        instructions("settings", { at: [2, 0], label: "Settings" }),
        station("machines", {
          at: [2, 2],
          highlight: true,
          label: "Machines",
          note: "less memory",
          tone: "red",
        }),
        gate("score", {
          at: [4, 1],
          highlight: true,
          label: "Score",
          note: "moves",
          tone: "red",
        }),
        link("give", "tasks", "harness", { label: "tasks" }),
        link("set", "settings", "harness", { label: "sets" }),
        link("host", "machines", "harness", {
          highlight: true,
          label: "runs it",
        }),
        link("call", "harness", "model", { label: "call" }),
        link("result", "model", "score", { label: "result" }),
        packet("failed", "result", { label: "out of memory", tone: "red" })
      ),
    },
    {
      body: [
        "Ask of every score: which setup produced it? If the table does not tell you, treat a small lead as no lead.",
        {
          at: "tasks",
          text: "Then measure where it counts. Take a small number of your own tasks and run each model in your own harness.",
        },
        "Some researchers go further. They argue that on long tasks the harness can matter more than the model. That is their position. It is not settled.",
      ],
      callout:
        "Read a score as the result of a whole setup. Trust most the score that you measured on your own work.",
      changed: ["You run your own tasks", "You know the whole setup"],
      lever: {
        goal: {
          found:
            "The table must tell you all three: the harness, the settings and the machines. Each one is part of the score, so one unknown part can hide the cause of a small lead.",
          reading: "check that the setups are equal",
        },
        kind: "switches",
        otherwise: "treat it as no lead",
        outcome: "A small lead",
        prompt: "The table tells you",
        rules: [{ on: [0, 1, 2], reading: "check that the setups are equal" }],
        switches: [
          { label: "Which harness", on: false },
          { label: "Which settings", on: false },
          { label: "Which machines", on: false },
        ],
        task: "A public table shows a small lead. Find what the table must tell you before you can start to compare the two scores.",
      },
      chapter: "technique",
      id: "read-a-score-as-a-setup",
      label: "Read a score as a setup",
      metrics: { known: "all four", lead: "measured here", parts: 6 },
      predict: {
        answer:
          "From your own tasks in your own harness. That number comes from the setup that you use. A number on a table comes from a setup that you do not know.",
        options: [
          "From a second public table",
          "From your own tasks in your own harness",
          "From the maker of the model",
        ],
        question:
          "A table shows one number for each model, and a small lead can come from the setup. Where can you get a number that fits your own work?",
        right: 1,
      },
      scene: scene(
        human("you", { at: [0, 1], highlight: true }),
        queue("tasks", {
          at: [1, 1],
          highlight: true,
          label: "Your tasks",
          level: 0.3,
          tone: "green",
        }),
        app("harness", { at: [2, 1], block: "rack", label: "Your harness" }),
        model("model", { at: [3, 1] }),
        instructions("settings", { at: [2, 0], label: "Settings" }),
        station("machines", { at: [2, 2], label: "Machines" }),
        gate("score", {
          at: [4, 1],
          highlight: true,
          label: "Score",
          note: "yours",
          tone: "green",
        }),
        link("own", "you", "tasks", { highlight: true, label: "picks" }),
        link("give", "tasks", "harness", { label: "tasks" }),
        link("set", "settings", "harness", { label: "sets" }),
        link("host", "machines", "harness", { label: "runs it" }),
        link("call", "harness", "model", { label: "call" }),
        link("result", "model", "score", { label: "result" })
      ),
    },
    {
      body: [
        {
          at: "harness",
          text: "The harness moves the result, so examine your own harness. Someone added each part because a model could not do something alone. Each part holds a guess about a weakness.",
        },
        {
          at: "restart",
          text: "One team's model finished its work too early when its context became full. So the team added a part that stopped the agent, gave notes to a fresh agent, and continued with an empty context.",
        },
      ],
      callout:
        "Every part of a harness holds a guess about what the model cannot do alone.",
      changed: [
        "The harness gets a restart part",
        "The harness gets a sandbox too",
      ],
      chapter: "insight",
      id: "every-part-is-a-guess",
      label: "Every part is a guess",
      metrics: { known: "all four", lead: "measured here", parts: 6 },
      scene: scene(
        human("you", { at: [0, 1] }),
        queue("tasks", { at: [1, 1], label: "Your tasks", level: 0.3 }),
        app("harness", {
          at: [2, 1],
          block: "rack",
          highlight: true,
          label: "Your harness",
        }),
        model("model", { at: [3, 1], note: "stops early" }),
        instructions("settings", { at: [2, 0], label: "Settings" }),
        station("machines", { at: [2, 2], label: "Machines" }),
        station("restart", {
          at: [3, 2],
          highlight: true,
          label: "Restart part",
          note: "a guess",
          tone: "amber",
        }),
        sandbox("box", { at: [1, 2], label: "Sandbox" }),
        gate("score", { at: [4, 1], label: "Score" }),
        link("own", "you", "tasks", { label: "picks" }),
        link("give", "tasks", "harness", { label: "tasks" }),
        link("set", "settings", "harness", { label: "sets" }),
        link("host", "machines", "harness", { label: "runs it" }),
        link("fence", "harness", "box", { label: "uses" }),
        link("fresh", "harness", "restart", {
          highlight: true,
          label: "uses",
        }),
        link("call", "harness", "model", { label: "call" }),
        link("result", "model", "score", { label: "result" })
      ),
    },
    {
      body: [
        {
          at: "model",
          text: "Then a new model arrives. It does not finish too early. The restart part still runs on every long task.",
        },
        {
          at: "restart",
          text: "Each restart costs time, and every handover loses some detail. The part repairs a weakness that is gone. The team called the part dead weight and removed it.",
        },
      ],
      callout:
        "A guess about a model becomes stale when the model changes. The part continues to run anyway.",
      predict: {
        answer:
          "The part now only costs. Each restart takes time and loses some detail, and the weakness that the part repaired is gone.",
        options: [
          "It still helps the model",
          "It only costs time and detail",
          "It stops by itself",
        ],
        question:
          "A new model arrives. It does not finish too early when its context becomes full. The restart part still runs on every long task. What does the part do now?",
        right: 1,
      },
      changed: ["A new model arrives", "The restart part now only costs"],
      chapter: "problem",
      id: "the-guess-goes-stale",
      label: "The guess goes stale",
      metrics: { known: "all four", lead: "measured here", parts: 6 },
      scene: scene(
        human("you", { at: [0, 1] }),
        queue("tasks", { at: [1, 1], label: "Your tasks", level: 0.3 }),
        app("harness", { at: [2, 1], block: "rack", label: "Your harness" }),
        model("model", {
          at: [3, 1],
          highlight: true,
          label: "New model",
          note: "keeps going",
          tone: "green",
        }),
        instructions("settings", { at: [2, 0], label: "Settings" }),
        station("machines", { at: [2, 2], label: "Machines" }),
        station("restart", {
          at: [3, 2],
          highlight: true,
          label: "Restart part",
          note: "dead weight",
          tone: "red",
        }),
        sandbox("box", { at: [1, 2], label: "Sandbox" }),
        gate("score", { at: [4, 1], label: "Score" }),
        link("own", "you", "tasks", { label: "picks" }),
        link("give", "tasks", "harness", { label: "tasks" }),
        link("set", "settings", "harness", { label: "sets" }),
        link("host", "machines", "harness", { label: "runs it" }),
        link("fence", "harness", "box", { label: "uses" }),
        link("fresh", "harness", "restart", { highlight: true, label: "uses" }),
        link("call", "harness", "model", { label: "call" }),
        link("result", "model", "score", { label: "result" }),
        packet("lost", "fresh", { label: "detail lost", tone: "red" })
      ),
    },
    {
      body: [
        "When a new model arrives, examine each part of your harness. Ask: which weakness did this part compensate for, and does that weakness still exist?",
        {
          at: "score",
          text: "That team first cut most of its harness in one step. The results became worse.",
        },
      ],
      callout:
        "Ask what you can stop doing. Then let each measurement test one change.",
      changed: ["The restart part is gone", "You measure again"],
      lever: {
        goal: {
          found:
            "After the large cut, nobody could say which cut caused the worse results. Then the team removed one part at a time and measured after each removal. That worked.",
          reading: "that one part",
        },
        kind: "dial",
        min: 1,
        outcome: "If the score falls, the cause is",
        prompt: "Remove {{value}} parts, then measure one time.",
        readings: [
          "that one part",
          "one of two parts",
          "one of three parts",
          "one of four parts",
          "one of five parts",
        ],
        start: 5,
        task: "The numbers are an example. Change how many parts you remove before one measurement. Find the number where a lower score names its cause.",
      },
      chapter: "solution",
      id: "what-can-you-stop-doing",
      label: "Ask what you can stop doing",
      metrics: { known: "all four", lead: "measured again", parts: 5 },
      scene: scene(
        human("you", { at: [0, 1], highlight: true }),
        queue("tasks", {
          at: [1, 1],
          highlight: true,
          label: "Your tasks",
          level: 0.3,
        }),
        app("harness", { at: [2, 1], block: "rack", label: "Your harness" }),
        model("model", { at: [3, 1], label: "New model" }),
        instructions("settings", { at: [2, 0], label: "Settings" }),
        station("machines", { at: [2, 2], label: "Machines" }),
        sandbox("box", { at: [1, 2], label: "Sandbox" }),
        gate("score", {
          at: [4, 1],
          highlight: true,
          label: "Score",
          note: "no worse",
          tone: "green",
        }),
        link("own", "you", "tasks", { highlight: true, label: "runs again" }),
        link("give", "tasks", "harness", { label: "tasks" }),
        link("set", "settings", "harness", { label: "sets" }),
        link("host", "machines", "harness", { label: "runs it" }),
        link("fence", "harness", "box", { label: "uses" }),
        link("call", "harness", "model", { label: "call" }),
        link("result", "model", "score", { label: "result" })
      ),
    },
    {
      body: [
        {
          at: "box",
          text: "Some parts are no guess about a weakness. The guardrail that refuses, the sandbox and the limit on spending hold a boundary. They exist so that nothing depends on the behaviour of the model. A better model is no reason to remove them.",
        },
        "And the work does not end. That team found that a checking part was overhead on easy tasks. It was still useful on tasks at the limit of what the model could do. The useful parts change with the models.",
        {
          at: "tasks",
          text: "Each removal also costs a full run of your test tasks.",
        },
      ],
      callout:
        "Remove what compensated for a weakness that is gone. Keep what holds a boundary.",
      predict: {
        answer:
          "The sandbox. It holds a boundary, so that nothing depends on the behaviour of the model. A better model is no reason to remove it.",
        options: ["The restart part", "The sandbox", "No part"],
        question:
          "Each part that compensates for a weakness is a guess. Which part of your harness do you keep, whatever a new model can do?",
        right: 1,
      },
      changed: ["The sandbox stays", "Every removal costs a test run"],
      chapter: "trade-off",
      id: "not-every-part-is-a-guess",
      label: "Not every part is a guess",
      metrics: { known: "all four", lead: "measured again", parts: 5 },
      scene: scene(
        human("you", { at: [0, 1] }),
        queue("tasks", {
          at: [1, 1],
          label: "Your tasks",
          level: 0.9,
          note: "run again",
          tone: "amber",
        }),
        app("harness", { at: [2, 1], block: "rack", label: "Your harness" }),
        model("model", { at: [3, 1], label: "New model" }),
        instructions("settings", { at: [2, 0], label: "Settings" }),
        station("machines", { at: [2, 2], label: "Machines" }),
        sandbox("box", {
          at: [1, 2],
          highlight: true,
          label: "Sandbox",
          note: "stays",
          tone: "green",
        }),
        gate("score", { at: [4, 1], label: "Score" }),
        link("own", "you", "tasks", { label: "runs again" }),
        link("give", "tasks", "harness", { label: "tasks" }),
        link("set", "settings", "harness", { label: "sets" }),
        link("host", "machines", "harness", { label: "runs it" }),
        link("fence", "harness", "box", { highlight: true, label: "uses" }),
        link("call", "harness", "model", { label: "call" }),
        link("result", "model", "score", { label: "result" })
      ),
    },
    {
      body: [
        "A score belongs to a whole setup: the model, the harness, the settings and the machines. A small lead on a public table can have a cause other than the model.",
        "Every harness part that compensates for a weakness is a guess, and the guess becomes stale. When the model changes, remove such parts one at a time and measure.",
        "Parts that hold a boundary stay. This module was about those parts: guardrails, sandboxes, hooks.",
      ],
      callout:
        "Next: a spec that an agent can build from, so that you can prove the work against something.",
      changed: [],
      chapter: "recap",
      id: "recap",
      label: "What to keep",
      metrics: { known: "all four", lead: "measured again", parts: 5 },
      scene: scene(
        human("you", { at: [0, 1] }),
        queue("tasks", { at: [1, 1], label: "Your tasks", level: 0.3 }),
        app("harness", { at: [2, 1], block: "rack", label: "Your harness" }),
        model("model", { at: [3, 1], label: "New model" }),
        instructions("settings", { at: [2, 0], label: "Settings" }),
        station("machines", { at: [2, 2], label: "Machines" }),
        sandbox("box", { at: [1, 2], label: "Sandbox" }),
        gate("score", { at: [4, 1], label: "Score" }),
        link("own", "you", "tasks", { label: "picks" }),
        link("give", "tasks", "harness", { label: "tasks" }),
        link("set", "settings", "harness", { label: "sets" }),
        link("host", "machines", "harness", { label: "runs it" }),
        link("fence", "harness", "box", { label: "uses" }),
        link("call", "harness", "model", { label: "call" }),
        link("result", "model", "score", { label: "result" })
      ),
    },
  ],
  subtitle:
    "What a score really measures, and why builders remove harness parts when models improve",
  title: "Same model, different harness",
  volatility: "fast",
});
