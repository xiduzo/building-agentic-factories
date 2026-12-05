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
} from "@factories/scene/kit";
import { defineLesson } from "../../src/define-lesson.ts";

export default defineLesson({
  difficulty: "beginner",
  id: "the-window-is-a-budget",
  minutes: 8,
  module: "01-the-model-call",
  recall: [
    {
      answer:
        "The extra text takes attention from the part that matters. Attention is a smaller budget than the window, and each part of the context uses some of it.",
      options: [
        "The window is full",
        "The model became slower",
        "The extra text takes attention from the part that matters",
      ],
      question:
        "You add six long background documents to a request, to be safe. The window still has room. The answer becomes worse. What is the most likely cause?",
      right: 2,
    },
    {
      answer:
        "Text that looks like the answer but is not the answer. It takes the attention of the model from the correct part.",
      options: [
        "Text that is clearly about a different subject",
        "Text that looks like the answer but is not the answer",
        "Text that the model read in an earlier call",
      ],
      question: "Which text in the context does the most harm to an answer?",
      right: 1,
    },
  ],
  reviewedAt: "2026-12-05",
  steps: [
    {
      body: [
        {
          at: "rule",
          text: "You plan a team day in one chat for a full week. On the first day you wrote one rule: each person must be able to get there by train.",
        },
        {
          at: "input",
          text: "The app sends the full history on each call, as in the last lesson. Most of the window is free, so you expect no problem.",
        },
      ],
      callout:
        "The window is the space that holds the context of a call. Much of it is still free.",
      chapter: "setup",
      id: "one-long-chat",
      label: "One long chat",
      scene: scene(
        human("you", { at: [0, 1] }),
        app("app", { at: [1, 1], label: "Chat app" }),
        repository("history", {
          at: [1, 0],
          block: "ledger",
          label: "History",
        }),
        contextWindow("input", { at: [2, 1], label: "Context", level: 0.04 }),
        model("model", { at: [3, 1] }),
        instructions("rule", {
          at: [2, 0],
          highlight: true,
          label: "Your rule",
          note: "by train",
        }),
        link("ask", "you", "app", { label: "ask" }),
        link("save", "app", "history", { label: "save" }),
        link("call", "app", "input", { label: "call" }),
        link("holds", "rule", "input", { label: "is in" }),
        link("read", "input", "model", { label: "reads" }),
        link("write", "model", "input", { label: "writes" })
      ),
    },
    {
      body: [
        {
          at: "brochures",
          text: "During the week you paste three long brochures of places to go. Each brochure has a part about how to get there. You also talk about food, prices and dates.",
        },
        {
          at: "model",
          text: "Then you ask: which place do we book? The model picks a place that you can reach only by car.",
        },
      ],
      callout:
        "Your rule is in the context. The model read it. The window had room. The answer is still wrong.",
      chapter: "problem",
      id: "it-misses-the-rule",
      label: "It misses your rule with room left",
      predict: {
        answer:
          "The answer can break your rule, and no warning shows. The rule is in the context, but the model can give it too little weight.",
        options: [
          "It always follows your rule",
          "It can break your rule",
          "The app warns that the context is long",
        ],
        question:
          "You paste three long brochures into the chat. Your rule stays in the context, and the window is only a third full. You ask which place to book. What can you get?",
        right: 1,
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        app("app", { at: [1, 1], label: "Chat app" }),
        repository("history", {
          at: [1, 0],
          block: "ledger",
          label: "History",
        }),
        contextWindow("input", { at: [2, 1], label: "Context", level: 0.34 }),
        model("model", {
          at: [3, 1],
          highlight: true,
          note: "by car",
          tone: "red",
        }),
        instructions("rule", {
          at: [2, 0],
          label: "Your rule",
          note: "by train",
        }),
        repository("brochures", {
          at: [2, 2],
          block: "sheets",
          label: "Brochures",
          tone: "red",
        }),
        link("ask", "you", "app", { label: "ask" }),
        link("save", "app", "history", { label: "save" }),
        link("call", "app", "input", { label: "call" }),
        link("holds", "rule", "input", { label: "is in" }),
        link("fills", "brochures", "input", { label: "are in" }),
        link("read", "input", "model", { label: "reads" }),
        link("write", "model", "input", { label: "writes" }),
        packet("answer", "write", {
          at: 0.8,
          label: "wrong place",
          tone: "red",
        })
      ),
    },
    {
      body: [
        {
          at: "model",
          text: "A model does not read like a person who underlines the important line. It weighs each part of the context against the question. More text gives more parts to weigh.",
        },
        "Tests on many models show the same result: the task stays the same, the context grows, and the answers become less reliable. The budget is a picture of that result. It is not one known mechanism.",
        {
          at: "input",
          text: "No error and no warning shows. The decrease is gradual, and it starts while the window still has room.",
        },
      ],
      callout:
        "The window has a size. The attention of the model is the smaller budget, and each part of the context uses some of it.",
      chapter: "insight",
      id: "attention-is-the-budget",
      label: "Attention is the budget",
      predict: {
        answer:
          "The two in the middle. A model gives the most weight to the start and the end of a long context, and the least to the middle. In an agent, tool results fill most of that middle.",
        options: [
          "The first and the last request",
          "The two in the middle",
          "None, because the window has room",
        ],
        question:
          "In one long message you ask for four things in a row: a place, a date, a menu and a budget. The answer omits two of them. Which two does it omit most often?",
        right: 1,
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
          level: 0.34,
          note: "room left",
        }),
        model("model", { at: [3, 1], note: "weighs it all" }),
        instructions("rule", {
          at: [2, 0],
          label: "Your rule",
          note: "by train",
        }),
        repository("brochures", {
          at: [2, 2],
          block: "sheets",
          label: "Brochures",
          tone: "red",
        }),
        link("ask", "you", "app", { label: "ask" }),
        link("save", "app", "history", { label: "save" }),
        link("call", "app", "input", { label: "call" }),
        link("holds", "rule", "input", { label: "is in" }),
        link("fills", "brochures", "input", { label: "are in" }),
        link("read", "input", "model", { highlight: true, label: "reads" }),
        link("write", "model", "input", { label: "writes" })
      ),
    },
    {
      body: [
        {
          at: "brochures",
          text: "Each brochure tells about trains, roads and parking. That text has the same subject as your rule, but it does not answer your question. The name for such text is a distractor.",
        },
        "Tests measured how the answers change when a context holds distractors.",
        "Researchers do not agree on the cause. Some find that length alone does harm. Others find that the look-alike text does most of the harm.",
      ],
      callout:
        "Text that looks like the answer, but is not the answer, takes attention from the correct part.",
      chapter: "problem",
      id: "look-alikes",
      label: "Look-alike text does harm",
      lever: {
        goal: {
          found:
            "In the tests, one distractor is sufficient to make the answers worse. Four distractors make them worse again.",
          reading: "worse than with none",
        },
        kind: "choice",
        options: [
          {
            label: "No distractor",
            reading: "not harmed by distractors",
            scene: {
              put: [
                contextWindow("input", {
                  at: [2, 1],
                  label: "Context",
                  level: 0.05,
                }),
                model("model", { at: [3, 1], note: "by train", tone: "green" }),
              ],
              take: ["brochures"],
            },
          },
          {
            label: "One distractor",
            reading: "worse than with none",
            scene: {
              put: [
                repository("brochures", {
                  at: [2, 2],
                  block: "sheets",
                  highlight: true,
                  label: "Brochures",
                  note: "one look-alike",
                  tone: "amber",
                }),
                contextWindow("input", {
                  at: [2, 1],
                  label: "Context",
                  level: 0.14,
                }),
                model("model", {
                  at: [3, 1],
                  note: "less sure",
                  tone: "amber",
                }),
              ],
            },
            spot: ["brochures"],
          },
          {
            label: "Four distractors",
            reading: "worse than with one",
            scene: {
              put: [
                repository("brochures", {
                  at: [2, 2],
                  block: "sheets",
                  highlight: true,
                  label: "Brochures",
                  note: "four look-alikes",
                  tone: "red",
                }),
                contextWindow("input", {
                  at: [2, 1],
                  label: "Context",
                  level: 0.45,
                }),
                model("model", { at: [3, 1], note: "by car", tone: "red" }),
              ],
            },
            spot: ["brochures"],
          },
        ],
        outcome: "Answers",
        prompt: "The context holds",
        task: "Each brochure is one distractor. The tests compared none, one and four. Find the smallest number of distractors that makes the answers worse.",
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        app("app", { at: [1, 1], label: "Chat app" }),
        repository("history", {
          at: [1, 0],
          block: "ledger",
          label: "History",
        }),
        contextWindow("input", { at: [2, 1], label: "Context", level: 0.34 }),
        model("model", { at: [3, 1] }),
        instructions("rule", {
          at: [2, 0],
          label: "Your rule",
          note: "by train",
        }),
        repository("brochures", {
          at: [2, 2],
          block: "sheets",
          highlight: true,
          label: "Brochures",
          note: "also on travel",
          tone: "red",
        }),
        link("ask", "you", "app", { label: "ask" }),
        link("save", "app", "history", { label: "save" }),
        link("call", "app", "input", { label: "call" }),
        link("holds", "rule", "input", { label: "is in" }),
        link("fills", "brochures", "input", {
          highlight: true,
          label: "are in",
        }),
        link("read", "input", "model", { label: "reads" }),
        link("write", "model", "input", { label: "writes" })
      ),
    },
    {
      body: [
        {
          at: "input",
          text: "Thus, send less. Start a new chat with a short brief: your rule, the two places that are still possible, and the question.",
        },
        {
          at: "history",
          text: "The app still has the old chat, but the old chat is not in this call.",
        },
        {
          at: "brochures",
          text: "The brochures of the places that you dropped are not in the call.",
        },
      ],
      callout:
        "For each part of the context, ask: does this call need it? If not, remove it.",
      chapter: "technique",
      id: "send-less",
      label: "Send less, and send what matters",
      predict: {
        answer:
          "Send less. Omit what this question does not need. Then your rule competes with less text. A larger window does not help, because the window already had room.",
        options: [
          "Use a larger window",
          "Omit what the question does not need",
          "Add more detail about each place",
        ],
        question:
          "Your rule is in the context and the window has room, but the answer ignores the rule. What do you change in the context?",
        right: 1,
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
          level: 0.03,
          tone: "green",
        }),
        model("model", { at: [3, 1] }),
        instructions("rule", {
          at: [2, 0],
          label: "Your rule",
          note: "by train",
        }),
        repository("brochures", {
          at: [2, 2],
          block: "sheets",
          label: "Brochures",
          note: "omitted",
          tone: "neutral",
        }),
        link("ask", "you", "app", { label: "ask" }),
        link("save", "app", "history", { dashed: true, label: "save" }),
        link("call", "app", "input", { highlight: true, label: "call" }),
        link("holds", "rule", "input", { label: "is in" }),
        link("fills", "brochures", "input", { dashed: true, label: "not in" }),
        link("read", "input", "model", { label: "reads" }),
        link("write", "model", "input", { label: "writes" }),
        packet("brief", "call", { label: "short brief", tone: "green" })
      ),
    },
    {
      body: [
        {
          at: "model",
          text: "Ask again. The model reads a short context, and your rule is one of only a few things in it. The model picks the place next to the station.",
        },
        "Tests show this too. The same questions get better answers with only the applicable parts than with the full history around them.",
      ],
      callout:
        "The model did not become smarter. It had less to read, so the correct part had more weight.",
      chapter: "solution",
      id: "the-focused-call",
      label: "The focused call gives the right answer",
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
          highlight: true,
          note: "by train",
          tone: "green",
        }),
        instructions("rule", {
          at: [2, 0],
          highlight: true,
          label: "Your rule",
          note: "by train",
        }),
        repository("brochures", {
          at: [2, 2],
          block: "sheets",
          label: "Brochures",
          note: "omitted",
          tone: "neutral",
        }),
        link("ask", "you", "app", { label: "ask" }),
        link("save", "app", "history", { dashed: true, label: "save" }),
        link("call", "app", "input", { label: "call" }),
        link("holds", "rule", "input", { highlight: true, label: "is in" }),
        link("fills", "brochures", "input", { dashed: true, label: "not in" }),
        link("read", "input", "model", { label: "reads" }),
        link("write", "model", "input", { label: "writes" }),
        packet("answer", "write", {
          at: 0.8,
          label: "right place",
          tone: "green",
        })
      ),
    },
    {
      body: [
        {
          at: "dates",
          text: "But now someone must choose the content of the call. You omitted the days that you rejected on Tuesday. The model proposes one of those days.",
        },
        "This is the first lesson again: the model did not see what is not in the call. Too little text fails as surely as too much.",
        {
          at: "you",
          text: "To choose is work. You do it, or the app does it and sometimes drops the wrong thing.",
        },
      ],
      callout:
        "To omit text helps attention, but you can drop the one thing that was important. Choose with care.",
      chapter: "trade-off",
      id: "someone-has-to-choose",
      label: "Someone must choose",
      lever: {
        goal: {
          found:
            "The call needs your rule and the rejected days. The dropped brochures are not in the call, because they only compete with your rule.",
          reading: "has all that this question needs",
        },
        kind: "switches",
        otherwise: "has all that this question needs",
        outcome: "The model",
        prompt: "The brief holds",
        rules: [
          {
            off: [0],
            reading: "does not know your rule",
            scene: {
              put: [
                instructions("rule", {
                  at: [2, 0],
                  label: "Your rule",
                  note: "omitted",
                  tone: "red",
                }),
                link("holds", "rule", "input", {
                  dashed: true,
                  label: "not in",
                }),
                model("model", { at: [3, 1], note: "no rule", tone: "red" }),
              ],
            },
          },
          {
            on: [1],
            reading: "can miss your rule again",
            scene: {
              put: [
                model("model", { at: [3, 1], note: "by car", tone: "red" }),
              ],
            },
          },
          { off: [2], reading: "can propose a rejected day" },
          {
            off: [1],
            on: [0, 2],
            reading: "has all that this question needs",
            scene: {
              put: [
                model("model", {
                  at: [3, 1],
                  note: "right day",
                  tone: "green",
                }),
              ],
            },
          },
        ],
        switches: [
          { label: "Your rule", on: true },
          {
            label: "The dropped brochures",
            on: false,
            scene: {
              put: [
                repository("brochures", {
                  at: [2, 2],
                  block: "sheets",
                  label: "Brochures",
                  note: "back in",
                  tone: "red",
                }),
                contextWindow("input", {
                  at: [2, 1],
                  label: "Context",
                  level: 0.34,
                }),
                link("fills", "brochures", "input", {
                  highlight: true,
                  label: "are in",
                }),
              ],
            },
          },
          {
            label: "The rejected days",
            on: false,
            scene: {
              put: [
                instructions("dates", {
                  at: [3, 2],
                  label: "Rejected days",
                  note: "in the brief",
                  tone: "green",
                }),
                link("lost", "dates", "input", { label: "is in" }),
              ],
            },
          },
        ],
        task: "Change the content of the brief. Find the content that gives the model all that this question needs, and no more.",
      },
      predict: {
        answer:
          "The model can propose one of those days. The call does not hold them, and the model sees only the call.",
        options: [
          "The model avoids those days",
          "The model proposes one of those days",
          "The model reads the old chat",
        ],
        question:
          "On Tuesday you rejected some days. Your short brief does not hold them. You ask the model for a day. What can happen?",
        right: 1,
      },
      scene: scene(
        human("you", { at: [0, 1], note: "chooses" }),
        app("app", { at: [1, 1], label: "Chat app" }),
        repository("history", {
          at: [1, 0],
          block: "ledger",
          label: "History",
        }),
        contextWindow("input", { at: [2, 1], label: "Context", level: 0.03 }),
        model("model", { at: [3, 1], note: "wrong day", tone: "red" }),
        instructions("rule", {
          at: [2, 0],
          label: "Your rule",
          note: "by train",
        }),
        repository("brochures", {
          at: [2, 2],
          block: "sheets",
          label: "Brochures",
          note: "omitted",
          tone: "neutral",
        }),
        instructions("dates", {
          at: [3, 2],
          highlight: true,
          label: "Rejected days",
          note: "omitted",
          tone: "red",
        }),
        link("ask", "you", "app", { label: "ask" }),
        link("save", "app", "history", { dashed: true, label: "save" }),
        link("call", "app", "input", { label: "call" }),
        link("holds", "rule", "input", { label: "is in" }),
        link("fills", "brochures", "input", { dashed: true, label: "not in" }),
        link("lost", "dates", "input", {
          dashed: true,
          highlight: true,
          label: "not in",
        }),
        link("read", "input", "model", { label: "reads" }),
        link("write", "model", "input", { label: "writes" })
      ),
    },
    {
      body: [
        "A larger window does not give a better answer. Answers become less reliable as the context grows, long before the window is full.",
        "Text that looks like the answer does harm. Send what the call needs and omit the rest.",
        "The model cannot use what you omit. To choose the context is the real work.",
      ],
      callout:
        "Next: each call still reads the same start again. See what that costs, and how to pay less for it.",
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
        contextWindow("input", { at: [2, 1], label: "Context", level: 0.03 }),
        model("model", { at: [3, 1] }),
        instructions("rule", {
          at: [2, 0],
          label: "Your rule",
          note: "by train",
        }),
        repository("brochures", {
          at: [2, 2],
          block: "sheets",
          label: "Brochures",
          note: "omitted",
          tone: "neutral",
        }),
        instructions("dates", {
          at: [3, 2],
          label: "Rejected days",
          note: "omitted",
          tone: "neutral",
        }),
        link("ask", "you", "app", { label: "ask" }),
        link("save", "app", "history", { dashed: true, label: "save" }),
        link("call", "app", "input", { label: "call" }),
        link("holds", "rule", "input", { label: "is in" }),
        link("fills", "brochures", "input", { dashed: true, label: "not in" }),
        link("lost", "dates", "input", { dashed: true, label: "not in" }),
        link("read", "input", "model", { label: "reads" }),
        link("write", "model", "input", { label: "writes" })
      ),
    },
  ],
  subtitle: "Why answers become worse long before the window is full",
  title: "The window is an attention budget",
  volatility: "evergreen",
});
