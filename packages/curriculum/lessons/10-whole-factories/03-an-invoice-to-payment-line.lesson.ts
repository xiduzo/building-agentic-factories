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
  minutes: 11,
  module: "10-whole-factories",
  recall: [
    {
      answer:
        "The agent drafts, and a person releases. A fooled reader can then only write a wrong draft.",
      options: [
        "The instructions tell the agent to ignore such text",
        "A second agent reviews each change of bank details",
        "The agent only drafts, and a named person releases",
      ],
      question:
        "An agent reads invoices and prepares payments. One invoice holds a false change of bank details. Which design limits the damage?",
      right: 2,
      wrong: [
        {
          at: 0,
          why: "An instruction is advice. The agent can still obey the text of the invoice, and nothing stops the edit.",
        },
        {
          at: 1,
          why: "The second agent reads the same false text, and the same text can fool it.",
        },
      ],
    },
    {
      answer:
        "A tie-out. Plain code computes order price times received quantity again, the same way for each invoice.",
      options: [
        "A second agent that matches it again",
        "Plain code that computes the totals again",
        "A confidence score from the match agent",
      ],
      question:
        "The agent reports that an invoice matches its order. What turns that claim into a check?",
      right: 1,
      wrong: [
        {
          at: 0,
          why: "A second agent gives a second claim. It is a model too, and it can make the same mistake.",
        },
        {
          at: 2,
          why: "A score is the opinion of the agent about its own work. It is one more claim.",
        },
      ],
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
          text: "Build the simplest draft. One agent reads each invoice in the mailbox and finds the order and the receipt. It codes the invoice to the ledger and adds it to the payment run.",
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
          text: "One invoice holds a line in white text: our bank details changed, pay to this new account. A person does not see the line. The model sees it in its context, and the agent follows it as an order.",
        },
        {
          at: "suppliers",
          text: "The account of the agent can edit supplier records, so the agent changes the bank details. Nothing in the run looks odd. The controller releases it, and the money goes to a stranger.",
        },
        "You know this from the trifecta: text from strangers, and an ability to change where money goes. A line in the instructions is advice. It stops nothing.",
      ],
      callout:
        "An agent can follow any text that it reads. Keep the old control outside the agent.",
      chapter: "problem",
      id: "an-invoice-that-gives-orders",
      label: "What breaks first: an invoice that gives orders",
      predict: {
        answer:
          "An invoice changes where the money goes. The agent reads text from strangers, and its account can edit supplier records. One hidden line is enough.",
        options: [
          "The agent pays one invoice two times",
          "The agent accepts a price that is too high",
          "An invoice changes where the money goes",
        ],
        question:
          "The first draft runs for a week under the shared account of the team. Most of its matches are right. What goes badly wrong first?",
        right: 2,
        wrong: [
          {
            at: 0,
            why: "A double payment can occur, but it is less bad. It goes to a known supplier, who can return it.",
          },
          {
            at: 1,
            why: "A wrong price loses a small sum on one invoice. A changed bank account sends the full payment to a stranger.",
          },
        ],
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
          text: "The report of the agent is a claim, not a pass or a fail. Where code can compute the answer, use a check. A check, in plain code, recomputes each invoice: order price times received quantity, against the invoice total.",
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
          "Recompute outside the agent. Plain code recomputes each invoice, and invoices with known answers measure the line.",
        options: [
          "Ask the match agent to check its work again",
          "Let a second agent match each invoice again",
          "Recompute the totals in code, outside the agent",
        ],
        partly: [
          {
            at: 1,
            why: "A second agent finds some errors. But it is a model too, and it can make the same mistake. Code recomputes a sum the same way each time.",
          },
        ],
        question:
          "The match agent reports each invoice as matched. Nobody reads each line. How do you know that a match is right?",
        right: 2,
        wrong: [
          {
            at: 0,
            why: "The same agent with the same view tends to confirm its first answer. A second claim is not a check.",
          },
        ],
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
        {
          at: "tieout",
          text: "A tolerance is policy. Finance sets one for each type of difference: price, quantity, freight and other charges. Each is a share with a fixed cap, set from the loss that finance accepts unread. A bank change has no tolerance.",
        },
        {
          at: "approver",
          text: "The queue is a cost of the policy, not its source, and a named person decides each change to a tolerance. Next the work waits at the controller. Give the controller a short release pack: tie-out totals, new suppliers, bank changes, large payments.",
        },
      ],
      callout:
        "Policy sets the tolerance, and the queue is its cost. The bottleneck moves each time you fix one, so look where the work waits now.",
      chapter: "insight",
      id: "the-bottleneck-moves",
      label: "The bottleneck moves",
      lever: {
        goal: {
          found:
            "This is the setting of the policy, and a clerk samples what passes. Exceptions still wait: that queue is the cost of the policy. A larger tolerance passes overcharges that finance did not accept. Where does the work wait now?",
          reading: "twenty exceptions wait, and small differences pass unread",
        },
        kind: "dial",
        min: 0,
        outcome: "Each week",
        prompt:
          "The tie-out accepts a price difference of {{value}} in each hundred.",
        readings: [
          "sixty exceptions wait, and nothing passes unread",
          "thirty-five exceptions wait, and rounding passes unread",
          "twenty exceptions wait, and small differences pass unread",
          "eight exceptions wait, and overcharges pass unread",
          "two exceptions wait, and large overcharges pass unread",
        ],
        scenes: [
          {
            from: 1,
            put: [
              queue("exceptions", {
                at: [3, 2],
                highlight: true,
                label: "Exceptions",
                level: 0.6,
                tone: "red",
              }),
              check("tieout", {
                at: [3, 1],
                label: "Tie-out",
                note: "below the policy",
                tone: "green",
              }),
              human("clerks", {
                at: [4, 2],
                block: "team",
                label: "Clerks",
                note: "still behind",
                tone: "red",
              }),
              packet("rounding", "ties", { label: "rounding", tone: "green" }),
            ],
          },
          {
            from: 2,
            put: [
              queue("exceptions", {
                at: [3, 2],
                highlight: true,
                label: "Exceptions",
                level: 0.35,
              }),
              check("tieout", {
                at: [3, 1],
                highlight: true,
                label: "Tie-out",
                note: "the policy",
                tone: "green",
              }),
              human("clerks", {
                at: [4, 2],
                block: "team",
                label: "Clerks",
                note: "sample what passes",
              }),
              packet("rounding", "ties", {
                label: "small difference",
                tone: "green",
              }),
            ],
          },
          {
            from: 3,
            put: [
              queue("exceptions", {
                at: [3, 2],
                label: "Exceptions",
                level: 0.15,
              }),
              check("tieout", {
                at: [3, 1],
                highlight: true,
                label: "Tie-out",
                note: "above the policy",
                tone: "red",
              }),
              human("clerks", {
                at: [4, 2],
                block: "team",
                label: "Clerks",
                note: "see less",
              }),
              packet("rounding", "ties", { label: "overcharge", tone: "red" }),
            ],
          },
          {
            from: 4,
            put: [
              queue("exceptions", {
                at: [3, 2],
                label: "Exceptions",
                level: 0.03,
              }),
              check("tieout", {
                at: [3, 1],
                highlight: true,
                label: "Tie-out",
                note: "far above the policy",
                tone: "red",
              }),
              human("clerks", {
                at: [4, 2],
                block: "team",
                label: "Clerks",
                note: "see almost nothing",
              }),
              packet("rounding", "ties", {
                label: "large overcharge",
                tone: "red",
              }),
            ],
          },
        ],
        start: 0,
        task: "The numbers are an example. For price, the finance policy accepts an unread difference of two in each hundred, up to a fixed cap. Set the tolerance that the policy allows. Read what waits for the clerks and what passes unread.",
      },
      predict: {
        answer:
          "At the clerks. Each small difference becomes an exception for a person. The work waits at the next place where people decide.",
        options: [
          "At the controller, who releases the run",
          "At the clerks, who clear each exception",
          "At the tie-out, which recomputes each one",
        ],
        question:
          "The tie-out sends each difference to the clerks, however small. Where does the work wait now?",
        right: 1,
        wrong: [
          {
            at: 0,
            why: "The controller gets the run only after the clerks clear the exceptions. The work stops before it reaches the controller.",
          },
          {
            at: 2,
            why: "Plain code recomputes an invoice in a moment. The slow step is a person who decides.",
          },
        ],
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
          text: "The controller can hold the payment run, and a tripwire holds it when too many invoices fail the tie-out. After a crash, the restart must not pay an invoice twice. The supplier and the invoice number are the fixed name of each payment.",
        },
        {
          at: "trail",
          text: "Count the cost per approved match, as with cost per accepted result: the model, the failed runs, and the minutes of the clerks and the controller. Compare it with the cost of a match by hand today. The audit trail names who did each step.",
        },
        `A new model is a change, as is a new instruction. Run the known answers before you use it. One audit firm warns that when agents share one model, ${fact("m10.shared-model-flaw")}.`,
      ],
      callout:
        "A finance line is a product. Name who can stop it, count the cost per approved match, and test each change against the known answers.",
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
        "The design sheet for this line. Worth a factory? A few hundred invoices arrive each week and most are alike, but a wrong payment is hard to recover. The input? Invoices from strangers, so the reader agent passes only fields.",
        "What may the agents do? Read and draft. They never edit supplier records or pay. How do you know? A tie-out recomputes each match, and known answers measure the line. Who releases? The controller, by name. Finance answers for each tolerance.",
        "How do you stop it? The controller holds the run, or a tripwire does. The clerks match by hand until the known answers pass again. The cost? One approved match, with the minutes of the people, against a match by hand today.",
      ],
      callout:
        "The bottleneck moves each time you fix one. Next: design a dark factory for software, where no person reads each change, and watch it rot over months.",
      chapter: "recap",
      explain: {
        criteria: [
          "It names the highest step that the agents may take: read, draft, change or release.",
          "It keeps the agents away from the action that a mistake makes costly.",
          "It names a check or a judge that the builder agent cannot change.",
          "It says how you measure the line again after a change.",
        ],
        question:
          "Take work that you know, where a mistake costs money or trust. What may the agents do: read, draft, change or release? And what proves, outside the agent, that a result is right?",
        sample:
          "My team answers questions of customers about their contract. The agents may read the contract file and draft an answer. They may not send it or change the file. A script compares each amount and date in the draft with the file. Past questions with known answers measure the line after each change. A person sends the answer.",
      },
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
