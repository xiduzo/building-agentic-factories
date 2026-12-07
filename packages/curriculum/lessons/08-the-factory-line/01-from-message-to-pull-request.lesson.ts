import { scene } from "@factories/scene/build";
import {
  agent,
  flow,
  hop,
  human,
  judge,
  link,
  machine,
  packet,
  queue,
  repository,
  script,
  system,
  tool,
} from "@factories/scene/kit";
import { defineLesson } from "../../src/define-lesson.ts";
import { fact } from "../../src/facts.ts";

export default defineLesson({
  difficulty: "advanced",
  id: "from-message-to-pull-request",
  minutes: 9,
  module: "08-the-factory-line",
  recall: [
    {
      answer:
        "The fresh, closed machine limits what a mistake can reach, and a person still decides what enters the shared work. An unattended run trades supervision for evidence.",
      options: [
        "The machine limits the damage, and a person judges the result",
        "The checks pass before a person sees the proposed change",
        "The agent asks for approval before each risky step",
        "The judge sends only clear requests to the agent",
      ],
      question:
        "Why is it acceptable that nobody watches a background agent while it works?",
      right: 0,
      wrong: [
        {
          at: 1,
          why: "Checks say something about the result. They do not limit what the agent can reach while it works.",
        },
        {
          at: 2,
          why: "Nobody is there to approve. An agent that asks at each risky step waits, and the run stops.",
        },
        {
          at: 3,
          why: "A clear request helps the result. An agent with a clear request can still make a mistake that causes damage.",
        },
      ],
    },
    {
      answer:
        "The setup is the same for each run, so do it before the request. A warm machine trades money for waiting time.",
      options: [
        "Do the setup before the request, on machines that wait",
        "Start the agent at once, and install a tool when it asks",
        "Give each run a larger machine that does the setup faster",
      ],
      question:
        "Each run starts on an empty machine and spends a long time on setup. What is the repair?",
      right: 0,
      wrong: [
        {
          at: 1,
          why: "The setup still happens, now in pieces during the run. The agent waits at each tool, and it cannot work without the code.",
        },
        {
          at: 2,
          why: "A larger machine still starts empty. The setup becomes a little faster, but each run still waits for it.",
        },
      ],
    },
  ],
  reviewedAt: "2026-12-05",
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
      chapter: "setup",
      id: "a-request-in-the-chat",
      label: "A request in the team chat",
      scene: scene(
        human("you", { at: [0, 1] }),
        system("chat", { at: [1, 1], label: "Team chat" }),
        human("engineer", { at: [1, 2], label: "Engineer" }),
        machine("laptop", { at: [3, 2], label: "Her laptop" }),
        agent("agent", { at: [4, 1] }),
        repository("code", { at: [4, 0], label: "Shared code" }),
        tool("tests", { at: [4, 2], block: "terminal", label: "Run tests" }),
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
          {
            off: [0],
            reading: "stops",
            scene: {
              put: [
                machine("laptop", {
                  at: [3, 2],
                  highlight: true,
                  label: "Her laptop",
                  note: "closed",
                  tone: "red",
                }),
                agent("agent", { at: [4, 1], note: "stopped", tone: "red" }),
                link("hosts", "laptop", "agent", {
                  dashed: true,
                  label: "runs",
                }),
              ],
            },
          },
          {
            off: [1],
            on: [0],
            reading: "waits at the next risky step",
            scene: {
              put: [
                human("engineer", {
                  at: [1, 2],
                  label: "Engineer",
                  note: "away",
                }),
                agent("agent", { at: [4, 1], note: "waits", tone: "amber" }),
                link("starts", "engineer", "laptop", {
                  dashed: true,
                  label: "approves",
                }),
                packet("may-i", "hosts", { label: "may I?", tone: "red" }),
              ],
            },
          },
          {
            on: [0, 1],
            reading: "continues, and she watches",
            scene: {
              put: [
                human("engineer", {
                  at: [1, 2],
                  highlight: true,
                  label: "Engineer",
                  note: "watches",
                }),
                agent("agent", { at: [4, 1], note: "works", tone: "green" }),
              ],
            },
          },
        ],
        switches: [
          { label: "Laptop is open", on: true },
          { label: "Engineer answers", on: true },
        ],
        task: "Change the switches. Find what the run does when the laptop stays open and the engineer leaves.",
      },
      scene: scene(
        human("you", { at: [0, 1], note: "waits" }),
        system("chat", { at: [1, 1], label: "Team chat", note: "two more" }),
        human("engineer", {
          at: [1, 2],
          highlight: true,
          label: "Engineer",
          note: "may I?",
        }),
        machine("laptop", {
          at: [3, 2],
          highlight: true,
          label: "Her laptop",
          note: "busy",
          tone: "red",
        }),
        agent("agent", { at: [4, 1] }),
        repository("code", { at: [4, 0], label: "Shared code" }),
        tool("tests", { at: [4, 2], block: "terminal", label: "Run tests" }),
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
          text: "Let the message start the run. A small program reads the chat and starts a new machine in a data center.",
        },
        {
          at: "code",
          text: "The machine holds a copy of the code and the tools of the team.",
        },
        {
          at: "machine",
          text: "This is the sandbox from the lesson on sandboxes: a boundary that the system holds. Here the boundary is the whole machine, and it exists for one run only. It reaches nothing important, so the agent needs no approval at each step.",
        },
      ],
      callout:
        "A background agent runs in a sandbox that is a fresh machine for each run. Nobody watches, because the machine limits the possible damage.",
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
        rules: [
          {
            off: [0, 1, 2],
            reading: "the agent can work alone",
            scene: {
              put: [
                agent("agent", {
                  at: [4, 1],
                  note: "works alone",
                  tone: "green",
                }),
              ],
            },
          },
          {
            reading: "a person must approve risky steps",
            scene: {
              put: [
                machine("machine", {
                  at: [3, 1],
                  highlight: true,
                  label: "Fresh machine",
                  note: "open path",
                  tone: "red",
                }),
                agent("agent", { at: [4, 1], note: "must ask", tone: "amber" }),
                human("engineer", {
                  at: [1, 2],
                  label: "Engineer",
                  note: "approves",
                }),
              ],
            },
          },
        ],
        switches: [
          {
            label: "Reaches customer data",
            on: true,
            scene: {
              put: [
                repository("customers", {
                  at: [3, 2],
                  label: "Customer data",
                  tone: "red",
                }),
                link("to-customers", "machine", "customers", {
                  highlight: true,
                  label: "reaches",
                }),
              ],
            },
          },
          {
            label: "Reaches the live shop",
            on: true,
            scene: {
              put: [
                system("shop", { at: [3, 0], label: "Live shop", tone: "red" }),
                link("to-shop", "machine", "shop", {
                  highlight: true,
                  label: "reaches",
                }),
              ],
            },
          },
          {
            label: "Uses her logins",
            on: true,
            scene: {
              put: [
                link("logins", "machine", "engineer", {
                  highlight: true,
                  label: "her logins",
                }),
              ],
            },
          },
        ],
        task: "Recall the sandbox lesson. The switches start as on the laptop. Find how many switches you must set to off before the agent can work alone.",
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        system("chat", { at: [1, 1], label: "Team chat" }),
        human("engineer", { at: [1, 2], label: "Engineer", note: "free" }),
        machine("machine", {
          at: [3, 1],
          highlight: true,
          label: "Fresh machine",
          note: "closed",
        }),
        agent("agent", { at: [4, 1] }),
        repository("code", { at: [4, 0], label: "Shared code" }),
        tool("tests", { at: [4, 2], block: "terminal", label: "Run tests" }),
        link("ask", "you", "chat", { label: "ask" }),
        link("trigger", "chat", "machine", {
          highlight: true,
          label: "starts",
        }),
        link("runs", "machine", "agent", { label: "runs" }),
        link("copy", "code", "machine", { dashed: true, label: "copy" }),
        link("check", "agent", "tests", { label: "runs" }),
        link("result", "tests", "agent", { label: "result" }),
        packet("request", "trigger", { label: "invoice button" })
      ),
    },
    {
      body: [
        {
          at: "agent",
          text: "The agent loops alone: it writes, runs the tests, corrects the code and runs the tests again. When it finishes, the harness returns a proposed change: a change that waits for a person to accept it.",
        },
        "Other work has the same thing. A draft journal entry waits for sign-off before it enters the ledger. A contract with tracked changes waits until a person accepts each edit.",
        {
          at: "engineer",
          text: "In software, the proposed change is a pull request. To accept it is to merge it. It carries evidence: the test results and a picture of the new button. The engineer reads it and merges it.",
        },
      ],
      callout:
        "The line takes a request and returns a proposed change with evidence. A person still decides what enters the shared work.",
      chapter: "solution",
      id: "a-pull-request-comes-back",
      label: "A proposed change returns",
      predict: {
        answer:
          "The change with evidence. The engineer did not see the run, so test results and a picture show her what the change does.",
        options: [
          "The change, and a summary by the agent of its work",
          "The change, with test results and a picture of it",
          "The change, and the full log of each turn of the run",
        ],
        partly: [
          {
            at: 2,
            why: "The log holds the evidence. But a person must read an hour of turns to find it, and the line exists so that nobody follows the run.",
          },
        ],
        question:
          "Nobody watched the run, and a person must still decide about the change. What must the run return?",
        right: 1,
        wrong: [
          {
            at: 0,
            why: "A summary is the word of the agent about its own work. It is a claim, not evidence.",
          },
        ],
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        system("chat", { at: [1, 1], label: "Team chat" }),
        human("engineer", {
          at: [1, 2],
          highlight: true,
          label: "Engineer",
          note: "reads, merges",
        }),
        machine("machine", {
          at: [3, 1],
          label: "Fresh machine",
        }),
        agent("agent", { at: [4, 1], note: "done" }),
        repository("code", { at: [4, 0], label: "Shared code" }),
        tool("tests", {
          at: [4, 2],
          block: "terminal",
          label: "Run tests",
          note: "passed",
        }),
        link("ask", "you", "chat", { label: "ask" }),
        link("trigger", "chat", "machine", { label: "starts" }),
        link("runs", "machine", "agent", { label: "runs" }),
        link("copy", "code", "machine", { dashed: true, label: "copy" }),
        link("check", "agent", "tests", { label: "runs" }),
        link("result", "tests", "agent", { label: "result" }),
        link("proposal", "agent", "engineer", {
          highlight: true,
          label: "pull request",
        }),
        link("merge", "engineer", "code", { dashed: true, label: "merges" }),
        packet("pr", "proposal", { label: "with evidence", tone: "green" }),
        flow(
          hop("ask"),
          hop("trigger"),
          hop("runs"),
          hop("check", "test"),
          hop("result"),
          hop("check", "again"),
          hop("result", "passed"),
          hop("proposal")
        )
      ),
    },
    {
      body: [
        {
          at: "chat",
          text: "Now each message can start a run. One message says: the invoice screen feels slow. It names no step and no error. The agent starts anyway, and it changes something.",
        },
        {
          at: "ready",
          text: "Put a judge between the message and the machine: a small model that reads the request. It gives one of three outcomes. Wait: there is not enough evidence yet. Ask: a person must decide first. Act: start the run.",
        },
        "Specific requests suit an agent: an error with its trace, a test that fails, a clear rule. A vague complaint does not. Code cannot test if a request is clear, and the judge can be wrong. So its instructions say: when in doubt, ask.",
      ],
      callout:
        "Give an agent only a request that it can act on. With a vague request, the agent still changes something, but not always the right thing.",
      chapter: "technique",
      id: "is-the-request-ready",
      label: "Not every request is ready for an agent",
      predict: {
        answer:
          "A change to something. The agent picks a cause that it can change, and that is often not the real cause.",
        options: [
          "A question to the sender about which step is slow",
          "A change to something that is possibly not the cause",
          "A report that the agent found no cause to repair",
        ],
        question:
          "A message says: the invoice screen feels slow. It names no step and no error, and it starts an agent run. What do you most likely receive?",
        right: 1,
        wrong: [
          {
            at: 0,
            why: "An agent with a vague request rarely stops to ask. It starts work with what it has.",
          },
          {
            at: 2,
            why: "An agent rarely reports that it found nothing. It finds something that it can change, and it changes that.",
          },
        ],
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        system("chat", {
          at: [1, 1],
          label: "Team chat",
          note: "vague request",
        }),
        judge("ready", {
          at: [2, 1],
          highlight: true,
          label: "Triage",
          note: "wait, ask or act",
          tone: "green",
        }),
        human("engineer", { at: [1, 2], label: "Engineer", note: "decides" }),
        machine("machine", {
          at: [3, 1],
          label: "Fresh machine",
        }),
        agent("agent", { at: [4, 1] }),
        repository("code", { at: [4, 0], label: "Shared code" }),
        tool("tests", { at: [4, 2], block: "terminal", label: "Run tests" }),
        link("ask", "you", "chat", { label: "ask" }),
        link("screen", "chat", "ready", { highlight: true, label: "request" }),
        link("act", "ready", "machine", { label: "act" }),
        link("unclear", "ready", "engineer", { label: "ask" }),
        link("runs", "machine", "agent", { label: "runs" }),
        link("copy", "code", "machine", { dashed: true, label: "copy" }),
        link("check", "agent", "tests", { label: "runs" }),
        link("result", "tests", "agent", { label: "result" }),
        packet("vague", "screen", { label: "feels slow", tone: "amber" })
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
        "A fresh machine holds nothing from an earlier run. That makes it safer, and slow to fill.",
      chapter: "problem",
      id: "every-run-starts-cold",
      label: "Every run starts cold",
      scene: scene(
        human("you", { at: [0, 1], note: "still waits" }),
        system("chat", { at: [1, 1], label: "Team chat" }),
        script("schedule", { at: [1, 0], label: "Schedule" }),
        human("engineer", { at: [1, 2], label: "Engineer" }),
        machine("machine", {
          at: [3, 1],
          highlight: true,
          label: "Fresh machine",
          note: "installs",
          tone: "red",
        }),
        agent("agent", { at: [4, 1], note: "not yet" }),
        repository("code", { at: [4, 0], label: "Shared code" }),
        tool("tests", { at: [4, 2], block: "terminal", label: "Run tests" }),
        link("ask", "you", "chat", { label: "ask" }),
        link("trigger", "chat", "machine", { label: "starts" }),
        link("nightly", "schedule", "machine", { label: "starts" }),
        link("runs", "machine", "agent", { dashed: true, label: "runs" }),
        link("copy", "code", "machine", { highlight: true, label: "copy" }),
        link("check", "agent", "tests", { label: "runs" }),
        link("result", "tests", "agent", { label: "result" }),
        packet("clone", "copy", { label: "all the code", tone: "red" }),
        flow(hop("ask"), hop("trigger"), hop("nightly"), hop("copy"))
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
      chapter: "solution",
      id: "a-warm-pool",
      label: "A warm pool",
      predict: {
        answer:
          "Prepare machines before a request arrives. The preparation is the same for each run, so it can come first.",
        options: [
          "Keep one machine, and use it again for each run",
          "Prepare fresh machines before a request arrives",
          "Let the agent start while the tools still install",
        ],
        partly: [
          {
            at: 0,
            why: "The second run starts with no wait. But the machine is no longer fresh: what one run leaves on it reaches the next run.",
          },
        ],
        question:
          "Each run waits for minutes while an empty machine fills. The preparation is the same each time. How can a run start with no wait?",
        right: 1,
        wrong: [
          {
            at: 2,
            why: "The agent needs the tools and the build in its first turns. It waits for them or fails without them, so the wait stays.",
          },
        ],
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        system("chat", { at: [1, 1], label: "Team chat" }),
        script("schedule", { at: [1, 0], label: "Schedule" }),
        human("engineer", { at: [1, 2], label: "Engineer" }),
        queue("pool", {
          at: [3, 0],
          highlight: true,
          label: "Warm pool",
          level: 0.6,
          tone: "green",
        }),
        machine("machine", {
          at: [3, 1],
          label: "Fresh machine",
          note: "ready",
        }),
        agent("agent", { at: [4, 1], note: "works" }),
        repository("code", { at: [4, 0], label: "Shared code" }),
        tool("tests", { at: [4, 2], block: "terminal", label: "Run tests" }),
        link("ask", "you", "chat", { label: "ask" }),
        link("trigger", "chat", "machine", { label: "starts" }),
        link("nightly", "schedule", "machine", { label: "starts" }),
        link("take", "pool", "machine", {
          highlight: true,
          label: "takes one",
        }),
        link("runs", "machine", "agent", { label: "runs" }),
        link("check", "agent", "tests", { label: "runs" }),
        link("result", "tests", "agent", { label: "result" }),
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
        follow: { part: "pool" },
        scenes: [
          {
            from: 0,
            put: [
              queue("pool", {
                at: [3, 0],
                highlight: true,
                label: "Warm pool",
                note: "empty",
                tone: "red",
              }),
              machine("machine", {
                at: [3, 1],
                label: "Fresh machine",
                note: "starts cold",
                tone: "red",
              }),
              human("you", { at: [0, 1], note: "waits" }),
              packet("cold", "copy", { label: "all the code", tone: "red" }),
            ],
          },
          {
            from: 1,
            put: [
              queue("pool", {
                at: [3, 0],
                highlight: true,
                label: "Warm pool",
                note: "too few",
                tone: "red",
              }),
              machine("machine", {
                at: [3, 1],
                label: "Fresh machine",
                note: "some start cold",
                tone: "red",
              }),
              human("you", { at: [0, 1], note: "waits" }),
              packet("cold", "copy", { label: "all the code", tone: "red" }),
            ],
          },
          {
            from: 3,
            put: [
              queue("pool", {
                at: [3, 0],
                highlight: true,
                label: "Warm pool",
                note: "just enough",
                tone: "green",
              }),
              machine("machine", {
                at: [3, 1],
                label: "Fresh machine",
                note: "ready",
              }),
              packet("warm", "take", { label: "ready", tone: "green" }),
            ],
          },
          {
            from: 4,
            put: [packet("warm", "take", { label: "ready", tone: "green" })],
          },
        ],
        start: 6,
        task: "The numbers are an example. On a busy morning, three requests arrive at the same time. Find the smallest pool that gives no cold start.",
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        system("chat", { at: [1, 1], label: "Team chat" }),
        script("schedule", { at: [1, 0], label: "Schedule" }),
        human("engineer", { at: [1, 2], label: "Engineer" }),
        queue("pool", {
          at: [3, 0],
          highlight: true,
          label: "Warm pool",
          level: 0.95,
          note: "idle, paid for",
          tone: "amber",
        }),
        machine("machine", {
          at: [3, 1],
          label: "Fresh machine",
          note: "old copy",
        }),
        agent("agent", { at: [4, 1] }),
        repository("code", {
          at: [4, 0],
          label: "Shared code",
          note: "changed",
        }),
        tool("tests", { at: [4, 2], block: "terminal", label: "Run tests" }),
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
        link("check", "agent", "tests", { label: "runs" }),
        link("result", "tests", "agent", { label: "result" })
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
      chapter: "recap",
      id: "recap",
      label: "What to keep",
      scene: scene(
        human("you", { at: [0, 1] }),
        system("chat", { at: [1, 1], label: "Team chat" }),
        script("schedule", { at: [1, 0], label: "Schedule" }),
        human("engineer", { at: [1, 2], label: "Engineer" }),
        queue("pool", { at: [3, 0], label: "Warm pool", level: 0.6 }),
        machine("machine", {
          at: [3, 1],
          label: "Fresh machine",
        }),
        agent("agent", { at: [4, 1] }),
        repository("code", { at: [4, 0], label: "Shared code" }),
        tool("tests", { at: [4, 2], block: "terminal", label: "Run tests" }),
        link("ask", "you", "chat", { label: "ask" }),
        link("trigger", "chat", "machine", { label: "starts" }),
        link("nightly", "schedule", "machine", { label: "starts" }),
        link("take", "pool", "machine", { label: "takes one" }),
        link("runs", "machine", "agent", { label: "runs" }),
        link("check", "agent", "tests", { label: "runs" }),
        link("result", "tests", "agent", { label: "result" }),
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
