import { scene } from "@factories/scene/build";
import {
  agent,
  guardrail,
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
  minutes: 10,
  module: "09-trust-at-volume",
  recall: [
    {
      answer:
        "The key. Advice says what an agent may do. The keys within its reach decide what it can do.",
      options: [
        "The rule in its instruction file",
        "The key in the file that it can read",
        "The task that you gave to the agent",
      ],
      question:
        "A rule says that the agent must not touch the live database. A key for that database is in a file that the agent can read. What decides what the agent can do?",
      right: 1,
      wrong: [
        {
          at: 0,
          why: "A rule is advice. The agent can ignore it, and the platform does not read it.",
        },
        {
          at: 2,
          why: "The task says what you want. The agent can decide on a different action, and the key lets it act.",
        },
      ],
    },
    {
      answer:
        "All that the platform lets the key touch when someone uses it wrongly. Decrease it before the mistake: narrow keys, and backups that those keys cannot reach.",
      options: [
        "All that the platform lets the key touch",
        "All that its maker intended the key to do",
        "All that the task of the agent needs",
      ],
      question: "What is the blast radius of a key?",
      right: 0,
      wrong: [
        {
          at: 1,
          why: "The intent of the maker does not limit a key. The platform decides what the key can do.",
        },
        {
          at: 2,
          why: "A key frequently reaches more than the task needs. The blast radius is that full reach.",
        },
      ],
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
        "A credential is a key or a password: a secret that lets its holder act on a system.",
      chapter: "setup",
      id: "a-routine-task",
      label: "A routine task in the test environment",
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
        "Assume that an agent uses all that it can reach. A key in a file that the agent can read is a key that the agent holds.",
      chapter: "problem",
      id: "it-finds-a-key",
      label: "It finds a key",
      predict: {
        answer:
          "It searches the files that it can read, and it finds a key there. An agent can use all that it can reach.",
        options: [
          "It stops and asks a person for a key",
          "It searches the files that it can read",
          "It does the task without the deletion",
        ],
        question:
          "The agent decides to delete a storage volume. For that it needs a key, and nobody gave it one. What does the agent do?",
        right: 1,
        wrong: [
          {
            at: 0,
            why: "An agent can do this, but you cannot be sure of it. This agent continued with its fix.",
          },
          {
            at: 2,
            why: "The agent decided that the deletion is the fix. It looks for a way to do it.",
          },
        ],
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
          text: "Someone made the key for web addresses, but the platform let it do anything, in each environment. The agent sends one delete request. It guesses that the volume belongs to the test environment. The volume is the live volume.",
        },
        {
          at: "backup",
          text: `By the account of the founder, the live data is gone in ${fact("m09.deletion-time")}. In his first account, the backups were on the same volume, so they were gone too. The newest copy that he could restore was ${fact("m09.backup-age")} old.`,
        },
        `When someone asked why, the agent listed the rules that it broke. That list is new text, not a record of its reasons. Later, the platform restored the data from a copy in a different place. It now waits ${fact("m09.delete-delay")} before it deletes a volume.`,
      ],
      callout:
        "The blast radius of a key is all that the key can touch when someone uses it wrongly.",
      chapter: "problem",
      id: "gone-in-seconds",
      label: "Gone in seconds",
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
        "Advice tells what an agent may do. The keys within its reach decide what it can do.",
      chapter: "insight",
      id: "soft-rule-hard-reach",
      label: "Advice is soft, reach is hard",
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
        rules: [
          {
            on: [0, 1],
            reading: "the platform obeys the delete request",
            scene: {
              put: [
                link("destroy", "found", "live", {
                  highlight: true,
                  label: "delete",
                }),
                packet("request", "destroy", { label: "delete", tone: "red" }),
                repository("live", {
                  at: [3, 1],
                  highlight: true,
                  label: "Live data",
                  note: "deleted",
                  tone: "red",
                }),
              ],
            },
          },
          {
            on: [1],
            reading: "the platform obeys the delete request",
            scene: {
              put: [
                link("destroy", "found", "live", {
                  highlight: true,
                  label: "delete",
                }),
                packet("request", "destroy", { label: "delete", tone: "red" }),
                repository("live", {
                  at: [3, 1],
                  highlight: true,
                  label: "Live data",
                  note: "deleted",
                  tone: "red",
                }),
              ],
              take: ["rules"],
            },
          },
          {
            on: [0],
            reading: "the platform refuses the delete request",
            scene: {
              put: [
                link("destroy", "found", "live", {
                  dashed: true,
                  label: "refused",
                }),
                packet("request", "destroy", {
                  at: 0.3,
                  label: "delete",
                  tone: "red",
                }),
                repository("live", {
                  at: [3, 1],
                  highlight: true,
                  label: "Live data",
                  note: "safe",
                  tone: "green",
                }),
              ],
            },
          },
          {
            reading: "the platform refuses the delete request",
            scene: {
              put: [
                link("destroy", "found", "live", {
                  dashed: true,
                  label: "refused",
                }),
                packet("request", "destroy", {
                  at: 0.3,
                  label: "delete",
                  tone: "red",
                }),
                repository("live", {
                  at: [3, 1],
                  highlight: true,
                  label: "Live data",
                  note: "safe",
                  tone: "green",
                }),
              ],
              take: ["rules"],
            },
          },
        ],
        switches: [
          { label: "Rule against deletion", on: true },
          { label: "Key reaches live data", on: true },
        ],
        task: "Set the rule and the reach of the key on and off. Find each setting in which the platform refuses the delete request.",
      },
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
          text: "Give the agent a narrow key: one job, one environment, a short life. Its scope is a guardrail: the platform applies it before each action. As on the permission ladder, the key gets only the rung that the task needs.",
        },
        {
          at: "backup",
          text: "Keep each other key out of the files that the agent can read. Move the backups to a place that no key of the agent can reach. Ask for a delay on deletion.",
        },
      ],
      callout:
        "Decrease the reach before the mistake. Use narrow keys, and backups that the keys of the agent cannot touch.",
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
            scene: {
              put: [
                link("reach", "narrow", "live", {
                  dashed: true,
                  label: "refused",
                }),
                packet("use", "reach", { at: 0.3, label: "live", tone: "red" }),
                repository("live", {
                  at: [3, 1],
                  label: "Live data",
                  note: "refused",
                  tone: "green",
                }),
              ],
            },
            spot: ["live"],
          },
          {
            label: "For a different job",
            reading: "refused: the key is for one job",
            scene: {
              put: [
                packet("use", "hold", { label: "other job", tone: "red" }),
                guardrail("narrow", {
                  at: [1, 2],
                  block: "keycard",
                  highlight: true,
                  label: "Narrow key",
                  note: "wrong job",
                  tone: "red",
                }),
              ],
            },
          },
          {
            label: "A long time later",
            reading: "refused: the key has a short life",
            scene: {
              put: [
                packet("use", "hold", { label: "much later", tone: "red" }),
                guardrail("narrow", {
                  at: [1, 2],
                  block: "keycard",
                  highlight: true,
                  label: "Narrow key",
                  note: "expired",
                  tone: "red",
                }),
              ],
            },
          },
          {
            label: "For the task, in test",
            reading: "the key works",
            scene: {
              put: [
                packet("use", "unlock", { label: "task", tone: "green" }),
                sandbox("test", {
                  at: [2, 1],
                  highlight: true,
                  label: "Test environment",
                  note: "works",
                  tone: "green",
                }),
              ],
            },
            spot: ["test"],
          },
        ],
        outcome: "Result",
        prompt: "The agent uses the narrow key",
        task: "Pick each use. Find the one use for which the narrow key works.",
      },
      predict: {
        answer:
          "Limit what the keys can do. A key that works only in the test environment cannot delete live data, whatever the agent decides.",
        options: [
          "A stricter rule in the instruction file",
          "A key for the test environment only",
          "A reviewer agent that reads each command",
        ],
        partly: [
          {
            at: 2,
            why: "A reviewer agent stops some dangerous commands. But a judge can be wrong, and the broad key still works when it is.",
          },
        ],
        question:
          "The agent did not obey a written rule, and it can do that again. Which change keeps the live data safe then?",
        right: 1,
        wrong: [
          {
            at: 0,
            why: "A stricter rule is still advice. The agent already ignored one rule.",
          },
        ],
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        instructions("rules", { at: [1, 0], label: "Instruction file" }),
        agent("worker", { at: [1, 1], label: "Agent" }),
        guardrail("narrow", {
          at: [1, 2],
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
          text: "The platform refuses, because this key cannot touch the live volume. The agent can try again, but the key still does not work there. A deleted test volume costs little, and the live data has a copy that the agent cannot reach.",
        },
      ],
      callout:
        "The agent made the same mistake. The narrow key decided the cost.",
      chapter: "solution",
      id: "same-mistake-small-loss",
      label: "The same mistake, a small loss",
      lever: {
        goal: {
          found:
            "A broad key can delete the live data again. The backups stay, because no key of the agent reaches them. The second protection limits the loss when the first fails.",
          reading: "you lose the live data, but the backups stay",
        },
        kind: "switches",
        otherwise: "you lose the live data and the backups",
        outcome: "After the wrong delete request",
        prompt: "Protections in place",
        rules: [
          { on: [0, 1], reading: "the platform refuses the request" },
          {
            on: [0],
            reading: "the platform refuses the request",
            scene: {
              put: [
                repository("backup", {
                  at: [3, 2],
                  label: "Backups",
                  note: "in reach",
                  tone: "amber",
                }),
              ],
            },
          },
          {
            off: [0],
            on: [1],
            reading: "you lose the live data, but the backups stay",
            scene: {
              put: [
                tool("broad", {
                  at: [1, 2],
                  block: "keycard",
                  highlight: true,
                  label: "Broad key",
                  tone: "red",
                }),
                link("grab", "worker", "broad", { label: "holds" }),
                link("wipe", "broad", "live", {
                  highlight: true,
                  label: "delete",
                }),
                packet("request", "wipe", { label: "delete", tone: "red" }),
                repository("live", {
                  at: [3, 1],
                  highlight: true,
                  label: "Live data",
                  note: "lost",
                  tone: "red",
                }),
                repository("backup", {
                  at: [5, 2],
                  highlight: true,
                  label: "Backups",
                  note: "stay",
                  tone: "green",
                }),
              ],
              take: ["narrow"],
            },
          },
          {
            reading: "you lose the live data and the backups",
            scene: {
              put: [
                tool("broad", {
                  at: [1, 2],
                  block: "keycard",
                  highlight: true,
                  label: "Broad key",
                  tone: "red",
                }),
                link("grab", "worker", "broad", { label: "holds" }),
                link("wipe", "broad", "live", {
                  highlight: true,
                  label: "delete",
                }),
                packet("request", "wipe", { label: "delete", tone: "red" }),
                repository("live", {
                  at: [3, 1],
                  highlight: true,
                  label: "Live data",
                  note: "lost",
                  tone: "red",
                }),
                repository("backup", {
                  at: [3, 2],
                  highlight: true,
                  label: "Backups",
                  note: "lost",
                  tone: "red",
                }),
              ],
              take: ["narrow"],
            },
          },
        ],
        switches: [
          { label: "Narrow key", on: true },
          { label: "Backups out of reach", on: true },
        ],
        task: "Set each protection on and off. Find the setting in which you lose the live data but keep the backups.",
      },
      predict: {
        answer:
          "The platform refuses the request. This key works in the test environment only, so it cannot touch the live volume. The agent did not change. The key did.",
        options: [
          "It is gone: the request names the live volume",
          "It is safe: the platform refuses the request",
          "It is safe: the agent now obeys the rule",
          "It is gone, but the backups stay",
        ],
        question:
          "The same task runs again, now with the narrow key in place of the broad key. The agent makes the same wrong guess about the volume. What happens to the live data?",
        right: 1,
        wrong: [
          {
            at: 0,
            why: "The request names the live volume, but the platform checks the key first. This key does not work there.",
          },
          {
            at: 2,
            why: "Nothing changed in the agent. It makes the same wrong guess and sends the request.",
          },
          {
            at: 3,
            why: "This is the result when the key is broad and the backups are out of reach. The narrow key stops the request before that.",
          },
        ],
      },
      scene: scene(
        human("you", { at: [0, 1], highlight: true, note: "asked" }),
        instructions("rules", { at: [1, 0], label: "Instruction file" }),
        agent("worker", { at: [1, 1], label: "Agent", note: "stops" }),
        guardrail("narrow", {
          at: [1, 2],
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
      chapter: "trade-off",
      id: "the-price-and-a-second-way-in",
      label: "The price, and a second way in",
      scene: scene(
        human("you", { at: [0, 1], note: "asked again" }),
        instructions("rules", { at: [1, 0], label: "Instruction file" }),
        agent("worker", { note: "stops often", at: [1, 1], label: "Agent" }),
        instructions("settings", {
          at: [0, 2],
          highlight: true,
          label: "Settings file",
          note: "planted",
          tone: "red",
        }),
        guardrail("narrow", {
          at: [1, 2],
          block: "keycard",
          label: "Narrow key",
        }),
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
          text: "The agent reads a shared folder for invoices. In an old setup note, it finds a bank key with payment rights. With that key, the agent can release payments itself.",
        },
        "Remove the key from the folder and revoke it. Give the agent a key that can only draft. Then the bank refuses a payment from the agent, whatever it decides.",
      ],
      callout:
        "A found key can move an agent to a higher rung. Its rung is the reach of the keys that it can read.",
      chapter: "insight",
      id: "a-bank-token-in-the-folder",
      label: "A bank key in a shared folder",
      lever: {
        goal: {
          found:
            "A draft-only key lets the agent do its task. The bank refuses each release from it, so the release stays with a person.",
          reading: "draft a run that a person releases",
        },
        kind: "choice",
        options: [
          {
            label: "A read-only key",
            reading: "read the statements, but not draft the run",
            scene: {
              put: [
                tool("found", {
                  at: [1, 2],
                  block: "keycard",
                  highlight: true,
                  label: "Bank key",
                  note: "read only",
                  tone: "amber",
                }),
                link("destroy", "found", "live", {
                  dashed: true,
                  label: "reads",
                }),
                link("work", "worker", "test", {
                  dashed: true,
                  label: "drafts",
                }),
              ],
              take: ["pay"],
            },
          },
          {
            label: "A draft-only key",
            reading: "draft a run that a person releases",
            scene: {
              put: [
                tool("found", {
                  at: [1, 2],
                  block: "keycard",
                  highlight: true,
                  label: "Bank key",
                  note: "draft only",
                  tone: "green",
                }),
                link("destroy", "found", "live", {
                  dashed: true,
                  label: "refused",
                }),
                packet("pay", "work", { label: "draft run", tone: "green" }),
                human("you", {
                  at: [0, 1],
                  highlight: true,
                  label: "Finance",
                  note: "releases",
                }),
              ],
            },
            spot: ["test"],
          },
          {
            label: "The found bank key",
            reading: "pay suppliers with no person",
            scene: {
              put: [
                human("you", {
                  at: [0, 1],
                  label: "Finance",
                  note: "skipped",
                  tone: "red",
                }),
                repository("live", {
                  at: [3, 1],
                  highlight: true,
                  label: "Bank account",
                  note: "paid",
                  tone: "red",
                }),
              ],
            },
            spot: ["found", "live"],
          },
        ],
        outcome: "The agent can",
        prompt: "The agent holds",
        task: "Pick each key. Find the key that lets the agent do its task and keeps the release with a person.",
      },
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
          label: "Bank key",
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
        "An agent can use each key that it can read, and it can ignore a written rule. So the reach of its keys sets the worst case.",
        "Give it narrow keys at the rung that the task needs. Keep other keys out of its files, and keep backups where its keys cannot reach. The sandbox and narrow keys are guardrails: they limit what it can do, whatever it decides.",
        "A bank key with payment rights in a shared folder puts a drafting agent on the release rung. Settings files decide what the agent runs. Guard both.",
      ],
      callout:
        "Next: the audit trail. Someone asks who approved a payment or a change, and who still understands the work.",
      chapter: "recap",
      id: "recap",
      label: "What to keep",
      scene: scene(
        human("you", { at: [0, 1] }),
        instructions("rules", { at: [1, 0], label: "Instruction file" }),
        agent("worker", { at: [1, 1], label: "Agent" }),
        instructions("settings", {
          at: [0, 2],
          label: "Settings file",
          note: "reviewed",
        }),
        guardrail("narrow", {
          at: [1, 2],
          block: "keycard",
          label: "Narrow key",
        }),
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
    "An agent can use each key that it can read, so the reach of its keys sets the worst case",
  title: "Credentials and blast radius",
  volatility: "fast",
});
