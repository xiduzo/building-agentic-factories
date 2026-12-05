import { scene } from "@factories/scene/build";
import {
  agent,
  check,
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
  id: "planners-workers-and-handoffs",
  minutes: 10,
  module: "07-many-agents",
  recall: [
    {
      answer:
        "A handoff carries only what the sender wrote. The worker cannot see the context of the planner, and it does not know what is absent. So a good handoff states limits and doubts.",
      options: [
        "The message held less than the planner knew",
        "The worker did not ask before it chose",
        "The worker ran on a model that was too weak",
      ],
      question:
        "A planner gives a task to a worker in a short message. Later the worker makes a choice that the planner knew was wrong. Why?",
      right: 0,
      wrong: [
        {
          at: 1,
          why: "A worker asks when it knows that something is absent. Here the message gave no sign of a rule, so the worker saw nothing to ask about.",
        },
        {
          at: 2,
          why: "A stronger model also has only the message. It cannot know a rule that the planner did not write.",
        },
      ],
    },
    {
      answer:
        "The pieces must be separate, or the decisions of the workers clash. The check must be strong, or nothing catches a wrong piece. For other jobs, one writer is most often cheaper and safer.",
      options: [
        "A wide job of linked pieces, with a strong planner",
        "A wide job with a near deadline, on a strong model",
        "A wide job of separate pieces, with a strong check",
      ],
      question:
        "A planner with several workers that write costs more than one writer. For which job is it worth that cost?",
      right: 2,
      wrong: [
        {
          at: 0,
          why: "The workers cannot see each other. When the pieces are linked, their decisions clash, and no planner can write each decision into a brief.",
        },
        {
          at: 1,
          why: "A deadline does not make the pieces separate, and a strong model does not catch a wrong piece. That needs a check.",
        },
      ],
    },
  ],
  reviewedAt: "2026-12-05",
  steps: [
    {
      body: [
        "A shop moves to a new design. Dozens of pages need a rebuild: product pages, the cart, the help pages. One writer needs days for this.",
        "This job is different from the booking page. The pages are separate pieces. A choice on a help page does not change the cart.",
        "Other work has this shape too. A spring campaign needs copy for the mail, the social posts and the web page. Each channel is a separate piece that one worker can write.",
      ],
      callout:
        "One writer is the safe default. A job of truly separate pieces is the case for more writers.",
      chapter: "setup",
      id: "a-job-too-wide",
      label: "A job too wide for one writer",
      scene: scene(
        human("you", { at: [0, 1] }),
        agent("planner", { at: [1, 1], label: "Writer", note: "days of work" }),
        check("check", { at: [4, 1], label: "Site check" }),
        repository("repo", { at: [5, 1], label: "Repository" }),
        link("ask", "you", "planner", { label: "the job" }),
        link("solo", "planner", "check", { label: "writes" }),
        link("pass", "check", "repo", { label: "merge" })
      ),
    },
    {
      body: [
        {
          at: "planner",
          text: "Make the first agent a planner. It owns the whole job and writes no page. It divides the job into tasks and writes a brief for each task.",
        },
        {
          at: "wa",
          text: "Each task goes to a worker: a fresh agent with its own context and its own worktree. A worker talks to no other worker.",
        },
        {
          at: "wc",
          text: "When a worker finishes, it returns a written result to the planner. This transfer of work in writing is a handoff.",
        },
      ],
      callout:
        "The planner holds the whole picture. A worker holds one piece and nothing else.",
      chapter: "technique",
      id: "a-planner-and-workers",
      label: "A planner and isolated workers",
      scene: scene(
        human("you", { at: [0, 1] }),
        agent("planner", { at: [1, 1], highlight: true, label: "Planner" }),
        agent("wa", { at: [3, 0], label: "Worker" }),
        agent("wb", { at: [3, 1], label: "Worker" }),
        agent("wc", { at: [3, 2], label: "Worker" }),
        check("check", { at: [4, 1], label: "Site check" }),
        repository("repo", { at: [5, 1], label: "Repository" }),
        link("ask", "you", "planner", { label: "the job" }),
        link("brief-a", "planner", "wa", { label: "brief" }),
        link("brief-b", "planner", "wb", { label: "brief" }),
        link("brief-c", "planner", "wc", { label: "brief" }),
        link("hand-c", "wc", "planner", { label: "handoff" }),
        link("hand-a", "wa", "planner", { dashed: true }),
        link("hand-b", "wb", "planner", { dashed: true }),
        link("work-a", "wa", "check", { dashed: true }),
        link("work-b", "wb", "check", { dashed: true }),
        link("work-c", "wc", "check", { dashed: true }),
        link("pass", "check", "repo", { label: "merge" }),
        packet("task-a", "brief-a", { label: "one page" }),
        packet("task-b", "brief-b", { label: "one page" }),
        packet("task-c", "brief-c", { label: "one page" })
      ),
    },
    {
      body: [
        {
          at: "planner",
          text: "As with a sub-agent, a worker knows only its task message: here, the brief. The brief of the planner is one line: rebuild this page in the new design. The planner also knows that prices must show tax. That stays in its context.",
        },
        {
          at: "wa",
          text: "So each worker guesses in its own way. The campaign planner fails in the same way. It knows that the offer ends this week. Its briefs for the mail, the social posts and the web page do not say so.",
        },
        {
          at: "wc",
          text: "The way back loses things too. A worker sees a broken price on its page and is not sure about it. It reports only: done.",
        },
      ],
      callout:
        "A handoff carries only what the sender wrote. The handoff loses what the sender knew and did not write.",
      chapter: "problem",
      id: "the-handoff-loses-things",
      label: "The handoff loses things",
      predict: {
        answer:
          "Each worker guesses. A worker has only the brief, and the rule about tax stays in the context of the planner.",
        options: [
          "Each worker asks the planner about tax",
          "Each worker guesses in its own way",
          "Each worker shows tax, as the planner wants",
        ],
        question:
          "The planner knows that each price must show tax. Its brief is one line: rebuild this page in the new design. What do the workers do about tax?",
        right: 1,
        wrong: [
          {
            at: 0,
            why: "A worker does not ask about a rule that it does not know exists. The brief gives no sign that tax matters.",
          },
          {
            at: 2,
            why: "The worker cannot see what the planner wants. That knowledge is in the context of the planner, not in the brief.",
          },
        ],
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        agent("planner", { at: [1, 1], label: "Planner", note: "knows more" }),
        agent("wa", { at: [3, 0], label: "Worker", note: "guesses" }),
        agent("wb", { at: [3, 1], label: "Worker", note: "guesses" }),
        agent("wc", { at: [3, 2], label: "Worker", note: "has a doubt" }),
        check("check", { at: [4, 1], label: "Site check" }),
        repository("repo", {
          at: [5, 1],
          label: "Repository",
          note: "no tax shown",
          tone: "red",
        }),
        link("ask", "you", "planner", { label: "the job" }),
        link("brief-a", "planner", "wa", { highlight: true, label: "brief" }),
        link("brief-b", "planner", "wb", { highlight: true, label: "brief" }),
        link("brief-c", "planner", "wc", { highlight: true, label: "brief" }),
        link("hand-c", "wc", "planner", { highlight: true, label: "handoff" }),
        link("hand-a", "wa", "planner", { dashed: true }),
        link("hand-b", "wb", "planner", { dashed: true }),
        link("work-a", "wa", "check", { dashed: true }),
        link("work-b", "wb", "check", { dashed: true }),
        link("work-c", "wc", "check", { dashed: true }),
        link("pass", "check", "repo", { label: "merge" }),
        packet("task-a", "brief-a", { label: "one line", tone: "red" }),
        packet("task-b", "brief-b", { label: "one line", tone: "red" }),
        packet("task-c", "brief-c", { label: "one line", tone: "red" }),
        packet("result-c", "hand-c", { label: "done", tone: "red" })
      ),
    },
    {
      body: [
        {
          at: "planner",
          text: "Correct the brief first. It states the goal, the limits, what the worker must not touch and what done means. Tax on prices is now in the brief.",
        },
        {
          at: "wc",
          text: "Then correct the result. A worker reports what it did. It also reports its doubts, where it left the plan and what it found on the way.",
        },
        "The planner reads this and can act. The broken price becomes a new task.",
      ],
      callout:
        "A good handoff says what the sender did, what it did not do, and what it is not sure about.",
      chapter: "technique",
      id: "write-both-directions-down",
      label: "Put both directions in writing",
      lever: {
        goal: {
          found:
            "The brief stops the guesses of the workers. The result brings the doubt to the planner. A handoff needs both directions.",
          reading: "right pages, and the broken price becomes a task",
        },
        kind: "switches",
        otherwise: "right pages, and the broken price becomes a task",
        outcome: "The planner gets",
        prompt: "The handoff",
        rules: [
          {
            off: [0, 1],
            reading: "guessed pages, and no word about the broken price",
            scene: {
              put: [
                packet("task-a", "brief-a", { label: "one line", tone: "red" }),
                packet("task-b", "brief-b", { label: "one line", tone: "red" }),
                packet("task-c", "brief-c", { label: "one line", tone: "red" }),
                packet("result-c", "hand-c", { label: "done", tone: "red" }),
              ],
            },
          },
          {
            off: [1],
            on: [0],
            reading: "right pages, and no word about the broken price",
            scene: {
              put: [
                packet("result-c", "hand-c", { label: "done", tone: "red" }),
                repository("repo", {
                  at: [5, 1],
                  label: "Repository",
                  note: "broken price",
                  tone: "red",
                }),
              ],
            },
          },
          {
            off: [0],
            on: [1],
            reading: "guessed pages, and a report of the broken price",
            scene: {
              put: [
                packet("task-a", "brief-a", { label: "one line", tone: "red" }),
                packet("task-b", "brief-b", { label: "one line", tone: "red" }),
                packet("task-c", "brief-c", { label: "one line", tone: "red" }),
                agent("planner", {
                  at: [1, 1],
                  label: "Planner",
                  note: "new task",
                }),
              ],
            },
          },
          {
            on: [0, 1],
            reading: "right pages, and the broken price becomes a task",
            scene: {
              put: [
                agent("planner", {
                  at: [1, 1],
                  label: "Planner",
                  note: "new task",
                  tone: "green",
                }),
                repository("repo", {
                  at: [5, 1],
                  label: "Repository",
                  note: "right pages",
                  tone: "green",
                }),
              ],
            },
          },
        ],
        switches: [
          { label: "Brief says what done is", on: false },
          { label: "Result holds the doubt", on: false },
        ],
        task: "Set one switch at a time and look at what the planner gets. Then find the setting that repairs both problems.",
      },
      predict: {
        answer:
          "The two directions each need more. The brief states the goal, the limits and what done means. The result adds doubts and changes of plan.",
        options: [
          "A full brief, and a result that names doubts",
          "A full brief, and a result that says done",
          "The whole context of the planner",
        ],
        partly: [
          {
            at: 1,
            why: "The full brief stops the guesses of the workers. But the doubt of a worker about a broken price still does not reach the planner.",
          },
        ],
        question:
          "Workers return wrong pages and do not report their doubts. A worker cannot see the context of the planner. What do you put in the handoff?",
        right: 0,
        wrong: [
          {
            at: 2,
            why: "A full context hides the task between things that the worker does not need. It also brings nothing back from the worker.",
          },
        ],
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        agent("planner", { at: [1, 1], label: "Planner" }),
        agent("wa", { at: [3, 0], label: "Worker" }),
        agent("wb", { at: [3, 1], label: "Worker" }),
        agent("wc", { at: [3, 2], label: "Worker" }),
        check("check", { at: [4, 1], label: "Site check" }),
        repository("repo", { at: [5, 1], label: "Repository" }),
        link("ask", "you", "planner", { label: "the job" }),
        link("brief-a", "planner", "wa", { highlight: true, label: "brief" }),
        link("brief-b", "planner", "wb", { highlight: true, label: "brief" }),
        link("brief-c", "planner", "wc", { highlight: true, label: "brief" }),
        link("hand-c", "wc", "planner", { highlight: true, label: "handoff" }),
        link("hand-a", "wa", "planner", { dashed: true }),
        link("hand-b", "wb", "planner", { dashed: true }),
        link("work-a", "wa", "check", { dashed: true }),
        link("work-b", "wb", "check", { dashed: true }),
        link("work-c", "wc", "check", { dashed: true }),
        link("pass", "check", "repo", { label: "merge" }),
        packet("task-a", "brief-a", { label: "goal, limits", tone: "green" }),
        packet("task-b", "brief-b", { label: "goal, limits", tone: "green" }),
        packet("task-c", "brief-c", { label: "goal, limits", tone: "green" }),
        packet("result-c", "hand-c", {
          label: "done, one doubt",
          tone: "green",
        })
      ),
    },
    {
      body: [
        {
          at: "notes",
          text: "The workers also share a notes file. One worker cannot find the tax rate for one country. It writes its best guess in the notes, with no mark that it is a guess.",
        },
        {
          at: "wb",
          text: "Two other workers read the note as a fact and use it. Three pages now agree, so the planner trusts the rate. It is one guess, counted three times.",
        },
        "Workers that share notes can copy the mistakes of each other. So each note says where it came from: seen in a source, or guessed. Each handoff ends in a named state: done, partly done, failed or not sure.",
      ],
      callout:
        "Workers that read the same notes are not independent, so their agreement proves nothing. A note names its source. A handoff names its end state.",
      chapter: "problem",
      id: "a-guess-read-as-a-fact",
      label: "A guess in shared notes reads as a fact",
      predict: {
        answer:
          "Only that one note reached three workers. If one worker wrote a guess there, the others copied it. Agreement counts only when the sources are separate.",
        options: [
          "That the rate is probably right",
          "That three workers found the same rate",
          "That one note reached three workers",
        ],
        question:
          "Three workers use the same tax rate on their pages. All three read one shared notes file. What does their agreement prove?",
        right: 2,
        wrong: [
          {
            at: 0,
            why: "Three copies of one note are not more probable than the note. If the note is a guess, each page holds the same guess.",
          },
          {
            at: 1,
            why: "Possibly one worker found it, or guessed it. The others read it in the shared notes and did not look for it.",
          },
        ],
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        agent("planner", { at: [1, 1], label: "Planner", note: "trusts it" }),
        instructions("notes", {
          at: [2, 0],
          highlight: true,
          label: "Shared notes",
          note: "a guess, unmarked",
          tone: "red",
        }),
        agent("wa", { at: [3, 0], label: "Worker", note: "guesses" }),
        agent("wb", { at: [3, 1], label: "Worker", note: "reads it" }),
        agent("wc", { at: [3, 2], label: "Worker", note: "reads it" }),
        check("check", { at: [4, 1], label: "Site check" }),
        repository("repo", {
          at: [5, 1],
          label: "Repository",
          note: "one guess, three times",
          tone: "red",
        }),
        link("ask", "you", "planner", { label: "the job" }),
        link("brief-a", "planner", "wa", { label: "brief" }),
        link("brief-b", "planner", "wb", { label: "brief" }),
        link("brief-c", "planner", "wc", { label: "brief" }),
        link("guess", "wa", "notes", { highlight: true, label: "writes" }),
        link("read-b", "notes", "wb", { highlight: true, label: "reads" }),
        link("read-c", "notes", "wc", { highlight: true, label: "reads" }),
        link("hand-c", "wc", "planner", { label: "handoff" }),
        link("hand-a", "wa", "planner", { dashed: true }),
        link("hand-b", "wb", "planner", { dashed: true }),
        link("work-a", "wa", "check", { dashed: true }),
        link("work-b", "wb", "check", { dashed: true }),
        link("work-c", "wc", "check", { dashed: true }),
        link("pass", "check", "repo", { label: "merge" }),
        packet("rate", "guess", { label: "tax rate?", tone: "red" }),
        packet("rate-b", "read-b", { label: "tax rate", tone: "red" }),
        packet("rate-c", "read-c", { label: "tax rate", tone: "red" })
      ),
    },
    {
      body: [
        {
          at: "check",
          text: "The work continues. Then a shared part breaks: the page header that each page uses. Now the site check fails for each worker, with the same error.",
        },
        {
          at: "wa",
          text: "The goal of each worker is a check that passes, so each worker repairs the header. The workers do not know about each other. Three repairs go to the same lines and cancel each other.",
        },
      ],
      callout:
        "Workers who see the same failure all try to repair it. Parallel work becomes one crowd.",
      chapter: "problem",
      id: "everyone-on-the-same-fault",
      label: "Every worker on the same fault",
      lever: {
        goal: {
          found:
            "The header needs one repair. Each worker sees the same error and makes its own repair, so each extra worker adds one more repair that goes to waste.",
          reading: 5,
        },
        kind: "dial",
        min: 1,
        outcome: "Repairs of the header that go to waste",
        prompt: "Run the job with {{value}} workers.",
        readings: [0, 1, 2, 3, 4, 5],
        scenes: [
          {
            from: 1,
            put: [
              check("check", {
                at: [4, 1],
                highlight: true,
                label: "Site check",
                note: "one repair",
                tone: "green",
              }),
              agent("wa", {
                at: [3, 0],
                label: "Worker",
                note: "fixes header",
              }),
            ],
            take: ["wb", "wc"],
          },
          {
            from: 2,
            put: [
              check("check", {
                at: [4, 1],
                highlight: true,
                label: "Site check",
                note: "one wasted",
                tone: "amber",
              }),
            ],
            take: ["wc"],
          },
          {
            from: 3,
            put: [
              check("check", {
                at: [4, 1],
                highlight: true,
                label: "Site check",
                note: "two wasted",
                tone: "red",
              }),
            ],
          },
          {
            from: 4,
            put: [
              check("check", {
                at: [4, 1],
                highlight: true,
                label: "Site check",
                note: "three wasted",
                tone: "red",
              }),
              agent("wd", {
                at: [3, 3],
                label: "Worker",
                note: "fixes header",
              }),
              link("work-d", "wd", "check", { highlight: true }),
              packet("fix-d", "work-d", { label: "header", tone: "red" }),
            ],
          },
          {
            from: 5,
            put: [
              check("check", {
                at: [4, 1],
                highlight: true,
                label: "Site check",
                note: "four wasted",
                tone: "red",
              }),
              agent("wd", {
                at: [3, 3],
                label: "Worker",
                note: "fixes header",
              }),
              link("work-d", "wd", "check", { highlight: true }),
              packet("fix-d", "work-d", { label: "header", tone: "red" }),
              agent("we", {
                at: [2, 0],
                label: "Worker",
                note: "fixes header",
              }),
              link("work-e", "we", "check", { highlight: true }),
              packet("fix-e", "work-e", { label: "header", tone: "red" }),
            ],
          },
          {
            from: 6,
            put: [
              check("check", {
                at: [4, 1],
                highlight: true,
                label: "Site check",
                note: "five wasted",
                tone: "red",
              }),
              agent("wd", {
                at: [3, 3],
                label: "Worker",
                note: "fixes header",
              }),
              link("work-d", "wd", "check", { highlight: true }),
              packet("fix-d", "work-d", { label: "header", tone: "red" }),
              agent("we", {
                at: [2, 0],
                label: "Worker",
                note: "fixes header",
              }),
              link("work-e", "we", "check", { highlight: true }),
              packet("fix-e", "work-e", { label: "header", tone: "red" }),
              agent("wf", {
                at: [2, 2],
                label: "Worker",
                note: "fixes header",
              }),
              link("work-f", "wf", "check", { highlight: true }),
              packet("fix-f", "work-f", { label: "header", tone: "red" }),
            ],
          },
        ],
        start: 3,
        task: "The numbers are an example. Each worker sees the same error. Make the team as large as you can, and find what more workers do to the header.",
      },
      predict: {
        answer:
          "It repairs the header itself. No worker knows that the others do the same, so several repairs can go to the same lines.",
        options: [
          "It waits for the planner to act",
          "It repairs the header itself",
          "It reports the error and continues",
        ],
        question:
          "The page header breaks, and each page uses it. The site check now fails for each worker, with the same error. The goal of each worker is a check that passes. What does a worker most likely do?",
        right: 1,
        wrong: [
          {
            at: 0,
            why: "Nothing in its brief tells the worker to wait. Its goal is a check that passes, so it acts on the error that it sees.",
          },
          {
            at: 2,
            why: "That is the better behavior, but the worker cannot continue. Its own check fails until the header works, so it repairs the header.",
          },
        ],
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        agent("planner", { at: [1, 1], label: "Planner" }),
        agent("wa", { at: [3, 0], label: "Worker", note: "fixes header" }),
        agent("wb", { at: [3, 1], label: "Worker", note: "fixes header" }),
        agent("wc", { at: [3, 2], label: "Worker", note: "fixes header" }),
        check("check", {
          at: [4, 1],
          highlight: true,
          label: "Site check",
          note: "same error",
          tone: "red",
        }),
        repository("repo", { at: [5, 1], label: "Repository" }),
        link("ask", "you", "planner", { label: "the job" }),
        link("brief-a", "planner", "wa", { label: "brief" }),
        link("brief-b", "planner", "wb", { label: "brief" }),
        link("brief-c", "planner", "wc", { label: "brief" }),
        link("hand-c", "wc", "planner", { label: "handoff" }),
        link("hand-a", "wa", "planner", { dashed: true }),
        link("hand-b", "wb", "planner", { dashed: true }),
        link("work-a", "wa", "check", { highlight: true }),
        link("work-b", "wb", "check", { highlight: true }),
        link("work-c", "wc", "check", { highlight: true }),
        link("pass", "check", "repo", { dashed: true, label: "merge" }),
        packet("fix-a", "work-a", { label: "header", tone: "red" }),
        packet("fix-b", "work-b", { label: "header", tone: "red" }),
        packet("fix-c", "work-c", { label: "header", tone: "red" })
      ),
    },
    {
      body: [
        {
          at: "ref",
          text: `One published project found a solution: a known-good version. Its check ${fact("m07.known-good-version")}. Then the workers met different faults.`,
        },
        {
          at: "check",
          text: "Here the same idea is simple. The check of a worker uses the old pages that work, on each page except its own. A failure that the worker sees is now its own.",
        },
        {
          at: "wc",
          text: "The header gets one task and one owner.",
        },
      ],
      callout:
        "Give each worker a failure that belongs to it alone, and the workers separate again.",
      chapter: "solution",
      id: "something-that-scatters-them",
      label: "Something that scatters them",
      scene: scene(
        human("you", { at: [0, 1] }),
        agent("planner", { at: [1, 1], label: "Planner" }),
        agent("wa", { at: [3, 0], label: "Worker", note: "own page" }),
        agent("wb", { at: [3, 1], label: "Worker", note: "own page" }),
        agent("wc", { at: [3, 2], label: "Worker", note: "the header" }),
        check("check", { at: [4, 1], label: "Site check", tone: "green" }),
        repository("ref", {
          at: [5, 0],
          highlight: true,
          label: "Known-good version",
          tone: "green",
        }),
        repository("repo", { at: [5, 1], label: "Repository" }),
        link("ask", "you", "planner", { label: "the job" }),
        link("brief-a", "planner", "wa", { label: "brief" }),
        link("brief-b", "planner", "wb", { label: "brief" }),
        link("brief-c", "planner", "wc", { label: "brief" }),
        link("hand-c", "wc", "planner", { label: "handoff" }),
        link("hand-a", "wa", "planner", { dashed: true }),
        link("hand-b", "wb", "planner", { dashed: true }),
        link("work-a", "wa", "check"),
        link("work-b", "wb", "check"),
        link("work-c", "wc", "check"),
        link("compare", "ref", "check", { highlight: true, label: "the rest" }),
        link("pass", "check", "repo", { label: "merge" }),
        packet("fix-a", "work-a", { label: "cart", tone: "green" }),
        packet("fix-b", "work-b", { label: "help", tone: "green" }),
        packet("fix-c", "work-c", { label: "header", tone: "green" })
      ),
    },
    {
      body: [
        "One gap stays. A worker says done, and a reviewer agent reads the result in its own way. Another published setup closes this gap before the work starts.",
        {
          at: "contract",
          text: "The worker writes what it will build and how to test it. The reviewer reads the list. They exchange versions until both accept it. This is a contract.",
        },
        {
          at: "reviewer",
          text: `The same report says that an agent that reviews ${fact("m07.reviewer-leniency")}. It judges, and it can be wrong. The contract puts the fixed points to test in the site check, which gives the same answer each time.`,
        },
      ],
      callout:
        "The worker and the reviewer must agree what done means before the work, not argue about it after the work.",
      chapter: "technique",
      id: "agree-on-done-first",
      label: "Agree on done before the work",
      scene: scene(
        human("you", { at: [0, 1] }),
        agent("planner", { at: [1, 1], label: "Planner" }),
        agent("wa", { at: [3, 0], label: "Worker" }),
        agent("wb", { at: [3, 1], label: "Worker" }),
        agent("wc", { at: [3, 2], label: "Worker" }),
        instructions("contract", {
          at: [4, 2],
          highlight: true,
          label: "Contract",
          note: "what done means",
          tone: "green",
        }),
        check("check", { at: [4, 1], label: "Site check" }),
        agent("reviewer", {
          at: [5, 2],
          highlight: true,
          label: "Reviewer",
        }),
        repository("ref", { at: [5, 0], label: "Known-good version" }),
        repository("repo", { at: [5, 1], label: "Repository" }),
        link("ask", "you", "planner", { label: "the job" }),
        link("brief-a", "planner", "wa", { label: "brief" }),
        link("brief-b", "planner", "wb", { label: "brief" }),
        link("brief-c", "planner", "wc", { label: "brief" }),
        link("hand-c", "wc", "planner", { label: "handoff" }),
        link("hand-a", "wa", "planner", { dashed: true }),
        link("hand-b", "wb", "planner", { dashed: true }),
        link("propose", "wc", "contract", {
          highlight: true,
          label: "proposes",
        }),
        link("agree", "contract", "check", {
          highlight: true,
          label: "tests",
        }),
        link("vet", "reviewer", "contract", {
          highlight: true,
          label: "agrees",
        }),
        link("work-a", "wa", "check"),
        link("work-b", "wb", "check"),
        link("work-c", "wc", "check"),
        link("compare", "ref", "check", { label: "the rest" }),
        link("pass", "check", "repo", { label: "merge" })
      ),
    },
    {
      body: [
        "You pay for each layer. The plan, the briefs, the results, the contracts and the reviews all use tokens and time before one page is better.",
        {
          at: "planner",
          text: "The workers still cannot see each other. If the pieces are not truly separate, the decisions clash as with the two writers of the booking page, many times. A wrong plan also goes to each worker, and each worker follows it.",
        },
        "All of this comes from builders who describe their own projects. One of them says that its result was never for use outside the company.",
      ],
      callout:
        "A planner with workers is worth its cost on wide jobs with separate pieces and a strong check. For other jobs, one writer is most often cheaper and safer.",
      chapter: "trade-off",
      id: "what-the-tree-costs",
      label: "What the tree costs",
      lever: {
        goal: {
          found:
            "Only this job has all three conditions. Without one of them, the layers most often cost more than they give, and one writer is the safer choice.",
          reading: "a planner with workers",
        },
        kind: "switches",
        otherwise: "a planner with workers",
        outcome: "Give the job to",
        prompt: "The job",
        rules: [
          {
            off: [0],
            reading: "one writer: the layers cost too much for a small job",
            scene: {
              put: [
                agent("planner", {
                  at: [1, 1],
                  highlight: true,
                  label: "Planner",
                  note: "costs too much",
                  tone: "red",
                }),
              ],
            },
          },
          {
            off: [1],
            reading: "one writer: the decisions of the workers clash",
            scene: {
              put: [
                agent("planner", {
                  at: [1, 1],
                  highlight: true,
                  label: "Planner",
                  note: "use one writer",
                  tone: "red",
                }),
                repository("repo", {
                  at: [5, 1],
                  label: "Repository",
                  note: "clash",
                  tone: "red",
                }),
              ],
            },
          },
          {
            off: [2],
            reading: "one writer: nothing catches a wrong page",
            scene: {
              put: [
                agent("planner", {
                  at: [1, 1],
                  highlight: true,
                  label: "Planner",
                  note: "use one writer",
                  tone: "red",
                }),
                repository("repo", {
                  at: [5, 1],
                  label: "Repository",
                  note: "wrong page",
                  tone: "red",
                }),
              ],
            },
          },
          {
            on: [0, 1, 2],
            reading: "a planner with workers",
            scene: {
              put: [
                agent("planner", {
                  at: [1, 1],
                  highlight: true,
                  label: "Planner",
                  note: "worth it",
                  tone: "green",
                }),
                repository("repo", {
                  at: [5, 1],
                  label: "Repository",
                  note: "right pages",
                  tone: "green",
                }),
              ],
            },
          },
        ],
        switches: [
          { label: "The job is wide", on: true },
          {
            label: "The pieces are separate",
            on: false,
            scene: {
              put: [
                packet("task-a", "brief-a", {
                  label: "own piece",
                  tone: "green",
                }),
                packet("task-b", "brief-b", {
                  label: "own piece",
                  tone: "green",
                }),
                packet("task-c", "brief-c", {
                  label: "own piece",
                  tone: "green",
                }),
              ],
            },
          },
          {
            label: "The check is strong",
            on: false,
            scene: {
              put: [
                check("check", {
                  at: [4, 1],
                  highlight: true,
                  label: "Site check",
                  note: "strong",
                  tone: "green",
                }),
              ],
            },
          },
        ],
        task: "Set the three switches. Find the only job that you give to a planner with workers. Read why each other job goes to one writer.",
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        agent("planner", {
          at: [1, 1],
          highlight: true,
          label: "Planner",
          note: "a wrong plan",
          tone: "red",
        }),
        agent("wa", { at: [3, 0], label: "Worker", note: "follows it" }),
        agent("wb", { at: [3, 1], label: "Worker", note: "follows it" }),
        agent("wc", { at: [3, 2], label: "Worker", note: "follows it" }),
        instructions("contract", { at: [4, 2], label: "Contract" }),
        check("check", { at: [4, 1], label: "Site check" }),
        agent("reviewer", { at: [5, 2], label: "Reviewer" }),
        repository("ref", { at: [5, 0], label: "Known-good version" }),
        repository("repo", { at: [5, 1], label: "Repository" }),
        link("ask", "you", "planner", { label: "the job" }),
        link("brief-a", "planner", "wa", { highlight: true, label: "brief" }),
        link("brief-b", "planner", "wb", { highlight: true, label: "brief" }),
        link("brief-c", "planner", "wc", { highlight: true, label: "brief" }),
        link("hand-c", "wc", "planner", { label: "handoff" }),
        link("hand-a", "wa", "planner", { dashed: true }),
        link("hand-b", "wb", "planner", { dashed: true }),
        link("propose", "wc", "contract", { label: "proposes" }),
        link("agree", "contract", "check", { label: "tests" }),
        link("vet", "reviewer", "contract", { label: "agrees" }),
        link("work-a", "wa", "check"),
        link("work-b", "wb", "check"),
        link("work-c", "wc", "check"),
        link("compare", "ref", "check", { label: "the rest" }),
        link("pass", "check", "repo", { label: "merge" }),
        packet("task-a", "brief-a", { label: "wrong", tone: "red" }),
        packet("task-b", "brief-b", { label: "wrong", tone: "red" }),
        packet("task-c", "brief-c", { label: "wrong", tone: "red" })
      ),
    },
    {
      body: [
        "A planner divides a wide job. Isolated workers each do one piece and return a written result to the planner.",
        "A handoff loses what the sender does not write, so briefs and results must say more than done. Workers crowd onto a shared failure unless the check gives each worker its own.",
        "The worker and the reviewer agree on done first. Each layer costs tokens and time.",
      ],
      callout:
        "Next: when many agents share one repository, how do they avoid clashes?",
      chapter: "recap",
      id: "recap",
      label: "What to keep",
      scene: scene(
        human("you", { at: [0, 1] }),
        agent("planner", { at: [1, 1], label: "Planner" }),
        agent("wa", { at: [3, 0], label: "Worker" }),
        agent("wb", { at: [3, 1], label: "Worker" }),
        agent("wc", { at: [3, 2], label: "Worker" }),
        instructions("contract", { at: [4, 2], label: "Contract" }),
        check("check", { at: [4, 1], label: "Site check" }),
        agent("reviewer", { at: [5, 2], label: "Reviewer" }),
        repository("ref", { at: [5, 0], label: "Known-good version" }),
        repository("repo", { at: [5, 1], label: "Repository" }),
        link("ask", "you", "planner", { label: "the job" }),
        link("brief-a", "planner", "wa", { label: "brief" }),
        link("brief-b", "planner", "wb", { label: "brief" }),
        link("brief-c", "planner", "wc", { label: "brief" }),
        link("hand-c", "wc", "planner", { label: "handoff" }),
        link("hand-a", "wa", "planner", { dashed: true }),
        link("hand-b", "wb", "planner", { dashed: true }),
        link("propose", "wc", "contract", { label: "proposes" }),
        link("agree", "contract", "check", { label: "tests" }),
        link("vet", "reviewer", "contract", { label: "agrees" }),
        link("work-a", "wa", "check"),
        link("work-b", "wb", "check"),
        link("work-c", "wc", "check"),
        link("compare", "ref", "check", { label: "the rest" }),
        link("pass", "check", "repo", { label: "merge" })
      ),
    },
  ],
  subtitle: "How a planner divides a wide job, and what a handoff loses",
  title: "Planners, workers and handoffs",
  volatility: "fast",
});
