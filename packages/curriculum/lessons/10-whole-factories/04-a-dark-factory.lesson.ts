import { scene } from "@factories/scene/build";
import {
  agent,
  check,
  human,
  instructions,
  judge,
  link,
  packet,
  repository,
  sandbox,
  script,
} from "@factories/scene/kit";
import { defineLesson } from "../../src/define-lesson.ts";
import { fact } from "../../src/facts.ts";

export default defineLesson({
  difficulty: "advanced",
  id: "a-dark-factory",
  minutes: 11,
  module: "10-whole-factories",
  recall: [
    {
      answer:
        "A person must read code that nobody read for months, while users wait. Unread code is a debt, and no score on behavior shows it.",
      options: [
        "The team must write the scenarios again",
        "A person must read months of unread code",
        "The team must rate the judge against people",
      ],
      question:
        "A dark factory ran for months with a high score. Then a fault appears that no prompt repairs. What does the team pay now?",
      right: 1,
      wrong: [
        {
          at: 0,
          why: "The scenarios did their work: they scored the behavior. The fault is in code that nobody knows.",
        },
        {
          at: 2,
          why: "A better judge scores later changes. It does not repair a fault in code that no person understands.",
        },
      ],
    },
    {
      answer:
        "Who measured it, and who tells it. A claim from the party that built or sells the factory is not a measurement.",
      options: [
        "Which model and harness it runs on",
        "How many changes it merges each week",
        "Who measured this, and who tells it",
      ],
      question:
        "You read a story about a factory that works with no human reader. What do you ask first?",
      right: 2,
      wrong: [
        {
          at: 0,
          why: "The model matters only after you know that the result is real. The story can come from the seller.",
        },
        {
          at: 1,
          why: "A count of merges says how much the factory makes. It does not say if the work is good, or who checked it.",
        },
      ],
    },
  ],
  reviewedAt: "2026-12-04",
  steps: [
    {
      body: [
        {
          at: "team",
          text: "This time the brief removes the reader. A small team sets two rules: no person writes the code, and no person reads it. People write the spec and judge the behavior of the product.",
        },
        "This design is public. The team that operates it described it, and showed it to a small group of invited guests. Nobody from outside measured its quality. Remember that at each step.",
        "This brief is software, where the rules allow it. As you saw with light or dark, the rules close the dark end for payments, hiring and public text.",
      ],
      callout:
        "If nobody reads, the other proof of the work must carry all the weight.",
      chapter: "setup",
      id: "the-brief",
      label: "The brief: nobody reads the code",
      scene: scene(
        human("team", { at: [0, 1], block: "team", label: "People" }),
        instructions("spec", { at: [1, 1], label: "Spec" }),
        agent("builder", { at: [2, 1], label: "Builder" }),
        repository("main", { at: [5, 1], block: "page", label: "Product" }),
        link("write", "team", "spec", { label: "write" }),
        link("tobuild", "spec", "builder"),
        link("direct", "builder", "main", {
          dashed: true,
          highlight: true,
          label: "nobody reads",
        })
      ),
    },
    {
      body: [
        {
          at: "scenarios",
          text: "You know the parts from holdout scenarios. The team keeps scenarios where the builder cannot see them. A separate judge plays them against the product and gives a score, not a pass or fail.",
        },
        {
          at: "imitations",
          text: "Imitation services replace the outside services, so the scenarios can run by the thousand with no real damage.",
        },
        "The trust moves from the code to the scenarios, and to a judge that is a model too. The rest of this lesson is about what happens over months.",
      ],
      callout:
        "With no reader, the scenarios carry all the trust. Holdouts move the trust. They do not remove it.",
      chapter: "technique",
      id: "what-replaces-reading",
      label: "What replaces reading",
      scene: scene(
        human("team", { at: [0, 1], block: "team", label: "People" }),
        instructions("spec", { at: [1, 1], label: "Spec" }),
        agent("builder", { at: [2, 1], label: "Builder" }),
        check("tests", { at: [3, 1], label: "Own tests" }),
        instructions("scenarios", {
          at: [4, 0],
          block: "checklist",
          highlight: true,
          label: "Scenarios",
          note: "hidden",
          tone: "green",
        }),
        judge("judge", {
          at: [4, 1],
          highlight: true,
          label: "Judge",
          tone: "green",
        }),
        sandbox("imitations", {
          at: [4, 2],
          highlight: true,
          label: "Imitation services",
        }),
        repository("main", { at: [5, 1], block: "page", label: "Product" }),
        link("write", "team", "spec", { label: "write" }),
        link("tobuild", "spec", "builder"),
        link("totest", "builder", "tests"),
        link("tojudge", "tests", "judge", { label: "change" }),
        link("exam", "scenarios", "judge", { label: "exam" }),
        link("against", "judge", "imitations", { label: "runs against" }),
        link("scored", "judge", "main", { label: "merges on score" }),
        packet("run", "scored", { label: "likely fine", tone: "green" })
      ),
    },
    {
      body: [
        "Months pass. Each change passes the scenarios. But the scenarios see the behavior of the product today. They do not see if you can still change the code tomorrow.",
        {
          at: "builder",
          text: "Agents copy the patterns that they find, good or bad. Duplicates and odd structures collect. A line that writes reports does the same: each new report copies the layout and the errors of the last one.",
        },
        `As with the agent-ready workspace: one team that wrote no code by hand cleaned for ${fact("m08.cleanup-day")}, until that no longer scaled.`,
      ],
      callout:
        "A score on behavior, from a check or a judge, says nothing about how hard the next change will be.",
      chapter: "problem",
      id: "low-quality-work-piles-up",
      label: "Then it rots: low-quality work collects",
      predict: {
        answer:
          "They do not see if the code is still easy to change. A score on behavior says nothing about the structure of the code.",
        options: [
          "If the product still does its work",
          "If the code is still easy to change",
          "If a new change breaks an old feature",
        ],
        question:
          "Months pass. Each change passes the scenarios, and the score stays high. The scenarios look at the behavior of the product today. What do they not see?",
        right: 1,
        wrong: [
          {
            at: 0,
            why: "That is what scenarios measure. They play the product and score its behavior.",
          },
          {
            at: 2,
            why: "A scenario that plays the old feature fails when the feature breaks. Scenarios see behavior.",
          },
        ],
      },
      scene: scene(
        human("team", { at: [0, 1], block: "team", label: "People" }),
        instructions("spec", { at: [1, 1], label: "Spec" }),
        agent("builder", {
          at: [2, 1],
          label: "Builder",
          note: "copies what it finds",
        }),
        check("tests", { at: [3, 1], label: "Own tests" }),
        instructions("scenarios", {
          at: [4, 0],
          block: "checklist",
          label: "Scenarios",
          tone: "green",
        }),
        judge("judge", {
          at: [4, 1],
          label: "Judge",
          note: "still high",
        }),
        sandbox("imitations", { at: [4, 2], label: "Imitation services" }),
        repository("main", {
          at: [5, 1],
          block: "page",
          highlight: true,
          label: "Product",
          note: "harder to change",
          tone: "red",
        }),
        link("write", "team", "spec", { label: "write" }),
        link("tobuild", "spec", "builder"),
        link("totest", "builder", "tests"),
        link("tojudge", "tests", "judge", { label: "change" }),
        link("exam", "scenarios", "judge", { label: "exam" }),
        link("against", "judge", "imitations", { label: "runs against" }),
        link("scored", "judge", "main", {
          highlight: true,
          label: "merges on score",
        }),
        packet("run", "scored", { label: "passes", tone: "red" })
      ),
    },
    {
      body: [
        {
          at: "factory",
          text: "Agents can work on the factory and not on the product. Builders tell of factories, made for any project, that only built themselves.",
        },
        {
          at: "builder",
          text: "A new model can also break what worked with the old model. Then the agents adjust the factory again and again, and the real work does not start.",
        },
        "These are accounts of single builders about their own systems. Nobody measured how frequently this occurs.",
      ],
      callout:
        "Measure a factory by the product that it ships. Treat a new model as a change that needs its own evals.",
      chapter: "problem",
      id: "the-factory-turns-inward",
      label: "The factory turns inward, and the model changes",
      predict: {
        answer:
          "The share of agent work that reaches the product. It falls when the agents work on the factory itself.",
        options: [
          "The score of the judge on each change",
          "The share of work that reaches the product",
          "The count of changes merged each week",
        ],
        question:
          "The agents spend more and more of their turns on the factory itself. The scenario score stays high. Which measure shows the problem?",
        right: 1,
        wrong: [
          {
            at: 0,
            why: "The judge scores only the product. The score stays high while little new work reaches the product.",
          },
          {
            at: 2,
            why: "A change to the factory is a merge too. The count stays high while the product stands still.",
          },
        ],
      },
      scene: scene(
        human("team", { at: [0, 1], block: "team", label: "People" }),
        instructions("spec", { at: [1, 1], label: "Spec" }),
        agent("builder", {
          at: [2, 1],
          highlight: true,
          label: "Builder",
          note: "new model",
          tone: "red",
        }),
        script("factory", {
          at: [2, 2],
          highlight: true,
          label: "Factory",
          tone: "red",
        }),
        check("tests", { at: [3, 1], label: "Own tests" }),
        instructions("scenarios", {
          at: [4, 0],
          block: "checklist",
          label: "Scenarios",
          tone: "green",
        }),
        judge("judge", { at: [4, 1], label: "Judge" }),
        sandbox("imitations", { at: [4, 2], label: "Imitation services" }),
        repository("main", {
          note: "little reaches it",
          at: [5, 1],
          block: "page",
          label: "Product",
          tone: "red",
        }),
        link("write", "team", "spec", { label: "write" }),
        link("tobuild", "spec", "builder"),
        link("inward", "builder", "factory", {
          highlight: true,
          label: "improves itself",
        }),
        link("totest", "builder", "tests", { dashed: true }),
        link("tojudge", "tests", "judge", { label: "change" }),
        link("exam", "scenarios", "judge", { label: "exam" }),
        link("against", "judge", "imitations", { label: "runs against" }),
        link("scored", "judge", "main", {
          dashed: true,
          label: "merges on score",
        }),
        packet("tinker", "inward", { label: "one more thing", tone: "red" })
      ),
    },
    {
      body: [
        {
          at: "team",
          text: "A fault appears that no prompt fixes. A person must open code that nobody read for months, while users wait. The time saved on reading returns as slow repair.",
        },
        "Reports say that one founder who no longer read the code found it easier to build again from nothing than to repair. We could not check his own words.",
        "Other people who heard him speak tell that people had to debug the unread code by hand. It is a second-hand report.",
      ],
      callout:
        "Unread code is a debt. You pay it on the day the agents cannot fix their own work.",
      chapter: "problem",
      id: "people-go-back-in",
      label: "People return to the code",
      lever: {
        goal: {
          found:
            "Each month without a reader adds to the code that a person must read on the day of the fault.",
          reading: "five months of code",
        },
        kind: "dial",
        min: 1,
        outcome: "Before the repair, a person must read",
        prompt: "Nobody read the code for {{value}} months.",
        readings: [
          "one month of code",
          "two months of code",
          "three months of code",
          "four months of code",
          "five months of code",
        ],
        follow: { note: "months unread: {{value}}", part: "main" },
        scenes: [
          {
            from: 1,
            put: [
              human("team", {
                at: [0, 1],
                block: "team",
                highlight: true,
                label: "People",
                note: "reads a little",
                tone: "amber",
              }),
            ],
          },
          {
            from: 3,
            put: [
              human("team", {
                at: [0, 1],
                block: "team",
                highlight: true,
                label: "People",
                note: "reads a lot",
                tone: "red",
              }),
            ],
          },
          {
            from: 5,
            put: [
              human("team", {
                at: [0, 1],
                block: "team",
                highlight: true,
                label: "People",
                note: "must read it all",
                tone: "red",
              }),
            ],
          },
        ],
        start: 1,
        task: "Make the time without a reader as long as you can. Look at what a person must read before the repair.",
      },
      scene: scene(
        human("team", {
          at: [0, 1],
          block: "team",
          highlight: true,
          label: "People",
          note: "must read it all",
          tone: "red",
        }),
        instructions("spec", { at: [1, 1], label: "Spec" }),
        agent("builder", { at: [2, 1], label: "Builder", note: "stuck" }),
        script("factory", { at: [2, 2], label: "Factory" }),
        check("tests", { at: [3, 1], label: "Own tests" }),
        instructions("scenarios", {
          at: [4, 0],
          block: "checklist",
          label: "Scenarios",
          tone: "green",
        }),
        judge("judge", { at: [4, 1], label: "Judge" }),
        sandbox("imitations", { at: [4, 2], label: "Imitation services" }),
        repository("main", {
          at: [5, 1],
          block: "page",
          highlight: true,
          label: "Product",
          note: "broken, unread",
          tone: "red",
        }),
        link("write", "team", "spec", { label: "write" }),
        link("tobuild", "spec", "builder"),
        link("inward", "builder", "factory", { dashed: true }),
        link("totest", "builder", "tests", { dashed: true }),
        link("tojudge", "tests", "judge", { label: "change" }),
        link("exam", "scenarios", "judge", { label: "exam" }),
        link("against", "judge", "imitations", { label: "runs against" }),
        link("scored", "judge", "main", {
          dashed: true,
          label: "merges on score",
        })
      ),
    },
    {
      body: [
        {
          at: "scenarios",
          text: "Sort what you read. The builders themselves told about the two rules, the holdout scenarios, the score and the imitation services. Single builders told about cleanup and about factories that turned inward. That is first-hand.",
        },
        {
          at: "main",
          text: "The debugging of unread code is second-hand. Nobody from outside measured the quality, the safety or the cost of a dark factory.",
        },
        "This lesson joins accounts from several teams. No account shows one factory that had all of these problems.",
      ],
      callout:
        "Ask of each factory story: who measured this, and who tells it?",
      chapter: "insight",
      id: "what-is-documented",
      label: "What the builders documented, and what is second-hand",
      scene: scene(
        human("team", {
          at: [0, 1],
          block: "team",
          label: "People",
          note: "second-hand",
          tone: "amber",
        }),
        instructions("spec", { at: [1, 1], label: "Spec", tone: "neutral" }),
        agent("builder", {
          note: "reports green",
          at: [2, 1],
          label: "Builder",
          tone: "neutral",
        }),
        script("factory", {
          at: [2, 2],
          label: "Factory",
          note: "first-hand",
          tone: "green",
        }),
        check("tests", { at: [3, 1], label: "Own tests", tone: "neutral" }),
        instructions("scenarios", {
          at: [4, 0],
          block: "checklist",
          label: "Scenarios",
          note: "first-hand",
          tone: "green",
        }),
        judge("judge", { at: [4, 1], label: "Judge", tone: "green" }),
        sandbox("imitations", {
          at: [4, 2],
          label: "Imitation services",
          tone: "green",
        }),
        repository("main", {
          at: [5, 1],
          block: "page",
          highlight: true,
          label: "Product",
          note: "quality not measured",
          tone: "amber",
        }),
        link("write", "team", "spec", { label: "write" }),
        link("tobuild", "spec", "builder"),
        link("inward", "builder", "factory", { dashed: true }),
        link("totest", "builder", "tests"),
        link("tojudge", "tests", "judge", { label: "change" }),
        link("exam", "scenarios", "judge", { label: "exam" }),
        link("against", "judge", "imitations", { label: "runs against" }),
        link("scored", "judge", "main", { label: "merges on score" })
      ),
    },
    {
      body: [
        "The design sheet for this factory. Worth a factory? Nobody from outside measured it. The input? A spec that people write. What may the agents do? All of it: write, change and merge, with no person who reads each change.",
        "How do you know? Holdout scenarios, a judge and imitation services score the behavior. None of them sees how hard the next change is. Who releases? The score. Thus the people who own the scenarios and the pass mark answer for each merge.",
        "How do you stop it? The accounts do not say. Name a person who can stop the merges, and a tripwire, as with the lesson on stopping the line. The cost? Add the rot: cleanup, a factory that turns inward, and slow repair.",
      ],
      callout:
        "Most of this is self-reported: a warning, not proof. Next: can a factory clean after itself and learn from its own failures?",
      chapter: "recap",
      explain: {
        criteria: [
          "It names the person or the rule that releases, and one person who answers for it.",
          "It names who can stop the line, and a count that stops it with no person.",
          "It says what happens to the results that already left.",
          "It names what must pass before the restart.",
        ],
        question:
          "Take work that you know, and let agents do it. Who releases a result, and who answers for it? How do you stop the line, and what must be true before you start it again?",
        sample:
          "Our line drafts replies to complaints. The team lead releases each reply, and the head of service answers for the line. The team lead can stop it, and it stops itself after three wrong replies in one day. We then read again the replies that left since the first fault. Before a restart, the past complaints with known answers must pass, and we start with a small share of the work.",
      },

      id: "recap",
      label: "What to keep",
      scene: scene(
        human("team", { at: [0, 1], block: "team", label: "People" }),
        instructions("spec", { at: [1, 1], label: "Spec" }),
        agent("builder", { at: [2, 1], label: "Builder" }),
        script("factory", { at: [2, 2], label: "Factory" }),
        check("tests", { at: [3, 1], label: "Own tests" }),
        instructions("scenarios", {
          at: [4, 0],
          block: "checklist",
          label: "Scenarios",
          tone: "green",
        }),
        judge("judge", { at: [4, 1], label: "Judge" }),
        sandbox("imitations", { at: [4, 2], label: "Imitation services" }),
        repository("main", { at: [5, 1], block: "page", label: "Product" }),
        link("write", "team", "spec", { label: "write" }),
        link("tobuild", "spec", "builder"),
        link("inward", "builder", "factory", { dashed: true }),
        link("totest", "builder", "tests"),
        link("tojudge", "tests", "judge", { label: "change" }),
        link("exam", "scenarios", "judge", { label: "exam" }),
        link("against", "judge", "imitations", { label: "runs against" }),
        link("scored", "judge", "main", { label: "merges on score" })
      ),
    },
  ],
  subtitle:
    "A capstone with no reader: what replaces reading, how it decays, and how well we know each part",
  title: "Design a dark factory, and watch it rot",
  volatility: "fast",
});
