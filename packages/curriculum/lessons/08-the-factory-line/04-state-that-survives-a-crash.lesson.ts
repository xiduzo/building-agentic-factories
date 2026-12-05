import { scene } from "@factories/scene/build";
import {
  harness,
  human,
  link,
  machine,
  model,
  packet,
  queue,
  repository,
  system,
} from "@factories/scene/kit";
import { defineLesson } from "../../src/define-lesson.ts";
import { fact } from "../../src/facts.ts";

export default defineLesson({
  difficulty: "advanced",
  id: "state-that-survives-a-crash",
  minutes: 9,
  module: "08-the-factory-line",
  recall: [
    {
      answer:
        "The invoice can be paid twice. To restart is not to resume: a run with no record does each step again.",
      options: [
        "The run pays the invoice a second time",
        "The run sees the payment and continues after it",
        "The bank refuses the payment as a repeat",
      ],
      partly: [
        {
          at: 2,
          why: "This is right when each payment carries a fixed name that the bank knows. Without that name, the bank sees a new payment.",
        },
      ],
      question:
        "A run pays an invoice, and the machine dies before the run ends. The run kept no record, and it starts again from the first step. What can happen?",
      right: 0,
      wrong: [
        {
          at: 1,
          why: "A run with no record knows nothing of the first payment. It cannot see what an earlier run did.",
        },
      ],
    },
    {
      answer:
        "A fixed name, such as the invoice number of a payment. It is the same in each try, so the receiver finds it.",
      options: [
        "The time at which the step sent the action",
        "A fixed name that is the same in each try",
        "A new number that the run makes for each try",
      ],
      question:
        "A step runs a second time after a crash. What lets the receiver of its action see that the action is a repeat?",
      right: 1,
      wrong: [
        {
          at: 0,
          why: "The second try has a different time. To the receiver, it looks like a new action.",
        },
        {
          at: 2,
          why: "A number that is new for each try makes each try look new. The receiver finds no match.",
        },
      ],
    },
  ],
  reviewedAt: "2026-12-05",
  steps: [
    {
      body: [
        "Follow the invoice ticket through the line again, and look at what each step touches. Model calls cost money. Edits change files on the machine.",
        {
          at: "code",
          text: "The push sends a branch to the shared code. Then the line opens a pull request and writes a comment on the ticket. Those marks stay in the outside world, whatever happens to the run.",
        },
        {
          at: "harness",
          text: "This lesson opens the agent again, to show where the state of a run lives. The harness runs the loop and keeps what the run knows. The model only answers each call.",
        },
      ],
      callout:
        "Some steps of a run leave marks outside the run. Those steps cause damage when they happen a second time.",
      chapter: "setup",
      id: "a-run-touches-the-outside",
      label: "A run touches the outside world",
      scene: scene(
        queue("tracker", { at: [0, 1], label: "Tracker", level: 0.5 }),
        harness("harness", { at: [1, 1], label: "Harness" }),
        model("model", { at: [1, 0] }),
        machine("machine", { at: [2, 1], label: "Machine" }),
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
          text: "The harness kept all that the run knew in the working memory of the machine: the completed steps, the answers of the model and the address of the pull request. All of that is gone.",
        },
      ],
      callout:
        "A run that keeps its state in memory loses the state when the process dies.",
      chapter: "problem",
      id: "the-machine-dies",
      label: "The machine dies halfway",
      lever: {
        goal: {
          found:
            "The marks outside the run stay, and the memory of them disappears. A new run cannot know that the pull request exists.",
          reading: "stays: it is in the outside world",
        },
        kind: "choice",
        options: [
          {
            label: "List of completed steps",
            reading: "lost: it was in memory",
            scene: {
              put: [
                harness("harness", {
                  at: [1, 1],
                  highlight: true,
                  label: "Harness",
                  note: "steps lost",
                  tone: "red",
                }),
              ],
            },
            spot: ["harness"],
          },
          {
            label: "Answers of the model",
            reading: "lost: it was in memory",
            scene: {
              put: [
                harness("harness", {
                  at: [1, 1],
                  highlight: true,
                  label: "Harness",
                  note: "answers lost",
                  tone: "red",
                }),
                model("model", { at: [1, 0], note: "paid, lost" }),
              ],
            },
            spot: ["harness"],
          },
          {
            label: "The open pull request",
            reading: "stays: it is in the outside world",
            scene: {
              put: [
                repository("code", {
                  at: [4, 1],
                  highlight: true,
                  label: "Shared code",
                  note: "still open",
                  tone: "green",
                }),
                human("reviewer", {
                  at: [5, 1],
                  highlight: true,
                  label: "Engineer",
                  note: "sees it",
                }),
                packet("first", "review", {
                  label: "still there",
                  tone: "green",
                }),
              ],
            },
            spot: ["code", "reviewer"],
          },
        ],
        outcome: "After the crash",
        prompt: "Look at",
        task: "The machine is dead. Pick each thing. Find the thing that is still there, and think about what a new run knows about it.",
      },
      scene: scene(
        queue("tracker", { at: [0, 1], label: "Tracker", level: 0.5 }),
        harness("harness", {
          at: [1, 1],
          label: "Harness",
          note: "state gone",
          tone: "red",
        }),
        model("model", { at: [1, 0] }),
        machine("machine", {
          at: [2, 1],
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
      chapter: "problem",
      id: "restart-repeats-everything",
      label: "A restart repeats everything",
      predict: {
        answer:
          "At the first step. The state was in memory, so nothing says where the run was. The new run does each step again.",
        options: [
          "At the step where the machine died, with the next action",
          "At the first step, with no knowledge of the old run",
          "At review, because it finds the open pull request",
        ],
        question:
          "The orchestrator sees a stalled run and starts it again. The state of the run was in memory. Where does the new run start?",
        right: 1,
        wrong: [
          {
            at: 0,
            why: "To continue there, the run must know which steps are complete. That knowledge was in memory, and it is gone.",
          },
          {
            at: 2,
            why: "The new run does not look for an open pull request. It knows of no earlier run.",
          },
        ],
      },
      scene: scene(
        queue("tracker", {
          at: [0, 1],
          label: "Tracker",
          level: 0.5,
          note: "two comments",
        }),
        harness("harness", {
          at: [1, 1],
          label: "Harness",
          note: "from the top",
        }),
        model("model", { at: [1, 0], note: "paid again" }),
        machine("machine", {
          at: [2, 1],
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
          text: "Record each step when it happens, in a place that lives longer than the machine. After each step that touches the outside world, the harness adds an entry: what it asked for and what it received.",
        },
        {
          at: "log",
          text: "Model calls are such steps. So are tool runs, the push and the pull request. The list only grows, and nobody changes an entry later. This list is the event log.",
        },
      ],
      callout:
        "Record the result of each step that touches the outside world before you start the next step.",
      chapter: "technique",
      id: "record-every-outside-step",
      label: "Record every step that touches the outside",
      predict: {
        answer:
          "A record outside the machine. After each step that touches the outside world, the harness writes the result there.",
        options: [
          "A record of each step, on the disk of the machine",
          "A record of each step, in a place outside the machine",
          "A summary of the run, written by the agent at its end",
        ],
        partly: [
          {
            at: 0,
            why: "A disk survives when only the process dies. But here the machine is gone, and its disk went with it.",
          },
        ],
        question:
          "The new run did not know about the push and the pull request. What did it need, and where must that be?",
        right: 1,
        wrong: [
          {
            at: 2,
            why: "A summary at the end never comes when the machine dies at the middle. The record must exist after each step.",
          },
        ],
      },
      scene: scene(
        queue("tracker", { at: [0, 1], label: "Tracker", level: 0.5 }),
        harness("harness", { at: [1, 1], label: "Harness" }),
        model("model", { at: [1, 0] }),
        machine("machine", { at: [2, 1], label: "Machine" }),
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
          text: "The machine dies again at the same point. A new harness starts the run at the first step, but now each step looks in the log first. Each outside action also has a fixed name, such as the branch of the ticket.",
        },
        {
          at: "log",
          text: "A step with a recorded result returns that result and does not run. There is no second model call, no second push and no second pull request. The first step without an entry runs for real.",
        },
        {
          at: "machine",
          text: "The files of the machine are state too. The replay skips the recorded edits, so the new machine has only what the line pushed. Thus push the branch, or save a snapshot, after each step that edits files.",
        },
      ],
      callout:
        "The run starts at the first step and does not repeat a recorded step. It arrives where it stopped.",
      chapter: "solution",
      id: "replay-skips-what-is-recorded",
      label: "Replay skips the recorded steps",
      scene: scene(
        queue("tracker", { at: [0, 1], label: "Tracker", level: 0.5 }),
        harness("harness", {
          at: [1, 1],
          highlight: true,
          label: "Harness",
          note: "new, replays",
          tone: "green",
        }),
        model("model", { at: [1, 0], note: "not called" }),
        machine("machine", {
          at: [2, 1],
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
        "The receiver must see the repeat. Here the fixed name of the action helps. If a pull request for the branch of the ticket exists, the step uses it.",
        {
          at: "code",
          text: "The log also holds what the run saw, not what is true now. While the ticket waited for review, the shared code changed.",
        },
      ],
      callout:
        "A log lets a run resume. It does not make a repeated action harmless, and it does not stop changes in the world.",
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
            scene: {
              put: [
                packet("second", "review", {
                  at: 0.3,
                  label: "finds the first",
                  tone: "green",
                }),
                human("reviewer", {
                  at: [5, 1],
                  highlight: true,
                  label: "Engineer",
                  note: "one",
                  tone: "green",
                }),
              ],
            },
          },
          {
            off: [0, 1],
            reading: "two: the step runs again and opens a second one",
            scene: {
              put: [
                packet("second", "review", {
                  at: 0.3,
                  label: "second one",
                  tone: "red",
                }),
                human("reviewer", {
                  at: [5, 1],
                  highlight: true,
                  label: "Engineer",
                  note: "two proposals",
                  tone: "red",
                }),
              ],
            },
          },
          {
            on: [0],
            reading: "one: the step does not run again",
            scene: {
              put: [
                harness("harness", {
                  at: [1, 1],
                  label: "Harness",
                  note: "skips the step",
                  tone: "green",
                }),
                human("reviewer", {
                  at: [5, 1],
                  highlight: true,
                  label: "Engineer",
                  note: "one",
                  tone: "green",
                }),
              ],
              take: ["second"],
            },
          },
        ],
        switches: [
          {
            label: "Entry is in the log",
            on: true,
            scene: {
              put: [
                repository("log", {
                  at: [1, 2],
                  block: "ledger",
                  highlight: true,
                  label: "Event log",
                  note: "entry there",
                  tone: "green",
                }),
                link("record", "harness", "log", { label: "records" }),
              ],
            },
          },
          {
            label: "Action has a fixed name",
            on: false,
            scene: {
              put: [
                machine("machine", {
                  at: [2, 1],
                  label: "Machine",
                  note: "fixed branch name",
                }),
              ],
            },
          },
        ],
        task: "Set the first switch to off: the machine died before the entry. Then find the setting that still gives one pull request.",
      },
      predict: {
        answer:
          "It runs the step again. The replay looks only in the log, and the log has no result for this step.",
        options: [
          "It skips the step, because the pull request exists",
          "It runs the step again, because the log has no result",
          "It stops the run, because the log and the world differ",
        ],
        question:
          "The machine dies after the pull request opens and before the harness writes the entry. What does the replay do with this step?",
        right: 1,
        wrong: [
          {
            at: 0,
            why: "The replay does not look at the world. It reads the log, and the log does not say that the pull request exists.",
          },
          {
            at: 2,
            why: "The replay compares nothing with the world. It cannot see that the log and the world differ.",
          },
        ],
      },
      scene: scene(
        queue("tracker", { at: [0, 1], label: "Tracker", level: 0.5 }),
        harness("harness", { at: [1, 1], label: "Harness" }),
        model("model", { at: [1, 0] }),
        machine("machine", { at: [2, 1], label: "Machine" }),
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
          note: "changed",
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
          at: "tracker",
          text: "Now the second example. A finance line pays the approved supplier invoices. The payment step sends one invoice to the bank. Then the machine dies, before the harness writes the entry.",
        },
        {
          at: "log",
          text: "The replay finds no entry, so it sends the payment again. The supplier receives the money twice. Here the repeat costs money, not a second pull request.",
        },
        {
          at: "bank",
          text: "The repair is the same fixed name. Send the invoice number with each payment. Before it pays, the payment step looks for that number. It refuses a second payment for a number that it already paid.",
        },
      ],
      callout:
        "The invoice number is to a payment what the branch name is to a pull request. Each is a fixed name that lets the receiver see a repeat.",
      chapter: "insight",
      id: "an-invoice-paid-twice",
      label: "An invoice paid twice",
      lever: {
        goal: {
          found:
            "The invoice number is the same in each try, so the payment step sees that it already paid. A new time or a new run number is different in each try, so it shows nothing.",
          reading: "paid once: the second try finds the number",
        },
        kind: "choice",
        options: [
          {
            label: "The time of the payment",
            reading: "paid twice: each try has a new time",
            scene: {
              put: [
                packet("second", "pay", {
                  at: 0.3,
                  label: "new time",
                  tone: "red",
                }),
                human("supplier", {
                  at: [5, 1],
                  highlight: true,
                  label: "Supplier",
                  note: "paid twice",
                  tone: "red",
                }),
                packet("twice", "money", { label: "money again", tone: "red" }),
              ],
            },
          },
          {
            label: "The number of the run",
            reading: "paid twice: the restart is a new run",
            scene: {
              put: [
                harness("harness", {
                  at: [1, 1],
                  highlight: true,
                  label: "Harness",
                  note: "new run",
                }),
                packet("second", "pay", {
                  at: 0.3,
                  label: "new run number",
                  tone: "red",
                }),
                human("supplier", {
                  at: [5, 1],
                  highlight: true,
                  label: "Supplier",
                  note: "paid twice",
                  tone: "red",
                }),
                packet("twice", "money", { label: "money again", tone: "red" }),
              ],
            },
            spot: ["harness"],
          },
          {
            label: "The invoice number",
            reading: "paid once: the second try finds the number",
            scene: {
              put: [
                system("bank", {
                  at: [4, 1],
                  block: "filebox",
                  highlight: true,
                  label: "Payment step",
                  note: "already paid",
                  tone: "green",
                }),
                packet("second", "pay", {
                  at: 0.3,
                  label: "same number",
                  tone: "green",
                }),
                human("supplier", {
                  at: [5, 1],
                  highlight: true,
                  label: "Supplier",
                  note: "paid once",
                  tone: "green",
                }),
              ],
            },
            spot: ["bank"],
          },
        ],
        outcome: "After the crash, the supplier is",
        prompt: "Each payment carries",
        task: "Pick each name. Find the name that stays the same when the step runs again.",
      },
      scene: scene(
        queue("tracker", {
          at: [0, 1],
          label: "Approved invoices",
          level: 0.5,
        }),
        harness("harness", { at: [1, 1], label: "Harness" }),
        model("model", { at: [1, 0] }),
        machine("machine", {
          at: [2, 1],
          label: "Machine",
          note: "died",
          tone: "red",
        }),
        repository("log", {
          at: [1, 2],
          block: "ledger",
          highlight: true,
          label: "Event log",
          note: "entry missing",
          tone: "amber",
        }),
        system("bank", {
          at: [4, 1],
          block: "filebox",
          highlight: true,
          label: "Payment step",
          note: "knows the number",
          tone: "green",
        }),
        human("supplier", { at: [5, 1], label: "Supplier" }),
        link("ticket", "tracker", "harness", { label: "invoice" }),
        link("call", "harness", "model", { label: "call" }),
        link("act", "harness", "machine", { label: "runs tools" }),
        link("record", "harness", "log", { dashed: true, label: "records" }),
        link("pay", "machine", "bank", { highlight: true, label: "pays" }),
        link("money", "bank", "supplier", { label: "money" }),
        packet("first", "pay", { at: 0.7, label: "invoice number" }),
        packet("second", "pay", { at: 0.3, label: "same number", tone: "red" })
      ),
    },
    {
      body: [
        {
          at: "bank",
          text: "A second way to pay twice needs no crash. The payment step sends the invoice to the bank and waits. No answer comes in time. The step reads this timeout as failed, and it pays again.",
        },
        {
          at: "supplier",
          text: `But a timeout means only that no answer came. The bank can be slow, or it paid and the answer did not arrive. In one research test, a plain retry after a lost answer did the work twice in ${fact("m08.retry-duplicates")} of the cases.`,
        },
        {
          at: "approver",
          text: "So record a timeout as unknown. Before you try again, ask the receiver with the fixed name: did this payment happen? Give an approval the same rule. It allows one named action, one time, so a retry cannot use it again.",
        },
      ],
      callout:
        "A timeout means unknown, not failed. Ask the receiver before you try again. An approval allows one action, one time.",
      chapter: "insight",
      id: "a-timeout-means-unknown",
      label: "A timeout means no answer, not failed",
      predict: {
        answer:
          "Nothing yet. The bank can be slow, or it refused, or it paid and the answer did not arrive. Ask it with the invoice number before you pay again.",
        options: [
          "The payment failed, so the step can send it again",
          "The bank got it, so the payment will arrive later",
          "Nothing yet, so the step must ask the bank first",
        ],
        question:
          "The payment step sends an invoice to the bank. No answer comes in time. What do you know about the payment?",
        right: 2,
        wrong: [
          {
            at: 0,
            why: "No answer is not a refusal. If the bank paid and the answer did not arrive, a second try pays twice.",
          },
          {
            at: 1,
            why: "No answer is also not a yes. If the bank never got the payment, the supplier waits for money that does not come.",
          },
        ],
      },
      scene: scene(
        queue("tracker", {
          at: [0, 1],
          label: "Approved invoices",
          level: 0.5,
        }),
        harness("harness", { at: [1, 1], label: "Harness" }),
        model("model", { at: [1, 0] }),
        machine("machine", { at: [2, 1], label: "Machine" }),
        repository("log", {
          at: [1, 2],
          block: "ledger",
          label: "Event log",
          note: "unknown",
          tone: "amber",
        }),
        human("approver", {
          at: [3, 0],
          label: "Approver",
          note: "one payment, once",
        }),
        system("bank", {
          at: [4, 1],
          block: "filebox",
          highlight: true,
          label: "Payment step",
          note: "no answer in time",
          tone: "amber",
        }),
        human("supplier", { at: [5, 1], label: "Supplier" }),
        link("ticket", "tracker", "harness", { label: "invoice" }),
        link("call", "harness", "model", { label: "call" }),
        link("act", "harness", "machine", { label: "runs tools" }),
        link("record", "harness", "log", { label: "records" }),
        link("approve", "approver", "bank", { label: "approval" }),
        link("pay", "machine", "bank", { highlight: true, label: "pays" }),
        link("money", "bank", "supplier", { dashed: true, label: "money?" }),
        packet("first", "pay", { at: 0.7, label: "invoice number" }),
        packet("lost", "money", { label: "answer lost", tone: "amber" })
      ),
    },
    {
      body: [
        {
          at: "log",
          text: "With the log outside, the parts separate. The record of the run stays. You can replace the harness and the machine, on a different host if necessary.",
        },
        `The record can be light. One published orchestrator ${fact("m08.orchestrator-no-database")}. After a restart, it reads the tracker and the workspaces that it kept on disk, so that disk must survive. Choose the smallest record that lets your runs resume.`,
      ],
      callout:
        "Keep the record of a run apart from the things that can die. Then you can discard each machine.",
      chapter: "insight",
      id: "the-record-outlives-the-machine",
      label: "The record outlives the machine",
      scene: scene(
        queue("tracker", { at: [0, 1], label: "Tracker", level: 0.5 }),
        harness("harness", {
          at: [1, 1],
          label: "Harness",
          note: "replaceable",
        }),
        model("model", { at: [1, 0] }),
        machine("machine", {
          at: [2, 1],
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
        "A run with no record that dies and starts again repeats its marks on the outside world. It can open a second pull request or pay a supplier twice, and it pays again for each model call.",
        "Record the result of each such step in an event log outside the machine. After a crash, the run replays from the first step and does not repeat a recorded step.",
        "Durable is not correct. A repeated action needs a fixed name that the receiver knows: the branch of the ticket, or the invoice number of a payment. And the world changes while a run waits.",
      ],
      callout:
        "Next: runs resume now, and many still end blocked. The cause is in the workspace where the agent works.",
      chapter: "recap",
      id: "recap",
      label: "What to keep",
      scene: scene(
        queue("tracker", { at: [0, 1], label: "Tracker", level: 0.5 }),
        harness("harness", { at: [1, 1], label: "Harness" }),
        model("model", { at: [1, 0] }),
        machine("machine", { at: [2, 1], label: "Machine" }),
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
