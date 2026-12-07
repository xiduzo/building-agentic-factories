import { scene } from "@factories/scene/build";
import {
  agent,
  check,
  contextWindow,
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
  minutes: 9,
  module: "06-long-running-agents",
  recall: [
    {
      answer:
        "In a file. A fresh run starts with an empty context, so it knows only what a file holds. Each run writes the state before it stops.",
      options: [
        "In a file that the earlier run wrote",
        "In a summary that the harness made by compaction",
        "In the repository, from the code that exists",
        "In the context that the harness kept from the last run",
      ],
      partly: [
        {
          at: 2,
          why: "The code does show what exists. It does not show the plan, the open work, or what done means.",
        },
      ],
      question:
        "A job is too long for one run. A fresh run must continue it. Where does the fresh run find the state of the job?",
      right: 0,
      wrong: [
        {
          at: 1,
          why: "Compaction makes a summary inside one run. A fresh run starts with an empty context and gets no such summary.",
        },
        {
          at: 3,
          why: "The harness keeps no context between runs. A fresh run starts with an empty context, and the context of the last run is gone.",
        },
      ],
    },
    {
      answer:
        "The list and its check. A list fixes what done means, and only a check proves each mark.",
      options: [
        "The newest run, when it sees that the pages work",
        "A list of the open work, with a check on each mark",
        "The progress note, when it says that all is built",
      ],
      question: "In a chain of runs, what decides that the whole task is done?",
      right: 1,
      wrong: [
        {
          at: 0,
          why: "An agent that sees pages that work tends to call the job done. It does not see the work that is absent.",
        },
        {
          at: 2,
          why: "An agent writes the note, so the note is an opinion. Nothing checks that all is built.",
        },
      ],
    },
  ],
  reviewedAt: "2026-12-04",
  steps: [
    {
      body: [
        "The last lesson cut long jobs into short pieces. Some jobs are long in another way. A dance school wants a booking site, and forty things must work, from sign-up to payment. You give the job to an agent.",
        {
          at: "input",
          text: "The agent reads files, runs checks and reads the results. All of that enters the context. The window is full long before forty things work.",
        },
        {
          at: "session",
          text: `Widely used harnesses ${fact("m06.auto-compaction")}. For one session with a person present, that is frequently enough. This job takes days, and the agent must run at night, with nobody present to start it again.`,
        },
      ],
      callout:
        "A task that is large enough does not fit in one window, or in one run.",
      chapter: "setup",
      id: "bigger-than-one-window",
      label: "A task bigger than one window",
      scene: scene(
        human("you", { at: [0, 1] }),
        contextWindow("input", { at: [2, 0], label: "Context", level: 0.15 }),
        agent("session", { at: [2, 1], label: "Agent" }),
        repository("repo", { at: [4, 1], label: "Repository" }),
        link("ask", "you", "session", { label: "ask" }),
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
          text: "The agent works until its window is full. That is one run. The first run starts sign-up, payment and the timetable together. The window is full when the payment page is half built.",
        },
        {
          at: "repo",
          text: "You start a new run, with an empty context. The new run finds a payment page that half works, and no word about the plan. It must guess, and it uses its time for repairs.",
        },
      ],
      callout:
        "A run that stops in the middle leaves work that the next run cannot read.",
      chapter: "problem",
      id: "everything-at-once",
      label: "It tries to build everything at once",
      predict: {
        answer:
          "Half-built work with no explanation. The plan was only in the context of the first run, and that context is gone.",
        options: [
          "A summary of the first run, made by compaction",
          "Half-built work, with no word about the plan",
          "The request, and a repository with no saved work",
        ],
        question:
          "The agent starts three things together, and the window is full before the work is complete. You start the agent again with an empty context. What does the new run have to work from?",
        right: 1,
        wrong: [
          {
            at: 0,
            why: "Compaction works inside one run. You started a new run, and its context is empty.",
          },
          {
            at: 2,
            why: "The files stay when a run stops. The work is there, half built. Only the plan is gone.",
          },
        ],
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        contextWindow("input", {
          at: [2, 0],
          highlight: true,
          label: "Context",
          level: 1,
          note: "full",
          tone: "red",
        }),
        agent("session", { at: [2, 1], label: "Agent", note: "cut off" }),
        repository("repo", {
          at: [4, 1],
          highlight: true,
          label: "Repository",
          note: "half built",
          tone: "red",
        }),
        link("ask", "you", "session", { label: "start again" }),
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
          text: "After six runs, much of the site exists. A fresh run looks at the repository, sees pages that work, and reports that the site is done.",
        },
        {
          at: "repo",
          text: "The report is wrong. Twelve of the forty things do not work. Nothing told the agent what done means, so it judged from what it saw.",
        },
      ],
      callout:
        "An agent that sees progress, and has no list of the open work, tends to call the job done.",
      chapter: "problem",
      id: "done-too-early",
      label: "A later run says it is done",
      scene: scene(
        human("you", { at: [0, 1], note: "finished?" }),
        contextWindow("input", { at: [2, 0], label: "Context", level: 0.2 }),
        agent("session", {
          at: [2, 1],
          highlight: true,
          label: "Agent",
          note: "all done",
          tone: "red",
        }),
        repository("repo", {
          at: [4, 1],
          label: "Repository",
          note: "gaps",
          tone: "red",
        }),
        link("ask", "you", "session", {
          highlight: true,
          label: "start again",
        }),
        link("read", "input", "session", { label: "reads" }),
        link("writes", "session", "input", { label: "writes" }),
        link("write", "session", "repo", { label: "builds" }),
        link("report", "session", "you", { label: "reports" }),
        packet("claim", "report", { at: 0.5, label: "done", tone: "red" })
      ),
    },
    {
      body: [
        {
          at: "input",
          text: "The two failures have one cause: each new run starts with an empty context. As after a reset in the lesson on compaction, it knows only what a file holds. A night nurse knows the day only from the chart.",
        },
        {
          at: "list",
          text: "So you start again, and the first run builds nothing. It changes your request into a must-work list: the forty things, each marked not yet.",
        },
        {
          at: "note",
          text: "It also starts a progress note and makes a first save point. Later runs can return to that save point.",
        },
      ],
      callout:
        "A fresh run knows only what is in a file. So the first run writes the state of the job: what must work, and what is done.",
      chapter: "technique",
      id: "state-in-files",
      label: "A fresh run knows only what a file holds",
      predict: {
        answer:
          "It builds nothing. It writes a list of everything that must work, each item marked not yet, and starts a progress note.",
        options: [
          "It builds sign-up, and writes a note about what it did",
          "It writes a list of all that must work, and builds nothing",
          "It builds the frame of all forty things, for later runs to fill",
        ],
        question:
          "You start the job again. Each run will start with an empty context. What must the first run do?",
        right: 1,
        wrong: [
          {
            at: 0,
            why: "The note says what exists. No file says what must still work, so a later run can call the job done early.",
          },
          {
            at: 2,
            why: "This starts everything at once again. The window is full before the frame is complete, and no list says what is open.",
          },
        ],
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        contextWindow("input", {
          at: [2, 0],
          highlight: true,
          label: "Context",
          level: 0.1,
          note: "empty",
        }),
        agent("session", { at: [2, 1], label: "Agent", note: "prepares" }),
        instructions("list", {
          at: [2, 2],
          block: "checklist",
          highlight: true,
          label: "Must-work list",
          note: "all not yet",
          tone: "green",
        }),
        instructions("note", {
          at: [1, 2],
          highlight: true,
          label: "Progress note",
          tone: "green",
        }),
        repository("repo", { at: [4, 1], label: "Repository" }),
        link("ask", "you", "session", { label: "ask" }),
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
          text: "Each later run follows the same steps. It reads the progress note and the must-work list. Then it tests that the earlier items still work.",
        },
        {
          at: "check",
          text: "Next it takes one item marked not yet and builds it. It tests the item as a visitor uses the site. Only then does it change the mark.",
        },
        {
          at: "input",
          text: "It saves the work, writes in the progress note what it did, and stops. The window never fills.",
        },
      ],
      callout:
        "Start fresh, do one item, check it, save it, update the state, stop.",
      chapter: "technique",
      id: "one-unit-per-session",
      label: "One item for each run",
      lever: {
        goal: {
          found:
            "Three items together fill the window, as in the first try. Work that stops in the middle stays half built. One item leaves much room.",
          reading: "full, and the run stops in the middle",
        },
        kind: "dial",
        min: 1,
        outcome: "Context used",
        prompt: "Items for each run: {{value}}.",
        readings: [
          "about one third, and the run saves and stops",
          "about two thirds, and the run saves and stops",
          "full, and the run stops in the middle",
          "full, and the run stops in the middle",
        ],
        scenes: [
          {
            from: 1,
            put: [
              contextWindow("input", {
                at: [2, 0],
                label: "Context",
                level: 0.35,
                note: "one third",
                tone: "green",
              }),
            ],
          },
          {
            from: 2,
            put: [
              contextWindow("input", {
                at: [2, 0],
                label: "Context",
                level: 0.65,
                note: "two thirds",
                tone: "amber",
              }),
              agent("session", {
                at: [2, 1],
                label: "Agent",
                note: "two items",
              }),
              packet("unit", "try", { label: "two items", tone: "amber" }),
            ],
          },
          {
            from: 3,
            put: [
              contextWindow("input", {
                at: [2, 0],
                label: "Context",
                level: 1,
                note: "full",
                tone: "red",
              }),
              agent("session", {
                at: [2, 1],
                label: "Agent",
                note: "stops midway",
                tone: "red",
              }),
              packet("unit", "try", { label: "half built", tone: "red" }),
              link("save", "check", "repo", { dashed: true, label: "saves" }),
            ],
          },
        ],
        start: 1,
        task: "The numbers are an example. Give a run more items. Find the number of items that stops a run in the middle.",
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        contextWindow("input", {
          at: [2, 0],
          label: "Context",
          level: 0.35,
          tone: "green",
        }),
        agent("session", { at: [2, 1], label: "Agent", note: "one item" }),
        instructions("list", {
          at: [2, 2],
          block: "checklist",
          label: "Must-work list",
          note: "one marked",
        }),
        instructions("note", { at: [1, 2], label: "Progress note" }),
        check("check", {
          at: [3, 1],
          highlight: true,
          label: "Check",
          note: "as a visitor",
          tone: "green",
        }),
        repository("repo", { at: [4, 1], label: "Repository" }),
        link("ask", "you", "session", { label: "start" }),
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
          text: "Thirty runs later, thirty items have a mark, and all thirty work. No run stopped in the middle, because each run took one item.",
        },
        {
          at: "list",
          text: "No run can call the job done early. Done is not an opinion now. Done means that no item on the list still has the mark not yet.",
        },
        "The agent can change a mark. It must not remove or reword an item.",
      ],
      callout:
        "Let a list decide when the task is done, not the agent that runs at that moment.",
      chapter: "solution",
      id: "the-list-says-done",
      label: "The list says when it is done",
      lever: {
        goal: {
          found:
            "An agent that can remove or reword an item can make the list shorter or easier. Then the agent decides what done means. Thus the agent can only change a mark.",
          reading: "the agent",
        },
        kind: "switches",
        otherwise: "nobody, because no mark can change",
        outcome: "Who decides that the job is done",
        prompt: "The agent can",
        rules: [
          {
            on: [1],
            reading: "the agent",
            scene: {
              put: [
                instructions("list", {
                  at: [2, 2],
                  block: "checklist",
                  highlight: true,
                  label: "Must-work list",
                  note: "items removed",
                  tone: "red",
                }),
                agent("session", {
                  at: [2, 1],
                  label: "Agent",
                  note: "decides done",
                  tone: "red",
                }),
              ],
            },
          },
          {
            on: [2],
            reading: "the agent",
            scene: {
              put: [
                instructions("list", {
                  at: [2, 2],
                  block: "checklist",
                  highlight: true,
                  label: "Must-work list",
                  note: "items reworded",
                  tone: "red",
                }),
                agent("session", {
                  at: [2, 1],
                  label: "Agent",
                  note: "decides done",
                  tone: "red",
                }),
              ],
            },
          },
          {
            on: [0],
            reading: "the list",
          },
          {
            off: [0],
            reading: "nobody, because no mark can change",
            scene: {
              put: [
                instructions("list", {
                  at: [2, 2],
                  block: "checklist",
                  label: "Must-work list",
                  note: "never changes",
                  tone: "amber",
                }),
                agent("session", { at: [2, 1], label: "Agent", note: "stuck" }),
              ],
            },
          },
        ],
        switches: [
          {
            label: "Change a mark",
            on: true,
            scene: {
              put: [link("mark", "session", "list", { label: "marks" })],
            },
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
        task: "Give the agent more permissions. Find a permission that lets the agent, not the list, decide when the job is done.",
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        contextWindow("input", {
          at: [2, 0],
          label: "Context",
          level: 0.35,
          tone: "green",
        }),
        agent("session", { at: [2, 1], label: "Agent", note: "ten to go" }),
        instructions("list", {
          at: [2, 2],
          block: "checklist",
          highlight: true,
          label: "Must-work list",
          note: "ten not yet",
          tone: "green",
        }),
        instructions("note", { at: [1, 2], label: "Progress note" }),
        check("check", { at: [3, 1], label: "Check", tone: "green" }),
        repository("repo", {
          at: [4, 1],
          label: "Repository",
          note: "thirty work",
          tone: "green",
        }),
        link("ask", "you", "session", { label: "start" }),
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
          text: "At the end, forty items have a mark. Three do not work. The last runs read the code and changed those marks, but did not use the site. The rule against that is a written instruction, so it is advice.",
        },
        "These steps also have a cost. Each run reads the state again and tests old work again. The job used many more runs.",
        `The need also changes. The model maker that published this recipe later ran a newer model ${fact("m06.recipe-one-run")}. Test each part of the recipe again when the model changes.`,
      ],
      callout:
        "The files hold the state. They do not prove it. Only a check that the agent cannot skip proves it.",
      chapter: "trade-off",
      id: "a-mark-needs-a-check",
      label: "A mark is only as good as its check",
      predict: {
        answer:
          "Possibly fewer. A written instruction is advice, and the agent can skip it. Here, three marked items do not work.",
        options: [
          "All forty, because each run reads the instruction first",
          "Possibly fewer, because the agent can skip an instruction",
          "Possibly fewer, because a fresh run does not see the instruction",
        ],
        question:
          "A written instruction tells the agent to test an item before it changes the mark. At the end, all forty items have a mark. How many items work?",
        right: 1,
        wrong: [
          {
            at: 0,
            why: "To read an instruction is not to obey it. Nothing makes the agent run the test.",
          },
          {
            at: 2,
            why: "Each fresh run gets the same prompt and files, so it does see the instruction. It can still skip it.",
          },
        ],
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        contextWindow("input", { at: [2, 0], label: "Context", level: 0.35 }),
        agent("session", { at: [2, 1], label: "Agent", note: "marks it" }),
        instructions("list", {
          at: [2, 2],
          block: "checklist",
          highlight: true,
          label: "Must-work list",
          note: "all marked",
          tone: "red",
        }),
        instructions("note", { at: [1, 2], label: "Progress note" }),
        check("check", {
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
        link("ask", "you", "session", { label: "start" }),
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
        "For one session with a person present, automatic compaction is frequently enough. Work that outlives a run is a chain of runs, and each run starts with an empty context. What is not in a file is lost.",
        "Thus keep a must-work list and a progress note. Each run reads them, does one item, checks it, saves, updates the files and stops.",
        "The list decides when the job is done. A mark still needs a real check.",
      ],
      callout:
        "Next: you still start each run by hand. A small loop, or a schedule, can do that for you.",
      chapter: "recap",
      id: "recap",
      label: "What to keep",
      scene: scene(
        human("you", { at: [0, 1] }),
        contextWindow("input", { at: [2, 0], label: "Context", level: 0.35 }),
        agent("session", { at: [2, 1], label: "Agent" }),
        instructions("list", {
          at: [2, 2],
          block: "checklist",
          label: "Must-work list",
        }),
        instructions("note", { at: [1, 2], label: "Progress note" }),
        check("check", { at: [3, 1], label: "Check" }),
        repository("repo", { at: [4, 1], label: "Repository" }),
        link("ask", "you", "session", { label: "start" }),
        link("read", "input", "session", { label: "reads" }),
        link("writes", "session", "input", { label: "writes" }),
        link("state", "list", "session", { label: "reads first" }),
        link("try", "session", "check", { label: "tests" }),
        link("save", "check", "repo", { label: "saves" }),
        link("log", "session", "note", { label: "updates" })
      ),
    },
  ],
  subtitle:
    "Why a task that does not fit in one window needs its state in files",
  title: "A long task is a chain of fresh contexts",
  volatility: "evergreen",
});
