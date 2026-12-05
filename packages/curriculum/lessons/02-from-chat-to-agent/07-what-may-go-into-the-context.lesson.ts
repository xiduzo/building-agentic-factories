import { scene } from "@factories/scene/build";
import {
  app,
  contextWindow,
  harness,
  human,
  link,
  model,
  packet,
  repository,
  tool,
} from "@factories/scene/kit";
import { defineLesson } from "../../src/define-lesson.ts";
import { fact } from "../../src/facts.ts";

export default defineLesson({
  difficulty: "beginner",
  id: "what-may-go-into-the-context",
  minutes: 9,
  module: "02-from-chat-to-agent",
  recall: [
    {
      answer:
        "The data went to a provider. Everything in the context leaves your hands. Choose the content before you send it.",
      options: [
        "The model gives a worse answer",
        "The context window becomes full",
        "The data went to a provider, and this can be a data breach that the organization must report",
      ],
      question:
        "A colleague pastes a list of customers with their addresses into a chat tool that the organization did not approve. What is the risk?",
      right: 2,
    },
    {
      answer:
        "Your rights are wider than the task. The connector can fetch data that the job does not need. Enable only what the job needs, with the narrowest rights.",
      options: [
        "The connector is slow",
        "Your rights are often much wider than the task needs",
        "The agent cannot read files",
      ],
      question:
        "A connector reads files for the agent with your rights. Why is that a risk for a small task?",
      right: 1,
    },
  ],
  reviewedAt: "2026-12-04",
  steps: [
    {
      body: [
        {
          at: "letter",
          text: "An HR adviser must write to a candidate who did not get the job. To save time, she pastes the full candidate file into a free chat app: the CV, the interview notes and a note from a doctor.",
        },
        {
          at: "input",
          text: "The app puts all of it into the context of the call, together with her request. The model reads the context and writes a good letter.",
        },
      ],
      callout:
        "The letter is good. Now ask a different question: where did the file go?",
      chapter: "setup",
      id: "a-file-for-a-letter",
      label: "An HR letter with a note from a doctor",
      scene: scene(
        human("you", { at: [0, 1], label: "HR adviser" }),
        repository("letter", {
          at: [1, 0],
          block: "page",
          highlight: true,
          label: "Candidate file",
        }),
        app("chat", { at: [1, 1], label: "Chat app" }),
        contextWindow("input", { at: [2, 1], label: "Context", level: 0.2 }),
        model("model", { at: [3, 1] }),
        link("ask", "you", "chat", { label: "ask" }),
        link("paste", "letter", "chat", {
          highlight: true,
          label: "pasted",
        }),
        link("call", "chat", "input", { label: "call" }),
        link("read", "input", "model", { label: "reads" }),
        link("write", "model", "input", { label: "writes" }),
        link("reply", "input", "chat", { label: "reply" }),
        packet("file", "paste", { label: "full file" })
      ),
    },
    {
      body: [
        {
          at: "model",
          text: "The model runs at a provider. Each call sends the full context to the servers of that provider, and the reply returns from there.",
        },
        {
          at: "store",
          text: "The model keeps nothing, but the provider can keep the text: in logs, for a check on misuse, or to train later models. How long it keeps the text, and who reads it, is not her choice.",
        },
        "When text is in the context, it is out of your hands. You cannot recall it.",
      ],
      callout:
        "Everything in the context goes to the provider of the model. Choose the content before you send it.",
      chapter: "problem",
      id: "it-goes-to-the-provider",
      label: "The context goes to the provider",
      predict: {
        answer:
          "The provider. The model keeps nothing, but each call sends the full context to the servers of the provider. What happens to the text there is the choice of the provider, not hers.",
        options: [
          "Nobody: the model forgot it",
          "The provider of the model",
          "Only her own computer",
        ],
        question:
          "As the first lesson showed, the model keeps nothing after a call. Who can still have a copy of the note from the doctor after this call?",
        right: 1,
      },
      scene: scene(
        human("you", { at: [0, 1], label: "HR adviser" }),
        repository("letter", {
          at: [1, 0],
          block: "page",
          label: "Candidate file",
        }),
        app("chat", { at: [1, 1], label: "Chat app" }),
        contextWindow("input", { at: [2, 1], label: "Context", level: 0.2 }),
        model("model", { at: [3, 1] }),
        repository("store", {
          at: [3, 0],
          block: "server",
          highlight: true,
          label: "Provider",
          note: "keeps?",
          tone: "red",
        }),
        link("ask", "you", "chat", { label: "ask" }),
        link("paste", "letter", "chat", { label: "pasted" }),
        link("call", "chat", "input", { highlight: true, label: "call" }),
        link("read", "input", "model", { label: "reads" }),
        link("write", "model", "input", { label: "writes" }),
        link("reply", "input", "chat", { label: "reply" }),
        link("keep", "model", "store", { highlight: true, label: "keeps?" }),
        packet("file", "call", { label: "full file", tone: "red" })
      ),
    },
    {
      body: [
        {
          at: "store",
          text: "What the provider keeps, and whether it trains later models on your text, depends on the plan and its settings.",
        },
        `${fact("m02.business-plans-no-training")} does not train on chats from its business plans by default. On its personal plans, ${fact("m02.personal-plans-setting")} decides. How long the provider keeps the text also differs per plan.`,
        {
          at: "chat",
          text: "An organization that approves a tool reads these terms first and picks a plan that fits its rules. A personal account on the same app can have other terms.",
        },
      ],
      callout:
        "One app can train on your text on one plan and not on another. Use the plan that your organization approved.",
      chapter: "insight",
      id: "the-plan-decides",
      label: "The plan decides what the provider keeps",
      lever: {
        goal: {
          found:
            "On the business plan the provider does not train on chats by default, and the contract holds for each person. On a personal plan, each person must set it.",
          reading: "no training by default, for all",
        },
        kind: "choice",
        options: [
          {
            label: "Personal, setting on",
            reading: "can train on your chats",
            scene: {
              put: [
                app("chat", {
                  at: [1, 1],
                  label: "Chat app",
                  note: "personal plan",
                }),
                repository("store", {
                  at: [3, 0],
                  block: "server",
                  highlight: true,
                  label: "Provider",
                  note: "trains on it",
                  tone: "red",
                }),
                link("keep", "model", "store", {
                  highlight: true,
                  label: "keeps",
                }),
                packet("chats", "keep", { label: "your chats", tone: "red" }),
              ],
            },
            spot: ["store"],
          },
          {
            label: "Personal, setting off",
            reading: "no training, if each person sets it",
            scene: {
              put: [
                app("chat", {
                  at: [1, 1],
                  highlight: true,
                  label: "Chat app",
                  note: "each sets it",
                  tone: "amber",
                }),
                repository("store", {
                  at: [3, 0],
                  block: "server",
                  highlight: true,
                  label: "Provider",
                  note: "if disabled",
                  tone: "amber",
                }),
                link("keep", "model", "store", {
                  dashed: true,
                  label: "keeps?",
                }),
              ],
            },
            spot: ["store"],
          },
          {
            label: "Business plan",
            reading: "no training by default, for all",
            scene: {
              put: [
                app("chat", {
                  at: [1, 1],
                  highlight: true,
                  label: "Chat app",
                  note: "business plan",
                  tone: "green",
                }),
                repository("store", {
                  at: [3, 0],
                  block: "server",
                  label: "Provider",
                  note: "no training",
                  tone: "green",
                }),
                link("keep", "model", "store", {
                  dashed: true,
                  label: "keeps?",
                }),
              ],
            },
            spot: ["chat"],
          },
        ],
        outcome: "What the provider does",
        prompt: "The account is",
        task: "The readings follow one large provider. Pick each account. Find the account on which no person must remember a setting.",
      },
      scene: scene(
        human("you", { at: [0, 1], label: "HR adviser" }),
        repository("letter", {
          at: [1, 0],
          block: "page",
          label: "Candidate file",
        }),
        app("chat", {
          at: [1, 1],
          highlight: true,
          label: "Chat app",
          note: "which plan?",
        }),
        contextWindow("input", { at: [2, 1], label: "Context", level: 0.2 }),
        model("model", { at: [3, 1] }),
        repository("store", {
          at: [3, 0],
          block: "server",
          highlight: true,
          label: "Provider",
          note: "keeps?",
        }),
        link("ask", "you", "chat", { label: "ask" }),
        link("paste", "letter", "chat", { label: "pasted" }),
        link("call", "chat", "input", { label: "call" }),
        link("read", "input", "model", { label: "reads" }),
        link("write", "model", "input", { label: "writes" }),
        link("reply", "input", "chat", { label: "reply" }),
        link("keep", "model", "store", { label: "keeps?" })
      ),
    },
    {
      body: [
        "Personal data, client data and secrets each have rules. Health data, such as the note from the doctor, is among the most protected kinds of personal data.",
        `${fact("m02.regulator-chatbot-breaches")} warns that breaches from chatbot use at work rise fast. ${fact("m02.doctor-practice-paste")}, a worker at a medical practice put the health data of patients into a chatbot.`,
        {
          at: "chat",
          text: "Her organization did not approve this app. A paste of personal data into such a service can be a data breach. In many cases the organization must then report it to the regulator.",
        },
      ],
      callout:
        "A paste of personal data into a tool that your organization did not approve can be a data breach that it must report.",
      chapter: "problem",
      id: "a-paste-can-be-a-breach",
      label: "A paste can be a data breach",
      scene: scene(
        human("you", { at: [0, 1], label: "HR adviser" }),
        repository("letter", {
          at: [1, 0],
          block: "page",
          highlight: true,
          label: "Candidate file",
          note: "health data",
          tone: "red",
        }),
        app("chat", {
          at: [1, 1],
          highlight: true,
          label: "Chat app",
          note: "not approved",
          tone: "red",
        }),
        contextWindow("input", { at: [2, 1], label: "Context", level: 0.2 }),
        model("model", { at: [3, 1] }),
        repository("store", {
          at: [3, 0],
          block: "server",
          label: "Provider",
          note: "has a copy",
          tone: "red",
        }),
        link("ask", "you", "chat", { label: "ask" }),
        link("paste", "letter", "chat", {
          highlight: true,
          label: "pasted",
        }),
        link("call", "chat", "input", { label: "call" }),
        link("read", "input", "model", { label: "reads" }),
        link("write", "model", "input", { label: "writes" }),
        link("reply", "input", "chat", { label: "reply" }),
        link("keep", "model", "store", { label: "keeps?" }),
        packet("file", "paste", { label: "breach", tone: "red" })
      ),
    },
    {
      body: [
        {
          at: "input",
          text: "The fix is the same as for attention in the window lesson: send what the call needs and omit the rest. Here the rest is not only noise. It is a risk.",
        },
        {
          at: "letter",
          text: "Write Candidate A in place of the real name, and put the name in the letter yourself. Use the chat app that your organization approved, on its business plan.",
        },
      ],
      callout:
        "Omit what the task does not need, and use stand-in names. Text that you do not send cannot leave your hands.",
      chapter: "solution",
      id: "send-what-the-call-needs",
      label: "Send what the call needs",
      lever: {
        goal: {
          found:
            "The letter needs only the reasons from the interview. The note, the name and the address stay with you, and the letter is still good.",
          reading: "only the interview notes, with no name",
        },
        kind: "switches",
        otherwise: "only the interview notes, with no name",
        outcome: "What leaves your hands",
        prompt: "In the context for this letter",
        rules: [
          {
            off: [0],
            reading: "too little: the letter has no reasons",
            scene: {
              put: [
                model("model", { at: [3, 1], note: "no reasons", tone: "red" }),
              ],
              take: ["file"],
            },
          },
          {
            on: [1],
            reading: "health data leaves your hands",
            scene: {
              put: [
                repository("store", {
                  at: [3, 0],
                  block: "server",
                  highlight: true,
                  label: "Provider",
                  note: "has health data",
                  tone: "red",
                }),
              ],
            },
          },
          {
            on: [2],
            reading: "the name of the candidate leaves too",
            scene: {
              put: [
                repository("store", {
                  at: [3, 0],
                  block: "server",
                  highlight: true,
                  label: "Provider",
                  note: "has the name",
                  tone: "red",
                }),
              ],
            },
          },
          {
            on: [3],
            reading: "the home address leaves too",
            scene: {
              put: [
                repository("store", {
                  at: [3, 0],
                  block: "server",
                  highlight: true,
                  label: "Provider",
                  note: "has the address",
                  tone: "red",
                }),
              ],
            },
          },
          {
            off: [1, 2, 3],
            on: [0],
            reading: "only the interview notes, with no name",
            scene: {
              put: [
                repository("store", {
                  at: [3, 0],
                  block: "server",
                  label: "Provider",
                  note: "nothing personal",
                  tone: "green",
                }),
              ],
            },
          },
        ],
        switches: [
          { label: "Interview notes", on: true },
          {
            label: "Note from a doctor",
            on: true,
            scene: {
              put: [
                packet("health", "call", {
                  at: 0.25,
                  label: "note from doctor",
                  tone: "red",
                }),
              ],
            },
          },
          {
            label: "Real name",
            on: true,
            scene: {
              put: [
                packet("name", "call", {
                  at: 0.5,
                  label: "real name",
                  tone: "red",
                }),
              ],
            },
          },
          {
            label: "Home address",
            on: true,
            scene: {
              put: [
                packet("address", "call", {
                  at: 0.75,
                  label: "address",
                  tone: "red",
                }),
              ],
            },
          },
        ],
        task: "The letter must give the reasons from the interview. Find the smallest context with which the model can still write it.",
      },
      scene: scene(
        human("you", { at: [0, 1], label: "HR adviser" }),
        repository("letter", {
          at: [1, 0],
          block: "page",
          highlight: true,
          label: "Candidate file",
          note: "notes only",
          tone: "green",
        }),
        app("chat", {
          at: [1, 1],
          label: "Chat app",
          note: "approved",
          tone: "green",
        }),
        contextWindow("input", {
          at: [2, 1],
          highlight: true,
          label: "Context",
          level: 0.05,
        }),
        model("model", { at: [3, 1] }),
        repository("store", {
          at: [3, 0],
          block: "server",
          label: "Provider",
        }),
        link("ask", "you", "chat", { label: "ask" }),
        link("paste", "letter", "chat", { label: "pasted" }),
        link("call", "chat", "input", { label: "call" }),
        link("read", "input", "model", { label: "reads" }),
        link("write", "model", "input", { label: "writes" }),
        link("reply", "input", "chat", { label: "reply" }),
        link("keep", "model", "store", { label: "keeps?" }),
        packet("file", "paste", { label: "Candidate A", tone: "green" })
      ),
    },
    {
      body: [
        {
          at: "drive",
          text: "Now an accounting office. A bookkeeper asks an agent for a summary of the quarter of one client. As in the lesson on connectors, the agent reaches the shared drive through a connector, with her rights.",
        },
        "She can open the folders of every client, so the agent can too. It searches for the correct ledger and reads other ledgers on the way.",
        {
          at: "input",
          text: "Each ledger that the agent reads is in the context, and so goes to the provider. The task needed one client. The context holds many.",
        },
      ],
      callout:
        "A connector fetches data with your rights. Your rights are often much wider than the task.",
      chapter: "problem",
      id: "a-connector-pulls-more",
      label: "A connector fetches more than the task needs",
      predict: {
        answer:
          "Any ledger that she can open. The connector acts with her rights, not with the needs of the task. The agent reads what it finds on the way.",
        options: [
          "Only the ledger of that client",
          "Any ledger that she can open",
          "Only the ledgers that she names",
        ],
        question:
          "The agent reaches the shared drive with the rights of the bookkeeper. The bookkeeper asks about one client. Which ledgers can reach the context?",
        right: 1,
      },
      scene: scene(
        human("you", { at: [0, 1], label: "Bookkeeper" }),
        harness("harness", { at: [1, 1], label: "Harness" }),
        contextWindow("input", {
          at: [2, 1],
          highlight: true,
          label: "Context",
          level: 0.6,
          note: "many clients",
          tone: "red",
        }),
        model("model", { at: [3, 1] }),
        repository("store", {
          at: [3, 0],
          block: "server",
          label: "Provider",
        }),
        tool("drive", {
          at: [1, 2],
          block: "filebox",
          highlight: true,
          label: "Shared drive",
          note: "all clients",
          tone: "red",
        }),
        tool("mailbox", {
          at: [2, 2],
          block: "envelope",
          label: "Mailbox",
        }),
        link("ask", "you", "harness", { label: "ask" }),
        link("pull", "drive", "harness", {
          highlight: true,
          label: "fetches",
        }),
        link("mail", "mailbox", "harness", { label: "fetches" }),
        link("call", "harness", "input", { label: "call" }),
        link("read", "input", "model", { label: "reads" }),
        link("write", "model", "input", { label: "writes" }),
        link("reply", "input", "harness", { label: "reply" }),
        link("keep", "model", "store", { label: "keeps?" }),
        packet("ledgers", "pull", { label: "other clients", tone: "red" })
      ),
    },
    {
      body: [
        {
          at: "drive",
          text: "Give the agent the folder of this one client, not the whole drive. A connector with narrow rights cannot fetch what it cannot reach.",
        },
        {
          at: "mailbox",
          text: "The summary needs no mail. Disable the mailbox connector for this job, so that no client mail reaches the context.",
        },
      ],
      callout:
        "Each connector that is on can put data in the context. Enable only what this job needs, with the narrowest rights.",
      chapter: "solution",
      id: "switch-off-what-the-job-does-not-need",
      label: "Disable what the job does not need",
      lever: {
        goal: {
          found:
            "With only the folder of this client on, the agent can still do the summary. No other client and no mail can reach the context.",
          reading: "only the ledger of this client",
        },
        kind: "switches",
        otherwise: "only the ledger of this client",
        outcome: "What can leave your hands",
        prompt: "Connectors that are on",
        rules: [
          {
            off: [0, 1],
            reading: "nothing, but the agent cannot read the ledger",
            scene: {
              put: [
                tool("drive", {
                  at: [1, 2],
                  block: "filebox",
                  label: "Client folder",
                  note: "off",
                }),
                link("pull", "drive", "harness", {
                  dashed: true,
                  label: "off",
                }),
                model("model", {
                  at: [3, 1],
                  note: "cannot read it",
                  tone: "red",
                }),
              ],
              take: ["ledgers"],
            },
          },
          { on: [0], reading: "the ledgers of all clients" },
          {
            on: [2],
            reading: "this ledger and the client mail",
            scene: {
              put: [
                contextWindow("input", {
                  at: [2, 1],
                  label: "Context",
                  level: 0.3,
                  note: "plus mail",
                  tone: "amber",
                }),
              ],
            },
          },
        ],
        switches: [
          {
            label: "Whole shared drive",
            on: true,
            scene: {
              put: [
                tool("drive", {
                  at: [1, 2],
                  block: "filebox",
                  highlight: true,
                  label: "Shared drive",
                  note: "all clients",
                  tone: "red",
                }),
                contextWindow("input", {
                  at: [2, 1],
                  highlight: true,
                  label: "Context",
                  level: 0.6,
                  note: "many clients",
                  tone: "red",
                }),
                packet("ledgers", "pull", {
                  label: "other clients",
                  tone: "red",
                }),
              ],
            },
          },
          { label: "Folder of this client", on: false },
          {
            label: "Mailbox",
            on: true,
            scene: {
              put: [
                tool("mailbox", {
                  at: [2, 2],
                  block: "envelope",
                  highlight: true,
                  label: "Mailbox",
                  note: "on",
                  tone: "red",
                }),
                link("mail", "mailbox", "harness", { label: "fetches" }),
                packet("mails", "mail", { label: "client mail", tone: "red" }),
              ],
            },
          },
        ],
        task: "The task needs the ledger of one client. Find the connectors that let the agent work, with the least data in reach.",
      },
      scene: scene(
        human("you", { at: [0, 1], label: "Bookkeeper" }),
        harness("harness", { at: [1, 1], label: "Harness" }),
        contextWindow("input", { at: [2, 1], label: "Context", level: 0.15 }),
        model("model", { at: [3, 1] }),
        repository("store", {
          at: [3, 0],
          block: "server",
          label: "Provider",
        }),
        tool("drive", {
          at: [1, 2],
          block: "filebox",
          highlight: true,
          label: "Client folder",
          note: "one client",
          tone: "green",
        }),
        tool("mailbox", {
          at: [2, 2],
          block: "envelope",
          highlight: true,
          label: "Mailbox",
          note: "off",
        }),
        link("ask", "you", "harness", { label: "ask" }),
        link("pull", "drive", "harness", { label: "fetches" }),
        link("mail", "mailbox", "harness", { dashed: true, label: "off" }),
        link("call", "harness", "input", { label: "call" }),
        link("read", "input", "model", { label: "reads" }),
        link("write", "model", "input", { label: "writes" }),
        link("reply", "input", "harness", { label: "reply" }),
        link("keep", "model", "store", { label: "keeps?" }),
        packet("ledgers", "pull", { label: "one ledger", tone: "green" })
      ),
    },
    {
      body: [
        {
          at: "shared",
          text: "The agent saves its summary in the team folder. The summary names the client and quotes amounts from the ledger. Now that data is in a place with new readers.",
        },
        {
          at: "harness",
          text: "The history of a chat app keeps each reply too. A reply that holds a name or a diagnosis puts personal data in one more place.",
        },
        "The rules for personal data hold for the reply as well. Check where each reply goes and who can read it there.",
      ],
      callout:
        "Data also leaves through the reply. Check where the output goes, and who can read it there.",
      chapter: "trade-off",
      id: "the-reply-carries-it-too",
      label: "The reply carries data too",
      scene: scene(
        human("you", { at: [0, 1], label: "Bookkeeper" }),
        harness("harness", { at: [1, 1], label: "Harness" }),
        contextWindow("input", { at: [2, 1], label: "Context", level: 0.15 }),
        model("model", { at: [3, 1] }),
        repository("store", {
          at: [3, 0],
          block: "server",
          label: "Provider",
        }),
        tool("drive", {
          at: [1, 2],
          block: "filebox",
          label: "Client folder",
          note: "one client",
        }),
        tool("mailbox", {
          at: [2, 2],
          block: "envelope",
          label: "Mailbox",
          note: "off",
        }),
        repository("shared", {
          at: [0, 2],
          block: "sheets",
          highlight: true,
          label: "Team folder",
          note: "new readers",
          tone: "red",
        }),
        link("ask", "you", "harness", { label: "ask" }),
        link("pull", "drive", "harness", { label: "fetches" }),
        link("mail", "mailbox", "harness", { dashed: true, label: "off" }),
        link("call", "harness", "input", { label: "call" }),
        link("read", "input", "model", { label: "reads" }),
        link("write", "model", "input", { label: "writes" }),
        link("reply", "input", "harness", { label: "reply" }),
        link("keep", "model", "store", { label: "keeps?" }),
        link("save", "harness", "shared", { highlight: true, label: "saves" }),
        packet("summary", "save", { label: "names, amounts", tone: "red" })
      ),
    },
    {
      body: [
        "Everything in the context goes to the provider of the model. When text is in the context, it is out of your hands. The plan and its settings decide what the provider keeps.",
        "A paste of personal data into a tool that your organization did not approve can be a breach that it must report. A connector fetches data with your rights.",
        "Send what the call needs. Omit names or use stand-in names, use approved tools only, and disable connectors that the job does not need. Then check where the reply goes.",
      ],
      callout: "Next: standing rules that the agent reads in every session.",
      chapter: "recap",
      id: "recap",
      label: "What to keep",
      scene: scene(
        human("you", { at: [0, 1] }),
        repository("letter", {
          at: [1, 0],
          block: "page",
          label: "Candidate file",
        }),
        harness("harness", { at: [1, 1], label: "Harness" }),
        contextWindow("input", { at: [2, 1], label: "Context", level: 0.15 }),
        model("model", { at: [3, 1] }),
        repository("store", {
          at: [3, 0],
          block: "server",
          label: "Provider",
        }),
        tool("drive", {
          at: [1, 2],
          block: "filebox",
          label: "Client folder",
        }),
        tool("mailbox", {
          at: [2, 2],
          block: "envelope",
          label: "Mailbox",
          note: "off",
        }),
        repository("shared", {
          at: [0, 2],
          block: "sheets",
          label: "Team folder",
        }),
        link("ask", "you", "harness", { label: "ask" }),
        link("paste", "letter", "harness", { label: "pasted" }),
        link("pull", "drive", "harness", { label: "fetches" }),
        link("mail", "mailbox", "harness", { dashed: true, label: "off" }),
        link("call", "harness", "input", { label: "call" }),
        link("read", "input", "model", { label: "reads" }),
        link("write", "model", "input", { label: "writes" }),
        link("reply", "input", "harness", { label: "reply" }),
        link("keep", "model", "store", { label: "keeps?" }),
        link("save", "harness", "shared", { label: "saves" })
      ),
    },
  ],
  subtitle:
    "Where the text of a call goes, and how to send only what the task needs",
  title: "What may enter the context",
  volatility: "fast",
});
