import { scene } from "@factories/scene/build";
import {
  agent,
  check,
  guardrail,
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
  minutes: 11,
  module: "07-many-agents",
  recall: [
    {
      answer:
        "A merge queue. It tests each change together with the changes before it, so it sees the two changes side by side before they reach the shared version.",
      options: [
        "A lock on the shared version while an agent works",
        "A queue that tests each change on top of the last",
        "A second test run of each change on its own",
        "A reviewer agent that reads each change alone",
      ],
      partly: [
        {
          at: 0,
          why: "A lock does keep the two changes apart. But each other agent then waits while one agent works, and the team has the pace of one agent.",
        },
      ],
      question:
        "Two agents each finish a change. Each change passes its own tests. Together the changes break the product. What catches this before the shared version breaks?",
      right: 1,
      wrong: [
        {
          at: 2,
          why: "A second run gives the same result as the first. It still tests one change with no sign of the change next to it.",
        },
        {
          at: 3,
          why: "The reviewer sees one change, and each change is right alone. The fault exists only when the two changes are together.",
        },
      ],
    },
    {
      answer:
        "The team works at the pace of one agent. An agent holds the lock for as long as it thinks, so the others wait in a line. Lock the smallest thing for the shortest time.",
      options: [
        "The team works at the pace of one agent",
        "The team works at full pace, with no clashes",
        "The team loses a little time at each claim",
      ],
      question:
        "One lock protects a whole shared plan. An agent holds the lock while it thinks. What happens to a team of ten agents?",
      right: 0,
      wrong: [
        {
          at: 1,
          why: "The lock does prevent clashes. But only the agent that holds it can work, so the team does not have its full pace.",
        },
        {
          at: 2,
          why: "That is true for a lock that an agent holds for a moment. Here the agent holds it while it thinks, and that is most of the time.",
        },
      ],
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
        "Agents that share work must agree on two things: who does what, and what enters the main line.",
      chapter: "setup",
      id: "one-shared-plan",
      label: "One shared plan, equal agents",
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
        "A guardrail is not only a rule in a harness. A system around the agents can also stop an action before it occurs. A lock does that.",
      ],
      callout:
        "A lock is a guardrail. It stops a second agent before it writes, so one agent at a time changes a shared thing.",
      chapter: "technique",
      id: "a-lock-on-the-plan",
      label: "A lock on the plan",
      scene: scene(
        instructions("plan", {
          at: [0, 1],
          block: "checklist",
          label: "Shared plan",
        }),
        guardrail("lock", { at: [1, 1], highlight: true, label: "Lock" }),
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
          text: "The lock works while each agent is quick. But an agent keeps the lock while it thinks. Some agents do not return it.",
        },
        {
          at: "lock",
          text: `The team that built it this way reports that ${fact("m07.lock-throughput")}. The agents used most of the time to wait.`,
        },
        "They then tried a way without locks. That cost less, they write, but the confusion about shared work stayed.",
      ],
      callout:
        "With one lock on everything, many agents become a line of agents.",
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
        scenes: [
          {
            from: 1,
            put: [
              guardrail("lock", {
                at: [1, 1],
                highlight: true,
                label: "Lock",
                note: "nobody waits",
                tone: "green",
              }),
            ],
            take: ["a2", "a3"],
          },
          {
            from: 2,
            put: [
              guardrail("lock", {
                at: [1, 1],
                highlight: true,
                label: "Lock",
                note: "one waits",
                tone: "red",
              }),
            ],
            take: ["a3"],
          },
          {
            from: 3,
            put: [
              guardrail("lock", {
                at: [1, 1],
                highlight: true,
                label: "Lock",
                note: "two wait",
                tone: "red",
              }),
            ],
          },
          {
            from: 4,
            put: [
              guardrail("lock", {
                at: [1, 1],
                highlight: true,
                label: "Lock",
                note: "three wait",
                tone: "red",
              }),
              agent("a4", { at: [2, 3], label: "Agent", note: "waits" }),
              link("try-4", "a4", "lock", { dashed: true, label: "waits" }),
              packet("wait-4", "try-4", {
                at: 0.3,
                label: "wait",
                tone: "red",
              }),
            ],
          },
          {
            from: 5,
            put: [
              guardrail("lock", {
                at: [1, 1],
                highlight: true,
                label: "Lock",
                note: "four wait",
                tone: "red",
              }),
              agent("a4", { at: [2, 3], label: "Agent", note: "waits" }),
              link("try-4", "a4", "lock", { dashed: true, label: "waits" }),
              packet("wait-4", "try-4", {
                at: 0.3,
                label: "wait",
                tone: "red",
              }),
              agent("a5", { at: [3, 0], label: "Agent", note: "waits" }),
              link("try-5", "a5", "lock", { dashed: true, label: "waits" }),
              packet("wait-5", "try-5", {
                at: 0.3,
                label: "wait",
                tone: "red",
              }),
            ],
          },
          {
            from: 6,
            put: [
              guardrail("lock", {
                at: [1, 1],
                highlight: true,
                label: "Lock",
                note: "five wait",
                tone: "red",
              }),
              agent("a4", { at: [2, 3], label: "Agent", note: "waits" }),
              link("try-4", "a4", "lock", { dashed: true, label: "waits" }),
              packet("wait-4", "try-4", {
                at: 0.3,
                label: "wait",
                tone: "red",
              }),
              agent("a5", { at: [3, 0], label: "Agent", note: "waits" }),
              link("try-5", "a5", "lock", { dashed: true, label: "waits" }),
              packet("wait-5", "try-5", {
                at: 0.3,
                label: "wait",
                tone: "red",
              }),
              agent("a6", { at: [3, 2], label: "Agent", note: "waits" }),
              link("try-6", "a6", "lock", { dashed: true, label: "waits" }),
              packet("wait-6", "try-6", {
                at: 0.3,
                label: "wait",
                tone: "red",
              }),
            ],
          },
        ],
        start: 3,
        task: "The numbers are an example. One agent holds the lock while it thinks. Make the team as large as you can. Find how many agents work and how many wait.",
      },
      scene: scene(
        instructions("plan", {
          at: [0, 1],
          block: "checklist",
          label: "Shared plan",
        }),
        guardrail("lock", {
          at: [1, 1],
          highlight: true,
          label: "Lock",
          note: "held",
          tone: "red",
        }),
        agent("a1", { at: [2, 0], label: "Agent", note: "thinks" }),
        agent("a2", { at: [2, 1], label: "Agent", note: "waits" }),
        agent("a3", { at: [2, 2], label: "Agent", note: "waits" }),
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
            scene: {
              put: [
                link("claim-1", "a1", "tasks", {
                  highlight: true,
                  label: "claims",
                }),
                packet("claim", "claim-1", {
                  label: "next task",
                  tone: "green",
                }),
              ],
              take: ["note"],
            },
            spot: ["tasks"],
          },
          {
            label: "Ask one agent a question",
            reading: "a mailbox: a note to that agent",
            scene: {
              put: [
                link("send", "a2", "mail", {
                  highlight: true,
                  label: "writes",
                }),
                link("deliver", "mail", "a3", {
                  highlight: true,
                  label: "to one agent",
                }),
                packet("note", "deliver", {
                  label: "a question",
                  tone: "blue",
                }),
              ],
            },
            spot: ["mail"],
          },
          {
            label: "Mark a task done",
            reading: "the task list: a new state",
            scene: {
              put: [
                link("claim-3", "a3", "tasks", {
                  highlight: true,
                  label: "claims",
                }),
                packet("claim", "claim-3", { label: "done", tone: "green" }),
                queue("tasks", {
                  at: [0, 1],
                  highlight: true,
                  label: "Task list",
                  level: 0.4,
                  note: "new state",
                  tone: "green",
                }),
              ],
              take: ["note"],
            },
            spot: ["tasks"],
          },
        ],
        outcome: "This goes to",
        prompt: "An agent wants to",
        task: "Pick each need of an agent. Find the need that does not go to the task list.",
      },
      predict: {
        answer:
          "Only the claim of one task, and only for the moment of the claim. This is the safe claim of a task graph. Agents on different tasks never wait for each other.",
        options: [
          "Only the claim of one task, for a moment",
          "The whole plan, with a time limit",
          "Nothing: repair a double claim later",
        ],
        partly: [
          {
            at: 1,
            why: "A time limit frees a lock that an agent never returns. But each agent still waits while another agent holds the whole plan.",
          },
        ],
        question:
          "One lock on the whole plan makes each agent wait. Two agents must still not take the same task. What can you lock instead?",
        right: 0,
        wrong: [
          {
            at: 2,
            why: "With no lock, two agents take the same task and do the work two times. The repair comes after the waste.",
          },
        ],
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
          text: "The cart agent writes a short note to the gift agent: what it saw, where, and how to see it again. Then it returns to the cart.",
        },
        {
          at: "a3",
          text: "The gift agent reads the note at its next step and repairs its own work. Each task still has one writer.",
        },
      ],
      callout:
        "A finding goes to the owner of the work. The agent that finds a fault does not repair work that is not its own.",
      chapter: "technique",
      id: "a-note-to-the-owner",
      label: "A note to the owner of the work",
      lever: {
        goal: {
          found:
            "Each note enters the context of each agent that reads it. A note to the owner reaches the one agent that needs it and costs no other agent anything.",
          reading: "the one agent that needs it reads it",
        },
        kind: "choice",
        options: [
          {
            label: "Every other agent",
            reading: "two agents read it, and one needs it",
            scene: {
              put: [
                agent("a1", {
                  at: [2, 0],
                  highlight: true,
                  label: "Agent",
                  note: "not mine",
                  tone: "red",
                }),
                link("deliver-1", "mail", "a1", {
                  highlight: true,
                  label: "to all",
                }),
                packet("note-1", "deliver-1", {
                  label: "gift price",
                  tone: "red",
                }),
              ],
            },
            spot: ["a1", "a3"],
          },
          {
            label: "The shared plan",
            reading: "it waits until an agent reads the plan",
            scene: {
              put: [
                queue("tasks", {
                  at: [0, 1],
                  highlight: true,
                  label: "Task list",
                  level: 0.6,
                  note: "waits here",
                  tone: "red",
                }),
                link("post", "a2", "tasks", {
                  highlight: true,
                  label: "writes",
                }),
                link("deliver", "mail", "a3", {
                  dashed: true,
                  label: "to one agent",
                }),
                packet("note", "post", { label: "gift price", tone: "red" }),
              ],
            },
            spot: ["tasks"],
          },
          {
            label: "The gift agent",
            reading: "the one agent that needs it reads it",
            scene: {
              put: [
                agent("a3", {
                  at: [2, 2],
                  highlight: true,
                  label: "Agent",
                  note: "repairs it",
                  tone: "green",
                }),
              ],
            },
            spot: ["a3"],
          },
        ],
        outcome: "The result",
        prompt: "The cart agent sends its note to",
        task: "Pick each address for the note. Find the one that reaches the owner and fills no other context.",
      },
      predict: {
        answer:
          "It sends a note to the gift agent. The owner repairs its own work, so the task keeps one writer, and the note reaches the one agent that needs it.",
        options: [
          "It repairs the fault in the gift option",
          "It sends a note to the gift agent",
          "It writes the fault in the shared plan",
        ],
        question:
          "The cart agent sees that the cart counts the gift price two times. The fault is in the gift option, and that is the task of another agent. What is the best step for the cart agent?",
        partly: [
          {
            at: 2,
            why: "This keeps one writer for the gift option, and the fault is on record. But a finding there waits until some agent reads the plan, and possibly the owner never reads it.",
          },
        ],
        right: 1,
        wrong: [
          {
            at: 0,
            why: "The gift option then has two writers. The gift agent does not know about the repair, and the decisions of the two can clash.",
          },
        ],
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
      chapter: "problem",
      id: "two-good-changes-break-main",
      label: "Two good changes break the main line",
      predict: {
        answer:
          "The main line breaks, and nothing warns you. Each test run saw one change alone. No test saw the two changes together.",
        options: [
          "The merge stops and reports a conflict",
          "The main line breaks, with no warning",
          "The main line works, as the tests showed",
          "The second merge fails its tests and stops",
        ],
        question:
          "One agent renames the price field. Another agent adds a gift option that reads the old name. Each change passes its tests on its own branch, and no lines clash. What happens after both merge?",
        right: 1,
        wrong: [
          {
            at: 0,
            why: "A merge reports a conflict only when two changes touch the same lines. These changes are in different places.",
          },
          {
            at: 2,
            why: "Each test ran on one change alone. A test of the gift option did not know about the new name of the price field.",
          },
          {
            at: 3,
            why: "Nothing here runs the tests again at the merge. Each test ran before the merge, on one change alone.",
          },
        ],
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
        "In the budget, the same idea is one change at a time into the master version. A check compares each change with the version that is there now, not with an old copy.",
      ],
      callout:
        "A merge queue tests each change the way it will arrive: together with all changes before it.",
      chapter: "solution",
      id: "a-queue-that-merges-one-at-a-time",
      label: "A queue that merges in order",
      lever: {
        goal: {
          found:
            "The queue tests a change together with the changes ahead of it. So the later change of the two fails, and the main line stays whole.",
          reading: "the gift option merges, and the rename returns",
        },
        kind: "choice",
        options: [
          {
            label: "Rename, then gift option",
            reading: "the rename merges, and the gift option returns",
            spot: ["a3"],
          },
          {
            label: "Gift option, then rename",
            reading: "the gift option merges, and the rename returns",
            scene: {
              put: [
                agent("a1", { at: [2, 0], label: "Agent", note: "returned" }),
                agent("a3", { at: [2, 2], label: "Agent" }),
                packet("change-1", "in-1", {
                  at: 0.2,
                  label: "failed",
                  tone: "red",
                }),
                packet("change-3", "pass", {
                  label: "gift option",
                  tone: "green",
                }),
              ],
            },
            spot: ["a1"],
          },
        ],
        outcome: "The result",
        prompt: "The order in the queue is",
        task: "Change the order of the two changes in the queue. Find which change the queue returns each time.",
      },
      scene: scene(
        queue("tasks", { at: [0, 1], label: "Task list", level: 0.4 }),
        queue("mail", { at: [1, 2], label: "Mailboxes", level: 0.2 }),
        agent("a1", { at: [2, 0], label: "Agent" }),
        agent("a2", { at: [2, 1], label: "Agent" }),
        agent("a3", { at: [2, 2], label: "Agent", note: "returned" }),
        queue("mq", {
          at: [3, 1],
          highlight: true,
          label: "Merge queue",
          level: 0.3,
          tone: "green",
        }),
        check("tests", {
          at: [4, 1],
          highlight: true,
          label: "Tests pass?",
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
          text: "A queue can test several changes at the same time, each on top of the changes ahead of it. But when one change fails, each change behind it must run its tests again, without the failed change.",
        },
        {
          at: "mq",
          text: "One team with hundreds of agents removed its one merge agent, because all work had to pass through it. They accept a small, steady rate of errors, and later work repairs them. They describe it as research.",
        },
        {
          at: "tasks",
          text: `The task list keeps its weak point from task graphs. The makers of one such tool warn that an agent ${fact("m07.task-status-lag")} does not mark a task done, and the tasks behind it stay blocked.`,
        },
      ],
      callout:
        "Each way to coordinate is a place where work can wait. Watch the wait, not only the rule.",
      chapter: "trade-off",
      id: "the-queue-is-one-lane",
      label: "A failure makes the rest test again",
      lever: {
        goal: {
          found:
            "A failure makes each change behind it test again. A failure at the end of the queue costs nothing more. Slow tests, or tests that fail often, cost the most in a long queue.",
          reading: 0,
        },
        kind: "dial",
        min: 0,
        outcome: "Changes that must test again",
        follow: { note: "{{value}} test again", part: "mq" },
        prompt: "The change that fails has {{value}} changes behind it.",
        readings: [0, 1, 2, 3, 4, 5, 6],
        scenes: [
          {
            from: 0,
            put: [
              check("tests", {
                at: [4, 1],
                label: "Tests pass?",
                note: "no extra run",
                tone: "green",
              }),
            ],
            take: ["slow"],
          },
          {
            from: 1,
            put: [packet("slow", "test", { label: "test again", tone: "red" })],
          },
          {
            from: 4,
            put: [
              check("tests", {
                at: [4, 1],
                highlight: true,
                label: "Tests pass?",
                note: "very slow",
                tone: "red",
              }),
              packet("slow", "test", { label: "test again", tone: "red" }),
            ],
          },
        ],
        start: 3,
        task: "The numbers are an example. Move the change that fails along the queue. Find the place where its failure costs the least.",
      },
      scene: scene(
        queue("tasks", { at: [0, 1], label: "Task list", level: 0.4 }),
        queue("mail", { at: [1, 2], label: "Mailboxes", level: 0.2 }),
        agent("a1", { at: [2, 0], label: "Agent", note: "waits" }),
        agent("a2", { at: [2, 1], label: "Agent", note: "waits" }),
        agent("a3", { at: [2, 2], label: "Agent", note: "waits" }),
        queue("mq", {
          at: [3, 1],
          highlight: true,
          label: "Merge queue",
          level: 0.95,
          note: "full",
          tone: "red",
        }),
        check("tests", { at: [4, 1], label: "Tests pass?", note: "slow" }),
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
        packet("slow", "test", { label: "waits", tone: "red" })
      ),
    },
    {
      body: [
        {
          at: "tasks",
          text: "The three parts also work outside code. Three agents keep the product catalogue of a shop. Before an agent changes a row, it claims that row. This is a lock on one row, as when one person checks out a document.",
        },
        {
          at: "mail",
          text: "The bundle agent sees a wrong weight in a description. Descriptions are the task of another agent. So the bundle agent changes nothing there. It sends a note to the owner.",
        },
        {
          at: "mq",
          text: "One agent removes a lamp that the shop no longer sells. Another agent adds that lamp to a summer bundle. One editor takes the changes in order and compares each with the newest catalogue. The bundle fails and returns to its agent.",
        },
      ],
      callout:
        "A claim on one row, a note to the owner and one editor who takes the changes in order: these protect any shared document.",
      chapter: "insight",
      id: "the-same-parts-for-a-catalogue",
      label: "The same parts for a product catalogue",
      lever: {
        goal: {
          found:
            "A fault in the work of another agent goes to the owner as a note. The agent that sees the fault changes nothing in a row that is not its own.",
          reading: "a mailbox: a note to the owner",
        },
        kind: "choice",
        options: [
          {
            label: "Change one of its rows",
            reading: "a claim: a lock on one row",
            scene: {
              put: [
                queue("tasks", {
                  at: [0, 1],
                  highlight: true,
                  label: "Claimed rows",
                  level: 0.6,
                  note: "one row",
                  tone: "green",
                }),
                link("claim-1", "a1", "tasks", {
                  highlight: true,
                  label: "claims",
                }),
                packet("claim", "claim-1", { label: "my row", tone: "green" }),
              ],
              take: ["note"],
            },
            spot: ["tasks"],
          },
          {
            label: "Report a fault in a row",
            reading: "a mailbox: a note to the owner",
            scene: {
              put: [
                link("send", "a2", "mail", {
                  highlight: true,
                  label: "writes",
                }),
                link("deliver", "mail", "a3", {
                  highlight: true,
                  label: "to the owner",
                }),
                agent("a3", {
                  at: [2, 2],
                  highlight: true,
                  label: "Agent",
                  note: "repairs it",
                  tone: "green",
                }),
              ],
            },
            spot: ["mail"],
          },
          {
            label: "Add a finished change",
            reading: "the queue: a check on the newest version",
            scene: {
              put: [
                queue("mq", {
                  at: [3, 1],
                  highlight: true,
                  label: "Changes in order",
                  level: 0.5,
                  tone: "green",
                }),
                check("tests", {
                  at: [4, 1],
                  highlight: true,
                  label: "Editor check",
                  note: "newest version",
                  tone: "green",
                }),
                link("test", "mq", "tests", {
                  highlight: true,
                  label: "in order",
                }),
              ],
              take: ["note"],
            },
            spot: ["mq", "tests"],
          },
        ],
        outcome: "This goes to",
        prompt: "An agent wants to",
        task: "Pick each thing that an agent wants to do. Find the one that changes nothing in the catalogue.",
      },
      predict: {
        answer:
          "The editor compares each change with the newest catalogue. The lamp is gone from that version, so the bundle fails before it reaches the catalogue.",
        options: [
          "Compare each change with the morning version",
          "Compare each change with the newest version",
          "Lock the catalogue while an agent works",
        ],
        partly: [
          {
            at: 2,
            why: "A lock does keep the two changes apart. But then one agent works on the catalogue and each other agent waits.",
          },
        ],
        question:
          "One agent removes a lamp from the catalogue. Another agent adds that lamp to a summer bundle. Each change is right against the catalogue of this morning. How does the editor catch the fault?",
        right: 1,
        wrong: [
          {
            at: 0,
            why: "The morning version still holds the lamp, so each change passes there. The fault shows only against a version without the lamp.",
          },
        ],
      },
      scene: scene(
        queue("tasks", {
          at: [0, 1],
          highlight: true,
          label: "Claimed rows",
          level: 0.4,
        }),
        queue("mail", {
          at: [1, 2],
          highlight: true,
          label: "Mailboxes",
          level: 0.2,
        }),
        agent("a1", { at: [2, 0], label: "Agent", note: "product list" }),
        agent("a2", { at: [2, 1], label: "Agent", note: "bundles" }),
        agent("a3", { at: [2, 2], label: "Agent", note: "descriptions" }),
        queue("mq", {
          at: [3, 1],
          highlight: true,
          label: "Changes in order",
          level: 0.3,
        }),
        check("tests", { at: [4, 1], label: "Editor check" }),
        repository("main", {
          at: [5, 1],
          block: "table",
          label: "Catalogue",
          note: "whole",
        }),
        link("claim-1", "a1", "tasks", { label: "claims" }),
        link("claim-2", "a2", "tasks", { label: "claims" }),
        link("claim-3", "a3", "tasks", { label: "claims" }),
        link("send", "a2", "mail", { label: "writes" }),
        link("deliver", "mail", "a3", { label: "to the owner" }),
        link("in-1", "a1", "mq", { label: "joins" }),
        link("in-2", "a2", "mq", { label: "joins" }),
        link("in-3", "a3", "mq", { label: "joins" }),
        link("test", "mq", "tests", { label: "in order" }),
        link("pass", "tests", "main", { label: "if it fits" }),
        packet("note", "deliver", { label: "wrong weight", tone: "blue" }),
        packet("change-1", "pass", { label: "lamp removed", tone: "green" }),
        packet("change-2", "in-2", {
          at: 0.2,
          label: "bundle fails",
          tone: "red",
        })
      ),
    },
    {
      body: [
        "A lock is a guardrail before the write. One lock on a shared plan makes many agents as slow as a few. Lock only the claim of one task.",
        "A mailbox carries the rest. A note goes to the agent that owns the work, and the owner repairs it.",
        "A merge queue is a check after the work. It tests each change together with the changes ahead of it. It keeps the main line, or a shared catalogue, whole. A failure makes the changes behind it test again.",
      ],
      callout:
        "Next: all these agents use tokens. What does the team cost against one agent alone?",
      chapter: "recap",
      id: "recap",
      label: "What to keep",
      scene: scene(
        queue("tasks", { at: [0, 1], label: "Task list", level: 0.4 }),
        queue("mail", { at: [1, 2], label: "Mailboxes", level: 0.2 }),
        agent("a1", { at: [2, 0], label: "Agent" }),
        agent("a2", { at: [2, 1], label: "Agent" }),
        agent("a3", { at: [2, 2], label: "Agent" }),
        queue("mq", { at: [3, 1], label: "Merge queue", level: 0.5 }),
        check("tests", { at: [4, 1], label: "Tests pass?" }),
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
  subtitle: "Three ways for agents to avoid clashes, and where work waits",
  title: "Locks, mailboxes and merge queues",
  volatility: "fast",
});
