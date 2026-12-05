import { scene } from "@factories/scene/build";
import {
  agent,
  check,
  human,
  instructions,
  link,
  machine,
  packet,
  queue,
  repository,
  station,
} from "@factories/scene/kit";
import { defineLesson } from "../../src/define-lesson.ts";
import { fact } from "../../src/facts.ts";

export default defineLesson({
  difficulty: "advanced",
  id: "an-agent-ready-repository",
  minutes: 10,
  module: "08-the-factory-line",
  recall: [
    {
      answer:
        "At the workspace. When most runs fail the same way, look at what they share.",
      options: [
        "At the model, which is too weak for this work",
        "At the workspace, which all of the runs share",
        "At the tasks, which are possibly not clear enough",
      ],
      question:
        "Most runs of an agent fail the same way, on different tasks. Other teams use the same model with success. Where do you look first?",
      right: 1,
      wrong: [
        {
          at: 0,
          why: "The same model succeeds for other teams. Thus the model is not what makes these runs fail.",
        },
        {
          at: 2,
          why: "The tasks differ, but the failure is the same. A separate cause in each task is not likely.",
        },
      ],
    },
    {
      answer:
        "The agent sees the fault in seconds, and the message can say the repair. Before, the rule showed only at review.",
      options: [
        "The agent learns of a fault in seconds, with its repair",
        "The agent reads the rule before it starts each task",
        "The reviewers no longer need to read the change",
      ],
      question:
        "A team rule lives only in the heads of the reviewers. What changes when the rule becomes an automatic check?",
      right: 0,
      wrong: [
        {
          at: 1,
          why: "A check does not show the rule at the start. It runs on the work, and it speaks when the work breaks the rule.",
        },
        {
          at: 2,
          why: "A check covers one rule. A person still reads the change for all that no check tests.",
        },
      ],
    },
  ],
  reviewedAt: "2026-12-04",
  steps: [
    {
      body: [
        "The line runs, and its runs resume. Now count how the runs end. Of ten runs, three end in success. Four end blocked, and three end flawed.",
        {
          at: "repo",
          text: "The invoice ticket is one of the blocked runs. Other teams use the same model and get better results. Thus look at the workspace of the agent. For code, it is the repository: the code, its history and its documents.",
        },
      ],
      callout:
        "When most runs fail the same way, look at what they share. They share the workspace. For a finance team, that is often a shared drive.",
      chapter: "setup",
      id: "count-how-runs-end",
      label: "Count how the runs end",
      scene: scene(
        queue("tracker", { at: [0, 1], label: "Tracker", level: 0.5 }),
        agent("agent", { at: [1, 1] }),
        machine("machine", { at: [2, 1], label: "Machine" }),
        repository("repo", {
          at: [3, 1],
          highlight: true,
          label: "Repository",
        }),
        instructions("file", { at: [3, 0], label: "Instruction file" }),
        station("setup", { at: [3, 2], label: "Setup" }),
        check("checks", { at: [4, 1], label: "Checks" }),
        human("reviewer", { at: [5, 1], label: "Engineer" }),
        queue("blocked", {
          at: [5, 2],
          label: "Blocked",
          level: 0.4,
          tone: "red",
        }),
        link("ticket", "tracker", "agent", { label: "ticket" }),
        link("works", "agent", "machine", { label: "works in" }),
        link("uses", "machine", "repo", { label: "copy of" }),
        link("start", "repo", "setup", { label: "prepares" }),
        link("check", "repo", "checks", { label: "checked by" }),
        link("review", "checks", "reviewer", { label: "pull request" }),
        link("stuck", "setup", "blocked", { label: "ends as" }),
        packet("work", "ticket", { label: "invoice button" })
      ),
    },
    {
      body: [
        {
          at: "setup",
          text: "Open the blocked invoice run. To show an invoice, the agent must start the shop on its machine. The instructions for that are a page of old steps, and only one colleague knows the necessary password.",
        },
        {
          at: "agent",
          text: "A person asks that colleague. The agent, alone on a fresh machine, cannot ask. Half of the steps fail, and the run ends blocked. A better prompt does not help here.",
        },
      ],
      callout:
        "A new colleague can ask a person. An unattended agent cannot get that answer at all.",
      chapter: "problem",
      id: "the-machine-cannot-start-the-shop",
      label: "Blocked: the shop does not start",
      scene: scene(
        queue("tracker", { at: [0, 1], label: "Tracker", level: 0.5 }),
        agent("agent", { at: [1, 1], note: "which password?" }),
        machine("machine", { at: [2, 1], label: "Machine" }),
        repository("repo", { at: [3, 1], label: "Repository" }),
        instructions("file", { at: [3, 0], label: "Instruction file" }),
        station("setup", {
          at: [3, 2],
          highlight: true,
          label: "Setup",
          note: "steps by hand",
          tone: "red",
        }),
        check("checks", { at: [4, 1], label: "Checks" }),
        human("reviewer", { at: [5, 1], label: "Engineer" }),
        queue("blocked", {
          note: "invoice run",
          at: [5, 2],
          highlight: true,
          label: "Blocked",
          level: 0.5,
          tone: "red",
        }),
        link("ticket", "tracker", "agent", { label: "ticket" }),
        link("works", "agent", "machine", { label: "works in" }),
        link("uses", "machine", "repo", { label: "copy of" }),
        link("start", "repo", "setup", { highlight: true, label: "prepares" }),
        link("check", "repo", "checks", { dashed: true, label: "checked by" }),
        link("review", "checks", "reviewer", {
          dashed: true,
          label: "pull request",
        }),
        link("stuck", "setup", "blocked", {
          highlight: true,
          label: "ends as",
        }),
        packet("stop", "stuck", { label: "invoice button", tone: "red" })
      ),
    },
    {
      body: [
        {
          at: "setup",
          text: "Put the setup in the repository as one command. The command installs the tools and starts the shop with test data. Secrets come from a store that the machine reads, not from a colleague.",
        },
        {
          at: "machine",
          text: "The same command works on a fresh machine, in the checks and on the laptop of a new colleague. The warm pool runs it before a request arrives. A later lesson, on credentials, shows which secrets a run may get.",
        },
        "A shared drive has the same need. A template folder holds the folders, forms and price list that each new job starts with. An agent, or a new colleague, copies it and starts work.",
      ],
      callout:
        "One command, kept in the repository, must change an empty machine into a machine that works.",
      chapter: "solution",
      id: "one-command-to-set-up",
      label: "One command for the setup",
      lever: {
        goal: {
          found:
            "The two conditions go together. A program does the steps the same way each time, and it must not need a thing that only a person has.",
          reading: "the shop starts, and the run can work",
        },
        kind: "switches",
        otherwise: "blocked: the steps by hand fail",
        outcome: "On a fresh machine",
        prompt: "The setup",
        rules: [
          {
            on: [1],
            reading: "blocked: nobody gives the password",
            scene: {
              put: [
                station("setup", {
                  at: [3, 2],
                  highlight: true,
                  label: "Setup",
                  note: "needs a password",
                  tone: "red",
                }),
                queue("blocked", {
                  at: [5, 2],
                  highlight: true,
                  label: "Blocked",
                  level: 0.5,
                  note: "invoice run",
                  tone: "red",
                }),
                link("stuck", "setup", "blocked", {
                  highlight: true,
                  label: "ends as",
                }),
                machine("machine", {
                  at: [2, 1],
                  label: "Machine",
                  note: "no shop",
                }),
                packet("stop", "stuck", { label: "no password", tone: "red" }),
              ],
            },
          },
          {
            off: [1],
            on: [0],
            reading: "the shop starts, and the run can work",
            scene: {
              put: [
                machine("machine", {
                  at: [2, 1],
                  label: "Machine",
                  note: "shop runs",
                  tone: "green",
                }),
                packet("go", "start", { label: "one command", tone: "green" }),
              ],
            },
          },
          {
            off: [0, 1],
            reading: "blocked: the steps by hand fail",
            scene: {
              put: [
                station("setup", {
                  at: [3, 2],
                  highlight: true,
                  label: "Setup",
                  note: "steps by hand",
                  tone: "red",
                }),
                queue("blocked", {
                  at: [5, 2],
                  highlight: true,
                  label: "Blocked",
                  level: 0.5,
                  note: "invoice run",
                  tone: "red",
                }),
                link("stuck", "setup", "blocked", {
                  highlight: true,
                  label: "ends as",
                }),
                machine("machine", {
                  at: [2, 1],
                  label: "Machine",
                  note: "no shop",
                }),
                packet("stop", "stuck", {
                  label: "a step failed",
                  tone: "red",
                }),
              ],
            },
          },
        ],
        switches: [
          { label: "Is one command", on: false },
          {
            label: "Password from a person",
            on: true,
            scene: {
              put: [
                human("colleague", {
                  at: [2, 2],
                  label: "Colleague",
                  note: "not here",
                }),
                link("asks", "setup", "colleague", {
                  dashed: true,
                  label: "password?",
                }),
              ],
            },
          },
        ],
        task: "The switches start as in the blocked run. Change one switch at a time. Find if one change is sufficient.",
      },
      predict: {
        answer:
          "Write the setup as a program in the repository: one command that installs everything and starts the shop with test data. Secrets come from a store, so no step needs a person.",
        options: [
          "A prompt that tells the agent to find the steps itself",
          "A program in the repository that does the whole setup",
          "A new page that lists each step and the password",
        ],
        partly: [
          {
            at: 2,
            why: "Correct steps help. But the agent still does each step by hand and can miss one, and a password on a page is open to each reader.",
          },
        ],
        question:
          "The agent cannot ask a person how to start the shop. The steps are in an old page and in the head of a colleague. What lets a fresh machine start the shop alone?",
        right: 1,
        wrong: [
          {
            at: 0,
            why: "The steps are in the head of a colleague, and the agent cannot ask. No prompt gives it the password.",
          },
        ],
      },
      scene: scene(
        queue("tracker", { at: [0, 1], label: "Tracker", level: 0.5 }),
        agent("agent", { at: [1, 1] }),
        machine("machine", {
          at: [2, 1],
          label: "Machine",
          note: "shop runs",
        }),
        repository("repo", { at: [3, 1], label: "Repository" }),
        instructions("file", { at: [3, 0], label: "Instruction file" }),
        station("setup", {
          at: [3, 2],
          highlight: true,
          label: "Setup",
          note: "one command",
          tone: "green",
        }),
        check("checks", { at: [4, 1], label: "Checks" }),
        human("reviewer", { at: [5, 1], label: "Engineer" }),
        queue("blocked", {
          note: "empty",
          at: [5, 2],
          label: "Blocked",
          level: 0.1,
        }),
        link("ticket", "tracker", "agent", { label: "ticket" }),
        link("works", "agent", "machine", { label: "works in" }),
        link("uses", "machine", "repo", { label: "copy of" }),
        link("start", "repo", "setup", { highlight: true, label: "prepares" }),
        link("check", "repo", "checks", { label: "checked by" }),
        link("review", "checks", "reviewer", { label: "pull request" }),
        link("stuck", "setup", "blocked", { dashed: true, label: "ends as" })
      ),
    },
    {
      body: [
        {
          at: "checks",
          text: "Now the run reaches the checks, and it waits. The full test suite takes forty minutes. With a limit of two rounds, one slow failure uses all of the run.",
        },
        {
          at: "machine",
          text: "Make the first answer fast and fixed. The format step and simple rules run on the machine in seconds. Then only the tests that the change touches run. The full suite runs one time, at the end.",
        },
        "Each check gives the same answer for the same work. A shared drive has fast checks too: a form that says at once which field is wrong and how to fix it.",
      ],
      callout:
        "An agent improves its work when it tries and reads the result. A faster and steadier result lets more tries fit in a run.",
      chapter: "technique",
      id: "fast-fixed-checks",
      label: "Fast, fixed checks",
      lever: {
        goal: {
          found:
            "Twenty tries fit in the time of one full suite. Each result enters the context of the agent, so a fast answer gives it many more chances to correct the change.",
          reading: 20,
        },
        kind: "dial",
        min: 1,
        outcome: "Tries that fit in forty minutes",
        prompt: "One round of checks takes {{value}} minutes.",
        readings: [40, 20, 13, 10, 8, 6, 5, 5],
        scenes: [
          {
            from: 1,
            put: [
              check("checks", {
                at: [4, 1],
                highlight: true,
                label: "Checks",
                note: "fast answer",
                tone: "green",
              }),
              agent("agent", { at: [1, 1], note: "tries often" }),
              packet("answer", "check", { label: "many tries", tone: "green" }),
            ],
          },
          {
            from: 3,
            put: [
              check("checks", {
                at: [4, 1],
                highlight: true,
                label: "Checks",
                note: "slower answer",
                tone: "amber",
              }),
              agent("agent", { at: [1, 1], note: "tries less" }),
              packet("answer", "check", {
                label: "fewer tries",
                tone: "amber",
              }),
            ],
          },
          {
            from: 6,
            put: [
              check("checks", {
                at: [4, 1],
                highlight: true,
                label: "Checks",
                note: "slow answer",
                tone: "red",
              }),
              agent("agent", { at: [1, 1], note: "few tries" }),
              packet("answer", "check", { label: "few tries", tone: "red" }),
            ],
          },
        ],
        start: 8,
        task: "The numbers are an example. The full suite takes forty minutes. Find how many tries fit in that time when one round takes two minutes.",
      },
      predict: {
        answer:
          "The fast checks. The format step and simple rules answer in seconds, so many tries fit in a run. The full suite runs one time, at the end.",
        options: [
          "The full suite, because it finds the most failures",
          "The fast checks, because they answer in seconds",
          "A random half of the suite, because it costs half",
        ],
        question:
          "The full test suite takes forty minutes, and the line permits two rounds of the full checks. Which checks must give the first answer?",
        right: 1,
        wrong: [
          {
            at: 0,
            why: "The full suite finds the most, but one answer takes forty minutes. Two rounds leave the agent almost no tries.",
          },
          {
            at: 2,
            why: "A random half is still slow. It also gives a different answer for the same work from try to try.",
          },
        ],
      },
      scene: scene(
        queue("tracker", { at: [0, 1], label: "Tracker", level: 0.5 }),
        agent("agent", { at: [1, 1] }),
        machine("machine", { at: [2, 1], label: "Machine" }),
        repository("repo", { at: [3, 1], label: "Repository" }),
        instructions("file", { at: [3, 0], label: "Instruction file" }),
        station("setup", { at: [3, 2], label: "Setup", note: "one command" }),
        check("checks", {
          at: [4, 1],
          highlight: true,
          label: "Checks",
          note: "seconds first",
          tone: "green",
        }),
        human("reviewer", { at: [5, 1], label: "Engineer" }),
        queue("blocked", { at: [5, 2], label: "Blocked", level: 0.1 }),
        link("ticket", "tracker", "agent", { label: "ticket" }),
        link("works", "agent", "machine", { label: "works in" }),
        link("uses", "machine", "repo", { label: "copy of" }),
        link("start", "repo", "setup", { label: "prepares" }),
        link("check", "repo", "checks", {
          highlight: true,
          label: "checked by",
        }),
        link("review", "checks", "reviewer", { label: "pull request" }),
        link("stuck", "setup", "blocked", { dashed: true, label: "ends as" }),
        packet("answer", "check", { label: "fast answer", tone: "green" })
      ),
    },
    {
      body: [
        {
          at: "reviewer",
          text: "The pull request arrives, and the engineer rejects it. The invoice page reads orders directly from the database. The rule of the team is to use the order service. That rule was only in her head.",
        },
        {
          at: "checks",
          text: "Make the rule a check. A line in the instruction file is only advice, and the agent can ignore it. Write its error message for the reader who gets it: pages must not read the database, use the order service.",
        },
        {
          at: "agent",
          text: "The agent reads the message and repairs the page in its next turn. A shared drive has such rules too, such as how to name a file. A check that refuses a bad name and shows the pattern teaches the rule.",
        },
      ],
      callout:
        "A rule in a head shows at review. A rule as a check shows in seconds, and its message can say the repair.",
      chapter: "technique",
      id: "rules-as-checks",
      label: "A rule as a check that says how to fix it",
      lever: {
        goal: {
          found:
            "The agent cannot ask the engineer. The message is the only place where the rule and the repair reach the agent.",
          reading: "the agent repairs the page in its next turn",
        },
        kind: "choice",
        options: [
          {
            label: "Only that it failed",
            reading: "the agent must guess the rule",
            scene: {
              put: [
                agent("agent", {
                  at: [1, 1],
                  highlight: true,
                  note: "guesses",
                  tone: "red",
                }),
                packet("fixit", "message", { label: "failed", tone: "red" }),
              ],
            },
          },
          {
            label: "What the rule is",
            reading: "the agent knows the rule and must find the repair",
            scene: {
              put: [
                agent("agent", {
                  at: [1, 1],
                  highlight: true,
                  note: "looks for a repair",
                  tone: "amber",
                }),
                packet("fixit", "message", {
                  label: "no database reads",
                  tone: "amber",
                }),
              ],
            },
          },
          {
            label: "The rule and the repair",
            reading: "the agent repairs the page in its next turn",
            scene: {
              put: [
                agent("agent", {
                  at: [1, 1],
                  highlight: true,
                  note: "repairs it",
                  tone: "green",
                }),
                packet("fixit", "message", {
                  label: "use the order service",
                  tone: "green",
                }),
              ],
            },
            spot: ["checks", "agent"],
          },
        ],
        outcome: "Result",
        prompt: "The error message says",
        task: "Pick each message. Find what each one leaves for the agent to guess.",
      },
      predict: {
        answer:
          "Make the rule a check. The check finds the error in seconds, and its message tells the agent the rule and the repair.",
        options: [
          "She writes the rule as a line in the instruction file",
          "A check tests the rule, and its message says the repair",
          "The agent reads the old pull requests that she rejected",
        ],
        partly: [
          {
            at: 0,
            why: "Now the agent can read the rule. But a line in the instruction file is advice: nothing stops a change that ignores it.",
          },
        ],
        question:
          "The engineer rejects a pull request because of a rule of the team. The rule was only in her head. How can the agent learn the rule before review?",
        right: 1,
        wrong: [
          {
            at: 2,
            why: "Old pull requests fill the context, and the agent must guess the rule from them. Nothing confirms that the guess is correct.",
          },
        ],
      },
      scene: scene(
        queue("tracker", { at: [0, 1], label: "Tracker", level: 0.5 }),
        agent("agent", { at: [1, 1], highlight: true, note: "repairs it" }),
        machine("machine", { at: [2, 1], label: "Machine" }),
        repository("repo", { at: [3, 1], label: "Repository" }),
        instructions("file", { at: [3, 0], label: "Instruction file" }),
        station("setup", { at: [3, 2], label: "Setup", note: "one command" }),
        check("checks", {
          at: [4, 1],
          highlight: true,
          label: "Checks",
          note: "the rule",
        }),
        human("reviewer", { at: [5, 1], label: "Engineer" }),
        queue("blocked", { at: [5, 2], label: "Blocked", level: 0.1 }),
        link("ticket", "tracker", "agent", { label: "ticket" }),
        link("works", "agent", "machine", { label: "works in" }),
        link("uses", "machine", "repo", { label: "copy of" }),
        link("start", "repo", "setup", { label: "prepares" }),
        link("check", "repo", "checks", { label: "checked by" }),
        link("message", "checks", "agent", {
          highlight: true,
          label: "error message",
        }),
        link("review", "checks", "reviewer", { label: "pull request" }),
        packet("fixit", "message", { label: "use the order service" })
      ),
    },
    {
      body: [
        {
          at: "file",
          text: "One thing still fills each run. The instruction file became a long manual. It fills the context before the agent reads the ticket, and parts of it are not true now.",
        },
        {
          at: "docs",
          text: `Make it a short map: where things are, the commands, and pointers to deeper documents in the repository. One team keeps its map at ${fact("m08.map-file-length")}. The agent opens a deeper document when its task needs it, as a skill loads.`,
        },
        {
          at: "checks",
          text: "A check confirms that each pointer still leads to a document. On a shared drive, the map is an index page or a short README at the top. It says what each folder holds and where the templates are.",
        },
      ],
      callout:
        "Keep the instruction file short: a map. Put the detail in the documents that it points to.",
      chapter: "technique",
      id: "a-short-map",
      label: "A short map that points to deeper documents",
      scene: scene(
        queue("tracker", { at: [0, 1], label: "Tracker", level: 0.5 }),
        agent("agent", { at: [1, 1] }),
        machine("machine", { at: [2, 1], label: "Machine" }),
        repository("repo", { at: [3, 1], label: "Repository" }),
        instructions("file", {
          at: [3, 0],
          highlight: true,
          label: "Instruction file",
          note: "a short map",
          tone: "green",
        }),
        instructions("docs", {
          at: [4, 0],
          label: "Deeper documents",
          note: "when needed",
        }),
        station("setup", { at: [3, 2], label: "Setup", note: "one command" }),
        check("checks", { at: [4, 1], label: "Checks" }),
        human("reviewer", { at: [5, 1], label: "Engineer" }),
        link("ticket", "tracker", "agent", { label: "ticket" }),
        link("works", "agent", "machine", { label: "works in" }),
        link("uses", "machine", "repo", { label: "copy of" }),
        link("map", "file", "agent", { label: "reads first" }),
        link("points", "file", "docs", { highlight: true, label: "points to" }),
        link("start", "repo", "setup", { label: "prepares" }),
        link("check", "repo", "checks", { label: "checked by" }),
        link("review", "checks", "reviewer", { label: "pull request" })
      ),
    },
    {
      body: [
        {
          at: "newcomer",
          text: "Look at the list again: one command for setup, fast checks, rules that explain themselves and a short map. A new colleague needs each of them on the first day.",
        },
        `Teams that describe such lines say the same. One team built its ready machines for its engineers ${fact("m08.built-for-people")}, and the agents could use them directly. That team says that what is good for people is good for agents.`,
      ],
      callout:
        "The things that help an agent find its way also help a person. The agent only shows the gap sooner.",
      chapter: "insight",
      id: "what-helps-agents-helps-people",
      label: "What helps agents also helps people",
      scene: scene(
        queue("tracker", { at: [0, 1], label: "Tracker", level: 0.5 }),
        agent("agent", { at: [1, 1] }),
        human("newcomer", {
          at: [1, 2],
          highlight: true,
          label: "New colleague",
        }),
        machine("machine", { at: [2, 1], label: "Machine" }),
        repository("repo", { at: [3, 1], label: "Repository" }),
        instructions("file", { at: [3, 0], label: "Instruction file" }),
        instructions("docs", { at: [4, 0], label: "Deeper documents" }),
        station("setup", { at: [3, 2], label: "Setup", note: "one command" }),
        check("checks", { at: [4, 1], label: "Checks" }),
        link("ticket", "tracker", "agent", { label: "ticket" }),
        link("works", "agent", "machine", { label: "works in" }),
        link("uses", "machine", "repo", { label: "copy of" }),
        link("map", "file", "agent", { label: "reads first" }),
        link("points", "file", "docs", { label: "points to" }),
        link("start", "repo", "setup", { label: "prepares" }),
        link("same", "newcomer", "setup", {
          highlight: true,
          label: "same command",
        }),
        link("check", "repo", "checks", { label: "checked by" })
      ),
    },
    {
      body: [
        {
          at: "checks",
          text: `This is real work, and it does not end. One team reports that its early progress was ${fact("m08.early-progress")}. Each new rule needs a check, and each check must stay fast.`,
        },
        `The proof is thin. The reports come from the companies themselves. One company warns that its results do not apply to a different repository ${fact("m08.generalize-warning")}.`,
        {
          at: "repo",
          text: `A ready repository still drifts. An agent tends to copy the patterns that it finds, and this includes the poor patterns. One team first cleaned by hand, ${fact("m08.cleanup-day")}. Now cleanup agents run on a schedule, find drift and propose repairs.`,
        },
      ],
      callout:
        "By these accounts, a ready repository lets more runs succeed. It does not keep the code healthy by itself.",
      chapter: "trade-off",
      id: "work-that-does-not-finish",
      label: "Real work, and it does not finish",
      scene: scene(
        queue("tracker", { at: [0, 1], label: "Tracker", level: 0.5 }),
        agent("agent", { at: [1, 1], note: "copies what it finds" }),
        human("newcomer", { at: [1, 2], label: "New colleague" }),
        machine("machine", { at: [2, 1], label: "Machine" }),
        repository("repo", {
          at: [3, 1],
          highlight: true,
          label: "Repository",
          note: "drifts",
          tone: "amber",
        }),
        instructions("file", { at: [3, 0], label: "Instruction file" }),
        instructions("docs", {
          at: [4, 0],
          label: "Deeper documents",
          note: "becomes stale",
          tone: "amber",
        }),
        station("setup", { at: [3, 2], label: "Setup", note: "one command" }),
        check("checks", { at: [4, 1], label: "Checks", note: "slower again" }),
        link("ticket", "tracker", "agent", { label: "ticket" }),
        link("works", "agent", "machine", { label: "works in" }),
        link("uses", "machine", "repo", { highlight: true, label: "copy of" }),
        link("map", "file", "agent", { label: "reads first" }),
        link("points", "file", "docs", { label: "points to" }),
        link("start", "repo", "setup", { label: "prepares" }),
        link("check", "repo", "checks", { label: "checked by" }),
        packet("copy", "uses", { label: "a poor pattern", tone: "amber" })
      ),
    },
    {
      body: [
        "When runs end blocked or flawed, look at the workspace before you blame the model. For code, the workspace is the repository.",
        "Four things make a workspace ready for agents: one setup step, fast checks with clear messages, rules as checks, and a short map. On a shared drive, these are a template folder, form checks, naming rules and an index page.",
        "The same things help people. They cost regular work, and the evidence for them comes from the companies themselves.",
      ],
      callout:
        "Next: the line runs, and the workspace is ready. Then the bill for the model arrives. What does one accepted result cost?",
      chapter: "recap",
      id: "recap",
      label: "What to keep",
      scene: scene(
        queue("tracker", { at: [0, 1], label: "Tracker", level: 0.5 }),
        agent("agent", { at: [1, 1] }),
        human("newcomer", { at: [1, 2], label: "New colleague" }),
        machine("machine", { at: [2, 1], label: "Machine" }),
        repository("repo", { at: [3, 1], label: "Repository" }),
        instructions("file", { at: [3, 0], label: "Instruction file" }),
        instructions("docs", { at: [4, 0], label: "Deeper documents" }),
        station("setup", { at: [3, 2], label: "Setup" }),
        check("checks", { at: [4, 1], label: "Checks" }),
        link("ticket", "tracker", "agent", { label: "ticket" }),
        link("works", "agent", "machine", { label: "works in" }),
        link("uses", "machine", "repo", { label: "copy of" }),
        link("map", "file", "agent", { label: "reads first" }),
        link("points", "file", "docs", { label: "points to" }),
        link("start", "repo", "setup", { label: "prepares" }),
        link("check", "repo", "checks", { label: "checked by" })
      ),
    },
  ],
  subtitle:
    "Why runs fail for reasons that are in the workspace, and four things that repair it",
  title: "An agent-ready workspace",
  volatility: "evergreen",
});
