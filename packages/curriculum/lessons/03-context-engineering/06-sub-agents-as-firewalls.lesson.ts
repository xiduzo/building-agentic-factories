import { scene } from "@factories/scene/build";
import {
  agent,
  contextWindow,
  flow,
  harness,
  hop,
  human,
  link,
  model,
  packet,
  tool,
} from "@factories/scene/kit";
import { defineLesson } from "../../src/define-lesson.ts";
import { fact } from "../../src/facts.ts";

export default defineLesson({
  difficulty: "beginner",
  id: "sub-agents-as-firewalls",
  minutes: 9,
  module: "03-context-engineering",
  recall: [
    {
      answer:
        "The pages fill the context of the sub-agent. The main agent gets the short answer and keeps a clean context.",
      options: [
        "The reading costs fewer tokens in total",
        "An empty context gives a better answer",
        "The pages stay out of the main context",
      ],
      question:
        "An agent must read forty long pages to answer one small question. Why give the reading to a sub-agent?",
      right: 2,
      wrong: [
        {
          at: 0,
          why: "The reading still happens, and the sub-agent must also find its way first. The total number of tokens increases.",
        },
        {
          at: 1,
          why: "With the same model, a sub-agent gives a clean main context, not a better answer. It also knows less about your purpose.",
        },
      ],
    },
    {
      answer:
        "The sub-agent starts with the task message, and often the instruction file. A thing that is not in them does not exist for it.",
      options: [
        "The same context that the main agent has",
        "Only what the task message says about it",
        "A summary of it that the harness adds",
        "The last messages before it started",
      ],
      question:
        "A main agent starts a sub-agent with a short task message. What does the sub-agent know of your long conversation with the main agent?",
      right: 1,
      wrong: [
        {
          at: 0,
          why: "A sub-agent starts with its own empty context. It does not share the context of the main agent.",
        },
        {
          at: 2,
          why: "The harness adds no summary of the conversation. The main agent must write what matters into the task message.",
        },
        {
          at: 3,
          why: "No part of the conversation crosses, old or new. The sub-agent sees the task message only.",
        },
      ],
    },
  ],
  reviewedAt: "2026-12-04",
  steps: [
    {
      body: [
        "Your agent writes a proposal with you. Its context holds your brief, the wishes of the client and the current draft.",
        "Now it needs one thing: what did similar projects cost? The answer is somewhere in a folder with hundreds of old project files.",
      ],
      callout: "A small question can need a very large quantity of reading.",
      chapter: "setup",
      id: "one-question-a-big-search",
      label: "One question, a big search",
      scene: scene(
        human("you", { at: [0, 1] }),
        harness("harness", { at: [1, 1], label: "Harness" }),
        contextWindow("input", {
          at: [2, 1],
          label: "Main context",
          level: 0.2,
          note: "your brief",
        }),
        model("model", { at: [3, 1] }),
        tool("docs", {
          at: [2, 3],
          block: "filebox",
          label: "Project files",
          note: "hundreds",
        }),
        link("ask", "you", "harness", { label: "ask" }),
        link("call", "harness", "input", { label: "call" }),
        link("read", "input", "model", { label: "reads" }),
        link("write", "model", "input", { label: "writes" }),
        link("return", "input", "harness", { label: "reply" }),
        link("run", "harness", "docs", { dashed: true, label: "runs" })
      ),
    },
    {
      body: [
        {
          at: "input",
          text: "The agent opens file after file. Each page that it reads enters the context and stays there. The harness sends the page again with each later call.",
        },
        {
          at: "model",
          text: "The agent finds the costs. But the window is now almost full of old project files, and your brief is a small part of it. The next paragraphs of the proposal no longer follow the wishes of the client.",
        },
      ],
      callout:
        "The agent needed the pages one time. You pay for them for the rest of the session, and they distract the model.",
      chapter: "problem",
      id: "the-search-floods-the-input",
      label: "The search floods the context",
      scene: scene(
        human("you", { at: [0, 1] }),
        harness("harness", { at: [1, 1], label: "Harness" }),
        contextWindow("input", {
          at: [2, 1],
          highlight: true,
          label: "Main context",
          level: 0.85,
          note: "old files",
          tone: "red",
        }),
        model("model", { at: [3, 1], note: "drifts" }),
        tool("docs", {
          at: [2, 3],
          block: "filebox",
          label: "Project files",
          note: "hundreds",
        }),
        link("ask", "you", "harness", { label: "ask" }),
        link("call", "harness", "input", { highlight: true, label: "call" }),
        link("read", "input", "model", { label: "reads" }),
        link("write", "model", "input", { label: "writes" }),
        link("return", "input", "harness", { label: "reply" }),
        link("run", "harness", "docs", { highlight: true, label: "runs" }),
        link("result", "docs", "harness", { label: "result" }),
        packet("pages", "call", { label: "every page", tone: "red" }),
        flow(
          hop("ask"),
          hop("call", "call"),
          hop("read"),
          hop("write", "request"),
          hop("return", "request"),
          hop("run", "read"),
          hop("result", "page"),
          hop("call", "every page"),
          hop("read"),
          hop("write", "answer"),
          hop("return", "answer")
        )
      ),
    },
    {
      body: [
        {
          at: "sub",
          text: "Let a second agent do the search. The harness starts it with its own empty context. This is a sub-agent: the same kind of loop, with a separate context.",
        },
        {
          at: "subinput",
          text: "The main agent writes a task for it: find the cost of similar projects. The context of the sub-agent starts with that message.",
        },
      ],
      callout:
        "A sub-agent is an agent that a different agent starts, with its own context.",
      chapter: "technique",
      id: "give-the-search-its-own-input",
      label: "Give the search its own context",
      predict: {
        answer:
          "The second agent reads the pages in its own context. Only its answer enters this context.",
        options: [
          "In this context, with a compaction after it",
          "In a skill that loads for the search",
          "In a second agent with its own context",
        ],
        partly: [
          {
            at: 0,
            why: "A compaction after the search does make room. But the pages crowd your brief during the search, and the summary can lose a line of it.",
          },
        ],
        question:
          "The agent needs the answer, not the pages. Where can the reading happen to keep the pages out of this context?",
        right: 2,
        wrong: [
          {
            at: 1,
            why: "A skill loads its instructions into this context, and the agent still reads the pages here.",
          },
        ],
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        harness("harness", { at: [1, 1], label: "Harness" }),
        contextWindow("input", {
          at: [2, 1],
          label: "Main context",
          level: 0.21,
          note: "your brief",
        }),
        model("model", { at: [3, 1] }),
        contextWindow("subinput", {
          at: [2, 2],
          highlight: true,
          label: "Its context",
          level: 0.03,
        }),
        agent("sub", { at: [3, 2], highlight: true, label: "Sub-agent" }),
        tool("docs", {
          at: [2, 3],
          block: "filebox",
          label: "Project files",
          note: "hundreds",
        }),
        link("ask", "you", "harness", { label: "ask" }),
        link("call", "harness", "input", { label: "call" }),
        link("read", "input", "model", { label: "reads" }),
        link("write", "model", "input", { label: "writes" }),
        link("return", "input", "harness", { label: "reply" }),
        link("brief", "harness", "subinput", {
          highlight: true,
          label: "task",
        }),
        link("subread", "subinput", "sub", { label: "reads" }),
        link("subwrite", "sub", "subinput", { label: "writes" }),
        link("search", "sub", "docs", { dashed: true, label: "searches" }),
        packet("task", "brief", { label: "find the costs" })
      ),
    },
    {
      body: [
        {
          at: "subinput",
          text: "The sub-agent reads the full folder. Its context fills with old files, as before. The difference is the place where that happens.",
        },
        {
          at: "sub",
          text: "After the search, the sub-agent writes a short summary: three projects and the cost of each. Only the summary enters the main context. The context of the sub-agent stays on its side.",
        },
        {
          at: "input",
          text: "The main agent continues with your brief still in view.",
        },
      ],
      callout:
        "The sub-agent works as a firewall: the bulk stays on its side, and only the answer crosses.",
      chapter: "solution",
      id: "only-the-answer-comes-back",
      label: "Only the answer returns",
      scene: scene(
        human("you", { at: [0, 1] }),
        harness("harness", { at: [1, 1], label: "Harness" }),
        contextWindow("input", {
          at: [2, 1],
          highlight: true,
          label: "Main context",
          level: 0.23,
          note: "your brief",
          tone: "green",
        }),
        model("model", { at: [3, 1] }),
        contextWindow("subinput", {
          at: [2, 2],
          label: "Its context",
          level: 0.85,
          note: "old files",
        }),
        agent("sub", { at: [3, 2], label: "Sub-agent" }),
        tool("docs", {
          at: [2, 3],
          block: "filebox",
          label: "Project files",
          note: "hundreds",
        }),
        link("ask", "you", "harness", { label: "ask" }),
        link("call", "harness", "input", { label: "call" }),
        link("read", "input", "model", { label: "reads" }),
        link("write", "model", "input", { label: "writes" }),
        link("return", "input", "harness", { label: "reply" }),
        link("brief", "harness", "subinput", { label: "task" }),
        link("subread", "subinput", "sub", { label: "reads" }),
        link("subwrite", "sub", "subinput", { label: "writes" }),
        link("search", "sub", "docs", { label: "searches" }),
        link("found", "docs", "sub", { label: "result" }),
        link("back", "sub", "input", { highlight: true, label: "summary" }),
        packet("answer", "back", { label: "three costs", tone: "green" }),
        flow(
          hop("ask"),
          hop("call", "call"),
          hop("read"),
          hop("write", "request"),
          hop("return", "request"),
          hop("brief"),
          hop("subread"),
          hop("search"),
          hop("found", "pages"),
          hop("subwrite", "pages"),
          hop("back"),
          hop("read"),
          hop("write", "answer"),
          hop("return", "answer")
        )
      ),
    },
    {
      body: [
        {
          at: "sub",
          text: "The sub-agent starts empty. It did not see your conversation, or the things that the main agent read. It has the task message and, in many harnesses, the instruction file. It has nothing else.",
        },
        {
          at: "subinput",
          text: "Earlier you said: compare only projects from after the price change. The main agent did not put that in the task. The sub-agent returns three older projects, in a tidy summary that is wrong for your purpose.",
        },
      ],
      callout:
        "The sub-agent knows the task message, and often the instruction file. A thing that is not in them does not exist for the sub-agent.",
      chapter: "trade-off",
      id: "it-knows-only-what-it-was-told",
      label: "It knows only what the task message says",
      lever: {
        goal: {
          found:
            "The sub-agent knows only the task message. Write the message as for a stranger: the goal, the conditions and what to return.",
          reading: "the right projects, in the form that you need",
        },
        kind: "switches",
        otherwise: "the right projects, in the form that you need",
        outcome: "The sub-agent returns",
        prompt: "The task message holds",
        rules: [
          {
            off: [0],
            reading: "nothing useful: it does not know the goal",
            scene: {
              put: [
                agent("sub", {
                  at: [3, 2],
                  highlight: true,
                  label: "Sub-agent",
                  note: "no goal",
                  tone: "red",
                }),
                packet("answer", "back", {
                  label: "nothing useful",
                  tone: "red",
                }),
              ],
              take: ["task"],
            },
          },
          {
            off: [1],
            reading: "older projects, in a tidy summary",
            scene: {
              put: [
                packet("answer", "back", {
                  label: "older projects",
                  tone: "red",
                }),
              ],
              take: ["task"],
            },
          },
          {
            off: [2],
            reading: "the right projects, in a form that it chose",
            scene: {
              put: [
                contextWindow("subinput", {
                  at: [2, 2],
                  highlight: true,
                  label: "Its context",
                  level: 0.85,
                  note: "has the condition",
                }),
                agent("sub", {
                  at: [3, 2],
                  highlight: true,
                  label: "Sub-agent",
                  note: "picks a form",
                }),
                packet("answer", "back", { label: "own form", tone: "amber" }),
              ],
              take: ["task"],
            },
          },
          {
            reading: "the right projects, in the form that you need",
            scene: {
              put: [
                contextWindow("subinput", {
                  at: [2, 2],
                  highlight: true,
                  label: "Its context",
                  level: 0.85,
                  note: "has the condition",
                  tone: "green",
                }),
                agent("sub", {
                  at: [3, 2],
                  highlight: true,
                  label: "Sub-agent",
                  note: "knows the goal",
                }),
                packet("answer", "back", {
                  label: "right projects",
                  tone: "green",
                }),
              ],
              take: ["task"],
            },
          },
        ],
        switches: [
          {
            label: "The goal: find the costs",
            on: true,
            scene: {
              put: [
                packet("goal-part", "brief", {
                  at: 0.2,
                  label: "goal",
                  tone: "green",
                }),
              ],
            },
          },
          {
            label: "Only after price change",
            on: false,
            scene: {
              put: [
                packet("date-part", "brief", {
                  at: 0.5,
                  label: "after price change",
                  tone: "green",
                }),
              ],
            },
          },
          {
            label: "What to return",
            on: true,
            scene: {
              put: [
                packet("form-part", "brief", {
                  at: 0.8,
                  label: "return",
                  tone: "green",
                }),
              ],
            },
          },
        ],
        task: "Each switch is one part of the task message. Find what the message must hold before the answer fits your question.",
      },
      predict: {
        answer:
          "The sub-agent sees the task message, not your conversation. The condition does not exist for it, so it searches all projects.",
        options: [
          "It asks the main agent for the conditions",
          "It searches the folder with no condition",
          "It reads the condition in the main context",
        ],
        question:
          "Earlier you told the main agent: compare only projects from after the price change. The task message does not say this. What does the sub-agent do?",
        right: 1,
        wrong: [
          {
            at: 0,
            why: "The sub-agent does not know that a condition exists. The task looks complete, so it sees nothing to ask about.",
          },
          {
            at: 2,
            why: "The sub-agent cannot read the main context. It starts with its own empty context and the task message.",
          },
        ],
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        harness("harness", { at: [1, 1], label: "Harness" }),
        contextWindow("input", {
          at: [2, 1],
          label: "Main context",
          level: 0.23,
          note: "has the condition",
        }),
        model("model", { at: [3, 1] }),
        contextWindow("subinput", {
          at: [2, 2],
          highlight: true,
          label: "Its context",
          level: 0.85,
          note: "no condition",
          tone: "red",
        }),
        agent("sub", {
          at: [3, 2],
          label: "Sub-agent",
          note: "never heard it",
        }),
        tool("docs", {
          at: [2, 3],
          block: "filebox",
          label: "Project files",
          note: "hundreds",
        }),
        link("ask", "you", "harness", { label: "ask" }),
        link("call", "harness", "input", { label: "call" }),
        link("read", "input", "model", { label: "reads" }),
        link("write", "model", "input", { label: "writes" }),
        link("return", "input", "harness", { label: "reply" }),
        link("brief", "harness", "subinput", {
          highlight: true,
          label: "task",
        }),
        link("subread", "subinput", "sub", { label: "reads" }),
        link("subwrite", "sub", "subinput", { label: "writes" }),
        link("search", "sub", "docs", { label: "searches" }),
        link("found", "docs", "sub", { label: "result" }),
        link("back", "sub", "input", { label: "summary" }),
        packet("task", "brief", { label: "half the task", tone: "red" }),
        packet("answer", "back", { label: "wrong projects", tone: "red" }),
        flow(
          hop("ask"),
          hop("call", "call"),
          hop("read"),
          hop("write", "request"),
          hop("return", "request"),
          hop("brief"),
          hop("subread"),
          hop("search"),
          hop("found", "pages"),
          hop("subwrite", "pages"),
          hop("back"),
          hop("read"),
          hop("write", "answer"),
          hop("return", "answer")
        )
      ),
    },
    {
      body: [
        {
          at: "sub",
          text: "You correct the task message and run the search again. The sub-agent returns the right projects. But a summary is a choice, and the sub-agent does not know what you need next.",
        },
        {
          at: "subinput",
          text: "The summary gives the totals. It drops a remark in one file: that price did not include travel.",
        },
        {
          at: "input",
          text: "Some harnesses can resume the sub-agent, which keeps its full context. But nobody on the main side knows that the remark exists, so nobody asks about it.",
        },
      ],
      callout:
        "A summary is short because it drops things. From the outside you cannot see which things.",
      chapter: "trade-off",
      id: "the-summary-can-lose-what-mattered",
      label: "The summary can lose what mattered",
      lever: {
        goal: {
          found:
            "Each run pays for the full reading again, because a new sub-agent starts empty. The main context gets only a short summary each time.",
          reading: 625_000,
        },
        kind: "dial",
        min: 0,
        outcome: "Spent in total",
        prompt: "A sub-agent runs the search {{value}} times.",
        readings: [40_000, 235_000, 430_000, 625_000],
        follow: { note: "{{value}} full reads", part: "subinput" },
        scenes: [
          {
            from: 0,
            put: [
              agent("sub", { at: [3, 2], label: "Sub-agent", note: "not run" }),
              link("back", "sub", "input", { dashed: true, label: "summary" }),
              flow(
                hop("ask"),
                hop("call"),
                hop("read"),
                hop("write"),
                hop("return")
              ),
            ],
            take: ["answer"],
          },
          { from: 1 },
          {
            from: 2,
            put: [
              agent("sub", {
                at: [3, 2],
                highlight: true,
                label: "Sub-agent",
                note: "starts empty",
              }),
              tool("docs", {
                at: [2, 3],
                block: "filebox",
                highlight: true,
                label: "Project files",
                note: "read again",
                tone: "red",
              }),
            ],
          },
        ],
        start: 2,
        task: "The numbers are an example. Each run is a full search by a new sub-agent. Run the search one more time, then return to no search. Look at the total each time.",
        unit: "tokens",
      },
      predict: {
        answer:
          "The main agent never saw the remark, so it has no reason to ask. A question needs a thing to ask about.",
        options: [
          "Yes, it can read the pages of the sub-agent",
          "Yes, it sees a gap in the summary",
          "Only if it knows that the remark exists",
          "No, the context of the sub-agent is gone",
        ],
        partly: [
          {
            at: 3,
            why: "In some harnesses the context is gone. But some can resume the sub-agent. The larger problem stays: nobody on the main side knows that the remark exists.",
          },
        ],
        question:
          "The sub-agent returns a short summary with the totals. One file held a remark that the summary dropped. Can the main agent ask about that remark?",
        right: 2,
        wrong: [
          {
            at: 0,
            why: "The pages stay in the context of the sub-agent. The main agent gets only the summary.",
          },
          {
            at: 1,
            why: "A summary does not show its gaps. It reads as complete, with or without the remark.",
          },
        ],
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        harness("harness", { at: [1, 1], label: "Harness" }),
        contextWindow("input", {
          at: [2, 1],
          label: "Main context",
          level: 0.24,
          note: "totals only",
        }),
        model("model", { at: [3, 1] }),
        contextWindow("subinput", {
          at: [2, 2],
          highlight: true,
          label: "Its context",
          level: 0.85,
          note: "the remark",
          tone: "amber",
        }),
        agent("sub", { at: [3, 2], label: "Sub-agent" }),
        tool("docs", {
          at: [2, 3],
          block: "filebox",
          label: "Project files",
          note: "hundreds",
        }),
        link("ask", "you", "harness", { label: "ask" }),
        link("call", "harness", "input", { label: "call" }),
        link("read", "input", "model", { label: "reads" }),
        link("write", "model", "input", { label: "writes" }),
        link("return", "input", "harness", { label: "reply" }),
        link("brief", "harness", "subinput", { label: "task" }),
        link("subread", "subinput", "sub", { label: "reads" }),
        link("subwrite", "sub", "subinput", { label: "writes" }),
        link("search", "sub", "docs", { label: "searches" }),
        link("found", "docs", "sub", { label: "result" }),
        link("back", "sub", "input", { highlight: true, label: "summary" }),
        packet("answer", "back", { label: "totals only" }),
        flow(
          hop("ask"),
          hop("call", "call"),
          hop("read"),
          hop("write", "request"),
          hop("return", "request"),
          hop("brief"),
          hop("subread"),
          hop("search"),
          hop("found", "pages"),
          hop("subwrite", "pages"),
          hop("back"),
          hop("read"),
          hop("write", "answer"),
          hop("return", "answer")
        )
      ),
    },
    {
      body: [
        {
          at: "subinput",
          text: "The main context stayed small, but the reading still happened and you paid for it. The sub-agent also had to find its way first, and the main agent knew part of that way already.",
        },
        `So the total grows, and sometimes the wait too. One maker reports ${fact("m03.multi-agent-tokens")} the tokens of a chat for its system with sub-agents. A smaller model for the sub-agent can cut the cost.`,
        "With the same model, a sub-agent gives a clean context, not a better answer. It pays when the reading is large and the answer is small: a search, a pile of logs. It does not pay when the job needs the full conversation.",
      ],
      callout:
        "Use a sub-agent to keep bulk out of the context, when you need only a short answer.",
      chapter: "trade-off",
      id: "more-tokens-in-total",
      label: "More tokens in total",
      lever: {
        goal: {
          found:
            "This job needs your brief, the wishes of the client and the draft. A sub-agent starts empty, so the main agent must do it.",
          reading: "the main agent: the job needs the full conversation",
        },
        kind: "choice",
        options: [
          {
            label: "Find a date in old mail",
            reading: "a sub-agent: much reading, a short answer",
            scene: {
              put: [
                agent("sub", {
                  at: [3, 2],
                  highlight: true,
                  label: "Sub-agent",
                  note: "reads much",
                }),
                tool("docs", {
                  at: [2, 3],
                  block: "filebox",
                  highlight: true,
                  label: "Project files",
                  note: "old mail",
                }),
                packet("answer", "back", { label: "one date", tone: "green" }),
              ],
            },
            spot: ["sub", "subinput"],
          },
          {
            label: "Improve the draft",
            reading: "the main agent: the job needs the full conversation",
            scene: {
              put: [
                contextWindow("input", {
                  at: [2, 1],
                  highlight: true,
                  label: "Main context",
                  level: 0.24,
                  note: "brief and draft",
                  tone: "green",
                }),
                model("model", {
                  at: [3, 1],
                  highlight: true,
                  note: "has it all",
                }),
                link("brief", "harness", "subinput", {
                  dashed: true,
                  label: "task",
                }),
                flow(
                  hop("ask"),
                  hop("call"),
                  hop("read"),
                  hop("write"),
                  hop("return")
                ),
                agent("sub", {
                  at: [3, 2],
                  label: "Sub-agent",
                  note: "starts empty",
                  tone: "red",
                }),
              ],
            },
            spot: ["model", "input"],
          },
          {
            label: "Find an error in logs",
            reading: "a sub-agent: much reading, a short answer",
            scene: {
              put: [
                agent("sub", {
                  at: [3, 2],
                  highlight: true,
                  label: "Sub-agent",
                  note: "reads much",
                }),
                tool("docs", {
                  at: [2, 3],
                  block: "filebox",
                  highlight: true,
                  label: "Project files",
                  note: "pile of logs",
                }),
                packet("answer", "back", { label: "one error", tone: "green" }),
              ],
            },
            spot: ["sub", "subinput"],
          },
        ],
        outcome: "Give it to",
        prompt: "The job is",
        task: "Pick each job. Find the job that you must not give to a sub-agent.",
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        harness("harness", { at: [1, 1], label: "Harness" }),
        contextWindow("input", {
          at: [2, 1],
          highlight: true,
          label: "Main context",
          level: 0.24,
          note: "small",
        }),
        model("model", { at: [3, 1] }),
        contextWindow("subinput", {
          at: [2, 2],
          highlight: true,
          label: "Its context",
          level: 0.85,
          note: "also paid for",
        }),
        agent("sub", { at: [3, 2], label: "Sub-agent" }),
        tool("docs", {
          at: [2, 3],
          block: "filebox",
          label: "Project files",
          note: "hundreds",
        }),
        link("ask", "you", "harness", { label: "ask" }),
        link("call", "harness", "input", { label: "call" }),
        link("read", "input", "model", { label: "reads" }),
        link("write", "model", "input", { label: "writes" }),
        link("return", "input", "harness", { label: "reply" }),
        link("brief", "harness", "subinput", { label: "task" }),
        link("subread", "subinput", "sub", { label: "reads" }),
        link("subwrite", "sub", "subinput", { label: "writes" }),
        link("search", "sub", "docs", { label: "searches" }),
        link("found", "docs", "sub", { label: "result" }),
        link("back", "sub", "input", { label: "summary" }),
        flow(
          hop("ask"),
          hop("call", "call"),
          hop("read"),
          hop("write", "request"),
          hop("return", "request"),
          hop("brief"),
          hop("subread"),
          hop("search"),
          hop("found", "pages"),
          hop("subwrite", "pages"),
          hop("back"),
          hop("read"),
          hop("write", "answer"),
          hop("return", "answer")
        )
      ),
    },
    {
      body: [
        "A large search fills the context with material that you need one time. A sub-agent does that work in its own context and returns a short summary.",
        "The price: the sub-agent knows little more than its task message, its summary can drop important things, and the total number of tokens increases.",
        "Write the task message as for a stranger: the goal, the conditions and what to return.",
      ],
      callout:
        "Next: the harness gets guardrails. Until now your rules were advice that the model could skip. A guardrail is a rule that the harness applies before an action.",
      chapter: "recap",
      id: "recap",
      label: "What to keep",
      scene: scene(
        human("you", { at: [0, 1] }),
        harness("harness", { at: [1, 1], label: "Harness" }),
        contextWindow("input", {
          at: [2, 1],
          label: "Main context",
          level: 0.24,
        }),
        model("model", { at: [3, 1] }),
        contextWindow("subinput", {
          at: [2, 2],
          label: "Its context",
          level: 0.03,
        }),
        agent("sub", { at: [3, 2], label: "Sub-agent" }),
        tool("docs", { at: [2, 3], block: "filebox", label: "Project files" }),
        link("ask", "you", "harness", { label: "ask" }),
        link("call", "harness", "input", { label: "call" }),
        link("read", "input", "model", { label: "reads" }),
        link("write", "model", "input", { label: "writes" }),
        link("return", "input", "harness", { label: "reply" }),
        link("brief", "harness", "subinput", { label: "task" }),
        link("subread", "subinput", "sub", { label: "reads" }),
        link("subwrite", "sub", "subinput", { label: "writes" }),
        link("search", "sub", "docs", { label: "searches" }),
        link("found", "docs", "sub", { label: "result" }),
        link("back", "sub", "input", { label: "summary" }),
        flow(
          hop("ask"),
          hop("call", "call"),
          hop("read"),
          hop("write", "request"),
          hop("return", "request"),
          hop("brief"),
          hop("subread"),
          hop("search"),
          hop("found", "pages"),
          hop("subwrite", "pages"),
          hop("back"),
          hop("read"),
          hop("write", "answer"),
          hop("return", "answer")
        )
      ),
    },
  ],
  subtitle:
    "How to keep a bulky search out of the context, and what the detour costs",
  title: "Sub-agents as context firewalls",
  volatility: "evergreen",
});
