import { scene } from "@factories/scene/build";
import {
  agent,
  check,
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
  id: "review-is-the-bottleneck",
  minutes: 8,
  module: "09-trust-at-volume",
  recall: [
    {
      answer:
        "The reviewers. A factory produces only as much trusted work as someone can check.",
      options: [
        "The hours of the two reviewers",
        "The number of agents on the line",
        "The speed of the model that writes",
      ],
      question:
        "A line now makes five times more changes each week, and the same two people review them. What sets the pace of trusted work?",
      right: 0,
      wrong: [
        {
          at: 1,
          why: "More agents open more changes. The same two people still read them, so the trusted work does not grow.",
        },
        {
          at: 2,
          why: "A faster model writes each change sooner. The change then waits longer in the review queue.",
        },
      ],
    },
    {
      answer:
        "They look the same. That is why a full review queue gives approvals that mean little.",
      options: [
        "It has no comment from a person",
        "It has a shorter review time",
        "It looks the same in the record",
      ],
      partly: [
        {
          at: 0,
          why: "A quick approval frequently has no comment. But a careful approval can also be silent, so a missing comment does not tell them apart.",
        },
      ],
      question:
        "In the record, how does an approval after a quick look differ from an approval after a careful read?",
      right: 2,
      wrong: [
        {
          at: 1,
          why: "The record of an approval does not hold how long the reviewer read. It shows the same approval for each.",
        },
      ],
    },
  ],
  reviewedAt: "2026-12-05",
  steps: [
    {
      body: [
        "Your line turns tickets into pull requests. A pull request is a proposed change. It waits for approval before it joins the main code.",
        {
          at: "reviewers",
          text: "Two reviewers read each change. They ask questions, they send work back, and they know the system well. At this time, they read all the changes in time.",
        },
      ],
      callout:
        "In a review, a person who knows the system reads a change before it ships.",
      chapter: "setup",
      id: "two-reviewers-keep-up",
      label: "Two reviewers read all changes",
      scene: scene(
        queue("tickets", { at: [0, 1], label: "Tickets", level: 0.3 }),
        agent("line", { at: [1, 1], label: "The line" }),
        queue("waiting", { at: [2, 1], label: "Review queue", level: 0.2 }),
        human("reviewers", {
          at: [3, 1],
          block: "team",
          highlight: true,
          label: "Reviewers",
          note: "read each one",
        }),
        repository("main", { at: [4, 1], label: "Main code" }),
        link("take", "tickets", "line", { label: "takes" }),
        link("open", "line", "waiting", { label: "opens" }),
        link("review", "waiting", "reviewers", { label: "review" }),
        link("merge", "reviewers", "main", { label: "approve" })
      ),
    },
    {
      body: [
        {
          at: "line",
          text: "You add agents. The line now opens three times as many changes.",
        },
        {
          at: "waiting",
          text: "You still have two reviewers. Thus the queue grows, and each change waits longer for a first review. The hours in this lesson are an example.",
        },
        `In one telemetry report, where AI tools write most of the code, a change waits ${fact("m09.first-review-wait")} for a first review as where they write the least. That wait is in minutes. The publisher sells measurement tools, so read it as a direction.`,
      ],
      callout:
        "The line became faster. The people who read its output did not.",
      chapter: "problem",
      id: "the-queue-grows",
      label: "The queue grows",
      lever: {
        goal: {
          found:
            "Six reviewers read all ninety changes. Three times the changes need three times the people who know the system.",
          reading: 0,
        },
        follow: { part: "waiting" },
        kind: "dial",
        min: 2,
        outcome: "Changes that nobody reads each week",
        scenes: [
          {
            from: 2,
            put: [
              human("reviewers", {
                at: [3, 1],
                block: "team",
                label: "Reviewers",
                note: "too few",
                tone: "red",
              }),
            ],
          },
          {
            from: 4,
            put: [
              queue("waiting", {
                at: [2, 1],
                highlight: true,
                label: "Review queue",
                level: 0.9,
                note: "shorter",
              }),
              human("reviewers", {
                at: [3, 1],
                block: "team",
                label: "Reviewers",
                note: "busy",
              }),
            ],
          },
          {
            from: 6,
            put: [
              queue("waiting", {
                at: [2, 1],
                highlight: true,
                label: "Review queue",
                level: 0.9,
                note: "all read",
                tone: "green",
              }),
              human("reviewers", {
                at: [3, 1],
                block: "team",
                highlight: true,
                label: "Reviewers",
                note: "read all",
                tone: "green",
              }),
              packet("more", "merge", { label: "read", tone: "green" }),
            ],
          },
        ],
        prompt: "{{value}} reviewers read the changes.",
        readings: [60, 45, 30, 15, 0],
        start: 2,
        task: "The numbers are an example: one reviewer reads fifteen changes each week. Find how many reviewers can read all ninety.",
      },
      scene: scene(
        queue("tickets", { at: [0, 1], label: "Tickets", level: 0.3 }),
        agent("line", { at: [1, 1], label: "The line", note: "more agents" }),
        queue("waiting", {
          at: [2, 1],
          highlight: true,
          label: "Review queue",
          level: 0.9,
          note: "waiting",
          tone: "red",
        }),
        human("reviewers", { at: [3, 1], block: "team", label: "Reviewers" }),
        repository("main", { at: [4, 1], label: "Main code" }),
        link("take", "tickets", "line", { label: "takes" }),
        link("open", "line", "waiting", { highlight: true, label: "opens" }),
        link("review", "waiting", "reviewers", { label: "review" }),
        link("merge", "reviewers", "main", { label: "approve" }),
        packet("more", "open", { label: "more", tone: "red" })
      ),
    },
    {
      body: [
        {
          at: "reviewers",
          text: "The reviewers want a shorter queue, so they read faster. They approve after a glance, and they write no comments. The wait drops again, but few changes get a careful read.",
        },
        {
          at: "main",
          text: `One team counted its merged changes: ${fact("m09.no-human-comment")} had no comment from a person. A silent approval can still be a careful approval. The record cannot tell you which type it was.`,
        },
      ],
      callout:
        "In the record, an approval after a glance looks the same as an approval after a careful read.",
      chapter: "problem",
      id: "approve-at-a-glance",
      label: "Approve at a glance",
      predict: {
        answer:
          "They read faster and approve after a glance. The wait drops, but few changes get a careful read. Nobody decides this. The full queue causes it.",
        options: [
          "They keep the same care, and the queue grows",
          "They read faster and approve after a glance",
          "They read the large changes and skip the rest",
        ],
        question:
          "The queue is almost full, and each change waits nine hours. No new reviewer comes, and the line does not slow down. What do busy reviewers frequently do?",
        right: 1,
        wrong: [
          {
            at: 0,
            why: "Few reviewers keep the same care when the queue is full. The pressure to shorten the wait changes how they read.",
          },
          {
            at: 2,
            why: "Reviewers under pressure seldom sort the queue. They give each change a shorter look.",
          },
        ],
      },
      scene: scene(
        queue("tickets", { at: [0, 1], label: "Tickets", level: 0.3 }),
        agent("line", { at: [1, 1], label: "The line" }),
        queue("waiting", { at: [2, 1], label: "Review queue", level: 0.5 }),
        human("reviewers", {
          at: [3, 1],
          block: "team",
          highlight: true,
          label: "Reviewers",
          note: "yes, yes, yes",
          tone: "red",
        }),
        repository("main", { at: [4, 1], label: "Main code" }),
        link("take", "tickets", "line", { label: "takes" }),
        link("open", "line", "waiting", { label: "opens" }),
        link("review", "waiting", "reviewers", { label: "review" }),
        link("merge", "reviewers", "main", {
          highlight: true,
          label: "approve",
        }),
        packet("unread", "merge", { label: "unread", tone: "red" })
      ),
    },
    {
      body: [
        {
          at: "line",
          text: "Before, writing a change was the slow part. Now writing is cheap.",
        },
        {
          at: "reviewers",
          text: "Now reading is the slow part. The bottleneck moved from the agents to the reviewers.",
        },
      ],
      callout:
        "A factory produces only as much trusted work as someone can check.",
      chapter: "insight",
      id: "reading-is-the-slow-part",
      label: "Reading is the slow part",
      lever: {
        goal: {
          found:
            "More agents give you a longer queue, or reviewers who skim. The factory is short of the attention of people who understand the system.",
          reading: "more checked work",
        },
        kind: "choice",
        options: [
          {
            label: "More agents",
            reading: "a longer queue, or reviewers who skim",
            scene: {
              put: [
                agent("line", {
                  at: [1, 1],
                  label: "The line",
                  note: "more agents",
                }),
                queue("waiting", {
                  at: [2, 1],
                  highlight: true,
                  label: "Review queue",
                  level: 0.9,
                  note: "longer",
                  tone: "red",
                }),
                packet("added", "open", { label: "more", tone: "red" }),
              ],
            },
            spot: ["line"],
          },
          {
            label: "A faster line",
            reading: "a longer queue, or reviewers who skim",
            scene: {
              put: [
                agent("line", {
                  at: [1, 1],
                  label: "The line",
                  note: "faster",
                }),
                human("reviewers", {
                  at: [3, 1],
                  block: "team",
                  highlight: true,
                  label: "Reviewers",
                  note: "skim",
                  tone: "red",
                }),
                packet("added", "merge", { label: "unread", tone: "red" }),
              ],
            },
            spot: ["line"],
          },
          {
            label: "More review attention",
            reading: "more checked work",
            scene: {
              put: [
                queue("waiting", {
                  at: [2, 1],
                  highlight: true,
                  label: "Review queue",
                  level: 0.2,
                  note: "moves",
                }),
                human("reviewers", {
                  at: [3, 1],
                  block: "team",
                  highlight: true,
                  label: "Reviewers",
                  note: "more attention",
                  tone: "green",
                }),
                packet("added", "merge", { label: "checked", tone: "green" }),
              ],
            },
            spot: ["reviewers"],
          },
        ],
        outcome: "The factory gets",
        prompt: "You add",
        task: "Pick each addition. Find the addition that gives more checked work.",
      },
      scene: scene(
        queue("tickets", { at: [0, 1], label: "Tickets", level: 0.3 }),
        agent("line", { at: [1, 1], label: "The line", note: "cheap" }),
        queue("waiting", {
          at: [2, 1],
          highlight: true,
          label: "Review queue",
          level: 0.5,
        }),
        human("reviewers", {
          at: [3, 1],
          block: "team",
          highlight: true,
          label: "Reviewers",
          note: "scarce",
        }),
        repository("main", { at: [4, 1], label: "Main code" }),
        link("take", "tickets", "line", { label: "takes" }),
        link("open", "line", "waiting", { label: "opens" }),
        link("review", "waiting", "reviewers", {
          highlight: true,
          label: "review",
        }),
        link("merge", "reviewers", "main", { label: "approve" })
      ),
    },
    {
      body: [
        {
          at: "checker",
          text: "Add a reviewer that does not tire: a reviewer agent with a fresh context. It reads each change minutes after the line opens it.",
        },
        {
          at: "line",
          text: "The reviewer agent writes its findings on the pull request. The agent that wrote the change corrects the plain mistakes before a person opens it.",
        },
        {
          at: "reviewers",
          text: "The reviewers now start from a list of findings.",
        },
      ],
      callout:
        "A reviewer agent reads each change in minutes, and it does not tire. A person cannot do that. But the agent can miss a fault.",
      chapter: "technique",
      id: "an-agent-reads-first",
      label: "An agent reads first",
      predict: {
        answer:
          "A different agent with a fresh context. It did not write the change, so it does not share the view of the writer. It reads each pull request in minutes and writes its findings.",
        options: [
          "A third reviewer from a different team",
          "The agent that wrote the change, in a second pass",
          "A different agent with a fresh context",
        ],
        partly: [
          {
            at: 1,
            why: "A second pass finds some plain mistakes. But this agent keeps the context in which it made them, so it tends to agree with its own work.",
          },
        ],
        question:
          "Two people cannot read ninety changes each week with care. What can read each change first, in minutes?",
        right: 2,
        wrong: [
          {
            at: 0,
            why: "A third person adds the reading of one person. The line opens three times as many changes, and a person does not read each change in minutes.",
          },
        ],
      },
      scene: scene(
        queue("tickets", { at: [0, 1], label: "Tickets", level: 0.3 }),
        agent("line", { at: [1, 1], label: "The line" }),
        queue("waiting", { at: [2, 1], label: "Review queue", level: 0.5 }),
        agent("checker", {
          at: [2, 2],
          highlight: true,
          label: "Reviewer agent",
          note: "reads all",
          tone: "green",
        }),
        human("reviewers", { at: [3, 1], block: "team", label: "Reviewers" }),
        repository("main", { at: [4, 1], label: "Main code" }),
        link("take", "tickets", "line", { label: "takes" }),
        link("open", "line", "waiting", { label: "opens" }),
        link("first", "waiting", "checker", {
          highlight: true,
          label: "first read",
        }),
        link("notes", "checker", "reviewers", { label: "findings" }),
        link("review", "waiting", "reviewers", { label: "review" }),
        link("merge", "reviewers", "main", { label: "approve" }),
        packet("found", "notes", { label: "findings", tone: "green" })
      ),
    },
    {
      body: [
        {
          at: "checker",
          text: "This agent acts as a judge, and a judge can be wrong. As with the reviewer with fresh eyes, use it as a filter. Its silence is no approval.",
        },
        `In the test of one seller, the best tool found ${fact("m09.reviewer-recall")} of the known problems. That tool was the tool of the seller. Many published tests of this type come from sellers.`,
        {
          at: "main",
          text: "At volume, that gap costs more. If the agent approves alone, each problem that it did not find enters the main code. Ninety changes each week give many such problems.",
        },
      ],
      callout:
        "A reviewer agent removes part of the problems. A person still reads what stays.",
      chapter: "trade-off",
      id: "a-filter-not-a-gate",
      label: "A filter, not the final word",
      scene: scene(
        queue("tickets", { at: [0, 1], label: "Tickets", level: 0.3 }),
        agent("line", { at: [1, 1], label: "The line" }),
        queue("waiting", { at: [2, 1], label: "Review queue", level: 0.1 }),
        agent("checker", {
          at: [2, 2],
          highlight: true,
          label: "Reviewer agent",
          note: "found nothing",
          tone: "red",
        }),
        human("reviewers", {
          at: [3, 1],
          block: "team",
          label: "Reviewers",
          note: "skipped",
        }),
        repository("main", { at: [4, 1], label: "Main code" }),
        link("take", "tickets", "line", { label: "takes" }),
        link("open", "line", "waiting", { label: "opens" }),
        link("first", "waiting", "checker", { label: "first read" }),
        link("notes", "checker", "reviewers", {
          dashed: true,
          label: "findings",
        }),
        link("review", "waiting", "reviewers", {
          dashed: true,
          label: "review",
        }),
        link("merge", "reviewers", "main", { dashed: true, label: "approve" }),
        link("pass", "checker", "main", { highlight: true, label: "approves" }),
        packet("missed", "pass", { label: "missed", tone: "red" })
      ),
    },
    {
      body: [
        {
          at: "tests",
          text: "The tests of a change pass, and the reviewer agent finds nothing. The change looks ready. But a green check is a claim, not a proof.",
        },
        {
          at: "line",
          text: "The agent that wrote the change also wrote its tests. One test repeats what the code does, so it passes for wrong code too. One test calls only fakes, so it has no way to fail.",
        },
        {
          at: "reviewers",
          text: "Plans also became cheap, so a team can plan less together. Then the first time that the team talks about what to build is at review. Thus review must also catch a change that nobody wanted.",
        },
      ],
      callout:
        "A check can pass wrong work. Each later layer tests the claims of the layer before it: first the reviewer agent, then a person.",
      chapter: "problem",
      id: "checks-can-lie",
      label: "A check can pass wrong work",
      predict: {
        answer:
          "Only that the code does what the code does. A test that repeats the code passes for wrong code too. It tells you nothing about the ticket.",
        options: [
          "That the change does what the ticket asks",
          "That the change has no plain mistakes",
          "That the code does what the code now does",
        ],
        question:
          "Each test of a change passes. But the tests only repeat what the code does. What do the green tests prove?",
        right: 2,
        wrong: [
          {
            at: 0,
            why: "These tests compare the code with itself, not with the ticket. Wrong code passes them too.",
          },
          {
            at: 1,
            why: "A test that repeats the code repeats its mistakes too. A plain mistake still passes.",
          },
        ],
      },
      scene: scene(
        queue("tickets", { at: [0, 1], label: "Tickets", level: 0.3 }),
        agent("line", {
          at: [1, 1],
          label: "The line",
          note: "writes its tests",
        }),
        check("tests", {
          at: [1, 2],
          highlight: true,
          label: "Tests pass?",
          note: "all green",
          tone: "red",
        }),
        queue("waiting", { at: [2, 1], label: "Review queue", level: 0.5 }),
        agent("checker", { at: [2, 2], label: "Reviewer agent" }),
        human("reviewers", { at: [3, 1], block: "team", label: "Reviewers" }),
        repository("main", { at: [4, 1], label: "Main code" }),
        link("take", "tickets", "line", { label: "takes" }),
        link("open", "line", "waiting", { label: "opens" }),
        link("test", "line", "tests", { highlight: true, label: "tests" }),
        link("first", "waiting", "checker", { label: "first read" }),
        link("notes", "checker", "reviewers", { label: "findings" }),
        link("review", "waiting", "reviewers", { label: "review" }),
        link("merge", "reviewers", "main", { label: "approve" }),
        packet("green", "test", { label: "green", tone: "red" })
      ),
    },
    {
      body: [
        {
          at: "line",
          text: "A campaign team has the same line. An agent drafts ninety campaign mails each week from the briefs. Two brand reviewers must read each mail before it goes to the list.",
        },
        {
          at: "checker",
          text: "A brand-review agent reads each mail first. It is a judge. It finds a banned word, an old logo or an offer with no terms. The reviewers start from its findings.",
        },
        {
          at: "reviewers",
          text: "The reviewers still release each mail. A mail with no finding can still be wrong for the brand.",
        },
      ],
      callout:
        "Code, mails or invoices: when agents make the work, the people who read it set the pace.",
      chapter: "insight",
      id: "the-same-queue-for-mails",
      label: "The same queue for campaign mails",
      predict: {
        answer:
          "The two brand reviewers. The agents draft and read a mail in minutes. Two people cannot read ninety mails each week with care, so the mails wait for them.",
        options: [
          "The mail agent that drafts each mail",
          "The two brand reviewers who release",
          "The brand-review agent that reads first",
        ],
        question:
          "An agent drafts ninety campaign mails each week. A brand-review agent reads each mail first. Two brand reviewers must then release each mail. Who sets the pace of the line?",
        right: 1,
        wrong: [
          {
            at: 0,
            why: "The mail agent drafts a mail in minutes. Drafting is the cheap part of this line.",
          },
          {
            at: 2,
            why: "The brand-review agent reads each mail in minutes. It does not release a mail, so the mails still wait for people.",
          },
        ],
      },
      scene: scene(
        queue("tickets", { at: [0, 1], label: "Briefs", level: 0.3 }),
        agent("line", { at: [1, 1], highlight: true, label: "Mail agent" }),
        queue("waiting", { at: [2, 1], label: "Review queue", level: 0.6 }),
        agent("checker", {
          at: [2, 2],
          label: "Brand-review agent",
          note: "a filter",
          tone: "green",
        }),
        human("reviewers", {
          at: [3, 1],
          block: "team",
          highlight: true,
          label: "Brand reviewers",
          note: "release",
        }),
        repository("main", {
          at: [4, 1],
          block: "envelope",
          label: "Mailing list",
        }),
        link("take", "tickets", "line", { label: "takes" }),
        link("open", "line", "waiting", { label: "drafts" }),
        link("first", "waiting", "checker", { label: "first read" }),
        link("notes", "checker", "reviewers", { label: "findings" }),
        link("review", "waiting", "reviewers", {
          highlight: true,
          label: "review",
        }),
        link("merge", "reviewers", "main", { label: "send" })
      ),
    },
    {
      body: [
        "Review has two jobs. The first job is to check that the work is right. The second job is to understand the work. Agents now do more of the checking than before.",
        {
          at: "reviewers",
          text: "Understanding stays with people. A team that does not understand its system cannot decide what to build next. Work that nobody understood becomes a debt in the heads of the team.",
        },
        "So do not ask if a person must read each change. Ask what proof this change needs. Then give the attention of people to the changes that need it.",
      ],
      callout:
        "Ask what proof a change needs. Agents can take more of the checking. Understanding stays with people.",
      chapter: "insight",
      id: "what-proof-does-it-need",
      label: "What proof does this change need?",
      lever: {
        goal: {
          found:
            "A change to money, sign-in or data that you cannot restore needs a careful read. A spelling fix can pass on green checks and a reviewer agent.",
          reading: "green checks and an agent",
        },
        kind: "choice",
        options: [
          {
            label: "The refund rule",
            reading: "a careful read by a person",
            scene: {
              put: [
                link("review", "waiting", "reviewers", {
                  highlight: true,
                  label: "review",
                }),
                packet("change", "review", { label: "refund", tone: "red" }),
              ],
            },
            spot: ["reviewers"],
          },
          {
            label: "The sign-in page",
            reading: "a careful read by a person",
            scene: {
              put: [
                link("review", "waiting", "reviewers", {
                  highlight: true,
                  label: "review",
                }),
                packet("change", "review", { label: "sign-in", tone: "red" }),
              ],
            },
            spot: ["reviewers"],
          },
          {
            label: "A spelling fix",
            reading: "green checks and an agent",
            scene: {
              put: [
                link("review", "waiting", "reviewers", {
                  dashed: true,
                  label: "review",
                }),
                link("first", "waiting", "checker", {
                  highlight: true,
                  label: "first read",
                }),
                packet("change", "first", {
                  label: "spelling fix",
                  tone: "green",
                }),
              ],
            },
            spot: ["checker"],
          },
          {
            label: "A delete of old data",
            reading: "a careful read by a person",
            scene: {
              put: [
                link("review", "waiting", "reviewers", {
                  highlight: true,
                  label: "review",
                }),
                packet("change", "review", {
                  label: "data delete",
                  tone: "red",
                }),
              ],
            },
            spot: ["reviewers"],
          },
        ],
        outcome: "The proof it needs",
        prompt: "The change touches",
        task: "Pick each change. Find the change that can pass with no careful read by a person.",
      },
      scene: scene(
        queue("tickets", { at: [0, 1], label: "Tickets", level: 0.3 }),
        agent("line", { at: [1, 1], label: "The line" }),
        queue("waiting", { at: [2, 1], label: "Review queue", level: 0.5 }),
        agent("checker", {
          at: [2, 2],
          highlight: true,
          label: "Reviewer agent",
          note: "checks",
          tone: "green",
        }),
        human("reviewers", {
          at: [3, 1],
          block: "team",
          highlight: true,
          label: "Reviewers",
          note: "understand",
        }),
        repository("main", { at: [4, 1], label: "Main code" }),
        link("take", "tickets", "line", { label: "takes" }),
        link("open", "line", "waiting", { label: "opens" }),
        link("first", "waiting", "checker", { label: "first read" }),
        link("notes", "checker", "reviewers", { label: "findings" }),
        link("review", "waiting", "reviewers", { label: "review" }),
        link("merge", "reviewers", "main", { label: "approve" })
      ),
    },
    {
      body: [
        "When agents make the work, review becomes the bottleneck. The queue grows, or the reviewers skim. In each case, people check less of the output. This is true for code and for campaign mails.",
        "A reviewer agent reads each change fast and finds part of the problems. Use it to clean changes and to prepare the work of the person who reads.",
        "It does not replace the person. A check can pass wrong work, and understanding stays with people. Ask what proof each change needs, and give human attention there.",
      ],
      callout:
        "Next: review by consequence. Some work needs a person. Other work can pass on evidence.",
      chapter: "recap",
      id: "recap",
      label: "What to keep",
      scene: scene(
        queue("tickets", { at: [0, 1], label: "Tickets", level: 0.3 }),
        agent("line", { at: [1, 1], label: "The line" }),
        queue("waiting", { at: [2, 1], label: "Review queue", level: 0.5 }),
        agent("checker", { at: [2, 2], label: "Reviewer agent" }),
        human("reviewers", { at: [3, 1], block: "team", label: "Reviewers" }),
        repository("main", { at: [4, 1], label: "Main code" }),
        link("take", "tickets", "line", { label: "takes" }),
        link("open", "line", "waiting", { label: "opens" }),
        link("first", "waiting", "checker", { label: "first read" }),
        link("notes", "checker", "reviewers", { label: "findings" }),
        link("review", "waiting", "reviewers", { label: "review" }),
        link("merge", "reviewers", "main", { label: "approve" })
      ),
    },
  ],
  subtitle:
    "Why more agents give you a longer queue, and what a reviewer agent can and cannot do",
  title: "Review is the bottleneck",
  volatility: "fast",
});
