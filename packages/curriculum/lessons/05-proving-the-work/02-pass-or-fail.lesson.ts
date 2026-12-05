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
        "The command and the output of the check. A report says that the work is done. The output shows what the check found.",
      options: [
        "A list of its changes, with a reason for each",
        "A second report, after it tests the import again",
        "The command that it ran and the output of the check",
      ],
      question: "An agent reports: the import works now. What do you ask for?",
      right: 2,
      wrong: [
        {
          at: 0,
          why: "A list of changes shows what the agent did. It does not show that the import works.",
        },
        {
          at: 1,
          why: "A second report is more text from the model. It can be wrong as the first one can.",
        },
      ],
    },
    {
      answer:
        "The target. The agent works until the check passes, and a pass is not the same as the result that you meant.",
      options: [
        "It becomes the proof: a pass shows that the work is right",
        "It becomes the target: the agent works until it passes",
        "It becomes the spec: the agent learns your rules from it",
      ],
      question:
        "A check decides when the work of an agent is done. What does the check become?",
      right: 1,
      wrong: [
        {
          at: 0,
          why: "A pass proves only what the check tests. The work can pass and still be wrong.",
        },
        {
          at: 2,
          why: "The check shows the agent only how to pass it. Your rules cover more than the check tests.",
        },
      ],
    },
  ],
  reviewedAt: "2026-12-05",
  steps: [
    {
      body: [
        "The agent has the spec and builds the discount codes for your shop. It stops and reports: done. You enter the three example orders by hand. The second total is wrong.",
        {
          at: "agent",
          text: "You know this from the lesson on who says done. The model can stop when the work looks done. The fix there was a stop rule: a program that the harness runs before the loop can end.",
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
            "The stop rule runs in every run, whatever the agent chooses. The instruction file is advice: the agent can skip the check.",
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
          "A program that it can run: the three example orders as a test. It compares each total with the spec and answers pass or fail.",
        options: [
          "An instruction to compare each total with the spec",
          "A program that runs the orders and answers pass or fail",
          "A longer spec with more example orders and their totals",
        ],
        partly: [
          {
            at: 0,
            why: "The agent can do this, and it finds some mistakes. But the model does the comparison, so it can skip it or get it wrong. A program gives the same answer every time.",
          },
        ],
        question:
          "You test the same three orders by hand again and again. What can you give the agent so that it finds the wrong total itself?",
        right: 1,
        wrong: [
          {
            at: 2,
            why: "More examples give the agent more to read. They do not run, so you still test each order by hand.",
          },
        ],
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
          text: "Ask for the evidence: the command that the agent ran and the output of the check, as the harness recorded them. It takes you a minute to read that output. For a run that you did not watch, it is the best evidence you have.",
        },
      ],
      callout:
        "A report says the work is done. The output of the check shows what passed. Ask for the output.",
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
          "The status took its done from the words of the agent. The agent saw the message on the screen and reported done. Set the status from the record: is the email in the saved list? Then this bug stops the task.",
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
          text: "A finance team lets an agent write a report on a company. A model writes tokens that it picks from likely choices. It can invent a figure, add two figures wrong, or take a figure from the wrong year.",
        },
        {
          at: "facts",
          text: "So code reads each figure from the filings and gives it an id. The model writes only the id. Code finds the figure for the id, writes it and does the sums. Now the model cannot invent a figure or add wrong.",
        },
        "The model still chooses the id, and it can choose the figure of the wrong year. So each id carries its period and its unit. A check, or a reader, compares them with the sentence.",
      ],
      callout:
        "Let the model choose which figure to cite. Let code write the figure and do the sums. The id stops an invented figure, not a wrong choice.",
      chapter: "insight",
      id: "the-model-cites-code-writes",
      label: "The model cites, code writes the figure",
      predict: {
        answer:
          "A figure of the wrong year. Its id exists, and the check passes. So each id carries its period and unit, and a check compares them with the sentence.",
        options: [
          "A figure that no filing holds, under an invented id",
          "A figure of the wrong year, under an id that exists",
          "A sum of the right figures that is not added correctly",
        ],
        question:
          "Code now writes each figure and does the sums. The model writes only ids. Which mistake can the report still hold?",
        right: 1,
        wrong: [
          {
            at: 0,
            why: "The store does not hold an invented id. Code finds nothing, and the check fails.",
          },
          {
            at: 2,
            why: "Code does the sums, and code adds the same way every time.",
          },
        ],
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
          "Nothing. A check proves only what it checks. The total can be right or wrong, and the green check cannot tell you which.",
        options: [
          "It is probably right: the same code calculates it",
          "Nothing: no order in the check uses a gift card",
          "It is probably wrong: no check covers a gift card",
        ],
        question:
          "All three example orders pass. A customer pays with a gift card, and no example order uses one. What does the green check tell you about the total of that order?",
        right: 1,
        wrong: [
          {
            at: 0,
            why: "A gift card is a different case in the code. No order in the check runs that case.",
          },
          {
            at: 2,
            why: "A case that the check does not cover is unknown, not wrong. You must test it to know.",
          },
        ],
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
