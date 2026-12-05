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
  minutes: 12,
  module: "10-whole-factories",
  recall: [
    {
      answer:
        "The team does not read them. Nobody asked for the work, and each change carries the name of one person. Ownership comes before tooling.",
      options: [
        "The pull requests fail on larger issues",
        "The cost of the runs exceeds the budget",
        "The team does not read the pull requests",
      ],
      partly: [
        {
          at: 0,
          why: "Large issues do make weak changes, and that breaks next. But first the team must want to read the output.",
        },
      ],
      question:
        "A person builds a small factory alone and points it at the backlog of the team. The agents work and the checks pass. What breaks first?",
      right: 2,
      wrong: [
        {
          at: 1,
          why: "A few small issues cost little to run. The changes stay unread long before the cost matters.",
        },
      ],
    },
    {
      answer:
        "Small, well-scoped input. The size of the input decides how much rework the factory makes.",
      options: [
        "A second reviewer agent",
        "Small, well-scoped input",
        "A stricter set of checks",
        "A stronger builder model",
      ],
      question: "What is the cheapest quality control of a factory?",
      right: 1,
      wrong: [
        {
          at: 0,
          why: "A reviewer agent costs a run for each change, and it reads work that is already too large.",
        },
        {
          at: 2,
          why: "Checks catch faults after the build. They do not make a large, unclear issue small.",
        },
        {
          at: 3,
          why: "A stronger model costs more for each run. A large issue with an unclear scope still gives a change that is hard to accept.",
        },
      ],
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
        "A design sheet holds seven questions, in a fixed order. One: is the work worth a factory? Count how much work there is, how alike the pieces are, what the old way costs for one result, and what a mistake costs.",
        "Two: what is the input, and who chooses it? Three: what may the agents do: read, draft, change or release? Four: how do you know that the work is right? Five: who releases, and who answers for it?",
        "Six: how do you stop the line, and how do you start it again? Seven: what does an accepted result cost, against the old way? The three designs of this module answer the sheet in this order. Then you answer it for your work.",
      ],
      callout:
        "The design sheet: worth it, input, abilities, proof, release, stop, cost. Each design in this module answers the seven questions in that order.",
      chapter: "technique",
      id: "the-design-sheet",
      label: "The design sheet: seven questions",
      scene: scene(
        queue("issues", { at: [0, 1], label: "Issues", level: 0.7 }),
        check("checks", { at: [4, 1], label: "Checks" }),
        queue("open", { at: [5, 1], label: "Pull requests", level: 0 }),
        human("team", { at: [5, 0], block: "team", label: "Team" }),
        link("gap", "issues", "checks", {
          dashed: true,
          highlight: true,
          label: "seven questions",
        }),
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
        "At this size a light factory is possible: a person can still read a few changes each day.",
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
          at: "factory",
          text: "Answer the first question of the sheet before you draw. A factory has a fixed cost: the hours to build it and to keep it in operation. Each accepted result also costs the runs, the failed runs and the reading of a person.",
        },
        {
          at: "hand",
          text: "The old way has a cost too. A person takes a known time for one small issue. Compare with that number. A factory pays only when one accepted change costs less than the old way.",
        },
        "We found no independent published account that compares the full cost of a factory with the old way. The accounts that exist come from the builders of the factories. So count the numbers of your own team.",
      ],
      callout:
        "A factory pays above a certain volume of accepted results. Below that volume the old way is cheaper. Count your own numbers.",
      chapter: "trade-off",
      id: "does-it-pay",
      label: "Does it pay, against the old way?",
      lever: {
        follow: { note: "merges {{value}} each week", part: "team" },
        goal: {
          found:
            "At twelve merged changes each week the two costs are the same. Below that volume the old way is cheaper, and above it the factory pays. Your numbers give a different point.",
          reading: 90,
        },
        kind: "dial",
        min: 1,
        outcome: "One accepted change from the factory costs about",
        prompt: "The team merges {{value}} changes from the factory each week.",
        readings: [
          750, 390, 270, 210, 174, 150, 133, 120, 110, 102, 95, 90, 85, 81, 78,
          75, 72, 70, 68, 66,
        ],
        scenes: [
          {
            from: 1,
            put: [
              station("factory", {
                at: [2, 0],
                highlight: true,
                label: "Factory",
                note: "costs more",
                tone: "red",
              }),
              human("hand", {
                at: [2, 2],
                label: "A person, by hand",
                note: "cheaper",
                tone: "green",
              }),
            ],
          },
          {
            from: 12,
            put: [
              station("factory", {
                at: [2, 0],
                highlight: true,
                label: "Factory",
                note: "the same cost",
                tone: "amber",
              }),
              human("hand", {
                at: [2, 2],
                highlight: true,
                label: "A person, by hand",
                note: "the same cost",
                tone: "amber",
              }),
            ],
          },
          {
            from: 13,
            put: [
              station("factory", {
                at: [2, 0],
                highlight: true,
                label: "Factory",
                note: "cheaper",
                tone: "green",
              }),
              human("hand", {
                at: [2, 2],
                label: "A person, by hand",
                note: "costs more",
                tone: "red",
              }),
            ],
          },
        ],
        start: 3,
        task: "The numbers are an example. A person takes ninety minutes for one small issue. The factory costs twelve hours each week: the build hours, spread over a year, and the upkeep. Each accepted change costs thirty minutes more. Find the volume at which the two costs are the same.",
        unit: " minutes",
      },
      predict: {
        answer:
          "The full cost of one accepted change: build hours and upkeep spread over the results, plus the runs and the reading. Compare it with the old way.",
        options: [
          "The price of the runs, against the wage of the person",
          "The full cost of one accepted change, at the real volume",
          "The share of the issues that the agents can complete",
        ],
        partly: [
          {
            at: 0,
            why: "The runs are one part of the cost. The build hours, the upkeep and the reading of a person are frequently larger.",
          },
        ],
        question:
          "An agent makes a small change in minutes, and a person takes much longer. What decides if a factory pays for this team?",
        right: 1,
        wrong: [
          {
            at: 2,
            why: "A factory that completes each issue can still cost more than a person, when the volume is small.",
          },
        ],
      },
      scene: scene(
        queue("issues", { at: [0, 1], label: "Issues", level: 0.7 }),
        station("factory", {
          at: [2, 0],
          highlight: true,
          label: "Factory",
          note: "build, upkeep, runs",
        }),
        human("hand", {
          at: [2, 2],
          highlight: true,
          label: "A person, by hand",
          note: "the old way",
        }),
        check("checks", { at: [4, 1], label: "Checks" }),
        queue("open", { at: [5, 1], label: "Pull requests", level: 0 }),
        human("team", { at: [5, 0], block: "team", label: "Team" }),
        link("newway", "issues", "factory", { dashed: true, label: "?" }),
        link("fromfactory", "factory", "checks", { dashed: true }),
        link("oldway", "issues", "hand", { label: "today" }),
        link("fromhand", "hand", "checks"),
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
          text: "The automation of the team moves the work from station to station. The existing checks pass or fail each change, the same way each time. The result is a pull request.",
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
          "The team does not read the pull requests. Nobody asked for them, and each one carries your name.",
        options: [
          "The reviewer agent misses faults in the changes",
          "The team does not read the pull requests",
          "The checks are too slow for so many changes",
        ],
        question:
          "You point the first draft at the whole backlog. The agents work, and the checks pass. What breaks first?",
        right: 1,
        wrong: [
          {
            at: 0,
            why: "The reviewer agent does miss some faults, but nobody finds that. The team does not open the changes.",
          },
          {
            at: 2,
            why: "The checks run by machine and keep pace with the agents. The people do not.",
          },
        ],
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
          "The owner. Give the agents their own account, show the instructions to all, and let the team choose the issues.",
        options: [
          "The volume: a few pull requests each day",
          "The owner: the team, and not one person",
          "The quality: stricter checks on each change",
        ],
        partly: [
          {
            at: 0,
            why: "A smaller flow helps the team to read. But the work is still unasked, and it still carries the name of one person.",
          },
        ],
        question:
          "The agents work, but the team ignores their output. What must change before the team reads these changes?",
        right: 1,
        wrong: [
          {
            at: 2,
            why: "The checks already pass. Better changes that nobody asked for stay unread.",
          },
        ],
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
        `Ownership makes the problem visible. It does not make the changes better. In the published account behind this design, ${fact("m08.follow-up-share")} still needed more commits.`,
        "The author showed pull requests to the engineers. A small, focused one got a clear yes. Large ones with long descriptions got no clear answer.",
        {
          at: "scope",
          text: "Thus the team adds a plan step before the build. The step scopes the issue first. In this design, a person reviews the plan. The account ends here. The plan step was not complete, so nobody reported its effect.",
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
        "The design sheet for this factory. Worth a factory? Only above a certain volume of merged changes. The issues are many, small and alike, and a person reverts a bad change. The input? Small, scoped issues that the team chose.",
        "What may the agents do? Draft a pull request under their own account, and not merge. How do you know? The existing checks, a few evals, and a person who reads each change. Who releases? A person merges, and the team answers for it.",
        "How do you stop it? The team gives it no more issues, and the open pull requests wait unmerged. The cost? The build hours, the upkeep, the runs and the reading, divided by the merged changes. Compare that with the old way.",
      ],
      callout:
        "Next: design an invoice-to-payment line for a finance team. The same seven questions hold, and a person always releases the money.",
      chapter: "recap",
      explain: {
        criteria: [
          "It gives the volume of the work, and says how alike the pieces are.",
          "It names who chooses the input.",
          "It gives the cost of one result the old way, and the cost of a mistake.",
          "It compares the full cost of one accepted result with the old way.",
        ],
        question:
          "Take work that you know. Is it worth a factory? Say how much of it there is, how alike the pieces are, who chooses the input, and what one accepted result costs today.",
        sample:
          "My team writes about forty product descriptions each month, all in one form. The product manager chooses the products. A writer takes one hour for each, and a mistake costs a correction, not money. A factory pays only if the build hours, the upkeep and the review together stay below that hour for each accepted description.",
      },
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
  title: "Design an issue-to-pull-request factory for a small team",
  volatility: "fast",
});
