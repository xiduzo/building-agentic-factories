import { scene } from "@factories/scene/build";
import {
  agent,
  check,
  human,
  instructions,
  link,
  packet,
  queue,
  repository,
} from "@factories/scene/kit";
import { defineLesson } from "../../src/define-lesson.ts";
import { fact } from "../../src/facts.ts";

export default defineLesson({
  difficulty: "intermediate",
  id: "time-horizons",
  minutes: 9,
  module: "06-long-running-agents",
  recall: [
    {
      answer:
        "Half. The horizon is the task length, in the time of a skilled person, at which the model succeeds half the time.",
      options: [
        "The model can work for that long before its results get worse",
        "The model completes nearly all tasks that take a person that long",
        "The model completes half of the tasks that take a person that long",
      ],
      question:
        "A report gives a time horizon of several hours for a model. What does that figure mean?",
      right: 2,
      wrong: [
        {
          at: 0,
          why: "The figure is not the time that the model runs. It is the time that a person needs for the task.",
        },
        {
          at: 1,
          why: "The figure is not a promise. At that task length, the model fails as frequently as it succeeds.",
        },
      ],
    },
    {
      answer:
        "Fewer than half. The figure is for clean test tasks that a program can score. Your tasks hold unwritten goals and need judgment.",
      options: [
        "About half succeed, because that is what the figure measures",
        "Fewer than half succeed, because your work is less clean",
        "More than half succeed, because you know your own tasks well",
      ],
      partly: [
        {
          at: 0,
          why: "This is the correct reading of the figure for the test tasks. Your own tasks are messier than the test tasks, so expect less.",
        },
      ],
      question:
        "A new report gives a time horizon for the model that you use. You give the model your own tasks of that length. What do you expect?",
      right: 1,
      wrong: [
        {
          at: 2,
          why: "What you know is not in the task. Part of the goal stays in your head, and the agent does not see it.",
        },
      ],
    },
  ],
  reviewedAt: "2026-12-04",
  steps: [
    {
      body: [
        "This module is about agents that work with nobody watching, for a night or a week. The first question is how long a task an agent can complete.",
        {
          at: "figure",
          text: `A research group measures the length of the tasks that agents can complete. Its latest report puts the best models between ${fact("m06.horizon-verifiable")} and ${fact("m06.horizon-best")}. The figure changes with the set of test tasks.`,
        },
        {
          at: "jobs",
          text: "You have ten jobs that wait. A colleague needs about one work week for each job. That looks possible, so you give all ten to your agent.",
        },
      ],
      callout: "A figure invites you to read it as a promise.",
      chapter: "setup",
      id: "a-number-in-a-headline",
      label: "A number in a headline",
      scene: scene(
        human("you", { at: [0, 1] }),
        instructions("figure", {
          at: [4, 0],
          highlight: true,
          label: "Published figure",
          note: "one number",
        }),
        queue("jobs", { at: [1, 1], label: "Your jobs", level: 0.8 }),
        agent("agent", { at: [2, 1] }),
        repository("done", { at: [4, 1], block: "ledger", label: "Results" }),
        link("give", "you", "jobs", { label: "gives" }),
        link("run", "jobs", "agent", { label: "takes" }),
        link("out", "agent", "done", { label: "returns" }),
        packet("ten", "give", { label: "ten jobs" })
      ),
    },
    {
      body: [
        {
          at: "suite",
          text: "The group collects tasks with a clear goal and a result that can get a score. Most are software tasks, and a program scores most of them.",
        },
        {
          at: "expert",
          text: "For each task, it records how long a skilled person needs. That person is new to the task, as a new hire or a contractor is.",
        },
        {
          at: "figure",
          text: "Then agents try each task, several times. Short tasks mostly succeed and long tasks mostly fail. The group draws a curve through those results. The horizon is the task length where that curve crosses one half.",
        },
      ],
      callout:
        "A time horizon is the task length, in the time of a person, at which the agent succeeds half the time.",
      chapter: "technique",
      id: "how-the-number-is-made",
      label: "How the group makes the number",
      scene: scene(
        human("you", { at: [0, 1] }),
        repository("suite", {
          at: [2, 0],
          block: "checklist",
          highlight: true,
          label: "Test tasks",
          note: "clear goal",
        }),
        human("expert", {
          at: [3, 0],
          highlight: true,
          label: "Skilled person",
          note: "timed",
        }),
        instructions("figure", {
          at: [4, 0],
          label: "Published figure",
          note: "half succeed",
        }),
        queue("jobs", { at: [1, 1], label: "Your jobs", level: 0.8 }),
        agent("agent", { note: "same tasks", at: [2, 1] }),
        repository("done", { at: [4, 1], block: "ledger", label: "Results" }),
        link("timed", "suite", "expert", { label: "how long?" }),
        link("tried", "suite", "agent", { label: "tries each" }),
        link("curve", "expert", "figure", { label: "task length" }),
        link("score", "agent", "figure", { label: "success or fail" }),
        link("give", "you", "jobs", { label: "gives" }),
        link("run", "jobs", "agent", { label: "takes" }),
        link("out", "agent", "done", { label: "returns" })
      ),
    },
    {
      body: [
        {
          at: "done",
          text: "Your ten jobs return. Only five are right. Five are wrong, and some of the wrong jobs look complete.",
        },
        {
          at: "figure",
          text: "Nothing is wrong with the figure. A fifty-percent horizon says that tasks of this length fail about half the time. You read it as: the agent completes tasks of this length.",
        },
        "So the figure is not a line below which you can safely give work to an agent. And your jobs are not test tasks, so they can do worse.",
      ],
      callout: "At the horizon, the agent fails as frequently as it succeeds.",
      chapter: "problem",
      id: "half-means-half",
      label: "Half means half",
      predict: {
        answer:
          "About five or fewer. At the horizon, the agent succeeds on half of the test tasks, and your own jobs can do worse.",
        options: [
          "Nearly all ten, because no job is longer than the horizon",
          "About five or fewer, because half fail at the horizon",
          "About eight, because the agent can try a job more than once",
        ],
        question:
          "Each of your ten jobs has about the length of the horizon. How many jobs do you expect to be right?",
        right: 1,
        wrong: [
          {
            at: 0,
            why: "The horizon is not a safe limit. It is the length at which half of the tasks fail.",
          },
          {
            at: 2,
            why: "The figure is the success rate of one try. A second try helps only when something tells you which try is right.",
          },
        ],
      },
      scene: scene(
        human("you", { at: [0, 1], note: "five wrong" }),
        repository("suite", {
          at: [2, 0],
          block: "checklist",
          label: "Test tasks",
        }),
        human("expert", { at: [3, 0], label: "Skilled person" }),
        instructions("figure", {
          at: [4, 0],
          highlight: true,
          label: "Published figure",
          note: "half fail",
          tone: "red",
        }),
        queue("jobs", { at: [1, 1], label: "Your jobs", level: 0.1 }),
        agent("agent", { at: [2, 1] }),
        repository("done", {
          at: [4, 1],
          block: "ledger",
          highlight: true,
          label: "Results",
          note: "five of ten",
          tone: "red",
        }),
        link("timed", "suite", "expert", { label: "how long?" }),
        link("tried", "suite", "agent", { label: "tries each" }),
        link("curve", "expert", "figure", { label: "task length" }),
        link("score", "agent", "figure", { label: "success or fail" }),
        link("give", "you", "jobs", { label: "gives" }),
        link("run", "jobs", "agent", { label: "takes" }),
        link("out", "agent", "done", { highlight: true, label: "returns" }),
        packet("good", "out", { at: 0.35, label: "right", tone: "green" }),
        packet("bad", "out", { at: 0.7, label: "wrong", tone: "red" })
      ),
    },
    {
      body: [
        {
          at: "agent",
          text: "The figure does not say how long the agent runs. It says how long the task takes a skilled person. The agent frequently needs much less time than that.",
        },
        {
          at: "expert",
          text: `Most of those human times are estimates. In the latest report, only ${fact("m06.horizon-baselined")} of them come directly from people that the group timed on the task.`,
        },
        "Your colleague knows your work, and the timed person does not. So a job of one week for your colleague is a longer task in the terms of the figure.",
      ],
      callout:
        "The figure gives the task length in human time, and much of that time is an estimate.",
      chapter: "problem",
      id: "a-persons-hours",
      label: "The hours are the hours of a person",
      predict: {
        answer:
          "A skilled person who is new to the task. The group records how long that person needs for each test task.",
        options: [
          "The time that the agent runs on the task",
          "The time that a skilled person needs for the task",
          "The time that your colleague needs for the job",
        ],
        partly: [
          {
            at: 2,
            why: "It is the time of a person, not of the agent. But the timed person is new to the task, and your colleague knows the work.",
          },
        ],
        question: "The figure is a length of time. Whose time is it?",
        right: 1,
        wrong: [
          {
            at: 0,
            why: "The agent has its own pace. It frequently needs much less time than the figure says.",
          },
        ],
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        repository("suite", {
          at: [2, 0],
          block: "checklist",
          label: "Test tasks",
        }),
        human("expert", {
          at: [3, 0],
          highlight: true,
          label: "Skilled person",
          note: "mostly estimated",
          tone: "red",
        }),
        instructions("figure", {
          at: [4, 0],
          label: "Published figure",
          note: "human time",
        }),
        queue("jobs", { at: [1, 1], label: "Your jobs", level: 0.1 }),
        agent("agent", { at: [2, 1], note: "own pace" }),
        repository("done", { at: [4, 1], block: "ledger", label: "Results" }),
        link("timed", "suite", "expert", {
          dashed: true,
          highlight: true,
          label: "how long?",
        }),
        link("tried", "suite", "agent", { label: "tries each" }),
        link("curve", "expert", "figure", { label: "task length" }),
        link("score", "agent", "figure", { label: "success or fail" }),
        link("give", "you", "jobs", { label: "gives" }),
        link("run", "jobs", "agent", { label: "takes" }),
        link("out", "agent", "done", { label: "returns" })
      ),
    },
    {
      body: [
        {
          at: "figure",
          text: `The report gives a range with each figure. For the model at ${fact("m06.horizon-best")}, the range is ${fact("m06.horizon-interval")}.`,
        },
        {
          at: "suite",
          text: "Thus the true value can be a third of that figure, or many times more. For the longest tasks, there are few results to draw the curve through. That end of the curve is uncertain.",
        },
      ],
      callout:
        "Read the range before the number. When the range is this wide, the number is a rough guide.",
      chapter: "problem",
      id: "the-range-is-wide",
      label: "The range is very wide",
      scene: scene(
        human("you", { at: [0, 1] }),
        repository("suite", {
          at: [2, 0],
          block: "checklist",
          label: "Test tasks",
          note: "few long ones",
        }),
        human("expert", { at: [3, 0], label: "Skilled person" }),
        instructions("figure", {
          at: [4, 0],
          highlight: true,
          label: "Published figure",
          note: "a wide range",
          tone: "red",
        }),
        queue("jobs", { at: [1, 1], label: "Your jobs", level: 0.1 }),
        agent("agent", { at: [2, 1] }),
        repository("done", { at: [4, 1], block: "ledger", label: "Results" }),
        link("timed", "suite", "expert", { label: "how long?" }),
        link("tried", "suite", "agent", { label: "tries each" }),
        link("curve", "expert", "figure", {
          highlight: true,
          label: "task length",
        }),
        link("score", "agent", "figure", { label: "success or fail" }),
        link("give", "you", "jobs", { label: "gives" }),
        link("run", "jobs", "agent", { label: "takes" }),
        link("out", "agent", "done", { label: "returns" })
      ),
    },
    {
      body: [
        {
          at: "suite",
          text: "The test tasks stand alone. Each task states its goal in full, and most results get their score from a program.",
        },
        {
          at: "jobs",
          text: "Your jobs are different. Part of the goal is in your head, the result needs the judgment of a person, and the job touches the work of other people.",
        },
        `The group reports that the scores of agents ${fact("m06.horizon-holistic-drop")} when a person, not a program, judges the full result.`,
      ],
      callout:
        "Expect less on your own messy work than a figure for clean tasks suggests.",
      chapter: "problem",
      id: "cleaner-than-your-work",
      label: "Test tasks are cleaner than your work",
      lever: {
        goal: {
          found:
            "A job that does not have one of these properties is messier than a test task. The figure is for clean tasks, so expect less on this job.",
          reading: "messier than a test task",
        },
        kind: "switches",
        otherwise: "messier than a test task",
        outcome: "This job is",
        prompt: "In this job",
        rules: [
          {
            on: [0, 1, 2],
            reading: "as clean as a test task",
            scene: {
              put: [
                queue("jobs", {
                  at: [1, 1],
                  highlight: true,
                  label: "Your jobs",
                  level: 0.1,
                  note: "clean",
                  tone: "green",
                }),
              ],
            },
          },
        ],
        switches: [
          {
            label: "The goal is in writing",
            on: true,
            scene: {
              put: [
                packet("goal", "give", {
                  label: "written goal",
                  tone: "green",
                }),
              ],
            },
          },
          {
            label: "A program can score it",
            on: true,
            scene: {
              put: [
                repository("done", {
                  at: [4, 1],
                  block: "ledger",
                  label: "Results",
                  note: "program scores",
                  tone: "green",
                }),
              ],
            },
          },
          {
            label: "The job stands alone",
            on: true,
            scene: {
              put: [agent("agent", { at: [2, 1], note: "own job only" })],
            },
          },
        ],
        task: "The switches describe a test task. Change them to describe one of your own jobs. Read the result.",
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        repository("suite", {
          at: [2, 0],
          block: "checklist",
          highlight: true,
          label: "Test tasks",
          note: "clean",
        }),
        human("expert", { at: [3, 0], label: "Skilled person" }),
        instructions("figure", { at: [4, 0], label: "Published figure" }),
        queue("jobs", {
          at: [1, 1],
          highlight: true,
          label: "Your jobs",
          level: 0.1,
          note: "messy",
          tone: "red",
        }),
        agent("agent", { at: [2, 1] }),
        repository("done", { at: [4, 1], block: "ledger", label: "Results" }),
        link("timed", "suite", "expert", { label: "how long?" }),
        link("tried", "suite", "agent", { label: "tries each" }),
        link("curve", "expert", "figure", { label: "task length" }),
        link("score", "agent", "figure", { label: "success or fail" }),
        link("give", "you", "jobs", { label: "gives" }),
        link("run", "jobs", "agent", { label: "takes" }),
        link("out", "agent", "done", { label: "returns" })
      ),
    },
    {
      body: [
        {
          at: "jobs",
          text: `You need most jobs right, not half. The group also publishes an ${fact("m06.horizon-eighty")} horizon. In its first paper, that horizon was ${fact("m06.horizon-eighty-shorter")}. So you cut each job into pieces of half a day.`,
        },
        {
          at: "check",
          text: "Each piece gets a check, as in the module on proving the work. A month-end close cuts the same way: one reconciliation for each bank account, each with a total that must agree.",
        },
        {
          at: "count",
          text: "You also keep your own count: of the pieces that you give the agent, how many are right? Assume nine in ten now are. That count is about your work, your agent and your checks.",
        },
      ],
      callout:
        "Use the published horizon for direction. Use your own count for decisions.",
      chapter: "solution",
      id: "shorter-jobs-your-own-count",
      label: "Give shorter jobs, and count",
      lever: {
        goal: {
          found:
            "A job of five days gives ten pieces of half a day. Ten jobs give a hundred pieces. Shorter pieces succeed more frequently, but you must give and check each piece.",
          reading: 100,
        },
        kind: "dial",
        min: 1,
        follow: { note: "{{value}} each", part: "jobs" },
        outcome: "Pieces to give and check",
        prompt: "Pieces for each job: {{value}}.",
        readings: [10, 20, 30, 40, 50, 60, 70, 80, 90, 100],
        scenes: [
          {
            from: 1,
            put: [
              packet("piece", "try", { label: "whole week", tone: "red" }),
              repository("done", {
                at: [4, 1],
                block: "ledger",
                label: "Results",
                note: "many fail",
                tone: "red",
              }),
            ],
          },
          {
            from: 4,
            put: [
              packet("piece", "try", { label: "one day", tone: "amber" }),
              repository("done", {
                at: [4, 1],
                block: "ledger",
                label: "Results",
                note: "most pass",
                tone: "amber",
              }),
            ],
          },
          {
            from: 10,
            put: [
              packet("piece", "try", { label: "half a day", tone: "green" }),
              repository("done", {
                at: [4, 1],
                block: "ledger",
                label: "Results",
                note: "nine in ten",
                tone: "green",
              }),
            ],
          },
        ],
        start: 1,
        task: "You have ten jobs of one work week each. Cut each job into more pieces. Find the cut that gives pieces of half a day.",
      },
      predict: {
        answer:
          "Shorter pieces with a check. Success falls as tasks get longer, so a higher success rate needs shorter tasks.",
        options: [
          "Run each job two times and keep the better result",
          "Cut each job into shorter pieces, each with a check",
          "Write a longer prompt with the full goal of each job",
          "Give each job to a model with a longer horizon",
        ],
        partly: [
          {
            at: 3,
            why: "A longer horizon does increase success at this length. But such a model is possibly not there yet. You can cut the jobs today, and each check shows which results are right.",
          },
        ],
        question:
          "You need most jobs to succeed, not half of them. Each job is about as long as the horizon. What helps most?",
        right: 1,
        wrong: [
          {
            at: 0,
            why: "Each run still fails about half the time. Without a check, you do not know which result is the better one.",
          },
          {
            at: 2,
            why: "A full goal helps, but the job stays as long as it was. The length is what makes it fail.",
          },
        ],
      },
      scene: scene(
        human("you", { note: "cut small", at: [0, 1] }),
        repository("suite", {
          at: [2, 0],
          block: "checklist",
          label: "Test tasks",
        }),
        human("expert", { at: [3, 0], label: "Skilled person" }),
        instructions("figure", {
          at: [4, 0],
          label: "Published figure",
          note: "direction",
        }),
        queue("jobs", {
          at: [1, 1],
          highlight: true,
          label: "Your jobs",
          level: 0.6,
          note: "small pieces",
          tone: "green",
        }),
        agent("agent", { at: [2, 1] }),
        check("check", {
          at: [3, 1],
          highlight: true,
          label: "Check",
          tone: "green",
        }),
        repository("done", {
          at: [4, 1],
          block: "ledger",
          label: "Results",
          note: "nine in ten",
          tone: "green",
        }),
        instructions("count", {
          at: [3, 2],
          highlight: true,
          label: "Your own count",
          tone: "green",
        }),
        link("timed", "suite", "expert", { label: "how long?" }),
        link("tried", "suite", "agent", { label: "tries each" }),
        link("curve", "expert", "figure", { label: "task length" }),
        link("score", "agent", "figure", { label: "success or fail" }),
        link("give", "you", "jobs", { label: "gives" }),
        link("run", "jobs", "agent", { label: "takes" }),
        link("try", "agent", "check", { label: "returns" }),
        link("pass", "check", "done", { label: "passes" }),
        link("tally", "done", "count", { label: "counted" }),
        packet("piece", "try", { label: "one piece", tone: "green" })
      ),
    },
    {
      body: [
        {
          at: "figure",
          text: `The report finds that the horizon doubles ${fact("m06.horizon-doubling")}. A figure from last spring can be far behind now, and the figures in this lesson will be too.`,
        },
        {
          at: "suite",
          text: "It also becomes harder to measure. The group says that its older tasks are now too easy. It also says that people who can beat the best models on a task are hard to find.",
        },
        {
          at: "jobs",
          text: "Your small pieces cost hand-offs and checks. After a model change, they are possibly smaller than necessary, so count again.",
        },
      ],
      callout:
        "Check the date on each horizon figure. Then compare the figure with your own count.",
      chapter: "trade-off",
      id: "the-figure-ages",
      label: "The figure ages within months",
      lever: {
        goal: {
          found:
            "If the trend holds for four doublings, the value is sixteen times the old figure. Nobody knows that the trend holds. But an old figure can be far out of date, so check its date.",
          reading: 16,
        },
        kind: "dial",
        min: 0,
        outcome: "Value against the old figure, if the trend holds",
        prompt: "Doublings after the date of the figure: {{value}}.",
        readings: [1, 2, 4, 8, 16],
        scenes: [
          {
            from: 0,
            put: [
              instructions("figure", {
                at: [4, 0],
                highlight: true,
                label: "Published figure",
                note: "up to date",
                tone: "green",
              }),
            ],
          },
          {
            from: 1,
            put: [
              instructions("figure", {
                at: [4, 0],
                highlight: true,
                label: "Published figure",
                note: "behind",
                tone: "amber",
              }),
              agent("agent", { at: [2, 1], note: "does more" }),
            ],
          },
          {
            from: 3,
            put: [
              instructions("figure", {
                at: [4, 0],
                highlight: true,
                label: "Published figure",
                note: "far behind",
                tone: "red",
              }),
              agent("agent", { at: [2, 1], note: "does much more" }),
              queue("jobs", {
                at: [1, 1],
                label: "Your jobs",
                level: 0.9,
                note: "too small",
                tone: "red",
              }),
            ],
          },
        ],
        start: 0,
        task: "Assume that the trend in the report holds. Add doublings. Find how many doublings put the value at sixteen times the old figure.",
        unit: "×",
      },
      scene: scene(
        human("you", { at: [0, 1], note: "many hand-offs" }),
        repository("suite", {
          at: [2, 0],
          block: "checklist",
          label: "Test tasks",
          note: "too easy",
        }),
        human("expert", {
          at: [3, 0],
          label: "Skilled person",
          note: "hard to find",
        }),
        instructions("figure", {
          at: [4, 0],
          highlight: true,
          label: "Published figure",
          note: "months old",
          tone: "amber",
        }),
        queue("jobs", {
          at: [1, 1],
          label: "Your jobs",
          level: 0.9,
          note: "too small?",
          tone: "amber",
        }),
        agent("agent", { at: [2, 1] }),
        check("check", { at: [3, 1], label: "Check" }),
        repository("done", { at: [4, 1], block: "ledger", label: "Results" }),
        instructions("count", {
          at: [3, 2],
          highlight: true,
          label: "Your own count",
          note: "count again",
        }),
        link("timed", "suite", "expert", { label: "how long?" }),
        link("tried", "suite", "agent", { label: "tries each" }),
        link("curve", "expert", "figure", { label: "task length" }),
        link("score", "agent", "figure", { label: "success or fail" }),
        link("give", "you", "jobs", { highlight: true, label: "gives" }),
        link("run", "jobs", "agent", { label: "takes" }),
        link("try", "agent", "check", { label: "returns" }),
        link("pass", "check", "done", { label: "passes" }),
        link("tally", "done", "count", { label: "counted" })
      ),
    },
    {
      body: [
        "A time horizon is the task length, in the time of a skilled person, at which an agent succeeds half the time. Half of such tasks fail.",
        "The range around the figure is very wide, much of the human time is an estimate, and the test tasks are cleaner than real work.",
        "In the report, the figure doubles in months. Use it for direction, give shorter jobs with checks to the agent, and count your own results.",
      ],
      callout:
        "Next: a task too long for one window, done as a chain of runs with fresh contexts.",
      chapter: "recap",
      id: "recap",
      label: "What to keep",
      scene: scene(
        human("you", { at: [0, 1] }),
        repository("suite", {
          at: [2, 0],
          block: "checklist",
          label: "Test tasks",
        }),
        human("expert", { at: [3, 0], label: "Skilled person" }),
        instructions("figure", { at: [4, 0], label: "Published figure" }),
        queue("jobs", { at: [1, 1], label: "Your jobs", level: 0.6 }),
        agent("agent", { at: [2, 1] }),
        check("check", { at: [3, 1], label: "Check" }),
        repository("done", { at: [4, 1], block: "ledger", label: "Results" }),
        instructions("count", { at: [3, 2], label: "Your own count" }),
        link("timed", "suite", "expert", { label: "how long?" }),
        link("tried", "suite", "agent", { label: "tries each" }),
        link("curve", "expert", "figure", { label: "task length" }),
        link("score", "agent", "figure", { label: "success or fail" }),
        link("give", "you", "jobs", { label: "gives" }),
        link("run", "jobs", "agent", { label: "takes" }),
        link("try", "agent", "check", { label: "returns" }),
        link("pass", "check", "done", { label: "passes" }),
        link("tally", "done", "count", { label: "counted" })
      ),
    },
  ],
  subtitle:
    "What a fifty-percent horizon says, what it leaves out, and why it ages fast",
  title: "Reading time horizons honestly",
  volatility: "fast",
});
