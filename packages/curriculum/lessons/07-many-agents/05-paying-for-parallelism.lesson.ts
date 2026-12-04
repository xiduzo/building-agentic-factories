import { scene } from "@factories/scene/build";
import { agent, gate, human, link, model, packet } from "@factories/scene/kit";
import { defineLesson } from "../../src/define-lesson.ts";
import { fact } from "../../src/facts.ts";

export default defineLesson({
  difficulty: "intermediate",
  id: "paying-for-parallelism",
  metrics: [
    { id: "agents", label: "Agents" },
    { id: "cost", label: "Cost against one agent", unit: "×" },
    { id: "stalled", label: "Agents stalled at the limit" },
    { id: "strong", label: "Agents on the strongest model" },
  ],
  minutes: 9,
  module: "07-many-agents",
  reviewedAt: "2026-12-04",
  steps: [
    {
      body: [
        "Your team of agents rebuilt the shop: a lead that plans, two workers that build and a reviewer that checks. The result is good.",
        "Then the bill arrives. You put it next to an earlier job that one agent did alone.",
      ],
      callout: "So far you counted time and mistakes. Now count tokens.",
      changed: [],
      chapter: "setup",
      id: "the-team-did-the-job",
      label: "The team did the job",
      metrics: { agents: 4, cost: "?", stalled: 0, strong: 4 },
      scene: scene(
        human("you", { at: [0, 1], note: "the bill" }),
        agent("lead", { at: [1, 1], label: "Lead" }),
        agent("h1", { at: [2, 0], label: "Worker" }),
        agent("h2", { at: [2, 2], label: "Worker" }),
        agent("h3", { at: [2, 3], label: "Reviewer" }),
        model("strong", { at: [4, 1], label: "Strongest model" }),
        link("ask", "you", "lead", { label: "the job" }),
        link("d-1", "lead", "h1", { label: "task" }),
        link("d-2", "lead", "h2", { label: "task" }),
        link("d-3", "lead", "h3", { label: "task" }),
        link("s-0", "lead", "strong", { label: "calls" }),
        link("s-1", "h1", "strong", { label: "calls" }),
        link("s-2", "h2", "strong", { label: "calls" }),
        link("s-3", "h3", "strong", { label: "calls" })
      ),
    },
    {
      body: [
        {
          at: "lead",
          text: "Each agent has its own context window. Each one loads the instruction file, reads the same code and keeps its own history. One agent writes a handoff, and the next agent reads it again.",
        },
        {
          at: "strong",
          text: `One builder ran the same request twice: with one agent, then with a planner, a builder and a checker. The team cost ${fact("m07.harness-cost-multiple")} as much. Another builder reports that a lead with helpers used ${fact("m07.research-token-multiple")} the tokens of a plain chat.`,
        },
        "Both figures come from the company that makes the model. Each figure describes one case.",
      ],
      callout:
        "Tokens multiply with every agent, because every agent reads its own copy of the world.",
      changed: [
        "Every agent sends its own full context",
        "The bill multiplies",
      ],
      chapter: "problem",
      id: "every-agent-pays-for-its-window",
      label: "Every agent pays for its own window",
      lever: {
        goal: {
          found:
            "Each agent you add sends its own full context. The cost grows with the team, and the job stays the same size.",
          reading: 33,
        },
        kind: "dial",
        min: 1,
        outcome: "Cost against one agent",
        prompt: "Run the job with {{value}} agents.",
        readings: [1, 7, 14, 20, 27, 33],
        start: 4,
        task: "The numbers are an example. Make the team as large as you can. Then make it as small as you can. Look at the cost each time.",
        unit: "×",
      },
      metrics: { agents: 4, cost: 20, stalled: 0, strong: 4 },
      scene: scene(
        human("you", { at: [0, 1], highlight: true, note: "the bill" }),
        agent("lead", { at: [1, 1], label: "Lead" }),
        agent("h1", { at: [2, 0], label: "Worker" }),
        agent("h2", { at: [2, 2], label: "Worker" }),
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
        link("s-0", "lead", "strong", { highlight: true, label: "calls" }),
        link("s-1", "h1", "strong", { highlight: true, label: "calls" }),
        link("s-2", "h2", "strong", { highlight: true, label: "calls" }),
        link("s-3", "h3", "strong", { highlight: true, label: "calls" }),
        packet("in-0", "s-0", { label: "all of it", tone: "red" }),
        packet("in-1", "s-1", { label: "all of it", tone: "red" }),
        packet("in-2", "s-2", { label: "all of it", tone: "red" }),
        packet("in-3", "s-3", { label: "all of it", tone: "red" })
      ),
    },
    {
      body: [
        "The provider of the model caps how many requests and tokens your account may send each minute. This is a rate limit. It counts for the whole account, not for each agent.",
        {
          at: "limit",
          text: "Four agents use the one allowance. When the allowance is empty, the provider refuses the next request, and the request must wait. The agents stall together. Each other user of the account stalls too.",
        },
      ],
      callout: "More agents do not bring more allowance. They share one.",
      changed: [
        "A rate limit stands before the model",
        "The allowance is used up",
        "All agents wait",
      ],
      chapter: "problem",
      id: "the-limit-is-shared",
      label: "The limit is shared",
      metrics: { agents: 4, cost: 20, stalled: 4, strong: 4 },
      predict: {
        answer:
          "All agents share one allowance. The limit counts for the account, not for each agent.",
        options: [
          "Each agent gets an allowance of its own",
          "All agents share one allowance",
          "The lead gets the largest share",
        ],
        question:
          "The provider limits how much your account may send each minute. You now run four agents on that account. How much allowance does each agent get?",
        right: 1,
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        agent("lead", { at: [1, 1], label: "Lead", note: "waiting" }),
        agent("h1", { at: [2, 0], label: "Worker", note: "waiting" }),
        agent("h2", { at: [2, 2], label: "Worker", note: "waiting" }),
        agent("h3", { at: [2, 3], label: "Reviewer", note: "waiting" }),
        gate("limit", {
          at: [3, 1],
          highlight: true,
          label: "Rate limit",
          note: "used up",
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
          text: "A lookup, a log to read or a narrow check seldom needs the strongest model. So the lead keeps the strongest model, and the helpers get a cheaper one.",
        },
        "A large company that tracked its spending calls this the setting that saved it the most. It gives no figure.",
      ],
      callout:
        "Match the model to the task. Pay for the strongest only where the hard thinking happens.",
      changed: [
        "A cheaper model appears",
        "The helpers call the cheaper model",
        "Only the lead stays on the strongest",
      ],
      chapter: "technique",
      id: "a-cheaper-model-for-helpers",
      label: "A cheaper model for the helpers",
      lever: {
        goal: {
          found:
            "A plan needs judgement, and nobody checks it before the work starts. Keep the strongest model there.",
          reading: "the strongest model",
        },
        kind: "choice",
        options: [
          {
            label: "Look up a name",
            reading: "a cheaper model",
            spot: ["cheap"],
          },
          { label: "Read a log", reading: "a cheaper model", spot: ["cheap"] },
          {
            label: "Plan the rebuild",
            reading: "the strongest model",
            spot: ["strong"],
          },
        ],
        outcome: "Give this task to",
        prompt: "The task is",
        task: "Pick each task. Find the task that needs the strongest model.",
      },
      metrics: { agents: 4, cost: 9, stalled: 2, strong: 1 },
      predict: {
        answer:
          "Run the helpers on a cheaper model. A narrow task with a clear answer seldom needs the strongest one.",
        options: [
          "Give the helpers shorter tasks",
          "Run the helpers on a cheaper model",
          "Let the lead do the narrow tasks too",
        ],
        right: 1,
        question:
          "Every helper runs on the strongest model. Their tasks are narrow: look this up, check that. Where could you save without touching the lead?",
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        agent("lead", { at: [1, 1], label: "Lead" }),
        agent("h1", { at: [2, 0], label: "Worker" }),
        agent("h2", { at: [2, 2], label: "Worker" }),
        agent("h3", { at: [2, 3], label: "Reviewer" }),
        gate("limit", { at: [3, 1], label: "Rate limit" }),
        model("strong", { at: [4, 1], label: "Strongest model" }),
        model("cheap", {
          at: [4, 2],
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
          label: "the helpers",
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
          text: "The saving has a price. A weaker model makes more mistakes. The lead reads the report of a helper, not its work. Thus a mistake can pass and nobody sees it.",
        },
        "One builder tried a small model that asks a stronger one for help when a task is hard. With a weak small model it did not work: the result was never better than the small model allowed.",
        "So give a cheaper model narrow tasks with a result that you can check. Keep the judgement with the strong model.",
      ],
      callout: "A cheap model is cheap only if someone catches its mistakes.",
      changed: [
        "A helper on the cheaper model reports a mistake",
        "The lead builds on it",
      ],
      chapter: "trade-off",
      id: "a-weak-helper",
      label: "A weak helper sets the ceiling",
      metrics: { agents: 4, cost: 11, stalled: 2, strong: 1 },
      scene: scene(
        human("you", { at: [0, 1] }),
        agent("lead", { at: [1, 1], label: "Lead", note: "trusts it" }),
        agent("h1", {
          at: [2, 0],
          highlight: true,
          label: "Worker",
          note: "wrong",
          tone: "red",
        }),
        agent("h2", { at: [2, 2], label: "Worker" }),
        agent("h3", { at: [2, 3], label: "Reviewer" }),
        gate("limit", { at: [3, 1], label: "Rate limit" }),
        model("strong", { at: [4, 1], label: "Strongest model" }),
        model("cheap", { at: [4, 2], label: "Cheaper model", tone: "amber" }),
        link("ask", "you", "lead", { label: "the job" }),
        link("back-1", "h1", "lead", { highlight: true, label: "report" }),
        link("d-2", "lead", "h2", { label: "task" }),
        link("d-3", "lead", "h3", { label: "task" }),
        link("c-0", "lead", "limit", { label: "calls" }),
        link("c-1", "h1", "limit", { label: "calls" }),
        link("c-2", "h2", "limit", { label: "calls" }),
        link("c-3", "h3", "limit", { label: "calls" }),
        link("through", "limit", "strong", { label: "the lead" }),
        link("through-cheap", "limit", "cheap", { label: "the helpers" }),
        packet("mistake", "back-1", { label: "a mistake", tone: "red" })
      ),
    },
    {
      body: [
        {
          at: "h1",
          text: "There is a second way to pay less: fewer agents. Here, one worker does the work of two. Someone added each part because the model could not do something alone. Models improve, and that reason can go away.",
        },
        "The builder of the three-agent setup tried this with a newer model. They removed the fixed rounds of work and the fresh starts between them. The planner and one check at the end stayed, and the setup still worked.",
        "Other builders report the same. One removed a merging agent. One removed check-ins that newer models do not need.",
      ],
      callout:
        "Every part of a harness is a guess about what the model cannot do. Test that guess again with each new model.",
      changed: ["One worker is removed", "The team still does the job"],
      chapter: "technique",
      id: "take-parts-away",
      label: "Take parts away",
      metrics: { agents: 3, cost: 7, stalled: 0, strong: 1 },
      scene: scene(
        human("you", { at: [0, 1] }),
        agent("lead", { at: [1, 1], label: "Lead" }),
        agent("h1", {
          at: [2, 0],
          highlight: true,
          label: "Worker",
          note: "does both",
          tone: "green",
        }),
        agent("h3", { at: [2, 3], label: "Reviewer" }),
        gate("limit", { at: [3, 1], label: "Rate limit", tone: "green" }),
        model("strong", { at: [4, 1], label: "Strongest model" }),
        model("cheap", { at: [4, 2], label: "Cheaper model" }),
        link("ask", "you", "lead", { label: "the job" }),
        link("d-1", "lead", "h1", { label: "task" }),
        link("d-3", "lead", "h3", { label: "task" }),
        link("c-0", "lead", "limit", { label: "calls" }),
        link("c-1", "h1", "limit", { label: "calls" }),
        link("c-3", "h3", "limit", { label: "calls" }),
        link("through", "limit", "strong", { label: "the lead" }),
        link("through-cheap", "limit", "cheap", { label: "the helpers" })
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
      changed: [
        "Nothing new in the drawing: look at what you get for the bill",
      ],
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
          { label: "A small fix", reading: "one agent is enough" },
          {
            label: "One long, linked change",
            reading: "one agent is enough",
          },
          {
            label: "A wide, split rebuild",
            reading: "a team can be worth its cost",
          },
        ],
        outcome: "Who does it",
        prompt: "The job is",
        task: "Pick each job. Find the job that is worth a team.",
      },
      metrics: { agents: 3, cost: 7, stalled: 0, strong: 1 },
      scene: scene(
        human("you", { at: [0, 1], highlight: true, note: "worth it?" }),
        agent("lead", { at: [1, 1], label: "Lead" }),
        agent("h1", { at: [2, 0], label: "Worker" }),
        agent("h3", { at: [2, 3], label: "Reviewer" }),
        gate("limit", { at: [3, 1], label: "Rate limit" }),
        model("strong", { at: [4, 1], label: "Strongest model" }),
        model("cheap", { at: [4, 2], label: "Cheaper model" }),
        link("ask", "you", "lead", { highlight: true, label: "the job" }),
        link("d-1", "lead", "h1", { label: "task" }),
        link("d-3", "lead", "h3", { label: "task" }),
        link("c-0", "lead", "limit", { label: "calls" }),
        link("c-1", "h1", "limit", { label: "calls" }),
        link("c-3", "h3", "limit", { label: "calls" }),
        link("through", "limit", "strong", { label: "the lead" }),
        link("through-cheap", "limit", "cheap", { label: "the helpers" })
      ),
    },
    {
      body: [
        "Each agent pays for its own window, so a team costs a multiple of one agent. All agents share one rate limit.",
        "Cheaper models for narrow helper tasks cut the bill, as long as their results are checked.",
        "Remove parts when a better model no longer needs them. Judge the cost per usable result.",
      ],
      callout:
        "Next: the factory line. It starts when a chat message becomes a pull request.",
      changed: [],
      chapter: "recap",
      id: "recap",
      label: "What to keep",
      metrics: { agents: 3, cost: 7, stalled: 0, strong: 1 },
      scene: scene(
        human("you", { at: [0, 1] }),
        agent("lead", { at: [1, 1], label: "Lead" }),
        agent("h1", { at: [2, 0], label: "Worker" }),
        agent("h3", { at: [2, 3], label: "Reviewer" }),
        gate("limit", { at: [3, 1], label: "Rate limit" }),
        model("strong", { at: [4, 1], label: "Strongest model" }),
        model("cheap", { at: [4, 2], label: "Cheaper model" }),
        link("ask", "you", "lead", { label: "the job" }),
        link("d-1", "lead", "h1", { label: "task" }),
        link("d-3", "lead", "h3", { label: "task" }),
        link("c-0", "lead", "limit", { label: "calls" }),
        link("c-1", "h1", "limit", { label: "calls" }),
        link("c-3", "h3", "limit", { label: "calls" }),
        link("through", "limit", "strong", { label: "the lead" }),
        link("through-cheap", "limit", "cheap", { label: "the helpers" })
      ),
    },
  ],
  subtitle: "What a team of agents costs, and two ways to pay less",
  title: "Paying for parallelism",
  volatility: "fast",
});
