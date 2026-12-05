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
  metrics: [
    { id: "agents", label: "Agents running" },
    { id: "lost", label: "Edits overwritten" },
    { id: "conflicts", label: "Conflicts at the merge" },
    { id: "waiting", label: "Sessions waiting for you" },
  ],
  minutes: 8,
  module: "07-many-agents",
  recall: [
    {
      answer:
        "They overwrite each other. A separate working copy for each agent prevents that while they work. The clash moves to the merge.",
      options: [
        "Nothing, if both are careful",
        "They overwrite the work of each other, and fail on work that is half done",
        "Each becomes slower",
      ],
      question:
        "Two agents work at the same time in one folder. What goes wrong?",
      right: 1,
    },
    {
      answer:
        "Your attention. Agents are fast. Your attention is the part that does not multiply.",
      options: [
        "Your attention: someone must read each result",
        "The number of folders",
        "The speed of the model",
      ],
      question:
        "You can start as many agents as you want. What limits how many are useful?",
      right: 0,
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
      changed: [],
      chapter: "setup",
      id: "one-agent-six-changes",
      label: "One agent, six changes",
      metrics: { agents: 1, conflicts: 0, lost: 0, waiting: 0 },
      scene: scene(
        human("you", { at: [0, 1], note: "waiting" }),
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
        "Each agent also runs the tests on files that the other agents changed in part. Thus it tries to correct errors that are not its own.",
      ],
      callout:
        "Agents that share one folder overwrite each other's work. They also fail on work that another agent did not finish.",
      changed: [
        "Two more agents start",
        "Two agents write the same file",
        "One agent overwrites the edit of another",
      ],
      chapter: "problem",
      id: "three-agents-one-folder",
      label: "Three agents, one folder",
      metrics: { agents: 3, conflicts: 0, lost: 1, waiting: 1 },
      predict: {
        answer:
          "An edit can be lost, or the two edits mix into a broken file. The folder keeps one copy of each file, and nothing makes the agents take turns.",
        options: [
          "The folder joins both versions",
          "An edit is lost or broken",
          "The second agent waits for the first",
        ],
        question:
          "You start two more agents on the same project folder. Two of the agents change the same file. What happens to that file?",
        right: 1,
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        queue("inbox", { at: [1, 1], label: "Waiting for you", level: 0.3 }),
        agent("first", { at: [2, 1], highlight: true, label: "Agent" }),
        agent("second", { at: [2, 0], highlight: true, label: "Agent" }),
        agent("third", { at: [2, 2], label: "Agent" }),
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
          text: "Your project is kept in a repository: one store for all its files, with a record of each change to them.",
        },
        {
          at: "copy-1",
          text: "A worktree is one more working folder of the same repository. It has its own copy of the files and its own branch: a separate line of changes that can join the main line later. All worktrees share one history.",
        },
        "Give each agent its own worktree. An agent reads and writes only there.",
      ],
      callout:
        "A worktree is a separate working copy on its own branch. It belongs to the same repository.",
      changed: [
        "Each agent gets its own worktree",
        "The worktrees share one repository",
      ],
      chapter: "technique",
      id: "a-copy-for-each-agent",
      label: "A working copy for each agent",
      metrics: { agents: 3, conflicts: 0, lost: 1, waiting: 1 },
      predict: {
        answer:
          "Its own copy of the files. When each agent writes in a separate folder, no save can replace the work of another agent.",
        options: [
          "A turn to write, one agent at a time",
          "Its own copy of the files",
          "A list of files it must not touch",
        ],
        question:
          "Two agents overwrite each other's work in one folder. You want all agents to work at the same time, on any file. What can you give each agent?",
        right: 1,
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        queue("inbox", { at: [1, 1], label: "Waiting for you", level: 0.3 }),
        agent("first", { at: [2, 1], label: "Agent" }),
        agent("second", { at: [2, 0], label: "Agent" }),
        agent("third", { at: [2, 2], label: "Agent" }),
        repository("copy-1", {
          at: [3, 1],
          block: "filebox",
          highlight: true,
          label: "Worktree",
          tone: "green",
        }),
        repository("copy-2", {
          at: [3, 0],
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
      changed: [
        "Each agent writes in its own worktree",
        "No agent loses an edit",
      ],
      chapter: "solution",
      id: "nothing-is-overwritten",
      label: "Nothing is overwritten",
      metrics: { agents: 3, conflicts: 0, lost: 0, waiting: 1 },
      scene: scene(
        human("you", { at: [0, 1] }),
        queue("inbox", { at: [1, 1], label: "Waiting for you", level: 0.3 }),
        agent("first", { at: [2, 1], label: "Agent" }),
        agent("second", { at: [2, 0], label: "Agent" }),
        agent("third", { at: [2, 2], label: "Agent" }),
        repository("copy-1", {
          at: [3, 1],
          block: "filebox",
          label: "Worktree",
          note: "done",
          tone: "green",
        }),
        repository("copy-2", {
          at: [3, 0],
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
        "The changes must still come together. To merge is to bring a branch back into the main line that all agents share.",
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
      changed: [
        "The worktrees merge into the main line",
        "Two of them changed the same lines",
      ],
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
            spot: ["copy-1", "copy-2"],
          },
          {
            label: "Checkout and the third",
            reading: "a clean merge",
            spot: ["copy-1", "copy-3"],
          },
          {
            label: "All three branches",
            reading: "a conflict",
            spot: ["copy-1", "copy-2", "copy-3"],
          },
        ],
        outcome: "The merge gives",
        prompt: "Merge these branches",
        task: "Pick each group of branches. Find the group that the repository can merge without your help.",
      },
      metrics: { agents: 3, conflicts: 1, lost: 0, waiting: 2 },
      predict: {
        answer:
          "Someone must read both versions and decide. The repository cannot choose between two changes to the same lines. The clash did not go away. It moved.",
        options: [
          "The later change replaces the earlier one",
          "The repository joins both versions",
          "Someone must read both and decide",
        ],
        question:
          "Two agents changed the same lines of the checkout page, each in its own worktree. Now the changes must come together in one version. What happens?",
        right: 2,
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        queue("inbox", { at: [1, 1], label: "Waiting for you", level: 0.6 }),
        agent("first", { at: [2, 1], label: "Agent" }),
        agent("second", { at: [2, 0], label: "Agent" }),
        agent("third", { at: [2, 2], label: "Agent" }),
        repository("copy-1", {
          at: [3, 1],
          block: "filebox",
          label: "Worktree",
          tone: "green",
        }),
        repository("copy-2", {
          at: [3, 0],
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
        {
          at: "inbox",
          text: "Three sessions now run at the same time. One session asks which payment types to allow. One is done and wants you to read its change. One has a conflict that you must settle.",
        },
        {
          at: "you",
          text: `Each time you switch, you must recall what that agent did. One team that worked this way reports a limit. A person could follow ${fact("m07.session-ceiling")} sessions before the switches became a burden.`,
        },
        "That is the account of one team about its own work, not a measurement. Your number can be different.",
      ],
      callout:
        "Agents are fast. Your attention is the part that does not multiply.",
      changed: ["All three agents wait for you", "Your queue fills"],
      chapter: "problem",
      id: "the-limit-is-you",
      label: "The limit is you",
      metrics: { agents: 3, conflicts: 1, lost: 0, waiting: 3 },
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
        agent("first", { at: [2, 1], label: "Agent", note: "waiting" }),
        agent("second", { at: [2, 0], label: "Agent", note: "waiting" }),
        agent("third", { at: [2, 2], label: "Agent", note: "waiting" }),
        repository("copy-1", {
          at: [3, 1],
          block: "filebox",
          label: "Worktree",
          tone: "green",
        }),
        repository("copy-2", {
          at: [3, 0],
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
        "Worktrees solve a problem with files. Two limits stay. The same is true outside software. Two agents update one pricing workbook, each in its own copy. Neither agent overwrites the other.",
        {
          at: "repo",
          text: "Then one owner merges the two copies into the master workbook. Where both agents changed the same price, the owner must decide. Changes to the same code also meet at the merge. So split the work along lines that do not cross.",
        },
        {
          at: "you",
          text: "One person must follow all the work, and one editor reads only so fast. So start fewer sessions than you think you can follow.",
        },
      ],
      callout:
        "Before you add an agent, ask two things: will its files cross the files of another agent, and who will read its result?",
      changed: [
        "Nothing new in the drawing: look at the merge and at yourself",
      ],
      chapter: "insight",
      id: "copies-separate-files-only",
      label: "Copies separate files, not decisions",
      lever: {
        goal: {
          found:
            "The files of the new agent cross no other files, and someone reads its result. Only then does its change merge and get used.",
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
          },
          { on: [0, 1], reading: "a conflict at the merge" },
          { off: [0, 1], reading: "a result that waits for a reader" },
        ],
        switches: [
          { label: "Files cross another's", on: true },
          { label: "Someone reads its result", on: false },
        ],
        task: "Set the two switches. Find the one case in which the work of one more agent gets used without a new problem.",
      },
      metrics: { agents: 3, conflicts: 1, lost: 0, waiting: 3 },
      scene: scene(
        human("you", { at: [0, 1], highlight: true }),
        queue("inbox", { at: [1, 1], label: "Waiting for you", level: 0.95 }),
        agent("first", { at: [2, 1], label: "Agent" }),
        agent("second", { at: [2, 0], label: "Agent" }),
        agent("third", { at: [2, 2], label: "Agent" }),
        repository("copy-1", {
          at: [3, 1],
          block: "filebox",
          label: "Worktree",
          tone: "green",
        }),
        repository("copy-2", {
          at: [3, 0],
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
        "A worktree gives each agent its own working copy on its own branch. The agents do not overwrite each other's work.",
        "The clash moves to the merge. Someone must still decide between changes to the same lines, or to the same price in a workbook.",
        "The ceiling is the person. The accounts that exist name a few sessions at most. None of them is a controlled study.",
      ],
      callout:
        "Next: if more writers bring more clashes, what can the extra agents do instead?",
      changed: [],
      chapter: "recap",
      id: "recap",
      label: "What to keep",
      metrics: { agents: 3, conflicts: 1, lost: 0, waiting: 3 },
      scene: scene(
        human("you", { at: [0, 1] }),
        queue("inbox", { at: [1, 1], label: "Waiting for you", level: 0.5 }),
        agent("first", { at: [2, 1], label: "Agent" }),
        agent("second", { at: [2, 0], label: "Agent" }),
        agent("third", { at: [2, 2], label: "Agent" }),
        repository("copy-1", {
          at: [3, 1],
          block: "filebox",
          label: "Worktree",
        }),
        repository("copy-2", {
          at: [3, 0],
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
