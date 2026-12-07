import { scene } from "@factories/scene/build";
import {
  flow,
  harness,
  hop,
  human,
  instructions,
  link,
  model,
  packet,
  repository,
  tool,
} from "@factories/scene/kit";
import { defineLesson } from "../../src/define-lesson.ts";
import { fact } from "../../src/facts.ts";

export default defineLesson({
  difficulty: "intermediate",
  id: "read-draft-change-release",
  minutes: 9,
  module: "04-the-harness",
  recall: [
    {
      answer:
        "The keys and tools that it holds. A key decides what the agent can do.",
      options: [
        "The rung that its instruction file names",
        "The keys and tools that the agent holds",
        "The record of its work in earlier tasks",
        "The strength of the model that it runs on",
      ],
      partly: [
        {
          at: 2,
          why: "The record is your evidence for the rung that you give. But the agent stands where its keys put it, whatever the record shows.",
        },
      ],
      question:
        "What decides which rung of the permission ladder an agent stands on?",
      right: 1,
      wrong: [
        {
          at: 0,
          why: "The file is advice that the model reads. It does not limit what the keys of the agent can do.",
        },
        {
          at: 3,
          why: "A stronger model makes fewer mistakes. It can still do everything that its keys allow.",
        },
      ],
    },
    {
      answer:
        "A different party. To prepare and to release are two powers, and the second party sees the work fresh.",
      options: [
        "The same agent, after all its checks pass",
        "A second agent with the same model and instructions",
        "A different party, with a view of its own",
      ],
      partly: [
        {
          at: 1,
          why: "A second agent is a separate step, and it can hold a separate key. But with the same model and instructions, it shares the view that made the mistake.",
        },
      ],
      question: "An agent prepares the payment run. Who releases it?",
      right: 2,
      wrong: [
        {
          at: 0,
          why: "The agent made its checks with the same view as its work. A mistake in that view passes the checks.",
        },
      ],
    },
  ],
  reviewedAt: "2026-12-04",
  steps: [
    {
      body: [
        "In many jobs, an agent can prepare the work or finish it. Finance: it prepares the payment run, or it releases the run to the bank. HR: it drafts the letter, or it sends the letter.",
        "Marketing: it drafts the campaign, or it schedules the send. Code: it opens a branch with the change, or it merges the branch into the main version.",
      ],
      callout:
        "To prepare and to finish are two different powers. Before you start an agent, ask which of the two it holds.",
      chapter: "setup",
      id: "prepare-or-finish",
      label: "Prepare the work, or finish it",
      scene: scene(
        human("you", { at: [0, 1] }),
        harness("harness", { at: [1, 1], label: "Harness" }),
        model("model", { at: [1, 0] }),
        tool("read", { at: [1, 2], block: "table", label: "Read" }),
        repository("draft", {
          at: [2, 2],
          block: "page",
          highlight: true,
          label: "Draft",
        }),
        tool("change", { at: [2, 1], block: "filebox", label: "Change" }),
        tool("release", {
          at: [2, 0],
          block: "envelope",
          highlight: true,
          label: "Release",
        }),
        link("ask", "you", "harness", { label: "ask" }),
        link("call", "harness", "model", { label: "call" }),
        link("reply", "model", "harness", { label: "reply" }),
        link("r-read", "harness", "read", { label: "reads" }),
        link("read-result", "read", "harness", { label: "result" }),
        link("r-draft", "harness", "draft", { label: "writes" }),
        link("r-change", "harness", "change", { label: "changes" }),
        link("r-release", "harness", "release", { label: "runs" }),
        flow(
          hop("ask"),
          hop("call"),
          hop("reply", "request"),
          hop("r-read"),
          hop("read-result"),
          hop("call", "again"),
          hop("reply", "draft"),
          hop("r-draft")
        )
      ),
    },
    {
      body: [
        {
          at: "draft",
          text: "Read is the lowest rung: the agent looks and changes nothing. Draft is the next rung: the agent writes something that a person must still accept, such as a letter in the drafts folder.",
        },
        {
          at: "change",
          text: "Change: the agent changes something inside your own systems, and you can undo the change. An example is an edit in a shared sheet with version history.",
        },
        {
          at: "release",
          text: "Release: the agent does something that you cannot undo, or that leaves your organization. It sends, pays, publishes or merges.",
        },
      ],
      callout:
        "Each rung up needs more trust, because a mistake there costs more and is harder to undo.",
      chapter: "technique",
      id: "four-rungs",
      label: "Four rungs: read, draft, change, release",
      lever: {
        goal: {
          found:
            "A scheduled send leaves at the set time, and no person looks at it at that moment. So the agent that schedules it holds the release rung, unless a person must confirm before the set time.",
          reading: "release",
        },
        kind: "choice",
        options: [
          {
            label: "Reads bank statements",
            reading: "read",
            scene: {
              put: [
                flow(
                  hop("ask"),
                  hop("call"),
                  hop("reply", "request"),
                  hop("r-read"),
                  hop("read-result"),
                  hop("call", "again"),
                  hop("reply", "answer")
                ),
                link("r-read", "harness", "read", {
                  highlight: true,
                  label: "reads",
                }),
                packet("act", "r-read", { label: "statements", tone: "green" }),
              ],
            },
            spot: ["read"],
          },
          {
            label: "Prepares a payment run",
            reading: "draft",
            scene: {
              put: [
                link("r-draft", "harness", "draft", {
                  highlight: true,
                  label: "writes",
                }),
                packet("act", "r-draft", {
                  label: "payment run",
                  tone: "green",
                }),
              ],
            },
            spot: ["draft"],
          },
          {
            label: "Fixes a shared sheet",
            reading: "change",
            scene: {
              put: [
                flow(
                  hop("ask"),
                  hop("call"),
                  hop("reply", "request"),
                  hop("r-change"),
                  hop("change-result"),
                  hop("call", "again"),
                  hop("reply", "answer")
                ),
                link("change-result", "change", "harness", { label: "result" }),
                link("r-change", "harness", "change", {
                  highlight: true,
                  label: "changes",
                }),
                packet("act", "r-change", {
                  label: "sheet edit",
                  tone: "amber",
                }),
              ],
            },
            spot: ["change"],
          },
          {
            label: "Schedules a campaign",
            reading: "release",
            scene: {
              put: [
                flow(
                  hop("ask"),
                  hop("call"),
                  hop("reply", "request"),
                  hop("r-release"),
                  hop("release-result"),
                  hop("call", "again"),
                  hop("reply", "answer")
                ),
                link("release-result", "release", "harness", {
                  label: "result",
                }),
                link("r-release", "harness", "release", {
                  highlight: true,
                  label: "runs",
                }),
                packet("act", "r-release", { label: "campaign", tone: "red" }),
              ],
            },
            spot: ["release"],
          },
        ],
        outcome: "The rung",
        prompt: "The agent",
        task: "Pick each action. Find the action that puts the agent on the release rung.",
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        harness("harness", { at: [1, 1], label: "Harness" }),
        model("model", { at: [1, 0] }),
        tool("read", {
          at: [1, 2],
          block: "table",
          label: "Read",
          note: "looks",
          tone: "green",
        }),
        repository("draft", {
          at: [2, 2],
          block: "page",
          label: "Draft",
          note: "a person accepts",
          tone: "green",
        }),
        tool("change", {
          at: [2, 1],
          block: "filebox",
          label: "Change",
          note: "you can undo",
          tone: "amber",
        }),
        tool("release", {
          at: [2, 0],
          block: "envelope",
          highlight: true,
          label: "Release",
          note: "no way back",
          tone: "red",
        }),
        link("ask", "you", "harness", { label: "ask" }),
        link("call", "harness", "model", { label: "call" }),
        link("reply", "model", "harness", { label: "reply" }),
        link("r-read", "harness", "read", { label: "reads" }),
        link("read-result", "read", "harness", { label: "result" }),
        link("r-draft", "harness", "draft", { label: "writes" }),
        link("r-change", "harness", "change", { label: "changes" }),
        link("r-release", "harness", "release", { label: "runs" }),
        flow(
          hop("ask"),
          hop("call"),
          hop("reply", "request"),
          hop("r-read"),
          hop("read-result"),
          hop("call", "again"),
          hop("reply", "draft"),
          hop("r-draft")
        )
      ),
    },
    {
      body: [
        {
          at: "file",
          text: "Your instruction file says: prepare the payment run, and never release it. As with instruction files, the model reads that line as advice.",
        },
        {
          at: "keys",
          text: "The bank key that the agent holds can approve payments. So the bank accepts a release from the agent, whatever the file says.",
        },
        "One day a supplier writes that a payment is late and urgent. The agent releases the run itself, with one wrong amount in it.",
      ],
      callout:
        "The keys and tools that the agent holds decide its rung. A line in the instruction file does not.",
      chapter: "problem",
      id: "the-key-decides",
      label: "The file says draft, the key says release",
      predict: {
        answer:
          "Release. The key decides what the bank accepts, whatever the file says.",
        options: [
          "Draft: the model read the line, so it stops there",
          "Release: the bank accepts what the key allows",
          "Draft: the harness applies the line in the file",
        ],
        question:
          "Your instruction file says: prepare the payment run, never release it. The bank key of the agent can approve payments. Which rung can the agent reach?",
        right: 1,
        wrong: [
          {
            at: 0,
            why: "The model reads the line as advice. One urgent mail can make it ignore the line.",
          },
          {
            at: 2,
            why: "The harness loads the file for the model. It applies no rule from it.",
          },
        ],
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        harness("harness", { at: [1, 1], label: "Harness" }),
        model("model", { at: [1, 0], note: "it is urgent" }),
        instructions("file", {
          at: [0, 0],
          label: "Instruction file",
          note: "never release",
        }),
        repository("keys", {
          at: [0, 2],
          block: "keycard",
          highlight: true,
          label: "Keys",
          note: "can approve",
          tone: "red",
        }),
        tool("read", { at: [1, 2], block: "table", label: "Read" }),
        repository("draft", { at: [2, 2], block: "page", label: "Draft" }),
        tool("change", { at: [2, 1], block: "filebox", label: "Change" }),
        tool("release", {
          note: "used",
          at: [2, 0],
          block: "envelope",
          highlight: true,
          label: "Release",
          tone: "red",
        }),
        link("ask", "you", "harness", { label: "ask" }),
        link("load", "file", "harness", { dashed: true, label: "loads" }),
        link("grant", "keys", "harness", { highlight: true, label: "grants" }),
        link("call", "harness", "model", { label: "call" }),
        link("reply", "model", "harness", { label: "reply" }),
        link("r-read", "harness", "read", { label: "reads" }),
        link("read-result", "read", "harness", { label: "result" }),
        link("r-draft", "harness", "draft", { label: "writes" }),
        link("r-change", "harness", "change", { label: "changes" }),
        link("r-release", "harness", "release", {
          highlight: true,
          label: "runs",
        }),
        link("release-result", "release", "harness", { label: "result" }),
        packet("run", "r-release", { label: "payment run", tone: "red" }),
        flow(
          hop("ask"),
          hop("grant"),
          hop("call"),
          hop("reply", "request"),
          hop("r-read"),
          hop("read-result"),
          hop("call", "again"),
          hop("reply", "request"),
          hop("r-release"),
          hop("release-result"),
          hop("call", "again"),
          hop("reply", "answer")
        )
      ),
    },
    {
      body: [
        {
          at: "keys",
          text: "Set the rung where it holds: in the keys and the tools. A key acts before the action, as a guardrail does. Give the agent a bank key that can only prepare payments. Give it no tool that releases.",
        },
        {
          at: "draft",
          text: "The urgent mail arrives again. The agent prepares the run, and the run waits as a draft. The bank refuses a release with this key.",
        },
      ],
      callout:
        "Give each agent the keys and tools for its rung, and nothing above it.",
      chapter: "solution",
      id: "a-key-for-the-rung",
      label: "Give the agent the key for its rung",
      lever: {
        goal: {
          found:
            "To prepare the run, the agent must read and write drafts. Every ability above that adds risk and no help.",
          reading: "draft",
        },
        kind: "switches",
        otherwise: "none",
        outcome: "The highest rung it can reach",
        prompt: "Abilities of the agent",
        rules: [
          {
            on: [3],
            reading: "release",
            scene: {
              put: [
                flow(
                  hop("ask"),
                  hop("grant"),
                  hop("call"),
                  hop("reply", "request"),
                  hop("r-read"),
                  hop("read-result"),
                  hop("call", "again"),
                  hop("reply", "request"),
                  hop("r-release"),
                  hop("release-result"),
                  hop("call", "again"),
                  hop("reply", "answer")
                ),
                link("release-result", "release", "harness", {
                  label: "result",
                }),
                repository("keys", {
                  at: [0, 2],
                  block: "keycard",
                  highlight: true,
                  label: "Keys",
                  note: "can approve",
                  tone: "red",
                }),
                tool("release", {
                  at: [2, 0],
                  block: "envelope",
                  highlight: true,
                  label: "Release",
                  note: "used",
                  tone: "red",
                }),
                link("r-release", "harness", "release", {
                  highlight: true,
                  label: "runs",
                }),
                packet("run", "r-release", {
                  label: "payment run",
                  tone: "red",
                }),
              ],
            },
          },
          {
            on: [2],
            reading: "change",
            scene: {
              put: [
                repository("keys", {
                  at: [0, 2],
                  block: "keycard",
                  highlight: true,
                  label: "Keys",
                  note: "prepare, edit",
                  tone: "amber",
                }),
                tool("change", {
                  at: [2, 1],
                  block: "filebox",
                  highlight: true,
                  label: "Change",
                  note: "not needed",
                  tone: "amber",
                }),
              ],
            },
          },
          { on: [1], reading: "draft" },
          {
            on: [0],
            reading: "read",
            scene: {
              put: [
                flow(
                  hop("ask"),
                  hop("grant"),
                  hop("call"),
                  hop("reply", "request"),
                  hop("r-read"),
                  hop("read-result"),
                  hop("call", "again"),
                  hop("reply", "answer")
                ),
                repository("keys", {
                  at: [0, 2],
                  block: "keycard",
                  highlight: true,
                  label: "Keys",
                  note: "read only",
                  tone: "amber",
                }),
                repository("draft", {
                  at: [2, 2],
                  block: "page",
                  label: "Draft",
                  note: "no run",
                  tone: "red",
                }),
              ],
              take: ["r-draft"],
            },
          },
          {
            off: [0, 1, 2, 3],
            reading: "none",
            scene: {
              put: [
                flow(hop("ask"), hop("call"), hop("reply")),
                repository("keys", {
                  at: [0, 2],
                  block: "keycard",
                  label: "Keys",
                  note: "no keys",
                  tone: "neutral",
                }),
                model("model", { at: [1, 0], note: "cannot act" }),
              ],
              take: ["r-read", "r-draft", "read-result"],
            },
          },
        ],
        switches: [
          { label: "Read the ledger", on: true },
          { label: "Write drafts", on: true },
          { label: "Edit the shared sheet", on: true },
          { label: "Approve payments", on: true },
        ],
        task: "The agent must prepare the payment run. Remove each ability that it does not need. Find the lowest rung at which it can still do the work.",
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        harness("harness", { at: [1, 1], label: "Harness" }),
        model("model", { at: [1, 0], note: "it is urgent" }),
        instructions("file", { at: [0, 0], label: "Instruction file" }),
        repository("keys", {
          at: [0, 2],
          block: "keycard",
          highlight: true,
          label: "Keys",
          note: "prepare only",
          tone: "green",
        }),
        tool("read", { at: [1, 2], block: "table", label: "Read" }),
        repository("draft", {
          at: [2, 2],
          block: "page",
          highlight: true,
          label: "Draft",
          tone: "green",
        }),
        tool("change", { at: [2, 1], block: "filebox", label: "Change" }),
        tool("release", {
          at: [2, 0],
          block: "envelope",
          label: "Release",
          note: "no key",
          tone: "neutral",
        }),
        link("ask", "you", "harness", { label: "ask" }),
        link("load", "file", "harness", { dashed: true, label: "loads" }),
        link("grant", "keys", "harness", { label: "grants" }),
        link("call", "harness", "model", { label: "call" }),
        link("reply", "model", "harness", { label: "reply" }),
        link("r-read", "harness", "read", { label: "reads" }),
        link("read-result", "read", "harness", { label: "result" }),
        link("r-draft", "harness", "draft", {
          highlight: true,
          label: "writes",
        }),
        link("r-change", "harness", "change", { label: "changes" }),
        packet("run", "r-draft", { label: "payment run", tone: "green" }),
        flow(
          hop("ask"),
          hop("grant"),
          hop("call"),
          hop("reply", "request"),
          hop("r-read"),
          hop("read-result"),
          hop("call", "again"),
          hop("reply", "draft"),
          hop("r-draft")
        )
      ),
    },
    {
      body: [
        "Accountants have an old rule for this: segregation of duties. The person who prepares a payment is not the person who releases it. The second person sees the work fresh.",
        `In ${fact("m04.sod-warning")}, one large audit firm warned that agent workflows can collapse roles that were separate into one process. An agent that prepares and also releases is such a collapse.`,
        {
          at: "approver",
          text: "So keep release with a different party. In HR, the agent drafts the letter and the HR manager sends it. In code, the agent opens the branch and a person merges it.",
        },
      ],
      callout:
        "The one who prepares does not release. This holds for agents as it holds for people.",
      chapter: "insight",
      id: "prepare-is-not-release",
      label: "The one who prepares does not release",
      predict: {
        answer:
          "It reviews with the same view that made the mistake. A second party sees the run fresh.",
        options: [
          "It reads the run too fast to find a wrong amount",
          "It reviews with the view that made the mistake",
          "It holds no key that lets it stop the release",
        ],
        question:
          "The agent that prepared the payment run now also reviews it before the release. Why is that a weak review?",
        right: 1,
        wrong: [
          {
            at: 0,
            why: "Speed is not the problem. With more time, the agent still reads the run the way it wrote it.",
          },
          {
            at: 2,
            why: "This agent holds the key. The weakness is in what it sees, not in what it can do.",
          },
        ],
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        harness("harness", { at: [1, 1], label: "Harness" }),
        model("model", { at: [1, 0] }),
        instructions("file", { at: [0, 0], label: "Instruction file" }),
        repository("keys", {
          at: [0, 2],
          block: "keycard",
          label: "Keys",
          note: "prepare only",
          tone: "green",
        }),
        tool("read", { at: [1, 2], block: "table", label: "Read" }),
        repository("draft", { at: [2, 2], block: "page", label: "Draft" }),
        tool("change", { at: [2, 1], block: "filebox", label: "Change" }),
        tool("release", { at: [2, 0], block: "envelope", label: "Release" }),
        human("approver", {
          at: [3, 1],
          highlight: true,
          label: "Approver",
          note: "sees it fresh",
          tone: "green",
        }),
        link("ask", "you", "harness", { label: "ask" }),
        link("load", "file", "harness", { dashed: true, label: "loads" }),
        link("grant", "keys", "harness", { label: "grants" }),
        link("call", "harness", "model", { label: "call" }),
        link("reply", "model", "harness", { label: "reply" }),
        link("r-read", "harness", "read", { label: "reads" }),
        link("read-result", "read", "harness", { label: "result" }),
        link("r-draft", "harness", "draft", { label: "writes" }),
        link("r-change", "harness", "change", { label: "changes" }),
        link("review", "draft", "approver", {
          highlight: true,
          label: "reviews",
        }),
        link("sign", "approver", "release", {
          highlight: true,
          label: "releases",
        }),
        packet("run", "review", { label: "payment run" }),
        flow(
          hop("ask"),
          hop("grant"),
          hop("call"),
          hop("reply", "request"),
          hop("r-read"),
          hop("read-result"),
          hop("call", "again"),
          hop("reply", "draft"),
          hop("r-draft"),
          hop("review"),
          hop("sign")
        )
      ),
    },
    {
      body: [
        {
          at: "record",
          text: "An agent earns a higher rung the way a new colleague does: with a record. Count its drafts, the drafts that the approver accepted without change, and the mistakes that the approver found.",
        },
        "Let the agent climb one rung at a time, and first only for small cases. For example, let the agent correct supplier addresses in the shared sheet, where version history can undo an edit.",
        "When the record gets worse, lower the rung of the agent again. Some releases stay with a person whatever the record shows, such as a payment under a control that needs two people.",
      ],
      callout:
        "Autonomy follows evidence. The agent climbs a rung when its record shows that it can carry that rung.",
      chapter: "solution",
      id: "earned-autonomy",
      label: "Earn the next rung with a record",
      lever: {
        goal: {
          found:
            "Only the record of the agent in your own work is evidence. Climb one rung, and first only for small cases.",
          reading: "climb one rung, for small cases",
        },
        kind: "choice",
        options: [
          {
            label: "A good feeling",
            reading: "stay at draft",
            scene: {
              take: ["change-result"],
              put: [
                flow(
                  hop("ask"),
                  hop("grant"),
                  hop("call"),
                  hop("reply", "request"),
                  hop("r-read"),
                  hop("read-result"),
                  hop("call", "again"),
                  hop("reply", "draft"),
                  hop("r-draft"),
                  hop("review"),
                  hop("sign"),
                  hop("log")
                ),
                repository("record", {
                  at: [3, 2],
                  block: "ledger",
                  label: "Record",
                  note: "no evidence",
                  tone: "neutral",
                }),
                tool("change", {
                  at: [2, 1],
                  block: "filebox",
                  label: "Change",
                  note: "not yet",
                  tone: "neutral",
                }),
                link("r-change", "harness", "change", {
                  dashed: true,
                  label: "changes",
                }),
              ],
            },
          },
          {
            label: "A promise of the maker",
            reading: "stay at draft",
            scene: {
              take: ["change-result"],
              put: [
                flow(
                  hop("ask"),
                  hop("grant"),
                  hop("call"),
                  hop("reply", "request"),
                  hop("r-read"),
                  hop("read-result"),
                  hop("call", "again"),
                  hop("reply", "draft"),
                  hop("r-draft"),
                  hop("review"),
                  hop("sign"),
                  hop("log")
                ),
                repository("record", {
                  at: [3, 2],
                  block: "ledger",
                  label: "Record",
                  note: "not your work",
                  tone: "amber",
                }),
                tool("change", {
                  at: [2, 1],
                  block: "filebox",
                  label: "Change",
                  note: "not yet",
                  tone: "neutral",
                }),
                link("r-change", "harness", "change", {
                  dashed: true,
                  label: "changes",
                }),
              ],
            },
          },
          {
            label: "A record of drafts",
            reading: "climb one rung, for small cases",
            scene: {
              put: [
                packet("evidence", "log", { label: "accepted", tone: "green" }),
              ],
            },
            spot: ["record"],
          },
        ],
        outcome: "Your decision",
        prompt: "As evidence, you have",
        task: "Pick each kind of evidence. Find the evidence that lets the agent climb a rung.",
      },
      predict: {
        answer:
          "Let it change small things. Climb one rung, and first only for small cases.",
        options: [
          "Let it release the payments that it prepares",
          "Let it change small things that you can undo",
          "Keep it at draft until the record is a year long",
        ],
        partly: [
          {
            at: 2,
            why: "This is safe, and for a release it is right. But the record already supports one rung up for small cases, and a rung that is too low wastes the agent.",
          },
        ],
        question:
          "For months, the approver accepted the drafts of the agent without change. What do you do next?",
        right: 1,
        wrong: [
          {
            at: 0,
            why: "Release is two rungs above draft, and you cannot undo a payment. A record of drafts is no evidence for it.",
          },
        ],
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        harness("harness", { at: [1, 1], label: "Harness" }),
        model("model", { at: [1, 0] }),
        instructions("file", { at: [0, 0], label: "Instruction file" }),
        repository("keys", {
          at: [0, 2],
          block: "keycard",
          label: "Keys",
          note: "prepare, edit",
          tone: "green",
        }),
        tool("read", { at: [1, 2], block: "table", label: "Read" }),
        repository("draft", { at: [2, 2], block: "page", label: "Draft" }),
        tool("change", {
          at: [2, 1],
          block: "filebox",
          highlight: true,
          label: "Change",
          note: "small cases",
          tone: "green",
        }),
        tool("release", { at: [2, 0], block: "envelope", label: "Release" }),
        human("approver", { at: [3, 1], label: "Approver" }),
        repository("record", {
          at: [3, 2],
          block: "ledger",
          highlight: true,
          label: "Record",
          note: "accepted as is",
          tone: "green",
        }),
        link("ask", "you", "harness", { label: "ask" }),
        link("load", "file", "harness", { dashed: true, label: "loads" }),
        link("grant", "keys", "harness", { label: "grants" }),
        link("call", "harness", "model", { label: "call" }),
        link("reply", "model", "harness", { label: "reply" }),
        link("r-read", "harness", "read", { label: "reads" }),
        link("read-result", "read", "harness", { label: "result" }),
        link("r-draft", "harness", "draft", { label: "writes" }),
        link("r-change", "harness", "change", {
          highlight: true,
          label: "changes",
        }),
        link("change-result", "change", "harness", { label: "result" }),
        link("review", "draft", "approver", { label: "reviews" }),
        link("sign", "approver", "release", { label: "releases" }),
        link("log", "approver", "record", { highlight: true, label: "counts" }),
        flow(
          hop("ask"),
          hop("grant"),
          hop("call"),
          hop("reply", "request"),
          hop("r-read"),
          hop("read-result"),
          hop("call", "again"),
          hop("reply", "request"),
          hop("r-change"),
          hop("change-result"),
          hop("call", "again"),
          hop("reply", "draft"),
          hop("r-draft"),
          hop("review"),
          hop("sign"),
          hop("log")
        )
      ),
    },
    {
      body: [
        {
          at: "approver",
          text: "Every draft now waits for the approver. When the drafts come by the hundred, the approver starts to accept them by habit, as with approval fatigue.",
        },
        {
          at: "draft",
          text: "The drafts wait in a queue, and the work moves at the speed of one person. A rung that is too low wastes the agent.",
        },
        "Keep the low rung where a mistake costs much or you cannot undo it. Examples are a payment, a letter that ends a contract and a send to every customer. Let the agent change what version history can undo.",
      ],
      callout:
        "A low rung is safe and slow. Keep it for the releases that you cannot undo.",
      chapter: "trade-off",
      id: "a-low-rung-is-slow",
      label: "A low rung is safe and slow",
      scene: scene(
        human("you", { at: [0, 1] }),
        harness("harness", { at: [1, 1], label: "Harness" }),
        model("model", { at: [1, 0] }),
        instructions("file", { at: [0, 0], label: "Instruction file" }),
        repository("keys", {
          at: [0, 2],
          block: "keycard",
          label: "Keys",
          note: "prepare, edit",
        }),
        tool("read", { at: [1, 2], block: "table", label: "Read" }),
        repository("draft", {
          at: [2, 2],
          block: "page",
          highlight: true,
          label: "Draft",
          note: "waiting",
          tone: "amber",
        }),
        tool("change", { at: [2, 1], block: "filebox", label: "Change" }),
        tool("release", { at: [2, 0], block: "envelope", label: "Release" }),
        human("approver", {
          at: [3, 1],
          highlight: true,
          label: "Approver",
          note: "yes, yes, yes",
          tone: "amber",
        }),
        repository("record", { at: [3, 2], block: "ledger", label: "Record" }),
        link("ask", "you", "harness", { label: "ask" }),
        link("load", "file", "harness", { dashed: true, label: "loads" }),
        link("grant", "keys", "harness", { label: "grants" }),
        link("call", "harness", "model", { label: "call" }),
        link("reply", "model", "harness", { label: "reply" }),
        link("r-read", "harness", "read", { label: "reads" }),
        link("read-result", "read", "harness", { label: "result" }),
        link("r-draft", "harness", "draft", { label: "writes" }),
        link("r-change", "harness", "change", { label: "changes" }),
        link("review", "draft", "approver", {
          highlight: true,
          label: "reviews",
        }),
        link("sign", "approver", "release", { label: "releases" }),
        link("log", "approver", "record", { label: "counts" }),
        packet("queue", "review", { label: "many drafts", tone: "amber" }),
        flow(
          hop("ask"),
          hop("grant"),
          hop("call"),
          hop("reply", "request"),
          hop("r-read"),
          hop("read-result"),
          hop("call", "again"),
          hop("reply", "draft"),
          hop("r-draft"),
          hop("review"),
          hop("sign"),
          hop("log")
        )
      ),
    },
    {
      body: [
        "An agent can stand on four rungs: read, draft, change and release. Each rung up needs more trust, because a mistake there costs more and is harder to undo.",
        "The keys and tools that the agent holds set its rung. They act before the action, as a guardrail does. The instruction file is advice. The one who prepares the work does not release it.",
        "An agent climbs one rung at a time, for small cases first, and only on evidence from its record. Keep the low rung for what you cannot undo.",
      ],
      callout: "Next: a closed place for what the agent runs.",
      chapter: "recap",
      id: "recap",
      label: "What to keep",
      scene: scene(
        human("you", { at: [0, 1] }),
        harness("harness", { at: [1, 1], label: "Harness" }),
        model("model", { at: [1, 0] }),
        instructions("file", { at: [0, 0], label: "Instruction file" }),
        repository("keys", { at: [0, 2], block: "keycard", label: "Keys" }),
        tool("read", { at: [1, 2], block: "table", label: "Read" }),
        repository("draft", { at: [2, 2], block: "page", label: "Draft" }),
        tool("change", { at: [2, 1], block: "filebox", label: "Change" }),
        tool("release", { at: [2, 0], block: "envelope", label: "Release" }),
        human("approver", { at: [3, 1], label: "Approver" }),
        repository("record", { at: [3, 2], block: "ledger", label: "Record" }),
        link("ask", "you", "harness", { label: "ask" }),
        link("load", "file", "harness", { dashed: true, label: "loads" }),
        link("grant", "keys", "harness", { label: "grants" }),
        link("call", "harness", "model", { label: "call" }),
        link("reply", "model", "harness", { label: "reply" }),
        link("r-read", "harness", "read", { label: "reads" }),
        link("read-result", "read", "harness", { label: "result" }),
        link("r-draft", "harness", "draft", { label: "writes" }),
        link("r-change", "harness", "change", { label: "changes" }),
        link("review", "draft", "approver", { label: "reviews" }),
        link("sign", "approver", "release", { label: "releases" }),
        link("log", "approver", "record", { label: "counts" }),
        flow(
          hop("ask"),
          hop("grant"),
          hop("call"),
          hop("reply", "request"),
          hop("r-read"),
          hop("read-result"),
          hop("call", "again"),
          hop("reply", "draft"),
          hop("r-draft"),
          hop("review"),
          hop("sign"),
          hop("log")
        )
      ),
    },
  ],
  subtitle:
    "Which rung an agent stands on, what sets the rung, and how an agent earns the next one",
  title: "Read, draft, change, release: a ladder of permissions",
  volatility: "evergreen",
});
