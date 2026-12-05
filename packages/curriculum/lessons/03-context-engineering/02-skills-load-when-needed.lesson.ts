import { scene } from "@factories/scene/build";
import {
  contextWindow,
  harness,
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
        "Your agent must know your procedures. They say how you build the monthly report, how a slide deck looks in your house style and how you make a release.",
        "The only place that you have is the instruction file. So you put all three procedures there.",
      ],
      callout:
        "Know-how for one kind of task is different from a rule for every task.",
      chapter: "setup",
      id: "know-how-in-one-file",
      label: "All the know-how in one file",
      scene: scene(
        human("you", { at: [0, 1] }),
        harness("harness", { at: [1, 1], label: "Harness" }),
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
      chapter: "problem",
      id: "paying-for-what-you-do-not-use",
      label: "You pay for what you do not use",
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
        follow: { note: "{{value}} loaded", part: "input" },
        scenes: [
          {
            from: 1,
            put: [
              instructions("file", {
                at: [1, 0],
                highlight: true,
                label: "Instruction file",
                note: "one procedure",
                tone: "green",
              }),
              model("model", { at: [3, 1], note: "uses all" }),
            ],
          },
          {
            from: 2,
            put: [
              instructions("file", {
                at: [1, 0],
                highlight: true,
                label: "Instruction file",
                note: "a few procedures",
                tone: "red",
              }),
            ],
          },
          {
            from: 7,
            put: [
              instructions("file", {
                at: [1, 0],
                highlight: true,
                label: "Instruction file",
                note: "many pages",
                tone: "red",
              }),
              model("model", { at: [3, 1], note: "distracted", tone: "red" }),
            ],
          },
        ],
        start: 3,
        task: "The numbers are an example. Add ten procedures to the file. Then remove procedures until only one remains. Look at the unused context each time.",
        unit: "tokens",
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        harness("harness", { at: [1, 1], label: "Harness" }),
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
      chapter: "technique",
      id: "a-shelf-of-skills",
      label: "A shelf of skills",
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
        harness("harness", { at: [1, 1], label: "Harness" }),
        instructions("file", {
          note: "short again",
          at: [1, 0],
          label: "Instruction file",
        }),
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
            scene: {
              put: [
                packet("skill", "list", { label: "report", tone: "green" }),
              ],
            },
            spot: ["skills", "input"],
          },
          {
            label: "A slide deck",
            reading: "the slide instructions",
            scene: {
              put: [
                model("model", { at: [3, 1], note: "slide skill" }),
                packet("skill", "list", { label: "slides", tone: "green" }),
              ],
            },
            spot: ["skills", "input"],
          },
          {
            label: "A release",
            reading: "the release instructions",
            scene: {
              put: [
                model("model", { at: [3, 1], note: "release skill" }),
                packet("skill", "list", { label: "release", tone: "green" }),
              ],
            },
            spot: ["skills", "input"],
          },
          {
            label: "The spelling of a word",
            reading: "no instructions",
            scene: {
              put: [
                harness("harness", {
                  at: [1, 1],
                  label: "Harness",
                  note: "loads none",
                }),
                contextWindow("input", {
                  at: [2, 1],
                  label: "Context",
                  level: 0.08,
                }),
                model("model", {
                  at: [3, 1],
                  highlight: true,
                  note: "no skill",
                }),
                link("list", "skills", "input", {
                  dashed: true,
                  label: "descriptions",
                }),
              ],
              take: ["skill"],
            },
            spot: ["model"],
          },
        ],
        outcome: "The harness loads",
        prompt: "You ask for",
        task: "Pick each ask. Find the ask for which the harness loads nothing from the shelf.",
      },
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
        harness("harness", { note: "loads one", at: [1, 1], label: "Harness" }),
        instructions("file", { at: [1, 0], label: "Instruction file" }),
        repository("skills", {
          note: "others wait",
          at: [2, 0],
          block: "filebox",
          label: "Skills",
        }),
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
          text: "A skill folder can hold more than instructions: a template, a checklist or a small program. The program does one step the same way every time. The agent runs it, and only its result enters the context.",
        },
        {
          at: "skills",
          text: "The instructions name these files. The agent opens a file only at the step that needs it.",
        },
        "So a skill has three layers: the description, the instructions and the files.",
      ],
      callout:
        "Each layer loads only when the layer before it says that the task needs it.",
      chapter: "technique",
      id: "layers-inside-a-skill",
      label: "Layers inside a skill",
      scene: scene(
        human("you", { at: [0, 1] }),
        harness("harness", { at: [1, 1], label: "Harness" }),
        instructions("file", { at: [1, 0], label: "Instruction file" }),
        repository("skills", { at: [2, 0], block: "filebox", label: "Skills" }),
        instructions("template", {
          at: [3, 0],
          highlight: true,
          label: "Template",
          tone: "green",
        }),
        contextWindow("input", {
          note: "result only",
          at: [2, 1],
          label: "Context",
          level: 0.26,
        }),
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
          text: "A skill is still advice, as the instruction file is. The model reads it and can skip parts of it. A skill changes the odds, but it stops nothing.",
        },
        "A skill from a different person holds their instructions, and possibly their programs. These run in your agent. Read the skill first.",
      ],
      callout:
        "A skill that nobody loads does nothing. A skill that you did not read lets a stranger give orders to your agent.",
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
            scene: {
              put: [
                model("model", {
                  at: [3, 1],
                  highlight: true,
                  note: "no match",
                  tone: "red",
                }),
              ],
            },
            spot: ["skills"],
          },
          {
            label: "Useful for office work",
            reading: "no match, and the skill stays on the shelf",
            scene: {
              put: [
                model("model", {
                  at: [3, 1],
                  highlight: true,
                  note: "no match",
                  tone: "red",
                }),
              ],
            },
            spot: ["skills"],
          },
          {
            label: "Builds a monthly report",
            reading: "a match, and the skill loads",
            scene: {
              put: [
                repository("skills", {
                  at: [2, 0],
                  block: "filebox",
                  highlight: true,
                  label: "Skills",
                  note: "clear line",
                  tone: "green",
                }),
                contextWindow("input", {
                  at: [2, 1],
                  label: "Context",
                  level: 0.2,
                }),
                model("model", {
                  at: [3, 1],
                  highlight: true,
                  note: "a match",
                  tone: "green",
                }),
                packet("skill", "list", { label: "report", tone: "green" }),
              ],
            },
            spot: ["skills", "input"],
          },
        ],
        outcome: "The model sees",
        prompt: "The line of the report skill says",
        task: "You ask for the monthly report. Pick each line. Find the line that makes the skill load.",
      },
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
        harness("harness", { at: [1, 1], label: "Harness" }),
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
        "Next: write a skill of your own, for a task that you explain again and again.",
      chapter: "recap",
      id: "recap",
      label: "What to keep",
      scene: scene(
        human("you", { at: [0, 1] }),
        harness("harness", { at: [1, 1], label: "Harness" }),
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
