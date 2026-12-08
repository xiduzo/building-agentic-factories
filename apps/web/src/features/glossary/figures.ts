import type { Fact } from "@factories/curriculum/facts";
import {
  agent,
  app,
  check,
  contextWindow,
  decider,
  guardrail,
  harness,
  human,
  instructions,
  judge,
  machine,
  model,
  queue,
  repository,
  sandbox,
  script,
  setting,
  station,
  system,
  tool,
} from "@factories/scene/kit";
import type { NodePart } from "@factories/scene/model";

/**
 * What the glossary page adds to the words of GLOSSARY.md: the block that
 * the figures draw for a word, and products that are an example of it.
 * The keys are the terms of GLOSSARY.md, as written there.
 */

const HERE = { at: [0, 0] } as const;
const PART_FULL = 0.6;
const HALFWAY = 0.5;

/** The block the figures draw for a subject word. */
export const BLOCKS: Readonly<Record<string, NodePart>> = {
  Advice: instructions("advice", HERE),
  Agent: agent("agent", HERE),
  "Chat app": app("chat-app", HERE),
  Check: check("check", HERE),
  "Decision model": decider("decider", HERE),
  Context: contextWindow("context", { ...HERE, level: PART_FULL }),
  Guardrail: guardrail("guardrail", HERE),
  Harness: harness("harness", HERE),
  Judge: judge("judge", HERE),
  Model: model("model", HERE),
  "Planner and worker": agent("crew", { ...HERE, block: "crew" }),
  Review: human("review", HERE),
  Sandbox: sandbox("sandbox", HERE),
  Setting: setting("setting", { ...HERE, level: HALFWAY }),
  Skill: repository("skill", { ...HERE, block: "filebox" }),
  Station: station("station", HERE),
  "Ticket and queue": queue("queue", { ...HERE, level: PART_FULL }),
  Tool: tool("tool", { ...HERE, block: "envelope" }),
};

/** A product that is an example of a word. Its name is a fact: it ages. */
export interface Example extends Fact {
  /** What the product is, in the words of the course. */
  readonly note: string;
}

/** A product page that we read on the given day. */
const seen = (value: string, url: string, note: string): Example => ({
  asOf: "2026-12",
  note,
  reviewedAt: "2026-12-07",
  source: { read: "2026-12-07", standing: "primary", url },
  value,
  volatility: "fast",
});

/** Products that are an example of a subject word. */
export const EXAMPLES: Readonly<Record<string, readonly Example[]>> = {
  Connector: [
    seen(
      "Model Context Protocol",
      "https://modelcontextprotocol.io",
      "an open standard for connectors"
    ),
  ],
  Harness: [
    seen(
      "Claude Code",
      "https://claude.com/product/claude-code",
      "in a terminal, a desktop app, an editor or the web"
    ),
    seen(
      "OpenCode",
      "https://opencode.ai/docs/",
      "open source, in a terminal, a desktop app or the web"
    ),
    seen("Pi", "https://pi.dev", "a small harness that you extend yourself"),
  ],
  "Instruction file": [
    seen(
      "AGENTS.md",
      "https://agents.md",
      "an open format for an instruction file"
    ),
    seen(
      "CLAUDE.md",
      "https://code.claude.com/docs/en/memory",
      "the instruction file of one coding harness"
    ),
  ],
  Model: [
    seen(
      "Claude Fable",
      "https://www.anthropic.com/claude/fable",
      "a model that you call at a provider"
    ),
    seen(
      "Ollama",
      "https://ollama.com",
      "a program that runs open models on your own computer"
    ),
  ],
  Sandbox: [
    seen(
      "The sandbox of Claude Code",
      "https://code.claude.com/docs/en/sandboxing",
      "it limits the files and the network that commands can reach"
    ),
  ],
  Skill: [
    seen(
      "Agent Skills",
      "https://agentskills.io",
      "an open format: a folder with a SKILL.md file"
    ),
  ],
  "Sub-agent": [
    seen(
      "Subagents in Claude Code",
      "https://code.claude.com/docs/en/sub-agents",
      "each has its own context and gives back a summary"
    ),
  ],
};

/** A block of the figures that stands for no subject word of its own. */
export interface Extra {
  readonly meaning: string;
  readonly name: string;
  readonly part: NodePart;
}

export const EXTRAS: readonly Extra[] = [
  {
    meaning:
      "One person: you, a reviewer, an approver. A person can read work, steer an agent and give the yes that a guardrail waits for.",
    name: "Person",
    part: human("person", HERE),
  },
  {
    meaning:
      "A group of persons: a team, the customers, the persons who send requests.",
    name: "People",
    part: human("people", { ...HERE, block: "team" }),
  },
  {
    meaning:
      "Plain code that runs the same way every time: a rule, a router, a schedule, a step of a workflow. No model chooses what it does.",
    name: "Script",
    part: script("script", HERE),
  },
  {
    meaning:
      "A system outside the factory that the work comes from or goes into: a ticket system, a bank, a team chat.",
    name: "System",
    part: system("system", HERE),
  },
  {
    meaning: "A computer that work runs on: a laptop, a build machine.",
    name: "Machine",
    part: machine("machine", HERE),
  },
  {
    meaning:
      "A place where work or state stays: the code, a report, a record of results.",
    name: "Repository",
    part: repository("repository", HERE),
  },
];
