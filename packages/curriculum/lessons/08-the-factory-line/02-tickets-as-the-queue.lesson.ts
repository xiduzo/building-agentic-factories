import { scene } from "@factories/scene/build";
import {
  agent,
  app,
  human,
  link,
  packet,
  queue,
  repository,
} from "@factories/scene/kit";
import { defineLesson } from "../../src/define-lesson.ts";
import { fact } from "../../src/facts.ts";

export default defineLesson({
  difficulty: "advanced",
  id: "tickets-as-the-queue",
  metrics: [
    { id: "sessions", label: "Sessions the engineer follows" },
    { id: "inwork", label: "Pieces of work in progress" },
    { id: "stalled", label: "Stalled runs nobody noticed" },
    { id: "review", label: "Waiting for a person" },
  ],
  minutes: 9,
  module: "08-the-factory-line",
  reviewedAt: "2026-12-04",
  steps: [
    {
      body: [
        "It now costs one chat message to start a run, so the team starts many. Each run is a session: a live conversation with one agent that a person can read and steer.",
        {
          at: "engineer",
          text: "The engineer follows three sessions. One of them is your invoice button. She reads them and answers a question, and all three continue.",
        },
      ],
      callout:
        "A session is cheap to start. To follow it still takes the attention of a person.",
      changed: [],
      chapter: "setup",
      id: "three-sessions",
      label: "Three sessions, one engineer",
      metrics: { inwork: 3, review: 0, sessions: 3, stalled: 0 },
      scene: scene(
        human("you", { at: [0, 1] }),
        app("chat", { at: [1, 1], label: "Team chat" }),
        human("engineer", { at: [2, 1], label: "Engineer" }),
        agent("a1", { at: [3, 0], label: "Agent", note: "invoice button" }),
        agent("a2", { at: [3, 1], label: "Agent" }),
        agent("a3", { at: [3, 2], label: "Agent" }),
        repository("code", { at: [5, 1], label: "Shared code" }),
        link("ask", "you", "chat", { label: "ask" }),
        link("reads", "chat", "engineer", { label: "reads" }),
        link("s1", "engineer", "a1", { label: "follows" }),
        link("s2", "engineer", "a2", { label: "follows" }),
        link("s3", "engineer", "a3", { label: "follows" })
      ),
    },
    {
      body: [
        {
          at: "engineer",
          text: "More requests arrive, and she opens more sessions. Soon she has eight. She forgets what each session does, and she jumps from one session to the next.",
        },
        {
          at: "a1",
          text: "The invoice session asks if old orders need the button too. Nobody sees the question. It waits for hours.",
        },
        `One team reports that most of its engineers could follow ${fact("m08.sessions-a-person-follows")} sessions. With more sessions, the changes between them became a problem.`,
      ],
      callout:
        "The agents are fast. The limit is the attention of the person who follows them.",
      changed: [
        "More sessions than one person can follow",
        "The invoice session waits for an answer",
      ],
      chapter: "problem",
      id: "attention-runs-out",
      label: "Attention runs out",
      lever: {
        goal: {
          found:
            "A person follows a small number of sessions well. Above that number, she changes between sessions too often, and a stalled run stays hidden.",
          reading: 0,
        },
        kind: "dial",
        min: 1,
        outcome: "Stalled runs nobody noticed",
        prompt: "The engineer follows {{value}} sessions.",
        readings: [0, 0, 0, 0, 0, 1, 1, 2],
        start: 8,
        task: "The numbers are an example. Decrease the number of sessions. Find the largest number at which no stalled run stays hidden.",
      },
      metrics: { inwork: 8, review: 0, sessions: 8, stalled: 2 },
      scene: scene(
        human("you", { at: [0, 1], note: "any news?" }),
        app("chat", { at: [1, 1], label: "Team chat" }),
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
          note: "waits for answer",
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
      changed: [
        "A tracker holds the tickets",
        "An orchestrator gives each ticket an agent",
        "The engineer follows no session",
      ],
      chapter: "technique",
      id: "the-ticket-is-the-unit",
      label: "The ticket is the unit of work",
      metrics: { inwork: 8, review: 0, sessions: 0, stalled: 0 },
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
        app("orchestrator", {
          at: [2, 1],
          block: "rack",
          highlight: true,
          label: "Orchestrator",
        }),
        agent("a1", { at: [3, 0], label: "Agent", note: "invoice button" }),
        agent("a2", { at: [3, 1], label: "Agent" }),
        agent("a3", { at: [3, 2], label: "Agent" }),
        human("engineer", { at: [4, 1], label: "Engineer" }),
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
      changed: [
        "The invoice ticket is in progress",
        "The status drives the orchestrator",
      ],
      chapter: "insight",
      id: "the-status-is-the-state-machine",
      label: "The status is the state machine",
      lever: {
        goal: {
          found:
            "The status says who must act. The orchestrator and each person read the same status, so nobody must ask.",
          reading: "the work waits for a person",
        },
        kind: "choice",
        options: [
          {
            label: "To do",
            reading: "the orchestrator gives the ticket an agent",
            spot: ["orchestrator"],
          },
          {
            label: "In progress",
            reading: "the agent works on the ticket",
            spot: ["a1"],
          },
          {
            label: "Human review",
            reading: "the work waits for a person",
            spot: ["engineer"],
          },
          { label: "Done", reading: "nobody acts: the work is complete" },
        ],
        outcome: "What happens next",
        prompt: "The status of the ticket is",
        task: "Pick each status. Find the status at which the work waits for a person.",
      },
      metrics: { inwork: 8, review: 0, sessions: 0, stalled: 0 },
      scene: scene(
        human("you", { at: [0, 1] }),
        queue("tracker", {
          at: [1, 1],
          highlight: true,
          label: "Tracker",
          level: 0.6,
          note: "in progress",
        }),
        app("orchestrator", {
          at: [2, 1],
          block: "rack",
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
        "People now act at fixed points only. You write the ticket.",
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
        "People write the ticket and judge the result. Between those two points, the work moves without them.",
      changed: [
        "The invoice ticket waits in human review",
        "The engineer acts one time, on the result",
      ],
      chapter: "solution",
      id: "people-act-at-fixed-points",
      label: "People act at fixed points",
      metrics: { inwork: 8, review: 1, sessions: 0, stalled: 0 },
      predict: {
        answer:
          "A person writes the ticket, and a person reviews the result. Between those two points, the orchestrator and the agents move the work.",
        options: [
          "At each risky step of the agent",
          "At the ticket and at the result",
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
        app("orchestrator", {
          at: [2, 1],
          block: "rack",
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
        link("merge", "engineer", "code", { label: "merging" }),
        packet("pr", "handoff", { label: "with evidence", tone: "green" })
      ),
    },
    {
      body: [
        {
          at: "a2",
          text: "You can no longer steer. In a session, the engineer could say: not like that. A ticket runs to the end first. A vague ticket gives a wrong result, and you learn this at review.",
        },
        "The answer is to repair the start of the run: the ticket, the instruction file or a skill. A correction by hand on each result does not last. Unclear work that needs judgement still fits a session better.",
        {
          at: "engineer",
          text: "Tickets are also cheap to write. More tickets arrive, and the results collect at human review.",
        },
      ],
      callout:
        "Tickets remove the limit on sessions. They move the wait to the points where people still act.",
      changed: [
        "A vague ticket gave a wrong result",
        "Results collect at human review",
      ],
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
        start: 8,
        task: "The numbers are an example. The engineer reviews four results each day. Find the largest number of tickets that leaves no result in the queue.",
      },
      metrics: { inwork: 20, review: 9, sessions: 0, stalled: 0 },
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
        app("orchestrator", {
          at: [2, 1],
          block: "rack",
          label: "Orchestrator",
        }),
        agent("a1", { at: [3, 0], label: "Agent" }),
        agent("a2", { at: [3, 1], label: "Agent", note: "missed the point" }),
        agent("a3", { at: [3, 2], label: "Agent" }),
        human("engineer", {
          at: [4, 1],
          highlight: true,
          label: "Engineer",
          note: "nine waiting",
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
        link("merge", "engineer", "code", { dashed: true, label: "merging" }),
        packet("wrong", "h2", { label: "wrong result", tone: "red" })
      ),
    },
    {
      body: [
        "A person can follow only a few sessions. Thus the unit of work moves from the session to the ticket.",
        "An orchestrator gives each open ticket an agent and starts a stalled run again. The status in the tracker is the state machine.",
        "People act at fixed points: they write the ticket and they review the result. You cannot steer during the run, so the ticket must say enough.",
      ],
      callout:
        "Next: in one run, the agent uses turns to format and to push. Fixed steps take this work from the agent.",
      changed: [],
      chapter: "recap",
      id: "recap",
      label: "What to keep",
      metrics: { inwork: 8, review: 1, sessions: 0, stalled: 0 },
      scene: scene(
        human("you", { at: [0, 1] }),
        queue("tracker", { at: [1, 1], label: "Tracker", level: 0.6 }),
        app("orchestrator", {
          at: [2, 1],
          block: "rack",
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
        link("merge", "engineer", "code", { dashed: true, label: "merging" })
      ),
    },
  ],
  subtitle:
    "Why work moves from sessions a person follows to tickets a program tracks",
  title: "Tickets as the queue",
  volatility: "fast",
});
