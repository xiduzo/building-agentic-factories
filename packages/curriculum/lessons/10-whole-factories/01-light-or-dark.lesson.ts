import { scene } from "@factories/scene/build";
import {
  agent,
  gate,
  human,
  link,
  packet,
  queue,
  repository,
  station,
} from "@factories/scene/kit";
import { defineLesson } from "../../src/define-lesson.ts";
import { fact } from "../../src/facts.ts";

export default defineLesson({
  difficulty: "advanced",
  id: "light-or-dark",
  metrics: [
    { id: "read", label: "Changes a person reads" },
    { id: "wait", label: "Days a change waits to merge" },
    { id: "late", label: "Faults found after the merge" },
    { id: "unread", label: "Code nobody has read" },
  ],
  minutes: 9,
  module: "10-whole-factories",
  reviewedAt: "2026-12-04",
  steps: [
    {
      body: [
        "Your factory line from the last modules works. Tickets go in, agents build, checks run, and a person reads each change before it merges.",
        {
          at: "reader",
          text: "That person is the last one who knows what went into the product. Each lesson so far kept that person there.",
        },
      ],
      callout: "Reading is a check. It is also the slowest step on the line.",
      changed: [],
      chapter: "setup",
      id: "a-line-with-a-reader",
      label: "A line with a reader at the end",
      metrics: { late: 1, read: "all", unread: "none", wait: 0.5 },
      scene: scene(
        queue("tickets", { at: [0, 1], label: "Tickets", level: 0.3 }),
        agent("builder", { at: [1, 1], block: "crew", label: "Agents" }),
        gate("checks", { at: [2, 1], label: "Checks" }),
        queue("review", { at: [3, 2], label: "Review queue", level: 0.2 }),
        human("reader", { at: [4, 2], highlight: true, label: "Reader" }),
        repository("main", { at: [5, 1], block: "page", label: "Product" }),
        link("take", "tickets", "builder"),
        link("build", "builder", "checks"),
        link("hand", "checks", "review"),
        link("reads", "review", "reader", { label: "reads" }),
        link("merges", "reader", "main", { label: "merges" }),
        packet("change", "reads", { label: "a change" })
      ),
    },
    {
      body: [
        {
          at: "review",
          text: "The agents become faster, and you add more of them. The review queue grows, as it did when review became the bottleneck.",
        },
        {
          at: "reader",
          text: "Now each change waits days for the same few readers. A tired reader skims, and a skimmed change is not a read change.",
        },
      ],
      callout: "The readers cannot empty a queue that the agents fill faster.",
      changed: ["The review queue is full", "Changes wait for days"],
      chapter: "problem",
      id: "reading-stops-scaling",
      label: "Reading everything stops scaling",
      lever: {
        goal: {
          found:
            "The queue grows when the agents send more changes than the readers can read. Faster agents do not make the readers faster.",
          reading: 0,
        },
        kind: "dial",
        min: 1,
        outcome: "Changes added to the queue each day",
        prompt: "The agents send {{value}} changes each day.",
        readings: [0, 0, 0, 0, 1, 2, 3, 4],
        start: 8,
        task: "The numbers are an example. The readers read four changes each day. Find the largest number of changes that adds nothing to the queue.",
      },
      metrics: { late: 3, read: "all, skimmed", unread: "none", wait: 4 },
      scene: scene(
        queue("tickets", { at: [0, 1], label: "Tickets", level: 0.3 }),
        agent("builder", {
          at: [1, 1],
          block: "crew",
          label: "Agents",
          note: "more, faster",
        }),
        gate("checks", { at: [2, 1], label: "Checks" }),
        queue("review", {
          at: [3, 2],
          highlight: true,
          label: "Review queue",
          level: 1,
          tone: "red",
        }),
        human("reader", { at: [4, 2], label: "Reader", note: "skims" }),
        repository("main", { at: [5, 1], block: "page", label: "Product" }),
        link("take", "tickets", "builder"),
        link("build", "builder", "checks"),
        link("hand", "checks", "review", { highlight: true }),
        link("reads", "review", "reader", { label: "reads" }),
        link("merges", "reader", "main", { label: "merges" }),
        packet("change", "hand", { label: "waiting", tone: "red" })
      ),
    },
    {
      body: [
        "People describe factories with ladders of levels. The ladders differ, but they put the large step at the same point. At that point a person stops reading the work, not writing it.",
        {
          at: "reader",
          text: "Thus, use one axis. In a light factory a person merges, with the evidence to look at. In a dark factory nobody reads the work.",
        },
        "The name comes from plants that operate with the lights off, because no people work there.",
      ],
      callout:
        "Light: a person merges with evidence. Dark: nobody reads the work. That is the axis.",
      changed: ["Nothing new in the drawing: look at the reader"],
      chapter: "insight",
      id: "one-axis",
      label: "One axis: who reads the work",
      metrics: { late: 3, read: "all, skimmed", unread: "none", wait: 4 },
      scene: scene(
        queue("tickets", { at: [0, 1], label: "Tickets", level: 0.3 }),
        agent("builder", { at: [1, 1], block: "crew", label: "Agents" }),
        gate("checks", { at: [2, 1], label: "Checks" }),
        queue("review", { at: [3, 2], label: "Review queue", level: 1 }),
        human("reader", {
          at: [4, 2],
          highlight: true,
          label: "Reader",
          note: "light",
        }),
        repository("main", { at: [5, 1], block: "page", label: "Product" }),
        link("take", "tickets", "builder"),
        link("build", "builder", "checks"),
        link("hand", "checks", "review"),
        link("reads", "review", "reader", { label: "reads" }),
        link("merges", "reader", "main", { highlight: true, label: "merges" })
      ),
    },
    {
      body: [
        "Go fully dark. Remove the reader and merge each change that passes the checks. The queue goes away, and changes merge in minutes.",
        {
          at: "checks",
          text: "But these are checks that the agents could see and satisfy.",
        },
        {
          at: "main",
          text: "Faults now show in use, weeks later, in code that no person ever opened.",
        },
      ],
      callout:
        "When you remove the reader, you remove the wait. You do not remove the faults that the reader caught.",
      changed: [
        "The reader and the review queue are gone",
        "Changes merge unread",
      ],
      chapter: "problem",
      id: "fully-dark",
      label: "Dark: no queue, and no reader",
      metrics: { late: 9, read: "none", unread: "all new code", wait: 0 },
      predict: {
        answer:
          "They increase. Reading was a check too. The agents could see the other checks and satisfy them.",
        options: [
          "They stay the same: the checks catch them",
          "They increase: the reader caught faults too",
          "They decrease: tired readers caused them",
        ],
        question:
          "You remove the reader and merge each change that passes the checks. The wait goes away. What happens to the faults found after the merge?",
        right: 1,
      },
      scene: scene(
        queue("tickets", { at: [0, 1], label: "Tickets", level: 0.3 }),
        agent("builder", { at: [1, 1], block: "crew", label: "Agents" }),
        gate("checks", { at: [2, 1], label: "Checks" }),
        repository("main", {
          at: [5, 1],
          block: "page",
          highlight: true,
          label: "Product",
          note: "nobody read it",
          tone: "red",
        }),
        link("take", "tickets", "builder"),
        link("build", "builder", "checks"),
        link("unread", "checks", "main", {
          highlight: true,
          label: "merges unread",
        }),
        packet("change", "unread", { label: "unread", tone: "red" })
      ),
    },
    {
      body: [
        "Ask what reading gave you. It gave proof that the change does the requested work and breaks nothing else. Evidence can give part of that proof without the reading.",
        {
          at: "evidence",
          text: "A good evidence pack holds a check that failed before the change and passes after it. It holds a recording of the real product in operation. It also holds the findings of a reviewer with fresh eyes, and the risks that stay open.",
        },
        "The pack counts only when the agent that wrote the change could not write the evidence too.",
      ],
      callout:
        "Evidence replaces reading only when it comes from something the builder cannot change.",
      changed: ["An evidence pack travels with each change"],
      chapter: "technique",
      id: "evidence-replaces-reading",
      label: "Evidence that can replace reading",
      lever: {
        goal: {
          found:
            "A fresh reviewer is not the builder, so the builder could not write these findings. The builder wrote the other two pieces.",
          reading: "counts as proof",
        },
        kind: "choice",
        options: [
          {
            label: "The builder's summary",
            reading: "does not count as proof",
            spot: ["builder"],
          },
          {
            label: "Tests by the builder",
            reading: "does not count as proof",
            spot: ["builder"],
          },
          {
            label: "Fresh reviewer findings",
            reading: "counts as proof",
            spot: ["evidence"],
          },
        ],
        outcome: "This evidence",
        prompt: "The pack holds",
        task: "Pick each piece of evidence. Find the piece that can replace reading.",
      },
      metrics: { late: 5, read: "none", unread: "all new code", wait: 0 },
      predict: {
        answer:
          "You need proof that comes from outside the agent that wrote the change. A check that failed before and passes now is such proof. So are the findings of a fresh reviewer.",
        options: [
          "The builder's word that it works",
          "Proof that the builder did not write",
          "A longer description of the change",
        ],
        question:
          "Nobody will read this change line by line. What do you need to see before you let it merge?",
        right: 1,
      },
      scene: scene(
        queue("tickets", { at: [0, 1], label: "Tickets", level: 0.3 }),
        agent("builder", { at: [1, 1], block: "crew", label: "Agents" }),
        gate("checks", { at: [2, 1], label: "Checks" }),
        station("evidence", {
          at: [3, 0],
          highlight: true,
          label: "Evidence pack",
          tone: "green",
        }),
        repository("main", { at: [5, 1], block: "page", label: "Product" }),
        link("take", "tickets", "builder"),
        link("build", "builder", "checks"),
        link("prove", "checks", "evidence", {
          highlight: true,
          label: "proof",
        }),
        link("unread", "checks", "main", {
          dashed: true,
          label: "merges unread",
        }),
        packet("pack", "prove", { label: "evidence", tone: "green" })
      ),
    },
    {
      body: [
        "You do not choose one point for the whole factory. You gate by consequence, as before.",
        {
          at: "risk",
          text: "A risk gate sorts each change by the cost of a mistake. A low-risk change merges on its evidence. A high-risk change goes to a person.",
        },
        "People who write about levels of autonomy say the same. A person moves along this axis many times each day. The level follows the proof that you have, not your ambition.",
      ],
      callout:
        "Choose how much to read for each change, by the cost of a mistake.",
      changed: [
        "A risk gate sorts the changes",
        "Low risk merges on evidence",
        "High risk goes to the reader",
      ],
      chapter: "solution",
      id: "the-dial-per-change",
      label: "Set the dial per change, by risk",
      lever: {
        goal: {
          found:
            "A mistake in sign-in, payment or deletion costs much, so a person reads such a change. A spelling fix or a routine update merges on its evidence.",
          reading: "goes to the reader",
        },
        kind: "choice",
        options: [
          {
            label: "A spelling fix",
            reading: "merges on its evidence",
            spot: ["evidence"],
          },
          {
            label: "A routine update",
            reading: "merges on its evidence",
            spot: ["evidence"],
          },
          {
            label: "A change to payment",
            reading: "goes to the reader",
            spot: ["reader"],
          },
          {
            label: "A change to sign-in",
            reading: "goes to the reader",
            spot: ["reader"],
          },
        ],
        outcome: "This change",
        prompt: "The change is",
        task: "Pick each change. Find a change that a person must read.",
      },
      metrics: { late: 2, read: "by risk", unread: "the safe lane", wait: 0.5 },
      predict: {
        answer:
          "No. Choose for each change. A change with a small cost of a mistake merges on its evidence, and a person reads the others.",
        options: [
          "Yes, one rule for the whole factory",
          "No, choose for each change by its risk",
          "No, read each second change",
        ],
        question:
          "The light line has a long wait. The dark line has no wait, but more faults show after the merge. Must you choose one of the two for all changes?",
        right: 1,
      },
      scene: scene(
        queue("tickets", { at: [0, 1], label: "Tickets", level: 0.3 }),
        agent("builder", { at: [1, 1], block: "crew", label: "Agents" }),
        gate("checks", { at: [2, 1], label: "Checks" }),
        station("evidence", {
          at: [3, 0],
          label: "Evidence pack",
          tone: "green",
        }),
        gate("risk", {
          at: [4, 0],
          highlight: true,
          label: "Risk gate",
          tone: "green",
        }),
        queue("review", { at: [3, 2], label: "Review queue", level: 0.2 }),
        human("reader", { at: [4, 2], label: "Reader" }),
        repository("main", { at: [5, 1], block: "page", label: "Product" }),
        link("take", "tickets", "builder"),
        link("build", "builder", "checks"),
        link("prove", "checks", "evidence", { label: "proof" }),
        link("sort", "evidence", "risk"),
        link("low", "risk", "main", { highlight: true, label: "low risk" }),
        link("high", "risk", "review", { label: "high risk" }),
        link("reads", "review", "reader", { label: "reads" }),
        link("merges", "reader", "main", { label: "merges" }),
        packet("safe", "low", { label: "on evidence", tone: "green" })
      ),
    },
    {
      body: [
        {
          at: "risk",
          text: "The dial is a rule, and a rule can sort wrongly. A risky change with a safe mark merges unread. A person must own that rule and look for its misses.",
        },
        {
          at: "main",
          text: "The unread lane also grows a body of code that nobody understands. The code passes today. No fast check tells you if you can still change it in a year.",
        },
      ],
      callout:
        "Each change that you do not read is a small loan against what your team understands.",
      changed: [
        "A risky change passes through the safe lane",
        "Unread code collects in the product",
      ],
      chapter: "trade-off",
      id: "what-the-dial-costs",
      label: "What the dial costs",
      metrics: { late: 3, read: "by risk", unread: "growing", wait: 0.5 },
      scene: scene(
        queue("tickets", { at: [0, 1], label: "Tickets", level: 0.3 }),
        agent("builder", { at: [1, 1], block: "crew", label: "Agents" }),
        gate("checks", { at: [2, 1], label: "Checks" }),
        station("evidence", {
          at: [3, 0],
          label: "Evidence pack",
          tone: "green",
        }),
        gate("risk", {
          at: [4, 0],
          highlight: true,
          label: "Risk gate",
          note: "sorted wrongly",
          tone: "red",
        }),
        queue("review", { at: [3, 2], label: "Review queue", level: 0.2 }),
        human("reader", { at: [4, 2], label: "Reader" }),
        repository("main", {
          at: [5, 1],
          block: "page",
          label: "Product",
          note: "partly unread",
          tone: "amber",
        }),
        link("take", "tickets", "builder"),
        link("build", "builder", "checks"),
        link("prove", "checks", "evidence", { label: "proof" }),
        link("sort", "evidence", "risk"),
        link("low", "risk", "main", { highlight: true, label: "low risk" }),
        link("high", "risk", "review", { label: "high risk" }),
        link("reads", "review", "reader", { label: "reads" }),
        link("merges", "reader", "main", { label: "merges" }),
        packet("safe", "low", { label: "risky", tone: "red" })
      ),
    },
    {
      body: [
        "Look at the published accounts. The large companies that describe their factories keep a person at the merge, at least for risky changes.",
        {
          at: "reader",
          text: `One company reports ${fact("m10.human-read-changes-weekly")} agent-written changes merged each week. A person reviewed each one.`,
        },
        "Some companies let routine upkeep merge unread. The fully dark factories are small teams. We know them from their own accounts and from a demonstration to one visitor. Nobody from outside audited one.",
      ],
      callout:
        "Many companies report light factories at scale. A few small teams report dark factories, about themselves.",
      changed: ["Nothing new in the drawing: most companies built this line"],
      chapter: "insight",
      id: "what-is-known",
      label: "What is known, and who says so",
      metrics: { late: 2, read: "by risk", unread: "the safe lane", wait: 0.5 },
      scene: scene(
        queue("tickets", { at: [0, 1], label: "Tickets", level: 0.3 }),
        agent("builder", { at: [1, 1], block: "crew", label: "Agents" }),
        gate("checks", { at: [2, 1], label: "Checks" }),
        station("evidence", {
          at: [3, 0],
          label: "Evidence pack",
          tone: "green",
        }),
        gate("risk", { at: [4, 0], label: "Risk gate", tone: "green" }),
        queue("review", { at: [3, 2], label: "Review queue", level: 0.2 }),
        human("reader", {
          at: [4, 2],
          highlight: true,
          label: "Reader",
          note: "still here",
        }),
        repository("main", { at: [5, 1], block: "page", label: "Product" }),
        link("take", "tickets", "builder"),
        link("build", "builder", "checks"),
        link("prove", "checks", "evidence", { label: "proof" }),
        link("sort", "evidence", "risk"),
        link("low", "risk", "main", { dashed: true, label: "low risk" }),
        link("high", "risk", "review", { label: "high risk" }),
        link("reads", "review", "reader", { label: "reads" }),
        link("merges", "reader", "main", { highlight: true, label: "merges" })
      ),
    },
    {
      body: [
        "One axis separates factories: a person merges with evidence, or nobody reads the work.",
        "Evidence can replace reading when the builder cannot write it. Set the dial for each change, by the cost of a mistake.",
        "Published factories at scale are light. The dark factories report on themselves. Unread code is a debt that somebody pays later.",
      ],
      callout:
        "Next: design a small factory from an empty page. The first thing that breaks is not technical.",
      changed: [],
      chapter: "recap",
      id: "recap",
      label: "What to keep",
      metrics: { late: 2, read: "by risk", unread: "the safe lane", wait: 0.5 },
      scene: scene(
        queue("tickets", { at: [0, 1], label: "Tickets", level: 0.3 }),
        agent("builder", { at: [1, 1], block: "crew", label: "Agents" }),
        gate("checks", { at: [2, 1], label: "Checks" }),
        station("evidence", {
          at: [3, 0],
          label: "Evidence pack",
          tone: "green",
        }),
        gate("risk", { at: [4, 0], label: "Risk gate", tone: "green" }),
        queue("review", { at: [3, 2], label: "Review queue", level: 0.2 }),
        human("reader", { at: [4, 2], label: "Reader" }),
        repository("main", { at: [5, 1], block: "page", label: "Product" }),
        link("take", "tickets", "builder"),
        link("build", "builder", "checks"),
        link("prove", "checks", "evidence", { label: "proof" }),
        link("sort", "evidence", "risk"),
        link("low", "risk", "main", { label: "low risk" }),
        link("high", "risk", "review", { label: "high risk" }),
        link("reads", "review", "reader", { label: "reads" }),
        link("merges", "reader", "main", { label: "merges" })
      ),
    },
  ],
  subtitle:
    "The one axis that separates factories, and what can replace reading",
  title: "Light or dark: choosing how much to read",
  volatility: "fast",
});
