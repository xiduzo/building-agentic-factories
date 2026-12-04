import { scene } from "@factories/scene/build";
import {
  agent,
  human,
  link,
  packet,
  queue,
  repository,
} from "@factories/scene/kit";
import { defineLesson } from "../../src/define-lesson.ts";
import { fact } from "../../src/facts.ts";

export default defineLesson({
  difficulty: "advanced",
  id: "review-is-the-bottleneck",
  metrics: [
    { id: "opened", label: "Changes opened", unit: "per week" },
    { id: "wait", label: "Wait for a first review", unit: "hours" },
    { id: "read", label: "Changes a person read closely" },
    { id: "escaped", label: "Bugs that reached customers" },
  ],
  minutes: 8,
  module: "09-trust-at-volume",
  reviewedAt: "2026-12-04",
  steps: [
    {
      body: [
        "Your line turns tickets into pull requests. A pull request is a proposed change. It waits for approval before it joins the main code.",
        {
          at: "reviewers",
          text: "Two reviewers read each change. They ask questions, they send work back, and they know the system well. At this time, they read all the changes in time.",
        },
      ],
      callout:
        "In a review, a person who knows the system reads a change before it ships.",
      changed: [],
      chapter: "setup",
      id: "two-reviewers-keep-up",
      label: "Two reviewers keep up",
      metrics: { escaped: 0, opened: 30, read: "all", wait: 2 },
      scene: scene(
        queue("tickets", { at: [0, 1], label: "Tickets", level: 0.3 }),
        agent("line", { at: [1, 1], label: "The line" }),
        queue("waiting", { at: [2, 1], label: "Review queue", level: 0.2 }),
        human("reviewers", {
          at: [3, 1],
          block: "team",
          highlight: true,
          label: "Reviewers",
          note: "read each one",
        }),
        repository("main", { at: [4, 1], label: "Main code" }),
        link("take", "tickets", "line", { label: "takes" }),
        link("open", "line", "waiting", { label: "opens" }),
        link("review", "waiting", "reviewers", { label: "review" }),
        link("merge", "reviewers", "main", { label: "approve" })
      ),
    },
    {
      body: [
        {
          at: "line",
          text: "You add agents. The line now opens three times as many changes.",
        },
        {
          at: "waiting",
          text: "You still have two reviewers. Thus the queue grows, and each change waits longer for a first review.",
        },
        `One telemetry report compares organisations. Where agents write most of the code, a change waits ${fact("m09.first-review-wait")} for a first review as where agents write less. The publisher sells measurement tools, so read the figure as a direction.`,
      ],
      callout:
        "The line became faster. The people who read its output did not.",
      changed: [
        "The line opens three times as many changes",
        "The review queue is almost full",
      ],
      chapter: "problem",
      id: "the-queue-grows",
      label: "The queue grows",
      lever: {
        goal: {
          found:
            "Six reviewers read all ninety changes. Three times the changes need three times the people who know the system.",
          reading: 0,
        },
        kind: "dial",
        min: 2,
        outcome: "Changes that nobody reads each week",
        prompt: "{{value}} reviewers read the changes.",
        readings: [60, 45, 30, 15, 0],
        start: 2,
        task: "The numbers are an example: one reviewer reads fifteen changes each week. Find how many reviewers can read all ninety.",
      },
      metrics: { escaped: 0, opened: 90, read: "all", wait: 9 },
      scene: scene(
        queue("tickets", { at: [0, 1], label: "Tickets", level: 0.3 }),
        agent("line", { at: [1, 1], label: "The line", note: "more agents" }),
        queue("waiting", {
          at: [2, 1],
          highlight: true,
          label: "Review queue",
          level: 0.9,
          note: "waiting",
          tone: "red",
        }),
        human("reviewers", { at: [3, 1], block: "team", label: "Reviewers" }),
        repository("main", { at: [4, 1], label: "Main code" }),
        link("take", "tickets", "line", { label: "takes" }),
        link("open", "line", "waiting", { highlight: true, label: "opens" }),
        link("review", "waiting", "reviewers", { label: "review" }),
        link("merge", "reviewers", "main", { label: "approve" }),
        packet("more", "open", { label: "more", tone: "red" })
      ),
    },
    {
      body: [
        {
          at: "reviewers",
          text: "The reviewers want a shorter queue, so they read faster. They approve after a glance, and they write no comments. The wait drops again, but few changes get a careful read.",
        },
        {
          at: "main",
          text: `One team counted its merged changes: ${fact("m09.no-human-comment")} had no comment from a person. A silent approval can still be a careful approval. The record cannot tell you which type it was.`,
        },
        "A study of open-source projects also found fewer review comments for each line as output grew.",
      ],
      callout:
        "In the record, an approval after a glance looks the same as an approval after a careful read.",
      changed: [
        "Reviewers approve after a glance",
        "The queue becomes shorter",
        "Unread changes go into the main code",
      ],
      chapter: "problem",
      id: "approve-at-a-glance",
      label: "Approve at a glance",
      metrics: { escaped: 3, opened: 90, read: "few", wait: 4 },
      predict: {
        answer:
          "They read faster and approve after a glance. The wait drops, but few changes get a careful read.",
        options: [
          "They read each change with the same care",
          "They read faster and approve after a glance",
          "They tell the line to open fewer changes",
        ],
        question:
          "The queue is almost full, and each change waits nine hours. No new reviewer comes. What do the two reviewers do to make the queue shorter?",
        right: 1,
      },
      scene: scene(
        queue("tickets", { at: [0, 1], label: "Tickets", level: 0.3 }),
        agent("line", { at: [1, 1], label: "The line" }),
        queue("waiting", { at: [2, 1], label: "Review queue", level: 0.5 }),
        human("reviewers", {
          at: [3, 1],
          block: "team",
          highlight: true,
          label: "Reviewers",
          note: "yes, yes, yes",
          tone: "red",
        }),
        repository("main", { at: [4, 1], label: "Main code" }),
        link("take", "tickets", "line", { label: "takes" }),
        link("open", "line", "waiting", { label: "opens" }),
        link("review", "waiting", "reviewers", { label: "review" }),
        link("merge", "reviewers", "main", {
          highlight: true,
          label: "approve",
        }),
        packet("unread", "merge", { label: "unread", tone: "red" })
      ),
    },
    {
      body: [
        {
          at: "line",
          text: "Before, writing a change was the slow part. Now writing is cheap.",
        },
        {
          at: "reviewers",
          text: "Now reading is the slow part. The bottleneck moved from the agents to the reviewers.",
        },
      ],
      callout:
        "A factory produces only as much trusted work as someone can check.",
      changed: ["Nothing new in the drawing: look at where the work waits"],
      chapter: "insight",
      id: "reading-is-the-slow-part",
      label: "Reading is the slow part",
      lever: {
        goal: {
          found:
            "More agents give you a longer queue, or reviewers who skim. The factory is short of the attention of people who understand the system.",
          reading: "more checked work",
        },
        kind: "choice",
        options: [
          {
            label: "More agents",
            reading: "a longer queue, or reviewers who skim",
            spot: ["line"],
          },
          {
            label: "A faster line",
            reading: "a longer queue, or reviewers who skim",
            spot: ["line"],
          },
          {
            label: "More review attention",
            reading: "more checked work",
            spot: ["reviewers"],
          },
        ],
        outcome: "The factory gets",
        prompt: "You add",
        task: "Pick each addition. Find the addition that gives more checked work.",
      },
      metrics: { escaped: 3, opened: 90, read: "few", wait: 4 },
      scene: scene(
        queue("tickets", { at: [0, 1], label: "Tickets", level: 0.3 }),
        agent("line", { at: [1, 1], label: "The line", note: "cheap" }),
        queue("waiting", {
          at: [2, 1],
          highlight: true,
          label: "Review queue",
          level: 0.5,
        }),
        human("reviewers", {
          at: [3, 1],
          block: "team",
          highlight: true,
          label: "Reviewers",
          note: "scarce",
        }),
        repository("main", { at: [4, 1], label: "Main code" }),
        link("take", "tickets", "line", { label: "takes" }),
        link("open", "line", "waiting", { label: "opens" }),
        link("review", "waiting", "reviewers", {
          highlight: true,
          label: "review",
        }),
        link("merge", "reviewers", "main", { label: "approve" })
      ),
    },
    {
      body: [
        {
          at: "checker",
          text: "Add a reviewer that does not tire: a reviewer agent with a fresh context window. It reads each change minutes after the line opens it.",
        },
        {
          at: "line",
          text: "The reviewer agent writes its findings on the pull request. The agent that wrote the change corrects the plain mistakes before a person opens it.",
        },
        {
          at: "reviewers",
          text: "The reviewers now start from a list of findings.",
        },
      ],
      callout:
        "A reviewer agent reads each change, immediately, each time. A person cannot do that.",
      changed: [
        "A reviewer agent reads each change first",
        "Its findings go to the reviewers",
      ],
      chapter: "technique",
      id: "an-agent-reads-first",
      label: "An agent reads first",
      metrics: { escaped: 2, opened: 90, read: "some", wait: 3 },
      predict: {
        answer:
          "A different agent with a fresh context window. It did not write the change. It can read each pull request in minutes and write its findings.",
        options: [
          "A third reviewer",
          "The agent that wrote the change",
          "A different agent with a fresh context window",
        ],
        question:
          "Two people cannot read ninety changes each week with care. What can read each change first, in minutes?",
        right: 2,
      },
      scene: scene(
        queue("tickets", { at: [0, 1], label: "Tickets", level: 0.3 }),
        agent("line", { at: [1, 1], label: "The line" }),
        queue("waiting", { at: [2, 1], label: "Review queue", level: 0.5 }),
        agent("checker", {
          at: [2, 2],
          highlight: true,
          label: "Reviewer agent",
          note: "reads all",
          tone: "green",
        }),
        human("reviewers", { at: [3, 1], block: "team", label: "Reviewers" }),
        repository("main", { at: [4, 1], label: "Main code" }),
        link("take", "tickets", "line", { label: "takes" }),
        link("open", "line", "waiting", { label: "opens" }),
        link("first", "waiting", "checker", {
          highlight: true,
          label: "first read",
        }),
        link("notes", "checker", "reviewers", { label: "findings" }),
        link("review", "waiting", "reviewers", { label: "review" }),
        link("merge", "reviewers", "main", { label: "approve" }),
        packet("found", "notes", { label: "findings", tone: "green" })
      ),
    },
    {
      body: [
        {
          at: "checker",
          text: "But the reviewer agent does not find everything. Some of its findings are wrong, and some real problems get no finding.",
        },
        `In the test of one seller, the best tool found ${fact("m09.reviewer-recall")} of the known problems. That tool was the tool of the seller. A seller runs each test of this type. No neutral test exists.`,
        {
          at: "main",
          text: "So do not let its silence count as approval. If you do, each problem that it did not find goes directly into the main code.",
        },
      ],
      callout:
        "A reviewer agent is a filter. It removes some problems. It cannot promise that no problem stays.",
      changed: [
        "The reviewer agent approves alone",
        "A problem that it did not find goes into the main code",
      ],
      chapter: "trade-off",
      id: "a-filter-not-a-gate",
      label: "A filter, not a gate",
      lever: {
        goal: {
          found:
            "The reviewer agent removes part of the problems. A person then reads what stays. Each reader alone lets more problems through.",
          reading: "only what both readers did not find",
        },
        kind: "switches",
        otherwise: "each problem",
        outcome: "The main code gets",
        prompt: "Before a change merges",
        rules: [
          { on: [0, 1], reading: "only what both readers did not find" },
          {
            off: [1],
            on: [0],
            reading: "each problem the agent did not find",
          },
          {
            off: [0],
            on: [1],
            reading: "each problem a glance did not find",
          },
        ],
        switches: [
          { label: "The reviewer agent reads", on: true },
          { label: "A person reads", on: false },
        ],
        task: "Set each reader on and off. Find the setting that lets the fewest problems into the main code.",
      },
      metrics: { escaped: 4, opened: 90, read: "none", wait: 0.2 },
      predict: {
        answer:
          "It tells you only that this agent found nothing. The agent does not find each real problem, so the change can still hold one.",
        options: [
          "The change has no problem",
          "This agent found no problem",
          "A person can approve it without a read",
        ],
        question:
          "The reviewer agent reads a change and reports no finding. What does that tell you about the change?",
        right: 1,
      },
      scene: scene(
        queue("tickets", { at: [0, 1], label: "Tickets", level: 0.3 }),
        agent("line", { at: [1, 1], label: "The line" }),
        queue("waiting", { at: [2, 1], label: "Review queue", level: 0.1 }),
        agent("checker", {
          at: [2, 2],
          highlight: true,
          label: "Reviewer agent",
          note: "found nothing",
          tone: "red",
        }),
        human("reviewers", {
          at: [3, 1],
          block: "team",
          label: "Reviewers",
          note: "skipped",
        }),
        repository("main", { at: [4, 1], label: "Main code" }),
        link("take", "tickets", "line", { label: "takes" }),
        link("open", "line", "waiting", { label: "opens" }),
        link("first", "waiting", "checker", { label: "first read" }),
        link("notes", "checker", "reviewers", {
          dashed: true,
          label: "findings",
        }),
        link("review", "waiting", "reviewers", {
          dashed: true,
          label: "review",
        }),
        link("merge", "reviewers", "main", { dashed: true, label: "approve" }),
        link("pass", "checker", "main", { highlight: true, label: "approves" }),
        packet("missed", "pass", { label: "missed", tone: "red" })
      ),
    },
    {
      body: [
        "When agents write the changes, review becomes the bottleneck. The queue grows, or the reviewers skim. In each case, people check less of the output.",
        "A reviewer agent reads each change fast and finds part of the problems. Use it to clean changes and to prepare the work of the person who reads.",
        "It does not replace the person. You must still choose where the few hours of human attention go.",
      ],
      callout:
        "Next: gate by consequence. Some changes need a person. Other changes can merge on evidence.",
      changed: [],
      chapter: "recap",
      id: "recap",
      label: "What to keep",
      metrics: { escaped: 2, opened: 90, read: "some", wait: 3 },
      scene: scene(
        queue("tickets", { at: [0, 1], label: "Tickets", level: 0.3 }),
        agent("line", { at: [1, 1], label: "The line" }),
        queue("waiting", { at: [2, 1], label: "Review queue", level: 0.5 }),
        agent("checker", { at: [2, 2], label: "Reviewer agent" }),
        human("reviewers", { at: [3, 1], block: "team", label: "Reviewers" }),
        repository("main", { at: [4, 1], label: "Main code" }),
        link("take", "tickets", "line", { label: "takes" }),
        link("open", "line", "waiting", { label: "opens" }),
        link("first", "waiting", "checker", { label: "first read" }),
        link("notes", "checker", "reviewers", { label: "findings" }),
        link("review", "waiting", "reviewers", { label: "review" }),
        link("merge", "reviewers", "main", { label: "approve" })
      ),
    },
  ],
  subtitle:
    "Why more agents give you a longer queue, and what a reviewer agent can and cannot do",
  title: "Review is the bottleneck",
  volatility: "fast",
});
