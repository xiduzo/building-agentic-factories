import { scene } from "@factories/scene/build";
import {
  agent,
  app,
  gate,
  human,
  instructions,
  link,
  packet,
  repository,
  sandbox,
} from "@factories/scene/kit";
import { defineLesson } from "../../src/define-lesson.ts";

export default defineLesson({
  difficulty: "advanced",
  id: "a-dark-factory",
  metrics: [
    { id: "read", label: "Changes a person reads" },
    { id: "score", label: "Scenario score" },
    { id: "unread", label: "Months of code nobody has read" },
    { id: "product", label: "Share of agent work on the product" },
  ],
  minutes: 10,
  module: "10-whole-factories",
  reviewedAt: "2026-12-04",
  steps: [
    {
      body: [
        {
          at: "team",
          text: "This time the brief removes the reader. A small team sets two rules: no person writes the code, and no person reads it. People write the spec and judge the behaviour of the product.",
        },
        "This design is public. The team that operates it described it, and a visitor saw a demonstration. Nobody from outside measured its quality. Remember that at each step.",
      ],
      callout:
        "If nobody reads, the other proof of the work must carry all the weight.",
      changed: [],
      chapter: "setup",
      id: "the-brief",
      label: "The brief: nobody reads the code",
      metrics: { product: "all", read: "none", score: "—", unread: 0 },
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
          at: "builder",
          text: "The simplest draft: the spec goes to a builder agent, the agent writes the code and its own tests, and what passes merges.",
        },
        {
          at: "tests",
          text: "You saw this fail: the agent that edited the test. With no reader, nothing stands between the builder and its own grade.",
        },
        "Passing tests then show that the code and the tests agree. They do not show that the code or the tests are right.",
      ],
      callout:
        "A builder that writes its own checks proves consistency, not correctness.",
      changed: [
        "The builder writes its own tests",
        "What passes those tests merges",
      ],
      chapter: "problem",
      id: "the-first-draft-grades-itself",
      label: "The first draft grades itself",
      metrics: { product: "all", read: "none", score: "all pass", unread: 0 },
      predict: {
        answer:
          "They show that the code and the tests agree. The builder wrote both, so the tests do not show that the code is right.",
        options: [
          "That the code is right",
          "That the code and the tests agree",
          "That the spec is complete",
        ],
        question:
          "In the simplest draft the builder writes the code and its own tests. Nobody reads the code. All tests pass. What do the tests show?",
        right: 1,
      },
      scene: scene(
        human("team", { at: [0, 1], block: "team", label: "People" }),
        instructions("spec", { at: [1, 1], label: "Spec" }),
        agent("builder", { at: [2, 1], label: "Builder" }),
        gate("tests", {
          at: [3, 1],
          highlight: true,
          label: "Own tests",
          note: "written by the builder",
          tone: "red",
        }),
        repository("main", { at: [5, 1], block: "page", label: "Product" }),
        link("write", "team", "spec", { label: "write" }),
        link("tobuild", "spec", "builder"),
        link("totest", "builder", "tests", { highlight: true }),
        link("merge", "tests", "main", { label: "merges" }),
        packet("pass", "merge", { label: "passes", tone: "red" })
      ),
    },
    {
      body: [
        {
          at: "scenarios",
          text: "Write scenarios: stories of how a person uses the product from start to end. Keep them outside the repository, where the builder cannot see them. They are holdouts.",
        },
        {
          at: "judge",
          text: "A separate judge runs the product through the scenarios. The judge gives no pass or fail. It gives a score: the share of the runs it watched that would likely satisfy a user.",
        },
        {
          at: "twins",
          text: "The product talks to outside services. Thus build digital twins: imitations that behave like those services. Scenarios can then run by the thousand, with no limits and no real damage.",
        },
      ],
      callout:
        "Keep the exam where the builder cannot read it, and run it against imitations that you control.",
      changed: [
        "Holdout scenarios are outside the reach of the builder",
        "A judge scores runs against digital twins",
      ],
      chapter: "solution",
      id: "holdouts-and-twins",
      label: "Holdout scenarios and digital twins",
      lever: {
        goal: {
          found:
            "The design needs all three parts. Without one part, the builder can bend the exam, or the exam cannot run at this volume.",
          reading: "an exam that the builder cannot bend",
        },
        kind: "switches",
        otherwise: "an exam that the builder cannot bend",
        outcome: "Result",
        prompt: "The factory has",
        rules: [
          { off: [0], reading: "the builder can read the exam" },
          { off: [1], reading: "the builder grades its own work" },
          {
            off: [2],
            reading: "the runs touch real services, with limits and damage",
          },
        ],
        switches: [
          { label: "Hidden scenarios", on: false },
          { label: "A separate judge", on: false },
          { label: "Digital twins", on: false },
        ],
        task: "Set the three switches. Find what goes wrong when one switch is off. Then find the state with no problem left.",
      },
      metrics: { product: "all", read: "none", score: 0.93, unread: 1 },
      predict: {
        answer:
          "Where the builder cannot see it. Keep stories of real use in a place that the builder cannot read. Let a separate judge run the product against them.",
        options: [
          "In the repository, with the code",
          "Where the builder cannot see it",
          "In the instructions of the builder",
        ],
        question:
          "Nobody will read the code, and the builder can bend its own tests. Where do you put a check that the builder cannot bend?",
        right: 1,
      },
      scene: scene(
        human("team", { at: [0, 1], block: "team", label: "People" }),
        instructions("spec", { at: [1, 1], label: "Spec" }),
        agent("builder", { at: [2, 1], label: "Builder" }),
        gate("tests", { at: [3, 1], label: "Own tests" }),
        instructions("scenarios", {
          at: [4, 0],
          block: "checklist",
          highlight: true,
          label: "Scenarios",
          note: "hidden",
          tone: "green",
        }),
        gate("judge", {
          at: [4, 1],
          highlight: true,
          label: "Judge",
          tone: "green",
        }),
        sandbox("twins", { at: [4, 2], label: "Digital twins" }),
        repository("main", { at: [5, 1], block: "page", label: "Product" }),
        link("write", "team", "spec", { label: "write" }),
        link("tobuild", "spec", "builder"),
        link("totest", "builder", "tests"),
        link("tojudge", "tests", "judge"),
        link("exam", "scenarios", "judge", { label: "exam" }),
        link("against", "judge", "twins", { label: "runs against" }),
        link("scored", "judge", "main", { label: "score" }),
        packet("run", "scored", { label: "likely fine", tone: "green" })
      ),
    },
    {
      body: [
        {
          at: "scenarios",
          text: "The trust moved. It now rests on the scenarios, which people must write and keep current, and on a judge that is a model too.",
        },
        {
          at: "twins",
          text: "Nobody published how closely a twin matches the real service. The model bill is high: the builders name a daily cost for each engineer that worried their visitor.",
        },
        "The same visitor asked how unread code can be sensible, when models make mistakes that no person makes.",
      ],
      callout:
        "Holdouts move the trust from the code to the scenarios. They do not remove it.",
      changed: ["The weight now rests on the scenarios and the judge"],
      chapter: "trade-off",
      id: "what-it-costs",
      label: "What this costs, and what nobody measured",
      metrics: { product: "all", read: "none", score: 0.93, unread: 2 },
      scene: scene(
        human("team", {
          at: [0, 1],
          block: "team",
          label: "People",
          note: "keep the scenarios",
        }),
        instructions("spec", { at: [1, 1], label: "Spec" }),
        agent("builder", { at: [2, 1], label: "Builder" }),
        gate("tests", { at: [3, 1], label: "Own tests" }),
        instructions("scenarios", {
          at: [4, 0],
          block: "checklist",
          highlight: true,
          label: "Scenarios",
          note: "all the trust",
          tone: "amber",
        }),
        gate("judge", {
          at: [4, 1],
          label: "Judge",
          note: "also a model",
          tone: "amber",
        }),
        sandbox("twins", {
          at: [4, 2],
          label: "Digital twins",
          note: "how faithful?",
          tone: "amber",
        }),
        repository("main", { at: [5, 1], block: "page", label: "Product" }),
        link("write", "team", "spec", { label: "write" }),
        link("tobuild", "spec", "builder"),
        link("totest", "builder", "tests"),
        link("tojudge", "tests", "judge"),
        link("exam", "scenarios", "judge", { highlight: true, label: "exam" }),
        link("against", "judge", "twins", { label: "runs against" }),
        link("scored", "judge", "main", { label: "score" })
      ),
    },
    {
      body: [
        "Months pass. Each change passes the scenarios. But the scenarios see the behaviour of the product today. They do not see if you can still change the code tomorrow.",
        {
          at: "builder",
          text: "Agents copy the patterns that they find, good or bad. Duplicates and odd structures collect.",
        },
        "One team that wrote no code by hand reports on its cleanup. Its people used a fixed part of each week to clean, until that stopped scaling.",
      ],
      callout:
        "A check on behaviour says nothing about how hard the next change will be.",
      changed: ["Low-quality code collects in the product"],
      chapter: "problem",
      id: "low-quality-work-piles-up",
      label: "Then it rots: low-quality work piles up",
      metrics: { product: "most", read: "none", score: 0.94, unread: 4 },
      predict: {
        answer:
          "They do not see if the code is still easy to change. A check on behaviour says nothing about the structure of the code.",
        options: [
          "If a user is satisfied",
          "If the code is still easy to change",
          "If the product talks to services",
        ],
        question:
          "Months pass. Each change passes the scenarios, and the score stays high. The scenarios look at the behaviour of the product today. What do they not see?",
        right: 1,
      },
      scene: scene(
        human("team", { at: [0, 1], block: "team", label: "People" }),
        instructions("spec", { at: [1, 1], label: "Spec" }),
        agent("builder", {
          at: [2, 1],
          label: "Builder",
          note: "copies what it finds",
        }),
        gate("tests", { at: [3, 1], label: "Own tests" }),
        instructions("scenarios", {
          at: [4, 0],
          block: "checklist",
          label: "Scenarios",
          tone: "green",
        }),
        gate("judge", { at: [4, 1], label: "Judge", note: "still high" }),
        sandbox("twins", { at: [4, 2], label: "Digital twins" }),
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
        link("tojudge", "tests", "judge"),
        link("exam", "scenarios", "judge", { label: "exam" }),
        link("against", "judge", "twins", { label: "runs against" }),
        link("scored", "judge", "main", { highlight: true, label: "score" }),
        packet("run", "scored", { label: "passes", tone: "red" })
      ),
    },
    {
      body: [
        {
          at: "factory",
          text: "Agents can work on the factory and not on the product. One builder writes that his orchestrator, made for any project, only built itself.",
        },
        {
          at: "builder",
          text: "Then a new model replaced the old one. What worked with the old model stopped working. The new model adjusted the factory again and again and never started the real work. He abandoned the factory.",
        },
        "This is the account of one person about his own system.",
      ],
      callout:
        "Measure a factory by the product that it ships. Treat a new model as a change that needs its own evals.",
      changed: [
        "The builder works on the factory itself",
        "Little work reaches the product",
      ],
      chapter: "problem",
      id: "the-factory-turns-inward",
      label: "The factory turns inward, and the model changes",
      metrics: { product: "little", read: "none", score: 0.94, unread: 5 },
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
        app("factory", {
          at: [2, 2],
          block: "rack",
          highlight: true,
          label: "Factory",
          tone: "red",
        }),
        gate("tests", { at: [3, 1], label: "Own tests" }),
        instructions("scenarios", {
          at: [4, 0],
          block: "checklist",
          label: "Scenarios",
          tone: "green",
        }),
        gate("judge", { at: [4, 1], label: "Judge" }),
        sandbox("twins", { at: [4, 2], label: "Digital twins" }),
        repository("main", {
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
        link("tojudge", "tests", "judge"),
        link("exam", "scenarios", "judge", { label: "exam" }),
        link("against", "judge", "twins", { label: "runs against" }),
        link("scored", "judge", "main", { dashed: true, label: "score" }),
        packet("tinker", "inward", { label: "one more thing", tone: "red" })
      ),
    },
    {
      body: [
        {
          at: "team",
          text: "A fault appears that no prompt fixes. A person must open code that nobody read for months, while users wait. The time saved on reading returns as slow repair.",
        },
        "One founder who stopped reading says in an interview that to build again from nothing became easier than to repair.",
        "Other people who heard him speak tell that people had to debug the unread code by hand. It is a second-hand report.",
      ],
      callout:
        "Unread code is a debt. You pay it on the day the agents cannot fix their own work.",
      changed: [
        "The builder cannot fix the fault",
        "People must read months of unread code",
      ],
      chapter: "problem",
      id: "people-go-back-in",
      label: "People go back in",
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
        start: 1,
        task: "Make the time without a reader as long as you can. Look at what a person must read before the repair.",
      },
      metrics: {
        product: "none",
        read: "all of it, late",
        score: 0.94,
        unread: 5,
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
        app("factory", { at: [2, 2], block: "rack", label: "Factory" }),
        gate("tests", { at: [3, 1], label: "Own tests" }),
        instructions("scenarios", {
          at: [4, 0],
          block: "checklist",
          label: "Scenarios",
          tone: "green",
        }),
        gate("judge", { at: [4, 1], label: "Judge" }),
        sandbox("twins", { at: [4, 2], label: "Digital twins" }),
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
        link("tojudge", "tests", "judge"),
        link("exam", "scenarios", "judge", { label: "exam" }),
        link("against", "judge", "twins", { label: "runs against" }),
        link("scored", "judge", "main", { dashed: true, label: "score" })
      ),
    },
    {
      body: [
        {
          at: "scenarios",
          text: "Sort what you read. The builders themselves told about the two rules, the holdout scenarios, the score and the twins. They also told about the weekly cleanup and the orchestrator that built itself and broke after a model change. That is first-hand.",
        },
        {
          at: "main",
          text: "The debugging of unread code is second-hand. Nobody from outside measured the quality, the safety or the cost of a dark factory.",
        },
        "This lesson joins accounts from several teams. No account shows one factory that went through all of it.",
      ],
      callout:
        "Ask of each factory story: who measured this, and who tells it?",
      changed: [
        "Green: told by the builders themselves",
        "Amber: second-hand or not measured",
      ],
      chapter: "insight",
      id: "what-is-documented",
      label: "What is documented, and what is second-hand",
      metrics: {
        product: "none",
        read: "all of it, late",
        score: 0.94,
        unread: 5,
      },
      scene: scene(
        human("team", {
          at: [0, 1],
          block: "team",
          label: "People",
          note: "second-hand",
          tone: "amber",
        }),
        instructions("spec", { at: [1, 1], label: "Spec" }),
        agent("builder", { at: [2, 1], label: "Builder" }),
        app("factory", {
          at: [2, 2],
          block: "rack",
          label: "Factory",
          note: "first-hand",
          tone: "green",
        }),
        gate("tests", { at: [3, 1], label: "Own tests" }),
        instructions("scenarios", {
          at: [4, 0],
          block: "checklist",
          label: "Scenarios",
          note: "first-hand",
          tone: "green",
        }),
        gate("judge", { at: [4, 1], label: "Judge", tone: "green" }),
        sandbox("twins", { at: [4, 2], label: "Digital twins", tone: "green" }),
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
        link("tojudge", "tests", "judge"),
        link("exam", "scenarios", "judge", { label: "exam" }),
        link("against", "judge", "twins", { label: "runs against" }),
        link("scored", "judge", "main", { label: "score" })
      ),
    },
    {
      body: [
        "A dark factory replaces reading with holdout scenarios, the score of a judge and digital twins. The trust moves to the scenarios.",
        "It rots in known ways. Low-quality work collects, agents work on the factory, a model change breaks what worked, and people must return to code that nobody read.",
        "Most of this is self-reported and some is second-hand. Use it as a warning, not as proof.",
      ],
      callout:
        "Next: can a factory clean after itself and learn from its own failures? Some of that is practice, and some is only a claim.",
      changed: [],
      chapter: "recap",
      id: "recap",
      label: "What to keep",
      metrics: {
        product: "none",
        read: "all of it, late",
        score: 0.94,
        unread: 5,
      },
      scene: scene(
        human("team", { at: [0, 1], block: "team", label: "People" }),
        instructions("spec", { at: [1, 1], label: "Spec" }),
        agent("builder", { at: [2, 1], label: "Builder" }),
        app("factory", { at: [2, 2], block: "rack", label: "Factory" }),
        gate("tests", { at: [3, 1], label: "Own tests" }),
        instructions("scenarios", {
          at: [4, 0],
          block: "checklist",
          label: "Scenarios",
          tone: "green",
        }),
        gate("judge", { at: [4, 1], label: "Judge" }),
        sandbox("twins", { at: [4, 2], label: "Digital twins" }),
        repository("main", { at: [5, 1], block: "page", label: "Product" }),
        link("write", "team", "spec", { label: "write" }),
        link("tobuild", "spec", "builder"),
        link("inward", "builder", "factory", { dashed: true }),
        link("totest", "builder", "tests"),
        link("tojudge", "tests", "judge"),
        link("exam", "scenarios", "judge", { label: "exam" }),
        link("against", "judge", "twins", { label: "runs against" }),
        link("scored", "judge", "main", { label: "score" })
      ),
    },
  ],
  subtitle:
    "A capstone with no reader: what replaces reading, how it decays, and how well each part is known",
  title: "Design a dark factory, and watch it rot",
  volatility: "fast",
});
