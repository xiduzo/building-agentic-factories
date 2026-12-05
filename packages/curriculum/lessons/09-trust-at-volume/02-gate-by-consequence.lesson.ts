import { scene } from "@factories/scene/build";
import {
  agent,
  guardrail,
  human,
  instructions,
  link,
  packet,
  queue,
  repository,
  script,
  station,
} from "@factories/scene/kit";
import { defineLesson } from "../../src/define-lesson.ts";
import { fact } from "../../src/facts.ts";

export default defineLesson({
  difficulty: "advanced",
  id: "gate-by-consequence",
  minutes: 11,
  module: "09-trust-at-volume",
  recall: [
    {
      answer:
        "By consequence. Size tells you little. An action that you cannot undo goes to a person before it occurs.",
      options: [
        "By their size",
        "By what can go wrong, and how hard it is to undo",
        "By the agent that made them",
      ],
      question:
        "How do you sort changes into those that a person must read and those that can pass on evidence?",
      right: 1,
    },
    {
      answer:
        "A wrong label of low risk. Keep the fast lane narrow, and check it.",
      options: [
        "A dangerous change with a label of low risk",
        "A harmless change with a label of high risk",
        "A change with no label",
      ],
      question: "Which mistake in the routing of changes costs the most?",
      right: 0,
    },
  ],
  reviewedAt: "2026-12-05",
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
      chapter: "setup",
      id: "one-queue-for-everything",
      label: "One queue for everything",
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
      chapter: "problem",
      id: "the-same-glance",
      label: "The same glance for every change",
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
          text: "The work in the queue is not alike. A mistake in one place does more harm than a mistake in a different place. This is true for code, for payments and for letters.",
        },
      ],
      callout:
        "Sort changes by what can go wrong and how hard it is to undo. Size tells you little.",
      chapter: "insight",
      id: "what-can-go-wrong",
      label: "Ask what can go wrong",
      lever: {
        goal: {
          found:
            "You correct a wrong word in a help text in a minute. Changed bank details, a sent letter or a mail to the whole list can do harm that you cannot undo.",
          reading: "an annoyed reader, and a correction in a minute",
        },
        kind: "choice",
        options: [
          {
            label: "Supplier bank details",
            reading: "money goes to the account of a stranger",
            scene: {
              put: [
                packet("mistake", "approve", {
                  label: "bank details",
                  tone: "red",
                }),
                repository("main", {
                  at: [3, 1],
                  label: "Main code",
                  note: "money lost",
                  tone: "red",
                }),
              ],
            },
          },
          {
            label: "A help text",
            reading: "an annoyed reader, and a correction in a minute",
            scene: {
              put: [
                packet("mistake", "approve", {
                  label: "help text",
                  tone: "green",
                }),
                repository("main", {
                  at: [3, 1],
                  label: "Main code",
                  note: "quick fix",
                  tone: "green",
                }),
              ],
            },
          },
          {
            label: "A contract-ending letter",
            reading: "a lost customer, and you cannot recall it",
            scene: {
              put: [
                packet("mistake", "approve", { label: "letter", tone: "red" }),
                repository("main", {
                  at: [3, 1],
                  label: "Main code",
                  note: "cannot recall",
                  tone: "red",
                }),
              ],
            },
          },
          {
            label: "A mail to the whole list",
            reading: "each reader sees the mistake at the same time",
            scene: {
              put: [
                packet("mistake", "approve", {
                  label: "whole list",
                  tone: "red",
                }),
                repository("main", {
                  at: [3, 1],
                  label: "Main code",
                  note: "all see it",
                  tone: "red",
                }),
              ],
            },
          },
        ],
        outcome: "Worst result",
        prompt: "The mistake is in",
        task: "Pick each place. Find the mistake that you can undo quickly.",
      },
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
          at: "history",
          text: "Ask the second question before the agent acts: can you undo it? Version history keeps each old state of a file, a workbook or the code. A wrong edit is then one restore away.",
        },
        {
          at: "bin",
          text: "A delete can wait some days before it is final. In that time, you can restore what the agent deleted.",
        },
        {
          at: "hold",
          text: "A payment run can wait in a hold before the bank sends it. The hold is a guardrail: a rule before the action. A person can stop a wrong payment during the hold.",
        },
      ],
      callout:
        "Make an action undoable where you can. An action that you cannot undo goes to a person before it occurs.",
      chapter: "technique",
      id: "make-it-undoable",
      label: "Make the work undoable",
      lever: {
        goal: {
          found:
            "A sent mail has no way back. No history, bin or hold can recall it. So a person reads it before it goes, or it does not go to the whole list.",
          reading: "none: a person reads it first",
        },
        kind: "choice",
        options: [
          {
            label: "Edits a shared file",
            reading: "restore an old version",
            scene: {
              put: [
                packet("action", "keep", {
                  label: "old version",
                  tone: "green",
                }),
                repository("history", {
                  at: [4, 0],
                  block: "ledger",
                  highlight: true,
                  label: "Version history",
                  note: "restore",
                  tone: "green",
                }),
              ],
            },
            spot: ["history"],
          },
          {
            label: "Deletes a folder",
            reading: "restore it while the delete waits",
            scene: {
              put: [
                packet("action", "wait", { label: "folder", tone: "green" }),
                queue("bin", {
                  at: [4, 1],
                  highlight: true,
                  label: "Delete waits",
                  level: 0.6,
                  note: "restore",
                  tone: "green",
                }),
              ],
            },
            spot: ["bin"],
          },
          {
            label: "Pays a supplier",
            reading: "stop it during the hold",
            scene: {
              put: [
                packet("action", "pay", { label: "payment", tone: "green" }),
                guardrail("hold", {
                  at: [4, 2],
                  highlight: true,
                  label: "Payment hold",
                  note: "stop it",
                  tone: "green",
                }),
              ],
            },
            spot: ["hold"],
          },
          {
            label: "Mails the whole list",
            reading: "none: a person reads it first",
            scene: {
              put: [
                packet("action", "review", { label: "mail", tone: "red" }),
                human("owner", {
                  at: [2, 2],
                  block: "team",
                  highlight: true,
                  label: "Reviewers",
                  note: "reads first",
                }),
              ],
            },
            spot: ["owner"],
          },
        ],
        outcome: "The way back",
        prompt: "The agent",
        task: "Pick each action. Find the action that you cannot make undoable.",
      },
      predict: {
        answer:
          "Hold the run before the bank sends it. A person can stop a wrong payment during the hold. After the bank sends it, a return depends on the other bank.",
        options: [
          "Ask the bank to return it later",
          "Hold the run before the bank sends it",
          "Read each payment after it leaves",
        ],
        question:
          "An agent prepares the supplier payment run each night. How do you make a wrong payment undoable?",
        right: 1,
      },
      scene: scene(
        agent("line", { at: [0, 0], label: "The line" }),
        queue("changes", { at: [0, 1], label: "Changes", level: 0.8 }),
        human("owner", { at: [2, 2], block: "team", label: "Reviewers" }),
        repository("main", { at: [3, 1], label: "Main code" }),
        repository("history", {
          at: [4, 0],
          block: "ledger",
          highlight: true,
          label: "Version history",
          tone: "green",
        }),
        queue("bin", {
          at: [4, 1],
          highlight: true,
          label: "Delete waits",
          level: 0.3,
          tone: "green",
        }),
        guardrail("hold", {
          at: [4, 2],
          highlight: true,
          label: "Payment hold",
          tone: "green",
        }),
        link("open", "line", "changes", { label: "opens" }),
        link("review", "changes", "owner", { label: "review" }),
        link("approve", "owner", "main", { label: "approve" }),
        link("keep", "main", "history", { label: "old states" }),
        link("wait", "main", "bin", { label: "deletes" }),
        link("pay", "main", "hold", { label: "payments" })
      ),
    },
    {
      body: [
        {
          at: "router",
          text: "Put a router after the queue. It is a script: plain code that follows written routing rules. The rules name the areas where a mistake is costly or hard to undo. A change in one of those areas goes to a person, always.",
        },
        {
          at: "rules",
          text: "People own the routing rules. A model can suggest how risky a change is, but the fixed rule decides. When two opinions differ, the higher risk wins.",
        },
      ],
      callout:
        "People write the routing rules. The model gives an opinion. A fixed rule decides.",
      chapter: "technique",
      id: "a-router-with-written-rules",
      label: "A router with written rules",
      lever: {
        goal: {
          found:
            "A change to payments, bank details, sign-in, deletion, deploy settings or the routing rules themselves goes to a person, always. The routing rules are in the list because they decide where each later change goes.",
          reading: "a person, always",
        },
        kind: "choice",
        options: [
          {
            label: "Spelling in a help text",
            reading: "merges on evidence",
            scene: {
              put: [
                link("low", "router", "evidence", {
                  highlight: true,
                  label: "low risk",
                }),
                link("merge", "evidence", "main", { label: "merge" }),
                packet("change", "low", { label: "spelling", tone: "green" }),
              ],
            },
            spot: ["evidence"],
          },
          {
            label: "Payment above a limit",
            reading: "a person, always",
            scene: {
              put: [
                link("high", "router", "owner", {
                  highlight: true,
                  label: "high risk",
                }),
                packet("change", "high", { label: "payment", tone: "red" }),
              ],
            },
            spot: ["owner"],
          },
          {
            label: "Supplier bank details",
            reading: "a person, always",
            scene: {
              put: [
                link("high", "router", "owner", {
                  highlight: true,
                  label: "high risk",
                }),
                packet("change", "high", {
                  label: "bank details",
                  tone: "red",
                }),
              ],
            },
            spot: ["owner"],
          },
          {
            label: "The routing rules",
            reading: "a person, always",
            scene: {
              put: [
                link("high", "router", "owner", {
                  highlight: true,
                  label: "high risk",
                }),
                packet("change", "high", { label: "rules", tone: "red" }),
                instructions("rules", {
                  at: [1, 0],
                  highlight: true,
                  label: "Routing rules",
                  note: "owned by people",
                }),
              ],
            },
            spot: ["owner", "rules"],
          },
        ],
        outcome: "Where it goes",
        prompt: "This change touches",
        task: "Pick each change. Find which changes always go to a person.",
      },
      predict: {
        answer:
          "People decide, in written rules, and a script applies the rules. The agent that wrote the change does not decide.",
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
        script("router", {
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
        "The silence of a reviewer agent is no approval. You accept it here only because the change is small and easy to undo. A monthly sample of the fast lane measures what the agent misses.",
      ],
      callout:
        "Low risk merges on evidence. High risk waits for a named person who has time to read.",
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
        rules: [
          {
            on: [0, 1, 2],
            reading: "merges with no person",
            scene: {
              put: [
                station("evidence", {
                  at: [2, 0],
                  highlight: true,
                  label: "Evidence",
                  note: "all three",
                  tone: "green",
                }),
              ],
            },
          },
          {
            reading: "goes to a person",
            scene: {
              put: [
                station("evidence", {
                  at: [2, 0],
                  label: "Evidence",
                  note: "a part fails",
                  tone: "red",
                }),
                link("doubt", "evidence", "owner", {
                  highlight: true,
                  label: "if in doubt",
                }),
                link("merge", "evidence", "main", {
                  dashed: true,
                  label: "merge",
                }),
                packet("typo", "doubt", { label: "spelling" }),
              ],
            },
          },
        ],
        switches: [
          { label: "The tests pass", on: true },
          { label: "No reviewer finding", on: false },
          { label: "Small and easy to undo", on: false },
        ],
        task: "Set the parts of the evidence on and off. Find each setting that lets the change merge with no person.",
      },
      scene: scene(
        agent("line", { at: [0, 0], label: "The line" }),
        queue("changes", { at: [0, 1], label: "Changes", level: 0.2 }),
        instructions("rules", { at: [1, 0], label: "Routing rules" }),
        script("router", { at: [1, 1], label: "Router" }),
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
          at: "evidence",
          text: "Give each part of the evidence an owner. A check proves what a record can prove: the tests, the owner tags, the known readers of the data. It gives the same answer each time. Do not ask a model a yes-or-no fact.",
        },
        {
          at: "judge",
          text: "A reviewer agent is a judge for what needs context, such as a reader of the data that no record lists. A judge can be wrong. For some classes, it can flag a risk but never clear it. A person decides.",
        },
        `One team uses this split for changes to its data pipelines. It reports that ${fact("m09.data-merge-no-review")} of them merge with no human review, at a miss rate of ${fact("m09.data-review-miss-rate")}. Most misses came from gaps in its rules.`,
      ],
      callout:
        "Checks prove, a judge weighs, and people own the protected decisions. The judge can flag a risk. Only a person clears it.",
      chapter: "technique",
      id: "three-duties-three-owners",
      label: "Three duties, three owners",
      predict: {
        answer:
          "No. An average can hide a zero. Give each dimension its own minimum, and let a failed rule check stop the change alone.",
        options: [
          "Yes: the average is high",
          "No: each dimension needs its minimum",
          "Only if the reviewer agent agrees",
        ],
        question:
          "A judge scores a change on four dimensions. The average is high, but the score for the rule check is zero. Does the change pass?",
        right: 1,
      },
      scene: scene(
        agent("line", { at: [0, 0], label: "The line" }),
        queue("changes", { at: [0, 1], label: "Changes", level: 0.2 }),
        instructions("rules", { at: [1, 0], label: "Routing rules" }),
        script("router", { at: [1, 1], label: "Router" }),
        station("evidence", {
          at: [2, 0],
          highlight: true,
          label: "Evidence",
          note: "scripts prove",
          tone: "green",
        }),
        agent("judge", {
          at: [3, 0],
          highlight: true,
          label: "Reviewer agent",
          note: "flags, never clears",
        }),
        human("owner", { at: [2, 2], label: "Named owner", note: "decides" }),
        repository("main", { at: [3, 1], label: "Main code" }),
        link("open", "line", "changes", { label: "opens" }),
        link("sort", "changes", "router", { label: "each" }),
        link("guide", "rules", "router", { label: "decide" }),
        link("low", "router", "evidence", { label: "low risk" }),
        link("high", "router", "owner", { label: "high risk" }),
        link("judged", "evidence", "judge", { label: "then" }),
        link("flag", "judge", "owner", { highlight: true, label: "flags" }),
        link("pass", "judge", "main", { label: "merge" }),
        link("approve", "owner", "main", { label: "approve" }),
        packet("risk", "flag", { label: "a risk" })
      ),
    },
    {
      body: [
        {
          at: "law",
          text: `For some work, the fast lane is closed, whatever the evidence. Segregation of duties applies to payments and postings: one party cannot prepare and approve. One audit firm warns that agents ${fact("m09.sod-collapse")}.`,
        },
        `Text that informs the public on matters of public interest must say that it is AI text under ${fact("m09.ai-act-public-text")}. Review by a human editor removes that duty.`,
        `Under the amended Act, hiring tools are high-risk from ${fact("m09.ai-act-hiring")}. Each such tool needs ${fact("m09.ai-act-oversight")}. As on the permission ladder of read, draft, change and release, a person keeps the release here. This is not legal advice.`,
      ],
      callout:
        "Some work always goes to a person: controls or the law decide it, not your evidence.",
      chapter: "insight",
      id: "where-the-fast-lane-is-closed",
      label: "Where the fast lane is closed",
      lever: {
        goal: {
          found:
            "Only the spelling fix may pass with no person. The payment, the public text and the shortlist stay with a person, however good the evidence is.",
          reading: "may merge on evidence",
        },
        kind: "choice",
        options: [
          {
            label: "A supplier payment",
            reading: "a second person approves it",
            scene: {
              put: [
                packet("work", "high", { label: "payment" }),
                human("owner", {
                  at: [2, 2],
                  highlight: true,
                  label: "Named owner",
                  note: "second approver",
                }),
              ],
            },
            spot: ["owner", "law"],
          },
          {
            label: "A public news text",
            reading: "an editor reviews it, or it says it is AI text",
            scene: {
              put: [
                packet("work", "high", { label: "news text" }),
                human("owner", {
                  at: [2, 2],
                  highlight: true,
                  label: "Named owner",
                  note: "editor reads",
                }),
              ],
            },
            spot: ["owner", "law"],
          },
          {
            label: "A candidate shortlist",
            reading: "a person oversees it",
            scene: {
              put: [
                packet("work", "high", { label: "shortlist" }),
                human("owner", {
                  at: [2, 2],
                  highlight: true,
                  label: "Named owner",
                  note: "oversees",
                }),
              ],
            },
            spot: ["owner", "law"],
          },
          {
            label: "A spelling fix",
            reading: "may merge on evidence",
            scene: {
              put: [
                packet("work", "merge", { label: "spelling", tone: "green" }),
                station("evidence", {
                  at: [2, 0],
                  highlight: true,
                  label: "Evidence",
                  note: "enough",
                  tone: "green",
                }),
                link("bind", "law", "owner", {
                  dashed: true,
                  label: "requires",
                }),
              ],
            },
            spot: ["evidence"],
          },
        ],
        outcome: "Where it goes",
        prompt: "The work is",
        task: "Pick each kind of work. Find the work that may pass with no person.",
      },
      predict: {
        answer:
          "No. Under segregation of duties, the party that prepares a payment cannot approve it. Strong evidence does not change that. A person approves.",
        options: [
          "Yes: the evidence is strong",
          "Yes, if the reviewer agent agrees",
          "No: a person must approve it",
        ],
        question:
          "A supplier payment passes each check, and the reviewer agent finds nothing. May it go to the bank with no person?",
        right: 2,
      },
      scene: scene(
        agent("line", { at: [0, 0], label: "The line" }),
        queue("changes", { at: [0, 1], label: "Changes", level: 0.2 }),
        instructions("rules", { at: [1, 0], label: "Routing rules" }),
        script("router", { at: [1, 1], label: "Router" }),
        instructions("law", {
          at: [1, 2],
          highlight: true,
          label: "Law and controls",
          note: "a person, always",
        }),
        station("evidence", { at: [2, 0], label: "Evidence" }),
        human("owner", {
          at: [2, 2],
          highlight: true,
          label: "Named owner",
          note: "releases",
        }),
        repository("main", { at: [3, 1], label: "Main code" }),
        link("open", "line", "changes", { label: "opens" }),
        link("sort", "changes", "router", { label: "each" }),
        link("guide", "rules", "router", { label: "decide" }),
        link("bind", "law", "owner", { highlight: true, label: "requires" }),
        link("low", "router", "evidence", { label: "low risk" }),
        link("high", "router", "owner", { label: "high risk" }),
        link("doubt", "evidence", "owner", {
          dashed: true,
          label: "if in doubt",
        }),
        link("merge", "evidence", "main", { label: "merge" }),
        link("approve", "owner", "main", { label: "approve" })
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
        "A wrong route to a person costs one more review. A wrong route to the fast lane ships a defect that nobody saw. So each month, read a sample of the fast lane. Count its incidents and reverts: changes that undo a merged change.",
      ],
      callout:
        "A wrong label of low risk is the costly mistake. Keep the fast lane narrow and check it.",
      chapter: "trade-off",
      id: "the-lane-widens",
      label: "The fast lane widens quietly",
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
        queue("changes", {
          note: "most go fast",
          at: [0, 1],
          label: "Changes",
          level: 0.2,
        }),
        instructions("rules", {
          at: [1, 0],
          label: "Routing rules",
          note: "loosened",
          tone: "red",
        }),
        script("router", { at: [1, 1], label: "Router" }),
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
        `But in that next report, all incidents each month ${fact("m09.incidents-total-second-report")}. Neither report proves a cause. One company reports ${fact("m09.agent-approved-reverts")} changes that an agent approved. The pilot was small and not random.`,
        "So narrow the fast lane again, and count these numbers in your own factory.",
      ],
      callout:
        "Published figures on merges without review differ a lot. Count your own, lane by lane.",
      chapter: "insight",
      id: "count-your-own",
      label: "Two numbers to watch",
      scene: scene(
        agent("line", { at: [0, 0], label: "The line" }),
        queue("changes", { at: [0, 1], label: "Changes", level: 0.2 }),
        instructions("rules", { at: [1, 0], label: "Routing rules" }),
        script("router", { at: [1, 1], label: "Router" }),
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
        "Widen the fast lane in stages, on evidence. Take a month-end report agent. First it runs in shadow: it works next to the analysts, and you compare the results. Then it drafts, and a person reads each line.",
        "Then people read only the exceptions and a random sample. Last, people read only the exceptions, and an independent check samples the rest. At each stage, the owner can also return to an earlier stage.",
        {
          at: "owner",
          text: "After some weeks, the owner corrects the agent less and less. Do not read that number alone.",
        },
      ],
      callout:
        "Give autonomy in stages, on evidence. Fewer corrections can mean a better agent, or an owner who reads less deeply.",
      chapter: "insight",
      id: "autonomy-in-stages",
      label: "Autonomy in stages",
      predict: {
        answer:
          "Either one. The agent can be better, or the review became shallow. Only an independent sample of the work tells you which.",
        options: [
          "The agent became better",
          "The owner reads less deeply",
          "Either one: a sample tells",
        ],
        question:
          "The agent reads only exceptions now. Each week, the owner overrides it less. What does the fall in overrides tell you?",
        right: 2,
      },
      scene: scene(
        agent("line", { at: [0, 0], label: "The line" }),
        queue("changes", { at: [0, 1], label: "Changes", level: 0.2 }),
        instructions("rules", {
          at: [1, 0],
          label: "Routing rules",
          note: "widened in stages",
        }),
        script("router", { at: [1, 1], label: "Router" }),
        station("evidence", { at: [2, 0], label: "Evidence" }),
        human("owner", {
          at: [2, 2],
          highlight: true,
          label: "Named owner",
          note: "fewer overrides",
          tone: "amber",
        }),
        repository("main", { at: [3, 1], label: "Main code" }),
        station("count", {
          at: [4, 1],
          highlight: true,
          label: "Count",
          note: "independent sample",
          tone: "green",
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
        "Route work by what can go wrong and whether you can undo it. The higher the risk, the stronger the control: advice, then a judge, then a check or a guardrail, then a person.",
        "Make actions undoable with history, a delay on deletes and a hold on payments. People own the routing rules, and a script applies them. Payments, public texts and hiring stay with a person.",
        "Keep the fast lane narrow, and widen it only in stages. Count the merges without review and the incidents for each change, and read a sample.",
      ],
      callout:
        "Next: the evidence itself. Sometimes the agent that built the change also wrote its tests.",
      chapter: "recap",
      id: "recap",
      label: "What to keep",
      scene: scene(
        agent("line", { at: [0, 0], label: "The line" }),
        queue("changes", { at: [0, 1], label: "Changes", level: 0.2 }),
        instructions("rules", { at: [1, 0], label: "Routing rules" }),
        script("router", { at: [1, 1], label: "Router" }),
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
    "Low-risk work passes on evidence, a named person reads what you cannot undo, and some work always needs a person",
  title: "Review by consequence",
  volatility: "fast",
});
