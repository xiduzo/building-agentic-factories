import { scene } from "@factories/scene/build";
import {
  agent,
  contextWindow,
  human,
  instructions,
  link,
  packet,
  queue,
  repository,
  system,
} from "@factories/scene/kit";
import { defineLesson } from "../../src/define-lesson.ts";
import { fact } from "../../src/facts.ts";

export default defineLesson({
  difficulty: "intermediate",
  id: "a-spec-an-agent-can-build-from",
  minutes: 11,
  module: "05-proving-the-work",
  recall: [
    {
      answer:
        "The agent could not know who reads the summary, and it had no definition of done. So it guessed what to keep.",
      options: [
        "A stronger instruction to include each rule of the policy",
        "Who reads the summary, and what it must answer for them",
        "A longer request that describes the policy in more detail",
      ],
      question:
        "You ask an agent for a summary of the leave policy. It is neat, but it omits the rule for part-time staff. What was missing in the request?",
      right: 1,
      wrong: [
        {
          at: 0,
          why: "A summary cannot hold each rule. The agent must still guess which rules are important to the reader.",
        },
        {
          at: 2,
          why: "The agent can read the policy itself. It cannot read who the summary is for.",
        },
      ],
    },
    {
      answer:
        "What the agent can find. Write what it cannot know, when you accept the work and what must never occur.",
      options: [
        "What the agent can find in the files",
        "The rules that are obvious to you",
        "The example cases with their results",
      ],
      question: "You want to keep a spec short. What do you leave out of it?",
      right: 0,
      wrong: [
        {
          at: 1,
          why: "The rules that are obvious to you are in no file. The agent can only guess them.",
        },
        {
          at: 2,
          why: "The example cases say when the work is done. Without them the agent cannot tell.",
        },
      ],
    },
  ],
  reviewedAt: "2026-12-05",
  steps: [
    {
      body: [
        "The harness around the agent is in place, and you test each part of it. Now look at the work that you give the agent.",
        "You run a small web shop. You ask your agent: add discount codes to the checkout.",
        "To you the request is complete. You know how discounts work in your shop. You used them for years.",
      ],
      callout:
        "A request is clear to the person who wrote it. That says nothing about the reader.",
      chapter: "setup",
      id: "a-request-in-one-line",
      label: "A request in one line",
      scene: scene(
        human("you", { at: [0, 1] }),
        agent("agent", { at: [2, 1] }),
        contextWindow("input", { at: [3, 0], label: "Context", level: 0.1 }),
        repository("shop", { at: [4, 1], block: "page", label: "Shop" }),
        link("ask", "you", "agent", { label: "ask" }),
        link("holds", "input", "agent", { label: "reads" }),
        link("writes", "agent", "input", { label: "writes" }),
        link("builds", "agent", "shop", { dashed: true, label: "builds" }),
        packet("request", "ask", { label: "add discount codes" })
      ),
    },
    {
      body: [
        {
          at: "agent",
          text: "The agent reads the code of the shop and builds the feature. It reports that discount codes work. Nothing in the report sounds unsure.",
        },
        {
          at: "shop",
          text: "You try one code. The code also decreases the shipping cost. It works together with sale prices. A customer can use it again on every order.",
        },
      ],
      callout:
        "The agent did not know your rules, so it guessed. It did not tell you which parts were guesses.",
      chapter: "problem",
      id: "confident-and-wrong",
      label: "Confident and wrong",
      predict: {
        answer:
          "It guesses and reports that the work is done. The agent did not know your rules, and a guess looks the same as a rule in its report.",
        options: [
          "It asks you for each rule before it builds",
          "It guesses the rules and reports the work as done",
          "It builds the feature and lists its guesses for you",
        ],
        question:
          "The agent has one line: add discount codes. The request does not give your rules for discounts. What does the agent most often do about the rules it does not know?",
        right: 1,
        wrong: [
          {
            at: 0,
            why: "An agent can ask, but nothing in the request tells it to. Most often it continues with the most probable rule.",
          },
          {
            at: 2,
            why: "The report sounds sure in each line. The agent seldom marks a guess unless you ask for that.",
          },
        ],
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        agent("agent", { at: [2, 1], note: "done" }),
        contextWindow("input", { at: [3, 0], label: "Context", level: 0.3 }),
        repository("shop", {
          at: [4, 1],
          block: "page",
          highlight: true,
          label: "Shop",
          note: "wrong totals",
          tone: "red",
        }),
        link("ask", "you", "agent", { label: "ask" }),
        link("holds", "input", "agent", { label: "reads" }),
        link("writes", "agent", "input", { label: "writes" }),
        link("builds", "agent", "shop", { highlight: true, label: "builds" }),
        packet("guess", "builds", { label: "guesses", tone: "red" })
      ),
    },
    {
      body: [
        {
          at: "agent",
          text: "An agent reads well what is there: the files, the patterns, the structure of other parts.",
        },
        {
          at: "you",
          text: "Your discount rules were in none of them. You agreed on them in a meeting.",
        },
        "Three questions find such gaps. What does the agent not know? How will it know that the work is done? What must never occur?",
      ],
      callout:
        "Write what the agent cannot find in the files. Omit what it can find.",
      chapter: "insight",
      id: "what-the-agent-could-not-see",
      label: "What the agent could not see",
      lever: {
        goal: {
          found:
            "No file holds this rule. Only you know it, so the agent can only guess it. Such knowledge belongs in your request.",
          reading: "only you know it",
        },
        kind: "choice",
        options: [
          {
            label: "Name of the price field",
            reading: "the agent can read it",
            scene: {
              put: [
                repository("shop", {
                  at: [4, 1],
                  block: "page",
                  highlight: true,
                  label: "Shop",
                  note: "has the field",
                  tone: "green",
                }),
                agent("agent", { at: [2, 1], note: "reads it" }),
                packet("found", "builds", { label: "found", tone: "green" }),
              ],
            },
            spot: ["shop"],
          },
          {
            label: "How the cart adds prices",
            reading: "the agent can read it",
            scene: {
              put: [
                repository("shop", {
                  at: [4, 1],
                  block: "page",
                  highlight: true,
                  label: "Shop",
                  note: "has the cart",
                  tone: "green",
                }),
                agent("agent", { at: [2, 1], note: "reads it" }),
                packet("found", "builds", { label: "found", tone: "green" }),
              ],
            },
            spot: ["shop"],
          },
          {
            label: "One use for a customer",
            reading: "only you know it",
            scene: {
              put: [
                human("you", {
                  at: [0, 1],
                  highlight: true,
                  note: "only you know",
                  tone: "amber",
                }),
                agent("agent", { at: [2, 1], note: "must guess", tone: "red" }),
                link("builds", "agent", "shop", {
                  dashed: true,
                  label: "builds",
                }),
                packet("found", "ask", { label: "not sent", tone: "red" }),
              ],
            },
            spot: ["you"],
          },
        ],
        outcome: "Where it is",
        prompt: "The agent needs to know",
        task: "Pick each piece of knowledge. Find the piece that the agent cannot get from the files.",
      },
      scene: scene(
        human("you", { at: [0, 1], highlight: true, note: "knows the rules" }),
        agent("agent", { at: [2, 1], note: "cannot see them" }),
        contextWindow("input", { at: [3, 0], label: "Context", level: 0.3 }),
        repository("shop", {
          at: [4, 1],
          block: "page",
          label: "Shop",
          note: "wrong totals",
          tone: "red",
        }),
        link("ask", "you", "agent", { label: "ask" }),
        link("holds", "input", "agent", { label: "reads" }),
        link("writes", "agent", "input", { label: "writes" }),
        link("builds", "agent", "shop", { label: "builds" })
      ),
    },
    {
      body: [
        {
          at: "spec",
          text: "A spec is a short text that says what the agent must build. Your spec answers the three questions.",
        },
        "What the agent does not know: one code for each order, not on shipping, not on sale prices, one use for each customer. How it knows that the work is done: three example orders with the totals that they must give.",
        "What must never occur: a total below zero.",
      ],
      callout:
        "A spec says what the agent does not know, how it will know that the work is done, and what must never occur.",
      chapter: "technique",
      id: "three-answers-on-one-page",
      label: "Three answers on one page",
      lever: {
        goal: {
          found:
            "Each part closes one gap. The rules stop the guesses, the example orders define done, and the limit names what must never occur.",
          reading: "has all three answers",
        },
        kind: "switches",
        otherwise: "can let a total go below zero",
        outcome: "The agent",
        prompt: "The spec holds",
        rules: [
          {
            off: [0],
            reading: "guesses your rules",
            scene: {
              put: [
                agent("agent", { at: [2, 1], note: "guesses", tone: "red" }),
                repository("shop", {
                  at: [4, 1],
                  block: "page",
                  label: "Shop",
                  note: "wrong totals",
                  tone: "red",
                }),
              ],
            },
          },
          {
            off: [1],
            reading: "cannot tell when the work is done",
            scene: {
              put: [
                agent("agent", {
                  at: [2, 1],
                  note: "done when?",
                  tone: "amber",
                }),
              ],
            },
          },
          {
            on: [0, 1, 2],
            reading: "has all three answers",
            scene: {
              put: [
                agent("agent", {
                  at: [2, 1],
                  note: "nothing to guess",
                  tone: "green",
                }),
                link("loads", "spec", "input", {
                  highlight: true,
                  label: "loads",
                }),
                link("builds", "agent", "shop", { label: "builds" }),
                repository("shop", {
                  at: [4, 1],
                  block: "page",
                  label: "Shop",
                  note: "right totals",
                  tone: "green",
                }),
              ],
            },
          },
          {
            off: [2],
            reading: "can let a total go below zero",
            scene: {
              put: [
                repository("shop", {
                  at: [4, 1],
                  block: "page",
                  highlight: true,
                  label: "Shop",
                  note: "below zero",
                  tone: "red",
                }),
              ],
            },
          },
        ],
        switches: [
          {
            label: "The four rules",
            on: false,
            scene: {
              put: [
                packet("rules", "loads", {
                  at: 0.2,
                  label: "rules",
                  tone: "green",
                }),
              ],
            },
          },
          {
            label: "Example orders",
            on: false,
            scene: {
              put: [
                packet("examples", "loads", {
                  at: 0.5,
                  label: "examples",
                  tone: "green",
                }),
              ],
            },
          },
          {
            label: "What must never occur",
            on: false,
            scene: {
              put: [
                packet("limit", "loads", {
                  at: 0.8,
                  label: "limit",
                  tone: "green",
                }),
              ],
            },
          },
        ],
        task: "Add the parts of the spec one at a time. Find what goes wrong when a part is not there.",
      },
      predict: {
        answer:
          "The rules stop the guesses. The example orders with their totals say when the work is done. The limit names what must never occur.",
        options: [
          "The four rules, each with the reason for the rule",
          "The rules, example orders with totals, and what must never occur",
          "Many example orders with the totals that they must give",
          "Each change that the agent must make, file by file",
        ],
        partly: [
          {
            at: 2,
            why: "The example orders say when the work is done. But the agent must still guess the rules behind the totals, and nothing names what must never occur.",
          },
        ],
        question:
          "The agent guessed four rules. What do you write so that it has nothing to guess and knows when the work is done?",
        right: 1,
        wrong: [
          {
            at: 0,
            why: "The rules stop the guesses. But nothing says when the work is done, or what must never occur.",
          },
          {
            at: 3,
            why: "The agent can find the changes in the files itself. Write what it cannot find.",
          },
        ],
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        instructions("spec", {
          at: [2, 0],
          highlight: true,
          label: "Spec",
          note: "three answers",
        }),
        agent("agent", { at: [2, 1] }),
        contextWindow("input", { at: [3, 0], label: "Context", level: 0.3 }),
        repository("shop", { at: [4, 1], block: "page", label: "Shop" }),
        link("ask", "you", "agent", { label: "ask" }),
        link("write", "you", "spec", { highlight: true, label: "writes" }),
        link("loads", "spec", "input", { dashed: true, label: "loads" }),
        link("holds", "input", "agent", { label: "reads" }),
        link("writes", "agent", "input", { label: "writes" }),
        link("builds", "agent", "shop", { dashed: true, label: "builds" })
      ),
    },
    {
      body: [
        {
          at: "spec",
          text: "The middle answer has a name: acceptance criteria. These are the tests that the result must pass before you accept it. Your three example orders with their totals are the acceptance criteria for the discount codes.",
        },
        "Now a different task. HR asks an agent for a summary of the expense policy for new staff. The same three questions find the gaps.",
        {
          at: "shop",
          text: "The HR spec has three lines. The readers are new staff, not managers. For each question that new staff asked last year, the summary gives the answer of the policy. The summary states no limit that the policy does not state.",
        },
      ],
      callout:
        "Acceptance criteria say when you accept the work. Write them for a summary as you write them for code.",
      chapter: "insight",
      id: "acceptance-criteria-for-a-summary",
      label: "Acceptance criteria, for code and for HR",
      lever: {
        goal: {
          found:
            "This line is the acceptance criterion. It is a test that the summary must pass before HR accepts it, as the example orders were for the shop.",
          reading: "when the work is done",
        },
        kind: "choice",
        options: [
          {
            label: "Readers are new staff",
            reading: "what the agent does not know",
            scene: {
              put: [
                human("you", {
                  at: [0, 1],
                  highlight: true,
                  label: "HR",
                  note: "knows the readers",
                }),
                packet("line", "ask", { label: "new staff" }),
              ],
            },
            spot: ["you"],
          },
          {
            label: "Answers staff questions",
            reading: "when the work is done",
            scene: {
              put: [
                instructions("spec", {
                  at: [2, 0],
                  highlight: true,
                  label: "Spec",
                  note: "acceptance criteria",
                  tone: "green",
                }),
                link("loads", "spec", "input", {
                  highlight: true,
                  label: "loads",
                }),
                packet("line", "loads", { label: "the test", tone: "green" }),
              ],
            },
            spot: ["spec"],
          },
          {
            label: "No limit not in policy",
            reading: "what must never occur",
            scene: {
              put: [
                repository("shop", {
                  at: [4, 1],
                  block: "page",
                  highlight: true,
                  label: "Summary",
                  note: "no new limits",
                  tone: "red",
                }),
                packet("line", "builds", { label: "never", tone: "red" }),
              ],
            },
            spot: ["shop"],
          },
        ],
        outcome: "This line tells the agent",
        prompt: "The line of the HR spec",
        task: "Pick each line of the HR spec. Find the line that is an acceptance criterion.",
      },
      scene: scene(
        human("you", { at: [0, 1], label: "HR" }),
        instructions("spec", {
          at: [2, 0],
          highlight: true,
          label: "Spec",
          note: "for the summary",
        }),
        agent("agent", { at: [2, 1] }),
        contextWindow("input", { at: [3, 0], label: "Context", level: 0.3 }),
        repository("shop", {
          at: [4, 1],
          block: "page",
          highlight: true,
          label: "Summary",
          note: "expense policy",
        }),
        link("ask", "you", "agent", { label: "ask" }),
        link("write", "you", "spec", { label: "writes" }),
        link("loads", "spec", "input", { dashed: true, label: "loads" }),
        link("holds", "input", "agent", { label: "reads" }),
        link("writes", "agent", "input", { label: "writes" }),
        link("builds", "agent", "shop", { dashed: true, label: "drafts" })
      ),
    },
    {
      body: [
        "Often you do not know all the answers yet. Then change the roles. Tell the agent to interview you until it can write the spec.",
        {
          at: "agent",
          text: "The agent asks about the points that you left open. Can a customer combine two codes? What does an expired code do? Then it writes the spec to a file.",
        },
        {
          at: "input",
          text: "Start a new run with only that file. The context is clean. The agent knows what done means: the three example orders and their totals. It cannot check that itself yet.",
        },
      ],
      callout:
        "The spec is the handover: what the agent must build, and a written definition of done.",
      chapter: "technique",
      id: "let-the-agent-interview-you",
      label: "Let the agent interview you, then start fresh",
      predict: {
        answer:
          "Only the spec file. It holds what the agent must build and when the work is done.",
        options: [
          "The full interview and the spec file",
          "Only the spec file that the agent wrote",
          "The first request: the agent knows the rules now",
        ],
        partly: [
          {
            at: 0,
            why: "The spec is there, so the agent can build. But the long talk fills the window with text that the spec already holds.",
          },
        ],
        question:
          "The agent interviewed you for a long time and wrote the spec to a file. You start a new run to build the feature. What do you put in its context?",
        right: 1,
        wrong: [
          {
            at: 2,
            why: "A new run starts with a clean context. That context holds nothing of the interview.",
          },
        ],
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        instructions("spec", {
          note: "new run reads it",
          at: [2, 0],
          label: "Spec",
        }),
        agent("agent", { at: [2, 1], note: "fresh start" }),
        contextWindow("input", { at: [3, 0], label: "Context", level: 0.15 }),
        repository("shop", {
          at: [4, 1],
          block: "page",
          highlight: true,
          label: "Shop",
          note: "built from the spec",
        }),
        link("ask", "you", "agent", { label: "answers" }),
        link("drafts", "agent", "spec", { label: "writes" }),
        link("loads", "spec", "input", { highlight: true, label: "loads" }),
        link("holds", "input", "agent", { label: "reads" }),
        link("writes", "agent", "input", { label: "writes" }),
        link("builds", "agent", "shop", { label: "builds" }),
        packet("handover", "loads", { label: "the spec", tone: "green" })
      ),
    },
    {
      body: [
        "A finance team writes a spec for an agent that pays invoices. Rule one: an invoice over the limit needs approval. Rule two: the agent pays an invoice from a trusted supplier at once.",
        {
          at: "spec",
          text: "Each rule reads well alone. A reviewer reads the rules one at a time and finds no problem. The agent builds both rules and reports no problem.",
        },
        {
          at: "agent",
          text: "Ask the agent to list each place where it chose. Its choices show where the spec is not clear.",
        },
      ],
      callout:
        "Spec faults sit between rules: one sentence with two meanings, two rules that cannot both hold, a case that no rule covers. Read the rules together.",
      chapter: "problem",
      id: "faults-between-rules",
      label: "Each rule reads well, and the spec is wrong",
      predict: {
        answer:
          "Between the rules. Each rule is correct alone. For this invoice they disagree, and the agent picks one without a word. Read the rules together, and look for the cases where they meet.",
        options: [
          "In the agent: it broke rule one and did not say so",
          "In rule two: it gives trusted suppliers too much",
          "Between the rules: no rule says which one wins",
        ],
        partly: [
          {
            at: 0,
            why: "The agent did choose without a word, and that hides the problem. But it followed rule two as written. The spec permits the two answers.",
          },
        ],
        question:
          "A trusted supplier sends an invoice over the limit. The agent pays it at once and reports no problem. Where is the fault?",
        right: 2,
        wrong: [
          {
            at: 1,
            why: "Rule two is correct alone. It fails only where it meets rule one.",
          },
        ],
      },
      scene: scene(
        human("you", { at: [0, 1], label: "Finance" }),
        instructions("spec", {
          at: [2, 0],
          highlight: true,
          label: "Spec",
          note: "invoice rules",
        }),
        agent("agent", { at: [2, 1], note: "picks one" }),
        contextWindow("input", { at: [3, 0], label: "Context", level: 0.15 }),
        repository("shop", {
          at: [4, 1],
          block: "ledger",
          label: "Payments",
        }),
        link("ask", "you", "agent", { label: "ask" }),
        link("loads", "spec", "input", { label: "loads" }),
        link("holds", "input", "agent", { label: "reads" }),
        link("writes", "agent", "input", { label: "writes" }),
        link("builds", "agent", "shop", { label: "pays" }),
        packet("invoice", "loads", {
          label: "approve or pay?",
          tone: "amber",
        })
      ),
    },
    {
      body: [
        "A shipping firm lets an agent approve large orders. Experts wrote the approval rules as text, and the agent reads them. An order system checks the same orders in code.",
        {
          at: "orders",
          text: "One order passes the agent and fails in the order system. Nothing reports an error. Each part says that it followed the rules.",
        },
      ],
      callout:
        "Two parts give two answers for one case. Compare where each part gets its rule.",
      chapter: "technique",
      diagnose: {
        clues: {
          agent:
            "The agent read the written rule and applied it correctly. Its yes follows the rule.",
          orders:
            "The order is the same in both places. So the difference is in a rule, not in the order.",
          spec: "The written rule is the one that the experts agreed. It is the reference. Look for a part that uses a different limit.",
          you: "You see two answers. Look at where each answer gets its rule.",
        },
        fault: "check",
        found:
          "The order system holds its own copy of the limit, and that copy is lower than the written rule. One rule lived in two places, and the copies became different with no error. Keep one copy, and let the other part read it.",
        otherwise:
          "This part did its job with what it had. Compare the limit that each part uses.",
        task: "The same order gets a yes from the agent and a no from the order system. Find the part where the work first went wrong.",
      },
      id: "your-turn-one-order-two-answers",
      label: "Your turn: one order, two answers",
      scene: scene(
        human("you", { at: [0, 1], label: "Experts" }),
        instructions("spec", { at: [2, 0], label: "Written rules" }),
        agent("agent", { at: [2, 1], label: "Approval agent" }),
        queue("orders", { at: [3, 1], label: "Orders", level: 0.4 }),
        system("check", { at: [4, 1], label: "Order system" }),
        link("write", "you", "spec", { label: "writes" }),
        link("reads", "spec", "agent", { label: "reads" }),
        link("ordera", "orders", "agent", { label: "same order" }),
        link("orderb", "orders", "check", { label: "same order" }),
        packet("yes", "ordera", { label: "yes", tone: "green" }),
        packet("no", "orderb", { label: "no", tone: "red" })
      ),
    },
    {
      body: [
        {
          at: "spec",
          text: `The short spec helped, so you write more. Some tools change each request into a set of long documents. One practitioner gave such a tool a small bug. The tool returned ${fact("m05.spec.criteria-for-one-small-bug")} to read first.`,
        },
        {
          at: "you",
          text: "More text is more for you to review.",
        },
        {
          at: "agent",
          text: "The agent reads a spec as it reads an instruction file: as advice. The same practitioner often saw agents skip lines of a long spec.",
        },
      ],
      callout:
        "A spec costs time to read, for you and for the agent. Size it to the task. Length does not make the agent follow it.",
      chapter: "trade-off",
      id: "the-spec-that-grew",
      label: "The spec that grew",
      lever: {
        goal: {
          found:
            "A short spec leaves less to skip and less for you to review. Size the spec to the task.",
          reading: 0,
        },
        follow: { note: "{{value}} pages", part: "input" },
        kind: "dial",
        min: 1,
        outcome: "Spec lines the agent missed",
        prompt: "Give the agent a spec of {{value}} pages.",
        readings: [0, 0, 1, 2, 4, 5],
        scenes: [
          {
            from: 1,
            put: [
              instructions("spec", {
                at: [2, 0],
                label: "Spec",
                note: "short",
                tone: "green",
              }),
              agent("agent", { at: [2, 1], note: "follows it", tone: "green" }),
              repository("shop", {
                at: [4, 1],
                block: "page",
                label: "Shop",
                tone: "green",
              }),
              packet("skipped", "builds", {
                label: "all rules",
                tone: "green",
              }),
            ],
          },
          {
            from: 3,
            put: [
              instructions("spec", {
                at: [2, 0],
                highlight: true,
                label: "Spec",
                note: "long",
                tone: "amber",
              }),
              agent("agent", { at: [2, 1], note: "skipped a rule" }),
              packet("skipped", "builds", {
                label: "a rule missing",
                tone: "amber",
              }),
            ],
          },
          {
            from: 5,
            put: [
              agent("agent", {
                at: [2, 1],
                note: "skipped rules",
                tone: "red",
              }),
              packet("skipped", "builds", {
                label: "rules missing",
                tone: "red",
              }),
            ],
          },
        ],
        start: 6,
        task: "The numbers are an example. Make the spec shorter, one page at a time. Find a length at which the agent misses no line.",
      },
      predict: {
        answer:
          "It skips some lines. The agent reads a spec as advice, and a longer spec gives it more lines to skip.",
        options: [
          "It follows each line, because you wrote each line",
          "It reads all of it and skips some of the lines",
          "It asks you which of the lines are important",
        ],
        question:
          "The short spec helped. Now you write a spec of many pages, with each detail in it. What does the agent most often do with the long spec?",
        right: 1,
        wrong: [
          {
            at: 0,
            why: "The agent reads a spec as advice. It does not follow a line only because the line is there.",
          },
          {
            at: 2,
            why: "The agent seldom asks. Most often it skips a line and does not tell you.",
          },
        ],
      },
      scene: scene(
        human("you", { at: [0, 1], note: "still reading" }),
        instructions("spec", {
          at: [2, 0],
          highlight: true,
          label: "Spec",
          note: "pages long",
          tone: "red",
        }),
        agent("agent", { at: [2, 1], note: "skipped a rule" }),
        contextWindow("input", {
          at: [3, 0],
          label: "Context",
          level: 0.8,
          tone: "amber",
        }),
        repository("shop", {
          at: [4, 1],
          block: "page",
          label: "Shop",
          tone: "amber",
        }),
        link("ask", "you", "agent", { label: "ask" }),
        link("loads", "spec", "input", { highlight: true, label: "loads" }),
        link("holds", "input", "agent", { label: "reads" }),
        link("writes", "agent", "input", { label: "writes" }),
        link("builds", "agent", "shop", { label: "builds" }),
        packet("skipped", "builds", { label: "a rule missing", tone: "red" })
      ),
    },
    {
      body: [
        {
          at: "spec",
          text: "Some people take one more step. People edit only the spec, and agents make all other work from it. Practitioners disagree about this.",
        },
        "Doubters say that the same spec can give different work on each run. One practitioner saw this when she built from one spec several times.",
      ],
      callout:
        "A spec before the work is safe practice. The spec as the only source is an open bet.",
      chapter: "trade-off",
      id: "is-the-spec-the-only-source",
      label: "Is the spec the only source?",
      scene: scene(
        human("you", { at: [0, 1] }),
        instructions("spec", {
          at: [2, 0],
          highlight: true,
          label: "Spec",
          note: "only source?",
        }),
        agent("agent", { at: [2, 1] }),
        contextWindow("input", { at: [3, 0], label: "Context", level: 0.15 }),
        repository("shop", {
          at: [4, 1],
          block: "page",
          label: "Shop",
          note: "never by hand?",
        }),
        link("ask", "you", "agent", { label: "ask" }),
        link("write", "you", "spec", { highlight: true, label: "edits" }),
        link("loads", "spec", "input", { label: "loads" }),
        link("holds", "input", "agent", { label: "reads" }),
        link("writes", "agent", "input", { label: "writes" }),
        link("builds", "agent", "shop", { dashed: true, label: "builds" })
      ),
    },
    {
      body: [
        "A vague request gives a confident wrong result. The agent fills every gap with a guess.",
        "A spec closes the gaps: what the agent does not know, how it will know that the work is done, what must never occur. The tests for done are the acceptance criteria, for code and for an HR summary.",
        "Read the rules together: faults sit between them. Let the agent interview you to find the gaps. Keep the spec short. The agent reads it as advice, and a long spec only gives it more to skip.",
      ],
      callout:
        "Next: the spec says when the work is done. A check makes that hold: code that passes or fails the work, the same way every time.",
      chapter: "recap",
      explain: {
        criteria: [
          "It names something that the agent cannot find in the files.",
          "It says when the work is done, as something that a person or a check can decide.",
          "A different person can read it and accept or refuse the work.",
        ],
        question:
          "Think of a task that you can give to an agent this week. What does the agent not know, and how will it know that the work is done?",
        sample:
          "I want a summary of the complaints of last month. The agent does not know that we count a complaint one time for each customer, and that refunds are a group of their own. The work is done when each complaint is in one group and the sum of the groups is the total of the export.",
      },
      id: "recap",
      label: "What to keep",
      scene: scene(
        human("you", { at: [0, 1] }),
        instructions("spec", { at: [2, 0], label: "Spec" }),
        agent("agent", { at: [2, 1] }),
        contextWindow("input", { at: [3, 0], label: "Context", level: 0.15 }),
        repository("shop", { at: [4, 1], block: "page", label: "Shop" }),
        link("ask", "you", "agent", { label: "ask" }),
        link("loads", "spec", "input", { label: "loads" }),
        link("holds", "input", "agent", { label: "reads" }),
        link("writes", "agent", "input", { label: "writes" }),
        link("builds", "agent", "shop", { label: "builds" })
      ),
    },
  ],
  subtitle: "What to write down before the work starts, and when to stop",
  title: "A spec an agent can build from",
  volatility: "fast",
});
