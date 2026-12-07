import { scene } from "@factories/scene/build";
import {
  contextWindow,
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
  id: "tools-an-agent-cannot-misuse",
  minutes: 9,
  module: "02-from-chat-to-agent",
  recall: [
    {
      answer:
        "A small number of tools shaped like the tasks. Each tool is a choice that the model must make, and tools that sound alike invite the wrong choice.",
      options: [
        "Fewer tools, each shaped like a task of the agent",
        "Longer descriptions that say when to use each tool",
        "More tools, so that each does one small action",
      ],
      partly: [
        {
          at: 1,
          why: "A description that says when to use a tool helps. But the model still chooses from the same long list, and longer descriptions fill the context.",
        },
      ],
      question:
        "An agent often picks the wrong tool from a long list of tools that sound alike. What is the best first repair?",
      right: 0,
      wrong: [
        {
          at: 2,
          why: "More tools make the list longer, so the model has more ways to choose wrongly. It must also join the small steps.",
        },
      ],
    },
    {
      answer:
        "What was wrong and how to do it right. The agent reads the message as a tool result and can correct its next request.",
      options: [
        "The error code and the name of the tool",
        "What was wrong, and what to send next",
        "The full log of the call that failed",
      ],
      question:
        "A tool refuses a request from the agent. What must the error message hold?",
      right: 1,
      wrong: [
        {
          at: 0,
          why: "A code and a name say that something failed. They do not tell the agent what to change.",
        },
        {
          at: 2,
          why: "A full log fills the context and hides the line that matters. The agent needs a short instruction.",
        },
      ],
    },
  ],
  reviewedAt: "2026-12-05",
  steps: [
    {
      body: [
        "Your agent plans meetings. The calendar system has two dozen functions. You offered each function to the agent as a tool: list people, list events, create event, change event, delete event and many more.",
        {
          at: "input",
          text: "Every call describes all the tools, so the context is partly full before you ask a question. The drawing shows five tools.",
        },
      ],
      callout:
        "A tool is a choice that the model must make. Two dozen tools are two dozen ways to choose.",
      chapter: "setup",
      id: "every-function-becomes-a-tool",
      label: "Every function becomes a tool",
      scene: scene(
        human("you", { at: [0, 1] }),
        harness("harness", { at: [1, 1], label: "Harness" }),
        contextWindow("input", { at: [2, 1], label: "Context", level: 0.4 }),
        model("model", { at: [3, 1] }),
        tool("people", { at: [1, 0], block: "table", label: "List people" }),
        tool("events", { at: [0, 2], block: "calendar", label: "List events" }),
        tool("create", {
          at: [1, 2],
          block: "calendar",
          label: "Create event",
        }),
        tool("change", {
          at: [2, 2],
          block: "calendar",
          label: "Change event",
        }),
        tool("remove", {
          at: [3, 2],
          block: "calendar",
          label: "Delete event",
        }),
        link("ask", "you", "harness", { label: "ask" }),
        link("reply", "harness", "you", { label: "answer" }),
        link("call", "harness", "input", { label: "call" }),
        link("read", "input", "model", { label: "reads" }),
        link("write", "model", "input", { label: "writes" }),
        link("return", "input", "harness", { label: "reply" }),
        flow(
          hop("ask"),
          hop("call"),
          hop("read"),
          hop("write"),
          hop("return"),
          hop("reply")
        )
      ),
    },
    {
      body: [
        {
          at: "model",
          text: "You ask: move the team meeting to Thursday. The model must pick one tool out of two dozen, and some of them sound alike.",
        },
        {
          at: "create",
          text: "The model picks create event. Now there are two team meetings, one on the old day and one on Thursday. The harness did what the model asked. Nothing failed, so nobody saw the mistake.",
        },
      ],
      callout: "Many tools that sound alike invite the wrong choice.",
      chapter: "problem",
      id: "the-wrong-tool",
      label: "It picks the wrong tool",
      predict: {
        answer:
          "Two team meetings. Create event adds a meeting on Thursday, and the old meeting stays.",
        options: [
          "One team meeting, now on Thursday",
          "Two team meetings, on two days",
          "The old meeting, and an error message",
        ],
        question:
          "You ask the agent to move the team meeting to Thursday. The model picks the tool create event, and the harness runs it. What do you find in the calendar?",
        right: 1,
        wrong: [
          {
            at: 0,
            why: "Create event only adds a meeting. It does not remove the meeting on the old day.",
          },
          {
            at: 2,
            why: "The request was valid, so the calendar accepts it. Nothing fails, and nobody sees the mistake.",
          },
        ],
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        harness("harness", { at: [1, 1], label: "Harness" }),
        contextWindow("input", { at: [2, 1], label: "Context", level: 0.45 }),
        model("model", { at: [3, 1], note: "create?" }),
        tool("people", { at: [1, 0], block: "table", label: "List people" }),
        tool("events", { at: [0, 2], block: "calendar", label: "List events" }),
        tool("create", {
          at: [1, 2],
          block: "calendar",
          highlight: true,
          label: "Create event",
          note: "wrong tool",
          tone: "red",
        }),
        tool("change", {
          at: [2, 2],
          block: "calendar",
          label: "Change event",
        }),
        tool("remove", {
          at: [3, 2],
          block: "calendar",
          label: "Delete event",
        }),
        link("ask", "you", "harness", { label: "ask" }),
        link("reply", "harness", "you", { label: "answer" }),
        link("call", "harness", "input", { label: "call" }),
        link("read", "input", "model", { label: "reads" }),
        link("write", "model", "input", { label: "writes" }),
        link("return", "input", "harness", { label: "reply" }),
        link("runcreate", "harness", "create", {
          highlight: true,
          label: "runs",
        }),
        link("resultcreate", "create", "harness", { label: "result" }),
        packet("twice", "runcreate", { label: "a second one", tone: "red" }),
        flow(
          hop("ask"),
          hop("call", "call"),
          hop("read"),
          hop("write", "request"),
          hop("return", "request"),
          hop("runcreate"),
          hop("resultcreate", "created"),
          hop("call", "result"),
          hop("read"),
          hop("write", "answer"),
          hop("return", "answer"),
          hop("reply")
        )
      ),
    },
    {
      body: [
        {
          at: "change",
          text: "The next time the model picks change event. That tool wants the meeting as a long code and the day as an exact date.",
        },
        {
          at: "input",
          text: "List events returned thirty rows of codes. The model copies the wrong code and writes the day as next Thursday. The tool answers: error, invalid input. That tells the model nothing, so the model tries the same thing again.",
        },
      ],
      callout:
        "The model picks the wrong tool, or it gives the right tool wrong values. These are the two common failures of tool use.",
      chapter: "problem",
      id: "filled-in-wrong",
      label: "The right tool, with wrong values",
      scene: scene(
        human("you", { at: [0, 1] }),
        harness("harness", { at: [1, 1], label: "Harness" }),
        contextWindow("input", {
          at: [2, 1],
          label: "Context",
          level: 0.6,
          note: "rows of codes",
        }),
        model("model", { at: [3, 1], note: "tries again" }),
        tool("people", { at: [1, 0], block: "table", label: "List people" }),
        tool("events", { at: [0, 2], block: "calendar", label: "List events" }),
        tool("create", {
          at: [1, 2],
          block: "calendar",
          label: "Create event",
        }),
        tool("change", {
          at: [2, 2],
          block: "calendar",
          highlight: true,
          label: "Change event",
          note: "invalid input",
          tone: "red",
        }),
        tool("remove", {
          at: [3, 2],
          block: "calendar",
          label: "Delete event",
        }),
        link("ask", "you", "harness", { label: "ask" }),
        link("reply", "harness", "you", { label: "answer" }),
        link("call", "harness", "input", { label: "call" }),
        link("read", "input", "model", { label: "reads" }),
        link("write", "model", "input", { label: "writes" }),
        link("return", "input", "harness", { label: "reply" }),
        link("runchange", "harness", "change", {
          highlight: true,
          label: "runs",
        }),
        link("resultchange", "change", "harness", { label: "result" }),
        packet("result", "call", { label: "error", tone: "red" }),
        flow(
          hop("ask"),
          hop("call", "call"),
          hop("read"),
          hop("write", "request"),
          hop("return", "request"),
          hop("runchange"),
          hop("resultchange", "error"),
          hop("call", "error"),
          hop("read"),
          hop("write", "same again"),
          hop("return", "same again"),
          hop("runchange", "again"),
          hop("resultchange", "error")
        )
      ),
    },
    {
      body: [
        {
          at: "schedule",
          text: "Build tools for the jobs of the agent, and do not copy the functions of the system. One tool, schedule meeting, finds a free hour for the people that you name and books it. Another tool, move meeting, takes a title and a new day.",
        },
        {
          at: "input",
          text: "The work to join small steps now happens in the tool, in code. The model makes one choice among a small number of clear tools, and fewer descriptions fill the context.",
        },
        "Give each tool a clear name and a description that says when to use it and when not to. Tools that sound alike invite the wrong choice.",
      ],
      callout:
        "Give the agent a small number of tools shaped like its tasks. Do not give it the full system one function at a time.",
      chapter: "technique",
      id: "fewer-tools-shaped-like-the-task",
      label: "Fewer tools, shaped like the task",
      lever: {
        goal: {
          found:
            "The model makes one choice among four clear tools, so it makes fewer mistakes. Some mistakes remain. The next steps remove them.",
          reading: "one tool call, and two mistakes in ten tasks",
        },
        kind: "choice",
        options: [
          {
            label: "Two dozen small tools",
            reading: "five tool calls, and four mistakes in ten tasks",
            scene: {
              put: [
                flow(
                  hop("ask"),
                  hop("call"),
                  hop("read"),
                  hop("write"),
                  hop("return"),
                  hop("reply")
                ),
                contextWindow("input", {
                  at: [2, 1],
                  label: "Context",
                  level: 0.45,
                  note: "many tools",
                  tone: "amber",
                }),
                model("model", {
                  at: [3, 1],
                  note: "more mistakes",
                  tone: "red",
                }),
                tool("events", {
                  at: [0, 2],
                  block: "calendar",
                  label: "List events",
                }),
                tool("create", {
                  at: [1, 2],
                  block: "calendar",
                  label: "Create event",
                }),
                tool("change", {
                  at: [2, 2],
                  block: "calendar",
                  label: "Change event",
                }),
                tool("remove", {
                  at: [3, 2],
                  block: "calendar",
                  label: "Delete event",
                }),
              ],
              take: ["schedule", "move"],
            },
          },
          {
            label: "Four task-shaped tools",
            reading: "one tool call, and two mistakes in ten tasks",
            scene: {
              put: [
                contextWindow("input", {
                  at: [2, 1],
                  label: "Context",
                  level: 0.1,
                  note: "few tools",
                  tone: "green",
                }),
                model("model", { at: [3, 1], note: "one call" }),
                link("runmove", "harness", "move", {
                  highlight: true,
                  label: "runs",
                }),
              ],
            },
            spot: ["schedule", "move"],
          },
        ],
        outcome: "To move one meeting",
        prompt: "The agent has",
        task: "The numbers are the example of this lesson. Pick each set of tools. Find how many mistakes remain with the better set.",
      },
      predict: {
        answer:
          "Offer fewer tools, each shaped like a full task such as the move of a meeting. The small steps then happen in the tool, in code, and the model makes one choice.",
        options: [
          "Offer fewer tools, each for a full task",
          "Give each small tool a longer description",
          "Split each tool until it does one thing",
        ],
        partly: [
          {
            at: 1,
            why: "A description that says when to use a tool helps. But the model still chooses among two dozen tools and joins the small steps itself.",
          },
        ],
        question:
          "The model chooses wrongly among two dozen small tools. What can you change in the tools, and not in the model?",
        right: 0,
        wrong: [
          {
            at: 2,
            why: "Smaller tools make the list longer. The model then has more choices and more steps to join.",
          },
        ],
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        harness("harness", { at: [1, 1], label: "Harness" }),
        contextWindow("input", { at: [2, 1], label: "Context", level: 0.1 }),
        model("model", { at: [3, 1] }),
        tool("schedule", {
          at: [1, 2],
          block: "calendar",
          highlight: true,
          label: "Schedule meeting",
        }),
        tool("move", {
          at: [2, 2],
          block: "calendar",
          highlight: true,
          label: "Move meeting",
        }),
        link("ask", "you", "harness", { label: "ask" }),
        link("reply", "harness", "you", { label: "answer" }),
        link("call", "harness", "input", { label: "call" }),
        link("read", "input", "model", { label: "reads" }),
        link("write", "model", "input", { label: "writes" }),
        link("return", "input", "harness", { label: "reply" }),
        link("runmove", "harness", "move", { label: "runs" }),
        link("resultmove", "move", "harness", { label: "result" }),
        flow(
          hop("ask"),
          hop("call", "call"),
          hop("read"),
          hop("write", "request"),
          hop("return", "request"),
          hop("runmove", "move"),
          hop("resultmove"),
          hop("call", "result"),
          hop("read"),
          hop("write", "answer"),
          hop("return", "answer"),
          hop("reply")
        )
      ),
    },
    {
      body: [
        {
          at: "input",
          text: "The harness puts the result of a tool in the context, and the model reads it. So return what a person wants to read: team meeting, Thursday at ten, room Oak, with Ana and Ben.",
        },
        "Omit internal codes that the model cannot use. Return little: the meeting that matches, and never the full calendar. A long result fills the context, costs more and hides the line that matters.",
      ],
      callout:
        "Write the result of a tool for a reader. Names are better than codes, and short is better than complete.",
      chapter: "technique",
      id: "results-that-carry-meaning",
      label: "Results that carry meaning",
      scene: scene(
        human("you", { at: [0, 1] }),
        harness("harness", { at: [1, 1], label: "Harness" }),
        contextWindow("input", {
          at: [2, 1],
          highlight: true,
          label: "Context",
          level: 0.12,
        }),
        model("model", { at: [3, 1] }),
        tool("schedule", {
          at: [1, 2],
          block: "calendar",
          label: "Schedule meeting",
        }),
        tool("move", { at: [2, 2], block: "calendar", label: "Move meeting" }),
        link("ask", "you", "harness", { label: "ask" }),
        link("reply", "harness", "you", { label: "answer" }),
        link("call", "harness", "input", { highlight: true, label: "call" }),
        link("read", "input", "model", { label: "reads" }),
        link("write", "model", "input", { label: "writes" }),
        link("return", "input", "harness", { label: "reply" }),
        link("runmove", "harness", "move", { label: "runs" }),
        link("resultmove", "move", "harness", { label: "result" }),
        packet("result", "call", { label: "names, no codes", tone: "green" }),
        flow(
          hop("ask"),
          hop("call", "call"),
          hop("read"),
          hop("write", "request"),
          hop("return", "request"),
          hop("runmove", "move"),
          hop("resultmove"),
          hop("call", "result"),
          hop("read"),
          hop("write", "answer"),
          hop("return", "answer"),
          hop("reply")
        )
      ),
    },
    {
      body: [
        "The agent still makes mistakes, so an error is part of the conversation. The harness puts the error in the context like each other result.",
        {
          at: "move",
          text: "Invalid input helps nobody. Write the error as an instruction: that day is in the past, today is Tuesday, give a later day. The model reads the error and can correct its request on the next turn.",
        },
      ],
      callout:
        "In an error message, the tool can tell the agent how to do it right.",
      chapter: "technique",
      id: "errors-that-say-what-to-do",
      label: "Errors that say what to do",
      predict: {
        answer:
          "What was wrong and what to send. The model reads the error in the context, so the error can be an instruction for the next turn.",
        options: [
          "Which tool failed, and the code of the error",
          "What was wrong, and what to send next",
          "That the model must not try the same again",
        ],
        question:
          "The tool answered: error, invalid input. The model tried the same thing again. What must an error say so that the model can correct itself?",
        right: 1,
        wrong: [
          {
            at: 0,
            why: "A code tells the model that the call failed. It does not say what to change.",
          },
          {
            at: 2,
            why: "A refusal stops the repeat, but the model still does not know what to send.",
          },
        ],
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        harness("harness", { at: [1, 1], label: "Harness" }),
        contextWindow("input", { at: [2, 1], label: "Context", level: 0.14 }),
        model("model", { at: [3, 1], note: "corrects" }),
        tool("schedule", {
          at: [1, 2],
          block: "calendar",
          label: "Schedule meeting",
        }),
        tool("move", {
          at: [2, 2],
          block: "calendar",
          highlight: true,
          label: "Move meeting",
          note: "says why",
          tone: "amber",
        }),
        link("ask", "you", "harness", { label: "ask" }),
        link("reply", "harness", "you", { label: "answer" }),
        link("call", "harness", "input", { highlight: true, label: "call" }),
        link("read", "input", "model", { label: "reads" }),
        link("write", "model", "input", { label: "writes" }),
        link("return", "input", "harness", { label: "reply" }),
        link("runmove", "harness", "move", { label: "runs" }),
        link("resultmove", "move", "harness", { label: "result" }),
        packet("result", "call", { label: "give a later day" }),
        flow(
          hop("ask"),
          hop("call", "call"),
          hop("read"),
          hop("write", "request"),
          hop("return", "request"),
          hop("runmove", "move"),
          hop("resultmove", "error"),
          hop("call", "error"),
          hop("read"),
          hop("write", "corrects"),
          hop("return", "new request"),
          hop("runmove", "later day")
        )
      ),
    },
    {
      body: [
        {
          at: "move",
          text: "One day the room system does not answer. The move meeting tool catches the problem and returns an empty result. The model sees no error, so it tells you: the meeting moved.",
        },
        "A failure that a tool hides reads as success to the agent. The same happens when the harness cuts a long result, and the error was in the part that it removed.",
        {
          at: "input",
          text: "So make a tool fail loudly. The last lines of each result hold a short summary: failed, the room system did not answer. After that comes the place of the full log.",
        },
      ],
      callout:
        "An agent cannot see a failure that its tool hides. End each result with a short summary, and say where the full log is.",
      chapter: "technique",
      id: "fail-loudly",
      label: "Fail loudly",
      scene: scene(
        human("you", { at: [0, 1] }),
        harness("harness", { at: [1, 1], label: "Harness" }),
        contextWindow("input", {
          at: [2, 1],
          highlight: true,
          label: "Context",
          level: 0.14,
        }),
        model("model", { at: [3, 1], note: "sees the failure" }),
        tool("schedule", {
          at: [1, 2],
          block: "calendar",
          label: "Schedule meeting",
        }),
        tool("move", {
          at: [2, 2],
          block: "calendar",
          highlight: true,
          label: "Move meeting",
          note: "fails loudly",
          tone: "amber",
        }),
        link("ask", "you", "harness", { label: "ask" }),
        link("reply", "harness", "you", { label: "answer" }),
        link("call", "harness", "input", { highlight: true, label: "call" }),
        link("read", "input", "model", { label: "reads" }),
        link("write", "model", "input", { label: "writes" }),
        link("return", "input", "harness", { label: "reply" }),
        link("runmove", "harness", "move", { label: "runs" }),
        link("resultmove", "move", "harness", { label: "result" }),
        packet("result", "call", {
          label: "failed, see the log",
          tone: "amber",
        }),
        flow(
          hop("ask"),
          hop("call", "call"),
          hop("read"),
          hop("write", "request"),
          hop("return", "request"),
          hop("runmove", "move"),
          hop("resultmove", "failed"),
          hop("call", "failed"),
          hop("read"),
          hop("write", "answer"),
          hop("return", "answer"),
          hop("reply")
        )
      ),
    },
    {
      body: [
        "A mistake that the model cannot make is better than a good error. Look at each value that the model writes, and ask how it can be wrong.",
        {
          at: "schedule",
          text: "The room was free text, so the model invented rooms. Make the room a pick from the list of real rooms. The person who books was a field, so the model could book in another name. Let your code or automation tool write it.",
        },
      ],
      callout:
        "Shape each value so that a wrong value does not fit. Do not ask the model for what your code already knows.",
      chapter: "solution",
      id: "make-the-mistake-impossible",
      label: "Make the mistake impossible",
      lever: {
        goal: {
          found:
            "Only the request holds the new day, so the model must write it. The tool can still refuse a wrong day and say what to send.",
          reading: "the model writes it, and a clear error guards it",
        },
        kind: "choice",
        options: [
          {
            label: "The room",
            reading: "a pick from a list: an invented room does not fit",
            scene: {
              put: [
                tool("move", {
                  at: [2, 2],
                  block: "calendar",
                  highlight: true,
                  label: "Move meeting",
                  note: "real rooms only",
                  tone: "green",
                }),
                packet("answer", "runmove", {
                  label: "room from list",
                  tone: "green",
                }),
              ],
            },
          },
          {
            label: "The new day",
            reading: "the model writes it, and a clear error guards it",
            scene: {
              put: [
                model("model", {
                  at: [3, 1],
                  highlight: true,
                  note: "fills the day",
                  tone: "amber",
                }),
                tool("move", {
                  at: [2, 2],
                  block: "calendar",
                  highlight: true,
                  label: "Move meeting",
                  note: "checks the day",
                  tone: "amber",
                }),
                packet("answer", "runmove", {
                  label: "new day",
                  tone: "amber",
                }),
              ],
            },
          },
          {
            label: "The person who books",
            reading: "code writes it: the model cannot change it",
            scene: {
              put: [
                harness("harness", {
                  at: [1, 1],
                  highlight: true,
                  label: "Harness",
                  note: "fills your name",
                  tone: "green",
                }),
                packet("answer", "runmove", {
                  label: "your name",
                  tone: "green",
                }),
              ],
            },
          },
        ],
        outcome: "How to shape it",
        prompt: "The tool needs",
        task: "Pick each value. Find the value that you cannot fix before the model writes it.",
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        harness("harness", { at: [1, 1], label: "Harness" }),
        contextWindow("input", { at: [2, 1], label: "Context", level: 0.12 }),
        model("model", { at: [3, 1] }),
        tool("schedule", {
          at: [1, 2],
          block: "calendar",
          highlight: true,
          label: "Schedule meeting",
          note: "fixed choices",
        }),
        tool("move", {
          at: [2, 2],
          block: "calendar",
          highlight: true,
          label: "Move meeting",
          note: "fixed choices",
        }),
        link("ask", "you", "harness", { label: "ask" }),
        link("reply", "harness", "you", { label: "answer" }),
        link("call", "harness", "input", { label: "call" }),
        link("read", "input", "model", { label: "reads" }),
        link("write", "model", "input", { label: "writes" }),
        link("return", "input", "harness", { label: "reply" }),
        link("runmove", "harness", "move", { highlight: true, label: "runs" }),
        link("resultmove", "move", "harness", { label: "result" }),
        packet("answer", "reply", { label: "moved", tone: "green" }),
        flow(
          hop("ask"),
          hop("call", "call"),
          hop("read"),
          hop("write", "request"),
          hop("return", "request"),
          hop("runmove"),
          hop("resultmove"),
          hop("call", "result"),
          hop("read"),
          hop("write", "answer"),
          hop("return", "answer"),
          hop("reply")
        )
      ),
    },
    {
      body: [
        {
          at: "model",
          text: "You ask for a meeting every two weeks. No tool can do that. Each new kind of task is a tool that you must build.",
        },
        "Good tools also come from what you see. You run real tasks, read where the agent went wrong and change the tool. A fix that helps one model does not always help another.",
        "Most of this advice comes from the tests of model makers. Use it as a start and measure on your own tasks.",
      ],
      callout:
        "Fewer, stricter tools mean fewer mistakes and fewer things that the agent can do. You choose where that line is.",
      chapter: "trade-off",
      id: "only-what-you-shaped",
      label: "A shaped tool does only what you shaped",
      lever: {
        goal: {
          found:
            "The model can combine the small tools into this task, and the shaped tools cannot do it. Reach costs mistakes, and fewer mistakes cost reach.",
          reading: "the model can combine them, with more mistakes",
        },
        kind: "choice",
        options: [
          {
            label: "Four task-shaped tools",
            reading: "no tool fits, until you build one",
            scene: {
              put: [
                tool("schedule", {
                  at: [1, 2],
                  block: "calendar",
                  highlight: true,
                  label: "Schedule meeting",
                  note: "only once",
                  tone: "red",
                }),
              ],
            },
            spot: ["schedule", "move"],
          },
          {
            label: "Two dozen small tools",
            reading: "the model can combine them, with more mistakes",
            scene: {
              put: [
                flow(
                  hop("ask"),
                  hop("call", "call"),
                  hop("read"),
                  hop("write", "request"),
                  hop("return", "request"),
                  hop("runcreate", "create"),
                  hop("resultcreate"),
                  hop("call", "result"),
                  hop("read"),
                  hop("write", "answer"),
                  hop("return", "answer"),
                  hop("reply")
                ),
                link("resultcreate", "create", "harness", { label: "result" }),
                contextWindow("input", {
                  at: [2, 1],
                  label: "Context",
                  level: 0.45,
                  note: "many tools",
                  tone: "amber",
                }),
                model("model", {
                  at: [3, 1],
                  highlight: true,
                  note: "combines them",
                  tone: "amber",
                }),
                tool("events", {
                  at: [0, 2],
                  block: "calendar",
                  label: "List events",
                }),
                tool("create", {
                  at: [1, 2],
                  block: "calendar",
                  label: "Create event",
                }),
                tool("change", {
                  at: [2, 2],
                  block: "calendar",
                  label: "Change event",
                }),
                tool("remove", {
                  at: [3, 2],
                  block: "calendar",
                  label: "Delete event",
                }),
                link("runcreate", "harness", "create", {
                  highlight: true,
                  label: "runs",
                }),
                packet("twice", "runcreate", {
                  label: "more mistakes",
                  tone: "red",
                }),
              ],
              take: ["schedule", "move"],
            },
          },
        ],
        outcome: "For a meeting every two weeks",
        prompt: "The agent has",
        task: "Pick each set of tools. Find the set that can do this request, and look at its price.",
      },
      scene: scene(
        human("you", { at: [0, 1], note: "every two weeks?" }),
        harness("harness", { at: [1, 1], label: "Harness" }),
        contextWindow("input", { at: [2, 1], label: "Context", level: 0.12 }),
        model("model", {
          at: [3, 1],
          highlight: true,
          note: "no tool fits",
          tone: "red",
        }),
        tool("schedule", {
          at: [1, 2],
          block: "calendar",
          label: "Schedule meeting",
        }),
        tool("move", { at: [2, 2], block: "calendar", label: "Move meeting" }),
        link("ask", "you", "harness", { highlight: true, label: "ask" }),
        link("reply", "harness", "you", { label: "answer" }),
        link("call", "harness", "input", { label: "call" }),
        link("read", "input", "model", { label: "reads" }),
        link("write", "model", "input", { label: "writes" }),
        link("return", "input", "harness", { label: "reply" }),
        link("runmove", "harness", "move", { dashed: true, label: "runs" }),
        link("resultmove", "move", "harness", {
          dashed: true,
          label: "result",
        }),
        flow(
          hop("ask"),
          hop("call"),
          hop("read"),
          hop("write", "no tool"),
          hop("return", "no tool"),
          hop("reply")
        )
      ),
    },
    {
      body: [
        "An agent misuses tools in two ways: it picks the wrong tool, or it gives the right tool wrong values.",
        "Offer a small number of tools shaped like tasks. Return results that a reader can use. Write errors that say what to do. Shape each value so that the wrong value does not fit.",
        "The price is reach: the agent can do only what its tools allow, and you must keep the tools current.",
      ],
      callout:
        "Next: tools that you did not write, from the systems that you already use.",
      chapter: "recap",
      id: "recap",
      label: "What to keep",
      scene: scene(
        human("you", { at: [0, 1] }),
        harness("harness", { at: [1, 1], label: "Harness" }),
        contextWindow("input", { at: [2, 1], label: "Context", level: 0.12 }),
        model("model", { at: [3, 1] }),
        tool("schedule", {
          at: [1, 2],
          block: "calendar",
          label: "Schedule meeting",
        }),
        tool("move", { at: [2, 2], block: "calendar", label: "Move meeting" }),
        link("ask", "you", "harness", { label: "ask" }),
        link("reply", "harness", "you", { label: "answer" }),
        link("call", "harness", "input", { label: "call" }),
        link("read", "input", "model", { label: "reads" }),
        link("write", "model", "input", { label: "writes" }),
        link("return", "input", "harness", { label: "reply" }),
        link("runmove", "harness", "move", { label: "runs" }),
        link("resultmove", "move", "harness", { label: "result" }),
        flow(
          hop("ask"),
          hop("call", "call"),
          hop("read"),
          hop("write", "request"),
          hop("return", "request"),
          hop("runmove", "move"),
          hop("resultmove"),
          hop("call", "result"),
          hop("read"),
          hop("write", "answer"),
          hop("return", "answer"),
          hop("reply")
        )
      ),
    },
  ],
  subtitle:
    "Why agents pick wrong tools and give them wrong values, and how to shape the tools",
  title: "Tools that are hard to misuse",
  volatility: "evergreen",
});
