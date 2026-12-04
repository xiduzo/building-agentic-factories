import { scene } from "@factories/scene/build";
import {
  app,
  contextWindow,
  human,
  link,
  model,
  packet,
  queue,
  repository,
} from "@factories/scene/kit";
import { defineLesson } from "../../src/define-lesson.ts";
import { fact } from "../../src/facts.ts";

export default defineLesson({
  difficulty: "advanced",
  id: "cost-per-merged-change",
  metrics: [
    { id: "bill", label: "Model invoice, first month is 100" },
    { id: "turns", label: "Turns per run" },
    { id: "perrun", label: "Cost per run" },
    { id: "permerged", label: "Cost per merged change" },
  ],
  minutes: 10,
  module: "08-the-factory-line",
  reviewedAt: "2026-12-04",
  steps: [
    {
      body: [
        "The line ran for a month. Tickets went in, pull requests came out, and the invoice button is live.",
        {
          at: "bill",
          text: "Then the invoice from the model provider arrives. It shows one number, and the number is larger than each guess of the team.",
        },
        "The team asks two questions. Is this too much? And where does the money go?",
      ],
      callout:
        "A factory line changes tokens into changes. At some time, a person asks what one change costs.",
      changed: [],
      chapter: "setup",
      id: "the-invoice-arrives",
      label: "The invoice arrives",
      metrics: { bill: 100, permerged: "?", perrun: "?", turns: "?" },
      scene: scene(
        human("people", { at: [0, 1], block: "team", label: "People" }),
        queue("runs", { at: [1, 1], label: "Runs", level: 0.6 }),
        app("harness", { at: [2, 1], block: "rack", label: "Harness" }),
        model("model", { at: [3, 1] }),
        contextWindow("input", { at: [4, 1], label: "Context", level: 0.6 }),
        queue("bill", {
          at: [5, 1],
          highlight: true,
          label: "Invoice",
          level: 0.9,
          note: "one number",
          tone: "red",
        }),
        link("start", "people", "runs", { label: "start" }),
        link("loop", "runs", "harness", { label: "run" }),
        link("call", "harness", "model", { label: "calls" }),
        link("send", "model", "input", { label: "uses" }),
        link("pay", "input", "bill", { label: "billed" }),
        packet("total", "pay", { label: "the total", tone: "red" })
      ),
    },
    {
      body: [
        {
          at: "people",
          text: "The next month, the number increases by half. Possibly more people used the line. That is good news.",
        },
        {
          at: "harness",
          text: "Or possibly each run now wanders and uses more turns. That is waste.",
        },
        "The total cannot show the difference. A team that sees only the total can do one thing: tell people to use the line less.",
      ],
      callout:
        "One total hides the cause: more work, or a higher price for the same work.",
      changed: ["The invoice increases", "Nothing shows why"],
      chapter: "problem",
      id: "one-total-explains-nothing",
      label: "One total explains nothing",
      metrics: { bill: 150, permerged: "?", perrun: "?", turns: "?" },
      scene: scene(
        human("people", {
          at: [0, 1],
          block: "team",
          label: "People",
          note: "more of them?",
        }),
        queue("runs", { at: [1, 1], label: "Runs", level: 0.8 }),
        app("harness", {
          at: [2, 1],
          block: "rack",
          label: "Harness",
          note: "more turns?",
        }),
        model("model", { at: [3, 1] }),
        contextWindow("input", { at: [4, 1], label: "Context", level: 0.8 }),
        queue("bill", {
          at: [5, 1],
          highlight: true,
          label: "Invoice",
          level: 1,
          note: "half as much again",
          tone: "red",
        }),
        link("start", "people", "runs", { label: "start" }),
        link("loop", "runs", "harness", { label: "run" }),
        link("call", "harness", "model", { label: "calls" }),
        link("send", "model", "input", { label: "uses" }),
        link("pay", "input", "bill", { highlight: true, label: "billed" }),
        packet("total", "pay", { label: "why?", tone: "red" })
      ),
    },
    {
      body: [
        "Divide the total into six factors. The first three are people who use the line, runs per person and turns per run. The last three are model calls per turn, tokens per call and the price of a token. The total is their product.",
        {
          at: "bill",
          text: "Multiply the factors, and you get the invoice. Make one factor half as large, and the invoice becomes half as large. You can measure each factor alone, and each factor has its own cause.",
        },
      ],
      callout:
        "Spend is people times runs times turns times calls times tokens times price. Measure each factor before you decrease one.",
      changed: [
        "Each part of the chain is one factor",
        "The invoice is their product",
      ],
      chapter: "technique",
      id: "a-product-of-factors",
      label: "Spend is a product of factors",
      lever: {
        goal: {
          found:
            "Factors multiply. Two factors at half give a quarter of the invoice. It does not matter which two factors you take.",
          reading: "a quarter of the invoice",
        },
        kind: "switches",
        otherwise: "the full invoice",
        outcome: "You pay",
        prompt: "Make these factors half as large",
        rules: [
          { on: [0, 1, 2], reading: "an eighth of the invoice" },
          { on: [0, 1], reading: "a quarter of the invoice" },
          { on: [0, 2], reading: "a quarter of the invoice" },
          { on: [1, 2], reading: "a quarter of the invoice" },
          { on: [0], reading: "half of the invoice" },
          { on: [1], reading: "half of the invoice" },
          { on: [2], reading: "half of the invoice" },
        ],
        switches: [
          { label: "Half the turns per run", on: false },
          { label: "Half the tokens per call", on: false },
          { label: "Half the price", on: false },
        ],
        task: "Each switch makes one factor half as large. Guess what you pay with two switches on. Then set two switches to on.",
      },
      metrics: { bill: 150, permerged: "?", perrun: 10, turns: 40 },
      predict: {
        answer:
          "Divide it into things that you can count apart. These are the people, the runs of each person, the turns per run, the calls and tokens per turn, and the price. The invoice is the product of all of them.",
        options: [
          "The spend of each day of the month",
          "People, runs, turns, calls, tokens and price",
          "The spend of each team",
        ],
        question:
          "The total increased, and you cannot see why. Into which counts can you divide one month of spend, so that each count shows a cause?",
        right: 1,
      },
      scene: scene(
        human("people", {
          at: [0, 1],
          block: "team",
          highlight: true,
          label: "People",
        }),
        queue("runs", {
          at: [1, 1],
          highlight: true,
          label: "Runs per person",
          level: 0.8,
        }),
        app("harness", {
          at: [2, 1],
          highlight: true,
          label: "Turns per run",
        }),
        model("model", {
          at: [3, 1],
          highlight: true,
          label: "Calls per turn",
        }),
        contextWindow("input", {
          at: [4, 1],
          highlight: true,
          label: "Tokens per call",
          level: 0.8,
        }),
        queue("bill", { at: [5, 1], label: "Invoice", level: 1 }),
        link("start", "people", "runs", { label: "times" }),
        link("loop", "runs", "harness", { label: "times" }),
        link("call", "harness", "model", { label: "times" }),
        link("send", "model", "input", { label: "times" }),
        link("pay", "input", "bill", { label: "times price" })
      ),
    },
    {
      body: [
        {
          at: "people",
          text: "The first two factors are use. More people and more runs show that people want the line. Do not change them.",
        },
        {
          at: "harness",
          text: "The middle factors are the work that the agent adds to each request. Turns: fixed steps, a ready repository and the right facts at the start keep a run on its path. Calls: start sub-agents only where they pay.",
        },
        {
          at: "input",
          text: "Tokens: compact, load tools when necessary, keep the prefix cached. Price: give narrow jobs a cheaper model.",
        },
      ],
      callout:
        "Each factor has its own lever. Most of the earlier lessons were a lever on one factor.",
      changed: [
        "Runs take fewer turns",
        "The context is smaller",
        "The invoice decreases, and use stays the same",
      ],
      chapter: "solution",
      id: "a-lever-on-each-factor",
      label: "A lever on each factor",
      lever: {
        goal: {
          found:
            "A run that wanders uses turns. Fixed steps, a ready repository and the right facts at the start keep the run on its path.",
          reading: "turns per run: fixed steps and a ready repository",
        },
        kind: "choice",
        options: [
          {
            label: "A full context each call",
            reading: "tokens per call: compact, and load tools when necessary",
            spot: ["input"],
          },
          {
            label: "Many small sub-agents",
            reading: "calls per turn: start sub-agents only where they pay",
            spot: ["model"],
          },
          {
            label: "Runs that wander",
            reading: "turns per run: fixed steps and a ready repository",
            spot: ["harness"],
          },
          {
            label: "Strongest model for all",
            reading: "price: give narrow jobs a cheaper model",
            spot: ["model"],
          },
        ],
        outcome: "Factor and lever",
        prompt: "You measure the line and find",
        task: "Pick each finding. Find the finding that you repair with fixed steps and a ready repository.",
      },
      metrics: { bill: 80, permerged: "?", perrun: 5, turns: 18 },
      predict: {
        answer:
          "People and runs per person. They are use: more of them shows that people want the line. The other factors are work that the agent adds.",
        options: [
          "People and runs per person",
          "Turns per run and calls per turn",
          "Tokens per call and the price",
        ],
        question:
          "You want a smaller invoice, and you can work on each of the six factors. Which two factors must you not decrease?",
        right: 0,
      },
      scene: scene(
        human("people", {
          at: [0, 1],
          block: "team",
          label: "People",
          note: "leave",
        }),
        queue("runs", {
          at: [1, 1],
          label: "Runs per person",
          level: 0.8,
          note: "leave",
        }),
        app("harness", {
          at: [2, 1],
          highlight: true,
          label: "Turns per run",
          note: "fewer",
          tone: "green",
        }),
        model("model", {
          at: [3, 1],
          label: "Calls per turn",
          note: "cheaper model",
        }),
        contextWindow("input", {
          at: [4, 1],
          highlight: true,
          label: "Tokens per call",
          level: 0.35,
          note: "smaller",
          tone: "green",
        }),
        queue("bill", {
          at: [5, 1],
          label: "Invoice",
          level: 0.5,
          tone: "green",
        }),
        link("start", "people", "runs", { label: "times" }),
        link("loop", "runs", "harness", { label: "times" }),
        link("call", "harness", "model", { label: "times" }),
        link("send", "model", "input", { label: "times" }),
        link("pay", "input", "bill", { label: "times price" }),
        packet("total", "pay", { label: "lower", tone: "green" })
      ),
    },
    {
      body: [
        {
          at: "others",
          text: "Is the remainder too much? The team reads what other companies say that they spend. One reports a cost for each run. Another reports spend for each engineer for each day. A third reports tokens used each day.",
        },
        "They count different things. Some pay for each token, and some pay a fixed fee. Their tickets differ in size. Each figure comes from the company itself, and we know of no independent benchmark.",
      ],
      callout:
        "Do not compare your figure with the figure of a different company. Compare it with your own figure of last month.",
      changed: [
        "Figures from other companies arrive",
        "Each company divides by a different thing",
      ],
      chapter: "insight",
      id: "figures-do-not-compare",
      label: "Other companies' figures do not compare",
      metrics: { bill: 80, permerged: "?", perrun: 5, turns: 18 },
      scene: scene(
        human("people", { at: [0, 1], block: "team", label: "People" }),
        queue("runs", { at: [1, 1], label: "Runs per person", level: 0.8 }),
        app("harness", { at: [2, 1], label: "Turns per run" }),
        model("model", { at: [3, 1], label: "Calls per turn" }),
        contextWindow("input", {
          at: [4, 1],
          label: "Tokens per call",
          level: 0.35,
        }),
        queue("bill", { at: [5, 1], label: "Invoice", level: 0.5 }),
        queue("others", {
          at: [5, 0],
          highlight: true,
          label: "Other companies",
          level: 0.5,
          note: "per run? per day?",
          tone: "amber",
        }),
        link("start", "people", "runs", { label: "times" }),
        link("loop", "runs", "harness", { label: "times" }),
        link("call", "harness", "model", { label: "times" }),
        link("send", "model", "input", { label: "times" }),
        link("pay", "input", "bill", { label: "times price" }),
        link("compare", "others", "bill", {
          dashed: true,
          highlight: true,
          label: "not the same count",
        })
      ),
    },
    {
      body: [
        {
          at: "runs",
          text: "Your own cost per run also misleads. The invoice button took three runs: one ended blocked, one ended flawed, and the third was merged. Each run was cheap. The change cost all three.",
        },
        `One small team reports that ${fact("m08.follow-up-share")} of the pull requests of its line needed more work after the line opened them.`,
        {
          at: "lost",
          text: "Thus divide the spend of the month by the number of merged changes. The runs that gave no result stay in the sum.",
        },
      ],
      callout:
        "Count the cost per merged change. A run is an attempt. Only a merged change is a result.",
      changed: [
        "Runs divide into merged and not merged",
        "The merged changes carry the cost of failed runs",
      ],
      chapter: "solution",
      id: "count-per-merged-change",
      label: "Count per merged change",
      lever: {
        goal: {
          found:
            "Each run was cheap, and the change paid for all three. The cost of a merged change includes each run that did not end merged.",
          reading: 15,
        },
        kind: "dial",
        min: 1,
        outcome: "Cost per merged change",
        prompt: "A change needs {{value}} runs before one is merged.",
        readings: [5, 10, 15, 20, 25, 30],
        start: 1,
        task: "One run costs five, as the metrics show. Set the dial to the number of runs that the invoice button took. Read what the button cost.",
      },
      metrics: { bill: 80, permerged: 15, perrun: 5, turns: 18 },
      predict: {
        answer:
          "By the merged changes. Failed runs and stopped runs cost money too, and the team paid that money to get the merged changes.",
        options: [
          "By all runs of the month",
          "By the merged changes of the month",
          "By the people who use the line",
        ],
        question:
          "The invoice button took three runs, and only the last run was merged. You want the cost of a result. By what do you divide the spend of the month?",
        right: 1,
      },
      scene: scene(
        human("people", { at: [0, 1], block: "team", label: "People" }),
        queue("runs", {
          at: [1, 1],
          highlight: true,
          label: "Runs per person",
          level: 0.8,
        }),
        app("harness", { at: [2, 1], label: "Turns per run" }),
        model("model", { at: [3, 1], label: "Calls per turn" }),
        contextWindow("input", {
          at: [4, 1],
          label: "Tokens per call",
          level: 0.35,
        }),
        queue("bill", { at: [5, 1], label: "Invoice", level: 0.5 }),
        repository("merged", {
          at: [1, 2],
          highlight: true,
          label: "Merged",
          note: "one of three",
          tone: "green",
        }),
        queue("lost", {
          at: [2, 2],
          label: "Not merged",
          level: 0.6,
          note: "blocked, flawed",
          tone: "red",
        }),
        link("start", "people", "runs", { label: "times" }),
        link("loop", "runs", "harness", { label: "times" }),
        link("call", "harness", "model", { label: "times" }),
        link("send", "model", "input", { label: "times" }),
        link("pay", "input", "bill", { label: "times price" }),
        link("landed", "runs", "merged", { highlight: true, label: "merged" }),
        link("dropped", "runs", "lost", { label: "paid for too" }),
        packet("button", "landed", { label: "invoice button", tone: "green" })
      ),
    },
    {
      body: [
        {
          at: "lost",
          text: "Look at what the levers do to this number. A cheaper model decreases the cost per run. If more runs then end flawed, each merged change needs more attempts and costs more than before.",
        },
        {
          at: "people",
          text: "The number also leaves things out. The model invoice does not show the hours of review by the engineer. It also does not show a merged change that the team reverses the next week.",
        },
        "And a team can make the number look good: it merges faster and reads less.",
      ],
      callout:
        "A lever that makes runs cheaper can make changes more expensive. Judge each saving by the cost of a merged change.",
      changed: [
        "A cheaper model decreases the cost per run",
        "More runs end not merged",
        "Review time is not on the invoice",
      ],
      chapter: "trade-off",
      id: "the-cheapest-run",
      label: "The cheapest run is not the cheapest change",
      lever: {
        goal: {
          found:
            "At five runs, the cost is equal. From six runs, the cheaper model makes each merged change more expensive. In the metrics, a merged change needs seven runs.",
          reading: 18,
        },
        kind: "dial",
        min: 1,
        outcome: "Cost per merged change",
        prompt:
          "With the cheapest model, a merged change needs {{value}} runs.",
        readings: [3, 6, 9, 12, 15, 18, 21, 24],
        start: 3,
        task: "With the cheapest model, one run costs three. Before, a merged change cost fifteen. Find the first number of runs that makes a merged change more expensive than before.",
      },
      metrics: { bill: 70, permerged: 21, perrun: 3, turns: 22 },
      scene: scene(
        human("people", {
          at: [0, 1],
          block: "team",
          label: "People",
          note: "review hours",
        }),
        queue("runs", { at: [1, 1], label: "Runs per person", level: 0.9 }),
        app("harness", { at: [2, 1], label: "Turns per run" }),
        model("model", {
          at: [3, 1],
          highlight: true,
          label: "Calls per turn",
          note: "cheapest model",
          tone: "amber",
        }),
        contextWindow("input", {
          at: [4, 1],
          label: "Tokens per call",
          level: 0.35,
        }),
        queue("bill", { at: [5, 1], label: "Invoice", level: 0.45 }),
        repository("merged", {
          at: [1, 2],
          label: "Merged",
          note: "fewer",
        }),
        queue("lost", {
          at: [2, 2],
          highlight: true,
          label: "Not merged",
          level: 0.95,
          note: "more",
          tone: "red",
        }),
        link("start", "people", "runs", { label: "times" }),
        link("loop", "runs", "harness", { label: "times" }),
        link("call", "harness", "model", { label: "times" }),
        link("send", "model", "input", { label: "times" }),
        link("pay", "input", "bill", { label: "times price" }),
        link("landed", "runs", "merged", { label: "merged" }),
        link("dropped", "runs", "lost", {
          highlight: true,
          label: "paid for too",
        }),
        packet("waste", "dropped", { label: "flawed", tone: "red" })
      ),
    },
    {
      body: [
        "Spend is a product: people, runs, turns, calls, tokens and price. Measure each factor. Do not decrease use, and work on the middle factors.",
        "Cost figures from other companies count different things, and the companies report them themselves. Compare with your own past.",
        "Count the cost per merged change, because you pay for failed runs too. The figure still leaves out the hours that people use to read the changes.",
      ],
      callout:
        "Next: the line now makes changes faster than people can read them. Review is the bottleneck.",
      changed: [],
      chapter: "recap",
      id: "recap",
      label: "What to keep",
      metrics: { bill: 80, permerged: 15, perrun: 5, turns: 18 },
      scene: scene(
        human("people", { at: [0, 1], block: "team", label: "People" }),
        queue("runs", { at: [1, 1], label: "Runs per person", level: 0.8 }),
        app("harness", { at: [2, 1], label: "Turns per run" }),
        model("model", { at: [3, 1], label: "Calls per turn" }),
        contextWindow("input", {
          at: [4, 1],
          label: "Tokens per call",
          level: 0.35,
        }),
        queue("bill", { at: [5, 1], label: "Invoice", level: 0.5 }),
        repository("merged", { at: [1, 2], label: "Merged" }),
        queue("lost", { at: [2, 2], label: "Not merged", level: 0.6 }),
        link("start", "people", "runs", { label: "times" }),
        link("loop", "runs", "harness", { label: "times" }),
        link("call", "harness", "model", { label: "times" }),
        link("send", "model", "input", { label: "times" }),
        link("pay", "input", "bill", { label: "times price" }),
        link("landed", "runs", "merged", { label: "merged" }),
        link("dropped", "runs", "lost", { label: "paid for too" })
      ),
    },
  ],
  subtitle:
    "How to divide the model invoice into its parts, and which number tells you what a result costs",
  title: "Cost per merged change",
  volatility: "fast",
});
