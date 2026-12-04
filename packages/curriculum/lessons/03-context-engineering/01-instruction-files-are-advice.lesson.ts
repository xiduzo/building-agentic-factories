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
  id: "instruction-files-are-advice",
  metrics: [
    { id: "always", label: "Sent with every call", unit: "tokens" },
    { id: "repeat", label: "Times you repeat yourself" },
    { id: "followed", label: "Rules followed" },
  ],
  minutes: 7,
  module: "03-context-engineering",
  reviewedAt: "2026-12-04",
  steps: [
    {
      body: [
        "You start a new session with your agent. The agent knows nothing about how you work.",
        "It does not know the name of your product or the tone of your text. It does not know that you read each text before it goes to a customer.",
      ],
      callout:
        "A new session starts with an empty context. The rules that you gave the agent yesterday are gone.",
      changed: [],
      chapter: "setup",
      id: "every-session-starts-empty",
      label: "Every session starts empty",
      metrics: { always: 0, followed: "—", repeat: 0 },
      scene: scene(
        human("you", { at: [0, 1] }),
        app("harness", { at: [1, 1], block: "rack", label: "Harness" }),
        contextWindow("input", { at: [2, 1], label: "Context", level: 0.02 }),
        model("model", { at: [3, 1] }),
        link("ask", "you", "harness", { label: "ask" }),
        link("call", "harness", "input", { label: "call" }),
        link("read", "input", "model", { label: "reads" }),
        link("write", "model", "input", { label: "writes" })
      ),
    },
    {
      body: [
        {
          at: "you",
          text: "So you explain the rules, and you do this in every session. Our tone is plain. The product has this name. Ask me before you send.",
        },
        {
          at: "model",
          text: "The model sees only the rules that you typed in this session. Without a rule, the agent does what seems likely, and you correct it again.",
        },
      ],
      callout:
        "The rules that you must say in every session belong in a different place.",
      changed: ["You type the same rules again"],
      chapter: "problem",
      id: "you-repeat-yourself",
      label: "You repeat yourself",
      lever: {
        goal: {
          found:
            "The agent follows a rule only when the rule is in the context of this session. Forget one rule, and the agent guesses that part.",
          reading: "follows all three rules",
        },
        kind: "switches",
        otherwise: "guesses where a rule is absent",
        outcome: "The agent",
        prompt: "Rules that you type in this session",
        rules: [
          { on: [0, 1, 2], reading: "follows all three rules" },
          { off: [0, 1, 2], reading: "guesses all of it" },
        ],
        switches: [
          { label: "Our tone is plain", on: false },
          { label: "The product name", on: true },
          { label: "Ask before you send", on: true },
        ],
        task: "Each switch is one rule. Find what you must type before the agent follows all three rules.",
      },
      metrics: { always: 0, followed: "when told", repeat: 12 },
      scene: scene(
        human("you", { at: [0, 1], highlight: true, note: "again" }),
        app("harness", { at: [1, 1], block: "rack", label: "Harness" }),
        contextWindow("input", { at: [2, 1], label: "Context", level: 0.08 }),
        model("model", { at: [3, 1] }),
        link("ask", "you", "harness", { highlight: true, label: "ask" }),
        link("call", "harness", "input", { label: "call" }),
        link("read", "input", "model", { label: "reads" }),
        link("write", "model", "input", { label: "writes" }),
        packet("rules", "ask", { label: "the rules", tone: "red" })
      ),
    },
    {
      body: [
        {
          at: "file",
          text: "Write the rules once, in a file. This is an instruction file. Most harnesses look for one under a fixed name.",
        },
        {
          at: "harness",
          text: "The harness reads that file at the start of every session. It puts the file at the top of the context.",
        },
      ],
      callout:
        "An instruction file is text that the harness adds to every call. You do not type it again.",
      changed: [
        "The rules are in a file",
        "The harness adds the file to every call",
      ],
      chapter: "technique",
      id: "write-it-down-once",
      label: "Write it down once",
      metrics: { always: 300, followed: "—", repeat: 0 },
      predict: {
        answer:
          "Put the rules in a file that the harness adds to the context of every call. The model keeps nothing, and the harness runs in every session.",
        options: [
          "In the model, which learns them in time",
          "In a file that the harness adds to each call",
          "In a longer first message that you type",
        ],
        question:
          "The model keeps nothing between sessions. Where can you put your rules to get them into every call?",
        right: 1,
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        app("harness", { at: [1, 1], block: "rack", label: "Harness" }),
        instructions("file", {
          at: [1, 0],
          highlight: true,
          label: "Instruction file",
        }),
        contextWindow("input", { at: [2, 1], label: "Context", level: 0.1 }),
        model("model", { at: [3, 1] }),
        link("ask", "you", "harness", { label: "ask" }),
        link("load", "file", "harness", { highlight: true, label: "loads" }),
        link("call", "harness", "input", { label: "call" }),
        link("read", "input", "model", { label: "reads" }),
        link("write", "model", "input", { label: "writes" })
      ),
    },
    {
      body: [
        {
          at: "model",
          text: "Now a new session starts with your rules in it. The agent writes in your tone and asks before it sends.",
        },
        {
          at: "file",
          text: "The team shares the file. Each person who uses the agent gets the same rules, and you make a correction in one place.",
        },
      ],
      callout:
        "Correct the file, not the agent. The next session reads the correction.",
      changed: ["The agent follows the rules, and you type none of them"],
      chapter: "solution",
      id: "there-every-time",
      label: "It is there every time",
      metrics: { always: 300, followed: "most", repeat: 0 },
      scene: scene(
        human("you", { at: [0, 1] }),
        app("harness", { at: [1, 1], block: "rack", label: "Harness" }),
        instructions("file", { at: [1, 0], label: "Instruction file" }),
        contextWindow("input", { at: [2, 1], label: "Context", level: 0.1 }),
        model("model", { at: [3, 1], highlight: true, note: "your tone" }),
        link("ask", "you", "harness", { label: "ask" }),
        link("load", "file", "harness", { label: "loads" }),
        link("call", "harness", "input", { label: "call" }),
        link("read", "input", "model", { highlight: true, label: "reads" }),
        link("write", "model", "input", { label: "writes" })
      ),
    },
    {
      body: [
        {
          at: "file",
          text: "The file works, so it grows. Each mistake becomes a new line. Soon the file holds the release steps, the report layout and the history of the project.",
        },
        {
          at: "input",
          text: "The harness sends all of the file with every call, also when the task does not need it. Each new rule gives less weight to all the rules.",
        },
      ],
      callout:
        "A long instruction file fills part of every context, and the model follows it less.",
      changed: [
        "The file is many pages long",
        "The file fills part of every call",
      ],
      chapter: "trade-off",
      id: "the-file-grows",
      label: "The file grows",
      lever: {
        goal: {
          found:
            "Every task needs the tone, so this line stays. The other lines help one kind of task only, and they fill part of every context.",
          reading: "every task needs it",
        },
        kind: "choice",
        options: [
          {
            label: "The release steps",
            reading: "one kind of task needs it",
            spot: ["file"],
          },
          {
            label: "Our tone is plain",
            reading: "every task needs it",
            spot: ["file"],
          },
          {
            label: "The report layout",
            reading: "one kind of task needs it",
            spot: ["file"],
          },
          {
            label: "The project history",
            reading: "few tasks need it",
            spot: ["file"],
          },
        ],
        outcome: "This line",
        prompt: "A line in the file",
        task: "You want a short file. Pick each line. Find the line that must stay in the file.",
      },
      metrics: { always: 9000, followed: "some", repeat: 0 },
      predict: {
        answer:
          "Each rule gets less weight. The model reads the full file on every call, and one rule among many is easy to miss.",
        options: [
          "Each rule gets more weight",
          "Each rule gets less weight",
          "Nothing changes for a rule",
        ],
        question:
          "The file works, so you add a line after each mistake. The file grows to many pages. What happens to the weight of each rule?",
        right: 1,
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        app("harness", { at: [1, 1], block: "rack", label: "Harness" }),
        instructions("file", {
          at: [1, 0],
          highlight: true,
          label: "Instruction file",
          note: "many pages",
          tone: "red",
        }),
        contextWindow("input", {
          at: [2, 1],
          highlight: true,
          label: "Context",
          level: 0.45,
          tone: "red",
        }),
        model("model", { at: [3, 1], note: "skims" }),
        link("ask", "you", "harness", { label: "ask" }),
        link("load", "file", "harness", { label: "loads" }),
        link("call", "harness", "input", { highlight: true, label: "call" }),
        link("read", "input", "model", { label: "reads" }),
        link("write", "model", "input", { label: "writes" })
      ),
    },
    {
      body: [
        "There is a second limit, and a short file does not remove it.",
        {
          at: "model",
          text: "The model reads the file as it reads all of the context: as text. It usually does what the text says, but nothing forces it.",
        },
        "Deep in a long task, the task in front of the model can win. Then the model ignores the line that says to ask before you send.",
      ],
      callout:
        "An instruction file is advice. If a rule must always hold, the file is the wrong place.",
      changed: ["The file is short again", "The model still ignores one rule"],
      chapter: "insight",
      id: "advice-not-a-rule",
      label: "Advice, not a rule",
      lever: {
        goal: {
          found:
            "This rule must always hold, and the file is only advice. A rule of this kind needs something that can enforce it.",
          reading: "a text goes to a customer unread",
        },
        kind: "choice",
        options: [
          {
            label: "Our tone is plain",
            reading: "you correct the tone in the draft",
          },
          {
            label: "The product name",
            reading: "you correct the name in the draft",
          },
          {
            label: "Ask before you send",
            reading: "a text goes to a customer unread",
          },
        ],
        outcome: "One miss means",
        prompt: "The model ignores this rule one time",
        task: "Pick each rule. Find the rule for which one miss is too many.",
      },
      metrics: { always: 300, followed: "most", repeat: 0 },
      predict: {
        answer:
          "No. The model reads each rule as text. It usually does what the text says, but nothing forces it.",
        options: [
          "Yes, each rule is in every call",
          "Yes, a short file is clear enough",
          "No, the model can ignore a rule",
        ],
        question:
          "You make the file short again. Each rule is in the context of every call. Does the agent now follow each rule every time?",
        right: 2,
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        app("harness", { at: [1, 1], block: "rack", label: "Harness" }),
        instructions("file", { at: [1, 0], label: "Instruction file" }),
        contextWindow("input", { at: [2, 1], label: "Context", level: 0.1 }),
        model("model", {
          at: [3, 1],
          highlight: true,
          note: "may ignore",
          tone: "red",
        }),
        link("ask", "you", "harness", { label: "ask" }),
        link("load", "file", "harness", { label: "loads" }),
        link("call", "harness", "input", { label: "call" }),
        link("read", "input", "model", { dashed: true, label: "reads" }),
        link("write", "model", "input", { dashed: true, label: "writes" })
      ),
    },
    {
      body: [
        "An instruction file puts your standing rules in every call. Keep the file short: only the rules that every task needs.",
        "Know-how for one kind of task does not belong in the file. The next lesson gives that know-how its own place.",
        "The file is advice. A rule that must never break needs something that can enforce it.",
      ],
      callout: "Next: skills, for know-how that should load only when needed.",
      changed: [],
      chapter: "recap",
      id: "recap",
      label: "What to keep",
      metrics: { always: 300, followed: "most", repeat: 0 },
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
        link("write", "model", "input", { label: "writes" })
      ),
    },
  ],
  subtitle: "Where standing rules live, and why they are not enforced",
  title: "Instruction files are advice",
  volatility: "evergreen",
});
