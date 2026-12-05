import { scene } from "@factories/scene/build";
import {
  agent,
  human,
  link,
  packet,
  queue,
  repository,
  script,
  system,
} from "@factories/scene/kit";
import { defineLesson } from "../../src/define-lesson.ts";
import { fact } from "../../src/facts.ts";

export default defineLesson({
  difficulty: "advanced",
  id: "tickets-as-the-queue",
  minutes: 9,
  module: "08-the-factory-line",
  recall: [
    {
      answer:
        "Write, answer and judge. Between those points the work moves without them. The wait moves to the points where people still act.",
      options: [
        "Follow each session",
        "Write the ticket, answer its questions and judge the result",
        "Nothing",
      ],
      question:
        "The work moves from sessions that a person follows to tickets in a tracker. What does a person still do?",
      right: 1,
    },
    {
      answer:
        "Into the tracker. A question is a status. The run waits, and the tracker shows who must answer.",
      options: [
        "Into the tracker, as a status that shows who must answer",
        "Into the log of the run",
        "Into the next run",
      ],
      question:
        "A run has a question for a person, and nobody watches the run. Where must the question go?",
      right: 0,
    },
  ],
  reviewedAt: "2026-12-04",
  steps: [
    {
      body: [
        "It now costs one chat message to start a run, so the team starts many. Each run is a session: a live conversation with one agent that a person reads and steers.",
        {
          at: "engineer",
          text: `You know the limit from the lesson on worktrees: the attention of the person. One team reports that most engineers could follow ${fact("m07.session-ceiling")} sessions. The engineer now has eight.`,
        },
        {
          at: "a1",
          text: "The invoice session asks if old orders need the button too. Nobody sees the question. It waits for hours.",
        },
      ],
      callout:
        "The limit is the same as with worktrees. Here it has a new cost: a question that nobody sees stops a run.",
      chapter: "setup",
      id: "attention-runs-out",
      label: "Too many sessions to follow",
      scene: scene(
        human("you", { at: [0, 1], note: "any news?" }),
        system("chat", { at: [1, 1], label: "Team chat" }),
        human("engineer", {
          at: [2, 1],
          highlight: true,
          label: "Engineer",
          note: "which one?",
          tone: "red",
        }),
        agent("a1", {
          at: [3, 0],
          highlight: true,
          label: "Agent",
          note: "waits for an answer",
          tone: "red",
        }),
        agent("a2", { at: [3, 1], label: "Agent" }),
        agent("a3", { at: [3, 2], label: "Agent" }),
        agent("a4", { at: [4, 0], label: "Agent" }),
        agent("a5", { at: [4, 2], label: "Agent", note: "and more" }),
        repository("code", { at: [5, 1], label: "Shared code" }),
        link("ask", "you", "chat", { label: "ask" }),
        link("reads", "chat", "engineer", { label: "reads" }),
        link("s1", "engineer", "a1", { dashed: true, label: "missed" }),
        link("s2", "engineer", "a2", { label: "follows" }),
        link("s3", "engineer", "a3", { label: "follows" }),
        link("s4", "engineer", "a4", { label: "follows" }),
        link("s5", "engineer", "a5", { label: "follows" })
      ),
    },
    {
      body: [
        {
          at: "tracker",
          text: "Do not follow sessions. Follow pieces of work. A ticket is a card in the tracker of the team: one piece of work, described in words, with a status.",
        },
        {
          at: "orchestrator",
          text: "A program, the orchestrator, reads the tracker on a timer. Each open ticket gets an agent and a workspace of its own. If a run stalls or dies, the orchestrator starts it again.",
        },
      ],
      callout:
        "The unit of work becomes the ticket. Sessions still exist, but no person must follow one.",
      chapter: "technique",
      id: "the-ticket-is-the-unit",
      label: "The ticket is the unit of work",
      predict: {
        answer:
          "A program. Put each piece of work on a list with a status. The program starts an agent for each item and starts it again when it stalls.",
        options: [
          "A second engineer for the other sessions",
          "A program that tracks each piece of work",
          "Longer sessions that each do more work",
        ],
        question:
          "One person cannot follow eight sessions. What can track the work in her place, and see a run that stalls?",
        right: 1,
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        queue("tracker", {
          at: [1, 1],
          highlight: true,
          label: "Tracker",
          level: 0.6,
        }),
        script("orchestrator", {
          at: [2, 1],
          highlight: true,
          label: "Orchestrator",
        }),
        agent("a1", { at: [3, 0], label: "Agent", note: "invoice button" }),
        agent("a2", { at: [3, 1], label: "Agent" }),
        agent("a3", { at: [3, 2], label: "Agent" }),
        human("engineer", {
          note: "no session",
          at: [4, 1],
          label: "Engineer",
        }),
        repository("code", { at: [5, 1], label: "Shared code" }),
        link("file", "you", "tracker", { label: "ticket" }),
        link("poll", "tracker", "orchestrator", { label: "reads" }),
        link("d1", "orchestrator", "a1", { label: "starts" }),
        link("d2", "orchestrator", "a2", { label: "starts" }),
        link("d3", "orchestrator", "a3", { label: "starts" }),
        packet("ticket", "file", { label: "invoice button" })
      ),
    },
    {
      body: [
        {
          at: "tracker",
          text: "The status of a ticket is one of a fixed list: to do, in progress, human review, merging, done. A ticket moves along that list and nowhere else.",
        },
        {
          at: "orchestrator",
          text: "A fixed list of states with fixed moves between them is a state machine. Here the tracker is the state machine. The orchestrator reads the status and acts on it.",
        },
        "Each person can open the tracker and see the state of each piece of work.",
      ],
      callout:
        "Put the state of the work where everyone already looks. The status in the tracker tells people and programs the same thing.",
      chapter: "insight",
      id: "the-status-is-the-state-machine",
      label: "The status is the state machine",
      lever: {
        goal: {
          found:
            "The status says who must act. The orchestrator and each person read the same status, so nobody must ask.",
          reading: "a person judges the result",
        },
        kind: "choice",
        options: [
          {
            label: "To do",
            reading: "the orchestrator gives the ticket an agent",
            scene: {
              put: [
                queue("tracker", {
                  at: [1, 1],
                  highlight: true,
                  label: "Tracker",
                  level: 0.6,
                  note: "to do",
                }),
                script("orchestrator", {
                  at: [2, 1],
                  highlight: true,
                  label: "Orchestrator",
                  note: "gives an agent",
                }),
                agent("a1", {
                  at: [3, 0],
                  highlight: false,
                  label: "Agent",
                  note: "waits for an agent",
                }),
                packet("start", "d1", { label: "invoice button" }),
              ],
            },
            spot: ["orchestrator"],
          },
          {
            label: "In progress",
            reading: "the agent works on the ticket",
            scene: {
              put: [
                queue("tracker", {
                  at: [1, 1],
                  highlight: true,
                  label: "Tracker",
                  level: 0.6,
                  note: "in progress",
                }),
                agent("a1", {
                  at: [3, 0],
                  highlight: true,
                  label: "Agent",
                  note: "works",
                }),
              ],
            },
            spot: ["a1"],
          },
          {
            label: "Human review",
            reading: "a person judges the result",
            scene: {
              put: [
                queue("tracker", {
                  at: [1, 1],
                  highlight: true,
                  label: "Tracker",
                  level: 0.6,
                  note: "human review",
                  tone: "amber",
                }),
                agent("a1", {
                  at: [3, 0],
                  highlight: false,
                  label: "Agent",
                  note: "done",
                }),
                human("engineer", {
                  at: [4, 1],
                  highlight: true,
                  label: "Engineer",
                  note: "judges",
                  tone: "amber",
                }),
                link("handoff", "a1", "engineer", { label: "pull request" }),
                packet("pr", "handoff", { label: "with evidence" }),
              ],
            },
            spot: ["engineer"],
          },
          {
            label: "Done",
            reading: "nobody acts: the work is complete",
            scene: {
              put: [
                queue("tracker", {
                  at: [1, 1],
                  highlight: true,
                  label: "Tracker",
                  level: 0.6,
                  note: "done",
                  tone: "green",
                }),
                agent("a1", {
                  at: [3, 0],
                  highlight: false,
                  label: "Agent",
                  note: "done",
                  tone: "green",
                }),
                repository("code", {
                  at: [5, 1],
                  label: "Shared code",
                  note: "merged",
                  tone: "green",
                }),
                link("merge", "a1", "code", {
                  highlight: true,
                  label: "merges",
                }),
              ],
            },
          },
        ],
        outcome: "What happens next",
        prompt: "The status of the ticket is",
        task: "Pick each status. Find the status at which a person must act.",
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        queue("tracker", {
          at: [1, 1],
          highlight: true,
          label: "Tracker",
          level: 0.6,
          note: "in progress",
        }),
        script("orchestrator", {
          at: [2, 1],
          label: "Orchestrator",
        }),
        agent("a1", {
          at: [3, 0],
          highlight: true,
          label: "Agent",
          note: "invoice button",
        }),
        agent("a2", { at: [3, 1], label: "Agent" }),
        agent("a3", { at: [3, 2], label: "Agent" }),
        human("engineer", { at: [4, 1], label: "Engineer" }),
        repository("code", { at: [5, 1], label: "Shared code" }),
        link("file", "you", "tracker", { label: "ticket" }),
        link("poll", "tracker", "orchestrator", {
          highlight: true,
          label: "status",
        }),
        link("d1", "orchestrator", "a1", { label: "starts" }),
        link("d2", "orchestrator", "a2", { label: "starts" }),
        link("d3", "orchestrator", "a3", { label: "starts" })
      ),
    },
    {
      body: [
        {
          at: "a1",
          text: "Return to the question about old orders. In a session, it waited on a screen that nobody read. A ticket run has no person who reads its screen.",
        },
        {
          at: "tracker",
          text: "As in the lesson where the agent asks a person, the run saves its state and stops. The question goes onto the ticket, and the status becomes waiting for a person.",
        },
        {
          at: "you",
          text: "The tracker shows that status to everyone. You answer on the ticket. The orchestrator sees the new status and continues the run from its saved state.",
        },
      ],
      callout:
        "A question is a status. The tracker shows who must answer, and the run waits without a person who watches it.",
      chapter: "solution",
      id: "a-question-is-a-status",
      label: "A question becomes a status",
      predict: {
        answer:
          "Onto the ticket. The agent writes the question there and sets the status to waiting for a person. Everyone who opens the tracker sees who must answer.",
        options: [
          "Into the session, where it waits",
          "Onto the ticket, with a new status",
          "Nowhere: the agent guesses and continues",
        ],
        question:
          "Nobody follows the sessions now. The invoice agent has a question that only you can answer. Where must the question go?",
        right: 1,
      },
      scene: scene(
        human("you", { at: [0, 1], highlight: true, note: "answers" }),
        queue("tracker", {
          at: [1, 1],
          highlight: true,
          label: "Tracker",
          level: 0.6,
          note: "waiting for a person",
          tone: "amber",
        }),
        script("orchestrator", {
          at: [2, 1],
          label: "Orchestrator",
        }),
        agent("a1", {
          at: [3, 0],
          highlight: true,
          label: "Agent",
          note: "old orders too?",
          tone: "amber",
        }),
        agent("a2", { at: [3, 1], label: "Agent" }),
        agent("a3", { at: [3, 2], label: "Agent" }),
        human("engineer", { at: [4, 1], label: "Engineer" }),
        repository("code", { at: [5, 1], label: "Shared code" }),
        link("file", "you", "tracker", { label: "ticket" }),
        link("poll", "tracker", "orchestrator", { label: "status" }),
        link("d1", "orchestrator", "a1", { dashed: true, label: "starts" }),
        link("d2", "orchestrator", "a2", { label: "starts" }),
        link("d3", "orchestrator", "a3", { label: "starts" }),
        link("question", "a1", "tracker", {
          highlight: true,
          label: "question",
        }),
        packet("asks", "question", { label: "old orders?", tone: "amber" }),
        packet("answer", "file", { label: "yes, all orders" })
      ),
    },
    {
      body: [
        "People now act at fixed points only. You write the ticket, and you answer a question on it.",
        {
          at: "a1",
          text: "The agent works. Then it moves the ticket to human review, with a pull request and its evidence.",
        },
        {
          at: "engineer",
          text: "The engineer reviews the result and moves the ticket to merging. Then the agent brings the change into the shared code. She read one result. She followed no session.",
        },
      ],
      callout:
        "People write the ticket, answer its questions and judge the result. Between those points, the work moves without them.",
      chapter: "solution",
      id: "people-act-at-fixed-points",
      label: "People act at fixed points",
      predict: {
        answer:
          "A person writes the ticket, answers a question on it, and reviews the result. Between those points, the orchestrator and the agents move the work.",
        options: [
          "At each risky step of the agent",
          "At the ticket, a question and the result",
          "Only when a run stalls",
        ],
        question:
          "The orchestrator starts the agents and starts a stalled run again. At which points must a person still act?",
        right: 1,
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        queue("tracker", {
          at: [1, 1],
          label: "Tracker",
          level: 0.6,
          note: "human review",
        }),
        script("orchestrator", {
          at: [2, 1],
          label: "Orchestrator",
        }),
        agent("a1", { at: [3, 0], label: "Agent", note: "invoice button" }),
        agent("a2", { at: [3, 1], label: "Agent" }),
        agent("a3", { at: [3, 2], label: "Agent" }),
        human("engineer", {
          at: [4, 1],
          highlight: true,
          label: "Engineer",
          note: "reviews",
          tone: "green",
        }),
        repository("code", { at: [5, 1], label: "Shared code" }),
        link("file", "you", "tracker", { label: "ticket" }),
        link("poll", "tracker", "orchestrator", { label: "status" }),
        link("d1", "orchestrator", "a1", { label: "starts" }),
        link("d2", "orchestrator", "a2", { label: "starts" }),
        link("d3", "orchestrator", "a3", { label: "starts" }),
        link("handoff", "a1", "engineer", {
          highlight: true,
          label: "pull request",
        }),
        link("merge", "a1", "code", { label: "merges" }),
        packet("pr", "handoff", { label: "with evidence", tone: "green" })
      ),
    },
    {
      body: [
        {
          at: "a2",
          text: "You can no longer steer. In a session, the engineer could say: not like that. A ticket runs to the end first. A vague ticket gives a wrong result, and you learn this at review.",
        },
        "The answer is to repair the start of the run: the ticket, the instruction file or a skill. A correction by hand on each result does not last. Unclear work that needs judgment still fits a session better.",
        {
          at: "engineer",
          text: "Tickets are also cheap to write. More tickets arrive, and the results collect at human review.",
        },
      ],
      callout:
        "Tickets remove the limit on sessions. They move the wait to the points where people still act.",
      chapter: "trade-off",
      id: "no-steering-on-the-way",
      label: "No steering on the way",
      lever: {
        goal: {
          found:
            "Agents complete tickets faster than a person reviews them. Above the pace of the reviewer, each extra ticket adds one result that waits.",
          reading: 0,
        },
        kind: "dial",
        min: 1,
        outcome: "New results that wait at the end of each day",
        prompt: "You write {{value}} tickets each day.",
        readings: [0, 0, 0, 0, 1, 2, 3, 4],
        follow: { part: "tracker" },
        scenes: [
          {
            from: 1,
            put: [
              queue("tracker", {
                at: [1, 1],
                label: "Tracker",
                note: "nothing waits",
                tone: "green",
              }),
              human("engineer", {
                at: [4, 1],
                highlight: true,
                label: "Engineer",
                note: "same pace",
                tone: "green",
              }),
            ],
          },
          {
            from: 5,
            put: [
              queue("tracker", {
                at: [1, 1],
                label: "Tracker",
                note: "results wait",
                tone: "amber",
              }),
              human("engineer", {
                at: [4, 1],
                highlight: true,
                label: "Engineer",
                note: "too slow",
                tone: "amber",
              }),
            ],
          },
          {
            from: 7,
            put: [
              queue("tracker", {
                at: [1, 1],
                label: "Tracker",
                note: "queue grows",
                tone: "red",
              }),
              human("engineer", {
                at: [4, 1],
                highlight: true,
                label: "Engineer",
                note: "far behind",
                tone: "red",
              }),
              human("you", { at: [0, 1], note: "more tickets" }),
            ],
          },
        ],
        start: 8,
        task: "The numbers are an example. The engineer reviews four results each day. Find the largest number of tickets that leaves no result in the queue.",
      },
      predict: {
        answer:
          "At review. A ticket runs to the end first, so a vague ticket gives a wrong result before a person sees it.",
        options: [
          "After the first turn of the agent",
          "At review, after the run ends",
          "When the orchestrator starts the run again",
        ],
        question:
          "With tickets, nobody steers the agent during the run. You write a vague ticket. When do you learn that the result is wrong?",
        right: 1,
      },
      scene: scene(
        human("you", { at: [0, 1], note: "more tickets" }),
        queue("tracker", {
          at: [1, 1],
          label: "Tracker",
          level: 0.95,
          note: "human review",
          tone: "amber",
        }),
        script("orchestrator", {
          at: [2, 1],
          label: "Orchestrator",
        }),
        agent("a1", { at: [3, 0], label: "Agent" }),
        agent("a2", { at: [3, 1], label: "Agent", note: "missed the point" }),
        agent("a3", { at: [3, 2], label: "Agent" }),
        human("engineer", {
          at: [4, 1],
          highlight: true,
          label: "Engineer",
          note: "nine wait",
          tone: "red",
        }),
        repository("code", { at: [5, 1], label: "Shared code" }),
        link("file", "you", "tracker", { label: "ticket" }),
        link("poll", "tracker", "orchestrator", { label: "status" }),
        link("d1", "orchestrator", "a1", { label: "starts" }),
        link("d2", "orchestrator", "a2", { label: "starts" }),
        link("d3", "orchestrator", "a3", { label: "starts" }),
        link("handoff", "a1", "engineer", { label: "pull request" }),
        link("h2", "a2", "engineer", {
          highlight: true,
          label: "pull request",
        }),
        link("h3", "a3", "engineer", { label: "pull request" }),
        link("merge", "a1", "code", { dashed: true, label: "merges" }),
        packet("wrong", "h2", { label: "wrong result", tone: "red" })
      ),
    },
    {
      body: [
        {
          at: "inbox",
          text: "The queue is not only for code. A finance team has a shared inbox for supplier invoices. Each clerk opens the mails one by one. An invoice with a problem stays unread between the others.",
        },
        {
          at: "tracker",
          text: "Make each invoice a ticket. An agent matches the invoice to its order. A match goes to human review: a clerk approves the payment. A difference goes to waiting for a person, with the question on the ticket.",
        },
        {
          at: "clerk",
          text: "The clerk reads only the tickets that need her. She follows no run. A recruiting tracker works the same way: one card for each candidate, with a status.",
        },
      ],
      callout:
        "Any work that arrives as separate items can be a queue of tickets: invoices, candidates, requests for a change.",
      chapter: "insight",
      id: "a-queue-of-invoices",
      label: "The same queue for supplier invoices",
      lever: {
        goal: {
          found:
            "The agent does not guess about money. A difference becomes a question on the ticket, and the status shows the clerk that she must answer.",
          reading: "waiting for a person: the question is on the ticket",
        },
        kind: "choice",
        options: [
          {
            label: "Invoice matches order",
            reading: "human review: a clerk approves the payment",
            scene: {
              put: [
                agent("a2", {
                  at: [3, 1],
                  highlight: true,
                  label: "Agent",
                  note: "match",
                  tone: "green",
                }),
                link("handoff", "a2", "clerk", {
                  highlight: true,
                  label: "match",
                }),
                packet("matched", "handoff", { label: "to approve" }),
              ],
            },
            spot: ["clerk"],
          },
          {
            label: "Price differs from order",
            reading: "waiting for a person: the question is on the ticket",
            scene: {
              put: [
                queue("tracker", {
                  at: [1, 1],
                  highlight: true,
                  label: "Invoice tickets",
                  level: 0.6,
                  note: "waiting for a person",
                  tone: "amber",
                }),
                agent("a1", {
                  at: [3, 0],
                  highlight: true,
                  label: "Agent",
                  note: "price differs",
                  tone: "amber",
                }),
                link("question", "a1", "tracker", {
                  highlight: true,
                  label: "question",
                }),
                packet("asks", "question", {
                  label: "which price?",
                  tone: "amber",
                }),
              ],
            },
            spot: ["tracker"],
          },
          {
            label: "Clerk approves",
            reading: "done: the invoice goes to the payment run",
            scene: {
              put: [
                repository("ledger", {
                  at: [5, 1],
                  block: "ledger",
                  highlight: true,
                  label: "Ledger",
                  note: "payment run",
                  tone: "green",
                }),
                link("post", "clerk", "ledger", {
                  highlight: true,
                  label: "approves",
                }),
                packet("paid", "post", { label: "approved", tone: "green" }),
              ],
            },
            spot: ["ledger"],
          },
        ],
        outcome: "The ticket moves to",
        prompt: "The agent finds that the",
        task: "Pick each case. Find the case in which the agent stops and asks a person.",
      },
      scene: scene(
        human("supplier", { at: [0, 1], label: "Suppliers" }),
        system("inbox", {
          at: [0, 2],
          block: "envelope",
          label: "Shared inbox",
          note: "unread",
          tone: "amber",
        }),
        queue("tracker", {
          at: [1, 1],
          highlight: true,
          label: "Invoice tickets",
          level: 0.6,
        }),
        script("orchestrator", {
          at: [2, 1],
          label: "Orchestrator",
        }),
        agent("a1", { at: [3, 0], label: "Agent", note: "price differs" }),
        agent("a2", { at: [3, 1], label: "Agent", note: "match" }),
        agent("a3", { at: [3, 2], label: "Agent", note: "match" }),
        human("clerk", {
          at: [4, 1],
          highlight: true,
          label: "Clerk",
          note: "approves",
          tone: "green",
        }),
        repository("ledger", { at: [5, 1], block: "ledger", label: "Ledger" }),
        link("send", "supplier", "tracker", { label: "invoice" }),
        link("old", "supplier", "inbox", { dashed: true, label: "before" }),
        link("poll", "tracker", "orchestrator", { label: "status" }),
        link("d1", "orchestrator", "a1", { label: "starts" }),
        link("d2", "orchestrator", "a2", { label: "starts" }),
        link("d3", "orchestrator", "a3", { label: "starts" }),
        link("handoff", "a2", "clerk", { label: "match" }),
        link("post", "clerk", "ledger", { label: "approves" }),
        packet("invoice", "send", { label: "supplier invoice" })
      ),
    },
    {
      body: [
        "A person can follow only a few sessions. Thus the unit of work moves from the session to the ticket.",
        "An orchestrator gives each open ticket an agent and starts a stalled run again. The status in the tracker is the state machine. Supplier invoices and candidates fit the same queue.",
        "People act at fixed points: they write the ticket, answer a question that the agent puts on it, and review the result. You cannot steer during the run, so the ticket must say enough.",
      ],
      callout:
        "Next: in one run, the agent uses turns to format and to push. Fixed steps take this work from the agent.",
      chapter: "recap",
      id: "recap",
      label: "What to keep",
      scene: scene(
        human("you", { at: [0, 1] }),
        queue("tracker", { at: [1, 1], label: "Tracker", level: 0.6 }),
        script("orchestrator", {
          at: [2, 1],
          label: "Orchestrator",
        }),
        agent("a1", { at: [3, 0], label: "Agent" }),
        agent("a2", { at: [3, 1], label: "Agent" }),
        agent("a3", { at: [3, 2], label: "Agent" }),
        human("engineer", { at: [4, 1], label: "Engineer" }),
        repository("code", { at: [5, 1], label: "Shared code" }),
        link("file", "you", "tracker", { label: "ticket" }),
        link("poll", "tracker", "orchestrator", { label: "status" }),
        link("d1", "orchestrator", "a1", { label: "starts" }),
        link("d2", "orchestrator", "a2", { label: "starts" }),
        link("d3", "orchestrator", "a3", { label: "starts" }),
        link("handoff", "a1", "engineer", { label: "pull request" }),
        link("merge", "a1", "code", { dashed: true, label: "merges" })
      ),
    },
  ],
  subtitle:
    "Why work moves from sessions a person follows to tickets a program tracks",
  title: "Tickets as the queue",
  volatility: "fast",
});
