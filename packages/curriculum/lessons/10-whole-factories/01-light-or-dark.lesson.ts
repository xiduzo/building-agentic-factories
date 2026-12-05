import { scene } from "@factories/scene/build";
import {
  agent,
  check,
  human,
  link,
  packet,
  queue,
  repository,
  script,
  station,
} from "@factories/scene/kit";
import { defineLesson } from "../../src/define-lesson.ts";
import { fact } from "../../src/facts.ts";

export default defineLesson({
  difficulty: "advanced",
  id: "light-or-dark",
  minutes: 9,
  module: "10-whole-factories",
  recall: [
    {
      answer:
        "The wait ends. The faults stay, unless other evidence catches them.",
      options: [
        "The wait ends. The faults that the reader caught stay",
        "The wait and the faults both end",
        "Nothing changes",
      ],
      question:
        "A team removes the human reader from its line. What ends, and what stays?",
      right: 0,
    },
    {
      answer:
        "When the builder cannot change it. Evidence that the builder controls proves little.",
      options: [
        "When there is much of it",
        "When the agent is sure",
        "When it comes from something that the builder cannot change",
      ],
      question: "When can evidence replace reading?",
      right: 2,
    },
  ],
  reviewedAt: "2026-12-04",
  steps: [
    {
      body: [
        "Your factory line works. Tickets enter, agents build, checks run, and a person reads each change before it merges.",
        {
          at: "review",
          text: "You saw what happens when review becomes the bottleneck. The agents fill the queue faster than the readers can empty it, and each change waits for days.",
        },
        {
          at: "reader",
          text: "A tired reader skims. That person is still the last one who knows each change in the product.",
        },
      ],
      callout:
        "A reader catches faults that the checks miss. Reading is also the slowest step on the line.",
      chapter: "setup",
      id: "a-line-with-a-reader",
      label: "A line with a reader at the end",
      scene: scene(
        queue("tickets", { at: [0, 1], label: "Tickets", level: 0.3 }),
        agent("builder", { at: [1, 1], block: "crew", label: "Agents" }),
        check("checks", { at: [2, 1], label: "Checks" }),
        queue("review", {
          at: [3, 2],
          label: "Review queue",
          level: 1,
          tone: "red",
        }),
        human("reader", {
          at: [4, 2],
          highlight: true,
          label: "Reader",
          note: "skims",
        }),
        repository("main", { at: [5, 1], block: "page", label: "Product" }),
        link("take", "tickets", "builder"),
        link("build", "builder", "checks"),
        link("hand", "checks", "review"),
        link("reads", "review", "reader", { label: "reads" }),
        link("merges", "reader", "main", { label: "merges" }),
        packet("change", "hand", { label: "waiting", tone: "red" })
      ),
    },
    {
      body: [
        "People describe factories with ladders of levels. The ladders differ, but they put the large step at the same point. At that point a person stops reading the work, not writing it.",
        {
          at: "reader",
          text: "Thus, use one axis. In a light factory a person merges, with the evidence to look at. In a dark factory nobody reads the work.",
        },
        "The name comes from plants that operate with the lights off, because no people work there.",
      ],
      callout:
        "Light: a person merges with evidence. Dark: nobody reads the work. That is the axis.",
      chapter: "insight",
      id: "one-axis",
      label: "One axis: who reads the work",
      scene: scene(
        queue("tickets", { at: [0, 1], label: "Tickets", level: 0.3 }),
        agent("builder", { at: [1, 1], block: "crew", label: "Agents" }),
        check("checks", { at: [2, 1], label: "Checks" }),
        queue("review", { at: [3, 2], label: "Review queue", level: 1 }),
        human("reader", {
          at: [4, 2],
          highlight: true,
          label: "Reader",
          note: "light",
        }),
        repository("main", { at: [5, 1], block: "page", label: "Product" }),
        link("take", "tickets", "builder"),
        link("build", "builder", "checks"),
        link("hand", "checks", "review"),
        link("reads", "review", "reader", { label: "reads" }),
        link("merges", "reader", "main", { highlight: true, label: "merges" })
      ),
    },
    {
      body: [
        "Go fully dark. Remove the reader and merge each change that passes the checks. The queue disappears, and changes merge in minutes.",
        {
          at: "checks",
          text: "But these are checks that the agents could see and satisfy.",
        },
        {
          at: "main",
          text: "Faults now show in use, weeks later, in code that no person ever opened.",
        },
      ],
      callout:
        "When you remove the reader, you remove the wait. You do not remove the faults that the reader caught.",
      chapter: "problem",
      id: "fully-dark",
      label: "Dark: no queue, and no reader",
      predict: {
        answer:
          "They increase. The reader caught faults too. The agents could see the checks and satisfy them.",
        options: [
          "They stay the same: the checks catch them",
          "They increase: the reader caught faults too",
          "They decrease: tired readers caused them",
        ],
        question:
          "You remove the reader and merge each change that passes the checks. The wait ends. What happens to the faults found after the merge?",
        right: 1,
      },
      scene: scene(
        queue("tickets", { at: [0, 1], label: "Tickets", level: 0.3 }),
        agent("builder", { at: [1, 1], block: "crew", label: "Agents" }),
        check("checks", { at: [2, 1], label: "Checks" }),
        repository("main", {
          at: [5, 1],
          block: "page",
          highlight: true,
          label: "Product",
          note: "nobody read it",
          tone: "red",
        }),
        link("take", "tickets", "builder"),
        link("build", "builder", "checks"),
        link("unread", "checks", "main", {
          highlight: true,
          label: "merges unread",
        }),
        packet("change", "unread", { label: "unread", tone: "red" })
      ),
    },
    {
      body: [
        "Ask what reading gave you. It gave proof that the change does the requested work and breaks nothing else. Evidence can give part of that proof without the reading.",
        {
          at: "evidence",
          text: "Each piece of a good pack comes from outside the builder. A check that the builder did not write fails before the change and passes after it. A station records the product in operation. A fresh reviewer adds findings and open risks.",
        },
        "The pack counts only when the agent that wrote the change could not write the evidence too. The findings of a reviewer agent are evidence, not proof: it misses some problems.",
      ],
      callout:
        "Evidence replaces reading only when it comes from something the builder cannot change.",
      chapter: "technique",
      id: "evidence-replaces-reading",
      label: "Evidence that can replace reading",
      lever: {
        goal: {
          found:
            "A check that the builder did not write and the findings of a fresh reviewer come from outside the builder. Neither is complete proof: a reviewer agent is a filter.",
          reading: "comes from outside the builder",
        },
        kind: "choice",
        options: [
          {
            label: "Summary by the builder",
            reading: "the builder wrote it",
            scene: {
              put: [
                agent("builder", {
                  at: [1, 1],
                  block: "crew",
                  label: "Agents",
                  note: "wrote it",
                  tone: "red",
                }),
                packet("pack", "prove", { label: "summary", tone: "red" }),
              ],
            },
            spot: ["builder"],
          },
          {
            label: "Tests by the builder",
            reading: "the builder wrote it",
            scene: {
              put: [
                agent("builder", {
                  at: [1, 1],
                  block: "crew",
                  label: "Agents",
                  note: "wrote the tests",
                  tone: "red",
                }),
                packet("pack", "prove", { label: "own tests", tone: "red" }),
              ],
            },
            spot: ["builder"],
          },
          {
            label: "A check it did not write",
            reading: "comes from outside the builder",
            scene: {
              put: [
                check("checks", {
                  at: [2, 1],
                  highlight: true,
                  label: "Checks",
                  note: "from outside",
                  tone: "green",
                }),
                packet("pack", "prove", {
                  label: "check result",
                  tone: "green",
                }),
              ],
            },
            spot: ["checks"],
          },
          {
            label: "Fresh reviewer findings",
            reading: "comes from outside the builder",
            scene: {
              put: [
                agent("reviewer", {
                  at: [4, 0],
                  label: "Fresh reviewer",
                  note: "from outside",
                }),
                link("findings", "reviewer", "evidence", { label: "findings" }),
                packet("pack", "findings", {
                  label: "findings",
                  tone: "green",
                }),
              ],
            },
            spot: ["evidence"],
          },
        ],
        outcome: "This evidence",
        prompt: "The pack holds",
        task: "Pick each piece of evidence. Find the pieces that come from outside the builder.",
      },
      predict: {
        answer:
          "You need evidence from outside the agent that wrote the change. That is a check that the builder did not write, and the findings of a fresh reviewer.",
        options: [
          "The word of the builder that it works",
          "Evidence that the builder did not write",
          "A longer description of the change",
        ],
        question:
          "Nobody will read this change line by line. What do you need to see before you let it merge?",
        right: 1,
      },
      scene: scene(
        queue("tickets", { at: [0, 1], label: "Tickets", level: 0.3 }),
        agent("builder", { at: [1, 1], block: "crew", label: "Agents" }),
        check("checks", { at: [2, 1], label: "Checks" }),
        station("evidence", {
          at: [3, 0],
          highlight: true,
          label: "Evidence pack",
          tone: "green",
        }),
        repository("main", { at: [5, 1], block: "page", label: "Product" }),
        link("take", "tickets", "builder"),
        link("build", "builder", "checks"),
        link("prove", "checks", "evidence", {
          highlight: true,
          label: "proof",
        }),
        link("unread", "checks", "main", {
          dashed: true,
          label: "merges unread",
        }),
        packet("pack", "prove", { label: "evidence", tone: "green" })
      ),
    },
    {
      body: [
        "You do not set one point for the whole factory. As with review by consequence, a risk router sorts each change: low risk merges on its evidence, and high risk goes to a person.",
        {
          at: "reader",
          text: "As that lesson showed, the rules close the fast lane for payments, hiring and text for the public. No evidence pack opens it. A named person releases that work.",
        },
        "So one factory runs at more than one point on the dial. Its mix of work decides how dark the whole line can go. A line of help texts can go far. A line of payment runs stays light at the release.",
      ],
      callout:
        "The rules set the dial per kind of work. The mix of work decides how dark the whole line can go.",
      chapter: "solution",
      id: "where-the-rules-set-the-dial",
      label: "Where the rules set the dial",
      lever: {
        goal: {
          found:
            "For payments and hiring the rules keep a person at the release, whatever the evidence. You can publish public text unread only with a label that says a machine made it.",
          reading: "a person, by the rules",
        },
        kind: "choice",
        options: [
          {
            label: "A spelling fix",
            reading: "the evidence can decide",
            scene: {
              put: [
                link("low", "risk", "main", {
                  highlight: true,
                  label: "low risk",
                }),
                link("high", "risk", "review", { label: "high risk" }),
                human("reader", {
                  at: [4, 2],
                  label: "Reader",
                  note: "not needed",
                }),
                packet("payment", "low", {
                  label: "a spelling fix",
                  tone: "green",
                }),
              ],
            },
            spot: ["evidence"],
          },
          {
            label: "A payment run",
            reading: "a person, by the rules",
            scene: {
              put: [
                human("reader", {
                  at: [4, 2],
                  highlight: true,
                  label: "Reader",
                  note: "must release",
                }),
                packet("payment", "high", {
                  label: "a payment",
                  tone: "amber",
                }),
              ],
            },
            spot: ["reader"],
          },
          {
            label: "A hiring decision",
            reading: "a person, by the rules",
            scene: {
              put: [
                human("reader", {
                  at: [4, 2],
                  highlight: true,
                  label: "Reader",
                  note: "must release",
                }),
                packet("payment", "high", {
                  label: "a hiring choice",
                  tone: "amber",
                }),
              ],
            },
            spot: ["reader"],
          },
          {
            label: "A text for the public",
            reading: "a person, or a label",
            scene: {
              put: [
                link("low", "risk", "main", {
                  highlight: true,
                  label: "with a label",
                }),
                human("reader", {
                  at: [4, 2],
                  highlight: true,
                  label: "Reader",
                  note: "or a person",
                }),
                packet("payment", "low", {
                  label: "public text",
                  tone: "amber",
                }),
              ],
            },
            spot: ["reader"],
          },
        ],
        outcome: "Who decides",
        prompt: "The work is",
        task: "Pick each kind of work. Find work where the rules keep a person, whatever the evidence.",
      },
      predict: {
        answer:
          "The help-text factory. The evidence is the same, but the rules keep a named person at each payment release. So the payment factory stays light at that release.",
        options: [
          "The help-text factory",
          "The payment factory",
          "Both the same",
        ],
        question:
          "Two factories have the same agents and the same evidence packs. One writes help texts. One prepares supplier payments. Which one can let a person read less?",
        right: 0,
      },
      scene: scene(
        queue("tickets", { at: [0, 1], label: "Tickets", level: 0.3 }),
        agent("builder", { at: [1, 1], block: "crew", label: "Agents" }),
        check("checks", { at: [2, 1], label: "Checks" }),
        station("evidence", {
          at: [3, 0],
          label: "Evidence pack",
          tone: "green",
        }),
        script("risk", {
          at: [4, 0],
          highlight: true,
          label: "Risk router",
          tone: "green",
        }),
        queue("review", { at: [3, 2], label: "Review queue", level: 0.2 }),
        human("reader", {
          at: [4, 2],
          highlight: true,
          label: "Reader",
          note: "named person",
        }),
        repository("main", { at: [5, 1], block: "page", label: "Product" }),
        link("take", "tickets", "builder"),
        link("build", "builder", "checks"),
        link("prove", "checks", "evidence", { label: "proof" }),
        link("sort", "evidence", "risk"),
        link("low", "risk", "main", { label: "low risk" }),
        link("high", "risk", "review", { highlight: true, label: "high risk" }),
        link("reads", "review", "reader", { label: "reads" }),
        link("merges", "reader", "main", { label: "merges" }),
        packet("payment", "high", { label: "a payment", tone: "amber" })
      ),
    },
    {
      body: [
        "Look at the published accounts. The large companies that describe their factories keep a person at the merge, at least for risky changes.",
        {
          at: "reader",
          text: `One company reports ${fact("m10.human-read-changes-weekly")} agent-written changes merged each week. A person reviewed each one.`,
        },
        "Some companies let routine upkeep merge unread. The fully dark factories are small teams. We know them from their own accounts and from a demonstration to a small group of invited guests. Nobody from outside audited one.",
      ],
      callout:
        "The published accounts at scale keep a person at the merge. The dark factories are small teams that speak only about themselves.",
      chapter: "insight",
      id: "what-is-known",
      label: "What we know, and who says so",
      scene: scene(
        queue("tickets", { at: [0, 1], label: "Tickets", level: 0.3 }),
        agent("builder", { at: [1, 1], block: "crew", label: "Agents" }),
        check("checks", { at: [2, 1], label: "Checks" }),
        station("evidence", {
          at: [3, 0],
          label: "Evidence pack",
          tone: "green",
        }),
        script("risk", { at: [4, 0], label: "Risk router", tone: "green" }),
        queue("review", { at: [3, 2], label: "Review queue", level: 0.2 }),
        human("reader", {
          at: [4, 2],
          highlight: true,
          label: "Reader",
          note: "still here",
        }),
        repository("main", { at: [5, 1], block: "page", label: "Product" }),
        link("take", "tickets", "builder"),
        link("build", "builder", "checks"),
        link("prove", "checks", "evidence", { label: "proof" }),
        link("sort", "evidence", "risk"),
        link("low", "risk", "main", { dashed: true, label: "low risk" }),
        link("high", "risk", "review", { label: "high risk" }),
        link("reads", "review", "reader", { label: "reads" }),
        link("merges", "reader", "main", { highlight: true, label: "merges" })
      ),
    },
    {
      body: [
        "One axis separates factories: a person merges with evidence, or nobody reads the work. Evidence can replace reading when the builder cannot write it.",
        "Set the dial for each change, as with review by consequence. A named person owns that rule, as with the audit trail. For payments, hiring and public text, the rules keep a person.",
        "Published factories at scale are light. The dark factories report on themselves.",
      ],
      callout:
        "Next: design a small factory from an empty page. The first thing that breaks is not technical.",
      chapter: "recap",
      id: "recap",
      label: "What to keep",
      scene: scene(
        queue("tickets", { at: [0, 1], label: "Tickets", level: 0.3 }),
        agent("builder", { at: [1, 1], block: "crew", label: "Agents" }),
        check("checks", { at: [2, 1], label: "Checks" }),
        station("evidence", {
          at: [3, 0],
          label: "Evidence pack",
          tone: "green",
        }),
        script("risk", { at: [4, 0], label: "Risk router", tone: "green" }),
        queue("review", { at: [3, 2], label: "Review queue", level: 0.2 }),
        human("reader", { at: [4, 2], label: "Reader" }),
        repository("main", { at: [5, 1], block: "page", label: "Product" }),
        link("take", "tickets", "builder"),
        link("build", "builder", "checks"),
        link("prove", "checks", "evidence", { label: "proof" }),
        link("sort", "evidence", "risk"),
        link("low", "risk", "main", { label: "low risk" }),
        link("high", "risk", "review", { label: "high risk" }),
        link("reads", "review", "reader", { label: "reads" }),
        link("merges", "reader", "main", { label: "merges" })
      ),
    },
  ],
  subtitle:
    "The one axis that separates factories, and what can replace reading",
  title: "Light or dark: choosing how much to read",
  volatility: "fast",
});
