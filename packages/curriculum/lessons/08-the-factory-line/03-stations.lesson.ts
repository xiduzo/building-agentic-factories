import { scene } from "@factories/scene/build";
import {
  agent,
  check,
  contextWindow,
  human,
  link,
  packet,
  queue,
  station,
} from "@factories/scene/kit";
import { defineLesson } from "../../src/define-lesson.ts";
import { fact } from "../../src/facts.ts";

export default defineLesson({
  difficulty: "advanced",
  id: "stations",
  minutes: 9,
  module: "08-the-factory-line",
  recall: [
    {
      answer:
        "Fixed stations in code. Code does the work that must always happen, with no model call.",
      options: [
        "A firm rule in the prompt to do this work each time",
        "A second, cheaper agent that does only this work",
        "A fixed station in code that does this work each time",
      ],
      question:
        "In each run an agent uses turns to format files and to file the result, and sometimes it omits this work. What is the repair?",
      partly: [
        {
          at: 1,
          why: "Each turn costs less. But a cheaper agent is still a model: each step costs a call, and the agent can still omit a step.",
        },
      ],
      right: 2,
      wrong: [
        {
          at: 0,
          why: "A rule in the prompt is advice. The agent still uses turns for the work, and it can still omit the work.",
        },
      ],
    },
    {
      answer:
        "A named end state, such as flawed or blocked. It says what to repair in the line, and you can count it.",
      options: [
        "A second run that shows if the failure repeats",
        "A named end state that says what to repair",
        "The full log of the run, with each turn in it",
      ],
      partly: [
        {
          at: 2,
          why: "The log holds the cause. But a person must read it for each failed run, and nobody can count logs. A named state says the repair at once.",
        },
      ],
      question: "A line reports only: the run failed. What is missing?",
      right: 1,
      wrong: [
        {
          at: 0,
          why: "A second failure shows that the fault repeats. It still does not say what the fault is.",
        },
      ],
    },
  ],
  reviewedAt: "2026-12-05",
  steps: [
    {
      body: [
        "The invoice ticket is in progress. One agent does the full run. Its instructions list the job: write the change, format it, run the checks, push the branch, open the pull request.",
        {
          at: "checks",
          text: "To format is to make the layout of the code tidy. The branch is the copy of the code that belongs to the run. To push is to send the branch to the shared code, where the full checks run.",
        },
        "Each item takes one or more turns of the loop. Keep two lists apart. The status of the ticket says where the work is. The steps of the agent happen inside one status: in progress.",
      ],
      callout:
        "The agent decides each next step. This includes the steps that need no decision.",
      chapter: "setup",
      id: "one-agent-does-everything",
      label: "One agent does the whole run",
      scene: scene(
        queue("tracker", { at: [0, 1], label: "Tracker", level: 0.5 }),
        agent("write", { at: [1, 1], label: "Agent" }),
        contextWindow("input", { at: [1, 0], label: "Context", level: 0.1 }),
        check("checks", { at: [4, 1], label: "Full checks" }),
        human("reviewer", { at: [5, 1], label: "Engineer" }),
        link("ticket", "tracker", "write", { label: "ticket" }),
        link("reads", "input", "write", { label: "reads" }),
        link("writes", "write", "input", { label: "writes" }),
        link("push", "write", "checks", { label: "pushes" }),
        link("review", "checks", "reviewer", { label: "pull request" }),
        packet("work", "ticket", { label: "invoice button" })
      ),
    },
    {
      body: [
        {
          at: "write",
          text: "Read the log of the run. The agent writes the button in twelve turns. Then it formats, runs a check, corrects a space, runs the check again, pushes, waits and reads the result.",
        },
        {
          at: "input",
          text: "Each of those turns sends the full context to the model again.",
        },
        {
          at: "checks",
          text: "One time, the agent does not format at all. The full checks fail on a missing space, and a new round starts.",
        },
      ],
      callout:
        "Mechanical work by a model costs a turn each time, and sometimes the model does not do it.",
      chapter: "problem",
      id: "turns-on-mechanical-work",
      label: "Turns spent on mechanical work",
      scene: scene(
        queue("tracker", { at: [0, 1], label: "Tracker", level: 0.5 }),
        agent("write", {
          at: [1, 1],
          highlight: true,
          label: "Agent",
          note: "format, push, wait",
        }),
        contextWindow("input", {
          at: [1, 0],
          label: "Context",
          level: 0.8,
          tone: "red",
        }),
        check("checks", {
          at: [4, 1],
          highlight: true,
          label: "Full checks",
          note: "failed",
          tone: "red",
        }),
        human("reviewer", { at: [5, 1], label: "Engineer", note: "waits" }),
        link("ticket", "tracker", "write", { label: "ticket" }),
        link("reads", "input", "write", { label: "reads" }),
        link("writes", "write", "input", { label: "writes" }),
        link("push", "write", "checks", { highlight: true, label: "pushes" }),
        link("review", "checks", "reviewer", {
          dashed: true,
          label: "pull request",
        }),
        packet("fail", "push", { label: "a missing space", tone: "red" })
      ),
    },
    {
      body: [
        {
          at: "format",
          text: "This lesson applies the lesson on workflow or agent to a line. Remove the mechanical steps from the agent. Write them as ordinary code: format, run the fast checks, push. Each becomes a fixed station: a part of the line that calls no model.",
        },
        {
          at: "fix",
          text: "Now the run is a line of stations that alternate. An agent station writes the change. Fixed stations format and push it. A second agent station starts only if the full checks fail.",
        },
      ],
      callout:
        "As in workflow or agent: give the agent the steps that need judgment. Give code the steps that must always happen.",
      chapter: "technique",
      id: "fixed-steps-in-code",
      label: "Fixed stations in code",
      lever: {
        goal: {
          found:
            "A repair needs judgment, because each failure is different. The other three steps are the same each time, so code can do them.",
          reading: "an agent station: each failure is different",
        },
        kind: "choice",
        options: [
          {
            label: "Format the code",
            reading: "a fixed station: it is the same each time",
            scene: {
              put: [
                station("format", {
                  at: [2, 1],
                  highlight: true,
                  label: "Format, fast checks",
                  note: "no model",
                  tone: "green",
                }),
                packet("work", "done", { label: "change", tone: "green" }),
              ],
            },
            spot: ["format"],
          },
          {
            label: "Push the branch",
            reading: "a fixed station: it is the same each time",
            scene: {
              put: [
                station("send", {
                  at: [3, 1],
                  highlight: true,
                  label: "Push",
                  note: "no model",
                  tone: "green",
                }),
                packet("work", "push", { label: "branch", tone: "green" }),
              ],
            },
            spot: ["send"],
          },
          {
            label: "Open the pull request",
            reading: "a fixed station: it is the same each time",
            scene: {
              put: [
                link("review", "checks", "reviewer", {
                  highlight: true,
                  label: "pull request",
                }),
                packet("work", "review", {
                  label: "opened by code",
                  tone: "green",
                }),
              ],
            },
          },
          {
            label: "Repair a failed check",
            reading: "an agent station: each failure is different",
            scene: {
              put: [
                agent("fix", {
                  at: [2, 2],
                  highlight: true,
                  label: "Agent: fix",
                  note: "needs judgment",
                  tone: "amber",
                }),
                link("failed", "checks", "fix", {
                  highlight: true,
                  label: "if failed",
                }),
                link("again", "fix", "format", { label: "repaired" }),
                packet("work", "failed", { label: "new failure", tone: "red" }),
              ],
            },
            spot: ["fix"],
          },
        ],
        outcome: "Give it to",
        prompt: "The step is",
        task: "Pick each step. Find the one step that code cannot do, and think about why.",
      },
      predict: {
        answer:
          "Ordinary code. To format, to run checks and to push are the same each time. A program does them with no model call, and it omits no step.",
        options: [
          "A second agent with a small model and a small context",
          "Ordinary code that runs the steps and calls no model",
          "A firm line in the instructions to always format first",
        ],
        partly: [
          {
            at: 0,
            why: "Each turn costs less. But it is still a model: each step costs a call, and the agent can still omit a step.",
          },
        ],
        question:
          "To format and to push need no judgment, but each costs a model turn. What can do that work in place of the agent?",
        right: 1,
        wrong: [
          {
            at: 2,
            why: "An instruction is advice. The agent still uses a turn for each step, and it can still ignore the line.",
          },
        ],
      },
      scene: scene(
        queue("tracker", { at: [0, 1], label: "Tracker", level: 0.5 }),
        agent("write", { at: [1, 1], label: "Agent: write" }),
        contextWindow("input", { at: [1, 0], label: "Context", level: 0.1 }),
        station("format", {
          at: [2, 1],
          highlight: true,
          label: "Format, fast checks",
          tone: "green",
        }),
        station("send", {
          at: [3, 1],
          highlight: true,
          label: "Push",
          tone: "green",
        }),
        check("checks", { at: [4, 1], label: "Full checks" }),
        agent("fix", { at: [2, 2], label: "Agent: fix" }),
        human("reviewer", { at: [5, 1], label: "Engineer" }),
        link("ticket", "tracker", "write", { label: "ticket" }),
        link("reads", "input", "write", { label: "reads" }),
        link("writes", "write", "input", { label: "writes" }),
        link("done", "write", "format", { label: "change" }),
        link("clean", "format", "send", { label: "clean" }),
        link("push", "send", "checks", { label: "pushes" }),
        link("failed", "checks", "fix", { dashed: true, label: "if failed" }),
        link("again", "fix", "format", { dashed: true, label: "repaired" }),
        link("review", "checks", "reviewer", { label: "pull request" })
      ),
    },
    {
      body: [
        {
          at: "write",
          text: "Run the invoice ticket through the line. The agent writes the button in twelve turns.",
        },
        {
          at: "format",
          text: "The fixed station formats the change. Then it repeats the fast checks on the machine until they are clean. That takes seconds and no turns.",
        },
        {
          at: "fix",
          text: "The line pushes the branch one time. The full checks find one real failure: an old order has no invoice. The fix agent gets only that failure and repairs it. Then the line pushes again.",
        },
      ],
      callout:
        "Each agent station gets a narrow job and a small context. The line carries the work between them.",
      chapter: "solution",
      id: "the-ticket-on-the-line",
      label: "The invoice ticket on the line",
      scene: scene(
        queue("tracker", { at: [0, 1], label: "Tracker", level: 0.5 }),
        agent("write", { at: [1, 1], label: "Agent: write" }),
        contextWindow("input", { at: [1, 0], label: "Context", level: 0.3 }),
        station("format", { at: [2, 1], label: "Format, fast checks" }),
        station("send", { at: [3, 1], label: "Push" }),
        check("checks", {
          at: [4, 1],
          highlight: true,
          label: "Full checks",
          note: "passed",
          tone: "green",
        }),
        agent("fix", { at: [2, 2], label: "Agent: fix", note: "one failure" }),
        human("reviewer", { at: [5, 1], label: "Engineer" }),
        link("ticket", "tracker", "write", { label: "ticket" }),
        link("reads", "input", "write", { label: "reads" }),
        link("writes", "write", "input", { label: "writes" }),
        link("done", "write", "format", { label: "change" }),
        link("clean", "format", "send", { label: "clean" }),
        link("push", "send", "checks", { label: "pushes" }),
        link("failed", "checks", "fix", { label: "if failed" }),
        link("again", "fix", "format", { label: "repaired" }),
        link("review", "checks", "reviewer", {
          highlight: true,
          label: "pull request",
        }),
        packet("pr", "review", { label: "with evidence", tone: "green" })
      ),
    },
    {
      body: [
        {
          at: "inbox",
          text: "That was the first example. Now the second: the supplier invoices from the queue of tickets. Each invoice ticket has a line of its own.",
        },
        {
          at: "match",
          text: "An agent station reads the invoice and matches its lines to the order. That needs judgment: names, units and lines differ from supplier to supplier.",
        },
        {
          at: "totals",
          text: "Fixed stations follow. Code checks the totals, files the invoice under its number and puts it in the approval queue. A second agent station starts only if the totals are wrong.",
        },
      ],
      callout:
        "The same split works outside code. The agent reads what differs each time. Code calculates, files and routes.",
      chapter: "insight",
      id: "an-invoice-line",
      label: "The same split for an invoice",
      predict: {
        answer:
          "The match of the lines to the order. Each supplier writes names and units in a different way, so that needs judgment.",
        options: [
          "Check that the lines add up to the total",
          "Match the invoice lines to the order",
          "File the invoice under its number",
          "Put the invoice in the approval queue",
        ],
        question:
          "A line handles supplier invoices. Which of these steps needs an agent station?",
        right: 1,
        wrong: [
          {
            at: 0,
            why: "To add numbers and compare them with the total is arithmetic. Code does it the same way each time.",
          },
          {
            at: 2,
            why: "The number is on the invoice, and the rule for the file is fixed. Code can file it.",
          },
          {
            at: 3,
            why: "Each invoice goes to the same queue by a fixed rule. A fixed station can route it.",
          },
        ],
      },
      scene: scene(
        queue("inbox", { at: [0, 1], label: "Invoice tickets", level: 0.5 }),
        agent("match", {
          at: [1, 1],
          highlight: true,
          label: "Agent: match",
        }),
        contextWindow("input", { at: [1, 0], label: "Context", level: 0.2 }),
        station("totals", {
          at: [2, 1],
          highlight: true,
          label: "Check totals",
          tone: "green",
        }),
        station("filing", {
          at: [3, 1],
          highlight: true,
          label: "File by number",
          tone: "green",
        }),
        agent("explain", { at: [2, 2], label: "Agent: explain" }),
        queue("approvals", { at: [4, 1], label: "Approval queue", level: 0.4 }),
        human("approver", { at: [5, 1], label: "Clerk" }),
        link("ticket", "inbox", "match", { label: "invoice" }),
        link("reads", "input", "match", { label: "reads" }),
        link("writes", "match", "input", { label: "writes" }),
        link("matched", "match", "totals", { label: "matched" }),
        link("adds", "totals", "filing", { label: "totals match" }),
        link("differs", "totals", "explain", {
          dashed: true,
          label: "if not",
        }),
        link("queued", "filing", "approvals", { label: "queues" }),
        link("note", "explain", "approvals", {
          dashed: true,
          label: "with a note",
        }),
        link("approve", "approvals", "approver", { label: "to approve" }),
        packet("invoice", "ticket", { label: "supplier invoice" })
      ),
    },
    {
      body: [
        {
          at: "fix",
          text: "But the repair loop has no end of its own. On another ticket the checks fail, the agent repairs, and the checks fail again. Each round costs model turns, machine time and one more hour.",
        },
        {
          at: "checks",
          text: "Thus the line counts. After two rounds of the full checks, the line stops and gives the branch to a person. The limit is a guardrail in the line, where the agent cannot argue with it.",
        },
      ],
      callout:
        "Put a hard limit on each loop in the line. Each new round costs as much as the first and adds less.",
      chapter: "technique",
      id: "a-limit-on-check-rounds",
      label: "A hard limit on check rounds",
      lever: {
        goal: {
          found:
            "On this ticket, a higher limit only adds hours. The run ends the same way. With no limit, the run never stops by itself.",
          reading: "stopped after eight hours, handed to the engineer",
        },
        kind: "dial",
        min: 1,
        outcome: "How the run ends",
        prompt: "Stop after {{value}} rounds of the full checks.",
        readings: [
          "stopped after one hour, handed to the engineer",
          "stopped after two hours, handed to the engineer",
          "stopped after three hours, handed to the engineer",
          "stopped after four hours, handed to the engineer",
          "stopped after five hours, handed to the engineer",
          "stopped after six hours, handed to the engineer",
          "stopped after seven hours, handed to the engineer",
          "stopped after eight hours, handed to the engineer",
        ],
        scenes: [
          {
            from: 1,
            put: [
              check("checks", {
                at: [4, 1],
                highlight: true,
                label: "Full checks",
                note: "one round, stop",
                tone: "amber",
              }),
              agent("fix", {
                at: [2, 2],
                label: "Agent: fix",
                note: "no second try",
              }),
            ],
          },
          {
            from: 2,
            put: [
              check("checks", {
                at: [4, 1],
                highlight: true,
                label: "Full checks",
                note: "two rounds, stop",
                tone: "amber",
              }),
              agent("fix", {
                at: [2, 2],
                label: "Agent: fix",
                note: "no third try",
              }),
            ],
          },
          {
            from: 3,
            put: [
              check("checks", {
                at: [4, 1],
                highlight: true,
                label: "Full checks",
                note: "many rounds",
                tone: "red",
              }),
              agent("fix", {
                at: [2, 2],
                label: "Agent: fix",
                note: "tries again",
              }),
              human("reviewer", {
                at: [5, 1],
                highlight: true,
                label: "Engineer",
                note: "waits longer",
              }),
              link("again", "fix", "format", {
                highlight: true,
                label: "repaired",
              }),
            ],
          },
          {
            from: 6,
            put: [
              check("checks", {
                at: [4, 1],
                highlight: true,
                label: "Full checks",
                note: "hours lost",
                tone: "red",
              }),
              agent("fix", {
                at: [2, 2],
                label: "Agent: fix",
                note: "tries again",
              }),
              human("reviewer", {
                at: [5, 1],
                highlight: true,
                label: "Engineer",
                note: "waits for hours",
                tone: "red",
              }),
              link("again", "fix", "format", {
                highlight: true,
                label: "repaired",
              }),
              packet("branch", "review", {
                label: "same failure",
                tone: "red",
              }),
            ],
          },
        ],
        start: 2,
        task: "The numbers are an example. On this ticket, the checks fail in each round. Increase the limit to its largest value. Find what the limit changes.",
      },
      predict: {
        answer:
          "The line. It counts the rounds and stops at a fixed limit, and the agent cannot argue with a count.",
        options: [
          "The agent that repairs, because it sees each failure",
          "The line, which counts the rounds up to a fixed limit",
          "The engineer, who looks at the run after each round",
        ],
        question:
          "On another ticket, the full checks fail, the agent repairs, and the checks fail again. Who must decide when the repair loop stops?",
        right: 1,
        wrong: [
          {
            at: 0,
            why: "Nothing in the agent ends the loop. Each failure gives it one more thing to repair.",
          },
          {
            at: 2,
            why: "An engineer who looks after each round follows a session again. The line exists to end that.",
          },
        ],
      },
      scene: scene(
        queue("tracker", { at: [0, 1], label: "Tracker", level: 0.5 }),
        agent("write", { at: [1, 1], label: "Agent: write" }),
        contextWindow("input", { at: [1, 0], label: "Context", level: 0.3 }),
        station("format", { at: [2, 1], label: "Format, fast checks" }),
        station("send", { at: [3, 1], label: "Push" }),
        check("checks", {
          at: [4, 1],
          highlight: true,
          label: "Full checks",
          note: "two rounds, stop",
          tone: "amber",
        }),
        agent("fix", { at: [2, 2], label: "Agent: fix", note: "no third try" }),
        human("reviewer", {
          at: [5, 1],
          highlight: true,
          label: "Engineer",
          note: "takes the branch",
        }),
        link("ticket", "tracker", "write", { label: "ticket" }),
        link("reads", "input", "write", { label: "reads" }),
        link("writes", "write", "input", { label: "writes" }),
        link("done", "write", "format", { label: "change" }),
        link("clean", "format", "send", { label: "clean" }),
        link("push", "send", "checks", { label: "pushes" }),
        link("failed", "checks", "fix", { dashed: true, label: "if failed" }),
        link("again", "fix", "format", { dashed: true, label: "repaired" }),
        link("review", "checks", "reviewer", {
          highlight: true,
          label: "transfers",
        }),
        packet("branch", "review", { label: "fails again", tone: "red" })
      ),
    },
    {
      body: [
        {
          at: "reviewer",
          text: "Give each run one of a small number of named end states. Our line has four. Success: the change has proof and goes to review.",
        },
        {
          at: "ends",
          text: "Flawed: the agent made the wrong thing, or it used all its rounds. Blocked: the machine did not have a thing, such as a login. Manual: a person does the work, because it crosses a line that you drew or does not fit the line.",
        },
        "Only success ships. Each other state names its repair. An end state belongs to the run, not to the ticket. Success moves the ticket to human review. Blocked moves it to waiting for a person.",
      ],
      callout:
        "A run that only says failed teaches nothing. A named end state says what to repair in the line.",
      chapter: "insight",
      id: "named-end-states",
      label: "Every run ends in a named state",
      lever: {
        goal: {
          found:
            "A flawed run shows that the agent did not know enough, or that no check found the error. Thus you repair the instructions or the checks, not the machine.",
          reading: "flawed: write better instructions or add a check",
        },
        kind: "choice",
        options: [
          {
            label: "the checks passed",
            reading: "success: no repair, the change goes to review",
            scene: {
              put: [
                human("reviewer", {
                  at: [5, 1],
                  highlight: true,
                  label: "Engineer",
                  note: "success",
                  tone: "green",
                }),
                queue("ends", {
                  at: [4, 2],
                  highlight: false,
                  label: "Not shipped",
                  level: 0.4,
                  note: "flawed, blocked, manual",
                }),
                link("review", "checks", "reviewer", {
                  highlight: true,
                  label: "pull request",
                }),
                link("stop", "checks", "ends", { label: "ends as" }),
                packet("state", "review", { label: "success", tone: "green" }),
              ],
            },
            spot: ["reviewer"],
          },
          {
            label: "the result was wrong",
            reading: "flawed: write better instructions or add a check",
            scene: {
              put: [
                queue("ends", {
                  at: [4, 2],
                  highlight: true,
                  label: "Not shipped",
                  level: 0.4,
                  note: "flawed",
                  tone: "red",
                }),
                contextWindow("input", {
                  at: [1, 0],
                  label: "Context",
                  level: 0.3,
                  note: "better instructions",
                  tone: "amber",
                }),
                packet("state", "stop", { label: "flawed", tone: "red" }),
              ],
            },
            spot: ["ends"],
          },
          {
            label: "a login was missing",
            reading: "blocked: give the machine the missing thing",
            scene: {
              put: [
                queue("ends", {
                  at: [4, 2],
                  highlight: true,
                  label: "Not shipped",
                  level: 0.4,
                  note: "blocked",
                  tone: "amber",
                }),
                packet("state", "stop", { label: "no login", tone: "amber" }),
              ],
            },
            spot: ["ends"],
          },
          {
            label: "it touches payments",
            reading: "manual: decide if the line you drew is correct",
            scene: {
              put: [
                queue("ends", {
                  at: [4, 2],
                  highlight: true,
                  label: "Not shipped",
                  level: 0.4,
                  note: "manual",
                }),
                human("reviewer", {
                  at: [5, 1],
                  highlight: true,
                  label: "Engineer",
                  note: "does it by hand",
                }),
                packet("state", "stop", { label: "manual" }),
              ],
            },
            spot: ["ends"],
          },
        ],
        outcome: "End state and repair",
        prompt: "The run ended because",
        task: "Pick each cause. Find the end state that you repair with better instructions or a new check.",
      },
      scene: scene(
        queue("tracker", { at: [0, 1], label: "Tracker", level: 0.5 }),
        agent("write", { at: [1, 1], label: "Agent: write" }),
        contextWindow("input", { at: [1, 0], label: "Context", level: 0.3 }),
        station("format", { at: [2, 1], label: "Format, fast checks" }),
        station("send", { at: [3, 1], label: "Push" }),
        check("checks", { at: [4, 1], label: "Full checks" }),
        agent("fix", { at: [2, 2], label: "Agent: fix" }),
        human("reviewer", { at: [5, 1], label: "Engineer", note: "success" }),
        queue("ends", {
          at: [4, 2],
          highlight: true,
          label: "Not shipped",
          level: 0.4,
          note: "flawed, blocked, manual",
        }),
        link("ticket", "tracker", "write", { label: "ticket" }),
        link("reads", "input", "write", { label: "reads" }),
        link("writes", "write", "input", { label: "writes" }),
        link("done", "write", "format", { label: "change" }),
        link("clean", "format", "send", { label: "clean" }),
        link("push", "send", "checks", { label: "pushes" }),
        link("failed", "checks", "fix", { dashed: true, label: "if failed" }),
        link("again", "fix", "format", { dashed: true, label: "repaired" }),
        link("review", "checks", "reviewer", { label: "pull request" }),
        link("stop", "checks", "ends", { highlight: true, label: "ends as" }),
        packet("state", "stop", { label: "flawed" })
      ),
    },
    {
      body: [
        {
          at: "tracker",
          text: "Look at the line as two kinds of pressure. Forward pressure starts work: a ticket, an alert or a customer request enters the line directly, with no person between.",
        },
        {
          at: "checks",
          text: "Back pressure raises quality before a person looks: the checks, a reviewer agent, and lint rules that catch the known bad habits of agents. Each failure returns to the line, not to the engineer.",
        },
        {
          at: "reviewer",
          text: "Agents make a change for little money. A person still needs the same time to read it. With forward pressure and no back pressure, the queue at the engineer grows each day.",
        },
      ],
      callout:
        "Forward pressure feeds the line. Back pressure protects the person at its end. A change became cheap to make, but not cheap to read.",
      chapter: "insight",
      id: "forward-and-back-pressure",
      label: "Forward pressure and back pressure",
      predict: {
        answer:
          "They collect at the engineer, and their number grows. A change became cheap to make, but not cheap to read.",
        options: [
          "They collect at the engineer, and the queue grows",
          "The line slows the agent station until the queue is empty",
          "The checks stop the surplus, and the queue stays level",
        ],
        question:
          "The agent station now writes a change in minutes. The engineer still needs an hour to review each change. What happens to the changes that wait for review?",
        right: 0,
        wrong: [
          {
            at: 1,
            why: "Nothing in the line looks at the review queue. The agent station continues at its own pace.",
          },
          {
            at: 2,
            why: "The checks stop the changes that fail. A change that passes still needs an hour of the engineer.",
          },
        ],
      },
      scene: scene(
        queue("tracker", {
          at: [0, 1],
          highlight: true,
          label: "Tracker",
          level: 0.8,
          note: "forward pressure",
        }),
        agent("write", { at: [1, 1], label: "Agent: write" }),
        contextWindow("input", { at: [1, 0], label: "Context", level: 0.3 }),
        station("format", { at: [2, 1], label: "Format, fast checks" }),
        station("send", { at: [3, 1], label: "Push" }),
        check("checks", {
          at: [4, 1],
          highlight: true,
          label: "Full checks",
          note: "back pressure",
          tone: "green",
        }),
        agent("fix", { at: [2, 2], label: "Agent: fix" }),
        human("reviewer", {
          at: [5, 1],
          highlight: true,
          label: "Engineer",
          note: "same time per review",
          tone: "amber",
        }),
        queue("ends", { at: [4, 2], label: "Not shipped", level: 0.4 }),
        link("ticket", "tracker", "write", {
          highlight: true,
          label: "ticket",
        }),
        link("reads", "input", "write", { label: "reads" }),
        link("writes", "write", "input", { label: "writes" }),
        link("done", "write", "format", { label: "change" }),
        link("clean", "format", "send", { label: "clean" }),
        link("push", "send", "checks", { label: "pushes" }),
        link("failed", "checks", "fix", {
          highlight: true,
          label: "if failed",
        }),
        link("again", "fix", "format", { dashed: true, label: "repaired" }),
        link("review", "checks", "reviewer", { label: "pull request" }),
        link("stop", "checks", "ends", { dashed: true, label: "ends as" }),
        packet("alert", "ticket", { label: "alert" })
      ),
    },
    {
      body: [
        {
          at: "write",
          text: "A fixed line does only the work that you foresaw. A ticket that needs two pull requests, or no code at all, does not fit its stations.",
        },
        `Builders disagree. One team built such a line and wrote that ${fact("m08.rigid-steps")}. It moved to goals with tools. Another team reports that fixed stations in code ${fact("m08.fixed-steps-gain")}. Each team speaks of its own code.`,
        "The limit also has a price. A run that can pass in a third round goes to a person.",
      ],
      callout:
        "Fix what is mechanical and must always happen. Leave open what needs judgment. Expect the border to move as models improve.",
      chapter: "trade-off",
      id: "a-line-fits-what-you-foresaw",
      label: "A line fits only what you foresaw",
      predict: {
        answer:
          "It ends as manual, and a person takes it. A fixed line does only the work that you foresaw.",
        options: [
          "It runs each station on an empty change, and it passes",
          "It ends the run as manual, and a person takes the work",
          "It lets the agent add a station for the new kind of work",
        ],
        question:
          "The stations of the line are write, format, push and full checks. A ticket asks for a change in the settings of an outside service, with no code. What does the line do?",
        right: 1,
        wrong: [
          {
            at: 0,
            why: "A line that passes an empty change reports success for work that nobody did. The setting does not change.",
          },
          {
            at: 2,
            why: "The stations are fixed code. The agent works inside a station and cannot change the line.",
          },
        ],
      },
      scene: scene(
        queue("tracker", {
          at: [0, 1],
          label: "Tracker",
          level: 0.5,
          note: "an odd ticket",
        }),
        agent("write", {
          at: [1, 1],
          highlight: true,
          label: "Agent: write",
          note: "does not fit",
          tone: "amber",
        }),
        contextWindow("input", { at: [1, 0], label: "Context", level: 0.2 }),
        station("format", { at: [2, 1], label: "Format, fast checks" }),
        station("send", { at: [3, 1], label: "Push" }),
        check("checks", { at: [4, 1], label: "Full checks" }),
        agent("fix", { at: [2, 2], label: "Agent: fix" }),
        human("reviewer", { at: [5, 1], label: "Engineer" }),
        queue("ends", {
          at: [4, 2],
          highlight: true,
          label: "Not shipped",
          level: 0.6,
          note: "manual",
          tone: "amber",
        }),
        link("ticket", "tracker", "write", { label: "ticket" }),
        link("reads", "input", "write", { label: "reads" }),
        link("writes", "write", "input", { label: "writes" }),
        link("done", "write", "format", { dashed: true, label: "change" }),
        link("clean", "format", "send", { dashed: true, label: "clean" }),
        link("push", "send", "checks", { dashed: true, label: "pushes" }),
        link("review", "checks", "reviewer", {
          dashed: true,
          label: "pull request",
        }),
        link("stop", "checks", "ends", { label: "ends as" }),
        link("leaves", "write", "ends", { highlight: true, label: "ends as" }),
        packet("state", "leaves", { label: "manual" })
      ),
    },
    {
      body: [
        "A line applies workflow or agent to each step. Code does the steps that are the same each time. Agent stations keep the judgment: write the code, match an invoice, repair a failure.",
        "Each loop in the line has a hard limit. Each run ends in a named state: success, flawed, blocked or manual. The ticket status is a different list, and the end state moves it.",
        "A fixed line does only the work that you foresaw. Fix the mechanical steps and leave the other steps open.",
      ],
      callout:
        "Next: a machine dies between two stations of the line. Does the run push a second time, or pay an invoice twice?",
      chapter: "recap",
      id: "recap",
      label: "What to keep",
      scene: scene(
        queue("tracker", { at: [0, 1], label: "Tracker", level: 0.5 }),
        agent("write", { at: [1, 1], label: "Agent: write" }),
        contextWindow("input", { at: [1, 0], label: "Context", level: 0.3 }),
        station("format", { at: [2, 1], label: "Format, fast checks" }),
        station("send", { at: [3, 1], label: "Push" }),
        check("checks", { at: [4, 1], label: "Full checks" }),
        agent("fix", { at: [2, 2], label: "Agent: fix" }),
        human("reviewer", { at: [5, 1], label: "Engineer" }),
        queue("ends", { at: [4, 2], label: "Not shipped", level: 0.4 }),
        link("ticket", "tracker", "write", { label: "ticket" }),
        link("reads", "input", "write", { label: "reads" }),
        link("writes", "write", "input", { label: "writes" }),
        link("done", "write", "format", { label: "change" }),
        link("clean", "format", "send", { label: "clean" }),
        link("push", "send", "checks", { label: "pushes" }),
        link("failed", "checks", "fix", { dashed: true, label: "if failed" }),
        link("again", "fix", "format", { dashed: true, label: "repaired" }),
        link("review", "checks", "reviewer", { label: "pull request" }),
        link("stop", "checks", "ends", { dashed: true, label: "ends as" })
      ),
    },
  ],
  subtitle:
    "Why a line gives the mechanical steps to code and keeps agents for judgment, for code and for invoices",
  title: "Stations: fixed steps between agent steps",
  volatility: "evergreen",
});
