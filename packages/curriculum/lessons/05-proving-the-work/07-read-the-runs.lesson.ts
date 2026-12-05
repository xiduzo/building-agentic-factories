import { scene } from "@factories/scene/build";
import {
  agent,
  gate,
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
  metrics: [
    { id: "read", label: "Failed runs you read" },
    { id: "kinds", label: "Kinds of failure found" },
    { id: "baseline", label: "What you compare a change with" },
  ],
  minutes: 11,
  module: "05-proving-the-work",
  recall: [
    {
      answer:
        "Read the runs and count. Counting turns a feeling into kinds of failure with a size. A change with no measure from before is a guess.",
      options: [
        "Change to a stronger model",
        "Read the transcripts, note the first fault of each run, and count the kinds",
        "Add three rules to the instruction file",
      ],
      question:
        "Your agent is bad at refunds. Before you change the prompt, what do you do?",
      right: 1,
    },
    {
      answer:
        "Little. Run each task several times, and ask how often it passes each time.",
      options: [
        "Little: one pass is a sample of one",
        "The task will pass each time",
        "The grader is correct",
      ],
      question: "A task passes one time. What does that tell you?",
      right: 0,
    },
  ],
  reviewedAt: "2026-12-04",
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
        "Before you change anything, find out what goes wrong, and how often.",
      changed: [],
      chapter: "setup",
      id: "replies-to-customer-mails",
      label: "An agent drafts replies to customer mails",
      metrics: { baseline: "nothing", kinds: 0, read: 0 },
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
      changed: ["You change the instructions", "A new fault appears"],
      chapter: "problem",
      id: "change-and-hope",
      label: "Change the instructions, and hope",
      metrics: { baseline: "nothing", kinds: 0, read: 0 },
      predict: {
        answer:
          "Little. You did not know what went wrong before the change, and you have no measure from before. Some good replies can come from luck.",
        options: [
          "Refunds now work",
          "Little: you did not know what went wrong, and you have nothing to compare with",
          "Every reply is now better",
        ],
        question:
          "You add a sentence about refunds to the instructions. The next replies look fine. What do you know now?",
        right: 1,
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
          text: "The harness can keep a full record of each run: the mail, each tool call, what came back, and the reply. The field calls this record a transcript or a trace.",
        },
        {
          at: "you",
          text: "Read the transcripts of the failed runs, one at a time. Read each one as a story: what did the agent see, what did it do, and what came back?",
        },
        "The reply shows only the end. The transcript shows how the run got there.",
      ],
      callout:
        "The reply tells you that a run failed. The transcript tells you why.",
      changed: [
        "The harness keeps a transcript of each run",
        "You read the failed runs",
      ],
      chapter: "technique",
      id: "read-the-full-record",
      label: "Read the full record of a run",
      metrics: { baseline: "nothing", kinds: 0, read: 5 },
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
          text: "In each failed run, find the first point where the run went wrong. Write it down in one line. Later faults often follow from it.",
        },
        {
          at: "you",
          text: "Here the agent looked up the wrong order. The amount and the date in the reply came from that order. Your line: looked up the wrong order.",
        },
        "A coding agent is the same. It read an old copy of a file. Its change and the failed test follow from that.",
      ],
      callout:
        "Note the first fault in each run. The faults after it are often its results.",
      changed: ["You write one line for each failed run"],
      chapter: "technique",
      id: "the-first-thing-that-went-wrong",
      label: "Find the first thing that went wrong",
      metrics: { baseline: "nothing", kinds: 0, read: 25 },
      predict: {
        answer:
          "The wrong order. The amount and the date came from the wrong order, so they follow from it. Fix the first fault, and the faults after it often go away.",
        options: [
          "All three faults in the reply",
          "The wrong order: the first thing that went wrong",
          "Only the cold tone",
        ],
        question:
          "A reply has a wrong amount, a wrong date and a cold tone. The transcript shows that the agent first looked up the wrong order. What do you write down for this run?",
        right: 1,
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
      changed: ["A new failed run", "You find its first fault"],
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
            "The draft shows the faults. It did not cause them. Go back in the run.",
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
      metrics: { baseline: "nothing", kinds: 0, read: 25 },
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
        tool("policy", { at: [3, 1], label: "Policy lookup" }),
        instructions("record", {
          at: [2, 1],
          block: "sheets",
          label: "Transcript",
        }),
        human("you", { at: [2, 2] }),
        link("reads", "mails", "agent", { label: "reads" }),
        link("lookup", "agent", "orders", { label: "asks" }),
        link("rules", "agent", "policy", { label: "asks" }),
        link("drafts", "agent", "replies", { label: "drafts" }),
        link("logs", "agent", "record", { label: "records" }),
        link("read", "record", "you", { label: "you read" }),
        packet("order", "lookup", { label: "right order" }),
        packet("rule", "rules", { label: "rule of last year" }),
        packet("amount", "drafts", { label: "wrong amount", tone: "red" })
      ),
    },
    {
      body: [
        {
          at: "kinds",
          text: "Then sort your lines into kinds: wrong order looked up, old refund policy, tone too cold, no sign-off. Count the runs in each kind.",
        },
        `Read until new runs show no new kind. One practitioner who teaches evals advises that you read ${fact("m05.reading.runs-to-read")} runs.`,
        "Then decide which kind to fix first.",
      ],
      callout:
        "Counting turns a feeling, such as bad at refunds, into kinds of failure with a size.",
      changed: ["Your lines become kinds", "Each kind has a count"],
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
          { label: "Wrong order looked up", reading: 14, spot: ["kinds"] },
          { label: "Old refund policy", reading: 6, spot: ["kinds"] },
          { label: "Tone too cold", reading: 3, spot: ["kinds"] },
          { label: "No sign-off", reading: 2, spot: ["kinds"] },
        ],
        outcome: "Failed runs that the fix removes",
        prompt: "You fix first",
        task: "The numbers are an example. Pick each kind. Find the fix that removes the most failed runs.",
      },
      metrics: { baseline: "nothing", kinds: 4, read: 25 },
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
        human("you", { at: [2, 2] }),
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
          text: "Keep each failed mail as a task, with a check for its reply: the reply names the right order, and the amount agrees with the order system. Together the tasks are a small eval set.",
        },
        `Run the set before every change to a prompt, a skill, the harness or the model. The first run gives the baseline. One maker of models says that ${fact("m09.eval-starting-size")} tasks from real failures are a good start.`,
        "For a coding agent, the tasks are past issues, each with its test.",
      ],
      callout:
        "The baseline is the measure from before. A change must do better than the baseline, or at least not worse.",
      changed: [
        "Each failed mail becomes a task",
        "The set runs before each change",
      ],
      chapter: "technique",
      id: "keep-the-failures-as-an-eval-set",
      label: "Keep the failed tasks as a small eval set",
      metrics: { baseline: "the eval set", kinds: 4, read: 25 },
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
        gate("evals", {
          at: [4, 3],
          highlight: true,
          label: "Eval set",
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
          label: "are checked",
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
      changed: ["Each task runs several times"],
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
        start: 1,
        task: "The numbers are an example. Add tries, one at a time. Find the number of tries at which all tries pass less than half of the time.",
        unit: "%",
      },
      metrics: { baseline: "the eval set, several tries", kinds: 4, read: 25 },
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
        gate("evals", {
          at: [4, 3],
          highlight: true,
          label: "Eval set",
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
          label: "are checked",
        })
      ),
    },
    {
      body: [
        {
          at: "evals",
          text: "A check is code or a model, and it can be wrong. As with the judge for work with no pass or fail, check the grader too.",
        },
        `One maker of models found a grader that refused a correct answer, because the answer had fewer decimals. After fixes to the grader and the tasks, and a change of harness, the score of one model went ${fact("m05.evals.grader-fix")}.`,
        {
          at: "you",
          text: "So read the transcripts behind the failures, also after the eval set exists. They show if the agent failed, or if the check refused a good reply.",
        },
      ],
      callout:
        "A score is only as good as its grader. Read the transcripts behind the failures.",
      changed: ["A check refuses a correct reply", "You read the transcript"],
      chapter: "problem",
      id: "the-grader-can-be-wrong",
      label: "The grader can be wrong",
      metrics: { baseline: "the eval set, several tries", kinds: 4, read: 25 },
      predict: {
        answer:
          "Read the transcript. A check is code or a model, and it can be wrong. The transcript shows if the agent failed or if the check refused a good reply.",
        options: [
          "Change the instructions of the agent",
          "Read the transcript: the agent or the check can be wrong",
          "Remove the task from the set",
        ],
        question:
          "The eval set says that a reply failed. What do you do first?",
        right: 1,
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
        gate("evals", {
          at: [4, 3],
          highlight: true,
          label: "Eval set",
          note: "wrong grade?",
          tone: "amber",
        }),
        link("reads", "mails", "agent", { label: "reads" }),
        link("drafts", "agent", "replies", { label: "drafts" }),
        link("logs", "agent", "record", { label: "records" }),
        link("read", "record", "you", { highlight: true, label: "you read" }),
        link("group", "you", "kinds", { label: "you group" }),
        link("tasks", "kinds", "evals", { label: "become tasks" }),
        link("checked", "replies", "evals", { label: "are checked" }),
        packet("refused", "checked", { label: "fail?", tone: "amber" })
      ),
    },
    {
      body: [
        "Read the transcripts of failed runs. In each one, note the first thing that went wrong. Group the notes into kinds, count them, and fix the largest kind first.",
        "Keep the failed tasks as a small eval set, each with a check. Run it before every change to get a baseline. Run each task more than once.",
        "The grader can be wrong too. Read the transcripts behind the failures.",
      ],
      callout:
        "Next: how long a task an agent can complete, and how to read that figure.",
      changed: [],
      chapter: "recap",
      id: "recap",
      label: "What to keep",
      metrics: { baseline: "the eval set, several tries", kinds: 4, read: 25 },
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
        gate("evals", { at: [4, 3], label: "Eval set" }),
        link("reads", "mails", "agent", { label: "reads" }),
        link("drafts", "agent", "replies", { label: "drafts" }),
        link("logs", "agent", "record", { label: "records" }),
        link("read", "record", "you", { label: "you read" }),
        link("group", "you", "kinds", { label: "you group" }),
        link("tasks", "kinds", "evals", { label: "become tasks" }),
        link("checked", "replies", "evals", { label: "are checked" })
      ),
    },
  ],
  subtitle: "Error analysis first, then a small eval set as your baseline",
  title: "Read the runs, then count them",
  volatility: "evergreen",
});
