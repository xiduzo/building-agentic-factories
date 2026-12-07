import { scene } from "@factories/scene/build";
import {
  agent,
  check,
  decider,
  flow,
  harness,
  hop,
  human,
  judge,
  link,
  model,
  packet,
  queue,
  script,
  station,
  tool,
} from "@factories/scene/kit";
import { defineLesson } from "../../src/define-lesson.ts";
import { fact } from "../../src/facts.ts";

export default defineLesson({
  difficulty: "beginner",
  id: "workflow-or-agent",
  minutes: 11,
  module: "02-from-chat-to-agent",
  recall: [
    {
      answer:
        "A workflow. The job is the same each day, so code can own the route, and a model does only the steps that need it.",
      options: [
        "An agent that chooses its steps for each export",
        "A workflow in which code fixes the three steps",
        "An agent with the three steps in its instructions",
      ],
      partly: [
        {
          at: 2,
          why: "The agent follows the steps most of the time. But an instruction is advice: the model still chooses the route, so a run can skip a step or cost more.",
        },
      ],
      question:
        "Each morning the same three steps turn a sales export into a report. Which design fits best?",
      right: 1,
      wrong: [
        {
          at: 0,
          why: "An agent is worth its price when nobody can know the steps before the work. Here the steps are known.",
        },
      ],
    },
    {
      answer:
        "The ability to predict. The route can differ on every run, so you cannot say before a run what it does or costs.",
      options: [
        "The ability to adapt to a case that is new",
        "The ability to say the cost before a run",
        "The ability to stop a run that costs too much",
      ],
      question:
        "What do you lose when the model chooses the route and not your code?",
      right: 1,
      wrong: [
        {
          at: 0,
          why: "It is the opposite. A model that chooses the route adapts better to a new case.",
        },
        {
          at: 2,
          why: "A hard limit in the harness still stops a run. The limit does not depend on who chooses the route.",
        },
      ],
    },
  ],
  reviewedAt: "2026-12-05",
  steps: [
    {
      body: [
        "Each morning, customer mails wait for an answer. Your agent takes one mail at a time. It reads the mail, finds the order and drafts a reply for you.",
        "It is an agent as you know it: a model and a harness. The model chooses each next step, and the harness does that step.",
      ],
      callout: "The job is the same each day. Remember that.",
      chapter: "setup",
      id: "the-same-job-every-morning",
      label: "The same job every morning",
      scene: scene(
        queue("mails", { at: [0, 1], label: "Mails", level: 0.5 }),
        human("you", { at: [2, 1] }),
        agent("agent", { at: [1, 1], label: "Agent" }),
        tool("orders", { at: [1, 2], block: "table", label: "Order system" }),
        link("ask", "mails", "agent", { label: "mail" }),
        link("run", "agent", "orders", { label: "runs" }),
        link("result", "orders", "agent", { label: "result" }),
        link("back", "agent", "you", { label: "draft" }),
        packet("mail", "ask", { label: "a mail" }),
        flow(
          hop("ask"),
          hop("run", "find"),
          hop("result", "order"),
          hop("back", "draft")
        )
      ),
    },
    {
      body: [
        {
          at: "rule",
          text: "Before you choose a design, ask a simpler question: does this job need a model at all? Many mails only ask where a parcel is. A fixed rule can find the order number, read the status and send a set reply.",
        },
        "A rule or a plain program costs almost nothing, gives the same result each time and is easy to check. Keep the model for the work that needs a reader or a writer: the rule passes every other mail to the agent.",
        `${fact("m02.lowest-complexity")} says it in one line: use the lowest level of complexity that reliably meets your requirements.`,
      ],
      callout:
        "Some jobs need no model. A fixed rule does them more cheaply, the same way each time.",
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
          {
            label: "Read the mood of a mail",
            reading: "this needs a model",
            scene: {
              put: [
                flow(hop("in"), hop("rest", "mood?"), hop("back", "mood")),
                script("rule", {
                  at: [1, 1],
                  label: "Fixed rule",
                  note: "passes it on",
                }),
                agent("agent", {
                  at: [2, 1],
                  highlight: true,
                  label: "Agent",
                  note: "reads the mood",
                  tone: "green",
                }),
                link("rest", "rule", "agent", {
                  highlight: true,
                  label: "the rest",
                }),
                packet("job", "rest", { label: "mood?" }),
              ],
            },
          },
          {
            label: "Calculate an order total",
            reading: "a plain program does it better",
            scene: {
              put: [
                flow(
                  hop("in"),
                  hop("look", "order?"),
                  hop("status", "prices"),
                  hop("sent", "total")
                ),
                script("rule", {
                  at: [1, 1],
                  highlight: true,
                  label: "Fixed rule",
                  note: "adds exactly",
                  tone: "green",
                }),
                agent("agent", {
                  at: [2, 1],
                  label: "Agent",
                  note: "not needed",
                }),
                link("rest", "rule", "agent", {
                  dashed: true,
                  label: "the rest",
                }),
                packet("job", "sent", { label: "total", tone: "green" }),
              ],
            },
          },
          {
            label: "Draft a polite reply",
            reading: "this needs a model",
            scene: {
              put: [
                flow(
                  hop("in"),
                  hop("rest", "mail"),
                  hop("run", "find"),
                  hop("result", "order"),
                  hop("back", "draft")
                ),
                script("rule", {
                  at: [1, 1],
                  label: "Fixed rule",
                  note: "passes it on",
                }),
                agent("agent", {
                  at: [2, 1],
                  highlight: true,
                  label: "Agent",
                  note: "writes",
                  tone: "green",
                }),
                link("rest", "rule", "agent", {
                  highlight: true,
                  label: "the rest",
                }),
                packet("job", "rest", { label: "draft" }),
              ],
            },
          },
        ],
        outcome: "Who does it best",
        prompt: "The job is",
        task: "Pick each job. Find the job that needs no model.",
      },
      scene: scene(
        queue("mails", { at: [0, 1], label: "Mails", level: 0.5 }),
        script("rule", {
          at: [1, 1],
          highlight: true,
          label: "Fixed rule",
          note: "parcel mails",
          tone: "green",
        }),
        agent("agent", { at: [2, 1], label: "Agent" }),
        human("you", { at: [3, 1] }),
        human("customer", { at: [1, 0], label: "Customer" }),
        tool("orders", { at: [1, 2], block: "table", label: "Order system" }),
        link("in", "mails", "rule", { label: "mail" }),
        link("look", "rule", "orders", { label: "reads" }),
        link("status", "orders", "rule", { label: "status" }),
        link("sent", "rule", "customer", {
          highlight: true,
          label: "set reply",
        }),
        link("rest", "rule", "agent", { label: "the rest" }),
        link("run", "agent", "orders", { label: "runs" }),
        link("result", "orders", "agent", { label: "result" }),
        link("back", "agent", "you", { label: "draft" }),
        flow(
          hop("in"),
          hop("look", "parcel?"),
          hop("status", "status"),
          hop("sent", "set reply")
        )
      ),
    },
    {
      body: [
        {
          at: "model",
          text: "On Monday a mail takes three model calls. On Tuesday a similar mail takes nine: the model reads the order two times and writes its draft again.",
        },
        {
          at: "orders",
          text: "In one run the model skips the order and drafts from the mail alone. The reply is wrong.",
        },
        "You cannot say before a run what a mail costs, how long it takes or which steps it gets.",
      ],
      callout:
        "When the model chooses the steps, the route can differ on every run.",
      chapter: "problem",
      id: "same-job-different-route",
      label: "Same job, different route",
      predict: {
        answer:
          "No. The model chooses the steps again on every run, and nothing fixes their order.",
        options: [
          "Yes: similar mails lead the model to the same steps",
          "No: the model chooses the steps again on each run",
          "Yes: the harness repeats the steps of the first run",
        ],
        question:
          "The model chooses each next step. Two similar mails arrive on two days. Can you be sure that they get the same steps?",
        right: 1,
        wrong: [
          {
            at: 0,
            why: "Similar mails frequently get similar steps, but not each time. The model can read the order two times, or skip it.",
          },
          {
            at: 2,
            why: "The harness keeps no route. It only runs what the model asks for in each reply.",
          },
        ],
      },
      scene: scene(
        queue("mails", { at: [0, 1], label: "Mails", level: 0.5 }),
        script("rule", { at: [1, 1], label: "Fixed rule" }),
        human("you", { at: [3, 1] }),
        harness("harness", { at: [2, 1], label: "Harness" }),
        model("model", {
          at: [3, 0],
          highlight: true,
          note: "which step now?",
          tone: "red",
        }),
        tool("orders", { at: [2, 2], block: "table", label: "Order system" }),
        link("in", "mails", "rule", { label: "mail" }),
        link("rest", "rule", "harness", { label: "the rest" }),
        link("back", "harness", "you", { label: "draft" }),
        link("call", "harness", "model", { highlight: true, label: "call" }),
        link("return", "model", "harness", { label: "reply" }),
        link("run", "harness", "orders", { dashed: true, label: "sometimes" }),
        link("result", "orders", "harness", { dashed: true, label: "result" }),
        packet("again", "call", { label: "again", tone: "red" }),
        flow(
          hop("in"),
          hop("rest", "mail"),
          hop("call", "call"),
          hop("return", "reply"),
          hop("call", "again"),
          hop("return", "reply"),
          hop("call", "again"),
          hop("return", "draft"),
          hop("back", "draft")
        )
      ),
    },
    {
      body: [
        {
          at: "model",
          text: "In an agent the model owns the order of the steps. That is worth its price when nobody can know the steps before the work starts.",
        },
        "Here you do know the steps. Every mail needs the same three things: sort it by kind, find the order, draft the reply. The model chooses a route that you can write yourself.",
      ],
      callout:
        "Ask of any system: who decides the next step, the model or your code?",
      chapter: "insight",
      id: "who-owns-the-order",
      label: "Who owns the order of the steps",
      scene: scene(
        queue("mails", { at: [0, 1], label: "Mails", level: 0.5 }),
        script("rule", { at: [1, 1], label: "Fixed rule" }),
        human("you", { at: [3, 1] }),
        harness("harness", {
          at: [2, 1],
          label: "Harness",
          note: "does the step",
        }),
        model("model", { at: [3, 0], highlight: true, note: "chooses" }),
        tool("orders", { at: [2, 2], block: "table", label: "Order system" }),
        link("in", "mails", "rule", { label: "mail" }),
        link("rest", "rule", "harness", { label: "the rest" }),
        link("back", "harness", "you", { label: "draft" }),
        link("call", "harness", "model", { label: "call" }),
        link("return", "model", "harness", { label: "reply" }),
        link("run", "harness", "orders", { dashed: true, label: "sometimes" }),
        link("result", "orders", "harness", { dashed: true, label: "result" }),
        flow(
          hop("in"),
          hop("rest", "mail"),
          hop("call", "call"),
          hop("return", "next step"),
          hop("call", "again"),
          hop("return", "next step")
        )
      ),
    },
    {
      body: [
        "Put the order of the steps in a program or in an automation tool. Step one calls the model: what kind of mail is this? Step two finds the order with no model. Step three calls the model one more time: draft the reply.",
        {
          at: "sort",
          text: "The first call only decides. The code lists the kinds of mail, and a schema limits the reply to one of them. The model writes no free text, so the code can read the reply and send the mail on.",
        },
        {
          at: "model",
          text: "This is a workflow. The workflow decides what happens next. The model does the steps that need a reader or a writer, and it never chooses the route.",
        },
      ],
      callout:
        "In a workflow, the program or tool fixes the steps and the model does the work in them. In an agent the model chooses the steps.",
      chapter: "technique",
      id: "write-the-steps-in-code",
      label: "Write the steps in code or in an automation tool",
      predict: {
        answer:
          "Write the order in a program or an automation tool. It calls the model for one step at a time, so the model cannot choose the next step.",
        options: [
          "Write the order in code or an automation tool",
          "Write the three steps in the instructions",
          "Use a stronger model, which skips fewer steps",
        ],
        partly: [
          {
            at: 1,
            why: "The model then follows the steps most of the time. But an instruction is advice: the model still chooses the route and can skip a step.",
          },
        ],
        question:
          "You know the three steps that every mail needs. How can you make sure that every mail gets those steps, in that order?",
        right: 0,
        wrong: [
          {
            at: 2,
            why: "A stronger model skips a step less often, but it still chooses the route. Less often is not never.",
          },
        ],
      },
      scene: scene(
        queue("mails", { at: [0, 1], label: "Mails", level: 0.5 }),
        human("you", { at: [4, 1] }),
        script("sort", {
          at: [1, 1],
          highlight: true,
          label: "Sort",
          note: "picks from a list",
        }),
        station("lookup", { at: [2, 1], highlight: true, label: "Find order" }),
        script("draft", { at: [3, 1], highlight: true, label: "Draft" }),
        model("model", { at: [3, 0], note: "does a step" }),
        tool("orders", { at: [2, 2], block: "table", label: "Order system" }),
        link("in", "mails", "sort", { label: "mail" }),
        link("kind", "sort", "model", { label: "one call" }),
        link("sorted", "model", "sort", { label: "kind" }),
        link("first", "sort", "lookup"),
        link("look", "lookup", "orders", { label: "runs" }),
        link("found", "orders", "lookup", { label: "result" }),
        link("second", "lookup", "draft"),
        link("write", "draft", "model", { label: "one call" }),
        link("drafted", "model", "draft", { label: "draft" }),
        link("handed", "draft", "you", { label: "draft" }),
        flow(
          hop("in"),
          hop("kind", "which kind?"),
          hop("sorted", "question"),
          hop("first"),
          hop("look", "find"),
          hop("found", "order"),
          hop("second"),
          hop("write", "write"),
          hop("drafted", "draft"),
          hop("handed", "draft")
        )
      ),
    },
    {
      body: [
        "Now a mail takes two model calls and one search in the order system. Each call gets a small context and one clear job, so each call is easier to get right.",
        {
          at: "check",
          text: "Between steps, code can check a result with no model. A check is code, so it gives the same answer every time. Here it sends back each draft that does not name the order, and the draft step calls the model one more time.",
        },
      ],
      callout:
        "A fixed chain takes the same route and costs about the same on every run. You can say before a run what it does.",
      chapter: "solution",
      id: "the-same-route-every-time",
      label: "The same route every time",
      lever: {
        goal: {
          found:
            "Each mail takes two calls, and one more for each draft that the check sends back. So you can say the cost before the run. For the agent, six mails take between eighteen and fifty-four calls.",
          reading: 12,
        },
        kind: "dial",
        min: 1,
        outcome: "Model calls of the workflow",
        prompt: "This morning {{value}} mails wait.",
        readings: [2, 4, 6, 8, 10, 12],
        scenes: [
          {
            from: 1,
            put: [
              model("model", { at: [3, 0], note: "two calls" }),
              packet("reply", "out", { label: "one draft", tone: "green" }),
            ],
          },
          {
            from: 2,
            put: [
              model("model", { at: [3, 0], note: "four calls" }),
              packet("reply", "out", { label: "drafts", tone: "green" }),
            ],
          },
          {
            from: 3,
            put: [
              model("model", { at: [3, 0], note: "six calls" }),
              packet("reply", "out", { label: "drafts", tone: "green" }),
            ],
          },
          {
            from: 4,
            put: [
              model("model", { at: [3, 0], note: "eight calls" }),
              packet("reply", "out", { label: "drafts", tone: "green" }),
            ],
          },
          {
            from: 5,
            put: [
              model("model", { at: [3, 0], note: "ten calls" }),
              packet("reply", "out", { label: "drafts", tone: "green" }),
            ],
          },
          {
            from: 6,
            put: [
              model("model", { at: [3, 0], note: "twelve calls" }),
              packet("reply", "out", { label: "drafts", tone: "green" }),
            ],
          },
        ],
        start: 1,
        task: "The numbers are the example of this lesson. Say how many model calls six mails take. Then drag to six and compare.",
      },
      scene: scene(
        queue("mails", { at: [0, 1], label: "Mails", level: 0.5 }),
        human("you", { at: [5, 1] }),
        script("sort", { at: [1, 1], label: "Sort" }),
        station("lookup", { at: [2, 1], label: "Find order" }),
        script("draft", { at: [3, 1], label: "Draft" }),
        check("check", {
          at: [4, 1],
          highlight: true,
          label: "Check",
          tone: "green",
        }),
        model("model", { at: [3, 0], note: "does a step" }),
        tool("orders", { at: [2, 2], block: "table", label: "Order system" }),
        link("in", "mails", "sort", { label: "mail" }),
        link("kind", "sort", "model", { label: "one call" }),
        link("sorted", "model", "sort", { label: "kind" }),
        link("first", "sort", "lookup"),
        link("look", "lookup", "orders", { label: "runs" }),
        link("found", "orders", "lookup", { label: "result" }),
        link("second", "lookup", "draft"),
        link("write", "draft", "model", { label: "one call" }),
        link("drafted", "model", "draft", { label: "draft" }),
        link("out", "draft", "check", { highlight: true }),
        link("redo", "check", "draft", { label: "write again" }),
        link("passed", "check", "you", { label: "draft" }),
        packet("reply", "out", { label: "draft", tone: "green" }),
        flow(
          hop("in"),
          hop("kind", "which kind?"),
          hop("sorted", "question"),
          hop("first"),
          hop("look", "find"),
          hop("found", "order"),
          hop("second"),
          hop("write", "write"),
          hop("drafted", "draft"),
          hop("out", "draft"),
          hop("redo", "no order named"),
          hop("write", "write again"),
          hop("drafted", "draft"),
          hop("out", "draft"),
          hop("passed", "draft")
        )
      ),
    },
    {
      body: [
        {
          at: "sort",
          text: "The sort step needs no text. It needs one answer from a list. A language model writes each reply piece by piece, and the schema only limits what it can write. That is a writer in the job of a picker.",
        },
        {
          at: "decider",
          text: `${fact("m02.decision-model")} is built for this job. You give it the mail and questions with fixed answers. For each question it returns one answer and a probability. It writes no text and calls no tool, so it is quick and costs little.`,
        },
        "The answer always fits the list, but it can be wrong: a mail that fits no kind still gets one. So give the list a kind named other. Your code can compare the probability with a limit and send an uncertain mail to a person.",
      ],
      callout:
        "A step that only picks can use a model that only picks. A step that writes needs a language model.",
      chapter: "technique",
      id: "a-model-that-only-picks",
      label: "A model that only picks",
      lever: {
        goal: {
          found:
            "A decision model writes no text, so it cannot draft the reply. Use it for the steps that only pick, and keep the language model for the steps that write.",
          reading: "it cannot: this step writes text",
        },
        kind: "choice",
        options: [
          {
            label: "Sort the mail",
            reading: "it can: one answer from a list",
            scene: {
              put: [
                decider("decider", {
                  at: [1, 0],
                  highlight: true,
                  label: "Decision model",
                  note: "one answer from a list",
                  tone: "green",
                }),
              ],
            },
          },
          {
            label: "Find the order",
            reading: "this step needs no model",
            scene: {
              put: [
                flow(hop("first"), hop("look", "find"), hop("found", "order")),
                decider("decider", {
                  at: [1, 0],
                  label: "Decision model",
                  note: "not needed",
                }),
                station("lookup", {
                  at: [2, 1],
                  highlight: true,
                  label: "Find order",
                  note: "plain code",
                  tone: "green",
                }),
              ],
            },
          },
          {
            label: "Draft the reply",
            reading: "it cannot: this step writes text",
            scene: {
              put: [
                flow(
                  hop("second"),
                  hop("write", "write"),
                  hop("drafted", "draft"),
                  hop("out", "draft"),
                  hop("passed", "draft")
                ),
                decider("decider", {
                  at: [1, 0],
                  highlight: true,
                  label: "Decision model",
                  note: "writes no text",
                  tone: "red",
                }),
                model("model", {
                  at: [3, 0],
                  highlight: true,
                  note: "writes the draft",
                  tone: "green",
                }),
              ],
            },
          },
        ],
        outcome: "Can a decision model do it",
        prompt: "The step is",
        task: "Pick each step. Find the step that a decision model cannot do.",
      },
      scene: scene(
        queue("mails", { at: [0, 1], label: "Mails", level: 0.5 }),
        human("you", { at: [5, 1] }),
        script("sort", {
          at: [1, 1],
          label: "Sort",
          note: "asks one question",
        }),
        station("lookup", { at: [2, 1], label: "Find order" }),
        script("draft", { at: [3, 1], label: "Draft" }),
        check("check", { at: [4, 1], label: "Check", tone: "green" }),
        model("model", { at: [3, 0], note: "does a step" }),
        decider("decider", {
          at: [1, 0],
          highlight: true,
          label: "Decision model",
          note: "only picks",
        }),
        tool("orders", { at: [2, 2], block: "table", label: "Order system" }),
        link("in", "mails", "sort", { label: "mail" }),
        link("kind", "sort", "decider", {
          highlight: true,
          label: "which kind?",
        }),
        link("sorted", "decider", "sort", { label: "kind" }),
        link("first", "sort", "lookup"),
        link("look", "lookup", "orders", { label: "runs" }),
        link("found", "orders", "lookup", { label: "result" }),
        link("second", "lookup", "draft"),
        link("write", "draft", "model", { label: "one call" }),
        link("drafted", "model", "draft", { label: "draft" }),
        link("out", "draft", "check"),
        link("redo", "check", "draft", { label: "write again" }),
        link("passed", "check", "you", { label: "draft" }),
        flow(
          hop("in"),
          hop("kind", "which kind?"),
          hop("sorted", "question"),
          hop("first"),
          hop("look", "find"),
          hop("found", "order"),
          hop("second"),
          hop("write", "write"),
          hop("drafted", "draft"),
          hop("out", "draft"),
          hop("passed", "draft")
        )
      ),
    },
    {
      body: [
        "You built a chain: each call works on the result of the step before. The chain is the first of a small number of shapes that you see often.",
        {
          at: "support",
          text: "A router sorts the input first, and the code sends each kind along its own path. A question goes on to the draft. A complaint goes to a person in support.",
        },
        "Parallel calls run at the same time. Either each call takes a different part of the work, or all calls get the same question and the code compares their answers.",
      ],
      callout:
        "Chain, router, parallel: in all three your code owns the route.",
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
            label: "Sort, find, draft",
            reading: "a chain",
            scene: {
              put: [
                human("support", {
                  at: [1, 2],
                  block: "team",
                  label: "Support",
                }),
                link("route", "sort", "support", {
                  dashed: true,
                  label: "complaint",
                }),
                link("first", "sort", "lookup", {
                  highlight: true,
                  label: "then",
                }),
                link("second", "lookup", "draft", {
                  highlight: true,
                  label: "then",
                }),
                flow(
                  hop("in"),
                  hop("kind", "which kind?"),
                  hop("sorted", "question"),
                  hop("first", "question"),
                  hop("look", "find"),
                  hop("found", "order"),
                  hop("second"),
                  hop("write", "write"),
                  hop("drafted", "draft"),
                  hop("out", "draft"),
                  hop("passed", "draft")
                ),
              ],
            },
            spot: ["sort", "lookup", "draft"],
          },
          {
            label: "Question or complaint",
            reading: "a router",
            scene: {
              put: [
                script("sort", {
                  at: [1, 1],
                  highlight: true,
                  label: "Sort",
                  note: "picks a path",
                }),
                packet("path", "route", { label: "complaint" }),
              ],
            },
            spot: ["sort", "support"],
          },
          {
            label: "Two reviews of one draft",
            reading: "parallel calls",
            scene: {
              put: [
                script("sort", { at: [1, 1], label: "Sort" }),
                human("support", {
                  at: [1, 2],
                  block: "team",
                  label: "Support",
                }),
                link("route", "sort", "support", { label: "complaint" }),
                script("review-one", {
                  at: [4, 0],
                  highlight: true,
                  label: "Review",
                  note: "same time",
                }),
                script("review-two", {
                  at: [3, 2],
                  highlight: true,
                  label: "Review",
                  note: "same time",
                }),
                link("both-one", "draft", "review-one", { highlight: true }),
                link("both-two", "draft", "review-two", { highlight: true }),
                packet("same", "both-two", { label: "same time" }),
                flow(
                  hop("second"),
                  hop("write", "write"),
                  hop("drafted", "draft"),
                  hop("both-one", "same time")
                ),
              ],
            },
          },
        ],
        outcome: "The shape that fits",
        prompt: "The job is",
        task: "Pick each job. Find the job in which no call must wait for the result of another call.",
      },
      scene: scene(
        queue("mails", { at: [0, 1], label: "Mails", level: 0.5 }),
        human("you", { at: [5, 1] }),
        script("sort", { at: [1, 1], highlight: true, label: "Sort" }),
        station("lookup", { at: [2, 1], label: "Find order" }),
        script("draft", { at: [3, 1], label: "Draft" }),
        human("support", {
          at: [1, 2],
          block: "team",
          highlight: true,
          label: "Support",
        }),
        check("check", { at: [4, 1], label: "Check", tone: "green" }),
        model("model", { at: [3, 0], note: "does a step" }),
        decider("decider", {
          at: [1, 0],
          label: "Decision model",
          note: "only picks",
        }),
        tool("orders", { at: [2, 2], block: "table", label: "Order system" }),
        link("in", "mails", "sort", { label: "mail" }),
        link("kind", "sort", "decider", { label: "which kind?" }),
        link("sorted", "decider", "sort", { label: "kind" }),
        link("first", "sort", "lookup", { label: "question" }),
        link("route", "sort", "support", {
          highlight: true,
          label: "complaint",
        }),
        link("look", "lookup", "orders", { label: "runs" }),
        link("found", "orders", "lookup", { label: "result" }),
        link("second", "lookup", "draft"),
        link("write", "draft", "model", { label: "one call" }),
        link("drafted", "model", "draft", { label: "draft" }),
        link("out", "draft", "check"),
        link("redo", "check", "draft", { label: "write again" }),
        link("passed", "check", "you", { label: "draft" }),
        flow(
          hop("in"),
          hop("kind", "which kind?"),
          hop("sorted", "complaint"),
          hop("route", "complaint")
        )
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
      chapter: "technique",
      id: "shapes-that-give-control-back",
      label: "Two shapes that give the model some control",
      lever: {
        goal: {
          found:
            "Each round adds one draft and one judgment. The model now decides the number of rounds, so you can predict the cost less well.",
          reading: 9,
        },
        kind: "dial",
        min: 1,
        outcome: "Model calls for this mail",
        prompt: "The judge accepts the draft in round {{value}}.",
        readings: [3, 5, 7, 9],
        scenes: [
          {
            from: 1,
            put: [
              script("draft", {
                at: [3, 1],
                label: "Draft",
                note: "written once",
              }),
              judge("judge", {
                at: [4, 0],
                highlight: true,
                label: "Judge",
                note: "accepts",
                tone: "green",
              }),
              packet("round", "judged", {
                label: "first draft",
                tone: "green",
              }),
            ],
          },
          {
            from: 2,
            put: [packet("round", "judged", { label: "again", tone: "amber" })],
          },
          {
            from: 4,
            put: [
              script("draft", {
                at: [3, 1],
                label: "Draft",
                note: "written again",
                tone: "red",
              }),
              judge("judge", {
                at: [4, 0],
                highlight: true,
                label: "Judge",
                note: "or write again",
                tone: "red",
              }),
              packet("round", "judged", {
                label: "as costly as an agent",
                tone: "red",
              }),
            ],
          },
        ],
        start: 1,
        task: "The numbers follow from the figure. Add rounds. Find the round at which this mail costs the nine calls of the worst agent run.",
      },
      scene: scene(
        queue("mails", { at: [0, 1], label: "Mails", level: 0.5 }),
        human("you", { at: [5, 1] }),
        script("sort", { at: [1, 1], label: "Sort" }),
        station("lookup", { at: [2, 1], label: "Find order" }),
        script("draft", { note: "written again", at: [3, 1], label: "Draft" }),
        human("support", { at: [1, 2], block: "team", label: "Support" }),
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
        model("model", { at: [3, 0], note: "does a step" }),
        decider("decider", {
          at: [1, 0],
          label: "Decision model",
          note: "only picks",
        }),
        tool("orders", { at: [2, 2], block: "table", label: "Order system" }),
        link("in", "mails", "sort", { label: "mail" }),
        link("kind", "sort", "decider", { label: "which kind?" }),
        link("sorted", "decider", "sort", { label: "kind" }),
        link("first", "sort", "lookup", { label: "question" }),
        link("route", "sort", "support", { label: "complaint" }),
        link("look", "lookup", "orders", { label: "runs" }),
        link("found", "orders", "lookup", { label: "result" }),
        link("second", "lookup", "draft"),
        link("write", "draft", "model", { label: "one call" }),
        link("drafted", "model", "draft", { label: "draft" }),
        link("out", "draft", "check"),
        link("redo", "check", "draft", { label: "write again" }),
        link("passed", "check", "you", { label: "draft" }),
        link("judged", "check", "judge", { highlight: true, label: "asks" }),
        link("verdict", "judge", "check", { label: "verdict" }),
        flow(
          hop("in"),
          hop("kind", "which kind?"),
          hop("sorted", "question"),
          hop("first", "question"),
          hop("look", "find"),
          hop("found", "order"),
          hop("second"),
          hop("write", "write"),
          hop("drafted", "draft"),
          hop("out", "draft"),
          hop("judged", "good enough?"),
          hop("verdict", "accepts", "green"),
          hop("passed", "draft")
        )
      ),
    },
    {
      body: [
        {
          at: "sort",
          text: "A customer asks to join two orders and change the address. No path fits, but the router must pick one. The mail goes on the question path. A path named other, which sends such a mail to a person, prevents this.",
        },
        "A workflow handles only what you foresaw, and every new case is code that you write. An agent can adapt. The price is more calls, less certainty and mistakes that add to each other.",
        "So start with the simplest design that works: a fixed rule, then one call, then a workflow. Choose an agent when you cannot know the steps before the work starts. This is a rule of thumb from people who build these systems.",
      ],
      callout:
        "Predictable and cheap, or flexible and costly. Pick the least flexible design that still does the job.",
      chapter: "trade-off",
      id: "a-mail-no-step-was-written-for",
      label: "A mail that no step fits",
      lever: {
        goal: {
          found:
            "With a kind named other, the router has a true answer for a mail that fits no path. A person in support reads the mail. Every list of kinds needs this kind.",
          reading: "a person reads the mail",
        },
        kind: "choice",
        options: [
          {
            label: "Question, complaint",
            reading: "the mail gets a wrong reply",
          },
          {
            label: "And a kind named other",
            reading: "a person reads the mail",
            scene: {
              put: [
                script("sort", {
                  at: [1, 1],
                  highlight: true,
                  label: "Sort",
                  note: "picks other",
                  tone: "green",
                }),
                link("first", "sort", "lookup", { label: "question" }),
                link("route", "sort", "support", {
                  highlight: true,
                  label: "complaint or other",
                }),
                packet("odd", "route", { label: "odd mail", tone: "green" }),
                flow(
                  hop("in", "odd mail"),
                  hop("kind", "which kind?"),
                  hop("sorted", "other", "green"),
                  hop("route", "odd mail", "green")
                ),
              ],
            },
            spot: ["sort", "support"],
          },
        ],
        outcome: "What happens to the odd mail",
        prompt: "The list of kinds is",
        start: 0,
        task: "Add a kind to the list. Find the list with which a person reads the odd mail.",
      },
      predict: {
        answer:
          "It still picks one path. The router sorts every mail into a kind that the code knows, so this mail goes on a wrong path.",
        options: [
          "It stops and sends the mail to a person",
          "It puts the mail on one of its paths",
          "It adapts and does the two jobs in turn",
        ],
        question:
          "A mail arrives that fits no path: join two orders and change the address. What does the router do with it?",
        right: 1,
        wrong: [
          {
            at: 0,
            why: "A router stops only if you wrote a path for that. This router has no such path.",
          },
          {
            at: 2,
            why: "A workflow does not adapt. It handles only the cases that somebody wrote a path for.",
          },
        ],
      },
      scene: scene(
        queue("mails", { at: [0, 1], label: "Mails", level: 0.5 }),
        human("you", { at: [5, 1] }),
        script("sort", {
          at: [1, 1],
          highlight: true,
          label: "Sort",
          note: "no path fits",
          tone: "red",
        }),
        station("lookup", { at: [2, 1], label: "Find order" }),
        script("draft", { at: [3, 1], label: "Draft" }),
        human("support", { at: [1, 2], block: "team", label: "Support" }),
        check("check", { at: [4, 1], label: "Check", tone: "green" }),
        judge("judge", { at: [4, 0], label: "Judge" }),
        model("model", { at: [3, 0], note: "does a step" }),
        decider("decider", {
          at: [1, 0],
          label: "Decision model",
          note: "only picks",
        }),
        tool("orders", { at: [2, 2], block: "table", label: "Order system" }),
        link("in", "mails", "sort", { label: "mail" }),
        link("kind", "sort", "decider", { label: "which kind?" }),
        link("sorted", "decider", "sort", { label: "kind" }),
        link("first", "sort", "lookup", { highlight: true, label: "question" }),
        link("route", "sort", "support", { label: "complaint" }),
        link("look", "lookup", "orders", { label: "runs" }),
        link("found", "orders", "lookup", { label: "result" }),
        link("second", "lookup", "draft"),
        link("write", "draft", "model", { label: "one call" }),
        link("drafted", "model", "draft", { label: "draft" }),
        link("out", "draft", "check"),
        link("redo", "check", "draft", { label: "write again" }),
        link("passed", "check", "you", { label: "draft" }),
        link("judged", "check", "judge", { label: "asks" }),
        link("verdict", "judge", "check", { label: "verdict" }),
        packet("odd", "first", { label: "odd mail", tone: "red" }),
        flow(
          hop("in", "odd mail"),
          hop("kind", "which kind?"),
          hop("sorted", "question", "red"),
          hop("first", "odd mail", "red"),
          hop("look", "find"),
          hop("found", "one order"),
          hop("second"),
          hop("write", "write"),
          hop("drafted", "draft"),
          hop("out", "draft"),
          hop("judged", "good enough?"),
          hop("verdict", "accepts"),
          hop("passed", "wrong reply", "amber")
        )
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
      chapter: "insight",
      id: "a-middle-tier",
      label: "A middle tier, and when an agent pays",
      scene: scene(
        queue("mails", { at: [0, 1], label: "Mails", level: 0.5 }),
        human("you", { at: [5, 1] }),
        script("sort", {
          at: [1, 1],
          highlight: true,
          label: "Sort",
          note: "picks from a list",
          tone: "green",
        }),
        station("lookup", { at: [2, 1], label: "Find order" }),
        script("draft", { at: [3, 1], label: "Draft" }),
        human("support", { at: [1, 2], block: "team", label: "Support" }),
        check("check", { at: [4, 1], label: "Check", tone: "green" }),
        judge("judge", { at: [4, 0], label: "Judge" }),
        model("model", { at: [3, 0], note: "does a step" }),
        decider("decider", {
          at: [1, 0],
          label: "Decision model",
          note: "only picks",
        }),
        tool("orders", { at: [2, 2], block: "table", label: "Order system" }),
        link("in", "mails", "sort", { label: "mail" }),
        link("kind", "sort", "decider", {
          highlight: true,
          label: "which kind?",
        }),
        link("sorted", "decider", "sort", { label: "kind" }),
        link("first", "sort", "lookup", { label: "question" }),
        link("route", "sort", "support", { label: "complaint or other" }),
        link("look", "lookup", "orders", { label: "runs" }),
        link("found", "orders", "lookup", { label: "result" }),
        link("second", "lookup", "draft"),
        link("write", "draft", "model", { label: "one call" }),
        link("drafted", "model", "draft", { label: "draft" }),
        link("out", "draft", "check"),
        link("redo", "check", "draft", { label: "write again" }),
        link("passed", "check", "you", { label: "draft" }),
        link("judged", "check", "judge", { label: "asks" }),
        link("verdict", "judge", "check", { label: "verdict" }),
        flow(
          hop("in"),
          hop("kind", "which kind?"),
          hop("sorted", "question"),
          hop("first", "question"),
          hop("look", "find"),
          hop("found", "order"),
          hop("second"),
          hop("write", "write"),
          hop("drafted", "draft"),
          hop("out", "draft"),
          hop("redo", "no order named", "red"),
          hop("write", "write again"),
          hop("drafted", "draft"),
          hop("out", "draft"),
          hop("judged", "good enough?"),
          hop("verdict", "accepts", "green"),
          hop("passed", "draft")
        )
      ),
    },
    {
      body: [
        "First ask if the job needs a model at all. In a workflow your program owns the order of the steps and the model does the work in them. In an agent the model owns the order.",
        "A workflow is cheaper and takes the same route each time, but it handles only what you foresaw. An agent adapts, costs more and is harder to predict.",
        "Real systems mix the two: a fixed chain can have an agent as one of its steps. Start simple and add freedom only where the job needs it.",
      ],
      callout:
        "Next: when the model does choose, how to give it tools that are hard to use wrongly.",
      chapter: "recap",
      id: "recap",
      label: "What to keep",
      scene: scene(
        queue("mails", { at: [0, 1], label: "Mails", level: 0.5 }),
        human("you", { at: [5, 1] }),
        script("sort", { at: [1, 1], label: "Sort" }),
        station("lookup", { at: [2, 1], label: "Find order" }),
        script("draft", { at: [3, 1], label: "Draft" }),
        human("support", { at: [1, 2], block: "team", label: "Support" }),
        check("check", { at: [4, 1], label: "Check", tone: "green" }),
        judge("judge", { at: [4, 0], label: "Judge" }),
        model("model", { at: [3, 0], note: "does a step" }),
        decider("decider", {
          at: [1, 0],
          label: "Decision model",
          note: "only picks",
        }),
        tool("orders", { at: [2, 2], block: "table", label: "Order system" }),
        link("in", "mails", "sort", { label: "mail" }),
        link("kind", "sort", "decider", { label: "which kind?" }),
        link("sorted", "decider", "sort", { label: "kind" }),
        link("first", "sort", "lookup", { label: "question" }),
        link("route", "sort", "support", { label: "complaint or other" }),
        link("look", "lookup", "orders", { label: "runs" }),
        link("found", "orders", "lookup", { label: "result" }),
        link("second", "lookup", "draft"),
        link("write", "draft", "model", { label: "one call" }),
        link("drafted", "model", "draft", { label: "draft" }),
        link("out", "draft", "check"),
        link("redo", "check", "draft", { label: "write again" }),
        link("passed", "check", "you", { label: "draft" }),
        link("judged", "check", "judge", { label: "asks" }),
        link("verdict", "judge", "check", { label: "verdict" }),
        flow(
          hop("in"),
          hop("kind", "which kind?"),
          hop("sorted", "question"),
          hop("first", "question"),
          hop("look", "find"),
          hop("found", "order"),
          hop("second"),
          hop("write", "write"),
          hop("drafted", "draft"),
          hop("out", "draft"),
          hop("redo", "no order named", "red"),
          hop("write", "write again"),
          hop("drafted", "draft"),
          hop("out", "draft"),
          hop("judged", "good enough?"),
          hop("verdict", "accepts", "green"),
          hop("passed", "draft")
        )
      ),
    },
  ],
  subtitle:
    "When fixed steps in code or an automation tool beat a model that chooses",
  title: "Workflow or agent: who owns control flow",
  volatility: "evergreen",
});
