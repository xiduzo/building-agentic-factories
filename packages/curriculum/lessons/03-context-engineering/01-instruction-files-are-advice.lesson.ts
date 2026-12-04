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
        "You start a new session with your agent. It knows nothing about how you work.",
        "It does not know the name of your product, the tone you write in, or that nothing goes to a customer before you have read it.",
      ],
      callout:
        "A new session is an empty input. What you taught the agent yesterday is gone.",
      changed: [],
      chapter: "setup",
      id: "every-session-starts-empty",
      label: "Every session starts empty",
      metrics: { always: 0, followed: "—", repeat: 0 },
      scene: scene(
        human("you", { at: [0, 1] }),
        app("harness", { at: [1, 1], label: "Harness" }),
        contextWindow("input", { at: [2, 1], label: "Input", level: 0.02 }),
        model("model", { at: [3, 1] }),
        link("ask", "you", "harness", { label: "ask" }),
        link("call", "harness", "input", { label: "call" }),
        link("read", "input", "model", { label: "reads" })
      ),
    },
    {
      body: [
        "So you explain it. Every session, again: our tone is plain, the product has this name, ask me before you send.",
        "When you forget one, the agent does what seems likely. It writes in the wrong tone, and you correct it once more.",
      ],
      callout:
        "Whatever you have to say in every session belongs somewhere else.",
      changed: ["You type the same rules in again"],
      chapter: "problem",
      id: "you-repeat-yourself",
      label: "You repeat yourself",
      metrics: { always: 0, followed: "when told", repeat: 12 },
      scene: scene(
        human("you", { at: [0, 1], highlight: true, note: "again" }),
        app("harness", { at: [1, 1], label: "Harness" }),
        contextWindow("input", { at: [2, 1], label: "Input", level: 0.08 }),
        model("model", { at: [3, 1] }),
        link("ask", "you", "harness", { highlight: true, label: "ask" }),
        link("call", "harness", "input", { label: "call" }),
        link("read", "input", "model", { label: "reads" }),
        packet("rules", "ask", { label: "the rules", tone: "red" })
      ),
    },
    {
      body: [
        "Write the rules down once, in a file. The harness reads that file at the start of every session and puts it at the top of the input.",
        "This is an instruction file. Most harnesses look for one under a fixed name.",
      ],
      callout:
        "An instruction file is text the harness adds to every call so you do not have to.",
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
          "Put them in a file that the harness adds to the input of every call.",
        question:
          "The model keeps nothing between sessions. Where could your rules live so that they are in every call?",
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        app("harness", { at: [1, 1], label: "Harness" }),
        instructions("file", {
          at: [1, 0],
          highlight: true,
          label: "Instruction file",
        }),
        contextWindow("input", { at: [2, 1], label: "Input", level: 0.1 }),
        model("model", { at: [3, 1] }),
        link("ask", "you", "harness", { label: "ask" }),
        link("load", "file", "harness", { highlight: true, label: "loads" }),
        link("call", "harness", "input", { label: "call" }),
        link("read", "input", "model", { label: "reads" })
      ),
    },
    {
      body: [
        "Now a new session starts with your rules already in it. The agent writes in your tone and asks before it sends.",
        "The file is shared. Everyone on the team who uses the agent gets the same rules, and a correction is made in one place.",
      ],
      callout:
        "Correct the file, not the agent. The next session reads the fix.",
      changed: ["The agent follows the rules without being told"],
      chapter: "solution",
      id: "there-every-time",
      label: "It is there every time",
      metrics: { always: 300, followed: "most", repeat: 0 },
      scene: scene(
        human("you", { at: [0, 1] }),
        app("harness", { at: [1, 1], label: "Harness" }),
        instructions("file", { at: [1, 0], label: "Instruction file" }),
        contextWindow("input", { at: [2, 1], label: "Input", level: 0.1 }),
        model("model", { at: [3, 1], highlight: true, note: "your tone" }),
        link("ask", "you", "harness", { label: "ask" }),
        link("load", "file", "harness", { label: "loads" }),
        link("call", "harness", "input", { label: "call" }),
        link("read", "input", "model", { highlight: true, label: "reads" })
      ),
    },
    {
      body: [
        "It works, so the file grows. Every mistake becomes a new line. Soon it holds the release steps, the report layout and the history of the project.",
        "All of it is sent with every call, needed or not. And the more rules there are, the less weight each one gets.",
      ],
      callout:
        "A long instruction file costs input on every call and gets followed less.",
      changed: ["The file is many pages long", "It fills part of every call"],
      chapter: "trade-off",
      id: "the-file-grows",
      label: "The file grows",
      metrics: { always: 9000, followed: "some", repeat: 0 },
      scene: scene(
        human("you", { at: [0, 1] }),
        app("harness", { at: [1, 1], label: "Harness" }),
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
          label: "Input",
          level: 0.45,
          tone: "red",
        }),
        model("model", { at: [3, 1], note: "skims" }),
        link("ask", "you", "harness", { label: "ask" }),
        link("load", "file", "harness", { label: "loads" }),
        link("call", "harness", "input", { highlight: true, label: "call" }),
        link("read", "input", "model", { label: "reads" })
      ),
    },
    {
      body: [
        "There is a second limit, and a short file does not fix it. The model reads the file as it reads everything: as text.",
        "It usually does what the text says. Nothing makes it. Deep in a long task, the line about asking before you send can lose out to the task in front of it.",
      ],
      callout:
        "An instruction file is advice. If a rule must always hold, the file is the wrong place.",
      changed: ["The file is short again", "One rule is still ignored"],
      chapter: "insight",
      id: "advice-not-a-rule",
      label: "Advice, not a rule",
      metrics: { always: 300, followed: "most", repeat: 0 },
      scene: scene(
        human("you", { at: [0, 1] }),
        app("harness", { at: [1, 1], label: "Harness" }),
        instructions("file", { at: [1, 0], label: "Instruction file" }),
        contextWindow("input", { at: [2, 1], label: "Input", level: 0.1 }),
        model("model", {
          at: [3, 1],
          highlight: true,
          note: "may ignore",
          tone: "red",
        }),
        link("ask", "you", "harness", { label: "ask" }),
        link("load", "file", "harness", { label: "loads" }),
        link("call", "harness", "input", { label: "call" }),
        link("read", "input", "model", { dashed: true, label: "reads" })
      ),
    },
    {
      body: [
        "An instruction file puts your standing rules in every call. Keep it short: only what every task needs.",
        "Know-how for one kind of task does not belong in it. The next lesson gives that a place of its own.",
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
        app("harness", { at: [1, 1], label: "Harness" }),
        instructions("file", { at: [1, 0], label: "Instruction file" }),
        contextWindow("input", { at: [2, 1], label: "Input", level: 0.1 }),
        model("model", { at: [3, 1] }),
        link("ask", "you", "harness", { label: "ask" }),
        link("load", "file", "harness", { label: "loads" }),
        link("call", "harness", "input", { label: "call" }),
        link("read", "input", "model", { label: "reads" })
      ),
    },
  ],
  subtitle: "Where standing rules live, and why they are not enforced",
  title: "Instruction files are advice",
  volatility: "evergreen",
});
