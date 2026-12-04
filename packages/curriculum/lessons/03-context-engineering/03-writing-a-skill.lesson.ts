import { scene } from "@factories/scene/build";
import {
  app,
  contextWindow,
  human,
  instructions,
  link,
  model,
  packet,
} from "@factories/scene/kit";
import { defineLesson } from "../../src/define-lesson.ts";

export default defineLesson({
  difficulty: "beginner",
  id: "writing-a-skill",
  metrics: [
    { id: "explained", label: "Times you explained it" },
    { id: "always", label: "Sent with every call", unit: "tokens" },
    { id: "loaded", label: "Loaded for this task", unit: "tokens" },
    { id: "fires", label: "Loads when it should" },
  ],
  minutes: 9,
  module: "03-context-engineering",
  reviewedAt: "2026-12-04",
  steps: [
    {
      body: [
        "Every Friday you ask your agent for the update to a client. Every Friday you first explain the same things.",
        "Take the figures from the project sheet. Start with the changes. Leave out the internal notes. Use one page only. After you say these things, the agent does the task well.",
      ],
      callout:
        "A procedure that you explain again and again is a skill that nobody wrote yet.",
      changed: [],
      chapter: "setup",
      id: "the-task-you-keep-explaining",
      label: "The task you keep explaining",
      metrics: { always: 300, explained: 6, fires: "—", loaded: 0 },
      scene: scene(
        human("you", { at: [0, 1] }),
        app("harness", { at: [1, 1], block: "rack", label: "Harness" }),
        instructions("file", { at: [1, 0], label: "Instruction file" }),
        contextWindow("input", { at: [2, 1], label: "Context", level: 0.1 }),
        model("model", { at: [3, 1] }),
        link("ask", "you", "harness", { label: "ask" }),
        link("load", "file", "harness", { label: "loads" }),
        link("call", "harness", "input", { label: "call" }),
        link("read", "input", "model", { label: "reads" }),
        link("write", "model", "input", { label: "writes" }),
        packet("steps", "ask", { label: "the steps" })
      ),
    },
    {
      body: [
        {
          at: "model",
          text: "One Friday you are in a hurry, and you do not say the part about internal notes. The agent does what seems likely, and a note for your team goes into the draft.",
        },
        "A colleague asks the agent for the same update and gets a different result. The procedure exists only when you type it.",
        {
          at: "file",
          text: "The instruction file is the wrong place for the procedure. Every call would carry the Friday steps, also on each other day.",
        },
      ],
      callout:
        "Know-how that is in one head fails when that person forgets a line.",
      changed: ["You forget one step", "The agent guesses"],
      chapter: "problem",
      id: "it-lives-in-your-head",
      label: "It lives in your head",
      metrics: { always: 300, explained: 7, fires: "—", loaded: 0 },
      predict: {
        answer:
          "The agent does what seems likely. It keeps nothing from last Friday, and it cannot know that you left a step out.",
        options: [
          "It asks you about internal notes",
          "It does what seems likely",
          "It uses the steps of last Friday",
        ],
        question:
          "One Friday you are in a hurry. You do not say that internal notes stay out of the update. What does the agent do with those notes?",
        right: 1,
      },
      scene: scene(
        human("you", { at: [0, 1], highlight: true, note: "again" }),
        app("harness", { at: [1, 1], block: "rack", label: "Harness" }),
        instructions("file", { at: [1, 0], label: "Instruction file" }),
        contextWindow("input", { at: [2, 1], label: "Context", level: 0.1 }),
        model("model", {
          at: [3, 1],
          highlight: true,
          note: "guesses",
          tone: "red",
        }),
        link("ask", "you", "harness", { highlight: true, label: "ask" }),
        link("load", "file", "harness", { label: "loads" }),
        link("call", "harness", "input", { label: "call" }),
        link("read", "input", "model", { label: "reads" }),
        link("write", "model", "input", { label: "writes" }),
        packet("steps", "ask", { label: "one step short", tone: "red" })
      ),
    },
    {
      body: [
        {
          at: "you",
          text: "Do the task one more time and listen to what you must say. Those sentences are the body of the skill: the steps, in order, in plain words.",
        },
        {
          at: "model",
          text: "Leave out the things that the agent does right without help. It can write a clear sentence. It cannot know which sheet holds your figures, or that internal notes stay inside.",
        },
        {
          at: "skill",
          text: "Put the steps in a file, in a folder with a short name. That folder is the skill.",
        },
      ],
      callout:
        "Write only the things that the agent cannot know. Each extra line uses room when the skill loads.",
      changed: ["A new skill holds the steps"],
      chapter: "technique",
      id: "write-down-what-you-said",
      label: "Write the steps down from what you said",
      lever: {
        goal: {
          found:
            "The agent cannot know these two steps, so the body needs them. It writes full sentences without help, so that line only uses room.",
          reading: "short, and the agent guesses no step",
        },
        kind: "switches",
        otherwise: "the agent must guess a step",
        outcome: "The body is",
        prompt: "Lines in the body of the skill",
        rules: [
          {
            off: [2],
            on: [0, 1],
            reading: "short, and the agent guesses no step",
          },
          {
            on: [0, 1, 2],
            reading: "complete, with a line that the agent did not need",
          },
        ],
        switches: [
          { label: "Start with the changes", on: false },
          { label: "Use one page only", on: false },
          { label: "Write full sentences", on: true },
        ],
        task: "Each switch is one line in the body. Find the shortest body that leaves the agent no step to guess.",
      },
      metrics: { always: 300, explained: 7, fires: "—", loaded: 0 },
      predict: {
        answer:
          "Do the task one time with the agent and keep the things that you had to say. A thing that the agent did right without help needs no line.",
        options: [
          "Write all that you know about the task",
          "Do the task once and keep what you said",
          "Let the agent write its own steps",
        ],
        question:
          "You want to write the procedure for the agent. How do you find what the procedure must contain?",
        right: 1,
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        app("harness", { at: [1, 1], block: "rack", label: "Harness" }),
        instructions("file", { at: [1, 0], label: "Instruction file" }),
        instructions("skill", {
          at: [2, 0],
          highlight: true,
          label: "Update skill",
          note: "the steps",
          tone: "green",
        }),
        contextWindow("input", { at: [2, 1], label: "Context", level: 0.1 }),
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
          at: "skill",
          text: "A skill needs one more thing: a description. As you saw, the harness puts only that line in every call. From that line, the model decides whether to ask for the rest.",
        },
        {
          at: "model",
          text: "You write: helps with updates. On Friday you ask for the status note for the client. The model sees no match. It writes the note its own way, and you explain everything again.",
        },
      ],
      callout:
        "The body can be perfect. If the description does not match the ask, nobody reads the body.",
      changed: [
        "The skill has a short description",
        "The model finds no match",
        "The body stays in its folder",
      ],
      chapter: "problem",
      id: "too-vague-to-load",
      label: "Too vague to load",
      metrics: { always: 320, explained: 8, fires: "no", loaded: 0 },
      predict: {
        answer:
          "No. The model has only the line, and the line does not name a status note or a client. The model sees no match.",
        options: [
          "Yes, a status note is an update",
          "No, the line does not match the ask",
          "Yes, the model reads the body to check",
        ],
        question:
          "The description of the skill says: helps with updates. On Friday you ask for the status note for the client. Does the skill load?",
        right: 1,
      },
      scene: scene(
        human("you", { at: [0, 1], note: "again" }),
        app("harness", { at: [1, 1], block: "rack", label: "Harness" }),
        instructions("file", { at: [1, 0], label: "Instruction file" }),
        instructions("skill", {
          at: [2, 0],
          highlight: true,
          label: "Update skill",
          note: "vague line",
          tone: "red",
        }),
        contextWindow("input", { at: [2, 1], label: "Context", level: 0.1 }),
        model("model", { at: [3, 1], highlight: true, note: "no match" }),
        link("ask", "you", "harness", { label: "ask" }),
        link("load", "file", "harness", { label: "loads" }),
        link("call", "harness", "input", { label: "call" }),
        link("read", "input", "model", { label: "reads" }),
        link("write", "model", "input", { label: "writes" }),
        link("line", "skill", "input", { dashed: true, label: "description" }),
        packet("task", "ask", { label: "status note" })
      ),
    },
    {
      body: [
        {
          at: "skill",
          text: "A good description says two things: what the skill does, and when to use it. Write the second part in the words that people use when they ask.",
        },
        "So: writes the weekly update for a client from the project sheet. Use it when someone asks for a client update, a status note or the Friday mail.",
        {
          at: "model",
          text: "Now the ask matches. The model asks for the skill, and the harness loads the body.",
        },
      ],
      callout:
        "Describe the task and the moment, in the words of the person who asks. Put the main use first: a harness with many skills can cut the line short.",
      changed: [
        "The description names the task and the moment",
        "The body loads",
      ],
      chapter: "solution",
      id: "say-what-and-when",
      label: "Say what it does and when to use it",
      lever: {
        goal: {
          found:
            "The description names the weekly update only, and a contract mail is a different task. A good description also stays quiet at the right moment.",
          reading: "no match, and the skill stays quiet",
        },
        kind: "choice",
        options: [
          {
            label: "A client update",
            reading: "a match, and the body loads",
            spot: ["skill", "input"],
          },
          {
            label: "The Friday mail",
            reading: "a match, and the body loads",
            spot: ["skill", "input"],
          },
          {
            label: "A contract mail",
            reading: "no match, and the skill stays quiet",
            spot: ["model"],
          },
          {
            label: "A status note",
            reading: "a match, and the body loads",
            spot: ["skill", "input"],
          },
        ],
        outcome: "The model sees",
        prompt: "You ask for",
        task: "The skill has the description from the text. Pick each ask. Find the ask that does not load the skill.",
      },
      metrics: { always: 360, explained: 8, fires: "yes", loaded: 900 },
      predict: {
        answer:
          "What the skill does and when to use it, in the words that people use when they ask for that task.",
        options: [
          "What the skill does, in general words",
          "What the skill does and when to use it",
          "The first steps of the body",
        ],
        question:
          "The model has only one line to decide from. What must that line say to make the skill load on Friday?",
        right: 1,
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        app("harness", { at: [1, 1], block: "rack", label: "Harness" }),
        instructions("file", { at: [1, 0], label: "Instruction file" }),
        instructions("skill", {
          at: [2, 0],
          highlight: true,
          label: "Update skill",
          note: "what and when",
          tone: "green",
        }),
        contextWindow("input", { at: [2, 1], label: "Context", level: 0.16 }),
        model("model", { at: [3, 1], note: "update skill" }),
        link("ask", "you", "harness", { label: "ask" }),
        link("load", "file", "harness", { label: "loads" }),
        link("call", "harness", "input", { label: "call" }),
        link("read", "input", "model", { label: "reads" }),
        link("write", "model", "input", { label: "writes" }),
        link("line", "skill", "input", { highlight: true, label: "loads" }),
        packet("body", "line", { label: "the steps", tone: "green" })
      ),
    },
    {
      body: [
        {
          at: "skill",
          text: "To be safe, you make the description wider: use this for any writing for a client. Now the skill loads when you ask for a contract mail.",
        },
        {
          at: "model",
          text: "The agent starts from the project sheet and forces a contract into one page. A broad description costs twice: the body uses room in the wrong tasks, and its steps steer the wrong work.",
        },
        "Test a description with asks that must load the skill and with near misses that must not. Try each ask a few times. The model does not always choose the same way.",
      ],
      callout:
        "Test a description from both sides: the skill must load at the right moment, and stay quiet at the wrong moment.",
      changed: [
        "The description covers any client writing",
        "A contract mail loads the skill",
        "Its steps steer the wrong task",
      ],
      chapter: "trade-off",
      id: "too-broad",
      label: "Too broad: it loads for everything",
      lever: {
        goal: {
          found:
            "This description says where the skill stops: not for contracts or offers. A vague line never loads, and a broad line loads for all client writing.",
          reading: "loads for the update only",
        },
        kind: "choice",
        options: [
          {
            label: "Helps with updates",
            reading: "loads for neither",
            spot: ["skill"],
          },
          {
            label: "Any writing for a client",
            reading: "loads for both",
            spot: ["skill"],
          },
          {
            label: "Updates, not contracts",
            reading: "loads for the update only",
            spot: ["skill"],
          },
        ],
        outcome: "The skill",
        prompt: "The description says",
        task: "You test two asks: the Friday update and a contract mail. Pick each description. Find the description that passes both tests.",
      },
      metrics: { always: 360, explained: 8, fires: "too often", loaded: 900 },
      predict: {
        answer:
          "The skill loads, because a contract mail is writing for a client. Then the steps for the weekly update steer a task that they do not fit.",
        options: [
          "The skill loads and steers the wrong task",
          "The skill stays quiet",
          "The skill loads, and the agent ignores it",
        ],
        question:
          "To be safe, you change the description to: use this for any writing for a client. Then you ask for a contract mail. What happens?",
        right: 0,
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        app("harness", { at: [1, 1], block: "rack", label: "Harness" }),
        instructions("file", { at: [1, 0], label: "Instruction file" }),
        instructions("skill", {
          at: [2, 0],
          highlight: true,
          label: "Update skill",
          note: "any writing",
          tone: "red",
        }),
        contextWindow("input", {
          at: [2, 1],
          highlight: true,
          label: "Context",
          level: 0.16,
          tone: "red",
        }),
        model("model", { at: [3, 1], note: "wrong steps" }),
        link("ask", "you", "harness", { label: "ask" }),
        link("load", "file", "harness", { label: "loads" }),
        link("call", "harness", "input", { label: "call" }),
        link("read", "input", "model", { label: "reads" }),
        link("write", "model", "input", { label: "writes" }),
        link("line", "skill", "input", { highlight: true, label: "loads" }),
        packet("task", "ask", { label: "contract mail" }),
        packet("body", "line", { label: "the steps", tone: "red" })
      ),
    },
    {
      body: [
        {
          at: "skill",
          text: "The skill works, so you add to it: the price list for every client, the layout for the yearly review, the steps for an empty sheet.",
        },
        {
          at: "input",
          text: "The full body loads each time the agent uses the skill. On a usual Friday the agent now reads pages that it does not need. The important steps are somewhere in the middle.",
        },
      ],
      callout:
        "A skill body is a small instruction file: each line counts less as the body grows.",
      changed: [
        "The body is many pages long",
        "All of the body loads every Friday",
      ],
      chapter: "problem",
      id: "the-body-grows",
      label: "The body grows",
      metrics: { always: 360, explained: 8, fires: "yes", loaded: 5200 },
      scene: scene(
        human("you", { at: [0, 1] }),
        app("harness", { at: [1, 1], block: "rack", label: "Harness" }),
        instructions("file", { at: [1, 0], label: "Instruction file" }),
        instructions("skill", {
          at: [2, 0],
          highlight: true,
          label: "Update skill",
          note: "many pages",
          tone: "red",
        }),
        contextWindow("input", {
          at: [2, 1],
          highlight: true,
          label: "Context",
          level: 0.4,
          tone: "red",
        }),
        model("model", { at: [3, 1], note: "skims" }),
        link("ask", "you", "harness", { label: "ask" }),
        link("load", "file", "harness", { label: "loads" }),
        link("call", "harness", "input", { label: "call" }),
        link("read", "input", "model", { label: "reads" }),
        link("write", "model", "input", { label: "writes" }),
        link("line", "skill", "input", { highlight: true, label: "loads" }),
        packet("body", "line", { label: "all of it", tone: "red" })
      ),
    },
    {
      body: [
        {
          at: "extra",
          text: "Keep in the body only the steps of a usual Friday. Move the rest into separate files next to the body: the price list, the layout for the yearly review.",
        },
        {
          at: "skill",
          text: "In the body, say when to open each file: for a yearly review, read the review layout first. The agent opens a file only when the task is that case.",
        },
        "Keep the structure flat. The body points to each file directly. A file that only a different file names is easy to miss.",
      ],
      callout:
        "The body holds what every use needs. Files next to it hold what only some uses need.",
      changed: [
        "The body is short again",
        "The rare parts are in a file next to it",
      ],
      chapter: "solution",
      id: "move-the-rare-parts-out",
      label: "Move the rare parts out",
      lever: {
        goal: {
          found:
            "On a usual Friday the agent reads only the short body. The rare parts fill the context only on the Fridays that need them.",
          reading: "the body only",
        },
        kind: "choice",
        options: [
          {
            label: "A yearly review",
            reading: "the body and the review layout",
            spot: ["skill"],
          },
          {
            label: "A usual update",
            reading: "the body only",
            spot: ["skill"],
          },
          {
            label: "An update with prices",
            reading: "the body and the price list",
            spot: ["skill", "extra"],
          },
        ],
        outcome: "The agent reads",
        prompt: "This Friday you ask for",
        task: "Pick each Friday. Find the Friday on which the agent reads the least.",
      },
      metrics: { always: 360, explained: 8, fires: "yes", loaded: 1100 },
      predict: {
        answer:
          "Move them into separate files next to the body. The body says when to open each file, so the agent reads a file only in that case.",
        options: [
          "In the instruction file",
          "In files next to the body",
          "In a longer description",
        ],
        question:
          "The full body loads every Friday. It holds the Friday steps, the price list and the layout for the yearly review. Where do you put the rare parts?",
        right: 1,
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        app("harness", { at: [1, 1], block: "rack", label: "Harness" }),
        instructions("file", { at: [1, 0], label: "Instruction file" }),
        instructions("skill", { at: [2, 0], label: "Update skill" }),
        instructions("extra", {
          at: [3, 0],
          highlight: true,
          label: "Price list",
          note: "when needed",
          tone: "green",
        }),
        contextWindow("input", { at: [2, 1], label: "Context", level: 0.17 }),
        model("model", { at: [3, 1] }),
        link("ask", "you", "harness", { label: "ask" }),
        link("load", "file", "harness", { label: "loads" }),
        link("call", "harness", "input", { label: "call" }),
        link("read", "input", "model", { label: "reads" }),
        link("write", "model", "input", { label: "writes" }),
        link("line", "skill", "input", { label: "loads" }),
        link("points", "skill", "extra", {
          dashed: true,
          highlight: true,
          label: "points to",
        })
      ),
    },
    {
      body: [
        "A skill starts from a task that you explain again and again. Its body holds what you had to say, and nothing that the agent knew already.",
        "The description decides when the skill loads. Say what the skill does, when to use it and where it stops. A vague description never loads. A broad description loads everywhere.",
        "Keep the body short. Put the parts that only some uses need in files next to it. Test with real asks and with near misses.",
      ],
      callout:
        "Next: tools use room in the context too. Load every description at the start, or only when the task needs one?",
      changed: [],
      chapter: "recap",
      id: "recap",
      label: "What to keep",
      metrics: { always: 360, explained: 8, fires: "yes", loaded: 0 },
      scene: scene(
        human("you", { at: [0, 1] }),
        app("harness", { at: [1, 1], block: "rack", label: "Harness" }),
        instructions("file", { at: [1, 0], label: "Instruction file" }),
        instructions("skill", { at: [2, 0], label: "Update skill" }),
        instructions("extra", { at: [3, 0], label: "Price list" }),
        contextWindow("input", { at: [2, 1], label: "Context", level: 0.1 }),
        model("model", { at: [3, 1] }),
        link("ask", "you", "harness", { label: "ask" }),
        link("load", "file", "harness", { label: "loads" }),
        link("call", "harness", "input", { label: "call" }),
        link("read", "input", "model", { label: "reads" }),
        link("write", "model", "input", { label: "writes" }),
        link("line", "skill", "input", { dashed: true, label: "description" }),
        link("points", "skill", "extra", { dashed: true, label: "points to" })
      ),
    },
  ],
  subtitle:
    "From a procedure in your head to a skill that loads at the right moment",
  title: "Writing a skill from a task you keep explaining",
  volatility: "evergreen",
});
