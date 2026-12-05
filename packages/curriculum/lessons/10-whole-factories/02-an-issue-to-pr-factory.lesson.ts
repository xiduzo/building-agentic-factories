import { scene } from "@factories/scene/build";
import {
  agent,
  check,
  human,
  link,
  packet,
  queue,
  station,
  system,
} from "@factories/scene/kit";
import { defineLesson } from "../../src/define-lesson.ts";
import { fact } from "../../src/facts.ts";

export default defineLesson({
  difficulty: "advanced",
  id: "an-issue-to-pr-factory",
  minutes: 9,
  module: "10-whole-factories",
  recall: [
    {
      answer:
        "The team does not read it. A factory that the team did not ask for makes work that the team will not read. Ownership comes before tooling.",
      options: [
        "The checks become too slow",
        "The team does not read the output",
        "The agents stop",
      ],
      question:
        "A person builds a small factory alone and points it at the backlog of the team. The checks pass. What breaks first?",
      right: 1,
    },
    {
      answer:
        "Small, well-scoped input. The size of the input decides how much rework the factory makes.",
      options: [
        "Small, well-scoped input",
        "A stronger model",
        "A second reviewer agent",
      ],
      question: "What is the cheapest quality control of a factory?",
      right: 0,
    },
  ],
  reviewedAt: "2026-12-04",
  steps: [
    {
      body: [
        {
          at: "issues",
          text: "You work in a small team. The backlog is full of small issues. An issue is a written request in the place where the team tracks its work.",
        },
        {
          at: "open",
          text: "The team wants a small factory. The factory takes an issue and makes a pull request: a proposed change that waits for a merge.",
        },
        "This is a capstone. You design a whole factory from parts that you already know, and you make the decisions one at a time.",
      ],
      callout:
        "A design starts from a brief: the input, the output, and who is responsible for it.",
      chapter: "setup",
      id: "the-brief",
      label: "The brief",
      scene: scene(
        queue("issues", {
          at: [0, 1],
          highlight: true,
          label: "Issues",
          level: 0.7,
        }),
        check("checks", { at: [4, 1], label: "Checks" }),
        queue("open", { at: [5, 1], label: "Pull requests", level: 0 }),
        human("team", { at: [5, 0], block: "team", label: "Team" }),
        link("gap", "issues", "checks", { dashed: true, label: "?" }),
        link("pr", "checks", "open"),
        link("merge", "open", "team", { label: "merge" })
      ),
    },
    {
      body: [
        "Write the numbers before you draw. The team gets a few small issues each day. It has no platform team. One person can build the factory in spare hours.",
        {
          at: "checks",
          text: "The team already has automatic checks that run on each change, and a person merges each change today. Keep both.",
        },
        "At this size a light factory costs little. A person can still read a few changes each day.",
      ],
      callout:
        "Small numbers allow a simple design. Do not build for a volume that you do not have.",
      chapter: "setup",
      id: "the-numbers",
      label: "The numbers",
      scene: scene(
        queue("issues", { at: [0, 1], label: "Issues", level: 0.7 }),
        check("checks", { at: [4, 1], highlight: true, label: "Checks" }),
        queue("open", { at: [5, 1], label: "Pull requests", level: 0 }),
        human("team", {
          at: [5, 0],
          block: "team",
          highlight: true,
          label: "Team",
          note: "merges",
        }),
        link("gap", "issues", "checks", { dashed: true, label: "?" }),
        link("pr", "checks", "open"),
        link("merge", "open", "team", { label: "merge" })
      ),
    },
    {
      body: [
        {
          at: "implement",
          text: "Use what exists. An issue starts the run. Three agents follow in order. One implements, one reviews with fresh eyes, and one fixes what the review found.",
        },
        {
          at: "checks",
          text: "The automation of the team moves the work from step to step. The existing checks pass or fail each change, the same way each time. The result is a pull request.",
        },
        {
          at: "account",
          text: "You run it all under your own account, because that is the quickest way to start.",
        },
      ],
      callout:
        "Build the first draft from what the team already uses. Then ask what breaks first.",
      chapter: "technique",
      id: "the-first-draft",
      label: "The simplest first draft",
      scene: scene(
        queue("issues", { at: [0, 1], label: "Issues", level: 0.7 }),
        agent("implement", { at: [1, 1], label: "Implement" }),
        agent("review", { at: [2, 1], label: "Review" }),
        agent("fix", { at: [3, 1], label: "Fix" }),
        system("account", { at: [2, 0], label: "Your account" }),
        check("checks", { at: [4, 1], label: "Checks" }),
        queue("open", { at: [5, 1], label: "Pull requests", level: 0.1 }),
        human("team", { at: [5, 0], block: "team", label: "Team" }),
        link("start", "issues", "implement", { label: "starts" }),
        link("toreview", "implement", "review"),
        link("tofix", "review", "fix"),
        link("tocheck", "fix", "checks"),
        link("pr", "checks", "open"),
        link("merge", "open", "team", { label: "merge" }),
        link("runsas", "account", "implement", { label: "runs as" }),
        packet("work", "toreview", { label: "a change" })
      ),
    },
    {
      body: [
        {
          at: "open",
          text: "You point the factory at the backlog. By morning the team finds many pull requests that nobody asked for.",
        },
        {
          at: "account",
          text: "Each pull request carries your name. You look responsible for work below the standard of the team.",
        },
        {
          at: "team",
          text: "Colleagues ask if they must read all of this. The changes stay unread. Nothing technical failed.",
        },
      ],
      callout:
        "A factory that the team did not ask for makes work that the team will not read.",
      chapter: "problem",
      id: "a-flood-nobody-asked-for",
      label: "What breaks first is social",
      predict: {
        answer:
          "The team does not read the pull requests. Nobody asked for them, and each one carries your name. Nothing technical fails.",
        options: [
          "The checks become too slow",
          "The team does not read the output",
          "The agents stop",
        ],
        question:
          "You point the first draft at the whole backlog. The agents work, and the checks pass. What breaks first?",
        right: 1,
      },
      scene: scene(
        queue("issues", { at: [0, 1], label: "Issues", level: 0.4 }),
        agent("implement", { at: [1, 1], label: "Implement" }),
        agent("review", { at: [2, 1], label: "Review" }),
        agent("fix", { at: [3, 1], label: "Fix" }),
        system("account", {
          at: [2, 0],
          highlight: true,
          label: "Your account",
          note: "your name",
          tone: "red",
        }),
        check("checks", { at: [4, 1], label: "Checks" }),
        queue("open", {
          at: [5, 1],
          highlight: true,
          label: "Pull requests",
          level: 1,
          tone: "red",
        }),
        human("team", {
          at: [5, 0],
          block: "team",
          label: "Team",
          note: "all of this?",
        }),
        link("start", "issues", "implement", { label: "all of them" }),
        link("toreview", "implement", "review"),
        link("tofix", "review", "fix"),
        link("tocheck", "fix", "checks"),
        link("pr", "checks", "open", { highlight: true }),
        link("merge", "open", "team", { dashed: true, label: "unread" }),
        link("runsas", "account", "implement", { label: "runs as" }),
        packet("flood", "pr", { label: "unasked", tone: "red" })
      ),
    },
    {
      body: [
        {
          at: "account",
          text: "Move the factory to the team. The agents get their own account, so the agent account is the author of each change. The person who merges and the team that owns the factory stay on the record. Each person can change the instructions.",
        },
        {
          at: "team",
          text: "The team decides which issues go to the factory. Each run reports its progress in a place that the team already reads. Now the output is something that the team asked for.",
        },
      ],
      callout:
        "If a decision affects the team, the team decides. Ownership comes before tooling.",
      chapter: "solution",
      id: "the-team-owns-it",
      label: "The fix is ownership",
      lever: {
        goal: {
          found:
            "Each part removes one problem. The team owns the factory only when all three parts are there.",
          reading: "the team owns the factory",
        },
        kind: "switches",
        otherwise: "the team owns the factory",
        outcome: "Result",
        prompt: "The factory has",
        rules: [
          {
            off: [0, 1, 2],
            reading: "the team gets work that nobody asked for",
            scene: {
              put: [
                system("account", {
                  at: [2, 0],
                  label: "Agent account",
                  note: "name of a person",
                  tone: "red",
                }),
                link("owns", "team", "account", {
                  dashed: true,
                  label: "owns",
                }),
                human("team", {
                  at: [5, 0],
                  block: "team",
                  label: "Team",
                  note: "cannot change it",
                }),
                link("start", "issues", "implement", { label: "all of them" }),
                packet("flood", "pr", { label: "unasked", tone: "red" }),
              ],
            },
          },
          {
            off: [0, 2],
            on: [1],
            reading: "the team gets work that nobody asked for",
            scene: {
              put: [
                system("account", {
                  at: [2, 0],
                  label: "Agent account",
                  note: "name of a person",
                  tone: "red",
                }),
                link("start", "issues", "implement", { label: "all of them" }),
                packet("flood", "pr", { label: "unasked", tone: "red" }),
              ],
            },
          },
          {
            off: [1, 2],
            on: [0],
            reading: "the team gets work that nobody asked for",
            scene: {
              put: [
                link("owns", "team", "account", {
                  dashed: true,
                  label: "owns",
                }),
                human("team", {
                  at: [5, 0],
                  block: "team",
                  label: "Team",
                  note: "cannot change it",
                }),
                link("start", "issues", "implement", { label: "all of them" }),
                packet("flood", "pr", { label: "unasked", tone: "red" }),
              ],
            },
          },
          {
            off: [2],
            on: [0, 1],
            reading: "the team gets work that nobody asked for",
            scene: {
              put: [
                link("start", "issues", "implement", { label: "all of them" }),
                packet("flood", "pr", { label: "unasked", tone: "red" }),
              ],
            },
          },
          {
            off: [0, 1],
            on: [2],
            reading: "each change carries the name of one person",
            scene: {
              put: [
                system("account", {
                  at: [2, 0],
                  label: "Agent account",
                  note: "name of a person",
                  tone: "red",
                }),
                link("owns", "team", "account", {
                  dashed: true,
                  label: "owns",
                }),
                human("team", {
                  at: [5, 0],
                  block: "team",
                  label: "Team",
                  note: "cannot change it",
                }),
              ],
            },
          },
          {
            off: [0],
            on: [1, 2],
            reading: "each change carries the name of one person",
            scene: {
              put: [
                system("account", {
                  at: [2, 0],
                  label: "Agent account",
                  note: "name of a person",
                  tone: "red",
                }),
              ],
            },
          },
          {
            off: [1],
            on: [0, 2],
            reading: "only one person can change the factory",
            scene: {
              put: [
                link("owns", "team", "account", {
                  dashed: true,
                  label: "owns",
                }),
                human("team", {
                  at: [5, 0],
                  block: "team",
                  label: "Team",
                  note: "cannot change it",
                }),
              ],
            },
          },
        ],
        switches: [
          { label: "An agent account", on: false },
          { label: "Shared instructions", on: false },
          { label: "Issues the team chose", on: false },
        ],
        task: "Set the three switches. Find what stays wrong when one switch is off. Then find the state with no problem left.",
      },
      predict: {
        answer:
          "The owner. Move the factory from one person to the team. Give the agents their own account, show the setup to all, and let the team choose the issues.",
        options: [
          "A stronger model for the agents",
          "The owner: the team, not one person",
          "Stricter automatic checks",
        ],
        question:
          "The agents work, but the team ignores their output. What must change before the team reads these changes?",
        right: 1,
      },
      scene: scene(
        queue("issues", { at: [0, 1], label: "Issues", level: 0.6 }),
        agent("implement", { at: [1, 1], label: "Implement" }),
        agent("review", { at: [2, 1], label: "Review" }),
        agent("fix", { at: [3, 1], label: "Fix" }),
        system("account", {
          at: [2, 0],
          highlight: true,
          label: "Agent account",
          tone: "green",
        }),
        check("checks", { at: [4, 1], label: "Checks" }),
        queue("open", { at: [5, 1], label: "Pull requests", level: 0.2 }),
        human("team", {
          at: [5, 0],
          block: "team",
          highlight: true,
          label: "Team",
        }),
        link("start", "issues", "implement", { label: "team picks" }),
        link("toreview", "implement", "review"),
        link("tofix", "review", "fix"),
        link("tocheck", "fix", "checks"),
        link("pr", "checks", "open"),
        link("merge", "open", "team", { label: "merge" }),
        link("runsas", "account", "implement", { label: "runs as" }),
        link("owns", "team", "account", { highlight: true, label: "owns" })
      ),
    },
    {
      body: [
        `Ownership makes the problem visible. It does not make the changes better. In the published account behind this design, ${fact("m08.follow-up-share")} of the pull requests still needed more commits.`,
        "The pull requests did not all get the same answer from the team. Some got a clear yes. Others got no clear answer.",
        {
          at: "scope",
          text: "Thus the team adds a plan step before the build. The step scopes the issue first, and a person reviews the plan. The account ends here. The plan step was not complete, so nobody reported its effect.",
        },
      ],
      callout:
        "Small, well-scoped input is the cheapest quality control of a factory.",
      chapter: "technique",
      id: "scope-the-input",
      label: "What breaks next is the input",
      lever: {
        goal: {
          found:
            "Small, focused changes got a clear yes. Large changes with long descriptions did not. That is why the plan step makes each issue small before the build.",
          reading: "a clear yes",
        },
        kind: "choice",
        options: [
          {
            label: "Large, long description",
            reading: "no clear answer",
            scene: {
              put: [
                human("team", {
                  at: [5, 0],
                  block: "team",
                  highlight: true,
                  label: "Team",
                  note: "unsure",
                }),
                packet("small", "merge", {
                  label: "large change",
                  tone: "red",
                }),
              ],
            },
          },
          {
            label: "Small and focused",
            reading: "a clear yes",
            scene: {
              put: [
                human("team", {
                  at: [5, 0],
                  block: "team",
                  highlight: true,
                  label: "Team",
                  note: "clear yes",
                }),
                packet("small", "merge", {
                  label: "small change",
                  tone: "green",
                }),
              ],
            },
          },
        ],
        outcome: "The team gives",
        prompt: "The pull request is",
        task: "Pick each kind of pull request. Find the kind that the team accepts.",
      },
      scene: scene(
        queue("issues", { at: [0, 1], label: "Issues", level: 0.6 }),
        station("scope", {
          at: [1, 2],
          highlight: true,
          label: "Plan step",
          note: "not yet proven",
          tone: "green",
        }),
        agent("implement", { at: [1, 1], label: "Implement" }),
        agent("review", { at: [2, 1], label: "Review" }),
        agent("fix", { at: [3, 1], label: "Fix" }),
        system("account", {
          at: [2, 0],
          label: "Agent account",
          tone: "green",
        }),
        check("checks", { at: [4, 1], label: "Checks" }),
        queue("open", { at: [5, 1], label: "Pull requests", level: 0.2 }),
        human("team", { at: [5, 0], block: "team", label: "Team" }),
        link("toscope", "issues", "scope", { highlight: true }),
        link("planned", "scope", "implement", { label: "small plan" }),
        link("toreview", "implement", "review"),
        link("tofix", "review", "fix"),
        link("tocheck", "fix", "checks"),
        link("pr", "checks", "open"),
        link("merge", "open", "team", { label: "merge" }),
        link("runsas", "account", "implement", { label: "runs as" }),
        link("owns", "team", "account", { label: "owns" }),
        packet("small", "planned", { label: "scoped", tone: "green" })
      ),
    },
    {
      body: [
        {
          at: "account",
          text: "The factory is now a product that the team maintains. Instructions change, and the model behind the agents changes. After each change, you must measure that the output is still good. A feeling is not a measurement.",
        },
        {
          at: "team",
          text: "Thus keep a small set of evals for the factory. Count the hours too: time on the factory is time away from the product.",
        },
        "The author of the account calls the result a dim factory. It operates mostly alone, and people intervene.",
      ],
      callout:
        "A factory has a build cost and an operation cost. Count both before you start.",
      chapter: "trade-off",
      id: "operating-it",
      label: "Operating it",
      scene: scene(
        queue("issues", { at: [0, 1], label: "Issues", level: 0.5 }),
        station("scope", { at: [1, 2], label: "Plan step", tone: "green" }),
        agent("implement", { at: [1, 1], label: "Implement" }),
        agent("review", { at: [2, 1], label: "Review" }),
        agent("fix", { at: [3, 1], label: "Fix" }),
        system("account", {
          at: [2, 0],
          label: "Agent account",
          note: "new model?",
          tone: "amber",
        }),
        check("checks", { at: [4, 1], label: "Checks" }),
        queue("open", { at: [5, 1], label: "Pull requests", level: 0.1 }),
        human("team", {
          at: [5, 0],
          block: "team",
          highlight: true,
          label: "Team",
          note: "maintains it",
        }),
        link("toscope", "issues", "scope"),
        link("planned", "scope", "implement", { label: "small plan" }),
        link("toreview", "implement", "review"),
        link("tofix", "review", "fix"),
        link("tocheck", "fix", "checks"),
        link("pr", "checks", "open"),
        link("merge", "open", "team", { label: "merge" }),
        link("runsas", "account", "implement", { label: "runs as" }),
        link("owns", "team", "account", { highlight: true, label: "owns" })
      ),
    },
    {
      body: [
        "Who merges? A person. A person can still read a few changes each day, and the team must trust the output first.",
        "Who owns the factory? The team. The team does not read work that arrives unasked under the name of one person.",
        "What is the input? Small, scoped issues that the team chose. The size of the input decides how much rework the factory makes.",
      ],
      callout:
        "Next: design an invoice-to-payment line for a finance team. The same questions hold, and a person always releases the money.",
      chapter: "recap",
      id: "recap",
      label: "What to keep",
      scene: scene(
        queue("issues", { at: [0, 1], label: "Issues", level: 0.5 }),
        station("scope", { at: [1, 2], label: "Plan step", tone: "green" }),
        agent("implement", { at: [1, 1], label: "Implement" }),
        agent("review", { at: [2, 1], label: "Review" }),
        agent("fix", { at: [3, 1], label: "Fix" }),
        system("account", {
          at: [2, 0],
          label: "Agent account",
          tone: "green",
        }),
        check("checks", { at: [4, 1], label: "Checks" }),
        queue("open", { at: [5, 1], label: "Pull requests", level: 0.1 }),
        human("team", { at: [5, 0], block: "team", label: "Team" }),
        link("toscope", "issues", "scope"),
        link("planned", "scope", "implement", { label: "small plan" }),
        link("toreview", "implement", "review"),
        link("tofix", "review", "fix"),
        link("tocheck", "fix", "checks"),
        link("pr", "checks", "open"),
        link("merge", "open", "team", { label: "merge" }),
        link("runsas", "account", "implement", { label: "runs as" }),
        link("owns", "team", "account", { label: "owns" })
      ),
    },
  ],
  subtitle:
    "A capstone: three agents on the checks you have, and why ownership comes first",
  title: "Design an issue-to-PR factory for a small team",
  volatility: "fast",
});
