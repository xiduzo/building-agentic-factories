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
        "Your agent answers customer questions. It can read the order system and it can send mail.",
        "Your instruction file has one line you care about most: never mail a customer before I have read the draft.",
      ],
      callout: "The rule is written down. The agent has read it.",
      changed: [],
      chapter: "setup",
      id: "a-rule-you-care-about",
      label: "A rule you care about",
      metrics: { asked: 0, holds: "so far", sent: 0 },
      scene: scene(
        human("you", { at: [0, 1] }),
        app("harness", { at: [1, 1], label: "Harness" }),
        instructions("file", {
          at: [1, 0],
          highlight: true,
          label: "Instruction file",
          note: "ask first",
        }),
        model("model", { at: [2, 1] }),
        tool("mail", { at: [1, 2], label: "Mail", tone: "red" }),
        link("ask", "you", "harness", { label: "ask" }),
        link("load", "file", "harness", { label: "loads" }),
        link("call", "harness", "model", { label: "call" }),
        link("send", "harness", "mail", { dashed: true, label: "runs" })
      ),
    },
    {
      body: [
        "For weeks it works. Then, far into a long task, a customer writes that the matter is urgent. The model asks for the mail tool.",
        "The harness runs what the model asks for. The mail is out before you have seen it.",
      ],
      callout:
        "The model read the rule and still asked. The harness did not know the rule existed.",
      changed: ["The model asks to send", "The harness sends"],
      chapter: "problem",
      id: "it-sends-anyway",
      label: "It sends anyway",
      metrics: { asked: 0, holds: "no", sent: 1 },
      scene: scene(
        human("you", { at: [0, 1], note: "not asked" }),
        app("harness", { at: [1, 1], label: "Harness" }),
        instructions("file", {
          at: [1, 0],
          label: "Instruction file",
          note: "ask first",
        }),
        model("model", { at: [2, 1], highlight: true, note: "send it" }),
        tool("mail", {
          at: [1, 2],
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
        "There are two kinds of instruction. One kind the model reads: the prompt, the instruction file, a skill. It follows them most of the time.",
        "The other kind the harness carries out. The harness is a program. It does the same thing every time, whatever the model wrote.",
      ],
      callout:
        "The model decides what to ask for. The harness decides what happens.",
      changed: ["Nothing new in the drawing: look at who runs the tool"],
      chapter: "insight",
      id: "two-kinds-of-instruction",
      label: "Two kinds of instruction",
      metrics: { asked: 0, holds: "no", sent: 1 },
      scene: scene(
        human("you", { at: [0, 1] }),
        app("harness", { at: [1, 1], highlight: true, label: "Harness" }),
        instructions("file", {
          at: [1, 0],
          label: "Instruction file",
          note: "advice",
        }),
        model("model", { at: [2, 1], note: "decides" }),
        tool("mail", { at: [1, 2], label: "Mail", tone: "red" }),
        link("ask", "you", "harness", { label: "ask" }),
        link("load", "file", "harness", { dashed: true, label: "loads" }),
        link("call", "harness", "model", { label: "call" }),
        link("send", "harness", "mail", { highlight: true, label: "runs" })
      ),
    },
    {
      body: [
        "Put the rule where it can hold: in the harness, between the request and the tool. This is a guardrail.",
        "A guardrail looks at each request before anything runs. It has three answers: allow it, ask a person, or refuse.",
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
          "In the harness. It runs every tool, so it can check every request first, and it does not get talked out of it.",
        question:
          "The model may ignore a written rule. Which part of the system could make the rule hold every time?",
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        app("harness", { at: [1, 1], label: "Harness" }),
        instructions("file", { at: [1, 0], label: "Instruction file" }),
        model("model", { at: [2, 1] }),
        gate("guardrail", {
          at: [1, 2],
          highlight: true,
          label: "Guardrail",
        }),
        tool("mail", { at: [2, 2], label: "Mail", tone: "red" }),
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
        "Set the mail tool to ask. The same urgent task comes in, and the model asks to send again.",
        "This time the guardrail stops the request and shows you the draft. You change a line and approve. Reading the order system is set to allow, so that never waits for you.",
      ],
      callout:
        "The rule now holds every time. It does not depend on the model choosing to follow it.",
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
        app("harness", { at: [1, 1], label: "Harness" }),
        instructions("file", { at: [1, 0], label: "Instruction file" }),
        model("model", { at: [2, 1], note: "send it" }),
        gate("guardrail", {
          at: [1, 2],
          highlight: true,
          label: "Guardrail",
        }),
        tool("mail", { at: [2, 2], label: "Mail", tone: "red" }),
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
        "Guardrails have a price. Ask too often and you stop reading: you approve by habit, and the check is worth nothing. Refuse too much and the agent cannot do its work.",
        "A guardrail also covers only the routes you thought of. If the agent can reach a customer some other way, this one does not see it.",
      ],
      callout:
        "Ask rarely and for what matters. A person who approves everything is not a check.",
      changed: ["The guardrail asks about everything", "You approve by habit"],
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
        app("harness", { at: [1, 1], label: "Harness" }),
        instructions("file", { at: [1, 0], label: "Instruction file" }),
        model("model", { at: [2, 1] }),
        gate("guardrail", {
          at: [1, 2],
          label: "Guardrail",
          tone: "red",
        }),
        tool("mail", { at: [2, 2], label: "Mail", tone: "red" }),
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
        "Instructions the model reads are advice. Instructions the harness carries out are enforced.",
        "A guardrail checks a tool request before it runs and allows, asks or refuses. Put there the few rules that must never break.",
        "Keep advice for style and judgement. Keep asking rare, so that a question still gets read.",
      ],
      callout:
        "Write down what you prefer. Enforce what you cannot afford to get wrong.",
      changed: [],
      chapter: "recap",
      id: "recap",
      label: "What to keep",
      metrics: { asked: 1, holds: "always", sent: 1 },
      scene: scene(
        human("you", { at: [0, 1] }),
        app("harness", { at: [1, 1], label: "Harness" }),
        instructions("file", { at: [1, 0], label: "Instruction file" }),
        model("model", { at: [2, 1] }),
        gate("guardrail", { at: [1, 2], label: "Guardrail" }),
        tool("mail", { at: [2, 2], label: "Mail", tone: "red" }),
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
