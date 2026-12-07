import { scene } from "@factories/scene/build";
import {
  agent,
  contextWindow,
  flow,
  hop,
  human,
  instructions,
  link,
  packet,
  queue,
  repository,
  tool,
} from "@factories/scene/kit";
import { defineLesson } from "../../src/define-lesson.ts";
import { fact } from "../../src/facts.ts";

export default defineLesson({
  difficulty: "intermediate",
  id: "the-agent-asks-a-person",
  minutes: 9,
  module: "06-long-running-agents",
  recall: [
    {
      answer:
        "A designed pause. The question goes to the person, the task waits with its state saved, and the other tasks continue.",
      options: [
        "It asks through a tool, saves its state and stops",
        "It takes the likely answer and marks the result as a guess",
        "It stops the run, so that no guess can enter the results",
      ],
      partly: [
        {
          at: 1,
          why: "The mark makes the guess visible, and that is better than a silent guess. But the agent acts before a person sees the mark.",
        },
      ],
      question:
        "An unattended agent lacks one fact that only a person knows. Which design is best?",
      right: 0,
      wrong: [
        {
          at: 2,
          why: "No guess ships, but the other ready tasks stop too. The person finds a night with no work done.",
        },
      ],
    },
    {
      answer:
        "The person reads each question less, as with approval fatigue. So ask rarely, gather the questions and offer options.",
      options: [
        "The person reads each question less, and poor answers ship",
        "The runs wait so long that the work of the night is not done",
        "The agent loses its work each time it stops to ask",
      ],
      question:
        "An agent asks a person about each small doubt. What goes wrong?",
      right: 0,
      wrong: [
        {
          at: 1,
          why: "A task that waits for a person does not block the other tasks. The night still does its work.",
        },
        {
          at: 2,
          why: "The run saves its state before it stops. The answer starts it again where it stopped.",
        },
      ],
    },
  ],
  reviewedAt: "2026-12-05",
  steps: [
    {
      body: [
        {
          at: "tasks",
          text: "As in the last lesson, an agent takes ready tasks from a task graph. It works all night, and nobody watches.",
        },
        {
          at: "agent",
          text: "Some tasks hold a question that the agent cannot answer. An expense claim has no receipt. A code change needs a product decision. A letter to a candidate has no clear salary.",
        },
        "Only a person can answer these questions, and nobody is awake.",
      ],
      callout:
        "An unattended agent meets questions that only a person can answer.",
      chapter: "setup",
      id: "a-question-at-night",
      label: "A question with nobody there",
      scene: scene(
        queue("tasks", {
          at: [1, 1],
          label: "Task graph",
          level: 0.8,
          note: "ready tasks",
        }),
        contextWindow("input", { at: [2, 0], label: "Context", level: 0.2 }),
        agent("agent", {
          at: [2, 1],
          highlight: true,
          note: "nobody watches",
        }),
        repository("out", { at: [4, 1], block: "ledger", label: "Results" }),
        link("take", "tasks", "agent", { label: "takes" }),
        link("read", "input", "agent", { label: "reads" }),
        link("writes", "agent", "input", { label: "writes" }),
        link("ret", "agent", "out", { label: "returns" }),
        packet("claim", "take", { label: "no receipt", tone: "amber" })
      ),
    },
    {
      body: [
        {
          at: "out",
          text: "In the morning, you find an approved claim. The change uses one reading of the product rule. The letter states a salary. Each guess looks as finished as the work around it.",
        },
        {
          at: "agent",
          text: "The agent had two ways out: guess, or stop the run. A guess looks like progress, so most often it guesses.",
        },
        "When it stops instead, the run fails on the question. The other ready tasks of the night stop with it.",
      ],
      callout:
        "A guess looks as finished as the rest of the work. You find it only when it causes harm.",
      chapter: "problem",
      id: "it-guesses",
      label: "It guesses, and the guess looks finished",
      predict: {
        answer:
          "A decision with no sign of a guess. The agent can only complete the task or fail, so it picks the likely answer.",
        options: [
          "A claim that the agent left open, with a note about the receipt",
          "A decision on the claim, with no sign that it is a guess",
          "A run that stopped at the claim, with the later tasks not done",
        ],
        partly: [
          {
            at: 2,
            why: "This can happen: the run fails on the question, and the other tasks stop with it. But a guess looks like progress, so the agent more frequently guesses.",
          },
        ],
        question:
          "The expense claim has no receipt, nobody is awake, and the agent has no way to ask. What do you most likely find in the morning?",
        right: 1,
        wrong: [
          {
            at: 0,
            why: "Nothing tells the agent to leave a task open or to write a note. Its instruction is to complete the tasks.",
          },
        ],
      },
      scene: scene(
        queue("tasks", {
          at: [1, 1],
          label: "Task graph",
          level: 0.1,
          note: "all closed",
        }),
        contextWindow("input", { at: [2, 0], label: "Context", level: 0.2 }),
        agent("agent", { at: [2, 1], note: "guesses" }),
        repository("out", {
          at: [4, 1],
          block: "ledger",
          highlight: true,
          label: "Results",
          note: "three guesses",
          tone: "red",
        }),
        link("take", "tasks", "agent", { label: "takes" }),
        link("read", "input", "agent", { label: "reads" }),
        link("writes", "agent", "input", { label: "writes" }),
        link("ret", "agent", "out", { highlight: true, label: "returns" }),
        packet("guess", "ret", { label: "looks done", tone: "red" })
      ),
    },
    {
      body: [
        {
          at: "ask",
          text: "Give the agent one more tool: ask a person. The agent writes the question, what it found, and the options it sees. The tool sends the question to the person who owns the decision.",
        },
        {
          at: "agent",
          text: `An exit changes what an agent does. You saw this in the lesson on the agent that edited the test. In one study, an option to flag a task for a person cut the cheating of one model ${fact("m05.gaming.with-flag-tool")}.`,
        },
        "A question is now a normal tool call, as a search or a save is. It is not a failure.",
      ],
      callout: "Give the agent a third way out: a tool that asks a person.",
      chapter: "technique",
      id: "a-tool-to-ask",
      label: "A tool to ask a person",
      scene: scene(
        queue("tasks", { at: [1, 1], label: "Task graph", level: 0.8 }),
        contextWindow("input", { at: [2, 0], label: "Context", level: 0.2 }),
        agent("agent", { at: [2, 1] }),
        tool("ask", {
          at: [2, 2],
          highlight: true,
          label: "Ask a person",
          tone: "green",
        }),
        human("person", { at: [3, 2], label: "Person", note: "owns it" }),
        repository("out", { at: [4, 1], block: "ledger", label: "Results" }),
        link("take", "tasks", "agent", { label: "takes" }),
        link("read", "input", "agent", { label: "reads" }),
        link("writes", "agent", "input", { label: "writes" }),
        link("ret", "agent", "out", { label: "returns" }),
        link("q", "agent", "ask", { highlight: true, label: "asks" }),
        link("send", "ask", "person", { label: "question" }),
        packet("question", "q", { label: "question, options", tone: "green" }),
        flow(hop("take"), hop("read"), hop("writes"), hop("q"), hop("send"))
      ),
    },
    {
      body: [
        {
          at: "state",
          text: "The answer can take hours. So the agent does not wait. It records its state: the task, the work so far, and the question. Then it stops.",
        },
        {
          at: "tasks",
          text: "The task gets the status waiting for a person. As with a status in the task graph, no agent takes it now. The other ready tasks continue.",
        },
        {
          at: "person",
          text: "When the answer comes, a new run starts from the saved state, with the answer in its context. The work continues where it stopped.",
        },
      ],
      callout:
        "Save the state, mark the task as waiting for a person, and stop. The answer starts the run again where it stopped.",
      chapter: "technique",
      id: "save-wait-resume",
      label: "Save, wait, continue",
      lever: {
        goal: {
          found:
            "With all three, the run uses no window while it waits, no agent takes the task, and the saved state keeps the work so far. The answer starts it again where it stopped.",
          reading: "continues where it stopped, hours later",
        },
        kind: "switches",
        otherwise: "continues where it stopped, hours later",
        outcome: "When the answer comes, the task",
        prompt: "When the agent asks, the run",
        rules: [
          {
            off: [2],
            reading: "held the run open for hours, past its time limit",
            scene: {
              put: [
                contextWindow("input", {
                  at: [2, 0],
                  label: "Context",
                  level: 0.9,
                  note: "held open",
                  tone: "red",
                }),
                agent("agent", {
                  at: [2, 1],
                  note: "out of time",
                  tone: "red",
                }),
                flow(
                  hop("take"),
                  hop("read"),
                  hop("writes"),
                  hop("q"),
                  hop("send"),
                  hop("reply"),
                  hop("back")
                ),
              ],
            },
          },
          {
            off: [0],
            reading: "starts again from nothing",
            scene: {
              put: [
                repository("state", {
                  at: [1, 2],
                  highlight: true,
                  label: "Saved state",
                  note: "empty",
                  tone: "red",
                }),
                link("resume", "state", "agent", {
                  dashed: true,
                  label: "continues",
                }),
                agent("agent", {
                  at: [2, 1],
                  note: "from nothing",
                  tone: "red",
                }),
                flow(
                  hop("take"),
                  hop("read"),
                  hop("writes"),
                  hop("q"),
                  hop("send"),
                  hop("reply"),
                  hop("back"),
                  hop("take", "again")
                ),
              ],
            },
          },
          {
            off: [1],
            reading: "is done already: another agent took it and guessed",
            scene: {
              put: [
                queue("tasks", {
                  at: [1, 1],
                  highlight: true,
                  label: "Task graph",
                  level: 0.4,
                  note: "looks ready",
                  tone: "red",
                }),
                packet("guess", "ret", { label: "a guess", tone: "red" }),
                repository("out", {
                  at: [4, 1],
                  block: "ledger",
                  label: "Results",
                  note: "a guess",
                  tone: "red",
                }),
                flow(
                  hop("take"),
                  hop("read"),
                  hop("writes"),
                  hop("q"),
                  hop("save"),
                  hop("back", "waits"),
                  hop("take", "again"),
                  hop("ret")
                ),
              ],
            },
          },
          {
            on: [0, 1, 2],
            reading: "continues where it stopped, hours later",
            scene: {
              put: [
                repository("state", {
                  at: [1, 2],
                  highlight: true,
                  label: "Saved state",
                  note: "work kept",
                  tone: "green",
                }),
                agent("agent", {
                  at: [2, 1],
                  note: "continues",
                  tone: "green",
                }),
              ],
            },
          },
        ],
        switches: [
          { label: "Saves its state", on: false },
          { label: "Marks the task waiting", on: false },
          { label: "Stops the agent", on: true },
        ],
        task: "The run asks a question and the answer comes the next morning. Change what the run does when it asks. Find the setting that keeps the work and waits safely.",
      },
      scene: scene(
        queue("tasks", {
          at: [1, 1],
          highlight: true,
          label: "Task graph",
          level: 0.4,
          note: "three waiting",
          tone: "amber",
        }),
        repository("state", {
          at: [1, 2],
          highlight: true,
          label: "Saved state",
          tone: "green",
        }),
        contextWindow("input", { at: [2, 0], label: "Context", level: 0.2 }),
        agent("agent", { at: [2, 1] }),
        tool("ask", { at: [2, 2], label: "Ask a person" }),
        human("person", { at: [3, 2], label: "Person", note: "answers later" }),
        repository("out", { at: [4, 1], block: "ledger", label: "Results" }),
        link("take", "tasks", "agent", { label: "takes" }),
        link("read", "input", "agent", { label: "reads" }),
        link("writes", "agent", "input", { label: "writes" }),
        link("ret", "agent", "out", { label: "returns" }),
        link("q", "agent", "ask", { label: "asks" }),
        link("send", "ask", "person", { label: "question" }),
        link("save", "ask", "state", { highlight: true, label: "saves" }),
        link("reply", "person", "ask", { label: "answer" }),
        link("back", "ask", "agent", { label: "answer" }),
        link("resume", "state", "agent", { label: "continues" }),
        packet("answer", "reply", { label: "answer", tone: "green" }),
        flow(
          hop("take"),
          hop("read"),
          hop("writes"),
          hop("q"),
          hop("save"),
          hop("send"),
          hop("reply"),
          hop("back"),
          hop("resume"),
          hop("ret")
        )
      ),
    },
    {
      body: [
        {
          at: "rules",
          text: "Write the cases in which the agent must ask. Start with three rules: ask before an action with high risk, when information is missing, and after a fixed number of failed tries.",
        },
        {
          at: "agent",
          text: "High risk is the top of the ladder of permissions: a payment, a send to the whole list, a change that you cannot undo. Outside the rules, the agent decides and records why.",
        },
        "A rule in a file is advice. So the harness also stops a tool with high risk until a person approves the call.",
      ],
      callout:
        "Ask before high risk, when information is missing, and after a fixed number of failed tries. Otherwise decide, and record why.",
      chapter: "technique",
      id: "when-to-ask",
      label: "Three rules for when to ask",
      lever: {
        goal: {
          found:
            "A typo in a draft is not high risk, no information is missing, and nothing failed. The agent repairs it and continues. A question here only costs the attention of a person.",
          reading: "continue, and note it",
        },
        kind: "choice",
        options: [
          {
            label: "Payment over the limit",
            reading: "ask first: the risk is high",
            scene: {
              put: [
                packet("case", "q", { label: "payment", tone: "amber" }),
                human("person", {
                  at: [3, 2],
                  highlight: true,
                  label: "Person",
                  note: "approves",
                }),
              ],
            },
            spot: ["rules"],
          },
          {
            label: "A claim with no receipt",
            reading: "ask: information is missing",
            scene: {
              put: [
                packet("case", "q", { label: "no receipt", tone: "amber" }),
                human("person", {
                  at: [3, 2],
                  highlight: true,
                  label: "Person",
                  note: "finds it",
                }),
              ],
            },
            spot: ["tasks"],
          },
          {
            label: "A third failed try",
            reading: "ask: no tries are left",
            scene: {
              put: [
                packet("case", "q", { label: "third failure", tone: "amber" }),
                agent("agent", {
                  at: [2, 1],
                  note: "no tries left",
                  tone: "red",
                }),
              ],
            },
            spot: ["agent"],
          },
          {
            label: "A typo in a draft",
            reading: "continue, and note it",
            scene: {
              put: [
                packet("case", "ret", { label: "typo fixed", tone: "green" }),
                agent("agent", {
                  at: [2, 1],
                  note: "decides, notes",
                  tone: "green",
                }),
                link("q", "agent", "ask", { dashed: true, label: "asks" }),
                flow(
                  hop("rule"),
                  hop("take"),
                  hop("read"),
                  hop("writes"),
                  hop("ret")
                ),
              ],
            },
            spot: ["out"],
          },
        ],
        outcome: "The agent should",
        prompt: "The agent meets",
        task: "Pick each case. Find the case in which the agent must not ask.",
      },
      scene: scene(
        instructions("rules", {
          at: [1, 0],
          highlight: true,
          label: "When to ask",
          note: "three rules",
          tone: "green",
        }),
        queue("tasks", {
          at: [1, 1],
          label: "Task graph",
          level: 0.4,
          note: "three waiting",
        }),
        repository("state", { at: [1, 2], label: "Saved state" }),
        contextWindow("input", { at: [2, 0], label: "Context", level: 0.2 }),
        agent("agent", { at: [2, 1] }),
        tool("ask", { at: [2, 2], label: "Ask a person" }),
        human("person", { at: [3, 2], label: "Person" }),
        repository("out", { at: [4, 1], block: "ledger", label: "Results" }),
        link("rule", "rules", "agent", { highlight: true, label: "reads" }),
        link("take", "tasks", "agent", { label: "takes" }),
        link("read", "input", "agent", { label: "reads" }),
        link("writes", "agent", "input", { label: "writes" }),
        link("ret", "agent", "out", { label: "returns" }),
        link("q", "agent", "ask", { label: "asks" }),
        link("send", "ask", "person", { label: "question" }),
        link("save", "ask", "state", { label: "saves" }),
        link("reply", "person", "ask", { label: "answer" }),
        link("back", "ask", "agent", { label: "answer" }),
        link("resume", "state", "agent", { label: "continues" }),
        flow(
          hop("rule"),
          hop("take"),
          hop("read"),
          hop("writes"),
          hop("q"),
          hop("save"),
          hop("send"),
          hop("reply"),
          hop("back"),
          hop("resume"),
          hop("ret")
        )
      ),
    },
    {
      body: [
        {
          at: "tasks",
          text: "The next night, three tasks wait for a person. The agent completes all the other tasks.",
        },
        {
          at: "person",
          text: "In the morning, the person finds one message with three questions, each with options. The answers take a few minutes.",
        },
        {
          at: "state",
          text: "Each answer starts its run again from the saved state. By noon the three tasks are done, and no guess shipped.",
        },
      ],
      callout:
        "A designed pause costs a few hours of waiting. A guess that ships costs more, and you find it later.",
      chapter: "solution",
      id: "the-next-night",
      label: "The next night",
      lever: {
        goal: {
          found:
            "At seven, the agent asks about the kinds of task with a poor record, and wrong actions are few. Lower, wrong actions cost the most time. Higher, the questions cost more. The dial uses counted results. The score that a model gives its own work is not a measurement: a model can be very sure and wrong.",
          reading: 42,
        },
        kind: "dial",
        min: 0,
        outcome: "Minutes that the person spends each night",
        prompt:
          "The agent acts alone on a kind of task with a record of {{value}} right in ten, or more.",
        readings: [160, 160, 142, 124, 88, 72, 56, 42, 52, 70, 80],
        scenes: [
          {
            from: 0,
            put: [
              agent("agent", { at: [2, 1], note: "acts alone" }),
              repository("out", {
                at: [4, 1],
                block: "ledger",
                label: "Results",
                note: "wrong actions",
                tone: "red",
              }),
              human("person", {
                at: [3, 2],
                highlight: true,
                label: "Person",
                note: "repairs",
                tone: "red",
              }),
              flow(
                hop("rule"),
                hop("take"),
                hop("read"),
                hop("writes"),
                hop("ret")
              ),
            ],
          },
          {
            from: 4,
            put: [
              agent("agent", { at: [2, 1], note: "acts often" }),
              repository("out", {
                at: [4, 1],
                block: "ledger",
                label: "Results",
                note: "some wrong",
                tone: "amber",
              }),
              human("person", {
                at: [3, 2],
                highlight: true,
                label: "Person",
                note: "repairs some",
                tone: "amber",
              }),
            ],
          },
          {
            from: 7,
            put: [
              agent("agent", {
                at: [2, 1],
                note: "asks on weak kinds",
                tone: "green",
              }),
              repository("out", {
                at: [4, 1],
                block: "ledger",
                label: "Results",
                note: "few wrong",
                tone: "green",
              }),
              human("person", {
                at: [3, 2],
                highlight: true,
                label: "Person",
                note: "one message",
                tone: "green",
              }),
            ],
          },
          {
            from: 8,
            put: [
              agent("agent", { at: [2, 1], note: "asks often" }),
              repository("out", {
                at: [4, 1],
                block: "ledger",
                label: "Results",
                note: "no guesses",
                tone: "green",
              }),
              human("person", {
                at: [3, 2],
                highlight: true,
                label: "Person",
                note: "many questions",
                tone: "amber",
              }),
            ],
          },
        ],
        start: 0,
        task: "The numbers are an example. For each kind of task, the team counts how many of ten past results were right. The agent acts alone only on a kind with a record at or above the dial. A wrong action costs much more time than a question. Find the cheapest setting.",
      },
      scene: scene(
        instructions("rules", { at: [1, 0], label: "When to ask" }),
        queue("tasks", {
          at: [1, 1],
          label: "Task graph",
          level: 0.1,
          note: "all closed",
          tone: "green",
        }),
        repository("state", {
          at: [1, 2],
          highlight: true,
          label: "Saved state",
        }),
        contextWindow("input", { at: [2, 0], label: "Context", level: 0.2 }),
        agent("agent", { at: [2, 1] }),
        tool("ask", { at: [2, 2], label: "Ask a person" }),
        human("person", {
          at: [3, 2],
          highlight: true,
          label: "Person",
          note: "one message",
        }),
        repository("out", {
          at: [4, 1],
          block: "ledger",
          label: "Results",
          note: "no guesses",
          tone: "green",
        }),
        link("rule", "rules", "agent", { label: "reads" }),
        link("take", "tasks", "agent", { label: "takes" }),
        link("read", "input", "agent", { label: "reads" }),
        link("writes", "agent", "input", { label: "writes" }),
        link("ret", "agent", "out", { label: "returns" }),
        link("q", "agent", "ask", { label: "asks" }),
        link("send", "ask", "person", { label: "question" }),
        link("save", "ask", "state", { label: "saves" }),
        link("reply", "person", "ask", { highlight: true, label: "answer" }),
        link("back", "ask", "agent", { label: "answer" }),
        link("resume", "state", "agent", {
          highlight: true,
          label: "continues",
        }),
        packet("go", "resume", { label: "answer in", tone: "green" }),
        flow(
          hop("rule"),
          hop("take"),
          hop("read"),
          hop("writes"),
          hop("q"),
          hop("save"),
          hop("send"),
          hop("reply"),
          hop("back"),
          hop("resume"),
          hop("ret")
        )
      ),
    },
    {
      body: [
        {
          at: "person",
          text: "Each question interrupts a person. As with approval fatigue, a person who gets many questions reads each one less. Then a poor answer ships, as a guess did.",
        },
        {
          at: "agent",
          text: "So the agent asks rarely, and about the cases with the most risk first. It gathers its questions into one message, and does other tasks while it waits.",
        },
        {
          at: "ask",
          text: "Each question offers options, with the choice of the agent marked: refuse the claim, or accept it with a note from the manager? A good question takes seconds to answer.",
        },
      ],
      callout:
        "Ask rarely, gather the questions, and offer options. A question that is quick to answer keeps the attention of the person.",
      chapter: "trade-off",
      id: "each-question-interrupts",
      label: "Each question interrupts a person",
      lever: {
        goal: {
          found:
            "Four questions about the cases with the most risk stop most wrong guesses, and the person still reads each one. More questions than that, and the person skims, so wrong answers ship again.",
          reading: "four questions, one wrong result ships",
        },
        kind: "dial",
        min: 0,
        outcome: "Each night",
        prompt: "Of ten unclear cases, the agent asks about {{value}}.",
        readings: [
          "no questions, five wrong results ship",
          "one question, four wrong results ship",
          "two questions, three wrong results ship",
          "three questions, two wrong results ship",
          "four questions, one wrong result ships",
          "five questions, you skim, two wrong results ship",
          "six questions, you skim, two wrong results ship",
          "seven questions, you skim, three wrong results ship",
          "eight questions, you skim, three wrong results ship",
          "nine questions, you skim, four wrong results ship",
          "ten questions, you skim, four wrong results ship",
        ],
        scenes: [
          {
            from: 0,
            put: [
              human("person", {
                at: [3, 2],
                highlight: true,
                label: "Person",
                note: "never asked",
              }),
              repository("out", {
                at: [4, 1],
                block: "ledger",
                label: "Results",
                note: "guesses ship",
                tone: "red",
              }),
              flow(
                hop("rule"),
                hop("take"),
                hop("read"),
                hop("writes"),
                hop("ret")
              ),
            ],
            take: ["many"],
          },
          {
            from: 1,
            put: [
              packet("many", "send", {
                label: "a few questions",
                tone: "amber",
              }),
              human("person", {
                at: [3, 2],
                highlight: true,
                label: "Person",
                note: "reads each",
              }),
              repository("out", {
                at: [4, 1],
                block: "ledger",
                label: "Results",
                note: "fewer guesses",
                tone: "amber",
              }),
            ],
          },
          {
            from: 4,
            put: [
              packet("many", "send", {
                label: "four questions",
                tone: "green",
              }),
              human("person", {
                at: [3, 2],
                highlight: true,
                label: "Person",
                note: "reads each",
                tone: "green",
              }),
              repository("out", {
                at: [4, 1],
                block: "ledger",
                label: "Results",
                note: "one wrong",
                tone: "green",
              }),
            ],
          },
          {
            from: 5,
            put: [
              packet("many", "send", {
                label: "question after question",
                tone: "red",
              }),
              human("person", {
                at: [3, 2],
                highlight: true,
                label: "Person",
                note: "skims",
                tone: "red",
              }),
              repository("out", {
                at: [4, 1],
                block: "ledger",
                label: "Results",
                note: "wrong answers",
                tone: "red",
              }),
            ],
          },
        ],
        start: 0,
        task: "The numbers are an example. The agent asks about the cases with the most risk first. Change how often it asks. Find the setting with the fewest wrong results that ship.",
      },
      predict: {
        answer:
          "They get worse. As with approval fatigue, a person who gets a question for every small doubt reads each question less.",
        options: [
          "They get worse, because the person reads each question less",
          "They get better, because the person learns the usual cases",
          "They stay as good, but they take more of the time of the person",
        ],
        question:
          "To be safe, you make the agent ask about every unclear case. After a week, what happens to the answers of the person?",
        right: 0,
        wrong: [
          {
            at: 1,
            why: "Many questions do not train the person. The person learns that most questions are small, and approves what the agent suggests.",
          },
          {
            at: 2,
            why: "The person does not give more time. The person gives each question less attention, so the answers get worse.",
          },
        ],
      },
      scene: scene(
        instructions("rules", { at: [1, 0], label: "When to ask" }),
        queue("tasks", { at: [1, 1], label: "Task graph", level: 0.4 }),
        repository("state", { at: [1, 2], label: "Saved state" }),
        contextWindow("input", { at: [2, 0], label: "Context", level: 0.2 }),
        agent("agent", { at: [2, 1], note: "asks rarely" }),
        tool("ask", {
          at: [2, 2],
          highlight: true,
          label: "Ask a person",
          note: "with options",
        }),
        human("person", {
          at: [3, 2],
          highlight: true,
          label: "Person",
          note: "interrupted",
          tone: "red",
        }),
        repository("out", { at: [4, 1], block: "ledger", label: "Results" }),
        link("rule", "rules", "agent", { label: "reads" }),
        link("take", "tasks", "agent", { label: "takes" }),
        link("read", "input", "agent", { label: "reads" }),
        link("writes", "agent", "input", { label: "writes" }),
        link("ret", "agent", "out", { label: "returns" }),
        link("q", "agent", "ask", { label: "asks" }),
        link("send", "ask", "person", { highlight: true, label: "question" }),
        link("save", "ask", "state", { label: "saves" }),
        link("reply", "person", "ask", { label: "answer" }),
        link("back", "ask", "agent", { label: "answer" }),
        link("resume", "state", "agent", { label: "continues" }),
        packet("many", "send", {
          label: "question after question",
          tone: "red",
        }),
        flow(
          hop("rule"),
          hop("take"),
          hop("read"),
          hop("writes"),
          hop("q"),
          hop("save"),
          hop("send"),
          hop("reply"),
          hop("back"),
          hop("resume"),
          hop("ret")
        )
      ),
    },
    {
      body: [
        "An unattended agent with no way to ask most often guesses, and the guess looks finished. Or the run fails.",
        "Give it a tool to ask a person. The run saves its state, marks the task waiting for a person, and stops. The answer starts it again where it stopped.",
        "Ask before high risk, when information is missing, and after a fixed number of failed tries. Ask rarely, gather the questions, and offer options.",
      ],
      callout:
        "Next: several agents at once, and the limit of your own attention.",
      chapter: "recap",
      id: "recap",
      label: "What to keep",
      scene: scene(
        instructions("rules", { at: [1, 0], label: "When to ask" }),
        queue("tasks", { at: [1, 1], label: "Task graph", level: 0.4 }),
        repository("state", { at: [1, 2], label: "Saved state" }),
        contextWindow("input", { at: [2, 0], label: "Context", level: 0.2 }),
        agent("agent", { at: [2, 1] }),
        tool("ask", { at: [2, 2], label: "Ask a person" }),
        human("person", { at: [3, 2], label: "Person" }),
        repository("out", { at: [4, 1], block: "ledger", label: "Results" }),
        link("rule", "rules", "agent", { label: "reads" }),
        link("take", "tasks", "agent", { label: "takes" }),
        link("read", "input", "agent", { label: "reads" }),
        link("writes", "agent", "input", { label: "writes" }),
        link("ret", "agent", "out", { label: "returns" }),
        link("q", "agent", "ask", { label: "asks" }),
        link("send", "ask", "person", { label: "question" }),
        link("save", "ask", "state", { label: "saves" }),
        link("reply", "person", "ask", { label: "answer" }),
        link("back", "ask", "agent", { label: "answer" }),
        link("resume", "state", "agent", { label: "continues" }),
        flow(
          hop("rule"),
          hop("take"),
          hop("read"),
          hop("writes"),
          hop("q"),
          hop("save"),
          hop("send"),
          hop("reply"),
          hop("back"),
          hop("resume"),
          hop("ret")
        )
      ),
    },
  ],
  subtitle:
    "A designed pause: when an unattended agent asks, how the run waits, and what each question costs",
  title: "The agent asks a person",
  volatility: "evergreen",
});
