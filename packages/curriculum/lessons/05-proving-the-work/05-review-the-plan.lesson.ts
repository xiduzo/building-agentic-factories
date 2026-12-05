import { scene } from "@factories/scene/build";
import {
  agent,
  gate,
  human,
  instructions,
  link,
  packet,
  queue,
  repository,
} from "@factories/scene/kit";
import { defineLesson } from "../../src/define-lesson.ts";

export default defineLesson({
  difficulty: "intermediate",
  id: "review-the-plan",
  metrics: [
    { id: "first", label: "Lines in your first review" },
    { id: "wrong", label: "Lines built on a wrong choice" },
    { id: "wait", label: "Wait before work starts", unit: "min" },
    { id: "caught", label: "The wrong choice is caught" },
  ],
  minutes: 9,
  module: "05-proving-the-work",
  recall: [
    {
      answer:
        "The decisions, the assumptions and the checks. Actions are quick to read. Decisions steer the work.",
      options: [
        "Each action, from top to bottom",
        "Only the last step",
        "The decisions, the assumptions and the check of each step",
      ],
      question:
        "You have ten minutes to review the plan of an agent before it starts. What do you read?",
      right: 2,
    },
    {
      answer:
        "For a small task. Plan first when a wrong start is expensive. A plan can cost more than the mistake.",
      options: [
        "When the task is large",
        "When the task is small, and a mistake is cheap to repair",
        "When the agent is new",
      ],
      question: "When is a plan before the work not worth its cost?",
      right: 1,
    },
  ],
  reviewedAt: "2026-12-04",
  steps: [
    {
      body: [
        "The agent completes the discount codes for your shop. The checks pass, and they are honest. Before the change goes into the shop, you review it.",
        {
          at: "diff",
          text: "The review shows a diff: each line that the agent added or removed. This diff is two thousand lines long.",
        },
      ],
      callout:
        "Checks test what you thought of. A review is for what you did not think of.",
      changed: [],
      chapter: "setup",
      id: "green-checks-a-large-change",
      label: "Green checks, a large change",
      metrics: { caught: "—", first: 2000, wait: 0, wrong: 0 },
      scene: scene(
        human("you", { at: [0, 1] }),
        agent("agent", { at: [2, 1] }),
        queue("diff", { at: [2, 2], label: "Diff", level: 0.9 }),
        repository("shop", { at: [4, 1], block: "page", label: "Shop" }),
        gate("checks", { at: [4, 2], label: "Checks", tone: "green" }),
        link("ask", "you", "agent", { label: "ask" }),
        link("writes", "agent", "diff", { label: "writes" }),
        link("checked", "diff", "checks", { label: "is tested" }),
        link("review", "diff", "you", { label: "you read" }),
        link("merge", "diff", "shop", { dashed: true, label: "goes in" })
      ),
    },
    {
      body: [
        {
          at: "you",
          text: "You cannot read two thousand lines with care, not every day. You read the start, scroll through the rest and approve. You know this from approval fatigue.",
        },
        {
          at: "shop",
          text: "Weeks later a customer complains about a price. The agent took the prices from last year's price list. Hundreds of lines rest on that one choice.",
        },
      ],
      callout:
        "A review that nobody can complete gives approval without reading.",
      changed: [
        "You skim and approve",
        "The diff goes into the shop unread",
        "A wrong choice is inside",
      ],
      chapter: "problem",
      id: "too-much-to-read",
      label: "Too much to read",
      metrics: { caught: "after weeks", first: 2000, wait: 0, wrong: 600 },
      predict: {
        answer:
          "You read the start, scroll through the rest and approve. Nobody can read that much with care every day. You know this from approval fatigue.",
        options: [
          "You read each line with care",
          "You read the start, scroll through the rest and approve",
          "You refuse the change",
        ],
        question:
          "The diff is two thousand lines long, and the checks are green. Such a diff comes to you every day. What do you do with it?",
        right: 1,
      },
      scene: scene(
        human("you", { at: [0, 1], note: "skims", tone: "red" }),
        agent("agent", { at: [2, 1] }),
        queue("diff", {
          at: [2, 2],
          highlight: true,
          label: "Diff",
          level: 0.9,
          tone: "red",
        }),
        repository("shop", {
          at: [4, 1],
          block: "page",
          label: "Shop",
          note: "wrong choice inside",
          tone: "red",
        }),
        gate("checks", { at: [4, 2], label: "Checks", tone: "green" }),
        link("ask", "you", "agent", { label: "ask" }),
        link("writes", "agent", "diff", { label: "writes" }),
        link("checked", "diff", "checks", { label: "is tested" }),
        link("review", "diff", "you", { label: "you read" }),
        link("merge", "diff", "shop", { highlight: true, label: "goes in" }),
        packet("unread", "merge", { label: "unread", tone: "red" })
      ),
    },
    {
      body: [
        {
          at: "plan",
          text: "You know plan mode from the lesson on hooks. The harness blocks edits, and the agent first writes a plan of one page. A wrong line in a plan becomes hundreds of wrong lines of work.",
        },
        {
          at: "you",
          text: "So the plan is where your reading counts most. But a plan is a page of confident text, and every line sounds right. This lesson is about how to read it.",
        },
      ],
      callout:
        "Read the plan before the work exists. The question is what to look for in it.",
      changed: [
        "The agent writes a plan first",
        "You read the plan",
        "No work exists yet",
      ],
      chapter: "technique",
      id: "ask-for-the-plan-before-the-work",
      label: "A plan first, as in plan mode",
      metrics: { caught: "—", first: 50, wait: 10, wrong: 0 },
      scene: scene(
        human("you", { at: [0, 1], highlight: true }),
        agent("agent", { at: [2, 1] }),
        instructions("plan", {
          at: [2, 0],
          block: "checklist",
          highlight: true,
          label: "Plan",
          note: "one page",
        }),
        queue("diff", { at: [2, 2], label: "Diff", level: 0, note: "empty" }),
        repository("shop", { at: [4, 1], block: "page", label: "Shop" }),
        gate("checks", { at: [4, 2], label: "Checks" }),
        link("ask", "you", "agent", { label: "ask" }),
        link("plans", "agent", "plan", { label: "plans" }),
        link("planreview", "plan", "you", {
          highlight: true,
          label: "you read",
        }),
        link("writes", "agent", "diff", { dashed: true, label: "waits" }),
        link("checked", "diff", "checks", { dashed: true, label: "is tested" }),
        link("merge", "diff", "shop", { dashed: true, label: "goes in" })
      ),
    },
    {
      body: [
        {
          at: "plan",
          text: "Most lines of the plan are actions: open the checkout page, add a field for the code. Some lines are decisions: the plan had a choice between options, and it names only one.",
        },
        "For each decision, ask: what did the agent choose, and what else could it choose? A decision that you would make differently is the line to change.",
      ],
      callout:
        "Actions are quick to read. Decisions steer the work. Find the lines where the plan made a choice.",
      changed: ["You read the plan line by line"],
      chapter: "technique",
      id: "read-the-decisions",
      label: "Read the decisions",
      lever: {
        goal: {
          found:
            "This line chooses a source for all prices. The plan does not say which list, or from which year. A wrong choice here spreads into every total.",
          reading: "a decision: which list?",
        },
        kind: "choice",
        options: [
          {
            label: "Add a field for codes",
            reading: "an action: little to check",
            spot: ["plan"],
          },
          {
            label: "Use the price list",
            reading: "a decision: which list?",
            spot: ["plan"],
          },
          {
            label: "Show the new total",
            reading: "an action: little to check",
            spot: ["plan"],
          },
        ],
        outcome: "What kind of line it is",
        prompt: "The line of the plan",
        task: "Pick each line of the plan. Find the line where one choice steers the rest of the work.",
      },
      metrics: { caught: "—", first: 50, wait: 10, wrong: 0 },
      scene: scene(
        human("you", { at: [0, 1] }),
        agent("agent", { at: [2, 1] }),
        instructions("plan", {
          at: [2, 0],
          block: "checklist",
          highlight: true,
          label: "Plan",
          note: "which choices?",
        }),
        queue("diff", { at: [2, 2], label: "Diff", level: 0, note: "empty" }),
        repository("shop", { at: [4, 1], block: "page", label: "Shop" }),
        gate("checks", { at: [4, 2], label: "Checks" }),
        link("ask", "you", "agent", { label: "ask" }),
        link("plans", "agent", "plan", { label: "plans" }),
        link("planreview", "plan", "you", {
          highlight: true,
          label: "you read",
        }),
        link("writes", "agent", "diff", { dashed: true, label: "waits" }),
        link("checked", "diff", "checks", { dashed: true, label: "is tested" }),
        link("merge", "diff", "shop", { dashed: true, label: "goes in" })
      ),
    },
    {
      body: [
        {
          at: "plan",
          text: "An assumption is a thing that the plan treats as true and does not say. The line about the price list assumes that the list in the shared folder is current.",
        },
        {
          at: "agent",
          text: "Ask the agent to write its assumptions in the plan as a list, one on each line. Then you read a list, not a story. Here the list shows it: the folder holds last year's price list.",
        },
        "You change one line: use this year's list. The mistake costs one sentence, not a rebuild.",
      ],
      callout:
        "Ask for the assumptions as a list. A wrong assumption caught in the plan is the cheapest fix that you will make.",
      changed: [
        "The plan lists its assumptions",
        "You change one line",
        "The agent uses this year's list",
      ],
      chapter: "technique",
      id: "read-the-assumptions",
      label: "Read the assumptions",
      metrics: { caught: "before the work", first: 50, wait: 10, wrong: 0 },
      predict: {
        answer:
          "That the list in the folder is this year's list. Nothing in the plan says which year the list is from, and last year's list is in the same folder.",
        options: [
          "That the list in the folder is this year's list",
          "That the agent can read the folder",
          "That the shop sells products",
        ],
        question:
          "One line of the plan says: take the prices from the price list in the shared folder. What does that line treat as true without saying it?",
        right: 0,
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        agent("agent", { at: [2, 1] }),
        instructions("plan", {
          at: [2, 0],
          block: "checklist",
          highlight: true,
          label: "Plan",
          note: "assumes this year",
          tone: "green",
        }),
        queue("diff", { at: [2, 2], label: "Diff", level: 0, note: "empty" }),
        repository("shop", { at: [4, 1], block: "page", label: "Shop" }),
        gate("checks", { at: [4, 2], label: "Checks" }),
        link("ask", "you", "agent", { label: "ask" }),
        link("plans", "agent", "plan", { label: "plans" }),
        link("planreview", "plan", "you", {
          highlight: true,
          label: "you read",
        }),
        link("writes", "agent", "diff", { dashed: true, label: "waits" }),
        link("checked", "diff", "checks", { dashed: true, label: "is tested" }),
        link("merge", "diff", "shop", { dashed: true, label: "goes in" }),
        packet("fix", "planreview", {
          label: "one line changed",
          tone: "green",
        })
      ),
    },
    {
      body: [
        {
          at: "plan",
          text: "Each step of a good plan says how the agent will know that the step worked. For example: compare three prices in the shop with this year's price list.",
        },
        {
          at: "checks",
          text: "A step with no check is a step that you must check yourself, after the work. The plan shows where the checks are, and where they are not.",
        },
        "The same holds outside software. A plan for offer letters to new hires: take each salary from this year's pay scale. The check: each salary is inside the band of the role.",
      ],
      callout:
        "Read three things in a plan: the decisions, the assumptions and the check of each step. Skim the rest.",
      changed: ["Each step of the plan names its check"],
      chapter: "technique",
      id: "read-what-each-step-checks",
      label: "Read what each step will check",
      lever: {
        goal: {
          found:
            "Each part gives you one more chance to see the old list: as a choice, as an assumption, and as a check that fails before the work goes in.",
          reading: "shows in three places",
        },
        kind: "switches",
        otherwise: "hides in a page of actions",
        outcome: "Last year's price list",
        prompt: "The plan lists",
        rules: [
          { on: [0, 1, 2], reading: "shows in three places" },
          { on: [2], reading: "fails a check before it goes in" },
          { on: [1], reading: "shows as an assumption to test" },
          { on: [0], reading: "shows as a choice, if you ask" },
        ],
        switches: [
          { label: "Its decisions", on: false },
          { label: "Its assumptions", on: false },
          { label: "A check for each step", on: false },
        ],
        task: "Switch on what the plan lists. Find the plan in which the old price list has the most places to show.",
      },
      metrics: { caught: "before the work", first: 50, wait: 10, wrong: 0 },
      scene: scene(
        human("you", { at: [0, 1] }),
        agent("agent", { at: [2, 1] }),
        instructions("plan", {
          at: [2, 0],
          block: "checklist",
          highlight: true,
          label: "Plan",
          note: "a check per step",
          tone: "green",
        }),
        queue("diff", { at: [2, 2], label: "Diff", level: 0, note: "empty" }),
        repository("shop", { at: [4, 1], block: "page", label: "Shop" }),
        gate("checks", {
          at: [4, 2],
          highlight: true,
          label: "Checks",
          note: "named in the plan",
        }),
        link("ask", "you", "agent", { label: "ask" }),
        link("plans", "agent", "plan", { label: "plans" }),
        link("planreview", "plan", "you", {
          highlight: true,
          label: "you read",
        }),
        link("writes", "agent", "diff", { dashed: true, label: "waits" }),
        link("checked", "diff", "checks", { dashed: true, label: "is tested" }),
        link("merge", "diff", "shop", { dashed: true, label: "goes in" })
      ),
    },
    {
      body: [
        {
          at: "agent",
          text: "An approved plan is advice to the agent, as all text is. In one study, agents did not always follow the plan that they got.",
        },
        {
          at: "plan",
          text: "A plan can also look correct and rest on a wrong picture of your system. The same study found that a plan with a missing step can do more harm than no plan.",
        },
      ],
      callout:
        "A good plan does not prove good work. Keep the checks, and continue to look at the result.",
      changed: [
        "The plan is approved",
        "The work leaves the plan at one point",
        "The checks test the work, not the plan",
      ],
      chapter: "trade-off",
      id: "what-a-plan-review-cannot-catch",
      label: "What a plan review cannot catch",
      lever: {
        goal: {
          found:
            "A plan review ends before the work starts. A mistake that the agent makes during the work is in no plan. The checks and the result must show it.",
          reading: "the plan review cannot catch it",
        },
        kind: "choice",
        options: [
          {
            label: "A wrong step in the plan",
            reading: "the plan review can catch it",
            spot: ["plan"],
          },
          {
            label: "Work not from the plan",
            reading: "the plan review cannot catch it",
            spot: ["diff", "checks"],
          },
          {
            label: "A slip during the work",
            reading: "the plan review cannot catch it",
            spot: ["diff", "checks"],
          },
        ],
        outcome: "Result",
        prompt: "The mistake is",
        task: "Pick each mistake. Find a mistake that your review of the plan cannot catch.",
      },
      metrics: { caught: "before the work", first: 50, wait: 10, wrong: 0 },
      predict: {
        answer:
          "Nothing yet. The plan is advice to the agent, and the work comes after your review.",
        options: [
          "The work follows the plan",
          "Nothing yet: the plan is advice, and the work comes after it",
          "The work has no mistakes",
        ],
        question:
          "You corrected the plan and approved it. Then the agent built from it. What does your approval of the plan prove about the work?",
        right: 1,
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        agent("agent", { at: [2, 1], note: "leaves the plan" }),
        instructions("plan", {
          at: [2, 0],
          block: "checklist",
          label: "Plan",
          note: "approved",
          tone: "green",
        }),
        queue("diff", {
          at: [2, 2],
          highlight: true,
          label: "Diff",
          level: 0.9,
          tone: "amber",
        }),
        repository("shop", { at: [4, 1], block: "page", label: "Shop" }),
        gate("checks", {
          at: [4, 2],
          highlight: true,
          label: "Checks",
          note: "still needed",
        }),
        link("ask", "you", "agent", { label: "ask" }),
        link("plans", "agent", "plan", { dashed: true, label: "plans" }),
        link("planreview", "plan", "you", { label: "you read" }),
        link("writes", "agent", "diff", { highlight: true, label: "writes" }),
        link("checked", "diff", "checks", {
          highlight: true,
          label: "is tested",
        }),
        link("review", "diff", "you", { label: "risky parts" }),
        link("merge", "diff", "shop", { dashed: true, label: "goes in" }),
        packet("drift", "writes", { label: "not in the plan", tone: "amber" })
      ),
    },
    {
      body: [
        "Many practitioners say that plan review works for them. Those are their own reports. No controlled study yet compares a plan first with a direct start for agents that build software.",
        {
          at: "plan",
          text: "One small controlled study exists, for spreadsheet work. With a plan, people corrected less after the work and used more time before it. The results were about equally good with and without a plan.",
        },
      ],
      callout:
        "Plan first when a wrong start is expensive. For a small task, the plan can cost more than the mistake.",
      changed: ["The plan costs time before any work starts"],
      chapter: "trade-off",
      id: "what-nobody-has-measured-yet",
      label: "What nobody measured yet",
      metrics: { caught: "before the work", first: 50, wait: 10, wrong: 0 },
      scene: scene(
        human("you", { at: [0, 1], note: "waits" }),
        agent("agent", { at: [2, 1] }),
        instructions("plan", {
          at: [2, 0],
          block: "checklist",
          highlight: true,
          label: "Plan",
          note: "costs time",
          tone: "amber",
        }),
        queue("diff", { at: [2, 2], label: "Diff", level: 0.2 }),
        repository("shop", { at: [4, 1], block: "page", label: "Shop" }),
        gate("checks", { at: [4, 2], label: "Checks" }),
        link("ask", "you", "agent", { label: "ask" }),
        link("plans", "agent", "plan", { label: "plans" }),
        link("planreview", "plan", "you", {
          highlight: true,
          label: "you read",
        }),
        link("writes", "agent", "diff", { dashed: true, label: "waits" }),
        link("checked", "diff", "checks", { label: "is tested" }),
        link("review", "diff", "you", { label: "risky parts" }),
        link("merge", "diff", "shop", { dashed: true, label: "goes in" })
      ),
    },
    {
      body: [
        "You cannot read each changed line of each change. A review that you cannot complete becomes approval by habit.",
        "Review the short plan before the work. Read its decisions, its assumptions and the check of each step. Ask for the assumptions as a list.",
        "A plan review misses what occurs after it. The evidence for it comes from practice. No measurement exists yet.",
      ],
      callout:
        "Next: a second agent reviews the result. It did not do the work and did not see your conversation.",
      changed: [],
      chapter: "recap",
      id: "recap",
      label: "What to keep",
      metrics: { caught: "before the work", first: 50, wait: 10, wrong: 0 },
      scene: scene(
        human("you", { at: [0, 1] }),
        agent("agent", { at: [2, 1] }),
        instructions("plan", { at: [2, 0], block: "checklist", label: "Plan" }),
        queue("diff", { at: [2, 2], label: "Diff", level: 0.9 }),
        repository("shop", { at: [4, 1], block: "page", label: "Shop" }),
        gate("checks", { at: [4, 2], label: "Checks" }),
        link("ask", "you", "agent", { label: "ask" }),
        link("plans", "agent", "plan", { label: "plans" }),
        link("planreview", "plan", "you", { label: "you read" }),
        link("writes", "agent", "diff", { label: "writes" }),
        link("checked", "diff", "checks", { label: "is tested" }),
        link("review", "diff", "you", { label: "risky parts" }),
        link("merge", "diff", "shop", { label: "goes in" })
      ),
    },
  ],
  subtitle: "Where the reading of a person helps most",
  title: "Review the plan, not the diff",
  volatility: "fast",
});
