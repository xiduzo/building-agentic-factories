import { scene } from "@factories/scene/build";
import {
  agent,
  check,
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
  minutes: 8,
  module: "07-many-agents",
  recall: [
    {
      answer:
        "Each writer made its own choices, such as how to count a customer. Neither writer saw the choices of the other. A join with no clash shows only that no line has two changes.",
      options: [
        "The join lost lines from one half",
        "The task text was too short for two writers",
        "Each writer made its own choices alone",
      ],
      partly: [
        {
          at: 1,
          why: "A longer task text removes the choices that you thought of. But the writers make more choices after the text ends, and nobody records them.",
        },
      ],
      question:
        "Two agents get the same task text. Each agent writes half of a report in its own file, and each half is right alone. The files join with no clash. Why can the report still be wrong?",
      right: 2,
      wrong: [
        {
          at: 0,
          why: "The join kept each line. The halves are complete, but they disagree, for example on what an active customer is.",
        },
      ],
    },
    {
      answer:
        "The research and the review. Agents that only read change nothing, so they cannot clash. Each edit holds choices that another writer cannot see, so the writing stays with one agent.",
      options: [
        "The chapters, one for each agent",
        "The research and the review",
        "The writing, under one style guide",
      ],
      question:
        "One report must read as one piece. You want to use more agents on it. Which work can you divide among them?",
      partly: [
        {
          at: 2,
          why: "A style guide does remove the choices that you thought of. But the writers make more choices that no guide names, and those can clash.",
        },
      ],
      right: 1,
      wrong: [
        {
          at: 0,
          why: "Each agent makes its own choices in its chapter and cannot see the choices of the others. The chapters do not clash as files, but they disagree.",
        },
      ],
    },
  ],
  reviewedAt: "2026-12-04",
  steps: [
    {
      body: [
        "A clinic wants a page for bookings. A patient picks a time, completes a form and gets a confirmation by mail.",
        "You know worktrees now, so you split the job. One agent builds the form. A second agent builds the confirmation. Each agent works in its own worktree, on files that the other agent does not touch.",
      ],
      callout: "The files do not cross. It looks like a safe split.",
      chapter: "setup",
      id: "two-writers",
      label: "Two writers to go twice as fast",
      scene: scene(
        human("you", { at: [0, 1] }),
        agent("writer", { at: [2, 1], label: "Agent", note: "the form" }),
        agent("second", { at: [2, 2], label: "Agent", note: "the mail" }),
        repository("repo", { at: [4, 1], label: "Repository" }),
        check("tests", { at: [5, 1], label: "Booking test" }),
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
          text: "Then the booking test runs, and it fails. The form sends the date as day, then month. The confirmation reads month, then day. The form calls the person a patient. The confirmation looks for a client. The halves do not work together.",
        },
        "The same happens outside software. Two people, or two agents, write the two halves of one sales report. One counts an active customer as one who bought this year. The other counts one who signed in this month. Each half is right. Together they disagree.",
      ],
      callout: "A clean merge does not mean that the pieces agree.",
      chapter: "problem",
      id: "the-halves-do-not-fit",
      label: "The halves do not fit",
      predict: {
        answer:
          "Only that they changed different files. A merge compares lines, not meaning. Each agent made its own choices, and the halves can still disagree.",
        options: [
          "They work together as one page",
          "They changed different files",
          "They follow the same choices",
        ],
        question:
          "Each agent builds its half alone and tests it. Neither agent sees the work of the other. Then the merge is clean. What does the clean merge show about the two halves?",
        right: 1,
        wrong: [
          {
            at: 0,
            why: "No test ran on the two halves together. The merge only joins the files. It does not try the page.",
          },
          {
            at: 2,
            why: "A merge compares lines, not choices. The two agents can write a date in two ways, each in its own file.",
          },
        ],
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        agent("writer", { at: [2, 1], label: "Agent", note: "the form" }),
        agent("second", { at: [2, 2], label: "Agent", note: "the mail" }),
        repository("repo", { at: [4, 1], label: "Repository" }),
        check("tests", {
          at: [5, 1],
          highlight: true,
          label: "Booking test",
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
        "Nobody told the agents how to write a date. Each agent made a sensible choice and continued. Each edit holds small choices like these, and nobody records most of them.",
        {
          at: "writer",
          text: "Each agent has its own context. It cannot see a choice that the other agent makes while both work.",
        },
        "The same task text for both agents does not correct this. The agents make the choices after the task text ends.",
      ],
      callout:
        "Two writers who cannot see each other make two sets of decisions. The clash shows later.",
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
          {
            label: "The same task text",
            reading: "both stay",
            scene: {
              put: [
                check("tests", {
                  at: [5, 1],
                  label: "Booking test",
                  note: "two clashes",
                  tone: "red",
                }),
                packet("date-1", "w-1", { label: "day, month", tone: "red" }),
                packet("name-2", "w-2", { label: "client", tone: "red" }),
              ],
            },
          },
          {
            label: "A rule for the date",
            reading: "one stays",
            scene: {
              put: [
                check("tests", {
                  at: [5, 1],
                  label: "Booking test",
                  note: "one clash",
                  tone: "red",
                }),
                packet("date-1", "w-1", { label: "one date", tone: "green" }),
                packet("name-2", "w-2", { label: "client", tone: "red" }),
              ],
            },
          },
          {
            label: "A rule for the name",
            reading: "one stays",
            scene: {
              put: [
                check("tests", {
                  at: [5, 1],
                  label: "Booking test",
                  note: "one clash",
                  tone: "red",
                }),
                packet("date-1", "w-1", { label: "day, month", tone: "red" }),
                packet("name-2", "w-2", { label: "one name", tone: "green" }),
              ],
            },
          },
        ],
        outcome: "Of the two clashes",
        prompt: "Give both agents",
        task: "Pick each addition to the task. Find what one written rule can do about the two clashes.",
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        agent("writer", {
          at: [2, 1],
          highlight: true,
          label: "Agent",
          note: "own context",
        }),
        agent("second", {
          at: [2, 2],
          highlight: true,
          label: "Agent",
          note: "own context",
        }),
        repository("repo", { at: [4, 1], label: "Repository" }),
        check("tests", { at: [5, 1], label: "Booking test", tone: "red" }),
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
          text: "Keep all the writing in one agent. It builds the form and then the confirmation, in one context. When it writes the confirmation, its own choice of date format is in its context.",
        },
        "You remove the second writer. The job takes longer on the clock.",
      ],
      callout:
        "One writer means one set of decisions. Each later edit can see each earlier edit.",
      chapter: "technique",
      id: "one-hand-writes",
      label: "One hand writes",
      predict: {
        answer:
          "Let one agent do all the writing. Its earlier choices stay in its own context, so its later edits can follow them.",
        options: [
          "Let one agent do all the writing",
          "Give the two agents a longer task text",
          "Merge the two halves more often",
        ],
        question:
          "Two writers made choices that clash. You want each later edit to follow each earlier choice. What do you change?",
        right: 0,
        wrong: [
          {
            at: 1,
            why: "A longer text removes only the choices that you thought of. The agents make more choices after the task text ends.",
          },
          {
            at: 2,
            why: "A merge joins files. It does not show an agent the choices of the other agent, so the choices still clash.",
          },
        ],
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
        check("tests", {
          at: [5, 1],
          label: "Booking test",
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
            scene: {
              put: [
                repository("repo", {
                  at: [4, 1],
                  label: "Repository",
                  note: "one writer",
                  tone: "green",
                }),
                link("r-read", "research", "old", {
                  dashed: true,
                  highlight: true,
                  label: "reads",
                }),
              ],
              take: ["finding"],
            },
            spot: ["research", "old"],
          },
          {
            label: "Review the change",
            reading: "no clash: the agent only reads",
            scene: {
              put: [
                repository("repo", {
                  at: [4, 1],
                  label: "Repository",
                  note: "one writer",
                  tone: "green",
                }),
                link("v-read", "review", "repo", {
                  dashed: true,
                  highlight: true,
                  label: "reads",
                }),
              ],
              take: ["rules"],
            },
            spot: ["review"],
          },
          {
            label: "Build the mail half",
            reading: "a second writer: decisions can clash",
            scene: {
              put: [
                agent("review", {
                  at: [3, 2],
                  highlight: true,
                  label: "Reviewer",
                  note: "writes too",
                  tone: "red",
                }),
                repository("repo", {
                  at: [4, 1],
                  label: "Repository",
                  note: "two writers",
                  tone: "red",
                }),
                link("v-write", "review", "repo", {
                  highlight: true,
                  label: "writes",
                }),
                packet("own-choice", "v-write", {
                  label: "own choices",
                  tone: "red",
                }),
              ],
              take: ["v-read", "finding"],
            },
            spot: ["writer", "repo"],
          },
        ],
        outcome: "The result",
        prompt: "A spare agent gets this task",
        task: "Pick each task. Find the task that brings the clash back.",
      },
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
        check("tests", { at: [5, 1], label: "Booking test", tone: "green" }),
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
        "The shared view today: keep the writing in one agent, and divide the reading and the judgment.",
      chapter: "insight",
      id: "what-the-argument-settled-on",
      label: "What the builders agree on, for now",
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
        check("tests", { at: [5, 1], label: "Booking test", tone: "green" }),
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
          text: "The writer sets the pace. A reader can save the writer some search, but two readers do not make one writer two times faster. Each reader is one more context to pay for.",
        },
        {
          at: "review",
          text: "As with the reviewer with fresh eyes, a report is not a verdict. A reader can be wrong, so the writer weighs a review. It does not obey it.",
        },
        `The proof is thin. One independent study on question answering, not on software, gave one agent the same thinking budget as a team. The one agent did ${fact("m07.equal-budget-result")}. Builders still argue whether hundreds of parallel writers can work in daily use.`,
      ],
      callout:
        "Add a reader when it brings knowledge or a fresh look. Do not add a reader to feel faster.",
      chapter: "trade-off",
      id: "what-it-costs",
      label: "What it costs, and what is not known",
      lever: {
        goal: {
          found:
            "In this example, each reader is one more context to pay for, and the writer does not write faster. So add a reader only for knowledge or a fresh look.",
          reading: 1,
        },
        kind: "dial",
        min: 0,
        outcome: "Cost against one agent",
        prompt: "Run the one writer with {{value}} readers.",
        readings: [1, 2, 3, 4, 5],
        scenes: [
          {
            from: 0,
            put: [
              human("you", { at: [0, 1], note: "cost: one", tone: "green" }),
            ],
            take: ["research", "review"],
          },
          {
            from: 1,
            put: [human("you", { at: [0, 1], note: "cost: two" })],
            take: ["review"],
          },
          { from: 2, put: [human("you", { at: [0, 1], note: "cost: three" })] },
          {
            from: 3,
            put: [
              human("you", { at: [0, 1], note: "cost: four", tone: "red" }),
              agent("extra-1", {
                at: [1, 2],
                label: "Reader",
                note: "idle",
                tone: "blue",
              }),
              link("e-1-rep", "extra-1", "writer", { label: "reports" }),
            ],
          },
          {
            from: 4,
            put: [
              human("you", { at: [0, 1], note: "cost: five", tone: "red" }),
              agent("extra-1", {
                at: [1, 2],
                label: "Reader",
                note: "idle",
                tone: "blue",
              }),
              link("e-1-rep", "extra-1", "writer", { label: "reports" }),
              agent("extra-2", {
                at: [1, 0],
                label: "Reader",
                note: "idle",
                tone: "blue",
              }),
              link("e-2-rep", "extra-2", "writer", { label: "reports" }),
            ],
          },
        ],
        start: 2,
        task: "The numbers are an example. The writer keeps the same pace for each value. Find the team that costs the same as one agent.",
        unit: "×",
      },
      predict: {
        answer:
          "The cost grows with each reader. Each reader is one more context to pay for. A reader can save the writer some search, but the one writer still writes each line.",
        options: [
          "The pace grows with each reader",
          "The cost grows with each reader",
          "The mistakes all come to light",
        ],
        question:
          "Two readers now help the one writer of the booking page. What changes against the writer alone?",
        right: 1,
        wrong: [
          {
            at: 0,
            why: "A reader writes nothing. A reader can save the writer some search, but the one writer still writes each line. The pace does not grow with each reader.",
          },
          {
            at: 2,
            why: "A reviewer finds some mistakes, and it can be wrong. Its report is not a verdict, so the writer must weigh it.",
          },
        ],
      },
      scene: scene(
        human("you", { at: [0, 1], note: "waits" }),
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
        check("tests", { at: [5, 1], label: "Booking test" }),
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
        "Keep the writing in one agent. Use extra agents to research and review, and let them report in writing. A check on the whole change shows if the parts work together.",
        "This is the view that builders share today. It rests mostly on their own reports.",
      ],
      callout:
        "Next: a planner that divides a large job among workers, and the knowledge that does not arrive.",
      chapter: "recap",
      id: "recap",
      label: "What to keep",
      scene: scene(
        human("you", { at: [0, 1] }),
        agent("writer", { at: [2, 1], label: "Writer" }),
        agent("research", { at: [2, 0], label: "Researcher" }),
        tool("old", { at: [3, 0], block: "table", label: "Old system" }),
        agent("review", { at: [3, 2], label: "Reviewer" }),
        repository("repo", { at: [4, 1], label: "Repository" }),
        check("tests", { at: [5, 1], label: "Booking test" }),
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
