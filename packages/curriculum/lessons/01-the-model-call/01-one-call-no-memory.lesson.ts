import { scene } from "@factories/scene/build";
import {
  app,
  contextWindow,
  human,
  link,
  model,
  packet,
  repository,
} from "@factories/scene/kit";
import { defineLesson } from "../../src/define-lesson.ts";

export default defineLesson({
  difficulty: "beginner",
  id: "one-call-no-memory",
  metrics: [
    { id: "sent", label: "Messages in this call" },
    { id: "input", label: "Input size", unit: "tokens" },
    { id: "name", label: "Knows your name" },
  ],
  minutes: 6,
  module: "01-the-model-call",
  reviewedAt: "2026-12-04",
  steps: [
    {
      body: [
        "You type a question into a chat app. The app passes it to a language model, and the model writes a reply.",
        "This lesson follows that round trip and asks one thing: what does the model know when it answers?",
      ],
      callout:
        "The app and the model are two separate things. Keep them apart in your head.",
      changed: [],
      chapter: "setup",
      id: "round-trip",
      label: "A question and an answer",
      metrics: { input: 12, name: "—", sent: 1 },
      scene: scene(
        human("you", { at: [0, 1] }),
        app("app", { at: [1, 1], label: "Chat app" }),
        model("model", { at: [3, 1] }),
        link("ask", "you", "app", { label: "ask" }),
        link("call", "app", "model", { label: "call" }),
        packet("message", "call", { label: "question" })
      ),
    },
    {
      body: [
        "A call is a list of messages going in and one message coming out. The model reads the whole list, writes its reply, and the call is over.",
        "Everything the model knows about your conversation is in that list.",
      ],
      callout: "If it is not in the call, the model has not seen it.",
      changed: ["The input of the call is drawn as its own part"],
      chapter: "setup",
      id: "what-the-model-sees",
      label: "What the model sees",
      metrics: { input: 12, name: "—", sent: 1 },
      scene: scene(
        human("you", { at: [0, 1] }),
        app("app", { at: [1, 1], label: "Chat app" }),
        contextWindow("input", {
          at: [2, 1],
          highlight: true,
          label: "Input",
          level: 0.08,
        }),
        model("model", { at: [3, 1] }),
        link("ask", "you", "app", { label: "ask" }),
        link("call", "app", "input", { label: "call" }),
        link("read", "input", "model", { label: "reads" })
      ),
    },
    {
      body: [
        "You tell the model your name and it greets you. Then you ask: what is my name? The app sends only that new question.",
        "The model says it does not know. Nothing is broken. Your earlier message is not in this call.",
      ],
      callout: "The model did not forget. It was never told.",
      changed: [
        "A second call, with only the new question in it",
        "The model cannot answer",
      ],
      chapter: "problem",
      id: "it-forgets",
      label: "It does not know your name",
      metrics: { input: 9, name: "no", sent: 1 },
      scene: scene(
        human("you", { at: [0, 1] }),
        app("app", { at: [1, 1], label: "Chat app" }),
        contextWindow("input", { at: [2, 1], label: "Input", level: 0.06 }),
        model("model", { at: [3, 1], highlight: true, note: "no idea" }),
        link("ask", "you", "app", { label: "ask" }),
        link("call", "app", "input", { label: "call" }),
        link("read", "input", "model", { label: "reads" }),
        packet("message", "call", { label: "my name?", tone: "red" })
      ),
    },
    {
      body: [
        "A model call is a function: text in, text out. When the call ends, nothing about it stays behind in the model.",
        "The call that greeted you and the call that could not name you share nothing. Every call starts from zero.",
      ],
      callout: "This is what stateless means: every call stands alone.",
      changed: ["The call is over and the input is gone"],
      chapter: "insight",
      id: "the-model-keeps-nothing",
      label: "The model keeps nothing",
      metrics: { input: 0, name: "no", sent: 0 },
      scene: scene(
        human("you", { at: [0, 1] }),
        app("app", { at: [1, 1], label: "Chat app" }),
        contextWindow("input", {
          at: [2, 1],
          highlight: true,
          label: "Input",
          level: 0,
          note: "empty",
        }),
        model("model", { at: [3, 1] }),
        link("ask", "you", "app", { label: "ask" }),
        link("call", "app", "input", { dashed: true, label: "call" }),
        link("read", "input", "model", { dashed: true, label: "reads" })
      ),
    },
    {
      body: [
        "So the app keeps the conversation. Before each call it puts every earlier message in front of the new one and sends the whole list.",
        "The model reads it all from the top, as if for the first time.",
      ],
      callout: "Memory in a chat app is the app sending the history again.",
      changed: [
        "The app saves every message",
        "Each call carries the saved messages and the new one",
      ],
      chapter: "technique",
      id: "send-it-again",
      label: "Send the conversation again",
      metrics: { input: 34, name: "—", sent: 3 },
      predict: {
        answer:
          "The app has to send the earlier messages along with the new one. The model itself cannot be changed.",
        question:
          "The model keeps nothing between calls. What could the app do so that the model still knows your name?",
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        app("app", { at: [1, 1], label: "Chat app" }),
        repository("history", {
          at: [1, 0],
          highlight: true,
          label: "History",
        }),
        contextWindow("input", { at: [2, 1], label: "Input", level: 0.22 }),
        model("model", { at: [3, 1] }),
        link("ask", "you", "app", { label: "ask" }),
        link("save", "app", "history", { highlight: true, label: "save" }),
        link("call", "app", "input", { label: "call" }),
        link("read", "input", "model", { label: "reads" }),
        packet("message", "call", { label: "history + new" })
      ),
    },
    {
      body: [
        "Ask for your name again. This call carries your first message, the greeting and the new question.",
        "The model finds your name in the list and answers. It looks like memory. It is reading.",
      ],
      callout: "What feels like remembering is reading the same text again.",
      changed: ["The model answers with your name"],
      chapter: "solution",
      id: "now-it-knows",
      label: "Now it knows",
      metrics: { input: 34, name: "yes", sent: 3 },
      scene: scene(
        human("you", { at: [0, 1] }),
        app("app", { at: [1, 1], label: "Chat app" }),
        repository("history", { at: [1, 0], label: "History" }),
        contextWindow("input", { at: [2, 1], label: "Input", level: 0.22 }),
        model("model", { at: [3, 1], highlight: true, note: "knows" }),
        link("ask", "you", "app", { label: "ask" }),
        link("save", "app", "history", { label: "save" }),
        link("call", "app", "input", { label: "call" }),
        link("read", "input", "model", { highlight: true, label: "reads" })
      ),
    },
    {
      body: [
        "The fix has a price. Each new turn sends all earlier turns again, so the input grows with every message.",
        "You pay for the input on every call, and the window that holds it has an end. In a long chat the first message is sent again and again.",
      ],
      callout:
        "Cost and window use follow the length of the conversation, not the size of your question.",
      changed: [
        "Many turns later",
        "The input holds the whole conversation",
        "The window is nearly full",
      ],
      chapter: "trade-off",
      id: "everything-again",
      label: "Every turn reads everything again",
      metrics: { input: 2400, name: "yes", sent: 41 },
      scene: scene(
        human("you", { at: [0, 1] }),
        app("app", { at: [1, 1], label: "Chat app" }),
        repository("history", { at: [1, 0], label: "History" }),
        contextWindow("input", {
          at: [2, 1],
          highlight: true,
          label: "Input",
          level: 0.86,
          note: "nearly full",
          tone: "red",
        }),
        model("model", { at: [3, 1] }),
        link("ask", "you", "app", { label: "ask" }),
        link("save", "app", "history", { label: "save" }),
        link("call", "app", "input", { highlight: true, label: "call" }),
        link("read", "input", "model", { label: "reads" }),
        packet("message", "call", {
          label: "whole chat",
          tone: "red",
        })
      ),
    },
    {
      body: [
        "A model call is stateless. The model sees only what is in the call.",
        "Chat memory is the app sending the history again on every turn.",
        "That history costs input each time and fills the window. A long chat gets slower, dearer and less sharp.",
      ],
      callout: "Next: how a model that only writes text gets things done.",
      changed: [],
      chapter: "recap",
      id: "recap",
      label: "What to keep",
      metrics: { input: 2400, name: "yes", sent: 41 },
      scene: scene(
        human("you", { at: [0, 1] }),
        app("app", { at: [1, 1], label: "Chat app" }),
        repository("history", { at: [1, 0], label: "History" }),
        contextWindow("input", { at: [2, 1], label: "Input", level: 0.86 }),
        model("model", { at: [3, 1] }),
        link("ask", "you", "app", { label: "ask" }),
        link("save", "app", "history", { label: "save" }),
        link("call", "app", "input", { label: "call" }),
        link("read", "input", "model", { label: "reads" })
      ),
    },
  ],
  subtitle: "Why a chatbot only knows what the app sends it",
  title: "One call, no memory",
  volatility: "evergreen",
});
