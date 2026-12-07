import { scene } from "@factories/scene/build";
import {
  app,
  contextWindow,
  flow,
  harness,
  hop,
  human,
  link,
  model,
  packet,
  repository,
  tool,
} from "@factories/scene/kit";
import { defineLesson } from "../../src/define-lesson.ts";

export default defineLesson({
  difficulty: "beginner",
  id: "the-model-asks-the-harness-acts",
  minutes: 8,
  module: "02-from-chat-to-agent",
  recall: [
    {
      answer:
        "The harness. The model wrote a request, and a request is text. The harness read it, ran the tool and returned the result.",
      options: [
        "The model, in the reply that names the room",
        "The harness, when it ran a request of the model",
        "The room tool, which the model started directly",
      ],
      question:
        "An agent books a meeting room for you. Which part sent the booking to the room system?",
      right: 1,
      wrong: [
        {
          at: 0,
          why: "The reply of the model is only text. Text that names a room books nothing.",
        },
        {
          at: 2,
          why: "The model cannot start a tool. It writes a request, and a different part runs it.",
        },
      ],
    },
    {
      answer:
        "A confident answer that can be a guess. The model writes likely text, and it does not always say that it guesses.",
      options: [
        "A statement that it cannot see the report",
        "A confident answer that can be a guess",
        "A true summary from what the model learned",
      ],
      partly: [
        {
          at: 0,
          why: "Many models say this, and it is the honest reply. But a model does not say it every time, so you cannot rely on it.",
        },
      ],
      question:
        "You ask a model with no tools what a named report said last week. What can you expect?",
      right: 1,
      wrong: [
        {
          at: 2,
          why: "A report of last week is not in the text that the model learned from. The model cannot open it either.",
        },
      ],
    },
  ],
  reviewedAt: "2026-12-04",
  steps: [
    {
      body: [
        "You ask the chat app: what is in my calendar tomorrow? The answer is in your calendar, not in the model.",
        {
          at: "model",
          text: "The model learned from text from the past. It never saw your calendar. It can do one thing: write text.",
        },
        "Some models also read images or sound, and some make them. This course uses text. The rule is the same for all of them: the model produces output, and it does not act.",
      ],
      callout: "A model writes text. It does not open, search or send.",
      chapter: "setup",
      id: "a-question-about-tomorrow",
      label: "A question about tomorrow",
      scene: scene(
        human("you", { at: [0, 1] }),
        app("chat", { at: [1, 1], label: "Chat app" }),
        repository("history", {
          at: [1, 2],
          block: "ledger",
          label: "History",
        }),
        contextWindow("input", { at: [2, 1], label: "Context", level: 0.04 }),
        model("model", { at: [3, 1] }),
        tool("calendar", { at: [1, 0], block: "calendar", label: "Calendar" }),
        link("ask", "you", "chat", { label: "ask" }),
        link("again", "history", "chat", { label: "sent again" }),
        link("call", "chat", "input", { label: "call" }),
        link("read", "input", "model", { label: "reads" }),
        link("write", "model", "input", { label: "writes" }),
        link("reply", "input", "chat", { label: "reply" }),
        link("save", "chat", "history", { label: "save" }),
        packet("message", "call", { label: "tomorrow?" })
      ),
    },
    {
      body: [
        {
          at: "model",
          text: "The model does what it can. Here it writes a reply that sounds right: a meeting in the morning, lunch with a colleague.",
        },
        "No part of the reply is true. Many models say that they cannot see your calendar, but not every time. The model did not lie on purpose. A guess is likely text too.",
      ],
      callout:
        "Ask a model for something it cannot see, and you can get a confident guess.",
      chapter: "problem",
      id: "a-confident-guess",
      label: "A confident guess",
      predict: {
        answer:
          "It can write a reply that sounds right. A model writes likely text, and a guess is likely text too.",
        options: [
          "A refusal each time: it cannot see the calendar",
          "A list of meetings that sounds right but is invented",
          "Your real meetings, which the chat app adds for it",
        ],
        partly: [
          {
            at: 0,
            why: "Many models say this, and it is the honest reply. But a model does not say it every time, so you cannot rely on it.",
          },
        ],
        question:
          "The model cannot see your calendar, and it can only write text. What can it reply to your question?",
        right: 1,
        wrong: [
          {
            at: 2,
            why: "This chat app has no tool for the calendar. No part of the system reads it.",
          },
        ],
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        app("chat", { at: [1, 1], label: "Chat app" }),
        repository("history", {
          at: [1, 2],
          block: "ledger",
          label: "History",
        }),
        contextWindow("input", { at: [2, 1], label: "Context", level: 0.04 }),
        model("model", { at: [3, 1], highlight: true, note: "guesses" }),
        tool("calendar", { at: [1, 0], block: "calendar", label: "Calendar" }),
        link("ask", "you", "chat", { label: "ask" }),
        link("again", "history", "chat", { label: "sent again" }),
        link("call", "chat", "input", { label: "call" }),
        link("read", "input", "model", { label: "reads" }),
        link("write", "model", "input", { label: "writes" }),
        link("reply", "input", "chat", { label: "reply" }),
        link("save", "chat", "history", { label: "save" }),
        packet("message", "write", { label: "invented", tone: "red" })
      ),
    },
    {
      body: [
        {
          at: "chat",
          text: "Text can be a request. The app tells the model in the call: there is a calendar tool, and this is how you ask for it.",
        },
        {
          at: "model",
          text: "Now the model can reply with a request in place of an answer: read tomorrow in the calendar. The reply is still only text.",
        },
      ],
      callout:
        "In a tool call, the model writes the action that it asks for. Nothing happens yet.",
      chapter: "insight",
      id: "text-can-be-a-request",
      label: "Text can be a request",
      scene: scene(
        human("you", { at: [0, 1] }),
        app("chat", { at: [1, 1], label: "Chat app" }),
        repository("history", {
          at: [1, 2],
          block: "ledger",
          label: "History",
        }),
        contextWindow("input", { at: [2, 1], label: "Context", level: 0.04 }),
        model("model", { at: [3, 1], note: "asks" }),
        tool("calendar", {
          note: "described",
          at: [1, 0],
          block: "calendar",
          label: "Calendar",
        }),
        link("ask", "you", "chat", { label: "ask" }),
        link("again", "history", "chat", { label: "sent again" }),
        link("call", "chat", "input", { highlight: true, label: "call" }),
        link("read", "input", "model", { label: "reads" }),
        link("write", "model", "input", { label: "writes" }),
        link("reply", "input", "chat", { label: "reply" }),
        link("save", "chat", "history", { label: "save" }),
        packet("message", "write", { label: "read calendar" })
      ),
    },
    {
      body: [
        {
          at: "calendar",
          text: "The app reads the reply and sees a request. Thus the app opens the calendar and reads tomorrow.",
        },
        {
          at: "app",
          text: "A program that does this is a harness. It keeps the history, it builds the context of each call and it runs the tools that the model asks for. From here, the figure shows those parts as one block: the harness.",
        },
      ],
      callout: "The model asks. The harness acts.",
      chapter: "technique",
      id: "the-harness-acts",
      label: "The harness acts",
      predict: {
        answer:
          "The app around the model. The app reads the reply and sees a request, and then the app reads the calendar.",
        options: [
          "The model, now that the call describes the tool",
          "The app, which reads the reply and sees a request",
          "The calendar, which gets the reply from the model",
        ],
        question:
          "The model can only write a request. Which part can read the calendar for the model?",
        right: 1,
        wrong: [
          {
            at: 0,
            why: "The description tells the model only how to ask. The model still only writes text.",
          },
          {
            at: 2,
            why: "The reply of the model goes to the app and to no other part. The calendar never sees it.",
          },
        ],
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        harness("app", {
          at: [1, 1],
          highlight: true,
          label: "Harness",
        }),
        model("model", { at: [3, 1] }),
        tool("calendar", {
          at: [1, 0],
          block: "calendar",
          highlight: true,
          label: "Calendar",
        }),
        link("ask", "you", "app", { label: "ask" }),
        link("call", "app", "model", { label: "call" }),
        link("reply", "model", "app", { label: "reply" }),
        link("run", "app", "calendar", { highlight: true, label: "runs" })
      ),
    },
    {
      body: [
        {
          at: "calendar",
          text: "The calendar answers the harness with the result: your meetings of tomorrow.",
        },
        {
          at: "app",
          text: "The result is now in the harness. The model has not seen it yet, because the model sees only what a call holds.",
        },
      ],
      callout: "A result in the harness is not yet in the model.",
      chapter: "technique",
      id: "the-calendar-answers",
      label: "The calendar answers",
      scene: scene(
        human("you", { at: [0, 1] }),
        harness("app", {
          at: [1, 1],
          label: "Harness",
          note: "has the result",
        }),
        model("model", { at: [3, 1] }),
        tool("calendar", {
          at: [1, 0],
          block: "calendar",
          highlight: true,
          label: "Calendar",
          note: "answers",
        }),
        link("ask", "you", "app", { label: "ask" }),
        link("call", "app", "model", { label: "call" }),
        link("reply", "model", "app", { label: "reply" }),
        link("run", "app", "calendar", { label: "runs" }),
        link("result", "calendar", "app", { highlight: true, label: "result" }),
        packet("message", "result", { label: "result", tone: "green" })
      ),
    },
    {
      body: [
        {
          at: "app",
          text: "The harness now calls the model again. This call holds your question, the request and the result from the calendar.",
        },
        {
          at: "model",
          text: "The model reads the result and writes the answer. This time the answer is your real day.",
        },
      ],
      callout:
        "The model did not touch the calendar. It read the result that the harness returned.",
      chapter: "solution",
      id: "the-result-goes-back",
      label: "The result returns to the model",
      lever: {
        goal: {
          found:
            "You need all three. The call describes the tool, the harness runs the request, and the harness returns the result to the model.",
          reading: "your real day",
        },
        kind: "switches",
        otherwise: "a confident guess",
        outcome: "You get",
        prompt: "In this system",
        rules: [
          { on: [0, 1, 2], reading: "your real day" },
          {
            off: [2],
            on: [0, 1],
            reading: "a result that the model does not see",
            scene: {
              put: [
                flow(
                  hop("ask"),
                  hop("call"),
                  hop("reply", "request"),
                  hop("run"),
                  hop("result")
                ),
                model("model", {
                  at: [3, 1],
                  note: "does not see",
                  tone: "red",
                }),
                packet("message", "result", {
                  at: 0.8,
                  label: "result",
                  tone: "amber",
                }),
              ],
            },
          },
          {
            off: [1],
            on: [0],
            reading: "a request that nobody runs",
            scene: {
              put: [
                flow(hop("ask"), hop("call"), hop("reply")),
                model("model", { at: [3, 1], note: "asks" }),
                tool("calendar", {
                  at: [1, 0],
                  block: "calendar",
                  label: "Calendar",
                  note: "not opened",
                }),
                packet("message", "reply", {
                  at: 0.3,
                  label: "read calendar",
                  tone: "amber",
                }),
              ],
              take: ["run", "result"],
            },
          },
          {
            off: [0],
            reading: "a confident guess",
            scene: {
              put: [
                flow(hop("ask"), hop("call"), hop("reply")),
                model("model", { at: [3, 1], note: "guesses", tone: "red" }),
                tool("calendar", {
                  at: [1, 0],
                  block: "calendar",
                  label: "Calendar",
                  note: "unknown",
                }),
                packet("message", "reply", {
                  at: 0.3,
                  label: "invented",
                  tone: "red",
                }),
              ],
              take: ["run", "result"],
            },
          },
        ],
        switches: [
          { label: "Call describes the tool", on: false },
          { label: "Harness runs requests", on: false },
          { label: "Result returns", on: false },
        ],
        task: "Set the switches. Find the parts that you need before the answer comes from your calendar.",
      },
      predict: {
        answer:
          "The harness sends a new call. That call holds your question, the request and the result.",
        options: [
          "The model fetches it from the harness when it is ready",
          "The harness sends a new call that holds the result",
          "The harness adds it to the call that the model has open",
        ],
        question:
          "The result is in the harness. How does the model get the result?",
        right: 1,
        wrong: [
          {
            at: 0,
            why: "The model cannot fetch. It only writes text when a call comes in.",
          },
          {
            at: 2,
            why: "A call ends when the model has written its reply. No call stays open for the result.",
          },
        ],
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        harness("app", { at: [1, 1], label: "Harness" }),
        model("model", { at: [3, 1], highlight: true, note: "reads it" }),
        tool("calendar", { at: [1, 0], block: "calendar", label: "Calendar" }),
        link("ask", "you", "app", { label: "ask" }),
        link("call", "app", "model", { highlight: true, label: "call" }),
        link("reply", "model", "app", { label: "reply" }),
        link("run", "app", "calendar", { label: "runs" }),
        link("result", "calendar", "app", { label: "result" }),
        packet("message", "call", { label: "result", tone: "green" }),
        flow(
          hop("ask"),
          hop("call", "call"),
          hop("reply", "request"),
          hop("run"),
          hop("result"),
          hop("call", "result"),
          hop("reply", "answer")
        )
      ),
    },
    {
      body: [
        "Tools are not free. Each call must describe each tool, so each tool uses room in the context.",
        {
          at: "mail",
          text: "Tools are not all the same. A tool that sends mail or pays a bill changes something outside. The harness runs the tool, so the harness can also refuse.",
        },
        "Here the tools are built into the harness. Later lessons show how a harness gets tools from other systems, and what those tools can reach with your rights.",
      ],
      callout:
        "Tools that read return data. Tools that act change the world. Use different rules for them.",
      chapter: "trade-off",
      id: "tools-that-act",
      label: "Tools that act",
      lever: {
        goal: {
          found:
            "A tool that reads returns data and changes nothing outside. A tool that acts changes something outside, so the harness needs a rule for it.",
          reading: "nothing outside changes",
        },
        kind: "choice",
        options: [
          {
            label: "Send a mail",
            reading: "something outside changes",
            scene: {
              put: [
                tool("mail", {
                  at: [1, 2],
                  block: "envelope",
                  highlight: true,
                  label: "Mail",
                  note: "sent",
                  tone: "red",
                }),
                link("run", "app", "calendar", { dashed: true, label: "runs" }),
                link("send", "app", "mail", { highlight: true, label: "runs" }),
                packet("request", "reply", { label: "send mail" }),
                packet("sent", "send", { label: "mail", tone: "red" }),
                flow(hop("ask"), hop("call"), hop("reply"), hop("send")),
              ],
              take: ["result"],
            },
            spot: ["mail"],
          },
          {
            label: "Read the calendar",
            reading: "nothing outside changes",
            scene: {
              put: [
                tool("calendar", {
                  at: [1, 0],
                  block: "calendar",
                  highlight: true,
                  label: "Calendar",
                  note: "only reads",
                  tone: "green",
                }),
                tool("mail", {
                  at: [1, 2],
                  block: "envelope",
                  label: "Mail",
                  tone: "red",
                }),
                link("result", "calendar", "app", {
                  highlight: true,
                  label: "result",
                }),
                packet("data", "result", { label: "data", tone: "green" }),
              ],
            },
            spot: ["calendar"],
          },
        ],
        outcome: "If the harness runs it",
        prompt: "The model asks to",
        task: "Pick each request. Find the request that changes nothing outside.",
      },
      predict: {
        answer:
          "The harness. A request is only text until the harness runs it, so the harness can also refuse.",
        options: [
          "The model: it wrote the request to send",
          "The harness: it runs the request or refuses",
          "The mail tool: it sends what it receives",
        ],
        question:
          "The model writes a request to send a mail. Which part decides if the mail leaves?",
        right: 1,
        wrong: [
          {
            at: 0,
            why: "The model wrote the request, but a request is only text. It sends nothing.",
          },
          {
            at: 2,
            why: "The mail tool gets only the requests that the harness runs. It does not choose.",
          },
        ],
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        harness("app", { note: "decides", at: [1, 1], label: "Harness" }),
        model("model", { at: [3, 1] }),
        tool("calendar", { at: [1, 0], block: "calendar", label: "Calendar" }),
        tool("mail", {
          at: [1, 2],
          block: "envelope",
          highlight: true,
          label: "Mail",
          tone: "red",
        }),
        link("ask", "you", "app", { label: "ask" }),
        link("call", "app", "model", { label: "call" }),
        link("reply", "model", "app", { label: "reply" }),
        link("run", "app", "calendar", { label: "runs" }),
        link("result", "calendar", "app", { label: "result" }),
        link("send", "app", "mail", { dashed: true, label: "runs?" }),
        flow(
          hop("ask"),
          hop("call", "call"),
          hop("reply", "request"),
          hop("run"),
          hop("result"),
          hop("call", "result"),
          hop("reply", "answer")
        )
      ),
    },
    {
      body: [
        "A model only writes text. A tool call is text that asks for an action.",
        "A harness is the program that runs a model. It gives the model tools: it runs each request and puts the result in the next call.",
        "A model with tools is not yet an agent. The harness also needs a loop. The harness runs every tool, so it is the place where rules can hold.",
      ],
      callout: "Next: what happens when one request is not enough.",
      chapter: "recap",
      id: "recap",
      label: "What to keep",
      scene: scene(
        human("you", { at: [0, 1] }),
        harness("app", { at: [1, 1], label: "Harness" }),
        model("model", { at: [3, 1] }),
        tool("calendar", { at: [1, 0], block: "calendar", label: "Calendar" }),
        tool("mail", {
          at: [1, 2],
          block: "envelope",
          label: "Mail",
          tone: "red",
        }),
        link("ask", "you", "app", { label: "ask" }),
        link("call", "app", "model", { label: "call" }),
        link("reply", "model", "app", { label: "reply" }),
        link("run", "app", "calendar", { label: "runs" }),
        link("result", "calendar", "app", { label: "result" }),
        link("send", "app", "mail", { dashed: true, label: "runs?" }),
        flow(
          hop("ask"),
          hop("call", "call"),
          hop("reply", "request"),
          hop("run"),
          hop("result"),
          hop("call", "result"),
          hop("reply", "answer")
        )
      ),
    },
  ],
  subtitle: "How a model that only writes text does work",
  title: "The model asks, the harness acts",
  volatility: "evergreen",
});
