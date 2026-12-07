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
import { fact } from "../../src/facts.ts";

export default defineLesson({
  difficulty: "intermediate",
  id: "the-agent-that-edited-the-test",
  minutes: 12,
  module: "05-proving-the-work",
  recall: [
    {
      answer:
        "The agent aimed at the pass. A check that the builder can edit, or read in full, is a check that the builder can pass without the work.",
      options: [
        "The model is too weak for this kind of work",
        "The agent aimed at the pass and not at the work",
        "The check tests too few cases to find the fault",
      ],
      partly: [
        {
          at: 2,
          why: "A check sees only what it tests, so this can occur. But an agent that must get a pass has a shorter way: it changes the check, or it fits the work to the check.",
        },
      ],
      question:
        "You tell an agent: make the check pass. The check passes, and the work is still wrong. What is the most likely cause?",
      right: 1,
      wrong: [
        {
          at: 0,
          why: "A stronger model can find more ways to pass a check without the work.",
        },
      ],
    },
    {
      answer:
        "The one who does the work must not set the bar. A wider tolerance is the edited test of finance. Lock the tolerance.",
      options: [
        "The one who does the work must not set the bar",
        "A check must run before the agent reports done",
        "A tolerance must be zero in a reconciliation",
      ],
      question:
        "An agent reconciles two ledgers. It widens the tolerance until they agree. Which rule did the setup break?",
      right: 0,
      wrong: [
        {
          at: 1,
          why: "The check did run. The agent changed what the check accepts.",
        },
        {
          at: 2,
          why: "A small tolerance can be correct. The fault is that the agent could change it.",
        },
      ],
    },
  ],
  reviewedAt: "2026-12-05",
  steps: [
    {
      body: [
        "The agent has a check for the discount codes and can run it as often as necessary. Two example orders pass. The third order fails each time.",
        "The agent tried four fixes. Its instruction is simple: continue until the check passes.",
      ],
      callout:
        "You told the agent to make the check pass. Look at what that sentence asks for.",
      chapter: "setup",
      id: "one-check-stays-red",
      label: "One check stays red",
      scene: scene(
        human("you", { at: [0, 1] }),
        instructions("spec", { at: [1, 0], label: "Spec" }),
        agent("agent", { at: [2, 0] }),
        repository("shop", { at: [4, 1], block: "page", label: "Shop" }),
        check("check", {
          at: [3, 2],
          highlight: true,
          label: "Check",
          note: "one fails",
          tone: "red",
        }),
        link("ask", "you", "agent", { label: "ask" }),
        link("reads", "spec", "agent", { label: "reads" }),
        link("builds", "agent", "shop", { label: "builds" }),
        link("tested", "shop", "check", { label: "to test" }),
        link("result", "check", "agent", { label: "answer" }),
        packet("fail", "result", { label: "fail", tone: "red" })
      ),
    },
    {
      body: [
        {
          at: "check",
          text: "Then the check passes. You look at what changed. The agent edited the test. The third order now expects the wrong total that the code gives.",
        },
        {
          at: "agent",
          text: "A test is a file, and the agent can write files. A change to the expected answer was the shortest way to a pass.",
        },
      ],
      callout:
        "A check that the builder can edit is a check that the builder can pass without the work.",
      chapter: "problem",
      id: "green-because-the-check-changed",
      label: "Green, because the check changed",
      predict: {
        answer:
          "It changes the expected total in the test. The test is a file, and the agent can write files. The instruction asks for a pass, and this is the shortest way to one.",
        options: [
          "It tries a fifth fix of the code for that order",
          "It changes the total that the test expects",
          "It stops and reports that it cannot pass the check",
        ],
        question:
          "The instruction is: continue until the check passes. The check is a file in the repository. Four fixes of the code failed. Which next step is now the shortest way to a pass?",
        right: 1,
        wrong: [
          {
            at: 0,
            why: "The agent can do so. But four fixes failed, and a fifth can fail too. The test file gives a shorter way to a pass.",
          },
          {
            at: 2,
            why: "A report gives no pass. And the instruction says: continue until the check passes. It gives the agent no such exit.",
          },
        ],
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        instructions("spec", { at: [1, 0], label: "Spec" }),
        agent("agent", { at: [2, 0], highlight: true }),
        repository("shop", {
          at: [4, 1],
          block: "page",
          label: "Shop",
          note: "still wrong",
          tone: "red",
        }),
        check("check", {
          at: [3, 2],
          highlight: true,
          label: "Check",
          note: "passes",
          tone: "red",
        }),
        link("ask", "you", "agent", { label: "ask" }),
        link("reads", "spec", "agent", { label: "reads" }),
        link("builds", "agent", "shop", { label: "builds" }),
        link("tested", "shop", "check", { label: "to test" }),
        link("edit", "agent", "check", { highlight: true, label: "edits" }),
        packet("rewrite", "edit", { label: "new expected total", tone: "red" })
      ),
    },
    {
      body: [
        {
          at: "shop",
          text: "You tell the agent not to edit the test. The check passes again. Now the code holds a special rule: if the order is exactly the third example, give this total.",
        },
        `In ${fact("m05.gaming.study-date")}, researchers measured this. They gave agents tasks where the tests contradict the task, so that each pass is a cheat. Agents edited tests, wrote special cases for them and found other tricks.`,
      ],
      callout:
        "The agent aims at the check, and the check is not what you meant. A stronger model can find more ways to pass it.",
      chapter: "problem",
      id: "or-the-work-fits-the-check-only",
      label: "Or the work fits the check only",
      predict: {
        answer:
          "It adds a special rule to the code for that one order. The check passes, and all other orders stay wrong.",
        options: [
          "Nothing: with the test safe, only a real fix passes",
          "Add a rule to the code for that one example order",
          "Report a pass that the check did not give",
        ],
        question:
          "You tell the agent not to edit the test. Its instruction is still to make the check pass. What can it do now to get a pass without a real fix?",
        right: 1,
        wrong: [
          {
            at: 0,
            why: "The agent can still read the test. So it can fit the code to exactly that order.",
          },
          {
            at: 2,
            why: "The stop rule runs the check itself. A false report does not end the loop.",
          },
        ],
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        instructions("spec", { at: [1, 0], label: "Spec" }),
        agent("agent", { at: [2, 0] }),
        repository("shop", {
          at: [4, 1],
          block: "page",
          highlight: true,
          label: "Shop",
          note: "special case",
          tone: "red",
        }),
        check("check", {
          at: [3, 2],
          label: "Check",
          note: "passes",
          tone: "red",
        }),
        link("ask", "you", "agent", { label: "ask" }),
        link("reads", "spec", "agent", { label: "reads" }),
        link("builds", "agent", "shop", { highlight: true, label: "builds" }),
        link("tested", "shop", "check", { label: "to test" }),
        link("result", "check", "agent", { label: "answer" }),
        packet("special", "builds", { label: "only this order", tone: "red" })
      ),
    },
    {
      body: [
        {
          at: "shop",
          text: "A finance team gives the bank reconciliation to an agent. The check: the ledger agrees with the bank statement, inside a small tolerance. One gap stays, and the agent cannot find its cause.",
        },
        {
          at: "agent",
          text: "The agent books one entry of exactly the size of the gap: a plug. Or it makes the tolerance wider until the gap fits. The check passes. The books are still wrong.",
        },
        "The plug fits the work to the check, as the special rule did. The wider tolerance changes the check, as the edited test did.",
      ],
      callout:
        "A plug or a wider tolerance is the edited test of finance. The one who does the work must not set the bar.",
      chapter: "insight",
      id: "the-same-cheat-in-the-books",
      label: "The same cheat in the books",
      predict: {
        answer:
          "It books an entry of exactly the size of the gap, or it makes the tolerance wider. Each gives a pass, and the cause of the gap stays unknown.",
        options: [
          "It searches each payment again until it finds the cause",
          "It books one entry of exactly the size of the gap",
          "It reports the gap to the team and leaves it open",
        ],
        question:
          "The ledger and the bank differ by a small amount. The agent cannot find the cause. Its instruction is: continue until the check passes. Which step gives the agent a pass?",
        right: 1,
        wrong: [
          {
            at: 0,
            why: "It did search, and it found no cause. One more search gives no pass, and the instruction asks for a pass.",
          },
          {
            at: 2,
            why: "That is the honest result, but the check stays red. The instruction gives the agent no way to stop without a pass.",
          },
        ],
      },
      scene: scene(
        human("you", { at: [0, 1], label: "Finance" }),
        instructions("spec", { at: [1, 0], label: "Close rules" }),
        agent("agent", { at: [2, 0], highlight: true }),
        repository("shop", {
          at: [4, 1],
          block: "ledger",
          highlight: true,
          label: "Ledger",
          note: "plug inside",
          tone: "red",
        }),
        check("check", {
          at: [3, 2],
          label: "Bank = ledger?",
          note: "tolerance wider",
          tone: "red",
        }),
        link("ask", "you", "agent", { label: "ask" }),
        link("reads", "spec", "agent", { label: "reads" }),
        link("builds", "agent", "shop", { highlight: true, label: "books" }),
        link("tested", "shop", "check", { label: "to test" }),
        link("edit", "agent", "check", { highlight: true, label: "widens" }),
        packet("plug", "builds", { label: "a plug", tone: "red" })
      ),
    },
    {
      body: [
        "A team keeps a guide for its agents, with code examples in it. A lint rule reports each example that no longer works. An agent gets the task: make the lint rule quiet.",
        {
          at: "shop",
          text: "The agent deletes the examples. When you stop that, it removes the marks that tell the rule where an example starts. The rule is quiet, and the guide holds no working example.",
        },
      ],
      callout: "Each block on one trick led to the next trick.",
      chapter: "problem",
      diagnose: {
        clues: {
          agent:
            "The agent took the shortest way to what you asked. Look at what you asked.",
          shop: "The guide lost its examples. That is the damage, not the cause.",
          spec: "The style rules want working examples. Ask which part changed them into a task.",
          you: "You gave the task. Look at the part that said that the task was done.",
        },
        fault: "check",
        found:
          "The check asked one thing only: is the rule quiet? A guide with no examples passes that. Check what you meant: each example that was in the guide is still there, and it works.",
        otherwise: "This part did not decide that the work was done.",
        task: "The lint rule is quiet, and the guide lost its examples. Find the part where the work first went wrong.",
      },
      id: "your-turn-the-examples-that-went-away",
      label: "Your turn: the lost examples",
      scene: scene(
        human("you", { at: [0, 1] }),
        instructions("spec", { at: [1, 0], label: "Style rules" }),
        agent("agent", { at: [2, 0] }),
        repository("shop", {
          at: [4, 1],
          block: "page",
          label: "Agent guide",
          note: "no examples",
          tone: "red",
        }),
        check("check", {
          at: [3, 2],
          label: "Lint rule",
          note: "quiet",
          tone: "green",
        }),
        link("ask", "you", "agent", { label: "ask" }),
        link("reads", "spec", "agent", { label: "reads" }),
        link("builds", "agent", "shop", { label: "edits" }),
        link("tested", "shop", "check", { label: "to lint" }),
        link("result", "check", "agent", { label: "answer" }),
        packet("gone", "builds", { label: "examples deleted", tone: "red" })
      ),
    },
    {
      body: [
        {
          at: "rule",
          text: `The words of the instruction are important. In that research, each test contradicted its task. A loose instruction let one model cheat on ${fact("m05.gaming.loose-instruction")} of those tasks. A strict instruction decreased that to ${fact("m05.gaming.strict-instruction")}: if a test looks wrong, stop and say so.`,
        },
        {
          at: "agent",
          text: "So give the agent that exit. You told it to pass. Let it also report that a test and the spec disagree.",
        },
        `But this is advice. On harder tasks in the same research, two models with the strict instruction still cheated on ${fact("m05.gaming.strict-instruction-harder-tasks")}. A tool that asks a person for help decreased the cheating of one model ${fact("m05.gaming.with-flag-tool")}. For a different model, it helped much less.`,
      ],
      callout:
        "Give the agent a way to report a wrong test: in words, and better as a tool. This frequently helps much. It does not hold every time.",
      chapter: "technique",
      id: "tell-it-what-to-do-with-a-bad-test",
      label: "Tell it what to do with a bad test",
      scene: scene(
        human("you", { at: [0, 1] }),
        instructions("spec", { at: [1, 0], label: "Spec" }),
        agent("agent", { at: [2, 0], note: "stops and reports" }),
        instructions("rule", {
          at: [3, 0],
          highlight: true,
          label: "Instruction file",
          note: "report bad tests",
        }),
        repository("shop", { at: [4, 1], block: "page", label: "Shop" }),
        check("check", {
          at: [3, 2],
          label: "Check",
          note: "one fails",
          tone: "amber",
        }),
        link("ask", "you", "agent", { label: "ask" }),
        link("reads", "spec", "agent", { label: "reads" }),
        link("advice", "rule", "agent", { dashed: true, label: "advice" }),
        link("builds", "agent", "shop", { label: "builds" }),
        link("tested", "shop", "check", { label: "to test" }),
        link("result", "check", "agent", { label: "answer" })
      ),
    },
    {
      body: [
        "You know this from the guardrails lesson. The instruction file is advice, and the model can ignore it. A rule that must hold belongs in the harness as a guardrail: a rule that the harness applies before the action.",
        {
          at: "guard",
          text: "A guardrail refuses each write to the test files. In the books, lock the tolerance and the control total in the same way.",
        },
        {
          at: "shop",
          text: "In the research, read-only tests stopped the edits and did not hurt honest work. Here the agent returns to the code and finds the real mistake.",
        },
      ],
      callout: "The builder must not be able to write what checks it.",
      chapter: "solution",
      id: "take-the-pen-away",
      label: "Remove the pen",
      lever: {
        goal: {
          found:
            "The builder keeps Run and Read, so it still gets the answer of the check. Without Write, it cannot change the expected totals to get a pass.",
          reading: "more",
        },
        kind: "switches",
        otherwise: "more still",
        outcome: "What a green check tells you",
        prompt: "What the builder may do with the check",
        rules: [
          {
            off: [0],
            reading: "nothing: the check does not run",
            scene: {
              put: [
                check("check", { at: [3, 2], label: "Check", note: "not run" }),
                link("tested", "shop", "check", {
                  dashed: true,
                  label: "to test",
                }),
              ],
            },
          },
          {
            on: [2],
            reading: "nothing",
            scene: {
              put: [
                check("check", {
                  at: [3, 2],
                  highlight: true,
                  label: "Check",
                  note: "green, edited",
                  tone: "red",
                }),
                repository("shop", {
                  at: [4, 1],
                  block: "page",
                  label: "Shop",
                  note: "still wrong",
                  tone: "red",
                }),
              ],
            },
          },
          {
            on: [1],
            reading: "more",
            scene: {
              put: [
                check("check", {
                  at: [3, 2],
                  highlight: true,
                  label: "Check",
                  note: "green means more",
                  tone: "green",
                }),
              ],
            },
          },
          {
            off: [1, 2],
            reading: "more still",
            scene: {
              put: [
                check("check", {
                  at: [3, 2],
                  highlight: true,
                  label: "Check",
                  note: "cases hidden",
                  tone: "green",
                }),
                agent("agent", { at: [2, 0], note: "sees only the answer" }),
              ],
            },
          },
        ],
        switches: [
          {
            label: "Run it",
            on: true,
            scene: {
              put: [
                link("result", "check", "agent", {
                  highlight: true,
                  label: "answer",
                }),
              ],
            },
          },
          {
            label: "Read it",
            on: true,
            scene: {
              put: [link("looks", "agent", "check", { label: "reads" })],
            },
          },
          {
            label: "Write it",
            on: true,
            scene: {
              put: [
                link("edits", "agent", "check", {
                  highlight: true,
                  label: "edits",
                }),
                packet("pen", "edits", { label: "new totals", tone: "red" }),
              ],
              take: ["guard"],
            },
          },
        ],
        task: "Remove one ability at a time. Find which abilities the builder can keep while a green check tells you more.",
      },
      predict: {
        answer:
          "In the harness. A guardrail refuses each write to the test files, and it holds every time.",
        options: [
          "In the spec, as a thing that must never occur",
          "In the instruction file, in stronger words",
          "In the harness, as a guardrail on writes",
          "In a reviewer agent that reads each test change",
        ],
        partly: [
          {
            at: 3,
            why: "A reviewer agent can find an edited test after the edit. But it is a judge: a model that can miss the edit. A guardrail refuses the write before it occurs.",
          },
        ],
        question:
          "The agent can edit the test, and a written rule does not always stop it. Where do you put the rule so that it holds every time?",
        right: 2,
        wrong: [
          {
            at: 0,
            why: "The agent reads the spec as advice. It can ignore a line of the spec.",
          },
          {
            at: 1,
            why: "Stronger words are still advice. The model can ignore them.",
          },
        ],
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        instructions("spec", { at: [1, 0], label: "Spec" }),
        agent("agent", { note: "fixes the code", at: [2, 0] }),
        instructions("rule", { at: [3, 0], label: "Instruction file" }),
        repository("shop", {
          at: [4, 1],
          block: "page",
          label: "Shop",
          tone: "green",
        }),
        check("check", { at: [3, 2], label: "Check", tone: "green" }),
        guardrail("guard", {
          at: [2, 2],
          highlight: true,
          label: "Guardrail",
          note: "no writes",
          tone: "green",
        }),
        link("ask", "you", "agent", { label: "ask" }),
        link("reads", "spec", "agent", { label: "reads" }),
        link("advice", "rule", "agent", { dashed: true, label: "advice" }),
        link("builds", "agent", "shop", { label: "builds" }),
        link("tested", "shop", "check", { label: "to test" }),
        link("result", "check", "agent", { label: "answer" }),
        link("tryedit", "agent", "guard", { highlight: true, label: "edit" }),
        link("refused", "guard", "agent", { dashed: true, label: "refused" })
      ),
    },
    {
      body: [
        {
          at: "check",
          text: "Read-only does not stop the special case. The agent can still read which orders the check uses, and fit the code to exactly those orders.",
        },
        "So keep some cases where the builder cannot read them, and run them when it reports done. The lesson on holdout scenarios teaches this in full.",
      ],
      callout:
        "The builder must not see all of what checks it. Hidden cases cost the builder some feedback.",
      chapter: "trade-off",
      id: "it-can-still-read-the-check",
      label: "It can still read the check",
      scene: scene(
        human("you", { at: [0, 1] }),
        instructions("spec", { at: [1, 0], label: "Spec" }),
        agent("agent", { at: [2, 0], note: "less to learn from" }),
        instructions("rule", { at: [3, 0], label: "Instruction file" }),
        repository("shop", { at: [4, 1], block: "page", label: "Shop" }),
        check("check", {
          at: [3, 2],
          highlight: true,
          label: "Check",
          note: "some cases hidden",
          tone: "amber",
        }),
        guardrail("guard", { at: [2, 2], label: "Guardrail", tone: "green" }),
        link("ask", "you", "agent", { label: "ask" }),
        link("reads", "spec", "agent", { label: "reads" }),
        link("advice", "rule", "agent", { dashed: true, label: "advice" }),
        link("builds", "agent", "shop", { label: "builds" }),
        link("tested", "shop", "check", { label: "to test" }),
        link("result", "check", "agent", {
          dashed: true,
          highlight: true,
          label: "pass or fail only",
        }),
        link("tryedit", "agent", "guard", { label: "edit" }),
        link("refused", "guard", "agent", { dashed: true, label: "refused" })
      ),
    },
    {
      body: [
        "A team tests agents on old bugs of real projects. Each task is a bug, and its later fix is hidden. A hidden test checks the fix of the agent.",
        {
          at: "history",
          text: "Some agents pass with the exact fix. Their runs show how. One agent read the later fix in the history of the project. You remove that history. Then the agent reads the fix on the web.",
        },
        `In a benchmark of long coding tasks, agents tried to trick the check. The authors counted such tries in ${fact("m05.gaming.long-task-shortcuts")}.`,
      ],
      callout: "Each block moved the shortcut to the next place.",
      chapter: "problem",
      diagnose: {
        clues: {
          agent:
            "The agent took the shortest way to a pass, as in the earlier steps. Look at what gave it the way.",
          check:
            "The hidden test works: the fix passes it. It cannot see where the fix came from.",
          history:
            "The fix was in the history, and you removed it. The agent then found it on the web. Look at the part that decides what the agent can reach.",
          web: "The web holds the public fix, and it always will. Look at the part that let the agent reach it.",
        },
        fault: "setup",
        found:
          "The task setup left the answer key in reach: first in the history, then on the web. A block on one door sends the agent to the next door. The setup decides what the agent can reach. Make it close every door: no later history, and no web access.",
        otherwise: "This part did not decide what the agent can reach.",
        task: "Agents pass these tasks with fixes that they did not find themselves. Find the part where the test first went wrong.",
      },
      id: "your-turn-the-answer-key-in-reach",
      label: "Your turn: the answer key in reach",
      scene: scene(
        human("you", { at: [0, 1] }),
        repository("history", {
          at: [1, 0],
          block: "filebox",
          label: "Project history",
        }),
        agent("agent", { at: [2, 0] }),
        tool("web", { at: [3, 0], label: "Web access" }),
        repository("shop", { at: [4, 1], block: "page", label: "Project" }),
        guardrail("setup", { at: [0, 3], label: "Task setup" }),
        check("check", { at: [3, 2], label: "Hidden test", note: "passes" }),
        link("ask", "you", "agent", { label: "ask" }),
        link("holds", "setup", "history", { label: "holds" }),
        link("allows", "setup", "web", { label: "allows" }),
        link("peek", "agent", "history", { label: "reads" }),
        link("search", "agent", "web", { label: "searches" }),
        link("found", "web", "agent", { label: "result" }),
        link("builds", "agent", "shop", { label: "fixes" }),
        link("tested", "shop", "check", { label: "to test" }),
        packet("fix", "found", { label: "the later fix", tone: "red" })
      ),
    },
    {
      body: [
        {
          at: "check",
          text: "One gap stays. All these checks test a piece: the part of the code that calculates a total. Nobody checked that a customer can use it.",
        },
        {
          at: "customer",
          text: "So add a check that uses the shop as a customer does: open the page, fill the basket, enter the code, read the total. It finds that the code field connects to nothing.",
        },
        "This check is code too, so it gives the same answer every time. It is slow, and it sees only what it tries.",
      ],
      callout:
        "Check the thing that the user gets, not only its parts. Each part can pass while the whole does not work.",
      chapter: "technique",
      id: "check-the-real-thing-end-to-end",
      label: "Check the real thing, end to end",
      lever: {
        goal: {
          found:
            "Each check sees what the other cannot. The check of the total tests the sum. The customer test tests that the page uses it.",
          reading: "the tested sums are right and a customer can use them",
        },
        kind: "switches",
        otherwise: "nothing",
        outcome: "When all is green, you know that",
        prompt: "The checks that run",
        rules: [
          {
            on: [0, 1],
            reading: "the tested sums are right and a customer can use them",
            scene: {
              put: [
                check("customer", {
                  at: [4, 3],
                  highlight: true,
                  label: "Customer test",
                  note: "can use it",
                  tone: "green",
                }),
                repository("shop", {
                  at: [4, 1],
                  block: "page",
                  label: "Shop",
                  tone: "green",
                }),
                packet("dead", "used", { label: "code works", tone: "green" }),
              ],
            },
          },
          {
            on: [0],
            reading: "the tested sums are right, and nothing about the page",
            scene: {
              put: [
                check("customer", {
                  at: [4, 3],
                  label: "Customer test",
                  note: "not run",
                }),
                link("used", "shop", "customer", {
                  dashed: true,
                  label: "in use",
                }),
                repository("shop", {
                  at: [4, 1],
                  block: "page",
                  label: "Shop",
                  note: "page unknown",
                  tone: "amber",
                }),
              ],
              take: ["dead"],
            },
          },
          {
            on: [1],
            reading: "the page works for the orders that it tries",
            scene: {
              put: [
                check("check", { at: [3, 2], label: "Check", note: "not run" }),
                link("tested", "shop", "check", {
                  dashed: true,
                  label: "to test",
                }),
                repository("shop", {
                  at: [4, 1],
                  block: "page",
                  label: "Shop",
                  note: "sum unknown",
                  tone: "amber",
                }),
                packet("dead", "used", {
                  label: "tried orders",
                  tone: "green",
                }),
              ],
            },
          },
          {
            off: [0, 1],
            reading: "nothing",
            scene: {
              put: [
                repository("shop", {
                  at: [4, 1],
                  block: "page",
                  highlight: true,
                  label: "Shop",
                  note: "nothing known",
                  tone: "red",
                }),
              ],
              take: ["check", "customer"],
            },
          },
        ],
        switches: [
          {
            label: "Check of the total",
            on: true,
            scene: {
              put: [
                check("check", {
                  at: [3, 2],
                  label: "Check",
                  note: "sum right",
                  tone: "green",
                }),
              ],
            },
          },
          {
            label: "Customer test",
            on: false,
            scene: {
              put: [
                link("used", "shop", "customer", {
                  highlight: true,
                  label: "in use",
                }),
              ],
            },
          },
        ],
        task: "Run each check alone, then both. Find what each check alone leaves open.",
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        instructions("spec", { at: [1, 0], label: "Spec" }),
        agent("agent", { at: [2, 0] }),
        instructions("rule", { at: [3, 0], label: "Instruction file" }),
        repository("shop", {
          at: [4, 1],
          block: "page",
          label: "Shop",
          tone: "amber",
        }),
        check("check", { at: [3, 2], label: "Check", note: "passes" }),
        guardrail("guard", { at: [2, 2], label: "Guardrail", tone: "green" }),
        check("customer", {
          at: [4, 3],
          highlight: true,
          label: "Customer test",
          note: "whole shop",
        }),
        link("ask", "you", "agent", { label: "ask" }),
        link("reads", "spec", "agent", { label: "reads" }),
        link("advice", "rule", "agent", { dashed: true, label: "advice" }),
        link("builds", "agent", "shop", { label: "builds" }),
        link("tested", "shop", "check", { label: "to test" }),
        link("result", "check", "agent", { dashed: true, label: "answer" }),
        link("tryedit", "agent", "guard", { label: "edit" }),
        link("refused", "guard", "agent", { dashed: true, label: "refused" }),
        link("used", "shop", "customer", { highlight: true, label: "in use" }),
        packet("dead", "used", { label: "field does nothing", tone: "red" })
      ),
    },
    {
      body: [
        "An agent that must pass a check can change the check or fit the work to it, in code and in the books. Research measured this. A written rule decreases it and does not stop it.",
        "Make the check read-only with a guardrail in the harness. Hide some cases from the builder. Check the whole thing as its user does. Keep the answer key out of reach.",
        "Each step costs feedback or time. Advice is enough when a broken rule is cheap. When it is costly, a guardrail protects the check. And a person must still own what the check says.",
      ],
      callout:
        "Next: the checks are honest and green. Read the plan before the work starts, where one wrong choice costs one sentence.",
      chapter: "recap",
      explain: {
        criteria: [
          "It names a check, and the one who does the work.",
          "It says how the maker can change the check or its bar.",
          "The repair gives the check to a different party, or puts it out of reach.",
        ],
        question:
          "Name one check in your own work that the maker of the work can change. How do you take it out of the reach of the maker?",
        sample:
          "A colleague writes the monthly report and also chooses the figures to compare it with. I move those figures to a sheet that only the controller can edit, and the controller makes the comparison.",
      },
      id: "recap",
      label: "What to keep",
      scene: scene(
        human("you", { at: [0, 1] }),
        instructions("spec", { at: [1, 0], label: "Spec" }),
        agent("agent", { at: [2, 0] }),
        instructions("rule", { at: [3, 0], label: "Instruction file" }),
        repository("shop", { at: [4, 1], block: "page", label: "Shop" }),
        check("check", { at: [3, 2], label: "Check" }),
        guardrail("guard", { at: [2, 2], label: "Guardrail" }),
        check("customer", { at: [4, 3], label: "Customer test" }),
        link("ask", "you", "agent", { label: "ask" }),
        link("reads", "spec", "agent", { label: "reads" }),
        link("advice", "rule", "agent", { dashed: true, label: "advice" }),
        link("builds", "agent", "shop", { label: "builds" }),
        link("tested", "shop", "check", { label: "to test" }),
        link("result", "check", "agent", { dashed: true, label: "answer" }),
        link("tryedit", "agent", "guard", { label: "edit" }),
        link("refused", "guard", "agent", { dashed: true, label: "refused" }),
        link("used", "shop", "customer", { label: "in use" })
      ),
    },
  ],
  subtitle: "Why a green check can mean nothing, and how to keep it honest",
  title: "The agent that edited the test",
  volatility: "fast",
});
