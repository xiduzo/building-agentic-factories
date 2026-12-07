import { scene } from "@factories/scene/build";
import {
  agent,
  guardrail,
  human,
  instructions,
  judge,
  link,
  packet,
  queue,
  repository,
} from "@factories/scene/kit";
import { defineLesson } from "../../src/define-lesson.ts";
import { fact } from "../../src/facts.ts";

export default defineLesson({
  difficulty: "advanced",
  id: "evals-for-your-factory",
  minutes: 10,
  module: "09-trust-at-volume",
  recall: [
    {
      answer:
        "Run your own set. You never run a model alone: the harness, the settings and the tasks are part of each score. The public score is a hint.",
      options: [
        "Run your own tasks against your own baseline",
        "Run the new model on a few tasks by hand",
        "Check that a second public benchmark agrees",
      ],
      partly: [
        {
          at: 1,
          why: "A few tasks by hand show the plain problems. But without a fixed set and a baseline, you cannot compare the two models.",
        },
      ],
      question:
        "A new model has a higher public score than your current model. What do you do before you change?",
      right: 0,
      wrong: [
        {
          at: 2,
          why: "A second public score also measures a setup and tasks that are not yours. It is a second hint.",
        },
      ],
    },
    {
      answer:
        "Something under the factory changed, such as the model version or a default setting. Run your set after each change under the factory, also a change that you did not make.",
      options: [
        "Random variation between runs of the model",
        "A context that fills up in long sessions",
        "A change under the factory, such as a new model",
      ],
      question:
        "Nobody changed your prompts or your code, and the work is of the same type. Quality drops and stays low for weeks. What is the probable cause?",
      right: 2,
      wrong: [
        {
          at: 0,
          why: "Random variation moves a score up and down between runs. It does not keep quality low for weeks.",
        },
        {
          at: 1,
          why: "Long sessions filled the context before the drop too. This does not explain a change in time.",
        },
      ],
    },
  ],
  reviewedAt: "2026-12-05",
  steps: [
    {
      body: [
        "A new model becomes available. You want to know if your factory becomes better when you change to it.",
        {
          at: "board",
          text: "You look at a public benchmark. A benchmark is a fixed set of tasks that many models tried, with a score for each model. The new model scores higher than your model. So you plan to change.",
        },
      ],
      callout:
        "A benchmark is a public set of tasks. Its score is a claim about those tasks.",
      chapter: "setup",
      id: "a-higher-public-score",
      label: "A higher public score",
      scene: scene(
        human("you", { at: [0, 1] }),
        repository("board", {
          at: [1, 0],
          block: "table",
          highlight: true,
          label: "Public scores",
          note: "new model wins",
        }),
        agent("factory", { at: [2, 1], label: "Your factory" }),
        repository("record", {
          at: [2, 2],
          block: "ledger",
          label: "Transcripts",
        }),
        link("published", "board", "you", { label: "scores" }),
        link("change", "you", "factory", { dashed: true, label: "switch?" }),
        link("log", "factory", "record", { label: "writes" })
      ),
    },
    {
      body: [
        {
          at: "board",
          text: `One model maker examined problems of a known coding benchmark that models failed again and again. In ${fact("m09.flawed-benchmark-tests")} of them, the tests or the descriptions had flaws. Many tests rejected correct work. Models could also repeat reference answers from their training.`,
        },
        `The maker no longer reported that score, and recommended a newer benchmark. Months later it judged ${fact("m09.broken-benchmark-tasks")} of the newer tasks broken, and it withdrew its recommendation.`,
      ],
      callout:
        "A public score can be wrong in two ways: the tasks are faulty, or the model saw the answers in its training.",
      chapter: "problem",
      id: "public-scores-did-not-hold",
      label: "The public scores did not hold",
      predict: {
        answer:
          "Flaws in the tests or the descriptions. Many tests rejected correct work. A failure that repeats can point at the benchmark, not at the model.",
        options: [
          "A harness that stops the model too early",
          "Tests and descriptions with flaws",
          "Tasks that are too hard for each model",
        ],
        question:
          "Models fail the same problems of a known coding benchmark again and again. One model maker examines those problems. What does it find in many of them?",
        right: 1,
        wrong: [
          {
            at: 0,
            why: "A harness can lower a score. But here the maker found the flaws in the benchmark itself.",
          },
          {
            at: 2,
            why: "The maker found correct work that the tests rejected. So the failures did not show that the tasks were too hard.",
          },
        ],
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        repository("board", {
          at: [1, 0],
          block: "table",
          highlight: true,
          label: "Public scores",
          note: "faulty tasks",
          tone: "red",
        }),
        agent("factory", { at: [2, 1], label: "Your factory" }),
        repository("record", {
          at: [2, 2],
          block: "ledger",
          label: "Transcripts",
        }),
        link("published", "board", "you", {
          dashed: true,
          highlight: true,
          label: "scores",
        }),
        link("change", "you", "factory", { dashed: true, label: "switch?" }),
        link("log", "factory", "record", { label: "writes" })
      ),
    },
    {
      body: [
        {
          at: "board",
          text: "A sound benchmark still measures a whole setup: the model, the harness, the settings and the machines. The score belongs to all of them together, and to the tasks.",
        },
        `One lab ran one model in one harness on one set of tasks. It changed only the memory and processing power for each task. The score moved ${fact("m04.infra-gap")}. The lab says: doubt a lead smaller than ${fact("m04.leaderboard-doubt")} unless the setups are equal.`,
        {
          at: "factory",
          text: "Your factory is your model, your harness, your instruction files, your skills and your work. No public score measured that setup.",
        },
      ],
      callout:
        "You never run a model alone. The harness, the settings, the machines and the tasks are part of each score.",
      chapter: "insight",
      id: "their-tasks-not-yours",
      label: "A score belongs to a whole setup",
      lever: {
        goal: {
          found:
            "A score is about your factory only when the model, the harness, the machines and the tasks are yours. So measure the full factory, on your own work.",
          reading: "your factory",
        },
        kind: "switches",
        otherwise: "a different setup",
        outcome: "The score is about",
        prompt: "The same as in your factory",
        rules: [
          {
            on: [0, 1, 2, 3],
            reading: "your factory",
            scene: {
              put: [
                repository("board", {
                  at: [1, 0],
                  block: "table",
                  highlight: true,
                  label: "Public scores",
                  note: "your setup",
                  tone: "green",
                }),
                link("published", "board", "you", {
                  highlight: true,
                  label: "scores",
                }),
              ],
            },
          },
          {
            reading: "a different setup",
            scene: {
              put: [
                repository("board", {
                  at: [1, 0],
                  block: "table",
                  highlight: true,
                  label: "Public scores",
                  note: "other setups",
                  tone: "red",
                }),
              ],
            },
          },
        ],
        switches: [
          { label: "The model", on: true },
          { label: "The harness", on: false },
          { label: "The machines", on: false },
          { label: "The tasks", on: false },
        ],
        task: "A score comes from a model, a harness, machines and tasks. Set which of them are yours. Find when the score is about your factory.",
      },
      predict: {
        answer: `It moved ${fact("m04.infra-gap")}. That is more than many leads on a public table. Tasks failed because a machine had no memory left. The model did not fail.`,
        options: [
          "It stays the same: the model did not change",
          "It moves, but less than a lead on a public table",
          "It moves more than many leads on a public table",
        ],
        question:
          "A lab runs one model in one harness on one set of tasks. It changes only the memory and processing power of the machines. What does the score do?",
        right: 2,
        wrong: [
          {
            at: 0,
            why: "The score belongs to the whole setup. A task fails when its machine has no memory left, and the model did not change.",
          },
          {
            at: 1,
            why: "The score moved more than that. Thus a small lead on a public table can come from the machines.",
          },
        ],
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        repository("board", {
          at: [1, 0],
          block: "table",
          label: "Public scores",
          note: "other setups",
        }),
        agent("factory", {
          at: [2, 1],
          highlight: true,
          label: "Your factory",
          note: "your whole setup",
        }),
        repository("record", {
          at: [2, 2],
          block: "ledger",
          label: "Transcripts",
        }),
        link("published", "board", "you", { dashed: true, label: "scores" }),
        link("change", "you", "factory", { dashed: true, label: "switch?" }),
        link("log", "factory", "record", { label: "writes" })
      ),
    },
    {
      body: [
        {
          at: "tasks",
          text: "You know the basics from the lesson on reading runs. You need a small set of your own tasks and a baseline before each change. Read the transcripts before you count.",
        },
        {
          at: "grader",
          text: "Your factory needs that set too. Run it on the old model to get the baseline. Then run it on the new model, in your own harness, on your own machines.",
        },
        "Grade each outcome with a check where code can test it. Here the grader is a judge: a model that scores outcomes that code cannot test. A judge can be wrong, so read a sample.",
      ],
      callout:
        "Measure the switch with your own set, against your own baseline. The public score is a hint.",
      chapter: "technique",
      id: "tasks-from-your-failures",
      label: "Your own set, your own baseline",
      scene: scene(
        human("you", { at: [0, 1] }),
        repository("board", {
          at: [1, 0],
          block: "table",
          label: "Public scores",
        }),
        queue("tasks", {
          at: [1, 1],
          highlight: true,
          label: "Your tasks",
          level: 0.4,
          note: "baseline",
          tone: "green",
        }),
        agent("factory", {
          note: "the baseline",
          at: [2, 1],
          label: "Your factory",
        }),
        judge("grader", { at: [3, 1], highlight: true, label: "Grader" }),
        repository("record", {
          at: [2, 2],
          block: "ledger",
          label: "Transcripts",
        }),
        link("published", "board", "you", { dashed: true, label: "scores" }),
        link("give", "tasks", "factory", { label: "task" }),
        link("result", "factory", "grader", { label: "outcome" }),
        link("log", "factory", "record", { label: "writes" }),
        link("read", "record", "you", { label: "read" }),
        link("score", "grader", "you", { label: "score" }),
        packet("task", "give", { label: "task" })
      ),
    },
    {
      body: [
        {
          at: "tasks",
          text: `One support team built its first own set. A model played the customer in each task. The first score was ${fact("m09.too-good-first-score")}. The model played a polite, patient customer, and real customers are frequently impatient.`,
        },
        "The team then trained the simulated customer on real messages, and the set became useful. A very high first score can point to a weak test, not to a good agent.",
        {
          at: "grader",
          text: "A grader can also be too narrow. Some checks fix one path to the answer, such as one exact tool call. A stronger model can take a different, valid path and fail. Grade the outcome, and keep fixed-path checks for regressions.",
        },
      ],
      callout:
        "Test the test. A very high first score, or a stronger model that scores lower, can point at the set and not at the agent.",
      chapter: "insight",
      id: "test-the-test",
      label: "Test the test",
      predict: {
        answer:
          "It drops. The set becomes harder and more like real work. A lower score from a truer test is the useful result.",
        options: [
          "It rises: short messages are easier to answer",
          "It stays the same: the agent did not change",
          "It drops: the set is now harder and truer",
        ],
        question:
          "A model plays a polite customer in your set. You make it more like real customers: short and impatient. What does the score of your agent do?",
        right: 2,
        wrong: [
          {
            at: 0,
            why: "An impatient customer gives less detail and less time. That makes the task harder for the agent.",
          },
          {
            at: 1,
            why: "The agent did not change, but the test did. A score belongs to the agent and the test together.",
          },
        ],
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        repository("board", {
          at: [1, 0],
          block: "table",
          label: "Public scores",
        }),
        queue("tasks", {
          at: [1, 1],
          highlight: true,
          label: "Your tasks",
          level: 0.4,
          note: "too polite?",
          tone: "amber",
        }),
        agent("factory", { at: [2, 1], label: "Your factory" }),
        judge("grader", {
          at: [3, 1],
          highlight: true,
          label: "Grader",
          note: "outcome, not path",
        }),
        repository("record", {
          at: [2, 2],
          block: "ledger",
          label: "Transcripts",
        }),
        link("published", "board", "you", { dashed: true, label: "scores" }),
        link("give", "tasks", "factory", { highlight: true, label: "task" }),
        link("result", "factory", "grader", { label: "outcome" }),
        link("log", "factory", "record", { label: "writes" }),
        link("read", "record", "you", { label: "read" }),
        link("score", "grader", "you", { label: "score" }),
        packet("task", "give", { label: "a real customer" })
      ),
    },
    {
      body: [
        {
          at: "factory",
          text: "A ticket passes three agent steps in a row: plan, build and review. A month-end close line is the same: match the invoices, draft the accruals, write the report. Each step must succeed.",
        },
        {
          at: "grader",
          text: "Suppose that each step passes its own eval three times in four, and that the steps fail independently. Then the shares multiply.",
        },
        "So measure the whole chain against each step. The chain score tells you if the factory works. The step scores tell you where it fails.",
      ],
      callout:
        "The shares of success multiply across steps in a row, so the total drops. Measure the full chain and also each step.",
      chapter: "insight",
      id: "in-a-row-multiplies-down",
      label: "Steps in a row multiply the shares",
      lever: {
        goal: {
          found:
            "Three in four, three times in a row, gives about four in ten. More than half of the work fails somewhere in the line when nobody helps.",
          reading: 42,
        },
        kind: "dial",
        min: 1,
        outcome: "Work that passes each step",
        prompt: "The work passes {{value}} agent steps in a row.",
        readings: [75, 56, 42, 32, 24],
        scenes: [
          {
            from: 1,
            put: [
              agent("factory", {
                at: [2, 1],
                highlight: true,
                label: "Your factory",
                note: "one step",
              }),
              packet("few", "result", { label: "three in four" }),
            ],
          },
          {
            from: 2,
            put: [
              agent("factory", {
                at: [2, 1],
                highlight: true,
                label: "Your factory",
                note: "two steps in a row",
                tone: "amber",
              }),
              packet("few", "result", { label: "over half", tone: "amber" }),
            ],
          },
          {
            from: 3,
            put: [
              agent("factory", {
                at: [2, 1],
                highlight: true,
                label: "Your factory",
                note: "three steps in a row",
                tone: "red",
              }),
              packet("few", "result", { label: "four in ten", tone: "red" }),
            ],
          },
          {
            from: 4,
            put: [
              agent("factory", {
                at: [2, 1],
                highlight: true,
                label: "Your factory",
                note: "four steps in a row",
                tone: "red",
              }),
              packet("few", "result", { label: "a third", tone: "red" }),
            ],
          },
          {
            from: 5,
            put: [
              agent("factory", {
                at: [2, 1],
                highlight: true,
                label: "Your factory",
                note: "five steps in a row",
                tone: "red",
              }),
              packet("few", "result", { label: "a quarter", tone: "red" }),
            ],
          },
        ],
        start: 1,
        task: "The numbers are an example: each step passes its own eval three times in four, independently. Find how much work passes your line of three steps. Then try a longer line.",
        unit: "of a hundred",
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        repository("board", {
          at: [1, 0],
          block: "table",
          label: "Public scores",
        }),
        queue("tasks", { at: [1, 1], label: "Your tasks", level: 0.4 }),
        agent("factory", {
          at: [2, 1],
          highlight: true,
          label: "Your factory",
          note: "three steps in a row",
          tone: "red",
        }),
        judge("grader", { at: [3, 1], label: "Grader" }),
        repository("record", {
          at: [2, 2],
          block: "ledger",
          label: "Transcripts",
        }),
        link("published", "board", "you", { dashed: true, label: "scores" }),
        link("give", "tasks", "factory", { label: "task" }),
        link("result", "factory", "grader", {
          highlight: true,
          label: "outcome",
        }),
        link("log", "factory", "record", { label: "writes" }),
        link("read", "record", "you", { label: "read" }),
        link("score", "grader", "you", { label: "score" }),
        packet("few", "result", { label: "four in ten", tone: "red" })
      ),
    },
    {
      body: [
        {
          at: "update",
          text: "You switched, and your factory runs well for months. Then something under it changes: a new model version, a changed default setting or a shorter system prompt. Nobody changed your tasks.",
        },
        `One model maker made ${fact("m09.drift-changes")} to its harness and its system prompt. Users reported weaker work for ${fact("m09.drift-span")} before the maker found and repaired all the causes.`,
        `At first, its own evals did not show the problem. A broader set of evals later showed a drop of ${fact("m09.drift-eval-drop")} on one eval, for one change. Each change reached different users, so together they looked like one broad drop.`,
      ],
      callout:
        "Quality can drift when nobody touched your work. Run your set after each change under the factory, also a change that you did not make.",
      chapter: "problem",
      id: "drift-after-a-change",
      label: "Drift after a change",
      predict: {
        answer:
          "Users who reported weaker work. The evals of the maker did not show the problem at first. So the reports from real use count as data.",
        options: [
          "The evals that the maker ran on each change",
          "Reports from users of weaker work",
          "A drop in the public benchmark scores",
        ],
        question:
          "A model maker made several small changes to its harness and its prompt. Quality dropped. In that case, what showed the problem first?",
        right: 1,
        wrong: [
          {
            at: 0,
            why: "In this case, the evals of the maker did not show the problem at first. Only a broader set of evals showed a drop later.",
          },
          {
            at: 2,
            why: "A public benchmark score does not follow each small change to a harness. Here the users saw the drop first.",
          },
        ],
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        repository("board", {
          at: [1, 0],
          block: "table",
          label: "Public scores",
        }),
        instructions("update", {
          at: [2, 0],
          highlight: true,
          label: "A change",
          note: "model, setting, prompt",
          tone: "red",
        }),
        queue("tasks", { at: [1, 1], label: "Your tasks", level: 0.4 }),
        agent("factory", {
          at: [2, 1],
          highlight: true,
          label: "Your factory",
          note: "drifts",
          tone: "red",
        }),
        judge("grader", { at: [3, 1], label: "Grader" }),
        repository("record", {
          at: [2, 2],
          block: "ledger",
          label: "Transcripts",
        }),
        link("published", "board", "you", { dashed: true, label: "scores" }),
        link("under", "update", "factory", {
          highlight: true,
          label: "changes",
        }),
        link("give", "tasks", "factory", { label: "task" }),
        link("result", "factory", "grader", { label: "outcome" }),
        link("log", "factory", "record", { label: "writes" }),
        link("read", "record", "you", { label: "read" }),
        link("score", "grader", "you", { label: "score" })
      ),
    },
    {
      body: [
        {
          at: "users",
          text: "Collect the failures from real use: complaints, work that a person returned, corrections that a reviewer made. Each one becomes a new task in your set, with its right outcome.",
        },
        {
          at: "tasks",
          text: "In a finance line, each accrual that the controller corrects becomes a task. In a campaign line, each mail that a brand reviewer rejects becomes a task. Tasks that always pass stay as a regression check.",
        },
        "Do not tune the factory to the set only. Then you repeat the mistake of the public benchmarks in your own factory.",
      ],
      callout:
        "Real use finds what your set missed. Add each failure to the set.",
      chapter: "technique",
      id: "failures-feed-the-set",
      label: "Failures from real use feed the set",
      lever: {
        goal: {
          found:
            "Failures from real use are your type of work, and the factory got them wrong. No public set and no agent-made task gives you that.",
          reading: "tasks that the factory got wrong",
        },
        kind: "choice",
        options: [
          {
            label: "A public benchmark",
            reading: "tasks of other people",
            scene: {
              put: [
                link("published", "board", "you", {
                  highlight: true,
                  label: "scores",
                }),
                link("back", "users", "tasks", {
                  dashed: true,
                  label: "failures",
                }),
                packet("fail", "published", {
                  label: "their tasks",
                  tone: "red",
                }),
                queue("tasks", {
                  at: [1, 1],
                  highlight: true,
                  label: "Your tasks",
                  level: 0.6,
                  note: "not your work",
                  tone: "amber",
                }),
              ],
            },
            spot: ["board"],
          },
          {
            label: "Tasks the agent writes",
            reading: "tasks that the agent can already do",
            scene: {
              put: [
                link("back", "users", "tasks", {
                  dashed: true,
                  label: "failures",
                }),
                packet("fail", "give", { label: "easy task", tone: "red" }),
                queue("tasks", {
                  at: [1, 1],
                  highlight: true,
                  label: "Your tasks",
                  level: 0.6,
                  note: "already passes",
                  tone: "amber",
                }),
              ],
            },
            spot: ["factory"],
          },
          {
            label: "Failures from real use",
            reading: "tasks that the factory got wrong",
            scene: {
              put: [
                queue("tasks", {
                  at: [1, 1],
                  highlight: true,
                  label: "Your tasks",
                  level: 0.8,
                  note: "your gaps",
                  tone: "green",
                }),
              ],
            },
            spot: ["users"],
          },
        ],
        outcome: "The new tasks are",
        prompt: "Your set grows from",
        task: "Pick each source. Find the source that adds the tasks your factory gets wrong.",
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        repository("board", {
          at: [1, 0],
          block: "table",
          label: "Public scores",
        }),
        queue("tasks", {
          at: [1, 1],
          highlight: true,
          label: "Your tasks",
          level: 0.6,
          note: "grows",
          tone: "green",
        }),
        agent("factory", { at: [2, 1], label: "Your factory" }),
        human("users", {
          at: [1, 2],
          block: "team",
          highlight: true,
          label: "Real use",
          note: "returns work",
        }),
        judge("grader", { at: [3, 1], label: "Grader" }),
        repository("record", {
          at: [2, 2],
          block: "ledger",
          label: "Transcripts",
        }),
        link("published", "board", "you", { dashed: true, label: "scores" }),
        link("give", "tasks", "factory", { label: "task" }),
        link("serve", "factory", "users", { label: "work" }),
        link("back", "users", "tasks", {
          highlight: true,
          label: "failures",
        }),
        link("result", "factory", "grader", { label: "outcome" }),
        link("log", "factory", "record", { label: "writes" }),
        link("read", "record", "you", { label: "read" }),
        link("score", "grader", "you", { label: "score" }),
        packet("fail", "back", { label: "new task", tone: "green" })
      ),
    },
    {
      body: [
        {
          at: "rollout",
          text: "Before a change to a prompt, a skill or a model goes live, run your set against the baseline. Then the line gives the change only a small share of the live work, such as a tenth of the mails.",
        },
        {
          at: "users",
          text: "Watch the failures from real use for some days. Widen the share only when the numbers hold. Keep the old version ready, so that you can restore it.",
        },
        `After its case, that model maker announced ${fact("m09.rollout-practice")}.`,
      ],
      callout:
        "A change reaches all the work only after it passed your set and a small share of real work.",
      chapter: "solution",
      id: "a-gradual-rollout",
      label: "A gradual rollout",
      lever: {
        goal: {
          found:
            "Your set catches what it knows. The small share catches what it does not know. The old version limits the harm of what both missed.",
          reading:
            "a fault reaches little work, and you restore the old version",
        },
        kind: "switches",
        otherwise: "a fault reaches all the work, with no way back",
        outcome: "A change with a hidden fault",
        prompt: "Before a change goes live",
        rules: [
          {
            on: [1, 2],
            reading:
              "a fault reaches little work, and you restore the old version",
            scene: {
              put: [
                human("users", {
                  at: [1, 2],
                  block: "team",
                  highlight: true,
                  label: "Real use",
                  note: "little harm",
                  tone: "green",
                }),
              ],
            },
          },
          {
            on: [1],
            reading: "a fault reaches little work, but stays a while",
            scene: {
              put: [
                human("users", {
                  at: [1, 2],
                  block: "team",
                  highlight: true,
                  label: "Real use",
                  note: "some hit",
                  tone: "amber",
                }),
              ],
            },
          },
          {
            on: [2],
            reading:
              "a fault reaches all the work, but you restore the old version",
            scene: {
              put: [
                guardrail("rollout", {
                  at: [2, 0],
                  label: "Staged rollout",
                  note: "all at once",
                  tone: "red",
                }),
                packet("share", "under", { label: "fault", tone: "red" }),
                human("users", {
                  at: [1, 2],
                  block: "team",
                  highlight: true,
                  label: "Real use",
                  note: "hit, then back",
                  tone: "amber",
                }),
              ],
            },
          },
          {
            reading: "a fault reaches all the work, with no way back",
            scene: {
              put: [
                guardrail("rollout", {
                  at: [2, 0],
                  label: "Staged rollout",
                  note: "all at once",
                  tone: "red",
                }),
                packet("share", "under", { label: "fault", tone: "red" }),
                human("users", {
                  at: [1, 2],
                  block: "team",
                  highlight: true,
                  label: "Real use",
                  note: "all hit",
                  tone: "red",
                }),
              ],
            },
          },
        ],
        switches: [
          {
            label: "Run your set",
            on: true,
            scene: {
              put: [
                queue("tasks", {
                  at: [1, 1],
                  highlight: true,
                  label: "Your tasks",
                  level: 0.6,
                  note: "run first",
                  tone: "green",
                }),
              ],
            },
          },
          { label: "A small share first", on: false },
          {
            label: "Old version ready",
            on: false,
            scene: {
              put: [
                repository("old", {
                  at: [3, 0],
                  label: "Old version",
                  note: "ready",
                  tone: "green",
                }),
                link("fallback", "old", "factory", { label: "restore" }),
              ],
            },
          },
        ],
        task: "The change has a fault that your set does not test. Set the three habits on and off. Find the setting that limits the harm most.",
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        instructions("update", {
          at: [1, 0],
          label: "A change",
          note: "prompt or model",
        }),
        guardrail("rollout", {
          at: [2, 0],
          highlight: true,
          label: "Staged rollout",
          note: "a tenth first",
          tone: "green",
        }),
        queue("tasks", { at: [1, 1], label: "Your tasks", level: 0.6 }),
        agent("factory", { at: [2, 1], label: "Your factory" }),
        human("users", {
          at: [1, 2],
          block: "team",
          label: "Real use",
          note: "watched",
        }),
        judge("grader", { at: [3, 1], label: "Grader" }),
        repository("record", {
          at: [2, 2],
          block: "ledger",
          label: "Transcripts",
        }),
        link("propose", "update", "rollout", { label: "change" }),
        link("under", "rollout", "factory", {
          highlight: true,
          label: "a share",
        }),
        link("give", "tasks", "factory", { label: "task" }),
        link("serve", "factory", "users", { label: "work" }),
        link("back", "users", "tasks", { label: "failures" }),
        link("result", "factory", "grader", { label: "outcome" }),
        link("log", "factory", "record", { label: "writes" }),
        link("read", "record", "you", { label: "read" }),
        link("score", "grader", "you", { label: "score" }),
        packet("share", "under", { label: "a tenth", tone: "green" })
      ),
    },
    {
      body: [
        "A score belongs to a whole setup: the model, the harness, the settings, the machines and the tasks. Use a public score as a hint, and measure your factory with your own set.",
        "Measure the whole chain and each step. Run the set after each change under the factory, also a change that you did not make.",
        "Add failures from real use to the set. Give each change a small share of live work first, and keep a way back.",
      ],
      callout:
        "Next: credentials and blast radius. An agent finds a key that nobody intended to give it.",
      chapter: "recap",
      id: "recap",
      label: "What to keep",
      scene: scene(
        human("you", { at: [0, 1] }),
        instructions("update", { at: [1, 0], label: "A change" }),
        guardrail("rollout", { at: [2, 0], label: "Staged rollout" }),
        queue("tasks", { at: [1, 1], label: "Your tasks", level: 0.6 }),
        agent("factory", { at: [2, 1], label: "Your factory" }),
        human("users", { at: [1, 2], block: "team", label: "Real use" }),
        judge("grader", { at: [3, 1], label: "Grader" }),
        repository("record", {
          at: [2, 2],
          block: "ledger",
          label: "Transcripts",
        }),
        link("propose", "update", "rollout", { label: "change" }),
        link("under", "rollout", "factory", { label: "a share" }),
        link("give", "tasks", "factory", { label: "task" }),
        link("serve", "factory", "users", { label: "work" }),
        link("back", "users", "tasks", { label: "failures" }),
        link("result", "factory", "grader", { label: "outcome" }),
        link("log", "factory", "record", { label: "writes" }),
        link("read", "record", "you", { label: "read" }),
        link("score", "grader", "you", { label: "score" })
      ),
    },
  ],
  subtitle:
    "A score belongs to a whole setup, and a factory needs its own set, drift checks and a gradual rollout",
  title: "Evals for your own factory",
  volatility: "fast",
});
