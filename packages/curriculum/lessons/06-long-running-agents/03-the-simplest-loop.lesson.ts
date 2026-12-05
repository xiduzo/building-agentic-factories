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
  script,
} from "@factories/scene/kit";
import { defineLesson } from "../../src/define-lesson.ts";
import { fact } from "../../src/facts.ts";

export default defineLesson({
  difficulty: "intermediate",
  id: "the-simplest-loop",
  minutes: 9,
  module: "06-long-running-agents",
  recall: [
    {
      answer:
        "A check that bad work cannot pass. That is backpressure. Without it, the loop saves bad work as easily as good work, and builds on it.",
      options: [
        "A longer prompt",
        "A check that bad work cannot pass",
        "A second model",
      ],
      question:
        "A loop gives the same prompt to a fresh agent, again and again, through the night. What must each round hold?",
      right: 1,
    },
    {
      answer:
        "The loop does not protect it. A loop moves toward what its checks measure, and nothing more.",
      options: [
        "The loop does not protect it",
        "The loop keeps it low",
        "Cost cannot change",
      ],
      question:
        "A loop runs with strong checks on correct results and no check on cost. What happens to cost?",
      right: 0,
    },
  ],
  reviewedAt: "2026-12-05",
  steps: [
    {
      body: [
        {
          at: "plan",
          text: "The booking site from the last lesson is partly built. Its state is in files: a must-work list with the open items, and a progress note.",
        },
        {
          at: "prompt",
          text: "Each run of the agent does one item and stops. Then you start the next run. The prompt is always the same: read the list and the note, take the most important open item, build it, save, stop.",
        },
      ],
      callout:
        "When each run gets the same prompt, you can start a run without thought.",
      chapter: "setup",
      id: "the-same-prompt",
      label: "You start every run yourself",
      scene: scene(
        human("you", { at: [0, 1], note: "start" }),
        instructions("prompt", {
          at: [1, 0],
          label: "Prompt",
          note: "always the same",
        }),
        contextWindow("input", { at: [2, 0], label: "Context", level: 0.1 }),
        agent("session", { at: [2, 1], label: "Agent" }),
        instructions("plan", {
          at: [2, 2],
          block: "checklist",
          label: "Must-work list, progress note",
        }),
        repository("repo", { at: [4, 1], label: "Repository" }),
        link("byhand", "you", "session", { label: "starts" }),
        link("typed", "prompt", "session", { label: "prompt" }),
        link("read", "input", "session", { label: "reads" }),
        link("writes", "session", "input", { label: "writes" }),
        link("state", "plan", "session", { label: "reads first" }),
        link("write", "session", "repo", { label: "saves" }),
        packet("go", "byhand", { label: "start" })
      ),
    },
    {
      body: [
        {
          at: "you",
          text: "By evening, you started eight runs. Then you go home, and nothing happens until morning.",
        },
        "You saw this before with one tool call: the work stopped until you said continue. This is the same job, one level higher.",
      ],
      callout: "If the work moves only when you press start, you are the loop.",
      chapter: "problem",
      id: "you-are-the-loop-again",
      label: "You are the loop again",
      scene: scene(
        human("you", {
          at: [0, 1],
          highlight: true,
          note: "gone home",
          tone: "red",
        }),
        instructions("prompt", {
          at: [1, 0],
          label: "Prompt",
          note: "always the same",
        }),
        contextWindow("input", { at: [2, 0], label: "Context", level: 0.02 }),
        agent("session", { at: [2, 1], label: "Agent", note: "idle" }),
        instructions("plan", {
          at: [2, 2],
          block: "checklist",
          label: "Must-work list, progress note",
        }),
        repository("repo", { at: [4, 1], label: "Repository" }),
        link("byhand", "you", "session", {
          dashed: true,
          highlight: true,
          label: "starts",
        }),
        link("typed", "prompt", "session", { label: "prompt" }),
        link("read", "input", "session", { label: "reads" }),
        link("writes", "session", "input", { label: "writes" }),
        link("state", "plan", "session", { label: "reads first" }),
        link("write", "session", "repo", { label: "saves" })
      ),
    },
    {
      body: [
        {
          at: "loop",
          text: "Write a script of a few lines. It starts the agent with a fresh context, gives it the prompt, and waits until the agent stops. Then it does that again. It never stops by itself.",
        },
        {
          at: "plan",
          text: "The script knows nothing about the work. All the knowledge is in the prompt, the list and the note.",
        },
        {
          at: "session",
          text: "Each round starts with an empty context and takes one item.",
        },
      ],
      callout:
        "The simplest long-running setup: the same prompt, given to a fresh window, again and again.",
      chapter: "technique",
      id: "a-loop-around-the-agent",
      label: "A loop around the agent",
      predict: {
        answer:
          "A script that runs the agent with that prompt in an endless loop. Each round is a fresh run that reads the list, does one item and stops.",
        options: [
          "A longer prompt that lists all items",
          "A script that starts the agent again and again",
          "A second agent that plans the work",
        ],
        question:
          "You give each run the same prompt. What is the smallest thing that can start the runs for you?",
        right: 1,
      },
      scene: scene(
        human("you", { note: "start once", at: [0, 1] }),
        instructions("prompt", {
          at: [1, 0],
          label: "Prompt",
          note: "always the same",
        }),
        script("loop", {
          at: [1, 1],
          highlight: true,
          label: "Outer loop",
          tone: "green",
        }),
        contextWindow("input", { at: [2, 0], label: "Context", level: 0.1 }),
        agent("session", { at: [2, 1], label: "Agent" }),
        instructions("plan", {
          at: [2, 2],
          block: "checklist",
          label: "Must-work list, progress note",
        }),
        repository("repo", { at: [4, 1], label: "Repository" }),
        link("once", "you", "loop", { label: "once" }),
        link("feed", "prompt", "loop", { label: "prompt" }),
        link("round", "loop", "session", {
          highlight: true,
          label: "new round",
        }),
        link("read", "input", "session", { label: "reads" }),
        link("writes", "session", "input", { label: "writes" }),
        link("state", "plan", "session", { label: "reads first" }),
        link("write", "session", "repo", { label: "saves" }),
        packet("again", "round", { label: "again", tone: "green" })
      ),
    },
    {
      body: [
        {
          at: "repo",
          text: "By morning, the loop ran sixty rounds. The site does not start.",
        },
        {
          at: "session",
          text: "Round twelve saved work with a fault in it. Nothing stopped it. Each later round built on the fault, and some rounds marked their item as working.",
        },
        {
          at: "loop",
          text: "The loop continues with good work and with bad work. It cannot tell the difference.",
        },
      ],
      callout:
        "A loop with nothing that blocks bad work saves bad work as easily as good work.",
      chapter: "problem",
      id: "broken-in-the-morning",
      label: "In the morning, the work is broken",
      lever: {
        goal: {
          found:
            "A fault in round one breaks all sixty rounds, because each later round builds on it. The loop does not stop.",
          reading: 60,
        },
        kind: "choice",
        options: [
          {
            label: "Round one",
            reading: 60,
            scene: {
              put: [
                repository("repo", {
                  at: [4, 1],
                  highlight: true,
                  label: "Repository",
                  note: "all broken",
                  tone: "red",
                }),
                agent("session", {
                  at: [2, 1],
                  label: "Agent",
                  note: "round one",
                }),
              ],
            },
          },
          {
            label: "Round twelve",
            reading: 49,
            scene: {
              put: [
                repository("repo", {
                  at: [4, 1],
                  highlight: true,
                  label: "Repository",
                  note: "most broken",
                  tone: "red",
                }),
                agent("session", {
                  at: [2, 1],
                  label: "Agent",
                  note: "round twelve",
                }),
              ],
            },
          },
          {
            label: "Round thirty",
            reading: 31,
            scene: {
              put: [
                repository("repo", {
                  at: [4, 1],
                  highlight: true,
                  label: "Repository",
                  note: "half broken",
                  tone: "amber",
                }),
                agent("session", {
                  at: [2, 1],
                  label: "Agent",
                  note: "round thirty",
                }),
              ],
            },
          },
          {
            label: "Round sixty",
            reading: 1,
            scene: {
              put: [
                repository("repo", {
                  at: [4, 1],
                  highlight: true,
                  label: "Repository",
                  note: "last round broken",
                  tone: "amber",
                }),
                agent("session", {
                  at: [2, 1],
                  label: "Agent",
                  note: "last round",
                }),
              ],
            },
          },
        ],
        outcome: "Broken rounds saved",
        prompt: "A round saves a fault in",
        task: "The loop runs sixty rounds. Pick the round that saves the fault. Find the fault that breaks the most rounds.",
      },
      predict: {
        answer:
          "It continues. The script knows nothing about the work, so it cannot see a fault. Each later round builds on the fault.",
        options: [
          "It stops at the fault",
          "It repairs the fault in the next round",
          "It continues and builds on the fault",
        ],
        question:
          "The loop runs all night with nobody awake. One round saves work with a fault in it. What does the loop do next?",
        right: 2,
      },
      scene: scene(
        human("you", { at: [0, 1], note: "morning" }),
        instructions("prompt", { at: [1, 0], label: "Prompt" }),
        script("loop", {
          at: [1, 1],
          label: "Outer loop",
          note: "still going",
        }),
        contextWindow("input", { at: [2, 0], label: "Context", level: 0.1 }),
        agent("session", { at: [2, 1], label: "Agent" }),
        instructions("plan", {
          at: [2, 2],
          block: "checklist",
          label: "Must-work list, progress note",
        }),
        repository("repo", {
          at: [4, 1],
          highlight: true,
          label: "Repository",
          note: "does not start",
          tone: "red",
        }),
        link("once", "you", "loop", { label: "once" }),
        link("feed", "prompt", "loop", { label: "prompt" }),
        link("round", "loop", "session", { label: "new round" }),
        link("read", "input", "session", { label: "reads" }),
        link("writes", "session", "input", { label: "writes" }),
        link("state", "plan", "session", { label: "reads first" }),
        link("write", "session", "repo", { highlight: true, label: "saves" }),
        packet("fault", "write", { label: "fault", tone: "red" })
      ),
    },
    {
      body: [
        "You return to the last good save point. Then you put checks in each round: the tests, and a checker that reads the code for mistakes and does not run it.",
        {
          at: "checks",
          text: "A round can save only when each check passes. When a check fails, its output returns to the agent. The agent must repair the work first.",
        },
        "People who run such loops call this backpressure. The checks run in each round.",
      ],
      callout:
        "Backpressure is a check in the round that bad work cannot pass.",
      chapter: "technique",
      id: "checks-that-push-back",
      label: "Checks that block bad work",
      lever: {
        goal: {
          found:
            "Sixty rounds run the checks sixty times. Checks of eight minutes use eight hours of the night. Thus the checks must be fast.",
          reading: 8,
        },
        kind: "dial",
        min: 1,
        outcome: "Hours of checks in sixty rounds",
        prompt: "Minutes for the checks in one round: {{value}}.",
        readings: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
        scenes: [
          {
            from: 1,
            put: [
              check("checks", {
                at: [3, 1],
                highlight: true,
                label: "Checks",
                note: "fast",
                tone: "green",
              }),
            ],
          },
          {
            from: 4,
            put: [
              check("checks", {
                at: [3, 1],
                highlight: true,
                label: "Checks",
                note: "slow",
                tone: "amber",
              }),
              script("loop", {
                at: [1, 1],
                label: "Outer loop",
                note: "half the night",
              }),
            ],
          },
          {
            from: 8,
            put: [
              check("checks", {
                at: [3, 1],
                highlight: true,
                label: "Checks",
                note: "too slow",
                tone: "red",
              }),
              script("loop", {
                at: [1, 1],
                label: "Outer loop",
                note: "whole night",
                tone: "red",
              }),
            ],
          },
        ],
        start: 1,
        task: "The numbers are an example. A night has sixty rounds, and each round runs the checks. Find the check time that uses eight hours.",
      },
      predict: {
        answer:
          "Checks in each round, such as the tests. A round can save only when the checks pass. A failure returns to the agent, and the agent repairs the work.",
        options: [
          "A stricter prompt",
          "Checks in each round before the save",
          "Fewer rounds each night",
        ],
        question:
          "The loop saved a fault and built on it. What can stop bad work before the save, with nobody awake?",
        right: 1,
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        instructions("prompt", { at: [1, 0], label: "Prompt" }),
        script("loop", { at: [1, 1], label: "Outer loop" }),
        contextWindow("input", { at: [2, 0], label: "Context", level: 0.1 }),
        agent("session", { at: [2, 1], label: "Agent" }),
        instructions("plan", {
          at: [2, 2],
          block: "checklist",
          label: "Must-work list, progress note",
        }),
        check("checks", {
          at: [3, 1],
          highlight: true,
          label: "Checks",
          note: "pass or repair",
          tone: "green",
        }),
        repository("repo", { at: [4, 1], label: "Repository" }),
        link("once", "you", "loop", { label: "once" }),
        link("feed", "prompt", "loop", { label: "prompt" }),
        link("round", "loop", "session", { label: "new round" }),
        link("read", "input", "session", { label: "reads" }),
        link("writes", "session", "input", { label: "writes" }),
        link("state", "plan", "session", { label: "reads first" }),
        link("try", "session", "checks", { highlight: true, label: "tries" }),
        link("fail", "checks", "session", { label: "fails" }),
        link("save", "checks", "repo", { dashed: true, label: "if all pass" })
      ),
    },
    {
      body: [
        {
          at: "repo",
          text: "You start the loop again. By morning, sixty more rounds ran, and the site still starts.",
        },
        {
          at: "checks",
          text: "Eleven rounds had a check that failed. Each of them repaired its work in the round, or stopped without a save. The next round started from good work.",
        },
        {
          at: "session",
          text: "Each round also gives the model a short job: one item. A long job is a chain of steps. One wrong step can spoil the whole chain, so the chance of success falls with each step.",
        },
      ],
      callout:
        "With backpressure, a bad round costs one round. Without backpressure, it costs each round after it.",
      chapter: "solution",
      id: "the-second-night",
      label: "The second night",
      lever: {
        goal: {
          found:
            "Each step goes right ninety-nine times in a hundred. Ten steps in a row succeed about nine times in ten. A hundred steps succeed about one time in three. Give the model short jobs, and let the loop repeat them.",
          reading: 90,
        },
        kind: "choice",
        options: [
          {
            label: "Ten steps",
            reading: 90,
            scene: {
              put: [
                agent("session", {
                  at: [2, 1],
                  label: "Agent",
                  note: "short job",
                  tone: "green",
                }),
                packet("good", "save", { label: "most pass", tone: "green" }),
              ],
            },
          },
          {
            label: "Thirty steps",
            reading: 74,
            scene: {
              put: [
                agent("session", {
                  at: [2, 1],
                  label: "Agent",
                  note: "longer job",
                  tone: "amber",
                }),
                packet("stopped", "fail", {
                  label: "some sent back",
                  tone: "red",
                }),
              ],
            },
          },
          {
            label: "A hundred steps",
            reading: 37,
            scene: {
              put: [
                agent("session", {
                  at: [2, 1],
                  label: "Agent",
                  note: "long job",
                  tone: "red",
                }),
                packet("stopped", "fail", {
                  label: "most sent back",
                  tone: "red",
                }),
                packet("good", "save", { label: "few pass", tone: "amber" }),
              ],
            },
          },
          {
            label: "Three hundred steps",
            reading: 5,
            scene: {
              put: [
                agent("session", {
                  at: [2, 1],
                  label: "Agent",
                  note: "very long job",
                  tone: "red",
                }),
                packet("stopped", "fail", {
                  label: "all sent back",
                  tone: "red",
                }),
                repository("repo", {
                  at: [4, 1],
                  label: "Repository",
                  note: "no progress",
                  tone: "amber",
                }),
              ],
              take: ["good"],
            },
          },
        ],
        outcome: "Rounds in a hundred with no step wrong",
        prompt: "One round gives the model a job of",
        task: "The numbers are an example. Each step of the model goes right ninety-nine times in a hundred. Pick each job size. Find the size that succeeds about nine times in ten.",
      },
      scene: scene(
        human("you", { at: [0, 1], note: "morning" }),
        instructions("prompt", { at: [1, 0], label: "Prompt" }),
        script("loop", { at: [1, 1], label: "Outer loop" }),
        contextWindow("input", { at: [2, 0], label: "Context", level: 0.1 }),
        agent("session", { at: [2, 1], label: "Agent" }),
        instructions("plan", {
          at: [2, 2],
          block: "checklist",
          label: "Must-work list, progress note",
        }),
        check("checks", {
          at: [3, 1],
          highlight: true,
          label: "Checks",
          note: "stopped eleven",
          tone: "green",
        }),
        repository("repo", {
          at: [4, 1],
          label: "Repository",
          note: "still starts",
          tone: "green",
        }),
        link("once", "you", "loop", { label: "once" }),
        link("feed", "prompt", "loop", { label: "prompt" }),
        link("round", "loop", "session", { label: "new round" }),
        link("read", "input", "session", { label: "reads" }),
        link("writes", "session", "input", { label: "writes" }),
        link("state", "plan", "session", { label: "reads first" }),
        link("try", "session", "checks", { label: "tries" }),
        link("fail", "checks", "session", { label: "fails" }),
        link("save", "checks", "repo", { label: "if all pass" }),
        packet("stopped", "fail", { label: "sent back", tone: "red" }),
        packet("good", "save", { label: "passes", tone: "green" })
      ),
    },
    {
      body: [
        {
          at: "loop",
          text: "The last items do not come. The loop continues, and the count stays the same.",
        },
        {
          at: "repo",
          text: "Some rounds build a thing that exists already: the agent searched, did not find it, and decided that it was absent. Other rounds save an empty shell.",
        },
        {
          at: "plan",
          text: "Each round also reads the list and the note again from the start. You pay for that each time.",
        },
      ],
      callout:
        "A loop moves toward what its checks measure. What the checks do not measure, the loop does not protect.",
      chapter: "trade-off",
      id: "what-the-checks-do-not-see",
      label: "What the checks do not see",
      lever: {
        goal: {
          found:
            "The checks reward work that passes. An empty shell passes, and a thing built twice passes too. The checks do not measure whether the work adds something.",
          reading: "it passes, but no more items work",
        },
        kind: "choice",
        options: [
          {
            label: "A working item",
            reading: "it passes, and one more item works",
            scene: {
              put: [
                packet("shell", "save", {
                  label: "working item",
                  tone: "green",
                }),
                repository("repo", {
                  at: [4, 1],
                  label: "Repository",
                  note: "one more works",
                  tone: "green",
                }),
              ],
            },
            spot: ["repo"],
          },
          {
            label: "An empty shell",
            reading: "it passes, but no more items work",
            scene: {
              put: [
                packet("shell", "save", { label: "empty shell", tone: "red" }),
                repository("repo", {
                  at: [4, 1],
                  label: "Repository",
                  note: "no new work",
                  tone: "amber",
                }),
              ],
            },
            spot: ["checks"],
          },
          {
            label: "A thing built twice",
            reading: "it passes, but no more items work",
            scene: {
              put: [
                packet("shell", "save", { label: "built twice", tone: "red" }),
                repository("repo", {
                  at: [4, 1],
                  label: "Repository",
                  note: "a double",
                  tone: "amber",
                }),
              ],
            },
            spot: ["checks"],
          },
          {
            label: "Work that breaks a test",
            reading: "it fails, and returns to the agent",
            scene: {
              put: [
                packet("back", "fail", { label: "breaks a test", tone: "red" }),
                link("save", "checks", "repo", {
                  dashed: true,
                  label: "passes",
                }),
                check("checks", {
                  at: [3, 1],
                  highlight: true,
                  label: "Checks",
                  note: "rejects it",
                  tone: "green",
                }),
              ],
              take: ["shell"],
            },
            spot: ["session"],
          },
        ],
        outcome: "At the checks",
        prompt: "The round wants to save",
        task: "Pick each kind of work. Find the work that passes the checks but adds no item that works.",
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        instructions("prompt", { at: [1, 0], label: "Prompt" }),
        script("loop", {
          at: [1, 1],
          label: "Outer loop",
          note: "still going",
        }),
        contextWindow("input", { at: [2, 0], label: "Context", level: 0.1 }),
        agent("session", { at: [2, 1], label: "Agent" }),
        instructions("plan", {
          at: [2, 2],
          block: "checklist",
          label: "Must-work list, progress note",
          note: "read again",
        }),
        check("checks", {
          at: [3, 1],
          highlight: true,
          label: "Checks",
          note: "sees no gap",
          tone: "amber",
        }),
        repository("repo", {
          at: [4, 1],
          label: "Repository",
          note: "shells, doubles",
          tone: "amber",
        }),
        link("once", "you", "loop", { label: "once" }),
        link("feed", "prompt", "loop", { label: "prompt" }),
        link("round", "loop", "session", { label: "new round" }),
        link("read", "input", "session", { label: "reads" }),
        link("writes", "session", "input", { label: "writes" }),
        link("state", "plan", "session", { label: "reads first" }),
        link("try", "session", "checks", { label: "tries" }),
        link("fail", "checks", "session", { label: "fails" }),
        link("save", "checks", "repo", { highlight: true, label: "passes" }),
        packet("shell", "save", { label: "empty shell", tone: "red" })
      ),
    },
    {
      body: [
        {
          at: "repo",
          text: "The person who made this loop known is plain about its limits. He does not point it at an existing product. He uses it to start new products. He expects it to bring a new project most of the way, not to the end.",
        },
        {
          at: "you",
          text: "He also says that it needs a skilled person. This person watches the rounds, and changes the prompt each time the loop fails in the same way.",
        },
        "The evidence is stories from people who ran the loop. We found no measured study of how frequently such a loop succeeds.",
      ],
      callout:
        "Use the simple loop on new work, with strong checks and a person who watches. Its author keeps it away from existing products.",
      chapter: "trade-off",
      id: "where-not-to-use-it",
      label: "Where its author does not use it",
      scene: scene(
        human("you", {
          at: [0, 1],
          highlight: true,
          note: "watches, tunes",
        }),
        instructions("prompt", {
          at: [1, 0],
          highlight: true,
          label: "Prompt",
          note: "changed",
        }),
        script("loop", { at: [1, 1], label: "Outer loop" }),
        contextWindow("input", { at: [2, 0], label: "Context", level: 0.1 }),
        agent("session", { at: [2, 1], label: "Agent" }),
        instructions("plan", {
          at: [2, 2],
          block: "checklist",
          label: "Must-work list, progress note",
        }),
        check("checks", { at: [3, 1], label: "Checks" }),
        repository("repo", {
          at: [4, 1],
          label: "Repository",
          note: "new work only",
        }),
        link("once", "you", "loop", { label: "once" }),
        link("tune", "you", "prompt", { highlight: true, label: "tunes" }),
        link("feed", "prompt", "loop", { label: "prompt" }),
        link("round", "loop", "session", { label: "new round" }),
        link("read", "input", "session", { label: "reads" }),
        link("writes", "session", "input", { label: "writes" }),
        link("state", "plan", "session", { label: "reads first" }),
        link("try", "session", "checks", { label: "tries" }),
        link("fail", "checks", "session", { label: "fails" }),
        link("save", "checks", "repo", { label: "if all pass" })
      ),
    },
    {
      body: [
        {
          at: "loop",
          text: `Most people meet this loop in an everyday form: a scheduled job. A report every Monday, or a month-end checklist, is the same loop with a clock in place of the script. One widely used assistant runs each scheduled task ${fact("m06.schedule-own-session")}.`,
        },
        {
          at: "plan",
          text: "So each run starts with an empty context. It knows the last run only from files: the checklist, the note of the last run, and the reports that exist.",
        },
        {
          at: "inputs",
          text: "Nobody watches the run, and the checks of a report are weaker than tests. A run can start twice. It can stop halfway. It can read an export that nobody updated.",
        },
      ],
      callout:
        "A schedule is the same loop with a clock. Each run needs a fixed name, a mark that it finished, and a check on the date of its inputs.",
      chapter: "insight",
      id: "a-loop-with-a-clock",
      label: "The everyday loop: a schedule",
      lever: {
        goal: {
          found:
            "A run that stops halfway leaves a report that looks complete. Thus the run writes a mark that it finished as its last action, and the next step reads that mark first.",
          reading: "a half report that looks complete",
        },
        kind: "choice",
        options: [
          {
            label: "Finishes, checks pass",
            reading: "a report that you can send",
            scene: {
              put: [
                packet("report", "save", {
                  label: "full report",
                  tone: "green",
                }),
                repository("repo", {
                  at: [4, 1],
                  label: "Reports",
                  note: "ready to send",
                  tone: "green",
                }),
              ],
            },
            spot: ["repo"],
          },
          {
            label: "Runs twice",
            reading: "two reports, and two mails",
            scene: {
              put: [
                packet("monday", "round", {
                  label: "Monday twice",
                  tone: "red",
                }),
                repository("repo", {
                  at: [4, 1],
                  label: "Reports",
                  note: "two reports",
                  tone: "red",
                }),
              ],
            },
            spot: ["loop"],
          },
          {
            label: "Stops halfway",
            reading: "a half report that looks complete",
            scene: {
              put: [
                agent("session", {
                  at: [2, 1],
                  label: "Agent",
                  note: "stopped halfway",
                  tone: "red",
                }),
                packet("report", "save", { label: "half report", tone: "red" }),
                repository("repo", {
                  at: [4, 1],
                  label: "Reports",
                  note: "looks complete",
                  tone: "amber",
                }),
              ],
            },
            spot: ["session"],
          },
          {
            label: "Reads an old export",
            reading: "a full report with old numbers",
            scene: {
              put: [
                packet("old", "data", { label: "old numbers", tone: "red" }),
                repository("inputs", {
                  at: [3, 0],
                  highlight: true,
                  label: "Sales export",
                  note: "last week",
                  tone: "red",
                }),
                repository("repo", {
                  at: [4, 1],
                  label: "Reports",
                  note: "old numbers",
                  tone: "red",
                }),
              ],
            },
            spot: ["inputs"],
          },
        ],
        outcome: "On Monday morning you find",
        prompt: "The Monday run",
        start: 0,
        task: "Pick each thing that can happen to a run. Find the run whose result looks complete, but is not.",
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        instructions("prompt", {
          at: [1, 0],
          label: "Prompt",
          note: "same each week",
        }),
        script("loop", {
          at: [1, 1],
          highlight: true,
          label: "Schedule",
          note: "every Monday",
          tone: "green",
        }),
        contextWindow("input", { at: [2, 0], label: "Context", level: 0.1 }),
        agent("session", { at: [2, 1], label: "Agent" }),
        instructions("plan", {
          at: [2, 2],
          block: "checklist",
          label: "Checklist, run note",
        }),
        repository("inputs", {
          at: [3, 0],
          highlight: true,
          label: "Sales export",
          note: "how old?",
          tone: "amber",
        }),
        check("checks", { at: [3, 1], label: "Checks" }),
        repository("repo", { at: [4, 1], label: "Reports" }),
        link("once", "you", "loop", { label: "once" }),
        link("feed", "prompt", "loop", { label: "prompt" }),
        link("round", "loop", "session", { highlight: true, label: "new run" }),
        link("read", "input", "session", { label: "reads" }),
        link("writes", "session", "input", { label: "writes" }),
        link("state", "plan", "session", { label: "reads first" }),
        link("data", "inputs", "session", { label: "reads" }),
        link("try", "session", "checks", { label: "tries" }),
        link("fail", "checks", "session", { label: "fails" }),
        link("save", "checks", "repo", { label: "if all pass" }),
        packet("monday", "round", { label: "Monday", tone: "green" })
      ),
    },
    {
      body: [
        "A small outer loop gives the same prompt to a fresh agent again and again. Each round does one item from the list.",
        "Without checks in the round, you find broken work in the morning. Checks that reject bad work before the save are backpressure. The loop follows its checks and nothing else.",
        "A scheduled job is the same loop with a clock, and each run starts with a fresh context. Guard against a run that starts twice, a run that stops halfway, and old inputs.",
      ],
      callout:
        "Next: the list itself. A long list in a text file becomes stale, and a task graph can answer what is ready now.",
      chapter: "recap",
      id: "recap",
      label: "What to keep",
      scene: scene(
        human("you", { at: [0, 1] }),
        instructions("prompt", { at: [1, 0], label: "Prompt" }),
        script("loop", { at: [1, 1], label: "Outer loop" }),
        contextWindow("input", { at: [2, 0], label: "Context", level: 0.1 }),
        agent("session", { at: [2, 1], label: "Agent" }),
        instructions("plan", {
          at: [2, 2],
          block: "checklist",
          label: "Must-work list, progress note",
        }),
        check("checks", { at: [3, 1], label: "Checks" }),
        repository("repo", { at: [4, 1], label: "Repository" }),
        link("once", "you", "loop", { label: "once" }),
        link("feed", "prompt", "loop", { label: "prompt" }),
        link("round", "loop", "session", { label: "new round" }),
        link("read", "input", "session", { label: "reads" }),
        link("writes", "session", "input", { label: "writes" }),
        link("state", "plan", "session", { label: "reads first" }),
        link("try", "session", "checks", { label: "tries" }),
        link("fail", "checks", "session", { label: "fails" }),
        link("save", "checks", "repo", { label: "if all pass" })
      ),
    },
  ],
  subtitle:
    "A few lines that restart the agent all night, and the checks that keep it honest",
  title: "The simplest loop that keeps going",
  volatility: "evergreen",
});
