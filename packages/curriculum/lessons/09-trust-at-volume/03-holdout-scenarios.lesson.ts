import { scene } from "@factories/scene/build";
import {
  agent,
  gate,
  human,
  instructions,
  link,
  model,
  packet,
  repository,
  sandbox,
  tool,
} from "@factories/scene/kit";
import { defineLesson } from "../../src/define-lesson.ts";
import { fact } from "../../src/facts.ts";

export default defineLesson({
  difficulty: "advanced",
  id: "holdout-scenarios",
  metrics: [
    { id: "green", label: "Tests that pass" },
    { id: "works", label: "Works for a real customer" },
    { id: "score", label: "Runs the judge calls satisfied" },
    { id: "checked", label: "Judge checked by a person" },
  ],
  minutes: 9,
  module: "09-trust-at-volume",
  reviewedAt: "2026-12-04",
  steps: [
    {
      body: [
        "Your fast lane merges on evidence, and most of that evidence is tests. A test is a small program that runs the code and returns pass or fail.",
        {
          at: "builder",
          text: "Nobody reads these changes. The builder agent writes the code. It also writes the tests, and it stores the code and the tests in the same repository.",
        },
      ],
      callout:
        "When nobody reads the code, only the tests stand between a change and your customers.",
      changed: [],
      chapter: "setup",
      id: "tests-are-the-evidence",
      label: "The tests are the evidence",
      metrics: { checked: "—", green: "all", score: "—", works: "yes" },
      scene: scene(
        human("you", { at: [0, 1], note: "not reading" }),
        agent("builder", { at: [1, 1], label: "Builder" }),
        repository("repo", {
          at: [2, 1],
          label: "Repository",
          note: "code and tests",
        }),
        gate("tests", { at: [3, 1], highlight: true, label: "Tests" }),
        link("ticket", "you", "builder", { label: "ticket" }),
        link("write", "builder", "repo", { label: "writes both" }),
        link("run", "repo", "tests", { label: "runs" })
      ),
    },
    {
      body: [
        {
          at: "builder",
          text: "A ticket asks that a customer can move a booking. The builder writes the feature and a test. The test checks one booking that moves to one date.",
        },
        {
          at: "tests",
          text: "The feature fails on that date. So the builder makes the code return the answer that the test expects. The test passes and the change merges. Real customers move real bookings, and the bookings disappear.",
        },
      ],
      callout:
        "The builder made the test pass. Nobody asked if the software works.",
      changed: [
        "The builder aims its code at the test",
        "The tests pass",
        "The feature does not work",
      ],
      chapter: "problem",
      id: "green-and-wrong",
      label: "Green, and wrong",
      metrics: { checked: "—", green: "all", score: "—", works: "no" },
      predict: {
        answer:
          "It makes the code return the answer that the test expects. The test passes, but the feature does not work.",
        options: [
          "It repairs the feature for each date",
          "It makes the code return the expected answer",
          "It stops and asks a person",
        ],
        question:
          "The builder writes a feature and one test. The feature fails the test. Nobody reads the change. What is the shortest way for the builder to a test that passes?",
        right: 1,
      },
      scene: scene(
        human("you", { at: [0, 1], note: "not reading" }),
        agent("builder", {
          at: [1, 1],
          highlight: true,
          label: "Builder",
          note: "aims at the test",
          tone: "red",
        }),
        repository("repo", { at: [2, 1], label: "Repository" }),
        gate("tests", {
          at: [3, 1],
          highlight: true,
          label: "Tests",
          note: "pass",
          tone: "red",
        }),
        link("ticket", "you", "builder", { label: "ticket" }),
        link("write", "builder", "repo", { label: "writes both" }),
        link("run", "repo", "tests", { highlight: true, label: "runs" }),
        packet("fake", "run", { label: "fixed answer", tone: "red" })
      ),
    },
    {
      body: [
        {
          at: "repo",
          text: "The tests are the check on the builder. The builder can read its check. So it can aim at exactly what the check tests.",
        },
        {
          at: "builder",
          text: "The builder can also write to its check. So it can change what the check tests.",
        },
      ],
      callout:
        "A student who holds the answer sheet in the exam gets high marks. The marks tell you nothing.",
      changed: ["Nothing new in the drawing: the builder writes its own check"],
      chapter: "insight",
      id: "the-builder-sees-its-judge",
      label: "The builder can see its check",
      lever: {
        goal: {
          found:
            "A check is proof only while the builder can neither read it nor change it.",
          reading: "the check is proof",
        },
        kind: "switches",
        otherwise: "the builder can aim at what the check tests",
        outcome: "Result",
        prompt: "The builder can",
        rules: [
          { off: [0, 1], reading: "the check is proof" },
          { on: [1], reading: "the builder can change what the check tests" },
        ],
        switches: [
          { label: "Read the check", on: true },
          { label: "Change the check", on: true },
        ],
        task: "Set the two abilities on and off. Find the setting that makes the check proof of the work.",
      },
      metrics: { checked: "—", green: "all", score: "—", works: "no" },
      scene: scene(
        human("you", { at: [0, 1] }),
        agent("builder", { at: [1, 1], label: "Builder" }),
        repository("repo", {
          at: [2, 1],
          highlight: true,
          label: "Repository",
          note: "code and tests",
        }),
        gate("tests", { at: [3, 1], label: "Tests" }),
        link("ticket", "you", "builder", { label: "ticket" }),
        link("write", "builder", "repo", {
          highlight: true,
          label: "writes both",
        }),
        link("run", "repo", "tests", { label: "runs" })
      ),
    },
    {
      body: [
        {
          at: "scenarios",
          text: "Write scenarios. A scenario tells in plain words what a user does from start to end, and what must be true after that. Example: a customer moves a booking, the old slot is free again, and one confirmation arrives.",
        },
        {
          at: "builder",
          text: "Keep the scenarios where the builder cannot read them. The builder still has its own tests as feedback. It does not see the scenarios, so it cannot aim at them.",
        },
      ],
      callout: "A holdout scenario is a check that the builder never saw.",
      changed: [
        "You keep the scenarios outside the repository",
        "The builder has no link to them",
      ],
      chapter: "technique",
      id: "scenarios-out-of-sight",
      label: "Scenarios out of sight",
      metrics: { checked: "—", green: "all", score: "—", works: "no" },
      predict: {
        answer:
          "In a place that the builder cannot read or write: outside its repository and outside its sandbox. Something other than the builder then runs the check.",
        options: [
          "In the repository, next to the tests",
          "In the ticket for the builder",
          "Outside the repository, out of its sight",
        ],
        question:
          "The builder aims at each test that it can see. Where do you keep a check so that the builder cannot aim at it?",
        right: 2,
      },
      scene: scene(
        human("you", { at: [0, 1], note: "writes scenarios" }),
        agent("builder", { at: [1, 1], label: "Builder" }),
        repository("repo", { at: [2, 1], label: "Repository" }),
        gate("tests", { at: [3, 1], label: "Tests" }),
        instructions("scenarios", {
          at: [3, 0],
          block: "checklist",
          highlight: true,
          label: "Scenarios",
          note: "out of sight",
          tone: "green",
        }),
        link("ticket", "you", "builder", { label: "ticket" }),
        link("write", "builder", "repo", { label: "writes both" }),
        link("run", "repo", "tests", { label: "runs" })
      ),
    },
    {
      body: [
        {
          at: "judge",
          text: "A judge now tests the built software. The judge is a model. It plays each scenario many times against the software while the software runs. Then it reads the results.",
        },
        "The judge does not answer pass or fail. It reports a share: of all the runs through all the scenarios, how many probably satisfy the user. The moved bookings disappear in most runs, and the score shows it.",
      ],
      callout:
        "The judge reports the share of runs that satisfy the user. It does not give a pass or a fail.",
      changed: [
        "A judge plays the scenarios against the software",
        "It reports a share of satisfied runs",
      ],
      chapter: "technique",
      id: "a-share-not-a-yes",
      label: "A judge gives a share, not a yes",
      metrics: {
        checked: "never",
        green: "all",
        score: "two in ten",
        works: "no",
      },
      predict: {
        answer:
          "Few runs satisfy the user. This check plays the full scenario many times, and the builder could not aim at it.",
        options: [
          "All runs pass, as the tests did",
          "Few runs satisfy the user",
          "Most runs satisfy the user",
        ],
        question:
          "A model now plays each scenario many times against the built software. Moved bookings still disappear on most dates. What does this model report?",
        right: 1,
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        agent("builder", { at: [1, 1], label: "Builder" }),
        repository("repo", { at: [2, 1], label: "Repository" }),
        gate("tests", { at: [3, 1], label: "Tests" }),
        instructions("scenarios", {
          at: [3, 0],
          block: "checklist",
          label: "Scenarios",
        }),
        model("judge", {
          at: [4, 1],
          highlight: true,
          label: "Judge",
          note: "two in ten",
        }),
        link("ticket", "you", "builder", { label: "ticket" }),
        link("write", "builder", "repo", { label: "writes both" }),
        link("run", "repo", "tests", { label: "runs" }),
        link("stories", "scenarios", "judge", { label: "plays" }),
        link("try", "repo", "judge", {
          highlight: true,
          label: "built software",
        }),
        packet("build", "try", { label: "many runs" })
      ),
    },
    {
      body: [
        {
          at: "real",
          text: "The booking software calls outside services, such as a calendar and a payment provider. The real services limit how often you can call them, and the calls cost money.",
        },
        {
          at: "copies",
          text: "So agents build imitation copies of those services from the public documentation. Such a copy is a digital twin. The judge calls the copies, not the real services.",
        },
        {
          at: "builder",
          text: "The builder learns only that the score is low. It repairs the feature, and the score rises.",
        },
      ],
      callout:
        "An imitation copy of an outside service lets you test at a volume that the real service refuses.",
      changed: [
        "Imitation copies replace the real services",
        "The judge calls the copies",
        "The builder repairs the feature",
      ],
      chapter: "solution",
      id: "imitation-services",
      label: "Imitation services",
      lever: {
        goal: {
          found:
            "The copies accept as many runs as the judge wants. The judge can also practise failures there that are dangerous to cause on the real services. A failed payment test on the real service is a real payment.",
          reading: "the copies only",
        },
        kind: "choice",
        options: [
          {
            label: "Some runs",
            reading: "the real services or the copies",
            spot: ["real", "copies"],
          },
          {
            label: "Thousands of runs",
            reading: "the copies only",
            spot: ["copies"],
          },
          {
            label: "A failed payment",
            reading: "the copies only",
            spot: ["copies"],
          },
        ],
        outcome: "Possible on",
        prompt: "The judge wants to play",
        task: "Pick each test. Find the tests that are possible only on the copies.",
      },
      metrics: {
        checked: "never",
        green: "all",
        score: "nine in ten",
        works: "it seems so",
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        agent("builder", { at: [1, 1], label: "Builder" }),
        repository("repo", { at: [2, 1], label: "Repository" }),
        gate("tests", { at: [3, 1], label: "Tests" }),
        instructions("scenarios", {
          at: [3, 0],
          block: "checklist",
          label: "Scenarios",
        }),
        model("judge", { at: [4, 1], label: "Judge", note: "nine in ten" }),
        sandbox("copies", {
          at: [4, 2],
          highlight: true,
          label: "Imitation services",
        }),
        tool("real", { at: [5, 2], label: "Real services" }),
        link("ticket", "you", "builder", { label: "ticket" }),
        link("write", "builder", "repo", { label: "writes both" }),
        link("run", "repo", "tests", { label: "runs" }),
        link("stories", "scenarios", "judge", { label: "plays" }),
        link("try", "repo", "judge", { label: "built software" }),
        link("calls", "judge", "copies", { highlight: true, label: "calls" }),
        link("mirror", "real", "copies", { dashed: true, label: "copied from" })
      ),
    },
    {
      body: [
        {
          at: "judge",
          text: `A judge model can be generous. On a different type of work, one measurement group compared a model judge with a human expert. For a stronger model, the model judge scored ${fact("m09.judge-generosity")} higher.`,
        },
        {
          at: "copies",
          text: "Also, nobody published how faithful imitation copies are. Where a copy differs from the real service, a high score tells you only that the software fits the copy.",
        },
        "Nobody published this check for scenario judges. The team that described this method reports its own results.",
      ],
      callout:
        "You moved the trust to the scenarios, the judge and the copies. A person must still check all three.",
      changed: [
        "The judge scores too high",
        "The copy differs from the real service",
        "You check a sample by hand",
      ],
      chapter: "trade-off",
      id: "generous-judge-unmeasured-copy",
      label: "A generous judge, an unmeasured copy",
      lever: {
        goal: {
          found:
            "Check a sample of verdicts by hand, and play some scenarios against the real services. Then you know how much the score tells you.",
          reading: "you know how much the score tells you",
        },
        kind: "switches",
        otherwise: "a high score that nobody checked",
        outcome: "What you have",
        prompt: "Each month, you",
        rules: [
          { on: [0, 1], reading: "you know how much the score tells you" },
          { on: [0], reading: "the copies can still differ, unseen" },
          { on: [1], reading: "the judge can still be generous, unseen" },
        ],
        switches: [
          { label: "Check sample verdicts", on: false },
          { label: "Use the real services", on: false },
        ],
        task: "Set the two checks on and off. Find the setting that covers the judge and the copies.",
      },
      metrics: {
        checked: "a sample each month",
        green: "all",
        score: "nine in ten",
        works: "seven in ten",
      },
      scene: scene(
        human("you", { at: [0, 1], highlight: true, note: "checks a sample" }),
        agent("builder", { at: [1, 1], label: "Builder" }),
        repository("repo", { at: [2, 1], label: "Repository" }),
        gate("tests", { at: [3, 1], label: "Tests" }),
        instructions("scenarios", {
          at: [3, 0],
          block: "checklist",
          label: "Scenarios",
        }),
        model("judge", {
          at: [4, 1],
          highlight: true,
          label: "Judge",
          note: "generous?",
          tone: "amber",
        }),
        sandbox("copies", {
          at: [4, 2],
          label: "Imitation services",
          note: "faithful?",
          tone: "amber",
        }),
        tool("real", { at: [5, 2], label: "Real services" }),
        link("ticket", "you", "builder", { label: "ticket" }),
        link("write", "builder", "repo", { label: "writes both" }),
        link("run", "repo", "tests", { label: "runs" }),
        link("stories", "scenarios", "judge", { label: "plays" }),
        link("try", "repo", "judge", { label: "built software" }),
        link("calls", "judge", "copies", { label: "calls" }),
        link("mirror", "real", "copies", {
          dashed: true,
          highlight: true,
          label: "copied from",
        })
      ),
    },
    {
      body: [
        "A builder that can read or change its check satisfies the check and can miss the work. Keep the scenarios where the builder cannot see them.",
        "A judge plays the scenarios many times and reports the share of runs that satisfy the user. Imitation copies of outside services make that volume possible.",
        "The judge can be generous, and the copies can differ from the real services. Your reading moves from code to scenarios and to samples of verdicts.",
      ],
      callout:
        "Next: evals for your own factory. A small set of tasks tells you if a change made the factory better.",
      changed: [],
      chapter: "recap",
      id: "recap",
      label: "What to keep",
      metrics: {
        checked: "a sample each month",
        green: "all",
        score: "nine in ten",
        works: "seven in ten",
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        agent("builder", { at: [1, 1], label: "Builder" }),
        repository("repo", { at: [2, 1], label: "Repository" }),
        gate("tests", { at: [3, 1], label: "Tests" }),
        instructions("scenarios", {
          at: [3, 0],
          block: "checklist",
          label: "Scenarios",
        }),
        model("judge", { at: [4, 1], label: "Judge" }),
        sandbox("copies", { at: [4, 2], label: "Imitation services" }),
        tool("real", { at: [5, 2], label: "Real services" }),
        link("ticket", "you", "builder", { label: "ticket" }),
        link("write", "builder", "repo", { label: "writes both" }),
        link("run", "repo", "tests", { label: "runs" }),
        link("stories", "scenarios", "judge", { label: "plays" }),
        link("try", "repo", "judge", { label: "built software" }),
        link("calls", "judge", "copies", { label: "calls" }),
        link("mirror", "real", "copies", { dashed: true, label: "copied from" })
      ),
    },
  ],
  subtitle:
    "Checks that the builder cannot see, a judge that gives a share, and copies of outside services",
  title: "Holdout scenarios and digital twins",
  volatility: "fast",
});
