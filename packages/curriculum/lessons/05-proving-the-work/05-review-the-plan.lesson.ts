import { scene } from "@factories/scene/build";
import {
  agent,
  check,
  human,
  instructions,
  link,
  packet,
  queue,
  repository,
} from "@factories/scene/kit";
import { defineLesson } from "../../src/define-lesson.ts";
import { fact } from "../../src/facts.ts";

export default defineLesson({
  difficulty: "intermediate",
  id: "review-the-plan",
  minutes: 9,
  module: "05-proving-the-work",
  recall: [
    {
      answer:
        "The decisions, the assumptions and the check of each step. Decisions steer the work, and a wrong assumption is cheapest to fix in the plan.",
      options: [
        "Each action in order, from the first to the last",
        "The first steps, because a wrong start costs the most",
        "The decisions, the assumptions and the checks",
      ],
      question:
        "You have ten minutes to review the plan of an agent before it starts. What do you read?",
      right: 2,
      wrong: [
        {
          at: 0,
          why: "Most lines are actions, and ten minutes do not cover them all. Actions seldom steer the work.",
        },
        {
          at: 1,
          why: "A wrong assumption can sit in any step. The place of a step in the plan does not tell you.",
        },
      ],
    },
    {
      answer:
        "When the task is small. Plan first when a wrong start is expensive. For a small task, the plan can cost more than the mistake.",
      options: [
        "When the task is large and has many steps",
        "When the task is small and a mistake is cheap",
        "When the agent runs on a strong model",
        "When the checks of the work are honest",
      ],
      question: "When is a plan before the work not worth its cost?",
      right: 1,
      wrong: [
        {
          at: 0,
          why: "In a large task a wrong start costs much work. There the plan is worth its cost.",
        },
        {
          at: 2,
          why: "A strong model can still build on a wrong assumption. The plan is where you see it.",
        },
        {
          at: 3,
          why: "Checks test what you thought of. They do not show a wrong choice before the work starts.",
        },
      ],
    },
  ],
  reviewedAt: "2026-12-04",
  steps: [
    {
      body: [
        "The agent completes the discount codes for your shop. The checks pass, and they are honest. Before the change reaches the shop, you review it.",
        {
          at: "diff",
          text: "The review shows a diff: each line that the agent added or removed. This diff is two thousand lines long.",
        },
      ],
      callout:
        "Checks test what you thought of. A review is for what you did not think of.",
      chapter: "setup",
      id: "green-checks-a-large-change",
      label: "Green checks, a large change",
      scene: scene(
        human("you", { at: [0, 1] }),
        agent("agent", { at: [2, 1] }),
        queue("diff", { at: [2, 2], label: "Diff", level: 0.9 }),
        repository("shop", { at: [4, 1], block: "page", label: "Shop" }),
        check("checks", { at: [4, 2], label: "Checks", tone: "green" }),
        link("ask", "you", "agent", { label: "ask" }),
        link("writes", "agent", "diff", { label: "writes" }),
        link("checked", "diff", "checks", { label: "to test" }),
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
          text: "Weeks later a customer complains about a price. The agent took the prices from the price list of last year. Hundreds of lines rest on that one choice.",
        },
      ],
      callout:
        "A review that nobody can complete gives approval without reading.",
      chapter: "problem",
      id: "too-much-to-read",
      label: "Too much to read",
      predict: {
        answer:
          "They read the start, skim the rest and approve. You know this from approval fatigue. A review that nobody can complete gives approval without reading.",
        options: [
          "They read each line, and their other work waits",
          "They read the start, skim the rest and approve",
          "They refuse it and ask for smaller changes",
        ],
        partly: [
          {
            at: 2,
            why: "A smaller change is easier to read, so this helps. But the agent makes the choice that hundreds of lines rest on before a diff exists. A review of the plan finds it there.",
          },
        ],
        question:
          "The diff is two thousand lines long, and the checks are green. Such a diff comes to a reviewer every day. What do most reviewers do with it?",
        right: 1,
        wrong: [
          {
            at: 0,
            why: "Nobody reads that much with care every day. After some days the reviewer only skims.",
          },
        ],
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
        check("checks", { at: [4, 2], label: "Checks", tone: "green" }),
        link("ask", "you", "agent", { label: "ask" }),
        link("writes", "agent", "diff", { label: "writes" }),
        link("checked", "diff", "checks", { label: "to test" }),
        link("review", "diff", "you", { label: "you read" }),
        link("merge", "diff", "shop", { highlight: true, label: "goes in" }),
        packet("unread", "merge", { label: "unread", tone: "red" })
      ),
    },
    {
      body: [
        {
          at: "plan",
          text: "You know plan mode from the lesson on hooks. A guardrail in the harness blocks edits, and the agent first writes a plan of one page. A wrong line in a plan becomes hundreds of wrong lines of work.",
        },
        {
          at: "you",
          text: "So the plan is where a little reading can change much work. But a plan is a page of confident text, and every line sounds right. This lesson is about how to read it.",
        },
      ],
      callout:
        "Read the plan before the work exists. The question is what to look for in it.",
      chapter: "technique",
      id: "ask-for-the-plan-before-the-work",
      label: "A plan first, as in plan mode",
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
        check("checks", { at: [4, 2], label: "Checks" }),
        link("ask", "you", "agent", { label: "ask" }),
        link("plans", "agent", "plan", { label: "plans" }),
        link("planreview", "plan", "you", {
          highlight: true,
          label: "you read",
        }),
        link("writes", "agent", "diff", { dashed: true, label: "waits" }),
        link("checked", "diff", "checks", { dashed: true, label: "to test" }),
        link("merge", "diff", "shop", { dashed: true, label: "goes in" })
      ),
    },
    {
      body: [
        {
          at: "plan",
          text: "Most lines of the plan are actions: open the checkout page, add a field for the code. Some lines are decisions: the plan had a choice between options, and it names only one.",
        },
        "For each decision, ask: what did the agent choose, and what else could it choose? If you choose differently, that is the line to change.",
      ],
      callout:
        "Actions are quick to read. Decisions steer the work. Find the lines where the plan chose.",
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
            scene: {
              put: [
                instructions("plan", {
                  at: [2, 0],
                  block: "checklist",
                  highlight: true,
                  label: "Plan",
                  note: "an action",
                  tone: "green",
                }),
                packet("line", "planreview", { label: "add a field" }),
              ],
            },
            spot: ["plan"],
          },
          {
            label: "Use the price list",
            reading: "a decision: which list?",
            scene: {
              put: [
                instructions("plan", {
                  at: [2, 0],
                  block: "checklist",
                  highlight: true,
                  label: "Plan",
                  note: "which list?",
                  tone: "amber",
                }),
                human("you", {
                  at: [0, 1],
                  highlight: true,
                  note: "a decision",
                }),
                packet("line", "planreview", {
                  label: "which list?",
                  tone: "red",
                }),
              ],
            },
            spot: ["plan"],
          },
          {
            label: "Show the new total",
            reading: "an action: little to check",
            scene: {
              put: [
                instructions("plan", {
                  at: [2, 0],
                  block: "checklist",
                  highlight: true,
                  label: "Plan",
                  note: "an action",
                  tone: "green",
                }),
                packet("line", "planreview", { label: "show the total" }),
              ],
            },
            spot: ["plan"],
          },
        ],
        outcome: "What kind of line it is",
        prompt: "The line of the plan",
        task: "Pick each line of the plan. Find the line where one choice steers the rest of the work.",
      },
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
        check("checks", { at: [4, 2], label: "Checks" }),
        link("ask", "you", "agent", { label: "ask" }),
        link("plans", "agent", "plan", { label: "plans" }),
        link("planreview", "plan", "you", {
          highlight: true,
          label: "you read",
        }),
        link("writes", "agent", "diff", { dashed: true, label: "waits" }),
        link("checked", "diff", "checks", { dashed: true, label: "to test" }),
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
          text: "Ask the agent to write its assumptions in the plan as a list, one on each line. Then you read a list, not a story. Here the list shows it: the folder holds the price list of last year.",
        },
        "You change one line: use the list of this year. The mistake costs one sentence, not a rebuild.",
      ],
      callout:
        "Ask for the assumptions as a list. A wrong assumption caught in the plan is the cheapest fix that you will make.",
      chapter: "technique",
      id: "read-the-assumptions",
      label: "Read the assumptions",
      predict: {
        answer:
          "That the list in the folder is current. Nothing in the plan says which year the list is from.",
        options: [
          "That the list in the folder is the current list",
          "That the agent has access to the shared folder",
          "That the discount codes need prices from a list",
        ],
        partly: [
          {
            at: 1,
            why: "The line assumes this too. But if it is wrong, the tool call fails at once and you see it. An old list gives wrong prices and no error.",
          },
        ],
        question:
          "One line of the plan says: take the prices from the price list in the shared folder. Which assumption in that line do you check first?",
        right: 0,
        wrong: [
          {
            at: 2,
            why: "The plan states this choice in the line itself. An assumption is a thing that the plan does not say.",
          },
        ],
      },
      scene: scene(
        human("you", { note: "change one line", at: [0, 1] }),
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
        check("checks", { at: [4, 2], label: "Checks" }),
        link("ask", "you", "agent", { label: "ask" }),
        link("plans", "agent", "plan", { label: "plans" }),
        link("planreview", "plan", "you", {
          highlight: true,
          label: "you read",
        }),
        link("writes", "agent", "diff", { dashed: true, label: "waits" }),
        link("checked", "diff", "checks", { dashed: true, label: "to test" }),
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
          text: "Each step of a good plan says how the agent will know that the step worked. For example: compare three prices in the shop with the price list of this year.",
        },
        {
          at: "checks",
          text: "A step with no check is a step that you must check yourself, after the work. The plan shows where the checks are, and where they are not.",
        },
        "The same holds outside software. A plan for offer letters to new hires: take each salary from the pay scale of this year. The check: each salary is inside the band of the role.",
      ],
      callout:
        "Read three things in a plan: the decisions, the assumptions and the check of each step. Skim the rest.",
      chapter: "technique",
      id: "read-what-each-step-checks",
      label: "Read what each step will check",
      lever: {
        goal: {
          found:
            "Each part gives you one more chance to see the old list. You see it as a choice, as an assumption, and as a check that fails before the work reaches the shop.",
          reading: "shows in three places",
        },
        kind: "switches",
        otherwise: "hides in a page of actions",
        outcome: "The old price list",
        prompt: "The plan lists",
        rules: [
          {
            on: [0, 1, 2],
            reading: "shows in three places",
            scene: {
              put: [
                human("you", {
                  at: [0, 1],
                  highlight: true,
                  note: "sees it three times",
                  tone: "green",
                }),
                packet("old", "checked", { label: "old prices", tone: "red" }),
              ],
            },
          },
          {
            on: [2],
            reading: "fails a check before it reaches the shop",
            scene: {
              put: [
                check("checks", {
                  at: [4, 2],
                  highlight: true,
                  label: "Checks",
                  note: "fails",
                  tone: "red",
                }),
                packet("old", "checked", { label: "old prices", tone: "red" }),
              ],
            },
          },
          {
            on: [1],
            reading: "shows as an assumption to test",
            scene: {
              put: [
                instructions("plan", {
                  at: [2, 0],
                  block: "checklist",
                  highlight: true,
                  label: "Plan",
                  note: "assumes this year",
                  tone: "amber",
                }),
                human("you", { at: [0, 1], note: "tests it" }),
              ],
            },
          },
          {
            on: [0],
            reading: "shows as a choice, if you ask",
            scene: {
              put: [
                instructions("plan", {
                  at: [2, 0],
                  block: "checklist",
                  highlight: true,
                  label: "Plan",
                  note: "a choice",
                  tone: "amber",
                }),
                human("you", { at: [0, 1], note: "if you ask" }),
              ],
            },
          },
          {
            off: [0, 1, 2],
            reading: "hides in a page of actions",
            scene: {
              put: [
                instructions("plan", {
                  at: [2, 0],
                  block: "checklist",
                  label: "Plan",
                  note: "only actions",
                  tone: "red",
                }),
                human("you", { at: [0, 1], note: "misses it" }),
                repository("shop", {
                  at: [4, 1],
                  block: "page",
                  label: "Shop",
                  note: "old prices",
                  tone: "red",
                }),
              ],
            },
          },
        ],
        switches: [
          {
            label: "Its decisions",
            on: false,
            scene: {
              put: [
                packet("choice", "planreview", { at: 0.2, label: "choice" }),
              ],
            },
          },
          {
            label: "Its assumptions",
            on: false,
            scene: {
              put: [
                packet("assume", "planreview", {
                  at: 0.6,
                  label: "assumption",
                }),
              ],
            },
          },
          {
            label: "A check for each step",
            on: false,
            scene: {
              put: [
                link("checked", "diff", "checks", {
                  highlight: true,
                  label: "to test",
                }),
              ],
            },
          },
        ],
        task: "Set a switch for each thing that the plan lists. Find the plan in which the old price list has the most places to show.",
      },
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
        check("checks", {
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
        link("checked", "diff", "checks", { dashed: true, label: "to test" }),
        link("merge", "diff", "shop", { dashed: true, label: "goes in" })
      ),
    },
    {
      body: [
        {
          at: "agent",
          text: `An approved plan is advice to the agent, as all text is. In a study from ${fact("m05.plan.compliance-study-date")}, coding agents did not always follow the plan that they got.`,
        },
        {
          at: "plan",
          text: "A plan can also look correct and rest on a wrong picture of your system. The same study found that a plan with a missing step can do more harm than no plan.",
        },
      ],
      callout:
        "A good plan does not prove good work. Keep the checks, and continue to look at the result.",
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
            scene: {
              put: [
                instructions("plan", {
                  at: [2, 0],
                  block: "checklist",
                  highlight: true,
                  label: "Plan",
                  note: "wrong step",
                  tone: "red",
                }),
                link("planreview", "plan", "you", {
                  highlight: true,
                  label: "you read",
                }),
                packet("drift", "planreview", {
                  label: "caught",
                  tone: "green",
                }),
              ],
            },
            spot: ["plan"],
          },
          {
            label: "Work not from the plan",
            reading: "the plan review cannot catch it",
            scene: {
              put: [
                check("checks", {
                  at: [4, 2],
                  highlight: true,
                  label: "Checks",
                  note: "must catch it",
                  tone: "amber",
                }),
              ],
            },
            spot: ["diff", "checks"],
          },
          {
            label: "A slip during the work",
            reading: "the plan review cannot catch it",
            scene: {
              put: [
                agent("agent", { at: [2, 1], note: "slips" }),
                check("checks", {
                  at: [4, 2],
                  highlight: true,
                  label: "Checks",
                  note: "must catch it",
                  tone: "amber",
                }),
                packet("drift", "writes", { label: "a slip", tone: "red" }),
              ],
            },
            spot: ["diff", "checks"],
          },
        ],
        outcome: "Result",
        prompt: "The mistake is",
        task: "Pick each mistake. Find a mistake that your review of the plan cannot catch.",
      },
      predict: {
        answer:
          "Only that the plan was sound. The work comes after your review, so keep the checks and look at the result.",
        options: [
          "That the work follows each step of the plan",
          "That the plan was sound, and nothing about the work",
          "That the work rests on no wrong assumption now",
        ],
        question:
          "You corrected the plan and approved it. Then the agent built from it. What does your approval of the plan prove about the work?",
        right: 1,
        wrong: [
          {
            at: 0,
            why: "The plan is advice to the agent. An agent does not always follow advice.",
          },
          {
            at: 2,
            why: "The agent makes new choices while it builds. Your review did not see them.",
          },
        ],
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
        check("checks", {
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
          label: "to test",
        }),
        link("review", "diff", "you", { label: "risky parts" }),
        link("merge", "diff", "shop", { dashed: true, label: "goes in" }),
        packet("drift", "writes", { label: "not in the plan", tone: "amber" })
      ),
    },
    {
      body: [
        "Many practitioners say that plan review works for them. Those are their own reports. This course found no controlled study of a plan that a person reviews, for agents that build software.",
        {
          at: "plan",
          text: `One small controlled study exists, for spreadsheet work, with ${fact("m05.plan.spreadsheet-study-size")}. With a plan, people corrected less after the work and used a little more time. The results were about equally good with and without a plan.`,
        },
      ],
      callout:
        "Plan first when a wrong start is expensive. For a small task, the plan can cost more than the mistake.",
      chapter: "trade-off",
      id: "what-nobody-has-measured-yet",
      label: "What nobody measured yet",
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
        check("checks", { at: [4, 2], label: "Checks" }),
        link("ask", "you", "agent", { label: "ask" }),
        link("plans", "agent", "plan", { label: "plans" }),
        link("planreview", "plan", "you", {
          highlight: true,
          label: "you read",
        }),
        link("writes", "agent", "diff", { dashed: true, label: "waits" }),
        link("checked", "diff", "checks", { label: "to test" }),
        link("review", "diff", "you", { label: "risky parts" }),
        link("merge", "diff", "shop", { dashed: true, label: "goes in" })
      ),
    },
    {
      body: [
        "You cannot read each changed line of each change. A review that you cannot complete becomes approval by habit.",
        "Review the short plan before the work. Read its decisions, its assumptions and the check of each step. Ask for the assumptions as a list.",
        "A plan review misses what occurs after it, so keep the checks and still look at the result. The evidence for plan review comes from practice. For coding agents, nobody measured it yet.",
      ],
      callout:
        "Next: a second agent reviews the result. It did not do the work and did not see your conversation.",
      chapter: "recap",
      id: "recap",
      label: "What to keep",
      scene: scene(
        human("you", { at: [0, 1] }),
        agent("agent", { at: [2, 1] }),
        instructions("plan", { at: [2, 0], block: "checklist", label: "Plan" }),
        queue("diff", { at: [2, 2], label: "Diff", level: 0.9 }),
        repository("shop", { at: [4, 1], block: "page", label: "Shop" }),
        check("checks", { at: [4, 2], label: "Checks" }),
        link("ask", "you", "agent", { label: "ask" }),
        link("plans", "agent", "plan", { label: "plans" }),
        link("planreview", "plan", "you", { label: "you read" }),
        link("writes", "agent", "diff", { label: "writes" }),
        link("checked", "diff", "checks", { label: "to test" }),
        link("review", "diff", "you", { label: "risky parts" }),
        link("merge", "diff", "shop", { label: "goes in" })
      ),
    },
  ],
  subtitle: "What to read in a plan, and what a plan review cannot catch",
  title: "Review the plan before the work",
  volatility: "fast",
});
