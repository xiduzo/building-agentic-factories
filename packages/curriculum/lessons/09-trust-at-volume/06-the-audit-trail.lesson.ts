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
  metrics: [
    { id: "named", label: "Changes with a named approver" },
    { id: "origin", label: "Changes with a known writer" },
    { id: "explain", label: "People who can explain the refund code" },
    { id: "merged", label: "Changes merged", unit: "per week" },
  ],
  minutes: 9,
  module: "09-trust-at-volume",
  reviewedAt: "2026-12-04",
  steps: [
    {
      body: [
        "A wrong refund rule reached your customers last month. Today an auditor comes. For your customers or for a regulator, an auditor checks that you control how your software changes.",
        {
          at: "auditor",
          text: "She asks one question about the refund change: who approved it?",
        },
      ],
      callout:
        "At some time, someone outside the team asks who answers for a change.",
      changed: [],
      chapter: "setup",
      id: "who-approved-this",
      label: "Who approved this change?",
      metrics: { explain: 2, merged: 90, named: "unknown", origin: "unknown" },
      scene: scene(
        queue("tickets", { at: [0, 1], label: "Tickets", level: 0.3 }),
        agent("builder", { at: [1, 1], label: "Builder" }),
        agent("checker", { at: [2, 1], label: "Reviewer agent" }),
        repository("main", { at: [3, 1], label: "Main code" }),
        human("auditor", {
          at: [4, 1],
          highlight: true,
          label: "Auditor",
          note: "who approved?",
        }),
        link("take", "tickets", "builder", { label: "takes" }),
        link("hand", "builder", "checker", { label: "change" }),
        link("merge", "checker", "main", { label: "approves" }),
        link("ask", "auditor", "main", { highlight: true, label: "asks" })
      ),
    },
    {
      body: [
        {
          at: "builder",
          text: "You examine the record. An agent wrote the change.",
        },
        {
          at: "checker",
          text: "A reviewer agent approved it, and the merge was automatic. Someone labelled the change low risk, and the record does not say who.",
        },
        "So the honest answer is: nobody. The two agents run on the account of your team. The name of no person is on this change.",
      ],
      callout:
        "An approval by an agent names no person who can answer for the change.",
      changed: [
        "The record shows that an agent wrote it",
        "An agent approved it",
        "No person is on the record",
      ],
      chapter: "problem",
      id: "an-agent-approved-an-agent",
      label: "An agent approved an agent",
      metrics: { explain: 2, merged: 90, named: "none", origin: "unknown" },
      predict: {
        answer:
          "Nobody. The record names two agents on the account of the team, and no person.",
        options: ["The reviewer agent", "The full team", "Nobody"],
        question:
          "An agent wrote the refund change. A reviewer agent approved it, and the merge was automatic. The auditor asks which person approved the change. What is the honest answer?",
        right: 2,
      },
      scene: scene(
        queue("tickets", { at: [0, 1], label: "Tickets", level: 0.3 }),
        agent("builder", {
          at: [1, 1],
          highlight: true,
          label: "Builder",
          note: "wrote it",
        }),
        agent("checker", {
          at: [2, 1],
          highlight: true,
          label: "Reviewer agent",
          note: "approved it",
          tone: "red",
        }),
        repository("main", { at: [3, 1], label: "Main code" }),
        human("auditor", { at: [4, 1], label: "Auditor", note: "nobody?" }),
        link("take", "tickets", "builder", { label: "takes" }),
        link("hand", "builder", "checker", { label: "change" }),
        link("merge", "checker", "main", {
          highlight: true,
          label: "approves",
        }),
        link("ask", "auditor", "main", { label: "asks" }),
        packet("refund", "merge", { label: "refunds", tone: "red" })
      ),
    },
    {
      body: [
        "Many control standards ask for separation of duties. No one party can ask for a risky change, approve it and do it alone.",
        {
          at: "checker",
          text: "One team runs your two agents, with the same instruction files and frequently the same model.",
        },
        "Published commentary on this rule comes from sellers of security tools. This is not legal advice. Ask your own auditor.",
      ],
      callout: "A second look counts when a second party gives it.",
      changed: ["Nothing new in the drawing: both agents have one owner"],
      chapter: "insight",
      id: "one-party-not-two",
      label: "Two agents, one party",
      lever: {
        goal: {
          found:
            "Two agents of one team are one party. Published commentary reads the rule as a need for a second person. The standard setters did not rule on agents.",
          reading: "two parties",
        },
        kind: "choice",
        options: [
          {
            label: "The builder itself",
            reading: "one party",
            spot: ["builder"],
          },
          {
            label: "Second agent, same team",
            reading: "one party",
            spot: ["checker"],
          },
          { label: "A second person", reading: "two parties" },
        ],
        outcome: "By published commentary",
        prompt: "The second look comes from",
        task: "Pick who gives the second look at a change. Find the second look that makes two parties.",
      },
      metrics: { explain: 2, merged: 90, named: "none", origin: "unknown" },
      scene: scene(
        queue("tickets", { at: [0, 1], label: "Tickets", level: 0.3 }),
        agent("builder", {
          at: [1, 1],
          highlight: true,
          label: "Builder",
          note: "same owner",
        }),
        agent("checker", {
          at: [2, 1],
          highlight: true,
          label: "Reviewer agent",
          note: "same owner",
        }),
        repository("main", { at: [3, 1], label: "Main code" }),
        human("auditor", { at: [4, 1], label: "Auditor" }),
        link("take", "tickets", "builder", { label: "takes" }),
        link("hand", "builder", "checker", { label: "change" }),
        link("merge", "checker", "main", { label: "approves" }),
        link("ask", "auditor", "main", { label: "asks" })
      ),
    },
    {
      body: [
        {
          at: "trail",
          text: "Let the line write a trail while it works. For each change, the trail records the ticket that asked for it. It also records who or what wrote each part: a person, a model, both or unknown.",
        },
        "An open draft format exists for the record of the writer. The trail also records the evidence, the lane, the version of the routing rules, and the person who owns that lane. Last, it records the deploy and the way to undo it.",
      ],
      callout:
        "An audit trail records the request, the writer, the evidence, the approver and the way back.",
      changed: [
        "Each step writes to a trail",
        "The trail records who or what wrote each part",
      ],
      chapter: "technique",
      id: "write-the-trail",
      label: "Write the trail as the work happens",
      metrics: { explain: 2, merged: 90, named: "none", origin: "all" },
      predict: {
        answer:
          "Record the request, who or what wrote the change, and the evidence that it works. Record who approved it or which written rule let it through, and how to undo it. Record these items when they occur.",
        question:
          "The auditor can ask the same question a year later. What must you record about each change so that the question has an answer then?",
      },
      scene: scene(
        queue("tickets", { at: [0, 1], label: "Tickets", level: 0.3 }),
        agent("builder", { at: [1, 1], label: "Builder" }),
        agent("checker", { at: [2, 1], label: "Reviewer agent" }),
        repository("main", { at: [3, 1], label: "Main code" }),
        repository("trail", {
          at: [2, 2],
          block: "ledger",
          highlight: true,
          label: "Audit trail",
          tone: "green",
        }),
        human("auditor", { at: [4, 1], label: "Auditor" }),
        link("take", "tickets", "builder", { label: "takes" }),
        link("hand", "builder", "checker", { label: "change" }),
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
          at: "owner",
          text: "The payments owner reads each refund change and approves it herself.",
        },
        {
          at: "auditor",
          text: "The auditor asks again. Now the trail answers. This ticket asked for the change, a model wrote it, these checks passed, and this person approved it.",
        },
      ],
      callout:
        "Agents can do the work. A named person stays answerable for it.",
      changed: [
        "A named owner approves high-risk changes",
        "The auditor reads the trail",
      ],
      chapter: "solution",
      id: "a-name-on-every-lane",
      label: "A name on every lane",
      lever: {
        goal: {
          found:
            "Put a name on each lane. For the fast lane, a named person owns the routing rules. That person answers for each change that the rules let through.",
          reading: "each change has a person who answers for it",
        },
        kind: "switches",
        otherwise: "no change has a person who answers for it",
        outcome: "Result",
        prompt: "A named owner",
        rules: [
          {
            on: [0, 1],
            reading: "each change has a person who answers for it",
          },
          {
            on: [0],
            reading: "nobody answers for a change in the fast lane",
          },
          { on: [1], reading: "nobody answers for a refund change" },
        ],
        switches: [
          { label: "For the high-risk lane", on: true },
          { label: "For the fast lane", on: false },
        ],
        task: "Nobody reads a change in the fast lane. Set the owners on and off. Find the setting in which each change has a person who answers for it.",
      },
      metrics: { explain: 2, merged: 80, named: "all", origin: "all" },
      scene: scene(
        queue("tickets", { at: [0, 1], label: "Tickets", level: 0.3 }),
        agent("builder", { at: [1, 1], label: "Builder" }),
        agent("checker", { at: [2, 1], label: "Reviewer agent" }),
        human("owner", {
          at: [2, 0],
          highlight: true,
          label: "Named owner",
          tone: "green",
        }),
        repository("main", { at: [3, 1], label: "Main code" }),
        repository("trail", {
          at: [2, 2],
          block: "ledger",
          label: "Audit trail",
        }),
        human("auditor", {
          at: [4, 1],
          label: "Auditor",
          note: "has an answer",
        }),
        link("take", "tickets", "builder", { label: "takes" }),
        link("hand", "builder", "checker", { label: "change" }),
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
          text: "The trail tells who approved. It does not tell who understands. The refund code fails again at night, and nobody on the team can explain how it works. Nobody read it for months.",
        },
        `One small trial gives a hint about the cause. Junior engineers learned a new library with or without an assistant, and then did a quiz. The assistant group scored lower: ${fact("m09.quiz-scores")}.`,
        "Those who asked the assistant to explain did much better than those who only delegated. It was one short task with a chat assistant, so read it as a hint.",
      ],
      callout:
        "Before, reading kept people in touch with the code. When they stop reading, they lose their understanding.",
      changed: [
        "The refund code fails again",
        "Nobody on the team can explain it",
      ],
      chapter: "problem",
      id: "nobody-can-explain-it",
      label: "Nobody can explain the code",
      metrics: { explain: 0, merged: 80, named: "all", origin: "all" },
      predict: {
        answer:
          "Who understands the code. The trail tells who approved a change. It does not tell who can explain how the code works.",
        options: [
          "Who approved the change",
          "Who or what wrote the change",
          "Who understands the code",
        ],
        question:
          "The trail now names an approver for each change. Nobody on the team read the refund code for months. Which question can the trail not answer?",
        right: 2,
      },
      scene: scene(
        queue("tickets", { at: [0, 1], label: "Tickets", level: 0.3 }),
        agent("builder", { at: [1, 1], label: "Builder" }),
        agent("checker", { at: [2, 1], label: "Reviewer agent" }),
        human("owner", {
          at: [2, 0],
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
          at: [2, 2],
          block: "ledger",
          label: "Audit trail",
        }),
        human("auditor", { at: [4, 1], label: "Auditor" }),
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
          text: "The owner reads the intent. She also tells the agent to explain a risky change before she approves it. This takes time, and the trail needs storage and care.",
        },
        "Nobody measured which of these habits keep understanding alive.",
      ],
      callout:
        "Understanding costs speed. You give some speed, or you run code that nobody can explain.",
      changed: [
        "The builder writes the intent",
        "The owner reads it and asks for an explanation",
        "Fewer changes merge",
      ],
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
          },
          {
            label: "Reads the intent",
            reading: "sixty merges each week, and two people can explain",
            spot: ["owner"],
          },
        ],
        outcome: "The refund code",
        prompt: "Before she approves, the owner",
        task: "The numbers are the example of this lesson. Pick each habit. Find the price of a team that can explain its code.",
      },
      metrics: { explain: 2, merged: 60, named: "all", origin: "all" },
      scene: scene(
        queue("tickets", { at: [0, 1], label: "Tickets", level: 0.5 }),
        agent("builder", { at: [1, 1], label: "Builder" }),
        agent("checker", { at: [2, 1], label: "Reviewer agent" }),
        human("owner", {
          at: [2, 0],
          highlight: true,
          label: "Named owner",
          note: "reads the intent",
        }),
        repository("main", { at: [3, 1], label: "Main code" }),
        repository("trail", {
          at: [2, 2],
          block: "ledger",
          label: "Audit trail",
        }),
        human("auditor", { at: [4, 1], label: "Auditor" }),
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
        "Record each change when it occurs: the request, the writer, the evidence, the approver and the way back. Give each lane a named owner.",
        "An agent that approves the work of an agent adds a check. It does not add a second party. How auditors will judge that is still open.",
        "A trail tells you who approved a change. Understanding needs people who still read intent, and some code.",
      ],
      callout:
        "Next: light or dark. You choose how much of the output of the factory you read.",
      changed: [],
      chapter: "recap",
      id: "recap",
      label: "What to keep",
      metrics: { explain: 2, merged: 60, named: "all", origin: "all" },
      scene: scene(
        queue("tickets", { at: [0, 1], label: "Tickets", level: 0.5 }),
        agent("builder", { at: [1, 1], label: "Builder" }),
        agent("checker", { at: [2, 1], label: "Reviewer agent" }),
        human("owner", { at: [2, 0], label: "Named owner" }),
        repository("main", { at: [3, 1], label: "Main code" }),
        repository("trail", {
          at: [2, 2],
          block: "ledger",
          label: "Audit trail",
        }),
        human("auditor", { at: [4, 1], label: "Auditor" }),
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
