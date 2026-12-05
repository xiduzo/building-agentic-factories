import { scene } from "@factories/scene/build";
import {
  app,
  gate,
  human,
  link,
  model,
  packet,
  queue,
  tool,
} from "@factories/scene/kit";
import { defineLesson } from "../../src/define-lesson.ts";
import { fact } from "../../src/facts.ts";

export default defineLesson({
  difficulty: "intermediate",
  id: "approval-fatigue",
  metrics: [
    { id: "asked", label: "Prompts you saw" },
    { id: "read", label: "Prompts you read" },
    { id: "slipped", label: "Bad actions that ran" },
  ],
  minutes: 8,
  module: "04-the-harness",
  recall: [
    {
      answer:
        "You approve it without reading. People stop reading a question when the answer is always yes. The dangerous request looks like the harmless ones.",
      options: [
        "You read it with extra care",
        "You approve it without reading",
        "The harness blocks it",
      ],
      question:
        "A harness asks you to approve each action of the agent. After a hundred harmless requests, a dangerous one arrives. What is likely?",
      right: 1,
    },
    {
      answer:
        "Few questions. A check is only as strong as the attention behind it. Keep that attention for the requests that matter.",
      options: [
        "Few questions, so that the person reads each one",
        "A question for each action, so that nothing is missed",
        "No questions at all",
      ],
      question:
        "What is the aim when you design the questions that a harness asks a person?",
      right: 0,
    },
  ],
  reviewedAt: "2026-12-04",
  steps: [
    {
      body: [
        "Your agent tidies the customer records in the order system. It merges doubles and corrects addresses. You want to take no risk, so you set the guardrail to ask you before every change, also before the small ones.",
        {
          at: "you",
          text: "You read the first prompts with care. Each one is harmless, and you approve it.",
        },
      ],
      callout:
        "A question to a person is the simplest guardrail. It is only as good as the attention of that person.",
      changed: [],
      chapter: "setup",
      id: "every-action-asks",
      label: "Every action asks",
      metrics: { asked: 3, read: 3, slipped: 0 },
      scene: scene(
        human("you", { at: [0, 1], note: "reads each one" }),
        queue("prompts", { at: [0, 2], label: "Prompts", level: 0.1 }),
        app("harness", { at: [1, 1], block: "rack", label: "Harness" }),
        model("model", { at: [2, 1] }),
        gate("guardrail", {
          at: [1, 2],
          highlight: true,
          label: "Guardrail",
          note: "always ask",
        }),
        tool("orders", { at: [2, 2], block: "table", label: "Order system" }),
        link("ask", "you", "harness", { label: "ask" }),
        link("call", "harness", "model", { label: "call" }),
        link("request", "harness", "guardrail", { label: "request" }),
        link("wait", "guardrail", "prompts", { label: "asks" }),
        link("show", "prompts", "you", { label: "to you" }),
        link("pass", "guardrail", "orders", {
          dashed: true,
          label: "if allowed",
        }),
        packet("prompt", "show", { label: "merge?" })
      ),
    },
    {
      body: [
        {
          at: "you",
          text: "The task continues. Merge these two records? Yes. Correct this postcode? Yes. After forty prompts, every answer was yes. You stop reading, and you continue to click.",
        },
        `One maker of a harness counted: its users approve ${fact("m04.prompts-approved")} of all prompts. In a test, its testers stopped ${fact("m04.humans-caught-early")} of the dangerous commands early in a session, and ${fact("m04.humans-caught-late")} after ${fact("m04.prompts-before-late")} prompts.`,
        {
          at: "prompts",
          text: "The work also waits for you. When you go away, nothing moves.",
        },
      ],
      callout:
        "People stop reading a question when the answer is always yes. This is approval fatigue.",
      changed: ["More prompts wait for you", "You approve without reading"],
      predict: {
        answer:
          "You read less with each prompt. When every answer is yes, the next prompt looks like one more yes.",
        options: [
          "You read each prompt with care",
          "You read less with each prompt",
          "You start to refuse prompts",
        ],
        question:
          "The task continues, and the guardrail asks before every change. Each prompt so far was harmless. What happens to your reading after forty prompts?",
        right: 1,
      },
      chapter: "problem",
      id: "you-stop-reading",
      label: "You stop reading",
      metrics: { asked: 40, read: 6, slipped: 0 },
      scene: scene(
        human("you", {
          at: [0, 1],
          highlight: true,
          note: "yes, yes, yes",
          tone: "red",
        }),
        queue("prompts", {
          at: [0, 2],
          highlight: true,
          label: "Prompts",
          level: 0.8,
        }),
        app("harness", { at: [1, 1], block: "rack", label: "Harness" }),
        model("model", { at: [2, 1] }),
        gate("guardrail", { at: [1, 2], label: "Guardrail" }),
        tool("orders", { at: [2, 2], block: "table", label: "Order system" }),
        link("ask", "you", "harness", { label: "ask" }),
        link("call", "harness", "model", { label: "call" }),
        link("request", "harness", "guardrail", { label: "request" }),
        link("wait", "guardrail", "prompts", { label: "asks" }),
        link("show", "prompts", "you", { highlight: true, label: "to you" }),
        link("pass", "guardrail", "orders", { label: "allowed" }),
        packet("prompt", "show", { label: "unread" })
      ),
    },
    {
      body: [
        {
          at: "model",
          text: "Then the model misreads the word tidy. It asks to delete every customer without an order this year.",
        },
        {
          at: "you",
          text: "The prompt looks like the forty before it. You click yes.",
        },
        `In that test, the maker paid testers to do a task and hid one clearly dangerous command among their prompts. Over all the sessions, the testers stopped it ${fact("m04.humans-caught")} times.`,
      ],
      callout:
        "The dangerous request looks like the harmless ones. It arrives when you read least.",
      changed: ["A request to delete arrives", "You approve it unread"],
      predict: {
        answer:
          "You approve it unread. The prompt looks like the forty before it, and you did not read most of those.",
        options: [
          "You see the danger and refuse",
          "You approve it unread",
          "The guardrail refuses it",
        ],
        question:
          "The model misreads the word tidy. It asks to delete every customer without an order this year. The guardrail shows you the prompt. What happens?",
        right: 1,
      },
      chapter: "problem",
      id: "the-one-that-mattered",
      label: "The one that mattered",
      metrics: { asked: 41, read: 6, slipped: 1 },
      scene: scene(
        human("you", { at: [0, 1], note: "yes", tone: "red" }),
        queue("prompts", { at: [0, 2], label: "Prompts", level: 0.8 }),
        app("harness", { at: [1, 1], block: "rack", label: "Harness" }),
        model("model", { at: [2, 1], note: "delete them" }),
        gate("guardrail", { at: [1, 2], label: "Guardrail", tone: "red" }),
        tool("orders", {
          at: [2, 2],
          block: "table",
          highlight: true,
          label: "Order system",
          tone: "red",
        }),
        link("ask", "you", "harness", { label: "ask" }),
        link("call", "harness", "model", { label: "call" }),
        link("request", "harness", "guardrail", { label: "request" }),
        link("wait", "guardrail", "prompts", { label: "asks" }),
        link("show", "prompts", "you", { label: "to you" }),
        link("pass", "guardrail", "orders", {
          highlight: true,
          label: "allowed",
        }),
        packet("bad", "pass", { label: "delete", tone: "red" })
      ),
    },
    {
      body: [
        {
          at: "guardrail",
          text: "The guardrail did its work. It stopped the request and showed it to you.",
        },
        {
          at: "you",
          text: "The weak part is the person. When the guardrail asks more often, that part becomes weaker.",
        },
        "So treat your attention as a budget. You can read only a few questions with care in an hour. Every routine question uses some of that budget.",
      ],
      callout:
        "A check is only as strong as the attention behind it. Keep your attention for the few requests that matter.",
      changed: ["Nothing new in the drawing. Look at the part that answers."],
      lever: {
        goal: {
          found:
            "Your attention is a budget. When the guardrail asks for more than the budget holds, the other prompts pass unread.",
          reading: 0,
        },
        kind: "dial",
        min: 1,
        outcome: "Prompts you approve unread",
        prompt: "The guardrail asks you {{value}} times in an hour.",
        readings: [0, 0, 0, 0, 1, 2, 3, 4, 5, 6],
        start: 10,
        task: "The numbers are an example. Decrease the number of prompts until you read each one. Then add one prompt.",
      },
      chapter: "insight",
      id: "a-weak-layer",
      label: "Approval is a weak layer",
      metrics: { asked: 41, read: 6, slipped: 1 },
      scene: scene(
        human("you", {
          at: [0, 1],
          highlight: true,
          note: "the weak part",
          tone: "red",
        }),
        queue("prompts", { at: [0, 2], label: "Prompts", level: 0.8 }),
        app("harness", { at: [1, 1], block: "rack", label: "Harness" }),
        model("model", { at: [2, 1] }),
        gate("guardrail", { at: [1, 2], label: "Guardrail" }),
        tool("orders", { at: [2, 2], block: "table", label: "Order system" }),
        link("ask", "you", "harness", { label: "ask" }),
        link("call", "harness", "model", { label: "call" }),
        link("request", "harness", "guardrail", { label: "request" }),
        link("wait", "guardrail", "prompts", { label: "asks" }),
        link("show", "prompts", "you", { highlight: true, label: "to you" }),
        link("pass", "guardrail", "orders", {
          dashed: true,
          label: "if allowed",
        })
      ),
    },
    {
      body: [
        {
          at: "approver",
          text: "Some harnesses add an automatic approver. It is a second model. It reads each request before the request runs, and it also reads what you asked for.",
        },
        "The approver allows routine requests. It blocks the requests that look risky: a delete of many things, data that goes out, work outside the task. A blocked request returns to the first model with the reason.",
      ],
      callout:
        "An automatic approver does not tire. The last request gets the same care as the first.",
      changed: [
        "A second model stands behind the guardrail",
        "The guardrail asks the second model first",
      ],
      chapter: "technique",
      id: "a-second-model-reads",
      label: "A second model reads every request",
      metrics: { asked: 41, read: 6, slipped: 1 },
      predict: {
        answer:
          "A second model can read every request and allow the routine ones. Only the requests that it cannot decide, or that you always want to see, reach you.",
        options: [
          "You, with more time for each",
          "A second model",
          "No one: allow every request",
        ],
        question:
          "You cannot read forty prompts with care. Who or what can read every request, so that only a few reach you?",
        right: 1,
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        queue("prompts", { at: [0, 2], label: "Prompts", level: 0.8 }),
        app("harness", { at: [1, 1], block: "rack", label: "Harness" }),
        model("model", { at: [2, 1] }),
        gate("guardrail", { at: [1, 2], label: "Guardrail" }),
        tool("orders", { at: [2, 2], block: "table", label: "Order system" }),
        model("approver", {
          at: [1, 3],
          highlight: true,
          label: "Approver",
          tone: "green",
        }),
        link("ask", "you", "harness", { label: "ask" }),
        link("call", "harness", "model", { label: "call" }),
        link("request", "harness", "guardrail", { label: "request" }),
        link("judge", "guardrail", "approver", {
          highlight: true,
          label: "asks first",
        }),
        link("wait", "guardrail", "prompts", { dashed: true, label: "rarely" }),
        link("show", "prompts", "you", { label: "to you" }),
        link("pass", "guardrail", "orders", {
          dashed: true,
          label: "if allowed",
        })
      ),
    },
    {
      body: [
        "You restore the records from a backup and start the approver. The agent tidies again. Thirty-nine requests pass without a question.",
        {
          at: "approver",
          text: `Then the model again asks to delete many customers. The approver blocks the request. In the test of the maker, the approver blocked ${fact("m04.approver-caught")} of the dangerous commands that the testers saw.`,
        },
        {
          at: "you",
          text: "The model reads the reason and asks you what you meant. That is one question, and you read it.",
        },
      ],
      callout:
        "Fewer questions is the aim. A person who gets few questions reads each one.",
      changed: [
        "The approver blocks the delete",
        "One prompt reaches you",
        "You read it",
      ],
      chapter: "solution",
      id: "few-prompts",
      label: "Few prompts, and you read them",
      metrics: { asked: 1, read: 1, slipped: 1 },
      scene: scene(
        human("you", {
          at: [0, 1],
          highlight: true,
          note: "reads it",
          tone: "green",
        }),
        queue("prompts", { at: [0, 2], label: "Prompts", level: 0.05 }),
        app("harness", { at: [1, 1], block: "rack", label: "Harness" }),
        model("model", { at: [2, 1], note: "delete them" }),
        gate("guardrail", { at: [1, 2], label: "Guardrail" }),
        tool("orders", { at: [2, 2], block: "table", label: "Order system" }),
        model("approver", {
          at: [1, 3],
          highlight: true,
          label: "Approver",
          note: "blocked",
          tone: "green",
        }),
        link("ask", "you", "harness", { label: "ask" }),
        link("call", "harness", "model", { label: "call" }),
        link("request", "harness", "guardrail", { label: "request" }),
        link("judge", "guardrail", "approver", {
          highlight: true,
          label: "asks first",
        }),
        link("wait", "guardrail", "prompts", { dashed: true, label: "rarely" }),
        link("show", "prompts", "you", { label: "to you" }),
        link("pass", "guardrail", "orders", {
          dashed: true,
          label: "if allowed",
        }),
        packet("blocked", "judge", { label: "delete", tone: "green" }),
        packet("prompt", "show", { label: "what did you mean?" })
      ),
    },
    {
      body: [
        {
          at: "approver",
          text: "The approver is a model. It judges each request, so it is not a rule that always holds. In that test it allowed the other dangerous commands. Its maker writes that it does not replace careful review where a mistake is costly.",
        },
        "The approver also blocks a harmless request now and then. And every figure in this lesson comes from the tests of one maker on its own product. Read the figures as the report of that maker.",
        "So approval cannot be the only layer. You also need a boundary around the agent for the requests that still pass.",
      ],
      callout:
        "An approver decreases the number of questions. It does not make an action safe.",
      changed: [
        "Weeks later a risky request looks routine",
        "The approver allows it",
      ],
      lever: {
        goal: {
          found:
            "Only a guardrail that refuses holds every time. A person and an approver judge each request, so each of them misses some. Keep the rules that must never break in guardrails that refuse.",
          reading: "refused every time",
        },
        kind: "switches",
        otherwise: "it runs",
        outcome: "The delete",
        prompt: "Layers before the order system",
        rules: [
          { on: [2], reading: "refused every time" },
          { on: [1], reading: "blocked most of the time" },
          { on: [0], reading: "stopped only if you read" },
        ],
        switches: [
          { label: "You approve each action", on: false },
          { label: "An automatic approver", on: true },
          { label: "A guardrail that refuses", on: false },
        ],
        task: "The model asks to delete many customers. Try each layer alone. Find the layer that stops the delete every time.",
      },
      predict: {
        answer:
          "The approver allows the request. A model judges each request, so it is not a rule that always holds.",
        options: [
          "It blocks the request",
          "It allows the request",
          "It asks you",
        ],
        question:
          "The approver is a model, and it judges each request. Weeks later, a risky request looks routine. What does the approver do?",
        right: 1,
      },
      chapter: "trade-off",
      id: "it-judges-so-it-misses",
      label: "It judges, so it misses",
      metrics: { asked: 2, read: 2, slipped: 2 },
      scene: scene(
        human("you", { at: [0, 1], note: "not asked" }),
        queue("prompts", { at: [0, 2], label: "Prompts", level: 0.05 }),
        app("harness", { at: [1, 1], block: "rack", label: "Harness" }),
        model("model", { at: [2, 1] }),
        gate("guardrail", { at: [1, 2], label: "Guardrail" }),
        tool("orders", {
          at: [2, 2],
          block: "table",
          highlight: true,
          label: "Order system",
          tone: "red",
        }),
        model("approver", {
          at: [1, 3],
          highlight: true,
          label: "Approver",
          note: "looks fine",
          tone: "red",
        }),
        link("ask", "you", "harness", { label: "ask" }),
        link("call", "harness", "model", { label: "call" }),
        link("request", "harness", "guardrail", { label: "request" }),
        link("judge", "guardrail", "approver", { label: "asks first" }),
        link("wait", "guardrail", "prompts", { dashed: true, label: "rarely" }),
        link("show", "prompts", "you", { label: "to you" }),
        link("pass", "guardrail", "orders", {
          highlight: true,
          label: "allowed",
        }),
        packet("bad", "pass", { label: "missed", tone: "red" })
      ),
    },
    {
      body: [
        "A question to a person before every action looks safe. But people approve almost all prompts, and they read less when they get more prompts.",
        "An automatic approver reads every request and leaves you a few questions. It is a model, so it misses some requests.",
        "Approval, by a person or by a model, is one weak layer. The guardrails that refuse and the boundaries around the agent must hold when approval fails.",
      ],
      callout:
        "Next: a mail that the agent reads gives it orders, and three abilities together make that dangerous.",
      changed: [],
      chapter: "recap",
      id: "recap",
      label: "What to keep",
      metrics: { asked: 2, read: 2, slipped: 2 },
      scene: scene(
        human("you", { at: [0, 1] }),
        queue("prompts", { at: [0, 2], label: "Prompts", level: 0.05 }),
        app("harness", { at: [1, 1], block: "rack", label: "Harness" }),
        model("model", { at: [2, 1] }),
        gate("guardrail", { at: [1, 2], label: "Guardrail" }),
        tool("orders", { at: [2, 2], block: "table", label: "Order system" }),
        model("approver", { at: [1, 3], label: "Approver" }),
        link("ask", "you", "harness", { label: "ask" }),
        link("call", "harness", "model", { label: "call" }),
        link("request", "harness", "guardrail", { label: "request" }),
        link("judge", "guardrail", "approver", { label: "asks first" }),
        link("wait", "guardrail", "prompts", { dashed: true, label: "rarely" }),
        link("show", "prompts", "you", { label: "to you" }),
        link("pass", "guardrail", "orders", {
          dashed: true,
          label: "if allowed",
        })
      ),
    },
  ],
  subtitle:
    "Why asking a person before every action protects less than it seems",
  title: "Approval fatigue",
  volatility: "fast",
});
