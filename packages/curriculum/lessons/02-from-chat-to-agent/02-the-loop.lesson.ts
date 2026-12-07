import { scene } from "@factories/scene/build";
import {
  agent,
  flow,
  harness,
  hop,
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
  minutes: 7,
  module: "02-from-chat-to-agent",
  recall: [
    {
      answer:
        "The loop. The harness runs the tool, adds the result and calls the model again, so the model chooses each next step from the last result.",
      options: [
        "A loop that calls it again after each tool result",
        "A tool for each step that the task can need",
        "A prompt that tells it to plan the full task",
        "A stronger model that makes fewer mistakes",
      ],
      question: "What makes a model with tools an agent?",
      right: 0,
      wrong: [
        {
          at: 3,
          why: "A stronger model still only writes text. A different part must call it again after each tool result.",
        },
        {
          at: 1,
          why: "With more tools the model can ask for more, but the work still stops after one tool result.",
        },
        {
          at: 2,
          why: "A plan in the prompt is text. Nothing calls the model again after a tool result.",
        },
      ],
    },
    {
      answer:
        "Only that the model says that it is done. The model chooses when to write plain text, and plain text ends the loop.",
      options: [
        "That the model says that it is done",
        "That a check found the work complete",
        "That the harness saw no steps left",
      ],
      question:
        "The loop of a plain agent ends, and you see a reply in plain text. What does the end of the loop tell you?",
      right: 0,
      wrong: [
        {
          at: 1,
          why: "A plain loop has no check. Plain text from the model ends it, and that proves nothing about the work.",
        },
        {
          at: 2,
          why: "The harness knows no list of steps. Without a limit, it ends the loop only when a reply asks for no tool.",
        },
      ],
    },
  ],
  reviewedAt: "2026-12-05",
  steps: [
    {
      body: [
        "You ask: book a room for the team meeting tomorrow. That needs more than one tool call.",
        "Someone must read the calendar, find a free hour, find a room that is free at that hour, and book it. Each step needs the result of the step before.",
      ],
      callout:
        "Real work is a chain of steps, and each step depends on the step before.",
      chapter: "setup",
      id: "more-than-one-step",
      label: "A task with more than one step",
      scene: scene(
        human("you", { at: [0, 1] }),
        harness("harness", { at: [1, 1], label: "Harness" }),
        model("model", { at: [3, 1] }),
        tool("calendar", { at: [1, 0], block: "calendar", label: "Calendar" }),
        tool("rooms", { at: [1, 2], block: "calendar", label: "Rooms" }),
        link("ask", "you", "harness", { label: "ask" }),
        link("call", "harness", "model", { label: "call" }),
        link("return", "model", "harness", { label: "reply" }),
        link("reply", "harness", "you", { label: "answer" }),
        packet("task", "ask", { label: "the task" })
      ),
    },
    {
      body: [
        {
          at: "model",
          text: "With the harness from the last lesson, the model asks for the calendar and gets the result. Then the model answers: you are free at ten. Shall I find a room?",
        },
        {
          at: "you",
          text: "You say yes. The model finds a room and asks again. You carry the work from step to step.",
        },
      ],
      callout: "If you must say continue after every step, you are the loop.",
      chapter: "problem",
      id: "it-stops-after-one-step",
      label: "It stops after one step",
      predict: {
        answer:
          "The work stops with an answer to you. Nothing calls the model again, so you must tell it to continue.",
        options: [
          "The harness runs the other tools in order",
          "The model answers you, and the work stops",
          "The model guesses a room and calls it booked",
        ],
        question:
          "The harness from the last lesson runs one tool and then calls the model one more time. What happens to this task after the first tool?",
        right: 1,
        wrong: [
          {
            at: 0,
            why: "That harness knows no list of steps. It runs one tool and calls the model one more time.",
          },
          {
            at: 2,
            why: "A guess is possible, but here the model reads a real result. It answers you and asks if it must continue.",
          },
        ],
      },
      scene: scene(
        human("you", { at: [0, 1], highlight: true, note: "continue" }),
        harness("harness", { at: [1, 1], label: "Harness" }),
        model("model", { at: [3, 1] }),
        tool("calendar", { at: [1, 0], block: "calendar", label: "Calendar" }),
        tool("rooms", { at: [1, 2], block: "calendar", label: "Rooms" }),
        link("ask", "you", "harness", { highlight: true, label: "ask" }),
        link("call", "harness", "model", { label: "call" }),
        link("return", "model", "harness", { label: "reply" }),
        link("run", "harness", "calendar", { label: "runs" }),
        link("result", "calendar", "harness", { label: "result" }),
        link("reply", "harness", "you", { label: "answer" }),
        packet("question", "reply", { label: "find a room?" }),
        flow(
          hop("ask"),
          hop("call", "call"),
          hop("return", "request"),
          hop("run", "read"),
          hop("result"),
          hop("call", "result"),
          hop("return", "question"),
          hop("reply")
        )
      ),
    },
    {
      body: [
        {
          at: "harness",
          text: "Give the harness one rule. If the reply is a request for a tool, run the tool, add the result, and call the model again.",
        },
        "If the reply is plain text, stop and show the text to the person. The harness repeats this rule and does not ask you. The turning plate on the harness shows this loop.",
      ],
      callout:
        "Call, run the tool, add the result, call again. That is the loop.",
      chapter: "technique",
      id: "call-again",
      label: "Call again",
      predict: {
        answer:
          "The harness. After each tool result it calls the model again, until a reply asks for no tool.",
        options: [
          "The harness, until a reply asks for no tool",
          "The model, until it sees a booked room",
          "The harness, for a fixed number of calls",
        ],
        partly: [
          {
            at: 2,
            why: "The harness is the right part, and a limit on calls is useful later. But a fixed number fits no task: it stops too early or it calls too often.",
          },
        ],
        question:
          "You say continue after each step. Which part can do that for you, and when does it stop?",
        right: 0,
        wrong: [
          {
            at: 1,
            why: "The model cannot call itself. It only writes text, and a different part must make each call.",
          },
        ],
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        harness("harness", {
          at: [1, 1],
          highlight: true,
          label: "Harness",
        }),
        model("model", { at: [3, 1] }),
        tool("calendar", { at: [1, 0], block: "calendar", label: "Calendar" }),
        tool("rooms", { at: [1, 2], block: "calendar", label: "Rooms" }),
        link("ask", "you", "harness", { label: "ask" }),
        link("call", "harness", "model", { highlight: true, label: "again" }),
        link("return", "model", "harness", { label: "reply" }),
        link("run", "harness", "calendar", { label: "runs" }),
        link("result", "calendar", "harness", { label: "result" }),
        link("reply", "harness", "you", { label: "answer" }),
        packet("turn", "call", { label: "result" }),
        flow(
          hop("ask"),
          hop("call", "call"),
          hop("return", "request"),
          hop("run", "read"),
          hop("result"),
          hop("call", "again"),
          hop("return", "answer"),
          hop("reply")
        )
      ),
    },
    {
      body: [
        {
          at: "harness",
          text: "Now the task runs to the end. The model asks for the calendar, then for free rooms, then to book one room. The harness runs each request.",
        },
        {
          at: "model",
          text: "The last reply is plain text: the room is booked for ten. The loop ends and you see the answer.",
        },
        "A model can also ask for more than one tool in one reply, when no tool needs the result of another. Here each step needs the step before, so each tool needs its own call.",
      ],
      callout:
        "You asked once. The model chose each next step from the last result.",
      chapter: "solution",
      id: "it-runs-to-the-end",
      label: "It runs to the end",
      lever: {
        goal: {
          found:
            "Here each tool needs the result of the tool before, so each tool needs its own model call. One more call writes the plain answer that ends the loop.",
          reading: 7,
        },
        follow: { note: "{{value}} tools", part: "harness" },
        kind: "dial",
        min: 1,
        outcome: "Model calls",
        prompt: "The task needs {{value}} tools in a row.",
        readings: [2, 3, 4, 5, 6, 7],
        scenes: [
          {
            from: 1,
            put: [
              model("model", { at: [3, 1], note: "few calls" }),
              flow(
                hop("ask"),
                hop("call", "call"),
                hop("return", "request"),
                hop("run", "read"),
                hop("result"),
                hop("call", "again"),
                hop("return", "answer"),
                hop("reply")
              ),
            ],
            take: ["book", "found"],
          },
          {
            from: 2,
            put: [
              model("model", { at: [3, 1], note: "more calls" }),
              flow(
                hop("ask"),
                hop("call", "call"),
                hop("return", "request"),
                hop("run", "read"),
                hop("result"),
                hop("call", "again"),
                hop("return", "request"),
                hop("book", "find"),
                hop("found"),
                hop("call", "again"),
                hop("return", "answer"),
                hop("reply")
              ),
            ],
          },
          {
            from: 3,
            put: [
              model("model", { at: [3, 1], note: "more calls" }),
              flow(
                hop("ask"),
                hop("call", "call"),
                hop("return", "request"),
                hop("run", "read"),
                hop("result"),
                hop("call", "again"),
                hop("return", "request"),
                hop("book", "find"),
                hop("found"),
                hop("call", "again"),
                hop("return", "request"),
                hop("book", "book"),
                hop("found"),
                hop("call", "again"),
                hop("return", "answer"),
                hop("reply")
              ),
            ],
          },
          {
            from: 4,
            put: [
              model("model", {
                at: [3, 1],
                note: "many calls",
                tone: "amber",
              }),
              link("call", "harness", "model", {
                highlight: true,
                label: "again",
              }),
              packet("turn", "call", { label: "again", tone: "amber" }),
              flow(
                hop("ask"),
                hop("call", "call"),
                hop("return", "request"),
                hop("run", "read"),
                hop("result"),
                hop("call", "again"),
                hop("return", "request"),
                hop("book", "find"),
                hop("found"),
                hop("call", "again"),
                hop("return", "request"),
                hop("book", "book"),
                hop("found"),
                hop("call", "again"),
                hop("return", "request"),
                hop("run", "add"),
                hop("result"),
                hop("call", "again"),
                hop("return", "answer"),
                hop("reply")
              ),
            ],
          },
          {
            from: 5,
            put: [
              model("model", {
                at: [3, 1],
                note: "many calls",
                tone: "amber",
              }),
              link("call", "harness", "model", {
                highlight: true,
                label: "again",
              }),
              packet("turn", "call", { label: "again", tone: "amber" }),
              flow(
                hop("ask"),
                hop("call", "call"),
                hop("return", "request"),
                hop("run", "read"),
                hop("result"),
                hop("call", "again"),
                hop("return", "request"),
                hop("book", "find"),
                hop("found"),
                hop("call", "again"),
                hop("return", "request"),
                hop("book", "book"),
                hop("found"),
                hop("call", "again"),
                hop("return", "request"),
                hop("run", "add"),
                hop("result"),
                hop("call", "again"),
                hop("return", "request"),
                hop("run", "invite"),
                hop("result"),
                hop("call", "again"),
                hop("return", "answer"),
                hop("reply")
              ),
            ],
          },
          {
            from: 6,
            put: [
              model("model", {
                at: [3, 1],
                note: "many calls",
                tone: "amber",
              }),
              link("call", "harness", "model", {
                highlight: true,
                label: "again",
              }),
              packet("turn", "call", { label: "again", tone: "amber" }),
              flow(
                hop("ask"),
                hop("call", "call"),
                hop("return", "request"),
                hop("run", "read"),
                hop("result"),
                hop("call", "again"),
                hop("return", "request"),
                hop("book", "find"),
                hop("found"),
                hop("call", "again"),
                hop("return", "request"),
                hop("book", "book"),
                hop("found"),
                hop("call", "again"),
                hop("return", "request"),
                hop("run", "add"),
                hop("result"),
                hop("call", "again"),
                hop("return", "request"),
                hop("run", "invite"),
                hop("result"),
                hop("call", "again"),
                hop("return", "request"),
                hop("book", "confirm"),
                hop("found"),
                hop("call", "again"),
                hop("return", "answer"),
                hop("reply")
              ),
            ],
          },
        ],
        start: 3,
        task: "Make the task as long as you can. Then make it as short as you can. Compare the model calls with the tools each time.",
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        harness("harness", { at: [1, 1], label: "Harness" }),
        model("model", { at: [3, 1], note: "booked" }),
        tool("calendar", { at: [1, 0], block: "calendar", label: "Calendar" }),
        tool("rooms", {
          at: [1, 2],
          block: "calendar",
          highlight: true,
          label: "Rooms",
        }),
        link("ask", "you", "harness", { label: "ask" }),
        link("call", "harness", "model", { label: "again" }),
        link("return", "model", "harness", { label: "reply" }),
        link("run", "harness", "calendar", { label: "runs" }),
        link("result", "calendar", "harness", { label: "result" }),
        link("book", "harness", "rooms", { highlight: true, label: "runs" }),
        link("found", "rooms", "harness", { label: "result" }),
        link("reply", "harness", "you", { label: "answer" }),
        packet("answer", "reply", { label: "booked", tone: "green" }),
        flow(
          hop("ask"),
          hop("call", "call"),
          hop("return", "request"),
          hop("run", "read"),
          hop("result"),
          hop("call", "again"),
          hop("return", "request"),
          hop("book", "find"),
          hop("found"),
          hop("call", "again"),
          hop("return", "request"),
          hop("book", "book"),
          hop("found"),
          hop("call", "again"),
          hop("return", "answer"),
          hop("reply")
        )
      ),
    },
    {
      body: [
        "This is an agent: a model and a harness. The harness gives the model tools and a loop. Tools alone do not make an agent. The loop does. Nobody wrote the order of the steps before the work started.",
        {
          at: "model",
          text: "The model decides the next step. It reads a prompt, and a context that the harness builds for each call.",
        },
        {
          at: "harness",
          text: "The harness does that step. It has a switch on each reply: a request runs a tool, and plain text ends the loop. That switch is the exit of the loop.",
        },
      ],
      callout:
        "Around the model, an agent is a prompt, a context that the harness builds, a switch on each reply and a loop with an exit. You design each part.",
      chapter: "insight",
      id: "this-is-an-agent",
      label: "This is an agent",
      lever: {
        goal: {
          found:
            "Without the loop the work stops after each tool, and you must say continue. The loop makes a model with tools an agent.",
          reading: "a chat app that stops after each step",
        },
        kind: "switches",
        otherwise: "a program with no model",
        outcome: "You have",
        prompt: "The system has",
        rules: [
          { on: [0, 1, 2], reading: "an agent" },
          {
            off: [0],
            reading: "a program with no model",
            scene: {
              put: [
                harness("harness", {
                  at: [1, 1],
                  highlight: true,
                  label: "Harness",
                  note: "no one decides",
                  tone: "red",
                }),
                flow(hop("ask")),
              ],
            },
          },
          {
            off: [1],
            on: [2],
            reading: "a chat app that stops after each step",
            scene: {
              put: [
                human("you", {
                  at: [0, 1],
                  highlight: true,
                  note: "continue",
                  tone: "red",
                }),
                flow(
                  hop("ask"),
                  hop("call", "call"),
                  hop("return", "request"),
                  hop("run", "read"),
                  hop("result"),
                  hop("call", "result"),
                  hop("return", "question"),
                  hop("reply")
                ),
              ],
            },
          },
          {
            off: [2],
            reading: "a model that only writes text",
            scene: {
              put: [
                model("model", { at: [3, 1], note: "only writes" }),
                flow(hop("ask"), hop("call"), hop("return"), hop("reply")),
              ],
            },
          },
        ],
        switches: [
          { label: "A model", on: true, without: { take: ["model"] } },
          { label: "A loop", on: true },
          {
            label: "Tools",
            on: true,
            without: { take: ["calendar", "rooms"] },
          },
        ],
        task: "Remove one part at a time. Find what remains when only the loop is off.",
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        harness("harness", {
          at: [1, 1],
          highlight: true,
          label: "Harness",
        }),
        model("model", { at: [3, 1], highlight: true }),
        tool("calendar", {
          at: [1, 0],
          block: "calendar",
          highlight: true,
          label: "Calendar",
        }),
        tool("rooms", {
          at: [1, 2],
          block: "calendar",
          highlight: true,
          label: "Rooms",
        }),
        link("ask", "you", "harness", { label: "ask" }),
        link("call", "harness", "model", { label: "again" }),
        link("return", "model", "harness", { label: "reply" }),
        link("run", "harness", "calendar", { label: "runs" }),
        link("result", "calendar", "harness", { label: "result" }),
        link("book", "harness", "rooms", { label: "runs" }),
        link("found", "rooms", "harness", { label: "result" }),
        link("reply", "harness", "you", { label: "answer" }),
        flow(
          hop("ask"),
          hop("call", "call"),
          hop("return", "request"),
          hop("run", "read"),
          hop("result"),
          hop("call", "again"),
          hop("return", "request"),
          hop("book", "find"),
          hop("found"),
          hop("call", "again"),
          hop("return", "request"),
          hop("book", "book"),
          hop("found"),
          hop("call", "again"),
          hop("return", "answer"),
          hop("reply")
        )
      ),
    },
    {
      body: [
        "From now on, the course draws an agent as one block. The block is the harness, smaller, with the model on its loop. The toolbox on the lid holds its tools.",
        {
          at: "agent",
          text: "The context, the tools and the guardrails are still in the harness. When a lesson must show them, it opens the block again.",
        },
        "One harness program can run many agents. Each agent has its own task, its own instructions and its own context.",
      ],
      callout:
        "An agent is a model and a harness. The model decides each step. The harness loops, runs the tools and keeps the context.",
      chapter: "insight",
      id: "one-block-for-an-agent",
      label: "One block for an agent",
      scene: scene(
        human("you", { at: [0, 1] }),
        agent("agent", {
          at: [2, 1],
          highlight: true,
          label: "Agent",
          note: "harness and model",
        }),
        tool("calendar", { at: [1, 0], block: "calendar", label: "Calendar" }),
        tool("rooms", { at: [1, 2], block: "calendar", label: "Rooms" }),
        link("ask", "you", "agent", { label: "ask" }),
        link("run", "agent", "calendar", { label: "runs" }),
        link("result", "calendar", "agent", { label: "result" }),
        link("book", "agent", "rooms", { label: "runs" }),
        link("found", "rooms", "agent", { label: "result" }),
        link("reply", "agent", "you", { label: "answer" }),
        flow(
          hop("ask"),
          hop("run", "read"),
          hop("result"),
          hop("book", "find"),
          hop("found"),
          hop("book", "book"),
          hop("found"),
          hop("reply")
        )
      ),
    },
    {
      body: [
        {
          at: "harness",
          text: "Every turn sends everything again, plus the new result. The context grows with each step, and the cost grows too.",
        },
        {
          at: "model",
          text: "The loop ends when the model stops its requests. The model can stop too early and call half the work done. It can also never stop. Thus a limit on turns is part of the design of the loop. It is not an extra.",
        },
      ],
      callout:
        "In a plain loop, the model decides when the loop ends. That is the weak point of the loop.",
      chapter: "trade-off",
      id: "no-brake",
      label: "The loop has no brake",
      lever: {
        kind: "cut",
        bars: [
          1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20,
          21, 22, 23, 24, 25, 26, 27, 28, 29, 30,
        ],
        label: "Context sent, turn by turn",
        outcome:
          "The loop stops after turn {{value}}. Turns that never run: {{rest}}. You pay for {{share}} of the context of the full run.",
        follow: { note: "{{value}} turns", part: "harness" },
        prompt: "Give the harness a limit of {{value}} turns.",
        scenes: [
          {
            from: 1,
            put: [
              harness("harness", {
                at: [1, 1],
                highlight: true,
                label: "Harness",
              }),
              model("model", { at: [3, 1], note: "stopped", tone: "amber" }),
              packet("turn", "call", { label: "less", tone: "green" }),
            ],
          },
          {
            from: 12,
            put: [
              harness("harness", {
                at: [1, 1],
                highlight: true,
                label: "Harness",
              }),
              packet("turn", "call", { label: "more", tone: "amber" }),
            ],
          },
          {
            from: 24,
            put: [packet("turn", "call", { label: "all of it", tone: "red" })],
          },
        ],
        start: 20,
        task: "Make the limit lower. Find the limit at which you pay for about half of the context. Count the turns that it cuts.",
        unit: "Turn",
      },
      predict: {
        answer:
          "Each turn costs more than the turn before. Every turn sends everything again, plus the new result.",
        options: [
          "The same: each turn is one call and one result",
          "More: each turn sends all earlier results again",
          "Less: the model already read the earlier turns",
        ],
        question:
          "A long loop adds one tool result to the context on each turn. How does the cost of a late turn compare with the cost of an early turn?",
        right: 1,
        wrong: [
          {
            at: 0,
            why: "Each turn is one call, but the calls are not the same size. The context of each call is larger than the last.",
          },
          {
            at: 2,
            why: "The model keeps nothing between calls. Each call must send the earlier turns again.",
          },
        ],
      },
      scene: scene(
        human("you", { at: [0, 1], note: "waits" }),
        harness("harness", {
          at: [1, 1],
          highlight: true,
          label: "Harness",
          note: "context nearly full",
          tone: "red",
        }),
        model("model", { at: [3, 1], note: "one more" }),
        tool("calendar", { at: [1, 0], block: "calendar", label: "Calendar" }),
        tool("rooms", { at: [1, 2], block: "calendar", label: "Rooms" }),
        link("ask", "you", "harness", { label: "ask" }),
        link("call", "harness", "model", { highlight: true, label: "again" }),
        link("return", "model", "harness", { label: "reply" }),
        link("run", "harness", "calendar", { label: "runs" }),
        link("result", "calendar", "harness", { label: "result" }),
        link("book", "harness", "rooms", { label: "runs" }),
        link("found", "rooms", "harness", { label: "result" }),
        link("reply", "harness", "you", { label: "answer" }),
        packet("turn", "call", { label: "all of it", tone: "red" }),
        flow(
          hop("ask"),
          hop("call", "call"),
          hop("return", "request"),
          hop("run", "read"),
          hop("result"),
          hop("call", "all of it"),
          hop("return", "request"),
          hop("book", "find"),
          hop("found"),
          hop("call", "all of it"),
          hop("return", "one more")
        )
      ),
    },
    {
      body: [
        "An agent is a model and a harness. The harness gives the model tools and a loop: it calls the model again after every tool result.",
        "The model chooses each step. Thus an agent can do work that nobody wrote as a script.",
        "Each turn costs more than the turn before, and the model decides when to stop. Both need a limit from outside.",
      ],
      callout: "Next: who decides that the work is done.",
      chapter: "recap",
      id: "recap",
      label: "What to keep",
      scene: scene(
        human("you", { at: [0, 1] }),
        harness("harness", { at: [1, 1], label: "Harness" }),
        model("model", { at: [3, 1] }),
        tool("calendar", { at: [1, 0], block: "calendar", label: "Calendar" }),
        tool("rooms", { at: [1, 2], block: "calendar", label: "Rooms" }),
        link("ask", "you", "harness", { label: "ask" }),
        link("call", "harness", "model", { label: "again" }),
        link("return", "model", "harness", { label: "reply" }),
        link("run", "harness", "calendar", { label: "runs" }),
        link("result", "calendar", "harness", { label: "result" }),
        link("book", "harness", "rooms", { label: "runs" }),
        link("found", "rooms", "harness", { label: "result" }),
        link("reply", "harness", "you", { label: "answer" }),
        flow(
          hop("ask"),
          hop("call", "call"),
          hop("return", "request"),
          hop("run", "read"),
          hop("result"),
          hop("call", "again"),
          hop("return", "request"),
          hop("book", "find"),
          hop("found"),
          hop("call", "again"),
          hop("return", "request"),
          hop("book", "book"),
          hop("found"),
          hop("call", "again"),
          hop("return", "answer"),
          hop("reply")
        )
      ),
    },
  ],
  subtitle: "What makes a model with tools an agent",
  title: "The loop",
  volatility: "evergreen",
});
