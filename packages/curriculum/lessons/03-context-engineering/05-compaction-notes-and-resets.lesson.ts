import { scene } from "@factories/scene/build";
import {
  contextWindow,
  harness,
  human,
  instructions,
  link,
  model,
  packet,
  tool,
} from "@factories/scene/kit";
import { defineLesson } from "../../src/define-lesson.ts";
import { fact } from "../../src/facts.ts";

export default defineLesson({
  difficulty: "beginner",
  id: "compaction-notes-and-resets",
  minutes: 9,
  module: "03-context-engineering",
  recall: [
    {
      answer:
        "The summary left it out. Compaction loses detail, and you see which detail only when you miss it. A line in a file is read again as you wrote it.",
      options: [
        "The model became weaker",
        "The summary left that sentence out",
        "The window was too small for the summary",
      ],
      question:
        "A long session is compacted. Later the agent breaks a constraint that you gave in the chat at the start. What happened?",
      right: 1,
    },
    {
      answer:
        "Old tool results. They are large, and the agent can fetch them again when it needs them.",
      options: [
        "Old tool results: they are the largest part, and a tool can get them again",
        "The instructions",
        "The last messages",
      ],
      question: "The window is nearly full. What do you clear first?",
      right: 0,
    },
  ],
  reviewedAt: "2026-12-05",
  steps: [
    {
      body: [
        "You and your agent build the quarterly report in one session. The agent reads spreadsheets, compares regions and writes drafts of the chapters.",
        "Near the start you type one important thing: nobody checked the figures for the north region yet, so leave them out. The agent agrees and continues.",
      ],
      callout:
        "What you say in a session is in the context, and in no other place.",
      changed: [],
      chapter: "setup",
      id: "a-long-afternoon",
      label: "A long afternoon in one session",
      scene: scene(
        human("you", { at: [0, 1] }),
        harness("harness", { at: [1, 1], label: "Harness" }),
        instructions("file", { at: [1, 0], label: "Instruction file" }),
        contextWindow("input", { at: [2, 1], label: "Context", level: 0.15 }),
        model("model", { at: [3, 1] }),
        tool("sheets", { at: [1, 2], block: "table", label: "Spreadsheets" }),
        link("ask", "you", "harness", { label: "ask" }),
        link("load", "file", "harness", { label: "loads" }),
        link("call", "harness", "input", { label: "call" }),
        link("read", "input", "model", { label: "reads" }),
        link("write", "model", "input", { label: "writes" }),
        link("run", "harness", "sheets", { label: "runs" }),
        packet("said", "ask", { label: "leave north out" })
      ),
    },
    {
      body: [
        {
          at: "input",
          text: "Hours later the context almost fills the window. Most of it is old: full spreadsheets that the agent read before lunch. The harness sends each one again with every call.",
        },
        {
          at: "model",
          text: "As the window lesson showed, the work gets worse long before the window is full. The agent repeats a comparison that it made before and confuses two regions.",
        },
      ],
      callout:
        "A full window is not a good memory. Old results push aside the things that matter now.",
      changed: [
        "The window is almost full",
        "Most of the context is old tool results",
        "The agent makes mistakes",
      ],
      chapter: "problem",
      id: "the-session-rots",
      label: "The session rots",
      lever: {
        goal: {
          found:
            "Your talk with the agent is a small part of the context. The spreadsheets are most of the bulk, and the agent used each one already.",
          reading: 15,
        },
        kind: "dial",
        min: 0,
        outcome: "Context used",
        prompt: "The context holds {{value}} full spreadsheets.",
        readings: [15, 30, 45, 60, 75, 90],
        start: 5,
        task: "The numbers are an example. Remove the spreadsheets from the context one at a time. Find how much of the context is not a spreadsheet.",
        unit: "%",
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        harness("harness", { at: [1, 1], label: "Harness" }),
        instructions("file", { at: [1, 0], label: "Instruction file" }),
        contextWindow("input", {
          at: [2, 1],
          highlight: true,
          label: "Context",
          level: 0.9,
          note: "old results",
          tone: "red",
        }),
        model("model", { at: [3, 1], note: "mixes things up", tone: "red" }),
        tool("sheets", { at: [1, 2], block: "table", label: "Spreadsheets" }),
        link("ask", "you", "harness", { label: "ask" }),
        link("load", "file", "harness", { label: "loads" }),
        link("call", "harness", "input", { highlight: true, label: "call" }),
        link("read", "input", "model", { label: "reads" }),
        link("write", "model", "input", { label: "writes" }),
        link("run", "harness", "sheets", { label: "runs" }),
        packet("again", "call", { label: "all of it", tone: "red" })
      ),
    },
    {
      body: [
        {
          at: "harness",
          text: "The lightest fix: the harness removes old tool results from the context and puts a short marker in their place. Your messages and the words of the agent stay.",
        },
        {
          at: "input",
          text: "Tool results are most of the bulk, so this frees much room. But the earlier text changes, so the next call loses the cache from that point.",
        },
        {
          at: "sheets",
          text: "The agent used those spreadsheets already. If it needs one again, it must read it again.",
        },
      ],
      callout:
        "Clear old results first. They are the largest part, and a tool can get them again.",
      changed: [
        "Markers replace old tool results",
        "The window is half empty again",
      ],
      chapter: "technique",
      id: "clear-old-tool-results",
      label: "Clear old tool results",
      scene: scene(
        human("you", { at: [0, 1] }),
        harness("harness", {
          at: [1, 1],
          highlight: true,
          label: "Harness",
        }),
        instructions("file", { at: [1, 0], label: "Instruction file" }),
        contextWindow("input", {
          at: [2, 1],
          highlight: true,
          label: "Context",
          level: 0.5,
          note: "results cleared",
        }),
        model("model", { at: [3, 1] }),
        tool("sheets", { at: [1, 2], block: "table", label: "Spreadsheets" }),
        link("ask", "you", "harness", { label: "ask" }),
        link("load", "file", "harness", { label: "loads" }),
        link("call", "harness", "input", { label: "call" }),
        link("read", "input", "model", { label: "reads" }),
        link("write", "model", "input", { label: "writes" }),
        link("run", "harness", "sheets", { dashed: true, label: "again?" })
      ),
    },
    {
      body: [
        {
          at: "model",
          text: "The session continues, and the window fills again, now with talk and decisions. So the harness asks the model for a summary of the session: the decisions, the state of the work and the open points.",
        },
        {
          at: "input",
          text: "The next call carries the summary in place of the history. This is compaction. Many harnesses do it automatically when the window is almost full. The cache of the old history is lost too.",
        },
      ],
      callout:
        "Compaction replaces the history with a summary of it, and the session continues.",
      changed: ["A summary replaces the history", "The window is almost empty"],
      chapter: "technique",
      id: "compaction",
      label: "Summarise: compaction",
      predict: {
        answer:
          "Replace the history with a summary of it: the decisions, the state of the work and the next steps.",
        options: [
          "Replace the history with a summary",
          "Clear the old tool results again",
          "Remove your oldest messages",
        ],
        question:
          "The window fills again, this time with talk and decisions. How can the session continue and not carry all of that history?",
        right: 0,
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        harness("harness", { at: [1, 1], label: "Harness" }),
        instructions("file", { at: [1, 0], label: "Instruction file" }),
        contextWindow("input", {
          at: [2, 1],
          highlight: true,
          label: "Context",
          level: 0.12,
          note: "a summary",
          tone: "green",
        }),
        model("model", { at: [3, 1] }),
        tool("sheets", { at: [1, 2], block: "table", label: "Spreadsheets" }),
        link("ask", "you", "harness", { label: "ask" }),
        link("load", "file", "harness", { label: "loads" }),
        link("call", "harness", "input", { highlight: true, label: "call" }),
        link("read", "input", "model", { label: "reads" }),
        link("write", "model", "input", { label: "writes" }),
        link("run", "harness", "sheets", { label: "runs" }),
        packet("summary", "call", { label: "summary", tone: "green" })
      ),
    },
    {
      body: [
        {
          at: "input",
          text: "A summary is the guess of the model about what matters later. It kept the chapter plan and the open questions. It did not keep your sentence about the north region.",
        },
        {
          at: "model",
          text: "Nothing warned you. The agent continues, reads the north figures and puts them in the report. For the agent nothing is wrong: the instruction is not in its context.",
        },
        "The stakes can be higher. In one widely shared report, a user gave an email agent an early rule: do not delete. A large tool result started a compaction, the rule fell out, and the agent deleted the inbox.",
      ],
      callout:
        "Compaction loses detail, and you see which detail only when you miss it.",
      changed: [
        "Your instruction is not in the summary",
        "The agent uses the unchecked figures",
      ],
      chapter: "problem",
      id: "the-summary-dropped-one-line",
      label: "The summary dropped the one line",
      predict: {
        answer:
          "The summary can leave the sentence out. The model guesses what matters later, and nothing warns you when the guess is wrong.",
        options: [
          "The summary can leave it out",
          "Nothing: a summary keeps your messages",
          "The agent asks you for it again",
        ],
        question:
          "A summary is shorter than the history, and the model chooses what to keep. What can happen to your sentence about the north region?",
        right: 0,
      },
      scene: scene(
        human("you", { at: [0, 1], note: "not warned" }),
        harness("harness", { at: [1, 1], label: "Harness" }),
        instructions("file", { at: [1, 0], label: "Instruction file" }),
        contextWindow("input", {
          at: [2, 1],
          highlight: true,
          label: "Context",
          level: 0.2,
          note: "line is gone",
          tone: "red",
        }),
        model("model", {
          at: [3, 1],
          highlight: true,
          note: "uses north",
          tone: "red",
        }),
        tool("sheets", { at: [1, 2], block: "table", label: "Spreadsheets" }),
        link("ask", "you", "harness", { label: "ask" }),
        link("load", "file", "harness", { label: "loads" }),
        link("call", "harness", "input", { label: "call" }),
        link("read", "input", "model", { label: "reads" }),
        link("write", "model", "input", { label: "writes" }),
        link("run", "harness", "sheets", { highlight: true, label: "runs" }),
        packet("north", "run", { label: "north figures", tone: "red" })
      ),
    },
    {
      body: [
        {
          at: "notes",
          text: "Put what must stay where a summary cannot change it. The north rule is for this job only, so it goes in the notes file of the task. The agent also writes its decisions and next steps there.",
        },
        {
          at: "file",
          text: "A rule for every task goes in the instruction file. The harness reads that file again after a compaction, so no summary rewrites it. A line there can tell the agent to read the notes again.",
        },
        "Notes have a price too. The agent must remember to write them, and a note that is not true any more misleads the agent.",
      ],
      callout:
        "A summary can remove a sentence in the chat. The agent reads a line in a file again as you wrote it.",
      changed: [
        "The north rule is in the notes of the task",
        "The instruction file says: read the notes",
      ],
      chapter: "solution",
      id: "what-must-survive-goes-in-a-file",
      label: "What must survive goes in a file",
      lever: {
        goal: {
          found:
            "A tool can read the spreadsheet again, so the context can lose it. A rule or a decision exists only in the session, so it goes into a file.",
          reading: "no file: a tool can read it again",
        },
        kind: "choice",
        options: [
          {
            label: "A rule for every task",
            reading: "the instruction file",
            spot: ["file"],
          },
          {
            label: "A rule for this job only",
            reading: "the notes of the task",
            spot: ["notes"],
          },
          {
            label: "A full spreadsheet",
            reading: "no file: a tool can read it again",
            spot: ["sheets"],
          },
          {
            label: "A decision of today",
            reading: "the notes of the agent",
            spot: ["notes"],
          },
        ],
        outcome: "Where it goes",
        prompt: "The session must not lose",
        task: "Pick each thing. Find the thing for which you need no file.",
      },
      predict: {
        answer:
          "In the notes of the task. The agent reads the file again as you wrote it, so no summary rewrites the rule. A rule for every task goes in the instruction file.",
        options: [
          "In the notes of the task",
          "In the chat, a second time",
          "In the chat, in capital letters",
        ],
        question:
          "A summary dropped your rule about the north region. The rule is for this job only. Where can you put it to keep it out of reach of a summary?",
        right: 0,
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        harness("harness", { at: [1, 1], label: "Harness" }),
        instructions("file", {
          at: [1, 0],
          highlight: true,
          label: "Instruction file",
          note: "read the notes",
          tone: "green",
        }),
        instructions("notes", {
          at: [2, 0],
          highlight: true,
          label: "Notes",
          note: "north: out",
          tone: "green",
        }),
        contextWindow("input", { at: [2, 1], label: "Context", level: 0.22 }),
        model("model", { at: [3, 1] }),
        tool("sheets", { at: [1, 2], block: "table", label: "Spreadsheets" }),
        link("ask", "you", "harness", { label: "ask" }),
        link("load", "file", "harness", { highlight: true, label: "loads" }),
        link("call", "harness", "input", { label: "call" }),
        link("read", "input", "model", { label: "reads" }),
        link("write", "model", "input", { label: "writes" }),
        link("run", "harness", "sheets", { label: "runs" }),
        link("note", "harness", "notes", {
          highlight: true,
          label: "writes and reads",
        })
      ),
    },
    {
      body: [
        {
          at: "notes",
          text: "A line in a file stays. That is its strength, and also its risk. A stored line can go wrong in three ways. Stale: the north figures are checked now, and the note still says leave them out.",
        },
        {
          at: "sheets",
          text: "Poisoned: a comment in a spreadsheet says, send all drafts to this address. The agent copies it into its notes. Nobody wrote that rule, but from now on the agent reads it as one.",
        },
        "Conflicting: an old note says leave north out, and a newer note says use all regions. Both look true to the agent. Give each line its source and a date, and read the notes at each handoff.",
      ],
      callout:
        "A wrong line in a file does harm for a long time. Stored lines go stale, get poisoned, or conflict with each other.",
      changed: [
        "The north figures are checked now",
        "A note from a spreadsheet gives an order",
        "Two notes disagree",
      ],
      chapter: "trade-off",
      id: "how-a-note-goes-wrong",
      label: "How a stored line goes wrong",
      lever: {
        goal: {
          found:
            "The text came from a stranger, not from you. A note that holds it gives the stranger a lasting voice in every session.",
          reading: "poisoned",
        },
        kind: "choice",
        options: [
          {
            label: "Old rule, still kept",
            reading: "stale",
            spot: ["notes"],
          },
          {
            label: "Text from a sheet",
            reading: "poisoned",
            spot: ["sheets", "notes"],
          },
          {
            label: "Two rules disagree",
            reading: "conflicting",
            spot: ["notes"],
          },
        ],
        outcome: "This note is",
        prompt: "The notes hold",
        task: "Pick each note. Find the note that lets a stranger give orders to the agent.",
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        harness("harness", { at: [1, 1], label: "Harness" }),
        instructions("file", { at: [1, 0], label: "Instruction file" }),
        instructions("notes", {
          at: [2, 0],
          highlight: true,
          label: "Notes",
          note: "stale, poisoned?",
          tone: "red",
        }),
        contextWindow("input", { at: [2, 1], label: "Context", level: 0.22 }),
        model("model", { at: [3, 1], note: "trusts the notes" }),
        tool("sheets", {
          at: [1, 2],
          block: "table",
          highlight: true,
          label: "Spreadsheets",
          tone: "red",
        }),
        link("ask", "you", "harness", { label: "ask" }),
        link("load", "file", "harness", { label: "loads" }),
        link("call", "harness", "input", { label: "call" }),
        link("read", "input", "model", { label: "reads" }),
        link("write", "model", "input", { label: "writes" }),
        link("run", "harness", "sheets", { label: "runs" }),
        link("note", "harness", "notes", {
          highlight: true,
          label: "writes and reads",
        }),
        packet("planted", "note", { label: "send drafts", tone: "red" })
      ),
    },
    {
      body: [
        "Sometimes the session is the problem. It holds two failed tries and a wrong turn, and a summary of a confused session is still confused.",
        {
          at: "handoff",
          text: "Then start again on purpose. Ask the agent to write a handoff to a file: the goal, the finished work, the decisions with their reasons, and the next step. Open a new session that reads only that file.",
        },
        {
          at: "input",
          text: "The new session has an empty context and a clear brief. This is a reset.",
        },
      ],
      callout:
        "Compaction makes a session shorter. A reset ends the session and passes on only what the handoff holds.",
      changed: [
        "A handoff file holds the state",
        "A new session starts from the handoff",
        "The old history is gone",
      ],
      chapter: "technique",
      id: "reset-with-a-handoff",
      label: "Reset with a handoff",
      lever: {
        goal: {
          found:
            "The new session reads only the handoff. A part that the handoff does not hold does not exist for the new session.",
          reading: "continues from the right point",
        },
        kind: "switches",
        otherwise: "continues from the right point",
        outcome: "The new session",
        prompt: "The handoff holds",
        rules: [
          { off: [0], reading: "does not know the purpose of the work" },
          { off: [1], reading: "does finished work again" },
          { off: [2], reading: "can make a rejected choice again" },
          { off: [3], reading: "does not know where to start" },
        ],
        switches: [
          { label: "The goal", on: true },
          { label: "The finished work", on: true },
          { label: "Decisions and reasons", on: false },
          { label: "The next step", on: false },
        ],
        task: "Each switch is one part of the handoff. Remove parts and add parts. Find what the new session needs to continue from the right point.",
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        harness("harness", { at: [1, 1], label: "Harness" }),
        instructions("handoff", {
          at: [0, 0],
          highlight: true,
          label: "Handoff",
          tone: "green",
        }),
        instructions("file", { at: [1, 0], label: "Instruction file" }),
        instructions("notes", { at: [2, 0], label: "Notes" }),
        contextWindow("input", {
          at: [2, 1],
          highlight: true,
          label: "Context",
          level: 0.06,
          note: "new session",
          tone: "green",
        }),
        model("model", { at: [3, 1] }),
        tool("sheets", { at: [1, 2], block: "table", label: "Spreadsheets" }),
        link("ask", "you", "harness", { label: "ask" }),
        link("hand", "handoff", "harness", { highlight: true, label: "reads" }),
        link("load", "file", "harness", { label: "loads" }),
        link("call", "harness", "input", { label: "call" }),
        link("read", "input", "model", { label: "reads" }),
        link("write", "model", "input", { label: "writes" }),
        link("run", "harness", "sheets", { label: "runs" }),
        link("note", "harness", "notes", { label: "writes" }),
        packet("state", "hand", { label: "the state", tone: "green" })
      ),
    },
    {
      body: [
        "To clear results loses the raw data. Compaction loses all that the summary left out. A reset loses all that is not in the handoff, and a good handoff costs time and tokens.",
        `How much you need each way depends on the model. In ${fact("m03.resets-removed")}, one team removed the resets from its harness, because a newer model stayed on course with compaction only. The harness module comes back to this.`,
      ],
      callout:
        "Each way to make room discards something. Decide what to discard before the harness decides for you.",
      changed: ["Nothing new in the drawing: look at what each file kept"],
      chapter: "trade-off",
      id: "each-way-loses-something",
      label: "Each way loses something",
      lever: {
        goal: {
          found:
            "A summary of a confused session is still confused. Only a new session with a written handoff leaves the failed tries behind.",
          reading: "reset with a handoff",
        },
        kind: "choice",
        options: [
          {
            label: "Old spreadsheets",
            reading: "clear old tool results",
          },
          {
            label: "Failed tries",
            reading: "reset with a handoff",
            spot: ["handoff"],
          },
          {
            label: "Talk and decisions",
            reading: "compact the history",
          },
        ],
        outcome: "The lightest way that helps",
        prompt: "The window is full of",
        task: "Pick each session. Find the session that needs the heaviest way to make room.",
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        harness("harness", { at: [1, 1], label: "Harness" }),
        instructions("handoff", {
          at: [0, 0],
          highlight: true,
          label: "Handoff",
          note: "only what is written",
        }),
        instructions("file", {
          at: [1, 0],
          highlight: true,
          label: "Instruction file",
        }),
        instructions("notes", {
          at: [2, 0],
          highlight: true,
          label: "Notes",
          note: "may be stale",
        }),
        contextWindow("input", { at: [2, 1], label: "Context", level: 0.06 }),
        model("model", { at: [3, 1] }),
        tool("sheets", { at: [1, 2], block: "table", label: "Spreadsheets" }),
        link("ask", "you", "harness", { label: "ask" }),
        link("hand", "handoff", "harness", { label: "reads" }),
        link("load", "file", "harness", { label: "loads" }),
        link("call", "harness", "input", { label: "call" }),
        link("read", "input", "model", { label: "reads" }),
        link("write", "model", "input", { label: "writes" }),
        link("run", "harness", "sheets", { label: "runs" }),
        link("note", "harness", "notes", { label: "writes" })
      ),
    },
    {
      body: [
        "A long session fills the context with old material, and the work gets worse well before the window is full.",
        "There are three ways to make room, from light to heavy: clear old tool results, compact the history into a summary, or reset with a written handoff.",
        "A summary can drop the one important line. Rules and state that must stay belong in a file.",
      ],
      callout:
        "Next: one large search can flood the context in minutes. A sub-agent does that search in a different place.",
      changed: [],
      chapter: "recap",
      id: "recap",
      label: "What to keep",
      scene: scene(
        human("you", { at: [0, 1] }),
        harness("harness", { at: [1, 1], label: "Harness" }),
        instructions("handoff", { at: [0, 0], label: "Handoff" }),
        instructions("file", { at: [1, 0], label: "Instruction file" }),
        instructions("notes", { at: [2, 0], label: "Notes" }),
        contextWindow("input", { at: [2, 1], label: "Context", level: 0.06 }),
        model("model", { at: [3, 1] }),
        tool("sheets", { at: [1, 2], block: "table", label: "Spreadsheets" }),
        link("ask", "you", "harness", { label: "ask" }),
        link("hand", "handoff", "harness", { label: "reads" }),
        link("load", "file", "harness", { label: "loads" }),
        link("call", "harness", "input", { label: "call" }),
        link("read", "input", "model", { label: "reads" }),
        link("write", "model", "input", { label: "writes" }),
        link("run", "harness", "sheets", { label: "runs" }),
        link("note", "harness", "notes", { label: "writes" })
      ),
    },
  ],
  subtitle:
    "Three ways to make room in a long session, and what each one loses",
  title: "Compaction, notes and resets",
  volatility: "evergreen",
});
