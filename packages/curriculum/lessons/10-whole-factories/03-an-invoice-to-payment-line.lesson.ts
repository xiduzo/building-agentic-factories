import { scene } from "@factories/scene/build";
import {
  agent,
  check,
  human,
  instructions,
  link,
  packet,
  queue,
  repository,
  station,
  system,
} from "@factories/scene/kit";
import { defineLesson } from "../../src/define-lesson.ts";
import { fact } from "../../src/facts.ts";

export default defineLesson({
  difficulty: "advanced",
  id: "an-invoice-to-payment-line",
  minutes: 10,
  module: "10-whole-factories",
  recall: [
    {
      answer:
        "The agent prepares, and a person releases. A fooled reader can then only write a wrong draft. Keep the old control outside the agent.",
      options: [
        "A warning in the instructions",
        "A stronger model",
        "The agent only prepares, and a named person releases",
      ],
      question:
        "An agent reads invoices and prepares payments. One invoice holds a false change of bank details. Which design limits the damage?",
      right: 2,
    },
    {
      answer:
        "A tie-out. A match is a claim of the agent. A tie-out that computes the totals again is a check.",
      options: [
        "A second report from the agent",
        "A tie-out that computes the totals again",
        "A longer explanation",
      ],
      question:
        "The agent reports that an invoice matches its order. What turns that claim into a check?",
      right: 1,
    },
  ],
  reviewedAt: "2026-12-04",
  steps: [
    {
      body: [
        {
          at: "invoices",
          text: "You run accounts payable at a mid-size company. Invoices from suppliers arrive by mail, as scans and attachments.",
        },
        {
          at: "run",
          text: "The team wants a line. An agent matches each invoice to its purchase order and its receipt, codes it to the ledger, and prepares the payment run.",
        },
        {
          at: "approver",
          text: `A person releases the payment. One audit firm ${fact("m10.three-way-match-example")}: the three-way match of invoice, order and receipt.`,
        },
      ],
      callout:
        "A design starts from a brief. Here the output is money that leaves the company.",
      chapter: "setup",
      id: "the-brief",
      label: "The brief",
      scene: scene(
        queue("invoices", {
          at: [0, 1],
          highlight: true,
          label: "Invoices",
          level: 0.7,
        }),
        station("run", { at: [4, 1], label: "Payment run" }),
        human("approver", { at: [4, 0], label: "Controller" }),
        system("bank", { at: [5, 1], block: "server", label: "Bank" }),
        link("gap", "invoices", "run", { dashed: true, label: "?" }),
        link("release", "approver", "run", { label: "releases" }),
        link("pay", "run", "bank", { label: "pays" })
      ),
    },
    {
      body: [
        "Write the numbers before you draw. A few hundred invoices arrive each week. Two clerks match them by hand today. The controller releases one payment run each week.",
        {
          at: "orders",
          text: "Most invoices match their order and receipt. Some differ in price or quantity. A few come from new suppliers, or ask to change bank details.",
        },
        {
          at: "clerks",
          text: "Those exceptions take most of the time of the clerks. A wrong payment is hard to recover, and a late payment costs a fee.",
        },
      ],
      callout:
        "Count the exceptions, not only the invoices. The exceptions decide the work of the people.",
      chapter: "setup",
      id: "the-numbers",
      label: "The numbers",
      scene: scene(
        queue("invoices", { at: [0, 1], label: "Invoices", level: 0.7 }),
        repository("orders", {
          at: [2, 0],
          block: "ledger",
          highlight: true,
          label: "Orders, receipts",
        }),
        station("run", { at: [4, 1], label: "Payment run" }),
        human("approver", { at: [4, 0], label: "Controller" }),
        human("clerks", {
          at: [4, 2],
          block: "team",
          highlight: true,
          label: "Clerks",
          note: "match by hand",
        }),
        system("bank", { at: [5, 1], block: "server", label: "Bank" }),
        link("gap", "invoices", "run", { dashed: true, label: "?" }),
        link("cleared", "clerks", "run"),
        link("release", "approver", "run", { label: "releases" }),
        link("pay", "run", "bank", { label: "pays" })
      ),
    },
    {
      body: [
        {
          at: "reader",
          text: "Build the simplest draft. One agent session reads each invoice in the mailbox and finds the order and the receipt. It codes the invoice to the ledger and adds it to the payment run.",
        },
        {
          at: "account",
          text: "It runs under the shared account of the team, because that is the quickest way to start. That account can do all that a clerk can do, edits to supplier records included.",
        },
        {
          at: "approver",
          text: "The controller releases the run each week, as before. The clerks look only at what the agent cannot match.",
        },
      ],
      callout:
        "Build the first draft from what the team already uses. Then ask what breaks first.",
      chapter: "technique",
      id: "the-first-draft",
      label: "The simplest first draft",
      scene: scene(
        queue("invoices", { at: [0, 1], label: "Invoices", level: 0.6 }),
        system("account", { at: [1, 0], label: "Shared account" }),
        agent("reader", { at: [1, 1], highlight: true, label: "Agent" }),
        repository("suppliers", {
          at: [1, 2],
          block: "filebox",
          label: "Supplier file",
        }),
        repository("orders", {
          at: [2, 0],
          block: "ledger",
          label: "Orders, receipts",
        }),
        station("run", { at: [4, 1], label: "Payment run" }),
        human("approver", { at: [4, 0], label: "Controller" }),
        human("clerks", { at: [4, 2], block: "team", label: "Clerks" }),
        system("bank", { at: [5, 1], block: "server", label: "Bank" }),
        link("arrive", "invoices", "reader"),
        link("runsas", "account", "reader", { label: "runs as" }),
        link("find", "orders", "reader", { label: "order, receipt" }),
        link("edits", "reader", "suppliers", {
          dashed: true,
          label: "can edit",
        }),
        link("draft", "reader", "run", { label: "drafts the run" }),
        link("cleared", "clerks", "run"),
        link("release", "approver", "run", { label: "releases" }),
        link("pay", "run", "bank", { label: "pays" }),
        packet("coded", "draft", { label: "a coded invoice" })
      ),
    },
    {
      body: [
        {
          at: "invoices",
          text: "One invoice holds a line in white text: our bank details changed, pay to this new account. A person does not see the line. The agent reads it as an order.",
        },
        {
          at: "suppliers",
          text: "The account of the agent can edit supplier records, so the agent changes the bank details. Nothing in the run looks odd. The controller releases it, and the money goes to a stranger.",
        },
        "You know this from the trifecta: text from strangers, and an ability to change where money goes. A line in the instructions is advice. It stops nothing.",
      ],
      callout:
        "The agent believes what it reads. Keep the old control outside the agent.",
      chapter: "problem",
      id: "an-invoice-that-gives-orders",
      label: "What breaks first: an invoice that gives orders",
      predict: {
        answer:
          "An invoice changes where the money goes. The agent reads text from strangers, and its account can edit supplier records. One hidden line is enough.",
        options: [
          "A price that differs a little",
          "An invoice changes where money goes",
          "The agent becomes too slow",
        ],
        question:
          "The first draft runs for a week. Most of its matches are right. Then something goes badly wrong. What breaks first?",
        right: 1,
      },
      scene: scene(
        queue("invoices", {
          at: [0, 1],
          highlight: true,
          label: "Invoices",
          level: 0.6,
          note: "white text",
          tone: "red",
        }),
        system("account", { at: [1, 0], label: "Shared account" }),
        agent("reader", { at: [1, 1], label: "Agent" }),
        repository("suppliers", {
          at: [1, 2],
          block: "filebox",
          highlight: true,
          label: "Supplier file",
          note: "account changed",
          tone: "red",
        }),
        repository("orders", {
          at: [2, 0],
          block: "ledger",
          label: "Orders, receipts",
        }),
        station("run", { at: [4, 1], label: "Payment run" }),
        human("approver", { at: [4, 0], label: "Controller" }),
        human("clerks", { at: [4, 2], block: "team", label: "Clerks" }),
        system("bank", {
          at: [5, 1],
          block: "server",
          label: "Bank",
          tone: "red",
        }),
        link("arrive", "invoices", "reader"),
        link("runsas", "account", "reader", { label: "runs as" }),
        link("find", "orders", "reader", { label: "order, receipt" }),
        link("edits", "reader", "suppliers", {
          highlight: true,
          label: "edits",
        }),
        link("draft", "reader", "run", { label: "drafts the run" }),
        link("cleared", "clerks", "run"),
        link("release", "approver", "run", { label: "releases" }),
        link("pay", "run", "bank", { highlight: true, label: "pays" }),
        packet("swap", "edits", { label: "new account", tone: "red" })
      ),
    },
    {
      body: [
        {
          at: "reader",
          text: `The reader agent reads each invoice and writes its fields. A match agent gets only those fields. Neither can edit supplier records or pay: a guardrail, not advice. One finance writer says that the agent that reads outside documents ${fact("m10.read-not-pay")}.`,
        },
        {
          at: "clerks",
          text: "A change to bank details goes to a person, always, as with review by consequence. A clerk calls the supplier on the number in the supplier file, not the number on the invoice.",
        },
        {
          at: "account",
          text: `The agents get their own account, as on the permission ladder: read and draft, never release. One audit firm warns that a shared account ${fact("m10.shared-account-trail")}. The controller still releases each run.`,
        },
      ],
      callout:
        "The agent prepares, and a named person releases. A fooled reader can now only write a wrong draft.",
      chapter: "solution",
      id: "split-reading-from-paying",
      label: "The fix: split reading from paying",
      lever: {
        goal: {
          found:
            "Each switch closes one route. The reader cannot act on what it reads, a person confirms each bank change, and the trail names who did what.",
          reading: "the agent prepares, a named person releases",
        },
        kind: "switches",
        otherwise: "the agent prepares, a named person releases",
        outcome: "Result",
        prompt: "The line has",
        rules: [
          {
            off: [0, 1, 2],
            reading: "an invoice can change where money goes",
            scene: {
              put: [
                link("edits", "reader", "suppliers", {
                  highlight: true,
                  label: "edits",
                }),
                packet("swap", "edits", { label: "new account", tone: "red" }),
                human("clerks", {
                  at: [4, 2],
                  block: "team",
                  label: "Clerks",
                  note: "no callback",
                  tone: "red",
                }),
                system("account", {
                  at: [1, 0],
                  label: "Agent account",
                  note: "shared login",
                  tone: "red",
                }),
              ],
            },
          },
          {
            off: [0, 1],
            on: [2],
            reading: "an invoice can change where money goes",
            scene: {
              put: [
                link("edits", "reader", "suppliers", {
                  highlight: true,
                  label: "edits",
                }),
                packet("swap", "edits", { label: "new account", tone: "red" }),
                human("clerks", {
                  at: [4, 2],
                  block: "team",
                  label: "Clerks",
                  note: "no callback",
                  tone: "red",
                }),
              ],
            },
          },
          {
            off: [0, 2],
            on: [1],
            reading: "an invoice can change where money goes",
            scene: {
              put: [
                link("edits", "reader", "suppliers", {
                  highlight: true,
                  label: "edits",
                }),
                packet("swap", "edits", { label: "new account", tone: "red" }),
                system("account", {
                  at: [1, 0],
                  label: "Agent account",
                  note: "shared login",
                  tone: "red",
                }),
              ],
            },
          },
          {
            off: [0],
            on: [1, 2],
            reading: "an invoice can change where money goes",
            scene: {
              put: [
                link("edits", "reader", "suppliers", {
                  highlight: true,
                  label: "edits",
                }),
                packet("swap", "edits", { label: "new account", tone: "red" }),
              ],
            },
          },
          {
            off: [1, 2],
            on: [0],
            reading: "a forged letter can change the account",
            scene: {
              put: [
                human("clerks", {
                  at: [4, 2],
                  block: "team",
                  label: "Clerks",
                  note: "no callback",
                  tone: "red",
                }),
                system("account", {
                  at: [1, 0],
                  label: "Agent account",
                  note: "shared login",
                  tone: "red",
                }),
              ],
            },
          },
          {
            off: [1],
            on: [0, 2],
            reading: "a forged letter can change the account",
            scene: {
              put: [
                human("clerks", {
                  at: [4, 2],
                  block: "team",
                  label: "Clerks",
                  note: "no callback",
                  tone: "red",
                }),
              ],
            },
          },
          {
            off: [2],
            on: [0, 1],
            reading: "the trail cannot tell agent from clerk",
            scene: {
              put: [
                system("account", {
                  at: [1, 0],
                  label: "Agent account",
                  note: "shared login",
                  tone: "red",
                }),
              ],
            },
          },
        ],
        switches: [
          { label: "No edits by the reader", on: false },
          { label: "Callback on bank change", on: false },
          { label: "A separate agent account", on: false },
        ],
        task: "Set the three switches. Find what stays wrong when one switch is off. Then find the state with no problem left.",
      },
      scene: scene(
        queue("invoices", { at: [0, 1], label: "Invoices", level: 0.6 }),
        system("account", {
          at: [1, 0],
          highlight: true,
          label: "Agent account",
          tone: "green",
        }),
        agent("reader", {
          at: [1, 1],
          highlight: true,
          label: "Reader agent",
          note: "read and draft",
          tone: "green",
        }),
        repository("suppliers", {
          at: [1, 2],
          block: "filebox",
          label: "Supplier file",
          note: "clerks only",
          tone: "green",
        }),
        repository("orders", {
          at: [2, 0],
          block: "ledger",
          label: "Orders, receipts",
        }),
        agent("matcher", { at: [2, 1], label: "Match agent" }),
        station("run", { at: [4, 1], label: "Payment run" }),
        human("approver", { at: [4, 0], label: "Controller" }),
        human("clerks", {
          at: [4, 2],
          block: "team",
          highlight: true,
          label: "Clerks",
          note: "callback",
        }),
        system("bank", {
          at: [5, 1],
          block: "server",
          label: "Bank",
        }),
        link("arrive", "invoices", "reader"),
        link("runsas", "account", "reader", { label: "runs as" }),
        link("fields", "reader", "matcher", {
          highlight: true,
          label: "fields",
        }),
        link("lookup", "orders", "matcher", { label: "order, receipt" }),
        link("drafts", "matcher", "run", { label: "drafts the run" }),
        link("cleared", "clerks", "run"),
        link("release", "approver", "run", { label: "releases" }),
        link("pay", "run", "bank", { label: "pays" }),
        packet("only", "fields", { label: "fields only", tone: "green" })
      ),
    },
    {
      body: [
        {
          at: "matcher",
          text: "What breaks next is quieter. The match agent reports each invoice as matched. Some are not: a price above the order, a part not yet received, a wrong ledger account. The run looks clean.",
        },
        {
          at: "tieout",
          text: "A match has no pass or fail, as you saw in work with no pass or fail. So recompute. A check, in plain code, recomputes each invoice: order price times received quantity, against the invoice total.",
        },
        {
          at: "known",
          text: `Keep past invoices with known answers out of the view of the agents, as with holdout scenarios. Run them on the line after each change. One audit firm also asks you to ${fact("m10.known-good-baselines")}.`,
        },
      ],
      callout:
        "A match is a claim of the agent. A tie-out that recomputes the totals is a check.",
      chapter: "technique",
      id: "a-match-is-a-claim",
      label: "What breaks next: a match is only a claim",
      predict: {
        answer:
          "Recompute the totals outside the agent. A match has no pass or fail of its own. A check recomputes each invoice, and invoices with known answers measure the line.",
        options: [
          "Ask the agent to check again",
          "Recompute the totals outside the agent",
          "Use a stronger model",
        ],
        question:
          "The match agent reports each invoice as matched. Nobody reads each line. How do you know that a match is right?",
        right: 1,
      },
      scene: scene(
        queue("invoices", { at: [0, 1], label: "Invoices", level: 0.6 }),
        system("account", {
          at: [1, 0],
          label: "Agent account",
          tone: "green",
        }),
        agent("reader", { at: [1, 1], label: "Reader agent", tone: "green" }),
        repository("suppliers", {
          at: [1, 2],
          block: "filebox",
          label: "Supplier file",
          tone: "green",
        }),
        repository("orders", {
          at: [2, 0],
          block: "ledger",
          label: "Orders, receipts",
        }),
        agent("matcher", {
          at: [2, 1],
          label: "Match agent",
          note: "says matched",
        }),
        instructions("known", {
          at: [3, 0],
          block: "checklist",
          highlight: true,
          label: "Known answers",
          tone: "green",
        }),
        check("tieout", {
          at: [3, 1],
          highlight: true,
          label: "Tie-out",
          tone: "green",
        }),
        queue("exceptions", { at: [3, 2], label: "Exceptions", level: 0.6 }),
        station("run", { at: [4, 1], label: "Payment run" }),
        human("approver", { at: [4, 0], label: "Controller" }),
        human("clerks", {
          note: "what differs",
          at: [4, 2],
          block: "team",
          label: "Clerks",
        }),
        system("bank", { at: [5, 1], block: "server", label: "Bank" }),
        link("arrive", "invoices", "reader"),
        link("runsas", "account", "reader", { label: "runs as" }),
        link("fields", "reader", "matcher", { label: "fields" }),
        link("lookup", "orders", "matcher", { label: "order, receipt" }),
        link("tomatch", "matcher", "tieout"),
        link("compare", "known", "tieout", { label: "known answers" }),
        link("ties", "tieout", "run", { label: "ties" }),
        link("except", "tieout", "exceptions", {
          highlight: true,
          label: "differs",
        }),
        link("toclerk", "exceptions", "clerks"),
        link("cleared", "clerks", "run"),
        link("release", "approver", "run", { label: "releases" }),
        link("pay", "run", "bank", { label: "pays" }),
        packet("differs", "except", { label: "price differs", tone: "amber" })
      ),
    },
    {
      body: [
        {
          at: "exceptions",
          text: "The tie-out works, and the exceptions queue fills. Each small difference in freight or rounding waits for a clerk. The clerks are now the bottleneck.",
        },
        "Write a tolerance into the policy. A small difference passes, and a clerk samples those later. Then the work waits at the next place: one controller with a long run to release.",
        {
          at: "approver",
          text: "Give the controller a short release pack: the tie-out totals, new suppliers, bank changes and payments above a limit. The bottleneck moves each time you fix one. Look for it again.",
        },
      ],
      callout:
        "The bottleneck moves each time you fix one. After each fix, look where the work waits now.",
      chapter: "insight",
      id: "the-bottleneck-moves",
      label: "The bottleneck moves",
      lever: {
        goal: {
          found:
            "A small tolerance passes rounding and freight, and the clerks finish in time. A large one also passes overcharges. The policy sets the line, and a clerk samples what passes.",
          reading: "the clerks finish in time",
        },
        kind: "dial",
        min: 0,
        outcome: "Result",
        prompt:
          "The tie-out accepts a difference of {{value}} in each hundred.",
        readings: [
          "most invoices wait for a clerk",
          "the clerks finish in time",
          "overcharges pass unseen",
          "overcharges pass unseen",
        ],
        scenes: [
          {
            from: 1,
            put: [
              queue("exceptions", {
                at: [3, 2],
                label: "Exceptions",
                level: 0.2,
              }),
              human("clerks", {
                at: [4, 2],
                block: "team",
                label: "Clerks",
                note: "in time",
                tone: "green",
              }),
              packet("rounding", "ties", { label: "rounding", tone: "green" }),
            ],
          },
          {
            from: 2,
            put: [
              queue("exceptions", {
                at: [3, 2],
                label: "Exceptions",
                level: 0.05,
              }),
              check("tieout", {
                at: [3, 1],
                highlight: true,
                label: "Tie-out",
                note: "lets it pass",
                tone: "red",
              }),
              human("clerks", {
                at: [4, 2],
                block: "team",
                label: "Clerks",
                note: "see nothing",
              }),
              packet("rounding", "ties", { label: "overcharge", tone: "red" }),
            ],
          },
        ],
        start: 0,
        task: "The numbers are an example. Find the smallest tolerance at which the clerks finish in time.",
      },
      predict: {
        answer:
          "The work waits at the clerks. Each small difference becomes an exception. When you fix one bottleneck, the work waits at the next place where people decide.",
        options: [
          "The line runs faster",
          "The work waits at the clerks",
          "Wrong payments leave",
        ],
        question:
          "The tie-out sends each difference to the clerks, however small. What happens to the line?",
        right: 1,
      },
      scene: scene(
        queue("invoices", { at: [0, 1], label: "Invoices", level: 0.5 }),
        system("account", {
          at: [1, 0],
          label: "Agent account",
          tone: "green",
        }),
        agent("reader", { at: [1, 1], label: "Reader agent", tone: "green" }),
        repository("suppliers", {
          at: [1, 2],
          block: "filebox",
          label: "Supplier file",
          tone: "green",
        }),
        repository("orders", {
          at: [2, 0],
          block: "ledger",
          label: "Orders, receipts",
        }),
        agent("matcher", { at: [2, 1], label: "Match agent" }),
        instructions("known", {
          at: [3, 0],
          block: "checklist",
          label: "Known answers",
          tone: "green",
        }),
        check("tieout", {
          at: [3, 1],
          label: "Tie-out",
          note: "tolerance",
          tone: "green",
        }),
        queue("exceptions", {
          at: [3, 2],
          highlight: true,
          label: "Exceptions",
          level: 1,
          tone: "red",
        }),
        station("run", { at: [4, 1], label: "Payment run" }),
        human("approver", {
          at: [4, 0],
          highlight: true,
          label: "Controller",
          note: "release pack",
        }),
        human("clerks", {
          at: [4, 2],
          block: "team",
          label: "Clerks",
          note: "next bottleneck",
          tone: "red",
        }),
        system("bank", { at: [5, 1], block: "server", label: "Bank" }),
        link("arrive", "invoices", "reader"),
        link("runsas", "account", "reader", { label: "runs as" }),
        link("fields", "reader", "matcher", { label: "fields" }),
        link("lookup", "orders", "matcher", { label: "order, receipt" }),
        link("tomatch", "matcher", "tieout"),
        link("compare", "known", "tieout", { label: "known answers" }),
        link("ties", "tieout", "run", { label: "ties" }),
        link("except", "tieout", "exceptions", {
          highlight: true,
          label: "differs",
        }),
        link("toclerk", "exceptions", "clerks"),
        link("cleared", "clerks", "run"),
        link("release", "approver", "run", {
          highlight: true,
          label: "releases",
        }),
        link("pay", "run", "bank", { label: "pays" }),
        packet("rounding", "except", { label: "rounding", tone: "red" })
      ),
    },
    {
      body: [
        {
          at: "run",
          text: "A run crashes halfway. The restart must not pay an invoice twice. As with state that survives a crash, the supplier and the invoice number are the fixed name. The line records each payment before the next.",
        },
        {
          at: "trail",
          text: "Count the cost per approved match, as with cost per accepted result. Add the model, the failed runs and the minutes of the clerks and the controller. The audit trail names who or what did each step.",
        },
        `A new model is a change, as is a new instruction. Run the known answers before you use it. One audit firm warns that when agents share one model, ${fact("m10.shared-model-flaw")}.`,
      ],
      callout:
        "A finance line is a product. Count the cost per approved match, and test each change against the known answers.",
      chapter: "trade-off",
      id: "operating-it",
      label: "Operating it",
      scene: scene(
        queue("invoices", { at: [0, 1], label: "Invoices", level: 0.5 }),
        system("account", {
          at: [1, 0],
          label: "Agent account",
          tone: "green",
        }),
        agent("reader", { at: [1, 1], label: "Reader agent", tone: "green" }),
        repository("suppliers", {
          at: [1, 2],
          block: "filebox",
          label: "Supplier file",
          tone: "green",
        }),
        repository("orders", {
          at: [2, 0],
          block: "ledger",
          label: "Orders, receipts",
        }),
        agent("matcher", { at: [2, 1], label: "Match agent" }),
        repository("trail", {
          at: [2, 2],
          block: "ledger",
          highlight: true,
          label: "Audit trail",
          tone: "green",
        }),
        instructions("known", {
          at: [3, 0],
          block: "checklist",
          label: "Known answers",
          note: "after each change",
          tone: "green",
        }),
        check("tieout", { at: [3, 1], label: "Tie-out", tone: "green" }),
        queue("exceptions", { at: [3, 2], label: "Exceptions", level: 0.3 }),
        station("run", {
          at: [4, 1],
          highlight: true,
          label: "Payment run",
          note: "fixed names",
        }),
        human("approver", { at: [4, 0], label: "Controller" }),
        human("clerks", { at: [4, 2], block: "team", label: "Clerks" }),
        system("bank", { at: [5, 1], block: "server", label: "Bank" }),
        link("arrive", "invoices", "reader"),
        link("runsas", "account", "reader", { label: "runs as" }),
        link("fields", "reader", "matcher", { label: "fields" }),
        link("lookup", "orders", "matcher", { label: "order, receipt" }),
        link("records", "matcher", "trail", {
          highlight: true,
          label: "records",
        }),
        link("tomatch", "matcher", "tieout"),
        link("compare", "known", "tieout", { label: "known answers" }),
        link("ties", "tieout", "run", { label: "ties" }),
        link("except", "tieout", "exceptions", { label: "differs" }),
        link("toclerk", "exceptions", "clerks"),
        link("cleared", "clerks", "run"),
        link("release", "approver", "run", { label: "releases" }),
        link("pay", "run", "bank", { label: "pays" }),
        packet("once", "pay", { label: "paid once", tone: "green" })
      ),
    },
    {
      body: [
        "Who releases? A named person, always. For payments the audit rules close the dark end, whatever the evidence.",
        "What may the agents do? Read and draft. The reader of text from strangers cannot change where money goes, and a person confirms each bank change.",
        "How do you know a match is right? A tie-out recomputes it, and known answers measure the line. The bottleneck moves each time you fix one.",
      ],
      callout:
        "Next: design a dark factory for software, where nobody reads the work, and watch it rot over months.",
      chapter: "recap",
      id: "recap",
      label: "What to keep",
      scene: scene(
        queue("invoices", { at: [0, 1], label: "Invoices", level: 0.5 }),
        system("account", {
          at: [1, 0],
          label: "Agent account",
          tone: "green",
        }),
        agent("reader", { at: [1, 1], label: "Reader agent", tone: "green" }),
        repository("suppliers", {
          at: [1, 2],
          block: "filebox",
          label: "Supplier file",
          tone: "green",
        }),
        repository("orders", {
          at: [2, 0],
          block: "ledger",
          label: "Orders, receipts",
        }),
        agent("matcher", { at: [2, 1], label: "Match agent" }),
        repository("trail", {
          at: [2, 2],
          block: "ledger",
          label: "Audit trail",
          tone: "green",
        }),
        instructions("known", {
          at: [3, 0],
          block: "checklist",
          label: "Known answers",
          tone: "green",
        }),
        check("tieout", { at: [3, 1], label: "Tie-out", tone: "green" }),
        queue("exceptions", { at: [3, 2], label: "Exceptions", level: 0.3 }),
        station("run", { at: [4, 1], label: "Payment run" }),
        human("approver", { at: [4, 0], label: "Controller" }),
        human("clerks", { at: [4, 2], block: "team", label: "Clerks" }),
        system("bank", { at: [5, 1], block: "server", label: "Bank" }),
        link("arrive", "invoices", "reader"),
        link("runsas", "account", "reader", { label: "runs as" }),
        link("fields", "reader", "matcher", { label: "fields" }),
        link("lookup", "orders", "matcher", { label: "order, receipt" }),
        link("records", "matcher", "trail", { label: "records" }),
        link("tomatch", "matcher", "tieout"),
        link("compare", "known", "tieout", { label: "known answers" }),
        link("ties", "tieout", "run", { label: "ties" }),
        link("except", "tieout", "exceptions", { label: "differs" }),
        link("toclerk", "exceptions", "clerks"),
        link("cleared", "clerks", "run"),
        link("release", "approver", "run", { label: "releases" }),
        link("pay", "run", "bank", { label: "pays" })
      ),
    },
  ],
  subtitle:
    "A capstone for finance: the agent prepares the payment run, a named person releases it, and the bottleneck moves",
  title: "Design an invoice-to-payment line for a finance team",
  volatility: "fast",
});
