import { scene } from "@factories/scene/build";
import {
  app,
  contextWindow,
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
  difficulty: "beginner",
  id: "what-may-go-into-the-context",
  metrics: [
    { id: "sent", label: "What went to the provider" },
    { id: "personal", label: "Personal data in the context" },
    { id: "approved", label: "Tool approved by your organisation" },
  ],
  minutes: 9,
  module: "02-from-chat-to-agent",
  recall: [
    {
      answer:
        "The data went to a provider. Everything in the context leaves your hands. Choose what goes in before you send it.",
      options: [
        "The model gives a worse answer",
        "The context window becomes full",
        "The data went to a provider, and this can be a data breach that must be reported",
      ],
      question:
        "A colleague pastes a list of customers with their addresses into a chat tool that the organisation did not approve. What is the risk?",
      right: 2,
    },
    {
      answer:
        "Your rights are wider than the task. The connector can pull in data that the job does not need. Keep on only what the job needs, with the narrowest rights.",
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
      changed: [],
      chapter: "setup",
      id: "a-file-for-a-letter",
      label: "An HR letter with a doctor's note",
      metrics: { approved: "no", personal: "health data", sent: "full file" },
      scene: scene(
        human("you", { at: [0, 1], label: "HR adviser" }),
        instructions("letter", {
          at: [1, 0],
          block: "page",
          highlight: true,
          label: "Candidate file",
        }),
        app("harness", { at: [1, 1], label: "Chat app" }),
        contextWindow("input", { at: [2, 1], label: "Context", level: 0.2 }),
        model("model", { at: [3, 1] }),
        link("ask", "you", "harness", { label: "ask" }),
        link("paste", "letter", "harness", {
          highlight: true,
          label: "pasted",
        }),
        link("call", "harness", "input", { label: "call" }),
        link("read", "input", "model", { label: "reads" }),
        link("write", "model", "input", { label: "writes" }),
        link("reply", "input", "harness", { label: "reply" }),
        packet("file", "paste", { label: "full file" })
      ),
    },
    {
      body: [
        {
          at: "model",
          text: "The model runs at a provider. Each call sends the full context to the servers of that provider, and the reply comes back from there.",
        },
        {
          at: "store",
          text: "The model keeps nothing, but the provider can keep the text: in logs, for a check on misuse, or to train later models. How long it keeps the text, and who reads it, is not her choice.",
        },
        "When text is in the context, it has left your hands. You cannot call it back.",
      ],
      callout:
        "Everything in the context goes to the provider of the model. Choose what goes in before you send it.",
      changed: [
        "The store of the provider shows",
        "The full file went to the provider",
      ],
      chapter: "problem",
      id: "it-goes-to-the-provider",
      label: "The context goes to the provider",
      metrics: { approved: "no", personal: "health data", sent: "full file" },
      predict: {
        answer:
          "The provider. The model keeps nothing, but each call sends the full context to the servers of the provider. What happens to the text there is the choice of the provider, not hers.",
        options: [
          "Nobody: the model forgot it",
          "The provider of the model",
          "Only her own computer",
        ],
        question:
          "As the first lesson showed, the model keeps nothing after a call. Who can still have a copy of the doctor's note after this call?",
        right: 1,
      },
      scene: scene(
        human("you", { at: [0, 1], label: "HR adviser" }),
        instructions("letter", {
          at: [1, 0],
          block: "page",
          label: "Candidate file",
        }),
        app("harness", { at: [1, 1], label: "Chat app" }),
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
        link("ask", "you", "harness", { label: "ask" }),
        link("paste", "letter", "harness", { label: "pasted" }),
        link("call", "harness", "input", { highlight: true, label: "call" }),
        link("read", "input", "model", { label: "reads" }),
        link("write", "model", "input", { label: "writes" }),
        link("reply", "input", "harness", { label: "reply" }),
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
          at: "harness",
          text: "An organisation that approves a tool reads these terms first and picks a plan that fits its rules. A personal account on the same app can have other terms.",
        },
      ],
      callout:
        "One app can train on your text on one plan and not on another. Use the plan that your organisation approved.",
      changed: ["The plan of the app decides what the provider keeps"],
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
            spot: ["store"],
          },
          {
            label: "Personal, setting off",
            reading: "no training, if each person sets it",
            spot: ["store"],
          },
          {
            label: "Business plan",
            reading: "no training by default, for all",
            spot: ["harness"],
          },
        ],
        outcome: "What the provider does",
        prompt: "The account is",
        task: "The readings follow one large provider. Pick each account. Find the account on which no person must remember a setting.",
      },
      metrics: { approved: "no", personal: "health data", sent: "full file" },
      scene: scene(
        human("you", { at: [0, 1], label: "HR adviser" }),
        instructions("letter", {
          at: [1, 0],
          block: "page",
          label: "Candidate file",
        }),
        app("harness", {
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
        link("ask", "you", "harness", { label: "ask" }),
        link("paste", "letter", "harness", { label: "pasted" }),
        link("call", "harness", "input", { label: "call" }),
        link("read", "input", "model", { label: "reads" }),
        link("write", "model", "input", { label: "writes" }),
        link("reply", "input", "harness", { label: "reply" }),
        link("keep", "model", "store", { label: "keeps?" })
      ),
    },
    {
      body: [
        "Personal data, client data and secrets each have rules. Health data, such as the note from the doctor, is among the most protected kinds of personal data.",
        `${fact("m02.regulator-chatbot-breaches")} warns that breaches from chatbot use at work rise fast. ${fact("m02.doctor-practice-paste")}, a worker at a doctor's practice put the medical data of patients into a chatbot.`,
        {
          at: "harness",
          text: "Her organisation did not approve this app. A paste of personal data into such a service can be a data breach. In many cases the organisation must then report it to the regulator.",
        },
      ],
      callout:
        "A paste of personal data into a tool that your organisation did not approve can be a data breach that it must report.",
      changed: ["The app is not approved", "The paste becomes a breach"],
      chapter: "problem",
      id: "a-paste-can-be-a-breach",
      label: "A paste can be a data breach",
      metrics: { approved: "no", personal: "health data", sent: "full file" },
      scene: scene(
        human("you", { at: [0, 1], label: "HR adviser" }),
        instructions("letter", {
          at: [1, 0],
          block: "page",
          highlight: true,
          label: "Candidate file",
          note: "health data",
          tone: "red",
        }),
        app("harness", {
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
        link("ask", "you", "harness", { label: "ask" }),
        link("paste", "letter", "harness", {
          highlight: true,
          label: "pasted",
        }),
        link("call", "harness", "input", { label: "call" }),
        link("read", "input", "model", { label: "reads" }),
        link("write", "model", "input", { label: "writes" }),
        link("reply", "input", "harness", { label: "reply" }),
        link("keep", "model", "store", { label: "keeps?" }),
        packet("file", "paste", { label: "breach", tone: "red" })
      ),
    },
    {
      body: [
        {
          at: "input",
          text: "The fix is the same as for attention in the window lesson: send what the call needs and leave out the rest. Here the rest is not only noise. It is a risk.",
        },
        {
          at: "letter",
          text: "Write Candidate A in place of the real name, and put the name in the letter yourself. Use the chat app that your organisation approved, on its business plan.",
        },
      ],
      callout:
        "Leave out what the task does not need, and use stand-in names. Text that you do not send cannot leave your hands.",
      changed: [
        "The adviser uses the approved app",
        "Only the interview notes go in",
        "A stand-in name replaces the real name",
      ],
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
          { off: [0], reading: "too little: the letter has no reasons" },
          { on: [1], reading: "health data leaves your hands" },
          { on: [2], reading: "the name of the candidate leaves too" },
          { on: [3], reading: "the home address leaves too" },
        ],
        switches: [
          { label: "Interview notes", on: true },
          { label: "Doctor's note", on: true },
          { label: "Real name", on: true },
          { label: "Home address", on: true },
        ],
        task: "The letter must give the reasons from the interview. Find the smallest context with which the model can still write it.",
      },
      metrics: {
        approved: "yes",
        personal: "stand-in name",
        sent: "interview notes",
      },
      scene: scene(
        human("you", { at: [0, 1], label: "HR adviser" }),
        instructions("letter", {
          at: [1, 0],
          block: "page",
          highlight: true,
          label: "Candidate file",
          note: "notes only",
          tone: "green",
        }),
        app("harness", {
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
        link("ask", "you", "harness", { label: "ask" }),
        link("paste", "letter", "harness", { label: "pasted" }),
        link("call", "harness", "input", { label: "call" }),
        link("read", "input", "model", { label: "reads" }),
        link("write", "model", "input", { label: "writes" }),
        link("reply", "input", "harness", { label: "reply" }),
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
          text: "Each ledger that the agent reads goes into the context, and so to the provider. The task needed one client. The context holds many.",
        },
      ],
      callout:
        "A connector pulls data in with your rights. Your rights are often much wider than the task.",
      changed: [
        "An accounting office",
        "A connector to the shared drive",
        "The ledgers of other clients reach the context",
      ],
      chapter: "problem",
      id: "a-connector-pulls-more",
      label: "A connector pulls in more than the task needs",
      metrics: {
        approved: "yes",
        personal: "client data",
        sent: "many ledgers",
      },
      predict: {
        answer:
          "Any ledger that she can open. The connector acts with her rights, not with the needs of the task. The agent reads what it finds on the way.",
        options: [
          "Only the ledger of that client",
          "Any ledger that she can open",
          "Only the ledgers that she names",
        ],
        question:
          "The agent reaches the shared drive with the rights of the bookkeeper. The bookkeeper asks about one client. Which ledgers can go into the context?",
        right: 1,
      },
      scene: scene(
        human("you", { at: [0, 1], label: "Bookkeeper" }),
        app("harness", { at: [1, 1], block: "rack", label: "Harness" }),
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
          label: "pulls in",
        }),
        link("mail", "mailbox", "harness", { label: "pulls in" }),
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
          text: "Give the agent the folder of this one client, not the whole drive. A connector with narrow rights cannot pull in what it cannot reach.",
        },
        {
          at: "mailbox",
          text: "The summary needs no mail. Switch off the mailbox connector for this job, so that no client mail reaches the context.",
        },
      ],
      callout:
        "Each connector that is on can pull data into the context. Keep on only what this job needs, with the narrowest rights.",
      changed: [
        "The agent reaches one client folder",
        "The mailbox is off for this job",
      ],
      chapter: "solution",
      id: "switch-off-what-the-job-does-not-need",
      label: "Switch off what the job does not need",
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
          },
          { on: [0], reading: "the ledgers of all clients" },
          { on: [2], reading: "this ledger and the client mail" },
        ],
        switches: [
          { label: "Whole shared drive", on: true },
          { label: "This client's folder", on: false },
          { label: "Mailbox", on: true },
        ],
        task: "The task needs the ledger of one client. Find the connectors that let the agent work, with the least data in reach.",
      },
      metrics: { approved: "yes", personal: "one client", sent: "one ledger" },
      scene: scene(
        human("you", { at: [0, 1], label: "Bookkeeper" }),
        app("harness", { at: [1, 1], block: "rack", label: "Harness" }),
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
        link("pull", "drive", "harness", { label: "pulls in" }),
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
        "Data also travels out through the reply. Check where the output lands, and who can read it there.",
      changed: [
        "The agent saves its summary",
        "The summary lands in the team folder",
      ],
      chapter: "trade-off",
      id: "the-reply-carries-it-too",
      label: "The reply carries data too",
      metrics: {
        approved: "yes",
        personal: "also in the summary",
        sent: "one ledger",
      },
      scene: scene(
        human("you", { at: [0, 1], label: "Bookkeeper" }),
        app("harness", { at: [1, 1], block: "rack", label: "Harness" }),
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
        link("pull", "drive", "harness", { label: "pulls in" }),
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
        "Everything in the context goes to the provider of the model. When text is in the context, it has left your hands. The plan and its settings decide what the provider keeps.",
        "A paste of personal data into a tool that your organisation did not approve can be a breach that it must report. A connector pulls in data with your rights.",
        "Send what the call needs. Leave out names or use stand-in names, use approved tools only, and switch off connectors that the job does not need. Then check where the reply goes.",
      ],
      callout: "Next: standing rules that the agent reads in every session.",
      changed: [],
      chapter: "recap",
      id: "recap",
      label: "What to keep",
      metrics: {
        approved: "yes",
        personal: "also in the summary",
        sent: "one ledger",
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        instructions("letter", {
          at: [1, 0],
          block: "page",
          label: "Candidate file",
        }),
        app("harness", { at: [1, 1], block: "rack", label: "Harness" }),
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
        link("pull", "drive", "harness", { label: "pulls in" }),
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
  title: "What may go into the context",
  volatility: "fast",
});
