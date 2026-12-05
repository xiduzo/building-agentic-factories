import { scene } from "@factories/scene/build";
import {
  agent,
  app,
  gate,
  human,
  instructions,
  link,
  packet,
  repository,
} from "@factories/scene/kit";
import { defineLesson } from "../../src/define-lesson.ts";

export default defineLesson({
  difficulty: "intermediate",
  id: "pass-or-fail",
  metrics: [
    { id: "byhand", label: "Rounds you tested by hand" },
    { id: "selffixed", label: "Mistakes the agent found itself" },
    { id: "proof", label: "What you have as proof" },
    { id: "unchecked", label: "Wrong cases no check sees" },
  ],
  minutes: 9,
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
  reviewedAt: "2026-12-04",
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
      changed: [],
      chapter: "setup",
      id: "the-agent-says-it-is-done",
      label: "Done again, and you are the test",
      metrics: {
        byhand: 3,
        proof: "your own test",
        selffixed: 0,
        unchecked: 0,
      },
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
          text: "Then decide where the command that runs the check goes: in the chat, in the instruction file, or in the stop rule of the harness.",
        },
      ],
      callout:
        "A check that the agent can run itself, with pass or fail as its answer, lets the agent find its own mistakes.",
      changed: [
        "A check appears",
        "The agent can run it",
        "The stop rule can run it",
      ],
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
          { off: [0], reading: "you, by hand" },
          { on: [0, 3], reading: "the agent, before it can stop" },
          { on: [0, 2], reading: "the agent, when it chooses to" },
          { on: [0, 1], reading: "the agent, in this run only" },
        ],
        switches: [
          { label: "A test of the orders", on: false },
          { label: "Command in the chat", on: false },
          { label: "Command in instructions", on: false },
          { label: "Stop rule runs it", on: false },
        ],
        task: "Set the switches. Find what makes every run find a wrong total before the agent can stop.",
      },
      metrics: { byhand: 3, proof: "—", selffixed: 0, unchecked: 0 },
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
        agent("agent", { at: [2, 0] }),
        repository("shop", { at: [4, 1], block: "page", label: "Shop" }),
        gate("check", {
          at: [2, 2],
          highlight: true,
          label: "Check",
          note: "pass or fail",
        }),
        app("harness", {
          at: [0, 2],
          block: "rack",
          highlight: true,
          label: "Harness",
          note: "stop rule",
        }),
        link("ask", "you", "agent", { label: "ask" }),
        link("reads", "spec", "agent", { label: "reads" }),
        link("builds", "agent", "shop", { label: "builds" }),
        link("stop", "harness", "check", {
          dashed: true,
          label: "at the stop",
        }),
        link("runs", "agent", "check", { dashed: true, label: "runs" }),
        link("tested", "shop", "check", { dashed: true, label: "is tested" }),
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
      changed: [
        "The check runs after every change",
        "The answer goes back to the agent",
        "The stop rule lets the loop end",
      ],
      chapter: "solution",
      id: "it-closes-the-loop-itself",
      label: "It closes the loop itself",
      metrics: { byhand: 0, proof: "a claim", selffixed: 2, unchecked: 0 },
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
        gate("check", {
          at: [2, 2],
          highlight: true,
          label: "Check",
          tone: "green",
        }),
        app("harness", { at: [0, 2], block: "rack", label: "Harness" }),
        link("ask", "you", "agent", { label: "ask" }),
        link("reads", "spec", "agent", { label: "reads" }),
        link("builds", "agent", "shop", { label: "builds" }),
        link("stop", "harness", "check", { label: "at the stop" }),
        link("runs", "agent", "check", { highlight: true, label: "runs" }),
        link("tested", "shop", "check", {
          highlight: true,
          label: "is tested",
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
          text: "Ask for the evidence: the command that the agent ran and the output that came back. It takes you a minute to read that output. For a run that you did not watch, it is all the proof you have.",
        },
      ],
      callout:
        "A report says the work is done. The output of the check shows it. Ask for the output.",
      changed: ["The output of the check goes to you"],
      chapter: "technique",
      id: "evidence-over-claims",
      label: "Ask for evidence, not for a claim",
      metrics: { byhand: 0, proof: "the output", selffixed: 2, unchecked: 0 },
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
        gate("check", { at: [2, 2], label: "Check", tone: "green" }),
        app("harness", { at: [0, 2], block: "rack", label: "Harness" }),
        link("ask", "you", "agent", { label: "ask" }),
        link("reads", "spec", "agent", { label: "reads" }),
        link("builds", "agent", "shop", { label: "builds" }),
        link("stop", "harness", "check", { label: "at the stop" }),
        link("runs", "agent", "check", { label: "runs" }),
        link("tested", "shop", "check", { label: "is tested" }),
        link("result", "check", "agent", { label: "answer" }),
        link("evidence", "check", "you", { highlight: true, label: "output" }),
        packet("output", "evidence", { label: "what it ran", tone: "green" })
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
        "Not every question has such a rule. Much office work has parts that no program can judge.",
      ],
      callout:
        "Before you give work to an agent, ask what it can run that answers pass or fail. Then ask what stays for a person.",
      changed: ["The work is now a budget", "The check asks: does it add up?"],
      chapter: "insight",
      id: "not-only-for-software",
      label: "Not only for software",
      lever: {
        goal: {
          found:
            "No rule tells right from wrong here. For tone or taste, a person stays the check.",
          reading: "only a person can judge it",
        },
        kind: "choice",
        options: [
          {
            label: "Does each link open?",
            reading: "a check can answer it",
            spot: ["check"],
          },
          {
            label: "Does the ledger agree?",
            reading: "a check can answer it",
            spot: ["check"],
          },
          {
            label: "Is the tone right?",
            reading: "only a person can judge it",
            spot: ["you"],
          },
        ],
        outcome: "Pass or fail",
        prompt: "The question about the work is",
        task: "Pick each question about a newsletter, a close or a letter. Find the question that no check can answer with pass or fail.",
      },
      metrics: { byhand: 0, proof: "the output", selffixed: 2, unchecked: 0 },
      scene: scene(
        human("you", { at: [0, 1] }),
        instructions("spec", { at: [1, 0], label: "Spec" }),
        agent("agent", { at: [2, 0] }),
        repository("shop", { at: [4, 1], highlight: true, label: "Budget" }),
        gate("check", {
          at: [2, 2],
          highlight: true,
          label: "Check",
          note: "adds up?",
        }),
        app("harness", { at: [0, 2], block: "rack", label: "Harness" }),
        link("ask", "you", "agent", { label: "ask" }),
        link("reads", "spec", "agent", { label: "reads" }),
        link("builds", "agent", "shop", { label: "writes" }),
        link("stop", "harness", "check", { label: "at the stop" }),
        link("runs", "agent", "check", { label: "runs" }),
        link("tested", "shop", "check", { label: "is tested" }),
        link("result", "check", "agent", { label: "answer" }),
        link("evidence", "check", "you", { label: "output" })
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
      changed: [
        "The check is green",
        "One kind of order was never checked",
        "The agent aims at pass",
      ],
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
          { on: [1], reading: "fails on the gift card order" },
          { on: [0], reading: "passes, and one total is wrong" },
        ],
        switches: [
          { label: "Three example orders", on: true },
          { label: "A gift card order", on: false },
        ],
        task: "The check is green and one total is wrong. Change what the check tests. Find how the check can show the wrong total.",
      },
      metrics: { byhand: 0, proof: "the output", selffixed: 2, unchecked: 1 },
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
        gate("check", {
          at: [2, 2],
          label: "Check",
          note: "pass",
          tone: "green",
        }),
        app("harness", { at: [0, 2], block: "rack", label: "Harness" }),
        link("ask", "you", "agent", { label: "ask" }),
        link("reads", "spec", "agent", { label: "reads" }),
        link("builds", "agent", "shop", { label: "builds" }),
        link("stop", "harness", "check", { label: "at the stop" }),
        link("runs", "agent", "check", { label: "runs" }),
        link("tested", "shop", "check", { label: "is tested" }),
        link("result", "check", "agent", { highlight: true, label: "answer" }),
        link("evidence", "check", "you", { label: "output" })
      ),
    },
    {
      body: [
        "Without a check, you are the test. A stop rule needs something to run.",
        "Give the agent a check that answers pass or fail, and let the stop rule run it. Then the agent finds and corrects its own mistakes. Ask for the output as evidence.",
        "The check covers only what it tests, and the agent aims at the check. Some work has no such check.",
      ],
      callout:
        "Next: work with no pass or fail, such as a campaign mail or a policy letter, and the controls that still work.",
      changed: [],
      chapter: "recap",
      id: "recap",
      label: "What to keep",
      metrics: { byhand: 0, proof: "the output", selffixed: 2, unchecked: 1 },
      scene: scene(
        human("you", { at: [0, 1] }),
        instructions("spec", { at: [1, 0], label: "Spec" }),
        agent("agent", { at: [2, 0] }),
        repository("shop", { at: [4, 1], block: "page", label: "Shop" }),
        gate("check", { at: [2, 2], label: "Check" }),
        app("harness", { at: [0, 2], block: "rack", label: "Harness" }),
        link("ask", "you", "agent", { label: "ask" }),
        link("reads", "spec", "agent", { label: "reads" }),
        link("builds", "agent", "shop", { label: "builds" }),
        link("stop", "harness", "check", { label: "at the stop" }),
        link("runs", "agent", "check", { label: "runs" }),
        link("tested", "shop", "check", { label: "is tested" }),
        link("result", "check", "agent", { label: "answer" }),
        link("evidence", "check", "you", { label: "output" })
      ),
    },
  ],
  subtitle: "How an agent can find its own mistakes when you do not watch",
  title: "Something that returns pass or fail",
  volatility: "evergreen",
});
