import { scene } from "@factories/scene/build";
import {
  flow,
  guardrail,
  harness,
  hop,
  human,
  instructions,
  judge,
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
  minutes: 8,
  module: "04-the-harness",
  recall: [
    {
      answer:
        "You approve it unread. People read a question less when the answer is always yes.",
      options: [
        "You stop it, because it differs from the others",
        "You approve it, because it looks like the others",
        "You read it with care, because you know the risk",
      ],
      question:
        "A harness asks you to approve each action of the agent. After a hundred harmless requests, a dangerous one arrives. What is likely?",
      right: 1,
      wrong: [
        {
          at: 0,
          why: "The request does not look different. It has the same form as the hundred before it.",
        },
        {
          at: 2,
          why: "To know the risk is not to read. After a hundred yes answers, people click before they read.",
        },
      ],
    },
    {
      answer:
        "Few questions. A question to a person is only as strong as the attention behind it. Keep that attention for the requests that matter.",
      options: [
        "A question for each action, so that the person misses none",
        "Few questions, so that the person reads each one",
        "A question for each change, and none for a read",
        "No questions, with a judge model in their place",
      ],
      partly: [
        {
          at: 2,
          why: "No question for a read is a good start. But an agent that changes many things still asks too often, and the person stops reading.",
        },
      ],
      question:
        "What is the aim when you design the questions that a harness asks a person?",
      right: 1,
      wrong: [
        {
          at: 0,
          why: "A question for each action is too many to read. The person then approves by habit and misses the one that matters.",
        },
        {
          at: 3,
          why: "A judge model can be wrong. Some requests must still reach a person.",
        },
      ],
    },
  ],
  reviewedAt: "2026-12-05",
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
      chapter: "setup",
      id: "every-action-asks",
      label: "Every action asks",
      scene: scene(
        human("you", { at: [0, 1], note: "reads each one" }),
        queue("prompts", { at: [0, 2], label: "Prompts", level: 0.1 }),
        harness("harness", { at: [1, 1], label: "Harness" }),
        model("model", { at: [2, 1] }),
        guardrail("guardrail", {
          at: [1, 2],
          highlight: true,
          label: "Guardrail",
          note: "always ask",
        }),
        tool("orders", { at: [2, 2], block: "table", label: "Order system" }),
        link("ask", "you", "harness", { label: "ask" }),
        link("call", "harness", "model", { label: "call" }),
        link("reply", "model", "harness", { label: "reply" }),
        link("request", "harness", "guardrail", { label: "request" }),
        link("wait", "guardrail", "prompts", { label: "asks" }),
        link("show", "prompts", "you", { label: "to you" }),
        link("pass", "guardrail", "orders", {
          dashed: true,
          label: "if allowed",
        }),
        packet("prompt", "show", { label: "merge?" }),
        flow(
          hop("ask"),
          hop("call"),
          hop("reply", "request"),
          hop("request"),
          hop("wait"),
          hop("show")
        )
      ),
    },
    {
      body: [
        {
          at: "you",
          text: "The task continues. Merge these two records? Yes. Correct this postcode? Yes. After forty prompts, every answer was yes. You no longer read, and you continue to click.",
        },
        `One maker of a harness counted: its users approve ${fact("m04.prompts-approved")} of all prompts. In a test, its testers stopped ${fact("m04.humans-caught-early")} of the dangerous commands early in a session, and ${fact("m04.humans-caught-late")} after ${fact("m04.prompts-before-late")} prompts.`,
        {
          at: "prompts",
          text: "The work also waits for you. When you leave, nothing moves.",
        },
      ],
      callout:
        "People read a question less when the answer is always yes. This is approval fatigue.",
      predict: {
        answer:
          "You read less with each prompt. When every answer is yes, the next prompt looks like one more yes.",
        options: [
          "You read the same, because one mistake costs much",
          "You read less, because each answer so far was yes",
          "You read only the prompts that look unusual",
        ],
        question:
          "The task continues, and the guardrail asks before every change. Each prompt so far was harmless. What happens to your reading after forty prompts?",
        right: 1,
        wrong: [
          {
            at: 0,
            why: "The cost of one mistake does not hold your attention. Forty yes answers teach you to click.",
          },
          {
            at: 2,
            why: "You cannot see that a prompt is unusual when you do not read it.",
          },
        ],
      },
      chapter: "problem",
      id: "you-stop-reading",
      label: "You no longer read",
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
        harness("harness", { at: [1, 1], label: "Harness" }),
        model("model", { at: [2, 1] }),
        guardrail("guardrail", { at: [1, 2], label: "Guardrail" }),
        tool("orders", { at: [2, 2], block: "table", label: "Order system" }),
        link("ask", "you", "harness", { label: "ask" }),
        link("call", "harness", "model", { label: "call" }),
        link("reply", "model", "harness", { label: "reply" }),
        link("request", "harness", "guardrail", { label: "request" }),
        link("wait", "guardrail", "prompts", { label: "asks" }),
        link("show", "prompts", "you", { highlight: true, label: "to you" }),
        link("pass", "guardrail", "orders", { label: "allowed" }),
        link("result", "orders", "harness", { label: "result" }),
        packet("prompt", "show", { label: "unread" }),
        flow(
          hop("ask"),
          hop("call"),
          hop("reply", "request"),
          hop("request"),
          hop("wait"),
          hop("show"),
          hop("pass"),
          hop("result"),
          hop("call", "again"),
          hop("reply", "answer")
        )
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
      predict: {
        answer:
          "You approve it unread. The prompt looks like the forty before it.",
        options: [
          "You refuse it, because you see the word delete",
          "You approve it, as you did the forty before it",
          "The guardrail refuses it, because a delete is risky",
        ],
        question:
          "The model misreads the word tidy. It asks to delete every customer without an order this year. The guardrail shows you the prompt. What happens?",
        right: 1,
        wrong: [
          {
            at: 0,
            why: "You see the word only if you read the prompt, and you no longer read.",
          },
          {
            at: 2,
            why: "This guardrail is set to ask, not to refuse. It did its work when it showed you the prompt.",
          },
        ],
      },
      chapter: "problem",
      id: "the-one-that-mattered",
      label: "The one that mattered",
      scene: scene(
        human("you", { at: [0, 1], note: "yes", tone: "red" }),
        queue("prompts", { at: [0, 2], label: "Prompts", level: 0.8 }),
        harness("harness", { at: [1, 1], label: "Harness" }),
        model("model", { at: [2, 1], note: "delete them" }),
        guardrail("guardrail", { at: [1, 2], label: "Guardrail", tone: "red" }),
        tool("orders", {
          at: [2, 2],
          block: "table",
          highlight: true,
          label: "Order system",
          tone: "red",
        }),
        link("ask", "you", "harness", { label: "ask" }),
        link("call", "harness", "model", { label: "call" }),
        link("reply", "model", "harness", { label: "reply" }),
        link("request", "harness", "guardrail", { label: "request" }),
        link("wait", "guardrail", "prompts", { label: "asks" }),
        link("show", "prompts", "you", { label: "to you" }),
        link("pass", "guardrail", "orders", {
          highlight: true,
          label: "allowed",
        }),
        link("result", "orders", "harness", { label: "result" }),
        packet("bad", "pass", { label: "delete", tone: "red" }),
        flow(
          hop("ask"),
          hop("call"),
          hop("reply", "request"),
          hop("request"),
          hop("wait"),
          hop("show"),
          hop("pass"),
          hop("result"),
          hop("call", "again"),
          hop("reply", "answer")
        )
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
        "A guardrail that asks a person is only as strong as the attention behind it. Keep your attention for the few requests that matter.",
      lever: {
        goal: {
          found:
            "Your attention is a budget. When the guardrail asks for more than the budget holds, the other prompts pass unread.",
          reading: 0,
        },
        kind: "dial",
        min: 1,
        outcome: "Prompts that you approve unread",
        prompt: "The guardrail asks you {{value}} times in an hour.",
        follow: { note: "{{value}} unread", part: "prompts" },
        readings: [0, 0, 0, 0, 1, 2, 3, 4, 5, 6],
        scenes: [
          {
            from: 1,
            put: [
              human("you", {
                at: [0, 1],
                highlight: true,
                note: "reads each",
                tone: "green",
              }),
              packet("prompt", "show", { label: "read", tone: "green" }),
            ],
          },
          {
            from: 5,
            put: [
              human("you", {
                at: [0, 1],
                highlight: true,
                note: "clicks yes",
                tone: "amber",
              }),
              packet("prompt", "show", { label: "unread", tone: "amber" }),
            ],
          },
          {
            from: 8,
            put: [
              flow(
                hop("ask"),
                hop("call"),
                hop("reply", "request"),
                hop("request"),
                hop("wait"),
                hop("show"),
                hop("pass"),
                hop("result"),
                hop("call", "again"),
                hop("reply", "answer")
              ),
              link("result", "orders", "harness", { label: "result" }),
              human("you", {
                at: [0, 1],
                highlight: true,
                note: "the weak part",
                tone: "red",
              }),
              link("pass", "guardrail", "orders", {
                highlight: true,
                label: "allowed",
              }),
              packet("prompt", "show", { label: "unread", tone: "red" }),
            ],
          },
        ],
        start: 10,
        task: "The numbers are an example. Decrease the number of prompts until you read each one. Then add one prompt.",
      },
      chapter: "insight",
      id: "a-weak-layer",
      label: "Approval is a weak layer",
      scene: scene(
        human("you", {
          at: [0, 1],
          highlight: true,
          note: "the weak part",
          tone: "red",
        }),
        queue("prompts", { at: [0, 2], label: "Prompts", level: 0.8 }),
        harness("harness", { at: [1, 1], label: "Harness" }),
        model("model", { at: [2, 1] }),
        guardrail("guardrail", { at: [1, 2], label: "Guardrail" }),
        tool("orders", { at: [2, 2], block: "table", label: "Order system" }),
        link("ask", "you", "harness", { label: "ask" }),
        link("call", "harness", "model", { label: "call" }),
        link("reply", "model", "harness", { label: "reply" }),
        link("request", "harness", "guardrail", { label: "request" }),
        link("wait", "guardrail", "prompts", { label: "asks" }),
        link("show", "prompts", "you", { highlight: true, label: "to you" }),
        link("pass", "guardrail", "orders", {
          dashed: true,
          label: "if allowed",
        }),
        flow(
          hop("ask"),
          hop("call"),
          hop("reply", "request"),
          hop("request"),
          hop("wait"),
          hop("show")
        )
      ),
    },
    {
      body: [
        {
          at: "approver",
          text: "Some harnesses add a judge before each action: a second model that allows or blocks each request before it runs. It also reads what you asked for.",
        },
        "The judge allows routine requests. It blocks the requests that look risky: a delete of many things, data that leaves, work outside the task. A blocked request returns to the first model with the reason.",
      ],
      callout:
        "A judge does not tire. The last request gets the same care as the first.",
      chapter: "technique",
      id: "a-second-model-reads",
      label: "A second model reads every request",
      predict: {
        answer:
          "A second model can read every request and allow the routine ones. It does not tire, so the last request gets the same care as the first.",
        options: [
          "A second person who shares the prompts with you",
          "A second model that judges each request",
          "A guardrail that asks only before a change",
          "The same model, told to mark its risky requests",
        ],
        partly: [
          {
            at: 0,
            why: "A second person takes half of the prompts. But that person tires in the same way, and the work now waits for two people.",
          },
        ],
        question:
          "You cannot read forty prompts with care. Who or what can read every request, so that only a few reach you?",
        right: 1,
        wrong: [
          {
            at: 2,
            why: "In this task, almost every action is a change. So the guardrail still asks almost every time.",
          },
          {
            at: 3,
            why: "The model does not know that it misread the task. It cannot mark a mistake that it does not see.",
          },
        ],
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        queue("prompts", { at: [0, 2], label: "Prompts", level: 0.8 }),
        harness("harness", { at: [1, 1], label: "Harness" }),
        model("model", { at: [2, 1] }),
        guardrail("guardrail", {
          note: "asks the judge",
          at: [1, 2],
          label: "Guardrail",
        }),
        tool("orders", { at: [2, 2], block: "table", label: "Order system" }),
        judge("approver", {
          at: [1, 3],
          highlight: true,
          label: "Judge",
          tone: "green",
        }),
        link("ask", "you", "harness", { label: "ask" }),
        link("call", "harness", "model", { label: "call" }),
        link("reply", "model", "harness", { label: "reply" }),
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
        flow(
          hop("ask"),
          hop("call"),
          hop("reply", "request"),
          hop("request"),
          hop("judge")
        )
      ),
    },
    {
      body: [
        "You restore the records from a backup and start the judge. The agent tidies again. Thirty-nine requests pass without a question.",
        {
          at: "approver",
          text: `Then the model again asks to delete many customers. The judge blocks the request. In the test of the maker, its judge blocked ${fact("m04.approver-caught")} of the dangerous commands that the testers saw.`,
        },
        {
          at: "you",
          text: "The model reads the reason and asks you what you meant. That is one question, and you read it.",
        },
      ],
      callout:
        "Fewer questions is the aim. A person who gets few questions reads each one.",
      chapter: "solution",
      id: "few-prompts",
      label: "Few prompts, and you read them",
      scene: scene(
        human("you", {
          at: [0, 1],
          highlight: true,
          note: "reads it",
          tone: "green",
        }),
        queue("prompts", { at: [0, 2], label: "Prompts", level: 0.05 }),
        harness("harness", { at: [1, 1], label: "Harness" }),
        model("model", { at: [2, 1], note: "delete them" }),
        guardrail("guardrail", { at: [1, 2], label: "Guardrail" }),
        tool("orders", { at: [2, 2], block: "table", label: "Order system" }),
        judge("approver", {
          at: [1, 3],
          highlight: true,
          label: "Judge",
          note: "blocked",
          tone: "green",
        }),
        link("ask", "you", "harness", { label: "ask" }),
        link("call", "harness", "model", { label: "call" }),
        link("reply", "model", "harness", { label: "reply" }),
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
        packet("prompt", "show", { label: "what did you mean?" }),
        flow(
          hop("ask"),
          hop("call"),
          hop("reply", "request"),
          hop("request"),
          hop("judge"),
          hop("call", "reason"),
          hop("reply", "question"),
          hop("show")
        )
      ),
    },
    {
      body: [
        {
          at: "approver",
          text: "A judge can be wrong. It is not a rule that always holds. In that test it allowed the other dangerous commands. Its maker writes that it does not replace careful review where a mistake is costly.",
        },
        "The judge also blocks a harmless request now and then. And every figure in this lesson comes from the tests of one maker on its own product. Read the figures as the report of that maker.",
        "So approval cannot be the only layer. You also need a boundary around the agent for the requests that still pass.",
      ],
      callout:
        "A judge decreases the number of questions. It does not make an action safe.",
      lever: {
        goal: {
          found:
            "Only a guardrail that refuses holds every time. A person and a judge decide each request anew, so each of them misses some. Keep the rules that are costly to break in guardrails that refuse.",
          reading: "refused every time",
        },
        kind: "switches",
        otherwise: "it runs",
        outcome: "The delete",
        prompt: "Layers before the order system",
        rules: [
          {
            off: [1],
            on: [2],
            reading: "refused every time",
            scene: {
              put: [
                flow(
                  hop("ask"),
                  hop("call"),
                  hop("reply", "request"),
                  hop("request")
                ),
                tool("orders", {
                  at: [2, 2],
                  block: "table",
                  label: "Order system",
                  tone: "green",
                }),
                link("pass", "guardrail", "orders", {
                  dashed: true,
                  label: "refused",
                }),
                packet("bad", "request", { label: "refused", tone: "green" }),
              ],
              take: ["approver", "result"],
            },
          },
          {
            on: [2],
            reading: "refused every time",
            scene: {
              take: ["result"],
              put: [
                flow(
                  hop("ask"),
                  hop("call"),
                  hop("reply", "request"),
                  hop("request")
                ),
                tool("orders", {
                  at: [2, 2],
                  block: "table",
                  label: "Order system",
                  tone: "green",
                }),
                link("pass", "guardrail", "orders", {
                  dashed: true,
                  label: "refused",
                }),
                packet("bad", "request", { label: "refused", tone: "green" }),
              ],
            },
          },
          {
            on: [1],
            reading: "blocked most of the time",
            scene: {
              take: ["result"],
              put: [
                flow(
                  hop("ask"),
                  hop("call"),
                  hop("reply", "request"),
                  hop("request"),
                  hop("judge")
                ),
                tool("orders", {
                  at: [2, 2],
                  block: "table",
                  label: "Order system",
                }),
                judge("approver", {
                  at: [1, 3],
                  highlight: true,
                  label: "Judge",
                  note: "blocks most",
                  tone: "amber",
                }),
                link("pass", "guardrail", "orders", {
                  dashed: true,
                  label: "if allowed",
                }),
                packet("bad", "judge", { label: "delete", tone: "amber" }),
              ],
            },
          },
          {
            on: [0],
            reading: "stopped only if you read",
            scene: {
              put: [
                flow(
                  hop("ask"),
                  hop("call"),
                  hop("reply", "request"),
                  hop("request"),
                  hop("wait"),
                  hop("show")
                ),
                tool("orders", {
                  at: [2, 2],
                  block: "table",
                  label: "Order system",
                  tone: "amber",
                }),
                link("wait", "guardrail", "prompts", {
                  highlight: true,
                  label: "asks",
                }),
                link("pass", "guardrail", "orders", {
                  dashed: true,
                  label: "if allowed",
                }),
                packet("bad", "wait", { label: "delete?", tone: "amber" }),
              ],
              take: ["approver", "result"],
            },
          },
          {
            off: [0, 1, 2],
            reading: "it runs",
            scene: { take: ["approver"] },
          },
        ],
        switches: [
          {
            label: "You approve each action",
            on: false,
            scene: {
              put: [
                human("you", {
                  at: [0, 1],
                  highlight: true,
                  note: "if you read",
                }),
              ],
            },
          },
          { label: "A judge model", on: true },
          {
            label: "A guardrail that refuses",
            on: false,
            scene: {
              put: [
                guardrail("guardrail", {
                  at: [1, 2],
                  highlight: true,
                  label: "Guardrail",
                  note: "refuses deletes",
                }),
              ],
            },
          },
        ],
        task: "The model asks to delete many customers. Try each layer alone. Find the layer that stops the delete every time.",
      },
      predict: {
        answer:
          "The judge allows the request. It decides each request anew, so it can be wrong.",
        options: [
          "It blocks the request, because it reads each one fully",
          "It allows the request, because it looks routine",
          "It sends the request to you, because it is not sure",
        ],
        question:
          "The judge is a model, and it decides on each request. Weeks later, a risky request looks routine. What does the judge do?",
        right: 1,
        wrong: [
          {
            at: 0,
            why: "To read each request fully is not to judge it correctly. A request that looks routine passes.",
          },
          {
            at: 2,
            why: "The judge sends nothing to you. It blocks a request only when it sees a risk, and here it sees none.",
          },
        ],
      },
      chapter: "trade-off",
      id: "it-judges-so-it-misses",
      label: "It judges, so it misses",
      scene: scene(
        human("you", { at: [0, 1], note: "not asked" }),
        queue("prompts", { at: [0, 2], label: "Prompts", level: 0.05 }),
        harness("harness", { at: [1, 1], label: "Harness" }),
        model("model", { at: [2, 1] }),
        guardrail("guardrail", { at: [1, 2], label: "Guardrail" }),
        tool("orders", {
          at: [2, 2],
          block: "table",
          highlight: true,
          label: "Order system",
          tone: "red",
        }),
        judge("approver", {
          at: [1, 3],
          highlight: true,
          label: "Judge",
          note: "looks fine",
          tone: "red",
        }),
        link("ask", "you", "harness", { label: "ask" }),
        link("call", "harness", "model", { label: "call" }),
        link("reply", "model", "harness", { label: "reply" }),
        link("request", "harness", "guardrail", { label: "request" }),
        link("judge", "guardrail", "approver", { label: "asks first" }),
        link("wait", "guardrail", "prompts", { dashed: true, label: "rarely" }),
        link("show", "prompts", "you", { label: "to you" }),
        link("pass", "guardrail", "orders", {
          highlight: true,
          label: "allowed",
        }),
        link("result", "orders", "harness", { label: "result" }),
        packet("bad", "pass", { label: "missed", tone: "red" }),
        flow(
          hop("ask"),
          hop("call"),
          hop("reply", "request"),
          hop("request"),
          hop("judge"),
          hop("pass"),
          hop("result"),
          hop("call", "again"),
          hop("reply", "answer")
        )
      ),
    },
    {
      body: [
        {
          at: "you",
          text: `A question is a control only when the screen makes the person judge. One team hid false alarms in the normal queue of its skilled reviewers. The reviewers upheld ${fact("m04.planted-flags-upheld")} of them.`,
        },
        "Then the team changed only the guidance text: the alarm is a hint, and you must find your own evidence before you agree. More reviewers rejected the false alarms.",
        {
          at: "job",
          text: "Also ask about the job, not each step. You approve one time: merge doubles and correct addresses in this list. The guardrail then allows those two kinds of action. A delete is not in the job, so it returns to you.",
        },
      ],
      callout:
        "Approve the job one time, and ask again only when the job changes. Make each question ask for judgment, not for a click.",
      chapter: "solution",
      id: "approve-the-job",
      label: "Approve the job, not the step",
      predict: {
        answer:
          "It decreased. The reviewers no longer took the alarm as a decision, and they searched for evidence. The fix was in the question.",
        options: ["It decreased", "It stayed the same", "It increased"],
        question:
          "Skilled reviewers upheld many false alarms from a model. The team changed only the guidance text: the alarm is a hint, find your own evidence. What happened to the share of false alarms that they upheld?",
        right: 0,
        wrong: [
          {
            at: 1,
            why: "Skill was not the problem. The screen showed the alarm as a decision, and the new text changed that.",
          },
          {
            at: 2,
            why: "The text told the reviewers to doubt the alarm. More doubt gives fewer false alarms that they uphold.",
          },
        ],
      },
      scene: scene(
        human("you", {
          at: [0, 1],
          highlight: true,
          note: "approved the job",
          tone: "green",
        }),
        queue("prompts", { at: [0, 2], label: "Prompts", level: 0.05 }),
        harness("harness", { at: [1, 1], label: "Harness" }),
        model("model", { at: [2, 1] }),
        guardrail("guardrail", {
          at: [1, 2],
          highlight: true,
          label: "Guardrail",
          note: "in the job?",
          tone: "green",
        }),
        tool("orders", { at: [2, 2], block: "table", label: "Order system" }),
        judge("approver", { at: [1, 3], label: "Judge" }),
        instructions("job", {
          at: [0, 3],
          block: "checklist",
          highlight: true,
          label: "The job that you approved",
          tone: "green",
        }),
        link("ask", "you", "harness", { label: "ask" }),
        link("call", "harness", "model", { label: "call" }),
        link("reply", "model", "harness", { label: "reply" }),
        link("request", "harness", "guardrail", { label: "request" }),
        link("judge", "guardrail", "approver", { label: "asks first" }),
        link("terms", "job", "guardrail", {
          highlight: true,
          label: "compares with",
        }),
        link("wait", "guardrail", "prompts", { dashed: true, label: "rarely" }),
        link("show", "prompts", "you", { label: "to you" }),
        link("pass", "guardrail", "orders", {
          dashed: true,
          label: "if in the job",
        }),
        packet("outside", "wait", { label: "delete: not in job" }),
        flow(
          hop("ask"),
          hop("call"),
          hop("reply", "request"),
          hop("request"),
          hop("terms"),
          hop("wait"),
          hop("show")
        )
      ),
    },
    {
      body: [
        "A question to a person before every action looks safe. But in the counts of one maker, people approve almost all prompts, and they stop fewer dangerous ones late in a session.",
        "A judge model reads every request and leaves you a few questions. A judge can be wrong, so it misses some requests.",
        "Approval, by a person or by a model, is one weak layer. The guardrails that refuse and the boundaries around the agent must hold when approval fails.",
      ],
      callout:
        "Next: a mail that the agent reads gives it orders, and three abilities together make that dangerous.",
      chapter: "recap",
      id: "recap",
      label: "What to keep",
      scene: scene(
        human("you", { at: [0, 1] }),
        queue("prompts", { at: [0, 2], label: "Prompts", level: 0.05 }),
        harness("harness", { at: [1, 1], label: "Harness" }),
        model("model", { at: [2, 1] }),
        guardrail("guardrail", { at: [1, 2], label: "Guardrail" }),
        tool("orders", { at: [2, 2], block: "table", label: "Order system" }),
        judge("approver", { at: [1, 3], label: "Judge" }),
        link("ask", "you", "harness", { label: "ask" }),
        link("call", "harness", "model", { label: "call" }),
        link("reply", "model", "harness", { label: "reply" }),
        link("request", "harness", "guardrail", { label: "request" }),
        link("judge", "guardrail", "approver", { label: "asks first" }),
        link("wait", "guardrail", "prompts", { dashed: true, label: "rarely" }),
        link("show", "prompts", "you", { label: "to you" }),
        link("pass", "guardrail", "orders", {
          dashed: true,
          label: "if allowed",
        }),
        flow(
          hop("ask"),
          hop("call"),
          hop("reply", "request"),
          hop("request"),
          hop("judge")
        )
      ),
    },
  ],
  subtitle:
    "Why a question to a person before every action protects less than it seems",
  title: "Approval fatigue",
  volatility: "fast",
});
