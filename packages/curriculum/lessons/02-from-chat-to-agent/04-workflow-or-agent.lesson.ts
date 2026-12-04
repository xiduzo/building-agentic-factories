import { scene } from "@factories/scene/build";
import {
  app,
  gate,
  human,
  link,
  model,
  packet,
  station,
  tool,
} from "@factories/scene/kit";
import { defineLesson } from "../../src/define-lesson.ts";

export default defineLesson({
  difficulty: "beginner",
  id: "workflow-or-agent",
  metrics: [
    { id: "calls", label: "Model calls per mail" },
    { id: "same", label: "Same route every time" },
    { id: "fits", label: "Mails it can handle" },
  ],
  minutes: 9,
  module: "02-from-chat-to-agent",
  reviewedAt: "2026-12-04",
  steps: [
    {
      body: [
        "Each morning, customer mails wait for an answer. Your agent takes one mail at a time. It reads the mail, looks up the order and drafts a reply for you.",
        "It is an agent as you know it. The model chooses each next step, and the harness does that step.",
      ],
      callout: "The job is the same each day. Remember that.",
      changed: [],
      chapter: "setup",
      id: "the-same-job-every-morning",
      label: "The same job every morning",
      metrics: { calls: 3, fits: "any", same: "—" },
      scene: scene(
        human("you", { at: [0, 1] }),
        app("harness", { at: [1, 1], block: "rack", label: "Harness" }),
        model("model", { at: [2, 0] }),
        tool("orders", { at: [2, 2], block: "table", label: "Order system" }),
        link("ask", "you", "harness", { label: "mail" }),
        link("call", "harness", "model", { label: "call" }),
        link("run", "harness", "orders", { label: "runs" }),
        packet("mail", "ask", { label: "a mail" })
      ),
    },
    {
      body: [
        {
          at: "model",
          text: "On Monday a mail takes three model calls. On Tuesday a similar mail takes nine: the model looks up the order two times and writes its draft again.",
        },
        {
          at: "orders",
          text: "In one run the model skips the order and drafts from the mail alone. The reply is wrong.",
        },
        "You cannot say before a run what a mail costs, how long it takes or which steps it gets.",
      ],
      callout:
        "When the model chooses the steps, the route can differ on every run.",
      changed: ["The model takes a longer route", "One run skips the order"],
      chapter: "problem",
      id: "same-job-different-route",
      label: "Same job, different route",
      metrics: { calls: "3 to 9", fits: "any", same: "no" },
      predict: {
        answer:
          "No. The model chooses the steps again on every run, and nothing fixes their order. The route can differ.",
        options: [
          "Yes, the same job gets the same steps",
          "No, the route can differ on every run",
          "Yes, the harness keeps the order",
        ],
        question:
          "The model chooses each next step. Two similar mails arrive on two days. Do they get the same steps?",
        right: 1,
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        app("harness", { at: [1, 1], block: "rack", label: "Harness" }),
        model("model", {
          at: [2, 0],
          highlight: true,
          note: "which step now?",
          tone: "red",
        }),
        tool("orders", { at: [2, 2], block: "table", label: "Order system" }),
        link("ask", "you", "harness", { label: "mail" }),
        link("call", "harness", "model", { highlight: true, label: "call" }),
        link("run", "harness", "orders", { dashed: true, label: "sometimes" }),
        packet("again", "call", { label: "again", tone: "red" })
      ),
    },
    {
      body: [
        {
          at: "model",
          text: "In an agent the model owns the order of the steps. That is worth its price when nobody can know the steps before the work starts.",
        },
        "Here you do know the steps. Every mail needs the same three things: sort it by kind, look up the order, draft the reply. The model chooses a route that you can write yourself.",
      ],
      callout:
        "Ask of any system: who decides the next step, the model or your code?",
      changed: [
        "Nothing new in the drawing: look at who chooses the next step",
      ],
      chapter: "insight",
      id: "who-owns-the-order",
      label: "Who owns the order of the steps",
      metrics: { calls: "3 to 9", fits: "any", same: "no" },
      scene: scene(
        human("you", { at: [0, 1] }),
        app("harness", {
          at: [1, 1],
          block: "rack",
          label: "Harness",
          note: "carries out",
        }),
        model("model", { at: [2, 0], highlight: true, note: "chooses" }),
        tool("orders", { at: [2, 2], block: "table", label: "Order system" }),
        link("ask", "you", "harness", { label: "mail" }),
        link("call", "harness", "model", { label: "call" }),
        link("run", "harness", "orders", { dashed: true, label: "sometimes" })
      ),
    },
    {
      body: [
        "Put the order of the steps in the program. Step one calls the model one time: what kind of mail is this? Step two is plain code that looks up the order. Step three calls the model one more time: draft the reply.",
        {
          at: "model",
          text: "This is a workflow. The code decides what happens next. The model fills in the steps that need a reader or a writer, and it never chooses the route.",
        },
      ],
      callout:
        "In a workflow, code fixes the steps and the model fills them in. In an agent the model chooses the steps.",
      changed: [
        "The harness becomes three fixed steps",
        "Each step that needs the model calls it one time",
        "Plain code looks up the order",
      ],
      chapter: "technique",
      id: "write-the-steps-in-code",
      label: "Write the steps in code",
      metrics: { calls: 2, fits: "—", same: "yes" },
      predict: {
        answer:
          "Write the order in the program. Code calls the model for one step at a time, and the model does not choose the next step.",
        options: [
          "Write the order of the steps in code",
          "Tell the model to follow the three steps",
          "Use a stronger model",
        ],
        question:
          "You know the three steps that every mail needs. How can you make sure that every mail gets those steps, in that order?",
        right: 0,
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        station("sort", { at: [1, 1], highlight: true, label: "Sort" }),
        station("lookup", { at: [2, 1], highlight: true, label: "Look up" }),
        station("draft", { at: [3, 1], highlight: true, label: "Draft" }),
        model("model", { at: [2, 0], note: "fills in" }),
        tool("orders", { at: [2, 2], block: "table", label: "Order system" }),
        link("in", "you", "sort", { label: "mail" }),
        link("kind", "sort", "model", { label: "one call" }),
        link("first", "sort", "lookup"),
        link("look", "lookup", "orders", { label: "runs" }),
        link("second", "lookup", "draft"),
        link("write", "draft", "model", { label: "one call" })
      ),
    },
    {
      body: [
        "Now every mail takes two model calls and one look-up. Each call gets a small context and one clear job, so each call is easier to get right.",
        {
          at: "check",
          text: "Between steps, the code can check a result with no model. Here a check holds back each draft that does not name the order.",
        },
      ],
      callout:
        "A fixed chain takes the same route and costs about the same on every run. You can say before a run what it does.",
      changed: ["A check stands after the draft", "Every mail takes one route"],
      chapter: "solution",
      id: "the-same-route-every-time",
      label: "The same route every time",
      lever: {
        goal: {
          found:
            "Each mail takes two calls, so you can say the cost before the run. For the agent, six mails take between eighteen and fifty-four calls.",
          reading: 12,
        },
        kind: "dial",
        min: 1,
        outcome: "Model calls of the workflow",
        prompt: "This morning {{value}} mails wait.",
        readings: [2, 4, 6, 8, 10, 12],
        start: 1,
        task: "The numbers are the example of this lesson. Say how many model calls six mails take. Then drag to six and compare.",
      },
      metrics: { calls: 2, fits: "the usual ones", same: "yes" },
      scene: scene(
        human("you", { at: [0, 1] }),
        station("sort", { at: [1, 1], label: "Sort" }),
        station("lookup", { at: [2, 1], label: "Look up" }),
        station("draft", { at: [3, 1], label: "Draft" }),
        gate("check", {
          at: [4, 1],
          highlight: true,
          label: "Check",
          tone: "green",
        }),
        model("model", { at: [2, 0], note: "fills in" }),
        tool("orders", { at: [2, 2], block: "table", label: "Order system" }),
        link("in", "you", "sort", { label: "mail" }),
        link("kind", "sort", "model", { label: "one call" }),
        link("first", "sort", "lookup"),
        link("look", "lookup", "orders", { label: "runs" }),
        link("second", "lookup", "draft"),
        link("write", "draft", "model", { label: "one call" }),
        link("out", "draft", "check", { highlight: true }),
        packet("reply", "out", { label: "draft", tone: "green" })
      ),
    },
    {
      body: [
        "You built a chain: each call works on the result of the step before. The chain is the first of a small number of shapes that you see often.",
        {
          at: "complaints",
          text: "A router sorts the input first, and the code sends each kind down its own path. Complaints get a different path from questions.",
        },
        "Parallel calls run at the same time. Either each call takes a different part of the work, or all calls get the same question and the code compares their answers.",
      ],
      callout:
        "Chain, router, parallel: in all three your code owns the route.",
      changed: ["The first step now routes", "Complaints take their own path"],
      chapter: "technique",
      id: "chain-router-parallel",
      label: "Common shapes: chain, router, parallel",
      lever: {
        goal: {
          found:
            "Parallel calls run at the same time, because no call needs the result of another. In a chain each call waits for the step before.",
          reading: "parallel calls",
        },
        kind: "choice",
        options: [
          {
            label: "Sort, look up, draft",
            reading: "a chain",
            spot: ["sort", "lookup", "draft"],
          },
          {
            label: "Question or complaint",
            reading: "a router",
            spot: ["sort", "complaints"],
          },
          { label: "Two checks of one draft", reading: "parallel calls" },
        ],
        outcome: "The shape that fits",
        prompt: "The job is",
        task: "Pick each job. Find the job in which no call must wait for the result of another call.",
      },
      metrics: { calls: 2, fits: "two kinds", same: "yes" },
      scene: scene(
        human("you", { at: [0, 1] }),
        station("sort", { at: [1, 1], highlight: true, label: "Sort" }),
        station("lookup", { at: [2, 1], label: "Look up" }),
        station("draft", { at: [3, 1], label: "Draft" }),
        station("complaints", {
          at: [1, 2],
          highlight: true,
          label: "Complaints",
        }),
        gate("check", { at: [4, 1], label: "Check", tone: "green" }),
        model("model", { at: [2, 0], note: "fills in" }),
        tool("orders", { at: [2, 2], block: "table", label: "Order system" }),
        link("in", "you", "sort", { label: "mail" }),
        link("kind", "sort", "model", { label: "one call" }),
        link("first", "sort", "lookup", { label: "question" }),
        link("route", "sort", "complaints", {
          highlight: true,
          label: "complaint",
        }),
        link("look", "lookup", "orders", { label: "runs" }),
        link("second", "lookup", "draft"),
        link("write", "draft", "model", { label: "one call" }),
        link("out", "draft", "check")
      ),
    },
    {
      body: [
        {
          at: "judge",
          text: "Writer and judge: one call writes, and a second call judges the result against clear criteria. The code repeats the pair until the judge accepts the result. You saw a form of this in the last lesson.",
        },
        "Planner and workers: one call splits a job into parts, other calls do the parts, and the first call joins the results. Use it when you cannot know the parts before the work starts.",
        "In both shapes the model decides part of the route: how many rounds, or which parts. Workflow and agent are two ends of one scale.",
      ],
      callout:
        "The more of the route the model decides, the more the system can adapt and the less you can predict it.",
      changed: [
        "A second call judges each draft",
        "The model writes a failed draft again",
      ],
      chapter: "technique",
      id: "shapes-that-give-control-back",
      label: "Two shapes that give back some control",
      lever: {
        goal: {
          found:
            "Each round adds one draft and one judgement. The model now decides the number of rounds, so you can predict the cost less well.",
          reading: 9,
        },
        kind: "dial",
        min: 1,
        outcome: "Model calls for this mail",
        prompt: "The judge accepts the draft in round {{value}}.",
        readings: [3, 5, 7, 9],
        start: 1,
        task: "The numbers follow from the figure. Add rounds. Find the round at which this mail costs the nine calls of the worst agent run.",
      },
      metrics: { calls: "3 or more", fits: "two kinds", same: "mostly" },
      scene: scene(
        human("you", { at: [0, 1] }),
        station("sort", { at: [1, 1], label: "Sort" }),
        station("lookup", { at: [2, 1], label: "Look up" }),
        station("draft", { at: [3, 1], label: "Draft" }),
        station("complaints", { at: [1, 2], label: "Complaints" }),
        gate("check", {
          at: [4, 1],
          highlight: true,
          label: "Check",
          note: "or write again",
          tone: "green",
        }),
        model("judge", { at: [4, 0], highlight: true, label: "Judge" }),
        model("model", { at: [2, 0], note: "fills in" }),
        tool("orders", { at: [2, 2], block: "table", label: "Order system" }),
        link("in", "you", "sort", { label: "mail" }),
        link("kind", "sort", "model", { label: "one call" }),
        link("first", "sort", "lookup", { label: "question" }),
        link("route", "sort", "complaints", { label: "complaint" }),
        link("look", "lookup", "orders", { label: "runs" }),
        link("second", "lookup", "draft"),
        link("write", "draft", "model", { label: "one call" }),
        link("out", "draft", "check"),
        link("judged", "check", "judge", { highlight: true, label: "judges" })
      ),
    },
    {
      body: [
        {
          at: "sort",
          text: "A customer asks to join two orders and change the address. Nobody wrote a path for that. The router must still pick one, so the mail goes down the question path and the reply misses the point.",
        },
        "A workflow handles only what you foresaw, and every new case is code that you write. An agent can adapt. The price is more calls, less certainty and mistakes that add to each other.",
        "So start with the simplest design that works: one call, then a workflow. Choose an agent when you cannot know the steps before the work starts. This is a rule of thumb from people who build these systems.",
      ],
      callout:
        "Predictable and cheap, or flexible and costly. Pick the least flexible design that still does the job.",
      changed: ["A mail arrives that fits no path", "It takes the wrong path"],
      chapter: "trade-off",
      id: "a-mail-no-step-was-written-for",
      label: "A mail no step was written for",
      metrics: { calls: "3 or more", fits: "not this one", same: "yes" },
      predict: {
        answer:
          "It still picks one path. The router sorts every mail into a kind that the code knows, so this mail goes down a wrong path.",
        options: [
          "It stops and asks you",
          "It still picks one of its paths",
          "It makes a new path for the mail",
        ],
        question:
          "A mail arrives that fits no path: join two orders and change the address. What does the router do with it?",
        right: 1,
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        station("sort", {
          at: [1, 1],
          highlight: true,
          label: "Sort",
          note: "no path fits",
          tone: "red",
        }),
        station("lookup", { at: [2, 1], label: "Look up" }),
        station("draft", { at: [3, 1], label: "Draft" }),
        station("complaints", { at: [1, 2], label: "Complaints" }),
        gate("check", { at: [4, 1], label: "Check", tone: "green" }),
        model("judge", { at: [4, 0], label: "Judge" }),
        model("model", { at: [2, 0], note: "fills in" }),
        tool("orders", { at: [2, 2], block: "table", label: "Order system" }),
        link("in", "you", "sort", { label: "mail" }),
        link("kind", "sort", "model", { label: "one call" }),
        link("first", "sort", "lookup", { highlight: true, label: "question" }),
        link("route", "sort", "complaints", { label: "complaint" }),
        link("look", "lookup", "orders", { label: "runs" }),
        link("second", "lookup", "draft"),
        link("write", "draft", "model", { label: "one call" }),
        link("out", "draft", "check"),
        link("judged", "check", "judge", { label: "judges" }),
        packet("odd", "first", { label: "odd mail", tone: "red" })
      ),
    },
    {
      body: [
        "In a workflow your code owns the order of the steps and the model fills them in. In an agent the model owns the order.",
        "A workflow is cheaper and takes the same route each time, but it handles only what you foresaw. An agent adapts, costs more and is harder to predict.",
        "Real systems mix the two: a fixed chain can have an agent as one of its steps. Start simple and add freedom only where the job needs it.",
      ],
      callout:
        "Next: when the model does choose, how to give it tools that it cannot use wrongly.",
      changed: [],
      chapter: "recap",
      id: "recap",
      label: "What to keep",
      metrics: { calls: "2 or more", fits: "what you foresaw", same: "yes" },
      scene: scene(
        human("you", { at: [0, 1] }),
        station("sort", { at: [1, 1], label: "Sort" }),
        station("lookup", { at: [2, 1], label: "Look up" }),
        station("draft", { at: [3, 1], label: "Draft" }),
        station("complaints", { at: [1, 2], label: "Complaints" }),
        gate("check", { at: [4, 1], label: "Check", tone: "green" }),
        model("judge", { at: [4, 0], label: "Judge" }),
        model("model", { at: [2, 0], note: "fills in" }),
        tool("orders", { at: [2, 2], block: "table", label: "Order system" }),
        link("in", "you", "sort", { label: "mail" }),
        link("kind", "sort", "model", { label: "one call" }),
        link("first", "sort", "lookup", { label: "question" }),
        link("route", "sort", "complaints", { label: "complaint" }),
        link("look", "lookup", "orders", { label: "runs" }),
        link("second", "lookup", "draft"),
        link("write", "draft", "model", { label: "one call" }),
        link("out", "draft", "check"),
        link("judged", "check", "judge", { label: "judges" })
      ),
    },
  ],
  subtitle: "When fixed steps in code are better than a model that chooses",
  title: "Workflow or agent: who owns control flow",
  volatility: "evergreen",
});
