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
        "The model was trained on text from the past. It has never seen your calendar, and it can do one thing: write text.",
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
        tool("calendar", { at: [1, 0], label: "Calendar" }),
        link("ask", "you", "app", { label: "ask" }),
        link("call", "app", "model", { label: "call" }),
        packet("message", "call", { label: "tomorrow?" })
      ),
    },
    {
      body: [
        "So the model does what it can. It writes a reply that sounds right: a meeting in the morning, lunch with a colleague.",
        "None of it is true. The model did not lie on purpose. It wrote likely text, because writing is all it can do.",
      ],
      callout:
        "Ask a model for something it cannot see and you may get a confident guess.",
      changed: ["The model answers without the calendar"],
      chapter: "problem",
      id: "a-confident-guess",
      label: "A confident guess",
      metrics: { calls: 1, ran: 0, true: "no" },
      scene: scene(
        human("you", { at: [0, 1] }),
        app("app", { at: [1, 1], label: "Chat app" }),
        model("model", { at: [3, 1], highlight: true, note: "guesses" }),
        tool("calendar", { at: [1, 0], label: "Calendar" }),
        link("ask", "you", "app", { label: "ask" }),
        link("call", "app", "model", { label: "call" }),
        packet("message", "call", { at: 0.3, label: "made up", tone: "red" })
      ),
    },
    {
      body: [
        "Text can be a request. The app tells the model in the call: there is a calendar tool, and this is how you ask for it.",
        "Now the model can reply with a request in place of an answer: look up tomorrow in the calendar. It is still only text.",
      ],
      callout:
        "A tool call is the model writing down what it wants done. Nothing has happened yet.",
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
        tool("calendar", { at: [1, 0], label: "Calendar" }),
        link("ask", "you", "app", { label: "ask" }),
        link("call", "app", "model", { highlight: true, label: "call" }),
        packet("message", "call", { at: 0.3, label: "look up" })
      ),
    },
    {
      body: [
        "The app reads the reply. It sees a request, so it opens the calendar itself and reads tomorrow.",
        "An app that does this has a name: a harness. The harness is the program around the model that runs what the model asks for.",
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
          "The app around the model. It reads the request and does the looking up itself.",
        question:
          "The model can only write a request. Who could do the looking up?",
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        app("app", { at: [1, 1], highlight: true, label: "Harness" }),
        model("model", { at: [3, 1] }),
        tool("calendar", { at: [1, 0], highlight: true, label: "Calendar" }),
        link("ask", "you", "app", { label: "ask" }),
        link("call", "app", "model", { label: "call" }),
        link("run", "app", "calendar", { highlight: true, label: "runs" })
      ),
    },
    {
      body: [
        "The harness now calls the model again. This call holds your question, the request and what the calendar returned.",
        "The model reads the result and writes the answer. This time it is your real day.",
      ],
      callout:
        "The model never touched the calendar. It read what the harness brought back.",
      changed: [
        "A second call, with the result in it",
        "The answer comes from the calendar",
      ],
      chapter: "solution",
      id: "the-result-goes-back",
      label: "The result goes back in",
      metrics: { calls: 2, ran: 1, true: "yes" },
      scene: scene(
        human("you", { at: [0, 1] }),
        app("app", { at: [1, 1], label: "Harness" }),
        model("model", { at: [3, 1], highlight: true, note: "reads it" }),
        tool("calendar", { at: [1, 0], label: "Calendar" }),
        link("ask", "you", "app", { label: "ask" }),
        link("call", "app", "model", { label: "call" }),
        link("run", "app", "calendar", { label: "runs" }),
        packet("message", "call", { label: "result", tone: "green" })
      ),
    },
    {
      body: [
        "Tools are not free. Every call must describe every tool, so each tool takes room in the input.",
        "A tool that reads is safe to try. A tool that sends mail or pays a bill changes something outside. The harness runs it, so the harness can also refuse.",
      ],
      callout:
        "Reading tools return facts. Acting tools change the world. Treat them differently.",
      changed: [
        "A second tool that sends mail",
        "The harness decides whether to run it",
      ],
      chapter: "trade-off",
      id: "tools-that-act",
      label: "Tools that act",
      metrics: { calls: 2, ran: 1, true: "yes" },
      scene: scene(
        human("you", { at: [0, 1] }),
        app("app", { at: [1, 1], label: "Harness" }),
        model("model", { at: [3, 1] }),
        tool("calendar", { at: [1, 0], label: "Calendar" }),
        tool("mail", {
          at: [1, 2],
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
        "A model only writes text. A tool call is text that asks for something to be done.",
        "The harness is the program around the model. It runs the tool and puts the result in the next call.",
        "Because the harness runs every tool, it is the place where rules can hold. A later lesson builds on that.",
      ],
      callout: "Next: what happens when one request is not enough.",
      changed: [],
      chapter: "recap",
      id: "recap",
      label: "What to keep",
      metrics: { calls: 2, ran: 1, true: "yes" },
      scene: scene(
        human("you", { at: [0, 1] }),
        app("app", { at: [1, 1], label: "Harness" }),
        model("model", { at: [3, 1] }),
        tool("calendar", { at: [1, 0], label: "Calendar" }),
        tool("mail", { at: [1, 2], label: "Mail", tone: "red" }),
        link("ask", "you", "app", { label: "ask" }),
        link("call", "app", "model", { label: "call" }),
        link("run", "app", "calendar", { label: "runs" }),
        link("send", "app", "mail", { dashed: true, label: "runs?" })
      ),
    },
  ],
  subtitle: "How a model that only writes text gets things done",
  title: "The model asks, the harness acts",
  volatility: "evergreen",
});
