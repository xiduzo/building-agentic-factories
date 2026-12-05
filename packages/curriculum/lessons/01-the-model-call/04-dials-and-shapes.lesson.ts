import { scene } from "@factories/scene/build";
import {
  app,
  guardrail,
  human,
  instructions,
  link,
  model,
  packet,
  queue,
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
        "A schema that limits what the model can write. A shape that you ask for is a request. A schema is a limit on the output.",
      options: [
        "A stronger model",
        "A schema that limits what the model can write",
        "A longer prompt with examples",
      ],
      question:
        "A program reads the replies of a model. You ask for a fixed shape in the prompt, and most replies fit. What makes each reply fit the shape?",
      right: 1,
    },
    {
      answer:
        "If the content is correct. A reply in the correct shape can still be wrong. Check the content apart from the shape.",
      options: [
        "If the content of the reply is correct",
        "If the program can read the reply",
        "If the reply has all its fields",
      ],
      question: "Each reply now fits the schema. What do you still not know?",
      right: 0,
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
      changed: [],
      chapter: "setup",
      id: "a-program-reads-the-reply",
      label: "A program reads the reply",
      scene: scene(
        queue("mails", { at: [0, 1], label: "Mails", level: 0.3 }),
        app("app", { at: [1, 1], label: "App" }),
        model("model", { at: [2, 1] }),
        system("tickets", { at: [3, 1], label: "Ticket system" }),
        human("you", { at: [4, 1], block: "team", label: "Your team" }),
        link("in", "mails", "app", { label: "mail" }),
        link("call", "app", "model", { label: "call" }),
        link("reply", "model", "tickets", { label: "reply" }),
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
      changed: [
        "The model thinks long about each mail",
        "The mails collect in the queue",
      ],
      chapter: "problem",
      id: "the-full-treatment",
      label: "Every mail gets the full treatment",
      scene: scene(
        queue("mails", {
          at: [0, 1],
          highlight: true,
          label: "Mails",
          level: 0.85,
          note: "piling up",
          tone: "red",
        }),
        app("app", { at: [1, 1], label: "App" }),
        model("model", { at: [2, 1], highlight: true, note: "thinks long" }),
        system("tickets", { at: [3, 1], label: "Ticket system" }),
        human("you", { at: [4, 1], block: "team", label: "Your team" }),
        link("in", "mails", "app", { label: "mail" }),
        link("call", "app", "model", { label: "call" }),
        link("reply", "model", "tickets", { label: "reply" }),
        link("file", "tickets", "you", { label: "files" })
      ),
    },
    {
      body: [
        {
          at: "effort",
          text: "A call can carry settings together with its text. One setting is effort: how much work the model puts into the whole reply. That includes its thinking and the text that it writes.",
        },
        {
          at: "model",
          text: "At low effort the model thinks less, or not at all for an easy mail. The reply comes sooner and costs less. At high effort the model thinks more and checks more.",
        },
        "Effort is a signal and not a hard limit. The model still decides how much a task needs.",
      ],
      callout:
        "Effort is a dial on the call: less work for speed and a low price, more work for hard tasks.",
      changed: [
        "The call carries an effort setting",
        "The setting is low",
        "The queue becomes shorter",
      ],
      chapter: "technique",
      id: "the-effort-dial",
      label: "The effort dial",
      predict: {
        answer:
          "Tell the model how much effort to use. Low effort fits simple mails: each reply comes sooner and costs less.",
        options: [
          "To write a shorter reply",
          "How much effort to use",
          "To skip the hard mails",
        ],
        question:
          "Most mails are simple, but each mail gets long and careful thought. What do you want to tell the model with each call?",
        right: 1,
      },
      scene: scene(
        queue("mails", { at: [0, 1], label: "Mails", level: 0.15 }),
        app("app", { at: [1, 1], label: "App" }),
        instructions("effort", {
          at: [2, 0],
          highlight: true,
          label: "Effort",
          note: "low",
          tone: "green",
        }),
        model("model", { at: [2, 1], note: "thinks briefly" }),
        system("tickets", { at: [3, 1], label: "Ticket system" }),
        human("you", { at: [4, 1], block: "team", label: "Your team" }),
        link("in", "mails", "app", { label: "mail" }),
        link("call", "app", "model", { label: "call" }),
        link("dial", "effort", "model", { highlight: true, label: "sets" }),
        link("reply", "model", "tickets", { label: "reply" }),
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
          text: "The top of the dial has a price too. The highest levels cost much more and frequently give little in return.",
        },
        "No level is correct for each task. Try the levels on your own mails. Then use the lowest level that still sorts them well.",
      ],
      callout:
        "Low effort saves on each call and fails on the hard calls. Measure on your own work before you choose.",
      changed: [
        "Low effort files a hard mail wrong",
        "More mails go to the wrong colleague",
      ],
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
          { label: "Low", reading: "costs least, files many mails wrong" },
          {
            label: "Middle",
            reading: "costs a little more, files few mails wrong",
          },
          { label: "High", reading: "costs most, files few mails wrong" },
        ],
        outcome: "Result",
        prompt: "The effort is",
        task: "The readings are an example for these mails. Pick each level. Find the lowest level that still files the mails well.",
      },
      predict: {
        answer:
          "The model can file the mail as a plain question. With less thinking, it can miss the hard part of a mail.",
        options: [
          "File it correctly, but more slowly",
          "File it as a plain question",
          "Refuse to file it",
        ],
        question:
          "One customer writes about two orders, is angry about the first order and asks a question about the second. What can low effort do with this mail?",
        right: 1,
      },
      scene: scene(
        queue("mails", { at: [0, 1], label: "Mails", level: 0.15 }),
        app("app", { at: [1, 1], label: "App" }),
        instructions("effort", {
          at: [2, 0],
          highlight: true,
          label: "Effort",
          note: "low",
          tone: "red",
        }),
        model("model", { at: [2, 1] }),
        system("tickets", { at: [3, 1], label: "Ticket system" }),
        human("you", { at: [4, 1], block: "team", label: "Your team" }),
        link("in", "mails", "app", { label: "mail" }),
        link("call", "app", "model", { label: "call" }),
        link("dial", "effort", "model", { label: "sets" }),
        link("reply", "model", "tickets", { label: "reply" }),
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
        "Keep the smallest model that still does the work well. Use the effort dial on that model.",
      ],
      callout:
        "The model is a dial too. Start with the strongest model to set a baseline, then swap down while the results stay good enough.",
      changed: [
        "The call names a model",
        "The strongest model sets the baseline",
      ],
      chapter: "technique",
      id: "the-model-dial",
      label: "The model dial",
      lever: {
        goal: {
          found:
            "The middle model files the mails almost as well as the strongest model and costs much less. The smallest model saves more, but it files too many mails wrong.",
          reading: "almost as good, much cheaper",
        },
        kind: "choice",
        options: [
          { label: "Strongest", reading: "the baseline: best, slow, costly" },
          { label: "Middle", reading: "almost as good, much cheaper" },
          { label: "Smallest", reading: "cheapest, files many mails wrong" },
        ],
        outcome: "On your own mails",
        prompt: "The model is",
        start: 0,
        task: "The readings are an example. Start at the strongest model. Then swap down. Find the cheapest model that still files the mails well.",
      },
      predict: {
        answer:
          "Start with the strongest model. It shows what is possible and gives a baseline. Then you can see what each smaller model loses.",
        options: [
          "The cheapest model",
          "The strongest model",
          "The newest model",
        ],
        question:
          "You build the mail sorter for the first time, and you do not know yet which model is good enough. With which model do you start?",
        right: 1,
      },
      scene: scene(
        queue("mails", { at: [0, 1], label: "Mails", level: 0.2 }),
        app("app", { at: [1, 1], label: "App" }),
        instructions("pick", {
          at: [1, 0],
          highlight: true,
          label: "Model",
          note: "strongest",
          tone: "green",
        }),
        instructions("effort", { at: [2, 0], label: "Effort", note: "middle" }),
        model("model", { at: [2, 1] }),
        system("tickets", { at: [3, 1], label: "Ticket system" }),
        human("you", { at: [4, 1], block: "team", label: "Your team" }),
        link("in", "mails", "app", { label: "mail" }),
        link("call", "app", "model", { label: "call" }),
        link("picks", "pick", "model", { highlight: true, label: "picks" }),
        link("dial", "effort", "model", { label: "sets" }),
        link("reply", "model", "tickets", { label: "reply" }),
        link("file", "tickets", "you", { label: "files" })
      ),
    },
    {
      body: [
        "You choose the middle model and a middle level of effort. Now look at the other problem. The ticket system expects three fields, each with a fixed kind of value. Your prompt asks for exactly that, and most replies fit.",
        {
          at: "model",
          text: "Some replies do not fit. The model puts a friendly sentence first. It omits a field. It writes quite high where only low, normal or high is permitted.",
        },
        {
          at: "tickets",
          text: "A person can understand such a reply. The program stops, and the mail waits until someone files it by hand.",
        },
      ],
      callout:
        "A program cannot read a reply that is almost correct. A reply that is almost in shape is a failed reply.",
      changed: [
        "The middle model, at middle effort",
        "A reply is almost in the correct shape",
        "The ticket system cannot read it",
        "Someone files the mail by hand",
      ],
      chapter: "problem",
      id: "almost-the-right-shape",
      label: "Almost the right shape",
      lever: {
        goal: {
          found:
            "Three of each hundred replies fail. With many mails, that small share becomes a daily task by hand.",
          reading: 15,
        },
        kind: "dial",
        min: 1,
        outcome: "Mails to file by hand each day",
        prompt: "Your team gets {{value}} hundred mails a day.",
        readings: [3, 6, 9, 12, 15],
        start: 1,
        task: "The numbers are an example. Make the number of mails larger. Find how many mails your team files by hand at five hundred mails a day.",
      },
      scene: scene(
        queue("mails", { at: [0, 1], label: "Mails", level: 0.2 }),
        app("app", { at: [1, 1], label: "App" }),
        instructions("pick", { at: [1, 0], label: "Model", note: "middle" }),
        instructions("effort", { at: [2, 0], label: "Effort", note: "middle" }),
        model("model", { at: [2, 1] }),
        system("tickets", {
          at: [3, 1],
          highlight: true,
          label: "Ticket system",
          note: "cannot read",
          tone: "red",
        }),
        human("you", {
          at: [4, 1],
          block: "team",
          label: "Your team",
          note: "by hand",
        }),
        link("in", "mails", "app", { label: "mail" }),
        link("call", "app", "model", { label: "call" }),
        link("picks", "pick", "model", { label: "picks" }),
        link("dial", "effort", "model", { label: "sets" }),
        link("reply", "model", "tickets", { highlight: true, label: "reply" }),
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
          text: "A model writes its reply piece by piece. With a schema, the provider permits for each piece only the choices that keep the reply in the shape. The model cannot write a reply that does not fit.",
        },
        "The name for this is constrained output, or structured output. It works for any program that reads a reply. A model reads receipts and returns an expense table: date, amount, cost code. The table drops into the ledger template with no edits.",
      ],
      callout:
        "A shape that you ask for in the prompt is a request. A schema that limits the output is a guarantee.",
      changed: [
        "A schema goes with the call",
        "Each reply fits the shape",
        "The ticket system reads all replies",
      ],
      chapter: "solution",
      id: "constrain-the-output",
      label: "Constrain the output",
      predict: {
        answer:
          "Do not only ask for the shape. Limit what the model can write, so that a reply outside the shape is not possible.",
        options: [
          "Ask again with firmer words",
          "Limit what the model can write",
          "Set the effort to high",
        ],
        question:
          "You asked for the shape in the prompt, and most replies fit. What makes each reply fit?",
        right: 1,
      },
      scene: scene(
        queue("mails", { at: [0, 1], label: "Mails", level: 0.2 }),
        app("app", { at: [1, 1], label: "App" }),
        instructions("pick", { at: [1, 0], label: "Model", note: "middle" }),
        instructions("effort", { at: [2, 0], label: "Effort", note: "middle" }),
        model("model", { at: [2, 1] }),
        guardrail("schema", {
          at: [2, 2],
          highlight: true,
          label: "Schema",
          note: "the shape",
          tone: "green",
        }),
        system("tickets", {
          at: [3, 1],
          label: "Ticket system",
          note: "reads",
        }),
        human("you", { at: [4, 1], block: "team", label: "Your team" }),
        link("in", "mails", "app", { label: "mail" }),
        link("call", "app", "model", { label: "call" }),
        link("picks", "pick", "model", { label: "picks" }),
        link("dial", "effort", "model", { label: "sets" }),
        link("limit", "schema", "model", { highlight: true, label: "limits" }),
        link("reply", "model", "tickets", { label: "reply" }),
        link("file", "tickets", "you", { label: "files" }),
        packet("sorted", "reply", { label: "fits", tone: "green" })
      ),
    },
    {
      body: [
        {
          at: "schema",
          text: "The schema guarantees the shape, not the content. A reply with a correct shape can file an angry mail as a calm question, and nothing stops.",
        },
        "The guarantee has gaps. A reply that stops at the length limit can still break the shape. A model that refuses to answer can break it too.",
        "Studies also disagree on whether a strict shape makes the reasoning worse. Test this on your own work.",
      ],
      callout:
        "A reply in the correct shape can still be wrong. Check the content separately from the shape.",
      changed: [
        "Each reply fits the shape",
        "The model still files some mails wrong",
      ],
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
            spot: ["schema"],
          },
          {
            label: "Urgency: quite high",
            reading: "the schema prevents it",
            spot: ["schema"],
          },
          {
            label: "Names the wrong order",
            reading: "the schema cannot prevent it",
            spot: ["you"],
          },
        ],
        outcome: "Result",
        prompt: "The reply has this fault",
        task: "Pick each fault. Find the fault that the schema cannot prevent.",
      },
      scene: scene(
        queue("mails", { at: [0, 1], label: "Mails", level: 0.2 }),
        app("app", { at: [1, 1], label: "App" }),
        instructions("pick", { at: [1, 0], label: "Model", note: "middle" }),
        instructions("effort", { at: [2, 0], label: "Effort", note: "middle" }),
        model("model", { at: [2, 1] }),
        guardrail("schema", {
          at: [2, 2],
          label: "Schema",
          note: "the shape",
        }),
        system("tickets", {
          at: [3, 1],
          label: "Ticket system",
          note: "reads",
        }),
        human("you", {
          at: [4, 1],
          block: "team",
          highlight: true,
          label: "Your team",
          note: "wrong desk",
          tone: "red",
        }),
        link("in", "mails", "app", { label: "mail" }),
        link("call", "app", "model", { label: "call" }),
        link("picks", "pick", "model", { label: "picks" }),
        link("dial", "effort", "model", { label: "sets" }),
        link("limit", "schema", "model", { label: "limits" }),
        link("reply", "model", "tickets", { label: "reply" }),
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
      changed: [
        "Each field can say unknown",
        "A mail with unknown goes to a person",
        "Code copies the order number",
      ],
      chapter: "technique",
      id: "give-the-shape-an-exit",
      label: "Give the shape an exit",
      scene: scene(
        queue("mails", { at: [0, 1], label: "Mails", level: 0.2 }),
        app("app", { at: [1, 1], label: "App" }),
        instructions("pick", { at: [1, 0], label: "Model", note: "middle" }),
        instructions("effort", { at: [2, 0], label: "Effort", note: "middle" }),
        model("model", { at: [2, 1], note: "points to the line" }),
        guardrail("schema", {
          at: [2, 2],
          highlight: true,
          label: "Schema",
          note: "can say unknown",
          tone: "green",
        }),
        system("tickets", {
          at: [3, 1],
          label: "Ticket system",
          note: "reads",
        }),
        human("you", {
          at: [4, 1],
          block: "team",
          highlight: true,
          label: "Your team",
          note: "checks unknown",
        }),
        link("in", "mails", "app", { label: "mail" }),
        link("call", "app", "model", { label: "call" }),
        link("picks", "pick", "model", { label: "picks" }),
        link("dial", "effort", "model", { label: "sets" }),
        link("limit", "schema", "model", { highlight: true, label: "limits" }),
        link("reply", "model", "tickets", { label: "reply" }),
        link("file", "tickets", "you", { highlight: true, label: "files" }),
        packet("sorted", "file", { label: "unknown: to a person" })
      ),
    },
    {
      body: [
        "The model and the effort are dials on the call. Start with the strongest model, then swap down. Use the smallest model and the lowest effort that still do your work well.",
        "A schema limits what the model can write. Thus a program can always read the reply. The schema guarantees the shape, not the content. Give the shape an exit for unknown.",
        "A program can act on a reply in a fixed shape. A tool call is such a reply: the model asks for an action in a fixed shape.",
      ],
      callout: "Next: how a model that only writes text completes a task.",
      changed: [],
      chapter: "recap",
      id: "recap",
      label: "What to keep",
      scene: scene(
        queue("mails", { at: [0, 1], label: "Mails", level: 0.2 }),
        app("app", { at: [1, 1], label: "App" }),
        instructions("pick", { at: [1, 0], label: "Model", note: "middle" }),
        instructions("effort", { at: [2, 0], label: "Effort", note: "middle" }),
        model("model", { at: [2, 1] }),
        guardrail("schema", {
          at: [2, 2],
          label: "Schema",
          note: "the shape",
        }),
        system("tickets", { at: [3, 1], label: "Ticket system" }),
        human("you", { at: [4, 1], block: "team", label: "Your team" }),
        link("in", "mails", "app", { label: "mail" }),
        link("call", "app", "model", { label: "call" }),
        link("picks", "pick", "model", { label: "picks" }),
        link("dial", "effort", "model", { label: "sets" }),
        link("limit", "schema", "model", { label: "limits" }),
        link("reply", "model", "tickets", { label: "reply" }),
        link("file", "tickets", "you", { label: "files" })
      ),
    },
  ],
  subtitle:
    "Three settings on a call: which model, how hard to think and what shape the answer has",
  title: "Dials and shapes: model, effort and structured output",
  volatility: "evergreen",
});
