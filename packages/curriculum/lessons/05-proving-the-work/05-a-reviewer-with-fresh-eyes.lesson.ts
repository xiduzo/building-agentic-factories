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
  reviewedAt: "2026-12-04",
  steps: [
    {
      body: [
        "You approved the plan and the checks pass. Before the change goes into your shop, you want a review. The quickest reviewer is already there, so you ask the agent to review its own work.",
        {
          at: "binput",
          text: "Its context window holds the full job: the plan, each step, and the reason for each choice.",
        },
      ],
      callout:
        "The reviewer and the builder are the same agent, with the same context window.",
      changed: [],
      chapter: "setup",
      id: "ask-the-builder-to-review",
      label: "Ask the builder to review",
      metrics: { left: 2, noise: 0, real: 0, runs: 1 },
      scene: scene(
        human("you", { at: [0, 1] }),
        agent("builder", { at: [2, 1], label: "Builder" }),
        contextWindow("binput", {
          at: [2, 0],
          label: "Builder context",
          level: 0.8,
        }),
        repository("change", { at: [4, 1], label: "Change" }),
        link("ask", "you", "builder", { label: "review it" }),
        link("breads", "binput", "builder", { label: "reads" }),
        link("bwrites", "builder", "binput", { label: "writes" }),
        link("builds", "builder", "change", { label: "built" })
      ),
    },
    {
      body: [
        {
          at: "change",
          text: "The answer comes quickly: the work looks good. But a customer can use one code on two orders that arrive at the same moment. The agent missed that during the work, and it misses it again now.",
        },
        {
          at: "binput",
          text: "The agent reads the work through the reasoning that made it. One team that builds agents reports the same: an agent that grades its own work grades it too kindly.",
        },
      ],
      callout:
        "The one that did the work reads it with the same blind spots that shaped the work.",
      changed: [
        "The builder approves its own work",
        "A real problem stays in the change",
      ],
      chapter: "problem",
      id: "it-likes-what-it-made",
      label: "It likes what it made",
      metrics: { left: 2, noise: 0, real: 0, runs: 1 },
      predict: {
        answer:
          "The work looks good. The builder reads the work through the reasoning that made it, so it misses the same things again.",
        options: [
          "A list of its own mistakes",
          "The work looks good",
          "It refuses to review its own work",
        ],
        question:
          "The context window of the builder holds the plan, each step and the reason for each choice. You ask the builder to review its own work. What does it report?",
        right: 1,
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        agent("builder", {
          at: [2, 1],
          highlight: true,
          label: "Builder",
          note: "looks good",
        }),
        contextWindow("binput", {
          at: [2, 0],
          highlight: true,
          label: "Builder context",
          level: 0.8,
          note: "its own reasons",
          tone: "red",
        }),
        repository("change", {
          at: [4, 1],
          label: "Change",
          note: "problem inside",
          tone: "red",
        }),
        link("ask", "you", "builder", { label: "review it" }),
        link("breads", "binput", "builder", {
          highlight: true,
          label: "reads",
        }),
        link("bwrites", "builder", "binput", { label: "writes" }),
        link("builds", "builder", "change", { label: "built" })
      ),
    },
    {
      body: [
        {
          at: "rinput",
          text: "Start a second agent as the reviewer. It has its own context window. You decide what goes into it.",
        },
        {
          at: "reviewer",
          text: "The reviewer can read the code, but it cannot change the code. You know both ideas: a sub-agent with a window of its own, and a guardrail on what an agent can touch.",
        },
      ],
      callout:
        "Fresh eyes means a fresh context window: the work and the spec, without the story of how the work came to be.",
      changed: ["A second agent appears", "It has a context of its own"],
      chapter: "technique",
      id: "a-reviewer-that-was-not-there",
      label: "A reviewer that was not there",
      lever: {
        goal: {
          found:
            "Your conversation carries the reasons of the builder. Without it, nothing tells the reviewer that the work is right. The change and the spec are sufficient.",
          reading: "compares the work with the spec, with fresh eyes",
        },
        kind: "switches",
        otherwise: "compares the work with the spec, with fresh eyes",
        outcome: "The reviewer",
        prompt: "The reviewer context holds",
        rules: [
          { off: [0], reading: "has no work to review" },
          {
            on: [2],
            reading: "reads the work through the reasons of the builder",
          },
          { off: [1], reading: "has nothing to compare the work with" },
        ],
        switches: [
          { label: "The change", on: true },
          { label: "The spec", on: true },
          { label: "Your conversation", on: true },
        ],
        task: "The reviewer context here holds all three. Take one out at a time. Find the one that the reviewer works better without.",
      },
      metrics: { left: 2, noise: 0, real: 0, runs: 2 },
      predict: {
        answer:
          "A second agent with a fresh context window. It gets the change and the spec, and nothing of the conversation that made the work.",
        options: [
          "The builder again, with an instruction to be strict",
          "A second agent with a fresh context window",
          "The builder, after it explains its reasons to you",
        ],
        question:
          "The builder cannot see past its own reasoning. Who can review the work without that reasoning?",
        right: 1,
      },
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
        link("against", "spec", "reviewer", { label: "the spec" })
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
        link("against", "spec", "reviewer", { label: "the spec" }),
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
        link("against", "spec", "reviewer", { label: "the spec" }),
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
        link("against", "spec", "reviewer", {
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
          at: "reviewer",
          text: "The report is now short and useful. It is still no proof. The reviewer is a model too. One team reports that its reviewer was too kind to work from a model, and tested the surface more than the depth.",
        },
        {
          at: "change",
          text: "So a report with no findings does not mean that the work is right. And each review is one more agent run that you pay for.",
        },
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
      metrics: { left: 1, noise: 0, real: 1, runs: 3 },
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
        link("against", "spec", "reviewer", { label: "the spec" }),
        link("findings", "reviewer", "you", { dashed: true, label: "findings" })
      ),
    },
    {
      body: [
        "An agent that reviews its own work reads it through its own reasoning and is too kind.",
        "A second agent with a fresh context window, the work and the spec finds real problems. It also invents some, unless you ask only for gaps between the work and the spec.",
        "It also misses problems. It is a filter. The checks and a person still decide.",
      ],
      callout:
        "Next: a task too long for one context window, done as a chain of fresh windows.",
      changed: [],
      chapter: "recap",
      id: "recap",
      label: "What to keep",
      metrics: { left: 1, noise: 0, real: 1, runs: 3 },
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
        link("against", "spec", "reviewer", { label: "the spec" }),
        link("findings", "reviewer", "you", { label: "findings" })
      ),
    },
  ],
  subtitle: "Why a second agent sees more, and why its report is not a verdict",
  title: "A reviewer with fresh eyes",
  volatility: "evergreen",
});
