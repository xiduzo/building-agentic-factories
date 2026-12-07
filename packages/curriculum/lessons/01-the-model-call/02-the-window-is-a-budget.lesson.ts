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
import { fact } from "../../src/facts.ts";

export default defineLesson({
  difficulty: "beginner",
  id: "the-window-is-a-budget",
  minutes: 8,
  module: "01-the-model-call",
  recall: [
    {
      answer:
        "Attention is a smaller budget than the window, and each part of the context uses some of it. Six documents leave less for the request.",
      options: [
        "The model stops reading before the end of the text",
        "The documents are in a form that the model reads badly",
        "The request now competes with much more text",
      ],
      question:
        "You add six long background documents to a request, to be safe. The window still has room. The answer becomes worse. What is the most likely cause?",
      right: 2,
      wrong: [
        {
          at: 0,
          why: "The model reads the full context. It does not stop early, but it gives each part less weight.",
        },
        {
          at: 1,
          why: "The form of a text can do harm, but nothing here points to it. The quantity of extra text is the more likely cause.",
        },
      ],
    },
    {
      answer:
        "A page that looks like the answer takes the attention of the model from the correct part.",
      options: [
        "A page on a different subject than the question",
        "A page that looks like the answer but is not it",
        "A page that repeats what the context already says",
      ],
      question:
        "You add one page of extra text to a context. Which page does the most harm to the answer?",
      right: 1,
      wrong: [
        {
          at: 0,
          why: "A page on a different subject uses some attention, but it competes less with the correct part than a look-alike.",
        },
        {
          at: 2,
          why: "Text that repeats the context adds length, but it does not point the model to a wrong answer.",
        },
      ],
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
        model("model", { at: [3, 1], block: "core" }),
        instructions("rule", {
          at: [2, 0],
          highlight: true,
          label: "Your rule",
          note: "by train",
        }),
        link("ask", "you", "app", { label: "ask" }),
        link("again", "history", "app", { label: "sent again" }),
        link("call", "app", "input", { label: "call" }),
        link("holds", "rule", "input", { label: "is in" }),
        link("read", "input", "model", { label: "reads" }),
        link("write", "model", "input", { label: "writes" }),
        link("return", "input", "app", { label: "reply" }),
        link("save", "app", "history", { label: "save" })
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
          "The rule is in the context, but the model can give it too little weight between the brochures.",
        options: [
          "A place that you can reach by train, as before",
          "A place that you can reach only by car",
          "A warning that the chat is too long",
        ],
        question:
          "You paste three long brochures into the chat. Your rule stays in the context, and the window is only a third full. You ask which place to book. What can you get?",
        right: 1,
        scene: {
          put: [
            contextWindow("input", {
              at: [2, 1],
              label: "Context",
              level: 0.34,
            }),
            repository("brochures", {
              at: [2, 2],
              block: "sheets",
              highlight: true,
              label: "Brochures",
              note: "three, long",
            }),
            link("fills", "brochures", "input", { label: "are in" }),
          ],
        },
        wrong: [
          {
            at: 0,
            why: "The rule is still in the context, but that is not sufficient. Much new text now competes with it.",
          },
          {
            at: 2,
            why: "No warning shows while the window has room. The answers become worse with no sign.",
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
        contextWindow("input", { at: [2, 1], label: "Context", level: 0.34 }),
        model("model", {
          at: [3, 1],
          block: "core",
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
        link("again", "history", "app", { label: "sent again" }),
        link("call", "app", "input", { label: "call" }),
        link("holds", "rule", "input", { label: "is in" }),
        link("fills", "brochures", "input", { label: "are in" }),
        link("read", "input", "model", { label: "reads" }),
        link("write", "model", "input", { label: "writes" }),
        link("return", "input", "app", { label: "reply" }),
        link("save", "app", "history", { label: "save" }),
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
        `${fact("m01.context-length-tests")} show the same result: the task stays the same, the context grows, and the answers become less reliable. The budget is a picture of that result. It is not one known mechanism.`,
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
          "In tests, many models give the most weight to the start and the end of a long context, and the least to the middle.",
        options: [
          "The two at the start",
          "The two in the middle",
          "The two at the end",
        ],
        question:
          "You paste four long reports into one chat, one after the other. Then you ask for the main point of each report. The answer omits two reports. Which two does it omit most often?",
        right: 1,
        wrong: [
          {
            at: 0,
            why: "The start of a long context frequently gets much weight. A model does not lose the first text first.",
          },
          {
            at: 2,
            why: "The end of a long context frequently gets much weight, because it is nearest to the reply.",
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
          level: 0.34,
          note: "room left",
        }),
        model("model", { at: [3, 1], block: "core", note: "weighs it all" }),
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
        link("again", "history", "app", { label: "sent again" }),
        link("call", "app", "input", { label: "call" }),
        link("holds", "rule", "input", { label: "is in" }),
        link("fills", "brochures", "input", { label: "are in" }),
        link("read", "input", "model", { highlight: true, label: "reads" }),
        link("write", "model", "input", { label: "writes" }),
        link("return", "input", "app", { label: "reply" }),
        link("save", "app", "history", { label: "save" })
      ),
    },
    {
      body: [
        {
          at: "brochures",
          text: "Each brochure tells about trains, roads and parking. That text has the same subject as your rule, but it does not answer your question. The name for such text is a distractor.",
        },
        "The same tests measured how the answers change when a context holds distractors.",
        "The tests do not give one cause. Length alone does harm. Look-alike text does more harm at the same length.",
      ],
      callout:
        "Text that looks like the answer, but is not the answer, takes attention from the correct part.",
      chapter: "insight",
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
                model("model", {
                  at: [3, 1],
                  block: "core",
                  note: "by train",
                  tone: "green",
                }),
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
                  block: "core",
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
                model("model", {
                  at: [3, 1],
                  block: "core",
                  note: "by car",
                  tone: "red",
                }),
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
        model("model", { at: [3, 1], block: "core" }),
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
        link("again", "history", "app", { label: "sent again" }),
        link("call", "app", "input", { label: "call" }),
        link("holds", "rule", "input", { label: "is in" }),
        link("fills", "brochures", "input", {
          highlight: true,
          label: "are in",
        }),
        link("read", "input", "model", { label: "reads" }),
        link("write", "model", "input", { label: "writes" }),
        link("return", "input", "app", { label: "reply" }),
        link("save", "app", "history", { label: "save" })
      ),
    },
    {
      body: [
        {
          at: "input",
          text: "Thus, send less. Start a new chat with a short brief: your rule, a short list of the places, and the question.",
        },
        {
          at: "list",
          text: "The model still needs to know the places. Do not paste the brochures again. Take from each brochure only what the question needs: the name of the place and how to get there.",
        },
        {
          at: "history",
          text: "The app still has the old chat, but the old chat is not in this call.",
        },
      ],
      callout:
        "For each part of the context, ask: does this call need it? Keep that part and remove the rest.",
      chapter: "technique",
      id: "send-less",
      label: "Send less, and send what matters",
      predict: {
        answer:
          "With less text in the context, your rule competes with less. The model then gives the rule more weight.",
        options: [
          "Write the rule again at the end of the chat",
          "Send only what the question needs",
          "Add more detail on how to reach each place",
          "Use a model with a larger window",
        ],
        partly: [
          {
            at: 0,
            why: "The end of a context gets much weight, so this frequently works for one rule. But the brochures still compete with each other part of the context.",
          },
        ],
        question:
          "Your rule is in the context and the window has room, but the answer ignores the rule. What do you change?",
        right: 1,
        wrong: [
          {
            at: 2,
            why: "More detail on travel is more text that looks like your rule. It competes with the rule.",
          },
          {
            at: 3,
            why: "The window already had room. The limit here is attention, and a larger window does not add attention.",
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
          note: "old chat",
        }),
        contextWindow("input", {
          at: [2, 1],
          highlight: true,
          label: "Context",
          level: 0.06,
          tone: "green",
        }),
        model("model", { at: [3, 1], block: "core" }),
        instructions("rule", {
          at: [2, 0],
          label: "Your rule",
          note: "by train",
        }),
        instructions("list", {
          at: [2, 2],
          block: "checklist",
          highlight: true,
          label: "Short list",
          note: "a line for each place",
          tone: "green",
        }),
        repository("brochures", {
          at: [2, 3],
          block: "sheets",
          label: "Brochures",
          note: "the rest stays out",
          tone: "neutral",
        }),
        link("pick", "brochures", "list", { label: "you pick" }),
        link("ask", "you", "app", { label: "ask" }),
        link("again", "history", "app", { label: "sent again" }),
        link("call", "app", "input", { highlight: true, label: "call" }),
        link("holds", "rule", "input", { label: "is in" }),
        link("listed", "list", "input", { label: "is in" }),
        link("read", "input", "model", { label: "reads" }),
        link("write", "model", "input", { label: "writes" }),
        link("return", "input", "app", { label: "reply" }),
        link("save", "app", "history", { label: "save" }),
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
          note: "old chat",
        }),
        contextWindow("input", { at: [2, 1], label: "Context", level: 0.06 }),
        model("model", {
          at: [3, 1],
          block: "core",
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
        instructions("list", {
          at: [2, 2],
          block: "checklist",
          label: "Short list",
          note: "a line for each place",
        }),
        repository("brochures", {
          at: [2, 3],
          block: "sheets",
          label: "Brochures",
          note: "the rest stays out",
          tone: "neutral",
        }),
        link("pick", "brochures", "list", { label: "you pick" }),
        link("ask", "you", "app", { label: "ask" }),
        link("again", "history", "app", { label: "sent again" }),
        link("call", "app", "input", { label: "call" }),
        link("holds", "rule", "input", { highlight: true, label: "is in" }),
        link("listed", "list", "input", { label: "is in" }),
        link("read", "input", "model", { label: "reads" }),
        link("write", "model", "input", { label: "writes" }),
        link("return", "input", "app", { label: "reply" }),
        link("save", "app", "history", { label: "save" }),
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
          at: "list",
          text: "But now someone must choose the content of the call. Your short list has the name of each place and how to get there. You did not copy the prices.",
        },
        "This is the first lesson again: the model did not see what is not in the call. It cannot compare prices, so it can pick the place that costs the most. Too little text fails as surely as too much.",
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
            "The call needs your rule and a short list with the prices. The full brochures are not in the call, because they only compete with your rule.",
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
                model("model", {
                  at: [3, 1],
                  block: "core",
                  note: "no rule",
                  tone: "red",
                }),
              ],
            },
          },
          {
            on: [1],
            reading: "can miss your rule again",
            scene: {
              put: [
                model("model", {
                  at: [3, 1],
                  block: "core",
                  note: "by car",
                  tone: "red",
                }),
              ],
            },
          },
          { off: [2], reading: "can pick a place that costs too much" },
          {
            off: [1],
            on: [0, 2],
            reading: "has all that this question needs",
            scene: {
              put: [
                model("model", {
                  at: [3, 1],
                  block: "core",
                  note: "right place",
                  tone: "green",
                }),
              ],
            },
          },
        ],
        switches: [
          { label: "Your rule", on: true },
          {
            label: "The full brochures",
            on: false,
            scene: {
              put: [
                instructions("list", {
                  at: [2, 2],
                  block: "checklist",
                  label: "Short list",
                  note: "and the full brochures",
                  tone: "red",
                }),
                repository("brochures", {
                  at: [2, 3],
                  block: "sheets",
                  label: "Brochures",
                  note: "all go in",
                  tone: "red",
                }),
                contextWindow("input", {
                  at: [2, 1],
                  label: "Context",
                  level: 0.34,
                }),
                link("pick", "brochures", "list", {
                  highlight: true,
                  label: "all of it",
                }),
              ],
            },
          },
          {
            label: "The prices",
            on: false,
            scene: {
              put: [
                instructions("list", {
                  at: [2, 2],
                  block: "checklist",
                  label: "Short list",
                  note: "with the prices",
                  tone: "green",
                }),
              ],
            },
          },
        ],
        task: "Change the content of the brief. Find the content that gives the model all that this question needs, and no more.",
      },
      predict: {
        answer:
          "The short list has no prices, and the model sees only the context of the call. Thus it can pick the place that costs the most.",
        options: [
          "The model reads the prices in the brochures",
          "The model picks the most expensive place",
          "The model asks you what each place costs",
        ],
        question:
          "Your short list has the name of each place and how to get there. It has no prices. You ask which place to book. What can happen?",
        right: 1,
        wrong: [
          {
            at: 0,
            why: "You have the brochures, but they are not in this call. The model cannot read them.",
          },
          {
            at: 2,
            why: "The model does not know that the price is important to you, so it has no reason to ask.",
          },
        ],
      },
      scene: scene(
        human("you", { at: [0, 1], note: "chooses" }),
        app("app", { at: [1, 1], label: "Chat app" }),
        repository("history", {
          at: [1, 0],
          block: "ledger",
          label: "History",
          note: "old chat",
        }),
        contextWindow("input", { at: [2, 1], label: "Context", level: 0.06 }),
        model("model", {
          at: [3, 1],
          block: "core",
          note: "costs too much",
          tone: "red",
        }),
        instructions("rule", {
          at: [2, 0],
          label: "Your rule",
          note: "by train",
        }),
        instructions("list", {
          at: [2, 2],
          block: "checklist",
          highlight: true,
          label: "Short list",
          note: "no prices",
          tone: "red",
        }),
        repository("brochures", {
          at: [2, 3],
          block: "sheets",
          label: "Brochures",
          note: "the rest stays out",
          tone: "neutral",
        }),
        link("pick", "brochures", "list", { label: "you pick" }),
        link("ask", "you", "app", { label: "ask" }),
        link("again", "history", "app", { label: "sent again" }),
        link("call", "app", "input", { label: "call" }),
        link("holds", "rule", "input", { label: "is in" }),
        link("listed", "list", "input", { label: "is in" }),
        link("read", "input", "model", { label: "reads" }),
        link("write", "model", "input", { label: "writes" }),
        link("return", "input", "app", { label: "reply" }),
        link("save", "app", "history", { label: "save" })
      ),
    },
    {
      body: [
        "A larger window does not give a better answer. Answers become less reliable as the context grows, long before the window is full.",
        "Text that looks like the answer does harm. Send the part that the call needs and omit the rest.",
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
          note: "old chat",
        }),
        contextWindow("input", { at: [2, 1], label: "Context", level: 0.06 }),
        model("model", { at: [3, 1], block: "core" }),
        instructions("rule", {
          at: [2, 0],
          label: "Your rule",
          note: "by train",
        }),
        instructions("list", {
          at: [2, 2],
          block: "checklist",
          label: "Short list",
          note: "with the prices",
        }),
        repository("brochures", {
          at: [2, 3],
          block: "sheets",
          label: "Brochures",
          note: "the rest stays out",
          tone: "neutral",
        }),
        link("pick", "brochures", "list", { label: "you pick" }),
        link("ask", "you", "app", { label: "ask" }),
        link("again", "history", "app", { label: "sent again" }),
        link("call", "app", "input", { label: "call" }),
        link("holds", "rule", "input", { label: "is in" }),
        link("listed", "list", "input", { label: "is in" }),
        link("read", "input", "model", { label: "reads" }),
        link("write", "model", "input", { label: "writes" }),
        link("return", "input", "app", { label: "reply" }),
        link("save", "app", "history", { label: "save" })
      ),
    },
  ],
  subtitle: "Why answers become worse long before the window is full",
  title: "The window is an attention budget",
  volatility: "evergreen",
});
