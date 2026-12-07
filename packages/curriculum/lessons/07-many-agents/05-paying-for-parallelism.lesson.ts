import { scene } from "@factories/scene/build";
import {
  agent,
  guardrail,
  human,
  link,
  model,
  packet,
} from "@factories/scene/kit";
import { defineLesson } from "../../src/define-lesson.ts";
import { fact } from "../../src/facts.ts";

export default defineLesson({
  difficulty: "intermediate",
  id: "paying-for-parallelism",
  minutes: 9,
  module: "07-many-agents",
  recall: [
    {
      answer:
        "It grows with each agent. Each agent has its own context and reads its own copy of the instructions and the work. As a first estimate, count one more agent of cost for each agent.",
      options: [
        "It stays the same, because the job is the same",
        "It grows a little, as agents share their reading",
        "It grows with each agent that you add",
      ],
      question:
        "You go from one agent to five on the same job. What happens to the token cost?",
      right: 2,
      wrong: [
        {
          at: 0,
          why: "The job is the same, but five agents each read the instructions and the work. You pay for each of those contexts.",
        },
        {
          at: 1,
          why: "Agents do not share a context. Each agent has its own context, and you pay for each context.",
        },
      ],
    },
    {
      answer:
        "When a check catches its mistakes. A weaker model frequently makes more mistakes, and a mistake that passes costs more than the model saved.",
      options: [
        "When the planner reads each report",
        "When a check catches its mistakes",
        "When the planner runs on that model too",
      ],
      partly: [
        {
          at: 0,
          why: "The planner does catch a mistake that the report shows. But a report tells what the worker wrote about its work, and a wrong result can look right there.",
        },
      ],
      question:
        "A cheaper model does the narrow tasks of a team of agents. When does that really save money?",
      right: 1,
      wrong: [
        {
          at: 2,
          why: "The planner plans and judges, so it sets how good the result can be. A weaker planner makes the whole result worse.",
        },
      ],
    },
  ],
  reviewedAt: "2026-12-05",
  steps: [
    {
      body: [
        "Your team of agents rebuilt the shop: a planner, two workers that build and a reviewer that judges the result. The result is good.",
        "Then the bill arrives. You put it next to an earlier job that one agent did alone.",
      ],
      callout: "So far you counted time and mistakes. Now count tokens.",
      chapter: "setup",
      id: "the-team-did-the-job",
      label: "The team did the job",
      scene: scene(
        human("you", { at: [0, 1], note: "the bill" }),
        agent("lead", { at: [1, 1], label: "Planner" }),
        agent("h1", { at: [4, 0], label: "Worker" }),
        agent("h2", { at: [1, 2], label: "Worker" }),
        agent("h3", { at: [2, 3], label: "Reviewer" }),
        model("strong", { at: [4, 1], label: "Strongest model" }),
        link("ask", "you", "lead", { label: "the job" }),
        link("d-1", "lead", "h1", { label: "task" }),
        link("d-2", "lead", "h2", { label: "task" }),
        link("d-3", "lead", "h3", { label: "task" }),
        link("s-0", "lead", "strong", { label: "runs on" }),
        link("s-1", "h1", "strong", { label: "runs on" }),
        link("s-2", "h2", "strong", { label: "runs on" }),
        link("s-3", "h3", "strong", { label: "runs on" })
      ),
    },
    {
      body: [
        {
          at: "lead",
          text: "Each agent has its own context. Each one loads the instruction file, reads the same code and keeps its own history. One agent writes a handoff, and the next agent reads it again.",
        },
        {
          at: "strong",
          text: `One builder ran the same request with one agent, then with a planner, a builder and a reviewer. The team cost ${fact("m07.harness-cost-multiple")} as much. But the team ran for hours, not minutes, and did much more work.`,
        },
        `Another report from the same model maker compares agents with a chat. One agent used ${fact("m07.agent-token-multiple")} the tokens of a chat, and a team ${fact("m03.multi-agent-tokens")}. That is almost four times one agent, and the report gives no team size.`,
      ],
      callout:
        "Each agent reads its own copy of the world, so the cost grows with each agent. A longer run costs more again.",
      chapter: "problem",
      id: "every-agent-pays-for-its-window",
      label: "Every agent pays for its own context",
      lever: {
        goal: {
          found:
            "Each agent you add sends its own full context. As a first estimate, count one more agent of cost for each agent. No report measured this.",
          reading: 6,
        },
        kind: "dial",
        min: 1,
        outcome: "Cost against one agent",
        prompt: "Run the job with {{value}} agents.",
        readings: [1, 2, 3, 4, 5, 6],
        scenes: [
          {
            from: 1,
            put: [
              human("you", {
                at: [0, 1],
                highlight: true,
                note: "cost: one",
                tone: "green",
              }),
            ],
            take: ["h1", "h2", "h3"],
          },
          {
            from: 2,
            put: [
              human("you", { at: [0, 1], highlight: true, note: "cost: two" }),
            ],
            take: ["h2", "h3"],
          },
          {
            from: 3,
            put: [
              human("you", {
                at: [0, 1],
                highlight: true,
                note: "cost: three",
              }),
            ],
            take: ["h3"],
          },
          {
            from: 4,
            put: [
              human("you", {
                at: [0, 1],
                highlight: true,
                note: "cost: four",
                tone: "red",
              }),
            ],
          },
          {
            from: 5,
            put: [
              human("you", {
                at: [0, 1],
                highlight: true,
                note: "cost: five",
                tone: "red",
              }),
              agent("h4", { at: [0, 2], label: "Worker" }),
              link("d-4", "lead", "h4", { label: "task" }),
              link("s-4", "h4", "strong", {
                highlight: true,
                label: "runs on",
              }),
              packet("in-4", "s-4", { label: "all of it", tone: "red" }),
            ],
          },
          {
            from: 6,
            put: [
              human("you", {
                at: [0, 1],
                highlight: true,
                note: "cost: six",
                tone: "red",
              }),
              agent("h4", { at: [0, 2], label: "Worker" }),
              link("d-4", "lead", "h4", { label: "task" }),
              link("s-4", "h4", "strong", {
                highlight: true,
                label: "runs on",
              }),
              packet("in-4", "s-4", { label: "all of it", tone: "red" }),
              agent("h5", { at: [0, 3], label: "Worker" }),
              link("d-5", "lead", "h5", { label: "task" }),
              link("s-5", "h5", "strong", {
                highlight: true,
                label: "runs on",
              }),
              packet("in-5", "s-5", { label: "all of it", tone: "red" }),
            ],
          },
        ],
        start: 4,
        task: "The numbers are a first estimate, not a measured result. Make the team as large as you can. Then make it as small as you can. Look at the cost each time.",
        unit: "×",
      },
      scene: scene(
        human("you", { at: [0, 1], highlight: true, note: "the bill" }),
        agent("lead", { at: [1, 1], label: "Planner" }),
        agent("h1", { at: [4, 0], label: "Worker" }),
        agent("h2", { at: [1, 2], label: "Worker" }),
        agent("h3", { at: [2, 3], label: "Reviewer" }),
        model("strong", {
          at: [4, 1],
          highlight: true,
          label: "Strongest model",
          tone: "red",
        }),
        link("ask", "you", "lead", { label: "the job" }),
        link("d-1", "lead", "h1", { label: "task" }),
        link("d-2", "lead", "h2", { label: "task" }),
        link("d-3", "lead", "h3", { label: "task" }),
        link("s-0", "lead", "strong", { highlight: true, label: "runs on" }),
        link("s-1", "h1", "strong", { highlight: true, label: "runs on" }),
        link("s-2", "h2", "strong", { highlight: true, label: "runs on" }),
        link("s-3", "h3", "strong", { highlight: true, label: "runs on" }),
        packet("in-0", "s-0", { label: "all of it", tone: "red" }),
        packet("in-1", "s-1", { label: "all of it", tone: "red" }),
        packet("in-2", "s-2", { label: "all of it", tone: "red" }),
        packet("in-3", "s-3", { label: "all of it", tone: "red" })
      ),
    },
    {
      body: [
        "The provider caps how many requests and tokens your account may send to each model each minute. This is a rate limit. It counts for the whole account, not for each agent. With some providers, tokens read from the cache do not count.",
        {
          at: "limit",
          text: "Four agents use the one allowance. When the allowance is empty, the provider refuses the next request, and the request must wait. The agents stall together. Each other user of the account stalls too.",
        },
        "People who pay per seat see no bill for tokens. They meet the cost as a shared usage limit, and a team of agents reaches it sooner.",
      ],
      callout:
        "More agents on one model do not bring more allowance. They share one.",
      chapter: "problem",
      id: "the-limit-is-shared",
      label: "The limit is shared",
      predict: {
        answer:
          "All agents use one allowance. The limit counts for the account and the model, not for each agent, and nothing keeps a part for one agent.",
        options: [
          "A full allowance of its own",
          "What the other agents leave of it",
          "A fixed quarter of the allowance",
        ],
        question:
          "The provider limits how much your account may send to a model each minute. You now run four agents on that account and that model. What allowance does each agent have?",
        right: 1,
        wrong: [
          {
            at: 0,
            why: "The provider counts the account, not the agent. Four agents do not bring four allowances.",
          },
          {
            at: 2,
            why: "Nothing divides the allowance among the agents. One busy agent can use most of it, and then the others wait.",
          },
        ],
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        agent("lead", { at: [1, 1], label: "Planner", note: "waits" }),
        agent("h1", { at: [4, 0], label: "Worker", note: "waits" }),
        agent("h2", { at: [1, 2], label: "Worker", note: "waits" }),
        agent("h3", { at: [2, 3], label: "Reviewer", note: "waits" }),
        guardrail("limit", {
          at: [3, 1],
          highlight: true,
          label: "Rate limit",
          note: "empty",
          tone: "red",
        }),
        model("strong", { at: [4, 1], label: "Strongest model" }),
        link("ask", "you", "lead", { label: "the job" }),
        link("d-1", "lead", "h1", { label: "task" }),
        link("d-2", "lead", "h2", { label: "task" }),
        link("d-3", "lead", "h3", { label: "task" }),
        link("c-0", "lead", "limit", { label: "calls" }),
        link("c-1", "h1", "limit", { label: "calls" }),
        link("c-2", "h2", "limit", { label: "calls" }),
        link("c-3", "h3", "limit", { label: "calls" }),
        link("through", "limit", "strong", { dashed: true, label: "refused" }),
        packet("wait-1", "c-1", { at: 0.8, label: "wait", tone: "red" }),
        packet("wait-2", "c-2", { at: 0.8, label: "wait", tone: "red" })
      ),
    },
    {
      body: [
        {
          at: "cheap",
          text: "Models come in sizes. The strongest model costs the most for each token. A smaller model costs less.",
        },
        {
          at: "lead",
          text: "A lookup, a log to read or a narrow question seldom needs the strongest model. So the planner keeps the strongest model, and the workers get a cheaper one.",
        },
        "A provider frequently gives each model its own rate limit. Then the workers no longer use the allowance of the planner, and fewer agents stall.",
      ],
      callout:
        "Match the model to the task. Pay for the strongest only where the hard thinking happens.",
      chapter: "technique",
      id: "a-cheaper-model-for-helpers",
      label: "A cheaper model for the workers",
      lever: {
        goal: {
          found:
            "A plan needs judgment, and nobody checks it before the work starts. Keep the strongest model there.",
          reading: "the strongest model",
        },
        kind: "choice",
        options: [
          {
            label: "Find a name",
            reading: "a cheaper model",
            scene: {
              put: [
                packet("small", "through-cheap", {
                  label: "a name",
                  tone: "green",
                }),
              ],
            },
            spot: ["cheap"],
          },
          {
            label: "Read a log",
            reading: "a cheaper model",
            scene: {
              put: [
                packet("small", "through-cheap", {
                  label: "a log",
                  tone: "green",
                }),
              ],
            },
            spot: ["cheap"],
          },
          {
            label: "Plan the rebuild",
            reading: "the strongest model",
            scene: {
              put: [
                model("strong", {
                  at: [4, 1],
                  highlight: true,
                  label: "Strongest model",
                  note: "needs judgment",
                }),
                link("through", "limit", "strong", {
                  highlight: true,
                  label: "the lead",
                }),
                packet("plan", "through", { label: "the plan", tone: "amber" }),
              ],
              take: ["small"],
            },
            spot: ["strong"],
          },
        ],
        outcome: "Give this task to",
        prompt: "The task is",
        task: "Pick each task. Find the task that needs the strongest model.",
      },
      predict: {
        answer:
          "Run the workers on a cheaper model. A narrow task with a clear answer seldom needs the strongest one.",
        options: [
          "Give each worker a shorter task",
          "Run the workers on a cheaper model",
          "Run fewer workers, with more tasks each",
        ],
        partly: [
          {
            at: 2,
            why: "Fewer workers means fewer contexts to pay for. But each worker that stays still pays the highest price for a simple task.",
          },
        ],
        question:
          "Each worker runs on the strongest model. The tasks of the workers are narrow: find this, check that. The planner stays as it is. What do you change to pay less for the same tasks?",
        right: 1,
        wrong: [
          {
            at: 0,
            why: "The tasks are narrow already. Most of the cost is the context that a worker reads, at the price of the strongest model.",
          },
        ],
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        agent("lead", { at: [1, 1], label: "Planner" }),
        agent("h1", { at: [4, 0], label: "Worker" }),
        agent("h2", { at: [1, 2], label: "Worker" }),
        agent("h3", { at: [2, 3], label: "Reviewer" }),
        guardrail("limit", { at: [3, 1], label: "Rate limit" }),
        model("strong", { at: [4, 1], label: "Strongest model" }),
        model("cheap", {
          at: [3, 2],
          highlight: true,
          label: "Cheaper model",
          tone: "green",
        }),
        link("ask", "you", "lead", { label: "the job" }),
        link("d-1", "lead", "h1", { label: "task" }),
        link("d-2", "lead", "h2", { label: "task" }),
        link("d-3", "lead", "h3", { label: "task" }),
        link("c-0", "lead", "limit", { label: "calls" }),
        link("c-1", "h1", "limit", { label: "calls" }),
        link("c-2", "h2", "limit", { label: "calls" }),
        link("c-3", "h3", "limit", { label: "calls" }),
        link("through", "limit", "strong", { label: "the lead" }),
        link("through-cheap", "limit", "cheap", {
          highlight: true,
          label: "the workers",
        }),
        packet("small", "through-cheap", {
          label: "narrow task",
          tone: "green",
        })
      ),
    },
    {
      body: [
        {
          at: "h1",
          text: "The saving has a price. A weaker model frequently makes more mistakes. The planner reads the report of a worker, not its work. Thus a mistake can pass and nobody sees it.",
        },
        "So give a cheaper model narrow tasks with a result that you can check. Keep the judgment with the strong model.",
      ],
      callout: "A cheap model is cheap only if someone catches its mistakes.",
      chapter: "trade-off",
      id: "a-weak-helper",
      label: "A weak worker hides its mistakes",
      scene: scene(
        human("you", { at: [0, 1] }),
        agent("lead", { at: [1, 1], label: "Planner", note: "trusts it" }),
        agent("h1", {
          at: [4, 0],
          highlight: true,
          label: "Worker",
          note: "wrong",
          tone: "red",
        }),
        agent("h2", { at: [1, 2], label: "Worker" }),
        agent("h3", { at: [2, 3], label: "Reviewer" }),
        guardrail("limit", { at: [3, 1], label: "Rate limit" }),
        model("strong", { at: [4, 1], label: "Strongest model" }),
        model("cheap", {
          note: "a mistake",
          at: [3, 2],
          label: "Cheaper model",
          tone: "amber",
        }),
        link("ask", "you", "lead", { label: "the job" }),
        link("back-1", "h1", "lead", { highlight: true, label: "report" }),
        link("d-2", "lead", "h2", { label: "task" }),
        link("d-3", "lead", "h3", { label: "task" }),
        link("c-0", "lead", "limit", { label: "calls" }),
        link("c-1", "h1", "limit", { label: "calls" }),
        link("c-2", "h2", "limit", { label: "calls" }),
        link("c-3", "h3", "limit", { label: "calls" }),
        link("through", "limit", "strong", { label: "the lead" }),
        link("through-cheap", "limit", "cheap", { label: "the workers" }),
        packet("mistake", "back-1", { label: "a mistake", tone: "red" })
      ),
    },
    {
      body: [
        {
          at: "lead",
          text: `One research team tested teams on hard coding tasks. A strong planner with cheap workers did about as well as a team of strong agents, for ${fact("m07.strong-planner-saving")}. A weaker planner with the same workers did worse than the strong model alone.`,
        },
        {
          at: "h3",
          text: "So give each token a job. Some tokens do the work. Some advise the worker before its next step. Some grade the result against a list of criteria, and return it until it passes.",
        },
        "Compare two setups only at the same budget. A larger budget can make any setup look better.",
      ],
      callout:
        "The planner sets the ceiling, and the workers set the price. Give each part of the budget a job: do the work, advise, or grade.",
      chapter: "technique",
      id: "tokens-with-jobs",
      label: "A strong planner, and tokens with jobs",
      predict: {
        answer:
          "The strong planner with cheap workers. In one test on hard coding tasks, that team did about as well as a team of strong agents. The planner plans and judges, so it sets how good the result can be.",
        options: [
          "The strong planner with cheap workers",
          "The cheap planner with strong workers",
          "Neither: equal cost, equal result",
        ],
        question:
          "Two teams cost about the same. One has a strong planner and cheap workers. The other has a cheap planner and strong workers. Which team do you expect to give the better result?",
        right: 0,
        wrong: [
          {
            at: 1,
            why: "Strong workers most often follow the plan that they get. In one test, a weaker planner made the result worse. That test did not try a cheap planner with strong workers.",
          },
          {
            at: 2,
            why: "The same budget can buy different results. It matters which part of the team gets the strong model.",
          },
        ],
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        agent("lead", {
          at: [1, 1],
          highlight: true,
          label: "Planner",
          note: "sets the ceiling",
          tone: "green",
        }),
        agent("h1", { at: [4, 0], label: "Worker", note: "does the work" }),
        agent("h2", { at: [1, 2], label: "Adviser", note: "advises" }),
        agent("h3", {
          at: [2, 3],
          highlight: true,
          label: "Reviewer",
          note: "grades",
        }),
        guardrail("limit", { at: [3, 1], label: "Rate limit" }),
        model("strong", { at: [4, 1], label: "Strongest model" }),
        model("cheap", { at: [3, 2], label: "Cheaper model" }),
        link("ask", "you", "lead", { label: "the job" }),
        link("d-1", "lead", "h1", { label: "task" }),
        link("d-2", "lead", "h2", { label: "task" }),
        link("d-3", "lead", "h3", { label: "task" }),
        link("advice", "h2", "h1", { label: "advice" }),
        link("grade", "h3", "h1", {
          highlight: true,
          label: "back until it passes",
        }),
        link("c-0", "lead", "limit", { label: "calls" }),
        link("c-1", "h1", "limit", { label: "calls" }),
        link("c-2", "h2", "limit", { label: "calls" }),
        link("c-3", "h3", "limit", { label: "calls" }),
        link("through", "limit", "strong", { label: "the lead" }),
        link("through-cheap", "limit", "cheap", { label: "the workers" })
      ),
    },
    {
      body: [
        {
          at: "h1",
          text: "There is a second way to pay less: fewer parts. In this shop, one worker now does the work of two, and the team still does the job.",
        },
        "You know this from the lesson on harness parts that are guesses. A team of agents is the same kind of guess. Each agent is a guess about what one model cannot do alone.",
        "The builder of the three-agent setup tested that guess with a newer model. It removed the fixed rounds of work, and the setup still worked.",
      ],
      callout:
        "Each extra agent costs a full context. Test again with each new model whether you still need it.",
      chapter: "technique",
      id: "take-parts-away",
      label: "Remove parts",
      scene: scene(
        human("you", { at: [0, 1] }),
        agent("lead", { at: [1, 1], label: "Planner" }),
        agent("h1", {
          at: [4, 0],
          highlight: true,
          label: "Worker",
          note: "does both",
          tone: "green",
        }),
        agent("h3", { at: [2, 3], label: "Reviewer" }),
        guardrail("limit", { at: [3, 1], label: "Rate limit", tone: "green" }),
        model("strong", { at: [4, 1], label: "Strongest model" }),
        model("cheap", { at: [3, 2], label: "Cheaper model" }),
        link("ask", "you", "lead", { label: "the job" }),
        link("d-1", "lead", "h1", { label: "task" }),
        link("d-3", "lead", "h3", { label: "task" }),
        link("c-0", "lead", "limit", { label: "calls" }),
        link("c-1", "h1", "limit", { label: "calls" }),
        link("c-3", "h3", "limit", { label: "calls" }),
        link("through", "limit", "strong", { label: "the lead" }),
        link("through-cheap", "limit", "cheap", { label: "the workers" })
      ),
    },
    {
      body: [
        "Look once more at the two runs of the same request. The cheap run by one agent had a flaw: the main feature of the app did not work. The costly team run worked.",
        "So the number to watch is the cost of a result you can use, not the cost of a run.",
        "The makers of such teams also say when a team is worth its cost. The job is wide, its pieces are separate, and the result has enough value. A small fix is not that job.",
      ],
      callout:
        "Ask what a usable result costs. Then ask whether the task is worth that much.",
      chapter: "insight",
      id: "the-cost-of-a-good-result",
      label: "Count the cost of a good result",
      lever: {
        goal: {
          found:
            "A wide job with separate pieces lets each agent work alone. Then the result can be worth the larger bill.",
          reading: "a team can be worth its cost",
        },
        kind: "choice",
        options: [
          {
            label: "A small fix",
            reading: "one agent is enough",
            scene: {
              put: [
                human("you", {
                  at: [0, 1],
                  highlight: true,
                  note: "one agent",
                  tone: "green",
                }),
                agent("lead", {
                  at: [1, 1],
                  label: "Planner",
                  note: "small fix",
                }),
              ],
              take: ["h1", "h3"],
            },
          },
          {
            label: "Many supplier summaries",
            reading: "a team can be worth its cost",
            scene: {
              put: [
                human("you", {
                  at: [0, 1],
                  highlight: true,
                  note: "worth it",
                  tone: "green",
                }),
                packet("piece-1", "d-1", { label: "a summary", tone: "green" }),
                packet("piece-3", "d-3", { label: "a summary", tone: "green" }),
              ],
            },
          },
          {
            label: "One long, linked change",
            reading: "one agent is enough",
            scene: {
              put: [
                human("you", {
                  at: [0, 1],
                  highlight: true,
                  note: "one agent",
                  tone: "green",
                }),
                agent("lead", {
                  at: [1, 1],
                  label: "Planner",
                  note: "linked change",
                }),
              ],
              take: ["h1", "h3"],
            },
          },
          {
            label: "A wide, split rebuild",
            reading: "a team can be worth its cost",
            scene: {
              put: [
                human("you", {
                  at: [0, 1],
                  highlight: true,
                  note: "worth it",
                  tone: "green",
                }),
                packet("piece-1", "d-1", { label: "own piece", tone: "green" }),
                packet("piece-3", "d-3", { label: "own piece", tone: "green" }),
              ],
            },
          },
        ],
        outcome: "Who does it",
        prompt: "The job is",
        task: "Pick each job. Find the jobs that are worth a team, and look at what they share.",
      },
      scene: scene(
        human("you", { at: [0, 1], highlight: true, note: "worth it?" }),
        agent("lead", { at: [1, 1], label: "Planner" }),
        agent("h1", { at: [4, 0], label: "Worker" }),
        agent("h3", { at: [2, 3], label: "Reviewer" }),
        guardrail("limit", { at: [3, 1], label: "Rate limit" }),
        model("strong", { at: [4, 1], label: "Strongest model" }),
        model("cheap", { at: [3, 2], label: "Cheaper model" }),
        link("ask", "you", "lead", { highlight: true, label: "the job" }),
        link("d-1", "lead", "h1", { label: "task" }),
        link("d-3", "lead", "h3", { label: "task" }),
        link("c-0", "lead", "limit", { label: "calls" }),
        link("c-1", "h1", "limit", { label: "calls" }),
        link("c-3", "h3", "limit", { label: "calls" }),
        link("through", "limit", "strong", { label: "the lead" }),
        link("through-cheap", "limit", "cheap", { label: "the workers" })
      ),
    },
    {
      body: [
        "Each agent pays for its own context, so a team costs a multiple of one agent. All agents share one rate limit.",
        "Cheaper models for narrow worker tasks cut the bill, if something checks their results.",
        "Remove agents when a better model no longer needs them. Judge the cost per usable result.",
      ],
      callout:
        "Next: from a request to a proposed change, while nobody watches the agent.",
      chapter: "recap",
      id: "recap",
      label: "What to keep",
      scene: scene(
        human("you", { at: [0, 1] }),
        agent("lead", { at: [1, 1], label: "Planner" }),
        agent("h1", { at: [4, 0], label: "Worker" }),
        agent("h3", { at: [2, 3], label: "Reviewer" }),
        guardrail("limit", { at: [3, 1], label: "Rate limit" }),
        model("strong", { at: [4, 1], label: "Strongest model" }),
        model("cheap", { at: [3, 2], label: "Cheaper model" }),
        link("ask", "you", "lead", { label: "the job" }),
        link("d-1", "lead", "h1", { label: "task" }),
        link("d-3", "lead", "h3", { label: "task" }),
        link("c-0", "lead", "limit", { label: "calls" }),
        link("c-1", "h1", "limit", { label: "calls" }),
        link("c-3", "h3", "limit", { label: "calls" }),
        link("through", "limit", "strong", { label: "the lead" }),
        link("through-cheap", "limit", "cheap", { label: "the workers" })
      ),
    },
  ],
  subtitle: "What a team of agents costs, and two ways to pay less",
  title: "Paying for parallelism",
  volatility: "fast",
});
