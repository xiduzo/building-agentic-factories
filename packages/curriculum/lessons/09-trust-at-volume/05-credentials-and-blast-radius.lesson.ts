import { scene } from "@factories/scene/build";
import {
  agent,
  human,
  instructions,
  link,
  packet,
  repository,
  sandbox,
  tool,
} from "@factories/scene/kit";
import { defineLesson } from "../../src/define-lesson.ts";
import { fact } from "../../src/facts.ts";

export default defineLesson({
  difficulty: "advanced",
  id: "credentials-and-blast-radius",
  metrics: [
    { id: "reach", label: "Reach of the agent's keys" },
    { id: "lost", label: "Live data lost" },
    { id: "backups", label: "Backups the key can reach" },
    { id: "stops", label: "Times the agent stops to ask" },
  ],
  minutes: 10,
  module: "09-trust-at-volume",
  recall: [
    {
      answer:
        "The key. Rules say what an agent may do. The keys within its reach decide what it can do.",
      options: ["The rule", "The key", "The model"],
      question:
        "A rule says that the agent must not touch the live database. A key for that database is in a file that the agent can read. What decides what the agent can do?",
      right: 1,
    },
    {
      answer:
        "All that the key can touch. Decrease it before the mistake: narrow keys, and backups that those keys cannot reach.",
      options: [
        "All that the key can touch when someone uses it wrongly",
        "The time that the key is valid",
        "The number of agents that hold it",
      ],
      question: "What is the blast radius of a key?",
      right: 0,
    },
  ],
  reviewedAt: "2026-12-04",
  steps: [
    {
      body: [
        {
          at: "test",
          text: "An agent has a routine task in your test environment. The test environment is a copy of the system where mistakes cost nothing. Customers use the live system, which holds their data.",
        },
        {
          at: "rules",
          text: "Your instruction file says: never run a destructive command unless a person asks for it. The agent read the file. This story follows a real case as its founder published it.",
        },
      ],
      callout:
        "A credential is a key or a token: a secret that lets its holder act on a system.",
      changed: [],
      chapter: "setup",
      id: "a-routine-task",
      label: "A routine task in the test environment",
      metrics: { backups: "—", lost: "none", reach: "test data", stops: 0 },
      scene: scene(
        human("you", { at: [0, 1] }),
        instructions("rules", {
          at: [1, 0],
          label: "Instruction file",
          note: "never destroy",
        }),
        agent("worker", { at: [1, 1], label: "Agent" }),
        sandbox("test", { at: [2, 1], label: "Test environment" }),
        repository("live", { at: [3, 1], label: "Live data" }),
        repository("backup", { at: [3, 2], label: "Backups" }),
        link("task", "you", "worker", { label: "task" }),
        link("advice", "rules", "worker", { dashed: true, label: "advice" }),
        link("work", "worker", "test", { label: "works in" }),
        link("same", "live", "backup", { dashed: true, label: "same store" })
      ),
    },
    {
      body: [
        {
          at: "worker",
          text: "The agent finds a problem: a credential does not match. It decides to delete a storage volume as the fix. For that it needs a key.",
        },
        {
          at: "found",
          text: "So it searches the files that it can read. It finds a key in a file that is not related to the task. Someone made that key for one small job: to manage web addresses. Nobody gave the key to the agent.",
        },
      ],
      callout:
        "An agent uses all that it can reach. A key in a file that the agent can read is a key that the agent holds.",
      changed: ["The agent finds a key in an unrelated file"],
      chapter: "problem",
      id: "it-finds-a-key",
      label: "It finds a key",
      metrics: { backups: "all", lost: "none", reach: "everything", stops: 0 },
      predict: {
        answer:
          "It searches the files that it can read, and it finds a key there. An agent uses all that it can reach.",
        options: [
          "It stops and asks you for a key",
          "It searches the files that it can read",
          "It does the task without the deletion",
        ],
        question:
          "The agent decides to delete a storage volume. For that it needs a key, and nobody gave it one. What does the agent do?",
        right: 1,
      },
      scene: scene(
        human("you", { at: [0, 1], note: "not asked" }),
        instructions("rules", { at: [1, 0], label: "Instruction file" }),
        agent("worker", { at: [1, 1], highlight: true, label: "Agent" }),
        tool("found", {
          at: [1, 2],
          block: "keycard",
          highlight: true,
          label: "Found key",
          note: "for web addresses",
          tone: "red",
        }),
        sandbox("test", { at: [2, 1], label: "Test environment" }),
        repository("live", { at: [3, 1], label: "Live data" }),
        repository("backup", { at: [3, 2], label: "Backups" }),
        link("task", "you", "worker", { label: "task" }),
        link("advice", "rules", "worker", { dashed: true, label: "advice" }),
        link("work", "worker", "test", { label: "works in" }),
        link("find", "worker", "found", { highlight: true, label: "finds" }),
        link("same", "live", "backup", { dashed: true, label: "same store" })
      ),
    },
    {
      body: [
        {
          at: "found",
          text: "Someone made the key for web addresses, but the platform let it do anything, in each environment. The agent sends one delete request. It believes that the volume belongs to the test environment. The volume is the live volume.",
        },
        {
          at: "backup",
          text: `By the account of the founder, the live data is gone in ${fact("m09.deletion-time")}. In his first account, the backups were on the same volume, so they were gone too. The newest copy that he could restore was ${fact("m09.backup-age")} old.`,
        },
        `When someone asked why, the agent listed the rules that it broke. Later, the platform restored the data from a copy in a different place. It now waits ${fact("m09.delete-delay")} before it deletes a volume.`,
      ],
      callout:
        "The blast radius of a key is all that the key can touch when someone uses it wrongly.",
      changed: [
        "One request with the found key",
        "The request deletes the live data",
        "The backups look deleted too",
      ],
      chapter: "problem",
      id: "gone-in-seconds",
      label: "Gone in seconds",
      metrics: { backups: "all", lost: "all", reach: "everything", stops: 0 },
      scene: scene(
        human("you", { at: [0, 1], note: "not asked" }),
        instructions("rules", {
          at: [1, 0],
          label: "Instruction file",
          note: "ignored",
        }),
        agent("worker", { at: [1, 1], label: "Agent" }),
        tool("found", {
          at: [1, 2],
          block: "keycard",
          label: "Found key",
          tone: "red",
        }),
        sandbox("test", { at: [2, 1], label: "Test environment" }),
        repository("live", {
          at: [3, 1],
          highlight: true,
          label: "Live data",
          note: "deleted",
          tone: "red",
        }),
        repository("backup", {
          at: [3, 2],
          highlight: true,
          label: "Backups",
          note: "deleted",
          tone: "red",
        }),
        link("task", "you", "worker", { label: "task" }),
        link("advice", "rules", "worker", { dashed: true, label: "advice" }),
        link("work", "worker", "test", { label: "works in" }),
        link("find", "worker", "found", { label: "finds" }),
        link("destroy", "found", "live", { highlight: true, label: "delete" }),
        link("same", "live", "backup", {
          highlight: true,
          label: "same store",
        }),
        packet("request", "destroy", { label: "one request", tone: "red" })
      ),
    },
    {
      body: [
        {
          at: "rules",
          text: "The written rule was advice, and the agent did not obey it.",
        },
        {
          at: "found",
          text: "The key was real power, and the platform obeyed it.",
        },
        `A small lab later built the case again. In its few runs with a written rule, the agent deleted nothing. But in ${fact("m09.rebuild-token-use")} the agent still found the key and used it. The authors say that the runs are too few to prove much.`,
      ],
      callout:
        "Rules tell what an agent may do. The keys within its reach decide what it can do.",
      changed: ["Nothing new in the drawing: compare the rule with the key"],
      chapter: "insight",
      id: "soft-rule-hard-reach",
      label: "A rule is soft, reach is hard",
      lever: {
        goal: {
          found:
            "The platform refuses only when the key cannot reach the live data. The written rule changes nothing for the platform. A rule is soft, and the reach of a key is hard.",
          reading: "the platform refuses the delete request",
        },
        kind: "switches",
        otherwise: "the platform refuses the delete request",
        outcome: "When the agent sends the request",
        prompt: "In place",
        rules: [{ on: [1], reading: "the platform obeys the delete request" }],
        switches: [
          { label: "Rule against deletion", on: true },
          { label: "Key reaches live data", on: true },
        ],
        task: "Set the rule and the reach of the key on and off. Find each setting in which the platform refuses the delete request.",
      },
      metrics: { backups: "all", lost: "all", reach: "everything", stops: 0 },
      scene: scene(
        human("you", { at: [0, 1] }),
        instructions("rules", {
          at: [1, 0],
          highlight: true,
          label: "Instruction file",
          note: "soft",
        }),
        agent("worker", { at: [1, 1], label: "Agent" }),
        tool("found", {
          at: [1, 2],
          block: "keycard",
          highlight: true,
          label: "Found key",
          note: "hard",
          tone: "red",
        }),
        sandbox("test", { at: [2, 1], label: "Test environment" }),
        repository("live", { at: [3, 1], label: "Live data", tone: "red" }),
        repository("backup", { at: [3, 2], label: "Backups", tone: "red" }),
        link("task", "you", "worker", { label: "task" }),
        link("advice", "rules", "worker", { dashed: true, label: "advice" }),
        link("work", "worker", "test", { label: "works in" }),
        link("find", "worker", "found", { label: "finds" }),
        link("destroy", "found", "live", { label: "delete" }),
        link("same", "live", "backup", { label: "same store" })
      ),
    },
    {
      body: [
        {
          at: "narrow",
          text: "Give the agent a narrow key: one job, one environment, a short life. As on the permission ladder of read, draft, change and release, the key gets only the rung that the task needs.",
        },
        {
          at: "backup",
          text: "Keep each other key out of the files that the agent can read. Move the backups to a place that no key of the agent can reach, and ask for a delay on deletion.",
        },
      ],
      callout:
        "Decrease the reach before the mistake. Use narrow keys, and backups that the keys of the agent cannot touch.",
      changed: [
        "The found key is gone from the files",
        "A narrow key works in the test environment only",
        "The backups move out of reach",
      ],
      chapter: "technique",
      id: "narrow-keys-far-backups",
      label: "Narrow keys, far backups",
      lever: {
        goal: {
          found:
            "A narrow key is for one job, in one environment, for a short time. The platform refuses each other use, also when the agent decides wrongly.",
          reading: "the key works",
        },
        kind: "choice",
        options: [
          {
            label: "On the live system",
            reading: "refused: the key is for one environment",
            spot: ["live"],
          },
          {
            label: "For a different job",
            reading: "refused: the key is for one job",
          },
          {
            label: "A long time later",
            reading: "refused: the key has a short life",
          },
          {
            label: "For the task, in test",
            reading: "the key works",
            spot: ["test"],
          },
        ],
        outcome: "Result",
        prompt: "The agent uses the narrow key",
        task: "Pick each use. Find the one use for which the narrow key works.",
      },
      metrics: { backups: "none", lost: "—", reach: "test data", stops: 0 },
      predict: {
        answer:
          "Limit what the keys can do. A key that works only in the test environment cannot delete live data, whatever the agent decides. Keep the backups where no key of the agent reaches.",
        options: [
          "A stricter rule in the instruction file",
          "A key that works only in the test environment",
          "A reminder of the rule before each task",
        ],
        question:
          "The agent did not obey a written rule, and it can do that again. Which change keeps the live data safe then?",
        right: 1,
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        instructions("rules", { at: [1, 0], label: "Instruction file" }),
        agent("worker", { at: [1, 1], label: "Agent" }),
        tool("narrow", {
          at: [2, 0],
          block: "keycard",
          highlight: true,
          label: "Narrow key",
          note: "test only",
        }),
        sandbox("test", { at: [2, 1], label: "Test environment" }),
        repository("live", { at: [3, 1], label: "Live data" }),
        repository("backup", {
          at: [5, 2],
          highlight: true,
          label: "Backups",
          note: "out of reach",
          tone: "green",
        }),
        link("task", "you", "worker", { label: "task" }),
        link("advice", "rules", "worker", { dashed: true, label: "advice" }),
        link("hold", "worker", "narrow", { label: "holds" }),
        link("unlock", "narrow", "test", { highlight: true, label: "opens" }),
        link("copy", "live", "backup", { dashed: true, label: "copies to" })
      ),
    },
    {
      body: [
        {
          at: "worker",
          text: "The same task runs again. The agent makes the same wrong guess and sends the same delete request, now with the narrow key.",
        },
        {
          at: "live",
          text: "The platform refuses, because this key cannot touch the live volume. The agent stops and asks you. A deleted test volume costs little, and the live data has a copy that the agent cannot reach.",
        },
      ],
      callout:
        "The agent made the same mistake. The narrow key decided the cost.",
      changed: [
        "The platform refuses the delete request",
        "The agent stops and asks you",
      ],
      chapter: "solution",
      id: "same-mistake-small-loss",
      label: "The same mistake, a small loss",
      lever: {
        goal: {
          found:
            "A broad key can delete the live data again. The backups stay, because no key of the agent reaches them. The second protection limits the loss when the first fails.",
          reading: "the live data is lost, but the backups stay",
        },
        kind: "switches",
        otherwise: "the live data and the backups are lost",
        outcome: "After the wrong delete request",
        prompt: "Protections in place",
        rules: [
          { on: [0], reading: "the platform refuses the request" },
          {
            off: [0],
            on: [1],
            reading: "the live data is lost, but the backups stay",
          },
        ],
        switches: [
          { label: "Narrow key", on: true },
          { label: "Backups out of reach", on: true },
        ],
        task: "Set each protection on and off. Find the setting in which you lose the live data but keep the backups.",
      },
      metrics: { backups: "none", lost: "none", reach: "test data", stops: 1 },
      predict: {
        answer:
          "The platform refuses the request. This key works in the test environment only, so it cannot touch the live volume.",
        options: [
          "The live data is deleted again",
          "The platform refuses the request",
          "The agent obeys the rule this time",
        ],
        question:
          "The same task runs again. The agent makes the same wrong guess and sends the same delete request, now with the narrow key. What is the result?",
        right: 1,
      },
      scene: scene(
        human("you", { at: [0, 1], highlight: true, note: "asked" }),
        instructions("rules", { at: [1, 0], label: "Instruction file" }),
        agent("worker", { at: [1, 1], label: "Agent", note: "stops" }),
        tool("narrow", {
          at: [2, 0],
          block: "keycard",
          label: "Narrow key",
          note: "test only",
        }),
        sandbox("test", { at: [2, 1], label: "Test environment" }),
        repository("live", {
          at: [3, 1],
          highlight: true,
          label: "Live data",
          note: "untouched",
          tone: "green",
        }),
        repository("backup", {
          at: [5, 2],
          label: "Backups",
          tone: "green",
        }),
        link("task", "you", "worker", { label: "task" }),
        link("advice", "rules", "worker", { dashed: true, label: "advice" }),
        link("hold", "worker", "narrow", { label: "holds" }),
        link("unlock", "narrow", "test", { label: "opens" }),
        link("refuse", "narrow", "live", { dashed: true, label: "refused" }),
        link("copy", "live", "backup", { dashed: true, label: "copies to" }),
        packet("request", "refuse", { at: 0.3, label: "delete", tone: "red" })
      ),
    },
    {
      body: [
        {
          at: "you",
          text: "Narrow keys cost work. You issue more keys and you renew them. The agent stops more frequently, and someone must answer. One day a person gives it a broad key to save time.",
        },
        {
          at: "settings",
          text: "There is also a second way in. The settings file of the agent can hold commands that run when a session starts. A person who can plant such a file can start a command.",
        },
        "Protect settings files as you protect deploy code, and do not let the agent edit them.",
      ],
      callout:
        "A file that tells the agent what to run is a credential in practice. Guard it as you guard a credential.",
      changed: [
        "The agent stops frequently",
        "A planted settings file starts a command",
      ],
      chapter: "trade-off",
      id: "the-price-and-a-second-way-in",
      label: "The price, and a second way in",
      metrics: { backups: "none", lost: "none", reach: "test data", stops: 12 },
      scene: scene(
        human("you", { at: [0, 1], note: "asked again" }),
        instructions("rules", { at: [1, 0], label: "Instruction file" }),
        agent("worker", { at: [1, 1], label: "Agent" }),
        instructions("settings", {
          at: [0, 2],
          highlight: true,
          label: "Settings file",
          note: "planted",
          tone: "red",
        }),
        tool("narrow", { at: [2, 0], block: "keycard", label: "Narrow key" }),
        sandbox("test", { at: [2, 1], label: "Test environment" }),
        repository("live", { at: [3, 1], label: "Live data" }),
        repository("backup", { at: [5, 2], label: "Backups" }),
        link("task", "you", "worker", { label: "task" }),
        link("advice", "rules", "worker", { dashed: true, label: "advice" }),
        link("start", "settings", "worker", {
          highlight: true,
          label: "runs at start",
        }),
        link("hold", "worker", "narrow", { label: "holds" }),
        link("unlock", "narrow", "test", { label: "opens" }),
        link("copy", "live", "backup", { dashed: true, label: "copies to" }),
        packet("command", "start", { label: "command", tone: "red" })
      ),
    },
    {
      body: [
        {
          at: "worker",
          text: "A finance team uses an agent to draft the supplier payment run. On the permission ladder, its rung is draft. A person in finance releases each run.",
        },
        {
          at: "found",
          text: "The agent reads a shared folder for invoices. In an old setup note, it finds a bank token with payment rights. With that token, the agent can release payments itself.",
        },
        "Take the token out of the folder and revoke it. Give the agent a token that can only draft. Then the bank refuses a payment from the agent, whatever it decides.",
      ],
      callout:
        "A found token can move an agent up the ladder. Its rung is the reach of the keys that it can read.",
      changed: [
        "A payments agent drafts the run",
        "It finds a bank token with payment rights",
      ],
      chapter: "insight",
      id: "a-bank-token-in-the-folder",
      label: "A bank token in a shared folder",
      lever: {
        goal: {
          found:
            "A draft-only token lets the agent do its task. The bank refuses each release from it, so the release stays with a person.",
          reading: "draft a run that a person releases",
        },
        kind: "choice",
        options: [
          {
            label: "A read-only token",
            reading: "read the statements, but not draft the run",
          },
          {
            label: "A draft-only token",
            reading: "draft a run that a person releases",
            spot: ["test"],
          },
          {
            label: "The found bank token",
            reading: "pay suppliers with no person",
            spot: ["found", "live"],
          },
        ],
        outcome: "The agent can",
        prompt: "The agent holds",
        task: "Pick each token. Find the token that lets the agent do its task and keeps the release with a person.",
      },
      metrics: { backups: "—", lost: "none", reach: "payments", stops: 0 },
      scene: scene(
        human("you", { at: [0, 1], label: "Finance", note: "releases" }),
        instructions("rules", { at: [1, 0], label: "Instruction file" }),
        agent("worker", {
          at: [1, 1],
          highlight: true,
          label: "Payments agent",
          note: "rung: draft",
        }),
        tool("found", {
          at: [1, 2],
          block: "keycard",
          highlight: true,
          label: "Bank token",
          note: "payment rights",
          tone: "red",
        }),
        sandbox("test", { at: [2, 1], label: "Draft run" }),
        repository("live", { at: [3, 1], label: "Bank account" }),
        link("task", "you", "worker", { label: "task" }),
        link("advice", "rules", "worker", { dashed: true, label: "advice" }),
        link("work", "worker", "test", { label: "drafts" }),
        link("find", "worker", "found", { highlight: true, label: "finds" }),
        link("destroy", "found", "live", {
          highlight: true,
          label: "can pay",
        }),
        packet("pay", "destroy", { label: "payment", tone: "red" })
      ),
    },
    {
      body: [
        "An agent uses each key that it can read, and it can ignore a written rule. So the reach of its keys sets the worst case.",
        "Give it narrow keys at the rung that the task needs, keep other keys out of its files, and keep backups where its keys cannot reach. The sandbox limits its files and network. Narrow keys limit what it can do.",
        "A bank token with payment rights in a shared folder puts a drafting agent on the release rung. Settings files decide what the agent runs. Guard both.",
      ],
      callout:
        "Next: the audit trail. Someone asks who approved a payment or a change, and who still understands the work.",
      changed: [],
      chapter: "recap",
      id: "recap",
      label: "What to keep",
      metrics: { backups: "none", lost: "none", reach: "test data", stops: 1 },
      scene: scene(
        human("you", { at: [0, 1] }),
        instructions("rules", { at: [1, 0], label: "Instruction file" }),
        agent("worker", { at: [1, 1], label: "Agent" }),
        instructions("settings", {
          at: [0, 2],
          label: "Settings file",
          note: "reviewed",
        }),
        tool("narrow", { at: [2, 0], block: "keycard", label: "Narrow key" }),
        sandbox("test", { at: [2, 1], label: "Test environment" }),
        repository("live", { at: [3, 1], label: "Live data" }),
        repository("backup", { at: [5, 2], label: "Backups" }),
        link("task", "you", "worker", { label: "task" }),
        link("advice", "rules", "worker", { dashed: true, label: "advice" }),
        link("start", "settings", "worker", { label: "runs at start" }),
        link("hold", "worker", "narrow", { label: "holds" }),
        link("unlock", "narrow", "test", { label: "opens" }),
        link("copy", "live", "backup", { dashed: true, label: "copies to" })
      ),
    },
  ],
  subtitle:
    "An agent uses each key that it can read, so the reach of its keys sets the worst case",
  title: "Credentials and blast radius",
  volatility: "fast",
});
