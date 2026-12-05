import { scene } from "@factories/scene/build";
import {
  agent,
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
  metrics: [
    { id: "real", label: "Real problems found" },
    { id: "noise", label: "Findings that are not problems" },
    { id: "left", label: "Problems still in the work" },
    { id: "runs", label: "Agent runs you pay for" },
  ],
  minutes: 9,
  module: "05-proving-the-work",
  recall: [
    {
      answer:
        "Little. Use the reviewer as a filter. Do not let its silence decide.",
      options: [
        "Little: a reviewer catches some problems and misses others",
        "The change is correct",
        "The reviewer did not run",
      ],
      question:
        "A reviewer agent reads a change and reports nothing. What does that silence tell you?",
      right: 0,
    },
    {
      answer:
        "Tell it what a finding is: a gap between the work and the spec. A reviewer that you ask for problems gives problems.",
      options: [
        "Find more problems",
        "Be more strict",
        "A finding is a gap between the work and its spec",
      ],
      question:
        "You ask a reviewer agent to find problems. It always finds some, and a number of them are not real. Which instruction helps most?",
      right: 2,
    },
  ],
  reviewedAt: "2026-12-04",
  steps: [
    {
      body: [
        "In the lesson on who says done, rung four was a reviewer that did not do the work. The builder reads its work through its own reasons, and grades it too kindly.",
        {
          at: "rinput",
          text: "So you start a second agent as the reviewer. Its context holds the change and the spec, and nothing of the talk that made the work. It can read the change, but it cannot edit it.",
        },
        "This lesson is about what rung four did not show. A reviewer also reports problems that are not there, and its silence proves little.",
      ],
      callout:
        "A reviewer with a fresh context sees more. New here: the findings that are not real, and what its silence means.",
      changed: [],
      chapter: "setup",
      id: "a-reviewer-that-was-not-there",
      label: "Rung four, in practice",
      metrics: { left: 2, noise: 0, real: 0, runs: 2 },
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
        "The reviewer runs on the same model as the builder. The difference is what its context window holds.",
      changed: [
        "The reviewer reports a finding to you",
        "The finding is a real problem",
      ],
      chapter: "solution",
      id: "it-finds-what-the-builder-missed",
      label: "It finds what the builder missed",
      metrics: { left: 1, noise: 0, real: 1, runs: 2 },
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
          text: "A reviewer that must find problems finds some. In one study, models judged work against its requirements. They often called correct work wrong, and more often when they had to explain and propose a fix.",
        },
        "If you act on all ten, the work grows and becomes harder to read.",
      ],
      callout:
        "A reviewer that you ask for problems gives problems. Some are real. A fix for the others makes the work worse.",
      changed: [
        "The report holds ten findings",
        "Nine of them are not problems",
      ],
      chapter: "problem",
      id: "nine-findings-that-are-not-problems",
      label: "And nine findings that are not problems",
      metrics: { left: 1, noise: 9, real: 1, runs: 2 },
      predict: {
        answer:
          "It reports things that are not problems. A reviewer that must find problems finds some.",
        options: [
          "It reports the one problem and stops",
          "It reports things that are not problems",
          "It reports that the work is right",
        ],
        question:
          "The reviewer found the double use. Its instruction was: find the problems in this change. What does it do when the real problems are all in its report?",
        right: 1,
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
      changed: [
        "The reviewer checks against the spec only",
        "The report is short",
      ],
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
          { label: "Find problems", reading: 9 },
          { label: "Find gaps with the spec", reading: 1, spot: ["spec"] },
          { label: "Gaps, then test each one", reading: 0, spot: ["spec"] },
        ],
        outcome: "Findings that are not problems",
        prompt: "You tell the reviewer",
        task: "The numbers are an example. Pick each request. Find the request that leaves no finding that is not a problem.",
      },
      metrics: { left: 1, noise: 1, real: 1, runs: 3 },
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
          text: "It finds one real gap: the policy gives fewer days of leave than the law. Without the request for gaps only, it would also suggest warmer words and a new section.",
        },
      ],
      callout:
        "A finding is a gap between the work and its spec. The spec can be a test, a law or a brief.",
      changed: [
        "The work is now an HR policy",
        "The spec is the law",
        "The reviewer finds one real gap",
      ],
      chapter: "technique",
      id: "a-policy-against-the-law",
      label: "The same reviewer for an HR policy",
      metrics: { left: 1, noise: 1, real: 1, runs: 3 },
      predict: {
        answer:
          "The law and the company rules. A finding is a gap between the work and its spec. The chat would carry the reasons of the writer, and only the policy gives nothing to compare with.",
        options: [
          "The law and the company rules",
          "The chat in which HR wrote the policy",
          "Only the policy",
        ],
        question:
          "A reviewer agent checks a new HR leave policy before staff get it. What do you give it, beside the policy, as the spec?",
        right: 0,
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
        "So rung four is a filter on the ladder, not its end. The checks and a person still decide.",
      ],
      callout:
        "A reviewer catches some problems and misses others. Use it as a filter. Do not let its silence decide.",
      changed: [
        "The reviewer finds nothing more",
        "A problem is still in the change",
        "You still decide",
      ],
      chapter: "trade-off",
      id: "a-filter-not-a-gate",
      label: "A filter, not a gate",
      lever: {
        goal: {
          found:
            "The reviewer removes the problems that it can find. The checks and a person decide what goes in.",
          reading: "the checks and a person, after the filter",
        },
        kind: "switches",
        otherwise: "the checks and a person, with no filter",
        outcome: "What decides",
        prompt: "Before the change goes in, you use",
        rules: [
          { off: [0, 1, 2], reading: "nothing" },
          { off: [1, 2], reading: "only the silence of the reviewer" },
          { off: [2], reading: "no person decides" },
          { off: [1], reading: "no check proves the work" },
          {
            on: [0, 1, 2],
            reading: "the checks and a person, after the filter",
          },
        ],
        switches: [
          { label: "The reviewer", on: true },
          { label: "The checks", on: false },
          { label: "A person", on: false },
        ],
        task: "The reviewer found nothing, and one problem is still in the change. Find the setup in which the reviewer helps and its silence does not decide.",
      },
      metrics: { left: 1, noise: 0, real: 1, runs: 4 },
      predict: {
        answer:
          "Less than it seems. The reviewer is a model too, and it can miss problems. No findings is not proof that the work is right.",
        options: [
          "The work is right",
          "Less than it seems: the reviewer can miss problems",
          "The reviewer did not read the change",
        ],
        question:
          "The reviewer reads the change again, with the new request. Now it reports no findings. What does that tell you about the change?",
        right: 1,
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
        "A second agent with a fresh context, the work and the spec finds real problems, in code and in a policy. It also invents some, unless you ask only for gaps between the work and the spec.",
        "It also misses problems. It is a filter, not a gate. The checks and a person still decide.",
      ],
      callout:
        "Next: read the runs of your agent, then count the kinds of failure before you change anything.",
      changed: [],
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
      metrics: { left: 1, noise: 0, real: 1, runs: 4 },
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
  subtitle: "Why a second agent sees more, and why its report is not a verdict",
  title: "A reviewer with fresh eyes",
  volatility: "evergreen",
});
