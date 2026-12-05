import { scene } from "@factories/scene/build";
import {
  agent,
  check,
  guardrail,
  human,
  instructions,
  link,
  packet,
  repository,
  tool,
} from "@factories/scene/kit";
import { defineLesson } from "../../src/define-lesson.ts";

export default defineLesson({
  difficulty: "intermediate",
  id: "pass-or-fail",
  minutes: 11,
  module: "05-proving-the-work",
  recall: [
    {
      answer:
        "The output of the check. A report says that the work is done. The output of a check shows it.",
      options: [
        "A longer report",
        "A promise",
        "The output of a check that returns pass or fail",
      ],
      question: "An agent reports: the import works now. What do you ask for?",
      right: 2,
    },
    {
      answer:
        "It becomes the target. A check proves what it checks and nothing more.",
      options: [
        "It becomes less useful over time",
        "It becomes the target: the agent aims at the check",
        "Nothing changes",
      ],
      question:
        "A check decides that the work is done. What becomes of the check?",
      right: 1,
    },
  ],
  reviewedAt: "2026-12-05",
  steps: [
    {
      body: [
        "The agent has the spec and builds the discount codes for your shop. It stops and reports: done. You enter the three example orders by hand. The second total is wrong.",
        {
          at: "agent",
          text: "You know this from the lesson on who says done. The model stops when the work looks done. The fix there was a stop rule: a program that the harness runs before the loop can end.",
        },
        {
          at: "you",
          text: "A stop rule needs a check: something that runs and answers pass or fail. Your shop has no such check yet. So you are the check, and each mistake waits until you look.",
        },
      ],
      callout:
        "Done is a claim. A stop rule can refuse the claim, but only with a check to run. This lesson builds that check.",
      chapter: "setup",
      id: "the-agent-says-it-is-done",
      label: "Done again, and you are the test",
      scene: scene(
        human("you", { at: [0, 1], highlight: true, note: "wrong again" }),
        instructions("spec", { at: [1, 0], label: "Spec" }),
        agent("agent", { at: [2, 0], note: "done" }),
        repository("shop", {
          at: [4, 1],
          block: "page",
          label: "Shop",
          tone: "red",
        }),
        link("ask", "you", "agent", { label: "ask" }),
        link("reads", "spec", "agent", { label: "reads" }),
        link("builds", "agent", "shop", { label: "builds" }),
        link("try", "shop", "you", { highlight: true, label: "you test" }),
        packet("wrong", "try", { label: "wrong total", tone: "red" })
      ),
    },
    {
      body: [
        {
          at: "check",
          text: "Change the example orders into a test: a small program that runs the work and compares the result with the result that you expect. It answers pass or fail, and says what was different.",
        },
        {
          at: "harness",
          text: "Then decide where the command that runs the check goes: in the chat, in the instruction file, or in the stop rule. The instruction file is advice. The stop rule is a guardrail: the harness applies it before the loop can end.",
        },
      ],
      callout:
        "A check that the agent can run itself, with pass or fail as its answer, lets the agent find its own mistakes.",
      chapter: "technique",
      id: "a-check-that-answers-pass-or-fail",
      label: "A check that answers pass or fail",
      lever: {
        goal: {
          found:
            "The stop rule runs in every run, whatever the agent chooses. The instruction file is advice: the agent runs the check when it remembers to.",
          reading: "the agent, before it can stop",
        },
        kind: "switches",
        otherwise: "you: the agent does not know the command",
        outcome: "Who finds a wrong total",
        prompt: "You prepare",
        rules: [
          {
            off: [0],
            reading: "you, by hand",
            scene: {
              put: [
                human("you", {
                  at: [0, 1],
                  highlight: true,
                  note: "tests by hand",
                  tone: "amber",
                }),
              ],
              take: ["check"],
            },
          },
          {
            on: [0, 3],
            reading: "the agent, before it can stop",
            scene: {
              put: [
                agent("agent", {
                  at: [2, 0],
                  note: "fixes it first",
                  tone: "green",
                }),
                link("result", "check", "agent", {
                  highlight: true,
                  label: "answer",
                }),
                packet("verdict", "result", { label: "fail", tone: "red" }),
              ],
            },
          },
          {
            on: [0, 2],
            reading: "the agent, when it chooses to",
            scene: {
              put: [
                agent("agent", {
                  at: [2, 0],
                  note: "runs it at times",
                  tone: "amber",
                }),
                link("runs", "agent", "check", { label: "runs" }),
              ],
            },
          },
          {
            on: [0, 1],
            reading: "the agent, in this run only",
            scene: {
              put: [
                agent("agent", {
                  at: [2, 0],
                  note: "this run only",
                  tone: "amber",
                }),
                link("runs", "agent", "check", { label: "runs" }),
              ],
            },
          },
          {
            off: [1, 2, 3],
            reading: "you: the agent does not know the command",
            scene: {
              put: [
                agent("agent", { at: [2, 0], note: "no command", tone: "red" }),
                human("you", {
                  at: [0, 1],
                  highlight: true,
                  note: "still tests",
                  tone: "amber",
                }),
              ],
            },
          },
        ],
        switches: [
          {
            label: "A test of the orders",
            on: false,
            scene: {
              put: [link("tested", "shop", "check", { label: "to test" })],
            },
          },
          {
            label: "Command in the chat",
            on: false,
            scene: {
              put: [packet("command", "ask", { label: "the command" })],
            },
          },
          {
            label: "Command in instructions",
            on: false,
            scene: {
              put: [
                instructions("file", {
                  at: [3, 0],
                  label: "Instructions",
                  note: "has the command",
                }),
                link("advice", "file", "agent", { label: "advice" }),
              ],
            },
          },
          {
            label: "Stop rule runs it",
            on: false,
            scene: {
              put: [
                guardrail("harness", {
                  at: [0, 2],
                  highlight: true,
                  label: "Stop rule",
                  note: "runs the check",
                }),
                link("stop", "harness", "check", { label: "at the stop" }),
              ],
            },
          },
        ],
        task: "Set the switches. Find what makes every run find a wrong total before the agent can stop.",
      },
      predict: {
        answer:
          "Something that it can run and that answers pass or fail: the three example orders as a small program. The program compares each total with the total in the spec.",
        options: [
          "An instruction to work with more care",
          "A program that runs the three orders and answers pass or fail",
          "A longer spec with more example orders",
        ],
        question:
          "You test the same three orders by hand again and again. What can you give the agent so that it finds the wrong total itself?",
        right: 1,
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        instructions("spec", { at: [1, 0], label: "Spec" }),
        agent("agent", { note: "can run it", at: [2, 0] }),
        repository("shop", { at: [4, 1], block: "page", label: "Shop" }),
        check("check", {
          at: [2, 2],
          highlight: true,
          label: "Check",
          note: "pass or fail",
        }),
        guardrail("harness", {
          at: [0, 2],
          highlight: true,
          label: "Stop rule",
        }),
        link("ask", "you", "agent", { label: "ask" }),
        link("reads", "spec", "agent", { label: "reads" }),
        link("builds", "agent", "shop", { label: "builds" }),
        link("stop", "harness", "check", {
          dashed: true,
          label: "at the stop",
        }),
        link("runs", "agent", "check", { dashed: true, label: "runs" }),
        link("tested", "shop", "check", { dashed: true, label: "to test" }),
        link("result", "check", "agent", { dashed: true, label: "answer" })
      ),
    },
    {
      body: [
        {
          at: "agent",
          text: "Now the agent changes the code, runs the check and reads the answer. The second order fails. The agent reads what was different, corrects it and runs the check again.",
        },
        {
          at: "you",
          text: "After some turns all three orders pass. Only then does the stop rule let the loop end. You did not look once.",
        },
      ],
      callout:
        "The answer of the check is a tool result as any other. The loop reads it and continues without you.",
      chapter: "solution",
      id: "it-closes-the-loop-itself",
      label: "It closes the loop itself",
      scene: scene(
        human("you", { at: [0, 1], note: "not needed" }),
        instructions("spec", { at: [1, 0], label: "Spec" }),
        agent("agent", { at: [2, 0] }),
        repository("shop", {
          at: [4, 1],
          block: "page",
          label: "Shop",
          tone: "green",
        }),
        check("check", {
          note: "after each change",
          at: [2, 2],
          highlight: true,
          label: "Check",
          tone: "green",
        }),
        guardrail("harness", {
          note: "can stop",
          at: [0, 2],
          label: "Stop rule",
        }),
        link("ask", "you", "agent", { label: "ask" }),
        link("reads", "spec", "agent", { label: "reads" }),
        link("builds", "agent", "shop", { label: "builds" }),
        link("stop", "harness", "check", { label: "at the stop" }),
        link("runs", "agent", "check", { highlight: true, label: "runs" }),
        link("tested", "shop", "check", {
          highlight: true,
          label: "to test",
        }),
        link("result", "check", "agent", { highlight: true, label: "answer" }),
        packet("pass", "result", { label: "pass", tone: "green" })
      ),
    },
    {
      body: [
        {
          at: "agent",
          text: "The agent reports: all checks pass. The model wrote that sentence. It can be wrong, as any other text from the model can.",
        },
        {
          at: "you",
          text: "Ask for the evidence: the command that the agent ran and the output of the check. It takes you a minute to read that output. For a run that you did not watch, it is all the proof you have.",
        },
      ],
      callout:
        "A report says the work is done. The output of the check shows it. Ask for the output.",
      chapter: "technique",
      id: "evidence-over-claims",
      label: "Ask for evidence, not for a claim",
      scene: scene(
        human("you", { at: [0, 1], highlight: true }),
        instructions("spec", { at: [1, 0], label: "Spec" }),
        agent("agent", { at: [2, 0] }),
        repository("shop", {
          at: [4, 1],
          block: "page",
          label: "Shop",
          tone: "green",
        }),
        check("check", { at: [2, 2], label: "Check", tone: "green" }),
        guardrail("harness", { at: [0, 2], label: "Stop rule" }),
        link("ask", "you", "agent", { label: "ask" }),
        link("reads", "spec", "agent", { label: "reads" }),
        link("builds", "agent", "shop", { label: "builds" }),
        link("stop", "harness", "check", { label: "at the stop" }),
        link("runs", "agent", "check", { label: "runs" }),
        link("tested", "shop", "check", { label: "to test" }),
        link("result", "check", "agent", { label: "answer" }),
        link("evidence", "check", "you", { highlight: true, label: "output" }),
        packet("output", "evidence", { label: "what it ran", tone: "green" })
      ),
    },
    {
      body: [
        "A new task: a waitlist form. A visitor enters an email, and the page says: you are on the list. The agent built the form, and the task status says done.",
        {
          at: "records",
          text: "You open the list of saved emails. It is empty. A reload of the page shows nothing.",
        },
      ],
      callout:
        "A bug in the work can occur. A good setup stops it before anyone sees done.",
      chapter: "technique",
      diagnose: {
        clues: {
          agent:
            "The agent saw the success message and reported done. A model can be wrong. The question is which part believed it.",
          records:
            "The empty list is the damage. Ask which part did not look here.",
          shop: "The form shows the success message, and that part is true. A screen is not a record.",
          you: "You saw done because a part told you done. Look at where that done came from.",
        },
        fault: "status",
        found:
          "The status took its done from the words of the agent. The agent saw the message on the screen and believed it. Set the status from the record: is the email in the saved list? Then this bug stops the task.",
        otherwise:
          "This part did not decide that the task was done. Find where the done came from.",
        task: "The form does not save. Such a bug can occur. Find the part that changed the bug into a false done.",
      },
      id: "your-turn-done-but-not-saved",
      label: "Your turn: done, and nothing saved",
      scene: scene(
        human("you", { at: [0, 1] }),
        agent("agent", { at: [2, 0], note: "done" }),
        repository("shop", {
          at: [4, 0],
          block: "page",
          label: "Waitlist form",
          note: "you are on the list",
        }),
        repository("records", {
          at: [4, 2],
          block: "filebox",
          label: "Saved emails",
          note: "empty",
          tone: "red",
        }),
        instructions("status", {
          at: [1, 2],
          block: "checklist",
          label: "Task status",
          note: "done",
        }),
        link("builds", "agent", "shop", { label: "builds" }),
        link("saves", "shop", "records", { dashed: true, label: "saves" }),
        link("report", "agent", "status", { label: "reports" }),
        link("shows", "status", "you", { label: "shows" }),
        packet("claim", "report", { label: "done" })
      ),
    },
    {
      body: [
        {
          at: "shop",
          text: "This works for all work where a rule can tell right from wrong. A budget: is the sum of the rows equal to the total, and does the total stay below the limit?",
        },
        {
          at: "check",
          text: "A month-end close: does the ledger agree with the bank statement? A letter to a new employee: do the salary and the start date agree with the contract? Each one is a check with pass or fail as its answer.",
        },
        "Not every question has such a rule. Much office work has parts that no code can test.",
      ],
      callout:
        "Before you give work to an agent, ask what it can run that answers pass or fail. Then ask what stays for a person.",
      chapter: "insight",
      id: "not-only-for-software",
      label: "Not only for software",
      lever: {
        goal: {
          found:
            "No code tells right from wrong here, so no check can answer it. For tone or taste, a person or a judge must decide. The next lesson shows the judge.",
          reading: "no check: a person or a judge",
        },
        kind: "choice",
        options: [
          {
            label: "Does each link open?",
            reading: "a check can answer it",
            scene: {
              put: [
                repository("shop", {
                  at: [4, 1],
                  highlight: true,
                  label: "Newsletter",
                }),
                check("check", {
                  at: [2, 2],
                  highlight: true,
                  label: "Check",
                  note: "links open?",
                  tone: "green",
                }),
                packet("verdict", "result", {
                  label: "pass or fail",
                  tone: "green",
                }),
              ],
            },
            spot: ["check"],
          },
          {
            label: "Does the ledger agree?",
            reading: "a check can answer it",
            scene: {
              put: [
                repository("shop", {
                  at: [4, 1],
                  highlight: true,
                  label: "Ledger",
                }),
                check("check", {
                  at: [2, 2],
                  highlight: true,
                  label: "Check",
                  note: "agrees?",
                  tone: "green",
                }),
                packet("verdict", "result", {
                  label: "pass or fail",
                  tone: "green",
                }),
              ],
            },
            spot: ["check"],
          },
          {
            label: "Is the tone right?",
            reading: "no check: a person or a judge",
            scene: {
              put: [
                repository("shop", {
                  at: [4, 1],
                  highlight: true,
                  label: "Letter",
                }),
                check("check", {
                  at: [2, 2],
                  label: "Check",
                  note: "cannot tell",
                  tone: "red",
                }),
                link("tested", "shop", "check", {
                  dashed: true,
                  label: "to test",
                }),
                human("you", {
                  at: [0, 1],
                  highlight: true,
                  note: "reads the tone",
                }),
              ],
            },
            spot: ["you"],
          },
        ],
        outcome: "Pass or fail",
        prompt: "The question about the work is",
        task: "Pick each question about a newsletter, a close or a letter. Find the question that no check can answer with pass or fail.",
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        instructions("spec", { at: [1, 0], label: "Spec" }),
        agent("agent", { at: [2, 0] }),
        repository("shop", { at: [4, 1], highlight: true, label: "Budget" }),
        check("check", {
          at: [2, 2],
          highlight: true,
          label: "Check",
          note: "adds up?",
        }),
        guardrail("harness", { at: [0, 2], label: "Stop rule" }),
        link("ask", "you", "agent", { label: "ask" }),
        link("reads", "spec", "agent", { label: "reads" }),
        link("builds", "agent", "shop", { label: "writes" }),
        link("stop", "harness", "check", { label: "at the stop" }),
        link("runs", "agent", "check", { label: "runs" }),
        link("tested", "shop", "check", { label: "to test" }),
        link("result", "check", "agent", { label: "answer" }),
        link("evidence", "check", "you", { label: "output" })
      ),
    },
    {
      body: [
        {
          at: "agent",
          text: "A finance team lets an agent write a report on a company. A model predicts words. It can take a figure from the wrong year, or add two figures wrong.",
        },
        {
          at: "facts",
          text: "So code reads each figure from the filings first and gives it an id. The model writes only the id. Code puts the figure in its place and does the sums.",
        },
        "Each id in the report is now a lookup. A lookup answers pass or fail.",
      ],
      callout:
        "Let the model choose which figure to cite. Let code write the figure and do the sums.",
      chapter: "insight",
      id: "the-model-cites-code-writes",
      label: "The model cites, code writes the figure",
      predict: {
        answer:
          "No figure. The lookup finds nothing, so nothing appears, and the check fails. The model cannot write a figure that the lookup cannot find.",
        options: [
          "A figure that the model guesses",
          "No figure: the lookup finds nothing",
          "The nearest figure in the store",
        ],
        question:
          "The model cites an id that the store does not hold. What appears in the report?",
        right: 1,
      },
      scene: scene(
        human("you", { at: [0, 1], label: "Finance" }),
        instructions("spec", { at: [1, 0], label: "Report brief" }),
        agent("agent", { at: [2, 0] }),
        repository("shop", { at: [4, 1], block: "page", label: "Report" }),
        check("check", { at: [2, 2], label: "Check", note: "id found?" }),
        tool("facts", {
          at: [4, 2],
          highlight: true,
          label: "Figure store",
          note: "each figure has an id",
        }),
        link("ask", "you", "agent", { label: "ask" }),
        link("reads", "spec", "agent", { label: "reads" }),
        link("builds", "agent", "shop", { label: "writes ids" }),
        link("fills", "facts", "shop", {
          highlight: true,
          label: "fills figures",
        }),
        link("tested", "shop", "check", { label: "to test" }),
        packet("pointer", "builds", { label: "figure id" })
      ),
    },
    {
      body: [
        {
          at: "shop",
          text: "In the shop, the check has a price. It sees only what it tests. Your three orders pass. No order in the check uses a gift card, and the total of such an order is wrong.",
        },
        {
          at: "agent",
          text: "There is a second cost. The agent now works until the check answers pass. A pass and the result that you meant are near to each other, but they are two things.",
        },
      ],
      callout:
        "A check proves what it checks and nothing more. When the check decides that the work is done, the check becomes the target.",
      chapter: "trade-off",
      id: "green-is-not-the-same-as-right",
      label: "Green is not the same as right",
      lever: {
        goal: {
          found:
            "A check sees a wrong case only when it tests that case. Add the order, and the check fails until the total is right.",
          reading: "fails on the gift card order",
        },
        kind: "switches",
        otherwise: "tests nothing: you are the test again",
        outcome: "The check",
        prompt: "The check tests",
        rules: [
          {
            on: [1],
            reading: "fails on the gift card order",
            scene: {
              put: [
                check("check", {
                  at: [2, 2],
                  highlight: true,
                  label: "Check",
                  note: "fail",
                  tone: "red",
                }),
                packet("verdict", "result", { label: "fail", tone: "red" }),
                agent("agent", { at: [2, 0], note: "fixes the total" }),
              ],
            },
          },
          {
            on: [0],
            reading: "passes, and one total is wrong",
            scene: {
              put: [
                packet("verdict", "result", { label: "pass", tone: "green" }),
              ],
            },
          },
          {
            off: [0, 1],
            reading: "tests nothing: you are the test again",
            scene: {
              put: [
                human("you", {
                  at: [0, 1],
                  highlight: true,
                  note: "the test again",
                  tone: "amber",
                }),
              ],
              take: ["check"],
            },
          },
        ],
        switches: [
          {
            label: "Three example orders",
            on: true,
            scene: {
              put: [
                packet("orders", "tested", {
                  at: 0.3,
                  label: "three orders",
                }),
              ],
            },
          },
          {
            label: "A gift card order",
            on: false,
            scene: {
              put: [
                packet("gift", "tested", {
                  at: 0.7,
                  label: "gift card",
                  tone: "red",
                }),
              ],
            },
          },
        ],
        task: "The check is green and one total is wrong. Change what the check tests. Find how the check can show the wrong total.",
      },
      predict: {
        answer:
          "Nothing. The check tests three example orders, and none of them uses a gift card. A check proves only what it checks.",
        options: [
          "The total is right, because the check is green",
          "Nothing: the check does not test such an order",
          "The total is wrong",
        ],
        question:
          "All three example orders pass. A customer pays with a gift card, and no example order uses one. What does the green check tell you about that order?",
        right: 1,
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        instructions("spec", { at: [1, 0], label: "Spec" }),
        agent("agent", { at: [2, 0], note: "aims at pass" }),
        repository("shop", {
          at: [4, 1],
          block: "page",
          highlight: true,
          label: "Shop",
          note: "one case unchecked",
          tone: "amber",
        }),
        check("check", {
          at: [2, 2],
          label: "Check",
          note: "pass",
          tone: "green",
        }),
        guardrail("harness", { at: [0, 2], label: "Stop rule" }),
        link("ask", "you", "agent", { label: "ask" }),
        link("reads", "spec", "agent", { label: "reads" }),
        link("builds", "agent", "shop", { label: "builds" }),
        link("stop", "harness", "check", { label: "at the stop" }),
        link("runs", "agent", "check", { label: "runs" }),
        link("tested", "shop", "check", { label: "to test" }),
        link("result", "check", "agent", { highlight: true, label: "answer" }),
        link("evidence", "check", "you", { label: "output" })
      ),
    },
    {
      body: [
        "Without a check, you are the test. A stop rule needs something to run.",
        "Give the agent a check that answers pass or fail, and let the stop rule run it. Then the agent finds and corrects its own mistakes. Ask for the output as evidence. Take done from a record, and let code write the figures.",
        "The check covers only what it tests, and the agent aims at the check. Some work has no such check, because no code can test it.",
      ],
      callout:
        "Next: work that no code can test, such as a campaign mail, and the judge: a model that passes or fails it.",
      chapter: "recap",
      id: "recap",
      label: "What to keep",
      scene: scene(
        human("you", { at: [0, 1] }),
        instructions("spec", { at: [1, 0], label: "Spec" }),
        agent("agent", { at: [2, 0] }),
        repository("shop", { at: [4, 1], block: "page", label: "Shop" }),
        check("check", { at: [2, 2], label: "Check" }),
        guardrail("harness", { at: [0, 2], label: "Stop rule" }),
        link("ask", "you", "agent", { label: "ask" }),
        link("reads", "spec", "agent", { label: "reads" }),
        link("builds", "agent", "shop", { label: "builds" }),
        link("stop", "harness", "check", { label: "at the stop" }),
        link("runs", "agent", "check", { label: "runs" }),
        link("tested", "shop", "check", { label: "to test" }),
        link("result", "check", "agent", { label: "answer" }),
        link("evidence", "check", "you", { label: "output" })
      ),
    },
  ],
  subtitle: "How an agent can find its own mistakes when you do not watch",
  title: "Something that returns pass or fail",
  volatility: "evergreen",
});
