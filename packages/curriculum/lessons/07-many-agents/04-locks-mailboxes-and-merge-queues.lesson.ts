import { scene } from "@factories/scene/build";
import {
  agent,
  gate,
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
  id: "locks-mailboxes-and-merge-queues",
  metrics: [
    { id: "pace", label: "Pace, in agents' worth of work" },
    { id: "twice", label: "Tasks done twice" },
    { id: "broken", label: "Times the main line broke" },
    { id: "queued", label: "Changes waiting to merge" },
  ],
  minutes: 10,
  module: "07-many-agents",
  reviewedAt: "2026-12-04",
  steps: [
    {
      body: [
        "Three agents work on the shop in one repository. This time no planner divides the work. One shared file lists the open tasks.",
        "Each agent reads the file, picks a task, writes its name next to the task and starts. Each finished change merges into the main line, the version of the code that counts.",
      ],
      callout:
        "Agents that share work must agree on two things: who does what, and what goes into the main line.",
      changed: [],
      chapter: "setup",
      id: "one-shared-plan",
      label: "One shared plan, equal agents",
      metrics: { broken: 0, pace: 3, queued: 0, twice: 0 },
      scene: scene(
        instructions("plan", {
          at: [0, 1],
          block: "checklist",
          label: "Shared plan",
        }),
        agent("a1", { at: [2, 0], label: "Agent" }),
        agent("a2", { at: [2, 1], label: "Agent" }),
        agent("a3", { at: [2, 2], label: "Agent" }),
        repository("main", { at: [5, 1], label: "Main line" }),
        link("pick-1", "a1", "plan", { label: "picks" }),
        link("pick-2", "a2", "plan", { label: "picks" }),
        link("pick-3", "a3", "plan", { label: "picks" }),
        link("land-1", "a1", "main", { label: "merges" }),
        link("land-2", "a2", "main", { label: "merges" }),
        link("land-3", "a3", "main", { label: "merges" })
      ),
    },
    {
      body: [
        {
          at: "plan",
          text: "Two agents read the file in the same second. Both see that the search task is free. Both write their name. The second save removes the first name.",
        },
        {
          at: "a1",
          text: "Both agents build the search. One of the two results is of no use.",
        },
      ],
      callout:
        "An agent first reads a shared list and then writes to it. Those are two steps, and another agent can act between them.",
      changed: ["Two agents pick the same task", "They do the work twice"],
      chapter: "problem",
      id: "the-same-task-twice",
      label: "Two agents take the same task",
      metrics: { broken: 0, pace: 2, queued: 0, twice: 1 },
      predict: {
        answer:
          "Both agents take the same task. Each agent sees a free task before the other agent writes its name.",
        options: [
          "Both agents take the same task",
          "The file refuses the second reader",
          "The second agent sees the first name",
        ],
        question:
          "Each agent reads the shared file, picks a free task and writes its name next to it. Two agents read the file in the same second. What happens?",
        right: 0,
      },
      scene: scene(
        instructions("plan", {
          at: [0, 1],
          block: "checklist",
          highlight: true,
          label: "Shared plan",
          note: "two names",
          tone: "red",
        }),
        agent("a1", { at: [2, 0], label: "Agent", note: "search" }),
        agent("a2", { at: [2, 1], label: "Agent", note: "search" }),
        agent("a3", { at: [2, 2], label: "Agent", note: "the cart" }),
        repository("main", { at: [5, 1], label: "Main line" }),
        link("pick-1", "a1", "plan", { highlight: true, label: "picks" }),
        link("pick-2", "a2", "plan", { highlight: true, label: "picks" }),
        link("pick-3", "a3", "plan", { label: "picks" }),
        link("land-1", "a1", "main", { label: "merges" }),
        link("land-2", "a2", "main", { label: "merges" }),
        link("land-3", "a3", "main", { label: "merges" }),
        packet("name-1", "pick-1", { label: "mine", tone: "red" }),
        packet("name-2", "pick-2", { label: "mine", tone: "red" })
      ),
    },
    {
      body: [
        {
          at: "lock",
          text: "A lock is like the one key to a meeting room. The agent that holds it can change the plan file. All other agents wait until the key is back.",
        },
        {
          at: "a1",
          text: "An agent takes the lock, reads the plan, writes its name and returns the lock. Now no two agents can claim the same task.",
        },
      ],
      callout:
        "A lock lets one agent at a time change a shared thing. All the others wait.",
      changed: ["A lock stands before the plan", "One agent at a time passes"],
      chapter: "technique",
      id: "a-lock-on-the-plan",
      label: "A lock on the plan",
      metrics: { broken: 0, pace: 3, queued: 0, twice: 0 },
      scene: scene(
        instructions("plan", {
          at: [0, 1],
          block: "checklist",
          label: "Shared plan",
        }),
        gate("lock", { at: [1, 1], highlight: true, label: "Lock" }),
        agent("a1", { at: [2, 0], label: "Agent", note: "has the key" }),
        agent("a2", { at: [2, 1], label: "Agent" }),
        agent("a3", { at: [2, 2], label: "Agent" }),
        repository("main", { at: [5, 1], label: "Main line" }),
        link("try-1", "a1", "lock", { highlight: true, label: "takes" }),
        link("try-2", "a2", "lock", { dashed: true, label: "waits" }),
        link("try-3", "a3", "lock", { dashed: true, label: "waits" }),
        link("hold", "lock", "plan", { label: "one at a time" }),
        link("land-1", "a1", "main", { label: "merges" }),
        link("land-2", "a2", "main", { label: "merges" }),
        link("land-3", "a3", "main", { label: "merges" }),
        packet("name-1", "hold", { label: "mine", tone: "green" })
      ),
    },
    {
      body: [
        {
          at: "a1",
          text: "The lock works while each agent is quick. But an agent keeps the lock while it thinks. Some agents never return it.",
        },
        {
          at: "lock",
          text: `The team that built it this way reports that ${fact("m07.lock-throughput")}. The agents used most of the time to wait.`,
        },
        "They then tried a way without locks. That cost less, they write, but the confusion about shared work stayed.",
      ],
      callout:
        "One lock on everything turns many agents into a line of agents.",
      changed: [
        "One agent holds the lock and thinks",
        "The others stand still",
      ],
      chapter: "problem",
      id: "everyone-waits-for-the-key",
      label: "Everyone waits for the key",
      lever: {
        goal: {
          found:
            "One agent holds the lock, and each other agent waits. More agents add more agents that wait, not more pace.",
          reading: 5,
        },
        kind: "dial",
        min: 1,
        outcome: "Agents that wait for the lock",
        prompt: "Run {{value}} agents with the one lock.",
        readings: [0, 1, 2, 3, 4, 5],
        start: 3,
        task: "The numbers are an example. One agent holds the lock while it thinks. Make the team as large as you can. Find how many agents work and how many wait.",
      },
      metrics: { broken: 0, pace: 1, queued: 0, twice: 0 },
      scene: scene(
        instructions("plan", {
          at: [0, 1],
          block: "checklist",
          label: "Shared plan",
        }),
        gate("lock", {
          at: [1, 1],
          highlight: true,
          label: "Lock",
          note: "held",
          tone: "red",
        }),
        agent("a1", { at: [2, 0], label: "Agent", note: "thinking" }),
        agent("a2", { at: [2, 1], label: "Agent", note: "waiting" }),
        agent("a3", { at: [2, 2], label: "Agent", note: "waiting" }),
        repository("main", { at: [5, 1], label: "Main line" }),
        link("try-1", "a1", "lock", { highlight: true, label: "holds" }),
        link("try-2", "a2", "lock", { dashed: true, label: "waits" }),
        link("try-3", "a3", "lock", { dashed: true, label: "waits" }),
        link("hold", "lock", "plan", { label: "one at a time" }),
        link("land-1", "a1", "main", { dashed: true, label: "merges" }),
        link("land-2", "a2", "main", { dashed: true, label: "merges" }),
        link("land-3", "a3", "main", { dashed: true, label: "merges" }),
        packet("wait-2", "try-2", { at: 0.3, label: "wait", tone: "red" }),
        packet("wait-3", "try-3", { at: 0.3, label: "wait", tone: "red" })
      ),
    },
    {
      body: [
        {
          at: "tasks",
          text: "Divide the one plan into separate tasks. Each task has a state: waiting, in progress or done. A task can also wait for another task.",
        },
        {
          at: "a1",
          text: "An agent claims one task. The harness makes that one step safe, so two agents cannot get the same task. No agent holds a lock while it thinks.",
        },
        {
          at: "mail",
          text: "For all other things, agents write to each other. Each agent has a mailbox, and a note goes to the agent that it concerns.",
        },
      ],
      callout:
        "Lock the smallest thing for the shortest time. Send a message, do not share a file.",
      changed: [
        "The plan becomes a list of separate tasks",
        "Each agent claims one task",
        "A note goes from one agent to another",
      ],
      chapter: "technique",
      id: "a-task-list-and-mailboxes",
      label: "A task list with small claims",
      lever: {
        goal: {
          found:
            "A question concerns one agent, so it goes to the mailbox of that agent. The task list holds only who does what.",
          reading: "a mailbox: a note to that agent",
        },
        kind: "choice",
        options: [
          {
            label: "Take the next task",
            reading: "the task list: one safe claim",
            spot: ["tasks"],
          },
          {
            label: "Ask one agent a question",
            reading: "a mailbox: a note to that agent",
            spot: ["mail"],
          },
          {
            label: "Mark a task done",
            reading: "the task list: a new state",
            spot: ["tasks"],
          },
        ],
        outcome: "This goes to",
        prompt: "An agent wants to",
        task: "Pick each need of an agent. Find the need that does not go to the task list.",
      },
      metrics: { broken: 0, pace: 3, queued: 0, twice: 0 },
      predict: {
        answer:
          "Only the claim of one task, and only for the moment of the claim. Each task is its own item, so agents on different tasks never wait for each other.",
        options: [
          "Only the claim of one task",
          "The whole plan, with a time limit",
          "Nothing: remove the lock",
        ],
        question:
          "One lock on the whole plan makes each agent wait. Two agents must still not take the same task. What can you lock instead?",
        right: 0,
      },
      scene: scene(
        queue("tasks", {
          at: [0, 1],
          highlight: true,
          label: "Task list",
          level: 0.6,
          tone: "green",
        }),
        queue("mail", { at: [1, 2], label: "Mailboxes", level: 0.2 }),
        agent("a1", { at: [2, 0], label: "Agent", note: "search" }),
        agent("a2", { at: [2, 1], label: "Agent", note: "the cart" }),
        agent("a3", { at: [2, 2], label: "Agent", note: "gift option" }),
        repository("main", { at: [5, 1], label: "Main line" }),
        link("claim-1", "a1", "tasks", { label: "claims" }),
        link("claim-2", "a2", "tasks", { label: "claims" }),
        link("claim-3", "a3", "tasks", { label: "claims" }),
        link("send", "a2", "mail", { label: "writes" }),
        link("deliver", "mail", "a3", { label: "to one agent" }),
        link("land-1", "a1", "main", { label: "merges" }),
        link("land-2", "a2", "main", { label: "merges" }),
        link("land-3", "a3", "main", { label: "merges" }),
        packet("note", "deliver", { label: "a note", tone: "blue" })
      ),
    },
    {
      body: [
        {
          at: "a1",
          text: "Now the work really runs in parallel. One agent renames the price field. Another agent adds a gift option that reads the old name. Each change passes its tests on its own branch.",
        },
        {
          at: "main",
          text: "Both changes merge. No lines clash, so there is no conflict. But together the changes do not work, and the main line is broken for all agents.",
        },
      ],
      callout:
        "Tests on a branch prove the change alone. They say nothing about the change next to it.",
      changed: [
        "Two tested changes merge",
        "Together they break the main line",
      ],
      chapter: "problem",
      id: "two-good-changes-break-main",
      label: "Two good changes break the main line",
      metrics: { broken: 1, pace: 3, queued: 0, twice: 0 },
      predict: {
        answer:
          "The main line breaks. Each test run saw one change alone. No test saw the two changes together.",
        options: [
          "The merge reports a conflict",
          "The main line breaks",
          "Both changes work: the tests passed",
        ],
        question:
          "One agent renames the price field. Another agent adds a gift option that reads the old name. Each change passes its tests on its own branch, and no lines clash. What happens after both merge?",
        right: 1,
      },
      scene: scene(
        queue("tasks", { at: [0, 1], label: "Task list", level: 0.4 }),
        queue("mail", { at: [1, 2], label: "Mailboxes", level: 0.2 }),
        agent("a1", { at: [2, 0], label: "Agent", note: "tests pass" }),
        agent("a2", { at: [2, 1], label: "Agent" }),
        agent("a3", { at: [2, 2], label: "Agent", note: "tests pass" }),
        repository("main", {
          at: [5, 1],
          highlight: true,
          label: "Main line",
          note: "broken",
          tone: "red",
        }),
        link("claim-1", "a1", "tasks", { label: "claims" }),
        link("claim-2", "a2", "tasks", { label: "claims" }),
        link("claim-3", "a3", "tasks", { label: "claims" }),
        link("send", "a2", "mail", { label: "writes" }),
        link("deliver", "mail", "a3", { label: "to one agent" }),
        link("land-1", "a1", "main", { highlight: true, label: "merges" }),
        link("land-2", "a2", "main", { label: "merges" }),
        link("land-3", "a3", "main", { highlight: true, label: "merges" }),
        packet("change-1", "land-1", { label: "new name", tone: "red" }),
        packet("change-3", "land-3", { label: "old name", tone: "red" })
      ),
    },
    {
      body: [
        {
          at: "mq",
          text: "Put a merge queue before the main line. A finished change does not merge at once. It joins the queue.",
        },
        {
          at: "tests",
          text: "The queue tests each change on top of the main line and the changes ahead of it. If the tests pass, the change merges. If they fail, the change leaves the queue and returns to its agent.",
        },
        {
          at: "a3",
          text: "The gift option now fails in the queue, before it can break the main line.",
        },
      ],
      callout:
        "A merge queue tests each change the way it will arrive: together with all changes before it.",
      changed: [
        "A merge queue and its tests stand before the main line",
        "The queue sends the change that fails back",
      ],
      chapter: "solution",
      id: "a-queue-that-merges-one-at-a-time",
      label: "A queue that merges one at a time",
      lever: {
        goal: {
          found:
            "The queue tests a change together with the changes ahead of it. So the later change of the two fails, and the main line stays whole.",
          reading: "the gift option merges, and the rename goes back",
        },
        kind: "choice",
        options: [
          {
            label: "Rename, then gift option",
            reading: "the rename merges, and the gift option goes back",
            spot: ["a3"],
          },
          {
            label: "Gift option, then rename",
            reading: "the gift option merges, and the rename goes back",
            spot: ["a1"],
          },
        ],
        outcome: "The result",
        prompt: "The order in the queue is",
        task: "Change the order of the two changes in the queue. Find which change the queue sends back each time.",
      },
      metrics: { broken: 0, pace: 3, queued: 2, twice: 0 },
      scene: scene(
        queue("tasks", { at: [0, 1], label: "Task list", level: 0.4 }),
        queue("mail", { at: [1, 2], label: "Mailboxes", level: 0.2 }),
        agent("a1", { at: [2, 0], label: "Agent" }),
        agent("a2", { at: [2, 1], label: "Agent" }),
        agent("a3", { at: [2, 2], label: "Agent", note: "sent back" }),
        queue("mq", {
          at: [3, 1],
          highlight: true,
          label: "Merge queue",
          level: 0.3,
          tone: "green",
        }),
        gate("tests", {
          at: [4, 1],
          highlight: true,
          label: "Tests",
          tone: "green",
        }),
        repository("main", { at: [5, 1], label: "Main line", note: "whole" }),
        link("claim-1", "a1", "tasks", { label: "claims" }),
        link("claim-2", "a2", "tasks", { label: "claims" }),
        link("claim-3", "a3", "tasks", { label: "claims" }),
        link("send", "a2", "mail", { label: "writes" }),
        link("deliver", "mail", "a3", { label: "to one agent" }),
        link("in-1", "a1", "mq", { label: "joins" }),
        link("in-2", "a2", "mq", { label: "joins" }),
        link("in-3", "a3", "mq", { label: "joins" }),
        link("test", "mq", "tests", { label: "one at a time" }),
        link("pass", "tests", "main", { label: "if green" }),
        packet("change-1", "pass", { label: "new name", tone: "green" }),
        packet("change-3", "in-3", { at: 0.2, label: "failed", tone: "red" })
      ),
    },
    {
      body: [
        {
          at: "tests",
          text: "Each change now waits for a full test run. If the tests are slow, or fail often, the queue grows faster than it empties.",
        },
        {
          at: "mq",
          text: "One team with hundreds of agents removed its one merge agent for this reason. They accept that the code is broken for short moments, and later work repairs it. They describe it as research, not a product.",
        },
        {
          at: "tasks",
          text: "The task list has a weak point too. The makers of one such tool warn that an agent sometimes forgets to mark a task done. Then the tasks that wait for it stay blocked.",
        },
      ],
      callout:
        "Each way to coordinate is a place where work can wait. Watch the wait, not only the rule.",
      changed: ["The merge queue fills", "Agents wait for their turn"],
      chapter: "trade-off",
      id: "the-queue-is-one-lane",
      label: "The queue is one lane",
      lever: {
        goal: {
          found:
            "The queue merges one change for each test run. It stays level only when changes arrive no faster than the tests finish.",
          reading: 0,
        },
        kind: "dial",
        min: 1,
        outcome: "Changes added to the wait in each test run",
        prompt: "During one test run, {{value}} changes join the queue.",
        readings: [0, 1, 2, 3, 4],
        start: 3,
        task: "The numbers are an example. One change leaves the queue for each test run. Find the rate at which the queue stops its growth.",
      },
      metrics: { broken: 0, pace: 2, queued: 9, twice: 0 },
      scene: scene(
        queue("tasks", { at: [0, 1], label: "Task list", level: 0.4 }),
        queue("mail", { at: [1, 2], label: "Mailboxes", level: 0.2 }),
        agent("a1", { at: [2, 0], label: "Agent", note: "waiting" }),
        agent("a2", { at: [2, 1], label: "Agent", note: "waiting" }),
        agent("a3", { at: [2, 2], label: "Agent", note: "waiting" }),
        queue("mq", {
          at: [3, 1],
          highlight: true,
          label: "Merge queue",
          level: 0.95,
          note: "full",
          tone: "red",
        }),
        gate("tests", { at: [4, 1], label: "Tests", note: "slow" }),
        repository("main", { at: [5, 1], label: "Main line" }),
        link("claim-1", "a1", "tasks", { label: "claims" }),
        link("claim-2", "a2", "tasks", { label: "claims" }),
        link("claim-3", "a3", "tasks", { label: "claims" }),
        link("send", "a2", "mail", { label: "writes" }),
        link("deliver", "mail", "a3", { label: "to one agent" }),
        link("in-1", "a1", "mq", { label: "joins" }),
        link("in-2", "a2", "mq", { label: "joins" }),
        link("in-3", "a3", "mq", { label: "joins" }),
        link("test", "mq", "tests", {
          highlight: true,
          label: "one at a time",
        }),
        link("pass", "tests", "main", { label: "if green" }),
        packet("slow", "test", { label: "waiting", tone: "red" })
      ),
    },
    {
      body: [
        "One lock on a shared plan makes many agents as slow as a few.",
        "A task list with small claims says who does what. Messages carry the other things.",
        "A merge queue tests each change together with the changes ahead of it and merges one at a time. It keeps the main line whole, and it makes changes wait.",
      ],
      callout:
        "Next: all these agents use tokens. What does the team cost against one agent alone?",
      changed: [],
      chapter: "recap",
      id: "recap",
      label: "What to keep",
      metrics: { broken: 0, pace: 2, queued: 9, twice: 0 },
      scene: scene(
        queue("tasks", { at: [0, 1], label: "Task list", level: 0.4 }),
        queue("mail", { at: [1, 2], label: "Mailboxes", level: 0.2 }),
        agent("a1", { at: [2, 0], label: "Agent" }),
        agent("a2", { at: [2, 1], label: "Agent" }),
        agent("a3", { at: [2, 2], label: "Agent" }),
        queue("mq", { at: [3, 1], label: "Merge queue", level: 0.5 }),
        gate("tests", { at: [4, 1], label: "Tests" }),
        repository("main", { at: [5, 1], label: "Main line" }),
        link("claim-1", "a1", "tasks", { label: "claims" }),
        link("claim-2", "a2", "tasks", { label: "claims" }),
        link("claim-3", "a3", "tasks", { label: "claims" }),
        link("send", "a2", "mail", { label: "writes" }),
        link("deliver", "mail", "a3", { label: "to one agent" }),
        link("in-1", "a1", "mq", { label: "joins" }),
        link("in-2", "a2", "mq", { label: "joins" }),
        link("in-3", "a3", "mq", { label: "joins" }),
        link("test", "mq", "tests", { label: "one at a time" }),
        link("pass", "tests", "main", { label: "if green" })
      ),
    },
  ],
  subtitle:
    "Three ways for agents to stay clear of each other, and where work waits",
  title: "Locks, mailboxes and merge queues",
  volatility: "fast",
});
