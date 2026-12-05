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
    { id: "waiting", label: "Agents that wait" },
    { id: "broken", label: "Times the main line broke" },
    { id: "queued", label: "Changes waiting to merge" },
  ],
  minutes: 10,
  module: "07-many-agents",
  recall: [
    {
      answer:
        "A merge queue. Tests on a branch prove the change alone. They say nothing about the change next to it.",
      options: [
        "A lock on the full repository",
        "A merge queue that tests each change together with the changes before it",
        "A second test run on each branch",
      ],
      question:
        "Each of two changes passes its tests on its own branch. Together they break the product. Which part catches this before it reaches the main line?",
      right: 1,
    },
    {
      answer:
        "They become a line. Lock the smallest thing for the shortest time.",
      options: [
        "They become a line: one works, and nine wait",
        "They work at full speed",
        "They clash more often",
      ],
      question:
        "One lock protects the full shared workspace. What happens to ten agents?",
      right: 0,
    },
  ],
  reviewedAt: "2026-12-04",
  steps: [
    {
      body: [
        "Three agents work on the shop in one repository. One shared file lists the open tasks. Each agent picks a task, writes its name next to it and starts.",
        "Each finished change merges into the main line: the version of the code that counts.",
        "You know the first risk from task graphs: two agents read the list in the same second, and both take the same task. The oldest answer to that is a lock.",
      ],
      callout:
        "Agents that share work must agree on two things: who does what, and what goes into the main line.",
      changed: [],
      chapter: "setup",
      id: "one-shared-plan",
      label: "One shared plan, equal agents",
      metrics: { broken: 0, pace: 3, queued: 0, waiting: 0 },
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
      metrics: { broken: 0, pace: 3, queued: 0, waiting: 0 },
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
      metrics: { broken: 0, pace: 1, queued: 0, waiting: 2 },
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
          text: "Task graphs already have the answer to the claim. The tracker sets the owner and the status in one safe step. So lock only that one step, not the plan while an agent thinks.",
        },
        {
          at: "mail",
          text: "Agents also need to tell each other things: a question, a finding, a warning. For these, each agent has a mailbox. A note goes to the agent that it concerns, not into a shared file.",
        },
      ],
      callout:
        "Lock the smallest thing for the shortest time. Send a message, do not share a file.",
      changed: [
        "The plan becomes a task list with safe claims",
        "Each agent gets a mailbox",
        "A note goes from one agent to another",
      ],
      chapter: "technique",
      id: "a-task-list-and-mailboxes",
      label: "Small claims, and a mailbox for the rest",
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
      metrics: { broken: 0, pace: 3, queued: 0, waiting: 0 },
      predict: {
        answer:
          "Only the claim of one task, and only for the moment of the claim. This is the safe claim of a task graph. Agents on different tasks never wait for each other.",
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
        queue("mail", {
          at: [1, 2],
          highlight: true,
          label: "Mailboxes",
          level: 0.2,
        }),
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
          at: "a2",
          text: "The cart agent finds a fault in the gift option: the cart counts the gift price two times. The gift option is the task of another agent.",
        },
        {
          at: "mail",
          text: "The cart agent writes a short note to the gift agent: what it saw, where, and how to see it again. Then it goes back to the cart.",
        },
        {
          at: "a3",
          text: "The gift agent reads the note at its next step and repairs its own work. Each task still has one writer.",
        },
      ],
      callout:
        "A finding goes to the owner of the work. The agent that finds a fault does not repair work that is not its own.",
      changed: [
        "The cart agent finds a fault",
        "A note goes to the gift agent",
        "The owner repairs its own work",
      ],
      chapter: "technique",
      id: "a-note-to-the-owner",
      label: "A note to the owner of the work",
      lever: {
        goal: {
          found:
            "Each note goes into the context of each agent that reads it. A note to the owner reaches the one agent that needs it and costs no other agent anything.",
          reading: "the one agent that needs it reads it",
        },
        kind: "choice",
        options: [
          {
            label: "Every other agent",
            reading: "two agents read it, and one needs it",
            spot: ["a1", "a3"],
          },
          {
            label: "The shared plan",
            reading: "it waits until an agent reads the plan",
            spot: ["tasks"],
          },
          {
            label: "The gift agent",
            reading: "the one agent that needs it reads it",
            spot: ["a3"],
          },
        ],
        outcome: "The result",
        prompt: "The cart agent sends its note to",
        task: "Pick each address for the note. Find the one that reaches the owner and fills no other context.",
      },
      metrics: { broken: 0, pace: 3, queued: 0, waiting: 0 },
      predict: {
        answer:
          "It sends a note to the gift agent. If it repairs the gift option itself, that work has two writers, and their decisions can clash, as with the single writer.",
        options: [
          "It repairs the gift option",
          "It sends a note to the gift agent",
          "It does nothing: not its task",
        ],
        question:
          "The cart agent sees that the cart counts the gift price two times. The gift option is the task of another agent. What does the cart agent do?",
        right: 1,
      },
      scene: scene(
        queue("tasks", { at: [0, 1], label: "Task list", level: 0.6 }),
        queue("mail", {
          at: [1, 2],
          highlight: true,
          label: "Mailboxes",
          level: 0.4,
        }),
        agent("a1", { at: [2, 0], label: "Agent", note: "search" }),
        agent("a2", {
          at: [2, 1],
          highlight: true,
          label: "Agent",
          note: "finds a fault",
        }),
        agent("a3", {
          at: [2, 2],
          highlight: true,
          label: "Agent",
          note: "the owner",
          tone: "green",
        }),
        repository("main", { at: [5, 1], label: "Main line" }),
        link("claim-1", "a1", "tasks", { label: "claims" }),
        link("claim-2", "a2", "tasks", { label: "claims" }),
        link("claim-3", "a3", "tasks", { label: "claims" }),
        link("send", "a2", "mail", { highlight: true, label: "writes" }),
        link("deliver", "mail", "a3", {
          highlight: true,
          label: "to one agent",
        }),
        link("land-1", "a1", "main", { label: "merges" }),
        link("land-2", "a2", "main", { label: "merges" }),
        link("land-3", "a3", "main", { label: "merges" }),
        packet("note", "deliver", { label: "gift price", tone: "blue" })
      ),
    },
    {
      body: [
        {
          at: "a1",
          text: "Now the work really runs in parallel. One agent renames the price field. It sends no note, because it does not know that the gift option reads the old name. Each change passes its tests on its own branch.",
        },
        {
          at: "main",
          text: "Both changes merge. No lines clash, so there is no conflict. But together the changes do not work, and the main line is broken for all agents.",
        },
        "The same happens in a shared budget. One person renames a column. The formula of another person still reads the old name. Each sheet is right alone and wrong together.",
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
      metrics: { broken: 1, pace: 3, queued: 0, waiting: 0 },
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
          text: "The queue tests each change on top of the main line and the changes ahead of it. A change that passes merges in its turn. A change that fails, here the gift option, returns to its agent.",
        },
        "In the budget, the same idea is one change at a time into the master version. Each change is checked against the version that is there now, not against an old copy.",
      ],
      callout:
        "A merge queue tests each change the way it will arrive: together with all changes before it.",
      changed: [
        "A merge queue and its tests stand before the main line",
        "The queue sends the change that fails back",
      ],
      chapter: "solution",
      id: "a-queue-that-merges-one-at-a-time",
      label: "A queue that merges in order",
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
      metrics: { broken: 0, pace: 3, queued: 2, waiting: 0 },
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
        link("test", "mq", "tests", { label: "in order" }),
        link("pass", "tests", "main", { label: "if green" }),
        packet("change-1", "pass", { label: "new name", tone: "green" }),
        packet("change-3", "in-3", { at: 0.2, label: "failed", tone: "red" })
      ),
    },
    {
      body: [
        {
          at: "tests",
          text: "The queue tests several changes at the same time, each on top of the changes ahead of it. But when one change fails, each change behind it must run its tests again, without the failed change.",
        },
        {
          at: "mq",
          text: "One team with hundreds of agents removed its one merge agent, because all work had to pass through it. They accept that the code is broken for short moments, and later work repairs it. They describe it as research.",
        },
        {
          at: "tasks",
          text: `The task list keeps its weak point from task graphs. The makers of one such tool warn that an agent ${fact("m07.task-status-lag")} forgets to mark a task done, and the tasks behind it stay blocked.`,
        },
      ],
      callout:
        "Each way to coordinate is a place where work can wait. Watch the wait, not only the rule.",
      changed: [
        "A change in the queue fails",
        "The changes behind it test again",
        "Agents wait for their turn",
      ],
      chapter: "trade-off",
      id: "the-queue-is-one-lane",
      label: "A failure sends the rest back",
      lever: {
        goal: {
          found:
            "A failure sends each change behind it back to test again. A failure at the end of the queue costs nothing more. Slow tests, or tests that fail often, cost the most in a long queue.",
          reading: 0,
        },
        kind: "dial",
        min: 0,
        outcome: "Changes that must test again",
        prompt: "The change that fails has {{value}} changes behind it.",
        readings: [0, 1, 2, 3, 4, 5, 6],
        start: 3,
        task: "The numbers are an example. Move the change that fails along the queue. Find the place where its failure costs the least.",
      },
      metrics: { broken: 0, pace: 2, queued: 9, waiting: 3 },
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
          label: "in order",
        }),
        link("pass", "tests", "main", { label: "if green" }),
        packet("slow", "test", { label: "waiting", tone: "red" })
      ),
    },
    {
      body: [
        "One lock on a shared plan makes many agents as slow as a few. Lock only the claim of one task.",
        "A mailbox carries the rest. A note goes to the agent that owns the work, and the owner repairs it.",
        "A merge queue tests each change together with the changes ahead of it. It keeps the main line, or the master budget, whole. A failure sends the changes behind it back to test again.",
      ],
      callout:
        "Next: all these agents use tokens. What does the team cost against one agent alone?",
      changed: [],
      chapter: "recap",
      id: "recap",
      label: "What to keep",
      metrics: { broken: 0, pace: 2, queued: 9, waiting: 3 },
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
        link("test", "mq", "tests", { label: "in order" }),
        link("pass", "tests", "main", { label: "if green" })
      ),
    },
  ],
  subtitle:
    "Three ways for agents to stay clear of each other, and where work waits",
  title: "Locks, mailboxes and merge queues",
  volatility: "fast",
});
