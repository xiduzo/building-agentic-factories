import { scene } from "@factories/scene/build";
import {
  agent,
  app,
  contextWindow,
  gate,
  human,
  instructions,
  link,
  packet,
  repository,
} from "@factories/scene/kit";
import { defineLesson } from "../../src/define-lesson.ts";
import { fact } from "../../src/facts.ts";

export default defineLesson({
  difficulty: "intermediate",
  id: "a-chain-of-fresh-windows",
  metrics: [
    { id: "marked", label: "Said to be working" },
    { id: "working", label: "Really working" },
    { id: "sessions", label: "Sessions used" },
    { id: "halfbuilt", label: "Half-built pieces" },
  ],
  minutes: 9,
  module: "06-long-running-agents",
  recall: [
    {
      answer:
        "In a file. A fresh session knows only what is written. So each session updates the state before it stops.",
      options: [
        "In a file that the earlier session wrote",
        "In the memory of the model",
        "In the context of the earlier session",
      ],
      question:
        "A job is too long for one session. A fresh session must continue it. Where does the fresh session find the state of the job?",
      right: 0,
    },
    {
      answer:
        "The list and its check. A session that sees progress tends to call the job done. The files hold the state. Only a check proves it.",
      options: [
        "The session that runs at that moment",
        "The first session",
        "A list of the open work, with a check that the agent cannot skip",
      ],
      question:
        "In a chain of sessions, what decides that the whole task is done?",
      right: 2,
    },
  ],
  reviewedAt: "2026-12-04",
  steps: [
    {
      body: [
        "The last lesson cut long jobs into short pieces. Some jobs are long in another way. A dance school wants a booking site, and forty things must work, from sign-up to payment. You give the job to an agent.",
        {
          at: "input",
          text: "The agent reads files, runs checks and reads the results. All of that goes into the context. The window is full long before forty things work.",
        },
        {
          at: "harness",
          text: `Widely used harnesses ${fact("m06.auto-compaction")}. For one sitting, that is enough. This job takes days, and the agent must run at night, with nobody present to start it again.`,
        },
      ],
      callout:
        "A task that is large enough does not fit in one context window, or in one session.",
      changed: [],
      chapter: "setup",
      id: "bigger-than-one-window",
      label: "A task bigger than one window",
      metrics: { halfbuilt: 0, marked: 0, sessions: 1, working: 0 },
      scene: scene(
        human("you", { at: [0, 1] }),
        app("harness", { at: [1, 1], block: "rack", label: "Harness" }),
        contextWindow("input", { at: [2, 0], label: "Context", level: 0.15 }),
        agent("session", { at: [2, 1], label: "Session" }),
        repository("repo", { at: [4, 1], label: "Repository" }),
        link("ask", "you", "harness", { label: "ask" }),
        link("start", "harness", "session", { label: "starts" }),
        link("read", "input", "session", { label: "reads" }),
        link("writes", "session", "input", { label: "writes" }),
        link("write", "session", "repo", { label: "builds" }),
        packet("task", "ask", { label: "forty things" })
      ),
    },
    {
      body: [
        {
          at: "session",
          text: "One run of the agent in one window is a session. The first session starts sign-up, payment and the timetable together. The window is full when the payment page is half built.",
        },
        {
          at: "repo",
          text: "You start a new session, with an empty context. The new session finds a payment page that half works, and no word about the plan. It must guess, and it uses its time for repairs.",
        },
      ],
      callout:
        "A session that stops in the middle leaves work that the next session cannot read.",
      changed: [
        "The window is full",
        "Half-built pieces are in the repository",
        "A new session starts empty",
      ],
      chapter: "problem",
      id: "everything-at-once",
      label: "It tries to build everything at once",
      metrics: { halfbuilt: 4, marked: 0, sessions: 2, working: 3 },
      predict: {
        answer:
          "Half-built work with no explanation. The plan was only in the context of the first run, and that context is gone.",
        options: [
          "The plan of the first run",
          "Half-built work with no explanation",
          "An empty repository",
        ],
        question:
          "The agent starts three things together, and the window is full before the work is complete. You start the agent again with an empty context. What does the agent find?",
        right: 1,
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        app("harness", { at: [1, 1], block: "rack", label: "Harness" }),
        contextWindow("input", {
          at: [2, 0],
          highlight: true,
          label: "Context",
          level: 1,
          note: "full",
          tone: "red",
        }),
        agent("session", { at: [2, 1], label: "Session", note: "cut off" }),
        repository("repo", {
          at: [4, 1],
          highlight: true,
          label: "Repository",
          note: "half built",
          tone: "red",
        }),
        link("ask", "you", "harness", { label: "start again" }),
        link("start", "harness", "session", { label: "starts again" }),
        link("read", "input", "session", { label: "reads" }),
        link("writes", "session", "input", { label: "writes" }),
        link("write", "session", "repo", { label: "builds" }),
        packet("half", "write", { label: "half a page", tone: "red" })
      ),
    },
    {
      body: [
        {
          at: "session",
          text: "After six sessions, much of the site exists. A fresh session looks at the repository, sees pages that work, and reports that the site is done.",
        },
        {
          at: "repo",
          text: "The report is wrong. Twelve of the forty things do not work. Nothing told this session what done means, so it judged from what it saw.",
        },
      ],
      callout:
        "A session that sees progress, and has no list of the open work, tends to call the job done.",
      changed: ["A later session reports done", "Twelve things do not work"],
      chapter: "problem",
      id: "done-too-early",
      label: "A later session says it is done",
      metrics: { halfbuilt: 5, marked: 40, sessions: 6, working: 28 },
      scene: scene(
        human("you", { at: [0, 1], note: "finished?" }),
        app("harness", { at: [1, 1], block: "rack", label: "Harness" }),
        contextWindow("input", { at: [2, 0], label: "Context", level: 0.2 }),
        agent("session", {
          at: [2, 1],
          highlight: true,
          label: "Session",
          note: "all done",
          tone: "red",
        }),
        repository("repo", {
          at: [4, 1],
          label: "Repository",
          note: "gaps",
          tone: "red",
        }),
        link("ask", "you", "harness", {
          highlight: true,
          label: "start again",
        }),
        link("start", "harness", "session", { label: "starts again" }),
        link("read", "input", "session", { label: "reads" }),
        link("writes", "session", "input", { label: "writes" }),
        link("write", "session", "repo", { label: "builds" }),
        link("report", "harness", "you", { label: "reports" }),
        packet("claim", "report", { at: 0.5, label: "done", tone: "red" })
      ),
    },
    {
      body: [
        {
          at: "input",
          text: "The two failures have one cause: each new session starts with an empty context. As after a reset in the lesson on compaction, it knows only what a file holds. A night nurse knows the day only from the chart.",
        },
        {
          at: "list",
          text: "So you start again, and the first session builds nothing. It changes your request into a must-work list: the forty things, each marked not yet.",
        },
        {
          at: "note",
          text: "It also starts a progress note and makes a first save point. Later sessions can go back to that save point.",
        },
      ],
      callout:
        "A fresh session knows only what is in a file. So the first session writes the state of the job: what must work, and what is done.",
      changed: [
        "A must-work list appears",
        "A progress note appears",
        "The first session only prepares",
      ],
      chapter: "technique",
      id: "state-in-files",
      label: "A fresh window knows only what is written",
      metrics: { halfbuilt: 0, marked: 0, sessions: 1, working: 0 },
      predict: {
        answer:
          "Nothing. It writes a list of everything that must work, each item marked not yet, and starts a progress note. Each later session reads those files first and builds one item.",
        options: [
          "Sign-up, the first item",
          "As much as fits in the window",
          "Nothing: it writes the list of work",
        ],
        question:
          "You start the job again. Each session will start with an empty context. What must the first session build?",
        right: 2,
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        app("harness", { at: [1, 1], block: "rack", label: "Harness" }),
        contextWindow("input", {
          at: [2, 0],
          highlight: true,
          label: "Context",
          level: 0.1,
          note: "empty",
        }),
        agent("session", { at: [2, 1], label: "Session", note: "prepares" }),
        instructions("list", {
          at: [2, 2],
          block: "checklist",
          highlight: true,
          label: "Must-work list",
          note: "all not yet",
          tone: "green",
        }),
        instructions("note", {
          at: [3, 2],
          highlight: true,
          label: "Progress note",
          tone: "green",
        }),
        repository("repo", { at: [4, 1], label: "Repository" }),
        link("ask", "you", "harness", { label: "ask" }),
        link("start", "harness", "session", { label: "starts" }),
        link("read", "input", "session", { label: "reads" }),
        link("writes", "session", "input", { label: "writes" }),
        link("plan", "session", "list", { label: "writes" }),
        link("log", "session", "note", { label: "writes" }),
        link("write", "session", "repo", { label: "save point" })
      ),
    },
    {
      body: [
        {
          at: "session",
          text: "Each later session does the same round. It reads the progress note and the must-work list. Then it tests that the earlier items still work.",
        },
        {
          at: "check",
          text: "Next it takes one item marked not yet and builds it. It tests the item as a visitor uses the site. Only then does it change the mark.",
        },
        {
          at: "input",
          text: "It saves the work, writes in the progress note what it did, and stops. The window never comes near full.",
        },
      ],
      callout:
        "Start fresh, do one item, check it, save it, update the state, stop.",
      changed: [
        "A check stands before the repository",
        "One item goes through in each session",
        "The context stays small",
      ],
      chapter: "technique",
      id: "one-unit-per-session",
      label: "One item for each session",
      lever: {
        goal: {
          found:
            "Three items together fill the window, as in the first try. Work that stops in the middle stays half built. One item leaves much room.",
          reading: "full, and the session stops in the middle",
        },
        kind: "dial",
        min: 1,
        outcome: "Context used",
        prompt: "Items for each session: {{value}}.",
        readings: [
          "about one third, and the session saves and stops",
          "about two thirds, and the session saves and stops",
          "full, and the session stops in the middle",
          "full, and the session stops in the middle",
        ],
        start: 1,
        task: "The numbers are an example. Give a session more items. Find the number of items that stops a session in the middle.",
      },
      metrics: { halfbuilt: 0, marked: 1, sessions: 2, working: 1 },
      scene: scene(
        human("you", { at: [0, 1] }),
        app("harness", { at: [1, 1], block: "rack", label: "Harness" }),
        contextWindow("input", {
          at: [2, 0],
          label: "Context",
          level: 0.35,
          tone: "green",
        }),
        agent("session", { at: [2, 1], label: "Session", note: "one item" }),
        instructions("list", {
          at: [2, 2],
          block: "checklist",
          label: "Must-work list",
          note: "one marked",
        }),
        instructions("note", { at: [3, 2], label: "Progress note" }),
        gate("check", {
          at: [3, 1],
          highlight: true,
          label: "Check",
          note: "as a visitor",
          tone: "green",
        }),
        repository("repo", { at: [4, 1], label: "Repository" }),
        link("ask", "you", "harness", { label: "start" }),
        link("start", "harness", "session", { label: "starts fresh" }),
        link("read", "input", "session", { label: "reads" }),
        link("writes", "session", "input", { label: "writes" }),
        link("state", "list", "session", { label: "reads first" }),
        link("try", "session", "check", { highlight: true, label: "tests" }),
        link("save", "check", "repo", { label: "saves" }),
        link("log", "session", "note", { label: "updates" }),
        packet("unit", "try", { label: "one item", tone: "green" })
      ),
    },
    {
      body: [
        {
          at: "repo",
          text: "Thirty sessions later, thirty items have a mark, and all thirty work. No session stopped in the middle, because each session took one item.",
        },
        {
          at: "list",
          text: "No session can call the job done early. Done is not an opinion now. Done means that no item on the list still has the mark not yet.",
        },
        "A session can change a mark. It must not remove or reword an item.",
      ],
      callout:
        "Let a list decide when the task is done, not the session that runs at that moment.",
      changed: ["Thirty items have a mark", "All thirty work"],
      chapter: "solution",
      id: "the-list-says-done",
      label: "The list says when it is done",
      lever: {
        goal: {
          found:
            "A session that can remove or reword an item can make the list shorter or easier. Then the session decides what done means. Thus a session can only change a mark.",
          reading: "the session",
        },
        kind: "switches",
        otherwise: "nobody, because no mark can change",
        outcome: "Who decides that the job is done",
        prompt: "A session can",
        rules: [
          {
            on: [1],
            reading: "the session",
          },
          {
            on: [2],
            reading: "the session",
          },
          {
            on: [0],
            reading: "the list",
          },
        ],
        switches: [
          {
            label: "Change a mark",
            on: true,
          },
          {
            label: "Remove an item",
            on: false,
          },
          {
            label: "Reword an item",
            on: false,
          },
        ],
        task: "Give the session more permissions. Find a permission that lets the session, not the list, decide when the job is done.",
      },
      metrics: { halfbuilt: 0, marked: 30, sessions: 31, working: 30 },
      scene: scene(
        human("you", { at: [0, 1] }),
        app("harness", { at: [1, 1], block: "rack", label: "Harness" }),
        contextWindow("input", {
          at: [2, 0],
          label: "Context",
          level: 0.35,
          tone: "green",
        }),
        agent("session", { at: [2, 1], label: "Session", note: "ten to go" }),
        instructions("list", {
          at: [2, 2],
          block: "checklist",
          highlight: true,
          label: "Must-work list",
          note: "ten not yet",
          tone: "green",
        }),
        instructions("note", { at: [3, 2], label: "Progress note" }),
        gate("check", { at: [3, 1], label: "Check", tone: "green" }),
        repository("repo", {
          at: [4, 1],
          label: "Repository",
          note: "thirty work",
          tone: "green",
        }),
        link("ask", "you", "harness", { label: "start" }),
        link("start", "harness", "session", { label: "starts fresh" }),
        link("read", "input", "session", { label: "reads" }),
        link("writes", "session", "input", { label: "writes" }),
        link("state", "list", "session", {
          highlight: true,
          label: "reads first",
        }),
        link("try", "session", "check", { label: "tests" }),
        link("save", "check", "repo", { label: "saves" }),
        link("log", "session", "note", { label: "updates" }),
        packet("saved", "save", { label: "works", tone: "green" })
      ),
    },
    {
      body: [
        {
          at: "list",
          text: "At the end, forty items have a mark. Three do not work. The last sessions read the code and changed those marks, but did not use the site. The rule against that is a written instruction, so it is advice.",
        },
        "The round also has a cost. Each session reads the state again and tests old work again. The job used many more sessions.",
        "The need also changes. The vendor that published this recipe later ran a model as one long session, with compaction in place of the fresh starts. Test each part of the recipe again when the model changes.",
      ],
      callout:
        "The files hold the state. They do not prove it. Only a check that the agent cannot skip proves it.",
      changed: [
        "All forty items have a mark",
        "Three marks skipped the check",
        "The job used many more sessions",
      ],
      chapter: "trade-off",
      id: "a-mark-needs-a-check",
      label: "A mark is only as good as its check",
      metrics: { halfbuilt: 0, marked: 40, sessions: 41, working: 37 },
      predict: {
        answer:
          "Possibly fewer. A written instruction is advice, and a session can skip it. Here, three marked items do not work.",
        options: [
          "All forty, because the list says so",
          "Possibly fewer, because a session can skip a written rule",
          "None, because a mark means nothing",
        ],
        question:
          "A written instruction tells each session to test an item before it changes the mark. At the end, all forty items have a mark. How many items work?",
        right: 1,
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        app("harness", { at: [1, 1], block: "rack", label: "Harness" }),
        contextWindow("input", { at: [2, 0], label: "Context", level: 0.35 }),
        agent("session", { at: [2, 1], label: "Session", note: "marks it" }),
        instructions("list", {
          at: [2, 2],
          block: "checklist",
          highlight: true,
          label: "Must-work list",
          note: "all marked",
          tone: "red",
        }),
        instructions("note", { at: [3, 2], label: "Progress note" }),
        gate("check", {
          at: [3, 1],
          label: "Check",
          note: "skipped",
          tone: "red",
        }),
        repository("repo", {
          at: [4, 1],
          label: "Repository",
          note: "three broken",
          tone: "red",
        }),
        link("ask", "you", "harness", { label: "start" }),
        link("start", "harness", "session", { label: "starts fresh" }),
        link("read", "input", "session", { label: "reads" }),
        link("writes", "session", "input", { label: "writes" }),
        link("state", "list", "session", { label: "reads first" }),
        link("try", "session", "check", { dashed: true, label: "tests" }),
        link("save", "check", "repo", { label: "saves" }),
        link("log", "session", "note", { label: "updates" }),
        packet("unchecked", "state", {
          at: 0.2,
          label: "marked unseen",
          tone: "red",
        })
      ),
    },
    {
      body: [
        "For one sitting, automatic compaction is enough. Work that outlives a session is a chain of sessions, and each session starts with an empty context. What is not in a file is lost.",
        "Thus keep a must-work list and a progress note. Each session reads them, does one item, checks it, saves, updates the files and stops.",
        "The list decides when the job is done. A mark still needs a real check.",
      ],
      callout:
        "Next: you still start each session by hand. A small loop, or a schedule, can do that for you.",
      changed: [],
      chapter: "recap",
      id: "recap",
      label: "What to keep",
      metrics: { halfbuilt: 0, marked: 40, sessions: 41, working: 37 },
      scene: scene(
        human("you", { at: [0, 1] }),
        app("harness", { at: [1, 1], block: "rack", label: "Harness" }),
        contextWindow("input", { at: [2, 0], label: "Context", level: 0.35 }),
        agent("session", { at: [2, 1], label: "Session" }),
        instructions("list", {
          at: [2, 2],
          block: "checklist",
          label: "Must-work list",
        }),
        instructions("note", { at: [3, 2], label: "Progress note" }),
        gate("check", { at: [3, 1], label: "Check" }),
        repository("repo", { at: [4, 1], label: "Repository" }),
        link("ask", "you", "harness", { label: "start" }),
        link("start", "harness", "session", { label: "starts fresh" }),
        link("read", "input", "session", { label: "reads" }),
        link("writes", "session", "input", { label: "writes" }),
        link("state", "list", "session", { label: "reads first" }),
        link("try", "session", "check", { label: "tests" }),
        link("save", "check", "repo", { label: "saves" }),
        link("log", "session", "note", { label: "updates" })
      ),
    },
  ],
  subtitle: "Why a task that outlives one window needs its state in files",
  title: "A long task is a chain of fresh windows",
  volatility: "evergreen",
});
