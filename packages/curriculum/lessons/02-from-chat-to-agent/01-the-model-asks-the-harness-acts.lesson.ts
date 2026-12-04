import { scene } from "@factories/scene/build";
import { app, human, link, model, packet, tool } from "@factories/scene/kit";
import { defineLesson } from "../../src/define-lesson.ts";

export default defineLesson({
  difficulty: "beginner",
  id: "the-model-asks-the-harness-acts",
  metrics: [
    { id: "calls", label: "Model calls" },
    { id: "ran", label: "Tools run" },
    { id: "true", label: "Answer is from your calendar" },
  ],
  minutes: 7,
  module: "02-from-chat-to-agent",
  reviewedAt: "2026-12-04",
  steps: [
    {
      body: [
        "You ask the chat app: what is in my calendar tomorrow? The answer is in your calendar, not in the model.",
        {
          at: "model",
          text: "The model learned from text from the past. It never saw your calendar. It can do one thing: write text.",
        },
      ],
      callout: "A model writes text. It does not open, look up or send.",
      changed: [],
      chapter: "setup",
      id: "a-question-about-tomorrow",
      label: "A question about tomorrow",
      metrics: { calls: 1, ran: 0, true: "—" },
      scene: scene(
        human("you", { at: [0, 1] }),
        app("app", { at: [1, 1], label: "Chat app" }),
        model("model", { at: [3, 1] }),
        tool("calendar", { at: [1, 0], block: "calendar", label: "Calendar" }),
        link("ask", "you", "app", { label: "ask" }),
        link("call", "app", "model", { label: "call" }),
        packet("message", "call", { label: "tomorrow?" })
      ),
    },
    {
      body: [
        {
          at: "model",
          text: "The model does what it can. It writes a reply that sounds right: a meeting in the morning, lunch with a colleague.",
        },
        "No part of the reply is true. The model did not lie on purpose. It wrote likely text, because it can only write.",
      ],
      callout:
        "Ask a model for something it cannot see, and you can get a confident guess.",
      changed: ["The model answers without the calendar"],
      chapter: "problem",
      id: "a-confident-guess",
      label: "A confident guess",
      metrics: { calls: 1, ran: 0, true: "no" },
      predict: {
        answer:
          "It writes a reply that sounds right. A model can only write likely text, and it does that here too.",
        options: [
          "It says that it cannot see the calendar",
          "It writes a reply that sounds right",
          "It opens the calendar and reads it",
        ],
        question:
          "The model cannot see your calendar, and it can only write text. What does it reply to your question?",
        right: 1,
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        app("app", { at: [1, 1], label: "Chat app" }),
        model("model", { at: [3, 1], highlight: true, note: "guesses" }),
        tool("calendar", { at: [1, 0], block: "calendar", label: "Calendar" }),
        link("ask", "you", "app", { label: "ask" }),
        link("call", "app", "model", { label: "call" }),
        packet("message", "call", { at: 0.3, label: "made up", tone: "red" })
      ),
    },
    {
      body: [
        {
          at: "app",
          text: "Text can be a request. The app tells the model in the call: there is a calendar tool, and this is how you ask for it.",
        },
        {
          at: "model",
          text: "Now the model can reply with a request in place of an answer: look up tomorrow in the calendar. The reply is still only text.",
        },
      ],
      callout:
        "In a tool call, the model writes the action that it wants. Nothing happens yet.",
      changed: [
        "The call describes the calendar tool",
        "The model replies with a request",
      ],
      chapter: "insight",
      id: "text-can-be-a-request",
      label: "Text can be a request",
      metrics: { calls: 1, ran: 0, true: "—" },
      scene: scene(
        human("you", { at: [0, 1] }),
        app("app", { at: [1, 1], label: "Chat app" }),
        model("model", { at: [3, 1], note: "asks" }),
        tool("calendar", { at: [1, 0], block: "calendar", label: "Calendar" }),
        link("ask", "you", "app", { label: "ask" }),
        link("call", "app", "model", { highlight: true, label: "call" }),
        packet("message", "call", { at: 0.3, label: "look up" })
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
          text: "An app that does this has a name: a harness. The harness is the program around the model. It runs what the model asks for.",
        },
      ],
      callout: "The model asks. The harness acts.",
      changed: [
        "The app is now a harness",
        "The harness runs the calendar tool",
      ],
      chapter: "technique",
      id: "the-harness-acts",
      label: "The harness acts",
      metrics: { calls: 1, ran: 1, true: "—" },
      predict: {
        answer:
          "The app around the model. The app reads the request, and then the app reads the calendar.",
        options: [
          "The model, in a second reply",
          "The app around the model",
          "The calendar",
        ],
        question:
          "The model can only write a request. Which part can read the calendar for the model?",
        right: 1,
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        app("app", {
          at: [1, 1],
          block: "rack",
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
        link("run", "app", "calendar", { highlight: true, label: "runs" })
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
      changed: [
        "A second call holds the result",
        "The answer comes from the calendar",
      ],
      chapter: "solution",
      id: "the-result-goes-back",
      label: "The result goes back in",
      lever: {
        goal: {
          found:
            "You need all three. The call describes the tool, the harness runs the request, and the result goes back to the model.",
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
          },
          { off: [1], on: [0], reading: "a request that nobody runs" },
        ],
        switches: [
          { label: "Call describes the tool", on: false },
          { label: "Harness runs requests", on: false },
          { label: "Result goes back", on: false },
        ],
        task: "Set the switches. Find the parts that you need before the answer comes from your calendar.",
      },
      metrics: { calls: 2, ran: 1, true: "yes" },
      scene: scene(
        human("you", { at: [0, 1] }),
        app("app", { at: [1, 1], block: "rack", label: "Harness" }),
        model("model", { at: [3, 1], highlight: true, note: "reads it" }),
        tool("calendar", { at: [1, 0], block: "calendar", label: "Calendar" }),
        link("ask", "you", "app", { label: "ask" }),
        link("call", "app", "model", { label: "call" }),
        link("run", "app", "calendar", { label: "runs" }),
        packet("message", "call", { label: "result", tone: "green" })
      ),
    },
    {
      body: [
        "Tools are not free. Each call must describe each tool, so each tool uses room in the context.",
        {
          at: "mail",
          text: "Tools are not all the same. A tool that sends mail or pays a bill changes something outside. The harness runs the tool, so the harness can also refuse.",
        },
      ],
      callout:
        "Tools that read return facts. Tools that act change the world. Use different rules for them.",
      changed: [
        "A second tool sends mail",
        "The harness decides whether to run it",
      ],
      chapter: "trade-off",
      id: "tools-that-act",
      label: "Tools that act",
      lever: {
        goal: {
          found:
            "A tool that reads returns facts and changes nothing, so it is safe to try. A tool that acts changes something outside.",
          reading: "nothing outside changes",
        },
        kind: "choice",
        options: [
          {
            label: "Send a mail",
            reading: "something outside changes",
            spot: ["mail"],
          },
          {
            label: "Read the calendar",
            reading: "nothing outside changes",
            spot: ["calendar"],
          },
          {
            label: "Pay a bill",
            reading: "something outside changes",
          },
        ],
        outcome: "If the harness runs it",
        prompt: "The model asks to",
        task: "Pick each request. Find the request that is safe to try.",
      },
      metrics: { calls: 2, ran: 1, true: "yes" },
      predict: {
        answer:
          "The harness. A request is only text until the harness runs it, so the harness can also refuse.",
        options: ["The model", "The harness", "The mail tool"],
        question:
          "The model writes a request to send a mail. Which part decides whether the mail goes out?",
        right: 1,
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        app("app", { at: [1, 1], block: "rack", label: "Harness" }),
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
        link("run", "app", "calendar", { label: "runs" }),
        link("send", "app", "mail", { dashed: true, label: "runs?" })
      ),
    },
    {
      body: [
        "A model only writes text. A tool call is text that asks for an action.",
        "The harness is the program around the model. It runs the tool and puts the result in the next call.",
        "The harness runs every tool, so it is the place where rules can hold. A later lesson continues from that.",
      ],
      callout: "Next: what happens when one request is not enough.",
      changed: [],
      chapter: "recap",
      id: "recap",
      label: "What to keep",
      metrics: { calls: 2, ran: 1, true: "yes" },
      scene: scene(
        human("you", { at: [0, 1] }),
        app("app", { at: [1, 1], block: "rack", label: "Harness" }),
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
        link("run", "app", "calendar", { label: "runs" }),
        link("send", "app", "mail", { dashed: true, label: "runs?" })
      ),
    },
  ],
  subtitle: "How a model that only writes text does work",
  title: "The model asks, the harness acts",
  volatility: "evergreen",
});
