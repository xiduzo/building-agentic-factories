import { scene } from "@factories/scene/build";
import {
  agent,
  contextWindow,
  gate,
  human,
  link,
  packet,
  queue,
  station,
} from "@factories/scene/kit";
import { defineLesson } from "../../src/define-lesson.ts";

export default defineLesson({
  difficulty: "advanced",
  id: "stations",
  metrics: [
    { id: "turns", label: "Model turns in the run" },
    { id: "mechanical", label: "Turns spent on mechanical work" },
    { id: "rounds", label: "Rounds of the full checks" },
    { id: "ends", label: "How the run ends" },
  ],
  minutes: 9,
  module: "08-the-factory-line",
  reviewedAt: "2026-12-04",
  steps: [
    {
      body: [
        "The invoice ticket is in progress. One agent does the full run. Its instructions list the job: write the change, format it, run the checks, push the branch, open the pull request.",
        {
          at: "checks",
          text: "To format is to make the layout of the code tidy. The branch is the copy of the code that belongs to the run. To push is to send the branch to the shared code, where the full checks run.",
        },
        "Each item on the list is a turn of the loop.",
      ],
      callout:
        "The agent decides each next step. This includes the steps that need no decision.",
      changed: [],
      chapter: "setup",
      id: "one-agent-does-everything",
      label: "One agent does the whole run",
      metrics: { ends: "—", mechanical: 0, rounds: 0, turns: 0 },
      scene: scene(
        queue("tracker", { at: [0, 1], label: "Tracker", level: 0.5 }),
        agent("write", { at: [1, 1], label: "Agent" }),
        contextWindow("input", { at: [1, 0], label: "Context", level: 0.1 }),
        gate("checks", { at: [4, 1], label: "Full checks" }),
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
          text: "Read the log of the run. The agent wrote the button in twelve turns. Then it formats, runs a check, corrects a space, runs the check again, pushes, waits and reads the result.",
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
      changed: [
        "Most turns go to formatting, pushing and waiting",
        "The context fills",
        "The full checks fail on a formatting error",
      ],
      chapter: "problem",
      id: "turns-on-mechanical-work",
      label: "Turns spent on mechanical work",
      metrics: { ends: "still running", mechanical: 28, rounds: 5, turns: 40 },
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
        gate("checks", {
          at: [4, 1],
          highlight: true,
          label: "Full checks",
          note: "failed",
          tone: "red",
        }),
        human("reviewer", { at: [5, 1], label: "Engineer", note: "waiting" }),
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
          text: "Take the mechanical steps away from the agent. Write them as ordinary code: run the formatter, run the fast checks, push the branch. A fixed step calls no model. It does the same thing each time.",
        },
        {
          at: "fix",
          text: "Now the run is a line of stations that alternate. An agent step writes the change. Fixed steps format and push it. A second agent step starts only if the full checks fail.",
        },
      ],
      callout:
        "Give the agent the steps that need judgement. Give code the steps that must always happen.",
      changed: [
        "Two fixed steps follow the agent",
        "A second agent step repairs failed checks",
      ],
      chapter: "technique",
      id: "fixed-steps-in-code",
      label: "Fixed steps in code",
      lever: {
        goal: {
          found:
            "A repair needs judgement, because each failure is different. The other three steps are the same each time, so code can do them.",
          reading: "an agent step: each failure is different",
        },
        kind: "choice",
        options: [
          {
            label: "Format the code",
            reading: "a fixed step: it is the same each time",
            spot: ["format"],
          },
          {
            label: "Push the branch",
            reading: "a fixed step: it is the same each time",
            spot: ["send"],
          },
          {
            label: "Open the pull request",
            reading: "a fixed step: it is the same each time",
          },
          {
            label: "Repair a failed check",
            reading: "an agent step: each failure is different",
            spot: ["fix"],
          },
        ],
        outcome: "Give it to",
        prompt: "The step is",
        task: "Pick each step. Find the one step that code cannot do, and think why.",
      },
      metrics: { ends: "—", mechanical: 0, rounds: 0, turns: 0 },
      predict: {
        answer:
          "Ordinary code. To format, to run checks and to push are the same each time. A program does them with no model call, and it never forgets.",
        options: [
          "A second agent with a small context",
          "Ordinary code that calls no model",
          "The engineer, before review",
        ],
        question:
          "To format and to push need no judgement, but each costs a model turn. What can do that work in place of the agent?",
        right: 1,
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
        gate("checks", { at: [4, 1], label: "Full checks" }),
        agent("fix", { at: [3, 2], label: "Agent: fix" }),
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
          text: "The fixed step formats the change. Then it repeats the fast checks on the machine until they are clean. That takes seconds and no turns.",
        },
        {
          at: "fix",
          text: "The line pushes the branch one time. The full checks find one real failure: an old order has no invoice. The fix agent gets only that failure and repairs it. Then the line pushes again.",
        },
      ],
      callout:
        "Each agent step gets a narrow job and a small context. The line carries the work between them.",
      changed: [
        "The run needs far fewer turns",
        "The full checks pass in the second round",
      ],
      chapter: "solution",
      id: "the-ticket-on-the-line",
      label: "The invoice ticket on the line",
      metrics: { ends: "success", mechanical: 0, rounds: 2, turns: 16 },
      scene: scene(
        queue("tracker", { at: [0, 1], label: "Tracker", level: 0.5 }),
        agent("write", { at: [1, 1], label: "Agent: write" }),
        contextWindow("input", { at: [1, 0], label: "Context", level: 0.3 }),
        station("format", { at: [2, 1], label: "Format, fast checks" }),
        station("send", { at: [3, 1], label: "Push" }),
        gate("checks", {
          at: [4, 1],
          highlight: true,
          label: "Full checks",
          note: "passed",
          tone: "green",
        }),
        agent("fix", { at: [3, 2], label: "Agent: fix", note: "one failure" }),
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
          at: "fix",
          text: "But the repair loop has no end of its own. On another ticket the checks fail, the agent repairs, and the checks fail again. Each round costs model turns, machine time and an hour of waiting.",
        },
        {
          at: "checks",
          text: "Thus the line counts. After two rounds of the full checks, the line stops and gives the branch to a person. The limit is in the line, where the agent cannot argue with it.",
        },
      ],
      callout:
        "Put a hard limit on each loop in the line. Each new round costs as much as the first and adds less.",
      changed: [
        "The checks fail a second time",
        "The line stops and gives the branch to a person",
      ],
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
        start: 2,
        task: "The numbers are an example. On this ticket, the checks fail in each round. Increase the limit to its largest value. Find what the limit changes.",
      },
      metrics: { ends: "stopped", mechanical: 0, rounds: 2, turns: 24 },
      predict: {
        answer:
          "The line. It counts the rounds and stops at a fixed limit. The agent that repairs can always think that one more round will help.",
        options: [
          "The agent that repairs",
          "The line, with a fixed limit",
          "The full checks",
        ],
        question:
          "On another ticket, the full checks fail, the agent repairs, and the checks fail again. Who must decide when the repair loop stops?",
        right: 1,
      },
      scene: scene(
        queue("tracker", { at: [0, 1], label: "Tracker", level: 0.5 }),
        agent("write", { at: [1, 1], label: "Agent: write" }),
        contextWindow("input", { at: [1, 0], label: "Context", level: 0.3 }),
        station("format", { at: [2, 1], label: "Format, fast checks" }),
        station("send", { at: [3, 1], label: "Push" }),
        gate("checks", {
          at: [4, 1],
          highlight: true,
          label: "Full checks",
          note: "two rounds, stop",
          tone: "amber",
        }),
        agent("fix", { at: [3, 2], label: "Agent: fix", note: "no third try" }),
        human("reviewer", {
          at: [5, 1],
          highlight: true,
          label: "Engineer",
          note: "takes over",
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
          label: "hands over",
        }),
        packet("branch", "review", { label: "still failing", tone: "red" })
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
          text: "Flawed: the agent made the wrong thing, or it used all its rounds. Blocked: the machine did not have something, such as a login or a service. Manual: the work crossed a line that you drew on purpose, such as each change that touches payments.",
        },
        "Only success ships. Each other state names its repair.",
      ],
      callout:
        "A run that only says failed teaches nothing. A named end state says what to repair in the line.",
      changed: [
        "Runs that do not succeed get a named end state",
        "Only success goes to review",
      ],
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
            spot: ["reviewer"],
          },
          {
            label: "the result was wrong",
            reading: "flawed: write better instructions or add a check",
            spot: ["ends"],
          },
          {
            label: "a login was missing",
            reading: "blocked: give the machine the missing thing",
            spot: ["ends"],
          },
          {
            label: "it touches payments",
            reading: "manual: decide if the line you drew is correct",
            spot: ["ends"],
          },
        ],
        outcome: "End state and repair",
        prompt: "The run ended because",
        task: "Pick each cause. Find the end state that you repair with better instructions or a new check.",
      },
      metrics: {
        ends: "one of four",
        mechanical: 0,
        rounds: 2,
        turns: 24,
      },
      scene: scene(
        queue("tracker", { at: [0, 1], label: "Tracker", level: 0.5 }),
        agent("write", { at: [1, 1], label: "Agent: write" }),
        contextWindow("input", { at: [1, 0], label: "Context", level: 0.3 }),
        station("format", { at: [2, 1], label: "Format, fast checks" }),
        station("send", { at: [3, 1], label: "Push" }),
        gate("checks", { at: [4, 1], label: "Full checks" }),
        agent("fix", { at: [3, 2], label: "Agent: fix" }),
        human("reviewer", { at: [5, 1], label: "Engineer", note: "success" }),
        queue("ends", {
          at: [5, 2],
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
          at: "write",
          text: "A fixed line does only the work that you foresaw. A ticket that needs two pull requests, or no code at all, does not fit its stations.",
        },
        "Builders disagree. One team built such a line and found strict steps too tight for a capable agent. It moved to goals with tools. Another team reports that fixed steps make its runs cheaper and more reliable. Each team speaks of its own code.",
        "The limit also has a price. A run that can pass in a third round goes to a person.",
      ],
      callout:
        "Fix what is mechanical and must always happen. Leave open what needs judgement. Expect the border to move as models improve.",
      changed: [
        "A ticket arrives that does not fit the line",
        "It ends as manual",
      ],
      chapter: "trade-off",
      id: "a-line-fits-what-you-foresaw",
      label: "A line fits only what you foresaw",
      metrics: { ends: "manual", mechanical: 0, rounds: 0, turns: 6 },
      predict: {
        answer:
          "It goes to a person. The limit is in the line, and the agent cannot argue with it. This is the price of a hard limit.",
        options: [
          "It passes: the agent asks for one more round",
          "It goes to a person",
          "It starts again at the first station",
        ],
        question:
          "The line stops each run after two rounds of the full checks. One run can pass in the third round. What happens to this run?",
        right: 1,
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
        gate("checks", { at: [4, 1], label: "Full checks" }),
        agent("fix", { at: [3, 2], label: "Agent: fix" }),
        human("reviewer", { at: [5, 1], label: "Engineer" }),
        queue("ends", {
          at: [5, 2],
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
        "An agent that does the full run uses turns to format, to check and to push. A line gives those steps to code and keeps agent steps for judgement.",
        "Each loop in the line has a hard limit. Each run ends in a named state: success, flawed, blocked or manual.",
        "A fixed line does only the work that you foresaw. Fix the mechanical steps and leave the other steps open.",
      ],
      callout:
        "Next: a machine dies between two steps of the line. Does the run start again and push a second time?",
      changed: [],
      chapter: "recap",
      id: "recap",
      label: "What to keep",
      metrics: { ends: "success", mechanical: 0, rounds: 2, turns: 16 },
      scene: scene(
        queue("tracker", { at: [0, 1], label: "Tracker", level: 0.5 }),
        agent("write", { at: [1, 1], label: "Agent: write" }),
        contextWindow("input", { at: [1, 0], label: "Context", level: 0.3 }),
        station("format", { at: [2, 1], label: "Format, fast checks" }),
        station("send", { at: [3, 1], label: "Push" }),
        gate("checks", { at: [4, 1], label: "Full checks" }),
        agent("fix", { at: [3, 2], label: "Agent: fix" }),
        human("reviewer", { at: [5, 1], label: "Engineer" }),
        queue("ends", { at: [5, 2], label: "Not shipped", level: 0.4 }),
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
    "Why a line gives the mechanical steps to code and keeps agents for judgement",
  title: "Stations: fixed steps between agent steps",
  volatility: "evergreen",
});
