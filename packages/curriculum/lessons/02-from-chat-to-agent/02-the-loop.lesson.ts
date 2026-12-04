import { scene } from "@factories/scene/build";
import {
  app,
  contextWindow,
  human,
  link,
  model,
  packet,
  tool,
} from "@factories/scene/kit";
import { defineLesson } from "../../src/define-lesson.ts";

export default defineLesson({
  difficulty: "beginner",
  id: "the-loop",
  metrics: [
    { id: "calls", label: "Model calls" },
    { id: "ran", label: "Tools run" },
    { id: "pushes", label: "Times you had to say go on" },
  ],
  minutes: 7,
  module: "02-from-chat-to-agent",
  reviewedAt: "2026-12-04",
  steps: [
    {
      body: [
        "You ask: book a room for the team meeting tomorrow. That is more than one look-up.",
        "Someone has to read the calendar, find a free hour, look for a room that is free then, and book it. Each step needs the result of the one before.",
      ],
      callout:
        "Real work is a chain of steps, and each step depends on the last.",
      changed: [],
      chapter: "setup",
      id: "more-than-one-step",
      label: "A task with more than one step",
      metrics: { calls: 0, pushes: 0, ran: 0 },
      scene: scene(
        human("you", { at: [0, 1] }),
        app("harness", { at: [1, 1], label: "Harness" }),
        contextWindow("input", { at: [2, 1], label: "Input", level: 0.05 }),
        model("model", { at: [3, 1] }),
        tool("calendar", { at: [1, 0], label: "Calendar" }),
        tool("rooms", { at: [1, 2], label: "Rooms" }),
        link("ask", "you", "harness", { label: "ask" }),
        link("call", "harness", "input", { label: "call" }),
        link("read", "input", "model", { label: "reads" }),
        packet("task", "ask", { label: "the task" })
      ),
    },
    {
      body: [
        "With the harness from the last lesson, the model asks for the calendar and gets it. Then it answers: you are free at ten. Shall I look for a room?",
        "You say yes. It finds a room and asks again. You are carrying the work from step to step.",
      ],
      callout: "If you must say go on after every step, you are the loop.",
      changed: ["One tool ran, then the work stopped", "You had to push"],
      chapter: "problem",
      id: "it-stops-after-one-step",
      label: "It stops after one step",
      metrics: { calls: 2, pushes: 1, ran: 1 },
      scene: scene(
        human("you", { at: [0, 1], highlight: true, note: "go on" }),
        app("harness", { at: [1, 1], label: "Harness" }),
        contextWindow("input", { at: [2, 1], label: "Input", level: 0.12 }),
        model("model", { at: [3, 1] }),
        tool("calendar", { at: [1, 0], label: "Calendar" }),
        tool("rooms", { at: [1, 2], label: "Rooms" }),
        link("ask", "you", "harness", { highlight: true, label: "ask" }),
        link("call", "harness", "input", { label: "call" }),
        link("read", "input", "model", { label: "reads" }),
        link("run", "harness", "calendar", { label: "runs" })
      ),
    },
    {
      body: [
        "Give the harness one rule. If the reply is a request for a tool, run the tool, add the result, and call the model again.",
        "If the reply is plain text, stop and show it to you. The harness repeats this without asking.",
      ],
      callout:
        "Call, run the tool, add the result, call again. That is the loop.",
      changed: ["The harness calls the model again by itself"],
      chapter: "technique",
      id: "call-again",
      label: "Call again",
      metrics: { calls: 2, pushes: 0, ran: 1 },
      predict: {
        answer:
          "The harness can do it: after each tool result it calls the model again, until the reply is no longer a request.",
        question:
          "You keep saying go on. What could take over that job, and how would it know when to stop?",
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        app("harness", { at: [1, 1], highlight: true, label: "Harness" }),
        contextWindow("input", { at: [2, 1], label: "Input", level: 0.12 }),
        model("model", { at: [3, 1] }),
        tool("calendar", { at: [1, 0], label: "Calendar" }),
        tool("rooms", { at: [1, 2], label: "Rooms" }),
        link("ask", "you", "harness", { label: "ask" }),
        link("call", "harness", "input", { highlight: true, label: "again" }),
        link("read", "input", "model", { label: "reads" }),
        link("run", "harness", "calendar", { label: "runs" }),
        packet("turn", "call", { label: "result" })
      ),
    },
    {
      body: [
        "Now the task runs through. The model asks for the calendar, then for free rooms, then to book one. The harness runs each request.",
        "The last reply is plain text: the room is booked for ten. The loop ends and you see the answer.",
      ],
      callout:
        "You asked once. The model chose each next step from the last result.",
      changed: ["Three tools ran in a row", "The loop ended on a plain answer"],
      chapter: "solution",
      id: "it-runs-to-the-end",
      label: "It runs to the end",
      metrics: { calls: 4, pushes: 0, ran: 3 },
      scene: scene(
        human("you", { at: [0, 1] }),
        app("harness", { at: [1, 1], label: "Harness" }),
        contextWindow("input", { at: [2, 1], label: "Input", level: 0.3 }),
        model("model", { at: [3, 1], note: "booked" }),
        tool("calendar", { at: [1, 0], label: "Calendar" }),
        tool("rooms", { at: [1, 2], highlight: true, label: "Rooms" }),
        link("ask", "you", "harness", { label: "ask" }),
        link("call", "harness", "input", { label: "again" }),
        link("read", "input", "model", { label: "reads" }),
        link("run", "harness", "calendar", { label: "runs" }),
        link("book", "harness", "rooms", { highlight: true, label: "runs" }),
        packet("answer", "ask", { label: "booked", tone: "green" })
      ),
    },
    {
      body: [
        "This is what people mean by an agent: a model, in a loop, with tools.",
        "The model decides the next step. The harness carries it out. Nobody wrote the order of the steps down in advance.",
      ],
      callout:
        "An agent is a model that uses tools in a loop until it says it is done.",
      changed: ["Nothing new in the drawing: this is an agent"],
      chapter: "insight",
      id: "this-is-an-agent",
      label: "This is an agent",
      metrics: { calls: 4, pushes: 0, ran: 3 },
      scene: scene(
        human("you", { at: [0, 1] }),
        app("harness", { at: [1, 1], highlight: true, label: "Harness" }),
        contextWindow("input", { at: [2, 1], label: "Input", level: 0.3 }),
        model("model", { at: [3, 1], highlight: true }),
        tool("calendar", { at: [1, 0], highlight: true, label: "Calendar" }),
        tool("rooms", { at: [1, 2], highlight: true, label: "Rooms" }),
        link("ask", "you", "harness", { label: "ask" }),
        link("call", "harness", "input", { label: "again" }),
        link("read", "input", "model", { label: "reads" }),
        link("run", "harness", "calendar", { label: "runs" }),
        link("book", "harness", "rooms", { label: "runs" })
      ),
    },
    {
      body: [
        "Every turn sends everything again, plus the new result. The input grows with each step, and so does the cost.",
        "The loop ends when the model stops asking. It may stop too early and call half the work done. It may also never stop. A harness needs a limit on turns.",
      ],
      callout:
        "The model decides when the loop ends. That is the weak spot of every agent.",
      changed: [
        "Many turns later",
        "The input is nearly full",
        "The model still asks for more",
      ],
      chapter: "trade-off",
      id: "no-brake",
      label: "The loop has no brake",
      metrics: { calls: 30, pushes: 0, ran: 29 },
      scene: scene(
        human("you", { at: [0, 1], note: "waiting" }),
        app("harness", { at: [1, 1], label: "Harness" }),
        contextWindow("input", {
          at: [2, 1],
          highlight: true,
          label: "Input",
          level: 0.9,
          note: "nearly full",
          tone: "red",
        }),
        model("model", { at: [3, 1], note: "one more" }),
        tool("calendar", { at: [1, 0], label: "Calendar" }),
        tool("rooms", { at: [1, 2], label: "Rooms" }),
        link("ask", "you", "harness", { label: "ask" }),
        link("call", "harness", "input", { highlight: true, label: "again" }),
        link("read", "input", "model", { label: "reads" }),
        link("run", "harness", "calendar", { label: "runs" }),
        link("book", "harness", "rooms", { label: "runs" }),
        packet("turn", "call", { label: "all of it", tone: "red" })
      ),
    },
    {
      body: [
        "An agent is a model, in a loop, with tools. The harness calls the model again after every tool result.",
        "The model chooses each step. That is why an agent can do work nobody scripted.",
        "Each turn costs more than the last, and the model decides when to stop. Both need a limit from outside.",
      ],
      callout: "Next: written instructions, and why an agent may ignore them.",
      changed: [],
      chapter: "recap",
      id: "recap",
      label: "What to keep",
      metrics: { calls: 30, pushes: 0, ran: 29 },
      scene: scene(
        human("you", { at: [0, 1] }),
        app("harness", { at: [1, 1], label: "Harness" }),
        contextWindow("input", { at: [2, 1], label: "Input", level: 0.9 }),
        model("model", { at: [3, 1] }),
        tool("calendar", { at: [1, 0], label: "Calendar" }),
        tool("rooms", { at: [1, 2], label: "Rooms" }),
        link("ask", "you", "harness", { label: "ask" }),
        link("call", "harness", "input", { label: "again" }),
        link("read", "input", "model", { label: "reads" }),
        link("run", "harness", "calendar", { label: "runs" }),
        link("book", "harness", "rooms", { label: "runs" })
      ),
    },
  ],
  subtitle: "What turns a chatbot with tools into an agent",
  title: "The loop",
  volatility: "evergreen",
});
