import { scene } from "@factories/scene/build";
import {
  contextWindow,
  harness,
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
  minutes: 10,
  module: "08-the-factory-line",
  recall: [
    {
      answer:
        "The cost of an accepted result. It holds the two effects: the cheaper runs and the runs that fail.",
      options: [
        "The cost of one run, before and after",
        "The total of the model invoice",
        "The cost of one accepted result",
        "The share of runs that pass review",
      ],
      partly: [
        {
          at: 3,
          why: "This figure shows the damage. But it does not show if the saving on each run is larger than the damage.",
        },
      ],
      question:
        "A change makes each run cheaper. More runs now fail review. Which figure tells you if the change helped?",
      right: 2,
      wrong: [
        {
          at: 0,
          why: "This figure decreases whatever happens at review. It does not count the runs that give no result.",
        },
        {
          at: 1,
          why: "The total also changes with the number of requests. More use and more waste look the same in it.",
        },
      ],
    },
    {
      answer:
        "The time of the person. It is on no model invoice, and a cheap run that takes a long review is not a cheap result.",
      options: [
        "The runs that failed and gave no result",
        "The time of the person who reviews each result",
        "The model calls of the sub-agents in each run",
      ],
      question:
        "A team divides its model invoice by the number of accepted results. Which cost does this figure still leave out?",
      right: 1,
      wrong: [
        {
          at: 0,
          why: "The failed runs are on the invoice. When you divide the whole invoice by the accepted results, they stay in the sum.",
        },
        {
          at: 2,
          why: "Each model call is on the invoice, whichever agent makes it. The figure already holds these calls.",
        },
      ],
    },
  ],
  reviewedAt: "2026-12-05",
  steps: [
    {
      body: [
        "The line ran for a month. The line took tickets and returned pull requests, and the invoice button is live.",
        {
          at: "bill",
          text: "Then the invoice from the model provider arrives. It shows one number, and the number is larger than each guess of the team.",
        },
        {
          at: "harness",
          text: "The team asks two questions. Is this too much? And where does the money go? The figure opens the agent of each run. The harness runs the loop, and each turn calls the model with the context.",
        },
      ],
      callout:
        "A factory line changes tokens into results. At some time, a person asks what one accepted result costs.",
      chapter: "setup",
      id: "the-invoice-arrives",
      label: "The invoice arrives",
      scene: scene(
        human("people", { at: [0, 1], block: "team", label: "People" }),
        queue("runs", { at: [1, 1], label: "Runs", level: 0.6 }),
        harness("harness", { at: [2, 1], label: "Harness" }),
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
      chapter: "problem",
      id: "one-total-explains-nothing",
      label: "One total explains nothing",
      scene: scene(
        human("people", {
          at: [0, 1],
          block: "team",
          label: "People",
          note: "more of them?",
        }),
        queue("runs", { at: [1, 1], label: "Runs", level: 0.8 }),
        harness("harness", {
          at: [2, 1],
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
        "Divide the total into six factors. The first three are requests, runs per request and turns per run. The last three are model calls per turn, tokens per call and the price of a token. The total is their product.",
        {
          at: "bill",
          text: "The product is the invoice of the model provider, not the full cost of the factory. And the factors are not fully separate. Each turn sends the whole context again, so more turns also make each call larger. Measure each factor, and find its cause.",
        },
      ],
      callout:
        "Spend on the model is requests times runs times turns times calls times tokens times price. Measure each factor before you decrease one.",
      chapter: "technique",
      id: "a-product-of-factors",
      label: "Spend is a product of factors",
      lever: {
        goal: {
          found:
            "Tokens and price multiply: half and half give a quarter. Fewer turns save more than half, because each turn also sends the whole context again.",
          reading: "a quarter of the invoice",
        },
        kind: "switches",
        otherwise: "the full invoice",
        outcome: "You pay",
        prompt: "Make these factors half as large",
        rules: [
          {
            on: [0, 1, 2],
            reading: "less than an eighth of the invoice",
            scene: {
              put: [
                queue("bill", {
                  at: [5, 1],
                  highlight: true,
                  label: "Invoice",
                  level: 0.1,
                  note: "under an eighth",
                  tone: "green",
                }),
              ],
            },
          },
          {
            on: [0, 1],
            reading: "less than a quarter of the invoice",
            scene: {
              put: [
                queue("bill", {
                  at: [5, 1],
                  highlight: true,
                  label: "Invoice",
                  level: 0.2,
                  note: "under a quarter",
                  tone: "green",
                }),
              ],
            },
          },
          {
            on: [0, 2],
            reading: "less than a quarter of the invoice",
            scene: {
              put: [
                queue("bill", {
                  at: [5, 1],
                  highlight: true,
                  label: "Invoice",
                  level: 0.2,
                  note: "under a quarter",
                  tone: "green",
                }),
              ],
            },
          },
          {
            on: [1, 2],
            reading: "a quarter of the invoice",
            scene: {
              put: [
                queue("bill", {
                  at: [5, 1],
                  highlight: true,
                  label: "Invoice",
                  level: 0.25,
                  note: "a quarter",
                  tone: "green",
                }),
              ],
            },
          },
          {
            on: [0],
            reading: "less than half: each call is smaller too",
            scene: {
              put: [
                queue("bill", {
                  at: [5, 1],
                  highlight: true,
                  label: "Invoice",
                  level: 0.4,
                  note: "under half",
                  tone: "amber",
                }),
              ],
            },
          },
          {
            on: [1],
            reading: "half of the invoice",
            scene: {
              put: [
                queue("bill", {
                  at: [5, 1],
                  highlight: true,
                  label: "Invoice",
                  level: 0.5,
                  note: "half",
                  tone: "amber",
                }),
              ],
            },
          },
          {
            on: [2],
            reading: "half of the invoice",
            scene: {
              put: [
                queue("bill", {
                  at: [5, 1],
                  highlight: true,
                  label: "Invoice",
                  level: 0.5,
                  note: "half",
                  tone: "amber",
                }),
              ],
            },
          },
          {
            reading: "the full invoice",
            scene: {
              put: [
                queue("bill", {
                  at: [5, 1],
                  highlight: true,
                  label: "Invoice",
                  level: 1,
                  note: "full",
                  tone: "red",
                }),
              ],
            },
          },
        ],
        switches: [
          {
            label: "Half the turns per run",
            on: false,
            scene: {
              put: [
                harness("harness", {
                  at: [2, 1],
                  highlight: true,
                  label: "Turns per run",
                  note: "half",
                  tone: "green",
                }),
              ],
            },
          },
          {
            label: "Half the tokens per call",
            on: false,
            scene: {
              put: [
                contextWindow("input", {
                  at: [4, 1],
                  highlight: true,
                  label: "Tokens per call",
                  level: 0.4,
                  note: "half",
                  tone: "green",
                }),
              ],
            },
          },
          {
            label: "Half the price",
            on: false,
            scene: {
              put: [
                model("model", {
                  at: [3, 1],
                  highlight: true,
                  label: "Calls per turn",
                  note: "half the price",
                  tone: "green",
                }),
              ],
            },
          },
        ],
        task: "Each switch makes one factor half as large. Guess what you pay with two switches on. Then try each pair, and find the pair that gives exactly a quarter.",
      },
      predict: {
        answer:
          "By factor. Requests, runs per request, turns per run, calls per turn, tokens per call and price multiply to the model invoice. Each factor has its own cause.",
        options: [
          "By day: the spend of each day, from first to last",
          "By factor: requests, runs, turns, calls, tokens, price",
          "By team: the spend of each team that uses the line",
          "By model: the spend on each model that the line calls",
        ],
        partly: [
          {
            at: 2,
            why: "This shows who owns the spend, and a later step uses it. But a team with a larger sum can have more work or more waste. The sum does not say which.",
          },
        ],
        question:
          "The total increased, and you cannot see why. Into which counts can you divide one month of spend, so that each count shows a cause?",
        right: 1,
        wrong: [
          {
            at: 0,
            why: "The spend of each day shows when the total grew. It does not show if the cause is more work or more waste.",
          },
          {
            at: 3,
            why: "The spend on each model shows where the money goes. More spend on one model can still be more requests or longer runs.",
          },
        ],
      },
      scene: scene(
        human("people", {
          at: [0, 1],
          block: "team",
          highlight: true,
          label: "Requests",
        }),
        queue("runs", {
          at: [1, 1],
          highlight: true,
          label: "Runs per request",
          level: 0.8,
        }),
        harness("harness", {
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
          text: "The first factor is use: requests, that is people times the requests of each person. More requests show that people want the line. Do not decrease it. Runs per request are attempts, and each failed run adds one.",
        },
        {
          at: "harness",
          text: "The other factors are the work that the line adds to each request. Runs and turns: fixed steps, a ready repository and the right facts at the start keep a run on its path. Calls: start sub-agents only where they pay.",
        },
        {
          at: "input",
          text: "Tokens: compact, and load tools when necessary. Price: keep the prefix cached, because a cached token costs less, and give narrow jobs a cheaper model.",
        },
      ],
      callout:
        "Each factor has its own lever. Most of the earlier lessons were a lever on one factor.",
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
            scene: {
              put: [
                harness("harness", {
                  at: [2, 1],
                  highlight: false,
                  label: "Turns per run",
                }),
                model("model", {
                  at: [3, 1],
                  highlight: false,
                  label: "Calls per turn",
                }),
                contextWindow("input", {
                  at: [4, 1],
                  highlight: true,
                  label: "Tokens per call",
                  level: 0.8,
                  note: "too full",
                  tone: "red",
                }),
              ],
            },
            spot: ["input"],
          },
          {
            label: "Many small sub-agents",
            reading: "calls per turn: start sub-agents only where they pay",
            scene: {
              put: [
                harness("harness", {
                  at: [2, 1],
                  highlight: false,
                  label: "Turns per run",
                }),
                model("model", {
                  at: [3, 1],
                  highlight: true,
                  label: "Calls per turn",
                  note: "too many calls",
                  tone: "red",
                }),
                contextWindow("input", {
                  at: [4, 1],
                  highlight: false,
                  label: "Tokens per call",
                  level: 0.35,
                }),
              ],
            },
            spot: ["model"],
          },
          {
            label: "Runs that wander",
            reading: "turns per run: fixed steps and a ready repository",
            scene: {
              put: [
                harness("harness", {
                  at: [2, 1],
                  highlight: true,
                  label: "Turns per run",
                  note: "too many turns",
                  tone: "red",
                }),
                model("model", {
                  at: [3, 1],
                  highlight: false,
                  label: "Calls per turn",
                }),
                contextWindow("input", {
                  at: [4, 1],
                  highlight: false,
                  label: "Tokens per call",
                  level: 0.35,
                }),
              ],
            },
            spot: ["harness"],
          },
          {
            label: "Strongest model for all",
            reading: "price: give narrow jobs a cheaper model",
            scene: {
              put: [
                harness("harness", {
                  at: [2, 1],
                  highlight: false,
                  label: "Turns per run",
                }),
                model("model", {
                  at: [3, 1],
                  highlight: true,
                  label: "Calls per turn",
                  note: "costly model",
                  tone: "red",
                }),
                contextWindow("input", {
                  at: [4, 1],
                  highlight: false,
                  label: "Tokens per call",
                  level: 0.35,
                }),
              ],
            },
            spot: ["model"],
          },
        ],
        outcome: "Factor and lever",
        prompt: "You measure the line and find",
        task: "Pick each finding. Find the finding that you repair with fixed steps and a ready repository.",
      },
      predict: {
        answer:
          "Requests. They are use: more of them show that people want the line.",
        options: [
          "Requests: how often people ask the line for work",
          "Runs per request: how many attempts one request takes",
          "Tokens per call: how much context each call sends",
        ],
        question:
          "You want a smaller invoice, and you can work on each of the six factors. Which factor must you not decrease?",
        right: 0,
        wrong: [
          {
            at: 1,
            why: "Each failed run adds an attempt to a request. Fewer attempts for one request is a saving with no loss.",
          },
          {
            at: 2,
            why: "A call that sends less context costs less. Compaction decreases the tokens and keeps what the run needs.",
          },
        ],
      },
      scene: scene(
        human("people", {
          at: [0, 1],
          block: "team",
          label: "Requests",
          note: "leave",
        }),
        queue("runs", {
          at: [1, 1],
          label: "Runs per request",
          level: 0.8,
          note: "attempts",
        }),
        harness("harness", {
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
          note: "lower",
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
      chapter: "insight",
      id: "figures-do-not-compare",
      label: "Figures of other companies do not compare",
      scene: scene(
        human("people", { at: [0, 1], block: "team", label: "Requests" }),
        queue("runs", { at: [1, 1], label: "Runs per request", level: 0.8 }),
        harness("harness", { at: [2, 1], label: "Turns per run" }),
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
          at: "bill",
          text: "Three people read the same spend, and each asks a different question. The engineer asks which models and runs use it. The team lead asks which team gets results for its spend. Finance asks who owns the spend, and what it returns.",
        },
        {
          at: "readers",
          text: "Give each reader a view of the same figures, with an owner for each part of the spend. And expect the bill to move. A provider can correct an invoice after the month closes.",
        },
      ],
      callout:
        "One cost has three readers: the engineer, the team lead and finance. Give each a view. Treat the bill of this month as an estimate.",
      chapter: "insight",
      id: "three-readers-of-one-cost",
      label: "Three readers of one cost",
      scene: scene(
        human("people", { at: [0, 1], block: "team", label: "Requests" }),
        queue("runs", { at: [1, 1], label: "Runs per request", level: 0.8 }),
        harness("harness", { at: [2, 1], label: "Turns per run" }),
        model("model", { at: [3, 1], label: "Calls per turn" }),
        contextWindow("input", {
          at: [4, 1],
          label: "Tokens per call",
          level: 0.35,
        }),
        queue("bill", {
          at: [5, 1],
          highlight: true,
          label: "Invoice",
          level: 0.5,
          note: "can still change",
          tone: "amber",
        }),
        human("readers", {
          at: [5, 2],
          block: "team",
          highlight: true,
          label: "Engineer, lead, finance",
          note: "three questions",
        }),
        link("start", "people", "runs", { label: "times" }),
        link("loop", "runs", "harness", { label: "times" }),
        link("call", "harness", "model", { label: "times" }),
        link("send", "model", "input", { label: "times" }),
        link("pay", "input", "bill", { label: "times price" }),
        link("views", "bill", "readers", {
          highlight: true,
          label: "three views",
        })
      ),
    },
    {
      body: [
        {
          at: "runs",
          text: "Your own cost per run also misleads. The invoice button took three runs: one ended blocked, one ended flawed, and the engineer merged the third. Each run was cheap. The change cost all three.",
        },
        `One team reports that ${fact("m08.follow-up-share")} needed more commits after its line opened them.`,
        {
          at: "lost",
          text: "Thus divide the spend of the month by the number of merged changes. The runs that gave no result stay in the sum.",
        },
      ],
      callout:
        "Count the cost per accepted result. A run is an attempt. In software, the accepted result is a merged change.",
      chapter: "solution",
      id: "count-per-merged-change",
      label: "Count per accepted result",
      lever: {
        goal: {
          found:
            "Each run was cheap, and the change paid for all three. The cost of a merged change includes each run that did not end merged.",
          reading: 15,
        },
        kind: "dial",
        min: 1,
        outcome: "Cost per merged change",
        prompt: "A change needs {{value}} runs before one merges.",
        readings: [5, 10, 15, 20, 25, 30],
        follow: { part: "bill" },
        scenes: [
          {
            from: 1,
            put: [
              repository("merged", {
                at: [1, 2],
                highlight: true,
                label: "Merged",
                note: "one of one",
                tone: "green",
              }),
              queue("lost", {
                at: [2, 2],
                label: "Not merged",
                level: 0,
                note: "none",
                tone: "red",
              }),
            ],
          },
          {
            from: 2,
            put: [
              repository("merged", {
                at: [1, 2],
                highlight: true,
                label: "Merged",
                note: "one of two",
                tone: "green",
              }),
              queue("lost", {
                at: [2, 2],
                label: "Not merged",
                level: 0.2,
                note: "one run",
                tone: "red",
              }),
              packet("waste", "dropped", {
                label: "paid for too",
                tone: "red",
              }),
            ],
          },
          {
            from: 3,
            put: [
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
                level: 0.4,
                note: "blocked, flawed",
                tone: "red",
              }),
              packet("waste", "dropped", {
                label: "paid for too",
                tone: "red",
              }),
            ],
          },
          {
            from: 4,
            put: [
              repository("merged", {
                at: [1, 2],
                highlight: true,
                label: "Merged",
                note: "one of four",
                tone: "green",
              }),
              queue("lost", {
                at: [2, 2],
                label: "Not merged",
                level: 0.6,
                note: "three runs",
                tone: "red",
              }),
              packet("waste", "dropped", {
                label: "paid for too",
                tone: "red",
              }),
            ],
          },
          {
            from: 5,
            put: [
              repository("merged", {
                at: [1, 2],
                highlight: true,
                label: "Merged",
                note: "one of five",
                tone: "green",
              }),
              queue("lost", {
                at: [2, 2],
                label: "Not merged",
                level: 0.8,
                note: "four runs",
                tone: "red",
              }),
              packet("waste", "dropped", {
                label: "paid for too",
                tone: "red",
              }),
            ],
          },
          {
            from: 6,
            put: [
              repository("merged", {
                at: [1, 2],
                highlight: true,
                label: "Merged",
                note: "one of six",
                tone: "green",
              }),
              queue("lost", {
                at: [2, 2],
                label: "Not merged",
                level: 1,
                note: "five runs",
                tone: "red",
              }),
              packet("waste", "dropped", {
                label: "paid for too",
                tone: "red",
              }),
            ],
          },
        ],
        start: 1,
        task: "One run costs five. Set the dial to the number of runs that the invoice button took. Read what the button cost.",
      },
      predict: {
        answer:
          "By the merged changes. Failed runs and stopped runs cost money too, and the team paid that money to get the merged changes.",
        options: [
          "By all the runs that the line started in the month",
          "By the changes that the engineer merged in the month",
          "By the pull requests that the line opened in the month",
        ],
        partly: [
          {
            at: 2,
            why: "This is nearer than the runs: a run that opens nothing does not count. But an open pull request is not an accepted result. Some need more work, and some never merge.",
          },
        ],
        question:
          "The invoice button took three runs, and only the last run merged. You want the cost of a result. By what do you divide the spend of the month?",
        right: 1,
        wrong: [
          {
            at: 0,
            why: "This gives the cost of an attempt. The button took three attempts, so its real cost is three times that figure.",
          },
        ],
      },
      scene: scene(
        human("people", { at: [0, 1], block: "team", label: "Requests" }),
        queue("runs", {
          at: [1, 1],
          highlight: true,
          label: "Runs per request",
          level: 0.8,
        }),
        harness("harness", { at: [2, 1], label: "Turns per run" }),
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
          text: "A cheaper model usually decreases the cost per run, but not always. A model that is cheaper per token can use more tokens for each task. If more runs then end flawed, each merged change costs more than before.",
        },
        {
          at: "people",
          text: "The number also leaves things out. The model invoice does not show the hours of review by the engineer. It also does not show a merged change that a person must correct or reverse the next week.",
        },
        "And a team can make the number look good: it merges faster and reads less.",
      ],
      callout:
        "A lever that makes runs cheaper can make results more expensive. Judge each saving by the cost of an accepted result.",
      chapter: "trade-off",
      id: "the-cheapest-run",
      label: "The cheapest run is not the cheapest change",
      lever: {
        goal: {
          found:
            "At five runs, the cost is equal. From six runs, the cheaper model makes each merged change more expensive. In this team, a merged change needs seven runs.",
          reading: 18,
        },
        kind: "dial",
        min: 1,
        outcome: "Cost per merged change",
        prompt:
          "With the cheapest model, a merged change needs {{value}} runs.",
        readings: [3, 6, 9, 12, 15, 18, 21, 24],
        follow: { part: "bill" },
        scenes: [
          {
            from: 1,
            put: [
              queue("bill", {
                at: [5, 1],
                highlight: true,
                label: "Invoice",
                note: "cheaper than before",
                tone: "green",
              }),
              queue("lost", {
                at: [2, 2],
                highlight: true,
                label: "Not merged",
                level: 0.3,
                note: "few",
                tone: "red",
              }),
              repository("merged", {
                at: [1, 2],
                label: "Merged",
                note: "most",
              }),
            ],
          },
          {
            from: 5,
            put: [
              queue("bill", {
                at: [5, 1],
                highlight: true,
                label: "Invoice",
                note: "same as before",
                tone: "amber",
              }),
              queue("lost", {
                at: [2, 2],
                highlight: true,
                label: "Not merged",
                level: 0.6,
                note: "more",
                tone: "red",
              }),
              repository("merged", {
                at: [1, 2],
                label: "Merged",
                note: "fewer",
              }),
            ],
          },
          {
            from: 6,
            put: [
              queue("bill", {
                at: [5, 1],
                highlight: true,
                label: "Invoice",
                note: "costlier than before",
                tone: "red",
              }),
              queue("lost", {
                at: [2, 2],
                highlight: true,
                label: "Not merged",
                level: 0.95,
                note: "many",
                tone: "red",
              }),
              repository("merged", {
                at: [1, 2],
                label: "Merged",
                note: "fewer",
              }),
            ],
          },
        ],
        start: 3,
        task: "With the cheapest model, one run costs three. Before, a merged change cost fifteen. Find the first number of runs that makes a merged change more expensive than before.",
      },
      scene: scene(
        human("people", {
          at: [0, 1],
          block: "team",
          label: "Requests",
          note: "review hours",
        }),
        queue("runs", { at: [1, 1], label: "Runs per request", level: 0.9 }),
        harness("harness", { at: [2, 1], label: "Turns per run" }),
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
        queue("bill", {
          note: "no review time",
          at: [5, 1],
          label: "Invoice",
          level: 0.45,
        }),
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
        {
          at: "model",
          text: `One team tested a cheaper model on the same requests as its current setup. The two disagreed on ${fact("m08.candidate-disagreement")}, so the team rejected the cheaper model.`,
        },
        {
          at: "runs",
          text: `Then the team ran the current setup again, several times, on the same requests. It disagreed with itself on ${fact("m08.baseline-self-disagreement")}. A part of the first difference was noise in the old setup, not a fault of the cheaper model.`,
        },
        "So measure the noise of the old setup before you compare. Then read the differences by hand. Some answers are worse, some are better, and some are two good answers to an unclear request.",
      ],
      callout:
        "Before you compare a new setup with the old one, measure how much the old one disagrees with itself. Not every difference is a fault.",
      chapter: "technique",
      id: "noise-in-the-baseline",
      label: "Measure the noise of the old setup first",
      lever: {
        goal: {
          found:
            "When the old setup disagrees with itself as often as with the cheaper model, the cheaper model adds no difference that you can measure. Measure this noise before you reject or accept a cheaper model.",
          reading: 0,
        },
        kind: "dial",
        min: 0,
        outcome: "Differences that the cheaper model adds",
        prompt:
          "The old setup disagrees with itself on {{value}} answers in a hundred.",
        readings: [
          18, 17, 16, 15, 14, 13, 12, 11, 10, 9, 8, 7, 6, 5, 4, 3, 2, 1, 0,
        ],
        scenes: [
          {
            from: 0,
            put: [
              model("model", {
                at: [3, 1],
                highlight: true,
                label: "Calls per turn",
                note: "cheaper one differs",
                tone: "red",
              }),
              packet("noise", "call", { label: "little noise", tone: "amber" }),
            ],
          },
          {
            from: 6,
            put: [
              model("model", {
                at: [3, 1],
                highlight: true,
                label: "Calls per turn",
                note: "some difference",
                tone: "amber",
              }),
              packet("noise", "call", { label: "more noise", tone: "amber" }),
            ],
          },
          {
            from: 18,
            put: [
              model("model", {
                at: [3, 1],
                highlight: true,
                label: "Calls per turn",
                note: "no difference",
                tone: "green",
              }),
              packet("noise", "call", { label: "all noise", tone: "amber" }),
            ],
          },
        ],
        start: 0,
        task: "The numbers are an example. The cheaper model differs from the old setup on eighteen answers in a hundred. Increase the noise of the old setup. Find the noise at which the cheaper model adds no difference.",
      },
      scene: scene(
        human("people", { at: [0, 1], block: "team", label: "Requests" }),
        queue("runs", {
          at: [1, 1],
          highlight: true,
          label: "Runs per request",
          level: 0.9,
          note: "same requests again",
        }),
        harness("harness", { at: [2, 1], label: "Turns per run" }),
        model("model", {
          at: [3, 1],
          highlight: true,
          label: "Calls per turn",
          note: "old against old",
          tone: "amber",
        }),
        contextWindow("input", {
          at: [4, 1],
          label: "Tokens per call",
          level: 0.35,
        }),
        queue("bill", { at: [5, 1], label: "Invoice", level: 0.45 }),
        repository("merged", { at: [1, 2], label: "Merged" }),
        queue("lost", { at: [2, 2], label: "Not merged", level: 0.6 }),
        link("start", "people", "runs", { label: "times" }),
        link("loop", "runs", "harness", { label: "times" }),
        link("call", "harness", "model", { label: "times" }),
        link("send", "model", "input", { label: "times" }),
        link("pay", "input", "bill", { label: "times price" }),
        link("landed", "runs", "merged", { label: "merged" }),
        link("dropped", "runs", "lost", { label: "paid for too" }),
        packet("noise", "call", { label: "noise", tone: "amber" })
      ),
    },
    {
      body: [
        {
          at: "runs",
          text: "Now the second example. A finance line matches supplier invoices to orders, and a clerk approves each match. Count the cost per approved match: the runs of the month, the rejected ones too, divided by the approved matches.",
        },
        {
          at: "clerk",
          text: "Then add the time of the clerk. She reads each match, and she reads the rejected ones too. Her time is on no model invoice, but the line cannot work without it.",
        },
        `Many people pay a fixed fee for each seat, and see the model cost only as a usage limit. One firm that measures engineering teams found that models were only ${fact("m08.ai-share-of-change")} of the cost of a merged change. Salaries were the rest.`,
      ],
      callout:
        "The cost per accepted result includes the person who accepts it. A cheap run that takes a long review is not a cheap result.",
      chapter: "insight",
      id: "the-reviewer-is-a-cost",
      label: "Cost per approved invoice match",
      lever: {
        goal: {
          found:
            "All three belong in the count. The rejected matches cost model runs, and each match costs minutes of the clerk, approved or not.",
          reading: "the full cost of one approved match",
        },
        kind: "switches",
        otherwise: "too low: a part of the cost is missing",
        outcome: "Cost per approved match",
        prompt: "Count in",
        rules: [
          {
            on: [0, 1, 2],
            reading: "the full cost of one approved match",
            scene: {
              put: [
                packet("one", "read", { label: "full cost", tone: "green" }),
              ],
            },
          },
          {
            off: [2],
            on: [0, 1],
            reading: "too low: the time of the clerk is missing",
            scene: {
              put: [
                human("clerk", {
                  at: [2, 1],
                  highlight: true,
                  label: "Clerk",
                  note: "not counted",
                  tone: "red",
                }),
                packet("one", "read", { label: "too low", tone: "red" }),
              ],
            },
          },
          {
            reading: "too low: a part of the cost is missing",
            scene: {
              put: [packet("one", "read", { label: "too low", tone: "red" })],
            },
          },
        ],
        switches: [
          {
            label: "Approved by the clerk",
            on: true,
            scene: {
              put: [
                repository("merged", {
                  at: [1, 2],
                  highlight: true,
                  label: "Approved",
                  note: "counted",
                  tone: "green",
                }),
              ],
            },
          },
          {
            label: "Rejected by the clerk",
            on: false,
            scene: {
              put: [
                queue("lost", {
                  at: [2, 2],
                  highlight: true,
                  label: "Rejected",
                  level: 0.4,
                  note: "counted",
                  tone: "red",
                }),
              ],
            },
          },
          {
            label: "Time of the clerk",
            on: false,
            scene: {
              put: [
                human("clerk", {
                  at: [2, 1],
                  highlight: true,
                  label: "Clerk",
                  note: "minutes counted",
                  tone: "green",
                }),
              ],
            },
          },
        ],
        task: "Switch on each cost that belongs to one approved match. Find the setting that gives the full cost.",
      },
      predict: {
        answer:
          "The time of the clerk. Each minute of review costs, and it is on no model invoice.",
        options: [
          "The tokens of each run, with a shorter context",
          "The time of the clerk who reviews each match",
          "The fee for each seat, with fewer runs each month",
        ],
        question:
          "A finance team pays a fixed fee for each seat. Which cost of an approved match can it still make smaller?",
        right: 1,
        wrong: [
          {
            at: 0,
            why: "With a fixed fee, fewer tokens do not decrease the bill. Tokens show only as a usage limit.",
          },
          {
            at: 2,
            why: "The fee for a seat stays the same with more or fewer runs. Fewer runs save nothing.",
          },
        ],
      },
      scene: scene(
        queue("inbox", { at: [0, 1], label: "Invoices", level: 0.6 }),
        queue("runs", {
          at: [1, 1],
          highlight: true,
          label: "Match runs",
          level: 0.8,
        }),
        queue("bill", {
          at: [1, 0],
          label: "Model cost",
          level: 0.3,
          note: "or a usage limit",
        }),
        human("clerk", {
          at: [2, 1],
          highlight: true,
          label: "Clerk",
          note: "minutes for each",
          tone: "amber",
        }),
        repository("merged", {
          at: [1, 2],
          label: "Approved",
          tone: "green",
        }),
        queue("lost", {
          at: [2, 2],
          label: "Rejected",
          level: 0.4,
          tone: "red",
        }),
        link("match", "inbox", "runs", { label: "agent matches" }),
        link("cost", "runs", "bill", { label: "uses" }),
        link("read", "runs", "clerk", { highlight: true, label: "each match" }),
        link("landed", "clerk", "merged", { label: "approves" }),
        link("dropped", "clerk", "lost", { label: "rejects" }),
        packet("one", "read", { label: "invoice match" })
      ),
    },
    {
      body: [
        "Spend on the model is a product: requests, runs per request, turns, calls, tokens and price. Measure each factor. Do not decrease requests, and work on the other factors.",
        "Cost figures from other companies count different things, and the companies report them themselves. Compare with your own past.",
        "Count the cost per accepted result, such as a merged change or an approved invoice match. You pay for failed runs too. Add the time of the reviewer, which can be the largest cost.",
      ],
      callout:
        "Next: the line now makes results faster than people can read them. Review is the bottleneck.",
      chapter: "recap",
      id: "recap",
      label: "What to keep",
      scene: scene(
        human("people", { at: [0, 1], block: "team", label: "Requests" }),
        queue("runs", { at: [1, 1], label: "Runs per request", level: 0.8 }),
        harness("harness", { at: [2, 1], label: "Turns per run" }),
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
    "How to divide the cost of a line into its parts, and which number tells you what an accepted result costs",
  title: "Cost per accepted result",
  volatility: "fast",
});
