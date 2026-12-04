# Single-agent building blocks: from chatbot to one reliable autonomous coding agent (state as of 4 December 2026)

Reading notes for the report writer:

- Every claim carries the date of its source. Items marked **[VOLATILE]** change within months (model names, prices, context sizes, spec versions, default settings). Re-check before publishing.
- Items marked **[SECONDARY]** come from blogs, aggregators or search summaries, not a primary source I opened. Treat as indicative.
- Much of the harness detail is taken from Claude Code docs because they were the most complete primary source I could open. Where I could verify another vendor (OpenAI Codex, Cursor, pi, MCP, A2A, AG-UI, Agent Skills, AGENTS.md) it is cited separately. Vendor disagreements are called out per section.
- For each concept the lesson fields are tagged: **Problem**, **Mechanism**, **Failure mode**, **Numbers / rules of thumb**.

---

## 1. LLM basics for builders: tokens, context window, statelessness, sampling, prompt caching, thinking budgets, structured output

### Takeaway

A model call is a stateless function over one token sequence: the harness resends the whole history every turn, everything (system prompt, tool definitions, tool results, thinking, output) shares one finite window, and quality degrades as that window fills even when it is far from full. By late 2026 the window is typically 1M tokens and "thinking budgets" have been replaced by an effort dial, so the binding constraints for a factory builder are cost (cache hit rate), attention (context rot) and determinism (structured output), not raw window size.

### Cited Findings

**Tokens and the context window**

- **Mechanism.** The context window is "all the text a language model can reference when generating a response, including the response itself", a "working memory" distinct from training data. Everything in the request counts: system prompt, every message (tool results, images, documents), tool definitions, plus the output and its thinking. (Docs read 2026-12-04.) — [Claude docs: Context windows](https://platform.claude.com/docs/en/build-with-claude/context-windows)
- **Numbers [VOLATILE].** 1M tokens is roughly 555k words or 2.5M Unicode characters on Anthropic's current tokenizer (introduced with Claude Opus 4.7); older models fit about 750k words in 1M tokens; 200k tokens is roughly 150k words. So the words-per-token ratio is a property of a tokenizer and changed between model generations. — [Claude docs: Models overview](https://platform.claude.com/docs/en/about-claude/models/overview)
- **Numbers [VOLATILE].** As of Dec 2026 Anthropic's current line-up (Claude Fable 5.2, Opus 5.5, Sonnet 5.5, Haiku 5.5) all list a 1M-token context window and 128K max output. List prices per million tokens: Fable 5.2 $8 in / $40 out; Opus 5.5 $4 / $20; Sonnet 5.5 $2 / $10; Haiku 5.5 from $0.10 / $0.50. Reliable knowledge cutoff for all four: June 2026. Older models still listed with 200K windows: Opus 4.5, Haiku 4.5. — [Claude docs: Models overview](https://platform.claude.com/docs/en/about-claude/models/overview)
- **Numbers [VOLATILE] [SECONDARY].** A September 2026 survey found fifteen of sixteen verifiable frontier models listing a 1M-token window; one snapshot lists GPT-6 at 1,050,000 tokens context, 128,000 max output, $10 / $50 per MTok (single source, verified 2026-09-08). Anthropic dropped its long-context surcharge during 2026; Google still tiers price by context length. — [PC Tech Mag, Sep 2026](https://pctechmag.com/2026/09/a-million-tokens-is-the-baseline-now-and-it-is-not-on-the-price-tag/); [developersdigest context windows](https://www.developersdigest.tech/models/context-window)
- **Failure mode: overflow.** If the input alone exceeds the window the API returns a 400 "prompt is too long". On Claude 4.5 models and newer, if input + `max_tokens` exceeds the window the request is accepted and generation stops with `stop_reason: "model_context_window_exceeded"`. Chat UIs may instead silently drop old turns "first in, first out". — [Claude docs: Context windows](https://platform.claude.com/docs/en/build-with-claude/context-windows)

**Statelessness**

- **Mechanism.** The server does not store the conversation; the harness appends each message and resends the full conversation including tool definitions on every call (Thorsten Ball, 15 Apr 2025). — [Amp: How to build an agent](https://ampcode.com/how-to-build-an-agent)
- **Mechanism.** "As the conversation advances through turns, each user message and assistant response accumulates within the context window, and previous turns are preserved completely." Each turn's output becomes part of the next turn's input. — [Claude docs: Context windows](https://platform.claude.com/docs/en/build-with-claude/context-windows)
- **Rule of thumb.** "Every request sends the whole conversation, so a session that's collected three unrelated tasks re-reads all three on every turn of the fourth." — [Claude Code best practices](https://code.claude.com/docs/en/best-practices)
- **Numbers.** Manus reports an average input-to-output token ratio of "around 100:1" for its agent and "around 50 tool calls on average" per task (18 Jul 2025). Agents are overwhelmingly input-bound. — [Manus: Context Engineering for AI Agents](https://manus.im/blog/Context-Engineering-for-AI-Agents-Lessons-from-Building-Manus)

**Context rot (why a bigger window is not the answer)**

- **Mechanism.** Chroma's "Context Rot" report (14 Jul 2025) evaluated 18 LLMs (including GPT-4.1, Claude 4, Gemini 2.5, Qwen3) and found models "do not use their context uniformly; instead, their performance grows increasingly unreliable as input length grows." — [Chroma: Context Rot](https://www.trychroma.com/research/context-rot)
- **Numbers.** In Chroma's LongMemEval experiment, focused prompts averaged about 300 tokens and full prompts about 113k tokens; models did significantly better on the focused ones. "Even a single distractor reduces performance relative to the baseline." Logically coherent haystacks hurt more than shuffled ones. — [Chroma: Context Rot](https://www.trychroma.com/research/context-rot)
- **Failure-mode flavour differs by vendor.** Claude Sonnet 4 / Opus 4 "tend to abstain when uncertain"; GPT models showed the highest hallucination rates, giving "confident but incorrect responses" with distractors present (July 2025 models; not re-tested on 2026 models in any source I found). — [Chroma: Context Rot](https://www.trychroma.com/research/context-rot)
- **Mechanism.** Anthropic's explanation (29 Sep 2025): every token attends to every other token, giving "n² pairwise relationships for n tokens"; LLMs have an "attention budget". Anthropic's API docs now state it as product fact: "more context isn't automatically better. As token count grows, accuracy and recall degrade, a phenomenon known as context rot." — [Anthropic: Effective context engineering](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents); [Claude docs: Context windows](https://platform.claude.com/docs/en/build-with-claude/context-windows)

**Prompt caching**

- **Problem.** Because the whole history is resent every turn, an agent pays for the same prefix again and again.
- **Mechanism.** Caching is prefix matching: a hit needs 100% identical content up to the cache breakpoint. Prefix order is `tools` → `system` → `messages`; a change at one level invalidates that level and everything after it. Up to 4 explicit breakpoints; automatic caching moves one breakpoint forward as the conversation grows; lookback is at most 20 blocks. Caching does not change output. — [Claude docs: Prompt caching](https://platform.claude.com/docs/en/build-with-claude/prompt-caching)
- **Numbers [VOLATILE].** Default TTL 5 minutes (refreshed free on each use), optional 1 hour. Write costs 1.25x base input (5-min) or 2x (1-hour). Read costs 0.1x base input as standard, 0.05x on Opus 5.5 / Sonnet 5.5, 0.025x on Fable 5.2 / 5.1. Minimum cacheable prompt is 512 tokens on the current generation and 1,024 to 4,096 on older ones. — [Claude docs: Prompt caching](https://platform.claude.com/docs/en/build-with-claude/prompt-caching)
- **Failure mode.** Anything that changes early in the prompt kills the cache: editing tool definitions invalidates tools + system + messages; toggling web search or citations invalidates system + messages; changing tool choice, images, thinking parameters or effort invalidates message blocks. Putting a breakpoint on content that changes every request (timestamps) causes a miss every time. — [Claude docs: Prompt caching](https://platform.claude.com/docs/en/build-with-claude/prompt-caching)
- **Rule of thumb.** Manus calls KV-cache hit rate "the single most important metric for a production-stage AI agent": keep the prefix stable, keep context append-only, serialize deterministically, and do not put a timestamp at the start of the system prompt. At the time (July 2025, Claude Sonnet) cached input was $0.30/MTok versus $3/MTok uncached, a 10x gap. — [Manus: Context Engineering for AI Agents](https://manus.im/blog/Context-Engineering-for-AI-Agents-Lessons-from-Building-Manus)
- **Rule of thumb.** Anthropic's harness guidance (2 Apr 2026): static content first, append updates as messages, do not switch models mid-session, use tool search so tool changes do not invalidate the cache. — [Claude blog: Harnessing Claude's intelligence](https://claude.com/blog/harnessing-claudes-intelligence)
- **Numbers [VOLATILE].** In Claude Code the prompt cache lasts about an hour on a subscription and five minutes on an API key; subagents get five minutes; `/compact` on a long session is itself a large request. — [Claude Code best practices](https://code.claude.com/docs/en/best-practices)

**Reasoning / thinking budgets: now an effort dial**

- **Changed quickly [VOLATILE].** The 2025 model of "set a `budget_tokens` thinking budget" is legacy. Anthropic: "Extended thinking is the manual thinking.type 'enabled' + budget_tokens mode on earlier models; it is deprecated on Claude Opus 4.6 and Claude Sonnet 4.6 and not accepted on later models." Current models use adaptive thinking ("lets the model decide how much to think, steered by effort"); on Fable 5.2 and Opus 5.5 it is always on. — [Claude docs: Models overview](https://platform.claude.com/docs/en/about-claude/models/overview)
- **Mechanism.** `effort` has five levels: low, medium, high, xhigh, max. It "affects all tokens in the response", including text, tool calls and thinking. "Effort is a behavioral signal, not a strict token budget." Lower effort means fewer, terser tool calls; higher effort means more tool calls, more planning and more verification. — [Claude docs: Effort](https://platform.claude.com/docs/en/build-with-claude/effort)
- **Numbers [VOLATILE].** API defaults: `high` on most models, `medium` on Opus 5.5 and Haiku 5.5. `xhigh` is described as for "long-running agentic and coding tasks (over 30 minutes) with token budgets in the millions". `max` "often" gives "only a small gain" at higher cost. Thinking tokens are a subset of `max_tokens`, billed as output. — [Claude docs: Effort](https://platform.claude.com/docs/en/build-with-claude/effort); [Claude docs: Context windows](https://platform.claude.com/docs/en/build-with-claude/context-windows)
- **Rule of thumb.** "Run an effort sweep on your own evals rather than carrying settings over" from a previous model; hold top-level effort constant inside a cached conversation because changing it can invalidate the cache. — [Claude docs: Effort](https://platform.claude.com/docs/en/build-with-claude/effort)
- **Rule of thumb.** In Claude Code, "phrases like `think step by step` or `be thorough` are ordinary prompt text rather than keywords. The main control for how hard Claude thinks is the effort level." — [Claude Code best practices](https://code.claude.com/docs/en/best-practices)
- **Mechanism.** Interleaved thinking (thinking between tool calls, after seeing tool results) is automatic with adaptive thinking. Thinking blocks must be returned unmodified with tool results; they carry cryptographic signatures. Newer models keep prior thinking blocks in context by default, older ones strip them. — [Claude docs: Context windows](https://platform.claude.com/docs/en/build-with-claude/context-windows)

**Structured output**

- **Problem.** Downstream code needs parseable output; a model asked nicely for JSON sometimes produces invalid JSON.
- **Mechanism.** Constrained decoding against a JSON Schema. Two forms on the Claude API: JSON outputs (`output_config.format`, "what Claude says") and strict tool use (`strict: true`, "how Claude calls your functions"). Guarantee: "Always valid: No JSON parsing errors. Type safe... No retries needed for schema violations." Status: stable on all listed platforms (Dec 2026). — [Claude docs: Structured outputs](https://platform.claude.com/docs/en/build-with-claude/structured-outputs)
- **Failure mode / limits.** First use of a schema adds latency while the grammar compiles (cached 24 hours). Unsupported schema features return a 400: recursive schemas, `oneOf`, `not`, numeric min/max, string length constraints, `additionalProperties` other than `false`. Changing the output format invalidates the prompt cache for that thread. — [Claude docs: Structured outputs](https://platform.claude.com/docs/en/build-with-claude/structured-outputs)
- **Framing.** 12-Factor Agents, Factor 4: "Tools are just structured outputs." A tool call is the model emitting JSON that deterministic code then acts on. — [HumanLayer: 12-factor-agents](https://github.com/humanlayer/12-factor-agents)

### Inferences

- The one-line model for learners: an LLM call is `f(all tokens so far) → next tokens`. Memory, tools, "sessions" and "agents" are all things the harness builds around that function.
- The scarce resource moved between 2025 and 2026. With 1M windows as the norm, running out of space is rare; paying for and being distracted by irrelevant tokens is the real constraint. Lessons should teach "attention budget" rather than "context limit".
- Cache discipline and context discipline pull the same way (stable prefix, append-only), except for compaction and tool-list changes, which help attention but break the cache. That trade-off is a good animated lesson.
- "Thinking budget" material older than about mid-2026 is out of date for Anthropic models. Teach effort as a dial that also changes how many tool calls the agent makes.

### Gaps

- **Sampling (temperature, top-p, seeds, determinism).** I did not open a primary source on sampling parameters this session, and several 2026 models restrict them. No sourced claim is made here; the writer needs a separate source (vendor API references).
- Structured-output failure cases on refusal or `max_tokens` truncation: the relevant doc section was past the fetched portion; unverified.
- OpenAI and Google equivalents of caching rules, effort levels and structured-output limits were not opened in primary form. The GPT-6 figures above are single-source secondary.
- No 2026 replication of the Chroma context-rot study on current 1M-window models was found.

---

## 2. From chat to agent: tool use, the agent loop, ReAct, stop conditions, workflows vs agents

### Takeaway

An agent is a model calling tools in a loop until a stop condition, and a working one fits in a few hundred lines; the industry definition converged on exactly that during 2025. The design choice that matters is how much control flow the model owns: workflows keep it in code (five named patterns), agents hand it to the model, and the standard advice is still to use the simplest thing that works.

### Cited Findings

**Tool use / function calling**

- **Mechanism.** The harness sends tool definitions (name, description, JSON Schema input) with the conversation. The model replies either with text or with a tool-use request. The harness executes the tool and sends the result back as a new message. The model never executes anything itself. — [Amp: How to build an agent](https://ampcode.com/how-to-build-an-agent)
- **Mechanism.** Nobody tells the model when to call a tool; it "uses it when it thinks it'll help solve the task" (Thorsten Ball, 15 Apr 2025). — [Amp: How to build an agent](https://ampcode.com/how-to-build-an-agent)
- **Framing.** Tools are a contract between deterministic software and a non-deterministic caller, which may call the tool, answer from memory, ask a question, or misuse it (Anthropic, 11 Sep 2025). — [Anthropic: Writing effective tools for agents](https://www.anthropic.com/engineering/writing-tools-for-agents)

**The agent loop**

- **Definition.** Simon Willison (18 Sep 2025): "An LLM agent runs tools in a loop to achieve a goal." He credits Anthropic with settling on "tools in a loop"; "to achieve a goal" means the loop has a stopping condition. Short-term memory is just the conversation history; long-term memory is "an extra set of tools". — [Simon Willison: agents definition](https://simonwillison.net/2025/Sep/18/agents/)
- **Definition.** Anthropic (19 Dec 2024): agents are "typically just LLMs using tools based on environmental feedback in a loop". — [Anthropic: Building effective agents](https://www.anthropic.com/engineering/building-effective-agents)
- **Numbers.** Thorsten Ball: a code-editing agent is "an LLM, a loop, and enough tokens", built in "less than 400 lines of code, most of which is boilerplate", with three tools (`read_file`, `list_files`, `edit_file`). The edit tool is plain string replacement (`old_str` must match exactly once). — [Amp: How to build an agent](https://ampcode.com/how-to-build-an-agent)
- **Numbers.** A July 2026 source-code study of eleven coding harnesses closes with "a 90-line minimum-viable-harness scaffold". — [arXiv 2609.00006](https://arxiv.org/abs/2609.00006)
- **Loop steps (for animation).** 1) read user input; 2) append to conversation; 3) send full conversation + tool definitions; 4) append and print the reply; 5) if the reply contains a tool request, run it, append the result, go to 3; otherwise wait for the user. — [Amp: How to build an agent](https://ampcode.com/how-to-build-an-agent)

**ReAct**

- ReAct (Yao et al., 2022) is the academic ancestor of the loop: interleave reasoning ("thought") with actions and observations. — [arXiv 2210.03629](https://arxiv.org/abs/2210.03629) (not re-opened this session; see Gaps)
- Modern form: interleaved thinking lets the model "think between tool calls, including after it receives tool results"; automatic with adaptive thinking on 2026 Claude models. — [Claude docs: Context windows](https://platform.claude.com/docs/en/build-with-claude/context-windows)

**Stop conditions**

- **Mechanism.** Natural stop: the model replies without a tool call. Anthropic also notes "it's also common to include stopping conditions (such as a maximum number of iterations) to maintain control." — [Anthropic: Building effective agents](https://www.anthropic.com/engineering/building-effective-agents)
- **Failure mode.** "Claude stops when the work looks done. If it has nothing to run that tells it whether the work actually is done, 'looks done' is all it has to go on." — [Claude Code best practices](https://code.claude.com/docs/en/best-practices)
- **Mechanism, ladder of strictness (Claude Code, Dec 2026).** (a) prompt: "keep going until they pass", model decides; (b) `/goal <condition>`: a separate model checks the condition after every turn; (c) `Stop` hook: a script runs when the agent tries to end its turn and exit code 2 sends it back to work; (d) a reviewer that did not write the code. Hard caps: `--max-turns`, `--max-budget-usd`. — [Claude Code best practices](https://code.claude.com/docs/en/best-practices)
- **Numbers [VOLATILE].** If a Stop hook blocks eight stops in a row with no tool call between them, Claude Code overrides the block and ends the turn (configurable). — [Claude Code best practices](https://code.claude.com/docs/en/best-practices)

**Workflows vs agents (Anthropic, "Building effective agents", 19 Dec 2024)**

- **Definitions.** "Workflows are systems where LLMs and tools are orchestrated through predefined code paths." Agents are systems where "LLMs dynamically direct their own processes and tool usage." The building block is the augmented LLM: "an LLM enhanced with augmentations such as retrieval, tools, and memory." — [Anthropic: Building effective agents](https://www.anthropic.com/engineering/building-effective-agents)
- **Prompt chaining.** "Decomposes a task into a sequence of steps, where each LLM call processes the output of the previous one." Use for cleanly decomposable tasks; trades latency for accuracy. — same source
- **Routing.** "Classifies an input and directs it to a specialized followup task." Use when input categories are better handled separately. — same source
- **Parallelization.** Sectioning ("breaking a task into independent subtasks run in parallel") and voting ("running the same task multiple times to get diverse outputs"). — same source
- **Orchestrator-workers.** "A central LLM dynamically breaks down tasks, delegates them to worker LLMs, and synthesizes their results." Use when subtasks cannot be predicted in advance. — same source
- **Evaluator-optimizer.** "One LLM call generates a response while another provides evaluation and feedback in a loop." Use when there are clear evaluation criteria and iteration measurably helps. — same source
- **When not to use agents.** "We recommend finding the simplest solution possible, and only increasing complexity when needed. This might mean not building agentic systems at all." Autonomy brings higher cost and compounding errors. — same source
- **Three principles.** Maintain simplicity; "prioritize transparency by explicitly showing the agent's planning steps"; carefully craft the agent-computer interface (ACI). — same source
- **Dating note.** The page itself notes much of the tooling has changed since December 2024. — same source

**Vendor-neutral counterweight: 12-Factor Agents (HumanLayer, Dex Horthy, 2025)**

- Thesis: good production agents "are comprised of mostly just software", deterministic code with LLM steps at key points. Teams reach a "70-80% quality bar" with a framework and then find "80% isn't good enough for most customer-facing features." — [HumanLayer: 12-factor-agents](https://github.com/humanlayer/12-factor-agents)
- The twelve factors: 1 Natural Language to Tool Calls; 2 Own your prompts; 3 Own your context window; 4 Tools are just structured outputs; 5 Unify execution state and business state; 6 Launch/Pause/Resume with simple APIs; 7 Contact humans with tool calls; 8 Own your control flow; 9 Compact Errors into Context Window; 10 Small, Focused Agents; 11 Trigger from anywhere, meet users where they are; 12 Make your agent a stateless reducer. Honourable mention 13: Pre-fetch all the context you might need. — [HumanLayer: 12-factor-agents](https://github.com/humanlayer/12-factor-agents)

### Inferences

- The lesson sequence writes itself: chatbot (one call) → tool call (one round trip) → loop (repeat until no tool call) → stop conditions (who decides "done"?). The "done" question is where reliability is won or lost and deserves its own lesson.
- The workflow/agent distinction is about who owns control flow. The 2026 harness trend (see section 5) puts deterministic control around a model-driven loop, so real systems are hybrids: an agent loop inside, workflow gates outside.
- Evaluator-optimizer is the single-agent seed of everything in the long-running section (separate reviewer, sprint contracts).

### Gaps

- ReAct paper details are cited from prior knowledge of a well-known paper; the URL was not re-opened this session. The writer should verify exact wording before quoting.
- No primary OpenAI or Google statement of the agent definition was opened. Willison notes OpenAI uses several definitions.
- The 12-factor repo has no clear publication date on the page (references from March to April 2025).

---

## 3. Tools and protocols: tool design, MCP, code execution, CLI vs MCP, computer use, A2A / AG-UI / ACP, AGENTS.md

### Takeaway

Tool quality (few, well-described, token-frugal tools) moves agent performance more than prompt wording, and the 2026 consensus is that tool definitions should be loaded lazily. MCP won as the tool-connection standard and was rebuilt as a stateless protocol in its 2026-07-28 spec, but its two chronic problems, context bloat and prompt-injection exposure, are why CLIs, code execution and Skills keep gaining ground beside it.

### Cited Findings

**Tool design ("writing tools for agents", Anthropic, 11 Sep 2025; ACI appendix, 19 Dec 2024)**

- **Problem.** Wrapping every API endpoint as a tool gives the agent too many low-value choices and floods context. "More tools don't always lead to better outcomes." — [Anthropic: Writing effective tools for agents](https://www.anthropic.com/engineering/writing-tools-for-agents)
- **Mechanism: consolidate.** Prefer `search_contacts` over `list_contacts`; `schedule_event` instead of `list_users` + `list_events` + `create_event`; `get_customer_context` instead of three lookups. — same source
- **Mechanism: namespacing.** Prefix by service and resource (`asana_search`, `asana_projects_search`); prefix versus suffix naming had "non-trivial effects" on evals and varies by model. — same source
- **Mechanism: return meaning, not IDs.** Avoid `uuid`, `mime_type`; resolving UUIDs to natural-language names reduced hallucination. Offer a `response_format` enum (`concise` / `detailed`); in the example a detailed response was 206 tokens against 72 concise. — same source
- **Numbers.** Claude Code restricts tool responses to 25,000 tokens by default (Sept 2025 figure, **[VOLATILE]**). Use pagination, filtering, truncation with sensible defaults. — same source
- **Mechanism: errors.** Error responses should give specific, actionable fixes rather than "opaque error codes or tracebacks". — same source
- **Mechanism: descriptions.** Describe the tool as you would "to a new hire on your team"; use unambiguous parameter names (`user_id`, not `user`). Tool-description refinements helped Claude Sonnet 3.5 reach state of the art on SWE-bench Verified. — same source
- **Rule of thumb.** "Poka-yoke your tools. Change the arguments so that it is harder to make mistakes." Example: the model made mistakes with relative paths, so the tool was changed to require absolute paths. "We actually spent more time optimizing our tools than the overall prompt." — [Anthropic: Building effective agents](https://www.anthropic.com/engineering/building-effective-agents)
- **Evaluation loop.** Prototype, generate realistic tasks needing many tool calls, run in a simple while-loop, track accuracy / runtime / number of calls / tokens / tool errors, read raw transcripts, keep a held-out test set. Claude-optimized Slack and Asana MCP servers beat human-written ones on held-out sets. — [Anthropic: Writing effective tools for agents](https://www.anthropic.com/engineering/writing-tools-for-agents)
- **Numbers (advanced tool use, 24 Nov 2025).** Tool-use examples "improved accuracy from 72% to 90% on complex parameter handling"; guidance is 1 to 5 realistic examples per tool. — [Anthropic: Advanced tool use](https://www.anthropic.com/engineering/advanced-tool-use)
- **Cache-safe tool restriction.** Manus: do not add or remove tools mid-task (it breaks the cache and confuses the model); "rather than removing tools, it masks the token logits during decoding." — [Manus: Context Engineering for AI Agents](https://manus.im/blog/Context-Engineering-for-AI-Agents-Lessons-from-Building-Manus)

**Model Context Protocol: architecture (docs for spec 2026-07-28, read 2026-12-04) [VOLATILE]**

- **Problem.** Every app-to-tool integration was bespoke; MCP standardizes how an AI application gets tools and context from external programs.
- **Participants.** Host (the AI application, e.g. Claude Code, VS Code) creates one MCP client per MCP server. Local servers over stdio usually serve one client; remote servers over Streamable HTTP serve many. — [MCP: Architecture overview](https://modelcontextprotocol.io/docs/learn/architecture)
- **Layers.** Data layer is JSON-RPC 2.0; transport layer is stdio or Streamable HTTP (HTTP POST with optional Server-Sent Events; OAuth recommended). — same source
- **Server primitives.** Tools ("executable functions that AI applications can invoke"), Resources ("data sources that provide contextual information"), Prompts ("reusable templates"). Methods: `tools/list`, `tools/call`, `resources/list`, `resources/read`, `prompts/list`, `prompts/get`. A tool has `name`, `title`, `description`, `inputSchema`. — same source
- **Client primitive.** Elicitation (server asks the user for input or confirmation). — same source
- **Scope limit.** "MCP focuses solely on the protocol for context exchange—it does not dictate how AI applications use LLMs or manage the provided context." — same source

**MCP: the 2026-07-28 spec changes [VOLATILE]**

- **Headline.** "MCP is transforming from a bidirectional stateful protocol into a request/response stateless protocol." Described by Anthropic as the fifth spec release. — [MCP blog: 2026-07-28 release](https://blog.modelcontextprotocol.io/posts/2026-07-28/); [Claude blog: Bringing MCP 2026-07-28 to Claude](https://claude.com/blog/bringing-mcp-2026-07-28-to-claude)
- **Handshake and sessions removed** (SEP-2575, SEP-2567): `initialize` / `initialized` and the `Mcp-Session-Id` header are retired. Every request carries protocol version, client identity and capabilities in `_meta`. — [MCP blog: 2026-07-28 release](https://blog.modelcontextprotocol.io/posts/2026-07-28/)
- **Discovery.** New `server/discover` request; servers must implement it, clients may skip it. The response is cacheable (`ttlMs`, `cacheScope`). — [MCP: Architecture overview](https://modelcontextprotocol.io/docs/learn/architecture)
- **Header-based routing** (SEP-2243): Streamable HTTP requests must include `Mcp-Method` and `Mcp-Name` so gateways can route and meter without parsing bodies. — [MCP blog: 2026-07-28 release](https://blog.modelcontextprotocol.io/posts/2026-07-28/)
- **Multi Round-Trip Requests** (SEP-2322) replace server-initiated requests: "the server returns `resultType: "input_required"` along with the requests it needs answered." — same source
- **Cacheable lists** (SEP-2549): `tools/list`, `prompts/list`, `resources/list`, `resources/read` gain `ttlMs` and `cacheScope`; list order is deterministic. — same source
- **Authorization hardening:** RFC 9207 `iss` validation (SEP-2468); client credentials bound to issuer (SEP-2352); Dynamic Client Registration deprecated in favour of Client ID Metadata Documents. — same source
- **Extensions framework:** Tasks (SEP-2663, moved out of experimental core; durable handle + polling), MCP Apps, Enterprise Managed Authorization. — same source
- **Deprecations:** Roots, Sampling, Logging (SEP-2577) and the legacy HTTP+SSE transport. "They still work, and they'll keep working for at least twelve months." Replacements: pass paths via tool parameters; call LLM provider APIs directly; log to stderr or OpenTelemetry. — [MCP blog: 2026-07-28 release](https://blog.modelcontextprotocol.io/posts/2026-07-28/); [MCP: Architecture overview](https://modelcontextprotocol.io/docs/learn/architecture)
- **State after statelessness.** Servers that need state mint an explicit handle from a tool and have the model pass it back as an argument **[SECONDARY]**. — [Cloudflare: The next generation of MCP](https://blog.cloudflare.com/mcp-v2/)
- **Timeline.** Previous release 2025-11-25; release candidate frozen 21 May 2026; final 28 July 2026 **[SECONDARY for RC date]**. — [The New Stack: MCP release candidate](https://thenewstack.io/mcp-release-candidate-rewrite/)
- **Governance.** Anthropic donated MCP to the Agentic AI Foundation (AAIF) under the Linux Foundation in December 2025 **[SECONDARY]**. — [AAIF](https://aaif.io/blog/mcp-2026-changes-the-rules)

**MCP registry [VOLATILE]**

- The official MCP Registry launched in preview on 8 September 2025 with no durability guarantees. — [MCP blog: Registry preview](https://blog.modelcontextprotocol.io/posts/2025-09-08-mcp-registry-preview/)
- I found no announcement of general availability. Server counts conflict: one May 2026 report says 9,652 registered servers, another May 2026 tracker says about 2,000 **[SECONDARY, conflicting]**. — [dev.to: MCP hits 10k servers](https://dev.to/gentic_news/mcp-hits-10k-servers-97m-monthly-sdk-downloads-by-may-2026-1jbk); [Digital Applied tracker](https://www.digitalapplied.com/blog/mcp-server-ecosystem-tracker-50-servers-cataloged-2026)

**MCP problem 1: context bloat**

- **Numbers.** Five MCP servers (58 tools) use "approximately 55K tokens before the conversation even starts"; Anthropic has seen tool definitions consume "134K tokens before optimization" (24 Nov 2025). — [Anthropic: Advanced tool use](https://www.anthropic.com/engineering/advanced-tool-use)
- **Numbers.** Playwright MCP: 21 tools, 13.7k tokens. Chrome DevTools MCP: 26 tools, 18k tokens. "7-9% of your context window gone before you even start working" (Mario Zechner, 30 Nov 2025, against a 200k window). — [Mario Zechner: pi coding agent](https://mariozechner.at/posts/2025-11-30-pi-coding-agent/)
- **Fix: tool search / deferred loading.** Tools marked `defer_loading: true` stay out of context until searched for: "an 85% reduction in token usage". Tool-selection accuracy rose from 49% to 74% (Opus 4) and 79.5% to 88.1% (Opus 4.5). Use when definitions exceed 10K tokens or there are 10+ tools. — [Anthropic: Advanced tool use](https://www.anthropic.com/engineering/advanced-tool-use)
- **Fix: lazy loading in Cursor.** Cursor syncs tool descriptions to a folder and gives the agent only names up front; an A/B test "reduced total agent tokens by 46.9%" in runs that called an MCP tool (6 Jan 2026). — [Cursor: Dynamic context discovery](https://cursor.com/blog/dynamic-context-discovery)
- **Spec-level.** MCP docs now point clients that federate many servers to "progressive tool discovery rather than loading every tool upfront". — [MCP: Architecture overview](https://modelcontextprotocol.io/docs/learn/architecture)

**Code execution with MCP (Anthropic, 4 Nov 2025)**

- **Problem.** Two costs of direct tool calling: definitions loaded up front, and "every intermediate result must pass through the model" (a 2-hour meeting transcript copied between tools adds about 50,000 tokens). — [Anthropic: Code execution with MCP](https://www.anthropic.com/engineering/code-execution-with-mcp)
- **Mechanism.** Present MCP servers as a code API on a filesystem (`servers/google-drive/getDocument.ts`, one file per tool). The agent reads only the definitions it needs and writes code that calls tools, filters data and loops inside a sandbox. — same source
- **Numbers.** "Reduces the token usage from 150,000 tokens to 2,000 tokens—a time and cost saving of 98.7%." With a 10,000-row sheet, "the agent sees five rows instead of 10,000." — same source
- **Numbers (programmatic tool calling, 24 Nov 2025).** Average usage "dropped from 43,588 to 27,297 tokens, a 37% reduction on complex research tasks"; 20+ tool calls in one code block removes 19+ inference passes. — [Anthropic: Advanced tool use](https://www.anthropic.com/engineering/advanced-tool-use)
- **Numbers.** Letting Claude write code to filter its own tool outputs raised Opus 4.6 BrowseComp accuracy from 45.3% to 61.6% (2 Apr 2026). — [Claude blog: Harnessing Claude's intelligence](https://claude.com/blog/harnessing-claudes-intelligence)
- **Failure mode / cost.** "Running agent-generated code requires a secure execution environment with appropriate sandboxing." Cloudflare calls the same idea "Code Mode". — [Anthropic: Code execution with MCP](https://www.anthropic.com/engineering/code-execution-with-mcp)

**CLI vs MCP debate (2026)**

- **Trigger [SECONDARY].** Eric Holmes's "MCP is dead, long live the CLI" hit the top of Hacker News on 28 Feb 2026; Perplexity's CTO said they were deprecating MCP internally in favour of REST APIs and CLIs. — [Firecrawl: MCP vs CLI](https://firecrawl.dev/blog/mcp-vs-cli)
- **Numbers [SECONDARY, vendor blogs].** ScaleKit benchmark: 75 head-to-head comparisons; a simple GitHub task used 1,365 tokens via CLI against 44,026 via MCP. — [MindStudio: MCP vs CLI token costs](https://www.mindstudio.ai/blog/mcp-vs-cli-ai-agents-token-costs-when-to-use)
- **Counter-position [SECONDARY].** With lazy loading or code mode the context cost "drops to nearly zero"; the real axis is "eager versus lazy", not MCP versus CLI. Suggested split: CLI for the inner loop (local dev), MCP for the outer loop (CI, multi-user, enterprise auth). — [Descope: MCP vs CLI](https://www.descope.com/blog/post/mcp-vs-cli); [PubNub](https://www.pubnub.com/blog/mcp-vs-cli-context-window-cost-blocks-ai); [Firecrawl](https://firecrawl.dev/blog/mcp-vs-cli)
- **Vendor positions (primary).** Claude Code docs: "If that system has a CLI, that's usually the easiest way in... For a CLI it hasn't seen before, pointing it at `--help` is enough. For systems without a CLI, there's MCP." Connected servers "add their tool names and instructions to the context even when you're not using them". — [Claude Code best practices](https://code.claude.com/docs/en/best-practices)
- **Vendor positions (primary).** pi ships no MCP support at all: "MCP servers are overkill for most use cases"; alternative is CLI tools with a README the agent reads on demand. — [Mario Zechner: pi coding agent](https://mariozechner.at/posts/2025-11-30-pi-coding-agent/)
- **Why CLIs work.** "Bash wasn't designed for building agents, but it's a tool that Claude knows how to use." Claude 3.5 Sonnet reached 49% on SWE-bench Verified in late 2024 with only bash and a text editor tool. — [Claude blog: Harnessing Claude's intelligence](https://claude.com/blog/harnessing-claudes-intelligence)
- **Adoption data point.** In the eleven-harness source study (July 2026), SKILL.md-style skills are in 9 of 11 systems and MCP in 8 of 11. — [arXiv 2609.00006](https://arxiv.org/abs/2609.00006)

**MCP problem 2: security**

- **The lethal trifecta (Simon Willison, 16 Jun 2025).** An agent is exploitable when it combines "access to your private data", "exposure to untrusted content" and "the ability to externally communicate". Root cause: "LLMs are unable to reliably distinguish the importance of instructions based on where they came from." — [Simon Willison: The lethal trifecta](https://simonwillison.net/2025/Jun/16/the-lethal-trifecta/)
- **Why MCP worsens it.** MCP "encourages users to mix and match tools from different sources that can do different things." — same source
- **Rule of thumb.** Guardrail products advertising "95% of attacks" caught: "95% is very much a failing grade" in security. The only reliable user-side defence is not combining all three legs. Developer-side: once untrusted input is ingested, constrain the agent so that input cannot trigger consequential actions (design patterns paper; Google DeepMind CaMeL). — same source
- **Attack classes [SECONDARY].** Tool poisoning (instructions hidden in tool descriptions/metadata; OWASP MCP03:2025), rug pulls (a tool changes after approval). Cloud Security Alliance published whitepapers in May and July 2026; a March 2026 arXiv paper tests seven MCP clients. Known early incidents: the GitHub MCP server prompt injection (May 2025) and the Supabase/Cursor incident (July 2025). — [CSA: MCP tool poisoning and rug pulls](https://labs.cloudsecurityalliance.org/research-rb/csa-whitepaper-mcp-security-tool-poisoning-20260506-csa-styl/); [arXiv 2603.22489](https://arxiv.org/html/2603.22489v1); [UpGuard: MCP security incidents](https://upguard.com/blog/mcp-security-incidents)
- **Harness response.** Claude Code's auto-mode classifier by default blocks "actions that look driven by content Claude read rather than by you" and "sensitive data sent to external endpoints". — [Claude Code best practices](https://code.claude.com/docs/en/best-practices)

**Computer use / browser use [VOLATILE]**

- OSWorld-Verified (369 tasks on real desktop and web apps; human baseline cited at about 72%): late-2026 leaderboards put the best models around 85 to 86% (Claude Fable 5 / Mythos 5 at 85%, Qwen3.8 Max at 86.1% as of 29 Oct 2026); one unverified entry claims 90.2%. Leaderboards disagree and OSWorld 2.0 (108 long-horizon workflows) is not comparable **[SECONDARY]**. — [BenchLM: OSWorld-Verified](https://www.benchlm.ai/benchmarks/osworld-verified); [XLANG: OSWorld-Verified](https://xlang.ai/blog/osworld-verified)
- **Role in a coding agent.** A browser is the agent's eyes for verification: prompting Claude to use browser automation and test "as a human user would" markedly improved end-to-end correctness; known blind spot at the time: browser-native alert modals via Puppeteer MCP (26 Nov 2025). — [Anthropic: Effective harnesses for long-running agents](https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents)
- OpenAI wired Codex to Chrome DevTools and made the app bootable per git worktree so the agent could reproduce bugs and validate fixes (11 Feb 2026). — [OpenAI: Harness engineering](https://openai.com/index/harness-engineering/)

**Other protocols: the three-layer picture [VOLATILE]**

- **Layering (AG-UI docs).** Agent ↔ tools and data: MCP (originated by Anthropic). Agent ↔ agent: A2A (originated by Google). Agent ↔ user interface: AG-UI. — [AG-UI: Introduction](https://docs.ag-ui.com/introduction)
- **A2A.** "An open standard for communication between AI agents." Agent Card at `/.well-known/agent-card.json`; Tasks with states (Submitted, Working, Completed); Artifacts; "Opaque Execution: Agents collaborate without exposing their internal logic, memory, or proprietary tools." MCP tools are "typically stateless and perform specific, predefined functions"; A2A agents talk "as agents (or as users)". — [A2A: What is A2A](https://a2a-protocol.org/latest/topics/what-is-a2a/)
- **A2A timeline.** Donated by Google to the Linux Foundation (June 2025); v1.0 shipped March 2026; 150+ supporting organizations by April 2026; moved into the Agentic AI Foundation in August 2026. — [AAIF: A2A joins AAIF](https://aaif.io/blog/a2a-joins-aaif); [Linux Foundation press release](https://linuxfoundation.org/press/a2a-protocol-surpasses-150-organizations-lands-in-major-cloud-platforms-and-sees-enterprise-production-use-in-first-year); [Axios, 17 Aug 2026](https://axios.com/2026/08/17/a2a-agentic-ai-foundation-open-ai-standards)
- **AG-UI.** "An open, lightweight, event-based protocol that standardizes how AI agents connect to user-facing applications"; born from CopilotKit's partnership with LangChain and CrewAI; builds on HTTP and WebSockets; first-party support listed for Microsoft Agent Framework, Google ADK, AWS Strands, Mastra, Pydantic AI, LlamaIndex and others. — [AG-UI: Introduction](https://docs.ag-ui.com/introduction)
- **"ACP" is two different things. Flag this for learners.** (1) IBM's Agent Communication Protocol was merged into A2A and is winding down **[SECONDARY]**. (2) Zed's Agent Client Protocol (launched August 2025 with Google's Gemini CLI as first integration; JetBrains joined; ACP Registry launched January 2026; "over 25 agents" by March 2026) connects any coding agent to any editor. — [The Register, 30 Jan 2026](https://www.theregister.com/2026/01/30/agnetic_ai_protocols_mcp_utcp_a2a_etc/); [Zed: ACP](https://zed.dev/acp); [Zed: ACP Registry](https://zed.dev/blog/acp-registry)
- In the eleven-harness study, (Zed's) ACP appears in six systems, where it takes on a third role: "harness hosting". — [arXiv 2609.00006](https://arxiv.org/abs/2609.00006)

**AGENTS.md**

- **What.** An open plain-Markdown format: "Think of AGENTS.md as a README for agents." No required fields. Used by "over 60k open-source projects" (page read 2026-12-04, **[VOLATILE]**). Now "stewarded by the Agentic AI Foundation" under the Linux Foundation. — [agents.md](https://agents.md/)
- **Supported by** (as listed): Codex, Jules, Factory, Aider, goose, opencode, Zed, Warp, VS Code, Devin, Junie, Amp, Cursor, RooCode, Gemini CLI, Kilo Code, GitHub Copilot coding agent, Windsurf, Augment Code and others. — [agents.md](https://agents.md/)
- **Rules.** Nested files allowed; "the closest AGENTS.md to the edited file wins; explicit user chat prompts override everything." Recommended sections: project overview, build and test commands, code style, testing instructions, security considerations. — [agents.md](https://agents.md/)
- **Claude Code interop [VOLATILE].** Claude Code reads `AGENTS.md` directly since v2.1.277, by default only when no `CLAUDE.md` exists in the working directory or above; a setting loads both. Before that the advice was to import it from `CLAUDE.md`. — [Claude Code docs: Memory](https://code.claude.com/docs/en/memory)

### Inferences

- A clean teaching frame for the CLI/MCP/code-execution/Skills argument is "eager versus lazy context": every approach that wins loads definitions and data only when needed. MCP's own 2026 spec (cacheable lists, progressive discovery) moved the same way.
- The MCP 2026-07-28 release is a breaking conceptual change: any 2025 diagram showing an `initialize` handshake, sessions, sampling or roots is now wrong or deprecated. Lessons should teach "every request is self-describing".
- The security lesson should be capability-based, not filter-based: draw the three trifecta legs and show that removing one leg (sandbox network off, read-only credentials, no untrusted input) is the fix.
- By late 2026 the standards landscape is consolidated under one body (AAIF / Linux Foundation hosts MCP, A2A and AGENTS.md), which makes a vendor-neutral curriculum easier.

### Gaps

- No primary source for an MCP Registry GA or a reliable server count.
- CLI-vs-MCP benchmark numbers are all vendor or community blogs; no peer-reviewed comparison was found. I did not open Eric Holmes's original post.
- Specific 2026 MCP security incidents: sources found are taxonomies and roundups; I could not verify named 2026 incidents from primary reports.
- Computer-use numbers come from third-party leaderboards that disagree; the official OSWorld leaderboard was not opened. OpenAI and Google computer-use product specifics were not researched.
- AG-UI event list and A2A transport bindings (gRPC/REST) not confirmed from the pages fetched.

---

## 4. Context engineering: context rot, compaction, just-in-time retrieval, agentic search vs RAG, notes and memory, sub-agent isolation, progressive disclosure, Skills, instruction files

### Takeaway

Context engineering is choosing which tokens the model sees at each step: "find the smallest set of high-signal tokens that maximize the likelihood of your desired outcome." The working toolkit in 2026 is: keep always-loaded instructions short, let the agent fetch the rest just in time (search, files, Skills), push bulky work into sub-agents that return summaries, write state to files, and compact or reset before quality drops.

### Cited Findings

**Definition and principle (Anthropic, 29 Sep 2025)**

- "Context engineering refers to the set of strategies for curating and maintaining the optimal set of tokens"; it is "the natural progression of prompt engineering". Guiding principle: "find the smallest set of high-signal tokens that maximize the likelihood of your desired outcome." — [Anthropic: Effective context engineering](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents)
- System prompts should sit at the "right altitude", the "Goldilocks zone between two common failure modes" (brittle hard-coded logic versus vague guidance). Tools should be "self-contained, robust to error, and extremely clear"; a common failure is "bloated tool sets". — same source
- What makes a context bad, in order of severity (HumanLayer, Aug 2025): "Incorrect Information", "Missing Information", "Too much Noise". — [HumanLayer: Advanced context engineering for coding agents](https://github.com/humanlayer/advanced-context-engineering-for-coding-agents/blob/main/ace-fca.md)

**Context rot** (see section 1 for the Chroma numbers)

- **Rule of thumb.** HumanLayer's "frequent intentional compaction": "keeping utilization in the 40%-60% range (depends on complexity of the problem)". Stated against the roughly 170k usable window of 2025 models; no source restates it for 1M windows. — [HumanLayer: Advanced context engineering](https://github.com/humanlayer/advanced-context-engineering-for-coding-agents/blob/main/ace-fca.md)
- **Rule of thumb.** After two failed corrections, clear and re-prompt: "a third correction mostly adds to a conversation that already contains two failed attempts for Claude to keep re-reading." — [Claude Code best practices](https://code.claude.com/docs/en/best-practices)

**Compaction**

- **Mechanism.** "Compaction is the practice of taking a conversation nearing the context window limit, summarizing its contents" and restarting with the summary. "The art of compaction lies in the selection of what to keep versus what to discard." Lightest form: "tool result clearing". — [Anthropic: Effective context engineering](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents)
- **Product state [VOLATILE].** Claude API: server-side compaction (beta, Claude 4.6+ models) plus context editing (tool-result clearing, thinking-block clearing). Claude Code auto-compacts before the window fills; `/compact <focus>` steers it; the rewind menu can "summarize from here" or "summarize up to here". — [Claude docs: Context windows](https://platform.claude.com/docs/en/build-with-claude/context-windows); [Claude Code docs: Checkpointing](https://code.claude.com/docs/en/checkpointing)
- **Failure mode.** Detail is lost. Instructions given only in conversation (for example "don't push") "can be lost during context compaction". Mitigation: a `SessionStart` hook with a `compact` matcher re-injects critical context after every compaction; CLAUDE.md-type files are reloaded rather than summarized. — [Claude Code docs: Permission modes](https://code.claude.com/docs/en/permission-modes); [Claude Code docs: Hooks guide](https://code.claude.com/docs/en/hooks-guide)
- **Failure mode.** Compaction "doesn't give the agent a clean slate"; a context reset (fresh agent plus structured handoff) does, at the cost of orchestration, tokens and latency (24 Mar 2026). — [Anthropic: Harness design for long-running apps](https://www.anthropic.com/engineering/harness-design-long-running-apps)
- **Numbers: capability is model-dependent.** With the same compaction setup on BrowseComp, Sonnet 4.5 stayed flat at 43% regardless of compaction budget, Opus 4.5 reached 68%, Opus 4.6 reached 84%. — [Claude blog: Harnessing Claude's intelligence](https://claude.com/blog/harnessing-claudes-intelligence)
- **Cursor's variant.** On summarization the agent gets a reference to the full chat-history file and can search it to recover dropped detail. — [Cursor: Dynamic context discovery](https://cursor.com/blog/dynamic-context-discovery)
- **Manus's variant.** "Restorable compression": drop the content but keep the URL or file path so it can be re-fetched. — [Manus: Context Engineering for AI Agents](https://manus.im/blog/Context-Engineering-for-AI-Agents-Lessons-from-Building-Manus)

**Just-in-time retrieval and progressive disclosure**

- **Mechanism.** "Rather than pre-processing all relevant data up front, agents built with the 'just in time' approach" keep lightweight references (paths, queries, links) and load data at runtime with tools. Progressive disclosure "allows agents to incrementally discover relevant context through exploration." Hybrid (some up front, rest on demand) is often best. — [Anthropic: Effective context engineering](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents)
- **Cursor's "dynamic context discovery" (6 Jan 2026).** Five techniques: long tool outputs written to files (agent uses `tail`); chat history as a file during summarization; Agent Skills; MCP tools loaded on demand (46.9% token reduction); terminal sessions synced to files. Files are a "simple and powerful primitive". — [Cursor: Dynamic context discovery](https://cursor.com/blog/dynamic-context-discovery)
- **OpenAI's version (11 Feb 2026).** A giant instruction file failed; AGENTS.md was cut to about 100 lines and used as "a table of contents" pointing into a structured `docs/` directory. "Anything it can't access in-context while running effectively doesn't exist." — [OpenAI: Harness engineering](https://openai.com/index/harness-engineering/)

**Agentic search vs RAG / embeddings: vendors disagree**

- **For agentic search.** Across roughly four million lines of code in eleven harnesses (Claude Code, Codex CLI, Gemini CLI, Mistral Vibe, OpenHands, Aider, Mini-SWE-Agent, Hermes, Pi, OpenCode, OpenClaw), "none retrieves code using vector embeddings"; the field relies on "deterministic retrieval" (grep, glob, file reads) (July 2026). — [arXiv 2609.00006](https://arxiv.org/abs/2609.00006)
- **For embeddings.** Cursor (6 Nov 2025) reports semantic search gives "on average 12.5% higher accuracy in answering questions (6.5%–23.5% depending on the model)" and a 0.3% rise in code retention in an A/B test; its agent uses both, and "the combination of these two leads to the best outcomes." — [Cursor: Semantic search](https://cursor.com/blog/semsearch)
- **Failure mode of grep-only search.** Agents wrongly conclude code does not exist when a ripgrep search misses, then re-implement it; Ralph prompts say "don't assume it's not implemented", search first. — [Geoffrey Huntley: Ralph](https://ghuntley.com/ralph/)
- **Middle ground.** Claude Code offers code-intelligence (LSP) plugins so the agent can "jump straight to a definition instead of reading through many files". — [Claude Code best practices](https://code.claude.com/docs/en/best-practices)

**Note-taking and memory files**

- **Mechanism.** Structured note-taking: "the agent regularly writes notes persisted to memory outside of the context window" (e.g. a `NOTES.md`), and reads them back after a reset. Example: Claude playing Pokémon tracks "for the last 1,234 steps I've been training my Pokémon in Route 1". — [Anthropic: Effective context engineering](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents)
- **Mechanism: recitation.** Manus rewrites a `todo.md` as the task proceeds, "reciting its objectives into the end of the context" to keep goals in recent attention; "file system as the ultimate context". — [Manus: Context Engineering for AI Agents](https://manus.im/blog/Context-Engineering-for-AI-Agents-Lessons-from-Building-Manus)
- **Rules of thumb (Manus).** Keep the wrong stuff in (failed actions and stack traces help the model avoid repeats); do not get few-shotted ("the more uniform your context, the more brittle your agent becomes"). — same source
- **Numbers: memory quality improves with the model.** A memory folder lifted Sonnet 4.5 on BrowseComp-Plus from 60.4% to 67.2%. In Pokémon after 14,000 steps Sonnet 3.5 had 31 memory files, many redundant; Opus 4.6 had 10 organized files plus a distilled learnings file. — [Claude blog: Harnessing Claude's intelligence](https://claude.com/blog/harnessing-claudes-intelligence)
- **Product: two kinds of memory in Claude Code [VOLATILE].** CLAUDE.md files (you write: instructions, loaded every session) versus auto memory (the agent writes: learnings; first 200 lines or 25KB of `MEMORY.md` loaded per session; per repository). — [Claude Code docs: Memory](https://code.claude.com/docs/en/memory)

**Instruction files (CLAUDE.md / AGENTS.md)**

- **Problem.** Each session starts with a fresh context; the agent re-discovers the same facts every time.
- **Mechanism.** Files in the directory hierarchy above the working directory load at launch; subdirectory files load on demand when the agent works there. Scopes: managed (organization), project, user, local. `@path` imports up to four hops deep (imports do not reduce context cost). Path-scoped rules in `.claude/rules/` load only for matching files. — [Claude Code docs: Memory](https://code.claude.com/docs/en/memory)
- **Failure mode.** "Claude treats CLAUDE.md files as context, not enforced configuration." "Longer files consume more context and reduce adherence." Contradictory instructions: "Claude may pick one arbitrarily." — [Claude Code docs: Memory](https://code.claude.com/docs/en/memory)
- **Numbers.** Target under 200 lines per CLAUDE.md (Claude Code); about 100 lines for AGENTS.md (OpenAI's team). — [Claude Code docs: Memory](https://code.claude.com/docs/en/memory); [OpenAI: Harness engineering](https://openai.com/index/harness-engineering/)
- **Rule of thumb: what belongs in the file.** "Only write down what Claude can't find by reading the repo, or what it would otherwise spend time rediscovering every session." Test: could it find this by reading the code, and would it actually look? If both yes, leave it out. Include: exact test / typecheck / lint commands, misleading spots in the code, decisions not in the repo, "anything you've had to correct twice already". — [Claude Code best practices](https://code.claude.com/docs/en/best-practices)
- **Rule of thumb.** "If you keep adding emphasis to a CLAUDE.md line and Claude still misses it, that's a sign the line belongs in a hook." — [Claude Code best practices](https://code.claude.com/docs/en/best-practices)

**Agent Skills (SKILL.md)**

- **Problem.** Procedural knowledge (how the team does a release) is too long to keep in always-loaded instructions and too specific for the model to know.
- **Mechanism: three-level progressive disclosure.** (1) Metadata, about 100 tokens: `name` and `description` loaded at startup for all skills. (2) Instructions, under 5,000 tokens recommended: the full `SKILL.md` body loaded when the skill is activated. (3) Resources: files in `scripts/`, `references/`, `assets/` loaded only when needed. — [Agent Skills specification](https://agentskills.io/specification)
- **Format.** A directory with a `SKILL.md` holding YAML frontmatter + Markdown. Required: `name` (max 64 chars, lowercase letters, digits, hyphens, must match directory name) and `description` (max 1024 chars, says what it does and when to use it). Optional: `license`, `compatibility` (max 500 chars), `metadata`, `allowed-tools` (experimental). Keep `SKILL.md` under 500 lines; keep file references one level deep. Validator: `skills-ref validate`. — [Agent Skills specification](https://agentskills.io/specification)
- **Failure mode.** A vague description ("Helps with PDFs.") means the skill never triggers; the description is the only thing the model sees up front. — [Agent Skills specification](https://agentskills.io/specification)
- **Adoption.** Open standard; in 9 of 11 studied harnesses by July 2026, ahead of MCP (8 of 11). Cursor supports it and lets the agent find skills by grep and semantic search. — [arXiv 2609.00006](https://arxiv.org/abs/2609.00006); [Cursor: Dynamic context discovery](https://cursor.com/blog/dynamic-context-discovery)
- **Control.** In Claude Code, `disable-model-invocation: true` makes a skill user-only (for side effects such as cutting a release); the same rule applies as for CLAUDE.md: "only write down what Claude can't find on its own". — [Claude Code best practices](https://code.claude.com/docs/en/best-practices)

**Sub-agent context isolation**

- **Mechanism.** A sub-agent runs in "its own context window with a custom system prompt, specific tool access"; it "doesn't see your conversation history"; only its result returns. Anthropic: sub-agents return "a condensed, distilled summary of its work (often 1,000-2,000 tokens)". — [Claude Code docs: Subagents](https://code.claude.com/docs/en/sub-agents); [Anthropic: Effective context engineering](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents)
- **Rule of thumb.** "Subagents are about context control", "not about playing house and anthropomorphizing roles"; most common use is finding, searching and summarizing in a fresh window. — [HumanLayer: Advanced context engineering](https://github.com/humanlayer/advanced-context-engineering-for-coding-agents/blob/main/ace-fca.md)
- **Costs.** Tokens (each sub-agent sends its own requests) and sometimes time ("a fresh subagent first has to gather context your conversation already had"). "You get parallelism or a fresh pair of eyes out of it, but not a smarter answer." — [Claude Code best practices](https://code.claude.com/docs/en/best-practices)
- **Dissent.** pi has no sub-agent tool: "You have zero visibility into what that sub-agent does"; parallel sub-agents for feature work are "an anti-pattern in my book". — [Mario Zechner: pi coding agent](https://mariozechner.at/posts/2025-11-30-pi-coding-agent/)
- **Numbers.** Opus 4.6's own sub-agent spawning improved BrowseComp results by 2.8% over the best single-agent runs. — [Claude blog: Harnessing Claude's intelligence](https://claude.com/blog/harnessing-claudes-intelligence)

### Inferences

- A useful taxonomy for lessons, by when context enters the window: always loaded (system prompt, instruction file, skill descriptions, tool names) / loaded on trigger (skill body, path-scoped rules, nested instruction files, deferred tools) / fetched by the agent (search, file reads, notes) / kept out (sub-agent work, code-execution intermediates) / removed (tool-result clearing, compaction, reset).
- The grep-versus-embeddings disagreement is real but narrow: the open harnesses all chose no index; Cursor measured a gain from adding one on top of grep. "Agentic search first, index as an optional accelerator" is a fair neutral summary.
- Instruction files are advisory, not enforcement. This is the single most common misunderstanding to correct, and it sets up the hooks/permissions lesson.
- Several 2025 rules of thumb (40-60% utilization, "170k window") were calibrated on 200k-window models. The principle carries over; the numbers have not been re-measured.

### Gaps

- No primary Anthropic statement was opened on why Claude Code chose agentic search over a vector index (often attributed to Boris Cherny); the search for it returned nothing usable.
- No public measurement of instruction-file length versus adherence was found; the 200-line and 100-line figures are vendor guidance.
- Memory systems beyond file-based memory (vector memory products, the Claude API memory tool's details) were not researched in depth.
- Agent Skills governance and versioning details (who stewards agentskills.io) were not on the spec page.

---

## 5. Harness engineering: what a harness is, system prompts, permissions, hooks, sandboxing, checkpoints, plan mode, sub-agents, commands, plugins, SDKs, the bitter lesson, benchmark variance

### Takeaway

"Agent = model + harness": the harness is the loop, tools, context management, safety controls, orchestration and extension points around the model, and in 2026 it became a platform in its own right. The core design rule is to separate what the model decides (prompts, instruction files, skills) from what the harness enforces (hooks, deny rules, sandbox), and to keep deleting scaffolding as models improve, because the same model scores several points differently in different harnesses.

### Cited Findings

**What a harness is**

- **Definition.** "An agent harness is the software scaffolding around a model" (Anthropic, 2 Apr 2026). — [Claude blog: Harnessing Claude's intelligence](https://claude.com/blog/harnessing-claudes-intelligence)
- **Definition.** An agent is "a model plus a harness", where the harness is the runtime connecting the LLM to the world through a loop, tools, context management, safety controls, orchestration and extension surfaces. The study maps seven canonical subsystems, 13 cross-cutting observations, 29 recurring design patterns, 18 recommendations (July 2026). — [arXiv 2609.00006](https://arxiv.org/abs/2609.00006)
- **Finding.** Across eleven systems "no runtime imports a general-purpose agentic framework"; they use hand-rolled async loops. Thesis: "in the first half of 2026, the coding harness moved from being a tool to being a platform"; "convergence turning into imitation"; behavioural policy is "moving from prompt prose into configuration". — [arXiv 2609.00006](https://arxiv.org/abs/2609.00006)
- **Systems studied** (a usable vendor-neutral list): Claude Code, Codex CLI, Gemini CLI, Mistral Vibe, OpenHands, Aider, Mini-SWE-Agent, Hermes, Pi, OpenCode, OpenClaw. — [arXiv 2609.00006](https://arxiv.org/abs/2609.00006)
- **Practice term.** OpenAI's "harness engineering" (11 Feb 2026): "Humans steer. Agents execute." The engineer's job becomes designing environments, specifying intent and building feedback loops. — [OpenAI: Harness engineering](https://openai.com/index/harness-engineering/)

**Deterministic vs non-deterministic instructions (the organizing idea)**

- "Non-deterministic: you write the instruction, and Claude (the model) reads it... there's no guarantee that it'll follow your instructions. Deterministic: you configure the instruction, and Claude Code (the harness) has to execute this." — [Claude Code best practices](https://code.claude.com/docs/en/best-practices)
- Pairs: what to do (prompt / CLAUDE.md / skills versus hooks); what it can touch (auto-mode classifier versus deny rules, strict sandbox, managed settings); when it is done (asking for evidence, `/goal` versus tests, typecheck, Stop hook, CI); spend (effort versus `--max-turns`, `--max-budget-usd`); last word (the agent's summary versus branch protection and a human approver). — same source
- **Rule of thumb.** "Most of the time, you want Claude to decide." Keep the enforced set small: "If you ever find yourself at forty of them, most are probably preferences." — same source

**System prompts**

- Minimal end: "pi's system prompt and tool definitions together come in below 1000 tokens" with four tools (read, write, edit, bash) (30 Nov 2025). — [Mario Zechner: pi coding agent](https://mariozechner.at/posts/2025-11-30-pi-coding-agent/)
- Critique of the maximal end: Claude Code "has turned into a spaceship with 80% of functionality I have no use for"; "the system prompt and tools also change" on every release, changing model behaviour underneath users. — same source
- Sub-agent definitions are a Markdown file whose body "becomes the system prompt". — [Claude Code docs: Subagents](https://code.claude.com/docs/en/sub-agents)

**Permission modes [VOLATILE]**

- **Problem.** Asking for approval on every action is safe but unusable: "after the tenth prompt you start approving without reading, and nothing moves while you're away from the keyboard." Approving everything "only makes sense in a disposable container." — [Claude Code best practices](https://code.claude.com/docs/en/best-practices)
- **Claude Code's six modes.** `default`/manual (prompts for edits, commands, network); `acceptEdits`; `plan` (read and explore, no source edits until the plan is approved); `auto` (everything, with a background classifier); `dontAsk` (anything that would prompt is denied; for CI); `bypassPermissions` (containers and VMs only). Deny rules block in every mode. — [Claude Code docs: Permission modes](https://code.claude.com/docs/en/permission-modes)
- **Auto mode mechanism.** "A separate classifier model reviews actions before they run and blocks the ones it judges risky"; default classifier is Claude Sonnet 5. Blocks by default: `curl | bash`, sending sensitive data out, production deploys and migrations, force push, `git reset --hard`, `terraform destroy`, mass cloud deletion, merging unapproved PRs. — same source
- **Numbers.** Auto mode falls back to prompting after 3 blocks in a row or 20 in total. Since Claude Code v2.1.283, interactive terminal and VS Code sessions start in `auto` by default; headless `claude -p` and the Agent SDK default to manual. — same source
- **Failure mode.** "Auto mode reduces permission prompts but does not guarantee safety." It "is a classifier model judging each action rather than a hard rule"; "your 'never' rules belong in deny rules or hooks." — [Claude Code docs: Permission modes](https://code.claude.com/docs/en/permission-modes); [Claude Code best practices](https://code.claude.com/docs/en/best-practices)
- **Rule matching edge.** "Rules match tool calls, not intent": a `Read(.env)` deny does not stop a script that opens the file; a `WebFetch` domain deny does nothing about `curl` unless the sandbox is on. — [Claude Code best practices](https://code.claude.com/docs/en/best-practices)
- **OpenAI Codex equivalent [VOLATILE].** Two orthogonal dials: `sandbox_mode` (`read-only`, `workspace-write`, `danger-full-access`) and `approval_policy` (`on-request`, `never`; `untrusted` no longer selectable), plus `approvals_reviewer` (`user` or `auto_review`, a reviewer agent). "Automatic review, when available, doesn't change the sandbox boundary." — [OpenAI Codex docs: Sandboxing](https://learn.chatgpt.com/docs/sandboxing)
- **Vendor difference.** pi: "runs in full YOLO mode and assumes you know what you're doing", no permission prompts. — [Mario Zechner: pi coding agent](https://mariozechner.at/posts/2025-11-30-pi-coding-agent/)

**Sandboxing**

- **Problem.** Permission rules judge a command before it runs; they cannot contain what the running process does.
- **Mechanism (Claude Code).** "A boundary that the operating system enforces around the shell commands Claude runs." macOS: Seatbelt. Linux / WSL2: bubblewrap, with socat relaying network traffic. Native Windows: unsandboxed. Off by default; `/sandbox` to enable. — [Claude Code docs: Sandboxing](https://code.claude.com/docs/en/sandboxing)
- **Two layers, both needed.** Filesystem isolation (writes limited to the working directory, temp dir and added dirs) and network isolation (a local proxy checks each hostname against `allowedDomains`, which start empty). Without filesystem isolation a command can write shell startup files to widen its own access; without network isolation it can exfiltrate. — same source
- **Failure modes.** Reads are allowed by default across most of the machine, "including credential files such as `~/.ssh` and `~/.aws/credentials`"; deny them explicitly. Built-in file tools, hooks and local MCP servers run outside the sandbox. An "unsandboxed retry" escape hatch exists unless strict mode is on. — same source
- **Principle.** The sandbox "holds regardless of what the model chose to run"; commands inside the sandbox can be auto-approved. — same source
- **Codex.** macOS Seatbelt; Linux/WSL2 bubblewrap; native Windows sandbox; "the default permissions mode applies sandboxing automatically"; `workspace-write` is "the default low-friction mode for local work". — [OpenAI Codex docs: Sandboxing](https://learn.chatgpt.com/docs/sandboxing)
- **Vendor difference.** Codex sandboxes by default; Claude Code's OS sandbox is opt-in and its default safety layer is the auto-mode classifier (as of the docs read 2026-12-04). — [OpenAI Codex docs: Sandboxing](https://learn.chatgpt.com/docs/sandboxing); [Claude Code docs: Sandboxing](https://code.claude.com/docs/en/sandboxing)

**Hooks**

- **Definition.** "Hooks are user-defined shell commands. Claude Code runs them at specific points in its lifecycle, which gives you deterministic control: certain actions always happen rather than relying on the LLM to choose to run them." — [Claude Code docs: Hooks guide](https://code.claude.com/docs/en/hooks-guide)
- **Events (as named in the guide, Dec 2026) [VOLATILE].** PreToolUse, PostToolUse, PostToolUseFailure, UserPromptSubmit, Stop, StopFailure, SubagentStart, SubagentStop, SessionStart, SessionEnd, PreCompact, PostCompact, Notification, PermissionRequest, PermissionDenied, InstructionsLoaded, ConfigChange, CwdChanged, FileChanged, WorktreeCreate, Elicitation, TaskCreated, TaskCompleted, TeammateIdle. — same source
- **Handler types.** `command` (shell), `http`, `mcp_tool`, `prompt` (single-turn LLM check), `agent` (multi-turn, experimental). Prompt and agent hooks ask another model, so they are not deterministic. — [Claude Code docs: Hooks guide](https://code.claude.com/docs/en/hooks-guide); [Claude Code best practices](https://code.claude.com/docs/en/best-practices)
- **Mechanism.** Exit code 2 blocks the action; stderr is fed back to the model as the reason. `onFailure: "block"` blocks if the hook itself crashes. — same sources
- **Canonical examples.** PostToolUse on `Edit|Write` runs the formatter; PreToolUse blocks edits under `migrations/`; a Stop hook runs the typecheck and refuses to let the turn end until it passes; SessionStart with a `compact` matcher re-injects context after compaction. — same sources

**Checkpoints / rewind**

- **Mechanism.** Every user prompt creates a checkpoint of files edited by the agent's file tools; `/rewind` or Esc Esc restores code, conversation or both, or summarizes part of the conversation. Snapshots kept for the 100 most recent checkpoints per session and about 30 days. — [Claude Code docs: Checkpointing](https://code.claude.com/docs/en/checkpointing)
- **Failure modes.** A file changed only by a Bash command is not tracked; most sub-agent edits are not restored; external changes to tracked files can be overwritten on restore. "Checkpoints are designed for quick, session-level recovery" and are not a replacement for version control. — same source
- **Why it matters.** It "makes it low-risk to try the bolder approach first and rewind if it doesn't work out." — [Claude Code best practices](https://code.claude.com/docs/en/best-practices)

**Plan mode**

- **Mechanism.** The agent "reads files, runs shell commands to explore, and writes a plan, but does not edit your source"; edits stay blocked until the plan is approved. Entered with Shift+Tab, `/plan`, or `--permission-mode plan`. — [Claude Code docs: Permission modes](https://code.claude.com/docs/en/permission-modes)
- **Dissent.** pi: "does not and will not have a built-in plan mode"; keep the plan in a `PLAN.md` file for observability. — [Mario Zechner: pi coding agent](https://mariozechner.at/posts/2025-11-30-pi-coding-agent/)

**Sub-agents (harness mechanics) [VOLATILE]**

- Built-ins: Explore (search; no Edit/Write), Plan, general-purpose. Custom: `.claude/agents/<name>.md` with `name`, `description`, optional `tools`, `model`, `permissionMode`, `maxTurns`, `isolation`, etc. Tool restriction is "enforced by Claude Code rather than requested in a prompt". — [Claude Code docs: Subagents](https://code.claude.com/docs/en/sub-agents); [Claude Code best practices](https://code.claude.com/docs/en/best-practices)
- Nesting up to three layers by default; background by default; a "fork" inherits the parent conversation instead of starting fresh; `isolation: worktree` gives a sub-agent its own git worktree. — [Claude Code docs: Subagents](https://code.claude.com/docs/en/sub-agents)

**Slash commands, skills, plugins**

- In Claude Code, user-invoked commands and Skills have converged: a skill at `.claude/skills/<name>/SKILL.md` is run with `/<name>`. Plugins "package skills, agents, hooks, and MCP servers". — [Claude Code best practices](https://code.claude.com/docs/en/best-practices); [Claude Agent SDK overview](https://code.claude.com/docs/en/agent-sdk/overview)

**Agent SDKs [VOLATILE]**

- **Claude Agent SDK.** "The same tools, agent loop, and context management that power Claude Code, programmable in Python and TypeScript"; it runs the Claude Code binary. Includes built-in tools, hooks, sub-agents, MCP, permissions, sessions, skills, plugins. Formerly the Claude Code SDK. Alternatives from the same vendor: Client SDK (you write the loop, or use the beta tool runner) and Managed Agents (Anthropic hosts the harness and sandbox). — [Claude Agent SDK overview](https://code.claude.com/docs/en/agent-sdk/overview)
- **Others [SECONDARY].** OpenAI Agents SDK: minimal, implicit agent loop, handoffs. Google ADK: reached GA with v2.0 on 19 May 2026, moving from a hierarchical agent executor to a graph-based engine. LangGraph: 1.0 GA, explicit graph edges. Vercel AI SDK: TypeScript, provider-agnostic. MCP ships natively in OpenAI's SDK, Google ADK, Microsoft's framework, LangGraph, Strands and Mastra. — [dev.to: OpenAI Agents SDK vs Google ADK vs LangGraph 2026](https://dev.to/pockit_tools/openai-agents-sdk-vs-google-adk-vs-langgraph-in-2026-the-definitive-framework-showdown-583g); [Composio comparison](https://composio.dev/content/claude-agents-sdk-vs-openai-agents-sdk-vs-google-adk)
- **Tension.** Framework vendors sell abstraction; the eleven shipped coding harnesses use none; 12-Factor says "own your prompts", "own your context window", "own your control flow". — [arXiv 2609.00006](https://arxiv.org/abs/2609.00006); [HumanLayer: 12-factor-agents](https://github.com/humanlayer/12-factor-agents)

**The bitter lesson for harnesses**

- **Principle.** "Every component in a harness encodes an assumption about what the model can't do on its own", and those assumptions go stale (24 Mar 2026). — [Anthropic: Harness design for long-running apps](https://www.anthropic.com/engineering/harness-design-long-running-apps)
- **Three patterns (2 Apr 2026).** (1) Use what the model already knows (bash, text editor). (2) Strip the harness: ask "what can I stop doing?" (3) Set boundaries carefully: design for cache, typed tools where you need to gate/render/audit, reversibility as the criterion for what to gate. — [Claude blog: Harnessing Claude's intelligence](https://claude.com/blog/harnessing-claudes-intelligence)
- **Worked example.** Sonnet 4.5 had "context anxiety" so resets were added; with Opus 4.5 the behaviour disappeared and the resets became "dead weight". — same source
- **Docs now say it.** Claude Code best practices has a section on advice "that current models have made unnecessary", and `/doctor prompt-audit` flags "instructions that were written for older models". — [Claude Code best practices](https://code.claude.com/docs/en/best-practices)
- **Counter-point.** The space of useful harness combinations "doesn't shrink as models improve. Instead, it moves." — [Anthropic: Harness design for long-running apps](https://www.anthropic.com/engineering/harness-design-long-running-apps)

**Why benchmarks vary by harness**

- **Infrastructure noise.** Anthropic ran Terminal-Bench 2.0 with model and harness fixed across six resource configurations: a 3x resource ceiling cut infrastructure error rates from 5.8% to 2.1% (p < 0.001). — [Anthropic: Infrastructure noise](https://www.anthropic.com/engineering/infrastructure-noise)
- **Same model, different harness [SECONDARY].** Terminal-Bench 2.1: GPT-5.5 scored 83.1% in Codex and 78.0% in Terminus 2 (5.1 points); Opus 4.7 scored 68.9% in Claude Code and 66.1% in Terminus 2 (2.8 points). A May 2026 arXiv paper reports that changing only the harness moved Terminal-Bench 2 pass@1 from 69.7% to 77.0%. — [alphaXiv 2605.23950: Stop Comparing LLM Agents Without Disclosing the Harness](https://www.alphaxiv.org/abs/2605.23950); [ICML 2026: The Scaffold Effect in Coding Agents](https://icml.cc/virtual/2026/82739)
- **Outlier claim [SECONDARY, single source].** An open-source agent (Dirac) reportedly scored 65.2% on Terminal-Bench 2.0 with Gemini 3 Flash Preview against Google's own 47.8% run on the same model. — [AI Realist substack](https://msukhareva.substack.com/p/how-a-small-open-model-beat-a-frontier)
- **Disclosure problem [SECONDARY].** The Terminal-Bench 4.0 board has 35 rows and 23 models, and no model was tested under a second harness. — [Towards AI: Terminal-Bench 4.0 ranks 35 setups](https://pub.towardsai.net/terminal-bench-4-0-ranks-35-setups-not-23-models-b2c8e62ea927)
- **Minimal harnesses hold up.** Zechner noted Terminus 2, a minimal tmux-based agent, "holding its own against agents with far more sophisticated tooling" (Nov 2025). — [Mario Zechner: pi coding agent](https://mariozechner.at/posts/2025-11-30-pi-coding-agent/)

### Inferences

- The clearest single diagram for this module: a table with two columns, "model decides" and "harness enforces", and rows for instructions, access, done-ness, spend, final say. Every harness feature slots into one cell.
- Defence in depth for one agent has four layers, from soft to hard: instruction file → classifier/approval → permission rules and hooks → OS sandbox/container. Each lesson can show what gets past the layer above.
- Vendors disagree on defaults more than on mechanisms: Codex defaults to an OS sandbox, Claude Code to a model classifier, pi to nothing. Feature lists are converging (the study calls it imitation).
- A benchmark number is a property of the (model, harness, effort, infrastructure) tuple. Typical same-model harness gaps in the cited data are about 3 to 7 points, comparable to the gap between adjacent model generations.
- "Bitter lesson" does not mean "no harness": scaffolding that compensates for model weakness should shrink, while scaffolding that provides verification, boundaries and state does not.

### Gaps

- Cursor, Amp, OpenCode, Gemini CLI and Aider were not individually researched from primary docs; their coverage here is via the arXiv eleven-system abstract (I read only the abstract, not the paper) and AGENTS.md support lists. Amp and Cursor are not among the eleven studied systems.
- OpenAI Agents SDK, Google ADK, LangGraph and Vercel AI SDK details are secondary only; the ADK 2.0 GA date and LangGraph 1.0 claims need primary confirmation.
- Terminal-Bench same-model comparisons come from secondary analyses; I could not confirm which of two May 2026 arXiv papers (2605.23950 or 2605.27922) carries the 69.7% → 77.0% figure.
- The "84% fewer permission prompts with sandboxing" figure sometimes quoted for Claude Code is not in the current docs page I read; unverified.
- No primary system-prompt size figures for Claude Code or Codex were found.

---

## 6. Long-running single agents: initializer + coding agent, feature lists, progress files, Ralph, Beads, session handoff, METR time horizons, capability as of late 2026

### Takeaway

A long task is a chain of fresh context windows, so the engineering problem is the handoff: state must live in files (feature list, progress notes, git history, issue tracker) that a new session can read in a minute. METR's November 2026 data puts frontier 50% time horizons in the tens of hours with a doubling time near 3.6 months, but with very wide error bars and a documented weakness on judgment-heavy work without clear feedback.

### Cited Findings

**Anthropic, "Effective harnesses for long-running agents" (26 Nov 2025)**

- **Problem.** Agents work in discrete sessions and "each new session begins with no memory of what came before." — [Anthropic: Effective harnesses for long-running agents](https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents)
- **Two failure modes.** (1) One-shotting: the agent "tended to try to do too much at once", ran out of context mid-feature and left it half-built and undocumented. (2) Premature victory: a later instance saw progress and would "declare the job done". — same source
- **Mechanism.** Same system prompt, tools and harness; only the first user prompt differs. The initializer session creates the feature list, an `init.sh` script, a `claude-progress.txt` log and an initial git commit. Every later coding session makes incremental progress and leaves structured updates. — same source
- **Feature list.** For a claude.ai clone the initializer wrote over 200 features, each initially `"passes": false`, in JSON (chosen because the model is less likely to casually rewrite it than Markdown). Coding agents may only flip the status: "It is unacceptable to remove or edit tests because this could lead to missing or buggy functionality." — same source
- **Session-start routine.** Run `pwd`; read git log and the progress file; read the feature list and pick the highest-priority unfinished feature; run `init.sh` and a basic end-to-end test before new work. One feature at a time; commit with a descriptive message; update the progress file. — same source
- **Testing failure mode.** The agent marked features complete after unit tests or `curl` only; prompting it to use browser automation as a human user would fixed much of this. — same source
- **Open question stated by the authors.** Whether one general-purpose agent or a multi-agent structure (tester, QA, cleanup) is better. — same source

**Anthropic, "Harness design for long-running application development" (24 Mar 2026)**

- **Context anxiety.** Some models "begin wrapping up work prematurely as they approach what they believe is their context limit"; strong in Sonnet 4.5. — [Anthropic: Harness design for long-running apps](https://www.anthropic.com/engineering/harness-design-long-running-apps)
- **Self-evaluation failure.** Agents "reliably skew positive when grading their own work"; tuning a separate evaluator to be sceptical was "far more tractable" than making the generator self-critical. — same source
- **Structure.** Planner (expands a short prompt into a product spec), generator, evaluator (tests the running app with Playwright against criteria). "Sprint contracts": generator and evaluator agree "what 'done' looked like for that chunk of work before any code was written." — same source
- **Numbers.** Solo run: 20 minutes, $9. Full harness: 6 hours, $200 ("over 20x more expensive", visibly better output). A later V2 run: 3 hr 50 min, $124.70. — same source
- **What newer models removed.** With Opus 4.5 context resets were dropped; with Opus 4.6 the sprint construct was dropped and the evaluator moved to a single pass at the end. Planner and evaluator stayed. — same source
- (This post crosses into multi-agent territory; cited here only for the single-agent lessons: separate the judge from the worker, define done before coding, re-test scaffolding per model.)

**The Ralph loop (Geoffrey Huntley, 14 Jul 2025)**

- **Definition.** "Ralph is a technique. In its purest form, Ralph is a Bash loop": `while :; do cat PROMPT.md | claude-code ; done`. — [Geoffrey Huntley: Ralph](https://ghuntley.com/ralph/)
- **Mechanism.** Each iteration starts with a fresh context and reloads the prompt, the specs (one per file) and the plan (`fix_plan.md`); operational learnings go in `AGENT.md`. "Only one thing" per loop; the agent picks the most important item. The main context acts as scheduler; sub-agents do expensive work, with builds/tests capped at one sub-agent. — same source
- **Backpressure.** Run the tests for the unit just changed after each change; add static analysis or type checking. — same source
- **Tuning.** "Each time Ralph does something bad, Ralph gets tuned - like a guitar", by adding "signs" (prompt instructions). — same source
- **Failure mode, in the author's words.** "Deterministically bad in an undeterministic world"; "you'll wake up to a broken codebase that doesn't compile from time to time"; expect "90% done"; "There's no way in heck would I use Ralph in an existing code base." Best for greenfield. — same source
- **Anecdote (unverified beyond the author's screenshots).** A contract quoted at $50k delivered for $297 in compute. — same source
- **Adoption.** OpenAI's Codex team iterates agents in a "Ralph Wiggum Loop" until all agent reviewers are satisfied. The harness-native descendants are stop conditions enforced by the harness (`/goal`, Stop hooks, `/loop`). — [OpenAI: Harness engineering](https://openai.com/index/harness-engineering/); [Claude Code best practices](https://code.claude.com/docs/en/best-practices)

**Task trackers: Beads (Steve Yegge) [VOLATILE]**

- **Problem.** Markdown plans are messy and agents lose context on long-horizon tasks. Beads "replaces messy markdown plans with a dependency-aware graph"; tagline "A memory upgrade for your coding agent." — [Beads README](https://github.com/steveyegge/beads)
- **Mechanism.** Issues with dependencies; `bd ready` lists tasks with no open blockers; `bd update <id> --claim` atomically claims one; `bd dep add` links; closing a task releases what it blocked. Hash IDs like `bd-a1b2` "prevent merge collisions in multi-agent/multi-branch workflows"; hierarchical IDs for epics. "Semantic 'memory decay'" summarizes old closed tasks to save context. `bd init` writes AGENTS.md; integrations for Claude Code, Codex, Cursor and others. — same source
- **Changed quickly.** Storage is now Dolt ("Beads uses Dolt as its database"); the JSONL file is "an export for viewers and interchange, not the source of truth". Earlier descriptions (git-backed JSONL + SQLite) are out of date. Repo showed 29.4k stars on 2026-12-04. — same source

**Session handoff patterns**

- Write the spec to a file, then "start a fresh session to build from it, so the build begins with a clean context and a written definition of done." — [Claude Code best practices](https://code.claude.com/docs/en/best-practices)
- Research → plan → implement, each phase compacted into a Markdown artifact that seeds the next context (HumanLayer). — [HumanLayer: Advanced context engineering](https://github.com/humanlayer/advanced-context-engineering-for-coding-agents/blob/main/ace-fca.md)
- "For agents that span multiple sessions, design your state artifacts so that context recovery is fast when a new session starts." — [Claude docs: Context windows](https://platform.claude.com/docs/en/build-with-claude/context-windows)
- Named, resumable sessions (`/rename`, `claude --resume <name>`) carry checkpoints across days. — [Claude Code best practices](https://code.claude.com/docs/en/best-practices)
- Unattended runs: OpenAI reports single Codex runs working on one task for "upwards of six hours", often overnight (Feb 2026). — [OpenAI: Harness engineering](https://openai.com/index/harness-engineering/)

**METR time horizons (Q4 2026 capability update, 20 Nov 2026) [VOLATILE]**

- **Definition.** The time horizon is the length of task (measured by how long it takes a human expert) at which the model is predicted to succeed 50% of the time. It is not how long the model can work unattended. — [METR: Time horizons](https://metr.org/time-horizons/)
- **Headline numbers.** 50% horizons on the pooled TH1.1 + TH2 suite: GPT-6 Astra 40 hours (95% CI 13 to 2,645 hours); Claude Opus 5.5 39 hours (95% CI 12 to 1,253 hours). Under alternative task-time estimates these fall to about 29 to 32 hours. On the verifiable subset of TH2, public frontier models reach "up to 27 hours". — [METR: Q4 2026 capability update](https://metr.org/blog/2026-11-20-q4-2026-capability-update/)
- **Trend.** Doubling time on TH1.1 + TH2 combined: 3.61 months (95% CI 2.08 to 4.94), about 110 days. For comparison the 2019 to 2025 trend was about 7 months, and the best model in March 2025 (Claude 3.7 Sonnet) was at about 1 hour. Naive extrapolation reaches a 200-hour 50% horizon around July 2027. — same source; [METR: Measuring AI ability to complete long tasks (Mar 2025)](https://metr.org/blog/2025-03-19-measuring-ai-ability-to-complete-long-tasks/)
- **Measurement caveats.** The TH1.1 suite (222 tasks, up to 30 hours) was saturated within about a year. TH2 is 36 tasks in 12 families. Only 9% of human-time estimates come directly from human baselines; the rest are researcher estimates the authors call "quite speculative". No numeric 80% horizons are given in the text I read. — [METR: Q4 2026 capability update](https://metr.org/blog/2026-11-20-q4-2026-capability-update/)
- **Judgment gap.** "AI agents appear to have worse judgment than human experts" on tasks lacking clear empirical feedback, while often beating human baseliners on well-scoped, programmatically scored tasks. Opus 5.5 solved 77% of medium-to-large MirrorCode programs (75 CLI software replication tasks). An Opus 5.5 judge scored another model's work about 0.2 (of 1) higher than the human scorer. — same source
- **Cost.** A costlier task subset was 2.9x as expensive and models scored 2.9x worse on time horizon; a doubling of cost corresponds to roughly a 4.6-month delay. — same source
- **Conflict to flag.** Secondary coverage quotes an early Claude Mythos evaluation with an 80% horizon of about 3 hours and a 50% horizon of about 17 hours; I could not find those figures in the portion of the primary post I read. — [Unite.AI coverage](https://unite.ai/metr-finds-ai-time-horizons-doubling-as-research-judgment-lags)

**Model capability as of late 2026 [VOLATILE]**

- Named frontier models in sources read: Anthropic Claude Fable 5.2 ("for demanding reasoning and long-horizon agentic work"), Opus 5.5 ("for long-running agentic coding and knowledge work", Claude Code's default at medium effort), Sonnet 5.5, Haiku 5.5; OpenAI GPT-6 Astra (and "GPT-6.2" in OpenAI docs navigation); Google Gemini 3.x; Qwen3.8 Max; Kimi K3. — [Claude docs: Models overview](https://platform.claude.com/docs/en/about-claude/models/overview); [Claude Code best practices](https://code.claude.com/docs/en/best-practices); [METR: Q4 2026 capability update](https://metr.org/blog/2026-11-20-q4-2026-capability-update/); [OpenAI Codex docs: Sandboxing](https://learn.chatgpt.com/docs/sandboxing)
- Qualitative state per Claude Code docs: models are "very good" at reading a repo ("they'll find your file layout, your conventions, your test framework... usually faster than you could explain them"); "you'll rarely run out of context"; what remains hard is information never in the repo and knowing when work is actually done. — [Claude Code best practices](https://code.claude.com/docs/en/best-practices)

### Inferences

- The long-running recipe is the same in every source, whatever the name (initializer/coder, Ralph, Beads, research-plan-implement): externalize state to files, start fresh, do one unit, verify, commit, update state, stop. A single animated loop can cover all four.
- The two failure modes (too much at once; done too early) are both failures of "definition of done". A machine-checkable feature list or issue graph addresses both.
- METR's 39 to 40 hour figures are best taught with their error bars visible (the upper bounds are thousands of hours, i.e. the suite is near saturation), and paired with the judgment caveat. "Tens of hours on verifiable tasks at 50% reliability" is a defensible plain statement; "works for a week unattended" is not.
- 50% reliability is not production reliability. No 80% numbers were available, which is the more relevant figure for a factory.
- Scaffolding churn is fast: resets were essential in late 2025 and removed by early 2026. Lessons should present each scaffold with the model weakness it compensates for, so learners know when to delete it.

### Gaps

- METR 80% time horizons for late-2026 models: only shown as a chart in an appendix; no numbers extracted. I read the first 100k of 230k characters of the post.
- Independent verification of Ralph outcomes (cost anecdotes, CURSED language) does not exist in the sources read.
- No measured comparison of tracker-based memory (Beads) against Markdown progress files was found.
- Real-world unattended-run durations for late-2026 models from primary vendor sources (beyond OpenAI's "upwards of six hours" from Feb 2026) were not found.
- I did not research Anthropic's October 2026 assessment that METR references.

---

## 7. Prompting and spec practice at single-agent level: plan-then-execute, TDD with agents, spec-driven development, "explore, plan, code, commit"

### Takeaway

The durable practice is: tell the agent what it cannot see, give it a check it can run, and review plans rather than diffs. By late 2026 vendor guidance has shifted from choreographing the model step by step to supplying missing information, a pass/fail signal and a written definition of done; spec-driven development is widely used as "spec-first" but its stronger forms remain unproven.

### Cited Findings

**Explore, plan, code, commit / plan-then-execute**

- **Mechanism.** Plan mode makes exploration and planning a harness-enforced phase: no source edits until the plan is approved. — [Claude Code docs: Permission modes](https://code.claude.com/docs/en/permission-modes)
- **Why plan first: leverage hierarchy.** A bad line of code is one bad line; a bad line in a plan becomes hundreds of bad lines; a bad line of research could "land you with thousands of bad lines of code." So human review belongs on research and plans: "I can't read 2000 lines of golang daily", but can read "200 lines of a well-written implementation plan." — [HumanLayer: Advanced context engineering](https://github.com/humanlayer/advanced-context-engineering-for-coding-agents/blob/main/ace-fca.md)
- **Numbers.** HumanLayer: in a 300k LOC Rust codebase (BAML), 35k LOC shipped in about 7 hours (3 hours research and planning, 4 hours implementation), work the team estimated at 3 to 5 days per feature for a senior engineer. Self-reported, Aug 2025. — same source
- **Interview-then-spec.** "Interview me until you could write the spec, then write it to SPEC.md", then build from the spec in a fresh session. — [Claude Code best practices](https://code.claude.com/docs/en/best-practices)
- **Changed quickly.** The current Claude Code best-practices page (read 2026-12-04) no longer centres the four-step "explore, plan, code, commit" recipe from the 2025 version; it is organized around four failure causes: missing information, no way to check, a rule that needed enforcing, or a default that cost too much. — [Claude Code best practices](https://code.claude.com/docs/en/best-practices)

**Specific prompts**

- "If you name the file, describe the symptom, and say what 'fixed' looks like up front, you usually save yourself a round of corrections later." Example rewrite: "fix the login bug" → "users report login fails after the session times out. look at token refresh in src/auth/, write a failing test that reproduces it, then fix it". — [Claude Code best practices](https://code.claude.com/docs/en/best-practices)
- Point at an existing pattern: "follow the pattern in HotDogWidget.php... no new libraries". — same source
- Scope is information only the user has: models read requests conservatively; say "be ambitious" and list what the fuller version includes when that is wanted. — same source
- Vague prompts are fine for exploration ("what would you improve in this file?"). — same source

**Verification and TDD with agents**

- **Core rule.** "Give Claude something it can run that comes back pass or fail. Once it has that, it can keep going on its own and you don't have to watch." Otherwise "you [are] the test suite". Checks can be a test file, a build exit code, a linter, a fixture diff, or a browser screenshot next to the mockup. — [Claude Code best practices](https://code.claude.com/docs/en/best-practices)
- **Rule of thumb.** "The single most useful line in your CLAUDE.md is the command that runs it." — same source
- **Ask for evidence.** "'All tests pass' on its own tells you very little"; ask for the command run and its output. — same source
- **Failure mode: gaming the tests.** Long-running agents must be told it is "unacceptable to remove or edit tests". — [Anthropic: Effective harnesses for long-running agents](https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents)
- **Failure mode: shallow verification.** Marking a feature done after unit tests or `curl` when it fails end-to-end; fix with browser-level tests. — same source
- **Backpressure.** Tests, type checkers and static analysers after every change are what keep a loop from drifting. — [Geoffrey Huntley: Ralph](https://ghuntley.com/ralph/)
- **Mechanical enforcement at scale.** OpenAI encodes architecture rules as "custom linters and structural tests" whose error messages contain remediation instructions for the agent, and runs background agents that open small refactoring PRs against "golden principles". — [OpenAI: Harness engineering](https://openai.com/index/harness-engineering/)
- **Independent review.** A reviewer in a fresh context "isn't swayed by the reasoning that produced the code". Caveat: "A reviewer that's asked to find problems will always find something. If you fix every finding, you end up with extra abstraction layers and tests for cases that can't happen", so tell it to report correctness gaps and skip style. — [Claude Code best practices](https://code.claude.com/docs/en/best-practices)

**Spec-driven development (SDD) basics [VOLATILE]**

- **Taxonomy (Birgitta Böckeler, Thoughtworks).** The definition "is still in flux"; she distinguishes spec-first (write a spec, then build), spec-anchored (the spec is kept and evolved with the code) and spec-as-source (humans edit only the spec). Tools examined: Kiro, spec-kit, Tessl. — [Martin Fowler site: Understanding Spec-Driven Development](https://www.martinfowler.com/articles/exploring-gen-ai/sdd-3-tools.html)
- **State in 2026 [SECONDARY].** Thoughtworks Technology Radar placed Spec Kit and OpenSpec in "Assess". InfoWorld's reviewer doubts any current tool implements spec-as-source; a year-later review says "spec-as-source retreated". Kiro is AWS's spec-driven IDE (a VS Code fork). — [InfoWorld: four tools for spec-driven development](https://infoworld.com/article/4171332/four-cutting-edge-tools-for-spec-driven-development.html); [Level Up Coding: SDD frameworks a year later](https://levelup.gitconnected.com/spec-driven-development-frameworks-a-year-later-pattern-families-measurements-and-a-choice-matrix-125bcddf1e64)
- **Critique [SECONDARY].** The tools assume "a spec can stay the source of truth", but keeping specs in sync is the same problem teams always had with docs; "it's just BDD with branding". — [dev.to critique](https://dev.to/sam_curatedmcp/spec-driven-development-renamed-an-old-problem-it-didnt-solve-it-tags-ai-productivity-347a)
- **What the practitioner sources agree on.** Specs one per file, written after a long requirements conversation (Ralph); a product spec expanded by a planner before generation (Anthropic); design docs, execution plans and product specs kept in the repo under `docs/` (OpenAI); a spec the reviewer checks the diff against (Claude Code). — [Geoffrey Huntley: Ralph](https://ghuntley.com/ralph/); [Anthropic: Harness design for long-running apps](https://www.anthropic.com/engineering/harness-design-long-running-apps); [OpenAI: Harness engineering](https://openai.com/index/harness-engineering/); [Claude Code best practices](https://code.claude.com/docs/en/best-practices)

**Steering a session**

- "Watch the first minute, press Esc the moment Claude drifts, and after two failed corrections run /clear and write a better prompt instead of a third." `/clear` between unrelated tasks. — [Claude Code best practices](https://code.claude.com/docs/en/best-practices)
- Agents copy what is already in the repo, including bad patterns; OpenAI's team at first spent every Friday (20% of the week) cleaning up "AI slop" before automating it. — [OpenAI: Harness engineering](https://openai.com/index/harness-engineering/)

**Scale reference point (single-agent practices applied by a small team)**

- OpenAI's team: about a million lines of code, roughly 1,500 merged PRs, "0 lines of manually-written code", three engineers growing to seven, 3.5 PRs per engineer per day, about five months from late August 2025; estimated one-tenth the time of hand-writing. Self-reported; the authors add "What we don't yet know is how architectural coherence evolves over years in a fully agent-generated system." — [OpenAI: Harness engineering](https://openai.com/index/harness-engineering/)

### Inferences

- The practices reduce to three questions a learner can memorize: What does the agent not know? How will it know it is done? What must never happen? (Information → check → enforcement.) These map onto prompt/instruction file/spec, tests/reviewer/stop condition, and hooks/permissions/sandbox.
- TDD with agents is less about test-first purity and more about giving the loop a ground-truth signal and protecting that signal from the agent (no editing tests, end-to-end over unit).
- "Spec-first" is the safe thing to teach as a basic; "spec-as-source" should be presented as contested.
- Prompt-wording tricks from 2024 to 2025 ("think step by step", capitalized IMPORTANT) are explicitly demoted in 2026 vendor guidance in favour of effort settings and enforcement. Any lesson reusing older prompting advice should be checked against this.

### Gaps

- No controlled study comparing plan-first against direct execution, or TDD against no-TDD, with 2026 models was found; evidence is vendor guidance and practitioner self-reports.
- Spec-driven development sources are mostly secondary; spec-kit, Kiro and OpenSpec primary docs were not opened, and who maintains Spec Kit (GitHub versus Microsoft) is stated inconsistently in secondary sources.
- OpenAI Codex and Cursor prompting guides were not opened, so the "what to tell the agent" advice is Anthropic-weighted; the OpenAI harness-engineering post agrees on short instruction files, in-repo knowledge and mechanical checks.
- The original 2025 "explore, plan, code, commit" wording is not on the current docs page; I could not quote it from a live primary source.
