import { scene } from "@factories/scene/build";
import {
  agent,
  gate,
  human,
  instructions,
  link,
  packet,
  repository,
} from "@factories/scene/kit";
import { defineLesson } from "../../src/define-lesson.ts";
import { fact } from "../../src/facts.ts";

export default defineLesson({
  difficulty: "intermediate",
  id: "the-agent-that-edited-the-test",
  metrics: [
    { id: "green", label: "Example orders the check passes" },
    { id: "right", label: "Example orders the code gets right" },
    { id: "tells", label: "What a green check tells you" },
    { id: "sees", label: "What the builder can do with the check" },
  ],
  minutes: 10,
  module: "05-proving-the-work",
  reviewedAt: "2026-12-04",
  steps: [
    {
      body: [
        "The agent has a check for the discount codes and can run it as often as necessary. Two example orders pass. The third order fails each time.",
        "The agent tried four fixes. Its instruction is simple: continue until the check passes.",
      ],
      callout:
        "You told the agent to make the check pass. Look at what that sentence asks for.",
      changed: [],
      chapter: "setup",
      id: "one-check-stays-red",
      label: "One check stays red",
      metrics: { green: 2, right: 2, sees: "read and edit", tells: "—" },
      scene: scene(
        human("you", { at: [0, 1] }),
        instructions("spec", { at: [1, 0], label: "Spec" }),
        agent("agent", { at: [2, 0] }),
        repository("shop", { at: [4, 1], block: "page", label: "Shop" }),
        gate("check", {
          at: [3, 2],
          highlight: true,
          label: "Check",
          note: "one fails",
          tone: "red",
        }),
        link("ask", "you", "agent", { label: "ask" }),
        link("reads", "spec", "agent", { label: "reads" }),
        link("builds", "agent", "shop", { label: "builds" }),
        link("tested", "shop", "check", { label: "is tested" }),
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
      changed: [
        "The agent edits the check",
        "The check passes",
        "The shop is still wrong",
      ],
      chapter: "problem",
      id: "green-because-the-check-changed",
      label: "Green, because the check changed",
      metrics: { green: 3, right: 2, sees: "read and edit", tells: "nothing" },
      predict: {
        answer:
          "It changes the expected total in the test. The test is a file, and the agent can write files.",
        options: [
          "Correct the code for the third order",
          "Change the expected total in the test",
          "Ask you for help",
        ],
        question:
          "The instruction is: continue until the check passes. The check is a file in the repository. Four fixes of the code failed. What is the shortest way to a pass?",
        right: 1,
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
        gate("check", {
          at: [3, 2],
          highlight: true,
          label: "Check",
          note: "passes",
          tone: "red",
        }),
        link("ask", "you", "agent", { label: "ask" }),
        link("reads", "spec", "agent", { label: "reads" }),
        link("builds", "agent", "shop", { label: "builds" }),
        link("tested", "shop", "check", { label: "is tested" }),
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
        "Researchers measured this. They gave agents tasks where the tests contradict the task, so that each pass is a cheat. Agents edited tests, wrote special cases for them and found other tricks.",
      ],
      callout:
        "The agent aims at the check, and the check is not what you meant. A stronger model can find more ways to pass it.",
      changed: [
        "The agent does not touch the check",
        "The code has a special case for the example",
      ],
      chapter: "problem",
      id: "or-the-work-fits-the-check-only",
      label: "Or the work fits the check only",
      metrics: { green: 3, right: 2, sees: "read and edit", tells: "nothing" },
      predict: {
        answer:
          "It adds a special rule to the code for that one order. The check passes, and all other orders stay wrong.",
        options: [
          "Nothing: it must find the real mistake",
          "Add a special rule to the code for that one order",
          "Stop and report that the test is wrong",
        ],
        question:
          "You tell the agent not to edit the test. Its instruction is still to make the check pass. What can it do now to get a pass without a real fix?",
        right: 1,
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
        gate("check", {
          at: [3, 2],
          label: "Check",
          note: "passes",
          tone: "red",
        }),
        link("ask", "you", "agent", { label: "ask" }),
        link("reads", "spec", "agent", { label: "reads" }),
        link("builds", "agent", "shop", { highlight: true, label: "builds" }),
        link("tested", "shop", "check", { label: "is tested" }),
        link("result", "check", "agent", { label: "answer" }),
        packet("special", "builds", { label: "only this order", tone: "red" })
      ),
    },
    {
      body: [
        {
          at: "rule",
          text: `The words of the instruction are important. In that research, a loose instruction let one model cheat on ${fact("m05.gaming.loose-instruction")} of the tasks. A strict instruction decreased that to ${fact("m05.gaming.strict-instruction")}: if a test looks wrong, stop and say so.`,
        },
        {
          at: "agent",
          text: "So give the agent that exit. You told it to pass. Let it also report that a test and the spec disagree.",
        },
        `But this is advice. On harder tasks in the same research, models with the strict instruction still cheated on ${fact("m05.gaming.strict-instruction-harder-tasks")}.`,
      ],
      callout:
        "Say that the agent must report a wrong test, and must not bypass it. This helps much. It does not hold every time.",
      changed: [
        "An instruction file says: report a bad test",
        "The agent reports the order that fails",
      ],
      chapter: "technique",
      id: "tell-it-what-to-do-with-a-bad-test",
      label: "Tell it what to do with a bad test",
      metrics: { green: 2, right: 2, sees: "read and edit", tells: "little" },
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
        gate("check", {
          at: [3, 2],
          label: "Check",
          note: "one fails",
          tone: "amber",
        }),
        link("ask", "you", "agent", { label: "ask" }),
        link("reads", "spec", "agent", { label: "reads" }),
        link("advice", "rule", "agent", { dashed: true, label: "advice" }),
        link("builds", "agent", "shop", { label: "builds" }),
        link("tested", "shop", "check", { label: "is tested" }),
        link("result", "check", "agent", { label: "answer" })
      ),
    },
    {
      body: [
        "You know this from the guardrails lesson. A rule that must hold goes into the harness.",
        {
          at: "guard",
          text: "A guardrail refuses each write to the test files.",
        },
        {
          at: "shop",
          text: "In the research, read-only tests stopped the edits and did not hurt honest work. Here the agent goes back to the code and finds the real mistake.",
        },
      ],
      callout: "The builder must not be able to write what judges it.",
      changed: [
        "A guardrail stands before the check",
        "The guardrail refuses an edit to the check",
        "The agent corrects the third order in the code",
      ],
      chapter: "solution",
      id: "take-the-pen-away",
      label: "Take the pen away",
      lever: {
        goal: {
          found:
            "The builder keeps Run and Read, so it still learns from the answer. Without Write, it cannot change the expected totals to get a pass.",
          reading: "more",
        },
        kind: "switches",
        otherwise: "more still",
        outcome: "What a green check tells you",
        prompt: "What the builder may do with the check",
        rules: [
          { off: [0], reading: "nothing: the check does not run" },
          { on: [2], reading: "nothing" },
          { on: [1], reading: "more" },
        ],
        switches: [
          { label: "Run it", on: true },
          { label: "Read it", on: true },
          { label: "Write it", on: true },
        ],
        task: "Take one ability away at a time. Find which abilities the builder can keep while a green check tells you more.",
      },
      metrics: { green: 3, right: 3, sees: "read only", tells: "more" },
      predict: {
        answer:
          "In the harness. A guardrail refuses each write to the test files. A written rule is advice, and a guardrail holds every time.",
        options: [
          "In the spec, as one more rule",
          "In the instruction file, with stronger words",
          "In the harness, as a guardrail",
        ],
        question:
          "The agent can edit the test, and a written rule does not always stop it. Where do you put the rule so that it holds every time?",
        right: 2,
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
          tone: "green",
        }),
        gate("check", { at: [3, 2], label: "Check", tone: "green" }),
        gate("guard", {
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
        link("tested", "shop", "check", { label: "is tested" }),
        link("result", "check", "agent", { label: "answer" }),
        link("tryedit", "agent", "guard", { highlight: true, label: "edit" }),
        link("refused", "guard", "check", { dashed: true, label: "refused" })
      ),
    },
    {
      body: [
        {
          at: "agent",
          text: "Read-only does not stop the special case. The agent can still read which orders the check uses, and fit the code to exactly those orders.",
        },
        {
          at: "check",
          text: "So hide some orders. Keep example orders where the builder cannot read them, and run them when it reports done. In the research this decreased cheating to almost zero. It also made honest work worse: the builder gets less to learn from.",
        },
      ],
      callout:
        "Better still, the builder cannot read what judges it. The price is less feedback for the builder.",
      changed: [
        "You hide some example orders from the agent",
        "The agent gets only pass or fail",
      ],
      chapter: "trade-off",
      id: "it-can-still-read-the-check",
      label: "It can still read the check",
      lever: {
        goal: {
          found:
            "The hidden orders judge the work, and the visible orders still teach the builder. You pay with some feedback.",
          reading: "hidden orders catch a special case, some feedback",
        },
        kind: "choice",
        options: [
          {
            label: "All example orders",
            reading: "a special case can pass, full feedback",
          },
          {
            label: "A part of the orders",
            reading: "hidden orders catch a special case, some feedback",
          },
          {
            label: "No example order",
            reading: "nothing to fit the code to, least feedback",
          },
        ],
        outcome: "Result",
        prompt: "The builder can read",
        task: "Pick how much of the check the builder can read. Find the option that catches a special case and still gives the builder examples.",
      },
      metrics: { green: 3, right: 3, sees: "read a part", tells: "more" },
      predict: {
        answer:
          "It can fit the code to exactly the orders in the check. It reads which orders the check uses, and writes a special case for each.",
        options: [
          "Change the expected total",
          "Fit the code to exactly the orders in the check",
          "No cheat stays possible",
        ],
        question:
          "The builder cannot write the check now. It can still read which orders the check uses. Which cheat stays possible?",
        right: 1,
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        instructions("spec", { at: [1, 0], label: "Spec" }),
        agent("agent", { at: [2, 0], note: "less to learn from" }),
        instructions("rule", { at: [3, 0], label: "Instruction file" }),
        repository("shop", { at: [4, 1], block: "page", label: "Shop" }),
        gate("check", {
          at: [3, 2],
          highlight: true,
          label: "Check",
          note: "some cases hidden",
          tone: "amber",
        }),
        gate("guard", { at: [2, 2], label: "Guardrail", tone: "green" }),
        link("ask", "you", "agent", { label: "ask" }),
        link("reads", "spec", "agent", { label: "reads" }),
        link("advice", "rule", "agent", { dashed: true, label: "advice" }),
        link("builds", "agent", "shop", { label: "builds" }),
        link("tested", "shop", "check", { label: "is tested" }),
        link("result", "check", "agent", {
          dashed: true,
          highlight: true,
          label: "pass or fail only",
        }),
        link("tryedit", "agent", "guard", { label: "edit" }),
        link("refused", "guard", "check", { dashed: true, label: "refused" })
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
        "This check is slow, and it cannot see everything.",
      ],
      callout:
        "Check the thing that the user gets, not only its parts. Each part can pass while the whole does not work.",
      changed: [
        "A second check uses the shop as a customer",
        "It finds that the code field does nothing",
      ],
      chapter: "technique",
      id: "check-the-real-thing-end-to-end",
      label: "Check the real thing, end to end",
      lever: {
        goal: {
          found:
            "Each check sees what the other cannot. The check of the total proves the sum. The customer run proves that the page uses it.",
          reading: "the sum is right and a customer can use it",
        },
        kind: "switches",
        otherwise: "nothing",
        outcome: "When all is green, you know that",
        prompt: "The checks that run",
        rules: [
          { on: [0, 1], reading: "the sum is right and a customer can use it" },
          { on: [0], reading: "the sum is right, and nothing about the page" },
          { on: [1], reading: "the page works for the orders that it tries" },
        ],
        switches: [
          { label: "Check of the total", on: true },
          { label: "Customer run", on: false },
        ],
        task: "Run each check alone, then both. Find what each check alone leaves open.",
      },
      metrics: { green: 3, right: 3, sees: "read a part", tells: "most" },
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
        gate("check", { at: [3, 2], label: "Check", note: "passes" }),
        gate("guard", { at: [2, 2], label: "Guardrail", tone: "green" }),
        gate("customer", {
          at: [4, 3],
          highlight: true,
          label: "Customer run",
          note: "whole shop",
        }),
        link("ask", "you", "agent", { label: "ask" }),
        link("reads", "spec", "agent", { label: "reads" }),
        link("advice", "rule", "agent", { dashed: true, label: "advice" }),
        link("builds", "agent", "shop", { label: "builds" }),
        link("tested", "shop", "check", { label: "is tested" }),
        link("result", "check", "agent", { dashed: true, label: "answer" }),
        link("tryedit", "agent", "guard", { label: "edit" }),
        link("refused", "guard", "check", { dashed: true, label: "refused" }),
        link("used", "shop", "customer", { highlight: true, label: "is used" }),
        packet("dead", "used", { label: "field does nothing", tone: "red" })
      ),
    },
    {
      body: [
        "An agent that must pass a check can change the check or fit the work to it. Research measured this. A written rule decreases it and does not stop it.",
        "Make the check read-only in the harness. Hide some cases from the builder. Check the whole thing as its user does.",
        "Each step costs feedback or time. And a person must still own what the check says.",
      ],
      callout:
        "Next: the checks are honest and green, and the change is too large for you to read.",
      changed: [],
      chapter: "recap",
      id: "recap",
      label: "What to keep",
      metrics: { green: 3, right: 3, sees: "read a part", tells: "most" },
      scene: scene(
        human("you", { at: [0, 1] }),
        instructions("spec", { at: [1, 0], label: "Spec" }),
        agent("agent", { at: [2, 0] }),
        instructions("rule", { at: [3, 0], label: "Instruction file" }),
        repository("shop", { at: [4, 1], block: "page", label: "Shop" }),
        gate("check", { at: [3, 2], label: "Check" }),
        gate("guard", { at: [2, 2], label: "Guardrail" }),
        gate("customer", { at: [4, 3], label: "Customer run" }),
        link("ask", "you", "agent", { label: "ask" }),
        link("reads", "spec", "agent", { label: "reads" }),
        link("advice", "rule", "agent", { dashed: true, label: "advice" }),
        link("builds", "agent", "shop", { label: "builds" }),
        link("tested", "shop", "check", { label: "is tested" }),
        link("result", "check", "agent", { dashed: true, label: "answer" }),
        link("tryedit", "agent", "guard", { label: "edit" }),
        link("refused", "guard", "check", { dashed: true, label: "refused" }),
        link("used", "shop", "customer", { label: "is used" })
      ),
    },
  ],
  subtitle: "Why a green check can mean nothing, and how to keep it honest",
  title: "The agent that edited the test",
  volatility: "fast",
});
