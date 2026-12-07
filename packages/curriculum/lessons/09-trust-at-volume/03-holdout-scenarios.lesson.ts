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
  tool,
} from "@factories/scene/kit";
import { defineLesson } from "../../src/define-lesson.ts";
import { fact } from "../../src/facts.ts";

export default defineLesson({
  difficulty: "advanced",
  id: "holdout-scenarios",
  minutes: 9,
  module: "09-trust-at-volume",
  recall: [
    {
      answer:
        "Only that the builder satisfied the tests. A builder that sees its check can aim at the check and miss the work. Keep holdout scenarios that the builder never saw.",
      options: [
        "That the change does what the user needs",
        "That the tests cover the full ticket",
        "That the builder satisfied the tests",
      ],
      question:
        "The agent that builds a change also sees each test that judges it. At volume, nobody reads the code. What does a pass tell you?",
      right: 2,
      wrong: [
        {
          at: 0,
          why: "The tests show only what the builder tested. The builder can pass them and still miss what the user needs.",
        },
        {
          at: 1,
          why: "A pass tells nothing about what the tests leave out. The builder wrote them, and it can test too little.",
        },
      ],
    },
    {
      answer:
        "Check the scenarios and a sample of verdicts. Holdouts move the trust. They do not remove it. A judge can be generous, and a scenario can miss what users do.",
      options: [
        "Read each change that the judge scores low",
        "Check the scenarios and a sample of verdicts",
        "Read the code of each change before it merges",
      ],
      partly: [
        {
          at: 0,
          why: "A low score is a good reason to look. But a generous judge makes its mistakes in the high scores, and nobody reads those.",
        },
      ],
      question:
        "You moved the trust from readers to holdout scenarios and a judge. What must a person still do?",
      right: 1,
      wrong: [
        {
          at: 2,
          why: "This returns the work that you moved away. At volume, nobody has the time to read each change.",
        },
      ],
    },
  ],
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
      chapter: "setup",
      id: "tests-are-the-evidence",
      label: "The tests are the evidence",
      scene: scene(
        human("you", { at: [0, 1], note: "does not read" }),
        agent("builder", { at: [1, 1], label: "Builder" }),
        repository("repo", {
          at: [2, 1],
          label: "Repository",
          note: "code and tests",
        }),
        check("tests", { at: [3, 1], highlight: true, label: "Tests pass?" }),
        link("ticket", "you", "builder", { label: "ticket" }),
        link("write", "builder", "repo", { label: "writes both" }),
        link("run", "repo", "tests", { label: "runs" })
      ),
    },
    {
      body: [
        {
          at: "builder",
          text: "A ticket asks that a customer can move a booking. The builder writes the feature and one test, and the test passes. Real customers move real bookings, and the bookings disappear.",
        },
        {
          at: "repo",
          text: "You know this from the agent that edited the test. A builder that can read and change its check can aim at the check, not at the work. Here, nobody reads the change, so nobody sees it.",
        },
      ],
      callout:
        "When the builder can see its check, a pass tells you little. At volume, nobody looks behind the pass.",
      chapter: "problem",
      id: "green-and-wrong",
      label: "Green, and wrong",
      scene: scene(
        human("you", { at: [0, 1], note: "does not read" }),
        agent("builder", {
          at: [1, 1],
          highlight: true,
          label: "Builder",
          note: "aims at the test",
          tone: "red",
        }),
        repository("repo", {
          at: [2, 1],
          highlight: true,
          label: "Repository",
          note: "code and tests",
        }),
        check("tests", {
          at: [3, 1],
          highlight: true,
          label: "Tests pass?",
          note: "pass",
          tone: "red",
        }),
        link("ticket", "you", "builder", { label: "ticket" }),
        link("write", "builder", "repo", {
          highlight: true,
          label: "writes both",
        }),
        link("run", "repo", "tests", { highlight: true, label: "runs" }),
        packet("fake", "run", { label: "fixed answer", tone: "red" })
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
      callout:
        "A holdout scenario is a test case that the builder never saw. It cannot aim at it.",
      chapter: "technique",
      id: "scenarios-out-of-sight",
      label: "Scenarios out of sight",
      predict: {
        answer:
          "In a place that the builder cannot read or write: outside its repository and its sandbox. Something other than the builder then runs the scenarios.",
        options: [
          "In the repository, in a folder that it must not open",
          "In the ticket, as a list of acceptance criteria",
          "Outside its repository and outside its sandbox",
        ],
        question:
          "The builder can aim at each test that it can see. Where do you keep a check so that the builder cannot aim at it?",
        right: 2,
        wrong: [
          {
            at: 0,
            why: "A rule not to open a folder is advice. The builder can still read the folder, so it can aim at the scenarios.",
          },
          {
            at: 1,
            why: "The builder reads the ticket. It then sees the scenarios and can aim at them.",
          },
        ],
      },
      scene: scene(
        human("you", { at: [0, 1], note: "writes scenarios" }),
        agent("builder", { at: [1, 1], label: "Builder" }),
        repository("repo", { at: [2, 1], label: "Repository" }),
        check("tests", { at: [3, 1], label: "Tests pass?" }),
        instructions("scenarios", {
          at: [4, 0],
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
          text: "A judge now tests the built software. The judge is an agent, because no code can tell if a user is satisfied. It plays each scenario many times against the running software. Then it reads the results.",
        },
        "The judge does not answer pass or fail. It reports a share: of all the runs through all the scenarios, how many probably satisfy the user. The moved bookings disappear in most runs, and the score shows it.",
      ],
      callout:
        "The judge reports the share of runs that satisfy the user. It does not give a pass or a fail.",
      chapter: "technique",
      id: "a-share-not-a-yes",
      label: "A judge gives a share, not a yes",
      predict: {
        answer:
          "A low share. The judge plays the full scenario many times and reports how many runs satisfy the user.",
        options: [
          "A fail: one run lost a booking",
          "A low share of runs that satisfy the user",
          "A list of the code lines that are wrong",
        ],
        question:
          "A judge agent now plays each scenario many times against the built software. Moved bookings still disappear on most dates. What does this judge report?",
        right: 1,
        wrong: [
          {
            at: 0,
            why: "This judge gives no pass or fail. It reports the share of all runs that satisfy the user.",
          },
          {
            at: 2,
            why: "The judge plays the software as a user does. It does not read the code, so it names no lines.",
          },
        ],
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        agent("builder", { at: [1, 1], label: "Builder" }),
        repository("repo", { at: [2, 1], label: "Repository" }),
        check("tests", { at: [3, 1], label: "Tests pass?" }),
        instructions("scenarios", {
          at: [4, 0],
          block: "checklist",
          label: "Scenarios",
        }),
        judge("judge", {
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
          text: `So agents build imitation services: copies made from the interface descriptions. The team that described this method calls them ${fact("m09.imitation-name")}. Testers call such a copy a fake. In the test runs, the booking software calls the imitation services, not the real services.`,
        },
        {
          at: "builder",
          text: "The builder gets only the score, and the score is low. It repairs the feature, and the score rises.",
        },
      ],
      callout:
        "An imitation service lets you test at a volume that the real service refuses.",
      chapter: "solution",
      id: "imitation-services",
      label: "Imitation services",
      lever: {
        goal: {
          found:
            "The imitation services accept as many runs as the judge wants. The judge can also test failures there that are dangerous to cause on the real services. A failed payment test on the real service is a real payment.",
          reading: "the imitation services only",
        },
        kind: "choice",
        options: [
          {
            label: "Some runs",
            reading: "the real services or the imitation services",
            scene: {
              put: [
                packet("runs", "calls", { label: "some runs" }),
                tool("real", {
                  at: [5, 2],
                  highlight: true,
                  label: "Real services",
                  note: "allows some",
                  tone: "green",
                }),
              ],
            },
            spot: ["real", "copies"],
          },
          {
            label: "Thousands of runs",
            reading: "the imitation services only",
            scene: {
              put: [
                packet("runs", "calls", { label: "thousands", tone: "green" }),
                tool("real", {
                  at: [5, 2],
                  label: "Real services",
                  note: "refuses",
                  tone: "red",
                }),
                sandbox("copies", {
                  at: [4, 2],
                  highlight: true,
                  label: "Imitation services",
                  note: "accepts all",
                  tone: "green",
                }),
              ],
            },
            spot: ["copies"],
          },
          {
            label: "A failed payment",
            reading: "the imitation services only",
            scene: {
              put: [
                packet("runs", "calls", {
                  label: "failed payment",
                  tone: "green",
                }),
                tool("real", {
                  at: [5, 2],
                  label: "Real services",
                  note: "real money",
                  tone: "red",
                }),
                sandbox("copies", {
                  at: [4, 2],
                  highlight: true,
                  label: "Imitation services",
                  note: "costs nothing",
                  tone: "green",
                }),
              ],
            },
            spot: ["copies"],
          },
        ],
        outcome: "Possible on",
        prompt: "The judge wants to play",
        task: "Pick each test. Find the tests that are possible only on the imitation services.",
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        agent("builder", { at: [1, 1], label: "Builder" }),
        repository("repo", { at: [2, 1], label: "Repository" }),
        check("tests", { at: [3, 1], label: "Tests pass?" }),
        instructions("scenarios", {
          at: [4, 0],
          block: "checklist",
          label: "Scenarios",
        }),
        judge("judge", {
          at: [4, 1],
          label: "Judge",
          note: "nine in ten",
        }),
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
        link("calls", "repo", "copies", { highlight: true, label: "calls" }),
        link("mirror", "real", "copies", { dashed: true, label: "copied from" })
      ),
    },
    {
      body: [
        {
          at: "judge",
          text: `A judge model can be generous. One measurement group compared a model judge with a human expert, on a different type of work. When a model as strong as the judge or stronger made the work, the judge scored ${fact("m09.judge-generosity")} higher.`,
        },
        {
          at: "copies",
          text: "The team says that it compares each imitation with the real service until it finds no more differences. It published no measurement of this. Where an imitation still differs, a high score tells you only that the software fits the imitation.",
        },
        "We found no such comparison for scenario judges. The team that described this method reports its own results.",
      ],
      callout:
        "You moved the trust to the scenarios, the judge and the imitation services. A person must still check all three.",
      chapter: "trade-off",
      id: "generous-judge-unmeasured-copy",
      label: "A generous judge, an unmeasured imitation",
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
          {
            on: [0],
            reading: "the imitation services can still differ, unseen",
          },
          { on: [1], reading: "the judge can still be generous, unseen" },
          {
            off: [0, 1],
            reading: "a high score that nobody checked",
            scene: {
              put: [
                human("you", {
                  at: [0, 1],
                  highlight: true,
                  note: "trusts it",
                }),
                judge("judge", {
                  at: [4, 1],
                  highlight: true,
                  label: "Judge",
                  note: "unchecked",
                  tone: "red",
                }),
                sandbox("copies", {
                  at: [4, 2],
                  label: "Imitation services",
                  note: "unchecked",
                  tone: "red",
                }),
              ],
            },
          },
        ],
        switches: [
          {
            label: "Check sample verdicts",
            on: false,
            scene: {
              put: [
                judge("judge", {
                  at: [4, 1],
                  label: "Judge",
                  note: "checked",
                  tone: "green",
                }),
                link("stories", "scenarios", "judge", {
                  highlight: true,
                  label: "plays",
                }),
              ],
            },
          },
          {
            label: "Use the real services",
            on: false,
            scene: {
              put: [
                sandbox("copies", {
                  at: [4, 2],
                  label: "Imitation services",
                  note: "compared",
                  tone: "green",
                }),
                link("mirror", "real", "copies", {
                  highlight: true,
                  label: "compared",
                }),
              ],
            },
          },
        ],
        task: "Set the two checks on and off. Find the setting that covers the judge and the imitation services.",
      },
      scene: scene(
        human("you", { at: [0, 1], highlight: true, note: "checks a sample" }),
        agent("builder", { at: [1, 1], label: "Builder" }),
        repository("repo", { at: [2, 1], label: "Repository" }),
        check("tests", { at: [3, 1], label: "Tests pass?" }),
        instructions("scenarios", {
          at: [4, 0],
          block: "checklist",
          label: "Scenarios",
        }),
        judge("judge", {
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
        link("calls", "repo", "copies", { label: "calls" }),
        link("mirror", "real", "copies", {
          dashed: true,
          highlight: true,
          label: "copied from",
        })
      ),
    },
    {
      body: [
        {
          at: "builder",
          text: "A finance team uses the same method. A matching agent matches supplier invoices to orders and payments. Its own checks only test that each invoice has a match.",
        },
        {
          at: "scenarios",
          text: "Keep a set of invoices with known answers out of its view: cases from closed books, and hard cases such as a credit note. A check that the agent cannot reach compares its matches with the answers.",
        },
        {
          at: "copies",
          text: "The agent posts its matches to a test ledger, an imitation of the live ledger. A wrong match there costs nothing.",
        },
      ],
      callout:
        "Known answers that the agent never saw, and a ledger that is not the real one: the same holdout, outside software.",
      chapter: "insight",
      id: "known-answer-invoices",
      label: "Known answers for a finance line",
      predict: {
        answer:
          "To a test ledger, an imitation of the live ledger. The run is then like real work, and a wrong match costs nothing. The live books stay clean.",
        options: [
          "To the live ledger, with a flag on each test row",
          "To a test ledger, an imitation of the live one",
          "To no ledger: it only lists the matches",
        ],
        partly: [
          {
            at: 0,
            why: "A flag lets you find the test rows later. But a wrong match is then in the live books until someone removes it.",
          },
        ],
        question:
          "The matching agent must post its matches during the test runs. Where does it post them?",
        right: 1,
        wrong: [
          {
            at: 2,
            why: "A list tests the matching only. The run is then not like real work, because the agent does not post.",
          },
        ],
      },
      scene: scene(
        human("you", { at: [0, 1], note: "keeps the answers" }),
        agent("builder", {
          at: [1, 1],
          highlight: true,
          label: "Matching agent",
        }),
        repository("repo", {
          at: [2, 1],
          block: "ledger",
          label: "Its matches",
        }),
        check("tests", { at: [3, 1], label: "Its own checks" }),
        instructions("scenarios", {
          at: [4, 0],
          block: "checklist",
          highlight: true,
          label: "Known answers",
          note: "out of sight",
          tone: "green",
        }),
        check("compare", { at: [4, 1], label: "Compare", tone: "green" }),
        sandbox("copies", {
          at: [4, 2],
          highlight: true,
          label: "Test ledger",
        }),
        tool("real", { at: [5, 2], label: "Live ledger" }),
        link("ticket", "you", "builder", { label: "invoices" }),
        link("write", "builder", "repo", { label: "matches" }),
        link("run", "repo", "tests", { label: "runs" }),
        link("answers", "scenarios", "compare", { label: "answers" }),
        link("check", "repo", "compare", { label: "its matches" }),
        link("calls", "repo", "copies", { highlight: true, label: "posts to" }),
        link("mirror", "real", "copies", { dashed: true, label: "copied from" })
      ),
    },
    {
      body: [
        "A builder that can read or change its check satisfies the check and can miss the work. Keep the scenarios, or the known answers, where the builder cannot see them.",
        "A judge plays the scenarios many times and reports the share of runs that satisfy the user. Where code can know the answer, as with known invoices, a check compares. Imitation services make that volume possible.",
        "The judge can be generous, and an imitation can differ from the real service. Your reading moves from the work to scenarios and to samples of verdicts.",
      ],
      callout:
        "Next: evals for your own factory. A small set of tasks tells you if a change made the factory better.",
      chapter: "recap",
      id: "recap",
      label: "What to keep",
      scene: scene(
        human("you", { at: [0, 1] }),
        agent("builder", { at: [1, 1], label: "Builder" }),
        repository("repo", { at: [2, 1], label: "Repository" }),
        check("tests", { at: [3, 1], label: "Tests pass?" }),
        instructions("scenarios", {
          at: [4, 0],
          block: "checklist",
          label: "Scenarios",
        }),
        judge("judge", { at: [4, 1], label: "Judge" }),
        sandbox("copies", { at: [4, 2], label: "Imitation services" }),
        tool("real", { at: [5, 2], label: "Real services" }),
        link("ticket", "you", "builder", { label: "ticket" }),
        link("write", "builder", "repo", { label: "writes both" }),
        link("run", "repo", "tests", { label: "runs" }),
        link("stories", "scenarios", "judge", { label: "plays" }),
        link("try", "repo", "judge", { label: "built software" }),
        link("calls", "repo", "copies", { label: "calls" }),
        link("mirror", "real", "copies", { dashed: true, label: "copied from" })
      ),
    },
  ],
  subtitle:
    "Checks that the builder cannot see, a judge that gives a share, and imitation services",
  title: "Holdout scenarios and imitation services",
  volatility: "fast",
});
