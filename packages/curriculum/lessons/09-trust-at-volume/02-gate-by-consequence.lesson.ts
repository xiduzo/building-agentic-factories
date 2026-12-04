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
  station,
} from "@factories/scene/kit";
import { defineLesson } from "../../src/define-lesson.ts";
import { fact } from "../../src/facts.ts";

export default defineLesson({
  difficulty: "advanced",
  id: "gate-by-consequence",
  metrics: [
    { id: "wait", label: "Wait of a low-risk change", unit: "hours" },
    { id: "share", label: "Changes a person reads" },
    { id: "risky", label: "How risky changes are read" },
    { id: "incidents", label: "Incidents this month" },
  ],
  minutes: 9,
  module: "09-trust-at-volume",
  reviewedAt: "2026-12-04",
  steps: [
    {
      body: [
        "Your line opens ninety changes each week. A reviewer agent reads each change first. Then all the changes wait in one queue for your two reviewers.",
        {
          at: "changes",
          text: "Today the queue holds a spelling fix in a help text. Behind it waits a change to the code that pays refunds. The two changes wait the same hours.",
        },
      ],
      callout: "One queue treats each change as if it can do the same harm.",
      changed: [],
      chapter: "setup",
      id: "one-queue-for-everything",
      label: "One queue for everything",
      metrics: { incidents: 3, risky: "in the pile", share: "all", wait: 9 },
      scene: scene(
        agent("line", { at: [0, 0], label: "The line" }),
        queue("changes", {
          at: [0, 1],
          highlight: true,
          label: "Changes",
          level: 0.8,
          note: "all alike",
        }),
        human("owner", { at: [2, 2], block: "team", label: "Reviewers" }),
        repository("main", { at: [3, 1], label: "Main code" }),
        link("open", "line", "changes", { label: "opens" }),
        link("review", "changes", "owner", { label: "review" }),
        link("approve", "owner", "main", { label: "approve" })
      ),
    },
    {
      body: [
        {
          at: "owner",
          text: "The reviewers give each change the same attention. The spelling fix gets two minutes, and the refund change gets two minutes.",
        },
        {
          at: "main",
          text: "Two minutes is too long for the spelling fix and much too short for the refund change. The refund change ships with a wrong rule. Customers get refunds that they must not get.",
        },
      ],
      callout:
        "Equal attention for each change means too little attention for the changes that matter.",
      changed: [
        "The refund change gets a glance",
        "It goes into the main code with a wrong rule",
      ],
      chapter: "problem",
      id: "the-same-glance",
      label: "The same glance for every change",
      metrics: { incidents: 4, risky: "skimmed", share: "all", wait: 9 },
      predict: {
        answer:
          "The refund change. Two minutes is more than the spelling fix needs, and much less than the refund change needs.",
        options: [
          "The spelling fix",
          "The refund change",
          "Neither: equal attention is safe",
        ],
        question:
          "The reviewers give each change the same two minutes. Which of the two changes in the queue ships with a mistake?",
        right: 1,
      },
      scene: scene(
        agent("line", { at: [0, 0], label: "The line" }),
        queue("changes", { at: [0, 1], label: "Changes", level: 0.8 }),
        human("owner", {
          at: [2, 2],
          block: "team",
          highlight: true,
          label: "Reviewers",
          note: "two minutes each",
          tone: "red",
        }),
        repository("main", { at: [3, 1], label: "Main code" }),
        link("open", "line", "changes", { label: "opens" }),
        link("review", "changes", "owner", { label: "review" }),
        link("approve", "owner", "main", {
          highlight: true,
          label: "approve",
        }),
        packet("refund", "approve", { label: "refunds", tone: "red" })
      ),
    },
    {
      body: [
        "For each change, ask two questions. What is the worst possible result? Can you undo it?",
        {
          at: "changes",
          text: "The changes in the queue are not alike. A mistake in one place does more harm than a mistake in a different place.",
        },
      ],
      callout:
        "Sort changes by what can go wrong and how hard it is to undo. Size tells you little.",
      changed: ["Nothing new in the drawing: the changes in the queue differ"],
      chapter: "insight",
      id: "what-can-go-wrong",
      label: "Ask what can go wrong",
      lever: {
        goal: {
          found:
            "You correct a wrong word in a help text in a minute. A wrong rule in sign-in, payments or deletion can do harm that you cannot undo.",
          reading: "an annoyed reader, and a correction in a minute",
        },
        kind: "choice",
        options: [
          { label: "Sign-in", reading: "strangers get in" },
          { label: "Payments", reading: "lost money" },
          {
            label: "A help text",
            reading: "an annoyed reader, and a correction in a minute",
          },
          { label: "Deletion", reading: "destroyed data" },
        ],
        outcome: "Worst result",
        prompt: "The mistake is in",
        task: "Pick each place. Find the mistake that you can undo quickly.",
      },
      metrics: { incidents: 4, risky: "skimmed", share: "all", wait: 9 },
      scene: scene(
        agent("line", { at: [0, 0], label: "The line" }),
        queue("changes", {
          at: [0, 1],
          highlight: true,
          label: "Changes",
          level: 0.8,
          note: "not alike",
        }),
        human("owner", { at: [2, 2], block: "team", label: "Reviewers" }),
        repository("main", { at: [3, 1], label: "Main code" }),
        link("open", "line", "changes", { label: "opens" }),
        link("review", "changes", "owner", { label: "review" }),
        link("approve", "owner", "main", { label: "approve" })
      ),
    },
    {
      body: [
        {
          at: "router",
          text: "Put a router after the queue. It follows written routing rules. The rules name the areas where a mistake is costly or hard to undo. A change that touches one of those areas goes to a person, always.",
        },
        {
          at: "rules",
          text: "People own the routing rules. A model can suggest how risky a change is, but the fixed rule decides. When two opinions differ, the higher risk wins.",
        },
      ],
      callout:
        "People write the routing rules. The model gives an opinion. A fixed rule makes the decision.",
      changed: [
        "A router stands after the queue",
        "Routing rules guide the router",
        "Two ways out: low risk and high risk",
      ],
      chapter: "technique",
      id: "a-router-with-written-rules",
      label: "A router with written rules",
      lever: {
        goal: {
          found:
            "A change to sign-in, payments, deletion, deploy settings or the routing rules themselves goes to a person, always. The routing rules are in the list because they decide where each later change goes.",
          reading: "a person, always",
        },
        kind: "choice",
        options: [
          {
            label: "Spelling in a help text",
            reading: "merges on evidence",
            spot: ["evidence"],
          },
          { label: "Payments", reading: "a person, always", spot: ["owner"] },
          { label: "Sign-in", reading: "a person, always", spot: ["owner"] },
          {
            label: "The routing rules",
            reading: "a person, always",
            spot: ["owner", "rules"],
          },
        ],
        outcome: "Where it goes",
        prompt: "This change touches",
        task: "Pick each change. Find which changes always go to a person.",
      },
      metrics: { incidents: 4, risky: "—", share: "—", wait: 9 },
      predict: {
        answer:
          "People decide, in written rules, and a fixed step applies the rules. The agent that wrote the change does not decide.",
        options: [
          "The agent that wrote the change",
          "A model that rates the risk",
          "People, in written rules",
        ],
        question:
          "You cannot read each change with care. A person must still read the changes where a mistake is costly. Who decides which changes those are?",
        right: 2,
      },
      scene: scene(
        agent("line", { at: [0, 0], label: "The line" }),
        queue("changes", { at: [0, 1], label: "Changes", level: 0.8 }),
        instructions("rules", {
          at: [1, 0],
          label: "Routing rules",
          note: "owned by people",
        }),
        gate("router", {
          at: [1, 1],
          highlight: true,
          label: "Router",
        }),
        station("evidence", { at: [2, 0], label: "Evidence" }),
        human("owner", { at: [2, 2], label: "Named owner" }),
        repository("main", { at: [3, 1], label: "Main code" }),
        link("open", "line", "changes", { label: "opens" }),
        link("sort", "changes", "router", { highlight: true, label: "each" }),
        link("guide", "rules", "router", { label: "decide" }),
        link("low", "router", "evidence", { label: "low risk" }),
        link("high", "router", "owner", { label: "high risk" }),
        link("merge", "evidence", "main", { dashed: true, label: "merge" }),
        link("approve", "owner", "main", { dashed: true, label: "approve" })
      ),
    },
    {
      body: [
        {
          at: "evidence",
          text: "A low-risk change merges on evidence, with no person. The evidence has three parts: the tests pass, the reviewer agent finds nothing, and the change is small and easy to undo.",
        },
        {
          at: "owner",
          text: "The refund change goes to a named owner of payments. She has few changes to read now. Thus she reads this change fully and finds the wrong rule.",
        },
      ],
      callout:
        "Low risk merges on evidence. High risk waits for a named person who has time to read.",
      changed: [
        "The spelling fix merges on evidence",
        "The refund change waits for its owner",
        "A doubtful change goes to a person",
      ],
      chapter: "solution",
      id: "merge-on-evidence",
      label: "Low risk merges on evidence",
      lever: {
        goal: {
          found:
            "All three parts of the evidence must agree. If one part fails, the change goes to a person.",
          reading: "merges with no person",
        },
        kind: "switches",
        otherwise: "goes to a person",
        outcome: "The low-risk change",
        prompt: "The evidence for a low-risk change",
        rules: [{ on: [0, 1, 2], reading: "merges with no person" }],
        switches: [
          { label: "The tests pass", on: true },
          { label: "No reviewer finding", on: false },
          { label: "Small and easy to undo", on: false },
        ],
        task: "Set the parts of the evidence on and off. Find each setting that lets the change merge with no person.",
      },
      metrics: {
        incidents: 1,
        risky: "fully",
        share: "one in three",
        wait: 0.5,
      },
      scene: scene(
        agent("line", { at: [0, 0], label: "The line" }),
        queue("changes", { at: [0, 1], label: "Changes", level: 0.2 }),
        instructions("rules", { at: [1, 0], label: "Routing rules" }),
        gate("router", { at: [1, 1], label: "Router" }),
        station("evidence", {
          at: [2, 0],
          label: "Evidence",
          note: "tests, reviewer agent",
          tone: "green",
        }),
        human("owner", {
          at: [2, 2],
          highlight: true,
          label: "Named owner",
          note: "reads fully",
          tone: "green",
        }),
        repository("main", { at: [3, 1], label: "Main code" }),
        link("open", "line", "changes", { label: "opens" }),
        link("sort", "changes", "router", { label: "each" }),
        link("guide", "rules", "router", { label: "decide" }),
        link("low", "router", "evidence", { label: "low risk" }),
        link("high", "router", "owner", {
          highlight: true,
          label: "high risk",
        }),
        link("doubt", "evidence", "owner", {
          dashed: true,
          label: "if in doubt",
        }),
        link("merge", "evidence", "main", { label: "merge" }),
        link("approve", "owner", "main", { label: "approve" }),
        packet("typo", "merge", { label: "spelling", tone: "green" }),
        packet("refund", "high", { label: "refunds" })
      ),
    },
    {
      body: [
        {
          at: "rules",
          text: "The low-risk way is the fast lane. People like the fast lane, so it widens. Someone adds one more type of change to it.",
        },
        {
          at: "line",
          text: "The agent that writes a change can also label the change as low risk.",
        },
        "A change wrongly sent to a person costs one more review. A change wrongly sent to the fast lane ships a defect that nobody saw. So read a sample of the fast lane each month, and count its reverts and incidents.",
      ],
      callout:
        "A wrong label of low risk is the costly mistake. Keep the fast lane narrow and check it.",
      changed: [
        "Most changes now go through the fast lane",
        "A risky change gets in",
        "The owner sees very little",
      ],
      chapter: "trade-off",
      id: "the-lane-widens",
      label: "The fast lane widens quietly",
      metrics: {
        incidents: 3,
        risky: "some unseen",
        share: "one in ten",
        wait: 0.5,
      },
      predict: {
        answer:
          "The risky change sent to merge on evidence. The other mistake costs one more review. This mistake ships a defect that nobody saw.",
        options: [
          "A low-risk change sent to a person",
          "A risky change sent to merge on evidence",
          "The two mistakes cost the same",
        ],
        question:
          "The router can make two mistakes. It can send a low-risk change to a person, or a risky change to merge on evidence. Which mistake costs more?",
        right: 1,
      },
      scene: scene(
        agent("line", {
          at: [0, 0],
          label: "The line",
          note: "labels its own",
        }),
        queue("changes", { at: [0, 1], label: "Changes", level: 0.2 }),
        instructions("rules", {
          at: [1, 0],
          label: "Routing rules",
          note: "loosened",
          tone: "red",
        }),
        gate("router", { at: [1, 1], label: "Router" }),
        station("evidence", { at: [2, 0], label: "Evidence" }),
        human("owner", { at: [2, 2], label: "Named owner", note: "idle" }),
        repository("main", { at: [3, 1], label: "Main code" }),
        link("open", "line", "changes", { label: "opens" }),
        link("sort", "changes", "router", { label: "each" }),
        link("guide", "rules", "router", { label: "decide" }),
        link("low", "router", "evidence", {
          highlight: true,
          label: "low risk",
        }),
        link("high", "router", "owner", { dashed: true, label: "high risk" }),
        link("doubt", "evidence", "owner", {
          dashed: true,
          label: "if in doubt",
        }),
        link("merge", "evidence", "main", { highlight: true, label: "merge" }),
        link("approve", "owner", "main", { dashed: true, label: "approve" }),
        packet("slipped", "merge", { label: "unseen", tone: "red" })
      ),
    },
    {
      body: [
        {
          at: "count",
          text: `Two numbers warn you: more merges that nobody reviewed, together with more incidents for each merged change. One seller of measurement tools reported both. In its report, incidents for each change ${fact("m09.incidents-first-report")}. Its next report gave that rise as ${fact("m09.incidents-second-report")}.`,
        },
        "The two reports compare different things, and neither report proves a cause. One large company reports fewer reverts for changes that its router approved. But it did not assign changes at random.",
        "So count these numbers in your own factory.",
      ],
      callout:
        "Published figures on merges without review differ much. Count your own, lane by lane.",
      changed: [
        "A station counts merges without a person",
        "It counts incidents for each merged change",
      ],
      chapter: "insight",
      id: "count-your-own",
      label: "Two numbers to watch",
      metrics: {
        incidents: 2,
        risky: "fully",
        share: "one in three",
        wait: 0.5,
      },
      scene: scene(
        agent("line", { at: [0, 0], label: "The line" }),
        queue("changes", { at: [0, 1], label: "Changes", level: 0.2 }),
        instructions("rules", { at: [1, 0], label: "Routing rules" }),
        gate("router", { at: [1, 1], label: "Router" }),
        station("evidence", { at: [2, 0], label: "Evidence" }),
        human("owner", { at: [2, 2], label: "Named owner" }),
        repository("main", { at: [3, 1], label: "Main code" }),
        station("count", {
          at: [4, 1],
          highlight: true,
          label: "Count",
          note: "unread, incidents",
        }),
        link("open", "line", "changes", { label: "opens" }),
        link("sort", "changes", "router", { label: "each" }),
        link("guide", "rules", "router", { label: "decide" }),
        link("low", "router", "evidence", { label: "low risk" }),
        link("high", "router", "owner", { label: "high risk" }),
        link("doubt", "evidence", "owner", {
          dashed: true,
          label: "if in doubt",
        }),
        link("merge", "evidence", "main", { label: "merge" }),
        link("approve", "owner", "main", { label: "approve" }),
        link("watch", "main", "count", { highlight: true, label: "per lane" })
      ),
    },
    {
      body: [
        "Route each change by what can go wrong. Low-risk changes merge on evidence. A named person reads the changes that touch sign-in, payments or deletion.",
        "People own the routing rules, and a fixed step applies them. When in doubt, the change goes to a person.",
        "Keep the fast lane narrow. Count the merges without review and the incidents for each change, and read a sample.",
      ],
      callout:
        "Next: the evidence itself. Sometimes the agent that built the change also wrote its tests.",
      changed: [],
      chapter: "recap",
      id: "recap",
      label: "What to keep",
      metrics: {
        incidents: 1,
        risky: "fully",
        share: "one in three",
        wait: 0.5,
      },
      scene: scene(
        agent("line", { at: [0, 0], label: "The line" }),
        queue("changes", { at: [0, 1], label: "Changes", level: 0.2 }),
        instructions("rules", { at: [1, 0], label: "Routing rules" }),
        gate("router", { at: [1, 1], label: "Router" }),
        station("evidence", { at: [2, 0], label: "Evidence" }),
        human("owner", { at: [2, 2], label: "Named owner" }),
        repository("main", { at: [3, 1], label: "Main code" }),
        station("count", { at: [4, 1], label: "Count" }),
        link("open", "line", "changes", { label: "opens" }),
        link("sort", "changes", "router", { label: "each" }),
        link("guide", "rules", "router", { label: "decide" }),
        link("low", "router", "evidence", { label: "low risk" }),
        link("high", "router", "owner", { label: "high risk" }),
        link("doubt", "evidence", "owner", {
          dashed: true,
          label: "if in doubt",
        }),
        link("merge", "evidence", "main", { label: "merge" }),
        link("approve", "owner", "main", { label: "approve" }),
        link("watch", "main", "count", { label: "per lane" })
      ),
    },
  ],
  subtitle:
    "Low-risk changes merge on evidence, and a named person reads what touches sign-in, payments or deletion",
  title: "Gate by consequence",
  volatility: "fast",
});
