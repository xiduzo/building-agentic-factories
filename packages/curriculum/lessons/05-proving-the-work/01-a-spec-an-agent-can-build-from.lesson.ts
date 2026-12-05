import { scene } from "@factories/scene/build";
import {
  agent,
  contextWindow,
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
  id: "a-spec-an-agent-can-build-from",
  metrics: [
    { id: "guesses", label: "Rules the agent has to guess" },
    { id: "corrections", label: "Corrections after the build" },
    { id: "lines", label: "Lines of spec to read" },
    { id: "missed", label: "Spec lines the agent missed" },
  ],
  minutes: 9,
  module: "05-proving-the-work",
  recall: [
    {
      answer:
        "What the agent could not know, and a definition of done. A request is clear to its writer. The agent guessed, and did not say which parts were guesses.",
      options: [
        "A longer text",
        "What the agent could not know, and how it will know that the work is done",
        "A stronger model",
      ],
      question:
        "You ask an agent for a summary of the leave policy. It is neat, and it leaves out the rule for part-time staff. What was missing in the request?",
      right: 1,
    },
    {
      answer:
        "What the agent can find. Write what it cannot know, when you accept the work and what must never occur. Size the spec to the task.",
      options: [
        "What the agent can find in the files",
        "The acceptance criteria",
        "What must never occur",
      ],
      question: "What do you leave out of a spec?",
      right: 0,
    },
  ],
  reviewedAt: "2026-12-04",
  steps: [
    {
      body: [
        "The harness around the agent is in place, and you test each part of it. Now look at the work that you give the agent.",
        "You run a small web shop. You ask your agent: add discount codes to the checkout.",
        "To you the request is complete. You know how discounts work in your shop. You used them for years.",
      ],
      callout:
        "A request is clear to the person who wrote it. That says nothing about the reader.",
      changed: [],
      chapter: "setup",
      id: "a-request-in-one-line",
      label: "A request in one line",
      metrics: { corrections: 0, guesses: 4, lines: 1, missed: 0 },
      scene: scene(
        human("you", { at: [0, 1] }),
        agent("agent", { at: [2, 1] }),
        contextWindow("input", { at: [3, 0], label: "Context", level: 0.1 }),
        repository("shop", { at: [4, 1], block: "page", label: "Shop" }),
        link("ask", "you", "agent", { label: "ask" }),
        link("holds", "input", "agent", { label: "reads" }),
        link("writes", "agent", "input", { label: "writes" }),
        link("builds", "agent", "shop", { dashed: true, label: "builds" }),
        packet("request", "ask", { label: "add discount codes" })
      ),
    },
    {
      body: [
        {
          at: "agent",
          text: "The agent reads the code of the shop and builds the feature. It reports that discount codes work. Nothing in the report sounds unsure.",
        },
        {
          at: "shop",
          text: "You try one code. The code also decreases the shipping cost. It works together with sale prices. A customer can use it again on every order.",
        },
      ],
      callout:
        "The agent did not know your rules, so it guessed. It did not tell you which parts were guesses.",
      changed: [
        "The agent built the feature",
        "The totals in the shop are wrong",
      ],
      chapter: "problem",
      id: "confident-and-wrong",
      label: "Confident and wrong",
      metrics: { corrections: 3, guesses: 4, lines: 1, missed: 0 },
      predict: {
        answer:
          "It guesses and reports that the work is done. The report does not say which parts are guesses.",
        options: [
          "It asks you for the rules",
          "It guesses and reports that the work is done",
          "It stops and reports that it cannot build the feature",
        ],
        question:
          "The agent has one line: add discount codes. The request does not give your rules for discounts. What does the agent do about the rules it does not know?",
        right: 1,
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        agent("agent", { at: [2, 1], note: "done" }),
        contextWindow("input", { at: [3, 0], label: "Context", level: 0.3 }),
        repository("shop", {
          at: [4, 1],
          block: "page",
          highlight: true,
          label: "Shop",
          note: "wrong totals",
          tone: "red",
        }),
        link("ask", "you", "agent", { label: "ask" }),
        link("holds", "input", "agent", { label: "reads" }),
        link("writes", "agent", "input", { label: "writes" }),
        link("builds", "agent", "shop", { highlight: true, label: "builds" }),
        packet("guess", "builds", { label: "guesses", tone: "red" })
      ),
    },
    {
      body: [
        {
          at: "agent",
          text: "An agent reads well what is there: the files, the patterns, the structure of other parts.",
        },
        {
          at: "you",
          text: "Your discount rules were in none of them. You agreed on them in a meeting.",
        },
        "Three questions find such gaps. What does the agent not know? How will it know that the work is done? What must never occur?",
      ],
      callout:
        "Write what the agent cannot find in the files. Omit what it can find.",
      changed: ["Nothing new in the drawing: the rules are only in your head"],
      chapter: "insight",
      id: "what-the-agent-could-not-see",
      label: "What the agent could not see",
      lever: {
        goal: {
          found:
            "No file holds this rule. Only you know it, so the agent can only guess it. Such knowledge belongs in your request.",
          reading: "only you know it",
        },
        kind: "choice",
        options: [
          {
            label: "Name of the price field",
            reading: "the agent can read it",
            spot: ["shop"],
          },
          {
            label: "How the cart adds prices",
            reading: "the agent can read it",
            spot: ["shop"],
          },
          {
            label: "One use for a customer",
            reading: "only you know it",
            spot: ["you"],
          },
        ],
        outcome: "Where it is",
        prompt: "The agent needs to know",
        task: "Pick each piece of knowledge. Find the piece that the agent cannot get from the files.",
      },
      metrics: { corrections: 3, guesses: 4, lines: 1, missed: 0 },
      scene: scene(
        human("you", { at: [0, 1], highlight: true, note: "knows the rules" }),
        agent("agent", { at: [2, 1], note: "cannot see them" }),
        contextWindow("input", { at: [3, 0], label: "Context", level: 0.3 }),
        repository("shop", {
          at: [4, 1],
          block: "page",
          label: "Shop",
          note: "wrong totals",
          tone: "red",
        }),
        link("ask", "you", "agent", { label: "ask" }),
        link("holds", "input", "agent", { label: "reads" }),
        link("writes", "agent", "input", { label: "writes" }),
        link("builds", "agent", "shop", { label: "builds" })
      ),
    },
    {
      body: [
        {
          at: "spec",
          text: "A spec is a short text that says what the agent must build. Your spec answers the three questions.",
        },
        "What the agent does not know: one code for each order, not on shipping, not on sale prices, one use for each customer. How it knows that the work is done: three example orders with the totals that they must give.",
        "What must never occur: a total below zero.",
      ],
      callout:
        "A spec says what the agent does not know, how it will know that the work is done, and what must never occur.",
      changed: ["You write a spec", "The spec goes into the context"],
      chapter: "technique",
      id: "three-answers-on-one-page",
      label: "Three answers on one page",
      lever: {
        goal: {
          found:
            "Each part closes one gap. The rules stop the guesses, the example orders define done, and the limit names what must never occur.",
          reading: "has all three answers",
        },
        kind: "switches",
        otherwise: "can let a total go below zero",
        outcome: "The agent",
        prompt: "The spec holds",
        rules: [
          { off: [0], reading: "guesses your rules" },
          { off: [1], reading: "cannot tell when the work is done" },
          { on: [0, 1, 2], reading: "has all three answers" },
        ],
        switches: [
          { label: "The four rules", on: false },
          { label: "Example orders", on: false },
          { label: "What must never occur", on: false },
        ],
        task: "Add the parts of the spec one at a time. Find what goes wrong when a part is not there.",
      },
      metrics: { corrections: 3, guesses: 0, lines: 12, missed: 0 },
      predict: {
        answer:
          "The rules that it cannot see, some example orders with the totals that they must give, and the things that must never occur.",
        options: [
          "Instructions for each line of the code",
          "The rules, example orders with their totals, and what must never occur",
          "Only the four rules",
        ],
        question:
          "The agent guessed four rules. What do you write so that it has nothing to guess and knows when the work is done?",
        right: 1,
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        instructions("spec", {
          at: [1, 0],
          highlight: true,
          label: "Spec",
          note: "three answers",
        }),
        agent("agent", { at: [2, 1] }),
        contextWindow("input", { at: [3, 0], label: "Context", level: 0.3 }),
        repository("shop", { at: [4, 1], block: "page", label: "Shop" }),
        link("ask", "you", "agent", { label: "ask" }),
        link("write", "you", "spec", { highlight: true, label: "writes" }),
        link("loads", "spec", "input", { dashed: true, label: "loads" }),
        link("holds", "input", "agent", { label: "reads" }),
        link("writes", "agent", "input", { label: "writes" }),
        link("builds", "agent", "shop", { dashed: true, label: "builds" })
      ),
    },
    {
      body: [
        {
          at: "spec",
          text: "The middle answer has a name: acceptance criteria. These are the tests that the result must pass before you accept it. Your three example orders with their totals are the acceptance criteria for the discount codes.",
        },
        "Now a different task. HR asks an agent for a summary of the expense policy for new staff. The same three questions find the gaps.",
        {
          at: "shop",
          text: "The HR spec has three lines. The readers are new staff, not managers. For each question that new staff asked last year, the summary gives the answer of the policy. The summary states no limit that the policy does not state.",
        },
      ],
      callout:
        "Acceptance criteria say when you accept the work. Write them for a summary as you write them for code.",
      changed: [
        "The task is now an HR summary",
        "The spec has the same three answers",
      ],
      chapter: "insight",
      id: "acceptance-criteria-for-a-summary",
      label: "Acceptance criteria, for code and for HR",
      lever: {
        goal: {
          found:
            "This line is the acceptance criterion. It is a test that the summary must pass before HR accepts it, as the example orders were for the shop.",
          reading: "when the work is done",
        },
        kind: "choice",
        options: [
          {
            label: "Readers are new staff",
            reading: "what the agent does not know",
            spot: ["you"],
          },
          {
            label: "Answers staff questions",
            reading: "when the work is done",
            spot: ["spec"],
          },
          {
            label: "No limit not in policy",
            reading: "what must never occur",
            spot: ["shop"],
          },
        ],
        outcome: "This line tells the agent",
        prompt: "The line of the HR spec",
        task: "Pick each line of the HR spec. Find the line that is an acceptance criterion.",
      },
      metrics: { corrections: 3, guesses: 0, lines: 12, missed: 0 },
      scene: scene(
        human("you", { at: [0, 1], label: "HR" }),
        instructions("spec", {
          at: [1, 0],
          highlight: true,
          label: "Spec",
          note: "for the summary",
        }),
        agent("agent", { at: [2, 1] }),
        contextWindow("input", { at: [3, 0], label: "Context", level: 0.3 }),
        repository("shop", {
          at: [4, 1],
          block: "page",
          highlight: true,
          label: "Summary",
          note: "expense policy",
        }),
        link("ask", "you", "agent", { label: "ask" }),
        link("write", "you", "spec", { label: "writes" }),
        link("loads", "spec", "input", { dashed: true, label: "loads" }),
        link("holds", "input", "agent", { label: "reads" }),
        link("writes", "agent", "input", { label: "writes" }),
        link("builds", "agent", "shop", { dashed: true, label: "drafts" })
      ),
    },
    {
      body: [
        "Often you do not know all the answers yet. Then change the roles. Tell the agent to interview you until it can write the spec.",
        {
          at: "agent",
          text: "The agent asks about the points that you left open. Can a customer combine two codes? What does an expired code do? Then it writes the spec to a file.",
        },
        {
          at: "input",
          text: "Start a new run with only that file. The context is clean. The agent knows what done means: the three example orders and their totals. It cannot check that itself yet.",
        },
      ],
      callout:
        "The spec is the handover: what the agent must build, and a written definition of done.",
      changed: [
        "The agent asks, you answer",
        "The agent writes the spec to a file",
        "A new run starts from the spec",
      ],
      chapter: "technique",
      id: "let-the-agent-interview-you",
      label: "Let the agent interview you, then start fresh",
      metrics: { corrections: 0, guesses: 0, lines: 12, missed: 0 },
      predict: {
        answer:
          "Only the spec file. It holds what the agent must build and when the work is done. The long talk only fills the window.",
        options: [
          "The full talk and the spec file",
          "Only the spec file",
          "Only the request in one line",
        ],
        question:
          "The agent interviewed you for a long time and wrote the spec to a file. You start a new run to build the feature. What do you put in its context?",
        right: 1,
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        instructions("spec", { at: [1, 0], label: "Spec" }),
        agent("agent", { at: [2, 1], note: "fresh start" }),
        contextWindow("input", { at: [3, 0], label: "Context", level: 0.15 }),
        repository("shop", {
          at: [4, 1],
          block: "page",
          highlight: true,
          label: "Shop",
          note: "built from the spec",
        }),
        link("ask", "you", "agent", { label: "answers" }),
        link("drafts", "agent", "spec", { label: "writes" }),
        link("loads", "spec", "input", { highlight: true, label: "loads" }),
        link("holds", "input", "agent", { label: "reads" }),
        link("writes", "agent", "input", { label: "writes" }),
        link("builds", "agent", "shop", { label: "builds" }),
        packet("handover", "loads", { label: "the spec", tone: "green" })
      ),
    },
    {
      body: [
        {
          at: "spec",
          text: `The short spec helped, so you write more. Some tools change each request into a set of long documents. One practitioner gave such a tool a small bug. The tool gave back ${fact("m05.spec.criteria-for-one-small-bug")} to read first.`,
        },
        {
          at: "you",
          text: "More text is more for you to review.",
        },
        {
          at: "agent",
          text: "The agent reads a spec as it reads an instruction file: as advice. The same practitioner often saw agents skip lines of a long spec.",
        },
      ],
      callout:
        "A spec costs time to read, for you and for the agent. Size it to the task. Length does not make the agent follow it.",
      changed: [
        "The spec is pages long",
        "The window is almost full",
        "The agent skips a rule",
      ],
      chapter: "trade-off",
      id: "the-spec-that-grew",
      label: "The spec that grew",
      lever: {
        goal: {
          found:
            "A short spec leaves less to skip and less for you to review. Size the spec to the task.",
          reading: 0,
        },
        kind: "dial",
        min: 1,
        outcome: "Spec lines the agent missed",
        prompt: "Give the agent a spec of {{value}} pages.",
        readings: [0, 0, 1, 2, 4, 5],
        start: 6,
        task: "The numbers are an example. Make the spec shorter, one page at a time. Find a length at which the agent misses no line.",
      },
      metrics: { corrections: 1, guesses: 0, lines: 300, missed: 5 },
      predict: {
        answer:
          "It skips some lines. The agent reads a spec as advice, and a longer spec gives it more lines to skip.",
        options: [
          "It follows each line, because each line is written",
          "It skips some lines",
          "It asks you which lines are important",
        ],
        question:
          "The short spec helped. Now you write a spec of many pages, with each detail in it. What does the agent do with the long spec?",
        right: 1,
      },
      scene: scene(
        human("you", { at: [0, 1], note: "still reading" }),
        instructions("spec", {
          at: [1, 0],
          highlight: true,
          label: "Spec",
          note: "pages long",
          tone: "red",
        }),
        agent("agent", { at: [2, 1], note: "skipped a rule" }),
        contextWindow("input", {
          at: [3, 0],
          label: "Context",
          level: 0.8,
          tone: "amber",
        }),
        repository("shop", {
          at: [4, 1],
          block: "page",
          label: "Shop",
          tone: "amber",
        }),
        link("ask", "you", "agent", { label: "ask" }),
        link("loads", "spec", "input", { highlight: true, label: "loads" }),
        link("holds", "input", "agent", { label: "reads" }),
        link("writes", "agent", "input", { label: "writes" }),
        link("builds", "agent", "shop", { label: "builds" }),
        packet("skipped", "builds", { label: "a rule missing", tone: "red" })
      ),
    },
    {
      body: [
        {
          at: "spec",
          text: "Some people go further. People edit only the spec, and agents make all other work from it. Practitioners disagree about this.",
        },
        "Doubters say that the same spec can give different work on each run. One practitioner saw this when she built from one spec several times.",
      ],
      callout:
        "A spec before the work is safe practice. The spec as the only source is an open bet.",
      changed: ["The spec is short again", "People edit only the spec?"],
      chapter: "trade-off",
      id: "is-the-spec-the-only-source",
      label: "Is the spec the only source?",
      metrics: { corrections: 0, guesses: 0, lines: 12, missed: 0 },
      scene: scene(
        human("you", { at: [0, 1] }),
        instructions("spec", {
          at: [1, 0],
          highlight: true,
          label: "Spec",
          note: "only source?",
        }),
        agent("agent", { at: [2, 1] }),
        contextWindow("input", { at: [3, 0], label: "Context", level: 0.15 }),
        repository("shop", {
          at: [4, 1],
          block: "page",
          label: "Shop",
          note: "never by hand?",
        }),
        link("ask", "you", "agent", { label: "ask" }),
        link("write", "you", "spec", { highlight: true, label: "edits" }),
        link("loads", "spec", "input", { label: "loads" }),
        link("holds", "input", "agent", { label: "reads" }),
        link("writes", "agent", "input", { label: "writes" }),
        link("builds", "agent", "shop", { dashed: true, label: "builds" })
      ),
    },
    {
      body: [
        "A vague request gives a confident wrong result. The agent fills every gap with a guess.",
        "A spec closes the gaps: what the agent does not know, how it will know that the work is done, what must never occur. The tests for done are the acceptance criteria, for code and for an HR summary.",
        "Let the agent interview you to find the gaps. Keep the spec short. The agent does not follow a long spec better.",
      ],
      callout:
        "Next: the spec says when the work is done. Give the agent a way to check that itself.",
      changed: [],
      chapter: "recap",
      explain: {
        criteria: [
          "It names something that the agent cannot find in the files.",
          "It says when the work is done, as something that a person or a check can decide.",
          "A different person can read it and accept or refuse the work.",
        ],
        question:
          "Think of a task that you can give to an agent this week. What does the agent not know, and how will it know that the work is done?",
        sample:
          "I want a summary of the complaints of last month. The agent does not know that we count a complaint one time for each customer, and that refunds are a group of their own. The work is done when each complaint is in one group and the groups add up to the total of the export.",
      },
      id: "recap",
      label: "What to keep",
      metrics: { corrections: 0, guesses: 0, lines: 12, missed: 0 },
      scene: scene(
        human("you", { at: [0, 1] }),
        instructions("spec", { at: [1, 0], label: "Spec" }),
        agent("agent", { at: [2, 1] }),
        contextWindow("input", { at: [3, 0], label: "Context", level: 0.15 }),
        repository("shop", { at: [4, 1], block: "page", label: "Shop" }),
        link("ask", "you", "agent", { label: "ask" }),
        link("loads", "spec", "input", { label: "loads" }),
        link("holds", "input", "agent", { label: "reads" }),
        link("writes", "agent", "input", { label: "writes" }),
        link("builds", "agent", "shop", { label: "builds" })
      ),
    },
  ],
  subtitle: "What to write down before the work starts, and when to stop",
  title: "A spec an agent can build from",
  volatility: "fast",
});
