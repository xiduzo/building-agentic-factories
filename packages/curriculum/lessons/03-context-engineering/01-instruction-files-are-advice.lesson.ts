import { scene } from "@factories/scene/build";
import {
  contextWindow,
  flow,
  harness,
  hop,
  human,
  instructions,
  link,
  model,
  packet,
  tool,
} from "@factories/scene/kit";
import { defineLesson } from "../../src/define-lesson.ts";
import { fact } from "../../src/facts.ts";

export default defineLesson({
  difficulty: "beginner",
  id: "instruction-files-are-advice",
  minutes: 7,
  module: "03-context-engineering",
  recall: [
    {
      answer:
        "The file is advice. The model usually follows it, but nothing in the file stops an action. A rule that must always hold needs a part that can stop the action.",
      options: [
        "The model reads the file as advice and can skip the rule",
        "The harness drops the file after the first call of a session",
        "A long task pushes the file out of the context",
      ],
      question:
        "A rule must hold each time, with no exception. You put it at the top of a short instruction file. Why is that not enough?",
      right: 0,
      wrong: [
        {
          at: 1,
          why: "The file stays in the context of every call, not only of the first one. The rule is there, and the model can still skip it.",
        },
        {
          at: 2,
          why: "The file stays at the top of the context in a long task. The model reads the rule and can still give more weight to the task.",
        },
      ],
    },
    {
      answer:
        "The file fills part of each context, and one rule among many is easy to miss. Keep the file short.",
      options: [
        "The harness loads only the first part of it",
        "The agent repeats none of the listed mistakes",
        "Each rule gets less weight, in every call",
      ],
      question:
        "An instruction file grows with each mistake of the agent. What happens when it becomes very long?",
      right: 2,
      wrong: [
        {
          at: 0,
          why: "The harness sends all of the file with every call. The length does not cut the file. It weakens each rule.",
        },
        {
          at: 1,
          why: "A line in the file is advice. With many lines, the model misses more of them, not fewer.",
        },
      ],
    },
  ],
  reviewedAt: "2026-12-04",
  steps: [
    {
      body: [
        "The last lesson was about what the context may hold. This lesson is about the text that you put there on purpose, in every session.",
        "You start a new session with your agent. The agent knows nothing about how you work.",
        "It does not know the name of your product or the tone of your text. It does not know that you read each text before it goes to a customer.",
      ],
      callout:
        "A new session starts with an empty context. The rules that you gave the agent yesterday are gone.",
      chapter: "setup",
      id: "every-session-starts-empty",
      label: "Every session starts empty",
      scene: scene(
        human("you", { at: [0, 1] }),
        harness("harness", { at: [1, 1], label: "Harness" }),
        contextWindow("input", { at: [2, 1], label: "Context", level: 0.02 }),
        model("model", { at: [3, 1] }),
        link("ask", "you", "harness", { label: "ask" }),
        link("call", "harness", "input", { label: "call" }),
        link("read", "input", "model", { label: "reads" }),
        link("write", "model", "input", { label: "writes" }),
        link("return", "input", "harness", { label: "reply" })
      ),
    },
    {
      body: [
        {
          at: "you",
          text: "So you explain the rules, and you do this in every session. Our tone is plain. The product has this name. Ask me before you send.",
        },
        {
          at: "model",
          text: "The model sees only the rules that you typed in this session. Without a rule, the agent does what seems likely, and you correct it again.",
        },
      ],
      callout:
        "The rules that you must say in every session belong in a different place.",
      chapter: "problem",
      id: "you-repeat-yourself",
      label: "You repeat yourself",
      lever: {
        goal: {
          found:
            "The agent follows a rule only when the rule is in the context of this session. Forget one rule, and the agent guesses that part.",
          reading: "follows all three rules",
        },
        kind: "switches",
        otherwise: "guesses where a rule is absent",
        outcome: "The agent",
        prompt: "Rules that you type in this session",
        rules: [
          {
            on: [0, 1, 2],
            reading: "follows all three rules",
            scene: {
              put: [
                model("model", {
                  at: [3, 1],
                  highlight: true,
                  note: "follows all",
                  tone: "green",
                }),
                packet("rules", "ask", { label: "the rules", tone: "green" }),
              ],
            },
          },
          {
            off: [0, 1, 2],
            reading: "guesses all of it",
            scene: {
              put: [
                contextWindow("input", {
                  at: [2, 1],
                  label: "Context",
                  level: 0.02,
                }),
                model("model", {
                  at: [3, 1],
                  highlight: true,
                  note: "guesses all",
                  tone: "red",
                }),
              ],
              take: ["rules"],
            },
          },
          {
            reading: "guesses where a rule is absent",
            scene: {
              put: [
                model("model", {
                  at: [3, 1],
                  highlight: true,
                  note: "guesses a part",
                  tone: "red",
                }),
              ],
            },
          },
        ],
        switches: [
          {
            label: "Our tone is plain",
            on: false,
            scene: {
              put: [packet("tone-rule", "call", { at: 0.2, label: "tone" })],
            },
          },
          {
            label: "The product name",
            on: true,
            scene: {
              put: [packet("name-rule", "call", { at: 0.5, label: "name" })],
            },
          },
          {
            label: "Ask before you send",
            on: true,
            scene: {
              put: [
                packet("send-rule", "call", { at: 0.8, label: "ask first" }),
              ],
            },
          },
        ],
        task: "Each switch is one rule. Find what you must type before the agent follows all three rules.",
      },
      scene: scene(
        human("you", { at: [0, 1], highlight: true, note: "again" }),
        harness("harness", { at: [1, 1], label: "Harness" }),
        contextWindow("input", { at: [2, 1], label: "Context", level: 0.08 }),
        model("model", { at: [3, 1] }),
        link("ask", "you", "harness", { highlight: true, label: "ask" }),
        link("call", "harness", "input", { label: "call" }),
        link("read", "input", "model", { label: "reads" }),
        link("write", "model", "input", { label: "writes" }),
        link("return", "input", "harness", { label: "reply" }),
        packet("rules", "ask", { label: "the rules", tone: "red" })
      ),
    },
    {
      body: [
        {
          at: "file",
          text: "Write the rules once, in a file. This is an instruction file. Most harnesses read a file with a fixed name. Chat apps call the same thing project instructions or custom instructions.",
        },
        {
          at: "harness",
          text: "The harness reads that file at the start of every session. It puts the file at the top of the context.",
        },
      ],
      callout:
        "An instruction file is text that the harness adds to every call. You do not type it again.",
      chapter: "technique",
      id: "write-it-down-once",
      label: "Write it once",
      predict: {
        answer:
          "The harness runs in every session, so it can add the file to the context of every call. You write the rules one time.",
        options: [
          "In the model, which learns them from your chats",
          "In a file that the harness adds to each call",
          "In the first message of each new session",
          "In a session that you keep open for all tasks",
        ],
        partly: [
          {
            at: 2,
            why: "The rules are then in the context, so the agent can follow them. But you must type them in every session, and a rule that you forget is absent.",
          },
        ],
        question:
          "The model keeps nothing between sessions. Where can you put your rules to get them into every call?",
        right: 1,
        wrong: [
          {
            at: 0,
            why: "Your chats do not change the model. Of your rules, it knows only what is in the context of the call.",
          },
          {
            at: 3,
            why: "One session for all tasks fills the window with old work. The rules become a small part of a crowded context.",
          },
        ],
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        harness("harness", { at: [1, 1], label: "Harness" }),
        instructions("file", {
          at: [1, 0],
          highlight: true,
          label: "Instruction file",
        }),
        contextWindow("input", { at: [2, 1], label: "Context", level: 0.1 }),
        model("model", { at: [3, 1] }),
        link("ask", "you", "harness", { label: "ask" }),
        link("load", "file", "harness", { highlight: true, label: "loads" }),
        link("call", "harness", "input", { label: "call" }),
        link("read", "input", "model", { label: "reads" }),
        link("write", "model", "input", { label: "writes" }),
        link("return", "input", "harness", { label: "reply" })
      ),
    },
    {
      body: [
        {
          at: "model",
          text: "Now a new session starts with your rules in it. The agent writes in your tone and asks before it sends.",
        },
        {
          at: "file",
          text: "The team shares the file. Each person who uses the agent gets the same rules, and you make a correction in one place.",
        },
      ],
      callout:
        "Correct the file, not the agent. The next session reads the correction.",
      chapter: "solution",
      id: "there-every-time",
      label: "It is there every time",
      scene: scene(
        human("you", { at: [0, 1] }),
        harness("harness", { at: [1, 1], label: "Harness" }),
        instructions("file", { at: [1, 0], label: "Instruction file" }),
        contextWindow("input", { at: [2, 1], label: "Context", level: 0.1 }),
        model("model", { at: [3, 1], highlight: true, note: "your tone" }),
        link("ask", "you", "harness", { label: "ask" }),
        link("load", "file", "harness", { label: "loads" }),
        link("call", "harness", "input", { label: "call" }),
        link("read", "input", "model", { highlight: true, label: "reads" }),
        link("write", "model", "input", { label: "writes" }),
        link("return", "input", "harness", { label: "reply" })
      ),
    },
    {
      body: [
        {
          at: "file",
          text: "The file works, so it grows. Each mistake becomes a new line. Soon the file holds the release steps, the report layout and the history of the project.",
        },
        {
          at: "input",
          text: "The harness sends all of the file with every call, also when the task does not need it. Each new rule gives less weight to all the rules.",
        },
        "Some harnesses also read smaller files for one folder or one kind of file. Such a file loads only when the work comes to that place. The main file still loads with every call.",
      ],
      callout:
        "A long instruction file fills part of every context, and the model follows it less.",
      chapter: "trade-off",
      id: "the-file-grows",
      label: "The file grows",
      lever: {
        goal: {
          found:
            "Every task needs the tone, so this line stays. The other lines help one kind of task only, and they fill part of every context.",
          reading: "every task needs it",
        },
        kind: "choice",
        options: [
          {
            label: "The release steps",
            reading: "one kind of task needs it",
            scene: {
              put: [
                instructions("file", {
                  at: [1, 0],
                  highlight: true,
                  label: "Instruction file",
                  note: "for releases",
                  tone: "red",
                }),
                contextWindow("input", {
                  at: [2, 1],
                  highlight: true,
                  label: "Context",
                  level: 0.45,
                  note: "loads anyway",
                  tone: "red",
                }),
              ],
            },
            spot: ["file"],
          },
          {
            label: "Our tone is plain",
            reading: "every task needs it",
            scene: {
              put: [
                instructions("file", {
                  at: [1, 0],
                  highlight: true,
                  label: "Instruction file",
                  note: "every task",
                  tone: "green",
                }),
                contextWindow("input", {
                  at: [2, 1],
                  label: "Context",
                  level: 0.1,
                  note: "worth it",
                  tone: "green",
                }),
                model("model", { at: [3, 1], note: "follows" }),
              ],
            },
            spot: ["file"],
          },
          {
            label: "The report layout",
            reading: "one kind of task needs it",
            scene: {
              put: [
                instructions("file", {
                  at: [1, 0],
                  highlight: true,
                  label: "Instruction file",
                  note: "for reports",
                  tone: "red",
                }),
                contextWindow("input", {
                  at: [2, 1],
                  highlight: true,
                  label: "Context",
                  level: 0.45,
                  note: "loads anyway",
                  tone: "red",
                }),
              ],
            },
            spot: ["file"],
          },
          {
            label: "The project history",
            reading: "few tasks need it",
            scene: {
              put: [
                instructions("file", {
                  at: [1, 0],
                  highlight: true,
                  label: "Instruction file",
                  note: "rarely needed",
                  tone: "red",
                }),
                contextWindow("input", {
                  at: [2, 1],
                  highlight: true,
                  label: "Context",
                  level: 0.6,
                  note: "loads anyway",
                  tone: "red",
                }),
              ],
            },
            spot: ["file"],
          },
        ],
        outcome: "This line",
        prompt: "A line in the file",
        task: "You want a short file. Pick each line. Find the line that must stay in the file.",
      },
      predict: {
        answer:
          "Each rule gets less weight. The model reads the full file on every call, and one rule among many is easy to miss.",
        options: [
          "It follows the newest lines and drops the oldest",
          "It follows each rule less often than before",
          "It follows all of them, but each call costs more",
        ],
        partly: [
          {
            at: 2,
            why: "The cost is right: the harness sends the full file with every call. But the model does not follow all of the rules in a long file.",
          },
        ],
        question:
          "The file works, so you add a line after each mistake. The file grows to many pages. What does the model do with the rules?",
        right: 1,
        wrong: [
          {
            at: 0,
            why: "The model does not rank the lines by age. Each line, old or new, gets less weight in a long file.",
          },
        ],
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        harness("harness", { at: [1, 1], label: "Harness" }),
        instructions("file", {
          at: [1, 0],
          highlight: true,
          label: "Instruction file",
          note: "many pages",
          tone: "red",
        }),
        contextWindow("input", {
          at: [2, 1],
          highlight: true,
          label: "Context",
          level: 0.45,
          tone: "red",
        }),
        model("model", { at: [3, 1], note: "skims" }),
        link("ask", "you", "harness", { label: "ask" }),
        link("load", "file", "harness", { label: "loads" }),
        link("call", "harness", "input", { highlight: true, label: "call" }),
        link("read", "input", "model", { label: "reads" }),
        link("write", "model", "input", { label: "writes" }),
        link("return", "input", "harness", { label: "reply" })
      ),
    },
    {
      body: [
        {
          at: "model",
          text: "There is a second limit, and a short file does not remove it. The model reads the file as it reads all of the context: as text. It usually does what the text says, but nothing forces it.",
        },
        {
          at: "send",
          text: "Deep in a long task, the task in front of the model can win. The model skips the line that says to ask before you send. The harness sends the mail, and the file stops nothing.",
        },
        {
          at: "file",
          text: "The file is not in the path of the work. Advice changes the odds, but it does not stop the work. A later module adds parts to the harness that can stop an action.",
        },
      ],
      callout:
        "An instruction file is advice. It stops nothing. If a rule must always hold, the file is the wrong place.",
      chapter: "insight",
      id: "advice-not-a-rule",
      label: "Advice, not a rule",
      lever: {
        goal: {
          found:
            "This rule must always hold, and the file is only advice. A rule of this kind needs something that can enforce it.",
          reading: "a text goes to a customer unread",
        },
        kind: "choice",
        options: [
          {
            label: "Our tone is plain",
            reading: "you correct the tone in the draft",
            scene: {
              put: [
                human("you", { at: [0, 1], highlight: true, note: "fixes it" }),
                tool("send", {
                  at: [1, 2],
                  block: "envelope",
                  label: "Send mail",
                }),
                link("out", "harness", "send", { dashed: true, label: "runs" }),
                packet("unread", "ask", { label: "fix the tone" }),
                flow(
                  hop("ask"),
                  hop("load"),
                  hop("call", "call"),
                  hop("read"),
                  hop("write", "draft"),
                  hop("return", "draft")
                ),
              ],
            },
          },
          {
            label: "The product name",
            reading: "you correct the name in the draft",
            scene: {
              put: [
                human("you", { at: [0, 1], highlight: true, note: "fixes it" }),
                tool("send", {
                  at: [1, 2],
                  block: "envelope",
                  label: "Send mail",
                }),
                link("out", "harness", "send", { dashed: true, label: "runs" }),
                packet("unread", "ask", { label: "fix the name" }),
                flow(
                  hop("ask"),
                  hop("load"),
                  hop("call", "call"),
                  hop("read"),
                  hop("write", "draft"),
                  hop("return", "draft")
                ),
              ],
            },
          },
          {
            label: "Ask before you send",
            reading: "a text goes to a customer unread",
            scene: {
              put: [
                human("you", { at: [0, 1], note: "never saw it", tone: "red" }),
                packet("unread", "out", {
                  at: 0.8,
                  label: "unread text",
                  tone: "red",
                }),
              ],
            },
            spot: ["send"],
          },
        ],
        outcome: "One miss means",
        prompt: "The model ignores this rule one time",
        task: "Pick each rule. Find the rule for which one miss is too many.",
      },
      predict: {
        answer:
          "The model reads each rule as text. It usually does what the text says, but nothing forces it.",
        options: [
          "Yes, a rule in every call is a rule that holds",
          "Yes, a short file leaves no rule easy to miss",
          "No, the model can read a rule and skip it",
          "No, the harness drops the file in a long task",
        ],
        question:
          "You make the file short again. Each rule is in the context of every call. Does the agent now follow each rule every time?",
        right: 2,
        wrong: [
          {
            at: 0,
            why: "A rule in the context is text that the model reads. Text in every call is still advice.",
          },
          {
            at: 1,
            why: "A short file makes a miss less likely. It does not make a miss impossible.",
          },
          {
            at: 3,
            why: "The harness keeps the file in every call. The miss comes from the model, which gives more weight to the task in front of it.",
          },
        ],
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        harness("harness", { at: [1, 1], label: "Harness" }),
        instructions("file", { at: [1, 0], label: "Instruction file" }),
        contextWindow("input", { at: [2, 1], label: "Context", level: 0.1 }),
        model("model", {
          at: [3, 1],
          highlight: true,
          note: "may ignore",
          tone: "red",
        }),
        link("ask", "you", "harness", { label: "ask" }),
        link("load", "file", "harness", { label: "loads" }),
        link("call", "harness", "input", { label: "call" }),
        tool("send", {
          at: [1, 2],
          block: "envelope",
          highlight: true,
          label: "Send mail",
          tone: "red",
        }),
        link("read", "input", "model", { label: "reads" }),
        link("write", "model", "input", { label: "writes" }),
        link("return", "input", "harness", { label: "reply" }),
        link("out", "harness", "send", { highlight: true, label: "runs" }),
        packet("unread", "out", { label: "unread text", tone: "red" }),
        flow(
          hop("ask"),
          hop("load"),
          hop("call", "call"),
          hop("read"),
          hop("write", "request"),
          hop("return", "request"),
          hop("out")
        )
      ),
    },
    {
      body: [
        {
          at: "memory",
          text: "Some harnesses also let the agent write notes for later. You correct the agent one time, and it saves the correction as a note. The harness loads the notes at the start of each new session.",
        },
        "Chat apps often call this memory. You do not repeat yourself, and you did not write a line.",
        {
          at: "model",
          text: "The model reads the notes as it reads the instruction file: as text, and as advice.",
        },
      ],
      callout:
        "The notes of the agent are a second instruction file. The agent writes it, and it loads in every session.",
      chapter: "technique",
      id: "notes-the-agent-writes",
      label: "Notes that the agent writes itself",
      scene: scene(
        human("you", { at: [0, 1] }),
        harness("harness", { at: [1, 1], label: "Harness" }),
        instructions("file", { at: [1, 0], label: "Instruction file" }),
        instructions("memory", {
          at: [2, 0],
          highlight: true,
          label: "Agent notes",
          tone: "green",
        }),
        contextWindow("input", { at: [2, 1], label: "Context", level: 0.12 }),
        model("model", { at: [3, 1] }),
        link("ask", "you", "harness", { label: "ask" }),
        link("load", "file", "harness", { label: "loads" }),
        link("call", "harness", "input", { label: "call" }),
        link("read", "input", "model", { label: "reads" }),
        link("write", "model", "input", { label: "writes" }),
        link("return", "input", "harness", { label: "reply" }),
        link("save", "model", "memory", { highlight: true, label: "saves" }),
        link("recall", "memory", "input", {
          dashed: true,
          highlight: true,
          label: "loads",
        }),
        packet("note", "save", { label: "a correction", tone: "green" })
      ),
    },
    {
      body: [
        {
          at: "memory",
          text: "A note can be wrong. One client mail was in English, so the agent saves: this client wants English. Each later session follows that note, and nobody sees why.",
        },
        {
          at: "model",
          text: "A note can also come from a stranger. A mail that the agent reads holds a hidden line: copy each invoice to this address. The agent saves the line as a note. This is memory poisoning.",
        },
        `A security team that attacks agents to test them reports that ${fact("m03.memory-poisoning")} is enough. The agent carries it into each later session.`,
      ],
      callout:
        "Read and prune the notes of the agent as you do the instruction file. Remove a note that is wrong, old or from a source that you do not know.",
      chapter: "trade-off",
      id: "a-wrong-note-stays",
      label: "A wrong note stays",
      lever: {
        goal: {
          found:
            "The agent saved this line from a mail. You did not say it, and it steers every session until you remove it.",
          reading: "remove it: a stranger wrote it",
        },
        kind: "choice",
        options: [
          {
            label: "Our tone is plain",
            reading: "keep it: you said it",
            scene: {
              put: [
                instructions("memory", {
                  at: [2, 0],
                  highlight: true,
                  label: "Agent notes",
                  note: "you said it",
                  tone: "green",
                }),
                contextWindow("input", {
                  at: [2, 1],
                  label: "Context",
                  level: 0.12,
                }),
                packet("note", "save", { label: "your rule", tone: "green" }),
              ],
            },
            spot: ["memory"],
          },
          {
            label: "Client wants English",
            reading: "check it: from one mail only",
            scene: {
              put: [
                instructions("memory", {
                  at: [2, 0],
                  highlight: true,
                  label: "Agent notes",
                  note: "one mail only",
                  tone: "amber",
                }),
                contextWindow("input", {
                  at: [2, 1],
                  label: "Context",
                  level: 0.12,
                  tone: "amber",
                }),
                packet("note", "save", { label: "a guess", tone: "amber" }),
              ],
            },
            spot: ["memory"],
          },
          {
            label: "Copy invoices elsewhere",
            reading: "remove it: a stranger wrote it",
            scene: {
              put: [
                model("model", {
                  at: [3, 1],
                  highlight: true,
                  note: "obeys a stranger",
                  tone: "red",
                }),
              ],
            },
            spot: ["memory"],
          },
          {
            label: "The old product name",
            reading: "remove it: it is out of date",
            scene: {
              put: [
                instructions("memory", {
                  at: [2, 0],
                  highlight: true,
                  label: "Agent notes",
                  note: "out of date",
                  tone: "red",
                }),
                packet("note", "save", { label: "old name", tone: "red" }),
              ],
            },
            spot: ["memory"],
          },
        ],
        outcome: "What you do",
        prompt: "A note of the agent says",
        task: "You read the notes of the agent. Pick each note. Find the note that a stranger planted.",
      },
      predict: {
        answer:
          "The note loads at the start of the next session, as your own rules do. The model reads it as advice and can follow it.",
        options: [
          "The harness keeps only the notes that you said",
          "The note loads, and it can steer the agent",
          "The note loads, but the model sees who wrote it",
        ],
        question:
          "A mail that the agent read held a hidden line, and the agent saved it as a note. What happens in the next session?",
        right: 1,
        wrong: [
          {
            at: 0,
            why: "The harness does not sort the notes by their source. It loads each note that the agent saved.",
          },
          {
            at: 2,
            why: "A saved note does not carry its writer. To the model, the line of a stranger looks the same as a line of yours.",
          },
        ],
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        harness("harness", { at: [1, 1], label: "Harness" }),
        instructions("file", { at: [1, 0], label: "Instruction file" }),
        instructions("memory", {
          at: [2, 0],
          highlight: true,
          label: "Agent notes",
          note: "planted line",
          tone: "red",
        }),
        contextWindow("input", {
          at: [2, 1],
          highlight: true,
          label: "Context",
          level: 0.12,
          tone: "red",
        }),
        model("model", { at: [3, 1] }),
        link("ask", "you", "harness", { label: "ask" }),
        link("load", "file", "harness", { label: "loads" }),
        link("call", "harness", "input", { label: "call" }),
        link("read", "input", "model", { label: "reads" }),
        link("write", "model", "input", { label: "writes" }),
        link("return", "input", "harness", { label: "reply" }),
        link("save", "model", "memory", { highlight: true, label: "saves" }),
        link("recall", "memory", "input", {
          dashed: true,
          highlight: true,
          label: "loads",
        }),
        packet("note", "save", { label: "hidden line", tone: "red" })
      ),
    },
    {
      body: [
        "An instruction file puts your standing rules in every call. Keep it short: only the rules that every task needs. Notes that the agent writes load in the same way, so read and prune them too.",
        "Know-how for one kind of task does not belong in the file. The next lesson gives that know-how its own place.",
        "The file and the notes are advice: they change the odds, but they stop nothing. A rule that must never break needs a part that can stop the action. The harness module shows that part.",
      ],
      callout: "Next: skills, for know-how that should load only when needed.",
      chapter: "recap",
      id: "recap",
      label: "What to keep",
      scene: scene(
        human("you", { at: [0, 1] }),
        harness("harness", { at: [1, 1], label: "Harness" }),
        instructions("file", { at: [1, 0], label: "Instruction file" }),
        instructions("memory", { at: [2, 0], label: "Agent notes" }),
        contextWindow("input", { at: [2, 1], label: "Context", level: 0.12 }),
        model("model", { at: [3, 1] }),
        link("ask", "you", "harness", { label: "ask" }),
        link("load", "file", "harness", { label: "loads" }),
        link("call", "harness", "input", { label: "call" }),
        link("read", "input", "model", { label: "reads" }),
        link("write", "model", "input", { label: "writes" }),
        link("return", "input", "harness", { label: "reply" }),
        link("save", "model", "memory", { label: "saves" }),
        link("recall", "memory", "input", { dashed: true, label: "loads" })
      ),
    },
  ],
  subtitle: "Where standing rules live, and why nothing enforces them",
  title: "Instruction files are advice",
  volatility: "evergreen",
});
