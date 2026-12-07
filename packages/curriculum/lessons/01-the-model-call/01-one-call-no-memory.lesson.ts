import { scene } from "@factories/scene/build";
import {
  app,
  contextWindow,
  human,
  link,
  model,
  packet,
  repository,
} from "@factories/scene/kit";
import { defineLesson } from "../../src/define-lesson.ts";

export default defineLesson({
  difficulty: "beginner",
  id: "one-call-no-memory",
  minutes: 6,
  module: "01-the-model-call",
  recall: [
    {
      answer:
        "A model sees only the context of the call. The context of the new chat does not hold the name.",
      options: [
        "The model stores a chat for a short time only",
        "The context of the new call does not hold it",
        "The model learns a name only after many chats",
      ],
      question:
        "You tell a chat app the name of your project. The next day you open a new chat and ask about the project. The reply shows that the model does not know it. Why?",
      right: 1,
      wrong: [
        {
          at: 0,
          why: "A model stores no chat, for a short time or for a long time. Each call starts with only its context.",
        },
        {
          at: 2,
          why: "Your chats do not change the model. It knows your project only when the context of the call holds it.",
        },
      ],
    },
    {
      answer:
        "The app saves each message and sends the earlier messages again with each call. The model reads the same text again.",
      options: [
        "The app sends the earlier messages with each call",
        "The model stores the chat until you close it",
        "The model keeps one call open for the whole chat",
      ],
      question:
        "A chat app seems to remember what you said ten minutes ago. What makes that possible?",
      right: 0,
      wrong: [
        {
          at: 1,
          why: "The model stores nothing. The app keeps the chat and sends it again.",
        },
        {
          at: 2,
          why: "A call ends after its reply. Each new message starts a new call that shares nothing with the last one.",
        },
      ],
    },
  ],
  reviewedAt: "2026-12-04",
  steps: [
    {
      body: [
        "You type a question into a chat app. The app sends the question to a language model, and the model writes a reply.",
        "The model learned from a large quantity of text before you used it. That training is finished. Your chats do not change the model.",
        "This lesson follows that round trip and asks one question: what does the model know about you when it answers?",
      ],
      callout:
        "The app and the model are two different things. Keep them apart in your mind.",
      chapter: "setup",
      id: "round-trip",
      label: "A question and an answer",
      scene: scene(
        human("you", { at: [0, 1] }),
        app("app", { at: [1, 1], label: "Chat app" }),
        model("model", { at: [3, 1], block: "core" }),
        link("ask", "you", "app", { label: "ask" }),
        link("call", "app", "model", { label: "call" }),
        link("reply", "model", "app", { label: "reply" }),
        packet("message", "call", { label: "question" })
      ),
    },
    {
      body: [
        {
          at: "input",
          text: "A call sends a list of messages to the model. That list is the context of the call. The model reads the full context.",
        },
        {
          at: "model",
          text: "Then the model writes its reply into the same context, one token at a time. A token is a short piece of text, often a part of a word. The model reads each new token before it writes the next one. Then the call ends.",
        },
        "All that the model knows about your conversation is in that context.",
      ],
      callout: "If something is not in the context, the model did not see it.",
      chapter: "setup",
      id: "what-the-model-sees",
      label: "What the model sees",
      scene: scene(
        human("you", { at: [0, 1] }),
        app("app", { at: [1, 1], label: "Chat app" }),
        contextWindow("input", {
          at: [2, 1],
          highlight: true,
          label: "Context",
          level: 0.02,
        }),
        model("model", { at: [3, 1], block: "core" }),
        link("ask", "you", "app", { label: "ask" }),
        link("call", "app", "input", { label: "call" }),
        link("read", "input", "model", { label: "reads" }),
        link("write", "model", "input", { highlight: true, label: "writes" }),
        link("reply", "input", "app", { label: "reply" })
      ),
    },
    {
      body: [
        {
          at: "app",
          text: "You tell the model your name, and the model greets you. Then you ask: what is my name? This app makes a new call with a new context. That context holds only the new question.",
        },
        {
          at: "model",
          text: "The model says that it does not know. Nothing is broken. Your earlier message is not in this context.",
        },
      ],
      callout: "The model did not forget. This call did not give it your name.",
      chapter: "problem",
      id: "it-forgets",
      label: "It does not know your name",
      predict: {
        answer:
          "Your name is not in this context, and the model sees only the context.",
        options: [
          "It gives your name from the first call",
          "It says that it does not know your name",
          "It asks the app for the earlier message",
        ],
        question:
          "You told the model your name in one call. The app now makes a second call. Its context is new and holds only one question: what is my name? What does the model do?",
        right: 1,
        wrong: [
          {
            at: 0,
            why: "The first call left nothing in the model. The context of the second call is new, and it does not hold your name.",
          },
          {
            at: 2,
            why: "The model cannot ask the app for more. It only reads the context that the app sends and writes a reply.",
          },
        ],
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        app("app", { at: [1, 1], label: "Chat app" }),
        contextWindow("input", {
          note: "only the new",
          at: [2, 1],
          label: "Context",
          level: 0.02,
        }),
        model("model", {
          at: [3, 1],
          block: "core",
          highlight: true,
          note: "no idea",
        }),
        link("ask", "you", "app", { label: "ask" }),
        link("call", "app", "input", { label: "call" }),
        link("read", "input", "model", { label: "reads" }),
        link("write", "model", "input", { label: "writes" }),
        link("reply", "input", "app", { label: "reply" }),
        packet("message", "call", { label: "my name?", tone: "red" })
      ),
    },
    {
      body: [
        {
          at: "model",
          text: "A model call is like a form: you send text, and you receive text. The same context can give a different reply, because the model picks each token from likely choices. When the call ends, the model keeps nothing from it.",
        },
        "One call greeted you. The next call could not give your name. The two calls share nothing. Each call starts with only its context.",
        {
          at: "app",
          text: "An app or a provider can store text from a call. A memory feature in a chat app saves notes and puts them into the context of a later call. The model still sees only that context.",
        },
      ],
      callout: "This is the meaning of stateless: each call stands alone.",
      chapter: "insight",
      id: "the-model-keeps-nothing",
      label: "The model keeps nothing",
      scene: scene(
        human("you", { at: [0, 1] }),
        app("app", { at: [1, 1], label: "Chat app" }),
        contextWindow("input", {
          at: [2, 1],
          highlight: true,
          label: "Context",
          level: 0,
          note: "empty",
        }),
        model("model", { at: [3, 1], block: "core" }),
        link("ask", "you", "app", { label: "ask" }),
        link("call", "app", "input", { dashed: true, label: "call" }),
        link("read", "input", "model", { dashed: true, label: "reads" }),
        link("write", "model", "input", { dashed: true, label: "writes" }),
        link("reply", "input", "app", { dashed: true, label: "reply" })
      ),
    },
    {
      body: [
        {
          at: "history",
          text: "Thus the app keeps the conversation. It saves each question and each reply. Before each call, the app puts all earlier messages before the new message.",
        },
        {
          at: "model",
          text: "The model reads the full context from the top, as if for the first time.",
        },
      ],
      callout: "A chat app has memory because the app sends the history again.",
      chapter: "technique",
      id: "send-it-again",
      label: "Send the conversation again",
      predict: {
        answer:
          "The app keeps the conversation and sends the earlier messages together with each new message. Then the context holds what you said before.",
        options: [
          "Put an instruction to remember names in each call",
          "Send the earlier messages with each new message",
          "Send only your name with each new message",
        ],
        partly: [
          {
            at: 2,
            why: "This works for your name. But the app cannot know which earlier text the next question needs, so the model still does not know the rest.",
          },
        ],
        question:
          "The model keeps nothing between calls, and you cannot change the model. What can the app do so that the model knows what you said before?",
        right: 1,
        wrong: [
          {
            at: 0,
            why: "The model reads the instruction, but it keeps nothing after a call. It cannot remember text that the next context does not hold.",
          },
        ],
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        app("app", { at: [1, 1], label: "Chat app" }),
        repository("history", {
          at: [1, 0],
          block: "ledger",
          highlight: true,
          label: "History",
        }),
        contextWindow("input", {
          note: "all messages",
          at: [2, 1],
          label: "Context",
          level: 0.03,
        }),
        model("model", { at: [3, 1], block: "core" }),
        link("ask", "you", "app", { label: "ask" }),
        link("again", "history", "app", { label: "sent again" }),
        link("call", "app", "input", { label: "call" }),
        link("read", "input", "model", { label: "reads" }),
        link("write", "model", "input", { label: "writes" }),
        link("reply", "input", "app", { label: "reply" }),
        link("save", "app", "history", { highlight: true, label: "save" }),
        packet("message", "call", { label: "history + new" })
      ),
    },
    {
      body: [
        {
          at: "input",
          text: "Ask for your name again. This context holds your first message, the greeting of the model and the new question.",
        },
        {
          at: "model",
          text: "The model finds your name in the context and answers. This looks like memory, but the model only reads.",
        },
      ],
      callout: "The model does not remember. It reads the same text again.",
      chapter: "solution",
      id: "now-it-knows",
      label: "Now it knows",
      lever: {
        goal: {
          found:
            "Only the content of this call decides. An earlier call leaves nothing in the model, so it does not help.",
          reading: "no",
        },
        kind: "switches",
        otherwise: "no",
        outcome: "Knows your name",
        prompt: "Your name",
        rules: [
          { on: [1], reading: "yes" },
          {
            off: [1],
            reading: "no",
            scene: {
              put: [
                contextWindow("input", {
                  at: [2, 1],
                  label: "Context",
                  level: 0.01,
                  note: "only the new",
                }),
                model("model", { at: [3, 1], block: "core", note: "no idea" }),
                link("again", "history", "app", {
                  dashed: true,
                  label: "not sent",
                }),
                link("read", "input", "model", { label: "reads" }),
                packet("message", "call", { label: "my name?", tone: "red" }),
              ],
            },
          },
        ],
        switches: [
          {
            label: "An earlier call had it",
            on: true,
            scene: {
              put: [
                repository("history", {
                  at: [1, 0],
                  block: "ledger",
                  highlight: true,
                  label: "History",
                  note: "has your name",
                }),
              ],
            },
          },
          {
            label: "This call has it",
            on: true,
            scene: {
              put: [packet("message", "call", { label: "history + new" })],
            },
          },
        ],
        task: "Change one switch at a time. Find the switch that decides if the model knows your name.",
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        app("app", { at: [1, 1], label: "Chat app" }),
        repository("history", {
          at: [1, 0],
          block: "ledger",
          label: "History",
        }),
        contextWindow("input", { at: [2, 1], label: "Context", level: 0.03 }),
        model("model", {
          at: [3, 1],
          block: "core",
          highlight: true,
          note: "knows",
        }),
        link("ask", "you", "app", { label: "ask" }),
        link("again", "history", "app", { label: "sent again" }),
        link("call", "app", "input", { label: "call" }),
        link("read", "input", "model", { highlight: true, label: "reads" }),
        link("write", "model", "input", { label: "writes" }),
        link("reply", "input", "app", { label: "reply" }),
        link("save", "app", "history", { label: "save" })
      ),
    },
    {
      body: [
        "The fix has a price. Each new turn sends all earlier turns again. Thus the context grows with each question and each reply.",
        {
          at: "input",
          text: "You pay for the full context on each call, and the window that holds the context has a limit. In a long conversation, the app sends the first message again and again.",
        },
      ],
      callout:
        "Cost and window use follow the length of the conversation, not the size of your question.",
      chapter: "trade-off",
      id: "everything-again",
      label: "Every turn reads everything again",
      lever: {
        bars: [
          1, 3, 5, 7, 9, 11, 13, 15, 17, 19, 21, 23, 25, 27, 29, 31, 33, 35, 37,
          39, 41,
        ],
        follow: { note: "{{value}} turns", part: "input" },
        kind: "cut",
        label: "Messages in each call",
        scenes: [
          {
            from: 1,
            put: [packet("message", "call", { label: "short chat" })],
          },
          {
            from: 6,
            put: [
              packet("message", "call", { label: "whole chat", tone: "red" }),
            ],
          },
          {
            from: 15,
            put: [
              packet("message", "call", { label: "whole chat", tone: "red" }),
              model("model", {
                at: [3, 1],
                block: "core",
                note: "reads it all again",
              }),
              link("read", "input", "model", {
                highlight: true,
                label: "reads",
              }),
            ],
          },
        ],
        outcome:
          "The last call holds the full conversation. In all {{value}} turns, the model read {{sum}} messages.",
        prompt: "Let the conversation run for {{value}} turns.",
        start: 8,
        task: "Make the conversation longer, then shorter. Compare the messages in the last call with the messages that the model read in all turns.",
        unit: "Turn",
      },
      predict: {
        answer:
          "Each call carries all earlier questions and replies. Thus the context grows with each turn.",
        options: [
          "It stays small, because each question is short",
          "It grows with each question and each reply",
          "It grows with each question, but not with the replies",
        ],
        partly: [
          {
            at: 2,
            why: "The context does grow with each question. But the app also saves each reply and sends it again, and a reply is frequently longer than a question.",
          },
        ],
        question:
          "The app now sends the full history on each call. Your questions stay short. What happens to the context while the conversation continues?",
        right: 1,
        wrong: [
          {
            at: 0,
            why: "The size of your question is only a small part. The call also carries the full history, and the history grows.",
          },
        ],
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        app("app", { at: [1, 1], label: "Chat app" }),
        repository("history", {
          at: [1, 0],
          block: "ledger",
          label: "History",
        }),
        contextWindow("input", {
          at: [2, 1],
          highlight: true,
          label: "Context",
          level: 0.12,
          note: "growing",
        }),
        model("model", { at: [3, 1], block: "core" }),
        link("ask", "you", "app", { label: "ask" }),
        link("again", "history", "app", { label: "sent again" }),
        link("call", "app", "input", { highlight: true, label: "call" }),
        link("read", "input", "model", { label: "reads" }),
        link("write", "model", "input", { label: "writes" }),
        link("reply", "input", "app", { label: "reply" }),
        link("save", "app", "history", { label: "save" }),
        packet("message", "call", {
          label: "whole chat",
          tone: "red",
        })
      ),
    },
    {
      body: [
        "A model call is stateless. The model sees only the context of the call, and it writes its reply into that context.",
        "A chat app has memory because the app saves each reply and sends the history again on each turn.",
        "That history is part of each context, costs money each time and fills the window. A long conversation becomes slower, costs more and gives less reliable answers.",
      ],
      callout:
        "Next: why a long conversation becomes less reliable long before the window is full.",
      chapter: "recap",
      id: "recap",
      label: "What to keep",
      scene: scene(
        human("you", { at: [0, 1] }),
        app("app", { at: [1, 1], label: "Chat app" }),
        repository("history", {
          at: [1, 0],
          block: "ledger",
          label: "History",
        }),
        contextWindow("input", { at: [2, 1], label: "Context", level: 0.12 }),
        model("model", { at: [3, 1], block: "core" }),
        link("ask", "you", "app", { label: "ask" }),
        link("again", "history", "app", { label: "sent again" }),
        link("call", "app", "input", { label: "call" }),
        link("read", "input", "model", { label: "reads" }),
        link("write", "model", "input", { label: "writes" }),
        link("reply", "input", "app", { label: "reply" }),
        link("save", "app", "history", { label: "save" })
      ),
    },
  ],
  subtitle: "Why a model sees only the text that the app sends",
  title: "One call, no memory",
  volatility: "evergreen",
});
