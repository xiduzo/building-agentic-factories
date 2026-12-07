import { scene } from "@factories/scene/build";
import {
  app,
  contextWindow,
  guardrail,
  human,
  link,
  model,
  packet,
  queue,
  setting,
  system,
} from "@factories/scene/kit";
import { defineLesson } from "../../src/define-lesson.ts";
import { fact } from "../../src/facts.ts";

export default defineLesson({
  difficulty: "beginner",
  id: "dials-and-shapes",
  minutes: 10,
  module: "01-the-model-call",
  recall: [
    {
      answer:
        "A schema that the provider enforces limits each piece that the model writes. Thus a reply in a wrong shape becomes rare.",
      options: [
        "A stronger model with more effort",
        "A schema that the provider enforces",
        "A firmer instruction at the top of the prompt",
        "Examples of a correct reply in the prompt",
      ],
      partly: [
        {
          at: 3,
          why: "Examples help, and more replies fit. But examples are still a request, and the model can still write a reply that does not fit.",
        },
      ],
      question:
        "A program reads the replies of a model. You ask for a fixed shape in the prompt, and most replies fit. Which change removes the most replies that do not fit?",
      right: 1,
      wrong: [
        {
          at: 0,
          why: "A stronger model follows a request better, but the shape is still a request. Each call also costs more.",
        },
        {
          at: 2,
          why: "Firm words are still a request. The model can still write a reply that does not fit.",
        },
      ],
    },
    {
      answer:
        "The schema limits the shape, not the content. A permitted value can be the wrong value, so check the content apart from the shape.",
      options: [
        "A value that is permitted but wrong",
        "A field that the reply omits",
        "A value that the schema does not list",
        "A sentence before the first field",
      ],
      question:
        "Almost all replies now fit the schema. Which fault can a reply that fits still have?",
      right: 0,
      wrong: [
        {
          at: 1,
          why: "A reply that omits a field does not fit the schema. The schema names each field.",
        },
        {
          at: 2,
          why: "A value that the schema does not list breaks the shape, so such a reply does not fit.",
        },
        {
          at: 3,
          why: "A sentence before the first field is outside the shape, so such a reply does not fit.",
        },
      ],
    },
  ],
  reviewedAt: "2026-12-05",
  steps: [
    {
      body: [
        "Your team gets hundreds of customer mails each day. An app sends each mail to a model with three questions. What kind of mail is this? How urgent is it? Which order is it about?",
        {
          at: "tickets",
          text: "No person reads the reply. A program reads it: the ticket system, which files the mail for the correct colleague.",
        },
      ],
      callout:
        "When a program reads the reply, two things count that a chat hides: the cost of a call and the shape of the reply.",
      chapter: "setup",
      id: "a-program-reads-the-reply",
      label: "A program reads the reply",
      scene: scene(
        queue("mails", { at: [0, 1], label: "Mails", level: 0.3 }),
        app("app", { at: [1, 1], label: "App" }),
        contextWindow("input", { at: [2, 1], label: "Context", level: 0.04 }),
        model("model", { at: [3, 1] }),
        system("tickets", { at: [1, 2], label: "Ticket system" }),
        human("you", { at: [0, 2], block: "team", label: "Your team" }),
        link("in", "mails", "app", { label: "mail" }),
        link("call", "app", "input", { label: "call" }),
        link("read", "input", "model", { label: "reads" }),
        link("write", "model", "input", { label: "writes" }),
        link("return", "input", "app", { label: "reply" }),
        link("reply", "app", "tickets", { label: "reply" }),
        link("file", "tickets", "you", { label: "files" }),
        packet("sorted", "reply", { label: "kind, urgency, order" })
      ),
    },
    {
      body: [
        {
          at: "model",
          text: "Many models think before they answer. They write their reasoning first, and you pay for that text as output, even when you do not see it.",
        },
        {
          at: "mails",
          text: "Most mails are simple: where is my parcel? But the model reasons at length about each mail. Each mail is slow and costs much, and the mails collect in the queue.",
        },
      ],
      callout:
        "Thinking is output. It takes time and you pay for it, for the easy task as for the hard one.",
      chapter: "problem",
      id: "the-full-treatment",
      label: "Every mail gets the full treatment",
      scene: scene(
        queue("mails", {
          at: [0, 1],
          highlight: true,
          label: "Mails",
          level: 0.85,
          note: "too many",
          tone: "red",
        }),
        app("app", { at: [1, 1], label: "App" }),
        contextWindow("input", { at: [2, 1], label: "Context", level: 0.04 }),
        model("model", { at: [3, 1], highlight: true, note: "thinks long" }),
        system("tickets", { at: [1, 2], label: "Ticket system" }),
        human("you", { at: [0, 2], block: "team", label: "Your team" }),
        link("in", "mails", "app", { label: "mail" }),
        link("call", "app", "input", { label: "call" }),
        link("read", "input", "model", { label: "reads" }),
        link("write", "model", "input", { label: "writes" }),
        link("return", "input", "app", { label: "reply" }),
        link("reply", "app", "tickets", { label: "reply" }),
        link("file", "tickets", "you", { label: "files" })
      ),
    },
    {
      body: [
        {
          at: "effort",
          text: "A call can carry settings together with its text. With many models, one setting is effort: how much work the model does on the whole reply. That includes its thinking and the text that it writes.",
        },
        {
          at: "model",
          text: "At low effort the model thinks less, or not at all for an easy mail. The reply comes sooner and costs less. At high effort the model thinks more and checks more.",
        },
        "Effort is a signal and not a hard limit. The model still decides how much a task needs.",
      ],
      callout:
        "Effort is a setting on the call: less work for speed and a low price, more work for hard tasks.",
      chapter: "technique",
      id: "the-effort-dial",
      label: "The effort setting",
      predict: {
        answer:
          "Effort sets how much work the model does on the reply, thinking included. Low effort fits simple mails: each reply comes sooner and costs less.",
        options: [
          "How long the reply can be",
          "How much work to do on the reply",
          "That it must not think at all",
        ],
        partly: [
          {
            at: 2,
            why: "This saves time and money on the simple mails. But some mails are hard, and with no thinking the model files them wrong.",
          },
        ],
        question:
          "Most mails are simple, but each mail gets long and careful thought. What do you want to tell the model with each call?",
        right: 1,
        wrong: [
          {
            at: 0,
            why: "The replies are short already. The cost is in the thinking, and a limit on the reply does not tell the model to think less.",
          },
        ],
      },
      scene: scene(
        queue("mails", { at: [0, 1], label: "Mails", level: 0.15 }),
        app("app", { at: [1, 1], label: "App" }),
        contextWindow("input", { at: [2, 1], label: "Context", level: 0.04 }),
        setting("effort", {
          at: [3, 0],
          highlight: true,
          label: "Effort",
          level: 0,
          note: "low",
          tone: "green",
        }),
        model("model", { at: [3, 1], note: "thinks briefly" }),
        system("tickets", { at: [1, 2], label: "Ticket system" }),
        human("you", { at: [0, 2], block: "team", label: "Your team" }),
        link("in", "mails", "app", { label: "mail" }),
        link("call", "app", "input", { label: "call" }),
        link("read", "input", "model", { label: "reads" }),
        link("write", "model", "input", { label: "writes" }),
        link("return", "input", "app", { label: "reply" }),
        link("dial", "effort", "model", { highlight: true, label: "sets" }),
        link("reply", "app", "tickets", { label: "reply" }),
        link("file", "tickets", "you", { label: "files" })
      ),
    },
    {
      body: [
        {
          at: "model",
          text: "But some mails are hard. One customer writes about two orders, is angry about the first order and asks a question about the second. At low effort the model files this mail as a plain question.",
        },
        {
          at: "effort",
          text: "High effort has a price too. The highest levels cost much more and frequently give little in return.",
        },
        "No level is correct for each task. Try the levels on your own mails. Then use the lowest level that still sorts them well.",
      ],
      callout:
        "Low effort saves on each call and fails on the hard calls. Measure on your own work before you choose.",
      chapter: "trade-off",
      id: "low-misses-the-hard-ones",
      label: "Low effort misses the hard mails",
      lever: {
        goal: {
          found:
            "The middle level files almost as well as the high level and costs much less. It is the lowest level that still does this work well.",
          reading: "costs a little more, files few mails wrong",
        },
        kind: "choice",
        options: [
          {
            label: "Low",
            reading: "costs least, files many mails wrong",
            scene: {
              put: [
                setting("effort", {
                  at: [3, 0],
                  highlight: true,
                  label: "Effort",
                  level: 0,
                  note: "low",
                  tone: "red",
                }),
                model("model", { at: [3, 1], note: "thinks briefly" }),
                packet("hard", "reply", { label: "filed wrong", tone: "red" }),
              ],
            },
          },
          {
            label: "Middle",
            reading: "costs a little more, files few mails wrong",
            scene: {
              put: [
                setting("effort", {
                  at: [3, 0],
                  highlight: true,
                  label: "Effort",
                  level: 0.5,
                  note: "middle",
                  tone: "green",
                }),
                model("model", { at: [3, 1], note: "thinks some" }),
                queue("mails", {
                  at: [0, 1],
                  label: "Mails",
                  level: 0.25,
                  note: "few go wrong",
                }),
                packet("hard", "reply", {
                  label: "filed right",
                  tone: "green",
                }),
              ],
            },
          },
          {
            label: "High",
            reading: "costs most, files few mails wrong",
            scene: {
              put: [
                setting("effort", {
                  at: [3, 0],
                  highlight: true,
                  label: "Effort",
                  level: 1,
                  note: "high",
                  tone: "amber",
                }),
                model("model", { at: [3, 1], note: "thinks long" }),
                queue("mails", {
                  at: [0, 1],
                  label: "Mails",
                  level: 0.7,
                  note: "slow and costly",
                  tone: "amber",
                }),
                packet("hard", "reply", {
                  label: "filed right",
                  tone: "green",
                }),
              ],
            },
          },
        ],
        outcome: "Result",
        prompt: "The effort is",
        task: "The readings are an example for these mails. Pick each level. Find the lowest level that still files the mails well.",
      },
      predict: {
        answer:
          "With less thinking, the model can miss the hard part of a mail. It files the mail in the wrong place, and no error shows.",
        options: [
          "It files the mail as a plain question",
          "It writes a reply that does not fit the fields",
          "It refuses the mail, because the mail is too hard",
        ],
        question:
          "One customer writes about two orders, is angry about the first order and asks a question about the second. What is the largest risk when the model sorts this mail at low effort?",
        right: 0,
        wrong: [
          {
            at: 1,
            why: "The shape of a reply does not depend on effort. That is a different problem with a different fix.",
          },
          {
            at: 2,
            why: "Low effort does not make a model refuse. It answers with less thought, and the answer looks normal.",
          },
        ],
      },
      scene: scene(
        queue("mails", {
          note: "more go wrong",
          at: [0, 1],
          label: "Mails",
          level: 0.15,
        }),
        app("app", { at: [1, 1], label: "App" }),
        contextWindow("input", { at: [2, 1], label: "Context", level: 0.04 }),
        setting("effort", {
          at: [3, 0],
          highlight: true,
          label: "Effort",
          level: 0,
          note: "low",
          tone: "red",
        }),
        model("model", { at: [3, 1] }),
        system("tickets", { at: [1, 2], label: "Ticket system" }),
        human("you", { at: [0, 2], block: "team", label: "Your team" }),
        link("in", "mails", "app", { label: "mail" }),
        link("call", "app", "input", { label: "call" }),
        link("read", "input", "model", { label: "reads" }),
        link("write", "model", "input", { label: "writes" }),
        link("return", "input", "app", { label: "reply" }),
        link("dial", "effort", "model", { label: "sets" }),
        link("reply", "app", "tickets", { label: "reply" }),
        link("file", "tickets", "you", { label: "files" }),
        packet("hard", "reply", { label: "filed wrong", tone: "red" })
      ),
    },
    {
      body: [
        {
          at: "pick",
          text: "The call also names the model. A provider offers models of several sizes. A large model handles hard mails better. A small model answers sooner and costs less for each mail.",
        },
        `${fact("m01.model-choice-guide")} gives an order. First build with the strongest model, to see what is possible. Then try smaller models, one at a time, and measure each one on your own mails.`,
        "Keep the smallest model that still does the work well. Then set the effort on that model.",
      ],
      callout:
        "The model is a setting too. Start with the strongest model to set a baseline. Then change to smaller models while the results stay good enough.",
      chapter: "technique",
      id: "the-model-dial",
      label: "The model setting",
      lever: {
        goal: {
          found:
            "The middle model files the mails almost as well as the strongest model and costs much less. The smallest model saves more, but it files too many mails wrong.",
          reading: "almost as good, much cheaper",
        },
        kind: "choice",
        options: [
          {
            label: "Strongest",
            reading: "the baseline: best, slow, costly",
            scene: {
              put: [
                queue("mails", {
                  at: [0, 1],
                  label: "Mails",
                  level: 0.6,
                  note: "slow",
                  tone: "amber",
                }),
                model("model", { at: [3, 1], note: "costly" }),
                packet("sorted", "reply", { label: "best", tone: "green" }),
              ],
            },
          },
          {
            label: "Middle",
            reading: "almost as good, much cheaper",
            scene: {
              put: [
                setting("pick", {
                  at: [2, 0],
                  highlight: true,
                  label: "Model",
                  level: 0.5,
                  note: "middle",
                  tone: "green",
                }),
                model("model", { at: [3, 1], note: "cheaper" }),
                packet("sorted", "reply", {
                  label: "almost as good",
                  tone: "green",
                }),
              ],
            },
          },
          {
            label: "Smallest",
            reading: "cheapest, files many mails wrong",
            scene: {
              put: [
                setting("pick", {
                  at: [2, 0],
                  highlight: true,
                  label: "Model",
                  level: 0,
                  note: "smallest",
                  tone: "red",
                }),
                model("model", { at: [3, 1], note: "cheapest" }),
                packet("sorted", "reply", {
                  label: "filed wrong",
                  tone: "red",
                }),
              ],
            },
          },
        ],
        outcome: "On your own mails",
        prompt: "The model is",
        start: 0,
        task: "The readings are an example. Start at the strongest model. Then try smaller models. Find the cheapest model that still files the mails well.",
      },
      predict: {
        answer:
          "The strongest model shows what is possible and gives a baseline. Then you can see what each smaller model loses.",
        options: [
          "The cheapest model, then larger ones until it works",
          "The strongest model, then smaller ones while it works",
          "The middle model, as a balance of cost and quality",
        ],
        partly: [
          {
            at: 0,
            why: "You can find a model that works in this way. But with no baseline you do not know how good the result can be, so you can stop too soon.",
          },
        ],
        question:
          "You build the mail sorter for the first time, and you do not know yet which model is good enough. With which model do you start?",
        right: 1,
        wrong: [
          {
            at: 2,
            why: "A middle model can be the end result. But as a start it gives no baseline: you do not know what a stronger model adds.",
          },
        ],
      },
      scene: scene(
        queue("mails", { at: [0, 1], label: "Mails", level: 0.2 }),
        app("app", { at: [1, 1], label: "App" }),
        contextWindow("input", { at: [2, 1], label: "Context", level: 0.04 }),
        setting("pick", {
          at: [2, 0],
          highlight: true,
          label: "Model",
          level: 1,
          note: "strongest",
          tone: "green",
        }),
        setting("effort", {
          at: [3, 0],
          label: "Effort",
          level: 0.5,
          note: "middle",
        }),
        model("model", { at: [3, 1] }),
        system("tickets", { at: [1, 2], label: "Ticket system" }),
        human("you", { at: [0, 2], block: "team", label: "Your team" }),
        link("in", "mails", "app", { label: "mail" }),
        link("call", "app", "input", { label: "call" }),
        link("read", "input", "model", { label: "reads" }),
        link("write", "model", "input", { label: "writes" }),
        link("return", "input", "app", { label: "reply" }),
        link("picks", "pick", "model", { highlight: true, label: "picks" }),
        link("dial", "effort", "model", { label: "sets" }),
        link("reply", "app", "tickets", { label: "reply" }),
        link("file", "tickets", "you", { label: "files" })
      ),
    },
    {
      body: [
        "You choose the middle model and a middle level of effort. Now look at the other problem. The ticket system expects three fields, each with a fixed kind of value. Your prompt asks for exactly that, and most replies fit.",
        {
          at: "model",
          text: "Some replies do not fit. The model puts a friendly sentence first. It omits a field. It writes quite high where the program accepts only low, normal or high.",
        },
        {
          at: "tickets",
          text: "A person can understand such a reply. The program stops, and the mail waits until someone files it by hand.",
        },
      ],
      callout:
        "A program cannot read a reply that is almost correct. A reply that is almost in shape is a failed reply.",
      chapter: "problem",
      id: "almost-the-right-shape",
      label: "Almost the right shape",
      lever: {
        goal: {
          found:
            "Three of each hundred replies fail. With many mails, that small share becomes a daily task by hand.",
          reading: 15,
        },
        follow: { note: "{{value}} hundred a day", part: "mails" },
        kind: "dial",
        min: 1,
        outcome: "Mails to file by hand each day",
        prompt: "Your team gets {{value}} hundred mails a day.",
        readings: [3, 6, 9, 12, 15],
        scenes: [
          {
            from: 1,
            put: [
              human("you", {
                at: [0, 2],
                block: "team",
                label: "Your team",
                note: "a few by hand",
              }),
            ],
          },
          {
            from: 3,
            put: [
              human("you", {
                at: [0, 2],
                block: "team",
                label: "Your team",
                note: "more by hand",
                tone: "amber",
              }),
            ],
          },
          {
            from: 5,
            put: [
              human("you", {
                at: [0, 2],
                block: "team",
                highlight: true,
                label: "Your team",
                note: "a daily task",
                tone: "red",
              }),
            ],
          },
        ],
        start: 1,
        task: "The numbers are an example. Make the number of mails larger. Find how many mails your team files by hand at five hundred mails a day.",
      },
      scene: scene(
        queue("mails", { at: [0, 1], label: "Mails", level: 0.2 }),
        app("app", { at: [1, 1], label: "App" }),
        contextWindow("input", { at: [2, 1], label: "Context", level: 0.04 }),
        setting("pick", {
          at: [2, 0],
          label: "Model",
          level: 0.5,
          note: "middle",
        }),
        setting("effort", {
          at: [3, 0],
          label: "Effort",
          level: 0.5,
          note: "middle",
        }),
        model("model", { at: [3, 1] }),
        system("tickets", {
          at: [1, 2],
          highlight: true,
          label: "Ticket system",
          note: "cannot read",
          tone: "red",
        }),
        human("you", {
          at: [0, 2],
          block: "team",
          label: "Your team",
          note: "by hand",
        }),
        link("in", "mails", "app", { label: "mail" }),
        link("call", "app", "input", { label: "call" }),
        link("read", "input", "model", { label: "reads" }),
        link("write", "model", "input", { label: "writes" }),
        link("return", "input", "app", { label: "reply" }),
        link("picks", "pick", "model", { label: "picks" }),
        link("dial", "effort", "model", { label: "sets" }),
        link("reply", "app", "tickets", { highlight: true, label: "reply" }),
        link("file", "tickets", "you", { dashed: true, label: "stuck" }),
        packet("sorted", "reply", { label: "almost right", tone: "red" })
      ),
    },
    {
      body: [
        {
          at: "schema",
          text: "Send a schema with the call: a description of the shape that you need. The schema names the fields and the values that each field can have.",
        },
        {
          at: "model",
          text: "A model writes its reply piece by piece. With a schema that the provider enforces, each piece can only be one that keeps the reply in the shape. Thus a wrong shape becomes rare. The next step shows why it is not impossible.",
        },
        "The name for this is constrained output, or structured output. It works for any program that reads a reply. A model reads receipts and returns an expense table: date, amount, cost code. The table fits the ledger template with no edits.",
      ],
      callout:
        "A shape that you ask for in the prompt is a request. A schema that the provider enforces is a limit on each piece of the reply.",
      chapter: "solution",
      id: "constrain-the-output",
      label: "Constrain the output",
      predict: {
        answer:
          "A limit applies to each piece that the model writes. A request does not. With the limit, a reply outside the shape becomes rare.",
        options: [
          "A prompt with examples of a correct reply",
          "A limit on what the model can write",
          "A higher level of effort for each mail",
        ],
        partly: [
          {
            at: 0,
            why: "Examples help, and more replies fit. But examples are still a request, and the model can still write a reply that does not fit.",
          },
        ],
        question:
          "You asked for the shape in the prompt, and most replies fit. Which change removes the most replies that do not fit?",
        right: 1,
        wrong: [
          {
            at: 2,
            why: "More effort makes the model think more about the content. The shape is still only a request.",
          },
        ],
      },
      scene: scene(
        queue("mails", { at: [0, 1], label: "Mails", level: 0.2 }),
        app("app", { at: [1, 1], label: "App" }),
        contextWindow("input", { at: [2, 1], label: "Context", level: 0.04 }),
        setting("pick", {
          at: [2, 0],
          label: "Model",
          level: 0.5,
          note: "middle",
        }),
        setting("effort", {
          at: [3, 0],
          label: "Effort",
          level: 0.5,
          note: "middle",
        }),
        model("model", { at: [3, 1] }),
        guardrail("schema", {
          at: [3, 2],
          highlight: true,
          label: "Schema",
          note: "the shape",
          tone: "green",
        }),
        system("tickets", {
          at: [1, 2],
          label: "Ticket system",
          note: "reads",
        }),
        human("you", { at: [0, 2], block: "team", label: "Your team" }),
        link("in", "mails", "app", { label: "mail" }),
        link("call", "app", "input", { label: "call" }),
        link("read", "input", "model", { label: "reads" }),
        link("write", "model", "input", { label: "writes" }),
        link("return", "input", "app", { label: "reply" }),
        link("picks", "pick", "model", { label: "picks" }),
        link("dial", "effort", "model", { label: "sets" }),
        link("limit", "schema", "model", { highlight: true, label: "limits" }),
        link("reply", "app", "tickets", { label: "reply" }),
        link("file", "tickets", "you", { label: "files" }),
        packet("sorted", "reply", { label: "fits", tone: "green" })
      ),
    },
    {
      body: [
        {
          at: "schema",
          text: "The schema limits the shape, not the content. A reply with a correct shape can file an angry mail as a calm question, and nothing stops.",
        },
        "The limit has gaps. A reply that stops at the length limit can still break the shape. A model that refuses to answer can break it too.",
        "Studies also disagree on whether a strict shape makes the reasoning worse. Test this on your own work.",
      ],
      callout:
        "A reply in the correct shape can still be wrong. Check the content separately from the shape.",
      chapter: "trade-off",
      id: "right-shape-wrong-content",
      label: "Right shape, wrong content",
      lever: {
        goal: {
          found:
            "The schema limits the shape of a reply. It cannot know if the content is correct, so check the content separately.",
          reading: "the schema cannot prevent it",
        },
        kind: "choice",
        options: [
          {
            label: "Friendly sentence first",
            reading: "the schema prevents it",
            scene: {
              put: [
                guardrail("schema", {
                  at: [3, 2],
                  highlight: true,
                  label: "Schema",
                  note: "no extra text",
                  tone: "green",
                }),
                link("limit", "schema", "model", {
                  highlight: true,
                  label: "limits",
                }),
                human("you", { at: [0, 2], block: "team", label: "Your team" }),
                packet("sorted", "reply", { label: "fits", tone: "green" }),
              ],
            },
            spot: ["schema"],
          },
          {
            label: "Urgency: quite high",
            reading: "the schema prevents it",
            scene: {
              put: [
                guardrail("schema", {
                  at: [3, 2],
                  highlight: true,
                  label: "Schema",
                  note: "fixed values",
                  tone: "green",
                }),
                link("limit", "schema", "model", {
                  highlight: true,
                  label: "limits",
                }),
                human("you", { at: [0, 2], block: "team", label: "Your team" }),
                packet("sorted", "reply", {
                  label: "urgency: high",
                  tone: "green",
                }),
              ],
            },
            spot: ["schema"],
          },
          {
            label: "Names the wrong order",
            reading: "the schema cannot prevent it",
            scene: {
              put: [
                guardrail("schema", {
                  at: [3, 2],
                  label: "Schema",
                  note: "shape only",
                }),
              ],
            },
            spot: ["you"],
          },
        ],
        outcome: "Result",
        prompt: "The reply has this fault",
        task: "Pick each fault. Find the fault that the schema cannot prevent.",
      },
      scene: scene(
        queue("mails", {
          note: "some go wrong",
          at: [0, 1],
          label: "Mails",
          level: 0.2,
        }),
        app("app", { at: [1, 1], label: "App" }),
        contextWindow("input", { at: [2, 1], label: "Context", level: 0.04 }),
        setting("pick", {
          at: [2, 0],
          label: "Model",
          level: 0.5,
          note: "middle",
        }),
        setting("effort", {
          at: [3, 0],
          label: "Effort",
          level: 0.5,
          note: "middle",
        }),
        model("model", { at: [3, 1] }),
        guardrail("schema", {
          at: [3, 2],
          label: "Schema",
          note: "the shape",
        }),
        system("tickets", {
          at: [1, 2],
          label: "Ticket system",
          note: "reads",
        }),
        human("you", {
          at: [0, 2],
          block: "team",
          highlight: true,
          label: "Your team",
          note: "wrong desk",
          tone: "red",
        }),
        link("in", "mails", "app", { label: "mail" }),
        link("call", "app", "input", { label: "call" }),
        link("read", "input", "model", { label: "reads" }),
        link("write", "model", "input", { label: "writes" }),
        link("return", "input", "app", { label: "reply" }),
        link("picks", "pick", "model", { label: "picks" }),
        link("dial", "effort", "model", { label: "sets" }),
        link("limit", "schema", "model", { label: "limits" }),
        link("reply", "app", "tickets", { label: "reply" }),
        link("file", "tickets", "you", { highlight: true, label: "files" }),
        packet("sorted", "file", { label: "fits, but wrong", tone: "red" })
      ),
    },
    {
      body: [
        {
          at: "schema",
          text: "Some mails name no order. But the schema needs an order number, and it has no value that means: I do not know. Thus the model must write a number, and it writes one that looks correct.",
        },
        {
          at: "you",
          text: "Give the shape an exit: a value named unknown for each field. The ticket system sends a reply with unknown to a person, and it does not file that mail.",
        },
        "Also, do not let the model write the order number. Let it point to the line of the mail that holds the number. Code copies the number from that line. If no such line exists, no number appears.",
      ],
      callout:
        "A shape with no exit forces a guess. Let the model say unknown, and let code copy the numbers that the model points to.",
      chapter: "technique",
      id: "give-the-shape-an-exit",
      label: "Give the shape an exit",
      scene: scene(
        queue("mails", { at: [0, 1], label: "Mails", level: 0.2 }),
        app("app", { at: [1, 1], label: "App" }),
        contextWindow("input", { at: [2, 1], label: "Context", level: 0.04 }),
        setting("pick", {
          at: [2, 0],
          label: "Model",
          level: 0.5,
          note: "middle",
        }),
        setting("effort", {
          at: [3, 0],
          label: "Effort",
          level: 0.5,
          note: "middle",
        }),
        model("model", { at: [3, 1], note: "points to the line" }),
        guardrail("schema", {
          at: [3, 2],
          highlight: true,
          label: "Schema",
          note: "can say unknown",
          tone: "green",
        }),
        system("tickets", {
          at: [1, 2],
          label: "Ticket system",
          note: "reads",
        }),
        human("you", {
          at: [0, 2],
          block: "team",
          highlight: true,
          label: "Your team",
          note: "checks unknown",
        }),
        link("in", "mails", "app", { label: "mail" }),
        link("call", "app", "input", { label: "call" }),
        link("read", "input", "model", { label: "reads" }),
        link("write", "model", "input", { label: "writes" }),
        link("return", "input", "app", { label: "reply" }),
        link("picks", "pick", "model", { label: "picks" }),
        link("dial", "effort", "model", { label: "sets" }),
        link("limit", "schema", "model", { highlight: true, label: "limits" }),
        link("reply", "app", "tickets", { label: "reply" }),
        link("file", "tickets", "you", { highlight: true, label: "files" }),
        packet("sorted", "file", { label: "unknown: to a person" })
      ),
    },
    {
      body: [
        "The model and the effort are settings on the call. Start with the strongest model, then try smaller models. Use the smallest model and the lowest effort that still do your work well.",
        "A schema limits what the model can write. Thus a program can almost always read the reply. The schema limits the shape, not the content. Give the shape an exit for unknown.",
        "A program can act on a reply in a fixed shape. A tool call is such a reply: the model asks for an action in a fixed shape.",
      ],
      callout: "Next: how a model that only writes text completes a task.",
      chapter: "recap",
      id: "recap",
      label: "What to keep",
      scene: scene(
        queue("mails", { at: [0, 1], label: "Mails", level: 0.2 }),
        app("app", { at: [1, 1], label: "App" }),
        contextWindow("input", { at: [2, 1], label: "Context", level: 0.04 }),
        setting("pick", {
          at: [2, 0],
          label: "Model",
          level: 0.5,
          note: "middle",
        }),
        setting("effort", {
          at: [3, 0],
          label: "Effort",
          level: 0.5,
          note: "middle",
        }),
        model("model", { at: [3, 1] }),
        guardrail("schema", {
          at: [3, 2],
          label: "Schema",
          note: "the shape",
        }),
        system("tickets", { at: [1, 2], label: "Ticket system" }),
        human("you", { at: [0, 2], block: "team", label: "Your team" }),
        link("in", "mails", "app", { label: "mail" }),
        link("call", "app", "input", { label: "call" }),
        link("read", "input", "model", { label: "reads" }),
        link("write", "model", "input", { label: "writes" }),
        link("return", "input", "app", { label: "reply" }),
        link("picks", "pick", "model", { label: "picks" }),
        link("dial", "effort", "model", { label: "sets" }),
        link("limit", "schema", "model", { label: "limits" }),
        link("reply", "app", "tickets", { label: "reply" }),
        link("file", "tickets", "you", { label: "files" })
      ),
    },
  ],
  subtitle:
    "Three settings on a call: which model, how much effort and what shape the reply has",
  title: "Settings and shapes: model, effort and structured output",
  volatility: "evergreen",
});
