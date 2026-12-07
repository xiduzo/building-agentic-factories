import { scene } from "@factories/scene/build";
import {
  flow,
  guardrail,
  harness,
  hop,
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
  minutes: 8,
  module: "04-the-harness",
  recall: [
    {
      answer:
        "A guardrail in the harness. The model decides what to ask for, and the harness decides what happens.",
      options: [
        "The same rule again, at the top of the instruction file",
        "A guardrail in the harness, before the mail tool runs",
        "A stronger model that obeys its instructions better",
      ],
      question:
        "The instruction file says: never send mail to customers. The agent sends one anyway. Which change makes the rule hold each time?",
      right: 1,
      wrong: [
        {
          at: 0,
          why: "The place of a rule in the file does not change what it is: advice that the model can skip.",
        },
        {
          at: 2,
          why: "A stronger model obeys more often, and that is not every time. It still decides for itself.",
        },
      ],
    },
    {
      answer:
        "A guardrail sees only the tool that it stands before. Put a guardrail before each route to the thing that you protect.",
      options: [
        "The model learned to go around the guardrail on purpose",
        "A guardrail holds only when the model agrees to obey it",
        "A guardrail covers only the routes that it stands before",
      ],
      question:
        "A guardrail blocks the mail tool. The agent still sends a message to a customer through a different tool. What does this show?",
      right: 2,
      wrong: [
        {
          at: 0,
          why: "The model needs no plan for this. A different route was open, and the model used it.",
        },
        {
          at: 1,
          why: "A guardrail does not need the model to agree. It held for the mail tool, where it stands.",
        },
      ],
    },
  ],
  reviewedAt: "2026-12-04",
  steps: [
    {
      body: [
        {
          at: "harness",
          text: "You know the harness: the program that runs the model in a loop and runs each tool that the model asks for. Until now, it applied no rule of its own. This module gives it rules.",
        },
        "Your agent answers customer questions. It can read the order system, and it can send mail.",
        {
          at: "file",
          text: "One line in your instruction file is the most important to you: do not mail a customer before I read the draft.",
        },
      ],
      callout:
        "The rule is in the instruction file. The model read it. The harness only loaded it.",
      chapter: "setup",
      id: "a-rule-you-care-about",
      label: "A rule that is important to you",
      scene: scene(
        human("you", { at: [0, 1] }),
        harness("harness", { at: [1, 1], label: "Harness" }),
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
        link("reply", "model", "harness", { label: "reply" }),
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
          text: "The harness runs each tool that the model asks for. The mail leaves before you see it.",
        },
      ],
      callout:
        "The model read the rule and asked anyway. The harness did not know about the rule.",
      predict: {
        answer:
          "The harness runs the mail tool. Only the model read the rule, and the harness runs each tool that the model asks for.",
        options: [
          "It runs the mail tool, as it does for each request",
          "It finds the rule in the instruction file and stops",
          "It asks you, because the file says to ask first",
        ],
        question:
          "Late in a long task, a customer writes that the matter is urgent. The model asks for the mail tool. What does the harness do?",
        right: 0,
        wrong: [
          {
            at: 1,
            why: "The harness loaded the file for the model. It applies no rule from that file.",
          },
          {
            at: 2,
            why: "The words ask first are advice to the model. The harness has no rule that makes it ask.",
          },
        ],
      },
      chapter: "problem",
      id: "it-sends-anyway",
      label: "It sends anyway",
      scene: scene(
        human("you", { at: [0, 1], note: "not asked" }),
        harness("harness", { at: [1, 1], label: "Harness" }),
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
        link("reply", "model", "harness", { label: "reply" }),
        link("send", "harness", "mail", { highlight: true, label: "runs" }),
        packet("out", "send", { label: "sent", tone: "red" }),
        flow(
          hop("ask"),
          hop("load"),
          hop("call"),
          hop("reply", "request"),
          hop("send")
        )
      ),
    },
    {
      body: [
        {
          at: "file",
          text: "There are two kinds of instruction. The model reads the first kind: the prompt, the instruction file, a skill. This is advice. The model obeys it most of the time, and it stops nothing.",
        },
        {
          at: "harness",
          text: "The harness applies the second kind. The harness is a program. It does the same thing every time, and the words of the model do not change that.",
        },
      ],
      callout:
        "The model decides what to ask for. The harness decides what happens.",
      chapter: "insight",
      id: "two-kinds-of-instruction",
      label: "Two kinds of instruction",
      scene: scene(
        human("you", { at: [0, 1] }),
        harness("harness", {
          at: [1, 1],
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
        link("reply", "model", "harness", { label: "reply" }),
        link("send", "harness", "mail", { highlight: true, label: "runs" }),
        flow(hop("ask"), hop("call"), hop("reply", "request"), hop("send"))
      ),
    },
    {
      body: [
        {
          at: "guardrail",
          text: "Put the rule where it can hold: in the harness, between the request and the tool. This rule is a guardrail.",
        },
        "The harness applies a guardrail to each request before the tool runs. It has three answers: allow the request, ask a person, or refuse the request.",
        "Elsewhere, guardrail can also mean a filter on the input or the output. In this course, a guardrail acts before an action. Code that tests the work after the agent makes it is a check. Later lessons show checks.",
      ],
      callout:
        "A guardrail is a rule that the harness applies before an action. The action runs, waits for a person, or stops.",
      chapter: "technique",
      id: "a-check-before-the-tool",
      label: "A rule before the tool",
      predict: {
        answer:
          "The harness. It runs every tool, so it can apply a rule to every request first. The words of the model cannot change a program.",
        options: [
          "The instruction file, with the rule in stronger words",
          "The model, with a reminder of the rule in each task",
          "The harness, with a rule that it applies to each request",
          "The mail tool, with a rule that it applies to each mail",
        ],
        partly: [
          {
            at: 3,
            why: "A rule inside the tool holds every time, and the model cannot talk it away. But you do not own most tools, and each new tool needs the rule again. The harness runs every tool.",
          },
        ],
        question:
          "The model can ignore a rule that it read. Which part of the system can make the rule hold every time?",
        right: 2,
        wrong: [
          {
            at: 0,
            why: "Stronger words are still advice. The model can ignore them, as it ignored the first rule.",
          },
          {
            at: 1,
            why: "A reminder is one more text that the model reads. The model still decides what to ask for.",
          },
        ],
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        harness("harness", { at: [1, 1], label: "Harness" }),
        instructions("file", { at: [1, 0], label: "Instruction file" }),
        model("model", { at: [2, 1] }),
        guardrail("guardrail", {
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
        link("reply", "model", "harness", { label: "reply" }),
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
          text: "You change a line and approve the draft. Then the harness sends the mail.",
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
            scene: {
              put: [
                guardrail("guardrail", {
                  at: [1, 2],
                  highlight: true,
                  label: "Guardrail",
                  note: "asks you",
                }),
              ],
            },
            spot: ["guardrail", "you"],
          },
          {
            label: "Send an urgent mail",
            reading: "waits for you",
            scene: {
              put: [
                guardrail("guardrail", {
                  at: [1, 2],
                  highlight: true,
                  label: "Guardrail",
                  note: "still asks",
                }),
                model("model", { at: [2, 1], note: "urgent" }),
                packet("draft", "request", {
                  label: "urgent draft",
                  tone: "red",
                }),
              ],
            },
            spot: ["guardrail", "you"],
          },
          {
            label: "Read the order system",
            reading: "runs immediately",
            scene: {
              put: [
                human("you", { at: [0, 1] }),
                guardrail("guardrail", {
                  at: [1, 2],
                  label: "Guardrail",
                  note: "allows",
                  tone: "green",
                }),
                link("ask", "you", "harness", {
                  dashed: true,
                  label: "approve",
                }),
                packet("draft", "request", { label: "read", tone: "green" }),
              ],
            },
            spot: ["harness"],
          },
        ],
        outcome: "The request",
        prompt: "The model asks to",
        task: "Pick each request. Find the request that does not wait for you.",
      },
      chapter: "solution",
      id: "it-asks-first",
      label: "It asks first",
      scene: scene(
        human("you", { at: [0, 1], highlight: true, note: "approve?" }),
        harness("harness", { at: [1, 1], label: "Harness" }),
        instructions("file", { at: [1, 0], label: "Instruction file" }),
        model("model", { at: [2, 1], note: "send it" }),
        guardrail("guardrail", {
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
        link("reply", "model", "harness", { label: "reply" }),
        link("request", "harness", "guardrail", { label: "request" }),
        link("pass", "guardrail", "mail", {
          dashed: true,
          label: "if allowed",
        }),
        packet("draft", "request", { label: "draft" }),
        flow(
          hop("ask", "ask"),
          hop("load"),
          hop("call"),
          hop("reply", "request"),
          hop("request"),
          hop("ask", "approve")
        )
      ),
    },
    {
      body: [
        {
          at: "guardrail",
          text: "A guardrail has a price. If it refuses too much, it stops honest work too. Refuse every mail, and the agent cannot answer one customer.",
        },
        {
          at: "form",
          text: "A guardrail also covers only the routes that you know. The agent can reach a customer by a different route, such as the contact form of a web shop. This guardrail does not see that route.",
        },
        "A guardrail that asks you has a price of its own. The next lesson shows it.",
      ],
      callout:
        "Put a guardrail before every route to the thing that you protect, and refuse only what must never happen.",
      lever: {
        goal: {
          found:
            "A guardrail sees only the tool that it stands before. Every other route to a customer needs its own rule, or the agent must not have that route.",
          reading: "the guardrail stands before it",
        },
        kind: "choice",
        options: [
          {
            label: "A web form",
            reading: "no guardrail sees it",
            scene: {
              put: [
                guardrail("guardrail", {
                  at: [1, 2],
                  label: "Guardrail",
                  note: "sees nothing",
                }),
              ],
            },
            spot: ["form"],
          },
          {
            label: "A reply in a chat",
            reading: "no guardrail sees it",
            scene: {
              put: [
                tool("form", {
                  at: [0, 2],
                  block: "page",
                  label: "Web form",
                }),
                tool("chat", {
                  at: [2, 0],
                  block: "console",
                  highlight: true,
                  label: "Chat",
                  note: "not checked",
                  tone: "red",
                }),
                link("chat-route", "harness", "chat", {
                  highlight: true,
                  label: "runs",
                }),
                packet("around", "chat-route", { label: "reply", tone: "red" }),
                flow(
                  hop("ask"),
                  hop("load"),
                  hop("call"),
                  hop("reply", "request"),
                  hop("chat-route")
                ),
              ],
            },
          },
          {
            label: "The mail tool",
            reading: "the guardrail stands before it",
            scene: {
              put: [
                tool("form", {
                  at: [0, 2],
                  block: "page",
                  label: "Web form",
                }),
                guardrail("guardrail", {
                  at: [1, 2],
                  highlight: true,
                  label: "Guardrail",
                  note: "checks it",
                  tone: "green",
                }),
                link("other", "harness", "form", {
                  dashed: true,
                  label: "runs",
                }),
                packet("around", "request", { label: "reply", tone: "green" }),
                flow(
                  hop("ask"),
                  hop("load"),
                  hop("call"),
                  hop("reply", "request"),
                  hop("request")
                ),
              ],
            },
            spot: ["guardrail", "mail"],
          },
        ],
        outcome: "This route",
        prompt: "The agent reaches a customer through",
        task: "Pick each route. Find the route that the guardrail stands before.",
      },
      predict: {
        answer:
          "No answer leaves. A guardrail that refuses too much stops honest work too.",
        options: [
          "The agent writes each answer, and no answer leaves",
          "The agent asks you to send each answer for it",
          "The agent answers them through a different tool",
        ],
        partly: [
          {
            at: 2,
            why: "This can happen: a guardrail covers only the routes that it stands before. But you cannot rely on it, and you do not want it. Most questions get no answer.",
          },
        ],
        question:
          "To be safe, you set the guardrail to refuse every mail. What happens to the questions of your customers?",
        right: 0,
        wrong: [
          {
            at: 1,
            why: "A guardrail that refuses does not ask. It stops the request, and you see nothing.",
          },
        ],
      },
      chapter: "trade-off",
      id: "the-price-of-asking",
      label: "The price of a guardrail",
      scene: scene(
        human("you", { at: [0, 1] }),
        harness("harness", { at: [1, 1], label: "Harness" }),
        instructions("file", { at: [1, 0], label: "Instruction file" }),
        model("model", { at: [2, 1] }),
        guardrail("guardrail", {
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
        tool("form", {
          at: [0, 2],
          block: "page",
          highlight: true,
          label: "Web form",
          note: "not checked",
          tone: "red",
        }),
        link("ask", "you", "harness", { label: "ask" }),
        link("load", "file", "harness", { label: "loads" }),
        link("call", "harness", "model", { label: "call" }),
        link("reply", "model", "harness", { label: "reply" }),
        link("request", "harness", "guardrail", { label: "request" }),
        link("pass", "guardrail", "mail", {
          dashed: true,
          label: "if allowed",
        }),
        link("other", "harness", "form", { highlight: true, label: "runs" }),
        packet("around", "other", { label: "reply", tone: "red" }),
        flow(
          hop("ask"),
          hop("load"),
          hop("call"),
          hop("reply", "request"),
          hop("other")
        )
      ),
    },
    {
      body: [
        "An instruction that the model reads is advice: it changes the odds, and it stops nothing. The harness enforces a rule that it applies itself.",
        "A guardrail is a rule that the harness applies before an action. It allows the request, asks a person, or refuses. Put there the few rules that are costly to break.",
        "Keep advice for style and for rules that are cheap to break. A guardrail that refuses too much stops honest work, and it sees only the routes that you know.",
      ],
      callout:
        "Next: a guardrail that asks about everything, and why you no longer read the questions.",
      chapter: "recap",
      id: "recap",
      label: "What to keep",
      scene: scene(
        human("you", { at: [0, 1] }),
        harness("harness", { at: [1, 1], label: "Harness" }),
        instructions("file", { at: [1, 0], label: "Instruction file" }),
        model("model", { at: [2, 1] }),
        guardrail("guardrail", { at: [1, 2], label: "Guardrail" }),
        tool("mail", {
          at: [2, 2],
          block: "envelope",
          label: "Mail",
          tone: "red",
        }),
        link("ask", "you", "harness", { label: "ask" }),
        link("load", "file", "harness", { label: "loads" }),
        link("call", "harness", "model", { label: "call" }),
        link("reply", "model", "harness", { label: "reply" }),
        link("request", "harness", "guardrail", { label: "request" }),
        link("pass", "guardrail", "mail", { dashed: true, label: "if allowed" })
      ),
    },
  ],
  subtitle:
    "The harness gets rules of its own, and applies them before an action",
  title: "Guardrails: the model decides, the harness enforces",
  volatility: "evergreen",
});
