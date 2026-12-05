import { scene } from "@factories/scene/build";
import {
  agent,
  check,
  human,
  instructions,
  link,
  packet,
  repository,
  script,
} from "@factories/scene/kit";
import { defineLesson } from "../../src/define-lesson.ts";
import { fact } from "../../src/facts.ts";

export default defineLesson({
  difficulty: "advanced",
  id: "the-factory-that-improves-itself",
  minutes: 10,
  module: "10-whole-factories",
  recall: [
    {
      answer:
        "A person or an outside tester. A factory cannot be the only judge of its own checks.",
      options: [
        "The factory, if its checks pass",
        "A person, or a tester from outside the factory",
        "Nobody",
      ],
      question:
        "A factory proposes changes to its own checks. Who decides on those changes?",
      right: 1,
    },
    {
      answer:
        "Which of the three it is. Unproven means that nobody showed that it works. It does not mean that it never will.",
      options: [
        "If it is practice, a claim or a guess",
        "How new it is",
        "How large the company is",
      ],
      question:
        "Before you copy a factory design from a published story, what do you ask?",
      right: 0,
    },
  ],
  reviewedAt: "2026-12-05",
  steps: [
    {
      body: [
        {
          at: "person",
          text: "The last lesson ended in rot. The plain answer is that people clean. A team reserves a fixed day each week to remove what the agents left in the code.",
        },
        {
          at: "product",
          text: "The agents produce faster than the people clean. The pile grows anyway.",
        },
      ],
      callout:
        "Work arrives at machine speed. People cannot tidy it at human speed.",
      chapter: "problem",
      id: "cleanup-by-hand",
      label: "Cleanup by hand does not scale",
      scene: scene(
        human("person", {
          at: [0, 1],
          block: "team",
          label: "People",
          note: "clean by hand",
        }),
        agent("builder", { at: [1, 1], label: "Builder" }),
        check("checks", { at: [2, 1], label: "Checks" }),
        repository("product", {
          at: [3, 1],
          block: "page",
          highlight: true,
          label: "Product",
          note: "the pile grows",
          tone: "red",
        }),
        link("work", "person", "builder", { label: "work" }),
        link("build", "builder", "checks"),
        link("pass", "checks", "product"),
        packet("more", "pass", { label: "more code", tone: "red" })
      ),
    },
    {
      body: [
        {
          at: "cleaner",
          text: "Write the few principles that the code must follow. Schedule agents that scan for departures from them and open small, focused fixes. Most fixes are quick to check and merge.",
        },
        "This is documented practice: one team describes it for its own repository. The team warns that it rests on heavy work on that repository, and may not transfer to yours.",
        "The idea is not only for code. A cleanup agent can flag skills that nobody uses, templates that drifted from the brand, and duplicate files on a shared drive. A person merges or deletes.",
      ],
      callout:
        "Pay the debt in small amounts all the time, with agents that follow written principles.",
      chapter: "solution",
      id: "cleanup-agents",
      label: "Cleanup agents",
      predict: {
        answer:
          "Agents. Scheduled agents look for departures from written principles and open small fixes. People check and merge the fixes.",
        options: [
          "More people, on more days",
          "Agents, on a schedule",
          "Nobody: stop the builder",
        ],
        question:
          "People clean one day each week, and the pile still grows. The agents produce at machine speed. Who can clean at that speed?",
        right: 1,
      },
      scene: scene(
        human("person", { at: [0, 1], block: "team", label: "People" }),
        agent("builder", { at: [1, 1], label: "Builder" }),
        check("checks", { at: [2, 1], label: "Checks" }),
        repository("product", { at: [3, 1], block: "page", label: "Product" }),
        agent("cleaner", {
          at: [3, 2],
          highlight: true,
          label: "Cleanup agent",
          note: "on a schedule",
          tone: "green",
        }),
        link("work", "person", "builder", { label: "work" }),
        link("build", "builder", "checks"),
        link("pass", "checks", "product"),
        link("tidy", "cleaner", "product", {
          highlight: true,
          label: "small fixes",
        }),
        packet("fix", "tidy", { label: "a small fix", tone: "green" })
      ),
    },
    {
      body: [
        {
          at: "rules",
          text: "When a task fails a check, an agent writes the symptom, the cause and a rule. Each agent reads the rules first. A rule is advice. Where code can test a rule, also make it a check.",
        },
        {
          at: "factory",
          text: "An agent can also propose a change to the factory itself. It cannot make that change. Only a person applies it.",
        },
        "One study describes this loop in use. Its author designed the factory, and one operator ran it.",
      ],
      callout:
        "Let the factory learn through written rules. Keep changes to the factory itself behind a person.",
      chapter: "technique",
      id: "failures-become-rules",
      label: "A loop that turns failures into rules",
      lever: {
        goal: {
          found:
            "The loop needs all three parts. A rule that nobody reads changes nothing, and a factory that changes itself has no person to approve the change.",
          reading: "the factory learns, and a person approves its changes",
        },
        kind: "switches",
        otherwise: "the factory learns, and a person approves its changes",
        outcome: "Result",
        prompt: "The loop has",
        rules: [
          {
            off: [0, 1, 2],
            reading: "no record of the failure stays",
            scene: {
              put: [
                link("learn", "checks", "rules", {
                  dashed: true,
                  label: "failure",
                }),
                instructions("rules", {
                  at: [2, 0],
                  label: "Rules",
                  note: "nothing new",
                  tone: "red",
                }),
                link("read", "rules", "builder", {
                  dashed: true,
                  label: "reads",
                }),
                agent("builder", {
                  at: [1, 1],
                  label: "Builder",
                  note: "repeats it",
                  tone: "red",
                }),
                link("propose", "builder", "factory", {
                  highlight: true,
                  label: "changes",
                }),
                packet("self-change", "propose", {
                  label: "own change",
                  tone: "red",
                }),
              ],
              take: ["rule"],
            },
          },
          {
            off: [0, 1],
            on: [2],
            reading: "no record of the failure stays",
            scene: {
              put: [
                link("learn", "checks", "rules", {
                  dashed: true,
                  label: "failure",
                }),
                instructions("rules", {
                  at: [2, 0],
                  label: "Rules",
                  note: "nothing new",
                  tone: "red",
                }),
                link("read", "rules", "builder", {
                  dashed: true,
                  label: "reads",
                }),
                agent("builder", {
                  at: [1, 1],
                  label: "Builder",
                  note: "repeats it",
                  tone: "red",
                }),
              ],
              take: ["rule"],
            },
          },
          {
            off: [0, 2],
            on: [1],
            reading: "no record of the failure stays",
            scene: {
              put: [
                link("learn", "checks", "rules", {
                  dashed: true,
                  label: "failure",
                }),
                instructions("rules", {
                  at: [2, 0],
                  label: "Rules",
                  note: "nothing new",
                  tone: "red",
                }),
                link("propose", "builder", "factory", {
                  highlight: true,
                  label: "changes",
                }),
                packet("self-change", "propose", {
                  label: "own change",
                  tone: "red",
                }),
              ],
              take: ["rule"],
            },
          },
          {
            off: [0],
            on: [1, 2],
            reading: "no record of the failure stays",
            scene: {
              put: [
                link("learn", "checks", "rules", {
                  dashed: true,
                  label: "failure",
                }),
                instructions("rules", {
                  at: [2, 0],
                  label: "Rules",
                  note: "nothing new",
                  tone: "red",
                }),
              ],
              take: ["rule"],
            },
          },
          {
            off: [1, 2],
            on: [0],
            reading: "the next agent repeats the failure",
            scene: {
              put: [
                link("read", "rules", "builder", {
                  dashed: true,
                  label: "reads",
                }),
                agent("builder", {
                  at: [1, 1],
                  label: "Builder",
                  note: "repeats it",
                  tone: "red",
                }),
                link("propose", "builder", "factory", {
                  highlight: true,
                  label: "changes",
                }),
                packet("self-change", "propose", {
                  label: "own change",
                  tone: "red",
                }),
              ],
            },
          },
          {
            off: [1],
            on: [0, 2],
            reading: "the next agent repeats the failure",
            scene: {
              put: [
                link("read", "rules", "builder", {
                  dashed: true,
                  label: "reads",
                }),
                agent("builder", {
                  at: [1, 1],
                  label: "Builder",
                  note: "repeats it",
                  tone: "red",
                }),
              ],
            },
          },
          {
            off: [2],
            on: [0, 1],
            reading: "the factory changes itself, and no person approves",
            scene: {
              put: [
                link("propose", "builder", "factory", {
                  highlight: true,
                  label: "changes",
                }),
                packet("self-change", "propose", {
                  label: "own change",
                  tone: "red",
                }),
              ],
            },
          },
        ],
        switches: [
          { label: "Failures become rules", on: false },
          { label: "Agents read the rules", on: false },
          { label: "A person applies changes", on: false },
        ],
        task: "Set the three switches. Find what goes wrong when one switch is off. Then find the state with no problem left.",
      },
      predict: {
        answer:
          "Write each failure as a rule that each later agent reads. Let agents propose changes to the factory itself, and let only a person apply them.",
        options: [
          "Use a stronger model",
          "Write each failure as a rule",
          "Run each task two times",
        ],
        question:
          "The same kind of failure occurs again in new tasks. How can the factory stop the repeat, when no person explains it each time?",
        right: 1,
      },
      scene: scene(
        human("person", {
          at: [0, 1],
          block: "team",
          label: "People",
          note: "applies",
        }),
        instructions("rules", {
          at: [2, 0],
          highlight: true,
          label: "Rules",
          tone: "green",
        }),
        agent("builder", { at: [1, 1], label: "Builder" }),
        script("factory", { at: [1, 0], label: "Factory scripts" }),
        check("checks", { note: "new rule", at: [2, 1], label: "Checks" }),
        repository("product", { at: [3, 1], block: "page", label: "Product" }),
        agent("cleaner", { at: [3, 2], label: "Cleanup agent", tone: "green" }),
        link("work", "person", "builder", { label: "work" }),
        link("read", "rules", "builder", { label: "reads" }),
        link("build", "builder", "checks"),
        link("learn", "checks", "rules", {
          highlight: true,
          label: "failure",
        }),
        link("propose", "builder", "factory", {
          dashed: true,
          label: "proposes",
        }),
        link("pass", "checks", "product"),
        link("tidy", "cleaner", "product", { label: "small fixes" }),
        packet("rule", "learn", { label: "a new rule", tone: "green" })
      ),
    },
    {
      body: [
        {
          at: "person",
          text: `The rules collect, and so do the proposals. In that study the proposals for each delivered task went ${fact("m10.proposals-per-task")}, from the first project to the last. A person decides on each.`,
        },
        "The author calls this a description, not a proven cause. And nobody rejected a proposal, while many stayed open.",
        "You met a person who approves everything. That was approval fatigue.",
      ],
      callout:
        "A loop that asks a person about each improvement moves the bottleneck back to the person.",
      chapter: "trade-off",
      id: "the-load-on-people-rises",
      label: "The load on people rises",
      lever: {
        goal: {
          found:
            "Each delivered task adds proposals, and a person decides on each one. The load on the person grows with the output of the factory.",
          reading: 12,
        },
        kind: "dial",
        min: 1,
        outcome: "Proposals that a person must decide on",
        prompt: "The factory delivers {{value}} tasks.",
        readings: [1.5, 3, 4.5, 6, 7.5, 9, 10.5, 12],
        follow: { note: "{{value}} to decide", part: "person" },
        scenes: [
          {
            from: 1,
            put: [
              human("person", {
                at: [0, 1],
                block: "team",
                highlight: true,
                label: "People",
                tone: "amber",
              }),
              packet("ask", "propose", { label: "a proposal", tone: "amber" }),
            ],
          },
          {
            from: 4,
            put: [
              human("person", {
                at: [0, 1],
                block: "team",
                highlight: true,
                label: "People",
                tone: "red",
              }),
              packet("ask", "propose", {
                label: "another proposal",
                tone: "red",
              }),
            ],
          },
        ],
        start: 2,
        task: "The numbers are an example: one and a half proposals for each delivered task. Deliver as many tasks as you can. Look at the load on the person.",
      },
      scene: scene(
        human("person", {
          at: [0, 1],
          block: "team",
          highlight: true,
          label: "People",
          note: "approve, approve",
          tone: "red",
        }),
        instructions("rules", {
          at: [2, 0],
          label: "Rules",
          note: "more each week",
          tone: "amber",
        }),
        agent("builder", { at: [1, 1], label: "Builder" }),
        script("factory", { at: [1, 0], label: "Factory scripts" }),
        check("checks", { at: [2, 1], label: "Checks" }),
        repository("product", { at: [3, 1], block: "page", label: "Product" }),
        agent("cleaner", { at: [3, 2], label: "Cleanup agent", tone: "green" }),
        link("work", "person", "builder", { label: "work" }),
        link("read", "rules", "builder", { label: "reads" }),
        link("build", "builder", "checks"),
        link("learn", "checks", "rules", { label: "failure" }),
        link("propose", "builder", "factory", {
          highlight: true,
          label: "proposes",
        }),
        link("pass", "checks", "product"),
        link("tidy", "cleaner", "product", { label: "small fixes" }),
        packet("ask", "propose", { label: "another proposal", tone: "red" })
      ),
    },
    {
      body: [
        {
          at: "checks",
          text: `The checks that guard this loop had their own faults. The test harness of the factory found ${fact("m10.own-harness-found")}.`,
        },
        {
          at: "outside",
          text: `A second, independent agent tested the factory and found ${fact("m10.independent-found")}.`,
        },
        "A tester built inside the factory has the blind spots of the factory. You know the fix from proving the work: a reviewer with fresh eyes, from outside.",
      ],
      callout:
        "A factory cannot be the only judge of its own checks. Bring a tester from outside.",
      chapter: "problem",
      id: "its-own-checks-miss",
      label: "The checks of the factory miss their own faults",
      predict: {
        answer: `The independent agent. The harness of the factory found ${fact("m10.own-harness-found")}. The independent agent found ${fact("m10.independent-found")}. A tester from inside has the blind spots of the factory.`,
        options: [
          "The harness of the factory",
          "The independent agent",
          "Both find the same faults",
        ],
        question:
          "The checks of the factory have faults. The factory has its own test harness. A second, independent agent also tests the factory. Which one finds more of the faults?",
        right: 1,
      },
      scene: scene(
        human("person", { at: [0, 1], block: "team", label: "People" }),
        instructions("rules", { at: [2, 0], label: "Rules", tone: "green" }),
        agent("builder", { at: [1, 1], label: "Builder" }),
        script("factory", { at: [1, 0], label: "Factory scripts" }),
        check("checks", {
          at: [2, 1],
          highlight: true,
          label: "Checks",
          note: "faulty",
          tone: "red",
        }),
        agent("outside", {
          at: [2, 2],
          highlight: true,
          label: "Outside tester",
          tone: "green",
        }),
        repository("product", { at: [3, 1], block: "page", label: "Product" }),
        agent("cleaner", { at: [3, 2], label: "Cleanup agent", tone: "green" }),
        link("work", "person", "builder", { label: "work" }),
        link("read", "rules", "builder", { label: "reads" }),
        link("build", "builder", "checks"),
        link("learn", "checks", "rules", { label: "failure" }),
        link("propose", "builder", "factory", {
          dashed: true,
          label: "proposes",
        }),
        link("probe", "outside", "checks", {
          highlight: true,
          label: "tests the checks",
        }),
        link("pass", "checks", "product"),
        link("tidy", "cleaner", "product", { label: "small fixes" }),
        packet("finding", "probe", { label: "a fault", tone: "green" })
      ),
    },
    {
      body: [
        {
          at: "judge",
          text: "Some loops tune the prompt of an agent by themselves. A judge agent scores the work. An agent looks for the cause of low scores and proposes an edit. The edit with the best score wins.",
        },
        `Thus the loop is only as good as its judge. One team compared its judge with human reviews. Agreement was ${fact("m10.judge-agreement")}. The judge recognized good work well, and weak work badly.`,
        {
          at: "person",
          text: "The team repaired the rubric, not only the model. A person still reviews each edit before it ships. This course found no controlled test that shows a gain from such a loop. Keep it under unproven.",
        },
      ],
      callout:
        "Rate the judge against people before you trust a loop that tunes itself to that judge.",
      chapter: "problem",
      id: "rate-the-judge",
      label: "Rate the judge before you trust the loop",
      predict: {
        answer:
          "What the judge rewards. Where the judge is wrong, the loop tunes the agent toward the mistake of the judge.",
        options: [
          "What people want",
          "What the judge rewards",
          "Nothing at all",
        ],
        question:
          "A loop tunes an agent to the scores of a model judge. Nobody checked the judge against people. What does the agent learn?",
        right: 1,
      },
      scene: scene(
        human("person", {
          at: [0, 1],
          block: "team",
          highlight: true,
          label: "People",
          note: "rate the judge",
        }),
        agent("judge", {
          at: [0, 2],
          highlight: true,
          label: "Judge agent",
          note: "scores the work",
          tone: "amber",
        }),
        instructions("rules", { at: [2, 0], label: "Rules", tone: "green" }),
        agent("builder", { at: [1, 1], label: "Builder" }),
        script("factory", { at: [1, 0], label: "Factory scripts" }),
        check("checks", { at: [2, 1], label: "Checks" }),
        agent("outside", {
          at: [2, 2],
          label: "Outside tester",
          tone: "green",
        }),
        repository("product", { at: [3, 1], block: "page", label: "Product" }),
        agent("cleaner", { at: [3, 2], label: "Cleanup agent", tone: "green" }),
        link("work", "person", "builder", { label: "work" }),
        link("rate", "person", "judge", { highlight: true, label: "rates" }),
        link("grade", "judge", "builder", { label: "scores" }),
        link("read", "rules", "builder", { label: "reads" }),
        link("build", "builder", "checks"),
        link("learn", "checks", "rules", { label: "failure" }),
        link("propose", "builder", "factory", {
          dashed: true,
          label: "proposes",
        }),
        link("probe", "outside", "checks", { label: "tests the checks" }),
        link("pass", "checks", "product"),
        link("tidy", "cleaner", "product", { label: "small fixes" })
      ),
    },
    {
      body: [
        {
          at: "cleaner",
          text: "Now sort the drawing by what supports each part. Green is documented practice: cleanup agents, rules, and changes to the factory that a person approves. Each rests on a report by one team or one author about its own work.",
        },
        {
          at: "watcher",
          text: "Amber is a claim of vendors: a factory that watches each stage of the work and improves when it observes itself. This course found no public test of such a loop.",
        },
        {
          at: "chooser",
          text: "Red is speculation: a factory that picks its own work.",
        },
      ],
      callout:
        "Before you copy a design, ask which of the three it is: practice, claim or guess.",
      chapter: "insight",
      id: "three-kinds-of-claim",
      label: "Three kinds of claim",
      scene: scene(
        human("person", {
          at: [0, 1],
          block: "team",
          label: "People",
          tone: "neutral",
        }),
        agent("chooser", {
          at: [0, 2],
          highlight: true,
          label: "Picks its work",
          note: "speculation",
          tone: "red",
        }),
        instructions("rules", {
          at: [2, 0],
          label: "Rules",
          note: "documented",
          tone: "green",
        }),
        agent("builder", { at: [1, 1], label: "Builder" }),
        script("factory", {
          at: [1, 0],
          label: "Factory scripts",
          note: "documented",
          tone: "green",
        }),
        check("checks", { at: [2, 1], label: "Checks", tone: "neutral" }),
        agent("outside", {
          at: [2, 2],
          label: "Outside tester",
          tone: "green",
        }),
        repository("product", { at: [3, 1], block: "page", label: "Product" }),
        agent("cleaner", {
          at: [3, 2],
          label: "Cleanup agent",
          note: "documented",
          tone: "green",
        }),
        script("watcher", {
          at: [3, 0],
          label: "Watches itself",
          note: "vendor claim",
          tone: "amber",
        }),
        link("work", "person", "builder", { label: "work" }),
        link("pick", "chooser", "builder", { dashed: true, label: "?" }),
        link("read", "rules", "builder", { label: "reads" }),
        link("build", "builder", "checks"),
        link("learn", "checks", "rules", { label: "failure" }),
        link("propose", "builder", "factory", {
          dashed: true,
          label: "proposes",
        }),
        link("observe", "product", "watcher", {
          dashed: true,
          label: "improves itself?",
        }),
        link("probe", "outside", "checks", { label: "tests the checks" }),
        link("pass", "checks", "product"),
        link("tidy", "cleaner", "product", { label: "small fixes" })
      ),
    },
    {
      body: [
        {
          at: "chooser",
          text: "Some ladders of autonomy put it at the top. The system reads signals from use and decides what to build, inside a mission that people set.",
        },
        "Nobody showed that such a system exists. Tests that could show this level are almost absent.",
        {
          at: "person",
          text: "This course found no audited example. In the study of the rule loop, people still wrote what to build.",
        },
      ],
      callout:
        "Unproven means that nobody showed that it works. It does not mean that it never will.",
      chapter: "insight",
      id: "picking-its-own-work",
      label: "A factory that picks its own work is unproven",
      scene: scene(
        human("person", {
          at: [0, 1],
          block: "team",
          highlight: true,
          label: "People",
          note: "still set the work",
        }),
        agent("chooser", {
          at: [0, 2],
          highlight: true,
          label: "Picks its work",
          note: "unproven",
          tone: "red",
        }),
        instructions("rules", { at: [2, 0], label: "Rules", tone: "green" }),
        agent("builder", { at: [1, 1], label: "Builder" }),
        script("factory", {
          at: [1, 0],
          label: "Factory scripts",
        }),
        check("checks", { at: [2, 1], label: "Checks" }),
        agent("outside", {
          at: [2, 2],
          label: "Outside tester",
          tone: "green",
        }),
        repository("product", { at: [3, 1], block: "page", label: "Product" }),
        agent("cleaner", { at: [3, 2], label: "Cleanup agent", tone: "green" }),
        script("watcher", {
          at: [3, 0],
          label: "Watches itself",
          tone: "amber",
        }),
        link("work", "person", "builder", { highlight: true, label: "work" }),
        link("pick", "chooser", "builder", { dashed: true, label: "?" }),
        link("read", "rules", "builder", { label: "reads" }),
        link("build", "builder", "checks"),
        link("learn", "checks", "rules", { label: "failure" }),
        link("propose", "builder", "factory", {
          dashed: true,
          label: "proposes",
        }),
        link("observe", "product", "watcher", {
          dashed: true,
          label: "improves itself?",
        }),
        link("probe", "outside", "checks", { label: "tests the checks" }),
        link("pass", "checks", "product"),
        link("tidy", "cleaner", "product", { label: "small fixes" })
      ),
    },
    {
      body: [
        "Cleanup agents and a loop from failure to rule are real, in the reports of the few who operate them. Both keep a person who approves, and the load on that person grows.",
        "The checks of a factory miss their own faults, and an independent tester finds them. Rate a judge against people before a loop tunes to it. A factory that picks its own work is unproven.",
        "One thing held across the whole course. Work became cheap to make, and it stayed hard to prove. So put each rule where its risk needs it: advice, guardrail, check, judge or a person.",
      ],
      callout:
        "Keep the judge out of the reach of the builder. Read what a mistake would make costly. Keep a named person responsible. That is the course.",
      chapter: "recap",
      id: "recap",
      label: "What to keep",
      scene: scene(
        human("person", { at: [0, 1], block: "team", label: "People" }),
        instructions("rules", { at: [2, 0], label: "Rules", tone: "green" }),
        agent("builder", { at: [1, 1], label: "Builder" }),
        script("factory", { at: [1, 0], label: "Factory scripts" }),
        check("checks", { at: [2, 1], label: "Checks" }),
        agent("outside", {
          at: [2, 2],
          label: "Outside tester",
          tone: "green",
        }),
        repository("product", { at: [3, 1], block: "page", label: "Product" }),
        agent("cleaner", { at: [3, 2], label: "Cleanup agent", tone: "green" }),
        link("work", "person", "builder", { label: "work" }),
        link("read", "rules", "builder", { label: "reads" }),
        link("build", "builder", "checks"),
        link("learn", "checks", "rules", { label: "failure" }),
        link("propose", "builder", "factory", {
          dashed: true,
          label: "proposes",
        }),
        link("probe", "outside", "checks", { label: "tests the checks" }),
        link("pass", "checks", "product"),
        link("tidy", "cleaner", "product", { label: "small fixes" })
      ),
    },
  ],
  subtitle:
    "Cleanup agents and a loop from failure to rule: what is practice, what is a claim and what is a guess",
  title: "The factory that improves itself, and what is unproven",
  volatility: "fast",
});
