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
  id: "the-same-prefix",
  minutes: 8,
  module: "01-the-model-call",
  recall: [
    {
      answer:
        "The match starts at the first word. A change at the top makes all the text after it new, so no request matches.",
      options: [
        "A change at the top makes all later text new",
        "The cache expires before the next request comes",
        "A cache can hold instructions, but not a time",
      ],
      question:
        "A team puts the current time in the first line of each request. The long instructions come after it. The cache saves the team no money. Why?",
      right: 0,
      wrong: [
        {
          at: 1,
          why: "A cache does expire when nobody asks for some time. But here no request matches, soon or late, because the first line changes.",
        },
        {
          at: 2,
          why: "A cache does not look at the kind of text. It holds any start that is exactly the same on the next request.",
        },
      ],
    },
    {
      answer:
        "Cached text still fills the window, and the model still gives attention to it.",
      options: [
        "The price of the call that fills the cache",
        "The time that you wait for the reply to start",
        "The room that the start uses in the window",
      ],
      question:
        "The cache makes the shared start of your calls cheap. What does the cache not change?",
      right: 2,
      wrong: [
        {
          at: 0,
          why: "The cache changes this price. Some providers charge more for the call that fills the cache.",
        },
        {
          at: 1,
          why: "The cache changes the wait. A reply starts sooner when the start of the call matches.",
        },
      ],
    },
  ],
  reviewedAt: "2026-12-05",
  steps: [
    {
      body: [
        {
          at: "start",
          text: "Your team gets a chat app that answers questions about the staff handbook. Each call starts with the same long text: how to answer, then the full handbook.",
        },
        "After that come the chat so far and the new question. The question is one line. The start is many pages.",
      ],
      callout: "The part at the start that all calls share is the prefix.",
      chapter: "setup",
      id: "the-same-start",
      label: "Every call starts the same way",
      scene: scene(
        human("you", { at: [0, 1] }),
        app("app", { at: [1, 1], label: "Chat app" }),
        repository("history", {
          at: [1, 2],
          block: "ledger",
          label: "History",
        }),
        instructions("start", {
          at: [1, 0],
          highlight: true,
          label: "Same start",
          note: "handbook",
        }),
        contextWindow("input", { at: [2, 1], label: "Context", level: 0.3 }),
        model("model", { at: [3, 1], block: "core" }),
        link("ask", "you", "app", { label: "ask" }),
        link("again", "history", "app", { label: "sent again" }),
        link("first", "start", "app", { label: "goes first" }),
        link("call", "app", "input", { label: "call" }),
        link("read", "input", "model", { label: "reads" }),
        link("write", "model", "input", { label: "writes" }),
        link("return", "input", "app", { label: "reply" }),
        link("save", "app", "history", { label: "save" }),
        packet("message", "call", { label: "start + question" })
      ),
    },
    {
      body: [
        {
          at: "model",
          text: "A model keeps nothing between calls. Thus, for each question it reads the handbook again from the first word, and you pay for all of it as input.",
        },
        "Ten questions cause ten reads of the handbook. Almost all of the bill is for the same pages, again and again.",
        "Perhaps your team pays per seat and sees no bill for each call. Then the cost that you meet is a usage limit. The same pages use that limit too.",
      ],
      callout:
        "In a long chat, you pay mostly for text that the model read before.",
      chapter: "problem",
      id: "paid-every-time",
      label: "You pay for the handbook every time",
      scene: scene(
        human("you", { at: [0, 1] }),
        app("app", { at: [1, 1], label: "Chat app" }),
        repository("history", {
          at: [1, 2],
          block: "ledger",
          label: "History",
        }),
        instructions("start", {
          at: [1, 0],
          label: "Same start",
          note: "handbook",
        }),
        contextWindow("input", { at: [2, 1], label: "Context", level: 0.34 }),
        model("model", { at: [3, 1], block: "core", note: "reads it all" }),
        link("ask", "you", "app", { label: "ask" }),
        link("again", "history", "app", { label: "sent again" }),
        link("first", "start", "app", { label: "goes first" }),
        link("call", "app", "input", { label: "call" }),
        link("read", "input", "model", { highlight: true, label: "reads" }),
        link("write", "model", "input", { label: "writes" }),
        link("return", "input", "app", { label: "reply" }),
        link("save", "app", "history", { label: "save" }),
        packet("price", "read", { label: "full price", tone: "red" })
      ),
    },
    {
      body: [
        {
          at: "cache",
          text: "The provider of the model can keep the work that it did on the start of a call. This store is a cache.",
        },
        "When the next call starts with exactly the same text, the provider uses that work again and does new work only on the new text. The model gets the same text as before, so the cache does not change its answer.",
        "The first call fills the cache. Some providers charge more for that call, and more again for a cache that lasts longer.",
      ],
      callout:
        "A cache keeps the work on a start that repeats. Then the next call does not do that work again.",
      chapter: "technique",
      id: "keep-the-work",
      label: "Keep the work on the start",
      predict: {
        answer:
          "The provider keeps the result of its work on the start. It uses that result again when the next call starts with exactly the same text.",
        options: [
          "The model remembers the handbook after the first call",
          "The provider keeps its work on the same start",
          "The app sends the handbook in the first call only",
          "The app sends only the pages that a question needs",
        ],
        partly: [
          {
            at: 3,
            why: "This lowers the cost, and the last lesson used it. But someone must choose the pages, and a wrong choice changes the answer.",
          },
        ],
        question:
          "Each call starts with the same long text, and you pay for it each time. What lowers that cost and does not change the answers?",
        right: 1,
        wrong: [
          {
            at: 0,
            why: "A model keeps nothing between calls. It cannot remember the handbook.",
          },
          {
            at: 2,
            why: "A later call then has no handbook in its context, and the model sees only the context.",
          },
        ],
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        app("app", { at: [1, 1], label: "Chat app" }),
        repository("history", {
          at: [1, 2],
          block: "ledger",
          label: "History",
        }),
        instructions("start", {
          at: [1, 0],
          label: "Same start",
          note: "handbook",
        }),
        contextWindow("input", { at: [2, 1], label: "Context", level: 0.3 }),
        model("model", { at: [3, 1], block: "core" }),
        repository("cache", {
          at: [3, 0],
          highlight: true,
          label: "Cache",
          tone: "green",
        }),
        link("ask", "you", "app", { label: "ask" }),
        link("again", "history", "app", { label: "sent again" }),
        link("first", "start", "app", { label: "goes first" }),
        link("call", "app", "input", { label: "call" }),
        link("read", "input", "model", { label: "reads" }),
        link("write", "model", "input", { label: "writes" }),
        link("return", "input", "app", { label: "reply" }),
        link("save", "app", "history", { label: "save" }),
        link("keep", "model", "cache", { highlight: true, label: "keeps" })
      ),
    },
    {
      body: [
        {
          at: "cache",
          text: `Ask the second question. The call starts with the same start, so it matches the cache. The provider bills that part at ${fact("m01.cached-read-price")}.`,
        },
        {
          at: "model",
          text: "You pay the full price only for the text after the start: the chat so far and the new question. The reply frequently starts sooner too.",
        },
        "The cache does not last. If nobody asks for some time, the cache expires and the next call fills it again.",
      ],
      callout:
        "The cache makes the start cheap. The start still fills the window and still uses attention.",
      chapter: "solution",
      id: "the-second-call",
      label: "The second call is cheap",
      lever: {
        goal: {
          found:
            "The cache expired in the pause. This call pays the full price for the start and fills the cache again. Only calls that come soon after each other keep the start cheap.",
          reading: "the full price again",
        },
        kind: "choice",
        options: [
          {
            label: "The first question",
            reading: "the full price",
            scene: {
              put: [
                model("model", {
                  at: [3, 1],
                  block: "core",
                  note: "reads it all",
                }),
                repository("cache", {
                  at: [3, 0],
                  label: "Cache",
                  note: "empty",
                }),
                link("keep", "model", "cache", {
                  highlight: true,
                  label: "keeps",
                }),
                packet("price", "keep", { label: "fills cache", tone: "red" }),
              ],
              take: ["reuse"],
            },
            spot: ["cache"],
          },
          {
            label: "A question soon after it",
            reading: "a small part of the price",
            scene: {
              put: [
                repository("cache", {
                  at: [3, 0],
                  label: "Cache",
                  note: "match",
                  tone: "green",
                }),
              ],
            },
            spot: ["cache"],
          },
          {
            label: "A question after a pause",
            reading: "the full price again",
            scene: {
              put: [
                model("model", {
                  at: [3, 1],
                  block: "core",
                  note: "reads it all",
                }),
                repository("cache", {
                  at: [3, 0],
                  highlight: true,
                  label: "Cache",
                  note: "expired",
                  tone: "red",
                }),
                link("keep", "model", "cache", {
                  highlight: true,
                  label: "keeps",
                }),
                packet("price", "keep", { label: "fills again", tone: "red" }),
              ],
              take: ["reuse"],
            },
            spot: ["cache"],
          },
        ],
        outcome: "For the start, you pay",
        prompt: "You ask",
        start: 1,
        task: "Pick each question. Find the question that loses the cheap price.",
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        app("app", { at: [1, 1], label: "Chat app" }),
        repository("history", {
          at: [1, 2],
          block: "ledger",
          label: "History",
        }),
        instructions("start", {
          at: [1, 0],
          label: "Same start",
          note: "handbook",
        }),
        contextWindow("input", { at: [2, 1], label: "Context", level: 0.31 }),
        model("model", {
          at: [3, 1],
          block: "core",
          highlight: true,
          note: "only the new",
        }),
        repository("cache", { at: [3, 0], label: "Cache", tone: "green" }),
        link("ask", "you", "app", { label: "ask" }),
        link("again", "history", "app", { label: "sent again" }),
        link("first", "start", "app", { label: "goes first" }),
        link("call", "app", "input", { label: "call" }),
        link("read", "input", "model", { label: "reads" }),
        link("reuse", "cache", "model", { highlight: true, label: "reuses" }),
        link("write", "model", "input", { label: "writes" }),
        link("return", "input", "app", { label: "reply" }),
        link("save", "app", "history", { label: "save" }),
        link("keep", "model", "cache", { label: "keeps" }),
        packet("price", "reuse", { label: "cheap", tone: "green" })
      ),
    },
    {
      body: [
        {
          at: "time",
          text: "People ask what day it is, so you put the date and time in the first line of the start. It looks harmless.",
        },
        {
          at: "cache",
          text: "The provider stores the start at set points. A call matches up to the last stored point before the first difference. Now the first line is different on each call, so nothing matches. You pay the full price for the handbook again.",
        },
      ],
      callout:
        "One thing that changes at the top makes all the text after it new.",
      chapter: "problem",
      id: "one-line-at-the-top",
      label: "One line at the top breaks the match",
      predict: {
        answer:
          "The match starts at the first word and runs only to the last stored point before the first difference. No stored point comes before the first line.",
        options: [
          "The handbook, but not the first line",
          "No part, not even the handbook",
          "The full start, with the first line",
        ],
        question:
          "You put the date and time in the first line of the start. The handbook after that line stays the same. Which part of the start still matches the cache?",
        right: 1,
        scene: {
          put: [
            instructions("time", {
              at: [2, 0],
              highlight: true,
              label: "Date and time",
            }),
            model("model", { at: [3, 1], block: "core" }),
            repository("cache", { at: [3, 0], label: "Cache" }),
            link("top", "time", "start", {
              highlight: true,
              label: "at the top",
            }),
          ],
          take: ["reuse"],
        },
        wrong: [
          {
            at: 0,
            why: "The match cannot skip a line and continue after it. It stops at the first difference.",
          },
          {
            at: 2,
            why: "The first line is different on each call, so that line cannot match the stored text.",
          },
        ],
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        app("app", { at: [1, 1], label: "Chat app" }),
        repository("history", {
          at: [1, 2],
          block: "ledger",
          label: "History",
        }),
        instructions("start", {
          at: [1, 0],
          label: "Start",
          note: "new each call",
          tone: "red",
        }),
        instructions("time", {
          at: [2, 0],
          highlight: true,
          label: "Date and time",
          tone: "red",
        }),
        contextWindow("input", { at: [2, 1], label: "Context", level: 0.35 }),
        model("model", { at: [3, 1], block: "core", note: "reads it all" }),
        repository("cache", { at: [3, 0], label: "Cache", note: "no match" }),
        link("ask", "you", "app", { label: "ask" }),
        link("again", "history", "app", { label: "sent again" }),
        link("top", "time", "start", { highlight: true, label: "at the top" }),
        link("first", "start", "app", { label: "goes first" }),
        link("call", "app", "input", { label: "call" }),
        link("read", "input", "model", { highlight: true, label: "reads" }),
        link("write", "model", "input", { label: "writes" }),
        link("return", "input", "app", { label: "reply" }),
        link("save", "app", "history", { label: "save" }),
        link("keep", "model", "cache", { dashed: true, label: "not used" }),
        packet("price", "read", { label: "full price", tone: "red" })
      ),
    },
    {
      body: [
        {
          at: "time",
          text: "Thus, put the parts of the call in order of how often each part changes. Text that never changes goes first. Text that changes on each call goes last, with the newest message.",
        },
        "And only add at the end. Do not edit or reorder text that is already there. Then each call starts with the full call before it, and it matches.",
      ],
      callout: "Keep the start the same. Add new things only at the end.",
      chapter: "technique",
      id: "stable-first",
      label: "Stable first, changing last",
      predict: {
        answer:
          "At the end of the call, all the text before the date and time is the same as last time. All of it matches.",
        options: [
          "On the last line of the start, after the handbook",
          "In a separate call before each question",
          "At the end of the call, with the new question",
        ],
        partly: [
          {
            at: 0,
            why: "The handbook then matches. But the chat so far comes after that line, so you pay the full price for the chat on each call.",
          },
        ],
        question:
          "The date and time must be in the call, but at the top they break the match. Where can they go?",
        right: 2,
        wrong: [
          {
            at: 1,
            why: "The model keeps nothing between calls. A date in a separate call is not in the context of the call that answers.",
          },
        ],
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        app("app", { at: [1, 1], label: "Chat app" }),
        repository("history", {
          at: [1, 2],
          block: "ledger",
          label: "History",
        }),
        instructions("start", {
          at: [1, 0],
          label: "Same start",
          note: "handbook",
        }),
        instructions("time", {
          at: [2, 0],
          highlight: true,
          label: "Date and time",
          tone: "green",
        }),
        contextWindow("input", { at: [2, 1], label: "Context", level: 0.35 }),
        model("model", { at: [3, 1], block: "core", note: "only the new" }),
        repository("cache", {
          note: "match",
          at: [3, 0],
          label: "Cache",
          tone: "green",
        }),
        link("ask", "you", "app", { label: "ask" }),
        link("again", "history", "app", { label: "sent again" }),
        link("first", "start", "app", { label: "goes first" }),
        link("last", "time", "app", { highlight: true, label: "goes last" }),
        link("call", "app", "input", { label: "call" }),
        link("read", "input", "model", { label: "reads" }),
        link("reuse", "cache", "model", { highlight: true, label: "reuses" }),
        link("write", "model", "input", { label: "writes" }),
        link("return", "input", "app", { label: "reply" }),
        link("save", "app", "history", { label: "save" }),
        link("keep", "model", "cache", { label: "keeps" }),
        packet("price", "reuse", { label: "cheap", tone: "green" })
      ),
    },
    {
      body: [
        {
          at: "start",
          text: "But now the cache affects how you work. Change one sentence in the handbook, and you pay the full price for the next call.",
        },
        {
          at: "app",
          text: "The last lesson said: omit what a call does not need. But when you remove old messages, the text before the newest messages changes. That breaks the match too.",
        },
        "Thus a more focused context and a cheaper context work against each other. Each clean-up costs one call at full price. A change to the settings of a call or to its list of tools can also break the match. Later lessons show both.",
      ],
      callout:
        "A change to earlier text loses the cache from that point on. Change earlier text seldom, and only for a reason.",
      chapter: "trade-off",
      id: "the-cache-has-a-say",
      label: "The cache affects your design",
      lever: {
        goal: {
          found:
            "A new message at the end changes no earlier text. Each other change alters earlier text, and the match stops there.",
          reading: "the match holds",
        },
        kind: "choice",
        options: [
          {
            label: "Edit the handbook",
            reading: "the match breaks",
            scene: {
              put: [
                app("app", { at: [1, 1], label: "Chat app" }),
                instructions("start", {
                  at: [1, 0],
                  highlight: true,
                  label: "Same start",
                  note: "edited",
                  tone: "red",
                }),
                contextWindow("input", {
                  at: [2, 1],
                  label: "Context",
                  level: 0.31,
                  note: "changed",
                  tone: "amber",
                }),
              ],
            },
            spot: ["start"],
          },
          {
            label: "Remove old messages",
            reading: "the match breaks",
            scene: {
              put: [
                contextWindow("input", {
                  at: [2, 1],
                  highlight: true,
                  label: "Context",
                  level: 0.2,
                  note: "changed",
                  tone: "red",
                }),
              ],
            },
            spot: ["input"],
          },
          {
            label: "Add a new question",
            reading: "the match holds",
            scene: {
              put: [
                app("app", { at: [1, 1], label: "Chat app" }),
                contextWindow("input", {
                  at: [2, 1],
                  label: "Context",
                  level: 0.33,
                  note: "new at the end",
                  tone: "green",
                }),
                repository("cache", {
                  at: [3, 0],
                  label: "Cache",
                  note: "match",
                  tone: "green",
                }),
                model("model", {
                  at: [3, 1],
                  block: "core",
                  note: "only the new",
                }),
                link("keep", "model", "cache", { label: "keeps" }),
                link("reuse", "cache", "model", {
                  highlight: true,
                  label: "reuses",
                }),
                packet("price", "reuse", { label: "cheap", tone: "green" }),
              ],
            },
            spot: ["you"],
          },
        ],
        outcome: "On the next call",
        prompt: "You make this change",
        task: "Pick each change. Find the change that keeps the cache.",
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        app("app", {
          at: [1, 1],
          highlight: true,
          label: "Chat app",
          note: "removed text",
        }),
        repository("history", {
          at: [1, 2],
          block: "ledger",
          label: "History",
        }),
        instructions("start", {
          at: [1, 0],
          label: "Same start",
          note: "handbook",
        }),
        instructions("time", { at: [2, 0], label: "Date and time" }),
        contextWindow("input", {
          at: [2, 1],
          label: "Context",
          level: 0.31,
          note: "changed",
          tone: "amber",
        }),
        model("model", { at: [3, 1], block: "core", note: "reads it all" }),
        repository("cache", { at: [3, 0], label: "Cache", note: "no match" }),
        link("ask", "you", "app", { label: "ask" }),
        link("again", "history", "app", { label: "sent again" }),
        link("first", "start", "app", { label: "goes first" }),
        link("last", "time", "app", { label: "goes last" }),
        link("call", "app", "input", { label: "call" }),
        link("read", "input", "model", { highlight: true, label: "reads" }),
        link("write", "model", "input", { label: "writes" }),
        link("return", "input", "app", { label: "reply" }),
        link("save", "app", "history", { label: "save" }),
        link("keep", "model", "cache", { dashed: true, label: "not used" }),
        packet("price", "read", { label: "full price", tone: "red" })
      ),
    },
    {
      body: [
        {
          at: "start",
          text: "Your start is old. It holds lines that helped older models: think step by step, check your work again, be very thorough. Another line says: be brief.",
        },
        {
          at: "model",
          text: `Many newer models choose by themselves when to think. ${fact("m01.prompt-ritual-advice")} says that such lines can make its newer models use more tokens. Two rules that contradict each other can also confuse a newer model.`,
        },
        "Thus remove the old lines. The edit breaks the cache one time, as the last step showed. A line that costs tokens and quality on every call is a good reason for that edit.",
      ],
      callout:
        "Read the start of a call as you read old code. A line that helped an older model can cost tokens and quality now.",
      chapter: "insight",
      id: "old-lines-in-the-start",
      label: "Old lines in the start",
      predict: {
        answer:
          "A newer model chooses when to think. A line that asks for more thinking makes it write more, and rules that contradict each other can confuse it.",
        options: [
          "They make each answer more careful and more brief",
          "They cost tokens on each call, and can cost quality",
          "They cost almost nothing, because the cache holds them",
        ],
        question:
          "The start holds old lines: think step by step, check your work again, be very thorough. It also says: be brief. A newer model now answers. What do these lines do?",
        right: 1,
        wrong: [
          {
            at: 0,
            why: "The lines helped older models. A newer model already thinks when a task needs it, and careful and brief contradict each other.",
          },
          {
            at: 2,
            why: "The cache lowers only the price to read the lines. The extra text that the model writes is output at full price.",
          },
        ],
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        app("app", { at: [1, 1], label: "Chat app" }),
        repository("history", {
          at: [1, 2],
          block: "ledger",
          label: "History",
        }),
        instructions("start", {
          at: [1, 0],
          highlight: true,
          label: "Same start",
          note: "old lines",
          tone: "amber",
        }),
        instructions("time", { at: [2, 0], label: "Date and time" }),
        contextWindow("input", { at: [2, 1], label: "Context", level: 0.31 }),
        model("model", { at: [3, 1], block: "core", note: "thinks too long" }),
        repository("cache", { at: [3, 0], label: "Cache", note: "no match" }),
        link("ask", "you", "app", { label: "ask" }),
        link("again", "history", "app", { label: "sent again" }),
        link("first", "start", "app", { highlight: true, label: "goes first" }),
        link("last", "time", "app", { label: "goes last" }),
        link("call", "app", "input", { label: "call" }),
        link("read", "input", "model", { label: "reads" }),
        link("write", "model", "input", { label: "writes" }),
        link("return", "input", "app", { label: "reply" }),
        link("save", "app", "history", { label: "save" }),
        link("keep", "model", "cache", { dashed: true, label: "not used" }),
        packet("price", "read", { label: "full price", tone: "red" })
      ),
    },
    {
      body: [
        "Each call reads its start again. A cache keeps the work on a start that is exactly the same, and the provider bills it at a fraction of the price.",
        "The match starts at the top and runs to the last stored point before the first difference. Put stable text first and add only at the end.",
        "A cached start is cheaper. It is not shorter: it still fills the window.",
      ],
      callout:
        "Next: three settings on a call. Which model answers, how much effort it uses, and what shape its reply has.",
      chapter: "recap",
      id: "recap",
      label: "What to keep",
      scene: scene(
        human("you", { at: [0, 1] }),
        app("app", { at: [1, 1], label: "Chat app" }),
        repository("history", {
          at: [1, 2],
          block: "ledger",
          label: "History",
        }),
        instructions("start", {
          at: [1, 0],
          label: "Same start",
          note: "handbook",
        }),
        instructions("time", { at: [2, 0], label: "Date and time" }),
        contextWindow("input", { at: [2, 1], label: "Context", level: 0.31 }),
        model("model", { at: [3, 1], block: "core" }),
        repository("cache", { at: [3, 0], label: "Cache" }),
        link("ask", "you", "app", { label: "ask" }),
        link("again", "history", "app", { label: "sent again" }),
        link("first", "start", "app", { label: "goes first" }),
        link("last", "time", "app", { label: "goes last" }),
        link("call", "app", "input", { label: "call" }),
        link("read", "input", "model", { label: "reads" }),
        link("write", "model", "input", { label: "writes" }),
        link("return", "input", "app", { label: "reply" }),
        link("save", "app", "history", { label: "save" }),
        link("keep", "model", "cache", { label: "keeps" })
      ),
    },
  ],
  subtitle:
    "How a cache makes a repeated start cheap, and what breaks the match",
  title: "Paying for the same prefix",
  volatility: "fast",
});
