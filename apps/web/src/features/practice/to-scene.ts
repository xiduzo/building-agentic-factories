import { scene } from "@factories/scene/build";
import {
  agent,
  check,
  human,
  link,
  queue,
  repository,
} from "@factories/scene/kit";
import type { Scene } from "@factories/scene/model";
import type { FactoryConfig } from "@factories/simulator/config";
import type { FactoryState } from "@factories/simulator/simulate";

/** A queue this long is drawn as full. */
const FULL_QUEUE = 20;

const level = (count: number): number => Math.min(1, count / FULL_QUEUE);

/**
 * Draw the factory at one hour. The simulator knows nothing about drawing;
 * this is the one place that maps its state to a scene.
 */
export const toScene = (state: FactoryState, config: FactoryConfig): Scene => {
  const reviewed = config.reviewsPerDay > 0;
  return scene(
    queue("backlog", {
      at: [0, 0],
      label: "Backlog",
      level: level(state.backlog),
      note: String(state.backlog),
    }),
    agent("agents", {
      at: [1, 0],
      block: config.agents > 1 ? "crew" : "agent",
      highlight: state.working === config.agents,
      label: `Agents (${config.agents})`,
      note: `${state.working} busy`,
    }),
    check("checks", {
      at: [2, 0],
      label: "Checks",
      note: state.checking > 0 ? `${state.checking} waiting` : "",
    }),
    queue("review", {
      at: [3, 0],
      highlight: state.reviewing >= FULL_QUEUE,
      label: reviewed ? "Review queue" : "No review",
      level: level(state.reviewing),
      note: reviewed ? String(state.reviewing) : "",
      tone: state.reviewing >= FULL_QUEUE ? "red" : "neutral",
    }),
    human("reviewer", {
      at: [4, 0],
      block: "team",
      label: reviewed ? `Reviewers (${config.reviewsPerDay} a day)` : "Nobody",
    }),
    repository("main", {
      at: [5, 0],
      label: "Merged",
      note: `${state.merged} · ${state.escaped} with a defect`,
    }),
    link("start", "backlog", "agents"),
    link("check", "agents", "checks"),
    link("pass", "checks", "review"),
    link("read", "review", "reviewer", { dashed: !reviewed }),
    link("merge", "reviewer", "main")
  );
};
