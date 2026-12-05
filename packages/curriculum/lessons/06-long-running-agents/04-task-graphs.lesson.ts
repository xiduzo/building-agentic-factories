import { scene } from "@factories/scene/build";
import {
  agent,
  human,
  instructions,
  link,
  packet,
  queue,
  repository,
} from "@factories/scene/kit";
import { defineLesson } from "../../src/define-lesson.ts";

export default defineLesson({
  difficulty: "intermediate",
  id: "task-graphs",
  metrics: [
    { id: "stale", label: "Statuses that are wrong" },
    { id: "early", label: "Started before their turn" },
    { id: "double", label: "Tasks held by two sessions" },
    { id: "upkeep", label: "Upkeep of the plan" },
  ],
  minutes: 9,
  module: "06-long-running-agents",
  recall: [
    {
      answer:
        "A claim. A file cannot tell a session that another session took a task. A claim in one step prevents two sessions on one task.",
      options: [
        "A longer plan",
        "A faster model",
        "A claim in one step that takes the task before the work starts",
      ],
      question:
        "Two sessions read the same plan file, and both start the same task. What was missing?",
      right: 2,
    },
    {
      answer:
        "When the plan is long or shared. A plan in a text file is the easiest state to start with.",
      options: [
        "For each job, also a small one",
        "When the plan is long, or several sessions share it",
        "Never",
      ],
      question:
        "When does a task graph earn its upkeep over a plain plan file?",
      right: 1,
    },
  ],
  reviewedAt: "2026-12-04",
  steps: [
    {
      body: [
        {
          at: "plan",
          text: "The booking site grows. Its plan is one text file: forty lines, each with a tick box.",
        },
        {
          at: "a",
          text: "A session reads the file, takes the first open line, builds it and ticks it.",
        },
        "For one session and a short list, this works well. You can read the plan, and the agent can too.",
      ],
      callout:
        "A plan in a plain text file is the easiest state to start with.",
      changed: [],
      chapter: "setup",
      id: "a-plan-with-tick-boxes",
      label: "A plan with tick boxes",
      metrics: { double: 0, early: 0, stale: 0, upkeep: "none" },
      scene: scene(
        human("you", { at: [0, 1] }),
        instructions("plan", {
          at: [1, 1],
          block: "checklist",
          label: "Plan file",
          note: "tick boxes",
        }),
        agent("a", { at: [3, 0], label: "Session A" }),
        repository("repo", { at: [4, 1], label: "Repository" }),
        link("write", "you", "plan", { label: "writes" }),
        link("reada", "plan", "a", { label: "reads, ticks" }),
        link("builda", "a", "repo", { label: "builds" }),
        packet("line", "reada", { label: "first open line" })
      ),
    },
    {
      body: [
        {
          at: "plan",
          text: "The file grows to two hundred lines, because sessions add what they find. One session ticks a line, and then its window is full before the work passes its check. Another session completes a line and forgets the tick.",
        },
        {
          at: "a",
          text: "Now the file says one thing and the repository says another. The next session believes the file.",
        },
      ],
      callout:
        "A tick is a sentence that somebody wrote. Nothing keeps it true.",
      changed: ["The plan is much longer", "Three ticks are wrong"],
      chapter: "problem",
      id: "the-ticks-go-stale",
      label: "The ticks go stale",
      lever: {
        goal: {
          found:
            "A tick without the work hides a gap. The next session believes the file and skips the line. Nobody builds that line.",
          reading: "skips a line that is not done",
        },
        kind: "choice",
        options: [
          {
            label: "Ticks, then stops early",
            reading: "skips a line that is not done",
            spot: ["plan"],
          },
          {
            label: "Builds, forgets the tick",
            reading: "takes a line that is done",
            spot: ["repo"],
          },
          {
            label: "Builds, checks, ticks",
            reading: "takes the correct open line",
          },
        ],
        outcome: "The next session",
        prompt: "The session before",
        task: "The next session believes the file. Pick each case. Find the case that leaves work out.",
      },
      metrics: { double: 0, early: 0, stale: 3, upkeep: "none" },
      scene: scene(
        human("you", { at: [0, 1] }),
        instructions("plan", {
          at: [1, 1],
          block: "checklist",
          highlight: true,
          label: "Plan file",
          note: "wrong ticks",
          tone: "red",
        }),
        agent("a", { at: [3, 0], label: "Session A", note: "believes it" }),
        repository("repo", {
          at: [4, 1],
          label: "Repository",
          note: "says otherwise",
        }),
        link("write", "you", "plan", { label: "writes" }),
        link("reada", "plan", "a", { highlight: true, label: "reads, ticks" }),
        link("builda", "a", "repo", { label: "builds" }),
        packet("line", "reada", { label: "ticked, not done", tone: "red" })
      ),
    },
    {
      body: [
        {
          at: "plan",
          text: "Payment online needs accounts: you cannot charge a visitor who cannot sign in. The file does not say so. The payment line only stands higher.",
        },
        {
          at: "a",
          text: "A session takes payment first and builds it on accounts that do not exist. Later, a session must build all of it again.",
        },
        "Other work has the same order. In a month-end close, the accruals wait for the bank reconciliation. In a campaign, the landing page waits for legal approval. A flat checklist shows neither.",
      ],
      callout: "A flat list hides which task waits for which.",
      changed: ["A session builds payment before accounts"],
      chapter: "problem",
      id: "the-order-is-lost",
      label: "The order is lost",
      metrics: { double: 0, early: 2, stale: 3, upkeep: "none" },
      predict: {
        answer:
          "Payment. The file does not say that payment needs accounts, and the session takes the first open line.",
        options: [
          "Accounts, because payment needs them",
          "Payment, because its line is higher",
          "Nothing, because it asks you first",
        ],
        question:
          "Payment needs accounts, but the file lists payment above accounts. A session takes the first open line. What does it build first?",
        right: 1,
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        instructions("plan", {
          at: [1, 1],
          block: "checklist",
          label: "Plan file",
          note: "no order",
          tone: "red",
        }),
        agent("a", {
          at: [3, 0],
          highlight: true,
          label: "Session A",
          note: "payment first",
        }),
        repository("repo", {
          at: [4, 1],
          label: "Repository",
          note: "no accounts yet",
          tone: "red",
        }),
        link("write", "you", "plan", { label: "writes" }),
        link("reada", "plan", "a", { label: "reads, ticks" }),
        link("builda", "a", "repo", { highlight: true, label: "builds" }),
        packet("early", "builda", { label: "too early", tone: "red" })
      ),
    },
    {
      body: [
        {
          at: "b",
          text: "To go faster, you run two sessions at the same time. Both sessions read the file at the same moment. Both see the same first open line, and both build reminders.",
        },
        {
          at: "plan",
          text: "Then both write their tick into the file, and one edit overwrites the other.",
        },
      ],
      callout:
        "A file cannot tell a session that another session already took a task.",
      changed: [
        "A second session starts",
        "Both take the same line",
        "The sessions do the work twice",
      ],
      chapter: "problem",
      id: "two-sessions-one-line",
      label: "Two sessions take the same line",
      metrics: { double: 1, early: 2, stale: 3, upkeep: "none" },
      predict: {
        answer:
          "Both take the same first open line. The file cannot tell one session what the other session took.",
        options: [
          "Each session takes a different line",
          "Both take the same first open line",
          "The second session waits",
        ],
        question:
          "You add a second session. Both sessions read the file at the same moment. Which line does each session take?",
        right: 1,
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        instructions("plan", {
          at: [1, 1],
          block: "checklist",
          highlight: true,
          label: "Plan file",
          tone: "red",
        }),
        agent("a", { at: [3, 0], label: "Session A", note: "reminders" }),
        agent("b", {
          at: [3, 2],
          highlight: true,
          label: "Session B",
          note: "reminders",
        }),
        repository("repo", {
          at: [4, 1],
          label: "Repository",
          note: "built twice",
          tone: "red",
        }),
        link("write", "you", "plan", { label: "writes" }),
        link("reada", "plan", "a", { label: "reads, ticks" }),
        link("readb", "plan", "b", { label: "reads, ticks" }),
        link("builda", "a", "repo", { label: "builds" }),
        link("buildb", "b", "repo", { label: "builds" }),
        packet("line", "reada", { label: "same line", tone: "red" }),
        packet("same", "readb", { label: "same line", tone: "red" })
      ),
    },
    {
      body: [
        "Each session asks the same question: what is ready now? The answer has three parts.",
        {
          at: "plan",
          text: "With a text plan, each session must read the full file and find the answer. That uses space in the context each time, and the answer can be wrong.",
        },
      ],
      callout:
        "What is ready now? A plan in prose makes each session guess the answer.",
      changed: ["Nothing new in the drawing: both sessions ask the plan"],
      chapter: "insight",
      id: "what-is-ready-now",
      label: "One question, three parts",
      lever: {
        goal: {
          found:
            "A task is ready when it is not done, when no task that it waits for is open, and when no session has it in progress.",
          reading: "ready",
        },
        kind: "switches",
        otherwise: "not ready",
        outcome: "The task is",
        prompt: "This task",
        rules: [
          {
            off: [0, 1, 2],
            reading: "ready",
          },
          {
            on: [0],
            reading: "not ready, because it is done",
          },
          {
            on: [1],
            reading: "not ready, because it waits",
          },
          {
            on: [2],
            reading: "not ready, because a session works on it",
          },
        ],
        switches: [
          {
            label: "Is done",
            on: false,
          },
          {
            label: "Waits for an open task",
            on: true,
          },
          {
            label: "Is in progress",
            on: true,
          },
        ],
        task: "A session wants to take this task. Change the switches. Find the one combination that makes the task ready.",
      },
      metrics: { double: 1, early: 2, stale: 3, upkeep: "none" },
      scene: scene(
        human("you", { at: [0, 1] }),
        instructions("plan", {
          at: [1, 1],
          block: "checklist",
          highlight: true,
          label: "Plan file",
          note: "cannot answer",
        }),
        agent("a", { at: [3, 0], label: "Session A", note: "what is ready?" }),
        agent("b", { at: [3, 2], label: "Session B", note: "what is ready?" }),
        repository("repo", { at: [4, 1], label: "Repository" }),
        link("write", "you", "plan", { label: "writes" }),
        link("reada", "plan", "a", { label: "reads it all" }),
        link("readb", "plan", "b", { label: "reads it all" }),
        link("builda", "a", "repo", { label: "builds" }),
        link("buildb", "b", "repo", { label: "builds" })
      ),
    },
    {
      body: [
        "Move the plan into a tracker, a small tool that the agent calls. Each task becomes a record with three fields: a status, an owner, and the tasks it waits for.",
        {
          at: "pay",
          text: "The tasks and their links form a graph. Here, payment waits for accounts.",
        },
        {
          at: "accounts",
          text: "The tracker can now answer the question itself. It lists the open tasks that no session has in progress and that wait for nothing open.",
        },
      ],
      callout:
        "In a task graph, what is ready now is a query. It is not a reading exercise.",
      changed: [
        "The plan file becomes separate tasks",
        "A link shows that payment waits for accounts",
        "Two tasks are ready",
      ],
      chapter: "technique",
      id: "tasks-as-records",
      label: "A status, an owner and what it waits for",
      metrics: { double: 0, early: 0, stale: 0, upkeep: "some" },
      predict: {
        answer:
          "A status, an owner, and the tasks it waits for. A tool can then list each open task that is not in progress and waits for nothing open.",
        options: [
          "A priority and a date",
          "A status, an owner and the tasks it waits for",
          "A longer description",
        ],
        question:
          "Sessions guess the next task from a long file. What must each task hold, so that a tool can answer what is ready now?",
        right: 1,
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        queue("accounts", {
          at: [1, 0],
          highlight: true,
          label: "Accounts",
          note: "ready",
          tone: "green",
        }),
        queue("pay", { at: [1, 1], label: "Pay online", note: "waits" }),
        queue("remind", {
          at: [1, 2],
          highlight: true,
          label: "Reminders",
          note: "ready",
          tone: "green",
        }),
        agent("a", { at: [3, 0], label: "Session A", note: "what is ready?" }),
        agent("b", { at: [3, 2], label: "Session B" }),
        repository("repo", { at: [4, 1], label: "Repository" }),
        link("add", "you", "pay", { label: "adds tasks" }),
        link("dep", "accounts", "pay", { highlight: true, label: "blocks" }),
        link("givea", "accounts", "a", { label: "ready" }),
        link("giveb", "remind", "b", { label: "ready" }),
        link("builda", "a", "repo", { label: "builds" }),
        link("buildb", "b", "repo", { label: "builds" })
      ),
    },
    {
      body: [
        {
          at: "a",
          text: "Session A asks what is ready and gets accounts. It claims the task: in one step, the tracker sets the owner and the status in progress.",
        },
        {
          at: "b",
          text: "Session B asks a moment later. Accounts is in progress, and payment waits for accounts, so session B gets reminders.",
        },
        "When session A completes accounts, it closes the task. Nobody edits a plan.",
      ],
      callout: "A claim in one step prevents two sessions on the same task.",
      changed: [
        "Session A owns accounts",
        "Session B gets a different task",
        "Payment still waits",
      ],
      chapter: "solution",
      id: "claim-close-release",
      label: "Claim, close, release",
      lever: {
        goal: {
          found:
            "Payment becomes ready when session A closes accounts. The tracker finds this from the status and the link.",
          reading: "payment and reminders",
        },
        kind: "switches",
        otherwise: "accounts and reminders",
        outcome: "The tracker lists as ready",
        prompt: "Before session B asks, session A",
        rules: [
          {
            on: [1],
            reading: "payment and reminders",
          },
          {
            on: [0],
            reading: "reminders",
          },
        ],
        switches: [
          {
            label: "Claims accounts",
            on: true,
          },
          {
            label: "Closes accounts",
            on: false,
          },
        ],
        task: "Session B asks what is ready. Change what session A did before that. Find the state in which payment is ready.",
      },
      metrics: { double: 0, early: 0, stale: 0, upkeep: "some" },
      scene: scene(
        human("you", { at: [0, 1] }),
        queue("accounts", {
          at: [1, 0],
          label: "Accounts",
          note: "in progress: A",
          tone: "amber",
        }),
        queue("pay", { at: [1, 1], label: "Pay online", note: "waits" }),
        queue("remind", {
          at: [1, 2],
          label: "Reminders",
          note: "in progress: B",
          tone: "amber",
        }),
        agent("a", {
          at: [3, 0],
          highlight: true,
          label: "Session A",
          note: "owner",
          tone: "green",
        }),
        agent("b", {
          at: [3, 2],
          highlight: true,
          label: "Session B",
          note: "owner",
          tone: "green",
        }),
        repository("repo", { at: [4, 1], label: "Repository" }),
        link("add", "you", "pay", { label: "adds tasks" }),
        link("dep", "accounts", "pay", { label: "blocks" }),
        link("givea", "accounts", "a", { highlight: true, label: "claimed" }),
        link("giveb", "remind", "b", { highlight: true, label: "claimed" }),
        link("builda", "a", "repo", { label: "builds" }),
        link("buildb", "b", "repo", { label: "builds" }),
        packet("worka", "builda", { label: "accounts", tone: "green" }),
        packet("workb", "buildb", { label: "reminders", tone: "green" })
      ),
    },
    {
      body: [
        {
          at: "accounts",
          text: "Session A completes accounts and stops, but does not close the task. Payment, and each task behind it, now waits until somebody sees this. A wrong status does not mislead only one session now. It blocks a full branch.",
        },
        "You must also install the tracker, keep it the same on each machine, and explain it to each agent in its instructions. And closed still means that a session said so.",
        "We found no measured comparison of the two ways. For one session and a short job, a list in a file is enough.",
      ],
      callout:
        "A task graph earns its upkeep when the plan is long or several sessions share it.",
      changed: [
        "Accounts is built but not closed",
        "Payment stays blocked",
        "Session B has nothing to take",
      ],
      chapter: "trade-off",
      id: "one-more-thing-to-keep-true",
      label: "One more thing to keep true",
      metrics: { double: 0, early: 0, stale: 1, upkeep: "daily" },
      predict: {
        answer:
          "It stays blocked. The tracker reads the status, not the repository, and the status of accounts is still in progress.",
        options: [
          "It becomes ready, because accounts is built",
          "It stays blocked until somebody sees it",
          "The tracker closes accounts itself",
        ],
        question:
          "Session A builds accounts and stops, but does not close the task. What happens to payment?",
        right: 1,
      },
      scene: scene(
        human("you", { at: [0, 1], note: "must notice" }),
        queue("accounts", {
          at: [1, 0],
          highlight: true,
          label: "Accounts",
          note: "built, not closed",
          tone: "red",
        }),
        queue("pay", {
          at: [1, 1],
          label: "Pay online",
          note: "still waits",
          tone: "red",
        }),
        queue("remind", {
          at: [1, 2],
          label: "Reminders",
          note: "closed",
          tone: "green",
        }),
        agent("a", { at: [3, 0], label: "Session A", note: "stopped" }),
        agent("b", { at: [3, 2], label: "Session B", note: "nothing ready" }),
        repository("repo", { at: [4, 1], label: "Repository" }),
        link("add", "you", "pay", { label: "adds tasks" }),
        link("dep", "accounts", "pay", { highlight: true, label: "blocks" }),
        link("givea", "accounts", "a", { dashed: true, label: "claimed" }),
        link("giveb", "remind", "b", { dashed: true, label: "ready" }),
        link("builda", "a", "repo", { label: "builds" }),
        link("buildb", "b", "repo", { label: "builds" })
      ),
    },
    {
      body: [
        "A long written plan fails in three ways: ticks go stale, the order between tasks is lost, and two sessions take the same line.",
        "A task graph gives each task a status, an owner and the tasks it waits for. A tool can then answer what is ready now, and a claim takes a task in one step.",
        "A status is still a claim, and a tracker is one more thing to run. Use it when the plan is long or shared.",
      ],
      callout: "Next: the agent asks a person.",
      changed: [],
      chapter: "recap",
      id: "recap",
      label: "What to keep",
      metrics: { double: 0, early: 0, stale: 0, upkeep: "some" },
      scene: scene(
        human("you", { at: [0, 1] }),
        queue("accounts", { at: [1, 0], label: "Accounts", note: "closed" }),
        queue("pay", { at: [1, 1], label: "Pay online", note: "ready" }),
        queue("remind", { at: [1, 2], label: "Reminders", note: "closed" }),
        agent("a", { at: [3, 0], label: "Session A" }),
        agent("b", { at: [3, 2], label: "Session B" }),
        repository("repo", { at: [4, 1], label: "Repository" }),
        link("add", "you", "pay", { label: "adds tasks" }),
        link("dep", "accounts", "pay", { label: "blocks" }),
        link("givepay", "pay", "a", { label: "ready" }),
        link("builda", "a", "repo", { label: "builds" }),
        link("buildb", "b", "repo", { label: "builds" })
      ),
    },
  ],
  subtitle:
    "Why a long written plan goes stale, and what a tracker with dependencies costs",
  title: "Task graphs or a plan file",
  volatility: "evergreen",
});
