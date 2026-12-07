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
  tool,
} from "@factories/scene/kit";
import { defineLesson } from "../../src/define-lesson.ts";
import { fact } from "../../src/facts.ts";

export default defineLesson({
  difficulty: "intermediate",
  id: "read-the-runs",
  minutes: 12,
  module: "05-proving-the-work",
  recall: [
    {
      answer:
        "Read the runs and count. A count changes a feeling into kinds of failure with a size. A change with no measure from before is a guess.",
      options: [
        "Ask the agent why its refund replies go wrong",
        "Read the failed runs and count the kinds of fault",
        "Write an eval set of refund cases that you invent",
      ],
      question:
        "A team says that its agent is bad at refunds. What do you do before you change the prompt?",
      right: 1,
      wrong: [
        {
          at: 0,
          why: "The answer of the agent is more text from the model. The transcript shows what it did.",
        },
        {
          at: 2,
          why: "Cases that you invent test what you think goes wrong. The real failures are in the runs.",
        },
      ],
    },
    {
      answer:
        "Little. One pass is a sample of one. Run each task several times, and ask how often it passes every time.",
      options: [
        "That the agent can do it, but not how often",
        "That the agent does this task correctly now",
        "That the grader of the task works correctly",
      ],
      question:
        "A task in an eval set passes on its one run. What does that tell you?",
      right: 0,
      wrong: [
        {
          at: 1,
          why: "The same task can fail on the next run with no change.",
        },
        {
          at: 2,
          why: "One pass does not test the grader. A grader can also pass a wrong answer.",
        },
      ],
    },
  ],
  reviewedAt: "2026-12-05",
  steps: [
    {
      body: [
        "A support team lets an agent draft replies to customer mails. A person reads each draft and sends it. Some drafts are wrong, and the team says: the agent is bad at refunds.",
        {
          at: "agent",
          text: "The same occurs with a coding agent. Some of its changes fail review, and the team says that it is bad at tests.",
        },
        "You want to fix it. The quick fix is one more sentence in the instructions.",
      ],
      callout:
        "Before you change anything, learn what goes wrong, and how often.",
      chapter: "setup",
      id: "replies-to-customer-mails",
      label: "An agent drafts replies to customer mails",
      scene: scene(
        queue("mails", { at: [0, 0], label: "Inbox", level: 0.6 }),
        agent("agent", { at: [2, 0] }),
        repository("replies", {
          at: [4, 0],
          block: "envelope",
          highlight: true,
          label: "Draft replies",
          note: "some wrong",
          tone: "amber",
        }),
        link("reads", "mails", "agent", { label: "reads" }),
        link("drafts", "agent", "replies", { label: "drafts" })
      ),
    },
    {
      body: [
        {
          at: "replies",
          text: "You add a sentence about refunds. The next replies look fine. A week later a customer gets a refund for an order that is not theirs.",
        },
        "You did not know what went wrong, so you guessed. And you had no measure from before the change. You cannot tell if the change helped, did nothing or broke something else.",
      ],
      callout:
        "A change without a measure from before is a guess. You cannot see whether it helped.",
      chapter: "problem",
      id: "change-and-hope",
      label: "Change the instructions, and hope",
      predict: {
        answer:
          "Only that these replies are fine. You did not know what went wrong, so the change was a guess.",
        options: [
          "That the sentence repaired the refund replies",
          "That these replies are fine, and not why",
          "That the fault was in the instructions",
        ],
        question:
          "You add a sentence about refunds to the instructions. The next replies look fine. What do you know now?",
        right: 1,
        wrong: [
          {
            at: 0,
            why: "You have no measure from before the change. Good replies can also come from luck.",
          },
          {
            at: 2,
            why: "You did not read a failed run. The fault can be in a tool, in the data or in the instructions.",
          },
        ],
      },
      scene: scene(
        queue("mails", { at: [0, 0], label: "Inbox", level: 0.6 }),
        agent("agent", { at: [2, 0], note: "new sentence" }),
        repository("replies", {
          at: [4, 0],
          block: "envelope",
          highlight: true,
          label: "Draft replies",
          note: "wrong order",
          tone: "red",
        }),
        link("reads", "mails", "agent", { label: "reads" }),
        link("drafts", "agent", "replies", {
          highlight: true,
          label: "drafts",
        }),
        packet("refund", "drafts", { label: "wrong refund", tone: "red" })
      ),
    },
    {
      body: [
        {
          at: "record",
          text: "The harness can keep a full record of each run: the mail, each tool call, each result, and the reply. The field calls this record a transcript or a trace.",
        },
        {
          at: "you",
          text: "Read the transcripts of the failed runs, one at a time. Read each one as a story. What did the agent see, what did it do, and what result did it get?",
        },
        "The reply shows only the end. The transcript shows how the run got there.",
      ],
      callout:
        "The reply tells you that a run failed. The transcript tells you why.",
      chapter: "technique",
      id: "read-the-full-record",
      label: "Read the full record of a run",
      scene: scene(
        queue("mails", { at: [0, 0], label: "Inbox", level: 0.6 }),
        agent("agent", { at: [2, 0] }),
        repository("replies", {
          at: [4, 0],
          block: "envelope",
          label: "Draft replies",
          tone: "red",
        }),
        instructions("record", {
          at: [2, 1],
          block: "sheets",
          highlight: true,
          label: "Transcript",
          note: "each step",
        }),
        human("you", { at: [2, 2], highlight: true }),
        link("reads", "mails", "agent", { label: "reads" }),
        link("drafts", "agent", "replies", { label: "drafts" }),
        link("logs", "agent", "record", { highlight: true, label: "records" }),
        link("read", "record", "you", { highlight: true, label: "you read" })
      ),
    },
    {
      body: [
        {
          at: "record",
          text: "In each failed run, find the first point where the run went wrong. Note it in one line. Later faults often follow from it.",
        },
        {
          at: "you",
          text: "Here the agent fetched the wrong order. The amount and the date in the reply came from that order. Your line: fetched the wrong order.",
        },
        "A coding agent is the same. It read an old copy of a file. Its change and the failed test follow from that.",
      ],
      callout:
        "Note the first fault in each run. The faults after it are often its results.",
      chapter: "technique",
      id: "the-first-thing-that-went-wrong",
      label: "Find the first thing that went wrong",
      predict: {
        answer:
          "The wrong order. Note the first fault of each run. Fix it, and the faults after it often disappear.",
        options: [
          "All three faults of the reply, one on each line",
          "Only the wrong order: the first fault of the run",
          "The wrong amount: the fault that costs money",
          "The wrong order and the cold tone, as two faults",
        ],
        partly: [
          {
            at: 3,
            why: "The tone does not come from the wrong order, so this is fair. But you note one line for each run: the first fault. If the tone stays after the fix, later runs show it.",
          },
        ],
        question:
          "A reply has a wrong amount, a wrong date and a cold tone. The transcript shows that the agent first fetched the wrong order. What do you note for this run?",
        right: 1,
        wrong: [
          {
            at: 0,
            why: "The amount and the date follow from the wrong order. If you note them, you count one fault three times.",
          },
          {
            at: 2,
            why: "The wrong amount is a result. The wrong order caused it.",
          },
        ],
      },
      scene: scene(
        queue("mails", { at: [0, 0], label: "Inbox", level: 0.6 }),
        agent("agent", { at: [2, 0] }),
        repository("replies", {
          at: [4, 0],
          block: "envelope",
          label: "Draft replies",
          tone: "red",
        }),
        instructions("record", {
          at: [2, 1],
          block: "sheets",
          highlight: true,
          label: "Transcript",
          note: "first fault",
          tone: "red",
        }),
        human("you", { at: [2, 2] }),
        link("reads", "mails", "agent", { label: "reads" }),
        link("drafts", "agent", "replies", { label: "drafts" }),
        link("logs", "agent", "record", { label: "records" }),
        link("read", "record", "you", { highlight: true, label: "you read" }),
        packet("first", "read", { label: "wrong order", tone: "red" })
      ),
    },
    {
      body: [
        {
          at: "policy",
          text: "The policy lookup returned the refund rule of last year. That is the first fault. Your line for this run: old refund policy.",
        },
        {
          at: "replies",
          text: "The wrong amount and the wrong last day both come from the old rule. They are results. They are not causes.",
        },
        "You did not judge the reply. You followed the run from its start, and you stopped at the first step that went wrong.",
      ],
      callout:
        "The fault that you see in the reply is seldom the first fault. Follow the run from its start.",
      chapter: "technique",
      diagnose: {
        clues: {
          agent:
            "The agent is in each step of the run. Find the step where its work first got wrong input.",
          mails:
            "The mail was clear, and the agent read the right mail. Look later in the run.",
          orders:
            "The order lookup returned the right order. Look later in the run.",
          replies:
            "The draft shows the faults. It did not cause them. Look earlier in the run.",
        },
        fault: "policy",
        found:
          "The policy lookup returned the rule of last year. The amount and the day in the reply both follow from that rule.",
        otherwise:
          "This part only keeps or reads the record of the run. Look at the steps between the mail and the draft.",
        task: "A new failed run. The reply names the right order. Its amount is too high, and its last day for a return is wrong. Find the step where this run first went wrong.",
      },
      id: "find-the-first-fault",
      label: "Your turn: find the first fault",
      scene: scene(
        queue("mails", { at: [0, 0], label: "Inbox", level: 0.6 }),
        agent("agent", { at: [2, 0] }),
        repository("replies", {
          at: [4, 0],
          block: "envelope",
          label: "Draft replies",
          tone: "red",
        }),
        tool("orders", { at: [1, 1], label: "Order lookup" }),
        tool("policy", { at: [1, 2], label: "Policy lookup" }),
        instructions("record", {
          at: [2, 1],
          block: "sheets",
          label: "Transcript",
        }),
        human("you", { at: [2, 2] }),
        link("reads", "mails", "agent", { label: "reads" }),
        link("lookup", "agent", "orders", { label: "asks" }),
        link("found", "orders", "agent", { label: "result" }),
        link("rules", "agent", "policy", { label: "asks" }),
        link("stated", "policy", "agent", { label: "result" }),
        link("drafts", "agent", "replies", { label: "drafts" }),
        link("logs", "agent", "record", { label: "records" }),
        link("read", "record", "you", { label: "you read" }),
        packet("order", "found", { label: "right order" }),
        packet("rule", "stated", { label: "rule of last year" }),
        packet("amount", "drafts", { label: "wrong amount", tone: "red" })
      ),
    },
    {
      body: [
        {
          at: "kinds",
          text: "Then sort your lines into kinds: wrong order fetched, old refund policy, tone too cold, no sign-off. Count the runs in each kind.",
        },
        `Read until new runs show no new kind. One practitioner who teaches evals advises that you read ${fact("m05.reading.runs-to-read")} runs.`,
        "Then decide which kind to fix first.",
      ],
      callout:
        "A count changes a feeling, such as bad at refunds, into kinds of failure with a size.",
      chapter: "technique",
      id: "group-the-failures",
      label: "Group the failures into kinds, then count",
      lever: {
        goal: {
          found:
            "The wrong order lookup causes most of the failures, and it is not about refunds at all. Fix it first, then read the runs again.",
          reading: 14,
        },
        kind: "choice",
        options: [
          {
            label: "Wrong order fetched",
            reading: 14,
            scene: {
              put: [
                queue("kinds", {
                  at: [2, 3],
                  highlight: true,
                  label: "Failure kinds",
                  level: 0.26,
                  note: "fewer left",
                }),
                repository("replies", {
                  at: [4, 0],
                  block: "envelope",
                  label: "Draft replies",
                  note: "most fixed",
                  tone: "green",
                }),
              ],
            },
            spot: ["kinds"],
          },
          {
            label: "Old refund policy",
            reading: 6,
            scene: {
              put: [
                queue("kinds", {
                  at: [2, 3],
                  highlight: true,
                  label: "Failure kinds",
                  level: 0.46,
                  note: "many left",
                }),
                repository("replies", {
                  at: [4, 0],
                  block: "envelope",
                  label: "Draft replies",
                  note: "some fixed",
                  tone: "amber",
                }),
              ],
            },
            spot: ["kinds"],
          },
          {
            label: "Tone too cold",
            reading: 3,
            scene: {
              put: [
                queue("kinds", {
                  at: [2, 3],
                  highlight: true,
                  label: "Failure kinds",
                  level: 0.53,
                  note: "most left",
                }),
                repository("replies", {
                  at: [4, 0],
                  block: "envelope",
                  label: "Draft replies",
                  note: "few fixed",
                  tone: "red",
                }),
              ],
            },
            spot: ["kinds"],
          },
          {
            label: "No sign-off",
            reading: 2,
            scene: {
              put: [
                queue("kinds", {
                  at: [2, 3],
                  highlight: true,
                  label: "Failure kinds",
                  level: 0.55,
                  note: "most left",
                }),
                repository("replies", {
                  at: [4, 0],
                  block: "envelope",
                  label: "Draft replies",
                  note: "few fixed",
                  tone: "red",
                }),
              ],
            },
            spot: ["kinds"],
          },
        ],
        outcome: "Failed runs that the fix removes",
        prompt: "You fix first",
        task: "The numbers are an example. Pick each kind. Find the fix that removes the most failed runs.",
      },
      scene: scene(
        queue("mails", { at: [0, 0], label: "Inbox", level: 0.6 }),
        agent("agent", { at: [2, 0] }),
        repository("replies", {
          at: [4, 0],
          block: "envelope",
          label: "Draft replies",
          tone: "red",
        }),
        instructions("record", {
          at: [2, 1],
          block: "sheets",
          label: "Transcript",
        }),
        human("you", { note: "sort into kinds", at: [2, 2] }),
        queue("kinds", {
          at: [2, 3],
          highlight: true,
          label: "Failure kinds",
          level: 0.6,
          note: "four kinds",
        }),
        link("reads", "mails", "agent", { label: "reads" }),
        link("drafts", "agent", "replies", { label: "drafts" }),
        link("logs", "agent", "record", { label: "records" }),
        link("read", "record", "you", { label: "you read" }),
        link("group", "you", "kinds", { highlight: true, label: "you group" })
      ),
    },
    {
      body: [
        {
          at: "evals",
          text: "Keep each failed mail as a task, with a check for its reply. The check asks: does the reply name the right order, and does the amount agree with the order system? Together the tasks are a small eval set.",
        },
        `Run the set before every change to a prompt, a skill, the harness or the model. The first run gives the baseline. One maker of models says that ${fact("m09.eval-starting-size")} tasks from real failures are a good start.`,
        "For a coding agent, the tasks are past issues, each with its test. No code can test a tone that is too cold, so such a task gets a judge.",
      ],
      callout:
        "The baseline is the measure from before. A change must do better than the baseline, or at least not worse.",
      chapter: "technique",
      id: "keep-the-failures-as-an-eval-set",
      label: "Keep the failed tasks as a small eval set",
      predict: {
        answer:
          "What the change did to the other tasks. A fix can raise one score and lower another: fewer wrong refunds, and fewer tasks that finish.",
        options: [
          "Why the wrong refunds decreased",
          "What the change did to the other tasks",
          "How customers feel about the new question",
        ],
        question:
          "A change tells the agent to ask the customer before each refund. Wrong refunds decrease. What can the eval set show you that the changed line cannot?",
        right: 1,
        wrong: [
          {
            at: 0,
            why: "The set gives scores. The transcripts show why a score changed.",
          },
          { at: 2, why: "The eval set runs tasks. It does not ask customers." },
        ],
      },
      scene: scene(
        queue("mails", { at: [0, 0], label: "Inbox", level: 0.6 }),
        agent("agent", { at: [2, 0] }),
        repository("replies", {
          at: [4, 0],
          block: "envelope",
          label: "Draft replies",
        }),
        instructions("record", {
          at: [2, 1],
          block: "sheets",
          label: "Transcript",
        }),
        human("you", { at: [2, 2] }),
        queue("kinds", { at: [2, 3], label: "Failure kinds", level: 0.6 }),
        check("evals", {
          at: [4, 3],
          highlight: true,
          label: "Eval checks",
          note: "the baseline",
        }),
        link("reads", "mails", "agent", { label: "reads" }),
        link("drafts", "agent", "replies", { label: "drafts" }),
        link("logs", "agent", "record", { label: "records" }),
        link("read", "record", "you", { label: "you read" }),
        link("group", "you", "kinds", { label: "you group" }),
        link("tasks", "kinds", "evals", {
          highlight: true,
          label: "become tasks",
        }),
        link("checked", "replies", "evals", {
          highlight: true,
          label: "to check",
        })
      ),
    },
    {
      body: [
        {
          at: "agent",
          text: "In the first lesson of the course, you saw that the same context can give a different reply. So one run of a task proves little. A task can pass today and fail tomorrow with no change.",
        },
        `Run each task several times. A reply that customers see must be right every time. In an example from one maker of models, an agent passes three tries in four. All three tries pass only ${fact("m05.evals.all-of-three-tries")}.`,
      ],
      callout:
        "One pass is a sample of one. Run each task several times, and ask how often it passes every time.",
      chapter: "trade-off",
      id: "run-each-task-more-than-once",
      label: "Run each task more than once",
      lever: {
        goal: {
          found:
            "At three tries, all tries pass less than half of the time. An agent that looks good on one try is not reliable on every try.",
          reading: 42,
        },
        kind: "dial",
        min: 1,
        outcome: "Chance that all tries pass",
        prompt: "Run each task {{value}} times.",
        readings: [75, 56, 42, 32, 24],
        scenes: [
          {
            from: 1,
            put: [
              check("evals", {
                at: [4, 3],
                highlight: true,
                label: "Eval checks",
                note: "one try",
                tone: "green",
              }),
              packet("tries", "checked", { label: "pass", tone: "green" }),
            ],
          },
          {
            from: 2,
            put: [
              check("evals", {
                at: [4, 3],
                highlight: true,
                label: "Eval checks",
                note: "some tries fail",
                tone: "amber",
              }),
              packet("tries", "checked", {
                label: "pass, then fail",
                tone: "amber",
              }),
            ],
          },
          {
            from: 3,
            put: [
              check("evals", {
                at: [4, 3],
                highlight: true,
                label: "Eval checks",
                note: "all pass: under half",
                tone: "red",
              }),
              agent("agent", {
                at: [2, 0],
                highlight: true,
                note: "not reliable",
                tone: "red",
              }),
              packet("tries", "checked", {
                label: "not all pass",
                tone: "red",
              }),
            ],
          },
        ],
        start: 1,
        task: "The numbers are an example. Add tries, one at a time. Find the number of tries at which all tries pass less than half of the time.",
        unit: "%",
      },
      scene: scene(
        queue("mails", { at: [0, 0], label: "Inbox", level: 0.6 }),
        agent("agent", {
          at: [2, 0],
          highlight: true,
          note: "a different reply",
        }),
        repository("replies", {
          at: [4, 0],
          block: "envelope",
          label: "Draft replies",
        }),
        instructions("record", {
          at: [2, 1],
          block: "sheets",
          label: "Transcript",
        }),
        human("you", { at: [2, 2] }),
        queue("kinds", { at: [2, 3], label: "Failure kinds", level: 0.6 }),
        check("evals", {
          at: [4, 3],
          highlight: true,
          label: "Eval checks",
          note: "several tries",
        }),
        link("reads", "mails", "agent", { label: "reads" }),
        link("drafts", "agent", "replies", { label: "drafts" }),
        link("logs", "agent", "record", { label: "records" }),
        link("read", "record", "you", { label: "you read" }),
        link("group", "you", "kinds", { label: "you group" }),
        link("tasks", "kinds", "evals", { label: "become tasks" }),
        link("checked", "replies", "evals", {
          highlight: true,
          label: "to check",
        })
      ),
    },
    {
      body: [
        {
          at: "agent",
          text: "Some tasks pass on one run and fail on the next, with the same mail. One mail asks for a refund for a gift that arrived late. The agent says yes, then no.",
        },
        {
          at: "record",
          text: "Record what enters and leaves each step of a run: the context, each tool call and its result, the model version. Then you can replay a failed run step by step, and test a fix to a tool with no new model calls.",
        },
      ],
      callout:
        "A case that flips shows a gap in your policy. Write the policy. A setting of the model does not close the gap.",
      chapter: "problem",
      id: "the-runs-that-disagree",
      label: "The runs that disagree",
      predict: {
        answer:
          "Find the missing rule. Cases that flip often sit where no policy decides, and people disagree there too. Write the policy.",
        options: [
          "Set the temperature to zero for refund mails",
          "Find the rule that the case needs, and write it",
          "Run the mail ten more times and take the majority",
        ],
        partly: [
          {
            at: 2,
            why: "A majority gives one answer, so the reply no longer flips. But no policy decides the case, so the majority can be wrong each time.",
          },
        ],
        question:
          "A refund mail gets a yes on one run and a no on the next. What do you do first?",
        right: 1,
        wrong: [
          {
            at: 0,
            why: "Temperature is a setting for how much the model varies its choice of tokens, and not each model lets you change it. At zero the answers vary less, but they can still differ. And a stable answer can be the wrong answer.",
          },
        ],
      },
      scene: scene(
        queue("mails", { at: [0, 0], label: "Inbox", level: 0.6 }),
        agent("agent", {
          at: [2, 0],
          highlight: true,
          note: "yes, then no",
          tone: "amber",
        }),
        repository("replies", {
          at: [4, 0],
          block: "envelope",
          label: "Draft replies",
        }),
        instructions("record", {
          at: [2, 1],
          block: "sheets",
          highlight: true,
          label: "Transcript",
          note: "each step",
        }),
        human("you", { at: [2, 2] }),
        queue("kinds", { at: [2, 3], label: "Failure kinds", level: 0.6 }),
        check("evals", {
          at: [4, 3],
          label: "Eval checks",
          note: "several tries",
        }),
        link("reads", "mails", "agent", { label: "reads" }),
        link("drafts", "agent", "replies", { label: "drafts" }),
        link("logs", "agent", "record", { highlight: true, label: "records" }),
        link("read", "record", "you", { label: "you read" }),
        link("group", "you", "kinds", { label: "you group" }),
        link("tasks", "kinds", "evals", { label: "become tasks" }),
        link("checked", "replies", "evals", { label: "to check" })
      ),
    },
    {
      body: [
        {
          at: "evals",
          text: "Each task has a grader: a check or a judge. A check is code, and it can test the wrong thing. A judge is a model, and it can be wrong. So test the grader too.",
        },
        `One maker of models found a grader that refused a correct answer, because the answer had fewer decimals. After fixes to the grader and the tasks, and a change of harness, the score of one model went ${fact("m05.evals.grader-fix")}.`,
        {
          at: "you",
          text: "So read the transcripts behind the failures, also after the eval set exists. They show if the agent failed, or if the grader refused a good reply.",
        },
      ],
      callout:
        "A score is only as good as its grader. Read the transcripts behind the failures.",
      chapter: "problem",
      id: "the-grader-can-be-wrong",
      label: "The grader can be wrong",
      predict: {
        answer:
          "Read the transcript. It shows if the agent failed or if the grader refused a good reply.",
        options: [
          "Change the instructions of the agent for that case",
          "Read the transcript of the run behind the failure",
          "Run the task again to see if it fails a second time",
        ],
        question:
          "The eval set says that a reply failed. What do you do first?",
        right: 1,
        wrong: [
          {
            at: 0,
            why: "You do not know yet that the agent failed. The grader can be wrong.",
          },
          {
            at: 2,
            why: "A second failure does not tell you which is wrong: the agent or the grader.",
          },
        ],
      },
      scene: scene(
        queue("mails", { at: [0, 0], label: "Inbox", level: 0.6 }),
        agent("agent", { at: [2, 0] }),
        repository("replies", {
          at: [4, 0],
          block: "envelope",
          label: "Draft replies",
          tone: "green",
        }),
        instructions("record", {
          at: [2, 1],
          block: "sheets",
          highlight: true,
          label: "Transcript",
        }),
        human("you", { at: [2, 2], highlight: true }),
        queue("kinds", { at: [2, 3], label: "Failure kinds", level: 0.6 }),
        check("evals", {
          at: [4, 3],
          highlight: true,
          label: "Eval checks",
          note: "wrong grade?",
          tone: "amber",
        }),
        link("reads", "mails", "agent", { label: "reads" }),
        link("drafts", "agent", "replies", { label: "drafts" }),
        link("logs", "agent", "record", { label: "records" }),
        link("read", "record", "you", { highlight: true, label: "you read" }),
        link("group", "you", "kinds", { label: "you group" }),
        link("tasks", "kinds", "evals", { label: "become tasks" }),
        link("checked", "replies", "evals", { label: "to check" }),
        packet("refused", "checked", { label: "fail?", tone: "amber" })
      ),
    },
    {
      body: [
        "Read the transcripts of failed runs. In each one, note the first thing that went wrong. Group the notes into kinds, count them, and fix the largest kind first.",
        "Keep the failed tasks as a small eval set, each with a check. Run it before every change to get a baseline. Run each task more than once.",
        "The grader, a check or a judge, can be wrong too. Read the transcripts behind the failures.",
      ],
      callout:
        "Next: how long a task an agent can complete, and how to read that figure.",
      chapter: "recap",
      id: "recap",
      label: "What to keep",
      scene: scene(
        queue("mails", { at: [0, 0], label: "Inbox", level: 0.6 }),
        agent("agent", { at: [2, 0] }),
        repository("replies", {
          at: [4, 0],
          block: "envelope",
          label: "Draft replies",
        }),
        instructions("record", {
          at: [2, 1],
          block: "sheets",
          label: "Transcript",
        }),
        human("you", { at: [2, 2] }),
        queue("kinds", { at: [2, 3], label: "Failure kinds", level: 0.6 }),
        check("evals", { at: [4, 3], label: "Eval checks" }),
        link("reads", "mails", "agent", { label: "reads" }),
        link("drafts", "agent", "replies", { label: "drafts" }),
        link("logs", "agent", "record", { label: "records" }),
        link("read", "record", "you", { label: "you read" }),
        link("group", "you", "kinds", { label: "you group" }),
        link("tasks", "kinds", "evals", { label: "become tasks" }),
        link("checked", "replies", "evals", { label: "to check" })
      ),
    },
  ],
  subtitle: "Error analysis first, then a small eval set as your baseline",
  title: "Read the runs, then count them",
  volatility: "evergreen",
});
