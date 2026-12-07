import { scene } from "@factories/scene/build";
import {
  agent,
  human,
  link,
  packet,
  queue,
  repository,
} from "@factories/scene/kit";
import { defineLesson } from "../../src/define-lesson.ts";
import { fact } from "../../src/facts.ts";

export default defineLesson({
  difficulty: "advanced",
  id: "the-audit-trail",
  minutes: 9,
  module: "09-trust-at-volume",
  recall: [
    {
      answer:
        "A named person. Agents can do the work. A named person stays answerable for it.",
      options: [
        "A third agent that checks the approval",
        "A log of each step of the two agents",
        "A named person who answers for the work",
      ],
      question:
        "One agent wrote a change, and a second agent approved it. An auditor asks who answers for it. What does the record lack?",
      partly: [
        {
          at: 1,
          why: "An auditor does need that log. But a log tells what the agents did, and it makes no person answerable.",
        },
      ],
      right: 2,
      wrong: [
        {
          at: 0,
          why: "A third agent is one more judge. It still names no person who can answer.",
        },
      ],
    },
    {
      answer:
        "Understanding. Nobody can explain the system after that. It costs speed to keep understanding.",
      options: [
        "The speed that the agents gave it",
        "The ability to explain its own system",
        "The trail of who approved each change",
      ],
      question:
        "A team stops reading the work of its agents. The checks stay green. What does the team lose?",
      right: 1,
      wrong: [
        {
          at: 0,
          why: "The line stays fast, or becomes faster. Reading is the part that costs speed.",
        },
        {
          at: 2,
          why: "The line can still record each approval. A trail tells who approved, not who understands.",
        },
      ],
    },
  ],
  reviewedAt: "2026-12-05",
  steps: [
    {
      body: [
        "Last month, the bank paid the supplier payment run. An agent prepared it, a second agent approved it, and one payment went to a wrong account. Today an auditor comes. An auditor checks that you control how money and systems change.",
        {
          at: "auditor",
          text: "She asks one question about that payment: who approved it? Your software line has the same question about a refund change that a reviewer agent approved.",
        },
      ],
      callout:
        "At some time, someone outside the team asks who answers for a payment or a change.",
      chapter: "setup",
      id: "who-approved-this",
      label: "Who approved this payment?",
      scene: scene(
        queue("tickets", { at: [0, 1], label: "Invoices", level: 0.3 }),
        agent("builder", { at: [1, 1], label: "Payment agent" }),
        agent("checker", { at: [2, 1], label: "Approver agent" }),
        repository("main", { at: [3, 1], label: "Payment run" }),
        human("auditor", {
          at: [3, 0],
          highlight: true,
          label: "Auditor",
          note: "who approved?",
        }),
        link("take", "tickets", "builder", { label: "takes" }),
        link("hand", "builder", "checker", { label: "draft run" }),
        link("merge", "checker", "main", { label: "approves" }),
        link("ask", "auditor", "main", { highlight: true, label: "asks" })
      ),
    },
    {
      body: [
        {
          at: "builder",
          text: "You examine the record. An agent prepared the payment.",
        },
        {
          at: "checker",
          text: "A second agent approved the run, and the line sent the bank file automatically. Someone set that lane to approve with no person, and the record does not say who.",
        },
        "So the honest answer is: nobody. The two agents run on the account of your team. The name of no person is on this payment. The refund change has the same gap.",
      ],
      callout:
        "An approval by an agent names no person who can answer for the work.",
      chapter: "problem",
      id: "an-agent-approved-an-agent",
      label: "An agent approved an agent",
      predict: {
        answer:
          "Nobody. The record names two agents on the account of the team, and no person.",
        options: [
          "The team whose account the agents use",
          "The person who set the lane to automatic",
          "Nobody: the record names no person",
        ],
        partly: [
          {
            at: 1,
            why: "That person decided that nobody reads this lane. But the record does not name that person, and that person approved no single payment.",
          },
        ],
        question:
          "An agent prepared the payment. A second agent approved it, and the line sent the bank file automatically. The auditor asks which person approved the payment. What is the honest answer?",
        right: 2,
        wrong: [
          {
            at: 0,
            why: "A team account is not a person. The auditor cannot ask an account why it approved.",
          },
        ],
      },
      scene: scene(
        queue("tickets", { at: [0, 1], label: "Invoices", level: 0.3 }),
        agent("builder", {
          at: [1, 1],
          highlight: true,
          label: "Payment agent",
          note: "prepared it",
        }),
        agent("checker", {
          at: [2, 1],
          highlight: true,
          label: "Approver agent",
          note: "approved it",
          tone: "red",
        }),
        repository("main", { at: [3, 1], label: "Payment run" }),
        human("auditor", { at: [3, 0], label: "Auditor", note: "nobody?" }),
        link("take", "tickets", "builder", { label: "takes" }),
        link("hand", "builder", "checker", { label: "draft run" }),
        link("merge", "checker", "main", {
          highlight: true,
          label: "approves",
        }),
        link("ask", "auditor", "main", { label: "asks" }),
        packet("refund", "merge", { label: "payment", tone: "red" })
      ),
    },
    {
      body: [
        "Segregation of duties is a basic control in finance: no one party can ask for a payment, approve it and pay it alone. Many control standards ask the same for risky changes to software.",
        {
          at: "checker",
          text: "One team runs your two agents, with the same instruction files and frequently the same model.",
        },
        `One audit firm warns that agents ${fact("m09.sod-collapse")}, more so when they share one model. This is not legal advice. Ask your own auditor.`,
      ],
      callout: "A second look counts when a second party gives it.",
      chapter: "insight",
      id: "one-party-not-two",
      label: "Two agents, one party",
      lever: {
        goal: {
          found:
            "Two agents of one team are one party. One audit firm warns of this. The control rules were written for people, so ask your auditor how they apply to agents.",
          reading: "two parties",
        },
        kind: "choice",
        options: [
          {
            label: "The builder itself",
            reading: "one party",
            scene: {
              put: [
                agent("builder", {
                  at: [1, 1],
                  highlight: true,
                  label: "Payment agent",
                  note: "checks itself",
                  tone: "red",
                }),
                link("self", "builder", "main", {
                  highlight: true,
                  label: "approves",
                }),
                human("auditor", {
                  at: [3, 0],
                  highlight: true,
                  label: "Auditor",
                  note: "one party",
                  tone: "red",
                }),
              ],
              take: ["checker"],
            },
            spot: ["builder"],
          },
          {
            label: "Second agent, same team",
            reading: "one party",
            scene: {
              put: [
                agent("checker", {
                  at: [2, 1],
                  highlight: true,
                  label: "Approver agent",
                  note: "same owner",
                  tone: "red",
                }),
                human("auditor", {
                  at: [3, 0],
                  highlight: true,
                  label: "Auditor",
                  note: "one party",
                  tone: "red",
                }),
              ],
            },
            spot: ["checker"],
          },
          {
            label: "A second person",
            reading: "two parties",
            scene: {
              put: [
                human("second", {
                  at: [1, 2],
                  highlight: true,
                  label: "Second person",
                  tone: "green",
                }),
                link("second-look", "second", "main", {
                  highlight: true,
                  label: "approves",
                }),
                human("auditor", {
                  at: [3, 0],
                  highlight: true,
                  label: "Auditor",
                  note: "two parties",
                  tone: "green",
                }),
              ],
            },
          },
        ],
        outcome: "The control counts",
        prompt: "The second look comes from",
        task: "Pick who gives the second look at a change. Find the second look that makes two parties.",
      },
      scene: scene(
        queue("tickets", { at: [0, 1], label: "Invoices", level: 0.3 }),
        agent("builder", {
          at: [1, 1],
          highlight: true,
          label: "Payment agent",
          note: "same owner",
        }),
        agent("checker", {
          at: [2, 1],
          highlight: true,
          label: "Approver agent",
          note: "same owner",
        }),
        repository("main", { at: [3, 1], label: "Payment run" }),
        human("auditor", { at: [3, 0], label: "Auditor" }),
        link("take", "tickets", "builder", { label: "takes" }),
        link("hand", "builder", "checker", { label: "draft run" }),
        link("merge", "checker", "main", { label: "approves" }),
        link("ask", "auditor", "main", { label: "asks" })
      ),
    },
    {
      body: [
        {
          at: "trail",
          text: "Let the line write a trail while it works. For each payment or change, the trail records the request: the invoice or the ticket. It also records who or what wrote each part: a person, a model, both or unknown.",
        },
        "The trail also records the evidence, the lane, the version of the routing rules, and the person who owns that lane. Last, it records the release and the way to undo it.",
      ],
      callout:
        "An audit trail records the request, the writer, the evidence, the approver and the way back.",
      chapter: "technique",
      id: "write-the-trail",
      label: "Write the trail as the work happens",
      predict: {
        answer:
          "Record the request, who or what wrote the work, and the evidence that it is right. Record who approved it or which written rule passed it, and how to undo it. Record these items when they occur.",
        question:
          "The auditor can ask the same question a year later. What must you record about each payment or change so that the question has an answer then?",
      },
      scene: scene(
        queue("tickets", { at: [0, 1], label: "Invoices", level: 0.3 }),
        agent("builder", { at: [1, 1], label: "Payment agent" }),
        agent("checker", { at: [2, 1], label: "Approver agent" }),
        repository("main", { at: [3, 1], label: "Payment run" }),
        repository("trail", {
          at: [2, 0],
          block: "ledger",
          highlight: true,
          label: "Audit trail",
          tone: "green",
        }),
        human("auditor", { at: [3, 0], label: "Auditor" }),
        link("take", "tickets", "builder", { label: "takes" }),
        link("hand", "builder", "checker", { label: "draft run" }),
        link("merge", "checker", "main", { label: "approves" }),
        link("wrote", "builder", "trail", {
          highlight: true,
          label: "who wrote",
        }),
        link("proof", "checker", "trail", { label: "evidence" }),
        link("ask", "auditor", "main", { label: "asks" }),
        packet("entry", "wrote", { label: "record", tone: "green" })
      ),
    },
    {
      body: [
        {
          at: "trail",
          text: "An auditor who is new to the work must be able to follow how the agent decided. Four controls make that possible. First, a guardrail: the agent may draft a row, but it may not change a row that a person approved.",
        },
        "Second, the trail records each step: what the agent read and what it wrote. Then you can compare two runs and find the step where they differ. Third, each citation names a document id and a version, not only a file name.",
        {
          at: "checker",
          text: "Fourth, check the reference data itself. A set of approved answers can hold old or wrong answers. When a control fails, the work stops and goes to a person.",
        },
      ],
      callout:
        "Four controls: rules for each item and its state, a record of each step, citations with a version, and checked reference data.",
      chapter: "technique",
      id: "four-controls",
      label: "Four controls an auditor can follow",
      lever: {
        goal: {
          found:
            "Each control closes one gap. With all four, an auditor who is new to the work can follow each decision of the agent.",
          reading: "the auditor can follow each decision",
        },
        kind: "switches",
        otherwise: "the auditor can follow each decision",
        outcome: "Result",
        prompt: "The trail has",
        rules: [
          {
            off: [0],
            reading: "an answer changes under the reviewer",
            scene: {
              put: [
                repository("trail", {
                  at: [2, 0],
                  block: "ledger",
                  highlight: true,
                  label: "Audit trail",
                  note: "rows change",
                  tone: "red",
                }),
                human("auditor", {
                  at: [3, 0],
                  highlight: true,
                  label: "Auditor",
                  note: "cannot follow",
                  tone: "red",
                }),
              ],
            },
          },
          {
            off: [1],
            reading: "nobody can find the step that changed",
            scene: {
              put: [
                repository("trail", {
                  at: [2, 0],
                  block: "ledger",
                  highlight: true,
                  label: "Audit trail",
                  note: "no step record",
                  tone: "red",
                }),
                human("auditor", {
                  at: [3, 0],
                  highlight: true,
                  label: "Auditor",
                  note: "cannot follow",
                  tone: "red",
                }),
              ],
            },
          },
          {
            off: [2],
            reading: "a wrong answer has no source",
            scene: {
              put: [
                repository("trail", {
                  at: [2, 0],
                  block: "ledger",
                  highlight: true,
                  label: "Audit trail",
                  note: "no source",
                  tone: "red",
                }),
                human("auditor", {
                  at: [3, 0],
                  highlight: true,
                  label: "Auditor",
                  note: "cannot follow",
                  tone: "red",
                }),
              ],
            },
          },
          {
            off: [3],
            reading: "the score flatters the agent",
            scene: {
              put: [
                repository("trail", {
                  at: [2, 0],
                  block: "ledger",
                  highlight: true,
                  label: "Audit trail",
                  note: "old answers",
                  tone: "red",
                }),
                human("auditor", {
                  at: [3, 0],
                  highlight: true,
                  label: "Auditor",
                  note: "cannot follow",
                  tone: "red",
                }),
              ],
            },
          },
          {
            on: [0, 1, 2, 3],
            reading: "the auditor can follow each decision",
            scene: {
              put: [
                human("auditor", {
                  at: [3, 0],
                  highlight: true,
                  label: "Auditor",
                  note: "can follow",
                  tone: "green",
                }),
              ],
            },
          },
        ],
        switches: [
          { label: "Rules per item, state", on: true },
          { label: "A record of each step", on: false },
          { label: "Citations with versions", on: false },
          { label: "Checked reference data", on: false },
        ],
        task: "Set the four controls on and off. Find what goes wrong when one control is off. Then find the state in which the auditor can follow each decision.",
      },
      scene: scene(
        queue("tickets", { at: [0, 1], label: "Invoices", level: 0.3 }),
        agent("builder", { at: [1, 1], label: "Payment agent" }),
        agent("checker", {
          at: [2, 1],
          label: "Approver agent",
          note: "stops and asks",
        }),
        repository("main", { at: [3, 1], label: "Payment run" }),
        repository("trail", {
          at: [2, 0],
          block: "ledger",
          highlight: true,
          label: "Audit trail",
          note: "steps, versions",
          tone: "green",
        }),
        human("auditor", { at: [3, 0], label: "Auditor", note: "can follow" }),
        link("take", "tickets", "builder", { label: "takes" }),
        link("hand", "builder", "checker", { label: "draft run" }),
        link("merge", "checker", "main", { label: "approves" }),
        link("wrote", "builder", "trail", { label: "who wrote" }),
        link("proof", "checker", "trail", {
          highlight: true,
          label: "evidence",
        }),
        link("ask", "auditor", "main", { label: "asks" })
      ),
    },
    {
      body: [
        {
          at: "owner",
          text: "The controller reads each payment run and approves it herself before the line sends the bank file.",
        },
        {
          at: "auditor",
          text: "The auditor asks again. Now the trail answers. This invoice asked for the payment, an agent prepared it, these checks passed, and this person approved it.",
        },
        `A rule with an owner can also approve. One company reports an automatic approval rate of ${fact("m09.auto-approval-share")} for its code changes. Its agents approve only small, safe changes, under a rule tested on old changes. Its auditors accepted this, with audit controls in place.`,
      ],
      callout:
        "Agents can do the work. A named person stays answerable for it.",
      chapter: "solution",
      id: "a-name-on-every-lane",
      label: "A name on every lane",
      lever: {
        goal: {
          found:
            "Put a name on each lane. For the fast lane, a named person owns the routing rules. That person answers for each item that the rules pass.",
          reading: "each item has a person who answers for it",
        },
        kind: "switches",
        otherwise: "no item has a person who answers for it",
        outcome: "Result",
        prompt: "A named owner",
        rules: [
          {
            on: [0, 1],
            reading: "each item has a person who answers for it",
            scene: {
              put: [
                human("auditor", {
                  at: [3, 0],
                  highlight: true,
                  label: "Auditor",
                  note: "has an answer",
                  tone: "green",
                }),
              ],
            },
          },
          {
            on: [0],
            reading: "nobody answers for work in the fast lane",
            scene: {
              put: [
                packet("orphan", "merge", { label: "no owner", tone: "red" }),
                human("auditor", {
                  at: [3, 0],
                  highlight: true,
                  label: "Auditor",
                  note: "half an answer",
                  tone: "amber",
                }),
              ],
            },
          },
          {
            on: [1],
            reading: "nobody answers for a payment run",
            scene: {
              put: [
                repository("main", {
                  at: [3, 1],
                  label: "Payment run",
                  note: "no approver",
                  tone: "red",
                }),
                human("auditor", {
                  at: [3, 0],
                  highlight: true,
                  label: "Auditor",
                  note: "half an answer",
                  tone: "amber",
                }),
              ],
              take: ["owner"],
            },
          },
          {
            reading: "no item has a person who answers for it",
            scene: {
              put: [
                packet("orphan", "merge", { label: "no owner", tone: "red" }),
                repository("main", {
                  at: [3, 1],
                  label: "Payment run",
                  note: "no approver",
                  tone: "red",
                }),
                human("auditor", {
                  at: [3, 0],
                  highlight: true,
                  label: "Auditor",
                  note: "no answer",
                  tone: "red",
                }),
              ],
              take: ["owner"],
            },
          },
        ],
        switches: [
          { label: "For the high-risk lane", on: true },
          {
            label: "For the fast lane",
            on: false,
            scene: {
              put: [
                human("rules-owner", {
                  at: [3, 2],
                  highlight: true,
                  label: "Rules owner",
                  tone: "green",
                }),
                link("answer", "rules-owner", "main", {
                  highlight: true,
                  label: "answers",
                }),
              ],
            },
          },
        ],
        task: "Nobody reads the work in the fast lane. Set the owners on and off. Find the setting in which each item has a person who answers for it.",
      },
      scene: scene(
        queue("tickets", { at: [0, 1], label: "Invoices", level: 0.3 }),
        agent("builder", { at: [1, 1], label: "Payment agent" }),
        agent("checker", { at: [2, 1], label: "Approver agent" }),
        human("owner", {
          at: [1, 2],
          highlight: true,
          label: "Controller",
          tone: "green",
        }),
        repository("main", { at: [3, 1], label: "Payment run" }),
        repository("trail", {
          at: [2, 0],
          block: "ledger",
          label: "Audit trail",
        }),
        human("auditor", {
          at: [3, 0],
          label: "Auditor",
          note: "has an answer",
        }),
        link("take", "tickets", "builder", { label: "takes" }),
        link("hand", "builder", "checker", { label: "draft run" }),
        link("merge", "checker", "main", { dashed: true, label: "low risk" }),
        link("sign", "owner", "main", { highlight: true, label: "approves" }),
        link("wrote", "builder", "trail", { label: "who wrote" }),
        link("proof", "checker", "trail", { label: "evidence" }),
        link("look", "trail", "auditor", { highlight: true, label: "answers" })
      ),
    },
    {
      body: [
        {
          at: "owner",
          text: "Your software line writes the same trail. But a trail tells who approved, not who understands. The refund code fails at night, and nobody on the team can explain it. Nobody read it for months.",
        },
        `One small trial gives a related result, but it measured learning, not loss. Junior engineers learned a new library with or without an assistant, and then did a quiz. The assistant group scored lower: ${fact("m09.quiz-scores")}.`,
        "Those who asked the assistant to explain did much better than those who only delegated. It was one short task with a chat assistant, so read it as a hint.",
      ],
      callout:
        "Reading kept people in touch with the code. One trial suggests that you learn less when an assistant does the work. The trial did not measure how fast understanding fades.",
      chapter: "problem",
      id: "nobody-can-explain-it",
      label: "Nobody can explain the code",
      predict: {
        answer:
          "Who can explain the code. The trail tells who approved a change. It does not tell who understands how the code works.",
        options: [
          "Which evidence passed for the change",
          "Who or what wrote each part of it",
          "Who can explain how the code works",
        ],
        question:
          "The trail now names an approver for each change. Nobody on the team read the refund code for months. Which question can the trail not answer?",
        right: 2,
        wrong: [
          { at: 0, why: "The trail records the evidence for each change." },
          {
            at: 1,
            why: "The trail records who or what wrote each part: a person, a model, the two together or unknown.",
          },
        ],
      },
      scene: scene(
        queue("tickets", { at: [0, 1], label: "Tickets", level: 0.3 }),
        agent("builder", { at: [1, 1], label: "Builder" }),
        agent("checker", { at: [2, 1], label: "Reviewer agent" }),
        human("owner", {
          at: [1, 2],
          highlight: true,
          label: "Named owner",
          note: "cannot explain it",
          tone: "red",
        }),
        repository("main", {
          at: [3, 1],
          highlight: true,
          label: "Main code",
          note: "fails at night",
          tone: "red",
        }),
        repository("trail", {
          at: [2, 0],
          block: "ledger",
          label: "Audit trail",
        }),
        human("auditor", { at: [3, 0], label: "Auditor" }),
        link("take", "tickets", "builder", { label: "takes" }),
        link("hand", "builder", "checker", { label: "change" }),
        link("merge", "checker", "main", { dashed: true, label: "low risk" }),
        link("sign", "owner", "main", { label: "approves" }),
        link("wrote", "builder", "trail", { label: "who wrote" }),
        link("proof", "checker", "trail", { label: "evidence" }),
        link("look", "trail", "auditor", { label: "answers" })
      ),
    },
    {
      body: [
        {
          at: "builder",
          text: "So the factory must produce more than code. It writes the intent: the spec, the scenarios and the reasons for each decision.",
        },
        {
          at: "owner",
          text: "The owner reads the intent. She also asks the agent to explain a risky change. That explanation is new text and a claim, so she compares it with the change. This takes time, and the trail needs storage and care.",
        },
        "We found no measurement of which of these habits keep understanding alive.",
      ],
      callout:
        "Understanding costs speed. You accept less speed, or you run code that nobody can explain.",
      chapter: "trade-off",
      id: "understanding-costs-speed",
      label: "Understanding costs speed",
      lever: {
        goal: {
          found:
            "In this example, understanding costs twenty merges each week. Speed and green tests do not show lost understanding. Thus nothing warns you when you skip the intent.",
          reading: "sixty merges each week, and two people can explain",
        },
        kind: "choice",
        options: [
          {
            label: "Skips the intent",
            reading: "eighty merges each week, and nobody can explain",
            scene: {
              put: [
                link("explain", "builder", "owner", {
                  dashed: true,
                  label: "explains",
                }),
                human("owner", {
                  at: [1, 2],
                  label: "Named owner",
                  note: "skips it",
                  tone: "red",
                }),
                repository("main", {
                  at: [3, 1],
                  highlight: true,
                  label: "Main code",
                  note: "nobody can explain",
                  tone: "red",
                }),
              ],
              take: ["why"],
            },
          },
          {
            label: "Reads the intent",
            reading: "sixty merges each week, and two people can explain",
            scene: {
              put: [
                human("owner", {
                  at: [1, 2],
                  highlight: true,
                  label: "Named owner",
                  note: "reads the intent",
                  tone: "green",
                }),
                repository("main", {
                  at: [3, 1],
                  highlight: true,
                  label: "Main code",
                  note: "two can explain",
                  tone: "green",
                }),
              ],
            },
            spot: ["owner"],
          },
        ],
        outcome: "The refund code",
        prompt: "Before she approves, the owner",
        task: "The numbers are the example of this lesson. Pick each habit. Find the price of a team that can explain its code.",
      },
      scene: scene(
        queue("tickets", { at: [0, 1], label: "Tickets", level: 0.5 }),
        agent("builder", { at: [1, 1], label: "Builder" }),
        agent("checker", { at: [2, 1], label: "Reviewer agent" }),
        human("owner", {
          at: [1, 2],
          highlight: true,
          label: "Named owner",
          note: "reads the intent",
        }),
        repository("main", { at: [3, 1], label: "Main code" }),
        repository("trail", {
          at: [2, 0],
          block: "ledger",
          label: "Audit trail",
        }),
        human("auditor", { at: [3, 0], label: "Auditor" }),
        link("take", "tickets", "builder", { label: "takes" }),
        link("explain", "builder", "owner", {
          highlight: true,
          label: "explains",
        }),
        link("hand", "builder", "checker", { label: "change" }),
        link("merge", "checker", "main", { dashed: true, label: "low risk" }),
        link("sign", "owner", "main", { label: "approves" }),
        link("wrote", "builder", "trail", { label: "who wrote" }),
        link("proof", "checker", "trail", { label: "evidence" }),
        link("look", "trail", "auditor", { label: "answers" }),
        packet("why", "explain", { label: "intent" })
      ),
    },
    {
      body: [
        {
          at: "builder",
          text: "A complete answer can hide a gap. The agent fills each open question with a choice of its own. The result looks finished, so nobody asks which choices were open.",
        },
        "Take a change to the refund rule. The agent picks how to round the amount, the time limit and what occurs with a partial refund. Nobody asked for those three choices.",
        {
          at: "owner",
          text: "So the agent lists its assumptions in the intent. Before she approves, the owner reads that list. She accepts or changes each choice, and the trail records it.",
        },
      ],
      callout:
        "A finished answer is not a finished decision. Make the agent list the choices that nobody asked it to make.",
      chapter: "insight",
      id: "decisions-nobody-made",
      label: "The decisions that nobody made",
      predict: {
        answer:
          "The agent. It filled each open question with its own choice. The polish of the result hides that no person made those decisions.",
        options: [
          "The owner, when she approved the change",
          "The agent, with choices of its own",
          "The old code, which the agent copied",
        ],
        partly: [
          {
            at: 0,
            why: "Her approval makes her answerable for those choices. But she did not see them, so she decided nothing.",
          },
        ],
        question:
          "An agent delivers a complete, tidy change to the refund rule. Nobody told it how to round the amount or which time limit to use. Who decided those things?",
        right: 1,
        wrong: [
          {
            at: 2,
            why: "The agent can copy the old code, but that is also a choice of the agent. No person made it.",
          },
        ],
      },
      scene: scene(
        queue("tickets", { at: [0, 1], label: "Tickets", level: 0.5 }),
        agent("builder", {
          at: [1, 1],
          highlight: true,
          label: "Builder",
          note: "fills the gaps",
          tone: "amber",
        }),
        agent("checker", { at: [2, 1], label: "Reviewer agent" }),
        human("owner", {
          at: [1, 2],
          highlight: true,
          label: "Named owner",
          note: "decides each choice",
        }),
        repository("main", { at: [3, 1], label: "Main code" }),
        repository("trail", {
          at: [2, 0],
          block: "ledger",
          label: "Audit trail",
        }),
        human("auditor", { at: [3, 0], label: "Auditor" }),
        link("take", "tickets", "builder", { label: "takes" }),
        link("explain", "builder", "owner", {
          highlight: true,
          label: "assumptions",
        }),
        link("hand", "builder", "checker", { label: "change" }),
        link("merge", "checker", "main", { dashed: true, label: "low risk" }),
        link("sign", "owner", "main", { label: "approves" }),
        link("wrote", "builder", "trail", { label: "who wrote" }),
        link("proof", "checker", "trail", { label: "evidence" }),
        link("look", "trail", "auditor", { label: "answers" }),
        packet("why", "explain", { label: "open choices" })
      ),
    },
    {
      body: [
        "Record each payment and change when it occurs: the request, the writer, the evidence, the approver and the way back. Give each lane a named owner.",
        "An agent that approves the work of an agent adds a judge, and a judge can be wrong. It does not add a second party. The auditors of one company accepted agent approval for small, safe changes, with audit controls in place.",
        "A trail tells you who approved the work. Understanding needs people who still read intent, and some of the work itself.",
      ],
      callout:
        "Next: the line does wrong work at night. How do you stop it, contain the harm and start again?",
      chapter: "recap",
      id: "recap",
      label: "What to keep",
      scene: scene(
        queue("tickets", { at: [0, 1], label: "Tickets", level: 0.5 }),
        agent("builder", { at: [1, 1], label: "Builder" }),
        agent("checker", { at: [2, 1], label: "Reviewer agent" }),
        human("owner", { at: [1, 2], label: "Named owner" }),
        repository("main", { at: [3, 1], label: "Main code" }),
        repository("trail", {
          at: [2, 0],
          block: "ledger",
          label: "Audit trail",
        }),
        human("auditor", { at: [3, 0], label: "Auditor" }),
        link("take", "tickets", "builder", { label: "takes" }),
        link("explain", "builder", "owner", { label: "explains" }),
        link("hand", "builder", "checker", { label: "change" }),
        link("merge", "checker", "main", { dashed: true, label: "low risk" }),
        link("sign", "owner", "main", { label: "approves" }),
        link("wrote", "builder", "trail", { label: "who wrote" }),
        link("proof", "checker", "trail", { label: "evidence" }),
        link("look", "trail", "auditor", { label: "answers" })
      ),
    },
  ],
  subtitle:
    "Who approved a change, who or what wrote it, and who still understands it",
  title: "The audit trail and the people",
  volatility: "fast",
});
