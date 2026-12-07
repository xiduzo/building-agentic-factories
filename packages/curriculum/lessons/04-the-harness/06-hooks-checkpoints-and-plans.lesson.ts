import { scene } from "@factories/scene/build";
import {
  check,
  flow,
  guardrail,
  harness,
  hop,
  human,
  instructions,
  judge,
  link,
  model,
  packet,
  repository,
  tool,
} from "@factories/scene/kit";
import { defineLesson } from "../../src/define-lesson.ts";
import { fact } from "../../src/facts.ts";

export default defineLesson({
  difficulty: "intermediate",
  id: "hooks-checkpoints-and-plans",
  minutes: 10,
  module: "04-the-harness",
  recall: [
    {
      answer:
        "A hook that refuses the push. A break is costly, and code can test the rule, so the harness applies it before the action.",
      options: [
        "In a clearer line at the top of the instruction file",
        "In a judge: a second model that reads each push",
        "In a hook that refuses each push to the main branch",
        "In a checkpoint, so that you can rewind the push",
      ],
      partly: [
        {
          at: 1,
          why: "A judge catches most pushes, and it is the right tool when code cannot test a rule. But code can test this rule, and a judge can be wrong.",
        },
      ],
      question:
        "An agent pushed a change straight to the main branch. The instruction file forbids that. Where do you put the rule now?",
      right: 2,
      wrong: [
        {
          at: 0,
          why: "The file already forbids the push. A clearer line is still advice that the model can skip.",
        },
        {
          at: 3,
          why: "A checkpoint returns files on your computer. A push left the computer, so nothing returns it.",
        },
      ],
    },
    {
      answer:
        "The files only. A checkpoint holds copies of the files that the edit tool changed.",
      options: [
        "The files, and the mail returns to the drafts",
        "The files only: no copy returns a sent mail",
        "Only the files that a command changed",
      ],
      question:
        "An agent sent a mail and changed five files with its edit tool. You rewind to a checkpoint. What returns?",
      right: 1,
      wrong: [
        {
          at: 0,
          why: "The mail left the computer. A checkpoint holds copies of files, and no copy returns a sent mail.",
        },
        {
          at: 2,
          why: "It is the opposite. A checkpoint covers the edit tool, and a file that only a command changed often has no copy.",
        },
      ],
    },
  ],
  reviewedAt: "2026-12-05",
  steps: [
    {
      body: [
        "Your agent changes the order system: returning customers get a discount. The work changes many files in the project.",
        "Your instruction file has two house rules. After every change, run the tests. A test is a small program that checks that a different program still works correctly. And do not change the file with the tax rules.",
      ],
      callout:
        "The two rules are in the instruction file. So far, the agent obeyed them.",
      chapter: "setup",
      id: "a-long-task-with-house-rules",
      label: "A long task with house rules",
      scene: scene(
        human("you", { at: [0, 1] }),
        harness("harness", { at: [1, 1], label: "Harness" }),
        model("model", { at: [2, 1], note: "knows the rules" }),
        tool("edit", { at: [2, 2], block: "filebox", label: "Edit files" }),
        repository("project", {
          at: [3, 2],
          block: "filebox",
          label: "Project files",
        }),
        tool("mail", { at: [2, 0], block: "envelope", label: "Mail" }),
        link("ask", "you", "harness", { label: "ask" }),
        link("call", "harness", "model", { label: "call" }),
        link("reply", "model", "harness", { label: "reply" }),
        link("run", "harness", "edit", { label: "runs" }),
        link("change", "edit", "project", { label: "changes" }),
        link("result", "edit", "harness", { label: "result" }),
        link("send", "harness", "mail", { dashed: true, label: "runs" }),
        flow(
          hop("ask"),
          hop("call"),
          hop("reply", "request"),
          hop("run"),
          hop("change"),
          hop("result"),
          hop("call", "again"),
          hop("reply", "answer")
        )
      ),
    },
    {
      body: [
        {
          at: "model",
          text: "Late in the task, the agent changes four files one after the other and runs no test. Then it also changes the tax file, because the discount seemed to need it.",
        },
        {
          at: "harness",
          text: "Nothing stopped the agent. You know why from the first lesson of this module: the rules were advice that the model read. The harness did not know them.",
        },
      ],
      callout:
        "A rule that only the model reads is a rule that the model can skip.",
      predict: {
        answer:
          "No part stops the agent. The rules were advice that the model read. The harness did not know them.",
        options: [
          "The harness, which loaded the rule at the start",
          "The model, which read the rule in the file",
          "No part: the rule is advice, and the model skipped it",
        ],
        question:
          "Late in the long task, the agent changes four files and runs no test. Then it starts to change the tax file. Which part stops it?",
        right: 2,
        wrong: [
          {
            at: 0,
            why: "The harness loaded the file for the model. It applies no rule from it.",
          },
          {
            at: 1,
            why: "The model read the rule at the start. Late in a long task, it can skip the rule.",
          },
        ],
      },
      lever: {
        goal: {
          found:
            "A break is costly, and code can test the rule: is this the tax file? So the rule belongs in code that the harness runs before the edit. Advice changes the odds. A judge can be wrong.",
          reading: "the harness refuses every edit to it",
        },
        kind: "choice",
        options: [
          {
            label: "The instruction file",
            reading: "advice: the model can skip it again",
            scene: {
              put: [
                instructions("file", {
                  at: [1, 0],
                  label: "Instruction file",
                  note: "skipped",
                }),
                link("load", "file", "harness", {
                  dashed: true,
                  label: "loads",
                }),
                model("model", {
                  at: [2, 1],
                  highlight: true,
                  note: "skipped the rule",
                }),
              ],
            },
            spot: ["model"],
          },
          {
            label: "A skill for tax work",
            reading: "advice: it loads only if the model asks",
            scene: {
              put: [
                instructions("skill", {
                  at: [1, 0],
                  label: "Tax skill",
                  note: "not loaded",
                }),
                link("load-skill", "skill", "harness", {
                  dashed: true,
                  label: "if asked",
                }),
                model("model", {
                  at: [2, 1],
                  highlight: true,
                  note: "did not ask",
                }),
              ],
            },
            spot: ["model"],
          },
          {
            label: "A judge reads each edit",
            reading: "a model decides, and it can miss one",
            scene: {
              put: [
                judge("judge", {
                  at: [1, 2],
                  highlight: true,
                  label: "Judge",
                  note: "missed one",
                  tone: "amber",
                }),
                link("ask-judge", "harness", "judge", { label: "asks" }),
                flow(
                  hop("ask"),
                  hop("call"),
                  hop("reply", "request"),
                  hop("ask-judge"),
                  hop("run"),
                  hop("change"),
                  hop("result"),
                  hop("call", "again"),
                  hop("reply", "answer")
                ),
              ],
            },
          },
          {
            label: "A hook before the edit",
            reading: "the harness refuses every edit to it",
            scene: {
              put: [
                guardrail("hook", {
                  at: [1, 2],
                  highlight: true,
                  label: "Hook",
                  note: "refuses",
                  tone: "green",
                }),
                link("request", "harness", "hook", {
                  highlight: true,
                  label: "request",
                }),
                repository("project", {
                  at: [3, 2],
                  block: "filebox",
                  label: "Project files",
                  note: "as it was",
                  tone: "green",
                }),
                packet("bad", "request", { label: "tax file", tone: "green" }),
                flow(
                  hop("ask"),
                  hop("call"),
                  hop("reply", "request"),
                  hop("request")
                ),
              ],
            },
            spot: ["harness", "edit"],
          },
        ],
        outcome: "The tax file rule",
        prompt: "You put the rule in",
        task: "A changed tax file is costly, and code can see which file an edit touches. Pick each place for the rule. Find the place where it holds every time.",
      },
      chapter: "problem",
      id: "the-rules-were-advice",
      label: "The rules were advice",
      scene: scene(
        human("you", { at: [0, 1] }),
        harness("harness", { at: [1, 1], label: "Harness" }),
        model("model", { at: [2, 1], highlight: true, note: "no tests run" }),
        tool("edit", {
          at: [2, 2],
          block: "filebox",
          highlight: true,
          label: "Edit files",
        }),
        repository("project", {
          at: [3, 2],
          block: "filebox",
          label: "Project files",
          note: "tax file changed",
          tone: "red",
        }),
        tool("mail", { at: [2, 0], block: "envelope", label: "Mail" }),
        link("ask", "you", "harness", { label: "ask" }),
        link("call", "harness", "model", { label: "call" }),
        link("reply", "model", "harness", { label: "reply" }),
        link("run", "harness", "edit", { highlight: true, label: "runs" }),
        link("change", "edit", "project", { label: "changes" }),
        link("result", "edit", "harness", { label: "result" }),
        link("send", "harness", "mail", { dashed: true, label: "runs" }),
        packet("bad", "change", { label: "tax file", tone: "red" }),
        flow(
          hop("ask"),
          hop("call"),
          hop("reply", "request"),
          hop("run"),
          hop("change"),
          hop("result"),
          hop("call", "again"),
          hop("reply", "answer")
        )
      ),
    },
    {
      body: [
        {
          at: "hook",
          text: "Many harnesses have hooks. A hook is a small program of yours. The harness runs it at a fixed moment: before a tool runs, after a tool ran, or when the agent is about to stop.",
        },
        "A hook before a tool can refuse the request and tell the model why: it is a guardrail. A hook after an edit can run the tests: it is a check. A hook at the end can make the agent continue until the tests pass.",
        "Hooks work for documents too. A hook can refuse every edit in the folder Signed contracts. A hook after each edit of a campaign text can check the brand words.",
      ],
      callout:
        "A hook always runs, because the harness runs it. The harness does not ask the model.",
      chapter: "technique",
      id: "hooks",
      label: "Hooks: your code at fixed moments",
      lever: {
        goal: {
          found:
            "Only a hook before the tool can stop a change. A hook after the tool runs when the file is already different.",
          reading: "the tax file stays as it was",
        },
        kind: "choice",
        options: [
          {
            label: "After the edit tool",
            reading: "the tax file is already different",
            scene: {
              put: [
                repository("project", {
                  at: [3, 2],
                  block: "filebox",
                  label: "Project files",
                  note: "already changed",
                  tone: "red",
                }),
                link("pass", "hook", "edit", { label: "allowed" }),
                packet("tax", "test", { label: "too late", tone: "red" }),
              ],
            },
          },
          {
            label: "When the agent stops",
            reading: "the tax file is already different",
            scene: {
              put: [
                repository("project", {
                  at: [3, 2],
                  block: "filebox",
                  label: "Project files",
                  note: "already changed",
                  tone: "red",
                }),
                link("pass", "hook", "edit", { label: "allowed" }),
                model("model", { at: [2, 1], note: "stops" }),
                packet("tax", "change", { label: "tax file", tone: "red" }),
              ],
            },
          },
          {
            label: "Before the edit tool",
            reading: "the tax file stays as it was",
            scene: {
              put: [
                guardrail("hook", {
                  at: [1, 2],
                  highlight: true,
                  label: "Hook",
                  note: "refuses",
                  tone: "green",
                }),
                repository("project", {
                  at: [3, 2],
                  block: "filebox",
                  label: "Project files",
                  note: "as it was",
                  tone: "green",
                }),
                packet("tax", "request", { label: "tax file", tone: "green" }),
                flow(
                  hop("ask"),
                  hop("call"),
                  hop("reply", "request"),
                  hop("request")
                ),
              ],
            },
            spot: ["hook"],
          },
        ],
        outcome: "The result",
        prompt: "The hook refuses at this moment",
        task: "The rule is: do not change the tax file. Pick each moment for the hook. Find the moment that protects the file.",
      },
      predict: {
        answer:
          "Before a tool runs, after a tool ran, and when the agent is about to stop. The harness passes those moments every time, so code at those moments always runs.",
        options: [
          "At the start of each task, when it loads the file",
          "At each moment that the model asks for the check",
          "Before and after each tool, and when the agent stops",
        ],
        question:
          "The harness runs every tool. At which moments can it run a check of yours, so that the agent cannot skip the check?",
        right: 2,
        wrong: [
          {
            at: 0,
            why: "At the start, there is no change to check. The check must run when a tool runs.",
          },
          {
            at: 1,
            why: "A check that waits for the model depends on the model. The model can skip the request.",
          },
        ],
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        harness("harness", { at: [1, 1], label: "Harness" }),
        model("model", { at: [2, 1] }),
        guardrail("hook", {
          at: [1, 2],
          highlight: true,
          label: "Hook",
          note: "before the edit",
          tone: "green",
        }),
        check("tests", {
          at: [3, 1],
          highlight: true,
          label: "Test hook",
          note: "after each edit",
          tone: "green",
        }),
        tool("edit", { at: [2, 2], block: "filebox", label: "Edit files" }),
        repository("project", {
          at: [3, 2],
          block: "filebox",
          label: "Project files",
        }),
        tool("mail", { at: [2, 0], block: "envelope", label: "Mail" }),
        link("ask", "you", "harness", { label: "ask" }),
        link("call", "harness", "model", { label: "call" }),
        link("reply", "model", "harness", { label: "reply" }),
        link("request", "harness", "hook", {
          highlight: true,
          label: "request",
        }),
        link("pass", "hook", "edit", { dashed: true, label: "if allowed" }),
        link("test", "project", "tests", {
          highlight: true,
          label: "after each edit",
        }),
        link("change", "edit", "project", { label: "changes" }),
        link("result", "edit", "harness", { label: "result" }),
        link("send", "harness", "mail", { dashed: true, label: "runs" }),
        flow(
          hop("ask"),
          hop("call"),
          hop("reply", "request"),
          hop("request"),
          hop("pass"),
          hop("change"),
          hop("test"),
          hop("result"),
          hop("call", "again"),
          hop("reply", "answer")
        )
      ),
    },
    {
      body: [
        "You undo the tax change by hand and write two hooks. One hook refuses every edit to the tax file. The other hook runs the tests after every edit and gives the model the result.",
        {
          at: "hook",
          text: "The agent tries the tax file again. The hook refuses and says why, and the model finds a different way.",
        },
        {
          at: "edit",
          text: "A test run now follows each edit, whether the model asks for it or not.",
        },
      ],
      callout:
        "If you repeat a rule again and again and the agent still breaks it, put the rule in a hook.",
      lever: {
        goal: {
          found:
            "A hook enforces only the rule that you put in it. Each rule that must hold needs its own hook.",
          reading: "no rule",
        },
        kind: "switches",
        otherwise: "the two rules",
        outcome: "The agent can still skip",
        prompt: "Hooks in the harness",
        rules: [
          { on: [0, 1], reading: "no rule" },
          {
            on: [0],
            reading: "the test rule",
            scene: {
              put: [
                tool("edit", {
                  at: [2, 2],
                  block: "filebox",
                  label: "Edit files",
                  note: "no tests",
                  tone: "amber",
                }),
              ],
              take: ["tests"],
            },
          },
          {
            on: [1],
            reading: "the tax file rule",
            scene: {
              put: [
                repository("project", {
                  at: [3, 2],
                  block: "filebox",
                  label: "Project files",
                  note: "tax file changed",
                  tone: "red",
                }),
                link("run", "harness", "edit", { label: "runs" }),
                packet("bad", "change", { label: "tax file", tone: "red" }),
                flow(
                  hop("ask"),
                  hop("call"),
                  hop("reply", "request"),
                  hop("run"),
                  hop("change"),
                  hop("test"),
                  hop("result"),
                  hop("call", "again"),
                  hop("reply", "answer")
                ),
              ],
              take: ["hook"],
            },
          },
          {
            off: [0, 1],
            reading: "the two rules",
            scene: {
              put: [
                repository("project", {
                  at: [3, 2],
                  block: "filebox",
                  label: "Project files",
                  note: "tax file changed",
                  tone: "red",
                }),
                link("run", "harness", "edit", { label: "runs" }),
                packet("bad", "change", { label: "tax file", tone: "red" }),
                flow(
                  hop("ask"),
                  hop("call"),
                  hop("reply", "request"),
                  hop("run"),
                  hop("change"),
                  hop("result"),
                  hop("call", "again"),
                  hop("reply", "answer")
                ),
              ],
              take: ["hook", "tests"],
            },
          },
        ],
        switches: [
          { label: "Before: refuse tax file", on: false },
          { label: "After: run the tests", on: false },
        ],
        task: "Late in a long task, the model skips the two house rules. Try each hook alone. Find the setting where the agent can skip no rule.",
      },
      chapter: "solution",
      id: "the-checks-always-run",
      label: "The hooks always run",
      scene: scene(
        human("you", { at: [0, 1] }),
        harness("harness", { at: [1, 1], label: "Harness" }),
        model("model", { at: [2, 1], note: "another way" }),
        guardrail("hook", {
          at: [1, 2],
          highlight: true,
          label: "Hook",
          note: "refused",
          tone: "green",
        }),
        check("tests", {
          at: [3, 1],
          label: "Test hook",
          note: "runs the tests",
          tone: "green",
        }),
        tool("edit", {
          at: [2, 2],
          block: "filebox",
          label: "Edit files",
          note: "then tests",
        }),
        repository("project", {
          at: [3, 2],
          block: "filebox",
          label: "Project files",
        }),
        tool("mail", { at: [2, 0], block: "envelope", label: "Mail" }),
        link("ask", "you", "harness", { label: "ask" }),
        link("call", "harness", "model", { label: "call" }),
        link("reply", "model", "harness", { label: "reply" }),
        link("request", "harness", "hook", { label: "request" }),
        link("pass", "hook", "edit", { dashed: true, label: "if allowed" }),
        link("test", "project", "tests", { label: "after each edit" }),
        link("change", "edit", "project", { label: "changes" }),
        link("result", "edit", "harness", { label: "result" }),
        link("send", "harness", "mail", { dashed: true, label: "runs" }),
        packet("stopped", "request", { label: "tax file", tone: "green" }),
        flow(
          hop("ask"),
          hop("call"),
          hop("reply", "request"),
          hop("request", "tax file"),
          hop("call", "refused"),
          hop("reply", "another way"),
          hop("request"),
          hop("pass"),
          hop("change"),
          hop("test"),
          hop("result"),
          hop("call", "again"),
          hop("reply", "answer")
        )
      ),
    },
    {
      body: [
        {
          at: "project",
          text: "The tests pass, and the work is still wrong. The agent understood returning customers as all customers. It rewrote twenty files around that idea.",
        },
        {
          at: "mail",
          text: "The agent also sent a mail that tells every customer about the new discount. No hook covered that. You want to return to the state of an hour ago.",
        },
      ],
      callout:
        "A hook holds only the rules that you foresaw. Tests that pass do not show that the agent understood the task.",
      predict: {
        answer:
          "The hooks let the wrong work pass. A hook holds only the rules that you foresaw.",
        options: [
          "They stop the work: the tests fail on the wrong discount",
          "They pass the work: the tests pass, and no rule breaks",
        ],
        question:
          "The two hooks hold. Now the agent misunderstands the task: it reads returning customers as all customers. What do the hooks do?",
        right: 1,
        wrong: [
          {
            at: 0,
            why: "No test knows who must get the discount. The tests show that the program works, not that it is the program that you asked for.",
          },
        ],
      },
      chapter: "problem",
      id: "a-wrong-turn",
      label: "A wrong turn across twenty files",
      scene: scene(
        human("you", { at: [0, 1], note: "return" }),
        harness("harness", { at: [1, 1], label: "Harness" }),
        model("model", { at: [2, 1], note: "all customers" }),
        guardrail("hook", { at: [1, 2], label: "Hook" }),
        check("tests", {
          at: [3, 1],
          highlight: true,
          label: "Test hook",
          note: "tests pass",
          tone: "green",
        }),
        tool("edit", { at: [2, 2], block: "filebox", label: "Edit files" }),
        repository("project", {
          at: [3, 2],
          block: "filebox",
          highlight: true,
          label: "Project files",
          note: "wrong idea",
          tone: "red",
        }),
        tool("mail", {
          at: [2, 0],
          block: "envelope",
          highlight: true,
          label: "Mail",
          tone: "red",
        }),
        link("ask", "you", "harness", { label: "ask" }),
        link("call", "harness", "model", { label: "call" }),
        link("reply", "model", "harness", { label: "reply" }),
        link("request", "harness", "hook", { label: "request" }),
        link("pass", "hook", "edit", { label: "allowed" }),
        link("test", "project", "tests", { label: "after each edit" }),
        link("change", "edit", "project", {
          highlight: true,
          label: "changes",
        }),
        link("result", "edit", "harness", { label: "result" }),
        link("send", "harness", "mail", { highlight: true, label: "runs" }),
        packet("out", "send", { label: "sent", tone: "red" }),
        flow(
          hop("ask"),
          hop("call"),
          hop("reply", "request"),
          hop("request"),
          hop("pass"),
          hop("change"),
          hop("test"),
          hop("result"),
          hop("call", "again"),
          hop("reply", "request"),
          hop("send")
        )
      ),
    },
    {
      body: [
        {
          at: "saved",
          text: "Many harnesses keep checkpoints. Before the agent edits a file, the harness saves a copy. In some, each request that you type marks a point to which you can return. You rewind, and the twenty files are as they were.",
        },
        "In several harnesses, a checkpoint covers only the edit tool of the agent. A command can also delete files, and then the files often skip the bin. So before you give an agent a folder, activate version history or make a backup.",
        {
          at: "mail",
          text: "And nothing that left the computer returns: a sent mail, a changed row in a database, a version that went live.",
        },
      ],
      lever: {
        goal: {
          found:
            "A checkpoint covers what the edit tool of the harness changed. In several harnesses, a file that only a command changed has no saved copy.",
          reading: "a checkpoint returns it",
        },
        kind: "choice",
        options: [
          {
            label: "The mail tool",
            reading: "nothing returns it",
            scene: {
              put: [
                link("send", "harness", "mail", {
                  highlight: true,
                  label: "runs",
                }),
                link("back", "saved", "project", {
                  dashed: true,
                  label: "rewind",
                }),
                packet("copies", "send", { label: "sent", tone: "red" }),
                flow(
                  hop("ask"),
                  hop("call"),
                  hop("reply", "request"),
                  hop("send")
                ),
              ],
            },
            spot: ["mail"],
          },
          {
            label: "A command",
            reading: "often no saved copy",
            scene: {
              put: [
                tool("shell", {
                  at: [1, 3],
                  block: "terminal",
                  highlight: true,
                  label: "Commands",
                  note: "no copy",
                  tone: "amber",
                }),
                link("command", "shell", "project", {
                  highlight: true,
                  label: "changes",
                }),
                link("back", "saved", "project", {
                  dashed: true,
                  label: "rewind",
                }),
                packet("copies", "command", {
                  label: "changed files",
                  tone: "amber",
                }),
                flow(
                  hop("ask"),
                  hop("call"),
                  hop("reply", "request"),
                  hop("command")
                ),
              ],
            },
          },
          {
            label: "The edit tool",
            reading: "a checkpoint returns it",
            scene: {
              put: [
                link("change", "edit", "project", {
                  highlight: true,
                  label: "changes",
                }),
                flow(
                  hop("ask"),
                  hop("call"),
                  hop("reply", "request"),
                  hop("request"),
                  hop("pass"),
                  hop("change"),
                  hop("result"),
                  hop("call", "again"),
                  hop("reply", "answer"),
                  hop("ask", "rewind"),
                  hop("back")
                ),
              ],
            },
            spot: ["edit", "saved"],
          },
        ],
        outcome: "The change",
        prompt: "The change came from",
        task: "Pick each tool. Find the tool whose changes you can rewind in every harness with checkpoints.",
      },
      predict: {
        answer:
          "The twenty files only. The saved copies return the files as they were.",
        options: [
          "The twenty files, and the mail as a draft",
          "The twenty files, and not the mail",
          "The last file only: each edit replaces the copy",
        ],
        question:
          "The agent rewrote twenty files and sent a mail to every customer. Many harnesses save a copy of a file before the agent edits it, and you can return to the copies. What can you restore?",
        right: 1,
        wrong: [
          {
            at: 0,
            why: "The mail left the computer. No copy of a file can return it.",
          },
          {
            at: 2,
            why: "The harness saves a copy before each edit, for each file. The earlier copies stay.",
          },
        ],
      },
      callout: "You can rewind files. You cannot rewind the world.",
      chapter: "solution",
      id: "checkpoints",
      label: "Checkpoints: rewind what the agent changed",
      scene: scene(
        human("you", { at: [0, 1], note: "rewind" }),
        harness("harness", {
          note: "keeps copies",
          at: [1, 1],
          label: "Harness",
        }),
        model("model", { at: [2, 1] }),
        guardrail("hook", { at: [1, 2], label: "Hook" }),
        check("tests", { at: [3, 1], label: "Test hook" }),
        tool("edit", { at: [2, 2], block: "filebox", label: "Edit files" }),
        repository("project", {
          at: [3, 2],
          block: "filebox",
          label: "Project files",
          note: "as before",
          tone: "green",
        }),
        repository("saved", {
          at: [3, 3],
          highlight: true,
          label: "Saved copies",
          tone: "green",
        }),
        tool("mail", {
          at: [2, 0],
          block: "envelope",
          highlight: true,
          label: "Mail",
          note: "still sent",
          tone: "red",
        }),
        link("ask", "you", "harness", { label: "ask" }),
        link("call", "harness", "model", { label: "call" }),
        link("reply", "model", "harness", { label: "reply" }),
        link("request", "harness", "hook", { label: "request" }),
        link("pass", "hook", "edit", { dashed: true, label: "if allowed" }),
        link("test", "project", "tests", { label: "after each edit" }),
        link("change", "edit", "project", { label: "changes" }),
        link("result", "edit", "harness", { label: "result" }),
        link("back", "saved", "project", { highlight: true, label: "rewind" }),
        link("send", "harness", "mail", { dashed: true, label: "runs" }),
        packet("copies", "back", { label: "old files", tone: "green" }),
        flow(hop("ask", "rewind"), hop("back"))
      ),
    },
    {
      body: [
        {
          at: "mail",
          text: "Files are not the only state. A sent mail, a new ticket in the help desk and a changed setting are changes in the world. No copy of a file returns them.",
        },
        {
          at: "you",
          text: "Each kind of change needs its own way back. For a sent mail, the way back is a new action: a second mail that corrects the first. Plan that action before the agent sends anything. Before a setting changes, save the old value.",
        },
        "Watch the retries too. The help desk does not answer in time, so the agent tries again, and now there are two tickets. No answer does not mean that the action failed. Check first, then try again.",
      ],
      callout:
        "A checkpoint rewinds files. For an action in the world, plan the correction before the action, and check before a retry.",
      chapter: "insight",
      id: "the-world-has-no-checkpoint",
      label: "The world has no checkpoint",
      predict: {
        answer:
          "Two tickets. The help desk made the first ticket, and its answer came late.",
        options: ["One ticket", "Two tickets", "No ticket"],
        question:
          "The agent asks the help desk to make a ticket. No answer arrives in time, so the agent asks again. What can the customer find later?",
        right: 1,
        wrong: [
          {
            at: 0,
            why: "The first request did not fail. Its answer came late, so the second request made a second ticket.",
          },
          {
            at: 2,
            why: "No answer in time does not mean that the action failed. The help desk made a ticket each time.",
          },
        ],
      },
      scene: scene(
        human("you", { at: [0, 1], note: "correct it" }),
        harness("harness", { at: [1, 1], label: "Harness" }),
        model("model", { at: [2, 1], note: "try again?" }),
        guardrail("hook", { at: [1, 2], label: "Hook" }),
        check("tests", { at: [3, 1], label: "Test hook" }),
        tool("edit", { at: [2, 2], block: "filebox", label: "Edit files" }),
        repository("project", {
          at: [3, 2],
          block: "filebox",
          label: "Project files",
          note: "as before",
          tone: "green",
        }),
        repository("saved", { at: [3, 3], label: "Saved copies" }),
        tool("mail", {
          at: [2, 0],
          block: "envelope",
          highlight: true,
          label: "Mail",
          note: "no rewind",
          tone: "red",
        }),
        link("ask", "you", "harness", { label: "ask" }),
        link("call", "harness", "model", { label: "call" }),
        link("reply", "model", "harness", { label: "reply" }),
        link("request", "harness", "hook", { label: "request" }),
        link("pass", "hook", "edit", { dashed: true, label: "if allowed" }),
        link("test", "project", "tests", { label: "after each edit" }),
        link("change", "edit", "project", { label: "changes" }),
        link("result", "edit", "harness", { label: "result" }),
        link("back", "saved", "project", { dashed: true, label: "rewind" }),
        link("send", "harness", "mail", { highlight: true, label: "runs" }),
        packet("fix", "send", { label: "correction", tone: "amber" }),
        flow(hop("ask"), hop("call"), hop("reply", "request"), hop("send"))
      ),
    },
    {
      body: [
        {
          at: "plan",
          text: "It is better to catch the wrong idea before the first change. Many harnesses have a plan mode. There, the harness lets the agent read and explore, and blocks its edits. The agent writes a plan: what it will change and why.",
        },
        {
          at: "you",
          text: "You read one page. It says: discount for all customers. You return it with one sentence. The agent changed nothing and sent nothing.",
        },
        `People reject a plan more often than a prompt. One maker counted that its users reject ${fact("m04.plans-rejected")} plans. Of single permission prompts, they reject ${fact("m04.prompts-rejected")}.`,
      ],
      callout:
        "The cheapest moment to stop a wrong turn is before the first change.",
      predict: {
        answer:
          "A plan. The agent reads and explores, and the harness blocks its edits. You read what the agent wants to change before it changes a file.",
        options: [
          "A plan of the changes, for you to read",
          "A test for each file, for the hook to run",
          "A copy of each file, for you to rewind",
          "A summary of the task, in its own words",
        ],
        partly: [
          {
            at: 3,
            why: "A summary can show the wrong idea, and you read it quickly. But it does not show what the agent wants to change. A plan shows the idea and the changes.",
          },
        ],
        question:
          "You want to catch a wrong idea before the first change. What can the harness make the agent give you first?",
        right: 0,
        wrong: [
          {
            at: 1,
            why: "A test runs after a change. And tests can pass when the idea behind the work is wrong.",
          },
          {
            at: 2,
            why: "A copy lets you return after the wrong change. It does not show you the idea before the change.",
          },
        ],
      },
      chapter: "technique",
      id: "plan-mode",
      label: "Plan mode: propose, then act",
      scene: scene(
        human("you", { at: [0, 1], highlight: true, note: "not this" }),
        harness("harness", { at: [1, 1], label: "Harness" }),
        model("model", { at: [2, 1], note: "reads only" }),
        instructions("plan", {
          at: [1, 0],
          block: "checklist",
          highlight: true,
          label: "Plan",
          tone: "green",
        }),
        guardrail("hook", { at: [1, 2], label: "Hook" }),
        check("tests", { at: [3, 1], label: "Test hook" }),
        tool("edit", {
          at: [2, 2],
          block: "filebox",
          label: "Edit files",
          note: "blocked",
        }),
        repository("project", {
          at: [3, 2],
          block: "filebox",
          label: "Project files",
        }),
        repository("saved", { at: [3, 3], label: "Saved copies" }),
        tool("mail", { at: [2, 0], block: "envelope", label: "Mail" }),
        link("ask", "you", "harness", { label: "ask" }),
        link("call", "harness", "model", { label: "call" }),
        link("reply", "model", "harness", { label: "reply" }),
        link("propose", "model", "plan", { highlight: true, label: "writes" }),
        link("review", "plan", "you", { highlight: true, label: "you read" }),
        guardrail("approval", {
          at: [2, 3],
          highlight: true,
          label: "Plan approval",
        }),
        link("request", "harness", "hook", { label: "request" }),
        link("hold", "hook", "approval", { label: "if allowed" }),
        link("unblock", "approval", "edit", {
          dashed: true,
          label: "after you approve",
        }),
        link("test", "project", "tests", { label: "after each edit" }),
        link("change", "edit", "project", { dashed: true, label: "changes" }),
        packet("page", "review", { label: "the plan" }),
        flow(hop("ask"), hop("call"), hop("propose"), hop("review"))
      ),
    },
    {
      body: [
        {
          at: "hook",
          text: "Each of the three has a price. A hook is a program with your rights. A slow hook slows all the work, and a wrong hook blocks honest work. A hook after a tool cannot undo what the tool did.",
        },
        {
          at: "saved",
          text: `Checkpoints tempt you to let the agent try anything. Frequently they hold only for the edit tool. In ${fact("m04.files-deleted")}, a user reported that a desktop agent deleted folders with a command. Only a backup on a second computer returned the files.`,
        },
        {
          at: "plan",
          text: "A plan costs a round of reading, so skip it for a small fix. And an approved plan is a promise. It is not proof that the agent did the work as planned.",
        },
      ],
      callout:
        "Hooks enforce what you foresaw. Checkpoints undo file changes. A plan catches a wrong idea early. None of them shows that the result is right.",
      lever: {
        goal: {
          found:
            "Each part catches one kind of problem. An approved plan and passed tests do not show that the result is correct. A person or a judge must still read the work itself.",
          reading: "none of the three sees it",
        },
        kind: "choice",
        options: [
          {
            label: "A skipped house rule",
            reading: "a hook enforces it",
            scene: {
              put: [
                guardrail("hook", {
                  at: [1, 2],
                  label: "Hook",
                  note: "enforces it",
                  tone: "green",
                }),
                packet("work", "request", {
                  label: "house rule",
                  tone: "green",
                }),
                flow(
                  hop("ask"),
                  hop("call"),
                  hop("reply", "request"),
                  hop("request")
                ),
              ],
            },
            spot: ["hook"],
          },
          {
            label: "Twenty wrong files",
            reading: "a checkpoint returns them",
            scene: {
              put: [
                repository("saved", {
                  at: [3, 3],
                  label: "Saved copies",
                  note: "rewinds them",
                  tone: "green",
                }),
                link("back", "saved", "project", {
                  highlight: true,
                  label: "rewind",
                }),
                packet("work", "back", { label: "old files", tone: "green" }),
                flow(hop("ask", "rewind"), hop("back")),
              ],
            },
            spot: ["saved"],
          },
          {
            label: "A wrong idea of the task",
            reading: "a plan shows it early",
            scene: {
              put: [
                instructions("plan", {
                  at: [1, 0],
                  block: "checklist",
                  label: "Plan",
                  note: "shows it",
                  tone: "green",
                }),
                link("review", "plan", "you", {
                  highlight: true,
                  label: "you read",
                }),
                packet("work", "review", {
                  label: "wrong idea",
                  tone: "green",
                }),
                flow(hop("ask"), hop("call"), hop("propose"), hop("review")),
              ],
            },
            spot: ["plan"],
          },
          {
            label: "A wrong result",
            reading: "none of the three sees it",
            scene: {
              put: [
                repository("project", {
                  at: [3, 2],
                  block: "filebox",
                  highlight: true,
                  label: "Project files",
                  note: "nobody checks",
                  tone: "red",
                }),
                packet("work", "change", {
                  label: "wrong result",
                  tone: "red",
                }),
              ],
            },
            spot: ["project"],
          },
        ],
        outcome: "Who catches it",
        prompt: "The problem is",
        task: "Pick each problem. Find the problem that stays open with all three parts in use.",
      },
      chapter: "trade-off",
      id: "what-each-one-costs",
      label: "What each one costs",
      scene: scene(
        human("you", { at: [0, 1], note: "is it right?" }),
        harness("harness", { at: [1, 1], label: "Harness" }),
        model("model", { at: [2, 1], note: "done" }),
        instructions("plan", {
          at: [1, 0],
          block: "checklist",
          label: "Plan",
          note: "approved",
        }),
        guardrail("hook", { at: [1, 2], label: "Hook", note: "every step" }),
        check("tests", { at: [3, 1], label: "Test hook" }),
        tool("edit", { at: [2, 2], block: "filebox", label: "Edit files" }),
        repository("project", {
          at: [3, 2],
          block: "filebox",
          highlight: true,
          label: "Project files",
          note: "unchecked",
          tone: "amber",
        }),
        repository("saved", { at: [3, 3], label: "Saved copies" }),
        tool("mail", { at: [2, 0], block: "envelope", label: "Mail" }),
        link("ask", "you", "harness", { label: "ask" }),
        link("call", "harness", "model", { label: "call" }),
        link("reply", "model", "harness", { label: "reply" }),
        link("propose", "model", "plan", { label: "writes" }),
        link("review", "plan", "you", { label: "you read" }),
        link("request", "harness", "hook", { label: "request" }),
        link("pass", "hook", "edit", { label: "allowed" }),
        link("test", "project", "tests", { label: "after each edit" }),
        link("change", "edit", "project", {
          highlight: true,
          label: "changes",
        }),
        link("result", "edit", "harness", { label: "result" }),
        packet("work", "change", { label: "as planned?" }),
        flow(
          hop("ask"),
          hop("call"),
          hop("propose"),
          hop("review"),
          hop("ask", "approve"),
          hop("call", "approved"),
          hop("reply", "request"),
          hop("request"),
          hop("pass"),
          hop("change"),
          hop("test"),
          hop("result"),
          hop("call", "again"),
          hop("reply", "done")
        )
      ),
    },
    {
      body: [
        "A hook is code that the harness runs at a fixed moment. Before a tool, it is a guardrail. After an edit, it is a check. Put a rule in a hook when a break is costly and code can test it.",
        "A checkpoint lets you rewind the files that the edit tool changed. For the rest, keep version history or a backup before the agent starts. Nothing returns what left the computer.",
        "Plan mode makes the agent propose before it acts. A plan is short, so you can read it with care. There you catch a wrong idea.",
      ],
      callout:
        "Next: which harness parts are guesses about the model, and how a guess goes stale.",
      chapter: "recap",
      id: "recap",
      label: "What to keep",
      scene: scene(
        human("you", { at: [0, 1] }),
        harness("harness", { at: [1, 1], label: "Harness" }),
        model("model", { at: [2, 1] }),
        instructions("plan", { at: [1, 0], block: "checklist", label: "Plan" }),
        guardrail("hook", { at: [1, 2], label: "Hook" }),
        check("tests", { at: [3, 1], label: "Test hook" }),
        tool("edit", { at: [2, 2], block: "filebox", label: "Edit files" }),
        repository("project", {
          at: [3, 2],
          block: "filebox",
          label: "Project files",
        }),
        repository("saved", { at: [3, 3], label: "Saved copies" }),
        tool("mail", { at: [2, 0], block: "envelope", label: "Mail" }),
        link("ask", "you", "harness", { label: "ask" }),
        link("call", "harness", "model", { label: "call" }),
        link("reply", "model", "harness", { label: "reply" }),
        link("propose", "model", "plan", { label: "writes" }),
        link("review", "plan", "you", { label: "you read" }),
        link("request", "harness", "hook", { label: "request" }),
        link("pass", "hook", "edit", { dashed: true, label: "if allowed" }),
        link("test", "project", "tests", { label: "after each edit" }),
        link("change", "edit", "project", { label: "changes" }),
        link("result", "edit", "harness", { label: "result" }),
        link("back", "saved", "project", { dashed: true, label: "rewind" }),
        flow(
          hop("ask"),
          hop("call"),
          hop("propose"),
          hop("review"),
          hop("ask", "approve"),
          hop("call", "approved"),
          hop("reply", "request"),
          hop("request"),
          hop("pass"),
          hop("change"),
          hop("test"),
          hop("result"),
          hop("call", "again"),
          hop("reply", "answer")
        )
      ),
    },
  ],
  subtitle:
    "Three harness parts: code that always runs, a way back, and a proposal before the work",
  title: "Hooks, checkpoints and plan mode",
  volatility: "fast",
});
