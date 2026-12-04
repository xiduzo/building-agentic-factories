# AI "software factory": maturity ladders and definitions (state of the field, 4 December 2026)

Reading notes for the writer:

- Every dated claim carries its source date. "Vendor" marks a claim made by a company about its own product. "Self-reported" marks a practitioner describing their own practice with no outside audit.
- Research was done on 2026-12-04. Items older than about six months in this field are likely to be superseded; the notes flag the cases where that already happened (for example Gas Town).
- Three sources could not be read in full (Yegge's Medium post returned HTTP 403; the DORA report page and the Pragmatic Engineer page did not expose the lists). Affected items are in the Gaps subsections, not in Cited Findings.

## What named maturity models exist, and how do they map onto each other?

### Takeaway

There is no standard. At least ten named ladders were published between January 2025 and November 2026, and almost all share one shape: human types code, then human pairs with an agent, then human reviews agent output, then human writes specs and checks outcomes, then nobody reads the code. Dan Shapiro's five levels (January 2026) is the most-cited single-axis ladder and the one that names the top rung "dark factory"; later models (Osmani, Berkeley RDI, Factory's readiness model) split the single axis into agency versus orchestration, lifecycle ownership, or repository readiness.

### Cited Findings

#### Dan Shapiro: "The Five Levels: from Spicy Autocomplete to the Dark Factory" (23 January 2026)

- Published 23 January 2026. Six rungs numbered 0 to 5, modelled on the NHTSA driving-automation levels of 2013. Level names below are descriptive; the post uses car analogies instead of formal names. — [Dan Shapiro](https://www.danshapiro.com/blog/2026/01/the-five-levels-from-spicy-autocomplete-to-the-software-factory/)
- Level 0 (manual driving): the developer writes everything; "not a character hits the disk without your approval"; AI is at most a search engine or occasional suggestion. — [Dan Shapiro](https://www.danshapiro.com/blog/2026/01/the-five-levels-from-spicy-autocomplete-to-the-software-factory/)
- Level 1 (lane-keeping, cruise control): the developer hands off discrete tasks such as a unit test or a docstring; the role is unchanged. — [Dan Shapiro](https://www.danshapiro.com/blog/2026/01/the-five-levels-from-spicy-autocomplete-to-the-software-factory/)
- Level 2 (highway Autopilot): pairing with an AI coding tool as with a colleague. Shapiro says about 90% of "AI-native" developers are here, and warns: "level 2, and every level after it, feels like you are done". The 90% figure is his estimate, not survey data. — [Dan Shapiro](https://www.danshapiro.com/blog/2026/01/the-five-levels-from-spicy-autocomplete-to-the-software-factory/)
- Level 3 (Waymo with a safety driver): the developer is a manager and human-in-the-loop reviewer of large volumes of agent code across multiple tabs. "And almost everyone tops out here." He notes many people find this level feels worse. — [Dan Shapiro](https://www.danshapiro.com/blog/2026/01/the-five-levels-from-spicy-autocomplete-to-the-software-factory/)
- Level 4 (robotaxi): the developer acts as product or project manager: writes and argues over specs, builds skills, plans, then "you leave for 12 hours, and check to see if the tests pass." — [Dan Shapiro](https://www.danshapiro.com/blog/2026/01/the-five-levels-from-spicy-autocomplete-to-the-software-factory/)
- Level 5 (no driver, the "dark factory"): "It's a black box that turns specs into software." No human writes or reviews code. The term is borrowed from Fanuc's lights-out robot factory, where humans are "neither needed nor welcome". Shapiro says teams of fewer than five people are already doing this. — [Dan Shapiro](https://www.danshapiro.com/blog/2026/01/the-five-levels-from-spicy-autocomplete-to-the-software-factory/)
- Naming discrepancy: the post's title says "Dark Factory" but its URL slug says "software-factory", and StrongDM cites it as "Five Levels from Spicy Autocomplete to the Software Factory". The post itself does not mention StrongDM; the link between the two runs from StrongDM to Shapiro. — [Dan Shapiro](https://www.danshapiro.com/blog/2026/01/the-five-levels-from-spicy-autocomplete-to-the-software-factory/); [StrongDM](https://factory.strongdm.ai/)

#### Steve Yegge: eight stages (in "Welcome to Gas Town", January 2026) and what happened next

- "Welcome to Gas Town" (January 2026) contains an eight-stage model of developer evolution that runs from minimal AI use to fully orchestrated multi-agent workflows. The first four stages are about increasingly agent-heavy IDE use; stages five to eight are about coding agents outside the IDE. A secondary summary puts the key transition at stage five, when the IDE goes away. — [O'Reilly Radar](https://www.oreilly.com/radar/steve-yegge-wants-you-to-stop-looking-at-your-code/); [Yegge, Medium (original, not readable this session)](https://steve-yegge.medium.com/welcome-to-gas-town-4f25ee16dd04)
- Yegge places most engineers at levels 1 to 2 ("asking an IDE for suggestions and carefully reviewing output") and suspects they will be left behind (interview published 11 March 2026). — [The Pragmatic Engineer](https://newsletter.pragmaticengineer.com/p/from-ides-to-ai-agents-with-steve)
- Gas Town is meant for people at the top stages; sources differ on whether the entry threshold is stage 6 or stage 7. Maggie Appleton, an experienced practitioner, placed herself at "stages 4-6". — [Maggie Appleton](https://maggieappleton.com/gastown); [Gadget Byte](https://www.gadgetbytenepal.com/steve-yegge-gas-station)
- Gas Town roles and concepts (as described by a February 2026 technical review): Overseer (the human), Mayor (coordinator that dispatches work), Polecats (workers in isolated git worktrees), Witnesses (nudge stuck agents), Dogs (background work), Deacon and heartbeat daemon (monitoring), Refinery (Bors-style merge queue), Beads (versioned, queryable work records stored as JSONL), Dolt as the database, tmux as agent runtime, mailboxes, handoff on context bloat, and GUPP: "If you find work on your hook, YOU RUN IT." — [Bill de hÓra](https://dehora.net/journal/2026/2/initial-thoughts-on-welcome-to-gas-town)
- Independent critique (February 2026): the first version is "more manifesto than mechanism"; agents fail by returning plausible wrong results without crashing; a system tuned for progress may hide those failures; token cost rises with agent count. — [Bill de hÓra](https://dehora.net/journal/2026/2/initial-thoughts-on-welcome-to-gas-town)
- Superseded, April to May 2026: "Welcome to Gas City" (April 2026) presents Gas City as "the same idea rewritten as an SDK", built by Julian Knutsen and Chris Sells, organised as declarative "packs" of agents; epigraph: "Reliability, friends, is a dial. You choose where to set it." Author's note: as of May 2026 Yegge moved all workflows from Gas Town to Gas City. — [yegge.ai listing](https://yegge-ai.pages.dev/listings/welcome-to-gas-city)
- Superseded again, August 2026: in "The Shape of Things to Come" Yegge wrote "Gas Town was intended to be reusable, but I only ever wound up using it to build itself", "Up through 4.6 it was working brilliantly", and that it fell apart with Claude Opus 4.7, which kept wanting "just two more things" and tinkering with Gas Town itself. — [Simon Willison quoting Yegge, 4 August 2026](https://simonwillison.net/2026/Aug/4/steve-yegge/)
- The August 2026 essay is in two parts ("The Continuous Thunderdome" and "Model Welfare for Agentic Engineers") and describes a further successor called Wheelhouse running many more, better-organised agents. This is from a search summary of secondary coverage, not the essay itself. — [Simon Willison, Yegge tag](https://simonwillison.net/tags/steve-yegge)

#### Andrej Karpathy: vibe coding, Software 3.0, autonomy slider, agentic engineering

- "Software 3.0" and the "autonomy slider" come from his 2025 talk at YC AI Startup School: apps should let the user set how much freedom the AI has according to task risk and complexity. Example in Cursor: tab completion, then Cmd+K, then Cmd+L, then Cmd+I agent mode. This is a continuous dial, not a ladder. — [Latent Space](https://www.latent.space/p/s3)
- Around the one-year anniversary of "vibe coding" (reported as an X post of 5 February 2026) Karpathy proposed "agentic engineering" as the name for the professional practice; coverage reports the contrast that vibe coding raises the floor while agentic engineering raises the ceiling and keeps the professional quality bar. — [The New Stack](https://thenewstack.io/vibe-coding-is-passe-karpathy-has-a-new-name-for-the-future-of-software/)

#### Simon Willison: vibe engineering, then agentic engineering patterns

- 7 October 2025: proposed "vibe engineering", "with my tongue only partially in my cheek", for the harder, more sophisticated way of working with AI tools to build production software. — [Simon Willison](https://simonwillison.net/2025/Oct/7/vibe-engineering/)
- 23 February 2026: started the "Agentic Engineering Patterns" guide. Agentic engineering is "the practice of developing software with the assistance of coding agents"; vibe coding keeps its original sense of paying no attention to the code. He standardised on "agentic" as more precise than "AI-assisted". — [Simon Willison](https://simonwillison.net/2026/Feb/23/agentic-engineering-patterns/); [guide chapter](https://simonwillison.net/guides/agentic-engineering-patterns/what-is-agentic-engineering/)
- Willison offers patterns, not levels. His stated interest in the factory debate is whether agents can "prove that their code works without needing to review every line". — [Simon Willison](https://simonwillison.net/2026/Feb/7/software-factory/)

#### Addy Osmani: "Agentic Autonomy Levels" (2 July 2026)

- Two axes. Agency: how far one agent goes. Orchestration: how many agents and who coordinates them. Six levels in three eras: 0 Assist; 1 Supervised action (risk: approval fatigue); 2 Scoped task delegation; 3 Goal-driven autonomy (needs a measurable, automatable stop condition); 4 Parallel delegation (bottleneck: decomposition; risk: false parallelism); 5 Managed-by-exception orchestration (event-triggered manager agent dispatches, verifies, escalates; humans design the operating rules). Eras: assisted (0 to 1), agent-led (2 to 3), orchestration (4 to 5). — [Addy Osmani](https://addyosmani.com/blog/agentic-autonomy-levels/)
- He argues Yegge's single-axis ladder conflates agency and orchestration. Named anti-patterns: autonomy as status, permission laundering, summary substitution, fleet cosplay. "Verification is the bottleneck"; autonomy should follow available evidence. Disclosure: the author works at Anthropic on Claude Code. — [Addy Osmani](https://addyosmani.com/blog/agentic-autonomy-levels/)

#### Berkeley RDI position paper (26 July 2026): the SAE-style academic ladder

- Authors include Dawn Song, Ion Stoica, Armando Solar-Lezama, Sumit Gulwani, Thomas Zimmermann and others (UC Berkeley, MIT, Cursor, Microsoft and more). Explicitly inspired by SAE driving levels; argues software lacks a shared vocabulary for who stays responsible. — [Berkeley RDI](https://rdi.berkeley.edu/blog/auto-software-dev)
- Level I, Code Autonomy: AI designs and implements and submits a complete PR; humans choose what to build, review at PR level, approve deployment. Level II, Pipeline Autonomy: AI handles design, implementation, testing, auditing, deployment; humans neither write nor review code, they state demand and judge behaviour. Level III, Demand Autonomy: AI also decides what to build from telemetry, user behaviour and advisories; no human in the recurring loop, bounded by a human-set founding mission. — [Berkeley RDI](https://rdi.berkeley.edu/blog/auto-software-dev)
- Open problems named: specification synthesis, trustworthy verification, security and accountability, agent-centric language and system design, human-agent interfaces and economics. — [Berkeley RDI](https://rdi.berkeley.edu/blog/auto-software-dev)

#### Factory (factory.ai, now factory.com): Agent Readiness and the Autonomy Maturity Model (vendor)

- This ladder rates the repository, not the developer. Five levels: 1 Functional (README, linter, type checker, unit tests); 2 Documented (AGENTS.md, devcontainer, pre-commit hooks, branch protection); 3 Standardized (integration tests, secret scanning, tracing, metrics); 4 Optimized (fast CI feedback, deployment frequency, flaky-test detection); 5 Autonomous ("self-improving systems"). A level unlocks when 80% of the previous level's criteria pass. — [Factory docs](https://docs.factory.com/agent-readiness/overview)
- Pillars: Style & Validation, Build System, Testing, Documentation, Development Environment, Debugging & Observability, Security, Task Discovery, Product & Experimentation. The docs page lists nine; Factory's own search snippets say "eight technical pillars", so the count changed or is inconsistent. — [Factory docs](https://docs.factory.com/agent-readiness/overview)
- "Agent-native development" in Factory's usage: the agent runs the full inner loop (gather context, plan, implement, run validation, submit a reviewable change). — [Factory](https://factory.com/news/software-factory)

#### OpenAI: "Harness engineering" (11 February 2026) — a described practice, not a ladder

- Ryan Lopopolo, OpenAI. No levels. Core line: "Humans steer. Agents execute." Maps to Shapiro level 4 to 5: zero hand-written code, but humans still review some PRs and are escalated to when judgment is needed. Details are in the next section. — [OpenAI](https://openai.com/index/harness-engineering/)

#### DORA AI Capabilities Model (23 September 2025) — capabilities, not levels

- Seven capabilities that "amplify or unlock the benefits of AI": clear and communicated AI stance; healthy data ecosystems; AI-accessible internal data; strong version control practices; working in small batches; user-centric focus; quality internal platforms. Built from 78 interviews and a survey of almost 5,000 respondents. Without user-centric focus, AI adoption can hurt team performance. — [Google Cloud / DORA](https://cloud.google.com/blog/products/ai-machine-learning/introducing-doras-inaugural-ai-capabilities-model)

#### Thoughtworks Technology Radar (Vol. 34 April 2026, Vol. 35 November 2026) — vocabulary, not levels

- No "software factory" blip was found. Vol. 34 covers spec-driven development (GitHub Spec Kit at Assess, OpenSpec) and "coding agent harnesses" (controls that guide agents before generation and give feedback after), and warns that "spec-driven development" and "harness engineering" are used inconsistently and overlap. Vol. 35 lists progressive context disclosure (lean AGENTS.md that links out) and calls agent sandboxing a sensible default. — [Thoughtworks Radar techniques](https://www.thoughtworks.com/en-us/radar/techniques); [Radar Vol. 34 PDF](https://www.thoughtworks.com/content/dam/thoughtworks/documents/radar/2026/04/tr_technology_radar_vol_34_en.pdf)

#### Other ladders in circulation (mostly vendor or individual blogs)

- Cortex: five-level enterprise model ending in spec-to-production with no routine human involvement; notes that teams in one organisation sit at different levels at the same time. — [Cortex](https://www.cortex.io/post/what-is-an-ai-software-factory)
- Drompincen: levels 0 to 5 scored on three axes, Autonomy, Controls, Governance; a dark factory is 5 on all three. — [drompincen](https://drompincen.github.io/dark-factory/)
- Swarmia: five levels defined by how much work an agent does before returning for feedback; argues higher is not always better. — [Swarmia](https://swarmia.com/blog/five-levels-ai-agent-autonomy)
- Dash0 (updated 2 June 2026): six levels; claims more than a dozen authors converged on similar taxonomies in 2024 to 2026 and that levels cannot be skipped. Secondary claim, unvalidated. — [Dash0](https://dash0.com/knowledge/the-six-levels-of-agentic-software-engineering)
- "The AI Codebase Maturity Model" and "AgentStripes: An Evidence-Graded Maturity Model for AI Agents" are 2026 arXiv papers; the latter observes that many agent maturity models are industry artefacts without published validation. Only search summaries were read. — [arXiv 2604.09388](https://arxiv.org/pdf/2604.09388); [arXiv 2610.18603](https://arxiv.org/pdf/2610.18603)
- Lei Hua (arXiv, 3 November 2026) proposes boundary criteria between three layers: agent harness (mechanisms confined to a single run), factory harness (mechanisms that coordinate multiple runs, pass state between runs, or are updated from run outcomes), and domain layer (what must change when the domain changes). Single-operator case study; coding done by two models of the same family; the author says agreement is not accuracy. — [arXiv 2611.06946](https://arxiv.org/abs/2611.06946)

### Inferences

Crosswalk (my mapping, not published by any source; rows are approximate):

| Curriculum rung                                   | Shapiro (Jan 2026) | Yegge stages (Jan 2026; see Gaps for wording) | Osmani (Jul 2026)                          | Berkeley RDI (Jul 2026) | Representative practice                              |
| ------------------------------------------------- | ------------------ | --------------------------------------------- | ------------------------------------------ | ----------------------- | ---------------------------------------------------- |
| Chatbot / search                                  | 0                  | 1                                             | below 0                                    | below I                 | Copy-paste from a chat window                        |
| Autocomplete, discrete hand-offs                  | 1                  | 1 to 2                                        | 0 Assist                                   | below I                 | Tab completion, "write this test"                    |
| Pair-programming agent                            | 2                  | 2 to 4                                        | 1 Supervised action                        | precursor to I          | IDE agent with approvals, then YOLO                  |
| Supervised autonomous agent, human reviews diffs  | 3                  | 5 to 6                                        | 2 Scoped delegation, 4 Parallel delegation | I Code Autonomy         | CLI agents, several in parallel, PR review           |
| Spec-and-outcome management, long unattended runs | 4                  | 6 to 7                                        | 3 Goal-driven autonomy                     | I to II                 | Ralph loops, OpenAI harness team                     |
| Multi-agent orchestration                         | 4 to 5             | 8                                             | 5 Managed-by-exception                     | II                      | Gas Town / Gas City, Factory Missions                |
| Software factory / dark factory                   | 5                  | beyond 8                                      | 5, with no human code review               | II Pipeline Autonomy    | StrongDM                                             |
| Beyond the factory                                | not covered        | not covered                                   | not covered                                | III Demand Autonomy     | Factory readiness level 5 "self-improving" (claimed) |

- The ladders disagree on what the axis is. Shapiro measures the human's role; Yegge measures tooling and agent count; Osmani separates agency from orchestration; Berkeley measures which lifecycle stages the AI owns; Factory measures repository readiness; DORA measures organisational capabilities. A curriculum spine can use Shapiro's rungs as the primary axis and treat the others as orthogonal checks (orchestration skill, repository readiness, organisational capability).
- The decisive boundary in every ladder is the removal of human code review, not the removal of human code writing. OpenAI's team (no hand-written code, some human review) and StrongDM (no human review) sit on opposite sides of it.
- Yegge's own trajectory (Gas Town, then Gas City, then Wheelhouse within eight months, with Gas Town broken by a model upgrade) is evidence that the top rungs are tool-unstable: the level definitions survive, the tools that implement them do not.
- Several sources (Osmani, Swarmia, Cortex) reject the reading that higher is always better; a person or team moves between levels within a day depending on task risk. This matches Karpathy's slider better than a ladder.

### Gaps

- Yegge's exact stage wording could not be verified because the Medium post returned HTTP 403 and no secondary source reproduced the list. My unverified recollection of the list is: 1 zero or near-zero AI (completions, occasional chat); 2 coding agent in IDE with permissions on; 3 agent in IDE, YOLO mode; 4 in IDE, wide agent, code shown only as diffs; 5 CLI, single agent, YOLO; 6 CLI, multi-agent, 3 to 5 parallel instances; 7 ten or more agents, hand-managed; 8 building your own orchestrator. Verify against the original before printing it.
- No levels framework from Anthropic, GitHub, Cognition, Sourcegraph/Amp, Gartner or Forrester was found in this session. Osmani's post cites Anthropic studies of agent autonomy (about 400K Claude Code sessions) but those are measurements, not a ladder. I found no reliable source for a Gartner or Forrester maturity model for agentic software development; absence here means "not searched deeply enough", not "does not exist".
- Karpathy's primary posts on X were not read; the "agentic engineering" date and wording come from press coverage.
- No 2026 DORA report on agents was found.
- Shapiro's percentages (90% at level 2, most top out at 3) are his estimates. No survey was found that measures the distribution of developers across any ladder.

## What is the precise definition of a "software factory" in each source, and what are its named components?

### Takeaway

"Software factory" has three distinct current meanings: StrongDM's strict one (non-interactive, spec- and scenario-driven, no human writes or reviews code), Factory's vendor one (an agent-first system across the whole lifecycle that improves by observing itself), and a loose one (any orchestrated multi-agent pipeline). StrongDM supplies the component vocabulary that most later writing reuses: scenarios as holdout sets, the satisfaction metric, the Digital Twin Universe, and the $1,000 per engineer per day token heuristic.

### Cited Findings

#### StrongDM (site published 6 February 2026; Willison write-up 7 February 2026)

- Definition: non-interactive development in which specs and scenarios drive agents that write code, run harnesses, and converge without human review. — [StrongDM](https://factory.strongdm.ai/)
- Rules: "Code must not be written by humans" and "Code must not be reviewed by humans." Mantra: "Why am I doing this?" (implied: the model should be doing this instead). — [StrongDM](https://factory.strongdm.ai/)
- Token heuristic: "If you haven't spent at least $1,000 on tokens today per human engineer, your software factory has room for improvement". — [StrongDM](https://factory.strongdm.ai/)
- Team: Justin McCarthy (co-founder, CTO), Jay Taylor, Navan Chauhan; the AI team was founded 14 July 2025. The charter included "Hands off!". — [StrongDM](https://factory.strongdm.ai/); [Simon Willison](https://simonwillison.net/2026/Feb/7/software-factory/)
- Scenario: an end-to-end "user story", often stored outside the codebase, that an LLM can validate; the term is repurposed and traces to Cem Kaner's 2003 scenario testing. — [Simon Willison](https://simonwillison.net/2026/Feb/7/software-factory/)
- Holdout set: scenarios are kept where the coding agents cannot see them, "similar to a 'holdout' set in model training", so agents cannot overfit or cheat. — [Simon Willison](https://simonwillison.net/2026/Feb/7/software-factory/)
- Satisfaction: replaces "the test suite is green" with a probabilistic measure: the fraction of observed trajectories through all scenarios that likely satisfy the user. — [StrongDM](https://factory.strongdm.ai/)
- Digital Twin Universe (DTU): "behavioral clones of the third-party services our software depends on" (Okta, Jira, Slack, Google Docs, Drive, Sheets), built by targeting popular public SDK client libraries with the aim of 100% compatibility. Credited to Jay Taylor. — [Simon Willison](https://simonwillison.net/2026/Feb/7/software-factory/)
- Attractor: StrongDM's non-interactive coding agent. Its public repository contains no code, only three markdown specification files meant to be fed to a coding agent. — [Simon Willison](https://simonwillison.net/2026/Feb/7/software-factory/)
- cxdb: an "AI Context Store" that keeps conversation histories and tool outputs in an immutable DAG (about 16,000 lines of Rust, 9,500 of Go, 6,700 of TypeScript). — [Simon Willison](https://simonwillison.net/2026/Feb/7/software-factory/)
- Named techniques: Gene Transfusion (agents extract patterns from one system and reuse them in another), Semports (porting code between languages), Pyramid Summaries (layered summaries an agent can scan then zoom into). "Deliberate naivete": removing Software 1.0 habits and constraints. — [Simon Willison](https://simonwillison.net/2026/Feb/7/software-factory/); [StrongDM](https://factory.strongdm.ai/)
- StrongDM's own enabling-milestone narrative: October 2024, the second revision of Claude 3.5 Sonnet, when long-horizon agentic coding began to "compound correctness rather than error"; December 2024, Cursor's YOLO mode made this "unmistakable". — [StrongDM](https://factory.strongdm.ai/)
- StrongDM names peers: Devin, 8090, Factory, Superconductor, Jesse Vincent's Superpowers; and related essays by Luke PM ("The Software Factory"), Sam Schillace ("I Have Seen the Compounding Teams") and Dan Shapiro. — [StrongDM](https://factory.strongdm.ai/)
- Independent assessment (Willison, who visited the team in October 2025): he questions how no human review can "possibly be a sensible strategy" given LLMs' "inhuman mistakes"; tests only help "if they don't cheat and assert true"; at about $20,000 per month per engineer (his arithmetic) the approach becomes "more of a business model exercise" and "far less interesting to me"; he hopes the patterns work at lower spend and notes he uses a $200 per month plan. He also warns that any competitor can clone features "with a few hours of coding agent work". — [Simon Willison](https://simonwillison.net/2026/Feb/7/software-factory/)

#### OpenAI harness engineering (11 February 2026) — self-reported, by an OpenAI engineer

- Scale: about one million lines of code, about 1,500 merged PRs, team grew from three to seven engineers, about 3.5 PRs per engineer per day, first commit late August 2025, about five months of work, estimated at one-tenth the time of hand-writing. Constraint: "0 lines of manually-written code". Single Codex runs of more than six hours. — [OpenAI](https://openai.com/index/harness-engineering/)
- Components: AGENTS.md as a short map (about 100 lines) into a structured docs directory (progressive disclosure); the repository as system of record ("What Codex can't see doesn't exist"); agent legibility; architecture enforced by custom linters and structural tests whose error messages contain remediation steps ("enforcing invariants, not micromanaging implementations"); minimal blocking merge gates ("Corrections are cheap, and waiting is expensive"); "golden principles" plus background garbage-collection agents that open small refactoring PRs, replacing a manual 20%-of-the-week cleanup. — [OpenAI](https://openai.com/index/harness-engineering/)
- Autonomy reached: from a single prompt, Codex can reproduce a bug, record a video, fix, validate by driving the app, open a PR, respond to feedback, and merge, escalating only when judgment is needed. The team cautions this depends on their repository structure and may not generalise, and that long-term architectural coherence of a fully agent-generated system is unknown. — [OpenAI](https://openai.com/index/harness-engineering/)

#### Geoffrey Huntley: Ralph (14 July 2025) and the cost framing

- Ralph "in its purest form" is a Bash loop: `while :; do cat PROMPT.md | claude-code ; done`. Components: one spec per file in a specs folder; a `fix_plan.md` loaded each iteration; "Only one thing" per loop; main context as scheduler with subagents for expensive work; backpressure from tests, type checkers and static analysers; prompts that forbid placeholder implementations; the loop updates `AGENT.md` with what it learns. — [Geoffrey Huntley](https://ghuntley.com/ralph/)
- "the technique is deterministically bad in an undeterministic world." He states engineers are still required for senior guidance. — [Geoffrey Huntley](https://ghuntley.com/ralph/)
- Anecdote in the post: a $50k USD contract delivered as a tested, reviewed MVP for $297 USD using Amp. Unverified. — [Geoffrey Huntley](https://ghuntley.com/ralph/)
- "Software development now costs less than the wage of a minimum wage worker": his figure is $10.42 per hour for Sonnet 4.5 running in a bash loop. It is an API-cost figure, not total cost of development, and no independent audit was found. — [Geoffrey Huntley](https://ghuntley.com/real); [LinearB podcast](https://linearb.io/dev-interrupted/podcast/inventing-the-ralph-wiggum-loop); [The Register, 27 January 2026](https://www.theregister.com/2026/01/27/ralph_wiggum_claude_loops/)
- Later generalisation: "everything is a ralph loop". — [Geoffrey Huntley](https://ghuntley.com/loop/)

#### Factory (vendor): two definitions in 2026

- 15 June 2026, "Factory 2.0" (Matan Grinberg, Eno Reyes): a software factory is a connected, agent-first system covering the full development lifecycle that improves by monitoring itself; engineers "will be responsible for building the factories that build the software." Components: Model Independence (with a Router), Sovereign Intelligence (cloud to air-gapped), Continual Learning and Self-Improvement, and an autonomy spectrum of Droids and skills, Automations, Droid Computers, and Missions (multi-hour or multi-day). — [Factory](https://factory.com/news/software-factory)
- The same post concedes "Almost no one has meaningfully instrumented this loop" and gives no metrics. Named customers (vendor claim): NVIDIA, EY, Adobe, Palo Alto Networks, Adyen, Blackstone, Wipro, Comarch. — [Factory](https://factory.com/news/software-factory)
- 18 July 2026: "a managed model for producing software with repeatable inputs, standardized tooling, measurable output", plus enough retained context to reconstruct how a change was made. Components: Droids, Missions with Mission Control, Automated QA, Agent Readiness, separate deployment decisions for sandbox, inference, session storage and control plane. Customer-reported example: Chainguard, a two-week Droid session across six repositories that built 80 packages. — [Factory](https://factory.com/articles/what-is-a-software-factory)

#### Others

- Signadot defines a dark factory as one where nobody writes or reviews the code and names StrongDM as the best-known example. — [Signadot](https://www.signadot.com/software-factory/)
- Yegge's Gas City is described in search results as an SDK for building your own dark factories, but the phrase was not on the listing page I read. — [yegge.ai listing](https://yegge-ai.pages.dev/listings/welcome-to-gas-city)

### Inferences

- Minimal component list for a factory in the strict sense, assembled from StrongDM, OpenAI and Huntley: (1) specifications as the human-authored input; (2) a non-interactive loop that runs to convergence; (3) validation the builder agents cannot see or game (holdout scenarios); (4) a probabilistic acceptance measure (satisfaction) instead of pass/fail; (5) simulated dependencies (digital twins) so validation is cheap and safe at volume; (6) mechanical backpressure (linters, types, structural tests); (7) continuous entropy removal (garbage-collection agents); (8) durable context outside any one run (cxdb, beads, repo docs); (9) a token budget treated as a production input.
- The brief's phrase "attractor loops" is not StrongDM's term. Attractor is the name of their agent specification; the looping idea belongs to Huntley's Ralph. The two are often merged in secondary writing.
- The two cost numbers measure different things and should not be compared directly: Huntley's $10.42 per hour is one loop's API cost; StrongDM's $1,000 per engineer per day is a target for total factory throughput per human.
- Hua's three-layer split (agent harness, factory harness, domain layer) gives a testable criterion for "is this a factory or just an agent": a factory has mechanisms that span runs and are updated from run outcomes.

### Gaps

- StrongDM's full technique list was not captured. "Shift work", named in the brief, did not appear on the pages read; I could not confirm it.
- No independent audit of StrongDM's output quality, defect rate or real token spend was found. Everything known comes from StrongDM and from Willison's visit.
- No controlled productivity or quality data for Factory's customers was found; Factory's own article labels its customer examples as customer-reported.
- Sourcegraph/Amp and Cognition definitions of "factory" were not retrieved.

## What is the history of the term "software factory" before LLMs, and what lessons carry over?

### Takeaway

The term is about 58 years old and has been tried in three waves: Bemer's 1968 proposal at General Electric, the Japanese factories from Hitachi in 1969 through the late 1970s (documented by Cusumano in 1991), and Microsoft's Software Factories of 2004. Each wave found that the factory worked for families of similar products with standardised tools and measured process, and each drew the objection that "factory" implies an assembly line of drone coders.

### Cited Findings

- 1968: R. W. Bemer proposed that General Electric build a software factory: standardised tools, a computer-based interface, and a database of historical data for financial and management control. GE left the computer business in 1970, which ended the effort. — [Cusumano, MIT working paper](https://dspace.mit.edu/bitstream/1721.1/2280/1/SWP-3087-24832363.pdf)
- 1968: at the same NATO conference Doug McIlroy of AT&T argued for a different idea, systematic reuse of parameterised software components. — [Cusumano, MIT working paper](https://dspace.mit.edu/bitstream/1721.1/2280/1/SWP-3087-24832363.pdf)
- 1969: Hitachi was the first organisation to use the term "factory" for a software facility. System Development Corporation (SDC) followed in the United States in 1975 to 1976, with less success; its influence was strongest in Japan, at Hitachi, Toshiba and NEC. NEC, Toshiba and Fujitsu started factory efforts in 1976 to 1977. — [Cusumano, SDC case, MIT](https://dspace.mit.edu/bitstream/handle/1721.1/49002/systemdevelopmen00cusu.pdf); [Software Factories survey paper](https://cin.ufpe.br/~if722/2006.2/readings/03/Software_Factories_17.pdf)
- 1991: Michael Cusumano, "Japan's Software Factories: A Challenge to U.S. Management" (Oxford University Press), with chapters on Hitachi (process and quality control), Toshiba (linking productivity and reusability), NEC (a multi-factory network) and Fujitsu (automated customisation). He notes that "software factory" does not imply rigidity. — [Oxford Academic](https://academic.oup.com/book/52424)
- Early factory concepts centred on facilities that produce parameterised families of software parts as building blocks for tailored programs. — [Cusumano, MIT working paper](https://dspace.mit.edu/bitstream/1721.1/2280/1/SWP-3087-24832363.pdf)
- 2004: Jack Greenfield and Keith Short (Microsoft) defined a Software Factory as a development environment configured to support the rapid development of a specific type of application; the book appeared with Wiley that year. — [Microsoft, "The Case for Software Factories"](https://msdn2.microsoft.com/en-us/library/aa480032.aspx)
- Objections in 2004 to 2007: the name evokes a monotonous assembly line of robotic coders; Greenfield and Short replied that the aim is to automate routine work so developers can do creative work. An analyst raised the practical risk of how long it takes to build a factory before it pays back. — [Microsoft blog, "Why the name Software Factories"](https://learn.microsoft.com/de-de/archive/blogs/frankpr/why-the-name-software-factories); [Visual Studio Magazine, 2007](https://visualstudiomagazine.com/articles/2007/05/15/software-factories-modernizing-development.aspx?p=1)
- Cusumano later wrote on why Japan's factory strength did not turn into global software leadership. Title only was seen. — [CACM, "The Puzzle of Japanese Software"](https://cacm.acm.org/opinion/the-puzzle-of-japanese-software)

### Inferences

- Carry-over 1, scope: every earlier factory was a product-line device. It worked where products were similar. StrongDM's digital twins and OpenAI's fixed architectural layers are the same move: constrain the domain so the factory converges.
- Carry-over 2, the factory is itself a product with a build cost. The 2007 objection (time to build the factory) reappears in OpenAI's caution that their results depend on heavy repository investment, and in Zhang's finding that human load per task rose as the factory accumulated rules.
- Carry-over 3, measurement: Bemer's proposal already included a historical database for management control. The modern equivalents are cxdb, session records and Factory's audit trail. A factory without process data is only automation.
- Carry-over 4, the craft objection is unchanged: the 2004 "drone coders" complaint is now "engineers become spec writers and babysitters". Shapiro's remark that level 3 feels worse is the same complaint from inside.
- What is new: in the earlier waves the workers were people and reuse was the lever. In 2025 to 2026 the workers are models, regeneration is cheap, and verification (not reuse) is the scarce resource.

### Gaps

- Cusumano's book and the IEEE Software 1989 article were not read directly; findings come from his MIT working papers and from search summaries. Specific productivity or defect figures from the Japanese factories were not retrieved.
- The name "Hitachi Software Works" and details of its 1969 founding could not be confirmed from a source read in this session.
- Why SDC's factory failed (the standard account is matrix-management conflict and project diversity) could not be sourced here.
- No 2025 to 2026 essay that explicitly ties the LLM-era factory to the Cusumano literature was found, though one may exist (Luke PM's "The Software Factory", cited by StrongDM, was not read).

## What is the timeline of capability milestones from 2022 to December 2026 that enabled each rung?

### Takeaway

Practitioners date the rungs to specific model and tool releases: late 2024 (Claude 3.5 Sonnet revision, Cursor YOLO mode) made long unattended runs compound correctness; November 2025 (Claude Opus 4.5, GPT-5.2) made no-review workflows credible; 2026 added cloud and background agents, orchestration products and a run of model releases. METR's November 2026 update puts frontier 50% time horizons at roughly 27 to 40 hours with a doubling time near 3.6 months.

### Cited Findings

#### Milestones tied to rungs by practitioners

- October 2024: second revision of Claude 3.5 Sonnet; long-horizon agentic coding began to "compound correctness rather than error". December 2024: Cursor's YOLO mode made this "unmistakable". (StrongDM's dating.) — [StrongDM](https://factory.strongdm.ai/)
- March 2025: METR published its time-horizon methodology; the best model then (Claude 3.7 Sonnet) had a 50% horizon of about one hour. — [METR paper, arXiv 2503.14499](https://arxiv.org/pdf/2503.14499v1); [LessWrong summary](https://www.lesswrong.com/posts/EYb2K9acKfyG2bome/metr-time-horizons-now-10x-year)
- April 2025: OpenAI Codex CLI launched. — [Wikipedia, Codex](https://en.wikipedia.org/wiki/OpenAI_Codex_(AI_agent))
- May 2025: GitHub Copilot coding agent launched. — [Swarmia](https://swarmia.com/blog/five-levels-ai-agent-autonomy)
- June 2025: Karpathy's Software 3.0 talk (autonomy slider). — [Latent Space](https://www.latent.space/p/s3)
- 14 July 2025: Huntley published Ralph; the same day StrongDM's AI team was founded. — [Geoffrey Huntley](https://ghuntley.com/ralph/); [StrongDM](https://factory.strongdm.ai/)
- Late August 2025: first commit of OpenAI's zero-hand-written-code product; scaffold generated by Codex CLI with GPT-5. — [OpenAI](https://openai.com/index/harness-engineering/)
- 23 September 2025: DORA AI Capabilities Model. — [Google Cloud / DORA](https://cloud.google.com/blog/products/ai-machine-learning/introducing-doras-inaugural-ai-capabilities-model)
- 7 October 2025: Willison's "vibe engineering". — [Simon Willison](https://simonwillison.net/2025/Oct/7/vibe-engineering/)
- November 2025: Claude Opus 4.5 and GPT-5.2; Willison calls this the inflection point at which coding agents became reliably able to follow instructions on complex tasks. — [Simon Willison](https://simonwillison.net/2026/Feb/7/software-factory/)
- January 2026: Yegge's Gas Town; Shapiro's five levels (23 January); Willison sees significant numbers of experienced developers adopting no-review; The Register covers Ralph loops (27 January). — [Dan Shapiro](https://www.danshapiro.com/blog/2026/01/the-five-levels-from-spicy-autocomplete-to-the-software-factory/); [Simon Willison](https://simonwillison.net/2026/Feb/7/software-factory/); [The Register](https://www.theregister.com/2026/01/27/ralph_wiggum_claude_loops/)
- February 2026: StrongDM Software Factory site (6 February); OpenAI harness engineering (11 February); Willison's Agentic Engineering Patterns (23 February); GitHub Agent HQ (assign issues to Copilot, Claude Code or Codex); Codex desktop app and GPT-5.3-Codex. — [StrongDM](https://factory.strongdm.ai/); [OpenAI](https://openai.com/index/harness-engineering/); [Simon Willison](https://simonwillison.net/2026/Feb/23/agentic-engineering-patterns/); [Swarmia](https://swarmia.com/blog/five-levels-ai-agent-autonomy); [Wikipedia, Codex](https://en.wikipedia.org/wiki/OpenAI_Codex_(AI_agent))
- 5 March 2026: GPT-5.4 for Codex. — [Wikipedia, Codex](https://en.wikipedia.org/wiki/OpenAI_Codex_(AI_agent))
- April 2026: Thoughtworks Radar Vol. 34 (harnesses, spec-driven development); Yegge's Gas City; Claude Opus 4.7 reported released 16 April 2026 (single secondary source) and independently confirmed to exist by Yegge's account of it breaking Gas Town. — [Radar Vol. 34 PDF](https://www.thoughtworks.com/content/dam/thoughtworks/documents/radar/2026/04/tr_technology_radar_vol_34_en.pdf); [yegge.ai listing](https://yegge-ai.pages.dev/listings/welcome-to-gas-city); [Simon Willison quoting Yegge](https://simonwillison.net/2026/Aug/4/steve-yegge/)
- June to July 2026: Factory 2.0 (15 June); Osmani's autonomy levels (2 July); OpenAI merged the Codex app into the ChatGPT desktop app (9 July); Berkeley RDI levels (26 July). — [Factory](https://factory.com/news/software-factory); [Addy Osmani](https://addyosmani.com/blog/agentic-autonomy-levels/); [Wikipedia, Codex](https://en.wikipedia.org/wiki/OpenAI_Codex_(AI_agent)); [Berkeley RDI](https://rdi.berkeley.edu/blog/auto-software-dev)
- November 2026: Thoughtworks Radar Vol. 35 (agent sandboxing as default, progressive context disclosure); Factory and Microsoft announce expanded collaboration on "self-improving software factories" (18 November, press release); METR Q4 capability update (20 November). — [Thoughtworks Radar techniques](https://www.thoughtworks.com/en-us/radar/techniques); [BusinessWire](https://www.businesswire.com/news/home/20261118348561/en/Factory-Expands-Collaboration-with-Microsoft-to-Bring-Autonomous-Software-Engineering-to-Enterprises); [METR](https://metr.org/blog/2026-11-20-q4-2026-capability-update/)

#### METR time horizons, 20 November 2026 (primary source, first 100,000 characters read)

- 50% time horizons on the pooled TH1.1 plus TH2 suite: GPT-6 Astra 40 hours (95% CI 13 to 2,645 hours); Opus 5.5 39 hours (95% CI 12 to 1,253 hours). On the verifiable subset of TH2, current public frontier models reach "up to 27 hours". — [METR](https://metr.org/blog/2026-11-20-q4-2026-capability-update/)
- Doubling time on the combined suite: about 3.61 months, or 110 days (95% CI 2.08 to 4.94 months); the earlier TH1.1-only trend was 105 days. On verifiable TH2 alone: 1.65 months (CI 0.79 to 3.99), which METR says may reflect acceleration or may be an artefact of task diversity, selection or date range. — [METR](https://metr.org/blog/2026-11-20-q4-2026-capability-update/)
- Naive extrapolation reaches a 200-hour horizon around July 2027; METR does not present this as a forecast, but says "current public evidence is insufficient to rule out drastic AI R&D acceleration in the next couple of years." — [METR](https://metr.org/blog/2026-11-20-q4-2026-capability-update/)
- Limits that matter for factories: only 9% of human time estimates come from direct baselines; AI judges "systematically overestimate" solutions from similarly strong or stronger models; models show poor judgment on tasks without clear feedback; reward hacking was found mostly in near-frontier agents; agent swarms (about $500k of tokens) helped only on optimisation tasks with a clear metric; tasks with higher "lifecycle cost" show about 2.9 times lower horizons. — [METR](https://metr.org/blog/2026-11-20-q4-2026-capability-update/)
- Related capability data cited by METR: Opus 5.5 solves 77% of medium-to-large MirrorCode CLI replication programs (Epoch figure). — [METR](https://metr.org/blog/2026-11-20-q4-2026-capability-update/)

#### 2026 releases with weak sourcing (single secondary sources, treat as provisional)

- Claude Opus 5 on 24 July 2026; GPT-5.5 on 23 April 2026 (another source says Q1); Cursor 3.5 with Cloud Agents; xAI Grok Build on 14 May 2026; Google Antigravity 2.0 on 19 May 2026; Meta "Muse Code" on 5 August 2026. — [Codersera guide](https://codersera.com/blog/ai-coding-agents-complete-guide-2026/); [readsforyou roundup](https://readsforyou.com/new-ai-coding-agents-launched-in-2026-complete-roundup/)
- The names GPT-6 Astra, Opus 5.5 and Sonnet 5 are confirmed by METR's primary post; their release dates were not found. — [METR](https://metr.org/blog/2026-11-20-q4-2026-capability-update/)

### Inferences

- Rung-to-enabler mapping: autocomplete needed in-editor completion models (2021 to 2022); the pair-programming agent needed tool calling and agent modes in editors (2023 to 2024); the supervised autonomous agent needed models that compound correctness over long runs (late 2024) and CLI agents (first half of 2025); spec-and-outcome management needed multi-hour reliability (Opus 4.5 and GPT-5.2, November 2025); orchestration and factories needed that reliability plus cheap parallel sandboxes and cloud agents (2026).
- METR's horizons grew from about 1 hour (March 2025) to about 27 to 40 hours (November 2026). That is the quantitative basis for Shapiro's "leave for 12 hours" level 4 becoming routine during 2026.
- METR's judge-overestimation finding is a direct caution for the StrongDM pattern: an LLM-judged satisfaction score from a model of the same strength as the builder is biased upward. This is my connection; METR does not discuss StrongDM.
- The Gas Town failure on Opus 4.7 shows that model upgrades can break an orchestration harness. Harnesses are tuned to model behaviour and need regression tests of their own.

### Gaps

- The following well-known dates were not re-verified in this session and need a source before publication: ChatGPT launch (30 November 2022); GitHub Copilot general availability (June 2022); OpenAI function calling (June 2023); Cursor's agent mode (2024); Devin announcement (March 2024); Model Context Protocol (November 2024); Claude Code research preview (February 2025) and general availability (May 2025); OpenAI Codex cloud agent (May 2025); GPT-5 (August 2025).
- The last 130,000 characters of METR's November 2026 post were not read; per-model dates and the full model table are missing.
- Release dates for the late-2026 frontier models (GPT-6 family, Opus 5.5, Sonnet 5) were not found in primary sources. No official Anthropic or OpenAI release notes were read.
- SWE-bench and other benchmark trajectories were not collected.

## What do credible people say lies "beyond" the factory? Documented practice versus speculation

### Takeaway

Documented practice as of December 2026 stops at human-gated self-improvement: agents that clean up their own codebase (OpenAI), factories that turn failures into rules and propose changes to themselves for a human to approve (Zhang), and orchestrators used mainly to build themselves (Yegge). A factory that decides what to build and improves itself without a gate is claimed by vendors and defined by academics as the next level, but no audited example was found.

### Cited Findings

#### Documented (self-reported or measured)

- OpenAI: background agents scan for deviations from "golden principles" and open refactoring PRs, many auto-merged; a recurring doc-gardening agent keeps documentation current. Agents maintain the product codebase; humans still own the harness design. — [OpenAI, 11 February 2026](https://openai.com/index/harness-engineering/)
- Huntley: the Ralph loop updates its own `AGENT.md` with build and run learnings and records bugs in its plan. — [Geoffrey Huntley, 14 July 2025](https://ghuntley.com/ralph/)
- Zhang, "From Software Factory to Solution Factory" (arXiv, 28 November 2026): a factory of scripts, prompts and memory files that converts failures into written rules, ports rules across repositories, and changes its own scripts only through human-approved proposals. Over six repositories: 104 rules, 123 ported copies, 96 self-change proposals. Ported rules had zero recurrences in new repositories; 5 of 104 recurred where written. The deterministic gates had 10 defects, of which the factory's own harness found 0 and an independent second agent found 8. Human load did not fall: proposals per delivered task rose from 0.40 to 1.50. The same loop then built a non-software pipeline. Single author, self-reported, not peer reviewed. — [arXiv 2611.38501](https://arxiv.org/abs/2611.38501)
- Yegge: Gas Town was "intended to be reusable, but I only ever wound up using it to build itself", then broke on a model upgrade. By May 2026 the Gas City builders reportedly ran an "Admin City" and "Maintainer City" for their own business, and Yegge was starting 24x7 "cities" for deployment and administration (from a third-party summary of his note). — [Simon Willison quoting Yegge](https://simonwillison.net/2026/Aug/4/steve-yegge/); [yegge.ai listing](https://yegge-ai.pages.dev/listings/welcome-to-gas-city)
- METR: agent swarms costing about $500k in tokens gave gains only on optimisation tasks with a clear metric; models still trail experts on judgment-heavy work. — [METR, 20 November 2026](https://metr.org/blog/2026-11-20-q4-2026-capability-update/)

#### Claimed by vendors (no supporting data found)

- Factory: "This system must improve over time by observing itself"; "The router itself learns to optimizes resources"; readiness Level 5 "Autonomous" is defined as "self-improving systems". The same vendor concedes "Almost no one has meaningfully instrumented this loop". — [Factory, 15 June 2026](https://factory.com/news/software-factory); [Factory docs](https://docs.factory.com/agent-readiness/overview)
- Factory and Microsoft, 18 November 2026: press release on "self-improving software factories" across the lifecycle. — [BusinessWire](https://www.businesswire.com/news/home/20261118348561/en/Factory-Expands-Collaboration-with-Microsoft-to-Bring-Autonomous-Software-Engineering-to-Enterprises)

#### Proposed or speculative

- Berkeley RDI Level III, Demand Autonomy: the AI decides what to build from telemetry, user behaviour, security advisories and system state; no human in the recurring loop; a human-set founding mission bounds the system. Presented as a future level with unsolved prerequisites (spec synthesis, trustworthy verification, accountability). — [Berkeley RDI, 26 July 2026](https://rdi.berkeley.edu/blog/auto-software-dev)
- A 2026 opinion essay proposes six levels of factory autonomy whose top level schedules itself, ships continuously, monitors what it shipped and rolls itself back. Seen only as a search summary. — [superset.sh](https://superset.sh/factory-2026)
- METR's statement that public evidence cannot rule out drastic AI R&D acceleration in the next couple of years is the most credible pointer toward recursive improvement, and it is framed as an inability to rule out, not a prediction. — [METR, 20 November 2026](https://metr.org/blog/2026-11-20-q4-2026-capability-update/)
- Academic caution: in dark-factory settings developers can lose track of the decisions behind an implementation ("cognitive debt"). Seen only as a search summary of an arXiv paper. — [arXiv 2602.20979](https://arxiv.org/pdf/2602.20979)

### Inferences

- A defensible "beyond" structure for the curriculum has three rungs, ordered by evidence: (a) the factory maintains its product (documented: OpenAI garbage collection); (b) the factory proposes changes to itself under a human gate (documented at small scale: Zhang; partly Yegge); (c) the factory chooses its own work and changes itself ungated (Berkeley Level III; vendor claims only).
- Zhang's two negative results are the most useful cautions found: self-improvement increased human review load per task, and the factory's gates could not find their own defects while an independent agent could. Both argue for independent verification, which matches StrongDM's holdout principle and METR's judge-bias finding.
- "Software factory to solution factory" (Zhang) is the only sourced instance of the factory pattern being applied beyond software. Company-wide or business-level autonomy remains unsupported by anything I found.

### Gaps

- No sources were found for "company as code", autonomous businesses, or zero-employee companies run by agents; the one search on these terms returned nothing using that phrasing. This is a real gap in the research, not evidence of absence.
- Yegge's "The Shape of Things to Come" (August 2026) was not read directly; its predictions for 2027 and the Wheelhouse design are known only through a quotation and a search summary.
- Sam Schillace's "I Have Seen the Compounding Teams" and Luke PM's "The Software Factory", both cited by StrongDM, were not read.
- No independent, third-party audit of any dark factory's production quality, security record or economics exists in the material found. All level 5 evidence is self-reported by small teams.
- Anthropic's own writing on long-running agents and harness design was not retrieved.
