import { scene } from "@factories/scene/build";
import {
  agent,
  gate,
  human,
  link,
  packet,
  repository,
  tool,
} from "@factories/scene/kit";
import { defineLesson } from "../../src/define-lesson.ts";
import { fact } from "../../src/facts.ts";

export default defineLesson({
  difficulty: "intermediate",
  id: "single-writer-many-thinkers",
  metrics: [
    { id: "writers", label: "Agents that write" },
    { id: "readers", label: "Agents that only read" },
    { id: "clashes", label: "Decisions that clash" },
    { id: "cost", label: "Cost against one agent", unit: "×" },
  ],
  minutes: 8,
  module: "07-many-agents",
  recall: [
    {
      answer:
        "The halves do not agree. A clean merge does not mean that the pieces agree. One writer means one set of decisions.",
      options: [
        "The merge tool failed",
        "The files were too long",
        "Each writer made its own decisions, and the halves do not agree",
      ],
      question:
        "Two agents each write half of a report, in separate files. The files merge with no clash. Why can the report still be wrong?",
      right: 2,
    },
    {
      answer:
        "The reading and the judgement. Keep the writing in one agent. Writing that must fit together cannot be divided.",
      options: ["The writing", "The reading and the judgement", "Nothing"],
      question:
        "You want to use more agents on one piece of writing. Which work can you divide among them?",
      right: 1,
    },
  ],
  reviewedAt: "2026-12-04",
  steps: [
    {
      body: [
        "A clinic wants a page for bookings. A patient picks a time, fills in a form and gets a confirmation by mail.",
        "You know worktrees now, so you split the job. One agent builds the form. A second agent builds the confirmation. Each agent works in its own worktree, on files that the other agent does not touch.",
      ],
      callout: "The files do not cross. It looks like a safe split.",
      changed: [],
      chapter: "setup",
      id: "two-writers",
      label: "Two writers to go twice as fast",
      metrics: { clashes: 0, cost: 2, readers: 0, writers: 2 },
      scene: scene(
        human("you", { at: [0, 1] }),
        agent("writer", { at: [2, 1], label: "Agent", note: "the form" }),
        agent("second", { at: [2, 2], label: "Agent", note: "the mail" }),
        repository("repo", { at: [4, 1], label: "Repository" }),
        gate("tests", { at: [5, 1], label: "Try it" }),
        link("ask-1", "you", "writer", { label: "half" }),
        link("ask-2", "you", "second", { label: "half" }),
        link("w-1", "writer", "repo", { label: "writes" }),
        link("w-2", "second", "repo", { label: "writes" }),
        link("run", "repo", "tests", { dashed: true, label: "book" })
      ),
    },
    {
      body: [
        {
          at: "repo",
          text: "Both agents finish. The merge is clean, because no file has two changes.",
        },
        {
          at: "tests",
          text: "Then you try to book. The form sends the date as day, then month. The confirmation reads month, then day. The form calls the person a patient. The confirmation looks for a client. The halves do not work together.",
        },
        "The same happens outside software. Two people, or two agents, write the two halves of one sales report. One counts an active customer as one who bought this year. The other counts one who signed in this month. Each half is right. Together they disagree.",
      ],
      callout: "A clean merge does not mean that the pieces agree.",
      changed: [
        "The repository merges both halves",
        "The booking fails when the halves meet",
      ],
      chapter: "problem",
      id: "the-halves-do-not-fit",
      label: "The halves do not fit",
      metrics: { clashes: 2, cost: 2, readers: 0, writers: 2 },
      predict: {
        answer:
          "No. A clean merge shows only that no file has two changes. Each agent made its own choices, and the halves can still disagree.",
        options: [
          "Yes, a clean merge shows that",
          "No, the halves can still disagree",
          "Yes, if each agent tested its half",
        ],
        question:
          "Each agent builds its half alone and does not see the work of the other agent. No file has two changes, so the merge is clean. Does a clean merge show that the halves work together?",
        right: 1,
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        agent("writer", { at: [2, 1], label: "Agent", note: "the form" }),
        agent("second", { at: [2, 2], label: "Agent", note: "the mail" }),
        repository("repo", { at: [4, 1], label: "Repository" }),
        gate("tests", {
          at: [5, 1],
          highlight: true,
          label: "Try it",
          note: "fails",
          tone: "red",
        }),
        link("ask-1", "you", "writer", { label: "half" }),
        link("ask-2", "you", "second", { label: "half" }),
        link("w-1", "writer", "repo", { highlight: true, label: "writes" }),
        link("w-2", "second", "repo", { highlight: true, label: "writes" }),
        link("run", "repo", "tests", { label: "book" }),
        packet("date-1", "w-1", { label: "day, month", tone: "red" }),
        packet("date-2", "w-2", { label: "month, day", tone: "red" })
      ),
    },
    {
      body: [
        "Nobody told the agents how to write a date. Each agent made a sensible choice and continued. Each edit holds small choices like these, and nobody writes most of them down.",
        {
          at: "writer",
          text: "Each agent has its own context window. It cannot see a choice that the other agent makes while both work.",
        },
        "The same task text for both agents does not correct this. The agents make the choices after the task text ends.",
      ],
      callout:
        "Two writers who cannot see each other make two sets of decisions. The clash shows later.",
      changed: [
        "Nothing new in the drawing: each agent sees only its own work",
      ],
      chapter: "insight",
      id: "every-edit-is-a-decision",
      label: "Every edit carries a decision",
      lever: {
        goal: {
          found:
            "A written rule removes only the choice that you thought of. The agents make more choices after the task text ends.",
          reading: "one stays",
        },
        kind: "choice",
        options: [
          { label: "The same task text", reading: "both stay" },
          { label: "A rule for the date", reading: "one stays" },
          { label: "A rule for the name", reading: "one stays" },
        ],
        outcome: "Of the two clashes",
        prompt: "Give both agents",
        task: "Pick each addition to the task. Find what one written rule can do about the two clashes.",
      },
      metrics: { clashes: 2, cost: 2, readers: 0, writers: 2 },
      scene: scene(
        human("you", { at: [0, 1] }),
        agent("writer", {
          at: [2, 1],
          highlight: true,
          label: "Agent",
          note: "own window",
        }),
        agent("second", {
          at: [2, 2],
          highlight: true,
          label: "Agent",
          note: "own window",
        }),
        repository("repo", { at: [4, 1], label: "Repository" }),
        gate("tests", { at: [5, 1], label: "Try it", tone: "red" }),
        link("ask-1", "you", "writer", { label: "half" }),
        link("ask-2", "you", "second", { label: "half" }),
        link("w-1", "writer", "repo", { label: "writes" }),
        link("w-2", "second", "repo", { label: "writes" }),
        link("run", "repo", "tests", { label: "book" })
      ),
    },
    {
      body: [
        {
          at: "writer",
          text: "Keep all the writing in one agent. It builds the form and then the confirmation, in one context window. When it writes the confirmation, its own choice of date format is in its context.",
        },
        "The second writer goes. The job takes longer on the clock.",
      ],
      callout:
        "One writer means one set of decisions. Each later edit can see each earlier edit.",
      changed: ["The second writer is gone", "One agent writes both halves"],
      chapter: "technique",
      id: "one-hand-writes",
      label: "One hand writes",
      metrics: { clashes: 0, cost: 1, readers: 0, writers: 1 },
      predict: {
        answer:
          "Let one agent do all the writing. Its earlier choices stay in its own context, so its later edits follow them.",
        options: [
          "Let one agent do all the writing",
          "Give both agents a longer task text",
          "Merge the two halves more often",
        ],
        question:
          "Two writers made choices that clash. How can you make sure that the next writer knows each earlier choice?",
        right: 0,
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        agent("writer", {
          at: [2, 1],
          highlight: true,
          label: "Writer",
          note: "both halves",
          tone: "green",
        }),
        repository("repo", { at: [4, 1], label: "Repository" }),
        gate("tests", {
          at: [5, 1],
          label: "Try it",
          note: "works",
          tone: "green",
        }),
        link("ask-1", "you", "writer", { label: "whole job" }),
        link("w-1", "writer", "repo", { highlight: true, label: "writes" }),
        link("run", "repo", "tests", { label: "book" }),
        packet("date-1", "w-1", { label: "one format", tone: "green" })
      ),
    },
    {
      body: [
        {
          at: "research",
          text: "The spare agents still have a use. One agent reads the old booking system of the clinic and reports the rules for opening hours.",
        },
        {
          at: "review",
          text: "The second reader is the reviewer with fresh eyes that you know from proving the work. It reads the finished change, tries it and reports what is wrong.",
        },
        {
          at: "writer",
          text: "No reader writes to the repository. Each reader gives a short written result to the writer, and the writer decides what to do with it. Readers change nothing, so they can run at the same time and cannot clash.",
        },
      ],
      callout:
        "You can divide the reading among agents. You cannot divide writing that must fit together.",
      changed: [
        "A researcher reads the old system",
        "A reviewer reads the result",
        "Both report to the one writer",
      ],
      chapter: "solution",
      id: "extra-agents-only-read",
      label: "Extra agents that only read",
      lever: {
        goal: {
          found:
            "This task makes the spare agent a second writer. It makes its own decisions, and the first writer cannot see them.",
          reading: "a second writer: decisions can clash",
        },
        kind: "choice",
        options: [
          {
            label: "Read the old system",
            reading: "no clash: the agent only reads",
            spot: ["research", "old"],
          },
          {
            label: "Review the change",
            reading: "no clash: the agent only reads",
            spot: ["review"],
          },
          {
            label: "Build the mail half",
            reading: "a second writer: decisions can clash",
            spot: ["writer", "repo"],
          },
        ],
        outcome: "The result",
        prompt: "A spare agent gets this task",
        task: "Pick each task. Find the task that brings the clash back.",
      },
      metrics: { clashes: 0, cost: 3, readers: 2, writers: 1 },
      scene: scene(
        human("you", { at: [0, 1] }),
        agent("writer", { at: [2, 1], label: "Writer", tone: "green" }),
        agent("research", {
          at: [2, 0],
          highlight: true,
          label: "Researcher",
          tone: "blue",
        }),
        tool("old", { at: [3, 0], block: "table", label: "Old system" }),
        agent("review", {
          at: [3, 2],
          highlight: true,
          label: "Reviewer",
          tone: "blue",
        }),
        repository("repo", { at: [4, 1], label: "Repository" }),
        gate("tests", { at: [5, 1], label: "Try it", tone: "green" }),
        link("ask-1", "you", "writer", { label: "whole job" }),
        link("r-read", "research", "old", { dashed: true, label: "reads" }),
        link("r-rep", "research", "writer", { label: "reports" }),
        link("w-1", "writer", "repo", { label: "writes" }),
        link("v-read", "review", "repo", { dashed: true, label: "reads" }),
        link("v-rep", "review", "writer", { label: "reports" }),
        link("run", "repo", "tests", { label: "book" }),
        packet("rules", "r-rep", { label: "the rules", tone: "blue" }),
        packet("finding", "v-rep", { label: "a finding", tone: "blue" })
      ),
    },
    {
      body: [
        `For some time builders argued about this in public. One group reported that a lead agent with parallel helpers scored ${fact("m07.lead-agent-gain")} on research questions than one agent alone. Another group advised builders not to divide work among agents.`,
        {
          at: "writer",
          text: `The two groups were closer than it seemed. The first group wrote that most coding has fewer separate parts than research. The second group wrote ${fact("m07.single-writer-follow-up")} that extra agents work when one agent writes and the others add thinking.`,
        },
        "Both are reports by companies that sell agents, about their own systems.",
      ],
      callout:
        "The shared view today: keep the writing in one agent, and divide the reading and the judgement.",
      changed: ["Nothing new in the drawing: one writer, several thinkers"],
      chapter: "insight",
      id: "what-the-argument-settled-on",
      label: "What the builders agree on, for now",
      metrics: { clashes: 0, cost: 3, readers: 2, writers: 1 },
      scene: scene(
        human("you", { at: [0, 1] }),
        agent("writer", {
          at: [2, 1],
          highlight: true,
          label: "Writer",
          tone: "green",
        }),
        agent("research", { at: [2, 0], label: "Researcher", tone: "blue" }),
        tool("old", { at: [3, 0], block: "table", label: "Old system" }),
        agent("review", { at: [3, 2], label: "Reviewer", tone: "blue" }),
        repository("repo", { at: [4, 1], label: "Repository" }),
        gate("tests", { at: [5, 1], label: "Try it", tone: "green" }),
        link("ask-1", "you", "writer", { label: "whole job" }),
        link("r-read", "research", "old", { dashed: true, label: "reads" }),
        link("r-rep", "research", "writer", { label: "reports" }),
        link("w-1", "writer", "repo", { highlight: true, label: "writes" }),
        link("v-read", "review", "repo", { dashed: true, label: "reads" }),
        link("v-rep", "review", "writer", { label: "reports" }),
        link("run", "repo", "tests", { label: "book" })
      ),
    },
    {
      body: [
        {
          at: "writer",
          text: "The writer sets the pace. Two readers do not make one writer faster, and each reader is one more context window to pay for.",
        },
        {
          at: "review",
          text: "As with the reviewer with fresh eyes, a report is not a verdict. A reader can be wrong, so the writer weighs a review. It does not obey it.",
        },
        `The proof is thin. One independent study on question answering, not on software, gave one agent the same thinking budget as a team. The one agent did ${fact("m07.equal-budget-result")}. Builders still argue whether hundreds of parallel writers can work in daily use.`,
      ],
      callout:
        "Add a reader when it brings knowledge or a fresh look. Do not add a reader to feel faster.",
      changed: ["All work waits for the one writer", "Each reader adds cost"],
      chapter: "trade-off",
      id: "what-it-costs",
      label: "What it costs, and what is not known",
      lever: {
        goal: {
          found:
            "Each reader is one more context window to pay for, and the writer is not faster. So add a reader only for knowledge or a fresh look.",
          reading: 1,
        },
        kind: "dial",
        min: 0,
        outcome: "Cost against one agent",
        prompt: "Run the one writer with {{value}} readers.",
        readings: [1, 2, 3, 4, 5],
        start: 2,
        task: "The numbers are an example. The writer keeps the same pace for each value. Find the team that costs the same as one agent.",
        unit: "×",
      },
      metrics: { clashes: 0, cost: 3, readers: 2, writers: 1 },
      predict: {
        answer:
          "No. The one writer sets the pace. A reader adds knowledge or a fresh look, but it does not write.",
        options: [
          "Yes, three agents work faster than one",
          "No, the one writer sets the pace",
          "Yes, but only with more readers",
        ],
        question:
          "Two readers now help the one writer. Does the writer finish the booking page sooner than it did alone?",
        right: 1,
      },
      scene: scene(
        human("you", { at: [0, 1], note: "waiting" }),
        agent("writer", {
          at: [2, 1],
          highlight: true,
          label: "Writer",
          note: "the pace",
          tone: "amber",
        }),
        agent("research", {
          at: [2, 0],
          label: "Researcher",
          note: "idle",
          tone: "blue",
        }),
        tool("old", { at: [3, 0], block: "table", label: "Old system" }),
        agent("review", {
          at: [3, 2],
          label: "Reviewer",
          note: "idle",
          tone: "blue",
        }),
        repository("repo", { at: [4, 1], label: "Repository" }),
        gate("tests", { at: [5, 1], label: "Try it" }),
        link("ask-1", "you", "writer", { label: "whole job" }),
        link("r-read", "research", "old", { dashed: true, label: "reads" }),
        link("r-rep", "research", "writer", { label: "reports" }),
        link("w-1", "writer", "repo", { highlight: true, label: "writes" }),
        link("v-read", "review", "repo", { dashed: true, label: "reads" }),
        link("v-rep", "review", "writer", { label: "reports" }),
        link("run", "repo", "tests", { label: "book" }),
        packet("slow", "w-1", { label: "one at a time", tone: "amber" })
      ),
    },
    {
      body: [
        "Agents that write in parallel make separate decisions. Those decisions clash even when the files do not.",
        "Keep the writing in one agent. Use extra agents to research, review and check, and let them report in writing.",
        "This is the view that builders share today. It rests mostly on their own reports.",
      ],
      callout:
        "Next: a planner that divides a large job among workers, and the knowledge that does not arrive.",
      changed: [],
      chapter: "recap",
      id: "recap",
      label: "What to keep",
      metrics: { clashes: 0, cost: 3, readers: 2, writers: 1 },
      scene: scene(
        human("you", { at: [0, 1] }),
        agent("writer", { at: [2, 1], label: "Writer" }),
        agent("research", { at: [2, 0], label: "Researcher" }),
        tool("old", { at: [3, 0], block: "table", label: "Old system" }),
        agent("review", { at: [3, 2], label: "Reviewer" }),
        repository("repo", { at: [4, 1], label: "Repository" }),
        gate("tests", { at: [5, 1], label: "Try it" }),
        link("ask-1", "you", "writer", { label: "whole job" }),
        link("r-read", "research", "old", { dashed: true, label: "reads" }),
        link("r-rep", "research", "writer", { label: "reports" }),
        link("w-1", "writer", "repo", { label: "writes" }),
        link("v-read", "review", "repo", { dashed: true, label: "reads" }),
        link("v-rep", "review", "writer", { label: "reports" }),
        link("run", "repo", "tests", { label: "book" })
      ),
    },
  ],
  subtitle: "Why parallel writers clash, and what extra agents can do",
  title: "Single writer, many thinkers",
  volatility: "fast",
});
