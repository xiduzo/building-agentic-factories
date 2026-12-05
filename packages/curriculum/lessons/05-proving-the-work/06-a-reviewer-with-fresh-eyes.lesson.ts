import { scene } from "@factories/scene/build";
import {
  agent,
  check,
  contextWindow,
  human,
  instructions,
  link,
  packet,
  repository,
} from "@factories/scene/kit";
import { defineLesson } from "../../src/define-lesson.ts";
import { fact } from "../../src/facts.ts";

export default defineLesson({
  difficulty: "intermediate",
  id: "a-reviewer-with-fresh-eyes",
  minutes: 11,
  module: "05-proving-the-work",
  recall: [
    {
      answer:
        "Little. A reviewer catches some problems and misses others. Use it as a filter, and do not let its silence decide.",
      options: [
        "The reviewer found no problem, and it can miss some",
        "The change is correct, if the reviewer had the spec",
        "The request to the reviewer was too narrow",
      ],
      question:
        "A reviewer agent reads a change and reports nothing. What does that silence tell you?",
      right: 0,
      wrong: [
        {
          at: 1,
          why: "A reviewer with the spec can still miss a gap. It is a model.",
        },
        {
          at: 2,
          why: "Silence does not show that. A good request and a correct change also give an empty report.",
        },
      ],
    },
    {
      answer:
        "Tell it what a finding is: a gap between the work and the spec. A reviewer that you ask for problems frequently gives problems.",
      options: [
        "Report only the problems that you are sure of",
        "Report at most three problems for each change",
        "Report only where the work does not meet the spec",
      ],
      partly: [
        {
          at: 0,
          why: "This removes some weak findings. But the reviewer still decides what a problem is, and it can be sure of a point of style. Tell it what a finding is.",
        },
      ],
      question:
        "You ask a reviewer agent to find problems. It finds some each time, and a number of them are not real. Which instruction helps most?",
      right: 2,
      wrong: [
        {
          at: 1,
          why: "A limit on the number does not tell a real problem from a false one. It can remove a real problem.",
        },
      ],
    },
  ],
  reviewedAt: "2026-12-05",
  steps: [
    {
      body: [
        "In the lesson on who says done, rung four was a reviewer that did not do the work. The builder knows its own reasons for the work, so it grades the work too kindly.",
        {
          at: "rinput",
          text: "So you start a second agent as the reviewer. Its context holds the change and the spec, and nothing of the talk that made the work. It can read the change, but it cannot edit it.",
        },
        "A reviewer agent works as a judge: a model that passes or fails work that code cannot test. Like every judge, it can be wrong. It reports problems that are not there, and its silence proves little.",
      ],
      callout:
        "A reviewer with a fresh context can see more. New here: the findings that are not real, and what its silence means.",
      chapter: "setup",
      id: "a-reviewer-that-was-not-there",
      label: "Rung four, in practice",
      scene: scene(
        human("you", { at: [0, 1] }),
        agent("builder", { at: [2, 1], label: "Builder" }),
        contextWindow("binput", {
          at: [2, 0],
          label: "Builder context",
          level: 0.8,
        }),
        repository("change", { at: [4, 1], label: "Change" }),
        instructions("spec", { at: [0, 3], label: "Spec" }),
        agent("reviewer", {
          at: [2, 3],
          highlight: true,
          label: "Reviewer",
          tone: "green",
        }),
        contextWindow("rinput", {
          at: [3, 3],
          highlight: true,
          label: "Reviewer context",
          level: 0.2,
          note: "no history",
        }),
        link("ask", "you", "builder", { label: "ask" }),
        link("breads", "binput", "builder", { label: "reads" }),
        link("bwrites", "builder", "binput", { label: "writes" }),
        link("builds", "builder", "change", { label: "built" }),
        link("given", "change", "rinput", {
          highlight: true,
          label: "the change",
        }),
        link("rreads", "rinput", "reviewer", { label: "reads" }),
        link("rwrites", "reviewer", "rinput", { label: "writes" }),
        link("against", "spec", "rinput", { label: "the spec" })
      ),
    },
    {
      body: [
        {
          at: "reviewer",
          text: "The reviewer compares the change with the spec. The spec says: one use for each customer. The reviewer follows what occurs when two orders arrive together, and reports the double use.",
        },
        {
          at: "rinput",
          text: "No earlier reasoning told the reviewer that the work was right. So it looked.",
        },
      ],
      callout:
        "The reviewer runs on the same model as the builder. The difference is what its context holds.",
      chapter: "solution",
      id: "it-finds-what-the-builder-missed",
      label: "It finds what the builder missed",
      scene: scene(
        human("you", { at: [0, 1], highlight: true }),
        agent("builder", { at: [2, 1], label: "Builder" }),
        contextWindow("binput", {
          at: [2, 0],
          label: "Builder context",
          level: 0.8,
        }),
        repository("change", { at: [4, 1], label: "Change", tone: "amber" }),
        instructions("spec", { at: [0, 3], label: "Spec" }),
        agent("reviewer", { at: [2, 3], label: "Reviewer", tone: "green" }),
        contextWindow("rinput", {
          at: [3, 3],
          label: "Reviewer context",
          level: 0.3,
        }),
        link("ask", "you", "builder", { label: "ask" }),
        link("breads", "binput", "builder", { label: "reads" }),
        link("bwrites", "builder", "binput", { label: "writes" }),
        link("builds", "builder", "change", { label: "built" }),
        link("given", "change", "rinput", { label: "the change" }),
        link("rreads", "rinput", "reviewer", { label: "reads" }),
        link("rwrites", "reviewer", "rinput", { label: "writes" }),
        link("against", "spec", "rinput", { label: "the spec" }),
        link("findings", "reviewer", "you", {
          highlight: true,
          label: "findings",
        }),
        packet("found", "findings", { label: "used twice", tone: "green" })
      ),
    },
    {
      body: [
        {
          at: "you",
          text: "The report has ten findings. One is the double use. The others: rename this, add a layer there, test an order with no items, which the shop cannot create.",
        },
        {
          at: "reviewer",
          text: `A reviewer that must find problems frequently finds some. In a study from ${fact("m05.reviewer.overcorrection-study-date")}, models judged code against its requirements. They often called correct code wrong, and more often when they had to explain and propose a fix.`,
        },
        "If you act on all ten, the work grows and becomes harder to read.",
      ],
      callout:
        "A reviewer that you ask for problems gives problems. Some are real. A fix for the others can make the work worse.",
      chapter: "problem",
      id: "nine-findings-that-are-not-problems",
      label: "And nine findings that are not problems",
      predict: {
        answer:
          "It reports things that are not problems. A reviewer that must find problems frequently finds some.",
        options: [
          "It reports the one real problem and stops",
          "It reports more things, and they are not problems",
          "It reports that the rest of the change is correct",
        ],
        question:
          "The reviewer found the double use. Its instruction was: find the problems in this change. What does it most often do when the real problems are all in its report?",
        right: 1,
        wrong: [
          {
            at: 0,
            why: "Its instruction is to find problems. So it seldom stops at one.",
          },
          {
            at: 2,
            why: "Its instruction does not ask it to confirm good work. It looks for more to report.",
          },
        ],
      },
      scene: scene(
        human("you", { at: [0, 1], note: "which are real?" }),
        agent("builder", { at: [2, 1], label: "Builder" }),
        contextWindow("binput", {
          at: [2, 0],
          label: "Builder context",
          level: 0.8,
        }),
        repository("change", { at: [4, 1], label: "Change", tone: "amber" }),
        instructions("spec", { at: [0, 3], label: "Spec" }),
        agent("reviewer", {
          at: [2, 3],
          highlight: true,
          label: "Reviewer",
          note: "finds something",
          tone: "red",
        }),
        contextWindow("rinput", {
          at: [3, 3],
          label: "Reviewer context",
          level: 0.3,
        }),
        link("ask", "you", "builder", { label: "ask" }),
        link("breads", "binput", "builder", { label: "reads" }),
        link("bwrites", "builder", "binput", { label: "writes" }),
        link("builds", "builder", "change", { label: "built" }),
        link("given", "change", "rinput", { label: "the change" }),
        link("rreads", "rinput", "reviewer", { label: "reads" }),
        link("rwrites", "reviewer", "rinput", { label: "writes" }),
        link("against", "spec", "rinput", { label: "the spec" }),
        link("findings", "reviewer", "you", {
          highlight: true,
          label: "findings",
        }),
        packet("found", "findings", { label: "mostly not real", tone: "red" })
      ),
    },
    {
      body: [
        {
          at: "reviewer",
          text: "Change the request. Tell the reviewer: check that the work meets each requirement in the spec, report only what makes the work wrong, and ignore style.",
        },
        "Some review setups add one more pass: a second look that tests each finding against the work and removes the findings that do not hold.",
      ],
      callout:
        "Tell the reviewer what a finding is: a gap between the work and the spec.",
      chapter: "technique",
      id: "ask-only-for-real-gaps",
      label: "Ask only for real gaps",
      lever: {
        goal: {
          found:
            "The second pass tests each finding against the work and removes the findings that do not hold. Each pass is one more agent run.",
          reading: 0,
        },
        kind: "choice",
        options: [
          {
            label: "Find problems",
            reading: 9,
            scene: {
              put: [
                agent("reviewer", {
                  at: [2, 3],
                  label: "Reviewer",
                  note: "finds a lot",
                  tone: "red",
                }),
                link("against", "spec", "rinput", {
                  dashed: true,
                  label: "the spec",
                }),
                packet("found", "findings", {
                  label: "mostly not real",
                  tone: "red",
                }),
              ],
            },
          },
          {
            label: "Find gaps with the spec",
            reading: 1,
            scene: {
              put: [
                agent("reviewer", {
                  at: [2, 3],
                  label: "Reviewer",
                  note: "gaps only",
                  tone: "amber",
                }),
                packet("found", "findings", {
                  label: "one not real",
                  tone: "amber",
                }),
              ],
            },
            spot: ["spec"],
          },
          {
            label: "Gaps, then test each one",
            reading: 0,
            scene: {
              put: [
                agent("reviewer", {
                  at: [2, 3],
                  highlight: true,
                  label: "Reviewer",
                  note: "tests each one",
                  tone: "green",
                }),
                link("findings", "reviewer", "you", {
                  highlight: true,
                  label: "findings",
                }),
                packet("found", "findings", {
                  label: "real gaps",
                  tone: "green",
                }),
              ],
            },
            spot: ["spec"],
          },
        ],
        outcome: "Findings that are not problems",
        prompt: "You tell the reviewer",
        task: "The numbers are an example. Pick each request. Find the request that leaves no finding that is not a problem.",
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        agent("builder", { at: [2, 1], label: "Builder" }),
        contextWindow("binput", {
          at: [2, 0],
          label: "Builder context",
          level: 0.8,
        }),
        repository("change", { at: [4, 1], label: "Change", tone: "amber" }),
        instructions("spec", { at: [0, 3], highlight: true, label: "Spec" }),
        agent("reviewer", {
          at: [2, 3],
          label: "Reviewer",
          note: "real gaps only",
          tone: "green",
        }),
        contextWindow("rinput", {
          at: [3, 3],
          label: "Reviewer context",
          level: 0.3,
        }),
        link("ask", "you", "builder", { label: "ask" }),
        link("breads", "binput", "builder", { label: "reads" }),
        link("bwrites", "builder", "binput", { label: "writes" }),
        link("builds", "builder", "change", { label: "built" }),
        link("given", "change", "rinput", { label: "the change" }),
        link("rreads", "rinput", "reviewer", { label: "reads" }),
        link("rwrites", "reviewer", "rinput", { label: "writes" }),
        link("against", "spec", "rinput", {
          highlight: true,
          label: "the spec",
        }),
        link("findings", "reviewer", "you", { label: "findings" }),
        packet("found", "findings", { label: "short report", tone: "green" })
      ),
    },
    {
      body: [
        {
          at: "change",
          text: "HR writes a new leave policy with an agent. A second agent reviews it with a fresh context. A design team can do the same: a reviewer checks the screens against the design brief.",
        },
        {
          at: "spec",
          text: "For the policy, the spec is the text of the law and the rules of the company. The reviewer reports only where the policy breaks a rule, and ignores style.",
        },
        {
          at: "reviewer",
          text: "It finds one real gap: the policy gives fewer days of leave than the law. Without the request for gaps only, it also suggests warmer words and a new section.",
        },
      ],
      callout:
        "A finding is a gap between the work and its spec. The spec can be a test, a law or a brief.",
      chapter: "technique",
      id: "a-policy-against-the-law",
      label: "The same reviewer for an HR policy",
      predict: {
        answer:
          "The law and the company rules. A finding is a gap between the work and its spec, so the reviewer needs the rules that the policy must meet.",
        options: [
          "The law and the rules of the company",
          "The chat in which HR wrote the policy",
          "The policy of last year, which legal approved",
        ],
        partly: [
          {
            at: 2,
            why: "A past policy is a known-good case, and each difference is a question for a person. But the law can change after it, and the old policy does not show that.",
          },
        ],
        question:
          "A reviewer agent checks a new HR leave policy before staff get it. What do you give it, beside the policy, as the spec?",
        right: 0,
        wrong: [
          {
            at: 1,
            why: "The chat carries the reasons of the writer. With them the reviewer is no longer fresh.",
          },
        ],
      },
      scene: scene(
        human("you", { at: [0, 1], label: "HR" }),
        agent("builder", { at: [2, 1], label: "Writer" }),
        contextWindow("binput", {
          at: [2, 0],
          label: "Writer context",
          level: 0.8,
        }),
        repository("change", {
          at: [4, 1],
          block: "page",
          label: "Policy",
          note: "one gap",
          tone: "amber",
        }),
        instructions("spec", {
          at: [0, 3],
          highlight: true,
          label: "Law",
          note: "and company rules",
        }),
        agent("reviewer", {
          at: [2, 3],
          highlight: true,
          label: "Reviewer",
          tone: "green",
        }),
        contextWindow("rinput", {
          at: [3, 3],
          label: "Reviewer context",
          level: 0.3,
        }),
        link("ask", "you", "builder", { label: "ask" }),
        link("breads", "binput", "builder", { label: "reads" }),
        link("bwrites", "builder", "binput", { label: "writes" }),
        link("builds", "builder", "change", { label: "wrote" }),
        link("given", "change", "rinput", { label: "the policy" }),
        link("rreads", "rinput", "reviewer", { label: "reads" }),
        link("rwrites", "reviewer", "rinput", { label: "writes" }),
        link("against", "spec", "rinput", {
          highlight: true,
          label: "the law",
        }),
        link("findings", "reviewer", "you", {
          highlight: true,
          label: "findings",
        }),
        packet("found", "findings", {
          label: "too little leave",
          tone: "green",
        })
      ),
    },
    {
      body: [
        {
          at: "reviewer",
          text: `The report is now short and useful. It is still no proof. The reviewer is a model too. In ${fact("m05.reviewer-too-kind")}, one team reported that its reviewer was too kind to work from a model, and tested the surface more than the depth.`,
        },
        {
          at: "change",
          text: "So a report with no findings does not mean that the work is right. And each review is one more agent run that you pay for.",
        },
        "A check gives the same answer every time, and a reviewer does not. So the reviewer is a filter, not the last word. The checks and a person still decide.",
      ],
      callout:
        "A reviewer catches some problems and misses others. Use it as a filter. Do not let its silence decide.",
      chapter: "trade-off",
      id: "a-filter-not-a-gate",
      label: "A filter, not the last word",
      lever: {
        goal: {
          found:
            "The reviewer removes the problems that it can find. The checks and a person decide what you accept.",
          reading: "the checks and a person, after the filter",
        },
        kind: "switches",
        otherwise: "the checks and a person, with no filter",
        outcome: "What decides",
        prompt: "Before you accept the change, you use",
        rules: [
          {
            off: [0, 1, 2],
            reading: "nothing",
            scene: {
              put: [
                human("you", { at: [0, 1], note: "not asked" }),
                repository("change", {
                  at: [4, 1],
                  highlight: true,
                  label: "Change",
                  note: "nothing looks",
                  tone: "red",
                }),
              ],
              take: ["reviewer", "rinput"],
            },
          },
          {
            off: [1, 2],
            reading: "only the silence of the reviewer",
            scene: {
              put: [
                human("you", { at: [0, 1], note: "not asked" }),
                agent("reviewer", {
                  at: [2, 3],
                  highlight: true,
                  label: "Reviewer",
                  note: "silence decides",
                  tone: "red",
                }),
                repository("change", {
                  at: [4, 1],
                  highlight: true,
                  label: "Change",
                  note: "problem accepted",
                  tone: "red",
                }),
              ],
            },
          },
          {
            off: [2],
            reading: "no person decides",
            scene: {
              put: [
                human("you", { at: [0, 1], note: "not asked" }),
                repository("change", {
                  at: [4, 1],
                  highlight: true,
                  label: "Change",
                  note: "no one decides",
                  tone: "amber",
                }),
              ],
            },
          },
          {
            off: [1],
            reading: "no check tests the work",
            scene: {
              put: [
                repository("change", {
                  at: [4, 1],
                  highlight: true,
                  label: "Change",
                  note: "not tested",
                  tone: "amber",
                }),
              ],
            },
          },
          {
            on: [0, 1, 2],
            reading: "the checks and a person, after the filter",
            scene: {
              put: [
                check("checks", {
                  at: [5, 1],
                  highlight: true,
                  label: "Checks",
                  note: "fails",
                  tone: "red",
                }),
                link("tested", "change", "checks", { label: "to test" }),
                packet("caught", "tested", { label: "caught", tone: "green" }),
              ],
            },
          },
          {
            off: [0],
            reading: "the checks and a person, with no filter",
            scene: {
              put: [
                human("you", {
                  at: [0, 1],
                  highlight: true,
                  note: "more to read",
                }),
              ],
              take: ["reviewer", "rinput"],
            },
          },
        ],
        switches: [
          {
            label: "The reviewer",
            on: true,
            scene: {
              put: [
                link("findings", "reviewer", "you", { label: "findings" }),
                packet("found", "findings", { label: "no findings" }),
              ],
            },
          },
          {
            label: "The checks",
            on: false,
            scene: {
              put: [
                check("checks", {
                  at: [5, 1],
                  highlight: true,
                  label: "Checks",
                  note: "fails",
                  tone: "red",
                }),
                link("tested", "change", "checks", { label: "to test" }),
              ],
            },
          },
          {
            label: "A person",
            on: false,
            scene: {
              put: [
                human("you", {
                  at: [0, 1],
                  highlight: true,
                  note: "still decides",
                }),
              ],
            },
          },
        ],
        task: "The reviewer found nothing, and one problem is still in the change. Find the setup in which the reviewer helps and its silence does not decide.",
      },
      predict: {
        answer:
          "Only that this reviewer found no gap. The reviewer is a filter, not the last word. The checks and a person still decide.",
        options: [
          "That the change meets each requirement of the spec",
          "That this reviewer found no gap, and no more",
          "That the new request made the reviewer too quiet",
        ],
        question:
          "The reviewer reads the change again, with the new request. Now it reports no findings. What does that tell you about the change?",
        right: 1,
        wrong: [
          {
            at: 0,
            why: "The reviewer is a model, and it can miss a gap. Its silence is not proof.",
          },
          {
            at: 2,
            why: "The new request asks for each gap between the work and the spec. A real gap is still a finding.",
          },
        ],
      },
      scene: scene(
        human("you", { at: [0, 1], highlight: true, note: "still decides" }),
        agent("builder", { at: [2, 1], label: "Builder" }),
        contextWindow("binput", {
          at: [2, 0],
          label: "Builder context",
          level: 0.8,
        }),
        repository("change", {
          at: [4, 1],
          highlight: true,
          label: "Change",
          note: "one problem left",
          tone: "amber",
        }),
        instructions("spec", { at: [0, 3], label: "Spec" }),
        agent("reviewer", {
          at: [2, 3],
          label: "Reviewer",
          note: "nothing found",
        }),
        contextWindow("rinput", {
          at: [3, 3],
          label: "Reviewer context",
          level: 0.3,
        }),
        link("ask", "you", "builder", { label: "ask" }),
        link("breads", "binput", "builder", { label: "reads" }),
        link("bwrites", "builder", "binput", { label: "writes" }),
        link("builds", "builder", "change", { label: "built" }),
        link("given", "change", "rinput", { label: "the change" }),
        link("rreads", "rinput", "reviewer", { label: "reads" }),
        link("rwrites", "reviewer", "rinput", { label: "writes" }),
        link("against", "spec", "rinput", { label: "the spec" }),
        link("findings", "reviewer", "you", { dashed: true, label: "findings" })
      ),
    },
    {
      body: [
        "A ticket shop adds a feature: a customer can give a ticket to a friend. The change is small, and its tests pass. The reviewer reads the change and the spec, and reports no finding.",
        {
          at: "cancel",
          text: "A week later a customer gives a ticket to a friend, then cancels the old order. The ticket of the friend no longer works.",
        },
      ],
      callout:
        "The change did what the spec asked, and the review was honest. A fault still passed.",
      chapter: "problem",
      diagnose: {
        clues: {
          builder: "The builder made what the spec asked.",
          cancel:
            "This old code did not change, and it was right before. The change now reaches it. Ask which part could see that.",
          change: "The change does what the spec asks, and its tests pass.",
          reviewer:
            "The reviewer judged well what it saw. Ask what you gave it.",
          spec: "The spec describes the new feature well.",
        },
        fault: "rinput",
        found:
          "The reviewer context held only the change. The fault was in the old cancel flow, which the change now reaches. Give the reviewer the parts that the change touches or reaches, not only the lines that changed.",
        otherwise: "This part did not decide what the reviewer could see.",
        task: "The new feature passed its tests and the review. Find the part where the review first went wrong.",
      },
      id: "your-turn-the-fault-outside-the-change",
      label: "Your turn: the fault outside the change",
      scene: scene(
        human("you", { at: [0, 1] }),
        agent("builder", { at: [2, 1], label: "Builder" }),
        repository("change", { at: [4, 1], label: "Change" }),
        repository("cancel", {
          at: [4, 3],
          label: "Cancel flow",
          note: "not changed",
        }),
        instructions("spec", { at: [0, 3], label: "Spec" }),
        agent("reviewer", {
          at: [2, 3],
          label: "Reviewer",
          note: "nothing found",
        }),
        contextWindow("rinput", {
          at: [3, 3],
          label: "Reviewer context",
          level: 0.3,
        }),
        link("ask", "you", "builder", { label: "ask" }),
        link("builds", "builder", "change", { label: "built" }),
        link("reaches", "change", "cancel", { dashed: true, label: "reaches" }),
        link("given", "change", "rinput", { label: "the change" }),
        link("rreads", "rinput", "reviewer", { label: "reads" }),
        link("rwrites", "reviewer", "rinput", { label: "writes" }),
        link("against", "spec", "rinput", { label: "the spec" }),
        link("findings", "reviewer", "you", { dashed: true, label: "findings" })
      ),
    },
    {
      body: [
        "Three kinds of failure are common. Agents report work that they did not do. They get a fact wrong. They get the reasoning wrong. Each kind needs its own review.",
        {
          at: "change",
          text: "For work that the agent reports, ask for proof: the file, its place and a check that runs. For facts, let two agents extract the same data separately. A third compares both with the source and its control total.",
        },
        {
          at: "reviewer",
          text: "For reasoning, give the work to fresh reviewers, each with a reason to find fault. Give each reviewer the parts that the change reaches, not only the change.",
        },
      ],
      callout:
        "Match the review to the failure: proof for done, a second extraction for facts, critical readers for reasoning.",
      chapter: "technique",
      id: "three-failures-three-reviews",
      label: "Three kinds of failure, three reviews",
      scene: scene(
        human("you", { at: [0, 1] }),
        agent("builder", { at: [2, 1], label: "Builder" }),
        repository("change", { at: [4, 1], highlight: true, label: "Change" }),
        repository("cancel", { at: [4, 3], label: "Cancel flow" }),
        instructions("spec", { at: [0, 3], label: "Spec" }),
        agent("reviewer", {
          at: [2, 3],
          highlight: true,
          label: "Reviewer",
          note: "one per kind",
        }),
        contextWindow("rinput", {
          at: [3, 3],
          label: "Reviewer context",
          level: 0.4,
        }),
        link("ask", "you", "builder", { label: "ask" }),
        link("builds", "builder", "change", { label: "built" }),
        link("reaches", "change", "cancel", { label: "reaches" }),
        link("given", "change", "rinput", { label: "the change" }),
        link("context", "cancel", "rinput", {
          highlight: true,
          label: "what it reaches",
        }),
        link("rreads", "rinput", "reviewer", { label: "reads" }),
        link("rwrites", "reviewer", "rinput", { label: "writes" }),
        link("against", "spec", "rinput", { label: "the spec" }),
        link("findings", "reviewer", "you", { label: "findings" })
      ),
    },
    {
      body: [
        "A second agent with a fresh context, the work and the spec finds real problems, in code and in a policy. It also invents some, unless you ask only for gaps between the work and the spec.",
        "It also misses problems: it is a judge, and a judge can be wrong. Use it as a filter. Match each review to a kind of failure, and show it what the change reaches. The checks and a person still decide.",
      ],
      callout:
        "Next: read the runs of your agent, then count the kinds of failure before you change anything.",
      chapter: "recap",
      explain: {
        criteria: [
          "It says that silence is not proof.",
          "It gives the reason: a reviewer misses some problems.",
          "The next step depends on the cost of a mistake.",
        ],
        question:
          "A reviewer agent reads a change and reports no findings. What do you know about the change now, and what do you do next?",
        sample:
          "I know that the reviewer saw no gap between the work and the spec. I do not know that the work has no gap, because a reviewer misses some problems. For a small change that I can undo, I accept that. For a change with a high cost, I read it or I run a check.",
      },
      id: "recap",
      label: "What to keep",
      scene: scene(
        human("you", { at: [0, 1] }),
        agent("builder", { at: [2, 1], label: "Builder" }),
        contextWindow("binput", {
          at: [2, 0],
          label: "Builder context",
          level: 0.8,
        }),
        repository("change", { at: [4, 1], label: "Change" }),
        instructions("spec", { at: [0, 3], label: "Spec" }),
        agent("reviewer", { at: [2, 3], label: "Reviewer" }),
        contextWindow("rinput", {
          at: [3, 3],
          label: "Reviewer context",
          level: 0.3,
        }),
        link("ask", "you", "builder", { label: "ask" }),
        link("breads", "binput", "builder", { label: "reads" }),
        link("bwrites", "builder", "binput", { label: "writes" }),
        link("builds", "builder", "change", { label: "built" }),
        link("given", "change", "rinput", { label: "the change" }),
        link("rreads", "rinput", "reviewer", { label: "reads" }),
        link("rwrites", "reviewer", "rinput", { label: "writes" }),
        link("against", "spec", "rinput", { label: "the spec" }),
        link("findings", "reviewer", "you", { label: "findings" })
      ),
    },
  ],
  subtitle:
    "Why a second agent can see more, and why its report is not a verdict",
  title: "A reviewer with fresh eyes",
  volatility: "evergreen",
});
