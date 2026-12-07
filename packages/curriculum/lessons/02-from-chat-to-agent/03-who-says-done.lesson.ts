import { scene } from "@factories/scene/build";
import {
  agent,
  check,
  flow,
  harness,
  hop,
  human,
  judge,
  link,
  model,
  packet,
  repository,
  tool,
} from "@factories/scene/kit";
import { defineLesson } from "../../src/define-lesson.ts";

export default defineLesson({
  difficulty: "beginner",
  id: "who-says-done",
  minutes: 8,
  module: "02-from-chat-to-agent",
  recall: [
    {
      answer:
        "A stop rule in the harness. The agent cannot finish while the check fails, and the check is code that gives the same answer every time.",
      options: [
        "An instruction to check each order before the end",
        "A stop rule in the harness that runs a check",
        "A second model call that judges the last reply",
      ],
      partly: [
        {
          at: 2,
          why: "A judge runs every time, whatever the worker says. But a judge is a model and can be wrong, and code can count the wrong orders.",
        },
      ],
      question:
        "An agent reports that all orders are corrected. Three orders are still wrong. Which change stops this failure every time?",
      right: 1,
      wrong: [
        {
          at: 0,
          why: "An instruction is advice. The model decides whether to check, and far into a long task it can skip the check.",
        },
      ],
    },
    {
      answer:
        "A hard limit. When the check can never pass, for example because its source is down, the agent works without end. The limit stops the run.",
      options: [
        "A hard limit on turns and on spend",
        "A reviewer agent with a fresh context",
        "A second check that runs after the first",
      ],
      question:
        "You add a strict stop rule: the agent cannot finish while the check fails. What must you add beside it?",
      right: 0,
      wrong: [
        {
          at: 1,
          why: "A reviewer adds judgment. It does not end a loop in which the check can never pass.",
        },
        {
          at: 2,
          why: "A second check can fail without end too. More checks do not stop the run.",
        },
      ],
    },
  ],
  reviewedAt: "2026-12-05",
  steps: [
    {
      body: [
        "You ask your agent for the monthly sales report. The report must hold the figures of all four regions, and the total must match the order system.",
        "The agent works in the loop that you know. The loop ends when the model replies with plain text and asks for no more tools.",
      ],
      callout: "You know what done means here. The question is who checks it.",
      chapter: "setup",
      id: "a-clear-finish",
      label: "A report with a clear finish",
      scene: scene(
        human("you", { at: [0, 1] }),
        harness("harness", { at: [1, 1], label: "Harness" }),
        model("model", { at: [3, 1] }),
        tool("orders", { at: [1, 2], block: "table", label: "Order system" }),
        link("ask", "you", "harness", { label: "ask" }),
        link("reply", "harness", "you", { label: "answer" }),
        link("call", "harness", "model", { label: "call" }),
        link("return", "model", "harness", { label: "reply" }),
        link("run", "harness", "orders", { label: "runs" }),
        link("result", "orders", "harness", { label: "result" }),
        packet("task", "ask", { label: "the report" }),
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
          at: "model",
          text: "The agent reads three regions, writes the report and replies: the report is ready. The loop ends.",
        },
        "One region is missing and the total is wrong. The model did not hide this. It stopped when the work looked done. Nothing made it check.",
      ],
      callout:
        "The model ends the loop when the work looks done. Work that looks done is not always done.",
      chapter: "problem",
      id: "it-says-done",
      label: "It says done",
      predict: {
        answer:
          "The model. It stops its requests for tools when the work looks done, and that ends the loop. Nothing checks the report.",
        options: [
          "The harness: it ends the loop on plain text",
          "The model: it stops its requests for tools",
          "The order system: its total must match",
        ],
        partly: [
          {
            at: 0,
            why: "The harness does end the loop. But it only follows the reply: the model chooses when to write plain text.",
          },
        ],
        question:
          "The loop ends when the model replies with plain text. Which part decides that the work on the report ends?",
        right: 1,
        wrong: [
          {
            at: 2,
            why: "The order system holds the true total, but no part compares the report with it.",
          },
        ],
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        harness("harness", { at: [1, 1], label: "Harness" }),
        model("model", { at: [3, 1], highlight: true, note: "looks done" }),
        tool("orders", { at: [1, 2], block: "table", label: "Order system" }),
        link("ask", "you", "harness", { label: "ask" }),
        link("reply", "harness", "you", { label: "answer" }),
        link("call", "harness", "model", { label: "call" }),
        link("return", "model", "harness", { label: "reply" }),
        link("run", "harness", "orders", { label: "runs" }),
        link("result", "orders", "harness", { label: "result" }),
        packet("answer", "reply", { at: 0.3, label: "ready", tone: "red" }),
        flow(
          hop("ask"),
          hop("call", "call"),
          hop("return", "request"),
          hop("run", "read"),
          hop("result"),
          hop("call", "again"),
          hop("return", "ready"),
          hop("reply")
        )
      ),
    },
    {
      body: [
        {
          at: "you",
          text: "The cheapest fix is a sentence in your request: before you finish, compare your total with the order system.",
        },
        {
          at: "model",
          text: "This time the model runs the comparison, sees the gap and reads the fourth region. But the sentence is advice. The model still decides whether to check. Far into a long task, it can skip the check.",
        },
      ],
      callout:
        "It helps to tell the model how to check. The model still decides whether it checked.",
      chapter: "technique",
      id: "ask-it-to-check",
      label: "First rung: ask it to check",
      scene: scene(
        human("you", { at: [0, 1], note: "check first" }),
        harness("harness", { at: [1, 1], label: "Harness" }),
        model("model", { at: [3, 1], note: "compares" }),
        tool("orders", {
          at: [1, 2],
          block: "table",
          highlight: true,
          label: "Order system",
        }),
        link("ask", "you", "harness", { highlight: true, label: "ask" }),
        link("reply", "harness", "you", { label: "answer" }),
        link("call", "harness", "model", { label: "call" }),
        link("return", "model", "harness", { label: "reply" }),
        link("run", "harness", "orders", { highlight: true, label: "runs" }),
        link("result", "orders", "harness", { label: "result" }),
        flow(
          hop("ask"),
          hop("call", "call"),
          hop("return", "request"),
          hop("run", "compare"),
          hop("result", "gap"),
          hop("call", "again"),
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
        "Write the finish as a condition: all four regions are in the report and the total matches. Give the condition to the harness.",
        {
          at: "second",
          text: "Each time the model tries to end, the harness makes a second model call. That call reads the conversation and answers one question: is the condition true? If not, the harness makes the agent work again.",
        },
        "The judge is now a different call from the worker. The judge is still a model, and it sees only what the conversation shows.",
      ],
      callout:
        "A separate judge checks the goal every time, whatever the worker says. It can still be wrong.",
      chapter: "technique",
      id: "a-separate-check-of-the-goal",
      label: "Second rung: a judge of the goal",
      scene: scene(
        human("you", { at: [0, 1] }),
        harness("harness", { at: [1, 1], label: "Harness" }),
        model("model", { at: [3, 1], note: "done?" }),
        judge("second", {
          at: [2, 0],
          highlight: true,
          label: "Judge",
          note: "goal met?",
        }),
        tool("orders", { at: [1, 2], block: "table", label: "Order system" }),
        link("ask", "you", "harness", { label: "ask" }),
        link("reply", "harness", "you", { label: "answer" }),
        link("call", "harness", "model", { label: "call" }),
        link("return", "model", "harness", { label: "reply" }),
        link("run", "harness", "orders", { label: "runs" }),
        link("result", "orders", "harness", { label: "result" }),
        link("goal", "harness", "second", { highlight: true, label: "asks" }),
        link("verdict", "second", "harness", {
          highlight: true,
          label: "verdict",
        }),
        flow(
          hop("ask"),
          hop("call", "call"),
          hop("return", "request"),
          hop("run", "read"),
          hop("result"),
          hop("call", "again"),
          hop("return", "done"),
          hop("goal"),
          hop("verdict", "not yet"),
          hop("call", "again"),
          hop("return", "request"),
          hop("run", "read"),
          hop("result"),
          hop("call", "again"),
          hop("return", "done"),
          hop("goal"),
          hop("verdict", "goal met"),
          hop("reply")
        )
      ),
    },
    {
      body: [
        "Code can check some finishes. Code can add four figures and compare the sum with the order system. That is a check: code that gives the same answer every time.",
        {
          at: "rule",
          text: "So give the harness a stop rule. When the model tries to end, the harness runs the check. If the check fails, the harness does not end the loop. It adds the failure to the context and calls the model again.",
        },
      ],
      callout:
        "A stop rule makes the harness run a check before the end. The check gives the same answer every time. The agent cannot finish while it fails.",
      chapter: "solution",
      id: "a-rule-that-refuses-to-end",
      label: "Third rung: a rule that refuses to end",
      lever: {
        goal: {
          found:
            "A program checks what it can count. Whether the report explains a decrease needs judgment, and a stop rule has none.",
          reading: "a program cannot check it",
        },
        kind: "choice",
        options: [
          {
            label: "The total matches",
            reading: "a program can check it",
            scene: {
              put: [
                flow(
                  hop("ask"),
                  hop("call", "call"),
                  hop("return", "request"),
                  hop("run", "read"),
                  hop("result"),
                  hop("call", "again"),
                  hop("return", "done"),
                  hop("stop"),
                  hop("compare"),
                  hop("reply")
                ),
                check("rule", {
                  at: [2, 2],
                  highlight: true,
                  label: "Done check",
                  note: "sum matches",
                  tone: "green",
                }),
                link("compare", "rule", "orders", {
                  highlight: true,
                  label: "compares",
                }),
                packet("back", "compare", { label: "total", tone: "green" }),
              ],
            },
            spot: ["rule", "orders"],
          },
          {
            label: "It explains a decrease",
            reading: "a program cannot check it",
            scene: {
              put: [
                flow(
                  hop("ask"),
                  hop("call", "call"),
                  hop("return", "request"),
                  hop("run", "read"),
                  hop("result"),
                  hop("call", "again"),
                  hop("return", "done"),
                  hop("stop")
                ),
                check("rule", {
                  at: [2, 2],
                  highlight: true,
                  label: "Done check",
                  note: "cannot judge",
                  tone: "red",
                }),
                link("compare", "rule", "orders", {
                  dashed: true,
                  label: "compares",
                }),
                packet("back", "stop", { label: "why lower?", tone: "red" }),
              ],
            },
          },
          {
            label: "Four regions are present",
            reading: "a program can check it",
            scene: {
              put: [
                flow(
                  hop("ask"),
                  hop("call", "call"),
                  hop("return", "request"),
                  hop("run", "read"),
                  hop("result"),
                  hop("call", "again"),
                  hop("return", "done"),
                  hop("stop"),
                  hop("reply")
                ),
                check("rule", {
                  at: [2, 2],
                  highlight: true,
                  label: "Done check",
                  note: "counts regions",
                  tone: "green",
                }),
                packet("back", "stop", {
                  label: "four regions",
                  tone: "green",
                }),
              ],
            },
            spot: ["rule"],
          },
        ],
        outcome: "This finish",
        prompt: "The report is done when",
        task: "Pick each finish. Find the finish that a stop rule cannot check.",
      },
      predict: {
        answer:
          "The harness. It ends the loop, so it can run a check first and call the model again when the check fails.",
        options: [
          "The model, after a firm instruction to compare",
          "The harness, which runs a check before the end",
          "The order system, which holds the true total",
        ],
        question:
          "The model can call half the work done. Which part of the system can refuse to end the loop until the total matches?",
        right: 1,
        wrong: [
          {
            at: 0,
            why: "An instruction is advice. The model still decides whether it compares, and it can skip that.",
          },
          {
            at: 2,
            why: "The order system answers only when a part asks. It does not control the loop.",
          },
        ],
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        harness("harness", { at: [1, 1], label: "Harness" }),
        model("model", { at: [3, 1], note: "done?" }),
        tool("orders", {
          note: "compared",
          at: [1, 2],
          block: "table",
          label: "Order system",
        }),
        check("rule", {
          at: [2, 2],
          highlight: true,
          label: "Done check",
          tone: "green",
        }),
        link("ask", "you", "harness", { label: "ask" }),
        link("reply", "harness", "you", { label: "answer" }),
        link("call", "harness", "model", { label: "call" }),
        link("return", "model", "harness", { label: "reply" }),
        link("run", "harness", "orders", { label: "runs" }),
        link("result", "orders", "harness", { label: "result" }),
        link("stop", "harness", "rule", { highlight: true, label: "done?" }),
        link("compare", "rule", "orders", { label: "compares" }),
        packet("back", "call", { label: "not yet" }),
        flow(
          hop("ask"),
          hop("call", "call"),
          hop("return", "request"),
          hop("run", "read"),
          hop("result"),
          hop("call", "again"),
          hop("return", "done"),
          hop("stop"),
          hop("compare"),
          hop("call", "not yet")
        )
      ),
    },
    {
      body: [
        "A program checks what it can count. It cannot tell whether the report explains why the sales of one region decreased.",
        {
          at: "reviewer",
          text: "For that, use a reviewer: a second agent that starts with a fresh context. It gets your request and the report, and none of the reasoning of the worker. Thus the thinking that made the report does not lead the reviewer.",
        },
      ],
      callout:
        "The one who did the work is a poor judge of it. Let a part that did not do the work decide.",
      chapter: "technique",
      id: "a-reviewer-that-did-not-do-the-work",
      label: "Fourth rung: a reviewer that did not do the work",
      lever: {
        goal: {
          found:
            "The harness rule is a program, so it adds few model calls and it runs every time. It checks only what it can count.",
          reading: "eight calls, and the check runs every time",
        },
        kind: "choice",
        options: [
          {
            label: "The model, with advice",
            reading: "seven calls, and the model can skip the check",
            scene: {
              put: [
                model("model", {
                  at: [3, 1],
                  highlight: true,
                  note: "can skip it",
                  tone: "amber",
                }),
              ],
              take: ["rule", "reviewer"],
            },
            spot: ["model"],
          },
          {
            label: "A second model",
            reading: "nine calls, and the judge can be wrong",
            scene: {
              put: [
                flow(
                  hop("ask"),
                  hop("call", "call"),
                  hop("return", "request"),
                  hop("run", "read"),
                  hop("result"),
                  hop("call", "again"),
                  hop("return", "done"),
                  hop("goal"),
                  hop("reply")
                ),
                judge("second", {
                  at: [2, 0],
                  highlight: true,
                  label: "Judge",
                  note: "can be wrong",
                  tone: "amber",
                }),
                link("goal", "harness", "second", {
                  highlight: true,
                  label: "asks",
                }),
              ],
              take: ["rule", "reviewer"],
            },
          },
          {
            label: "A harness rule",
            reading: "eight calls, and the check runs every time",
            scene: {
              put: [
                check("rule", {
                  at: [2, 2],
                  highlight: true,
                  label: "Done check",
                  note: "every time",
                  tone: "green",
                }),
                link("stop", "harness", "rule", {
                  highlight: true,
                  label: "done?",
                }),
              ],
              take: ["reviewer"],
            },
            spot: ["rule"],
          },
          {
            label: "Rule and reviewer",
            reading: "twelve calls, and judgment gets a check too",
            scene: {
              put: [
                check("rule", {
                  at: [2, 2],
                  highlight: true,
                  label: "Done check",
                  note: "counts",
                  tone: "green",
                }),
                agent("reviewer", {
                  at: [3, 2],
                  highlight: true,
                  label: "Reviewer",
                  note: "judges",
                  tone: "green",
                }),
              ],
            },
            spot: ["rule", "reviewer"],
          },
        ],
        outcome: "This report costs",
        prompt: "The judge is",
        task: "The numbers are the example of this lesson. Pick each judge. Find the judge that checks every time for the fewest model calls.",
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        harness("harness", { at: [1, 1], label: "Harness" }),
        model("model", { at: [3, 1] }),
        tool("orders", { at: [1, 2], block: "table", label: "Order system" }),
        check("rule", { at: [2, 2], label: "Done check", tone: "green" }),
        agent("reviewer", {
          at: [3, 2],
          highlight: true,
          label: "Reviewer",
          note: "fresh context",
          tone: "green",
        }),
        link("ask", "you", "harness", { label: "ask" }),
        link("reply", "harness", "you", { label: "answer" }),
        link("call", "harness", "model", { label: "call" }),
        link("return", "model", "harness", { label: "reply" }),
        link("run", "harness", "orders", { label: "runs" }),
        link("result", "orders", "harness", { label: "result" }),
        link("stop", "harness", "rule", { label: "done?" }),
        link("compare", "rule", "orders", { label: "compares" }),
        link("review", "rule", "reviewer", {
          highlight: true,
          label: "then reads",
        }),
        packet("report", "review", { label: "report" }),
        flow(
          hop("ask"),
          hop("call", "call"),
          hop("return", "request"),
          hop("run", "read"),
          hop("result"),
          hop("call", "again"),
          hop("return", "done"),
          hop("stop"),
          hop("compare"),
          hop("review"),
          hop("reply")
        )
      ),
    },
    {
      body: [
        {
          at: "reviewer",
          text: "Each rung adds model calls. A reviewer that must find problems frequently finds some in good work too. Thus a fix for every finding makes the work longer and not always better.",
        },
        {
          at: "rule",
          text: "A stop rule has a worse failure. One day the order system is down. The check fails on every try, and the agent continues to work on a report that was already right.",
        },
        {
          at: "harness",
          text: "So a harness also needs hard limits: a maximum number of turns and a maximum spend.",
        },
      ],
      callout:
        "A strict stop needs a hard limit beside it. If not, the loop that stopped too early becomes the loop that never stops.",
      chapter: "trade-off",
      id: "a-check-that-never-passes",
      label: "A check that never passes",
      lever: {
        goal: {
          found:
            "At the limit the harness stops and tells you that the work is not finished. Without the stop rule, the model calls the work done again.",
          reading: "the harness stops and says not finished",
        },
        kind: "switches",
        otherwise: "the loop never ends",
        outcome: "The result",
        prompt: "The harness has",
        rules: [
          {
            off: [0],
            reading: "the model says done when the work looks done",
            scene: {
              put: [
                flow(
                  hop("ask"),
                  hop("call"),
                  hop("return", "ready"),
                  hop("reply")
                ),
                harness("harness", { at: [1, 1], label: "Harness" }),
                human("you", { at: [0, 1], note: "told done" }),
                model("model", {
                  at: [3, 1],
                  highlight: true,
                  note: "looks done",
                  tone: "red",
                }),
                packet("back", "reply", {
                  at: 0.3,
                  label: "ready",
                  tone: "red",
                }),
              ],
              take: ["rule"],
            },
          },
          {
            on: [0, 2],
            reading: "the agent finishes when the total matches",
            scene: {
              put: [
                flow(
                  hop("ask"),
                  hop("call", "call"),
                  hop("return", "request"),
                  hop("run", "read"),
                  hop("result"),
                  hop("call", "again"),
                  hop("return", "done"),
                  hop("stop"),
                  hop("compare"),
                  hop("reply")
                ),
                harness("harness", { at: [1, 1], label: "Harness" }),
                human("you", { at: [0, 1], note: "done" }),
                model("model", { at: [3, 1] }),
                check("rule", {
                  at: [2, 2],
                  highlight: true,
                  label: "Done check",
                  note: "passes",
                  tone: "green",
                }),
                packet("back", "reply", {
                  at: 0.3,
                  label: "report",
                  tone: "green",
                }),
              ],
            },
          },
          {
            off: [2],
            on: [0, 1],
            reading: "the harness stops and says not finished",
          },
          {
            off: [1, 2],
            on: [0],
            reading: "the loop never ends",
            scene: {
              put: [
                flow(
                  hop("ask"),
                  hop("call", "call"),
                  hop("return", "done"),
                  hop("stop"),
                  hop("call", "not yet"),
                  hop("return", "done"),
                  hop("stop"),
                  hop("call", "not yet")
                ),
                harness("harness", {
                  at: [1, 1],
                  highlight: true,
                  label: "Harness",
                  note: "no limit",
                  tone: "red",
                }),
                human("you", { at: [0, 1], note: "waits" }),
              ],
            },
          },
        ],
        switches: [
          { label: "A stop rule", on: true },
          { label: "A hard limit", on: false },
          {
            label: "Order system works",
            on: false,
            scene: {
              put: [
                tool("orders", {
                  at: [1, 2],
                  block: "table",
                  label: "Order system",
                  note: "works",
                  tone: "green",
                }),
                link("compare", "rule", "orders", { label: "compares" }),
              ],
            },
          },
        ],
        task: "The order system stays down. Set the other switches. Find a setup that ends the loop and does not call the report done.",
      },
      predict: {
        answer:
          "The check fails on every try, so the harness never ends the loop. The agent continues to work on a report that was already right.",
        options: [
          "It ends the loop: a check that cannot run passes",
          "It works without end: the check fails each time",
          "It stops and tells you that the system is down",
        ],
        question:
          "The stop rule compares the report with the order system. One day the order system is down. What happens to the agent?",
        right: 1,
        wrong: [
          {
            at: 0,
            why: "This stop rule lets the agent finish only when the check passes. A check that cannot reach its source fails.",
          },
          {
            at: 2,
            why: "The rule knows only pass or fail. Each failure returns to the model as more work, and nothing tells you.",
          },
        ],
      },
      scene: scene(
        human("you", { at: [0, 1], note: "not finished" }),
        harness("harness", {
          at: [1, 1],
          highlight: true,
          label: "Harness",
          note: "limit reached",
        }),
        model("model", { at: [3, 1], note: "tries again" }),
        tool("orders", {
          at: [1, 2],
          block: "table",
          label: "Order system",
          note: "down",
          tone: "red",
        }),
        check("rule", {
          at: [2, 2],
          highlight: true,
          label: "Done check",
          note: "fails again",
          tone: "red",
        }),
        agent("reviewer", { at: [3, 2], label: "Reviewer", tone: "green" }),
        link("ask", "you", "harness", { label: "ask" }),
        link("reply", "harness", "you", { label: "answer" }),
        link("call", "harness", "model", { label: "call" }),
        link("return", "model", "harness", { label: "reply" }),
        link("run", "harness", "orders", { label: "runs" }),
        link("result", "orders", "harness", { label: "result" }),
        link("stop", "harness", "rule", { highlight: true, label: "done?" }),
        link("compare", "rule", "orders", { dashed: true, label: "compares" }),
        link("review", "rule", "reviewer", {
          dashed: true,
          label: "then reads",
        }),
        packet("back", "call", { label: "not yet", tone: "red" }),
        flow(
          hop("ask"),
          hop("call", "call"),
          hop("return", "done"),
          hop("stop"),
          hop("call", "not yet"),
          hop("return", "done"),
          hop("stop"),
          hop("reply", "not finished")
        )
      ),
    },
    {
      body: [
        "Your manager asks: is the sales report done? The model said ready. The stop rule passed. The reviewer read the report. These are three different claims, and one word hides them.",
        {
          at: "record",
          text: "So treat done as a record with fields: the result, the evidence, who checked it and who approved it. Here the evidence is the output of the stop rule: four regions, and a total that matches.",
        },
        {
          at: "harness",
          text: "The harness writes the status from the records of the checks. The words of the model are not a record. When the status says done, each field points to its proof.",
        },
      ],
      callout:
        "Done is not a word from the model. It is a record: the result, the evidence, who checked it and who approved it.",
      chapter: "insight",
      id: "done-is-a-record",
      label: "Done is a record, not a word",
      scene: scene(
        human("you", { at: [0, 1], highlight: true, note: "approves" }),
        harness("harness", { at: [1, 1], label: "Harness" }),
        model("model", { at: [3, 1], note: "says ready" }),
        tool("orders", { at: [1, 2], block: "table", label: "Order system" }),
        check("rule", { at: [2, 2], label: "Done check", tone: "green" }),
        agent("reviewer", { at: [3, 2], label: "Reviewer", tone: "green" }),
        repository("record", {
          at: [2, 0],
          block: "ledger",
          highlight: true,
          label: "Record of done",
          note: "result, evidence",
          tone: "green",
        }),
        link("ask", "you", "harness", { label: "ask" }),
        link("reply", "harness", "you", { label: "answer" }),
        link("call", "harness", "model", { label: "call" }),
        link("return", "model", "harness", { label: "reply" }),
        link("run", "harness", "orders", { label: "runs" }),
        link("result", "orders", "harness", { label: "result" }),
        link("stop", "harness", "rule", { label: "done?" }),
        link("compare", "rule", "orders", { label: "compares" }),
        link("review", "rule", "reviewer", { label: "then reads" }),
        link("writes", "harness", "record", {
          highlight: true,
          label: "writes",
        }),
        link("approve", "you", "record", { label: "signs" }),
        packet("status", "writes", { label: "status", tone: "green" }),
        flow(
          hop("ask"),
          hop("call", "call"),
          hop("return", "request"),
          hop("run", "read"),
          hop("result"),
          hop("call", "again"),
          hop("return", "ready"),
          hop("stop"),
          hop("compare"),
          hop("review"),
          hop("writes"),
          hop("reply"),
          hop("approve")
        )
      ),
    },
    {
      body: [
        "The loop ends when the model stops its requests. So by default the model says done, and it says so when the work looks done.",
        "Stricter stops form a ladder. Ask the model to check. Let a judge, a second model, test a goal. Let a check in the harness refuse to end. Let a reviewer that did not do the work read the result.",
        "A check is code: it gives the same answer every time, but only on what code can count. A judge or a reviewer is a model: it covers judgment, and it can be wrong. Put a limit on turns and spend beside each of them.",
      ],
      callout:
        "Next: whether this job needed an agent, or only a fixed list of steps.",
      chapter: "recap",
      id: "recap",
      label: "What to keep",
      scene: scene(
        human("you", { at: [0, 1] }),
        harness("harness", { at: [1, 1], label: "Harness" }),
        model("model", { at: [3, 1] }),
        tool("orders", { at: [1, 2], block: "table", label: "Order system" }),
        check("rule", { at: [2, 2], label: "Done check", tone: "green" }),
        agent("reviewer", { at: [3, 2], label: "Reviewer", tone: "green" }),
        link("ask", "you", "harness", { label: "ask" }),
        link("reply", "harness", "you", { label: "answer" }),
        link("call", "harness", "model", { label: "call" }),
        link("return", "model", "harness", { label: "reply" }),
        link("run", "harness", "orders", { label: "runs" }),
        link("result", "orders", "harness", { label: "result" }),
        link("stop", "harness", "rule", { label: "done?" }),
        link("compare", "rule", "orders", { label: "compares" }),
        link("review", "rule", "reviewer", { label: "then reads" }),
        flow(
          hop("ask"),
          hop("call", "call"),
          hop("return", "request"),
          hop("run", "read"),
          hop("result"),
          hop("call", "again"),
          hop("return", "done"),
          hop("stop"),
          hop("compare"),
          hop("review"),
          hop("reply")
        )
      ),
    },
  ],
  subtitle: "Why an agent can stop too early, and four stricter ways to end",
  title: "Who says done?",
  volatility: "evergreen",
});
