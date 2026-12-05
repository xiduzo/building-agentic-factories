import { scene } from "@factories/scene/build";
import {
  agent,
  app,
  human,
  link,
  packet,
  queue,
  repository,
  sandbox,
  tool,
} from "@factories/scene/kit";
import { defineLesson } from "../../src/define-lesson.ts";
import { fact } from "../../src/facts.ts";

export default defineLesson({
  difficulty: "advanced",
  id: "from-message-to-pull-request",
  metrics: [
    { id: "start", label: "Wait before the agent starts", unit: "min" },
    { id: "watched", label: "Minutes a person watches the run" },
    { id: "waiting", label: "Requests that wait for a free laptop" },
    { id: "idle", label: "Machines kept ready and unused" },
  ],
  minutes: 9,
  module: "08-the-factory-line",
  recall: [
    {
      answer:
        "The machine limits the damage, and a person still decides what enters the shared work. An unattended run trades supervision for evidence.",
      options: [
        "It runs in a fresh, closed machine, and its result is a proposal with evidence",
        "It uses a stronger model",
        "It makes no mistakes",
      ],
      question:
        "Why is it acceptable that nobody watches a background agent while it works?",
      right: 0,
    },
    {
      answer:
        "Move the slow work that is the same for each run to the time before the run. A warm machine trades money for waiting time.",
      options: [
        "A faster model",
        "Fewer runs",
        "Do the setup that is the same for each run before the run",
      ],
      question:
        "Each run starts on an empty machine and spends a long time on setup. What is the repair?",
      right: 2,
    },
  ],
  reviewedAt: "2026-12-04",
  steps: [
    {
      body: [
        "In the module on many agents, you ran agents at once and paid for them. This module builds a line that runs them for you. You own a web shop. You write in the team chat that customers want a button to download their invoice.",
        {
          at: "engineer",
          text: "An engineer reads the request. She starts an agent on her laptop and gives it the request. Then she watches while the agent changes the code.",
        },
      ],
      callout:
        "At this point, each run needs a person to start it and a laptop to host it.",
      changed: [],
      chapter: "setup",
      id: "a-request-in-the-chat",
      label: "A request in the team chat",
      metrics: { idle: 0, start: 5, waiting: 0, watched: 0 },
      scene: scene(
        human("you", { at: [0, 1] }),
        app("chat", { at: [1, 1], label: "Team chat" }),
        human("engineer", { at: [2, 2], label: "Engineer" }),
        sandbox("laptop", { at: [3, 2], block: "server", label: "Her laptop" }),
        agent("agent", { at: [4, 1] }),
        repository("code", { at: [4, 0], label: "Shared code" }),
        tool("tests", { at: [4, 2], block: "terminal", label: "Tests" }),
        link("ask", "you", "chat", { label: "ask" }),
        link("reads", "chat", "engineer", { label: "reads" }),
        link("starts", "engineer", "laptop", { label: "starts" }),
        link("hosts", "laptop", "agent", { label: "runs" }),
        link("edits", "agent", "code", { label: "edits" }),
        packet("request", "ask", { label: "invoice button" })
      ),
    },
    {
      body: [
        {
          at: "engineer",
          text: "The run takes an hour. The agent uses her laptop and her logins. Thus it asks before each risky step, and she must answer.",
        },
        {
          at: "laptop",
          text: "She closes the laptop for a meeting, and the run stops.",
        },
        {
          at: "chat",
          text: "Two more requests arrive in the chat. They wait until she and her laptop are free.",
        },
      ],
      callout:
        "A run on a laptop stops when the laptop stops. It can also reach everything that the owner of the laptop can reach.",
      changed: [
        "The engineer watches and answers questions",
        "The laptop is busy",
        "New requests wait in the chat",
      ],
      chapter: "problem",
      id: "the-laptop-is-the-limit",
      label: "The laptop is the limit",
      lever: {
        goal: {
          found:
            "The agent uses her logins, so it asks before each risky step. When nobody answers, an open laptop is not sufficient.",
          reading: "waits at the next risky step",
        },
        kind: "switches",
        otherwise: "continues, and she watches",
        outcome: "The run",
        prompt: "During the run",
        rules: [
          { off: [0], reading: "stops" },
          { off: [1], on: [0], reading: "waits at the next risky step" },
        ],
        switches: [
          { label: "Laptop is open", on: true },
          { label: "Engineer answers", on: true },
        ],
        task: "Change the switches. Find what the run does when the laptop stays open and the engineer goes away.",
      },
      metrics: { idle: 0, start: 90, waiting: 2, watched: 60 },
      scene: scene(
        human("you", { at: [0, 1], note: "waiting" }),
        app("chat", { at: [1, 1], label: "Team chat", note: "two more" }),
        human("engineer", {
          at: [2, 2],
          highlight: true,
          label: "Engineer",
          note: "may I?",
        }),
        sandbox("laptop", {
          at: [3, 2],
          block: "server",
          highlight: true,
          label: "Her laptop",
          note: "busy",
          tone: "red",
        }),
        agent("agent", { at: [4, 1] }),
        repository("code", { at: [4, 0], label: "Shared code" }),
        tool("tests", { at: [4, 2], block: "terminal", label: "Tests" }),
        link("ask", "you", "chat", { label: "ask" }),
        link("reads", "chat", "engineer", { label: "reads" }),
        link("starts", "engineer", "laptop", {
          highlight: true,
          label: "approves",
        }),
        link("hosts", "laptop", "agent", { label: "runs" }),
        link("edits", "agent", "code", { label: "edits" }),
        packet("request", "ask", { label: "waits", tone: "red" })
      ),
    },
    {
      body: [
        {
          at: "chat",
          text: "Let the message start the run. A small program reads the chat and starts a new machine in a data centre.",
        },
        {
          at: "code",
          text: "The machine holds a copy of the code and the tools of the team.",
        },
        {
          at: "machine",
          text: "This is the sandbox from the lesson on sandboxes: a boundary that the system holds. Here the boundary is the whole machine, and it exists for one run only. Thus the agent needs no approval at each step.",
        },
      ],
      callout:
        "A background agent runs in a sandbox that is a fresh machine for each run. Nobody watches, because the machine limits the possible damage.",
      changed: [
        "The laptop is gone",
        "A fresh machine hosts the agent",
        "The message starts the run",
      ],
      chapter: "technique",
      id: "a-fresh-closed-machine",
      label: "A fresh, closed machine",
      lever: {
        goal: {
          found:
            "One open path is sufficient for a mistake to leave the machine. The agent can work alone only when the machine reaches nothing important.",
          reading: "the agent can work alone",
        },
        kind: "switches",
        otherwise: "a person must approve risky steps",
        outcome: "Result",
        prompt: "The machine of the agent",
        rules: [{ off: [0, 1, 2], reading: "the agent can work alone" }],
        switches: [
          { label: "Reaches customer data", on: true },
          { label: "Reaches the live shop", on: true },
          { label: "Uses her logins", on: true },
        ],
        task: "Recall the sandbox lesson. The switches start as on the laptop. Find how many switches you must set to off before the agent can work alone.",
      },
      metrics: { idle: 0, start: 6, waiting: 0, watched: 0 },
      scene: scene(
        human("you", { at: [0, 1] }),
        app("chat", { at: [1, 1], label: "Team chat" }),
        human("engineer", { at: [2, 2], label: "Engineer", note: "free" }),
        sandbox("machine", {
          at: [3, 1],
          block: "server",
          highlight: true,
          label: "Fresh machine",
          note: "closed",
        }),
        agent("agent", { at: [4, 1] }),
        repository("code", { at: [4, 0], label: "Shared code" }),
        tool("tests", { at: [4, 2], block: "terminal", label: "Tests" }),
        link("ask", "you", "chat", { label: "ask" }),
        link("trigger", "chat", "machine", {
          highlight: true,
          label: "starts",
        }),
        link("runs", "machine", "agent", { label: "runs" }),
        link("copy", "code", "machine", { dashed: true, label: "copy" }),
        link("check", "agent", "tests", { label: "runs" }),
        packet("request", "trigger", { label: "invoice button" })
      ),
    },
    {
      body: [
        {
          at: "agent",
          text: "The agent loops alone: it writes, runs the tests, corrects the code and runs the tests again. When it finishes, the harness sends back a proposed change: a change that waits for a person to accept it.",
        },
        "Other work has the same thing. A draft journal entry waits for sign-off before it goes into the ledger. A contract with tracked changes waits until a person accepts each edit.",
        {
          at: "engineer",
          text: "In software, the proposed change is a pull request. To accept it is to merge it. It carries evidence: the test results and a picture of the new button. The engineer reads it and merges it.",
        },
      ],
      callout:
        "A request goes in. A proposed change with evidence comes out. A person still decides what enters the shared work.",
      changed: [
        "The agent ran, and nobody watched",
        "A proposed change with evidence reaches the engineer",
      ],
      chapter: "solution",
      id: "a-pull-request-comes-back",
      label: "A proposed change comes back",
      metrics: { idle: 0, start: 6, waiting: 0, watched: 0 },
      predict: {
        answer:
          "The change with evidence. The engineer did not see the run, so the test results and a picture of the button show her what the agent did.",
        options: [
          "Only the changed code",
          "The change with test results and a picture",
          "A message that says the work is complete",
        ],
        question:
          "Nobody watched the run, and a person must still decide about the change. What must the run send back?",
        right: 1,
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        app("chat", { at: [1, 1], label: "Team chat" }),
        human("engineer", {
          at: [2, 2],
          highlight: true,
          label: "Engineer",
          note: "reads, merges",
        }),
        sandbox("machine", {
          at: [3, 1],
          block: "server",
          label: "Fresh machine",
        }),
        agent("agent", { at: [4, 1], note: "done" }),
        repository("code", { at: [4, 0], label: "Shared code" }),
        tool("tests", {
          at: [4, 2],
          block: "terminal",
          label: "Tests",
          note: "passed",
        }),
        link("ask", "you", "chat", { label: "ask" }),
        link("trigger", "chat", "machine", { label: "starts" }),
        link("runs", "machine", "agent", { label: "runs" }),
        link("copy", "code", "machine", { dashed: true, label: "copy" }),
        link("check", "agent", "tests", { label: "runs" }),
        link("proposal", "agent", "engineer", {
          highlight: true,
          label: "pull request",
        }),
        link("merge", "engineer", "code", { dashed: true, label: "merges" }),
        packet("pr", "proposal", { label: "with evidence", tone: "green" })
      ),
    },
    {
      body: [
        {
          at: "schedule",
          text: "A chat message is one way to start a run. A ticket can start a run, and so can a schedule: each night, find the tests that fail only some of the time.",
        },
        {
          at: "machine",
          text: "But each run starts with an empty machine. The machine copies the code, installs the tools and builds the shop before the first turn of the agent. You ask, and for minutes nothing happens.",
        },
      ],
      callout:
        "A fresh machine is safe because it is empty. To fill it is slow.",
      changed: [
        "A schedule also starts runs",
        "The machine uses minutes for preparation",
      ],
      chapter: "problem",
      id: "every-run-starts-cold",
      label: "Every run starts cold",
      metrics: { idle: 0, start: 6, waiting: 0, watched: 0 },
      scene: scene(
        human("you", { at: [0, 1], note: "still waiting" }),
        app("chat", { at: [1, 1], label: "Team chat" }),
        app("schedule", { at: [1, 0], label: "Schedule" }),
        human("engineer", { at: [2, 2], label: "Engineer" }),
        sandbox("machine", {
          at: [3, 1],
          block: "server",
          highlight: true,
          label: "Fresh machine",
          note: "installing",
          tone: "red",
        }),
        agent("agent", { at: [4, 1], note: "not yet" }),
        repository("code", { at: [4, 0], label: "Shared code" }),
        tool("tests", { at: [4, 2], block: "terminal", label: "Tests" }),
        link("ask", "you", "chat", { label: "ask" }),
        link("trigger", "chat", "machine", { label: "starts" }),
        link("nightly", "schedule", "machine", { label: "starts" }),
        link("runs", "machine", "agent", { dashed: true, label: "runs" }),
        link("copy", "code", "machine", { highlight: true, label: "copy" }),
        link("check", "agent", "tests", { label: "runs" }),
        packet("clone", "copy", { label: "all the code", tone: "red" })
      ),
    },
    {
      body: [
        {
          at: "pool",
          text: "Do the preparation before a person asks. Keep some machines ready, each with a copy of the code, the installed tools and a first build. This is a warm pool.",
        },
        {
          at: "machine",
          text: `A run takes a machine from the pool, and the pool makes a new one. One company ${fact("m08.warm-machine-ready")} until a warm machine is ready.`,
        },
      ],
      callout:
        "Move slow work that is the same for each run to the time before the run.",
      changed: [
        "A pool of prepared machines",
        "The run takes a machine that is ready",
      ],
      chapter: "solution",
      id: "a-warm-pool",
      label: "A warm pool",
      metrics: { idle: 3, start: 0, waiting: 0, watched: 0 },
      predict: {
        answer:
          "Prepare machines before a request arrives. The machine copies and installs the same things for each run, so this work can come first.",
        options: [
          "Let the agent start before the tools are there",
          "Prepare machines before a request arrives",
          "Go back to the laptop of the engineer",
        ],
        question:
          "Each run waits for minutes while an empty machine fills. The preparation is the same each time. How can a run start with no wait?",
        right: 1,
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        app("chat", { at: [1, 1], label: "Team chat" }),
        app("schedule", { at: [1, 0], label: "Schedule" }),
        human("engineer", { at: [2, 2], label: "Engineer" }),
        queue("pool", {
          at: [2, 0],
          highlight: true,
          label: "Warm pool",
          level: 0.6,
          tone: "green",
        }),
        sandbox("machine", {
          at: [3, 1],
          block: "server",
          label: "Fresh machine",
          note: "ready",
        }),
        agent("agent", { at: [4, 1], note: "working" }),
        repository("code", { at: [4, 0], label: "Shared code" }),
        tool("tests", { at: [4, 2], block: "terminal", label: "Tests" }),
        link("ask", "you", "chat", { label: "ask" }),
        link("trigger", "chat", "machine", { label: "starts" }),
        link("nightly", "schedule", "machine", { label: "starts" }),
        link("take", "pool", "machine", {
          highlight: true,
          label: "takes one",
        }),
        link("runs", "machine", "agent", { label: "runs" }),
        link("check", "agent", "tests", { label: "runs" }),
        packet("warm", "take", { label: "ready", tone: "green" })
      ),
    },
    {
      body: [
        {
          at: "pool",
          text: "The pool has a price. You pay for machines that are ready and do nothing. With too few machines, a busy morning empties the pool, and runs start cold again.",
        },
        {
          at: "code",
          text: "A prepared copy also becomes old, because the shared code changes. Thus a timer rebuilds the pool, and each run still gets the newest changes first.",
        },
        "And nobody watched the run. You have only the evidence that the run returned.",
      ],
      callout:
        "A warm pool trades money for waiting time. An unattended run trades supervision for evidence.",
      changed: [
        "Machines in the pool are idle",
        "The prepared copy is older than the shared code",
      ],
      chapter: "trade-off",
      id: "the-price-of-ready",
      label: "The price of ready",
      lever: {
        goal: {
          found:
            "A pool as large as the busiest moment gives no cold start. Each machine above that number only costs money. Each machine below it gives one cold start.",
          reading: "no run starts cold, no machine is idle",
        },
        kind: "dial",
        min: 0,
        outcome: "On the busy morning",
        prompt: "Keep {{value}} machines in the warm pool.",
        readings: [
          "three runs start cold",
          "two runs start cold",
          "one run starts cold",
          "no run starts cold, no machine is idle",
          "no run starts cold, one machine is idle",
          "no run starts cold, two machines are idle",
          "no run starts cold, three machines are idle",
        ],
        start: 6,
        task: "The numbers are an example. On a busy morning, three requests arrive at the same time. Find the smallest pool that gives no cold start.",
      },
      metrics: { idle: 6, start: 1, waiting: 0, watched: 0 },
      scene: scene(
        human("you", { at: [0, 1] }),
        app("chat", { at: [1, 1], label: "Team chat" }),
        app("schedule", { at: [1, 0], label: "Schedule" }),
        human("engineer", { at: [2, 2], label: "Engineer" }),
        queue("pool", {
          at: [2, 0],
          highlight: true,
          label: "Warm pool",
          level: 0.95,
          note: "idle, paid for",
          tone: "amber",
        }),
        sandbox("machine", {
          at: [3, 1],
          block: "server",
          label: "Fresh machine",
          note: "old copy",
        }),
        agent("agent", { at: [4, 1] }),
        repository("code", {
          at: [4, 0],
          label: "Shared code",
          note: "moved on",
        }),
        tool("tests", { at: [4, 2], block: "terminal", label: "Tests" }),
        link("ask", "you", "chat", { label: "ask" }),
        link("trigger", "chat", "machine", { label: "starts" }),
        link("nightly", "schedule", "machine", { label: "starts" }),
        link("take", "pool", "machine", { label: "takes one" }),
        link("runs", "machine", "agent", { label: "runs" }),
        link("copy", "code", "machine", {
          dashed: true,
          highlight: true,
          label: "newest changes",
        }),
        link("check", "agent", "tests", { label: "runs" })
      ),
    },
    {
      body: [
        "A background agent takes a task from a chat message, a ticket or a schedule. It works unattended on a fresh, closed machine that holds the code.",
        "It returns a proposed change with evidence, which waits for a person to accept it. In software, this is a pull request, and to accept it is to merge it.",
        "Fresh machines start slowly. A warm pool does the preparation before the request, for the price of idle machines.",
      ],
      callout:
        "Next: it is now easy to start a run, so the number of runs grows. Tickets, not sessions, become the queue.",
      changed: [],
      chapter: "recap",
      id: "recap",
      label: "What to keep",
      metrics: { idle: 3, start: 0, waiting: 0, watched: 0 },
      scene: scene(
        human("you", { at: [0, 1] }),
        app("chat", { at: [1, 1], label: "Team chat" }),
        app("schedule", { at: [1, 0], label: "Schedule" }),
        human("engineer", { at: [2, 2], label: "Engineer" }),
        queue("pool", { at: [2, 0], label: "Warm pool", level: 0.6 }),
        sandbox("machine", {
          at: [3, 1],
          block: "server",
          label: "Fresh machine",
        }),
        agent("agent", { at: [4, 1] }),
        repository("code", { at: [4, 0], label: "Shared code" }),
        tool("tests", { at: [4, 2], block: "terminal", label: "Tests" }),
        link("ask", "you", "chat", { label: "ask" }),
        link("trigger", "chat", "machine", { label: "starts" }),
        link("nightly", "schedule", "machine", { label: "starts" }),
        link("take", "pool", "machine", { label: "takes one" }),
        link("runs", "machine", "agent", { label: "runs" }),
        link("check", "agent", "tests", { label: "runs" }),
        link("proposal", "agent", "engineer", { label: "pull request" }),
        link("merge", "engineer", "code", { dashed: true, label: "merges" })
      ),
    },
  ],
  subtitle:
    "How a request becomes a proposed change that waits for a person, while nobody watches the agent",
  title: "From request to proposed change",
  volatility: "fast",
});
