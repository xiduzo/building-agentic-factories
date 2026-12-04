import oneCallNoMemory from "../lessons/01-the-model-call/01-one-call-no-memory.lesson.ts";
import theModelAsksTheHarnessActs from "../lessons/02-from-chat-to-agent/01-the-model-asks-the-harness-acts.lesson.ts";
import theLoop from "../lessons/02-from-chat-to-agent/02-the-loop.lesson.ts";
import instructionFilesAreAdvice from "../lessons/03-context-engineering/01-instruction-files-are-advice.lesson.ts";
import skillsLoadWhenNeeded from "../lessons/03-context-engineering/02-skills-load-when-needed.lesson.ts";
import guardrails from "../lessons/04-the-harness/01-guardrails.lesson.ts";
import type { Lesson } from "./schema.ts";

/**
 * The one place that orders the course: levels, modules, lessons and paths.
 * The course map, the list of pages to prerender and the search index come
 * from here.
 */

export interface Level {
  readonly number: number;
  readonly rung: string;
}

export interface Entry {
  /** The id the lesson has, or will have once it is published. */
  readonly id: string;
  readonly title: string;
}

export interface Module {
  readonly id: string;
  /** Every lesson of the module in order, published or not. */
  readonly lessons: readonly Entry[];
  readonly level: number;
  readonly title: string;
}

export interface Path {
  /** Who the path is for, as one sentence. */
  readonly audience: string;
  readonly id: string;
  /** The ids of the lessons on the path. The course gives the order. */
  readonly lessons: readonly string[];
  readonly title: string;
}

const entry = (id: string, title: string): Entry => ({ id, title });

export const LEVELS: readonly Level[] = [
  { number: 0, rung: "Chatbot" },
  { number: 1, rung: "Agent" },
  { number: 2, rung: "Supervised agent" },
  { number: 3, rung: "Unattended agent" },
  { number: 4, rung: "Orchestration" },
  { number: 5, rung: "Factory" },
  { number: 6, rung: "Whole factories and beyond" },
];

const CORE_MODULES: readonly Module[] = [
  {
    id: "01-the-model-call",
    lessons: [
      entry("one-call-no-memory", "One call, no memory"),
      entry("the-window-is-a-budget", "The window is an attention budget"),
      entry("the-same-prefix", "Paying for the same prefix"),
      entry(
        "dials-and-shapes",
        "Dials and shapes: effort and structured output"
      ),
    ],
    level: 0,
    title: "The model call",
  },
  {
    id: "02-from-chat-to-agent",
    lessons: [
      entry(
        "the-model-asks-the-harness-acts",
        "The model asks, the harness acts"
      ),
      entry("the-loop", "The loop"),
      entry("who-says-done", "Who says done?"),
      entry("workflow-or-agent", "Workflow or agent: who owns control flow"),
      entry("tools-an-agent-cannot-misuse", "Tools an agent cannot misuse"),
    ],
    level: 1,
    title: "From chat to agent",
  },
  {
    id: "03-context-engineering",
    lessons: [
      entry("instruction-files-are-advice", "Instruction files are advice"),
      entry(
        "skills-load-when-needed",
        "Skills: know-how that loads when needed"
      ),
      entry("eager-or-lazy", "Eager or lazy: how tools reach the window"),
      entry("compaction-notes-and-resets", "Compaction, notes and resets"),
      entry("sub-agents-as-firewalls", "Sub-agents as context firewalls"),
    ],
    level: 1,
    title: "Context engineering",
  },
  {
    id: "04-the-harness",
    lessons: [
      entry(
        "guardrails",
        "Guardrails: the model decides, the harness enforces"
      ),
      entry("approval-fatigue", "Approval fatigue"),
      entry("sandboxes", "Sandboxes: files and network"),
      entry("hooks-checkpoints-and-plans", "Hooks, checkpoints and plan mode"),
      entry("same-model-different-harness", "Same model, different harness"),
    ],
    level: 2,
    title: "The harness",
  },
  {
    id: "05-proving-the-work",
    lessons: [
      entry("pass-or-fail", "Something that returns pass or fail"),
      entry("the-agent-that-edited-the-test", "The agent that edited the test"),
      entry("review-the-plan", "Review the plan, not the diff"),
      entry("a-reviewer-with-fresh-eyes", "A reviewer with fresh eyes"),
    ],
    level: 2,
    title: "Proving the work",
  },
  {
    id: "06-long-running-agents",
    lessons: [
      entry(
        "a-chain-of-fresh-windows",
        "A long task is a chain of fresh windows"
      ),
      entry("the-simplest-loop", "The simplest loop that keeps going"),
      entry("task-graphs", "Task graphs beat markdown plans"),
      entry("time-horizons", "Reading time horizons honestly"),
    ],
    level: 3,
    title: "Long-running agents",
  },
  {
    id: "07-many-agents",
    lessons: [
      entry(
        "worktrees-and-the-session-ceiling",
        "Worktrees and the session ceiling"
      ),
      entry("single-writer-many-thinkers", "Single writer, many thinkers"),
      entry("planners-workers-and-handoffs", "Planners, workers and handoffs"),
      entry(
        "locks-mailboxes-and-merge-queues",
        "Locks, mailboxes and merge queues"
      ),
      entry("paying-for-parallelism", "Paying for parallelism"),
    ],
    level: 4,
    title: "Many agents",
  },
  {
    id: "08-the-factory-line",
    lessons: [
      entry(
        "from-message-to-pull-request",
        "From chat message to pull request"
      ),
      entry("tickets-as-the-queue", "Tickets as the queue"),
      entry("stations", "Stations: fixed steps between agent steps"),
      entry("state-that-survives-a-crash", "State that survives a crash"),
      entry("an-agent-ready-repository", "An agent-ready repository"),
      entry("cost-per-merged-change", "Cost per merged change"),
    ],
    level: 5,
    title: "The factory line",
  },
  {
    id: "09-trust-at-volume",
    lessons: [
      entry("review-is-the-bottleneck", "Review is the bottleneck"),
      entry("gate-by-consequence", "Gate by consequence"),
      entry("holdout-scenarios", "Holdout scenarios and digital twins"),
      entry("evals-for-your-factory", "Evals for your own factory"),
      entry("the-lethal-trifecta", "The lethal trifecta"),
      entry("credentials-and-blast-radius", "Credentials and blast radius"),
      entry("the-audit-trail", "The audit trail and the people"),
    ],
    level: 5,
    title: "Trust at volume",
  },
  {
    id: "10-whole-factories",
    lessons: [
      entry("light-or-dark", "Light or dark: choosing how much to read"),
      entry(
        "an-issue-to-pr-factory",
        "Design an issue-to-PR factory for a small team"
      ),
      entry(
        "a-background-agent-platform",
        "Design a background-agent platform"
      ),
      entry("a-dark-factory", "Design a dark factory, and watch it rot"),
      entry(
        "the-factory-that-improves-itself",
        "The factory that improves itself, and what is unproven"
      ),
    ],
    level: 6,
    title: "Whole factories",
  },
];

/**
 * One branch module per discipline. Their lessons are a proposal: nobody
 * has researched these disciplines yet.
 */
const BRANCH_MODULES: readonly Module[] = [
  {
    id: "d1-design-with-agents",
    lessons: [
      entry("from-brief-to-prototype", "From brief to working prototype"),
      entry(
        "a-design-system-an-agent-can-read",
        "A design system an agent can read"
      ),
      entry("judging-a-generated-interface", "Judging a generated interface"),
      entry("the-handoff-that-disappears", "The handoff that disappears"),
    ],
    level: 2,
    title: "Design with agents",
  },
  {
    id: "m1-marketing-with-agents",
    lessons: [
      entry("a-voice-an-agent-can-follow", "A brand voice an agent can follow"),
      entry("research-you-can-check", "Research with sources you can check"),
      entry("a-content-line", "A content line: brief, draft, review, publish"),
      entry("what-the-line-shipped", "Measuring what the line shipped"),
    ],
    level: 2,
    title: "Marketing with agents",
  },
  {
    id: "p1-product-with-agents",
    lessons: [
      entry("a-spec-an-agent-can-build-from", "A spec an agent can build from"),
      entry(
        "prototype-before-you-prioritise",
        "Prototype before you prioritise"
      ),
      entry("acceptance-as-a-check", "Acceptance as a check"),
      entry(
        "reading-the-factory",
        "Reading the factory: flow, cost and quality"
      ),
    ],
    level: 2,
    title: "Product ownership with agents",
  },
  {
    id: "f1-finance-with-agents",
    lessons: [
      entry(
        "numbers-the-model-must-not-invent",
        "Numbers the model must not invent"
      ),
      entry("a-calculation-you-can-check", "A calculation you can check"),
      entry("controls-and-the-audit-trail", "Controls and the audit trail"),
      entry(
        "what-an-agent-costs",
        "What an agent costs, per task and per outcome"
      ),
    ],
    level: 2,
    title: "Finance with agents",
  },
];

export const MODULES: readonly Module[] = [...CORE_MODULES, ...BRANCH_MODULES];

const idsOf = (modules: readonly Module[]): string[] =>
  modules.flatMap((module) => module.lessons.map((lesson) => lesson.id));

const branch = (moduleId: string): string[] =>
  idsOf(BRANCH_MODULES.filter((module) => module.id === moduleId));

/**
 * The foundation: the lessons every path shares. They use no word of one
 * discipline and need no knowledge of code.
 */
export const FOUNDATION: readonly string[] = [
  "one-call-no-memory",
  "the-window-is-a-budget",
  "the-model-asks-the-harness-acts",
  "the-loop",
  "who-says-done",
  "instruction-files-are-advice",
  "skills-load-when-needed",
  "compaction-notes-and-resets",
  "guardrails",
  "approval-fatigue",
  "pass-or-fail",
  "a-reviewer-with-fresh-eyes",
  "the-lethal-trifecta",
];

/** The path a learner sees before they choose one. */
export const DEFAULT_PATH = "engineer";

export const PATHS: readonly Path[] = [
  {
    audience: "You write software and want agents to write it with you.",
    id: DEFAULT_PATH,
    lessons: idsOf(CORE_MODULES),
    title: "Software engineer",
  },
  {
    audience: "You design interfaces and want to work in the real product.",
    id: "designer",
    lessons: [...FOUNDATION, ...branch("d1-design-with-agents")],
    title: "Designer",
  },
  {
    audience: "You run campaigns and content and want a line that ships.",
    id: "marketer",
    lessons: [...FOUNDATION, ...branch("m1-marketing-with-agents")],
    title: "Marketer",
  },
  {
    audience: "You decide what gets built and accept what was built.",
    id: "product-owner",
    lessons: [
      ...FOUNDATION,
      ...branch("p1-product-with-agents"),
      "review-is-the-bottleneck",
      "gate-by-consequence",
      "light-or-dark",
    ],
    title: "Product owner",
  },
  {
    audience: "You answer for the numbers and for the controls around them.",
    id: "finance",
    lessons: [
      ...FOUNDATION,
      ...branch("f1-finance-with-agents"),
      "credentials-and-blast-radius",
      "the-audit-trail",
    ],
    title: "Finance",
  },
];

const PUBLISHED: readonly Lesson[] = [
  oneCallNoMemory,
  theModelAsksTheHarnessActs,
  theLoop,
  instructionFilesAreAdvice,
  skillsLoadWhenNeeded,
  guardrails,
];

const ORDER: readonly string[] = idsOf(MODULES);

/** Every published lesson, in course order. */
export const LESSONS: readonly Lesson[] = ORDER.flatMap((id) =>
  PUBLISHED.filter((lesson) => lesson.id === id)
);

export const findLesson = (lessonId: string): Lesson | undefined =>
  LESSONS.find((lesson) => lesson.id === lessonId);

export const findPath = (pathId: string): Path | undefined =>
  PATHS.find((path) => path.id === pathId);

export const isFoundation = (lessonId: string): boolean =>
  FOUNDATION.includes(lessonId);

/** The modules a path visits, each with only the lessons on that path. */
export const modulesOf = (path: Path): Module[] =>
  MODULES.map((module) => ({
    ...module,
    lessons: module.lessons.filter((lesson) =>
      path.lessons.includes(lesson.id)
    ),
  })).filter((module) => module.lessons.length > 0);

/** The lesson after the given one, in course order. */
export const nextLesson = (lessonId: string): Lesson | undefined => {
  const index = LESSONS.findIndex((lesson) => lesson.id === lessonId);
  return index === -1 ? undefined : LESSONS[index + 1];
};
