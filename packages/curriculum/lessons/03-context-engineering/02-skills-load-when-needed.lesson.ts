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
  recall: [
    {
      answer:
        "Only the description is always there. The model picks the skill from that line, and the harness then loads the rest.",
      options: [
        "It makes each procedure shorter",
        "Only its one-line description is always in the context, and the rest loads when a task needs it",
        "It stores the procedures in the model",
      ],
      question:
        "You have twenty procedures, and each task needs one of them. How does a skill keep the context small?",
      right: 1,
    },
    {
      answer:
        "At the description. The model sees only that line when it decides. A vague description means that the skill does not load.",
      options: [
        "At its description: the model picks a skill from that line",
        "At the size of the context window",
        "At the steps inside the skill",
      ],
      question:
        "A skill exists, and the agent never uses it. Where do you look first?",
      right: 0,
    },
  ],
  reviewedAt: "2026-12-04",
  steps: [
    {
      body: [
        "Your agent must know your procedures. They say how you build the monthly report, how a slide deck looks in your house style and how a release goes out.",
        "The only place that you have is the instruction file. So you put all three procedures there.",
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
        app("harness", { at: [1, 1], block: "rack", label: "Harness" }),
        instructions("file", {
          at: [1, 0],
          label: "Instruction file",
          note: "three procedures",
        }),
        contextWindow("input", { at: [2, 1], label: "Context", level: 0.45 }),
        model("model", { at: [3, 1] }),
        link("ask", "you", "harness", { label: "ask" }),
        link("load", "file", "harness", { label: "loads" }),
        link("call", "harness", "input", { label: "call" }),
        link("read", "input", "model", { label: "reads" }),
        link("write", "model", "input", { label: "writes" })
      ),
    },
    {
      body: [
        {
          at: "input",
          text: "Today you ask for the monthly report. The call also carries the slide rules and the release steps. They use room, and they distract the model.",
        },
        {
          at: "file",
          text: "Add ten more procedures, and the file becomes too long to be useful.",
        },
      ],
      callout:
        "You pay for every procedure in every call, and you use one of them.",
      changed: [
        "The task needs one procedure",
        "All the procedures are in the context",
      ],
      chapter: "problem",
      id: "paying-for-what-you-do-not-use",
      label: "Paying for what you do not use",
      lever: {
        goal: {
          found:
            "The report still needs one procedure. Each procedure that you add is context that this task pays for and does not use.",
          reading: 36_000,
        },
        kind: "dial",
        min: 1,
        outcome: "Context that the report does not use",
        prompt: "The instruction file holds {{value}} procedures.",
        readings: [
          0, 3000, 6000, 9000, 12_000, 15_000, 18_000, 21_000, 24_000, 27_000,
          30_000, 33_000, 36_000,
        ],
        start: 3,
        task: "The numbers are an example. Add ten procedures to the file. Then go down to one. Look at the unused context each time.",
        unit: "tokens",
      },
      metrics: { always: 9000, known: 3, loaded: 0 },
      scene: scene(
        human("you", { at: [0, 1] }),
        app("harness", { at: [1, 1], block: "rack", label: "Harness" }),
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
          label: "Context",
          level: 0.45,
          tone: "red",
        }),
        model("model", { at: [3, 1] }),
        link("ask", "you", "harness", { label: "ask" }),
        link("load", "file", "harness", { label: "loads" }),
        link("call", "harness", "input", { label: "call" }),
        link("read", "input", "model", { label: "reads" }),
        link("write", "model", "input", { label: "writes" }),
        packet("task", "ask", { label: "the report" })
      ),
    },
    {
      body: [
        {
          at: "skills",
          text: "Give each procedure its own folder. That folder is a skill. It has a name, one line that says when to use it, and the full instructions.",
        },
        {
          at: "input",
          text: "The harness puts only the name and that one line of each skill in every call. The instructions stay on the shelf.",
        },
      ],
      callout:
        "A skill is know-how in a folder. Only its one-line description is always in the context.",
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
          "Only that the procedure exists and when to use it. One line is enough until the task comes. With no line, the model cannot ask for the procedure.",
        options: [
          "The full steps, to be ready",
          "That it exists and when to use it",
          "Nothing, until the task comes",
        ],
        question:
          "The task of today does not use a procedure. What is the least that the model must know about that procedure?",
        right: 1,
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        app("harness", { at: [1, 1], block: "rack", label: "Harness" }),
        instructions("file", { at: [1, 0], label: "Instruction file" }),
        repository("skills", {
          at: [2, 0],
          block: "filebox",
          highlight: true,
          label: "Skills",
          note: "three folders",
        }),
        contextWindow("input", { at: [2, 1], label: "Context", level: 0.08 }),
        model("model", { at: [3, 1] }),
        link("ask", "you", "harness", { label: "ask" }),
        link("load", "file", "harness", { label: "loads" }),
        link("call", "harness", "input", { label: "call" }),
        link("read", "input", "model", { label: "reads" }),
        link("write", "model", "input", { label: "writes" }),
        link("list", "skills", "input", {
          dashed: true,
          label: "descriptions",
        })
      ),
    },
    {
      body: [
        {
          at: "model",
          text: "You ask for the monthly report. The model reads the descriptions and sees that one skill fits. It asks the harness for that skill.",
        },
        {
          at: "input",
          text: "The harness adds the full instructions of that one skill to the context. The other skills stay on the shelf.",
        },
      ],
      callout:
        "The model picks the skill from its description. The harness loads the rest of the skill.",
      changed: [
        "The harness loads the report skill in full",
        "The other skills stay on the shelf",
      ],
      chapter: "solution",
      id: "the-right-one-loads",
      label: "The right one loads",
      lever: {
        goal: {
          found:
            "No description fits this ask, so the model asks for no skill. The call carries only the one-line descriptions.",
          reading: "no instructions",
        },
        kind: "choice",
        options: [
          {
            label: "The monthly report",
            reading: "the report instructions",
            spot: ["skills", "input"],
          },
          {
            label: "A slide deck",
            reading: "the slide instructions",
            spot: ["skills", "input"],
          },
          {
            label: "A release",
            reading: "the release instructions",
            spot: ["skills", "input"],
          },
          {
            label: "The spelling of a word",
            reading: "no instructions",
            spot: ["model"],
          },
        ],
        outcome: "The harness loads",
        prompt: "You ask for",
        task: "Pick each ask. Find the ask for which the harness loads nothing from the shelf.",
      },
      metrics: { always: 600, known: 3, loaded: 2000 },
      predict: {
        answer:
          "Only the report skill loads in full. The model sees from the descriptions that this skill fits, and it asks the harness for it.",
        options: [
          "The instructions of all three skills",
          "The instructions of the report skill",
          "Nothing more: one line is enough",
        ],
        question:
          "The context holds one line for each of the three skills. You ask for the monthly report. What does the harness add to the context?",
        right: 1,
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        app("harness", { at: [1, 1], block: "rack", label: "Harness" }),
        instructions("file", { at: [1, 0], label: "Instruction file" }),
        repository("skills", { at: [2, 0], block: "filebox", label: "Skills" }),
        contextWindow("input", {
          at: [2, 1],
          highlight: true,
          label: "Context",
          level: 0.2,
        }),
        model("model", { at: [3, 1], note: "report skill" }),
        link("ask", "you", "harness", { label: "ask" }),
        link("load", "file", "harness", { label: "loads" }),
        link("call", "harness", "input", { label: "call" }),
        link("read", "input", "model", { label: "reads" }),
        link("write", "model", "input", { label: "writes" }),
        link("list", "skills", "input", { highlight: true, label: "loads" }),
        packet("skill", "list", { label: "report", tone: "green" })
      ),
    },
    {
      body: [
        {
          at: "template",
          text: "A skill folder can hold more than instructions: a template, a checklist or a small program. The program does one step the same way every time. The agent runs it, and only its result goes into the context.",
        },
        {
          at: "skills",
          text: "The instructions name these files. The agent opens a file only when it comes to that step.",
        },
        "So a skill has three layers: the description, the instructions and the files.",
      ],
      callout:
        "Each layer loads only when the layer before it says that the task needs it.",
      changed: [
        "The skill has its own files",
        "The agent reads the template, late",
        "A program runs, and only its result is in the context",
      ],
      chapter: "technique",
      id: "layers-inside-a-skill",
      label: "Layers inside a skill",
      metrics: { always: 600, known: 3, loaded: 2300 },
      scene: scene(
        human("you", { at: [0, 1] }),
        app("harness", { at: [1, 1], block: "rack", label: "Harness" }),
        instructions("file", { at: [1, 0], label: "Instruction file" }),
        repository("skills", { at: [2, 0], block: "filebox", label: "Skills" }),
        instructions("template", {
          at: [3, 0],
          highlight: true,
          label: "Template",
          tone: "green",
        }),
        contextWindow("input", { at: [2, 1], label: "Context", level: 0.26 }),
        model("model", { at: [3, 1] }),
        link("ask", "you", "harness", { label: "ask" }),
        link("load", "file", "harness", { label: "loads" }),
        link("call", "harness", "input", { label: "call" }),
        link("read", "input", "model", { label: "reads" }),
        link("write", "model", "input", { label: "writes" }),
        link("list", "skills", "input", { label: "loads" }),
        link("holds", "skills", "template", {
          highlight: true,
          label: "holds",
        }),
        link("late", "template", "input", { dashed: true, label: "read late" })
      ),
    },
    {
      body: [
        {
          at: "skills",
          text: "The one-line description decides when the model asks for the skill. With a vague line, the model never asks for it, or it asks for the wrong one. A person can still call a skill by its name.",
        },
        {
          at: "model",
          text: "A skill is still advice: the model reads it and can ignore parts of it.",
        },
        "A skill from a different person holds their instructions, and possibly their programs. These run in your agent. Read the skill first.",
      ],
      callout:
        "A skill that nobody loads does nothing. A skill that you did not read lets a stranger give orders to your agent.",
      changed: [
        "One skill has a vague description",
        "The model never asks for it",
      ],
      chapter: "trade-off",
      id: "the-description-is-the-trigger",
      label: "The description is the trigger",
      lever: {
        goal: {
          found:
            "This line names the task in the words of the ask, so the model sees a match. A vague line gives the model nothing to match.",
          reading: "a match, and the skill loads",
        },
        kind: "choice",
        options: [
          {
            label: "Helps with documents",
            reading: "no match, and the skill stays on the shelf",
            spot: ["skills"],
          },
          {
            label: "Useful for office work",
            reading: "no match, and the skill stays on the shelf",
            spot: ["skills"],
          },
          {
            label: "Builds a monthly report",
            reading: "a match, and the skill loads",
            spot: ["skills", "input"],
          },
        ],
        outcome: "The model sees",
        prompt: "The line of the report skill says",
        task: "You ask for the monthly report. Pick each line. Find the line that makes the skill load.",
      },
      metrics: { always: 600, known: 3, loaded: 0 },
      predict: {
        answer:
          "The model sees no match, so it does not ask for the skill. The instructions stay on the shelf, and the agent works without them.",
        options: [
          "The harness loads the skill, to be safe",
          "The model does not ask for the skill",
          "The model opens the folder to decide",
        ],
        question:
          "The model picks a skill from its one-line description. The line of one skill is vague. You ask for the task of that skill. What happens?",
        right: 1,
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        app("harness", { at: [1, 1], block: "rack", label: "Harness" }),
        instructions("file", { at: [1, 0], label: "Instruction file" }),
        repository("skills", {
          at: [2, 0],
          block: "filebox",
          highlight: true,
          label: "Skills",
          note: "vague line",
          tone: "red",
        }),
        contextWindow("input", { at: [2, 1], label: "Context", level: 0.08 }),
        model("model", { at: [3, 1], highlight: true, note: "no match" }),
        link("ask", "you", "harness", { label: "ask" }),
        link("load", "file", "harness", { label: "loads" }),
        link("call", "harness", "input", { label: "call" }),
        link("read", "input", "model", { label: "reads" }),
        link("write", "model", "input", { label: "writes" }),
        link("list", "skills", "input", {
          dashed: true,
          label: "descriptions",
        }),
        link("byname", "you", "skills", { dashed: true, label: "by name" })
      ),
    },
    {
      body: [
        "The instruction file holds what every task needs. A skill holds what one kind of task needs.",
        "A skill loads in layers: its description always, its instructions when the task fits, its files when a step needs them.",
        "Write the description for the moment of choice. Read a skill before you install it.",
      ],
      callout:
        "Next: writing a skill of your own, from a task you keep explaining.",
      changed: [],
      chapter: "recap",
      id: "recap",
      label: "What to keep",
      metrics: { always: 600, known: 3, loaded: 0 },
      scene: scene(
        human("you", { at: [0, 1] }),
        app("harness", { at: [1, 1], block: "rack", label: "Harness" }),
        instructions("file", { at: [1, 0], label: "Instruction file" }),
        repository("skills", { at: [2, 0], block: "filebox", label: "Skills" }),
        contextWindow("input", { at: [2, 1], label: "Context", level: 0.08 }),
        model("model", { at: [3, 1] }),
        link("ask", "you", "harness", { label: "ask" }),
        link("load", "file", "harness", { label: "loads" }),
        link("call", "harness", "input", { label: "call" }),
        link("read", "input", "model", { label: "reads" }),
        link("write", "model", "input", { label: "writes" }),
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
