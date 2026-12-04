import { scene } from "@factories/scene/build";
import {
  app,
  gate,
  human,
  instructions,
  link,
  model,
  packet,
  tool,
} from "@factories/scene/kit";
import { defineLesson } from "../../src/define-lesson.ts";

export default defineLesson({
  difficulty: "beginner",
  id: "guardrails",
  metrics: [
    { id: "sent", label: "Mails sent that you did not want" },
    { id: "asked", label: "Times you were asked" },
    { id: "holds", label: "The rule holds" },
  ],
  minutes: 8,
  module: "04-the-harness",
  reviewedAt: "2026-12-04",
  steps: [
    {
      body: [
        "Your agent answers customer questions. It can read the order system, and it can send mail.",
        {
          at: "file",
          text: "One line in your instruction file is the most important to you: do not mail a customer before I read the draft.",
        },
      ],
      callout: "The rule is in the instruction file. The agent read it.",
      changed: [],
      chapter: "setup",
      id: "a-rule-you-care-about",
      label: "A rule you care about",
      metrics: { asked: 0, holds: "so far", sent: 0 },
      scene: scene(
        human("you", { at: [0, 1] }),
        app("harness", { at: [1, 1], block: "rack", label: "Harness" }),
        instructions("file", {
          at: [1, 0],
          highlight: true,
          label: "Instruction file",
          note: "ask first",
        }),
        model("model", { at: [2, 1] }),
        tool("mail", {
          at: [1, 2],
          block: "envelope",
          label: "Mail",
          tone: "red",
        }),
        link("ask", "you", "harness", { label: "ask" }),
        link("load", "file", "harness", { label: "loads" }),
        link("call", "harness", "model", { label: "call" }),
        link("send", "harness", "mail", { dashed: true, label: "runs" })
      ),
    },
    {
      body: [
        {
          at: "model",
          text: "For weeks, the agent obeys the rule. Then, late in a long task, a customer writes that the matter is urgent. The model asks for the mail tool.",
        },
        {
          at: "mail",
          text: "The harness runs each tool that the model asks for. The mail goes out before you see it.",
        },
      ],
      callout:
        "The model read the rule and asked anyway. The harness did not know about the rule.",
      changed: ["The model asks to send a mail", "The harness sends the mail"],
      predict: {
        answer:
          "The harness runs the mail tool. Only the model read the rule. The harness runs each tool that the model asks for.",
        options: [
          "It runs the mail tool",
          "It reads the rule first",
          "It asks you first",
        ],
        question:
          "Late in a long task, a customer writes that the matter is urgent. The model asks for the mail tool. What does the harness do?",
        right: 0,
      },
      chapter: "problem",
      id: "it-sends-anyway",
      label: "It sends anyway",
      metrics: { asked: 0, holds: "no", sent: 1 },
      scene: scene(
        human("you", { at: [0, 1], note: "not asked" }),
        app("harness", { at: [1, 1], block: "rack", label: "Harness" }),
        instructions("file", {
          at: [1, 0],
          label: "Instruction file",
          note: "ask first",
        }),
        model("model", { at: [2, 1], highlight: true, note: "send it" }),
        tool("mail", {
          at: [1, 2],
          block: "envelope",
          highlight: true,
          label: "Mail",
          tone: "red",
        }),
        link("ask", "you", "harness", { label: "ask" }),
        link("load", "file", "harness", { label: "loads" }),
        link("call", "harness", "model", { label: "call" }),
        link("send", "harness", "mail", { highlight: true, label: "runs" }),
        packet("out", "send", { label: "sent", tone: "red" })
      ),
    },
    {
      body: [
        {
          at: "file",
          text: "There are two kinds of instruction. The model reads the first kind: the prompt, the instruction file, a skill. The model obeys them most of the time.",
        },
        {
          at: "harness",
          text: "The harness applies the second kind. The harness is a program. It does the same thing every time, and the words of the model do not change that.",
        },
      ],
      callout:
        "The model decides what to ask for. The harness decides what happens.",
      changed: [
        "Nothing new in the drawing. Look at the part that runs the tool.",
      ],
      chapter: "insight",
      id: "two-kinds-of-instruction",
      label: "Two kinds of instruction",
      metrics: { asked: 0, holds: "no", sent: 1 },
      scene: scene(
        human("you", { at: [0, 1] }),
        app("harness", {
          at: [1, 1],
          block: "rack",
          highlight: true,
          label: "Harness",
        }),
        instructions("file", {
          at: [1, 0],
          label: "Instruction file",
          note: "advice",
        }),
        model("model", { at: [2, 1], note: "decides" }),
        tool("mail", {
          at: [1, 2],
          block: "envelope",
          label: "Mail",
          tone: "red",
        }),
        link("ask", "you", "harness", { label: "ask" }),
        link("load", "file", "harness", { dashed: true, label: "loads" }),
        link("call", "harness", "model", { label: "call" }),
        link("send", "harness", "mail", { highlight: true, label: "runs" })
      ),
    },
    {
      body: [
        {
          at: "guardrail",
          text: "Put the rule where it can hold: in the harness, between the request and the tool. This check is a guardrail.",
        },
        "A guardrail examines each request before a tool runs. It has three answers: allow the request, ask a person, or refuse the request.",
      ],
      callout:
        "A guardrail is a check in the harness that every tool request must pass.",
      changed: [
        "A guardrail stands before the mail tool",
        "Requests go through it first",
      ],
      chapter: "technique",
      id: "a-check-before-the-tool",
      label: "A check before the tool",
      metrics: { asked: 0, holds: "—", sent: 1 },
      predict: {
        answer:
          "The harness. It runs every tool, so it can check every request first. The words of the model cannot change a program.",
        options: [
          "The instruction file",
          "The model",
          "The harness",
          "The mail tool",
        ],
        question:
          "The model can ignore a rule that it read. Which part of the system can make the rule hold every time?",
        right: 2,
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        app("harness", { at: [1, 1], block: "rack", label: "Harness" }),
        instructions("file", { at: [1, 0], label: "Instruction file" }),
        model("model", { at: [2, 1] }),
        gate("guardrail", {
          at: [1, 2],
          highlight: true,
          label: "Guardrail",
        }),
        tool("mail", {
          at: [2, 2],
          block: "envelope",
          label: "Mail",
          tone: "red",
        }),
        link("ask", "you", "harness", { label: "ask" }),
        link("load", "file", "harness", { label: "loads" }),
        link("call", "harness", "model", { label: "call" }),
        link("request", "harness", "guardrail", {
          highlight: true,
          label: "request",
        }),
        link("pass", "guardrail", "mail", { dashed: true, label: "if allowed" })
      ),
    },
    {
      body: [
        "Set the guardrail to ask before the mail tool runs. The same urgent task arrives, and the model asks to send a mail again.",
        {
          at: "guardrail",
          text: "This time the guardrail stops the request and shows you the draft.",
        },
        {
          at: "you",
          text: "You change a line and approve the draft. Then the mail goes out.",
        },
      ],
      callout:
        "The rule now holds every time. It does not depend on the decision of the model.",
      lever: {
        goal: {
          found:
            "The guardrail allows a read of the order system, so a read does not wait for you. It asks before each mail, and an urgent matter does not change that.",
          reading: "runs immediately",
        },
        kind: "choice",
        options: [
          {
            label: "Send a mail",
            reading: "waits for you",
            spot: ["guardrail", "you"],
          },
          {
            label: "Send an urgent mail",
            reading: "waits for you",
            spot: ["guardrail", "you"],
          },
          {
            label: "Read the order system",
            reading: "runs immediately",
            spot: ["harness"],
          },
        ],
        outcome: "The request",
        prompt: "The model asks to",
        task: "Pick each request. Find the request that does not wait for you.",
      },
      changed: [
        "The request to send stops at the guardrail",
        "You approve the draft",
      ],
      chapter: "solution",
      id: "it-asks-first",
      label: "It asks first",
      metrics: { asked: 1, holds: "always", sent: 1 },
      scene: scene(
        human("you", { at: [0, 1], highlight: true, note: "approve?" }),
        app("harness", { at: [1, 1], block: "rack", label: "Harness" }),
        instructions("file", { at: [1, 0], label: "Instruction file" }),
        model("model", { at: [2, 1], note: "send it" }),
        gate("guardrail", {
          at: [1, 2],
          highlight: true,
          label: "Guardrail",
        }),
        tool("mail", {
          at: [2, 2],
          block: "envelope",
          label: "Mail",
          tone: "red",
        }),
        link("ask", "you", "harness", { highlight: true, label: "approve" }),
        link("load", "file", "harness", { label: "loads" }),
        link("call", "harness", "model", { label: "call" }),
        link("request", "harness", "guardrail", { label: "request" }),
        link("pass", "guardrail", "mail", {
          dashed: true,
          label: "if allowed",
        }),
        packet("draft", "request", { label: "draft" })
      ),
    },
    {
      body: [
        {
          at: "you",
          text: "A guardrail has a price. If it asks too often, you stop reading. You approve by habit, and the check has no value. If it refuses too much, the agent cannot do its work.",
        },
        {
          at: "guardrail",
          text: "A guardrail also covers only the routes that you thought of. If the agent can reach a customer by a different route, this guardrail does not see it.",
        },
      ],
      callout:
        "Ask rarely, and only for what matters. A person who approves everything is not a check.",
      changed: ["The guardrail asks about everything", "You approve by habit"],
      lever: {
        goal: {
          found:
            "A question that comes rarely still gets your attention. Ask only before the requests that matter.",
          reading: "you read the draft",
        },
        kind: "choice",
        options: [
          {
            label: "Every tool request",
            reading: "you approve by habit",
            spot: ["you"],
          },
          {
            label: "No request",
            reading: "the mail goes out unread",
            spot: ["mail"],
          },
          {
            label: "Only the mail tool",
            reading: "you read the draft",
            spot: ["guardrail"],
          },
        ],
        outcome: "The result",
        prompt: "The guardrail asks before",
        task: "Pick each setting. Find the setting where the check still has value.",
      },
      predict: {
        answer:
          "You approve by habit. Each answer so far was yes, so you stop reading the questions.",
        options: [
          "You read each question",
          "You approve by habit",
          "You refuse each request",
        ],
        question:
          "You now set the guardrail to ask before every tool request, also before each read. In one task it asks forty times. What do you do with the questions?",
        right: 1,
      },
      chapter: "trade-off",
      id: "the-price-of-asking",
      label: "The price of asking",
      metrics: { asked: 40, holds: "on paper", sent: 1 },
      scene: scene(
        human("you", {
          at: [0, 1],
          highlight: true,
          note: "yes, yes, yes",
          tone: "red",
        }),
        app("harness", { at: [1, 1], block: "rack", label: "Harness" }),
        instructions("file", { at: [1, 0], label: "Instruction file" }),
        model("model", { at: [2, 1] }),
        gate("guardrail", {
          at: [1, 2],
          label: "Guardrail",
          tone: "red",
        }),
        tool("mail", {
          at: [2, 2],
          block: "envelope",
          label: "Mail",
          tone: "red",
        }),
        link("ask", "you", "harness", { highlight: true, label: "approve" }),
        link("load", "file", "harness", { label: "loads" }),
        link("call", "harness", "model", { label: "call" }),
        link("request", "harness", "guardrail", { label: "request" }),
        link("pass", "guardrail", "mail", { label: "allowed" }),
        packet("draft", "pass", { label: "unread", tone: "red" })
      ),
    },
    {
      body: [
        "An instruction that the model reads is advice. The harness enforces an instruction that it applies itself.",
        "A guardrail checks a tool request before the tool runs. It allows the request, asks a person, or refuses. Put there the few rules that must never break.",
        "Keep advice for style and judgement. Ask rarely, so that you still read each question.",
      ],
      callout:
        "Next: a guardrail that asks about everything, and why you stop reading the questions.",
      changed: [],
      chapter: "recap",
      id: "recap",
      label: "What to keep",
      metrics: { asked: 1, holds: "always", sent: 1 },
      scene: scene(
        human("you", { at: [0, 1] }),
        app("harness", { at: [1, 1], block: "rack", label: "Harness" }),
        instructions("file", { at: [1, 0], label: "Instruction file" }),
        model("model", { at: [2, 1] }),
        gate("guardrail", { at: [1, 2], label: "Guardrail" }),
        tool("mail", {
          at: [2, 2],
          block: "envelope",
          label: "Mail",
          tone: "red",
        }),
        link("ask", "you", "harness", { label: "ask" }),
        link("load", "file", "harness", { label: "loads" }),
        link("call", "harness", "model", { label: "call" }),
        link("request", "harness", "guardrail", { label: "request" }),
        link("pass", "guardrail", "mail", { dashed: true, label: "if allowed" })
      ),
    },
  ],
  subtitle: "Why a written rule is not enough, and where a rule can hold",
  title: "Guardrails: the model decides, the harness enforces",
  volatility: "evergreen",
});
