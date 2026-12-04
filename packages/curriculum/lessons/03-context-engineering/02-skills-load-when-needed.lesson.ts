import { scene } from "@factories/scene/build";
import {
  app,
  contextWindow,
  human,
  instructions,
  link,
  model,
  packet,
  repository,
} from "@factories/scene/kit";
import { defineLesson } from "../../src/define-lesson.ts";

export default defineLesson({
  difficulty: "beginner",
  id: "skills-load-when-needed",
  metrics: [
    { id: "always", label: "Sent with every call", unit: "tokens" },
    { id: "loaded", label: "Loaded for this task", unit: "tokens" },
    { id: "known", label: "Procedures the agent knows" },
  ],
  minutes: 8,
  module: "03-context-engineering",
  reviewedAt: "2026-12-04",
  steps: [
    {
      body: [
        "Your agent should know how you do things: how the monthly report is built, how a slide deck looks in your house style, how a release goes out.",
        "The only place you have is the instruction file. So all of it goes in there.",
      ],
      callout:
        "Know-how for one kind of task is different from a rule for every task.",
      changed: [],
      chapter: "setup",
      id: "know-how-in-one-file",
      label: "All the know-how in one file",
      metrics: { always: 9000, known: 3, loaded: 0 },
      scene: scene(
        human("you", { at: [0, 1] }),
        app("harness", { at: [1, 1], label: "Harness" }),
        instructions("file", {
          at: [1, 0],
          label: "Instruction file",
          note: "three procedures",
        }),
        contextWindow("input", { at: [2, 1], label: "Input", level: 0.45 }),
        model("model", { at: [3, 1] }),
        link("ask", "you", "harness", { label: "ask" }),
        link("load", "file", "harness", { label: "loads" }),
        link("call", "harness", "input", { label: "call" }),
        link("read", "input", "model", { label: "reads" })
      ),
    },
    {
      body: [
        "Today you ask for the monthly report. The call also carries the slide rules and the release steps. They take room and they distract.",
        "Add ten more procedures and the file no longer fits in a useful way. You pay for all of them in every call and use one.",
      ],
      callout:
        "You pay for every procedure in every call, and use one of them.",
      changed: ["One procedure is needed", "All of them are in the input"],
      chapter: "problem",
      id: "paying-for-what-you-do-not-use",
      label: "Paying for what you do not use",
      metrics: { always: 9000, known: 3, loaded: 0 },
      scene: scene(
        human("you", { at: [0, 1] }),
        app("harness", { at: [1, 1], label: "Harness" }),
        instructions("file", {
          at: [1, 0],
          highlight: true,
          label: "Instruction file",
          note: "three procedures",
          tone: "red",
        }),
        contextWindow("input", {
          at: [2, 1],
          highlight: true,
          label: "Input",
          level: 0.45,
          tone: "red",
        }),
        model("model", { at: [3, 1] }),
        link("ask", "you", "harness", { label: "ask" }),
        link("load", "file", "harness", { label: "loads" }),
        link("call", "harness", "input", { label: "call" }),
        link("read", "input", "model", { label: "reads" }),
        packet("task", "ask", { label: "the report" })
      ),
    },
    {
      body: [
        "Give each procedure its own folder. That folder is a skill. It has a name, one line that says when to use it, and the full instructions.",
        "The harness puts only the name and that one line of each skill in every call. The instructions stay on the shelf.",
      ],
      callout:
        "A skill is know-how in a folder. Only its one-line description is always in the input.",
      changed: [
        "Each procedure is a skill on a shelf",
        "Only the descriptions are in every call",
        "The instruction file is short again",
      ],
      chapter: "technique",
      id: "a-shelf-of-skills",
      label: "A shelf of skills",
      metrics: { always: 600, known: 3, loaded: 0 },
      predict: {
        answer:
          "Only that the procedure exists and when to use it. One line is enough until the task comes up.",
        question:
          "What is the least the model must know about a procedure it is not using right now?",
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        app("harness", { at: [1, 1], label: "Harness" }),
        instructions("file", { at: [1, 0], label: "Instruction file" }),
        repository("skills", {
          at: [2, 0],
          highlight: true,
          label: "Skills",
          note: "three folders",
        }),
        contextWindow("input", { at: [2, 1], label: "Input", level: 0.08 }),
        model("model", { at: [3, 1] }),
        link("ask", "you", "harness", { label: "ask" }),
        link("load", "file", "harness", { label: "loads" }),
        link("call", "harness", "input", { label: "call" }),
        link("read", "input", "model", { label: "reads" }),
        link("list", "skills", "input", {
          dashed: true,
          label: "descriptions",
        })
      ),
    },
    {
      body: [
        "You ask for the monthly report. The model reads the descriptions and sees that one skill fits. It asks the harness for that skill.",
        "The harness adds the full instructions of that one skill to the input. The other skills stay where they are.",
      ],
      callout:
        "The model picks the skill from its description. The harness loads the rest of it.",
      changed: [
        "The report skill is loaded in full",
        "The other skills are not",
      ],
      chapter: "solution",
      id: "the-right-one-loads",
      label: "The right one loads",
      metrics: { always: 600, known: 3, loaded: 2000 },
      scene: scene(
        human("you", { at: [0, 1] }),
        app("harness", { at: [1, 1], label: "Harness" }),
        instructions("file", { at: [1, 0], label: "Instruction file" }),
        repository("skills", { at: [2, 0], label: "Skills" }),
        contextWindow("input", {
          at: [2, 1],
          highlight: true,
          label: "Input",
          level: 0.2,
        }),
        model("model", { at: [3, 1], note: "report skill" }),
        link("ask", "you", "harness", { label: "ask" }),
        link("load", "file", "harness", { label: "loads" }),
        link("call", "harness", "input", { label: "call" }),
        link("read", "input", "model", { label: "reads" }),
        link("list", "skills", "input", { highlight: true, label: "loads" }),
        packet("skill", "list", { label: "report", tone: "green" })
      ),
    },
    {
      body: [
        "A skill folder can hold more than instructions: a template, a checklist, a small program that does one step the same way every time.",
        "The instructions name these files. The agent opens one only when it reaches that step. So there are three layers: the description, the instructions, the files.",
      ],
      callout:
        "Each layer loads only when the one before it says it is needed.",
      changed: ["The skill has files of its own", "One file is read, late"],
      chapter: "technique",
      id: "layers-inside-a-skill",
      label: "Layers inside a skill",
      metrics: { always: 600, known: 3, loaded: 2800 },
      scene: scene(
        human("you", { at: [0, 1] }),
        app("harness", { at: [1, 1], label: "Harness" }),
        instructions("file", { at: [1, 0], label: "Instruction file" }),
        repository("skills", { at: [2, 0], label: "Skills" }),
        instructions("template", {
          at: [3, 0],
          highlight: true,
          label: "Template",
          tone: "green",
        }),
        contextWindow("input", { at: [2, 1], label: "Input", level: 0.26 }),
        model("model", { at: [3, 1] }),
        link("ask", "you", "harness", { label: "ask" }),
        link("load", "file", "harness", { label: "loads" }),
        link("call", "harness", "input", { label: "call" }),
        link("read", "input", "model", { label: "reads" }),
        link("list", "skills", "input", { label: "loads" }),
        link("holds", "skills", "template", {
          highlight: true,
          label: "holds",
        })
      ),
    },
    {
      body: [
        "The one-line description decides everything. If it is vague, the model never asks for the skill, or asks for the wrong one.",
        "A skill is still advice: the model reads it and may stray from it. And a skill from someone else is their instructions, and maybe their programs, running in your agent. Read it first.",
      ],
      callout:
        "A skill nobody loads does nothing. A skill you did not read is a stranger giving your agent orders.",
      changed: ["A skill with a vague description", "It is never loaded"],
      chapter: "trade-off",
      id: "the-description-is-the-trigger",
      label: "The description is the trigger",
      metrics: { always: 600, known: 2, loaded: 0 },
      scene: scene(
        human("you", { at: [0, 1] }),
        app("harness", { at: [1, 1], label: "Harness" }),
        instructions("file", { at: [1, 0], label: "Instruction file" }),
        repository("skills", {
          at: [2, 0],
          highlight: true,
          label: "Skills",
          note: "vague line",
          tone: "red",
        }),
        contextWindow("input", { at: [2, 1], label: "Input", level: 0.08 }),
        model("model", { at: [3, 1], highlight: true, note: "no match" }),
        link("ask", "you", "harness", { label: "ask" }),
        link("load", "file", "harness", { label: "loads" }),
        link("call", "harness", "input", { label: "call" }),
        link("read", "input", "model", { label: "reads" }),
        link("list", "skills", "input", {
          dashed: true,
          label: "descriptions",
        })
      ),
    },
    {
      body: [
        "The instruction file holds what every task needs. A skill holds what one kind of task needs.",
        "A skill loads in layers: its description always, its instructions when the task fits, its files when a step needs them.",
        "Write the description for the moment of choice. Read a skill before you install it.",
      ],
      callout: "Next: guardrails, for the rules that advice cannot hold.",
      changed: [],
      chapter: "recap",
      id: "recap",
      label: "What to keep",
      metrics: { always: 600, known: 3, loaded: 0 },
      scene: scene(
        human("you", { at: [0, 1] }),
        app("harness", { at: [1, 1], label: "Harness" }),
        instructions("file", { at: [1, 0], label: "Instruction file" }),
        repository("skills", { at: [2, 0], label: "Skills" }),
        contextWindow("input", { at: [2, 1], label: "Input", level: 0.08 }),
        model("model", { at: [3, 1] }),
        link("ask", "you", "harness", { label: "ask" }),
        link("load", "file", "harness", { label: "loads" }),
        link("call", "harness", "input", { label: "call" }),
        link("read", "input", "model", { label: "reads" }),
        link("list", "skills", "input", {
          dashed: true,
          label: "descriptions",
        })
      ),
    },
  ],
  subtitle: "How an agent knows many procedures and carries only one",
  title: "Skills: know-how that loads when needed",
  volatility: "evergreen",
});
