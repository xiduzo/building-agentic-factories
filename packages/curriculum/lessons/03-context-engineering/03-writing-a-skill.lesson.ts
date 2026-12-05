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
import { fact } from "../../src/facts.ts";

export default defineLesson({
  difficulty: "beginner",
  id: "writing-a-skill",
  metrics: [
    { id: "explained", label: "Times you explained it" },
    { id: "always", label: "Sent with every call", unit: "tokens" },
    { id: "loaded", label: "Loaded for this task", unit: "tokens" },
    { id: "fires", label: "Loads when it should" },
    { id: "tests", label: "Tests that pass" },
  ],
  minutes: 9,
  module: "03-context-engineering",
  recall: [
    {
      answer:
        "The tests. Then you know what the skill must fix, and you see when it works. Keep them next to the skill.",
      options: [
        "The full procedure, with each detail",
        "A long description",
        "The tests that show what the skill must fix",
      ],
      question:
        "You write a skill for a task that you explain each week. What do you write first?",
      right: 2,
    },
    {
      answer:
        "Only what the agent cannot know. Each extra line uses room when the skill loads.",
      options: [
        "All that you know about the subject",
        "Only the things that the agent cannot know",
        "General advice on good work",
      ],
      question: "Which lines belong in a skill?",
      right: 1,
    },
  ],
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
      metrics: { always: 300, explained: 6, fires: "—", loaded: 0, tests: "—" },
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
      metrics: { always: 300, explained: 7, fires: "—", loaded: 0, tests: "—" },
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
          at: "tests",
          text: "Before you write the body, write the tests. Write a few asks that must load the skill: a client update, a status note, the Friday mail. Write a few near misses that must not: a contract mail, an offer.",
        },
        {
          at: "model",
          text: "Add one check of the result: the update holds no internal notes. Run all the tests now, with no skill. The failures show what the skill must fix.",
        },
        `One model maker gives the same advice in its guide for skills: write at least ${fact("m03.skill-evals-first")} tests before the long text. Then the skill solves real problems.`,
      ],
      callout:
        "Write the tests before the skill. Then you know what the skill must fix, and you see when it works.",
      changed: [
        "A set of tests: asks, near misses, one check",
        "The tests run with no skill",
      ],
      chapter: "technique",
      id: "write-the-tests-first",
      label: "Write the tests first",
      lever: {
        goal: {
          found:
            "Asks that must load catch a skill that never loads. Near misses catch a skill that loads too often. The check catches a bad update.",
          reading: "tests both sides and the result",
        },
        kind: "switches",
        otherwise: "tests very little",
        outcome: "The set of tests",
        prompt: "In your tests",
        rules: [
          { on: [0, 1, 2], reading: "tests both sides and the result" },
          { off: [1], reading: "misses a skill that loads too often" },
          { off: [0], reading: "misses a skill that never loads" },
          { off: [2], reading: "misses a bad update" },
        ],
        switches: [
          { label: "Asks that must load", on: true },
          { label: "Near misses", on: false },
          { label: "A check of the result", on: true },
        ],
        task: "Each switch is one kind of test. Find the set that catches each way in which the skill can fail.",
      },
      metrics: {
        always: 300,
        explained: 7,
        fires: "—",
        loaded: 0,
        tests: "2 of 6",
      },
      predict: {
        answer:
          "Before the body. A run with no skill shows what fails today, so you write only what fixes it. The same tests show later that the skill works.",
        options: [
          "After the skill works",
          "Before you write the body",
          "When a colleague complains",
        ],
        question:
          "You want to write the Friday skill. When do you write the asks that test it?",
        right: 1,
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        app("harness", { at: [1, 1], block: "rack", label: "Harness" }),
        instructions("tests", {
          at: [0, 0],
          block: "checklist",
          highlight: true,
          label: "Tests",
          note: "asks and near misses",
          tone: "green",
        }),
        instructions("file", { at: [1, 0], label: "Instruction file" }),
        contextWindow("input", { at: [2, 1], label: "Context", level: 0.1 }),
        model("model", { at: [3, 1], note: "no skill yet" }),
        link("ask", "you", "harness", { label: "ask" }),
        link("try", "tests", "harness", {
          highlight: true,
          label: "test asks",
        }),
        link("load", "file", "harness", { label: "loads" }),
        link("call", "harness", "input", { label: "call" }),
        link("read", "input", "model", { label: "reads" }),
        link("write", "model", "input", { label: "writes" })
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
            "The agent cannot know which sheet holds the figures, or that internal notes stay inside, so the body needs these lines. It writes full sentences without help, so that line only uses room.",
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
          { label: "Figures: project sheet", on: false },
          { label: "Leave out internal notes", on: false },
          { label: "Write full sentences", on: true },
        ],
        task: "Each switch is one line in the body. Find the shortest body that leaves the agent no step to guess.",
      },
      metrics: {
        always: 300,
        explained: 7,
        fires: "—",
        loaded: 0,
        tests: "2 of 6",
      },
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
        instructions("tests", {
          at: [0, 0],
          block: "checklist",
          label: "Tests",
        }),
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
        link("try", "tests", "harness", { label: "test asks" }),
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
          text: "As the skills lesson showed, the model sees only the description until it asks for the skill. A vague line, such as helps with documents, never loads.",
        },
        "Say what the skill does and when to use it, in the words of the person who asks. So: writes the weekly update for a client from the project sheet. Use it for a client update, a status note or the Friday mail.",
        {
          at: "model",
          text: "Run the tests again. The three asks load the skill, the near misses stay quiet, and the update holds no internal notes.",
        },
      ],
      callout:
        "Describe the task and the moment, in the words of the person who asks. Put the main use first: a harness with many skills can cut the line short.",
      changed: [
        "The description names the task and the moment",
        "All the tests pass",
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
      metrics: {
        always: 360,
        explained: 8,
        fires: "yes",
        loaded: 900,
        tests: "6 of 6",
      },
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
        instructions("tests", {
          at: [0, 0],
          block: "checklist",
          label: "Tests",
        }),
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
        link("try", "tests", "harness", { label: "test asks" }),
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
        {
          at: "tests",
          text: "Your tests catch this: the near misses now load the skill. Run each ask a few times. The model does not always choose the same way.",
        },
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
            label: "Helps with documents",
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
      metrics: {
        always: 360,
        explained: 8,
        fires: "too often",
        loaded: 900,
        tests: "4 of 6",
      },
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
        instructions("tests", {
          at: [0, 0],
          block: "checklist",
          highlight: true,
          label: "Tests",
          note: "near misses fail",
          tone: "red",
        }),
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
        link("try", "tests", "harness", { label: "test asks" }),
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
          at: "extra",
          text: "The skill works, so it grows: a price list, the layout for the yearly review. As with the layers in the skills lesson, keep the usual steps in the body. Put the rare parts in files next to it.",
        },
        {
          at: "tests",
          text: "Run the tests after each change, to the description or to the body. A fix for one ask can break a different one.",
        },
        "When a real ask fails, add it to the tests. A colleague asks for the weekly client summary, and the skill stays quiet. That ask goes into the tests, and then you fix the description.",
      ],
      callout:
        "The tests are part of the skill. Keep them next to it, and run them after every change.",
      changed: [
        "The rare parts are in a file next to the body",
        "A real ask that failed is now a test",
      ],
      chapter: "insight",
      id: "change-then-test-again",
      label: "Change it, then run the tests again",
      lever: {
        goal: {
          found:
            "A fix in the chat helps one time. A test keeps the fix: each later change must pass that ask too.",
          reading: "each later change must pass it",
        },
        kind: "choice",
        options: [
          {
            label: "Fix it in the chat",
            reading: "fixed today, lost next Friday",
            spot: ["model"],
          },
          {
            label: "Add the ask to the tests",
            reading: "each later change must pass it",
            spot: ["tests"],
          },
          {
            label: "Write the skill again",
            reading: "new failures in other asks",
            spot: ["skill"],
          },
        ],
        outcome: "What happens",
        prompt: "A real ask did not load the skill. You",
        task: "Pick each way. Find the way that keeps the fix.",
      },
      metrics: {
        always: 360,
        explained: 8,
        fires: "yes",
        loaded: 1100,
        tests: "7 of 7",
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        app("harness", { at: [1, 1], block: "rack", label: "Harness" }),
        instructions("tests", {
          at: [0, 0],
          block: "checklist",
          highlight: true,
          label: "Tests",
          note: "one more ask",
          tone: "green",
        }),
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
        link("try", "tests", "harness", {
          highlight: true,
          label: "test asks",
        }),
        link("load", "file", "harness", { label: "loads" }),
        link("call", "harness", "input", { label: "call" }),
        link("read", "input", "model", { label: "reads" }),
        link("write", "model", "input", { label: "writes" }),
        link("line", "skill", "input", { label: "loads" }),
        link("points", "skill", "extra", { dashed: true, label: "points to" })
      ),
    },
    {
      body: [
        "A skill starts from a task that you explain again and again. Write the tests first: asks that must load it, near misses that must not, and a check of the result.",
        "The body holds what you had to say, and nothing that the agent knew already. The description says what the skill does, when to use it and where it stops.",
        "Run the tests after every change. When a real ask fails, add it to the tests.",
      ],
      callout:
        "Next: finding the right text at the moment the task needs it, with search, retrieval and tools that load late.",
      changed: [],
      chapter: "recap",
      id: "recap",
      label: "What to keep",
      metrics: {
        always: 360,
        explained: 8,
        fires: "yes",
        loaded: 0,
        tests: "7 of 7",
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        app("harness", { at: [1, 1], block: "rack", label: "Harness" }),
        instructions("tests", {
          at: [0, 0],
          block: "checklist",
          label: "Tests",
        }),
        instructions("file", { at: [1, 0], label: "Instruction file" }),
        instructions("skill", { at: [2, 0], label: "Update skill" }),
        instructions("extra", { at: [3, 0], label: "Price list" }),
        contextWindow("input", { at: [2, 1], label: "Context", level: 0.1 }),
        model("model", { at: [3, 1] }),
        link("ask", "you", "harness", { label: "ask" }),
        link("try", "tests", "harness", { label: "test asks" }),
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
