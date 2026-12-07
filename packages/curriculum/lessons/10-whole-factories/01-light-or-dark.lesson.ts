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
        "The wait ends, and the faults that the reader caught stay. Only evidence from outside the builder can catch them now.",
      options: [
        "The wait ends, and the checks now catch those faults",
        "The wait ends, and those faults now reach the product",
        "The wait ends, and fewer faults come from tired readers",
      ],
      question:
        "A team removes the human reader from its line and merges on the checks. What happens to the wait, and to the faults that the reader caught?",
      right: 1,
      wrong: [
        {
          at: 0,
          why: "The checks did not catch those faults before. The agents could see the checks and satisfy them.",
        },
        {
          at: 2,
          why: "A tired reader skims, but still catches some faults. With no reader, nothing catches them.",
        },
      ],
    },
    {
      answer:
        "Evidence can replace reading only when the builder cannot change it. Such a check fails before the change and passes after it.",
      options: [
        "A full set of tests that the builder wrote for the change",
        "A reviewer agent that reads the change and finds no problem",
        "A check that the builder agent could not read or change",
      ],
      partly: [
        {
          at: 1,
          why: "A fresh reviewer is outside the builder, so its findings are evidence. But silence is not proof: a reviewer agent misses some problems.",
        },
      ],
      question:
        "A line merges changes that no person reads. Which evidence can take the place of the reading?",
      right: 2,
      wrong: [
        {
          at: 0,
          why: "The builder wrote those tests. They show what the builder believed, not that the change is right.",
        },
      ],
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
          at: [3, 1],
          label: "Review queue",
          level: 1,
          tone: "red",
        }),
        human("reader", {
          at: [4, 1],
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
          text: "Thus, use one axis. In a light factory a person reads each result and merges it, with the evidence to look at. In a dark factory no person reads each result before it merges.",
        },
        "Dark does not mean no oversight. People still read samples of the unread work, the exceptions, and the evidence over time. A named person owns the rule. The name comes from plants that operate with the lights off.",
      ],
      callout:
        "Light: a person reads each result before the merge. Dark: no person reads each result. Oversight stays in both: samples, exceptions and a named owner.",
      chapter: "insight",
      id: "one-axis",
      label: "One axis: who reads each result",
      scene: scene(
        queue("tickets", { at: [0, 1], label: "Tickets", level: 0.3 }),
        agent("builder", { at: [1, 1], block: "crew", label: "Agents" }),
        check("checks", { at: [2, 1], label: "Checks" }),
        queue("review", { at: [3, 1], label: "Review queue", level: 1 }),
        human("reader", {
          at: [4, 1],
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
          "They increase. The reader caught faults that the checks miss, and those faults now reach the product.",
        options: [
          "They stay the same: the checks catch what the reader caught",
          "They increase: the reader caught faults that the checks miss",
          "They decrease: tired readers skimmed and let faults pass",
        ],
        question:
          "You remove the reader and merge each change that passes the checks. The wait ends. What happens to the faults found after the merge?",
        right: 1,
        wrong: [
          {
            at: 0,
            why: "The agents could see the checks and satisfy them. The reader caught faults that those checks do not see.",
          },
          {
            at: 2,
            why: "A tired reader lets some faults pass, but still catches others. With no reader, nobody catches them.",
          },
        ],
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
          "Evidence from outside the builder: a check that it did not write, and the findings of a fresh reviewer.",
        options: [
          "A summary of the change, with the reasons of the builder",
          "A passing set of tests that the builder wrote for it",
          "Evidence from a source that the builder cannot change",
        ],
        question:
          "Nobody will read this change line by line. What do you need to see before you let it merge?",
        right: 2,
        wrong: [
          {
            at: 0,
            why: "A summary is the word of the builder. It comes from the party that you want to check.",
          },
          {
            at: 1,
            why: "An agent can write tests that pass on wrong code. Tests by the builder prove little about its own change.",
          },
        ],
      },
      scene: scene(
        queue("tickets", { at: [0, 1], label: "Tickets", level: 0.3 }),
        agent("builder", { at: [1, 1], block: "crew", label: "Agents" }),
        check("checks", { at: [2, 1], label: "Checks" }),
        repository("evidence", {
          at: [3, 0],
          block: "filebox",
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
          text: "As that lesson showed, controls and the law close the fast lane for payments, hiring and text for the public. No evidence pack opens it. A named person releases that work.",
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
                  at: [4, 1],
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
                  at: [4, 1],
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
                  at: [4, 1],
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
                  at: [4, 1],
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
          "The help texts can go far. The evidence is the same, but the rules keep a named person at each payment release.",
        options: [
          "Each as dark as the strength of its evidence pack allows",
          "The help texts far, and the payments only to the release",
          "The payments far, because code can recompute each sum",
        ],
        partly: [
          {
            at: 0,
            why: "Evidence does decide for work with low risk. But for payments the rules keep a named person at the release, however strong the evidence is.",
          },
        ],
        question:
          "Two factories have the same agents and the same evidence packs. One writes help texts. One prepares supplier payments. How dark can each go?",
        right: 1,
        wrong: [
          {
            at: 2,
            why: "A sum that code recomputes is good evidence. But the rules still keep a named person at each payment release.",
          },
        ],
      },
      scene: scene(
        queue("tickets", { at: [0, 1], label: "Tickets", level: 0.3 }),
        agent("builder", { at: [1, 1], block: "crew", label: "Agents" }),
        check("checks", { at: [2, 1], label: "Checks" }),
        repository("evidence", {
          at: [3, 0],
          block: "filebox",
          label: "Evidence pack",
          tone: "green",
        }),
        script("risk", {
          at: [5, 0],
          highlight: true,
          label: "Risk router",
          tone: "green",
        }),
        queue("review", { at: [3, 1], label: "Review queue", level: 0.2 }),
        human("reader", {
          at: [4, 1],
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
        "Look at the published accounts. Most accounts of factories at scale keep a person at the merge, at least for risky changes.",
        {
          at: "reader",
          text: `One company reports ${fact("m10.human-read-changes-weekly")} agent-written changes merged each week. A person reviewed each one.`,
        },
        `Some companies let routine upkeep merge unread. The fully dark factories that we found are small teams. We know them from their own accounts and from a demonstration to ${fact("m10.dark-factory-guests")}. We found no audit of one from outside.`,
      ],
      callout:
        "Most published accounts at scale keep a person at the merge. The dark factories are small teams that speak only about themselves.",
      chapter: "insight",
      id: "what-is-known",
      label: "What we know, and who says so",
      scene: scene(
        queue("tickets", { at: [0, 1], label: "Tickets", level: 0.3 }),
        agent("builder", { at: [1, 1], block: "crew", label: "Agents" }),
        check("checks", { at: [2, 1], label: "Checks" }),
        repository("evidence", {
          at: [3, 0],
          block: "filebox",
          label: "Evidence pack",
          tone: "green",
        }),
        script("risk", { at: [5, 0], label: "Risk router", tone: "green" }),
        queue("review", { at: [3, 1], label: "Review queue", level: 0.2 }),
        human("reader", {
          at: [4, 1],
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
        "One axis separates factories: a person reads each result before the merge, or no person does. Dark is not the absence of oversight. People still read samples and exceptions, and a named person owns the rule, as with the audit trail.",
        "Evidence can replace reading when the builder cannot write it. Set the dial for each change, as with review by consequence. For payments, hiring and public text, the rules keep a person.",
        "Most published factories at scale are light. The dark factories report on themselves.",
      ],
      callout:
        "Next: a design sheet of seven questions, and a small factory from an empty page. The first thing that breaks is not technical.",
      chapter: "recap",
      id: "recap",
      label: "What to keep",
      scene: scene(
        queue("tickets", { at: [0, 1], label: "Tickets", level: 0.3 }),
        agent("builder", { at: [1, 1], block: "crew", label: "Agents" }),
        check("checks", { at: [2, 1], label: "Checks" }),
        repository("evidence", {
          at: [3, 0],
          block: "filebox",
          label: "Evidence pack",
          tone: "green",
        }),
        script("risk", { at: [5, 0], label: "Risk router", tone: "green" }),
        queue("review", { at: [3, 1], label: "Review queue", level: 0.2 }),
        human("reader", { at: [4, 1], label: "Reader" }),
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
