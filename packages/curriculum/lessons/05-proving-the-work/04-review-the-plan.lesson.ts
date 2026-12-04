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
          text: "Weeks later a customer changes her own discount. The agent chose to calculate the discount in the browser of the customer. Hundreds of lines rest on that one choice.",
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
        "A mistake can start in three places: in a line of the work, in a line of a plan, or in the idea of how the system works.",
        {
          at: "agent",
          text: "The agent made its choice early, before it wrote most of the work.",
        },
        "The early texts are also the shortest texts. A plan is a page. The work is a pile.",
      ],
      callout: "Put your reading where one sentence decides hundreds of lines.",
      changed: ["Nothing new in the drawing: the choice was made early"],
      chapter: "insight",
      id: "where-a-mistake-is-cheapest",
      label: "Where a mistake is cheapest",
      lever: {
        goal: {
          found:
            "A wrong idea of the system gives a wrong plan, and a wrong line in a plan becomes hundreds of wrong lines of work. The early mistakes cost the most.",
          reading: "more still than a wrong plan",
        },
        kind: "choice",
        options: [
          {
            label: "A line of the work",
            reading: "one wrong line",
            spot: ["diff"],
          },
          {
            label: "A line of the plan",
            reading: "hundreds of wrong lines of work",
            spot: ["agent"],
          },
          {
            label: "The idea of the system",
            reading: "more still than a wrong plan",
            spot: ["agent"],
          },
        ],
        outcome: "What goes wrong",
        prompt: "The mistake starts in",
        task: "Pick each place. Find the place where one mistake spreads the most.",
      },
      metrics: { caught: "after weeks", first: 2000, wait: 0, wrong: 600 },
      scene: scene(
        human("you", { at: [0, 1] }),
        agent("agent", { at: [2, 1], highlight: true, note: "chose early" }),
        queue("diff", { at: [2, 2], label: "Diff", level: 0.9, tone: "red" }),
        repository("shop", {
          at: [4, 1],
          block: "page",
          label: "Shop",
          tone: "red",
        }),
        gate("checks", { at: [4, 2], label: "Checks", tone: "green" }),
        link("ask", "you", "agent", { label: "ask" }),
        link("writes", "agent", "diff", { highlight: true, label: "writes" }),
        link("checked", "diff", "checks", { label: "is tested" }),
        link("review", "diff", "you", { label: "you read" }),
        link("merge", "diff", "shop", { label: "goes in" })
      ),
    },
    {
      body: [
        {
          at: "plan",
          text: "Ask the agent for a plan first: a short text with the steps that it will take, the parts that it will change and how it will check each step.",
        },
        {
          at: "agent",
          text: "The harness can enforce the order. In plan mode the agent can read and think. It can change nothing until you approve the plan.",
        },
      ],
      callout:
        "Review the short text that steers the work, before the work exists.",
      changed: [
        "The agent writes a plan first",
        "You read the plan",
        "No work exists yet",
      ],
      chapter: "technique",
      id: "ask-for-the-plan-before-the-work",
      label: "Ask for the plan before the work",
      metrics: { caught: "—", first: 200, wait: 10, wrong: 0 },
      predict: {
        answer:
          "A short plan, before the work starts: the steps, the parts that will change and the check for each step.",
        options: [
          "The first part of the diff, after the work",
          "A short plan, before the work starts",
          "A summary of the diff by the agent, after the work",
        ],
        question:
          "You cannot read the full change, and the costly mistake was one early choice. What can you read as an alternative, and when?",
        right: 1,
      },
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
        link("plans", "agent", "plan", { highlight: true, label: "plans" }),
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
          text: "You read the plan in ten minutes. Step three says: calculate the discount in the browser. You change it to the server and approve.",
        },
        {
          at: "diff",
          text: "The agent builds from the plan. The diff is as long as before. Now you know what must be in it, and you compare the risky parts with the plan.",
        },
      ],
      callout:
        "A mistake caught in the plan costs one sentence. The same mistake caught in the work costs a rebuild.",
      changed: [
        "You change one line of the plan",
        "The agent builds from the approved plan",
        "The shop gets the right choice",
      ],
      chapter: "solution",
      id: "one-line-changed-before-it-cost-anything",
      label: "One line, changed before it cost anything",
      lever: {
        goal: {
          found:
            "Each line that the agent writes on a wrong choice is a line to build again. Before the work starts, the count is zero.",
          reading: 0,
        },
        kind: "dial",
        min: 0,
        outcome: "Lines built on a wrong choice",
        prompt:
          "You catch the wrong choice after {{value}} hundred lines of work.",
        readings: [0, 100, 200, 300, 400, 500, 600],
        start: 6,
        task: "The numbers are an example. Move the moment at which you catch the wrong choice. Find the moment at which no line rests on it.",
      },
      metrics: { caught: "before the work", first: 200, wait: 10, wrong: 0 },
      scene: scene(
        human("you", { at: [0, 1] }),
        agent("agent", { at: [2, 1] }),
        instructions("plan", {
          at: [2, 0],
          block: "checklist",
          highlight: true,
          label: "Plan",
          note: "approved",
          tone: "green",
        }),
        queue("diff", { at: [2, 2], label: "Diff", level: 0.9 }),
        repository("shop", {
          at: [4, 1],
          block: "page",
          label: "Shop",
          tone: "green",
        }),
        gate("checks", { at: [4, 2], label: "Checks", tone: "green" }),
        link("ask", "you", "agent", { label: "ask" }),
        link("plans", "agent", "plan", { label: "plans" }),
        link("planreview", "plan", "you", { label: "you read" }),
        link("writes", "agent", "diff", { label: "writes" }),
        link("checked", "diff", "checks", { label: "is tested" }),
        link("review", "diff", "you", { label: "risky parts" }),
        link("merge", "diff", "shop", { label: "goes in" }),
        packet("fix", "planreview", {
          label: "one line changed",
          tone: "green",
        })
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
      metrics: { caught: "before the work", first: 200, wait: 10, wrong: 0 },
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
      metrics: { caught: "before the work", first: 200, wait: 10, wrong: 0 },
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
        "A wrong line in a plan becomes hundreds of wrong lines of work. So review the short plan before the work, and compare the result with it.",
        "A plan review misses what occurs after it. The evidence for it comes from practice. No measurement exists yet.",
      ],
      callout:
        "Next: a second agent reviews the result. It did not do the work and did not see your conversation.",
      changed: [],
      chapter: "recap",
      id: "recap",
      label: "What to keep",
      metrics: { caught: "before the work", first: 200, wait: 10, wrong: 0 },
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
