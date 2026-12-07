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
  repository,
  tool,
} from "@factories/scene/kit";
import { defineLesson } from "../../src/define-lesson.ts";
import { fact } from "../../src/facts.ts";

export default defineLesson({
  difficulty: "beginner",
  id: "find-it-when-needed",
  minutes: 10,
  module: "03-context-engineering",
  recall: [
    {
      answer:
        "An index is a copy from one moment, so it goes stale. A search by meaning can also miss an exact name or number.",
      options: [
        "It goes stale, and it can miss an exact name",
        "It costs one more model call for each search",
        "It puts the full archive into each context",
      ],
      question:
        "An agent must answer questions from a large archive that seldom changes. What is the weak point of an index made in advance?",
      right: 0,
      wrong: [
        {
          at: 1,
          why: "More calls are the price of a search by the agent. With an index, the search happens before the model reads.",
        },
        {
          at: 2,
          why: "An index gives the context a few close passages. The full archive in each call is the fault of loading all at the start.",
        },
      ],
    },
    {
      answer:
        "Load at the start only what every task needs. The rules steer each task, and the map tells the agent where to look.",
      options: [
        "A summary of each document in the store",
        "The description of each tool that exists",
        "The pages that most questions need",
        "The rules and a short map of the store",
      ],
      question:
        "An agent works with a large store of documents and many tools. Which text is right to load at the start of each call?",
      right: 3,
      wrong: [
        {
          at: 0,
          why: "A summary for each document of a large store fills every call. The agent can find a document when a task needs it.",
        },
        {
          at: 1,
          why: "Each tool description fills every call and makes the choice harder. The model can search for a tool when it needs one.",
        },
        {
          at: 2,
          why: "A page that most questions need is still unused in the other calls. The agent can find it with one search.",
        },
      ],
    },
  ],
  reviewedAt: "2026-12-05",
  steps: [
    {
      body: [
        "Your agent answers staff questions for HR. The answers are in a policy library: hundreds of documents about leave, travel, pay and moves.",
        {
          at: "library",
          text: "A colleague asks: how many days of leave do I get for a move? One paragraph on one page holds the answer.",
        },
        "A finance team with years of contracts and invoices has the same problem. A developer with a large codebase has it too. The answer is small, and the store is large.",
      ],
      callout:
        "The work is to get the right page into the context, and not the rest of the library.",
      chapter: "setup",
      id: "one-answer-in-a-library",
      label: "One answer in a large library",
      scene: scene(
        human("you", { at: [0, 1] }),
        harness("harness", { at: [1, 1], label: "Harness" }),
        instructions("file", { at: [1, 0], label: "Instruction file" }),
        contextWindow("input", { at: [2, 1], label: "Context", level: 0.05 }),
        model("model", { at: [3, 1] }),
        repository("library", {
          at: [2, 2],
          block: "filebox",
          highlight: true,
          label: "Library",
          note: "hundreds of policies",
        }),
        link("ask", "you", "harness", { label: "ask" }),
        link("load", "file", "harness", { label: "loads" }),
        link("call", "harness", "input", { label: "call" }),
        link("read", "input", "model", { label: "reads" }),
        link("write", "model", "input", { label: "writes" }),
        link("return", "input", "harness", { label: "reply" }),
        packet("question", "ask", { label: "leave for a move?" })
      ),
    },
    {
      body: [
        {
          at: "file",
          text: "The simplest way is to load everything at the start. This is eager loading. The instruction file is eager, and that works for one short page.",
        },
        {
          at: "library",
          text: "For a library, eager fails. Hundreds of documents do not fit in the window. A part that fits hides the right paragraph among thousands of others.",
        },
        "As the window lesson showed, the work gets worse long before the window is full. The opposite of eager is lazy: load a thing only when the task needs it.",
      ],
      callout:
        "Eager is right for the few lines that every task needs. It is wrong for a library.",
      chapter: "problem",
      id: "load-it-all",
      label: "Load it all: eager",
      predict: {
        answer:
          "The window has a limit, and hundreds of documents are larger than that limit. A part that fits still hides the one right paragraph.",
        options: [
          "The library does not fit in the window",
          "Each call costs more than you can pay",
          "The answers come slowly, but stay right",
        ],
        partly: [
          {
            at: 1,
            why: "A call of that size does cost much. But the library does not fit in the window, so the call fails before the cost matters.",
          },
        ],
        question:
          "You put the full policy library, hundreds of documents, into every call. What goes wrong first?",
        right: 0,
        wrong: [
          {
            at: 2,
            why: "More text does not only slow the model. The right paragraph hides among the others, and the answers get worse.",
          },
        ],
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        harness("harness", { at: [1, 1], label: "Harness" }),
        instructions("file", { at: [1, 0], label: "Instruction file" }),
        contextWindow("input", {
          at: [2, 1],
          highlight: true,
          label: "Context",
          level: 0.98,
          note: "too full",
          tone: "red",
        }),
        model("model", { at: [3, 1], note: "misses it" }),
        repository("library", {
          at: [2, 2],
          block: "filebox",
          highlight: true,
          label: "Library",
        }),
        link("ask", "you", "harness", { label: "ask" }),
        link("load", "file", "harness", { label: "loads" }),
        link("call", "harness", "input", { label: "call" }),
        link("read", "input", "model", { label: "reads" }),
        link("write", "model", "input", { label: "writes" }),
        link("return", "input", "harness", { label: "reply" }),
        link("all", "library", "input", {
          highlight: true,
          label: "all of it",
        }),
        packet("bulk", "all", { label: "every page", tone: "red" })
      ),
    },
    {
      body: [
        {
          at: "index",
          text: "Before any question, a program cuts each document into short passages. It stores them in an index that finds passages by meaning, not only by exact words.",
        },
        {
          at: "input",
          text: "With each question, the harness finds the passages closest to the question. It puts only those few passages into the context, and then calls the model.",
        },
        "This is retrieval. Here the search happens before the model reads, and the model answers in one call. An agent can also get the index as a tool and search it when it needs to.",
      ],
      callout:
        "Retrieval: an index made in advance gives the context a few close passages, not the whole library.",
      chapter: "technique",
      id: "retrieval",
      label: "Retrieval: an index made in advance",
      scene: scene(
        human("you", { at: [0, 1] }),
        harness("harness", { at: [1, 1], label: "Harness" }),
        instructions("file", { at: [1, 0], label: "Instruction file" }),
        contextWindow("input", { at: [2, 1], label: "Context", level: 0.12 }),
        model("model", { at: [3, 1] }),
        repository("library", {
          at: [2, 2],
          block: "filebox",
          label: "Library",
        }),
        repository("index", {
          at: [3, 2],
          block: "ledger",
          highlight: true,
          label: "Index",
          note: "made in advance",
          tone: "green",
        }),
        link("ask", "you", "harness", { label: "ask" }),
        link("load", "file", "harness", { label: "loads" }),
        link("call", "harness", "input", { label: "call" }),
        link("read", "input", "model", { label: "reads" }),
        link("write", "model", "input", { label: "writes" }),
        link("return", "input", "harness", { label: "reply" }),
        link("build", "library", "index", { dashed: true, label: "builds" }),
        link("passages", "index", "input", {
          highlight: true,
          label: "passages",
        }),
        packet("few", "passages", { label: "leave policy", tone: "green" })
      ),
    },
    {
      body: [
        {
          at: "index",
          text: "An index is a copy, made at one moment. The leave policy changed on Monday, and the index is from last month. The agent finds the old rule and gives it with confidence.",
        },
        {
          at: "library",
          text: "A search by meaning can also miss exact words. Finance asks for one invoice number. Many passages are about invoices, and the passage with that number is not among the closest.",
        },
        "The program cut the passages before any question existed. A short passage loses the text around it, and a long passage blurs its meaning. The harness also chooses the passages one time, so the model gets no second look.",
      ],
      callout:
        "An index goes stale, and a search by meaning can miss an exact name or number.",
      chapter: "trade-off",
      id: "what-an-index-misses",
      label: "What an index misses",
      lever: {
        goal: {
          found:
            "The question and the passage use near words, and the policy did not change. That is the case for which an index is good.",
          reading: "a close passage: right",
        },
        kind: "choice",
        options: [
          {
            label: "Leave after a move",
            reading: "a close passage: right",
            scene: {
              put: [
                contextWindow("input", {
                  at: [2, 1],
                  label: "Context",
                  level: 0.12,
                }),
                model("model", { at: [3, 1], note: "right rule" }),
                repository("index", {
                  at: [3, 2],
                  block: "ledger",
                  highlight: true,
                  label: "Index",
                  note: "close match",
                  tone: "green",
                }),
                packet("few", "passages", {
                  label: "leave rule",
                  tone: "green",
                }),
              ],
            },
            spot: ["index"],
          },
          {
            label: "One invoice number",
            reading: "many near passages: missed",
            scene: {
              put: [
                model("model", { at: [3, 1], note: "no number" }),
                repository("index", {
                  at: [3, 2],
                  block: "ledger",
                  highlight: true,
                  label: "Index",
                  note: "near by meaning",
                  tone: "red",
                }),
                packet("few", "passages", {
                  label: "other invoices",
                  tone: "red",
                }),
              ],
            },
            spot: ["index"],
          },
          {
            label: "The rule from Monday",
            reading: "the old passage: stale",
            spot: ["index", "library"],
          },
        ],
        outcome: "The index returns",
        prompt: "The question asks for",
        task: "Pick each question. Find the question that the index handles well.",
      },
      predict: {
        answer:
          "The index holds the passage as it was last month. The model gets that passage and answers from it.",
        options: [
          "The new rule, which it reads in the library",
          "The old rule, with no sign of doubt",
          "A warning that its passage can be out of date",
          "That it does not know the current rule",
        ],
        question:
          "The leave policy changed on Monday. The index is from last month. What does the agent answer?",
        right: 1,
        wrong: [
          {
            at: 0,
            why: "With retrieval, the model does not read the library. It reads the passages from the index, and the index is a copy from last month.",
          },
          {
            at: 2,
            why: "The passage does not show its age to the model. Nothing in the context says that the policy changed.",
          },
          {
            at: 3,
            why: "The model has a passage that looks like the answer. It has no reason to doubt it.",
          },
        ],
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        harness("harness", { at: [1, 1], label: "Harness" }),
        instructions("file", { at: [1, 0], label: "Instruction file" }),
        contextWindow("input", {
          at: [2, 1],
          highlight: true,
          label: "Context",
          level: 0.12,
          tone: "red",
        }),
        model("model", { at: [3, 1], note: "old rule" }),
        repository("library", {
          at: [2, 2],
          block: "filebox",
          label: "Library",
          note: "changed Monday",
        }),
        repository("index", {
          at: [3, 2],
          block: "ledger",
          highlight: true,
          label: "Index",
          note: "last month",
          tone: "red",
        }),
        link("ask", "you", "harness", { label: "ask" }),
        link("load", "file", "harness", { label: "loads" }),
        link("call", "harness", "input", { label: "call" }),
        link("read", "input", "model", { label: "reads" }),
        link("write", "model", "input", { label: "writes" }),
        link("return", "input", "harness", { label: "reply" }),
        link("build", "library", "index", { dashed: true, label: "builds" }),
        link("passages", "index", "input", {
          highlight: true,
          label: "passages",
        }),
        packet("few", "passages", { label: "old rule", tone: "red" })
      ),
    },
    {
      body: [
        {
          at: "tools",
          text: "Or give the agent tools to search for itself: list the folders, search for words, open a file, read a part of it. The agent keeps names of files, not their text, until it needs the text.",
        },
        {
          at: "library",
          text: "Finance asks for one invoice number. The agent searches for the exact number, opens the one invoice and reads it. In a codebase it searches for a name, opens the file and reads the lines near it.",
        },
        "This is agentic search. It is lazy: each piece enters the context just in time, and the agent reads the files as they are now.",
      ],
      callout:
        "Agentic search lets the model choose what to read, one look at a time. Nothing goes stale, because it reads the store as it is now.",
      chapter: "technique",
      id: "agentic-search",
      label: "Agentic search: look when needed",
      predict: {
        answer:
          "The number is a fixed string of characters. A search for words finds that string in the files as they are now.",
        options: [
          "An index that finds passages by meaning",
          "A search of the files for that number",
          "The same index, with more passages returned",
        ],
        partly: [
          {
            at: 2,
            why: "More passages raise the odds that the right one is among them. But they fill the context, and a search by meaning still does not look for the exact number.",
          },
        ],
        question:
          "Finance asks for the invoice with one exact number. Which way finds it most surely?",
        right: 1,
        wrong: [
          {
            at: 0,
            why: "A search by meaning finds passages that are about invoices. The one with the exact number is not always among the closest.",
          },
        ],
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        harness("harness", { at: [1, 1], label: "Harness" }),
        instructions("file", { at: [1, 0], label: "Instruction file" }),
        contextWindow("input", { at: [2, 1], label: "Context", level: 0.15 }),
        model("model", { at: [3, 1], note: "picks the files" }),
        tool("tools", {
          at: [1, 2],
          highlight: true,
          label: "Search tools",
          tone: "green",
        }),
        repository("library", {
          at: [2, 2],
          block: "filebox",
          highlight: true,
          label: "Library",
        }),
        repository("index", { at: [3, 2], block: "ledger", label: "Index" }),
        link("ask", "you", "harness", { label: "ask" }),
        link("load", "file", "harness", { label: "loads" }),
        link("call", "harness", "input", { label: "call" }),
        link("read", "input", "model", { label: "reads" }),
        link("write", "model", "input", { label: "writes" }),
        link("return", "input", "harness", { label: "reply" }),
        link("run", "harness", "tools", { highlight: true, label: "runs" }),
        link("look", "tools", "library", {
          highlight: true,
          label: "searches",
        }),
        link("result", "tools", "harness", { label: "result" }),
        link("opened", "library", "input", {
          dashed: true,
          highlight: true,
          label: "what it opened",
        }),
        link("build", "library", "index", { dashed: true, label: "builds" }),
        link("passages", "index", "input", { label: "passages" }),
        packet("one", "opened", { label: "one invoice", tone: "green" }),
        flow(
          hop("ask"),
          hop("load"),
          hop("call", "call"),
          hop("read"),
          hop("write", "request"),
          hop("return", "request"),
          hop("run", "search"),
          hop("look"),
          hop("result", "file names"),
          hop("call", "again"),
          hop("read"),
          hop("write", "request"),
          hop("return", "request"),
          hop("run", "open"),
          hop("look", "opens"),
          hop("result", "one invoice"),
          hop("call", "again"),
          hop("read"),
          hop("write", "answer"),
          hop("return", "answer")
        )
      ),
    },
    {
      body: [
        {
          at: "model",
          text: "Each look is one more call to the model. A question that retrieval answers in one call can take many. The answer comes more slowly, and each call costs money.",
        },
        {
          at: "tools",
          text: "The agent can search with the wrong words. It searches for refunds, the policy says credit notes, and the search returns nothing. Or it opens many files to be safe, and fills the context.",
        },
        "Guidance helps: a short map of the store in the instruction file, and file names that say what a file holds.",
      ],
      callout:
        "Search when needed is slower than a look in an index, and it finds only what the words of the agent match.",
      chapter: "trade-off",
      id: "what-looking-costs",
      predict: {
        answer: `The agent with the index: ${fact("m03.index-search-cost")}, in one small test of that team. Its passages did not hold the code around them, so it searched again and again. Each search was one more model call.`,
        options: [
          "The agent that searched the index",
          "The agent that searched the files",
          "The two agents cost about the same",
        ],
        question:
          "One team gave two agents the same hunts for faults in code. One agent searched an index by meaning. The other agent searched the files for words. Both found the same share of faults. Which agent cost more?",
        right: 0,
        wrong: [
          {
            at: 1,
            why: "A search of the files does cost one call for each look. But in this test, the agent with the index made more searches.",
          },
          {
            at: 2,
            why: "The same share of faults did not mean the same cost. One agent made many more searches to get there.",
          },
        ],
      },
      label: "What a search costs",
      scene: scene(
        human("you", { at: [0, 1] }),
        harness("harness", { at: [1, 1], label: "Harness" }),
        instructions("file", { at: [1, 0], label: "Instruction file" }),
        contextWindow("input", { at: [2, 1], label: "Context", level: 0.35 }),
        model("model", {
          at: [3, 1],
          highlight: true,
          note: "many calls",
          tone: "red",
        }),
        tool("tools", {
          at: [1, 2],
          highlight: true,
          label: "Search tools",
          tone: "red",
        }),
        repository("library", {
          at: [2, 2],
          block: "filebox",
          label: "Library",
        }),
        repository("index", { at: [3, 2], block: "ledger", label: "Index" }),
        link("ask", "you", "harness", { label: "ask" }),
        link("load", "file", "harness", { label: "loads" }),
        link("call", "harness", "input", { highlight: true, label: "call" }),
        link("read", "input", "model", { label: "reads" }),
        link("write", "model", "input", { label: "writes" }),
        link("return", "input", "harness", { label: "reply" }),
        link("run", "harness", "tools", { label: "runs" }),
        link("look", "tools", "library", {
          highlight: true,
          label: "searches",
        }),
        link("result", "tools", "harness", { label: "result" }),
        link("opened", "library", "input", {
          dashed: true,
          label: "what it opened",
        }),
        link("build", "library", "index", { dashed: true, label: "builds" }),
        link("passages", "index", "input", { label: "passages" }),
        packet("miss", "look", { label: "refunds?", tone: "red" }),
        flow(
          hop("ask"),
          hop("load"),
          hop("call", "call"),
          hop("read"),
          hop("write", "request"),
          hop("return", "request"),
          hop("run", "search"),
          hop("look", "refunds?"),
          hop("result", "nothing"),
          hop("call", "again"),
          hop("read"),
          hop("write", "request"),
          hop("return", "request"),
          hop("run", "search again"),
          hop("look"),
          hop("result"),
          hop("call", "again"),
          hop("read"),
          hop("write", "answer"),
          hop("return", "answer")
        )
      ),
    },
    {
      body: [
        {
          at: "tools",
          text: "A colleague asks about leave for a move abroad. The agent searches, finds the leave page and stops. The page looks like the answer, so the agent answers.",
        },
        {
          at: "library",
          text: "The deciding rule is in an old memo: a move abroad gives extra days. The agent never opened it. Doctors who read scans know this trap. After the eye finds one fault, it stops the search.",
        },
        "Give the agent a list of the places to check for each kind of question. Tell it to check all of them before it answers, and to name the places that it checked.",
      ],
      callout:
        "The first likely hit wins. An agent that finds a plausible answer frequently stops the search, and the deciding fact stays unread.",
      chapter: "trade-off",
      id: "the-first-hit-wins",
      label: "The first likely hit wins",
      predict: {
        answer:
          "The page looks like the answer, and nothing tells the agent that a memo changes it. So the agent stops the search.",
        options: [
          "It opens the related pages, to be sure",
          "It searches again with different words",
          "It answers from that page and stops",
        ],
        question:
          "The agent searches for leave after a move. The first page that it opens looks like the answer. What does the agent most often do next?",
        right: 2,
        wrong: [
          {
            at: 0,
            why: "The agent has no sign that a different page matters. With no list of places to check, it seldom opens related pages.",
          },
          {
            at: 1,
            why: "A second search needs a doubt, and the agent has none. The first page fits the question.",
          },
        ],
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        harness("harness", { at: [1, 1], label: "Harness" }),
        instructions("file", { at: [1, 0], label: "Instruction file" }),
        contextWindow("input", { at: [2, 1], label: "Context", level: 0.2 }),
        model("model", { at: [3, 1], note: "answers early" }),
        tool("tools", {
          at: [1, 2],
          highlight: true,
          label: "Search tools",
          note: "stops at one",
          tone: "red",
        }),
        repository("library", {
          at: [2, 2],
          block: "filebox",
          highlight: true,
          label: "Library",
          note: "memo unread",
          tone: "red",
        }),
        repository("index", { at: [3, 2], block: "ledger", label: "Index" }),
        link("ask", "you", "harness", { label: "ask" }),
        link("load", "file", "harness", { label: "loads" }),
        link("call", "harness", "input", { label: "call" }),
        link("read", "input", "model", { label: "reads" }),
        link("write", "model", "input", { label: "writes" }),
        link("return", "input", "harness", { label: "reply" }),
        link("run", "harness", "tools", { label: "runs" }),
        link("look", "tools", "library", {
          highlight: true,
          label: "searches",
        }),
        link("result", "tools", "harness", { label: "result" }),
        link("opened", "library", "input", {
          dashed: true,
          highlight: true,
          label: "what it opened",
        }),
        link("build", "library", "index", { dashed: true, label: "builds" }),
        link("passages", "index", "input", { label: "passages" }),
        packet("first", "opened", { label: "leave page", tone: "red" }),
        flow(
          hop("ask"),
          hop("load"),
          hop("call", "call"),
          hop("read"),
          hop("write", "request"),
          hop("return", "request"),
          hop("run", "search"),
          hop("look"),
          hop("result", "leave page"),
          hop("call", "again"),
          hop("read"),
          hop("write", "answer"),
          hop("return", "answer")
        )
      ),
    },
    {
      body: [
        "As with connectors, each tool description fills every call and makes the choice harder. Tools can load lazily too: keep the descriptions out of the context until the model searches for them.",
        {
          at: "shelf",
          text: `The harness keeps the descriptions on a shelf, and the model gets one tool to search it. One model maker tested this with many tools. With every description loaded, an earlier model passed ${fact("m03.tool-search-before")} of the tasks. With search, it passed ${fact("m03.tool-search-after")}.`,
        },
        "A command-line program works the same way: the agent asks for its help text only when it needs the program.",
      ],
      callout:
        "Tool search is search when needed, for tools. Keep in the context only the few tools that every task needs.",
      chapter: "technique",
      id: "tools-load-late",
      label: "Tools can load late too",
      lever: {
        goal: {
          found:
            "Every task of this agent needs a policy. A search before each use adds a call and gives nothing, so that tool stays in the context.",
          reading: "load it at the start",
        },
        kind: "choice",
        options: [
          {
            label: "Book a meeting room",
            reading: "load it when needed",
            scene: {
              put: [
                packet("tool", "lazy", { label: "room tool", tone: "green" }),
                flow(
                  hop("ask"),
                  hop("load"),
                  hop("call", "call"),
                  hop("read"),
                  hop("write", "request"),
                  hop("return", "request"),
                  hop("find"),
                  hop("call", "room tool"),
                  hop("read"),
                  hop("write", "answer"),
                  hop("return", "answer")
                ),
              ],
            },
            spot: ["shelf"],
          },
          {
            label: "Search the library",
            reading: "load it at the start",
            scene: {
              put: [
                model("model", { at: [3, 1], note: "uses it often" }),
                tool("tools", {
                  at: [1, 2],
                  highlight: true,
                  label: "Search tools",
                  note: "always loaded",
                  tone: "green",
                }),
                link("run", "harness", "tools", {
                  highlight: true,
                  label: "runs",
                }),
                packet("tool", "run", { label: "every task", tone: "green" }),
                flow(
                  hop("ask"),
                  hop("load"),
                  hop("call", "call"),
                  hop("read"),
                  hop("write", "request"),
                  hop("return", "request"),
                  hop("run", "search"),
                  hop("look"),
                  hop("result"),
                  hop("call", "again"),
                  hop("read"),
                  hop("write", "answer"),
                  hop("return", "answer")
                ),
              ],
            },
            spot: ["tools"],
          },
          {
            label: "Share a file",
            reading: "load it when needed",
            scene: {
              put: [
                packet("tool", "lazy", { label: "share tool", tone: "green" }),
                flow(
                  hop("ask"),
                  hop("load"),
                  hop("call", "call"),
                  hop("read"),
                  hop("write", "request"),
                  hop("return", "request"),
                  hop("find"),
                  hop("call", "share tool"),
                  hop("read"),
                  hop("write", "answer"),
                  hop("return", "answer")
                ),
              ],
            },
            spot: ["shelf"],
          },
        ],
        outcome: "For this agent",
        prompt: "The tool is",
        task: "This agent answers policy questions. Pick each tool. Find the tool that must stay in the context.",
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        harness("harness", { at: [1, 1], label: "Harness" }),
        instructions("file", { at: [1, 0], label: "Instruction file" }),
        repository("shelf", {
          at: [2, 0],
          block: "filebox",
          highlight: true,
          label: "Tool shelf",
          note: "descriptions",
          tone: "green",
        }),
        contextWindow("input", { at: [2, 1], label: "Context", level: 0.15 }),
        model("model", { note: "searches", at: [3, 1] }),
        tool("tools", { at: [1, 2], label: "Search tools" }),
        repository("library", {
          at: [2, 2],
          block: "filebox",
          label: "Library",
        }),
        repository("index", { at: [3, 2], block: "ledger", label: "Index" }),
        link("ask", "you", "harness", { label: "ask" }),
        link("load", "file", "harness", { label: "loads" }),
        link("call", "harness", "input", { label: "call" }),
        link("read", "input", "model", { label: "reads" }),
        link("write", "model", "input", { label: "writes" }),
        link("return", "input", "harness", { label: "reply" }),
        link("find", "harness", "shelf", {
          highlight: true,
          label: "searches",
        }),
        link("lazy", "shelf", "input", {
          dashed: true,
          highlight: true,
          label: "on demand",
        }),
        link("run", "harness", "tools", { label: "runs" }),
        link("look", "tools", "library", { label: "searches" }),
        link("result", "tools", "harness", { label: "result" }),
        link("opened", "library", "input", {
          dashed: true,
          label: "what it opened",
        }),
        link("build", "library", "index", { dashed: true, label: "builds" }),
        link("passages", "index", "input", { label: "passages" }),
        packet("tool", "lazy", { label: "one tool", tone: "green" }),
        flow(
          hop("ask"),
          hop("load"),
          hop("call", "call"),
          hop("read"),
          hop("write", "request"),
          hop("return", "request"),
          hop("find"),
          hop("call", "one tool"),
          hop("read"),
          hop("write", "answer"),
          hop("return", "answer")
        )
      ),
    },
    {
      body: [
        {
          at: "file",
          text: "Load at the start what every task needs: the rules, and a short map of where things are. The map tells the agent where to look.",
        },
        {
          at: "index",
          text: "Use an index for a large store that changes seldom, such as the policy library. Use search when needed for what changes every day or needs exact words, such as the codebase or the invoices of this month.",
        },
        `One model maker suggests this mix for work in which the documents change little, such as ${fact("m03.hybrid-fit")}.`,
      ],
      callout:
        "Many agents mix the ways: a small eager start, an index for the large store that seldom changes, and search for the rest.",
      chapter: "solution",
      id: "mix-them",
      label: "Mix the three ways",
      lever: {
        goal: {
          found:
            "The code changes many times each day, so an index of it is soon out of date. The agent searches the files as they are now.",
          reading: "search when needed",
        },
        kind: "choice",
        options: [
          {
            label: "Rules for every task",
            reading: "load it at the start",
            scene: {
              put: [
                instructions("file", {
                  at: [1, 0],
                  highlight: true,
                  label: "Instruction file",
                  note: "at the start",
                  tone: "green",
                }),
                packet("pick", "load", { label: "the rules", tone: "green" }),
                flow(
                  hop("ask"),
                  hop("load"),
                  hop("call", "call"),
                  hop("read"),
                  hop("write", "answer"),
                  hop("return", "answer")
                ),
              ],
            },
            spot: ["file"],
          },
          {
            label: "A large policy library",
            reading: "an index, made in advance",
            scene: {
              put: [
                repository("index", {
                  at: [3, 2],
                  block: "ledger",
                  highlight: true,
                  label: "Index",
                  note: "made in advance",
                  tone: "green",
                }),
                link("passages", "index", "input", {
                  highlight: true,
                  label: "passages",
                }),
                packet("pick", "passages", { label: "policy", tone: "green" }),
                flow(
                  hop("ask"),
                  hop("load"),
                  hop("passages"),
                  hop("call", "call"),
                  hop("read"),
                  hop("write", "answer"),
                  hop("return", "answer")
                ),
              ],
            },
            spot: ["index"],
          },
          {
            label: "A codebase that changes",
            reading: "search when needed",
            scene: {
              put: [
                repository("index", {
                  at: [3, 2],
                  block: "ledger",
                  label: "Index",
                  note: "soon stale",
                  tone: "red",
                }),
                link("opened", "library", "input", {
                  dashed: true,
                  highlight: true,
                  label: "what it opened",
                }),
                packet("pick", "opened", {
                  label: "code as it is",
                  tone: "green",
                }),
                flow(
                  hop("ask"),
                  hop("load"),
                  hop("call", "call"),
                  hop("read"),
                  hop("write", "request"),
                  hop("return", "request"),
                  hop("run", "search"),
                  hop("look"),
                  hop("result"),
                  hop("call", "again"),
                  hop("read"),
                  hop("write", "answer"),
                  hop("return", "answer")
                ),
              ],
            },
            spot: ["tools"],
          },
        ],
        outcome: "The way that fits",
        prompt: "The store is",
        task: "Pick each store. Find the store for which an index goes stale too fast.",
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        harness("harness", { at: [1, 1], label: "Harness" }),
        instructions("file", {
          at: [1, 0],
          highlight: true,
          label: "Instruction file",
          note: "rules and a map",
          tone: "green",
        }),
        repository("shelf", {
          at: [2, 0],
          block: "filebox",
          label: "Tool shelf",
        }),
        contextWindow("input", {
          at: [2, 1],
          highlight: true,
          label: "Context",
          level: 0.18,
          tone: "green",
        }),
        model("model", { at: [3, 1] }),
        tool("tools", {
          at: [1, 2],
          highlight: true,
          label: "Search tools",
          tone: "green",
        }),
        repository("library", {
          at: [2, 2],
          block: "filebox",
          label: "Library",
        }),
        repository("index", {
          at: [3, 2],
          block: "ledger",
          highlight: true,
          label: "Index",
          tone: "green",
        }),
        link("ask", "you", "harness", { label: "ask" }),
        link("load", "file", "harness", { highlight: true, label: "loads" }),
        link("call", "harness", "input", { label: "call" }),
        link("read", "input", "model", { label: "reads" }),
        link("write", "model", "input", { label: "writes" }),
        link("return", "input", "harness", { label: "reply" }),
        link("find", "harness", "shelf", { label: "searches" }),
        link("lazy", "shelf", "input", { dashed: true, label: "on demand" }),
        link("run", "harness", "tools", { label: "runs" }),
        link("look", "tools", "library", { label: "searches" }),
        link("result", "tools", "harness", { label: "result" }),
        link("opened", "library", "input", {
          dashed: true,
          label: "what it opened",
        }),
        link("build", "library", "index", { dashed: true, label: "builds" }),
        link("passages", "index", "input", { label: "passages" }),
        flow(
          hop("ask"),
          hop("load"),
          hop("passages"),
          hop("call", "call"),
          hop("read"),
          hop("write", "request"),
          hop("return", "request"),
          hop("run", "search"),
          hop("look"),
          hop("result"),
          hop("call", "again"),
          hop("read"),
          hop("write", "answer"),
          hop("return", "answer")
        )
      ),
    },
    {
      body: [
        "There are three ways to get the right text into the context. Load it at the start, find it in an index made in advance, or let the agent search when it needs something.",
        "Eager loading fills the window. An index goes stale and misses exact words. Search costs calls, and it depends on the words that the agent tries.",
        "Mix them: the rules and a map at the start, an index for a large store that seldom changes, search for the rest. Tools can load late too.",
      ],
      callout:
        "Next: a long session fills the window anyway. What to clear, what to summarize and when to start again.",
      chapter: "recap",
      id: "recap",
      label: "What to keep",
      scene: scene(
        human("you", { at: [0, 1] }),
        harness("harness", { at: [1, 1], label: "Harness" }),
        instructions("file", { at: [1, 0], label: "Instruction file" }),
        repository("shelf", {
          at: [2, 0],
          block: "filebox",
          label: "Tool shelf",
        }),
        contextWindow("input", { at: [2, 1], label: "Context", level: 0.18 }),
        model("model", { at: [3, 1] }),
        tool("tools", { at: [1, 2], label: "Search tools" }),
        repository("library", {
          at: [2, 2],
          block: "filebox",
          label: "Library",
        }),
        repository("index", { at: [3, 2], block: "ledger", label: "Index" }),
        link("ask", "you", "harness", { label: "ask" }),
        link("load", "file", "harness", { label: "loads" }),
        link("call", "harness", "input", { label: "call" }),
        link("read", "input", "model", { label: "reads" }),
        link("write", "model", "input", { label: "writes" }),
        link("return", "input", "harness", { label: "reply" }),
        link("find", "harness", "shelf", { label: "searches" }),
        link("lazy", "shelf", "input", { dashed: true, label: "on demand" }),
        link("run", "harness", "tools", { label: "runs" }),
        link("look", "tools", "library", { label: "searches" }),
        link("result", "tools", "harness", { label: "result" }),
        link("opened", "library", "input", {
          dashed: true,
          label: "what it opened",
        }),
        link("build", "library", "index", { dashed: true, label: "builds" }),
        link("passages", "index", "input", { label: "passages" }),
        flow(
          hop("ask"),
          hop("load"),
          hop("passages"),
          hop("call", "call"),
          hop("read"),
          hop("write", "request"),
          hop("return", "request"),
          hop("run", "search"),
          hop("look"),
          hop("result"),
          hop("call", "again"),
          hop("read"),
          hop("write", "answer"),
          hop("return", "answer")
        )
      ),
    },
  ],
  subtitle:
    "Three ways to get the right text into the context, and what each one costs",
  title: "Find it when needed: search, retrieval and lazy tools",
  volatility: "evergreen",
});
