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
import instructionFilesAreAdvice from "../lessons/03-context-engineering/01-instruction-files-are-advice.lesson.ts";
import skillsLoadWhenNeeded from "../lessons/03-context-engineering/02-skills-load-when-needed.lesson.ts";
import writingASkill from "../lessons/03-context-engineering/03-writing-a-skill.lesson.ts";
import eagerOrLazy from "../lessons/03-context-engineering/04-eager-or-lazy.lesson.ts";
import compactionNotesAndResets from "../lessons/03-context-engineering/05-compaction-notes-and-resets.lesson.ts";
import subAgentsAsFirewalls from "../lessons/03-context-engineering/06-sub-agents-as-firewalls.lesson.ts";
import guardrails from "../lessons/04-the-harness/01-guardrails.lesson.ts";
import approvalFatigue from "../lessons/04-the-harness/02-approval-fatigue.lesson.ts";
import theLethalTrifecta from "../lessons/04-the-harness/03-the-lethal-trifecta.lesson.ts";
import sandboxes from "../lessons/04-the-harness/04-sandboxes.lesson.ts";
import hooksCheckpointsAndPlans from "../lessons/04-the-harness/05-hooks-checkpoints-and-plans.lesson.ts";
import sameModelDifferentHarness from "../lessons/04-the-harness/06-same-model-different-harness.lesson.ts";
import aSpecAnAgentCanBuildFrom from "../lessons/05-proving-the-work/01-a-spec-an-agent-can-build-from.lesson.ts";
import passOrFail from "../lessons/05-proving-the-work/02-pass-or-fail.lesson.ts";
import theAgentThatEditedTheTest from "../lessons/05-proving-the-work/03-the-agent-that-edited-the-test.lesson.ts";
import reviewThePlan from "../lessons/05-proving-the-work/04-review-the-plan.lesson.ts";
import aReviewerWithFreshEyes from "../lessons/05-proving-the-work/05-a-reviewer-with-fresh-eyes.lesson.ts";
import aChainOfFreshWindows from "../lessons/06-long-running-agents/01-a-chain-of-fresh-windows.lesson.ts";
import theSimplestLoop from "../lessons/06-long-running-agents/02-the-simplest-loop.lesson.ts";
import taskGraphs from "../lessons/06-long-running-agents/03-task-graphs.lesson.ts";
import timeHorizons from "../lessons/06-long-running-agents/04-time-horizons.lesson.ts";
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
import lightOrDark from "../lessons/10-whole-factories/01-light-or-dark.lesson.ts";
import anIssueToPrFactory from "../lessons/10-whole-factories/02-an-issue-to-pr-factory.lesson.ts";
import aBackgroundAgentPlatform from "../lessons/10-whole-factories/03-a-background-agent-platform.lesson.ts";
import aDarkFactory from "../lessons/10-whole-factories/04-a-dark-factory.lesson.ts";
import theFactoryThatImprovesItself from "../lessons/10-whole-factories/05-the-factory-that-improves-itself.lesson.ts";
import type { Lesson } from "./schema.ts";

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
  readonly title: string;
}

const entry = (id: string, title: string): Entry => ({ id, title });

export const LEVELS: readonly Level[] = [
  {
    number: 0,
    rung: "Chatbot",
    summary:
      "One call to a model: what it sees, what it forgets and what you pay.",
  },
  {
    number: 1,
    rung: "Agent",
    summary:
      "A model that calls tools in a loop, and how the right context reaches it.",
  },
  {
    number: 2,
    rung: "Supervised agent",
    summary:
      "The harness that limits what an agent can do, and the checks that prove its work.",
  },
  {
    number: 3,
    rung: "Unattended agent",
    summary:
      "Agents that work for hours with nobody watching, and what keeps them on course.",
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
      entry("connectors", "Connectors: tools from the systems you already use"),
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
      entry(
        "writing-a-skill",
        "Writing a skill from a task you keep explaining"
      ),
      entry("eager-or-lazy", "Eager or lazy: how tools reach the context"),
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
      entry("the-lethal-trifecta", "The lethal trifecta"),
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
      entry("a-spec-an-agent-can-build-from", "A spec an agent can build from"),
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
  instructionFilesAreAdvice,
  skillsLoadWhenNeeded,
  writingASkill,
  eagerOrLazy,
  compactionNotesAndResets,
  subAgentsAsFirewalls,
  guardrails,
  approvalFatigue,
  theLethalTrifecta,
  sandboxes,
  hooksCheckpointsAndPlans,
  sameModelDifferentHarness,
  aSpecAnAgentCanBuildFrom,
  passOrFail,
  theAgentThatEditedTheTest,
  reviewThePlan,
  aReviewerWithFreshEyes,
  aChainOfFreshWindows,
  theSimplestLoop,
  taskGraphs,
  timeHorizons,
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
  lightOrDark,
  anIssueToPrFactory,
  aBackgroundAgentPlatform,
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
