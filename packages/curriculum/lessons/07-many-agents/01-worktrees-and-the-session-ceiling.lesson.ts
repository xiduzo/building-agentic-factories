import { scene } from "@factories/scene/build";
import {
  agent,
  human,
  link,
  packet,
  queue,
  repository,
} from "@factories/scene/kit";
import { defineLesson } from "../../src/define-lesson.ts";
import { fact } from "../../src/facts.ts";

export default defineLesson({
  difficulty: "intermediate",
  id: "worktrees-and-the-session-ceiling",
  minutes: 9,
  module: "07-many-agents",
  recall: [
    {
      answer:
        "A folder holds one copy of each file, and nothing makes the agents take turns. So one save replaces the other. A separate working copy for each agent prevents that.",
      options: [
        "Each agent waits for the other to finish",
        "Each save can replace the work of the other",
        "The folder keeps two versions of each file",
      ],
      question:
        "Two agents work at the same time in one folder. Each agent is careful with its own task. What goes wrong when both change one file?",
      right: 1,
      wrong: [
        {
          at: 0,
          why: "Nothing in a folder makes an agent wait. Each agent saves when it is ready.",
        },
        {
          at: 2,
          why: "A folder holds one copy of each file. The later save replaces the earlier one.",
        },
      ],
    },
    {
      answer:
        "Your attention. Each agent brings questions and results that someone must read. Agents are fast, and attention does not multiply.",
      options: [
        "The attention of the person who reads",
        "The clashes when the copies join",
        "The speed of the model behind each agent",
      ],
      partly: [
        {
          at: 1,
          why: "More agents do bring more clashes. But you can divide the work so that the changes do not cross. You cannot divide your attention.",
        },
      ],
      question:
        "You can start as many agents as you want, each in its own working copy. What limits how many are useful?",
      right: 0,
      wrong: [
        {
          at: 2,
          why: "A faster model gives results sooner. Then more results wait for the one person who must read them.",
        },
      ],
    },
  ],
  reviewedAt: "2026-12-04",
  steps: [
    {
      body: [
        "Your web shop needs six changes: a new checkout page, a gift option, a faster search and more. One agent does them one at a time. Each change takes most of an hour.",
        "The agent edits the files in your project folder. As in the lesson where the agent asks a person, it stops at times with a question for you. Most of the day you wait.",
      ],
      callout:
        "One agent works on one thing at a time. The other changes on the list wait.",
      chapter: "setup",
      id: "one-agent-six-changes",
      label: "One agent, six changes",
      scene: scene(
        human("you", { at: [0, 1], note: "waits" }),
        queue("inbox", { at: [1, 1], label: "Waiting for you", level: 0.05 }),
        agent("first", { at: [2, 1], label: "Agent" }),
        repository("repo", {
          at: [4, 1],
          block: "filebox",
          label: "Project folder",
        }),
        link("q-1", "first", "inbox", { dashed: true, label: "asks" }),
        link("read", "inbox", "you", { label: "to you" }),
        link("edit-1", "first", "repo", { label: "edits" })
      ),
    },
    {
      body: [
        "You start two more agents on the same folder. Each agent takes a different change from the list.",
        {
          at: "repo",
          text: "Two of the changes touch the same file, the checkout page. The first agent saves its version. A moment later the second agent saves its own version, and the work of the first agent is gone.",
        },
        "Each agent also tests its work. The test runs on files that the other agents changed in part. Thus the agent tries to correct errors that are not its own.",
      ],
      callout:
        "Agents that share one folder overwrite the work of each other. They also fail on work that another agent did not finish.",
      chapter: "problem",
      id: "three-agents-one-folder",
      label: "Three agents, one folder",
      predict: {
        answer:
          "One edit can replace the other, or the two edits mix into a broken file. The folder keeps one copy of each file. It joins nothing, and nothing makes the agents take turns.",
        options: [
          "The folder joins the two versions",
          "One edit is lost, or the file breaks",
          "The second agent waits for the first",
        ],
        question:
          "You start two more agents on the same project folder. Two of the agents change the same file. What happens to that file?",
        right: 1,
        wrong: [
          {
            at: 0,
            why: "A folder joins nothing. It holds one copy of each file, and a save replaces that copy.",
          },
          {
            at: 2,
            why: "Nothing tells an agent that another agent works on the file. So no agent waits.",
          },
        ],
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        queue("inbox", { at: [1, 1], label: "Waiting for you", level: 0.3 }),
        agent("first", { at: [2, 1], highlight: true, label: "Agent" }),
        agent("second", { at: [2, 0], highlight: true, label: "Agent" }),
        agent("third", { at: [1, 2], label: "Agent" }),
        repository("repo", {
          at: [4, 1],
          block: "filebox",
          highlight: true,
          label: "Project folder",
          note: "overwritten",
          tone: "red",
        }),
        link("q-1", "first", "inbox", { dashed: true, label: "asks" }),
        link("q-2", "second", "inbox", { dashed: true }),
        link("q-3", "third", "inbox", { dashed: true }),
        link("read", "inbox", "you", { label: "to you" }),
        link("edit-1", "first", "repo", { highlight: true, label: "edits" }),
        link("edit-2", "second", "repo", { highlight: true, label: "edits" }),
        link("edit-3", "third", "repo", { label: "edits" }),
        packet("save-1", "edit-1", { at: 0.8, label: "saved", tone: "red" }),
        packet("save-2", "edit-2", { at: 0.5, label: "same file", tone: "red" })
      ),
    },
    {
      body: [
        {
          at: "repo",
          text: "A repository holds your project: one store for all its files, with a record of each change to them.",
        },
        {
          at: "copy-1",
          text: "A worktree is one more working folder of the same repository. It has its own copy of the files and its own branch: a separate line of changes that can join the main line later. All worktrees share one history.",
        },
        "Give each agent its own worktree. An agent reads and writes only there. The idea is the same as a copy of a document for each writer.",
      ],
      callout:
        "A worktree is a separate working copy on its own branch. It belongs to the same repository.",
      chapter: "technique",
      id: "a-copy-for-each-agent",
      label: "A working copy for each agent",
      predict: {
        answer:
          "Its own copy of the files. Each agent writes in a separate folder, so no save can replace the work of another agent.",
        options: [
          "A turn to write, one agent at a time",
          "Its own copy of all the files",
          "A list of files it must not touch",
        ],
        question:
          "Two agents overwrite the work of each other in one folder. You want all agents to work at the same time, on any file. What can you give each agent?",
        partly: [
          {
            at: 0,
            why: "A turn does prevent the overwrite. But then one agent writes and the others wait, and you want all agents to work at the same time.",
          },
        ],
        right: 1,
        wrong: [
          {
            at: 2,
            why: "A list keeps the agents apart. But here two changes need the same file, so one agent cannot do its work.",
          },
        ],
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        queue("inbox", { at: [1, 1], label: "Waiting for you", level: 0.3 }),
        agent("first", { at: [2, 1], label: "Agent" }),
        agent("second", { at: [2, 0], label: "Agent" }),
        agent("third", { at: [1, 2], label: "Agent" }),
        repository("copy-1", {
          at: [3, 1],
          block: "filebox",
          highlight: true,
          label: "Worktree",
          tone: "green",
        }),
        repository("copy-2", {
          at: [4, 0],
          block: "filebox",
          highlight: true,
          label: "Worktree",
          tone: "green",
        }),
        repository("copy-3", {
          at: [3, 2],
          block: "filebox",
          highlight: true,
          label: "Worktree",
          tone: "green",
        }),
        repository("repo", {
          at: [4, 1],
          label: "Repository",
          note: "shared history",
        }),
        link("q-1", "first", "inbox", { dashed: true, label: "asks" }),
        link("q-2", "second", "inbox", { dashed: true }),
        link("q-3", "third", "inbox", { dashed: true }),
        link("read", "inbox", "you", { label: "to you" }),
        link("own-1", "first", "copy-1", { label: "writes" }),
        link("own-2", "second", "copy-2", { label: "writes" }),
        link("own-3", "third", "copy-3", { label: "writes" }),
        link("m-1", "copy-1", "repo", { dashed: true, label: "branch" }),
        link("m-2", "copy-2", "repo", { dashed: true, label: "branch" }),
        link("m-3", "copy-3", "repo", { dashed: true, label: "branch" })
      ),
    },
    {
      body: [
        {
          at: "copy-1",
          text: "The same three changes run again. Two agents edit the checkout page, each in its own worktree. No agent sees the half-done work of another agent. Thus each agent can trust the tests that it runs.",
        },
        "All three agents finish. Three branches now hold three finished changes.",
      ],
      callout:
        "With separate worktrees, an agent cannot damage the work of another agent while both work.",
      chapter: "solution",
      id: "nothing-is-overwritten",
      label: "Nothing is overwritten",
      scene: scene(
        human("you", { at: [0, 1] }),
        queue("inbox", { at: [1, 1], label: "Waiting for you", level: 0.3 }),
        agent("first", { at: [2, 1], label: "Agent" }),
        agent("second", { at: [2, 0], label: "Agent" }),
        agent("third", { at: [1, 2], label: "Agent" }),
        repository("copy-1", {
          at: [3, 1],
          block: "filebox",
          label: "Worktree",
          note: "done",
          tone: "green",
        }),
        repository("copy-2", {
          at: [4, 0],
          block: "filebox",
          label: "Worktree",
          note: "done",
          tone: "green",
        }),
        repository("copy-3", {
          at: [3, 2],
          block: "filebox",
          label: "Worktree",
          note: "done",
          tone: "green",
        }),
        repository("repo", { at: [4, 1], label: "Repository" }),
        link("q-1", "first", "inbox", { dashed: true, label: "asks" }),
        link("q-2", "second", "inbox", { dashed: true }),
        link("q-3", "third", "inbox", { dashed: true }),
        link("read", "inbox", "you", { label: "to you" }),
        link("own-1", "first", "copy-1", { highlight: true, label: "writes" }),
        link("own-2", "second", "copy-2", { highlight: true, label: "writes" }),
        link("own-3", "third", "copy-3", { label: "writes" }),
        link("m-1", "copy-1", "repo", { dashed: true, label: "branch" }),
        link("m-2", "copy-2", "repo", { dashed: true, label: "branch" }),
        link("m-3", "copy-3", "repo", { dashed: true, label: "branch" }),
        packet("page-1", "own-1", { label: "checkout", tone: "green" }),
        packet("page-2", "own-2", { label: "checkout", tone: "green" })
      ),
    },
    {
      body: [
        "The changes must still become one version. To merge is to join a branch to the main line that all agents share.",
        {
          at: "repo",
          text: "Two branches changed the same lines of the checkout page. The repository cannot choose between them. This is a merge conflict. Someone must read both versions and decide.",
        },
        {
          at: "copy-3",
          text: "A new worktree holds only the stored files. Your project also installs and prepares things on your machine. You must do that again in each worktree before an agent can run the shop there.",
        },
      ],
      callout:
        "A worktree moves the clash from the time an agent writes to the time the branches merge. It does not remove the clash.",
      chapter: "trade-off",
      id: "the-conflict-returns",
      label: "The conflict returns at the merge",
      lever: {
        goal: {
          found:
            "These two branches changed different files, so no lines clash. The repository merges them, and nobody must decide.",
          reading: "a clean merge",
        },
        kind: "choice",
        options: [
          {
            label: "Both checkout branches",
            reading: "a conflict",
            scene: {
              put: [
                link("m-3", "copy-3", "repo", { dashed: true, label: "merge" }),
              ],
            },
            spot: ["copy-1", "copy-2"],
          },
          {
            label: "Checkout and the third",
            reading: "a clean merge",
            scene: {
              put: [
                repository("repo", {
                  at: [4, 1],
                  highlight: true,
                  label: "Repository",
                  note: "clean merge",
                  tone: "green",
                }),
                link("m-2", "copy-2", "repo", { dashed: true, label: "merge" }),
                link("m-3", "copy-3", "repo", {
                  highlight: true,
                  label: "merge",
                }),
                packet("lines-1", "m-1", {
                  at: 0.7,
                  label: "own lines",
                  tone: "green",
                }),
                packet("lines-3", "m-3", {
                  at: 0.7,
                  label: "other files",
                  tone: "green",
                }),
              ],
              take: ["lines-2"],
            },
            spot: ["copy-1", "copy-3"],
          },
          {
            label: "All three branches",
            reading: "a conflict",
            scene: {
              put: [
                link("m-3", "copy-3", "repo", {
                  highlight: true,
                  label: "merge",
                }),
                packet("lines-3", "m-3", {
                  at: 0.7,
                  label: "other files",
                  tone: "green",
                }),
              ],
            },
            spot: ["copy-1", "copy-2", "copy-3"],
          },
        ],
        outcome: "The merge gives",
        prompt: "Merge these branches",
        task: "Pick each group of branches. Find the group that the repository can merge without your help.",
      },
      predict: {
        answer:
          "Someone must decide. The repository joins changes to different lines, but it cannot choose between two changes to the same lines. The clash did not disappear. It moved.",
        options: [
          "The later change replaces the earlier one",
          "The repository joins the two versions",
          "Someone must read the versions and decide",
        ],
        question:
          "Two agents changed the same lines of the checkout page, each in its own worktree. Now the changes must join in one version. What happens?",
        right: 2,
        wrong: [
          {
            at: 0,
            why: "That is what a shared folder does. A repository does not drop a change in silence. It stops and reports the clash.",
          },
          {
            at: 1,
            why: "The repository joins changes to different lines. It cannot join two different versions of the same lines.",
          },
        ],
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        queue("inbox", { at: [1, 1], label: "Waiting for you", level: 0.6 }),
        agent("first", { at: [2, 1], label: "Agent" }),
        agent("second", { at: [2, 0], label: "Agent" }),
        agent("third", { at: [1, 2], label: "Agent" }),
        repository("copy-1", {
          at: [3, 1],
          block: "filebox",
          label: "Worktree",
          tone: "green",
        }),
        repository("copy-2", {
          at: [4, 0],
          block: "filebox",
          label: "Worktree",
          tone: "green",
        }),
        repository("copy-3", {
          at: [3, 2],
          block: "filebox",
          label: "Worktree",
          tone: "green",
        }),
        repository("repo", {
          at: [4, 1],
          highlight: true,
          label: "Repository",
          note: "conflict",
          tone: "red",
        }),
        link("q-1", "first", "inbox", { dashed: true, label: "asks" }),
        link("q-2", "second", "inbox", { dashed: true }),
        link("q-3", "third", "inbox", { dashed: true }),
        link("read", "inbox", "you", { label: "to you" }),
        link("own-1", "first", "copy-1", { label: "writes" }),
        link("own-2", "second", "copy-2", { label: "writes" }),
        link("own-3", "third", "copy-3", { label: "writes" }),
        link("m-1", "copy-1", "repo", { highlight: true, label: "merge" }),
        link("m-2", "copy-2", "repo", { highlight: true, label: "merge" }),
        link("m-3", "copy-3", "repo", { label: "merge" }),
        packet("lines-1", "m-1", { at: 0.7, label: "same lines", tone: "red" }),
        packet("lines-2", "m-2", { at: 0.7, label: "same lines", tone: "red" })
      ),
    },
    {
      body: [
        "The same clash occurs outside software. A shop keeps its prices in one workbook. One agent updates the prices for new supplier costs. A second agent sets the prices for a spring sale. Each agent works in its own copy.",
        {
          at: "repo",
          text: "You own the price list, so you join the copies into the master workbook. You compare each copy with the old master. Most prices have one change. The price of the tea set has two: one agent raised it, and one lowered it.",
        },
        {
          at: "you",
          text: "A tool cannot know which change matters more. You know that the sale matters more this month, so you set the price. A repository makes the same comparison for code, and it also stops where two copies changed the same thing.",
        },
      ],
      callout:
        "A copy for each agent protects the work while the agents write. Where two copies changed the same thing, the join still needs a decision.",
      chapter: "insight",
      id: "the-same-clash-in-a-workbook",
      label: "The same clash in a price workbook",
      lever: {
        goal: {
          found:
            "Each agent now owns its own products, so no price has two changes. The agents work at the same time, and you decide nothing at the join.",
          reading: "a clean join: no price has two changes",
        },
        kind: "choice",
        options: [
          {
            label: "By reason for the change",
            reading: "a clash: one price has two changes",
            scene: {
              put: [
                link("m-1", "copy-1", "repo", {
                  highlight: true,
                  label: "joins",
                }),
                link("m-2", "copy-2", "repo", {
                  highlight: true,
                  label: "joins",
                }),
              ],
            },
            spot: ["copy-1", "copy-2"],
          },
          {
            label: "By product group",
            reading: "a clean join: no price has two changes",
            scene: {
              put: [
                agent("first", {
                  at: [2, 1],
                  label: "Agent",
                  note: "tea sets",
                }),
                agent("second", {
                  at: [2, 0],
                  label: "Agent",
                  note: "kitchen tools",
                }),
                repository("repo", {
                  at: [4, 1],
                  block: "ledger",
                  highlight: true,
                  label: "Master workbook",
                  note: "clean join",
                  tone: "green",
                }),
                packet("lines-1", "m-1", {
                  at: 0.7,
                  label: "own products",
                  tone: "green",
                }),
                packet("lines-2", "m-2", {
                  at: 0.7,
                  label: "own products",
                  tone: "green",
                }),
              ],
            },
            spot: ["repo"],
          },
          {
            label: "By turn, one at a time",
            reading: "no clash, but one agent waits",
            scene: {
              put: [
                agent("second", {
                  at: [2, 0],
                  highlight: true,
                  label: "Agent",
                  note: "waits",
                  tone: "amber",
                }),
                repository("repo", {
                  at: [4, 1],
                  block: "ledger",
                  label: "Master workbook",
                  note: "one copy at a time",
                }),
              ],
              take: ["copy-2", "own-2", "m-2", "lines-1", "lines-2"],
            },
            spot: ["second"],
          },
        ],
        outcome: "The join gives",
        prompt: "Divide the work",
        task: "Pick each way to divide the work. Find the way that lets the agents work at the same time and leaves you nothing to decide.",
      },
      predict: {
        answer:
          "Compare each copy with the old master. That shows which agent changed which price, and where the two changed the same one. The two copies alone show a difference, but not who made it.",
        options: [
          "Compare the two copies with each other",
          "Compare each copy with the old master",
          "Read the report that each agent wrote",
        ],
        partly: [
          {
            at: 0,
            why: "This shows each price where the copies differ. But it does not show which copy changed, or if the two changed. You need the old master for that.",
          },
        ],
        question:
          "Two agents each changed prices in a copy of one workbook. You must join the copies into the master workbook. How do you find the prices that need your decision?",
        right: 1,
        wrong: [
          {
            at: 2,
            why: "A report says what the agent wrote about its work, not each price that it changed. A comparison shows each change.",
          },
        ],
      },
      scene: scene(
        human("you", { at: [0, 1], highlight: true, note: "the owner" }),
        queue("inbox", { at: [1, 1], label: "Waiting for you", level: 0.6 }),
        agent("first", { at: [2, 1], label: "Agent", note: "supplier costs" }),
        agent("second", { at: [2, 0], label: "Agent", note: "spring sale" }),
        repository("copy-1", {
          at: [3, 1],
          block: "ledger",
          label: "Copy",
          tone: "green",
        }),
        repository("copy-2", {
          at: [4, 0],
          block: "ledger",
          label: "Copy",
          tone: "green",
        }),
        repository("repo", {
          at: [4, 1],
          block: "ledger",
          highlight: true,
          label: "Master workbook",
          note: "two prices",
          tone: "red",
        }),
        link("q-1", "first", "inbox", { dashed: true, label: "asks" }),
        link("q-2", "second", "inbox", { dashed: true }),
        link("read", "inbox", "you", { label: "to you" }),
        link("own-1", "first", "copy-1", { label: "writes" }),
        link("own-2", "second", "copy-2", { label: "writes" }),
        link("m-1", "copy-1", "repo", { label: "joins" }),
        link("m-2", "copy-2", "repo", { label: "joins" }),
        packet("lines-1", "m-1", { at: 0.7, label: "price up", tone: "red" }),
        packet("lines-2", "m-2", { at: 0.7, label: "price down", tone: "red" })
      ),
    },
    {
      body: [
        {
          at: "inbox",
          text: "Three sessions now run at the same time. A session is one live conversation with one agent. One session asks which payment types to allow. One is done and waits for you to read its change. One has a conflict that you must settle.",
        },
        {
          at: "you",
          text: `Each time you switch, you must recall what that agent did. One team that worked this way reports a limit. A person could follow ${fact("m07.session-ceiling")} sessions before the switches became a burden.`,
        },
        "That is the account of one team about its own work, not a measurement. Your number can be different.",
      ],
      callout:
        "Agents are fast. Your attention is the part that does not multiply.",
      chapter: "problem",
      id: "the-limit-is-you",
      label: "The limit is you",
      scene: scene(
        human("you", {
          at: [0, 1],
          highlight: true,
          note: "which one first?",
          tone: "red",
        }),
        queue("inbox", {
          at: [1, 1],
          highlight: true,
          label: "Waiting for you",
          level: 0.95,
          tone: "red",
        }),
        agent("first", { at: [2, 1], label: "Agent", note: "waits" }),
        agent("second", { at: [2, 0], label: "Agent", note: "waits" }),
        agent("third", { at: [1, 2], label: "Agent", note: "waits" }),
        repository("copy-1", {
          at: [3, 1],
          block: "filebox",
          label: "Worktree",
          tone: "green",
        }),
        repository("copy-2", {
          at: [4, 0],
          block: "filebox",
          label: "Worktree",
          tone: "green",
        }),
        repository("copy-3", {
          at: [3, 2],
          block: "filebox",
          label: "Worktree",
          tone: "green",
        }),
        repository("repo", { at: [4, 1], label: "Repository" }),
        link("q-1", "first", "inbox", { highlight: true, label: "asks" }),
        link("q-2", "second", "inbox", { highlight: true, label: "asks" }),
        link("q-3", "third", "inbox", { highlight: true, label: "asks" }),
        link("read", "inbox", "you", { highlight: true, label: "to you" }),
        link("own-1", "first", "copy-1", { label: "writes" }),
        link("own-2", "second", "copy-2", { label: "writes" }),
        link("own-3", "third", "copy-3", { label: "writes" }),
        link("m-1", "copy-1", "repo", { dashed: true, label: "merge" }),
        link("m-2", "copy-2", "repo", { dashed: true, label: "merge" }),
        link("m-3", "copy-3", "repo", { dashed: true, label: "merge" }),
        packet("ask-1", "q-1", { label: "a question", tone: "red" }),
        packet("ask-2", "q-2", { label: "read this", tone: "red" }),
        packet("ask-3", "q-3", { label: "a conflict", tone: "red" })
      ),
    },
    {
      body: [
        "A separate copy solves one problem: no agent overwrites another agent while the two work. That is true for a worktree and for a copy of a workbook. Two limits stay.",
        {
          at: "repo",
          text: "Changes to the same lines of code, or to the same price, meet at the join. Someone must decide there. So divide the work along lines that do not cross.",
        },
        {
          at: "you",
          text: "One person must follow all the work, and one editor reads only so fast. So start fewer sessions than you think you can follow.",
        },
      ],
      callout:
        "Before you add an agent, ask two things: will its files cross the files of another agent, and who will read its result?",
      chapter: "insight",
      id: "copies-separate-files-only",
      label: "Copies separate files, not decisions",
      lever: {
        goal: {
          found:
            "The files of the new agent cross no other files, and someone reads its result. Only then does its change merge and become useful.",
          reading: "a change with no conflict and a reader",
        },
        kind: "switches",
        otherwise: "a change with no conflict and a reader",
        outcome: "One more agent brings",
        prompt: "The agent you add",
        rules: [
          {
            off: [1],
            on: [0],
            reading: "a conflict at the merge, and a result that waits",
            scene: {
              put: [
                repository("repo", {
                  at: [4, 1],
                  highlight: true,
                  label: "Repository",
                  note: "conflict",
                  tone: "red",
                }),
                queue("inbox", {
                  at: [1, 1],
                  label: "Waiting for you",
                  level: 0.95,
                  note: "waits",
                  tone: "red",
                }),
              ],
            },
          },
          {
            on: [0, 1],
            reading: "a conflict at the merge",
            scene: {
              put: [
                repository("repo", {
                  at: [4, 1],
                  highlight: true,
                  label: "Repository",
                  note: "conflict",
                  tone: "red",
                }),
              ],
            },
          },
          {
            off: [0, 1],
            reading: "a result that waits for a reader",
            scene: {
              put: [
                queue("inbox", {
                  at: [1, 1],
                  label: "Waiting for you",
                  level: 0.95,
                  note: "waits",
                  tone: "red",
                }),
              ],
            },
          },
          {
            off: [0],
            on: [1],
            reading: "a change with no conflict and a reader",
            scene: {
              put: [
                repository("repo", {
                  at: [4, 1],
                  highlight: true,
                  label: "Repository",
                  note: "clean merge",
                  tone: "green",
                }),
                agent("third", { at: [1, 2], label: "Agent", note: "used" }),
              ],
            },
          },
        ],
        switches: [
          {
            label: "Files cross other files",
            on: true,
            scene: {
              put: [
                repository("copy-3", {
                  at: [3, 2],
                  block: "filebox",
                  label: "Worktree",
                  note: "same lines",
                  tone: "red",
                }),
                packet("clash", "m-3", { label: "same lines", tone: "red" }),
              ],
            },
          },
          {
            label: "Someone reads its result",
            on: false,
            scene: {
              put: [
                link("read", "inbox", "you", {
                  highlight: true,
                  label: "to you",
                }),
                packet("result", "q-3", { label: "result", tone: "green" }),
              ],
            },
          },
        ],
        task: "Set the two switches. Find the one case in which one more agent adds useful work and no new problem.",
      },
      scene: scene(
        human("you", { at: [0, 1], highlight: true }),
        queue("inbox", { at: [1, 1], label: "Waiting for you", level: 0.95 }),
        agent("first", { at: [2, 1], label: "Agent" }),
        agent("second", { at: [2, 0], label: "Agent" }),
        agent("third", { at: [1, 2], label: "Agent" }),
        repository("copy-1", {
          at: [3, 1],
          block: "filebox",
          label: "Worktree",
          tone: "green",
        }),
        repository("copy-2", {
          at: [4, 0],
          block: "filebox",
          label: "Worktree",
          tone: "green",
        }),
        repository("copy-3", {
          at: [3, 2],
          block: "filebox",
          label: "Worktree",
          tone: "green",
        }),
        repository("repo", {
          at: [4, 1],
          highlight: true,
          label: "Repository",
        }),
        link("q-1", "first", "inbox", { label: "asks" }),
        link("q-2", "second", "inbox", { label: "asks" }),
        link("q-3", "third", "inbox", { label: "asks" }),
        link("read", "inbox", "you", { label: "to you" }),
        link("own-1", "first", "copy-1", { label: "writes" }),
        link("own-2", "second", "copy-2", { label: "writes" }),
        link("own-3", "third", "copy-3", { label: "writes" }),
        link("m-1", "copy-1", "repo", { label: "merge" }),
        link("m-2", "copy-2", "repo", { label: "merge" }),
        link("m-3", "copy-3", "repo", { label: "merge" })
      ),
    },
    {
      body: [
        "A worktree gives each agent its own working copy on its own branch. The agents do not overwrite the work of each other.",
        "The clash moves to the merge. Someone must still decide between changes to the same lines, or to the same price in a workbook.",
        "The ceiling is the person. The account of one team names a few sessions at most. It is not a controlled study.",
      ],
      callout:
        "Next: if more writers bring more clashes, what can the extra agents do instead?",
      chapter: "recap",
      id: "recap",
      label: "What to keep",
      scene: scene(
        human("you", { at: [0, 1] }),
        queue("inbox", { at: [1, 1], label: "Waiting for you", level: 0.5 }),
        agent("first", { at: [2, 1], label: "Agent" }),
        agent("second", { at: [2, 0], label: "Agent" }),
        agent("third", { at: [1, 2], label: "Agent" }),
        repository("copy-1", {
          at: [3, 1],
          block: "filebox",
          label: "Worktree",
        }),
        repository("copy-2", {
          at: [4, 0],
          block: "filebox",
          label: "Worktree",
        }),
        repository("copy-3", {
          at: [3, 2],
          block: "filebox",
          label: "Worktree",
        }),
        repository("repo", { at: [4, 1], label: "Repository" }),
        link("q-1", "first", "inbox", { dashed: true, label: "asks" }),
        link("q-2", "second", "inbox", { dashed: true }),
        link("q-3", "third", "inbox", { dashed: true }),
        link("read", "inbox", "you", { label: "to you" }),
        link("own-1", "first", "copy-1", { label: "writes" }),
        link("own-2", "second", "copy-2", { label: "writes" }),
        link("own-3", "third", "copy-3", { label: "writes" }),
        link("m-1", "copy-1", "repo", { dashed: true, label: "merge" }),
        link("m-2", "copy-2", "repo", { dashed: true, label: "merge" }),
        link("m-3", "copy-3", "repo", { dashed: true, label: "merge" })
      ),
    },
  ],
  subtitle: "Why more agents first break files, and then wait for you",
  title: "Worktrees and the session ceiling",
  volatility: "fast",
});
