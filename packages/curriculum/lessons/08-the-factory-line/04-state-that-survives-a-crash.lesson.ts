import { scene } from "@factories/scene/build";
import {
  app,
  human,
  link,
  model,
  packet,
  queue,
  repository,
  sandbox,
} from "@factories/scene/kit";
import { defineLesson } from "../../src/define-lesson.ts";

export default defineLesson({
  difficulty: "advanced",
  id: "state-that-survives-a-crash",
  metrics: [
    { id: "prs", label: "Pull requests opened for the ticket" },
    { id: "repaid", label: "Model calls paid for twice" },
    { id: "recorded", label: "Steps with a recorded result" },
    { id: "after", label: "After a crash the run" },
  ],
  minutes: 9,
  module: "08-the-factory-line",
  reviewedAt: "2026-12-04",
  steps: [
    {
      body: [
        "Follow the invoice ticket through the line again, and look at what each step touches. Model calls cost money. Edits change files on the machine.",
        {
          at: "code",
          text: "The push sends a branch to the shared code. Then the line opens a pull request and writes a comment on the ticket. Those marks stay in the outside world, whatever happens to the run.",
        },
      ],
      callout:
        "Some steps of a run leave marks outside the run. Those steps cause damage when they happen a second time.",
      changed: [],
      chapter: "setup",
      id: "a-run-touches-the-outside",
      label: "A run touches the outside world",
      metrics: { after: "—", prs: 0, recorded: 0, repaid: 0 },
      scene: scene(
        queue("tracker", { at: [0, 1], label: "Tracker", level: 0.5 }),
        app("harness", { at: [1, 1], block: "rack", label: "Harness" }),
        model("model", { at: [1, 0] }),
        sandbox("machine", { at: [2, 1], block: "server", label: "Machine" }),
        repository("code", { at: [4, 1], label: "Shared code" }),
        human("reviewer", { at: [5, 1], label: "Engineer" }),
        link("ticket", "tracker", "harness", { label: "ticket" }),
        link("call", "harness", "model", { label: "call" }),
        link("act", "harness", "machine", { label: "runs tools" }),
        link("push", "machine", "code", { label: "pushes" }),
        link("review", "code", "reviewer", { label: "pull request" }),
        packet("work", "ticket", { label: "invoice button" })
      ),
    },
    {
      body: [
        {
          at: "machine",
          text: "The run is at the middle. The agent wrote the button, the line pushed it, and the pull request is open. Then the machine dies. Machines in a pool exist for a short time, so this happens.",
        },
        {
          at: "harness",
          text: "The run kept all that it knew in memory: the completed steps, the answers of the model and the address of the pull request. All of that is gone.",
        },
      ],
      callout:
        "A run that keeps its state in memory loses the state when the process dies.",
      changed: [
        "The pull request is open",
        "The machine dies",
        "The harness loses what it knew",
      ],
      chapter: "problem",
      id: "the-machine-dies",
      label: "The machine dies half way",
      lever: {
        goal: {
          found:
            "The marks outside the run stay, and the memory of them goes. A new run cannot know that the pull request exists.",
          reading: "stays: it is in the outside world",
        },
        kind: "choice",
        options: [
          {
            label: "List of completed steps",
            reading: "lost: it was in memory",
            spot: ["harness"],
          },
          {
            label: "Answers of the model",
            reading: "lost: it was in memory",
            spot: ["harness"],
          },
          {
            label: "The open pull request",
            reading: "stays: it is in the outside world",
            spot: ["code", "reviewer"],
          },
        ],
        outcome: "After the crash",
        prompt: "Look at",
        task: "The machine is dead. Pick each thing. Find the thing that is still there, and think what a new run knows about it.",
      },
      metrics: { after: "is lost", prs: 1, recorded: 0, repaid: 0 },
      scene: scene(
        queue("tracker", { at: [0, 1], label: "Tracker", level: 0.5 }),
        app("harness", {
          at: [1, 1],
          block: "rack",
          label: "Harness",
          note: "state gone",
          tone: "red",
        }),
        model("model", { at: [1, 0] }),
        sandbox("machine", {
          at: [2, 1],
          block: "server",
          highlight: true,
          label: "Machine",
          note: "dead",
          tone: "red",
        }),
        repository("code", { at: [4, 1], label: "Shared code" }),
        human("reviewer", { at: [5, 1], label: "Engineer" }),
        link("ticket", "tracker", "harness", { label: "ticket" }),
        link("call", "harness", "model", { dashed: true, label: "call" }),
        link("act", "harness", "machine", {
          dashed: true,
          label: "runs tools",
        }),
        link("push", "machine", "code", { dashed: true, label: "pushes" }),
        link("review", "code", "reviewer", { label: "pull request" }),
        packet("first", "review", { label: "first pull request" })
      ),
    },
    {
      body: [
        {
          at: "harness",
          text: "The orchestrator sees a stalled run and starts it again, which is correct. The run starts at the first step, because nothing says where it was.",
        },
        {
          at: "reviewer",
          text: "The agent writes the button a second time, with small differences. The line pushes, opens a second pull request and writes a second comment. The engineer finds two proposals for one ticket.",
        },
      ],
      callout:
        "To restart is not to resume. A run that starts again repeats each mark that it left.",
      changed: [
        "The run starts at the first step",
        "A second pull request appears",
        "You pay for each model call again",
      ],
      chapter: "problem",
      id: "restart-repeats-everything",
      label: "A restart repeats everything",
      metrics: { after: "starts over", prs: 2, recorded: 0, repaid: 14 },
      predict: {
        answer:
          "At the first step. The state was in memory, so the new run knows nothing. It does each step again, and it leaves each mark again.",
        options: [
          "At the step where the machine died",
          "At the first step",
          "At review, because the pull request is open",
        ],
        question:
          "The orchestrator sees a stalled run and starts it again. The state of the run was in memory. Where does the new run start?",
        right: 1,
      },
      scene: scene(
        queue("tracker", {
          at: [0, 1],
          label: "Tracker",
          level: 0.5,
          note: "two comments",
        }),
        app("harness", {
          at: [1, 1],
          block: "rack",
          label: "Harness",
          note: "from the top",
        }),
        model("model", { at: [1, 0], note: "paid again" }),
        sandbox("machine", {
          at: [2, 1],
          block: "server",
          label: "Machine",
          note: "new",
        }),
        repository("code", { at: [4, 1], label: "Shared code" }),
        human("reviewer", {
          at: [5, 1],
          highlight: true,
          label: "Engineer",
          note: "which one?",
        }),
        link("ticket", "tracker", "harness", { label: "ticket" }),
        link("call", "harness", "model", { highlight: true, label: "call" }),
        link("act", "harness", "machine", { label: "runs tools" }),
        link("push", "machine", "code", { label: "pushes" }),
        link("review", "code", "reviewer", {
          highlight: true,
          label: "pull request",
        }),
        packet("first", "review", { at: 0.7, label: "first" }),
        packet("second", "review", { at: 0.3, label: "second", tone: "red" })
      ),
    },
    {
      body: [
        {
          at: "harness",
          text: "Write things down when they happen, in a place that lives longer than the machine. After each step that touches the outside world, the harness adds an entry: what it asked for and what came back.",
        },
        {
          at: "log",
          text: "Model calls are such steps. So are tool runs, the push and the pull request. The list only grows, and nobody changes an entry later. This list is the event log.",
        },
      ],
      callout:
        "Record the result of each step that touches the outside world before you start the next step.",
      changed: [
        "An event log is outside the machine",
        "The harness records each result in the log",
      ],
      chapter: "technique",
      id: "record-every-outside-step",
      label: "Record every step that touches the outside",
      metrics: { after: "—", prs: 1, recorded: 16, repaid: 0 },
      predict: {
        answer:
          "A record outside the machine. After each step that touches the outside world, write its result there. Then a new run can see the completed steps.",
        options: [
          "A record in the memory of the harness",
          "A record outside the machine",
          "A second machine that does the same steps",
        ],
        question:
          "The new run did not know about the push and the pull request. What did it need, and where must that be?",
        right: 1,
      },
      scene: scene(
        queue("tracker", { at: [0, 1], label: "Tracker", level: 0.5 }),
        app("harness", { at: [1, 1], block: "rack", label: "Harness" }),
        model("model", { at: [1, 0] }),
        sandbox("machine", { at: [2, 1], block: "server", label: "Machine" }),
        repository("log", {
          at: [1, 2],
          block: "ledger",
          highlight: true,
          label: "Event log",
          tone: "green",
        }),
        repository("code", { at: [4, 1], label: "Shared code" }),
        human("reviewer", { at: [5, 1], label: "Engineer" }),
        link("ticket", "tracker", "harness", { label: "ticket" }),
        link("call", "harness", "model", { label: "call" }),
        link("act", "harness", "machine", { label: "runs tools" }),
        link("record", "harness", "log", {
          highlight: true,
          label: "records",
        }),
        link("push", "machine", "code", { label: "pushes" }),
        link("review", "code", "reviewer", { label: "pull request" }),
        packet("entry", "record", { label: "result", tone: "green" })
      ),
    },
    {
      body: [
        {
          at: "harness",
          text: "The machine dies again at the same point. A new harness starts the run at the first step, but now each step looks in the log first.",
        },
        {
          at: "log",
          text: "A step with a recorded result returns that result and does not run. There is no second model call, no second push and no second pull request. The first step without an entry runs for real.",
        },
        {
          at: "machine",
          text: "The files come back in a different way: the new machine gets the pushed branch. A run that waits days for review holds no machine at all.",
        },
      ],
      callout:
        "The run starts at the first step and does not repeat a recorded step. It arrives where it stopped, and nothing happens a second time.",
      changed: [
        "A new harness and a new machine continue the run",
        "The log answers for each recorded step",
        "One pull request stays one",
      ],
      chapter: "solution",
      id: "replay-skips-what-is-recorded",
      label: "Replay skips what is recorded",
      metrics: { after: "resumes", prs: 1, recorded: 16, repaid: 0 },
      scene: scene(
        queue("tracker", { at: [0, 1], label: "Tracker", level: 0.5 }),
        app("harness", {
          at: [1, 1],
          block: "rack",
          highlight: true,
          label: "Harness",
          note: "new, replays",
          tone: "green",
        }),
        model("model", { at: [1, 0], note: "not called" }),
        sandbox("machine", {
          at: [2, 1],
          block: "server",
          label: "Machine",
          note: "new",
        }),
        repository("log", {
          at: [1, 2],
          block: "ledger",
          label: "Event log",
          tone: "green",
        }),
        repository("code", { at: [4, 1], label: "Shared code" }),
        human("reviewer", { at: [5, 1], label: "Engineer" }),
        link("ticket", "tracker", "harness", { label: "ticket" }),
        link("call", "harness", "model", { dashed: true, label: "call" }),
        link("act", "harness", "machine", { label: "runs tools" }),
        link("replay", "log", "harness", {
          highlight: true,
          label: "recorded results",
        }),
        link("fetch", "code", "machine", { label: "the branch" }),
        link("review", "code", "reviewer", { label: "pull request" }),
        packet("known", "replay", { label: "already done", tone: "green" }),
        packet("first", "review", { label: "still one", tone: "green" })
      ),
    },
    {
      body: [
        {
          at: "log",
          text: "Durable is not the same as correct. Suppose that the machine dies after the pull request opens and before the harness writes the entry. The log has no result, so the step runs again.",
        },
        "The receiver must see the repeat. Give the action a fixed name, such as the branch of the ticket. If a pull request for that branch exists, the step uses it.",
        {
          at: "code",
          text: "The log also holds what the run saw, not what is true now. While the ticket waited for review, the shared code changed.",
        },
      ],
      callout:
        "A log lets a run resume. It does not make a repeated action harmless, and it does not stop changes in the world.",
      changed: [
        "A crash comes between the action and its entry",
        "The step repeats, and the shared code changed",
      ],
      chapter: "trade-off",
      id: "durable-is-not-correct",
      label: "Durable is not the same as correct",
      lever: {
        goal: {
          found:
            "The log cannot help when the entry is missing. A fixed name lets the receiver see the repeat, so the second try does no damage.",
          reading: "one: the step runs again and uses the one that exists",
        },
        kind: "switches",
        otherwise: "one: the step does not run again",
        outcome: "Pull requests for the ticket",
        prompt: "The pull request opened, and then the machine died",
        rules: [
          {
            off: [0],
            on: [1],
            reading: "one: the step runs again and uses the one that exists",
          },
          {
            off: [0, 1],
            reading: "two: the step runs again and opens a second one",
          },
        ],
        switches: [
          { label: "Entry is in the log", on: true },
          { label: "Action has a fixed name", on: false },
        ],
        task: "Set the first switch to off: the machine died before the entry. Then find the setting that still gives one pull request.",
      },
      metrics: { after: "resumes", prs: 2, recorded: 15, repaid: 0 },
      predict: {
        answer:
          "It runs the step again. The replay looks only in the log, and the log has no result for this step.",
        options: [
          "It does not run the step: the pull request exists",
          "It runs the step again: the log has no result",
          "It stops and asks a person",
        ],
        question:
          "The machine dies after the pull request opens and before the harness writes the entry. What does the replay do with this step?",
        right: 1,
      },
      scene: scene(
        queue("tracker", { at: [0, 1], label: "Tracker", level: 0.5 }),
        app("harness", { at: [1, 1], block: "rack", label: "Harness" }),
        model("model", { at: [1, 0] }),
        sandbox("machine", { at: [2, 1], block: "server", label: "Machine" }),
        repository("log", {
          at: [1, 2],
          block: "ledger",
          highlight: true,
          label: "Event log",
          note: "entry missing",
          tone: "amber",
        }),
        repository("code", {
          at: [4, 1],
          highlight: true,
          label: "Shared code",
          note: "moved on",
          tone: "amber",
        }),
        human("reviewer", { at: [5, 1], label: "Engineer" }),
        link("ticket", "tracker", "harness", { label: "ticket" }),
        link("call", "harness", "model", { label: "call" }),
        link("act", "harness", "machine", { label: "runs tools" }),
        link("record", "harness", "log", { dashed: true, label: "records" }),
        link("push", "machine", "code", { label: "pushes" }),
        link("review", "code", "reviewer", {
          highlight: true,
          label: "pull request",
        }),
        packet("first", "review", { at: 0.7, label: "first" }),
        packet("second", "review", { at: 0.3, label: "again?", tone: "red" })
      ),
    },
    {
      body: [
        {
          at: "log",
          text: "With the log outside, the parts separate. The record of the run stays. You can replace the harness and the machine, on a different host if necessary.",
        },
        "The record can be light. One published orchestrator keeps no database of its own. After a restart, it reads the tracker and the workspaces that it left on disk. Choose the smallest record that lets your runs resume.",
      ],
      callout:
        "Keep the record of a run apart from the things that can die. Then you can discard each machine.",
      changed: [
        "The log is the record of the run",
        "You can replace the harness and the machine",
      ],
      chapter: "insight",
      id: "the-record-outlives-the-machine",
      label: "The record outlives the machine",
      metrics: { after: "resumes", prs: 1, recorded: 16, repaid: 0 },
      scene: scene(
        queue("tracker", { at: [0, 1], label: "Tracker", level: 0.5 }),
        app("harness", {
          at: [1, 1],
          block: "rack",
          label: "Harness",
          note: "replaceable",
        }),
        model("model", { at: [1, 0] }),
        sandbox("machine", {
          at: [2, 1],
          block: "server",
          label: "Machine",
          note: "replaceable",
        }),
        repository("log", {
          at: [1, 2],
          block: "ledger",
          highlight: true,
          label: "Event log",
          note: "kept",
          tone: "green",
        }),
        repository("code", { at: [4, 1], label: "Shared code" }),
        human("reviewer", { at: [5, 1], label: "Engineer" }),
        link("ticket", "tracker", "harness", { label: "ticket" }),
        link("call", "harness", "model", { label: "call" }),
        link("act", "harness", "machine", { label: "runs tools" }),
        link("record", "harness", "log", { label: "records" }),
        link("push", "machine", "code", { label: "pushes" }),
        link("review", "code", "reviewer", { label: "pull request" })
      ),
    },
    {
      body: [
        "A run that dies and starts again repeats its marks on the outside world. It pushes again, opens a second pull request and pays again for each model call.",
        "Record the result of each such step in an event log outside the machine. After a crash, the run replays from the first step and does not repeat a recorded step.",
        "Durable is not correct. A repeated action needs a fixed name that the receiver knows, and the world changes while a run waits.",
      ],
      callout:
        "Next: runs resume now, and many still end blocked. The cause is in the repository.",
      changed: [],
      chapter: "recap",
      id: "recap",
      label: "What to keep",
      metrics: { after: "resumes", prs: 1, recorded: 16, repaid: 0 },
      scene: scene(
        queue("tracker", { at: [0, 1], label: "Tracker", level: 0.5 }),
        app("harness", { at: [1, 1], block: "rack", label: "Harness" }),
        model("model", { at: [1, 0] }),
        sandbox("machine", { at: [2, 1], block: "server", label: "Machine" }),
        repository("log", { at: [1, 2], block: "ledger", label: "Event log" }),
        repository("code", { at: [4, 1], label: "Shared code" }),
        human("reviewer", { at: [5, 1], label: "Engineer" }),
        link("ticket", "tracker", "harness", { label: "ticket" }),
        link("call", "harness", "model", { label: "call" }),
        link("act", "harness", "machine", { label: "runs tools" }),
        link("record", "harness", "log", { label: "records" }),
        link("push", "machine", "code", { label: "pushes" }),
        link("review", "code", "reviewer", { label: "pull request" })
      ),
    },
  ],
  subtitle:
    "How a run that dies at the middle continues where it stopped, and what a log cannot promise",
  title: "State that survives a crash",
  volatility: "evergreen",
});
