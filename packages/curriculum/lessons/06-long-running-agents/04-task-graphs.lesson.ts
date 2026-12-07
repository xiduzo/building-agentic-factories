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
  minutes: 9,
  module: "06-long-running-agents",
  recall: [
    {
      answer:
        "A claim in one step. The tracker sets the owner and the status together, so a second agent cannot take the same task.",
      options: [
        "A rule to tick a line before the work starts",
        "A claim that takes the task in one step",
        "A separate copy of the plan file for each agent",
      ],
      partly: [
        {
          at: 0,
          why: "An early tick makes the gap smaller. But both agents can still read the file before one tick is there, and one edit can overwrite the other.",
        },
      ],
      question:
        "Two agents read the same plan file, and both start the same task. What was missing?",
      right: 1,
      wrong: [
        {
          at: 2,
          why: "With separate copies, no agent sees the ticks of another agent. More agents then take the same task.",
        },
      ],
    },
    {
      answer:
        "When the plan is long or shared. A tracker answers what is ready now, and prevents two agents on one task.",
      options: [
        "When the plan is long, or several agents share it",
        "When the job matters, also for one agent and a short list",
        "When agents omit their ticks, because it keeps each status true",
      ],
      question:
        "When does a task graph earn its upkeep over a plain plan file?",
      right: 0,
      wrong: [
        {
          at: 1,
          why: "One agent can read a short list in full, and nobody else takes its tasks. The tracker adds only upkeep there.",
        },
        {
          at: 2,
          why: "A tracker does not keep a status true. An agent can leave a task open, as it can leave a line with no tick.",
        },
      ],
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
          text: "An agent reads the file, takes the first open line, builds it and ticks it.",
        },
        "For one agent and a short list, this works well. You can read the plan, and the agent can too.",
      ],
      callout:
        "A plan in a plain text file is the easiest state to start with.",
      chapter: "setup",
      id: "a-plan-with-tick-boxes",
      label: "A plan with tick boxes",
      scene: scene(
        human("you", { at: [0, 1] }),
        instructions("plan", {
          at: [1, 1],
          block: "checklist",
          label: "Plan file",
          note: "tick boxes",
        }),
        agent("a", { at: [3, 0], label: "Agent A" }),
        repository("repo", { at: [3, 1], label: "Repository" }),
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
          text: "The file grows to two hundred lines, because agents add what they find. One agent ticks a line, and then its window is full before the work passes its check. Another agent completes a line and does not tick it.",
        },
        {
          at: "a",
          text: "Now the file says one thing and the repository says another. The next agent relies on the file.",
        },
      ],
      callout:
        "A tick is a sentence that somebody wrote. Nothing keeps it true.",
      chapter: "problem",
      id: "the-ticks-go-stale",
      label: "The ticks become stale",
      lever: {
        goal: {
          found:
            "A tick without the work hides a gap. The next agent relies on the file and skips the line. Nobody builds that line.",
          reading: "skips a line that is not done",
        },
        kind: "choice",
        options: [
          {
            label: "Ticks, then stops early",
            reading: "skips a line that is not done",
            scene: {
              put: [
                packet("line", "reada", {
                  label: "ticked, not done",
                  tone: "red",
                }),
                agent("a", { at: [3, 0], label: "Agent A", note: "skips it" }),
                repository("repo", {
                  at: [3, 1],
                  label: "Repository",
                  note: "line missing",
                  tone: "red",
                }),
              ],
            },
            spot: ["plan"],
          },
          {
            label: "Builds, does not tick",
            reading: "takes a line that is done",
            scene: {
              put: [
                packet("line", "reada", {
                  label: "done, not ticked",
                  tone: "amber",
                }),
                agent("a", {
                  at: [3, 0],
                  label: "Agent A",
                  note: "builds it again",
                }),
                repository("repo", {
                  at: [3, 1],
                  label: "Repository",
                  note: "already there",
                  tone: "amber",
                }),
              ],
            },
            spot: ["repo"],
          },
          {
            label: "Builds, checks, ticks",
            reading: "takes the correct open line",
            scene: {
              put: [
                instructions("plan", {
                  at: [1, 1],
                  block: "checklist",
                  label: "Plan file",
                  note: "true ticks",
                  tone: "green",
                }),
                packet("line", "reada", {
                  label: "next open line",
                  tone: "green",
                }),
                repository("repo", {
                  at: [3, 1],
                  label: "Repository",
                  note: "matches",
                  tone: "green",
                }),
              ],
            },
          },
        ],
        outcome: "The next agent",
        prompt: "The agent before",
        task: "The next agent relies on the file. Pick each case. Find the case in which nobody builds a line.",
      },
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
        agent("a", { at: [3, 0], label: "Agent A", note: "relies on it" }),
        repository("repo", {
          at: [3, 1],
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
          text: "An agent takes payment first and builds it on accounts that do not exist. Later, an agent must build all of it again.",
        },
        "Other work has the same order. In a month-end close, the accruals wait for the bank reconciliation. In a campaign, the landing page waits for legal approval. A flat checklist shows neither.",
      ],
      callout: "A flat list hides which task waits for which.",
      chapter: "problem",
      id: "the-order-is-lost",
      label: "The order is lost",
      predict: {
        answer:
          "Payment. The file does not say that payment needs accounts, and the agent takes the first open line.",
        options: [
          "Accounts, because it sees that payment needs them",
          "Payment, because the file does not give the order",
          "Nothing, because it stops and asks you for the order",
        ],
        question:
          "Payment needs accounts, but the file lists payment above accounts. An agent takes the first open line. What does it build first?",
        right: 1,
        wrong: [
          {
            at: 0,
            why: "Nothing in the file shows that payment needs accounts. An agent sometimes sees it, but you cannot rely on that.",
          },
          {
            at: 2,
            why: "The agent sees a clear instruction and an open line. It has no reason to ask.",
          },
        ],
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
          label: "Agent A",
          note: "payment first",
        }),
        repository("repo", {
          at: [3, 1],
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
          text: "To go faster, you run two agents at the same time. Both agents read the file at the same moment. Both see the same first open line, and both build reminders.",
        },
        {
          at: "plan",
          text: "Then both write their tick into the file, and one edit overwrites the other.",
        },
      ],
      callout:
        "A file cannot tell an agent that another agent already took a task.",
      chapter: "problem",
      id: "two-sessions-one-line",
      label: "Two agents take the same line",
      predict: {
        answer:
          "The same line. Both read the file before a tick is there, so the file cannot tell one agent what the other agent took.",
        options: [
          "Different lines, because the first tick blocks the line",
          "The same line, because no tick is in the file yet",
          "The same line, but the second agent sees the tick and stops",
        ],
        question:
          "You add a second agent. Both agents read the file at the same moment. Which line does each agent take?",
        right: 1,
        wrong: [
          {
            at: 0,
            why: "A tick blocks a line only for an agent that reads later. Here both agents read before the first tick.",
          },
          {
            at: 2,
            why: "The second agent does not read the file again before it starts. It builds the line, and one tick overwrites the other.",
          },
        ],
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
        agent("a", { at: [3, 0], label: "Agent A", note: "reminders" }),
        agent("b", {
          at: [3, 2],
          highlight: true,
          label: "Agent B",
          note: "reminders",
        }),
        repository("repo", {
          at: [3, 1],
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
        "Each agent asks the same question: what is ready now? The answer has three parts.",
        {
          at: "plan",
          text: "With a text plan, each agent must read the full file and find the answer. That uses space in the context each time, and the answer can be wrong.",
        },
      ],
      callout:
        "What is ready now? A plan in prose makes each agent guess the answer.",
      chapter: "insight",
      id: "what-is-ready-now",
      label: "One question, three parts",
      lever: {
        goal: {
          found:
            "A task is ready when three things hold. It is not done, no task that it waits for is open, and no agent has it in progress.",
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
            scene: {
              put: [
                packet("take", "reada", { label: "ready", tone: "green" }),
                agent("a", {
                  at: [3, 0],
                  highlight: true,
                  tone: "green",
                  label: "Agent A",
                  note: "takes it",
                }),
              ],
            },
          },
          {
            on: [0],
            reading: "not ready, because it is done",
            scene: {
              put: [
                packet("take", "reada", { label: "done", tone: "green" }),
                agent("a", { at: [3, 0], label: "Agent A", note: "skips it" }),
              ],
            },
          },
          {
            on: [1],
            reading: "not ready, because it waits",
            scene: {
              put: [
                packet("take", "reada", { label: "waits", tone: "amber" }),
                agent("a", {
                  at: [3, 0],
                  tone: "amber",
                  label: "Agent A",
                  note: "must wait",
                }),
              ],
            },
          },
          {
            on: [2],
            reading: "not ready, because an agent works on it",
            scene: {
              put: [
                packet("take", "reada", { label: "taken by B", tone: "red" }),
                agent("a", {
                  at: [3, 0],
                  label: "Agent A",
                  note: "stays away",
                }),
                agent("b", {
                  at: [3, 2],
                  highlight: true,
                  label: "Agent B",
                  note: "works on it",
                }),
              ],
            },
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
        task: "An agent wants to take this task. Change the switches. Find the one combination that makes the task ready.",
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        instructions("plan", {
          at: [1, 1],
          block: "checklist",
          highlight: true,
          label: "Plan file",
          note: "cannot answer",
        }),
        agent("a", { at: [3, 0], label: "Agent A", note: "what is ready?" }),
        agent("b", { at: [3, 2], label: "Agent B", note: "what is ready?" }),
        repository("repo", { at: [3, 1], label: "Repository" }),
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
          text: "The tracker can now answer the question itself. It lists the open tasks that no agent has in progress and that wait for nothing open.",
        },
      ],
      callout:
        "In a task graph, what is ready now is a query. It is not a reading exercise.",
      chapter: "technique",
      id: "tasks-as-records",
      label: "A status, an owner and what it waits for",
      predict: {
        answer:
          "A status, an owner, and the tasks it waits for. Those answer the three parts of the question: not done, not in progress, and waits for nothing open.",
        options: [
          "A priority, a due date and an estimate of the work",
          "A status, an owner and the tasks it waits for",
          "A status, a full description and the files it changes",
        ],
        question:
          "Agents guess the next task from a long file. What must each task hold, so that a tool can answer what is ready now?",
        right: 1,
        wrong: [
          {
            at: 0,
            why: "A priority says what matters most. It does not say whether a task is free, or whether it waits for another task.",
          },
          {
            at: 2,
            why: "The status shows which tasks are open. Without an owner and the links, the tool cannot see a task in progress or a task that waits.",
          },
        ],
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
        agent("a", { at: [3, 0], label: "Agent A", note: "what is ready?" }),
        agent("b", { at: [3, 2], label: "Agent B" }),
        repository("repo", { at: [3, 1], label: "Repository" }),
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
          text: "Agent A asks what is ready and gets accounts. It claims the task: in one step, the tracker sets the owner and the status in progress.",
        },
        {
          at: "b",
          text: "Agent B asks a moment later. Accounts is in progress, and payment waits for accounts, so agent B gets reminders.",
        },
        "When agent A completes accounts, it closes the task. Nobody edits a plan.",
      ],
      callout: "A claim in one step prevents two agents on the same task.",
      chapter: "solution",
      id: "claim-close-release",
      label: "Claim, close, release",
      lever: {
        goal: {
          found:
            "Payment becomes ready when agent A closes accounts. The tracker finds this from the status and the link.",
          reading: "payment and reminders",
        },
        kind: "switches",
        otherwise: "accounts and reminders",
        outcome: "The tracker lists as ready",
        prompt: "Before agent B asks, agent A",
        rules: [
          {
            on: [1],
            reading: "payment and reminders",
            scene: {
              put: [
                queue("accounts", {
                  at: [1, 0],
                  label: "Accounts",
                  note: "closed",
                  tone: "green",
                }),
                queue("pay", {
                  at: [1, 1],
                  highlight: true,
                  label: "Pay online",
                  note: "ready",
                  tone: "green",
                }),
                queue("remind", {
                  at: [1, 2],
                  label: "Reminders",
                  note: "ready",
                  tone: "green",
                }),
              ],
            },
          },
          {
            on: [0],
            reading: "reminders",
            scene: {
              put: [
                queue("remind", {
                  at: [1, 2],
                  highlight: true,
                  label: "Reminders",
                  note: "ready",
                  tone: "green",
                }),
              ],
            },
          },
          {
            off: [0, 1],
            reading: "accounts and reminders",
            scene: {
              put: [
                queue("accounts", {
                  at: [1, 0],
                  highlight: true,
                  label: "Accounts",
                  note: "ready",
                  tone: "green",
                }),
                queue("remind", {
                  at: [1, 2],
                  label: "Reminders",
                  note: "ready",
                  tone: "green",
                }),
                link("givea", "accounts", "a", { label: "ready" }),
                agent("a", { at: [3, 0], label: "Agent A", note: "no claim" }),
              ],
            },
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
        task: "Agent B asks what is ready. Change what agent A did before that. Find the state in which payment is ready.",
      },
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
          label: "Agent A",
          note: "owner",
          tone: "green",
        }),
        agent("b", {
          at: [3, 2],
          highlight: true,
          label: "Agent B",
          note: "owner",
          tone: "green",
        }),
        repository("repo", { at: [3, 1], label: "Repository" }),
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
          text: "Agent A completes accounts and stops, but does not close the task. Payment, and each task behind it, now waits until somebody sees this. A wrong status does not mislead only one agent now. It blocks a full branch.",
        },
        "You must also install the tracker, keep it the same on each machine, and explain it to each agent in its instructions. And closed still means that an agent said so.",
        "We found no measured comparison of the two ways. For one agent and a short job, a list in a file is enough.",
      ],
      callout:
        "A task graph earns its upkeep when the plan is long or several agents share it.",
      chapter: "trade-off",
      id: "one-more-thing-to-keep-true",
      label: "One more thing to keep true",
      predict: {
        answer:
          "It stays blocked. The tracker reads the status, and the status of accounts is still in progress.",
        options: [
          "It becomes ready, because the tracker sees the new code",
          "It stays blocked, because the status did not change",
          "It becomes ready when the claim of agent A runs out",
        ],
        question:
          "Agent A builds accounts and stops, but does not close the task. What happens to payment?",
        right: 1,
        wrong: [
          {
            at: 0,
            why: "The tracker does not read the repository. It knows only what the agents record.",
          },
          {
            at: 2,
            why: "When a claim ends, accounts becomes open again. Payment waits for accounts to close, so it stays blocked.",
          },
        ],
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
        agent("a", { at: [3, 0], label: "Agent A", note: "stopped" }),
        agent("b", { at: [3, 2], label: "Agent B", note: "nothing ready" }),
        repository("repo", { at: [3, 1], label: "Repository" }),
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
        "A long written plan fails in three ways: ticks become stale, the order between tasks is lost, and two agents take the same line.",
        "A task graph gives each task a status, an owner and the tasks it waits for. A tool can then answer what is ready now, and a claim takes a task in one step.",
        "A status is still a claim, and a tracker is one more thing to run. Use it when the plan is long or shared.",
      ],
      callout: "Next: the agent asks a person.",
      chapter: "recap",
      id: "recap",
      label: "What to keep",
      scene: scene(
        human("you", { at: [0, 1] }),
        queue("accounts", { at: [1, 0], label: "Accounts", note: "closed" }),
        queue("pay", { at: [1, 1], label: "Pay online", note: "ready" }),
        queue("remind", { at: [1, 2], label: "Reminders", note: "closed" }),
        agent("a", { at: [3, 0], label: "Agent A" }),
        agent("b", { at: [3, 2], label: "Agent B" }),
        repository("repo", { at: [3, 1], label: "Repository" }),
        link("add", "you", "pay", { label: "adds tasks" }),
        link("dep", "accounts", "pay", { label: "blocks" }),
        link("givepay", "pay", "a", { label: "ready" }),
        link("builda", "a", "repo", { label: "builds" }),
        link("buildb", "b", "repo", { label: "builds" })
      ),
    },
  ],
  subtitle:
    "Why a long written plan becomes stale, and what a tracker with dependencies costs",
  title: "Task graphs or a plan file",
  volatility: "evergreen",
});
