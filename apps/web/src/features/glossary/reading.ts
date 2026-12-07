/**
 * Where a learner can read more about a subject word: pages of other
 * people, each one opened and read on the given day. A page can move or
 * change, so the date stays with it. The keys are the terms of GLOSSARY.md,
 * as written there.
 */

/** One page to read, watch or work through. */
export interface Reading {
  /** Who made it: a person, a company, or the two. */
  readonly by: string;
  /** What the learner gets from it, in the words of the course. */
  readonly note: string;
  /** The day we opened the page and read it. */
  readonly read: string;
  /** The title, as the page gives it. */
  readonly title: string;
  readonly url: string;
}

const page = (
  title: string,
  by: string,
  url: string,
  note: string
): Reading => ({ by, note, read: "2026-12-07", title, url });

/** Pages that go deeper into one subject word. At most three for a word. */
export const READING: Readonly<Record<string, readonly Reading[]>> = {
  Agent: [
    page(
      "Building effective AI agents",
      "Anthropic",
      "https://www.anthropic.com/engineering/building-effective-agents",
      "when fixed steps in code are sufficient and when you need an agent, with the common patterns"
    ),
    page(
      "“Agent” may finally have a widely agreed definition",
      "Simon Willison",
      "https://simonwillison.net/2025/Sep/18/agents/",
      "why one short definition won: tools in a loop, for a goal"
    ),
  ],
  Call: [
    page(
      "Prompt caching",
      "Claude Platform Docs",
      "https://platform.claude.com/docs/en/build-with-claude/prompt-caching",
      "why a call that starts with the same text as an earlier call costs less"
    ),
  ],
  Compaction: [
    page(
      "Context Engineering for AI Agents: Lessons from Building Manus",
      "Manus",
      "https://manus.im/blog/Context-Engineering-for-AI-Agents-Lessons-from-Building-Manus",
      "what a team keeps in the context, what it moves to files, and why"
    ),
    page(
      "Advanced Context Engineering for Coding Agents",
      "HumanLayer",
      "https://github.com/humanlayer/advanced-context-engineering-for-coding-agents/blob/main/ace-fca.md",
      "compaction as a habit: research, plan, build, and a small context at each stage"
    ),
  ],
  Connector: [
    page(
      "Architecture overview",
      "Model Context Protocol",
      "https://modelcontextprotocol.io/docs/learn/architecture",
      "how a harness finds the tools of an outside system and sends requests to it"
    ),
    page(
      "Code execution with MCP",
      "Anthropic",
      "https://www.anthropic.com/engineering/code-execution-with-mcp",
      "what many connectors cost in the context, and one way to pay less"
    ),
  ],
  Context: [
    page(
      "Effective context engineering for AI agents",
      "Anthropic",
      "https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents",
      "the context as a budget: what to put in, what to keep out"
    ),
    page(
      "Context Rot",
      "Chroma",
      "https://www.trychroma.com/research/context-rot",
      "tests that show how replies get worse when a context grows"
    ),
  ],
  Eval: [
    page(
      "Demystifying evals for AI agents",
      "Anthropic",
      "https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents",
      "the parts of an eval and how to build your first one"
    ),
    page(
      "AI Evals: Everything You Need to Know",
      "Hamel Husain",
      "https://hamel.dev/blog/posts/evals-faq/",
      "answers to the questions that teams ask when they start with evals"
    ),
    page(
      "Why we no longer evaluate SWE-bench Verified",
      "OpenAI",
      "https://openai.com/index/why-we-no-longer-evaluate-swe-bench-verified/",
      "how a benchmark can stop being a good measure"
    ),
  ],
  Factory: [
    page(
      "The Five Levels: from Spicy Autocomplete to the Dark Factory",
      "Dan Shapiro",
      "https://www.danshapiro.com/blog/2026/01/the-five-levels-from-spicy-autocomplete-to-the-software-factory/",
      "a ladder of autonomy, from help with one line to a factory"
    ),
    page(
      "StrongDM Software Factory",
      "StrongDM",
      "https://factory.strongdm.ai/",
      "the rules and methods of a team whose people do not read the code"
    ),
    page(
      "Software Factories, Light and Dark",
      "Addy Osmani",
      "https://addyosmani.com/blog/software-factories/",
      "a factory with people in the loop and one without, and the cost of each"
    ),
  ],
  Guardrail: [
    page(
      "The lethal trifecta for AI agents",
      "Simon Willison",
      "https://simonwillison.net/2025/Jun/16/the-lethal-trifecta/",
      "the three abilities that are dangerous together, and why advice does not stop the attack"
    ),
    page(
      "Agents Rule of Two",
      "Meta",
      "https://ai.meta.com/blog/practical-ai-agent-security/",
      "a rule that says which abilities an agent can have together"
    ),
    page(
      "How we built Claude Code auto mode",
      "Anthropic",
      "https://www.anthropic.com/engineering/claude-code-auto-mode",
      "a guardrail in which a second model reads each action before it runs"
    ),
  ],
  Handoff: [
    page(
      "Effective harnesses for long-running agents",
      "Anthropic",
      "https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents",
      "what one session must write down so that the next one can continue"
    ),
  ],
  Harness: [
    page(
      "What I learned building an opinionated and minimal coding agent",
      "Mario Zechner",
      "https://mariozechner.at/posts/2025-11-30-pi-coding-agent/",
      "each decision in a small harness, and what the author left out"
    ),
    page(
      "Harness engineering",
      "OpenAI",
      "https://openai.com/index/harness-engineering/",
      "a team that wrote no code by hand, and what it built around the agents"
    ),
  ],
  "Instruction file": [
    page(
      "Best practices for Claude Code",
      "Claude Code Docs",
      "https://code.claude.com/docs/en/best-practices",
      "what to put into an instruction file and what to leave out"
    ),
  ],
  Judge: [
    page(
      "Using LLM-as-a-Judge For Evaluation: A Complete Guide",
      "Hamel Husain",
      "https://hamel.dev/blog/posts/llm-judge/",
      "how to make a judge that agrees with an expert"
    ),
    page(
      "Harness design for long-running apps",
      "Anthropic",
      "https://www.anthropic.com/engineering/harness-design-long-running-apps",
      "one agent builds and a second one judges, with criteria for taste"
    ),
  ],
  Line: [
    page(
      "Building a software factory for AI SDK",
      "Vercel",
      "https://vercel.com/blog/building-a-software-factory-for-ai-sdk",
      "the line of one open source project, and where its people stand"
    ),
  ],
  Loop: [
    page(
      "How to Build an Agent",
      "Thorsten Ball, Amp",
      "https://ampcode.com/how-to-build-an-agent",
      "the full loop in a small program, written step by step"
    ),
  ],
  Memory: [
    page(
      "How Claude remembers your project",
      "Claude Code Docs",
      "https://code.claude.com/docs/en/memory",
      "the files that one harness saves and loads into each session"
    ),
  ],
  Model: [
    page(
      "Transformers, the tech behind LLMs",
      "3Blue1Brown",
      "https://www.3blue1brown.com/lessons/gpt",
      "a video that draws what a model does to write one token"
    ),
    page(
      "Prompt caching: 10x cheaper LLM tokens, but how?",
      "Sam Rose, ngrok",
      "https://ngrok.com/blog/prompt-caching/",
      "an essay with figures that you can work: tokens, and the inside of a model"
    ),
    page(
      "Intro to Large Language Models",
      "Andrej Karpathy",
      "https://www.youtube.com/watch?v=zjkBMFhNj_g",
      "a talk of one hour: what a model is and how training makes it"
    ),
  ],
  "Planner and worker": [
    page(
      "Scaling long-running autonomous coding",
      "Cursor",
      "https://cursor.com/blog/scaling-agents",
      "why agents of equal rank failed, and planners with workers did not"
    ),
    page(
      "Building a C compiler with parallel Claudes",
      "Anthropic",
      "https://www.anthropic.com/engineering/building-c-compiler",
      "many agents on one large job, with tests that keep them on course"
    ),
  ],
  Review: [
    page(
      "Comprehension Debt",
      "Addy Osmani",
      "https://addyosmani.com/blog/comprehension-debt/",
      "what a team loses when work comes faster than people can read it"
    ),
  ],
  Run: [
    page(
      "Ralph Wiggum as a “software engineer”",
      "Geoffrey Huntley",
      "https://ghuntley.com/ralph/",
      "one agent that a plain script starts again and again, each run with a fresh context"
    ),
    page(
      "Task-Completion Time Horizons of Frontier AI Models",
      "METR",
      "https://metr.org/time-horizons/",
      "a measure of how long a task a model can complete, and how that grows"
    ),
    page(
      "Long-horizon agents and durable execution",
      "Kiran Prakash, martinfowler.com",
      "https://martinfowler.com/articles/durable-execution-agents.html",
      "how a task of days or weeks continues after a crash"
    ),
  ],
  Sandbox: [
    page(
      "Making Claude Code safer with sandboxing",
      "Anthropic",
      "https://www.anthropic.com/engineering/claude-code-sandboxing",
      "why a sandbox limits the files and the network, and what that makes safe"
    ),
  ],
  Setting: [
    page(
      "Effort",
      "Claude Platform Docs",
      "https://platform.claude.com/docs/en/build-with-claude/effort",
      "the setting that trades the quality of a reply for speed and price"
    ),
    page(
      "Structured outputs",
      "Claude Platform Docs",
      "https://platform.claude.com/docs/en/build-with-claude/structured-outputs",
      "the setting that gives a reply a fixed shape"
    ),
  ],
  Skill: [
    page(
      "Specification",
      "Agent Skills",
      "https://agentskills.io/specification",
      "the parts of a skill folder, and when each part goes into the context"
    ),
  ],
  Spec: [
    page(
      "Understanding Spec-Driven-Development: Kiro, spec-kit, and Tessl",
      "Birgitta Böckeler, martinfowler.com",
      "https://www.martinfowler.com/articles/exploring-gen-ai/sdd-3-tools.html",
      "a critical look at three ways to work from a spec"
    ),
  ],
  "Sub-agent": [
    page(
      "How we built our multi-agent research system",
      "Anthropic",
      "https://www.anthropic.com/engineering/multi-agent-research-system",
      "a lead agent that starts sub-agents to search, and what that costs"
    ),
    page(
      "Multi-Agents: What's Actually Working",
      "Cognition",
      "https://cognition.com/blog/multi-agents-working",
      "which uses of more than one agent work, from a team that first said no"
    ),
  ],
  "Ticket and queue": [
    page(
      "An open-source spec for Codex orchestration: Symphony",
      "OpenAI",
      "https://openai.com/index/open-source-codex-orchestration-symphony/",
      "a ticket system as the queue: each open ticket gets an agent"
    ),
  ],
  Token: [
    page(
      "Token counting",
      "Claude Platform Docs",
      "https://platform.claude.com/docs/en/build-with-claude/token-counting",
      "how to count the tokens of a context before you send it"
    ),
  ],
  Tool: [
    page(
      "Writing effective tools for AI agents",
      "Anthropic",
      "https://www.anthropic.com/engineering/writing-tools-for-agents",
      "how to name and describe a tool so that a model asks for it correctly"
    ),
    page(
      "Introducing advanced tool use",
      "Anthropic",
      "https://www.anthropic.com/engineering/advanced-tool-use",
      "ways to give an agent many tools and keep the context small"
    ),
  ],
  Window: [
    page(
      "Context windows",
      "Claude Platform Docs",
      "https://platform.claude.com/docs/en/build-with-claude/context-windows",
      "how a context fills the window turn by turn, with drawings"
    ),
  ],
};

/** Collections that lead to many more pages. They belong to no one word. */
export const COLLECTIONS: readonly Reading[] = [
  page(
    "Agentic Engineering Patterns",
    "Simon Willison",
    "https://simonwillison.net/guides/agentic-engineering-patterns/",
    "a guide that grows: habits and patterns for work with agents that write code"
  ),
  page(
    "12-Factor Agents",
    "HumanLayer",
    "https://github.com/humanlayer/12-factor-agents",
    "principles for agents that are reliable enough for customers"
  ),
  page(
    "Awesome Software Factories",
    "varun1505",
    "https://github.com/varun1505/awesome-software-factories",
    "a list of factories, with the posts and the code of the teams that built them"
  ),
];
