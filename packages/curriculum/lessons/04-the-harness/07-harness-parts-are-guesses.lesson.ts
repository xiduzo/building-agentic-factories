import { scene } from "@factories/scene/build";
import {
  app,
  gate,
  human,
  link,
  model,
  packet,
  queue,
  repository,
  sandbox,
  station,
} from "@factories/scene/kit";
import { defineLesson } from "../../src/define-lesson.ts";
import { fact } from "../../src/facts.ts";

export default defineLesson({
  difficulty: "intermediate",
  id: "harness-parts-are-guesses",
  metrics: [
    { id: "parts", label: "Parts in your harness" },
    { id: "overhead", label: "Extra cost of each report" },
    { id: "tested", label: "Parts you tested one at a time" },
  ],
  minutes: 9,
  module: "04-the-harness",
  recall: [
    {
      answer:
        "One part at a time, with a test after each. Each part holds a guess about what the model cannot do alone, and a guess can go stale.",
      options: [
        "Remove one part at a time, and test after each removal",
        "Keep all parts, because they worked",
        "Remove all parts, because the model is stronger",
      ],
      question:
        "A new model arrives. Your harness has ten parts, built for the old model. What is the right approach?",
      right: 0,
    },
    {
      answer:
        "A part that holds a boundary. Remove what repaired a weakness that is gone. A boundary does not depend on how good the model is.",
      options: [
        "A part that repaired a weakness of the old model",
        "The oldest part",
        "A part that holds a boundary",
      ],
      question: "Which part of a harness do you keep when models get stronger?",
      right: 2,
    },
  ],
  reviewedAt: "2026-12-04",
  steps: [
    {
      body: [
        "Your agent writes long market reports. Over a year, your team added parts to its harness, one part after each failure that you saw.",
        {
          at: "reset",
          text: "The model often finished a report too early, when it believed that its context was almost full. So you added a reset part. It stops the agent, writes a handoff, and starts a fresh agent with an empty context.",
        },
        {
          at: "checker",
          text: "The model also judged its own reports too kindly. So you added a checker: a second agent that reads each report and sends it back with the faults that it finds.",
        },
      ],
      callout:
        "Each part came from a failure that you saw. Each part also costs time and tokens on every report.",
      changed: [],
      chapter: "setup",
      id: "a-harness-that-grew",
      label: "A harness that grew",
      metrics: { overhead: "high", parts: 4, tested: 0 },
      scene: scene(
        human("you", { at: [0, 1] }),
        app("harness", { at: [1, 1], block: "rack", label: "Your harness" }),
        model("model", { at: [2, 1] }),
        repository("report", { at: [3, 1], block: "page", label: "Report" }),
        sandbox("box", { at: [1, 2], label: "Sandbox" }),
        gate("limit", { at: [1, 0], label: "Spending limit" }),
        station("reset", {
          at: [2, 2],
          highlight: true,
          label: "Reset part",
        }),
        gate("checker", { at: [3, 2], highlight: true, label: "Checker" }),
        link("ask", "you", "harness", { label: "ask" }),
        link("call", "harness", "model", { label: "call" }),
        link("out", "model", "report", { label: "writes" }),
        link("fence", "harness", "box", { label: "uses" }),
        link("cap", "harness", "limit", { label: "uses" }),
        link("fresh", "harness", "reset", { label: "uses" }),
        link("check", "report", "checker", { label: "checks" })
      ),
    },
    {
      body: [
        {
          at: "harness",
          text: "Look at why each part exists. Someone added it because the model could not do something alone. So each part holds a guess about a weakness of the model.",
        },
        {
          at: "reset",
          text: "The reset part guesses that the model cannot stay on course when its context fills.",
        },
        {
          at: "checker",
          text: `The checker guesses that the model cannot judge its own work. One team wrote about this in ${fact("m03.resets-removed")}: every part of a harness holds an assumption about what the model cannot do alone.`,
        },
      ],
      callout:
        "Every part of a harness holds a guess about what the model cannot do alone.",
      changed: ["Each part gets the guess that it holds"],
      chapter: "insight",
      id: "every-part-is-a-guess",
      label: "Every part is a guess",
      metrics: { overhead: "high", parts: 4, tested: 0 },
      predict: {
        answer:
          "It assumes that the model cannot stay on course alone when its context fills. That is a guess about the model of today.",
        options: [
          "Nothing about the model",
          "The model cannot stay on course",
          "The model is always wrong",
        ],
        question:
          "The reset part exists because the model finished too early. What does the part assume about the model?",
        right: 1,
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        app("harness", {
          at: [1, 1],
          block: "rack",
          highlight: true,
          label: "Your harness",
        }),
        model("model", { at: [2, 1] }),
        repository("report", { at: [3, 1], block: "page", label: "Report" }),
        sandbox("box", { at: [1, 2], label: "Sandbox" }),
        gate("limit", { at: [1, 0], label: "Spending limit" }),
        station("reset", {
          at: [2, 2],
          highlight: true,
          label: "Reset part",
          note: "a guess",
          tone: "amber",
        }),
        gate("checker", {
          at: [3, 2],
          highlight: true,
          label: "Checker",
          note: "a guess",
          tone: "amber",
        }),
        link("ask", "you", "harness", { label: "ask" }),
        link("call", "harness", "model", { label: "call" }),
        link("out", "model", "report", { label: "writes" }),
        link("fence", "harness", "box", { label: "uses" }),
        link("cap", "harness", "limit", { label: "uses" }),
        link("fresh", "harness", "reset", { highlight: true, label: "uses" }),
        link("check", "report", "checker", {
          highlight: true,
          label: "checks",
        })
      ),
    },
    {
      body: [
        {
          at: "model",
          text: "Then a new model arrives. It does not finish early. It stays on course in one long session, and compaction keeps its context small enough.",
        },
        {
          at: "reset",
          text: "The reset part still runs on every long report. Each reset costs time and tokens, and each handoff loses some detail. The part repairs a weakness that is gone.",
        },
        "That team had the same story. Its first model finished too early, so it built resets with a handoff. A newer model no longer did this, so the team removed the resets and kept only compaction.",
      ],
      callout:
        "A guess about a model goes stale when the model changes. The part continues to run anyway.",
      changed: ["A new model arrives", "The reset part now only costs"],
      chapter: "problem",
      id: "the-guess-goes-stale",
      label: "The guess goes stale",
      metrics: { overhead: "high, for nothing", parts: 4, tested: 0 },
      predict: {
        answer:
          "The part now only costs. Each reset takes time and loses some detail, and the weakness that the part repaired is gone.",
        options: [
          "It still helps the model",
          "It only costs time and detail",
          "It stops by itself",
        ],
        question:
          "A new model arrives. It stays on course when its context fills. The reset part still runs on every long report. What does the part do now?",
        right: 1,
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        app("harness", { at: [1, 1], block: "rack", label: "Your harness" }),
        model("model", {
          at: [2, 1],
          highlight: true,
          label: "New model",
          note: "stays on course",
          tone: "green",
        }),
        repository("report", { at: [3, 1], block: "page", label: "Report" }),
        sandbox("box", { at: [1, 2], label: "Sandbox" }),
        gate("limit", { at: [1, 0], label: "Spending limit" }),
        station("reset", {
          at: [2, 2],
          highlight: true,
          label: "Reset part",
          note: "no load now",
          tone: "red",
        }),
        gate("checker", { at: [3, 2], label: "Checker" }),
        link("ask", "you", "harness", { label: "ask" }),
        link("call", "harness", "model", { label: "call" }),
        link("out", "model", "report", { label: "writes" }),
        link("fence", "harness", "box", { label: "uses" }),
        link("cap", "harness", "limit", { label: "uses" }),
        link("fresh", "harness", "reset", { highlight: true, label: "uses" }),
        link("check", "report", "checker", { label: "checks" }),
        packet("lost", "fresh", { label: "detail lost", tone: "red" })
      ),
    },
    {
      body: [
        "When a new model arrives, examine each part. Ask: which weakness did this part repair, and does that weakness still exist?",
        {
          at: "tasks",
          text: "Then test the answer. Run the same set of your own tasks before and after you remove a part. A later lesson shows how to build that set.",
        },
        {
          at: "harness",
          text: "That team first cut most of its harness in one step. It could not get the old results back, and it could not tell which part had carried the load. Then it removed one part at a time.",
        },
      ],
      callout:
        "Ask what you can stop doing. Then remove one part at a time, and test after each removal.",
      changed: ["The reset part is gone", "You run your tasks again"],
      chapter: "solution",
      id: "what-can-you-stop-doing",
      label: "Ask what you can stop doing",
      lever: {
        goal: {
          found:
            "After a large cut, nobody can say which removal caused the worse results. Remove one part, test, and only then remove the next.",
          reading: "that one part",
        },
        kind: "dial",
        min: 1,
        outcome: "If the results get worse, the cause is",
        prompt: "Remove {{value}} parts, then test one time.",
        readings: [
          "that one part",
          "one of two parts",
          "one of three parts",
          "one of four parts",
        ],
        start: 4,
        task: "The numbers are an example. Change how many parts you remove before one test. Find the number where worse results name their cause.",
      },
      metrics: { overhead: "lower", parts: 3, tested: 1 },
      scene: scene(
        human("you", { at: [0, 1], highlight: true }),
        queue("tasks", {
          at: [0, 2],
          highlight: true,
          label: "Your tasks",
          level: 0.3,
          tone: "green",
        }),
        app("harness", { at: [1, 1], block: "rack", label: "Your harness" }),
        model("model", { at: [2, 1], label: "New model" }),
        repository("report", {
          at: [3, 1],
          block: "page",
          label: "Report",
          note: "no worse",
          tone: "green",
        }),
        sandbox("box", { at: [1, 2], label: "Sandbox" }),
        gate("limit", { at: [1, 0], label: "Spending limit" }),
        gate("checker", { at: [3, 2], label: "Checker" }),
        link("ask", "you", "harness", { label: "ask" }),
        link("run", "tasks", "harness", {
          highlight: true,
          label: "runs again",
        }),
        link("call", "harness", "model", { label: "call" }),
        link("out", "model", "report", { label: "writes" }),
        link("fence", "harness", "box", { label: "uses" }),
        link("cap", "harness", "limit", { label: "uses" }),
        link("check", "report", "checker", { label: "checks" })
      ),
    },
    {
      body: [
        {
          at: "checker",
          text: "Next you examine the checker. On short, easy reports, the new model rarely makes a fault that the checker finds. There the checker only costs time.",
        },
        "On reports at the limit of what the model can do, the checker still finds real faults. That team found the same: its checker was extra cost on easy tasks and gave real help on hard ones.",
      ],
      callout:
        "A guess can be stale for easy work and still true for hard work. Keep the part where the model works at its limit.",
      changed: ["The checker runs only on hard reports"],
      chapter: "insight",
      id: "useful-at-the-limit",
      label: "A guess can still hold for hard work",
      lever: {
        goal: {
          found:
            "The checker earns its cost where the work is at the limit of the model. Run it on those reports only.",
          reading: "finds real faults",
        },
        kind: "choice",
        options: [
          { label: "A weekly summary", reading: "only costs time" },
          { label: "A routine update", reading: "only costs time" },
          {
            label: "A new market, hard data",
            reading: "finds real faults",
            spot: ["checker"],
          },
        ],
        outcome: "The checker",
        prompt: "The report is",
        task: "Pick each report. Find the report where the checker still earns its cost.",
      },
      metrics: { overhead: "lower", parts: 3, tested: 2 },
      scene: scene(
        human("you", { at: [0, 1] }),
        queue("tasks", { at: [0, 2], label: "Your tasks", level: 0.3 }),
        app("harness", { at: [1, 1], block: "rack", label: "Your harness" }),
        model("model", { at: [2, 1], label: "New model" }),
        repository("report", {
          at: [3, 1],
          block: "page",
          highlight: true,
          label: "Report",
          note: "hard ones only",
        }),
        sandbox("box", { at: [1, 2], label: "Sandbox" }),
        gate("limit", { at: [1, 0], label: "Spending limit" }),
        gate("checker", {
          at: [3, 2],
          highlight: true,
          label: "Checker",
          note: "at the limit",
          tone: "green",
        }),
        link("ask", "you", "harness", { label: "ask" }),
        link("run", "tasks", "harness", { label: "runs again" }),
        link("call", "harness", "model", { label: "call" }),
        link("out", "model", "report", { label: "writes" }),
        link("fence", "harness", "box", { label: "uses" }),
        link("cap", "harness", "limit", { label: "uses" }),
        link("check", "report", "checker", {
          highlight: true,
          label: "checks",
        }),
        packet("fault", "check", { label: "a real fault", tone: "green" })
      ),
    },
    {
      body: [
        {
          at: "box",
          text: "Some parts are no guess about a weakness. The sandbox, the spending limit and a guardrail that refuses hold a boundary. They exist so that nothing depends on what the model decides.",
        },
        {
          at: "limit",
          text: "A better model is no reason to remove them. A fooled model, or a model with a wrong idea of the task, still meets the same boundary.",
        },
        {
          at: "tasks",
          text: "And the work does not end. Each removal costs a full run of your tasks, and the useful parts change with every new model.",
        },
      ],
      callout:
        "Remove what repaired a weakness that is gone. Keep what holds a boundary.",
      changed: ["The sandbox and the limit stay", "Every removal costs a test"],
      chapter: "trade-off",
      id: "not-every-part-is-a-guess",
      label: "Not every part is a guess",
      lever: {
        goal: {
          found:
            "Remove the stale guesses and keep the boundaries. The harness costs less, and a fooled model still meets the same walls.",
          reading: "cheaper, and the boundaries hold",
        },
        kind: "switches",
        otherwise: "safe, but you pay for stale guesses",
        outcome: "Your harness",
        prompt: "A new model arrives. You keep",
        rules: [
          { off: [2], reading: "a fooled model can do harm" },
          { off: [3], reading: "a fooled model can spend without end" },
          { off: [0, 1], reading: "cheaper, and the boundaries hold" },
        ],
        switches: [
          { label: "Reset part", on: true },
          { label: "Checker on easy reports", on: true },
          { label: "Sandbox", on: true },
          { label: "Spending limit", on: true },
        ],
        task: "The new model stays on course and judges easy reports well. Switch off parts. Find the harness that costs less and still holds its boundaries.",
      },
      metrics: { overhead: "lower", parts: 3, tested: 2 },
      predict: {
        answer:
          "The sandbox. It holds a boundary, so that nothing depends on what the model decides. A better model is no reason to remove it.",
        options: ["The reset part", "The sandbox", "No part"],
        question:
          "Each part that repairs a weakness is a guess. Which part of your harness do you keep, whatever a new model can do?",
        right: 1,
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        queue("tasks", {
          at: [0, 2],
          label: "Your tasks",
          level: 0.9,
          note: "run again",
          tone: "amber",
        }),
        app("harness", { at: [1, 1], block: "rack", label: "Your harness" }),
        model("model", { at: [2, 1], label: "New model" }),
        repository("report", { at: [3, 1], block: "page", label: "Report" }),
        sandbox("box", {
          at: [1, 2],
          highlight: true,
          label: "Sandbox",
          note: "stays",
          tone: "green",
        }),
        gate("limit", {
          at: [1, 0],
          highlight: true,
          label: "Spending limit",
          note: "stays",
          tone: "green",
        }),
        gate("checker", { at: [3, 2], label: "Checker" }),
        link("ask", "you", "harness", { label: "ask" }),
        link("run", "tasks", "harness", { label: "runs again" }),
        link("call", "harness", "model", { label: "call" }),
        link("out", "model", "report", { label: "writes" }),
        link("fence", "harness", "box", { highlight: true, label: "uses" }),
        link("cap", "harness", "limit", { highlight: true, label: "uses" }),
        link("check", "report", "checker", { label: "checks" })
      ),
    },
    {
      body: [
        "Every harness part that repairs a weakness of the model is a guess. The guess goes stale when the model changes, and the part continues to cost.",
        "When a new model arrives, ask what you can stop doing. Remove one part at a time and test after each removal. A part can be stale for easy work and still useful for hard work.",
        "Parts that hold a boundary stay: a guardrail that refuses, a sandbox, a spending limit.",
      ],
      callout:
        "Next: a spec that an agent can build from, so that you can prove the work against something.",
      changed: [],
      chapter: "recap",
      id: "recap",
      label: "What to keep",
      metrics: { overhead: "lower", parts: 3, tested: 2 },
      scene: scene(
        human("you", { at: [0, 1] }),
        queue("tasks", { at: [0, 2], label: "Your tasks", level: 0.3 }),
        app("harness", { at: [1, 1], block: "rack", label: "Your harness" }),
        model("model", { at: [2, 1], label: "New model" }),
        repository("report", { at: [3, 1], block: "page", label: "Report" }),
        sandbox("box", { at: [1, 2], label: "Sandbox" }),
        gate("limit", { at: [1, 0], label: "Spending limit" }),
        gate("checker", { at: [3, 2], label: "Checker" }),
        link("ask", "you", "harness", { label: "ask" }),
        link("run", "tasks", "harness", { label: "runs again" }),
        link("call", "harness", "model", { label: "call" }),
        link("out", "model", "report", { label: "writes" }),
        link("fence", "harness", "box", { label: "uses" }),
        link("cap", "harness", "limit", { label: "uses" }),
        link("check", "report", "checker", { label: "checks" })
      ),
    },
  ],
  subtitle:
    "Why builders remove harness parts when models improve, and which parts stay",
  title: "Every harness part is a guess",
  volatility: "evergreen",
});
