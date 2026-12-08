import oneCallNoMemory from "../lessons/01-the-model-call/01-one-call-no-memory.lesson.ts";
import theWindowIsABudget from "../lessons/01-the-model-call/02-the-window-is-a-budget.lesson.ts";
import theSamePrefix from "../lessons/01-the-model-call/03-the-same-prefix.lesson.ts";
import dialsAndShapes from "../lessons/01-the-model-call/04-dials-and-shapes.lesson.ts";
import theModelAsksTheHarnessActs from "../lessons/02-from-chat-to-agent/01-the-model-asks-the-harness-acts.lesson.ts";
import theLoop from "../lessons/02-from-chat-to-agent/02-the-loop.lesson.ts";
import whoSaysDone from "../lessons/02-from-chat-to-agent/03-who-says-done.lesson.ts";
import workflowOrAgent from "../lessons/02-from-chat-to-agent/04-workflow-or-agent.lesson.ts";
import toolsAnAgentCannotMisuse from "../lessons/02-from-chat-to-agent/05-tools-an-agent-cannot-misuse.lesson.ts";
import connectors from "../lessons/02-from-chat-to-agent/06-connectors.lesson.ts";
import whatMayGoIntoTheContext from "../lessons/02-from-chat-to-agent/07-what-may-go-into-the-context.lesson.ts";
import instructionFilesAreAdvice from "../lessons/03-context-engineering/01-instruction-files-are-advice.lesson.ts";
import skillsLoadWhenNeeded from "../lessons/03-context-engineering/02-skills-load-when-needed.lesson.ts";
import writingASkill from "../lessons/03-context-engineering/03-writing-a-skill.lesson.ts";
import findItWhenNeeded from "../lessons/03-context-engineering/04-find-it-when-needed.lesson.ts";
import compactionNotesAndResets from "../lessons/03-context-engineering/05-compaction-notes-and-resets.lesson.ts";
import subAgentsAsFirewalls from "../lessons/03-context-engineering/06-sub-agents-as-firewalls.lesson.ts";
import guardrails from "../lessons/04-the-harness/01-guardrails.lesson.ts";
import approvalFatigue from "../lessons/04-the-harness/02-approval-fatigue.lesson.ts";
import theLethalTrifecta from "../lessons/04-the-harness/03-the-lethal-trifecta.lesson.ts";
import readDraftChangeRelease from "../lessons/04-the-harness/04-read-draft-change-release.lesson.ts";
import sandboxes from "../lessons/04-the-harness/05-sandboxes.lesson.ts";
import hooksCheckpointsAndPlans from "../lessons/04-the-harness/06-hooks-checkpoints-and-plans.lesson.ts";
import harnessPartsAreGuesses from "../lessons/04-the-harness/07-harness-parts-are-guesses.lesson.ts";
import aSpecAnAgentCanBuildFrom from "../lessons/05-proving-the-work/01-a-spec-an-agent-can-build-from.lesson.ts";
import passOrFail from "../lessons/05-proving-the-work/02-pass-or-fail.lesson.ts";
import workWithNoPassOrFail from "../lessons/05-proving-the-work/03-work-with-no-pass-or-fail.lesson.ts";
import theAgentThatEditedTheTest from "../lessons/05-proving-the-work/04-the-agent-that-edited-the-test.lesson.ts";
import reviewThePlan from "../lessons/05-proving-the-work/05-review-the-plan.lesson.ts";
import aReviewerWithFreshEyes from "../lessons/05-proving-the-work/06-a-reviewer-with-fresh-eyes.lesson.ts";
import readTheRuns from "../lessons/05-proving-the-work/07-read-the-runs.lesson.ts";
import timeHorizons from "../lessons/06-long-running-agents/01-time-horizons.lesson.ts";
import aChainOfFreshWindows from "../lessons/06-long-running-agents/02-a-chain-of-fresh-windows.lesson.ts";
import theSimplestLoop from "../lessons/06-long-running-agents/03-the-simplest-loop.lesson.ts";
import taskGraphs from "../lessons/06-long-running-agents/04-task-graphs.lesson.ts";
import theAgentAsksAPerson from "../lessons/06-long-running-agents/05-the-agent-asks-a-person.lesson.ts";
import worktreesAndTheSessionCeiling from "../lessons/07-many-agents/01-worktrees-and-the-session-ceiling.lesson.ts";
import singleWriterManyThinkers from "../lessons/07-many-agents/02-single-writer-many-thinkers.lesson.ts";
import plannersWorkersAndHandoffs from "../lessons/07-many-agents/03-planners-workers-and-handoffs.lesson.ts";
import locksMailboxesAndMergeQueues from "../lessons/07-many-agents/04-locks-mailboxes-and-merge-queues.lesson.ts";
import payingForParallelism from "../lessons/07-many-agents/05-paying-for-parallelism.lesson.ts";
import fromMessageToPullRequest from "../lessons/08-the-factory-line/01-from-message-to-pull-request.lesson.ts";
import ticketsAsTheQueue from "../lessons/08-the-factory-line/02-tickets-as-the-queue.lesson.ts";
import stations from "../lessons/08-the-factory-line/03-stations.lesson.ts";
import stateThatSurvivesACrash from "../lessons/08-the-factory-line/04-state-that-survives-a-crash.lesson.ts";
import anAgentReadyRepository from "../lessons/08-the-factory-line/05-an-agent-ready-repository.lesson.ts";
import costPerMergedChange from "../lessons/08-the-factory-line/06-cost-per-merged-change.lesson.ts";
import reviewIsTheBottleneck from "../lessons/09-trust-at-volume/01-review-is-the-bottleneck.lesson.ts";
import gateByConsequence from "../lessons/09-trust-at-volume/02-gate-by-consequence.lesson.ts";
import holdoutScenarios from "../lessons/09-trust-at-volume/03-holdout-scenarios.lesson.ts";
import evalsForYourFactory from "../lessons/09-trust-at-volume/04-evals-for-your-factory.lesson.ts";
import credentialsAndBlastRadius from "../lessons/09-trust-at-volume/05-credentials-and-blast-radius.lesson.ts";
import theAuditTrail from "../lessons/09-trust-at-volume/06-the-audit-trail.lesson.ts";
import stopContainRestart from "../lessons/09-trust-at-volume/07-stop-contain-restart.lesson.ts";
import lightOrDark from "../lessons/10-whole-factories/01-light-or-dark.lesson.ts";
import anIssueToPrFactory from "../lessons/10-whole-factories/02-an-issue-to-pr-factory.lesson.ts";
import anInvoiceToPaymentLine from "../lessons/10-whole-factories/03-an-invoice-to-payment-line.lesson.ts";
import aDarkFactory from "../lessons/10-whole-factories/04-a-dark-factory.lesson.ts";
import theFactoryThatImprovesItself from "../lessons/10-whole-factories/05-the-factory-that-improves-itself.lesson.ts";
import type { Lesson, Recall } from "./schema.ts";

/**
 * The one place that orders the course: levels, modules and lessons. Every
 * learner follows the same course in the same order. The course map, the
 * list of pages to prerender and the search index come from here.
 */

export interface Level {
  readonly number: number;
  readonly rung: string;
  /** One sentence on what the level explores. The course map shows it. */
  readonly summary: string;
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
  /**
   * What a learner can do after the module, each as one sentence that
   * starts with a verb. The course map shows them.
   */
  readonly outcomes: readonly string[];
  readonly title: string;
}

const entry = (id: string, title: string): Entry => ({ id, title });

export const LEVELS: readonly Level[] = [
  {
    number: 0,
    rung: "Chatbot",
    summary:
      "One call to a model: what it sees, what it keeps and what you pay.",
  },
  {
    number: 1,
    rung: "Agent",
    summary:
      "A model that asks for tools, a harness that runs them in a loop, and how the right context reaches the model.",
  },
  {
    number: 2,
    rung: "Supervised agent",
    summary:
      "The harness that limits what an agent can do, and the checks and judges that test its work.",
  },
  {
    number: 3,
    rung: "Unattended agent",
    summary:
      "Agents that work for hours while nobody watches them, and what keeps them on course.",
  },
  {
    number: 4,
    rung: "Orchestration",
    summary:
      "Several agents on one job: who plans, who writes and what it costs.",
  },
  {
    number: 5,
    rung: "Factory",
    summary:
      "A line that turns tickets into finished work, and how to trust it at volume.",
  },
  {
    number: 6,
    rung: "Whole factories and beyond",
    summary:
      "Whole factories: how much of the output you still read, and how a factory decays.",
  },
];

export const MODULES: readonly Module[] = [
  {
    id: "01-the-model-call",
    lessons: [
      entry("one-call-no-memory", "One call, no memory"),
      entry("the-window-is-a-budget", "The window is an attention budget"),
      entry("the-same-prefix", "Paying for the same prefix"),
      entry(
        "dials-and-shapes",
        "Settings and shapes: model, effort and structured output"
      ),
    ],
    level: 0,
    outcomes: [
      "Say what a model sees in one call, and why it knows nothing else about you.",
      "Predict what makes a call slow, costly or impossible for a program to read.",
    ],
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
      entry("tools-an-agent-cannot-misuse", "Tools that are hard to misuse"),
      entry("connectors", "Connectors: tools from the systems you already use"),
      entry("what-may-go-into-the-context", "What may enter the context"),
    ],
    level: 1,
    outcomes: [
      "Follow one task through the loop: who asks, who acts and who says that the work is done.",
      "Decide if a job needs an agent or a fixed workflow.",
      "Say which text must not enter the context, and why.",
    ],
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
      entry("writing-a-skill", "A skill for the task that you always explain"),
      entry(
        "find-it-when-needed",
        "Find it when needed: search, retrieval and lazy tools"
      ),
      entry("compaction-notes-and-resets", "Compaction, notes and resets"),
      entry("sub-agents-as-firewalls", "Sub-agents as context firewalls"),
    ],
    level: 1,
    outcomes: [
      "Decide what is in every context and what loads only when the agent needs it.",
      "Find why an agent did not follow a rule or did not use a skill.",
    ],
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
      entry("the-lethal-trifecta", "The lethal trifecta"),
      entry(
        "read-draft-change-release",
        "Read, draft, change, release: a ladder of permissions"
      ),
      entry("sandboxes", "Sandboxes: files and network"),
      entry("hooks-checkpoints-and-plans", "Hooks, checkpoints and plan mode"),
      entry("harness-parts-are-guesses", "Which harness parts are guesses"),
    ],
    level: 2,
    outcomes: [
      "Tell advice to the model from a rule that the harness enforces.",
      "Find the abilities that together make a leak possible.",
      "Give a job the permission that it needs, and no more.",
    ],
    title: "The harness",
  },
  {
    id: "05-proving-the-work",
    lessons: [
      entry("a-spec-an-agent-can-build-from", "A spec an agent can build from"),
      entry("pass-or-fail", "Something that returns pass or fail"),
      entry("work-with-no-pass-or-fail", "Work with no pass or fail"),
      entry("the-agent-that-edited-the-test", "The agent that edited the test"),
      entry("review-the-plan", "Review the plan before the work"),
      entry("a-reviewer-with-fresh-eyes", "A reviewer with fresh eyes"),
      entry("read-the-runs", "Read the runs, then count them"),
    ],
    level: 2,
    outcomes: [
      "Write what done means, so that a check can decide it.",
      "Find a check that the maker of the work can change.",
      "Choose how to judge work that has no pass or fail.",
    ],
    title: "Proving the work",
  },
  {
    id: "06-long-running-agents",
    lessons: [
      entry("time-horizons", "Reading time horizons honestly"),
      entry(
        "a-chain-of-fresh-windows",
        "A long task is a chain of fresh contexts"
      ),
      entry("the-simplest-loop", "The simplest loop that keeps going"),
      entry("task-graphs", "Task graphs or a plan file"),
      entry("the-agent-asks-a-person", "The agent asks a person"),
    ],
    level: 3,
    outcomes: [
      "Cut a long job into pieces that each fit one run with a fresh context.",
      "Say what keeps an unattended agent on course, and where it must ask a person.",
    ],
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
    outcomes: [
      "Decide when more agents help, and when they cost more than they give.",
      "Find where two agents can damage the work of each other.",
    ],
    title: "Many agents",
  },
  {
    id: "08-the-factory-line",
    lessons: [
      entry("from-message-to-pull-request", "From request to proposed change"),
      entry("tickets-as-the-queue", "Tickets as the queue"),
      entry("stations", "Stations: fixed steps between agent steps"),
      entry("state-that-survives-a-crash", "State that survives a crash"),
      entry("an-agent-ready-repository", "An agent-ready workspace"),
      entry("cost-per-merged-change", "Cost per accepted result"),
    ],
    level: 5,
    outcomes: [
      "Follow a request through the line: queue, stations, state and result.",
      "Find the station where work collects.",
      "Count the cost of one accepted result.",
    ],
    title: "The factory line",
  },
  {
    id: "09-trust-at-volume",
    lessons: [
      entry("review-is-the-bottleneck", "Review is the bottleneck"),
      entry("gate-by-consequence", "Review by consequence"),
      entry("holdout-scenarios", "Holdout scenarios and imitation services"),
      entry("evals-for-your-factory", "Evals for your own factory"),
      entry("credentials-and-blast-radius", "Credentials and blast radius"),
      entry("the-audit-trail", "The audit trail and the people"),
      entry(
        "stop-contain-restart",
        "Stop, contain, restart: when the factory fails"
      ),
    ],
    level: 5,
    outcomes: [
      "Decide which results a person must read, from the cost of an error.",
      "Say which evidence can replace reading, and which cannot.",
      "Limit what a misused key can reach.",
      "Stop a line that does wrong work, contain what left, and restart it in stages.",
    ],
    title: "Trust at volume",
  },
  {
    id: "10-whole-factories",
    lessons: [
      entry("light-or-dark", "Light or dark: choosing how much to read"),
      entry(
        "an-issue-to-pr-factory",
        "Design an issue-to-pull-request factory for a small team"
      ),
      entry(
        "an-invoice-to-payment-line",
        "Design an invoice-to-payment line for a finance team"
      ),
      entry("a-dark-factory", "Design a dark factory, and watch it rot"),
      entry(
        "the-factory-that-improves-itself",
        "The factory that improves itself, and what is unproven"
      ),
    ],
    level: 6,
    outcomes: [
      "Design a factory for work that you know, and defend each decision.",
      "Say what makes a factory decay when nobody reads its output.",
    ],
    title: "Whole factories",
  },
];

const idsOf = (modules: readonly Module[]): string[] =>
  modules.flatMap((module) => module.lessons.map((lesson) => lesson.id));

const PUBLISHED: readonly Lesson[] = [
  oneCallNoMemory,
  theWindowIsABudget,
  theSamePrefix,
  dialsAndShapes,
  theModelAsksTheHarnessActs,
  theLoop,
  whoSaysDone,
  workflowOrAgent,
  toolsAnAgentCannotMisuse,
  connectors,
  whatMayGoIntoTheContext,
  instructionFilesAreAdvice,
  skillsLoadWhenNeeded,
  writingASkill,
  findItWhenNeeded,
  compactionNotesAndResets,
  subAgentsAsFirewalls,
  guardrails,
  approvalFatigue,
  theLethalTrifecta,
  readDraftChangeRelease,
  sandboxes,
  hooksCheckpointsAndPlans,
  harnessPartsAreGuesses,
  aSpecAnAgentCanBuildFrom,
  passOrFail,
  workWithNoPassOrFail,
  theAgentThatEditedTheTest,
  reviewThePlan,
  aReviewerWithFreshEyes,
  readTheRuns,
  timeHorizons,
  aChainOfFreshWindows,
  theSimplestLoop,
  taskGraphs,
  theAgentAsksAPerson,
  worktreesAndTheSessionCeiling,
  singleWriterManyThinkers,
  plannersWorkersAndHandoffs,
  locksMailboxesAndMergeQueues,
  payingForParallelism,
  fromMessageToPullRequest,
  ticketsAsTheQueue,
  stations,
  stateThatSurvivesACrash,
  anAgentReadyRepository,
  costPerMergedChange,
  reviewIsTheBottleneck,
  gateByConsequence,
  holdoutScenarios,
  evalsForYourFactory,
  credentialsAndBlastRadius,
  theAuditTrail,
  stopContainRestart,
  lightOrDark,
  anIssueToPrFactory,
  anInvoiceToPaymentLine,
  aDarkFactory,
  theFactoryThatImprovesItself,
];

const ORDER: readonly string[] = idsOf(MODULES);

/** Every published lesson, in course order. */
export const LESSONS: readonly Lesson[] = ORDER.flatMap((id) =>
  PUBLISHED.filter((lesson) => lesson.id === id)
);

export const findLesson = (lessonId: string): Lesson | undefined =>
  LESSONS.find((lesson) => lesson.id === lessonId);

/** The lesson after the given one, in course order. */
export const nextLesson = (lessonId: string): Lesson | undefined => {
  const index = LESSONS.findIndex((lesson) => lesson.id === lessonId);
  return index === -1 ? undefined : LESSONS[index + 1];
};

/**
 * The last lesson that a person checked by hand. The lessons after it are
 * written, but they are not open to the public: the built course shows them
 * as "being made". Move this id forward when you have checked more lessons.
 */
export const CHECKED_UNTIL = "what-may-go-into-the-context";

/** True for a lesson that a person checked: it is open to the public. */
export const isChecked = (lessonId: string): boolean => {
  const at = ORDER.indexOf(lessonId);
  return at !== -1 && at <= ORDER.indexOf(CHECKED_UNTIL);
};

/** A recall question, with the earlier lesson that it is about. */
export interface Asked {
  /** The place of the question in the recall questions of its lesson. */
  readonly at: number;
  readonly lesson: Lesson;
  readonly question: Recall;
}

/**
 * Which earlier lessons a lesson asks about: how many lessons back, and
 * which of the two questions of that lesson. The distances grow, so each
 * lesson comes back three times, each time after a longer wait.
 */
const RECALL_PLAN: readonly { readonly back: number; readonly at: number }[] = [
  { at: 0, back: 1 },
  { at: 1, back: 5 },
  { at: 0, back: 13 },
];

/**
 * The recall questions that a lesson opens with, nearest lesson first. The
 * first lesson of the course has none. The same lesson always gives the
 * same questions.
 */
export const recallFor = (lessonId: string): Asked[] => {
  const index = LESSONS.findIndex((lesson) => lesson.id === lessonId);
  if (index === -1) {
    return [];
  }
  return RECALL_PLAN.flatMap(({ at, back }) => {
    const lesson = LESSONS[index - back];
    const question = lesson?.recall[at];
    return lesson === undefined || question === undefined
      ? []
      : [{ at, lesson, question }];
  });
};
