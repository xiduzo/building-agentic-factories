import { scene } from "@factories/scene/build";
import {
  check,
  harness,
  human,
  judge,
  link,
  model,
  packet,
  script,
  station,
  tool,
} from "@factories/scene/kit";
import { defineLesson } from "../../src/define-lesson.ts";
import { fact } from "../../src/facts.ts";

export default defineLesson({
  difficulty: "beginner",
  id: "workflow-or-agent",
  minutes: 10,
  module: "02-from-chat-to-agent",
  recall: [
    {
      answer:
        "A workflow. The job is the same each day, so code can own the route. Pick the least flexible design that still does the job.",
      options: [
        "An agent that chooses its steps",
        "Several agents that work together",
        "A workflow: code fixes the steps, and a model fills in where needed",
      ],
      question:
        "Each morning the same three steps turn a sales export into a report. Which design fits best?",
      right: 2,
    },
    {
      answer:
        "The ability to predict. The more of the route the model decides, the more the system can adapt and the less you can predict it.",
      options: [
        "The ability to adapt to a new case",
        "The ability to say before a run what it will do and cost",
        "The use of tools",
      ],
      question:
        "What do you give up when the model chooses the route and not your code?",
      right: 1,
    },
  ],
  reviewedAt: "2026-12-05",
  steps: [
    {
      body: [
        "Each morning, customer mails wait for an answer. Your agent takes one mail at a time. It reads the mail, looks up the order and drafts a reply for you.",
        "It is an agent as you know it: a model and a harness. The model chooses each next step, and the harness does that step.",
      ],
      callout: "The job is the same each day. Remember that.",
      changed: [],
      chapter: "setup",
      id: "the-same-job-every-morning",
      label: "The same job every morning",
      scene: scene(
        human("you", { at: [0, 1] }),
        harness("harness", { at: [1, 1], label: "Harness" }),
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
          at: "rule",
          text: "Before you choose a design, ask a simpler question: does this job need a model at all? Many mails only ask where a parcel is. A fixed rule can find the order number, look up the status and send a set reply.",
        },
        "A rule or a plain program costs almost nothing, gives the same result each time and is easy to check. Keep the model for the work that needs a reader or a writer.",
        `${fact("m02.lowest-complexity")} says it in one line: use the lowest level of complexity that reliably meets your requirements.`,
      ],
      callout:
        "Some jobs need no model. A fixed rule does them cheaper, the same way each time.",
      changed: [
        "A fixed rule takes the parcel mails",
        "The agent gets only the other mails",
      ],
      chapter: "insight",
      id: "a-model-at-all",
      label: "Do you need a model at all?",
      lever: {
        goal: {
          found:
            "Arithmetic on known numbers needs no reader. A plain program does it exactly, each time, at almost no cost. The other two jobs need a model, because they read or write free text.",
          reading: "a plain program does it better",
        },
        kind: "choice",
        options: [
          { label: "Read the mood of a mail", reading: "this needs a model" },
          {
            label: "Add up an order total",
            reading: "a plain program does it better",
          },
          { label: "Draft a polite reply", reading: "this needs a model" },
        ],
        outcome: "Who does it best",
        prompt: "The job is",
        task: "Pick each job. Find the job that needs no model.",
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        harness("harness", { at: [1, 1], label: "Harness" }),
        model("model", { at: [2, 0] }),
        tool("orders", { at: [2, 2], block: "table", label: "Order system" }),
        script("rule", {
          at: [0, 2],
          highlight: true,
          label: "Fixed rule",
          note: "parcel mails",
          tone: "green",
        }),
        link("ask", "you", "harness", { label: "mail" }),
        link("simple", "you", "rule", { highlight: true, label: "parcel?" }),
        link("call", "harness", "model", { label: "call" }),
        link("run", "harness", "orders", { label: "runs" })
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
        harness("harness", { at: [1, 1], label: "Harness" }),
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
      scene: scene(
        human("you", { at: [0, 1] }),
        harness("harness", {
          at: [1, 1],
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
        "Put the order of the steps in a program or in an automation tool. Step one calls the model: what kind of mail is this? Step two looks up the order with no model. Step three calls the model one more time: draft the reply.",
        {
          at: "model",
          text: "This is a workflow. The workflow decides what happens next. The model fills in the steps that need a reader or a writer, and it never chooses the route.",
        },
      ],
      callout:
        "In a workflow, the program or tool fixes the steps and the model fills them in. In an agent the model chooses the steps.",
      changed: [
        "Three fixed steps replace the harness and its loop",
        "Each step that needs the model calls it one time",
        "Plain code looks up the order",
      ],
      chapter: "technique",
      id: "write-the-steps-in-code",
      label: "Write the steps in code or in an automation tool",
      predict: {
        answer:
          "Write the order in a program or an automation tool. It calls the model for one step at a time, and the model does not choose the next step.",
        options: [
          "Write the order in code or an automation tool",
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
          text: "Between steps, code can check a result with no model. A check is code, so it gives the same answer every time. Here it holds back each draft that does not name the order.",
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
      scene: scene(
        human("you", { at: [0, 1] }),
        station("sort", { at: [1, 1], label: "Sort" }),
        station("lookup", { at: [2, 1], label: "Look up" }),
        station("draft", { at: [3, 1], label: "Draft" }),
        check("check", {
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
          { label: "Two reviews of one draft", reading: "parallel calls" },
        ],
        outcome: "The shape that fits",
        prompt: "The job is",
        task: "Pick each job. Find the job in which no call must wait for the result of another call.",
      },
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
        check("check", { at: [4, 1], label: "Check", tone: "green" }),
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
      scene: scene(
        human("you", { at: [0, 1] }),
        station("sort", { at: [1, 1], label: "Sort" }),
        station("lookup", { at: [2, 1], label: "Look up" }),
        station("draft", { at: [3, 1], label: "Draft" }),
        station("complaints", { at: [1, 2], label: "Complaints" }),
        check("check", {
          at: [4, 1],
          highlight: true,
          label: "Check",
          tone: "green",
        }),
        judge("judge", {
          at: [4, 0],
          highlight: true,
          label: "Judge",
          note: "or write again",
        }),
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
        link("judged", "check", "judge", { highlight: true, label: "asks" })
      ),
    },
    {
      body: [
        {
          at: "sort",
          text: "A customer asks to join two orders and change the address. No path fits, but the router must pick one. The mail goes down the question path. A path named other, which sends such a mail to a person, prevents this.",
        },
        "A workflow handles only what you foresaw, and every new case is code that you write. An agent can adapt. The price is more calls, less certainty and mistakes that add to each other.",
        "So start with the simplest design that works: a fixed rule, then one call, then a workflow. Choose an agent when you cannot know the steps before the work starts. This is a rule of thumb from people who build these systems.",
      ],
      callout:
        "Predictable and cheap, or flexible and costly. Pick the least flexible design that still does the job.",
      changed: ["A mail arrives that fits no path", "It takes the wrong path"],
      chapter: "trade-off",
      id: "a-mail-no-step-was-written-for",
      label: "A mail no step was written for",
      predict: {
        answer:
          "It still picks one path. The router sorts every mail into a kind that the code knows, so this mail goes down a wrong path. A path named other can send such a mail to a person.",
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
        check("check", { at: [4, 1], label: "Check", tone: "green" }),
        judge("judge", { at: [4, 0], label: "Judge" }),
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
        link("judged", "check", "judge", { label: "asks" }),
        packet("odd", "first", { label: "odd mail", tone: "red" })
      ),
    },
    {
      body: [
        {
          at: "sort",
          text: "Look at the sort step again. The code lists the kinds of mail, and one fast model call picks one of them. The model judges the mail, but it cannot leave the list. This is a middle tier between a workflow and an agent.",
        },
        "Give the model the whole route only when four things are true. Nobody can write the steps before the work starts. The job is worth many calls. The model can do each part. A mistake costs little, or you find it soon.",
        "Your mails fail the first test, because you know the steps. So the mails stay in a workflow, and the model judges only inside fixed steps.",
      ],
      callout:
        "Let the model pick from options that your code lists. Give it the whole route only when all four answers are yes.",
      changed: [
        "Nothing new in the drawing: look at the sort step",
        "The model picks, the code lists the options",
      ],
      chapter: "insight",
      id: "a-middle-tier",
      label: "A middle tier, and when an agent pays",
      scene: scene(
        human("you", { at: [0, 1] }),
        station("sort", {
          at: [1, 1],
          highlight: true,
          label: "Sort",
          note: "picks from a list",
          tone: "green",
        }),
        station("lookup", { at: [2, 1], label: "Look up" }),
        station("draft", { at: [3, 1], label: "Draft" }),
        station("complaints", { at: [1, 2], label: "Complaints" }),
        check("check", { at: [4, 1], label: "Check", tone: "green" }),
        judge("judge", { at: [4, 0], label: "Judge" }),
        model("model", { at: [2, 0], note: "fills in" }),
        tool("orders", { at: [2, 2], block: "table", label: "Order system" }),
        link("in", "you", "sort", { label: "mail" }),
        link("kind", "sort", "model", { highlight: true, label: "one call" }),
        link("first", "sort", "lookup", { label: "question" }),
        link("route", "sort", "complaints", { label: "complaint" }),
        link("look", "lookup", "orders", { label: "runs" }),
        link("second", "lookup", "draft"),
        link("write", "draft", "model", { label: "one call" }),
        link("out", "draft", "check"),
        link("judged", "check", "judge", { label: "asks" })
      ),
    },
    {
      body: [
        "First ask if the job needs a model at all. In a workflow your program owns the order of the steps and the model fills them in. In an agent the model owns the order.",
        "A workflow is cheaper and takes the same route each time, but it handles only what you foresaw. An agent adapts, costs more and is harder to predict.",
        "Real systems mix the two: a fixed chain can have an agent as one of its steps. Start simple and add freedom only where the job needs it.",
      ],
      callout:
        "Next: when the model does choose, how to give it tools that it cannot use wrongly.",
      changed: [],
      chapter: "recap",
      id: "recap",
      label: "What to keep",
      scene: scene(
        human("you", { at: [0, 1] }),
        station("sort", { at: [1, 1], label: "Sort" }),
        station("lookup", { at: [2, 1], label: "Look up" }),
        station("draft", { at: [3, 1], label: "Draft" }),
        station("complaints", { at: [1, 2], label: "Complaints" }),
        check("check", { at: [4, 1], label: "Check", tone: "green" }),
        judge("judge", { at: [4, 0], label: "Judge" }),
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
        link("judged", "check", "judge", { label: "asks" })
      ),
    },
  ],
  subtitle:
    "When fixed steps in code or an automation tool beat a model that chooses",
  title: "Workflow or agent: who owns control flow",
  volatility: "evergreen",
});
