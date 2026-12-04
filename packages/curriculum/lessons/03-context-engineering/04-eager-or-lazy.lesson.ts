import { scene } from "@factories/scene/build";
import {
  app,
  contextWindow,
  human,
  link,
  model,
  packet,
  repository,
  sandbox,
  tool,
} from "@factories/scene/kit";
import { defineLesson } from "../../src/define-lesson.ts";

export default defineLesson({
  difficulty: "beginner",
  id: "eager-or-lazy",
  metrics: [
    { id: "upfront", label: "In the context before you ask", unit: "tokens" },
    { id: "tools", label: "Tools described up front" },
    { id: "right", label: "Picks the right tool" },
    { id: "calls", label: "Model calls for one question" },
  ],
  minutes: 9,
  module: "03-context-engineering",
  reviewedAt: "2026-12-04",
  steps: [
    {
      body: [
        "Your agent answers questions about orders. It has three tools from the order system: find an order, read its status, list the purchases of a customer.",
        "Each tool comes with a description: its name, what it does and what it needs. The harness puts every description in every call. Thus the model knows which tools it can ask for.",
      ],
      callout: "A model can ask only for a tool that it has a description of.",
      changed: [],
      chapter: "setup",
      id: "a-few-tools-up-front",
      label: "A few tools, all described up front",
      metrics: { calls: 2, right: "yes", tools: 3, upfront: 600 },
      scene: scene(
        human("you", { at: [0, 1] }),
        app("harness", { at: [1, 1], block: "rack", label: "Harness" }),
        contextWindow("input", { at: [2, 1], label: "Context", level: 0.03 }),
        model("model", { at: [3, 1] }),
        tool("orders", { at: [1, 2], block: "table", label: "Orders" }),
        link("ask", "you", "harness", { label: "ask" }),
        link("call", "harness", "input", { label: "call" }),
        link("read", "input", "model", { label: "reads" }),
        link("write", "model", "input", { label: "writes" }),
        link("run", "harness", "orders", { label: "runs" }),
        link("eager", "orders", "input", { label: "descriptions" })
      ),
    },
    {
      body: [
        {
          at: "more",
          text: "Then you connect more systems: mail, the calendar, the ticket tracker, the shared drive. Each connector brings a dozen tools or more.",
        },
        {
          at: "input",
          text: "Now all those descriptions go with every call. They use a large part of the context before you type a word.",
        },
        "You ask whether one order shipped. The task needs one tool. You pay for all of them.",
      ],
      callout:
        "You pay in every call for each tool that the context describes, also when the task does not use the tool.",
      changed: [
        "You connect four more systems",
        "Every description is in the context",
      ],
      chapter: "problem",
      id: "full-before-the-first-message",
      label: "Full before the first message",
      lever: {
        goal: {
          found:
            "Your question about an order needs only the order system. Each other system adds its descriptions to every call, and this question uses none of them.",
          reading: 600,
        },
        kind: "dial",
        min: 1,
        outcome: "In the context before you ask",
        prompt: "The agent has {{value}} connected systems.",
        readings: [600, 12_950, 25_300, 37_650, 50_000],
        start: 5,
        task: "The numbers are an example. The order system is the first system. Remove the other systems one at a time. Look at the context each time.",
        unit: "tokens",
      },
      metrics: { calls: 2, right: "mostly", tools: 60, upfront: 50_000 },
      scene: scene(
        human("you", { at: [0, 1] }),
        app("harness", { at: [1, 1], block: "rack", label: "Harness" }),
        contextWindow("input", {
          at: [2, 1],
          highlight: true,
          label: "Context",
          level: 0.3,
          note: "before you ask",
          tone: "red",
        }),
        model("model", { at: [3, 1] }),
        tool("orders", { at: [1, 2], block: "table", label: "Orders" }),
        tool("more", {
          at: [2, 2],
          highlight: true,
          label: "Other tools",
          note: "four systems",
        }),
        link("ask", "you", "harness", { label: "ask" }),
        link("call", "harness", "input", { label: "call" }),
        link("read", "input", "model", { label: "reads" }),
        link("write", "model", "input", { label: "writes" }),
        link("run", "harness", "orders", { label: "runs" }),
        link("eager", "orders", "input", { label: "descriptions" }),
        link("all", "more", "input", { highlight: true, label: "all of them" }),
        packet("bulk", "all", { label: "descriptions", tone: "red" })
      ),
    },
    {
      body: [
        {
          at: "more",
          text: "The cost is one half of the problem. The other half is choice. Among so many tools, several look alike: one sends a message to a person, a different one sends it to a group.",
        },
        {
          at: "model",
          text: "The model picks the wrong tool, or it fills in the wrong details. One maker of models measured this: with a large set of tools, its model picked right less often.",
        },
      ],
      callout:
        "A long list of tools fills the context and makes the choice harder.",
      changed: ["The model asks for the wrong tool"],
      chapter: "problem",
      id: "the-model-picks-worse",
      label: "And the model picks worse",
      metrics: { calls: 3, right: "less often", tools: 60, upfront: 50_000 },
      predict: {
        answer:
          "The choice. Among many tools, several look alike, and the model picks the wrong tool more often.",
        options: [
          "How well the model picks a tool",
          "How fast each tool runs",
          "How many tools the harness can hold",
        ],
        question:
          "The context now holds the descriptions of many tools, and some tools look alike. The cost went up. What else gets worse?",
        right: 0,
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        app("harness", { at: [1, 1], block: "rack", label: "Harness" }),
        contextWindow("input", {
          at: [2, 1],
          label: "Context",
          level: 0.3,
          tone: "red",
        }),
        model("model", {
          at: [3, 1],
          highlight: true,
          note: "wrong tool",
          tone: "red",
        }),
        tool("orders", { at: [1, 2], block: "table", label: "Orders" }),
        tool("more", {
          at: [2, 2],
          highlight: true,
          label: "Other tools",
          note: "look alike",
          tone: "red",
        }),
        link("ask", "you", "harness", { label: "ask" }),
        link("call", "harness", "input", { label: "call" }),
        link("read", "input", "model", { highlight: true, label: "reads" }),
        link("write", "model", "input", { label: "writes" }),
        link("run", "harness", "orders", { label: "runs" }),
        link("eager", "orders", "input", { label: "descriptions" }),
        link("all", "more", "input", { label: "all of them" })
      ),
    },
    {
      body: [
        "To load everything at the start is eager. To load a thing when the task needs it is lazy. Skills are lazy. Tools can be lazy too.",
        {
          at: "shelf",
          text: "The harness keeps the descriptions on a shelf and gives the model one small tool: search the shelf. A few tools that every task needs stay in the context as before.",
        },
        {
          at: "search",
          text: "The model searches for order status. The harness adds the descriptions that match. Then the model asks for the tool that it found.",
        },
      ],
      callout:
        "Eager: every description is in every call. Lazy: a description goes into the context when the model looks for it.",
      changed: [
        "The descriptions are on a shelf",
        "A search tool is in the context",
        "One description loads on demand",
      ],
      chapter: "technique",
      id: "eager-and-lazy",
      label: "Eager and lazy",
      metrics: { calls: 3, right: "—", tools: 4, upfront: 3000 },
      predict: {
        answer:
          "Keep the descriptions out of the context. Give the model a way to find a description at the moment that it needs the tool.",
        options: [
          "Write each description in fewer words",
          "Keep them out, and let the model search",
          "Remove the tools that you seldom use",
        ],
        question:
          "Skills solved this problem for know-how: a skill loads only when the task needs it. How can the same idea work for tool descriptions?",
        right: 1,
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        app("harness", { at: [1, 1], block: "rack", label: "Harness" }),
        contextWindow("input", { at: [2, 1], label: "Context", level: 0.05 }),
        model("model", { at: [3, 1], note: "searches" }),
        tool("orders", { at: [1, 2], block: "table", label: "Orders" }),
        tool("more", { at: [2, 2], label: "Other tools" }),
        tool("search", { at: [1, 0], highlight: true, label: "Tool search" }),
        repository("shelf", {
          at: [2, 0],
          block: "filebox",
          highlight: true,
          label: "Descriptions",
          note: "on a shelf",
        }),
        link("ask", "you", "harness", { label: "ask" }),
        link("call", "harness", "input", { label: "call" }),
        link("read", "input", "model", { label: "reads" }),
        link("write", "model", "input", { label: "writes" }),
        link("find", "harness", "search", { highlight: true, label: "runs" }),
        link("look", "search", "shelf", { label: "searches" }),
        link("lazy", "shelf", "input", {
          dashed: true,
          highlight: true,
          label: "on demand",
        }),
        link("run", "harness", "orders", { label: "runs" }),
        link("eager", "orders", "input", { label: "descriptions" }),
        packet("one", "lazy", { label: "one tool", tone: "green" })
      ),
    },
    {
      body: [
        {
          at: "input",
          text: "Before you type, the context now holds only a few descriptions. The other descriptions cost nothing until the task needs them.",
        },
        {
          at: "model",
          text: "The model also chooses from a short list: the tools that it searched for, not all the tools that exist.",
        },
        "The maker that measured this reports more right picks when tools load lazily. This is their own test, so read it as a claim, not as a sure result.",
      ],
      callout: "Lazy loading keeps the context small and the choice short.",
      changed: ["The context is almost empty before you ask"],
      chapter: "solution",
      id: "the-input-stays-small",
      label: "The context stays small",
      metrics: { calls: 3, right: "more often", tools: 4, upfront: 3000 },
      scene: scene(
        human("you", { at: [0, 1] }),
        app("harness", { at: [1, 1], block: "rack", label: "Harness" }),
        contextWindow("input", {
          at: [2, 1],
          highlight: true,
          label: "Context",
          level: 0.05,
          note: "before you ask",
          tone: "green",
        }),
        model("model", { at: [3, 1], note: "right tool" }),
        tool("orders", { at: [1, 2], block: "table", label: "Orders" }),
        tool("more", { at: [2, 2], label: "Other tools" }),
        tool("search", { at: [1, 0], label: "Tool search" }),
        repository("shelf", {
          at: [2, 0],
          block: "filebox",
          label: "Descriptions",
        }),
        link("ask", "you", "harness", { label: "ask" }),
        link("call", "harness", "input", { label: "call" }),
        link("read", "input", "model", { label: "reads" }),
        link("write", "model", "input", { label: "writes" }),
        link("find", "harness", "search", { label: "runs" }),
        link("look", "search", "shelf", { label: "searches" }),
        link("lazy", "shelf", "input", { dashed: true, label: "on demand" }),
        link("run", "harness", "orders", { label: "runs" }),
        link("eager", "orders", "input", { label: "descriptions" })
      ),
    },
    {
      body: [
        "A command-line tool is a program that the agent starts with a line of text. The agent needs one tool for that: run a command. For a program that it does not know, the agent first asks for the help text.",
        {
          at: "box",
          text: "Or the agent writes a short program that calls the tools itself. The program runs in a sandbox, a closed place where code runs. It gets a long list, filters it there, and returns only the important rows.",
        },
        "Both routes follow the same rule as tool search: nothing goes into the context before the task needs it.",
      ],
      callout:
        "Search for a tool, ask a program for its help text, or call tools from code: three ways to load late.",
      changed: [
        "A sandbox runs code that the agent wrote",
        "The long result stays in the sandbox",
      ],
      chapter: "technique",
      id: "two-more-lazy-routes",
      label: "Two more lazy routes",
      metrics: { calls: 3, right: "more often", tools: 4, upfront: 3000 },
      scene: scene(
        human("you", { at: [0, 1] }),
        app("harness", { at: [1, 1], block: "rack", label: "Harness" }),
        contextWindow("input", { at: [2, 1], label: "Context", level: 0.06 }),
        model("model", { at: [3, 1], note: "writes code" }),
        tool("orders", { at: [1, 2], block: "table", label: "Orders" }),
        tool("more", { at: [2, 2], label: "Other tools" }),
        tool("search", { at: [1, 0], label: "Tool search" }),
        repository("shelf", {
          at: [2, 0],
          block: "filebox",
          label: "Descriptions",
        }),
        sandbox("box", {
          at: [0, 2],
          highlight: true,
          label: "Sandbox",
          note: "filters here",
        }),
        link("ask", "you", "harness", { label: "ask" }),
        link("call", "harness", "input", { label: "call" }),
        link("read", "input", "model", { label: "reads" }),
        link("write", "model", "input", { label: "writes" }),
        link("find", "harness", "search", { label: "runs" }),
        link("look", "search", "shelf", { label: "searches" }),
        link("lazy", "shelf", "input", { dashed: true, label: "on demand" }),
        link("code", "harness", "box", { highlight: true, label: "runs code" }),
        link("inner", "box", "orders", { highlight: true, label: "calls" }),
        link("eager", "orders", "input", { label: "descriptions" }),
        packet("list", "inner", { label: "long list" })
      ),
    },
    {
      body: [
        "Lazy adds a step. The model must search before it can ask, so the first use of a tool costs one more call. For a tool that every task uses, that step gives nothing.",
        {
          at: "search",
          text: "The search can also miss. The model looks for refunds, the description of the tool says credit notes, and nothing comes back. The agent continues without a tool that was there all the time.",
        },
        {
          at: "box",
          text: "The code route needs a sandbox, which is one more thing to run and to secure. With only a few tools, eager is simpler and works as well.",
        },
      ],
      callout:
        "Load eagerly what every task needs. Load lazily what only some tasks need.",
      changed: [
        "The search finds nothing",
        "The right tool stays on the shelf",
      ],
      chapter: "trade-off",
      id: "what-lazy-costs",
      label: "What lazy costs",
      lever: {
        goal: {
          found:
            "Every task of this agent uses the order tools. A search before their first use adds a call and gives nothing, so their descriptions stay in the context.",
          reading: "load eagerly",
        },
        kind: "choice",
        options: [
          {
            label: "Book a meeting room",
            reading: "load lazily",
            spot: ["shelf"],
          },
          {
            label: "Read an order status",
            reading: "load eagerly",
            spot: ["orders"],
          },
          {
            label: "Share a file",
            reading: "load lazily",
            spot: ["shelf"],
          },
        ],
        outcome: "For this agent",
        prompt: "The tool is",
        task: "This agent answers questions about orders. Pick each tool. Find the tool that must stay in the context.",
      },
      metrics: { calls: 4, right: "never found", tools: 4, upfront: 3000 },
      predict: {
        answer:
          "Nothing. The words do not match, so the search does not find the tool. The tool stays on the shelf.",
        options: [
          "The tool for credit notes",
          "Nothing",
          "Every tool on the shelf",
        ],
        question:
          "The model searches the shelf for refunds. The description of the right tool says credit notes. What does the search return?",
        right: 1,
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        app("harness", { at: [1, 1], block: "rack", label: "Harness" }),
        contextWindow("input", { at: [2, 1], label: "Context", level: 0.06 }),
        model("model", { at: [3, 1], note: "goes without" }),
        tool("orders", { at: [1, 2], block: "table", label: "Orders" }),
        tool("more", { at: [2, 2], label: "Other tools" }),
        tool("search", {
          at: [1, 0],
          highlight: true,
          label: "Tool search",
          note: "no match",
          tone: "red",
        }),
        repository("shelf", {
          at: [2, 0],
          block: "filebox",
          highlight: true,
          label: "Descriptions",
          note: "it was here",
          tone: "red",
        }),
        sandbox("box", { at: [0, 2], label: "Sandbox" }),
        link("ask", "you", "harness", { label: "ask" }),
        link("call", "harness", "input", { label: "call" }),
        link("read", "input", "model", { label: "reads" }),
        link("write", "model", "input", { label: "writes" }),
        link("find", "harness", "search", { highlight: true, label: "runs" }),
        link("look", "search", "shelf", { highlight: true, label: "searches" }),
        link("lazy", "shelf", "input", { dashed: true, label: "on demand" }),
        link("code", "harness", "box", { label: "runs code" }),
        link("inner", "box", "orders", { label: "calls" }),
        link("eager", "orders", "input", { label: "descriptions" })
      ),
    },
    {
      body: [
        "You pay in every call for each tool description in the context, and a long list makes the choice harder.",
        "Lazy loading keeps descriptions out until the task needs them: a search of the tools, a program that explains itself, or code in a sandbox that calls the tools.",
        "Lazy costs an extra step and can miss a tool. Keep in the context the few tools that every task needs.",
      ],
      callout:
        "Next: a lean context also fills the window in a long session. What to clear, what to summarise and when to start again.",
      changed: [],
      chapter: "recap",
      id: "recap",
      label: "What to keep",
      metrics: { calls: 3, right: "more often", tools: 4, upfront: 3000 },
      scene: scene(
        human("you", { at: [0, 1] }),
        app("harness", { at: [1, 1], block: "rack", label: "Harness" }),
        contextWindow("input", { at: [2, 1], label: "Context", level: 0.05 }),
        model("model", { at: [3, 1] }),
        tool("orders", { at: [1, 2], block: "table", label: "Orders" }),
        tool("more", { at: [2, 2], label: "Other tools" }),
        tool("search", { at: [1, 0], label: "Tool search" }),
        repository("shelf", {
          at: [2, 0],
          block: "filebox",
          label: "Descriptions",
        }),
        sandbox("box", { at: [0, 2], label: "Sandbox" }),
        link("ask", "you", "harness", { label: "ask" }),
        link("call", "harness", "input", { label: "call" }),
        link("read", "input", "model", { label: "reads" }),
        link("write", "model", "input", { label: "writes" }),
        link("find", "harness", "search", { label: "runs" }),
        link("look", "search", "shelf", { label: "searches" }),
        link("lazy", "shelf", "input", { dashed: true, label: "on demand" }),
        link("code", "harness", "box", { label: "runs code" }),
        link("inner", "box", "orders", { label: "calls" }),
        link("eager", "orders", "input", { label: "descriptions" })
      ),
    },
  ],
  subtitle:
    "Why a pile of tool descriptions hurts, and what loading late costs",
  title: "Eager or lazy: how tools reach the context",
  volatility: "evergreen",
});
