# Existing curricula for agentic software development / AI software factories, and the pedagogy of interactive visual learning apps

State as of 2026-12-04. Every syllabus below was read on 2026-12-04 unless another date is given. "Search summary" means the figure came from a search-result summary of the linked page and was not read on the page itself; re-check before quoting. Prices and cohort dates change often.

## 1. What courses, curricula, books and learning resources already exist, what do they cover and in what order?

### Takeaway

The field is crowded with free vendor courses (Anthropic, Google/Kaggle, Microsoft, Hugging Face, DeepLearning.AI, OpenAI) that teach agent building or one tool, and since mid-2026 with paid "software factory" cohorts (USD 995 to 4,500) for senior engineers. Almost nothing covers the full path from "chatbot" to "working software factory" in one free, self-paced, visual sequence. The closest are two small open-source projects and Vercel Academy's text course.

### Cited Findings

**Vendor academies (free)**

- Anthropic Academy lists 29 courses in five groups (2026-12-04). "Start your journey": Claude 101 (13 lectures, 2.5 hr), Claude Code 101 (12 lectures, 1.5 hr), Introduction to Claude Cowork (14, 2.5 hr), Introduction to Claude Tag (11, 2.5 hr), Claude Platform 101 (13, 1.5 hr). "Learn the products": Claude Code in action (9 lectures, 1 hr), Introduction to Model Context Protocol (10, 1 hr), MCP: Advanced topics (11, 1.5 hr), Introduction to subagents (4, 45 min), Introduction to agent skills (6, 1 hr), The AI-native SDLC playbook (14, 1.5 hr), Deploying Claude Enterprise with confidence (14, 2.5 hr). "Become AI fluent": AI Fluency: Framework and foundations (14, 4 hr), AI capabilities and limitations (13, 3.5 hr), Building effective human-agent teams (beta; 5, 45 min). "AI Fluency, for your world": nine audience variants (builders, creative work, educators, pK-12, nonprofits, small businesses, students, facilitators). "Build with the API": Building with the Claude API (67 lectures, 8 quizzes, 9 hr), Tool use with the Messages API (9, 1.5 hr), Introduction to evals (4, 1 hr), Claude with Amazon Bedrock (65, 8 hr), Claude on Google Cloud (66, 8.5 hr). Most courses have one quiz. — [Claude Academy catalogue](https://academy.claude.com/courses)
- The old catalogue URLs now redirect or block: `claude.com/resources/courses` returns a 308 redirect to `academy.claude.com/courses`, and `anthropic.skilljar.com` returned HTTP 403 to an automated fetch on 2026-12-04. — [Claude Academy catalogue](https://academy.claude.com/courses); [Skilljar catalogue](https://anthropic.skilljar.com/)
- Anthropic's courses are free and give a certificate on completion (search summary). Counts in older third-party posts differ (13, 21 courses), which shows the catalogue grows fast; 10 Anthropic courses also launched on Coursera. — [Anthropic Academy](https://anthropic.com/learn); [Coursera blog](https://blog.coursera.org/10-free-anthropic-ai-courses-launch-today-on-coursera-with-more-coming-each-month-to-help-learners-stay-current/); [Tutorials Dojo guide to 21 courses](https://tutorialsdojo.com/?p=40340)
- Lecture counts conflict between sources: a search summary of an earlier catalogue page gave Claude Code in Action 15 lectures and Introduction to MCP 16 lectures; the live catalogue on 2026-12-04 gives 9 and 10. Treat the live page as current. — [Claude Academy catalogue](https://academy.claude.com/courses)
- OpenAI Academy runs a three-part live "Codex Bootcamp" series at 101 / 201 / 301 levels: agentic coding, team workflows, advanced automation (sub-agents, permissions, Codex SDK, production automation patterns). A September 2026 announcement describes a "Build with AI" pathway for developers using Codex or the API, with a course badge for passing an assessment (search summary). — [OpenAI Academy Codex page](https://academy.openai.com/pages/codex-9t6874); [Codex Bootcamp 2026-09-23](https://academy.openai.com/public/resources/codex-bootcamp-2026-09-23); [OpenAI: expanding Academy with new learning paths](https://openai.com/index/expanding-openai-academy-with-new-learning-paths/)
- GitHub Skills / Microsoft Learn: "Expand your team with Copilot coding agent" (enable the agent, assign an issue, track progress) and a separate Agent Mode exercise in a Codespace (OctoFit Tracker app). An awesome-copilot CLI workshop covers Playwright MCP, agent skills and custom agents (search summary). — [MS Learn: Copilot coding agent module](https://learn.microsoft.com/en-us/training/modules/github-copilot-code-agent); [MS Learn: agent mode exercise](https://learn.microsoft.com/training/modules/github-copilot-agent-mode/4-exercise); [awesome-copilot CLI workshop](https://awesome-copilot.github.com/learning-hub/copilot-workshops/cli/)

**Microsoft open curricula (free, MIT, GitHub)**

- "AI Agents for Beginners": 18 lessons in this order: 1 Intro to AI Agents and Use Cases; 2 Agentic Frameworks; 3 Agentic Design Patterns; 4 Tool Use; 5 Agentic RAG; 6 Building Trustworthy Agents; 7 Planning; 8 Multi-Agent; 9 Metacognition; 10 Agents in Production; 11 Agentic Protocols (MCP, A2A, NLWeb); 12 Context Engineering; 13 Agentic Memory; 14 Microsoft Agent Framework; 15 Computer Use Agents; 16 Deploying Scalable Agents; 17 Local AI Agents; 18 Securing AI Agents. 81.7k stars, MIT, 54 translations maintained with Co-op Translator. — [microsoft/ai-agents-for-beginners](https://github.com/microsoft/ai-agents-for-beginners)
- "MCP for Beginners": modules 00 to 12: Introduction; Core Concepts; Security; Getting Started (16 sub-lessons); Practical Implementation; Advanced Topics (18 sub-lessons); Community Contributions; Insights from Early Adoption; Best Practices; Case Studies; Hands-on Workshop; MCP Server Database Integration (13 sub-lessons); Tooling. 17.8k stars, MIT, 54 languages. — [microsoft/mcp-for-beginners](https://github.com/microsoft/mcp-for-beginners)

**Google / Kaggle (free)**

- November 2025 "5-Day AI Agents Intensive": Day 1 Introduction to Agents; Day 2 Agent Tools and Interoperability with MCP; Day 3 Context Engineering: Sessions and Memory; Day 4 Agent Quality; Day 5 Prototype to Production. Each day had a whitepaper. These day topics come from participant posts, not an official list. — [DEV post, day list](https://dev.to/fedtti/ai-agents-from-zero-to-hero-in-5-days-with-kaggle-and-google-4ibk); [Google blog recap 2025](https://blog.google/innovation-and-ai/technology/developers-tools/ai-agents-intensive-recap/)
- June 2026 edition was renamed "5-Day AI Agents: Intensive Vibe Coding Course with Google": free, expert sessions, codelabs, whitepapers, notebooks, capstone; over 353,000 registered participants; over 6,000 capstone submissions from more than 12,000 active capstone participants; now self-paced as a Kaggle Learn guide. — [Google blog recap, 2026-08-03](https://blog.google/innovation-and-ai/technology/developers-tools/ai-agents-intensive-recap-2026/); [Kaggle Learn guide](https://www.kaggle.com/learn-guide/5-day-agents-vibecoding)
- A participant post lists different 2026 day topics: Day 3 Agent Skills, Day 4 Security and Evaluation, Day 5 Spec-Driven Production Development (search summary; unofficial). — [Google blog: 2026 course announcement](https://blog.google/innovation-and-ai/technology/developers-tools/kaggle-genai-intensive-course-vibe-coding-june-2026)
- Google published five developer guides on agent development and production operations on 2026-02-26, based on the Kaggle course, including "Introduction to Agents" and "Agent Tools & Interoperability with MCP" (reported by Japanese trade press; search summary). — [@IT, 2026-04-10](https://atmarkit.itmedia.co.jp/ait/articles/2604/10/news057.html)

**Hugging Face (free, certificates)**

- Agents Course: Unit 0 Onboarding; Unit 1 Agent Fundamentals (tools, thoughts, actions, observations, messages, special tokens, chat templates); Unit 2 Frameworks (smolagents, LangGraph, LlamaIndex); Unit 3 Use Cases; Unit 4 Final Assignment (agent for a benchmark with a student leaderboard); Bonus 1 fine-tuning for function calling; Bonus 2 observability and evaluation; Bonus 3 agents in games (Pokémon battles). About 1 week and 3 to 4 hours per unit; prerequisites basic Python and LLM knowledge; described as "a living project". — [HF Agents Course, Unit 0](https://huggingface.co/learn/agents-course/unit0/introduction)
- MCP Course: Unit 0 Onboarding; Unit 1 MCP Fundamentals, Architecture and Core Concepts (fundamentals certificate); Unit 2 End-to-end Use Case; Unit 3 Deployed Use Case (worked on with Anthropic's Alex Notov); Unit 4 Bonus Units. About 3 to 4 hours per unit; contributors include Anthropic, Gradio, Continue, Llama.cpp. — [HF MCP Course, Unit 0](https://huggingface.co/learn/mcp-course/unit0/introduction)

**DeepLearning.AI**

- "Agentic AI" (Andrew Ng): intermediate, 7h45m, 31 video lessons, 7 code examples, 8 graded assignments (Pro). Covers four design patterns (reflection, tool use, planning, multi-agent) plus task decomposition and evals; prerequisite Python (search summary). — [DeepLearning.AI: Agentic AI](https://www.deeplearning.ai/courses/agentic-ai); [The Batch announcement](https://www.deeplearning.ai/the-batch/check-out-our-course-on-how-to-build-ai-agents)
- "Claude Code: A Highly Agentic Coding Assistant" (Elie Schoppik, Anthropic): intermediate, about 1h50m, 10 lessons: introduction, what is Claude Code, setup and codebase understanding, adding features, testing/debugging/refactoring, plus MCP exercises with Figma and Playwright servers (search summary). — [DeepLearning.AI: Claude Code course](https://www.deeplearning.ai/courses/claude-code-a-highly-agentic-coding-assistant)
- "MCP: Build Rich-Context AI Apps with Anthropic" (Elie Schoppik): intermediate; lessons include MCP Architecture, Chatbot Example, Creating an MCP Server, Creating an MCP Client. Length is given as 1h38m on one page and 1h48m on another (search summary; conflict). — [learn.deeplearning.ai](https://learn.deeplearning.ai/courses/mcp-build-rich-context-ai-apps-with-anthropic/information); [alpha page](https://www.deeplearning.ai/alpha/short-courses/mcp-build-rich-context-ai-apps-with-anthropic)

**Courses that use the words "software factory" (direct subject match)**

- Vercel Academy, "Creating a Software Factory": text-based, hands-on, 14 lessons in five sections: (1) The Trust Bottleneck; (2) Decide What May Proceed; (3) Prove the Request; (4) Build Without Blind Trust; (5) Operate Selective Autonomy. Lessons in order: Would You Merge This; Carry the Receipts; Normalize the Request; Classify Then Authorize; Test the Stopping Rules; Reproduce the Claim; Write the Supported Spec; Challenge the Premise; Build Within Bounds; Package the Proof; Verify in Fresh Context; Gate by Consequence; Publish a Draft; Learn from Failure. The factory maintains a TypeScript notification SDK and turns GitHub issues into durable work orders. Uses "prediction callouts and observable checks rather than scored quizzes". Needs Node 24, Vercel CLI, GitHub and Vercel accounts, AI Gateway access. No course fee stated; running cost can be USD 0 on free allowances. Page last updated 2026-12-04. — [Vercel Academy](https://vercel.com/academy/creating-a-software-factory)
- Warp Learn, "Build a self-improving software factory": short videos with a written explanation and "Check your understanding" multiple-choice questions. Unit 1: What is factory engineering? (5 min); What is a software factory? (4 min); Set up your factory (15 min); Tour the factory floor (8 min). Sequenced as "crawl, walk, run": automations, then the inner factory loop, then the outer (self-improvement) loop. Defines a software factory as an automation loop that orchestrates agents to build software better over time; "factory engineers" own cost per unit of work, code quality, and agent permissions. Aimed at teams of 10+ engineers; tied to Warp's product. Later units were not visible. — [Warp Learn](https://www.warp.dev/learn/build-a-self-improving-software-factory/what-is-a-software-factory)
- Maven, "Build a Software Factory: Hands-off agentic coding for experienced engineers" (Matt Wynne, Aldric Giacomoni, David Laing, Jeremy Lightsmith): live cohort USD 2,450, 2027-01-12 to 2027-02-05, 7 lessons and 4 projects, two 90-minute sessions a week; self-paced beta USD 995. Visible modules: Welcome, Loops, Validation, Assembly lines. Audience: experienced developers who "use AI but don't trust its output without reviewing every line". — [Maven: Build a Software Factory](https://maven.com/lean-software-production/hands-off-agentic-coding)
- Maven, "Agentic Software Factory for Engineers" (Paramanantham Harrison): 3 weeks, 9 live sessions. Week 1 Design Your Workflow (triage-to-PR workflow; checks and human approvals per stage). Week 2 Write Your Blueprint (rules, skills and commands; hooks and verification gates). Week 3 Build Your Software Factory (decompose plans and run agents in isolation; gate, retry and ship verified pull requests). Three projects, the last a capstone. For senior and staff engineers and tech leads. Price not on page. — [Maven: Agentic Software Factory](https://maven.com/learnwithparam/agentic-software-factory)
- Maven, "Build Your Agentic Software Factory" (Agentic Ventures): two weeks, open to non-coders (search summary). — [Maven: agent-factory](https://maven.com/agentic-ventures/agent-factory)
- AI Hero (Matt Pocock), "Software Factories for Real Engineers": 2-week cohort that started 2026-11-09, 5 to 8 hours a week, 7 workshops, office hours, progress tracking, Discord; list price USD 1,295 per seat on the team page; enrolment closed, waitlist open. Partial module list: Domain Language, Filing Your Own Fix PR, The Hero Moment, The Parallel Ticket Queue, Whiteboard Your Own System, Build Vs. Buy (search summary; full syllabus not confirmed). The separate self-paced "AI Coding Crash Course" lists USD 299. — [AI Hero cohort page](https://www.aihero.dev/cohorts/software-factories-for-real-engineers-xdy1m); [AI Hero for teams](https://www.aihero.dev/for-teams); [AI Hero cohorts](https://www.aihero.dev/cohorts)
- Xebia Academy, "AI Software Factory Engineering Foundation": 2-day in-person course for senior engineers and tech leads who already use agentic coding tools; orchestration, specialised agents, guardrails, automated reviews; uses Claude Code; sessions in October and November 2026 (search summary). — [Xebia Academy](https://academy.xebia.com/?p=66115)
- Stanford CS146S "The Modern Software Developer" (Mihail Eric), Fall 2026: course description names "MCP, agent skills, spec-driven development, loop engineering, and the software factory". Tue/Thu 5:30 to 6:20 PM. Fall 2025 was the first offering; a secondary summary says it walked the SDLC (prompting, agents, IDE, terminal, testing, review, app building, ops, future) over 10 weeks. — [themodernsoftware.dev](https://themodernsoftware.dev/); [Stanford bulletin CS 146S](https://bulletin.stanford.edu/course/cs-146s); [secondary course summary, 2026-02-23](https://akjamie.github.io/post/2026-02-23-stanford-cs146s-summary)
- AI Engineer World's Fair 2026 (2026-06-29 to 07-02, San Francisco) had a "Software Factories" track, a "Coding Agents & Software Factories" opening keynote in a draft schedule, and a Day 4 keynote on "Harness Engineering" (search summary; sources disagree on 20+ versus 29 tracks). — [ai.engineer World's Fair](https://ai.engineer/wf); [World's Fair llms.md](https://ai.engineer/wf/llms.md); [DEV recap](https://dev.to/hanzla/inside-ai-engineer-worlds-fair-2026-what-6000-engineers-showed-up-to-build-fgm)

**Paid practitioner courses**

- IndyDevDan, "Tactical Agentic Coding": USD 599 individual, one-time, lifetime; about 6.5 hours, 8 lessons: 1 Hello Agentic Coding; 2 The 12 Leverage Points of Agentic Coding; 3 Success is Planned: The 80-20 of Agentic Coding; 4 AFK Agents: Let Your Product Build Itself; 5 Close The Loops: More Compute, More Confidence; 6 Let Your Agents Focus: Agentic Review and Documentation; 7 ZTE: The Secret of Agentic Engineering; 8 The Agentic Layer. For mid-to-senior engineers, "not for beginners"; Claude Code is the main tool; expect USD 50 to 500 of API use. Follow-on "Agentic Horizon" has 6 lessons: Elite Context Engineering; Agentic Prompt Engineering; Building Domain-Specific Agents; Multi-Agent Orchestration; Agent Experts; The Codebase Singularity. — [agenticengineer.com](https://agenticengineer.com/tactical-agentic-coding)
- Hamel Husain and Shreya Shankar, "AI Evals For Engineers & PMs": USD 4,500 live cohort, 2027-01-30 to 2027-03-27, 15 live sessions, 10 lessons, 3 to 5 hours a week. Order: L1 Building Agents You Can Evaluate; L2 Synthetic Data and Scenarios; L3 Error Analysis, Finding Failures; L4 Error Analysis, Measuring with Evaluators; L5 CI/CD for Agents; L6 Safety and Adversarial Evaluation; L7 Improving Agents: Accuracy and Joint Optimization; Bonus Evaluating Agent Traces; L8 Improving Agents: Cost. — [Maven: AI Evals](https://maven.com/parlance-labs/evals)

**Guides, books and frameworks**

- Simon Willison, "Agentic Engineering Patterns" (started 2026-02-23): (1) Principles: What is agentic engineering?; Writing code is cheap now; Hoard things you know how to do; AI should help us produce better code; Anti-patterns. (2) Working with coding agents: How coding agents work (LLMs, prompt templating, token caching, tool calling, system prompts, reasoning, the agent loop); Using Git with coding agents; Subagents. (3) Testing and QA: Red/green TDD; First run the tests; Agentic manual testing. (4) Understanding code: Linear walkthroughs; Interactive explanations. (5) Annotated prompts. (6) Appendix: Prompts I use. — [Agentic Engineering Patterns](https://simonwillison.net/guides/agentic-engineering-patterns/); [introduction post](https://simonwillison.net/2026/Feb/23/agentic-engineering-patterns/)
- "12-Factor Agents" (Dex, HumanLayer): 1 Natural Language to Tool Calls; 2 Own your prompts; 3 Own your context window; 4 Tools are just structured outputs; 5 Unify execution state and business state; 6 Launch/Pause/Resume with simple APIs; 7 Contact humans with tool calls; 8 Own your control flow; 9 Compact Errors into Context Window; 10 Small, Focused Agents; 11 Trigger from anywhere; 12 Make your agent a stateless reducer; honourable mention 13 Pre-fetch all the context you might need. 27.6k stars; code Apache 2.0, content CC BY-SA 4.0. — [humanlayer/12-factor-agents](https://github.com/humanlayer/12-factor-agents)
- Gene Kim and Steve Yegge, "Vibe Coding" (IT Revolution; foreword by Dario Amodei): Part 1 Why Vibe Code; Part 2 The Theory and Practice of Vibe Coding; Part 3 The Tools and Techniques of Vibe Coding; Part 4 Going Big: Beyond Individual Developer Productivity; appendix on Inner/Middle/Outer Loops. — [Simon & Schuster listing](https://www.simonandschuster.com/books/Vibe-Coding/Gene-Kim/9781966280026); [Perlego contents](https://www.perlego.com/book/5473868/vibe-coding-building-productiongrade-software-with-genai-chat-agents-and-beyond-pdf)
- Steve Yegge's eight levels of AI adoption (as reported 2026-02-10): 1 no AI; 2 coding agent in IDE with permissions on; 3 agent in IDE, "YOLO mode"; 4 no longer looking at diffs but at what the agent is doing; 5 agent only, look at code in the IDE later; 6 several agents; 7 10+ agents managed by hand; 8 build your own orchestrator. Gas Town is his open-source orchestrator. — [Pragmatic Engineer, 2026-02-10](https://newsletter.pragmaticengineer.com/p/steve-yegge-on-ai-agents-and-the)
- Dan Shapiro's five-level model of AI-assisted programming runs from "spicy autocomplete" to the "dark factory", modelled on driving-automation levels. StrongDM's AI team published a "Software Factory" manifesto on 2026-02-06 with the line "If you haven't spent at least $1,000 on tokens today per human engineer, your software factory has room for improvement" (StrongDM's own claim; no independent verification found). — [Simon Willison, 2026-01-28](https://simonwillison.net/2026/Jan/28/the-five-levels/); [Stanford Law commentary, 2026-02-08](https://law.stanford.edu/2026/02/08/built-by-agents-tested-by-agents-trusted-by-whom/)
- Geoffrey Huntley: free "How to Build a Coding Agent" workshop (August 2025, Go repo) that starts from a basic Claude chatbot and adds file reading, directory listing, shell execution, editing and code search; "everything is a ralph loop" post; "Everything Is a Factory" keynote at AI Engineer Melbourne 2026; Loom described as an orchestrator / software factory. No paid Huntley course or formal syllabus was found (search summary). — [ghuntley.com/loop](https://ghuntley.com/loop/); [Web Directions: Everything is a Factory](https://webdirections.org/blog/everything-is-a-factory-geoff-huntley-at-ai-engineer-melbourne-2026/); [Latent Space wiki](https://latent.space/wiki/geoffrey-huntley/)
- O'Reilly books: Addy Osmani, "Beyond Vibe Coding" (August 2025, 254 pages; chapters include vibe coding versus AI-assisted engineering, "Beyond the 70%", AI-driven prototyping, security/maintainability/reliability, the future); Michael Albada, "Building Applications with AI Agents" (September 2025; chapters include introduction, designing agent systems, UX for agentic systems, tool use, orchestration, learning, monitoring in production, human-agent collaboration); Chip Huyen, "AI Engineering" (December 2024); Husain and Shankar, "Evals for AI" (O'Reilly listing) (search summary; full tables of contents not retrieved). — [Beyond Vibe Coding](https://www.oreilly.com/library/view/beyond-vibe-coding/9798341634749); [Building Applications with AI Agents](https://www.oreilly.com/library/view/building-applications-with/9781098176495/); [Evals for AI](https://www.oreilly.com/library/view/evals-for-ai/9798341660717/part04.html)
- Berkeley RDI "Agentic AI" MOOC, Fall 2025: about 12 weekly lectures, first by Dawn Song on 2025-09-08, last on Agentic AI Safety and Security on 2025-12-08; free and open; RDI describes the programme as Fall 2025 to Spring 2026. No 2026-27 lecture list was found (search summary). — [Berkeley RDI Agentic AI F25](https://rdi.berkeley.edu/agentic-ai/f25); [Berkeley RDI education](https://rdi.berkeley.edu/education)
- roadmap.sh has an AI Agents roadmap and a Claude Code roadmap; the repo is open source (search summary). — [roadmap.sh/ai-agents](https://roadmap.sh/ai-agents); [developer-roadmap repo](https://github.com/nilbuild/developer-roadmap)

### Inferences

- Three clusters exist: (a) "build an agent" curricula (Microsoft, Hugging Face, Google, DeepLearning.AI, Berkeley), (b) "use a coding agent well" curricula (Anthropic, OpenAI, GitHub, Willison, TAC, CS146S), and (c) "engineer the factory" curricula (Vercel, Warp, three Maven cohorts, AI Hero, Xebia). Cluster (c) appeared in 2026 and is almost all paid, cohort-based and aimed at senior engineers.
- The term "software factory" is now mainstream (conference track, Stanford course description, vendor academies), so a course with that name will be found by search, but it will also compete with Vercel and Warp, which use the term to sell their platforms.
- Price ladder: free vendor material; USD 299 to 599 self-paced video; USD 995 to 2,450 factory cohorts; USD 4,500 for evals.

### Gaps

- Anthropic's Skilljar pages returned 403; per-lesson outlines of individual Anthropic courses were not read.
- CMU agent courses: nothing retrieved. Berkeley 2026-27 syllabus: not found.
- Full syllabus of AI Hero's cohort and later weeks of the Wynne Maven course are collapsed or closed.
- Full O'Reilly tables of contents and the exact "Vibe Coding" chapter list were not retrieved.
- CS146S week-by-week syllabus: the syllabus tab did not load (404 on `/syllabus`).
- Official Google list of whitepaper titles and of 2026 day topics was not reached; day lists come from participants.

## 2. Which topics appear in nearly every curriculum, which are rare, how are they sequenced, are there direct competitors, and what do learners say is missing?

### Takeaway

Nearly every curriculum covers the agent loop, tool use, MCP, context and memory, multi-agent/subagents, and evaluation, usually in that order. Risk routing, evidence gates, cost per unit of work, queue/throughput thinking and the self-improvement loop appear only in the 2026 factory courses. Direct competitors for a free, level-based, animated course exist but are tiny (5 and 0 GitHub stars); no one has done it in the stepped-simulation style of the reference system-design course.

### Cited Findings

**Common core and typical order**

- Microsoft orders: intro, frameworks, design patterns, tool use, RAG, trust, planning, multi-agent, metacognition, production, protocols (MCP/A2A), context engineering, memory, then deployment, local and security. — [microsoft/ai-agents-for-beginners](https://github.com/microsoft/ai-agents-for-beginners)
- Google 2025 orders: agents, tools and MCP, context (sessions and memory), quality, prototype to production. — [DEV post, day list](https://dev.to/fedtti/ai-agents-from-zero-to-hero-in-5-days-with-kaggle-and-google-4ibk)
- Hugging Face orders: fundamentals (thought-action-observation), frameworks, use cases, benchmark capstone, with evaluation only as a bonus unit. — [HF Agents Course](https://huggingface.co/learn/agents-course/unit0/introduction)
- Willison orders: principles, how agents work (including token caching and the loop), Git, subagents, testing, code understanding, worked prompts. — [Agentic Engineering Patterns](https://simonwillison.net/guides/agentic-engineering-patterns/)
- TAC orders: mindset, leverage points, planning, AFK (away-from-keyboard) agents, closing loops, review and documentation, zero-touch engineering, the "agentic layer". — [agenticengineer.com](https://agenticengineer.com/tactical-agentic-coding)
- The Haple course orders: the shift; working with one agent (context, explore-plan-implement-verify, specs, closing the loop, review, recovery); toolkit (memory files, tools/CLIs/MCP, skills/commands/hooks, Git); scaling up (subagents, parallel agents, long-running loops, "Harness engineering: build the factory"); quality, safety, teams (agent-friendly codebases, evals, prompt injection and the lethal trifecta, teams); the engineer you become. — [Haple/agentic-engineering](https://github.com/Haple/agentic-engineering)
- The factory cohorts order: workflow and stage gates first, then rules/skills/hooks, then decomposition, isolation, retries and verified PRs (Harrison); loops, validation, assembly lines (Wynne et al.). — [Maven: Agentic Software Factory](https://maven.com/learnwithparam/agentic-software-factory); [Maven: Build a Software Factory](https://maven.com/lean-software-production/hands-off-agentic-coding)

**Rare topics**

- Risk classification and authorisation before work starts, reproducing the claim before changing code, verifying in a fresh context, gating by consequence, and turning failures into evaluations appear as named lessons only in Vercel's course. — [Vercel Academy](https://vercel.com/academy/creating-a-software-factory)
- Cost per unit of work and agent permissions as an owned responsibility, and an explicit outer self-improvement loop, appear in Warp's course. — [Warp Learn](https://www.warp.dev/learn/build-a-self-improving-software-factory/what-is-a-software-factory)
- Cost optimisation as its own lesson and CI/CD for agents appear in the evals course. — [Maven: AI Evals](https://maven.com/parlance-labs/evals)
- Stateless-reducer design, pause/resume and unifying execution state with business state appear in 12-Factor Agents. — [humanlayer/12-factor-agents](https://github.com/humanlayer/12-factor-agents)

**Existing level models (possible spine for a level-based course)**

- Yegge's eight levels (no AI to own orchestrator). — [Pragmatic Engineer, 2026-02-10](https://newsletter.pragmaticengineer.com/p/steve-yegge-on-ai-agents-and-the)
- Shapiro's five levels (spicy autocomplete to dark factory). — [Simon Willison, 2026-01-28](https://simonwillison.net/2026/Jan/28/the-five-levels/)
- OpenAI's 101/201/301 bootcamp levels. — [OpenAI Academy Codex page](https://academy.openai.com/pages/codex-9t6874)
- Warp's crawl/walk/run: automations, inner loop, outer loop. — [Warp Learn](https://www.warp.dev/learn/build-a-self-improving-software-factory/what-is-a-software-factory)

**Direct competitors (free, visual or interactive, same subject)**

- Haple, "Agentic Engineering" (learn-agentic-engineering.pages.dev): free, no sign-up, 24 lessons, about 98 minutes, six modules. Lessons are not video: each is a JSON list of scenes (terminals, diffs, diagrams, charts, quizzes) rendered live by a GSAP engine and synced word by word to an AI voice; scrubbable and searchable; transcript, quiz and a "try it with your agent" prompt per lesson; progress saved in the browser; content CC BY 4.0, code MIT. Built by distilling about 3,000 insights from 82 talks and 44 articles with a model, then Claude wrote the lessons; every claim links to a source. Also ships as an agent skill (`npx skills add Haple/agentic-engineering`) and llms.txt. 5 GitHub stars, 7 commits at time of reading. — [Haple/agentic-engineering](https://github.com/Haple/agentic-engineering); [course site](https://learn-agentic-engineering.pages.dev)
- HU Dongpin, "agent-edu" (aicourse.top): free, no account, MIT. Three parts: an illustrated handbook with scripted simulations that works offline with no API key; an in-browser Lab that calls DeepSeek with the learner's own key; a nine-stage TypeScript course run locally, with a Stage 9 transfer project (agent loop, permission gate, mandatory reviewer, prompt injection). Handbook sections: Writing code; Prompt engineering; Context engineering; Loop engineering; Graph engineering; Harness engineering; Evaluation engineering; Security engineering; Which one, when; Play the game. Nine interface languages including Arabic with right-to-left layout. Next.js 16 static export on Vercel. Includes a 90-minute lesson plan for teachers. 0 stars at time of reading. Aimed at people new to software engineering. — [HUDongpin/agent-edu](https://github.com/HUDongpin/agent-edu)
- walkinglabs, "learn-harness-engineering": text tutorial "from 0 to 1" (search summary). — [walkinglabs/learn-harness-engineering](https://github.com/walkinglabs/learn-harness-engineering)
- Paid visual alternative: Leanpub "AI Engineering Visualized: Agents, The Course" with doodle-style visuals (search summary). — [Leanpub](https://leanpub.com/c/ai-engineering-visualized-agents-course)
- Vercel's and Warp's factory courses are free to read but are text and video respectively, and each is built around the vendor's own platform. — [Vercel Academy](https://vercel.com/academy/creating-a-software-factory); [Warp Learn](https://www.warp.dev/learn/build-a-self-improving-software-factory/what-is-a-software-factory)

**Learner feedback**

- An "Ask HN" thread asked for evidence, beyond hype, that agentic coding gives net-positive results; a commenter noted that prominent people "get money from people booking them for courses and consulting" (search summary). — [Ask HN: evidence that agentic coding works](https://hn.svelte.dev/item/46691243)
- Practitioner comments describe tool behaviour as inconsistent between versions, which makes tool-specific tutorials go stale (search summary). — [HN thread](https://news.ycombinator.com/item?id=47006615)
- The target audience description in two paid factory courses states the unmet need directly: engineers "use AI but don't trust its output without reviewing every line" and "have built an agent loop and spend more time babysitting it than they'd like". — [Maven: Build a Software Factory](https://maven.com/lean-software-production/hands-off-agentic-coding)
- TAC warns learners to budget USD 50 to 500 in API use; Vercel's course needs a payment method on file. Cost of hands-on practice is a real barrier in this subject. — [agenticengineer.com](https://agenticengineer.com/tactical-agentic-coding); [Vercel Academy](https://vercel.com/academy/creating-a-software-factory)

### Inferences

- A defensible sequence, common to most sources: chat completion; tool calling; the agent loop; context window and caching; memory files and rules; MCP and skills; planning and specs; verification (tests, closing the loop); subagents; parallel agents and isolation (worktrees, sandboxes); long-running loops; orchestration and queues; gates, risk routing and human approval; evals and observability; security (prompt injection, permissions); cost and throughput; self-improvement loop. Levels can map onto Yegge's or Shapiro's ladder, which learners may already know.
- Gaps a new course can fill: (1) no free course shows the factory as a system with flow, queues, bottlenecks and failure modes in the way system-design courses show load balancers and queues; (2) no course lets a learner run a factory in simulation without API keys or spend, except agent-edu's scripted handbook at beginner level; (3) economics (tokens, cache hit rate, cost per merged PR, review bottleneck) is thinly taught; (4) vendor neutrality: most free material is tied to one vendor's tool; (5) most factory content is priced for senior engineers with employer budgets.
- Both direct competitors are AI-generated or solo projects with almost no traction, so the niche is open but the bar for attention is quality and distribution, not existence.

### Gaps

- No systematic learner-complaint data was found (no Reddit or HN thread specifically reviewing these courses). The feedback points above are thin and partly second-hand.
- No enrolment or completion numbers for the factory cohorts.
- Not checked whether Haple's course had any public discussion.

## 3. What makes visual, stepped, simulation-based explanations work (practice of explorable explanations and interactive courses)?

### Takeaway

Practitioners agree on a small set of rules: start from a question and a concrete experience, guide attention rather than hand over a free sandbox, build bottom-up from the simplest case, let the learner control pace, and end with open exploration. The cost is high: one to three months per essay, about two years per course.

### Cited Findings

- Bret Victor's 2011 essay "Explorable Explanations" coined the term; his aim is "to change people's relationship with text" and enable "truly active reading"; he introduced reactive documents and the Tangle library. Explorables differ from plain widgets because they guide the reader's attention to particular phenomena in the simulation (search summary of the essay and encyclopaedia entry). — [Explorable Explanations](https://worrydream.com/ExplorableExplanations/); [Wikipedia: Explorable explanation](https://wikipedia.com/wiki/Explorable_explanation)
- Nicky Case's three steps: (1) Start with a question: the reader must be curious first; "love your question"; traditional teaching often answers questions the student never asked. (2) Climb the ladder of abstraction: start with a concrete experience and act before theory; move up gradually; link points with "therefore" and "but", not "and then"; step back down to concrete examples. (3) End with a question: say why it matters and offer a sandbox where the reader's own questions take over. Aim to "smart the people up", not "dumb the ideas down". — [How I make an explorable explanation](https://blog.ncase.me/how-i-make-an-explorable-explanation/)
- A reading list summarises Case's pattern as Overview, Deconstruct, Reconstruct, ending with a sandbox (search summary; second-hand). — [Explorable explanations: 4 more design patterns](https://blog.ncase.me/explorable-explanations-4-more-design-patterns/)
- Sam Rose (samwho.dev) makes visual interactive essays about software; each takes one to three months; he builds bottom-up from the simplest example; he cites Bartosz Ciechanowski as the model he wanted to apply to programming (search summary). — [samwho.dev](https://samwho.dev/); [Sam Rose on Technical Blogging](https://writethatblog.substack.com/p/sam-rose-on-technical-blogging)
- Sam Rose's ngrok essay on prompt caching (December 2025) is nominally about caching but "quickly expands to cover tokenization, embeddings, and the basics of the transformer architecture"; Simon Willison calls him "one of my favorite authors of explorable interactive explanations". Rose is a Senior Developer Educator at ngrok. This is a working model of an LLM-internals explainer on a topic (caching, cost) that sits inside a factory curriculum. — [ngrok: prompt caching](https://ngrok.com/blog/prompt-caching/); [Simon Willison, 2025-12-19](https://simonwillison.net/2025/dec/19/sam-rose-llms)
- Josh Comeau builds his course platform himself on Next.js with MDX (next-mdx-remote) so that lessons can embed interactive components; building his own platform "easily doubled the development time"; he has said "it takes me like two years to make a course"; a podcast episode about his teaching is titled "Engaging learners with a chance to struggle" (search summary). — [How I built my blog](https://www.joshwcomeau.com/blog/how-i-built-my-blog/); [Indie Hackers AMA](https://www.indiehackers.com/post/launched-my-first-course-earned-over-us-500-000-ama-4382405cd5); [Reactiflux transcript](https://reactiflux.com/transcripts/josh-comeau)
- Brilliant.org: no videos; interactive problem solving is the main teaching method ("learn by doing"); a built-in tutor gives hints step by step rather than the answer. Its claim that interactive learning is "6x more effective" than lecture video is its own marketing (search summary). — [How Brilliant teaches](https://brilliant.org/resources/choosing-brilliant/how-brilliant-teaches-math/); [Why Brilliant](https://brilliant.org/help/why-brilliant/)
- Execute Program (Gary Bernhardt): very short lessons; every prompt is answered by running code; lessons do not unlock until prerequisites are successfully reviewed; spaced-repetition reviews use 5 levels (fewer than language-learning systems) because programming topics reinforce each other; a missed review answer only penalises the learner on "give up"; machine grading causes false negatives on trivial typos. — [Execute Program: spaced repetition](https://www.executeprogram.com/spaced-repetition); [Andy Matuschak's notes on Execute Program](https://notes.andymatuschak.org/Execute_Program)
- ByteByteGo (Alex Xu) teaches system design through illustrated explanations, architecture case studies and animated video; its free "system-design-101" repo is the open distribution channel (search summary; third-party reviews). — [ByteByteGo system-design-101](https://github.com/ByteByteGoHq/system-design-101)
- Reference model observed directly: the "System Design" course by Dilum Sanjaya presents each lesson as one animated diagram with a fixed number of named steps (lesson 1: "10 min · Beginner · 10 steps": Hit Enter, Find address, Connect, Request, Fetch data, Response, More files, Slow query, Far away, Recap), a live metrics strip (DNS lookup, Connect, Request + server, Download, Total), Fit/Replay/Pause controls and keyboard control (arrow keys step, R replay, Space pause). Each step carries short prose, a typed callout (Watch out, Good to know, Key idea, Coming up), a "changes" list (for example "− Worker crashed") and updated metrics; step kinds include Trade-off, Insight and Recap; each lesson lists learning goals tied to specific steps. — [designed-to-scale.vercel.app](https://designed-to-scale.vercel.app) (page and JavaScript bundle inspected 2026-12-04)
- Simon Willison's guide treats "Interactive explanations" as an agentic-engineering pattern in its own right: having an agent build an interactive explanation of code or a concept. — [Agentic Engineering Patterns](https://simonwillison.net/guides/agentic-engineering-patterns/)

### Inferences

- The stepped format of the reference course matches the practitioner rules: one concrete scenario per lesson (one page load, one queue), a problem introduced by a step ("Slow query", "Worker crashed"), a fix, and metrics that change visibly. For a factory course the same shape works: one ticket travels through the factory; then a failure appears (context overflow, flaky test, review backlog, runaway cost) and the next component is introduced as the remedy.
- A "what breaks next" narrative is the system-design equivalent of Case's "therefore / but" chain.
- Hand-crafted explorables are slow. The two fast examples (Haple, and the data-driven scene format of the reference course) both use a declarative scene/step schema rendered by one engine. That is the realistic way to produce 30 to 40 lessons.

### Gaps

- No first-hand source was retrieved for Bartosz Ciechanowski's process, for "The Illustrated Transformer" (Jay Alammar), Scrimba, Codecademy or neetcode. Nothing in these notes should be attributed to them.
- No controlled evidence was found that explorable explanations as a genre beat well-written static text; practitioner claims are experience-based. The research in section 4 is the nearest evidence.
- How ByteByteGo produces its animations was not found.

## 4. What does learning science say that is directly applicable?

### Takeaway

Animation helps only modestly on average (g about 0.23 to 0.37) and mainly when the motion itself is what must be learned; segmentation, learner pacing, signalling and removing decoration have larger and more reliable effects. Retrieval practice and spacing are the best-supported study techniques, and problem-first design helps conceptual understanding when followed by instruction, but novices still need worked examples that fade.

### Cited Findings

**Animation versus static pictures**

- Höffler and Leutner (2007): 26 studies, 76 pairwise comparisons, overall advantage for animation d = 0.37; larger when the animation is representational rather than decorative, when it is highly realistic, and when procedural-motor knowledge is the goal. — [Höffler & Leutner 2007](https://www.leibniz-ipn.de/en/research/publications/instructional-animation-versus-static-pictures-a-meta-analysis)
- Berney and Bétrancourt (2016): 140 pairwise comparisons, overall g = 0.226 in favour of animation; the effect was significant when learning was system-paced (search summary; the exact pacing contrast was truncated). — [Berney & Bétrancourt, conference version](https://tecfa.unige.ch/perso/sandra/pdf/Earli2016_berney_betrancourt_FINAL.pdf)
- Castro-Alonso et al. (2019): 82 comparisons, g = 0.23. Ploetzner et al. (2020) re-analysed Berney and Bétrancourt's data with a moderator for whether the displayed changes are relevant to what must be learned: g = 0.340 when simple features of change had to be learned, g = 0.647 for complex features, g = 0.043 (negligible) when neither. — [Instructional Science 2021 study summarising these](https://link.springer.com/article/10.1007/s11251-021-09541-w)
- Tversky, Morrison and Bétrancourt (2002), "Animation: can it facilitate?": animations often fail because they are "too complex or too fast to be accurately perceived" (the Apprehension Principle); many reported advantages are confounds, because the animated version carried more information or was interactive; "judicious use of interactivity may overcome both these disadvantages". — [Tversky et al. 2002](https://hci.stanford.edu/courses/cs448b/papers/Tversky_AnimationFacilitate_IJHCS02.pdf)

**Mayer's multimedia principles (median effect sizes; figures vary by edition)**

- Coherence (remove extraneous material): d about 0.86 (18 of 19 tests in one summary; 23 of 23 in another). Signalling (highlight the essential): 0.70 (26 of 28) or 0.69 (15 of 16). Segmenting (learner-paced parts): 0.77 (10 of 10) or 0.67 (7 of 7). Pre-training (teach names and characteristics of key parts first): 0.92 (7 of 7) in earlier work. Modality: 0.97 in a 2005 chapter, 0.65 across 76 studies in a later review. — [Mayer, research-based principles (UNH copy)](https://www.unh.edu/teaching-learning-resource-hub/sites/default/files/media/2023-06/itow-research-based-principles-for-designing-multimedia-instruction-mayer.pdf); [Chartered College summary](https://my.chartered.college/?p=6958); [Cambridge Handbook chapter: segmenting, pretraining, modality](https://www.cambridge.org/core/books/cambridge-handbook-of-multimedia-learning/principles-for-managing-essential-processing-in-multimedia-learning-segmenting-pretraining-and-modality-principles/4110A2275F6DCD02DAB1F8B37BA7E5CE)

**Worked examples, cognitive load, expertise reversal, fading**

- Worked-example effect (cognitive load theory): for novices, studying worked examples is more effective than solving the equivalent problems; once prior knowledge exists, problem solving becomes more effective. Kalyuga, Ayres, Chandler and Sweller (2003) named this the expertise reversal effect. — [Wikipedia: Worked-example effect](https://en.wikipedia.org/wiki/Worked-example_effect); [Wikipedia: Expertise reversal effect](https://en.wikipedia.org/wiki/Expertise_reversal_effect)
- Faded worked examples structure the move from studying examples to solving problems, and fading tailored to the learner is effective (secondary summary). — [Wikipedia: Expertise reversal effect](https://en.wikipedia.org/wiki/Expertise_reversal_effect)
- Caveat: with less-structured tasks (legal reasoning), Nievelstein et al. (2013) found the worked-example effect for both novice and advanced students and no expertise reversal; examples may stay useful longer when tasks are ill-structured. — [Utrecht University record](https://research-portal.uu.nl/en/publications/the-worked-example-and-expertise-reversal-effect-in-less-structur/)

**Productive failure / problem-first**

- Sinha and Kapur (2021, Review of Educational Research): 53 studies, 166 comparisons of problem solving followed by instruction (PS-I) against instruction first; Hedges' g = 0.36 [0.20, 0.51] in favour of PS-I; g between 0.37 and 0.58 when designs follow productive-failure principles closely; a bias-adjusted estimate of 0.87 is also reported (not comparable with the headline figure). — [Sinha & Kapur 2021 record](https://ouci.dntb.gov.ua/works/4KnMgZq7); [ETH record of related comparative meta-analysis](https://research-collection.ethz.ch/handle/20.500.11850/492056)

**Retrieval practice and spacing**

- Dunlosky et al. (2013, Psychological Science in the Public Interest 14(1), 4-58) rated 10 techniques: practice testing and distributed practice are high utility; elaborative interrogation, self-explanation and interleaved practice are moderate; summarisation, highlighting, keyword mnemonic, imagery for text and rereading are low. Retrieval formats work better than recognition formats such as multiple choice, and more practice testing is better. — [APS summary](https://www.psychologicalscience.org/news/releases/which-study-strategies-make-the-grade.html); [PubMed record](https://www.pubmed.gov/26173288/)

**Mastery learning**

- Kulik, Kulik and Bangert-Drowns (1990): meta-analysis of 108 controlled evaluations; mastery learning programmes have positive effects on examination performance; a secondary source gives an average effect of about 0.52 SD and larger effects for weaker students (not confirmed against the original). — [Kulik et al. 1990 (copy)](https://www.academia.edu/81783373/Effectiveness_of_Mastery_Learning_Programs_A_Meta_Analysis)

### Inferences

- Animate only what changes and matters: token flow through a context window, a queue filling, a retry loop, a ticket moving between agents. Do not animate decoration. Ploetzner's moderator result is the strongest argument for this.
- Stepped, learner-paced animation is the correct default (segmenting principle plus Tversky's apprehension point). Autoplay should be optional; Replay and Pause, as in the reference course, are justified by the evidence.
- Introduce component names before the dynamic scene (pre-training), keep one diagram per idea (coherence), and highlight the single element that changed in each step (signalling).
- Lesson rhythm supported by the evidence: short prediction or "what breaks next?" prompt (productive failure, low stakes), then the stepped worked example, then a faded variant where the learner supplies the next step, then retrieval questions, with spaced review in later lessons.
- Because the audience ranges from beginners to senior engineers, expertise reversal argues for skippable scaffolding and a faster path (for example a "challenge first" mode) for experienced learners.
- Mastery gating (Execute Program style) has evidence behind it, but hard gates conflict with free browsing; soft gates (recommended order, visible prerequisites) are a compromise.

### Gaps

- Concreteness fading (Fyfe, McNeil, Son and Goldstone 2014, Educational Psychology Review): the paper was not retrieved; no sourced effect size here. The idea is supported only indirectly through Case's "ladder of abstraction".
- Roediger and Karpicke's primary retrieval-practice studies and Mayer and Chandler (2001) on learner-paced segmenting were not retrieved directly.
- No meta-analysis specific to interactive simulations with adjustable parameters (dials) was retrieved.
- The exact learner-paced versus system-paced contrast in Berney and Bétrancourt was truncated in the source summary; read the paper before citing a direction.
- None of this research was done on professional software engineers learning agentic tooling; transfer is assumed.

## 5. What practice formats fit this subject, and what are good examples of each?

### Takeaway

Observed formats in comparable products are: per-lesson quizzes, prediction callouts, observable checks against a real system, scripted offline simulations, bring-your-own-key labs, capstone projects with leaderboards, and "try it with your agent" prompts. Drag-and-drop architecture labs and cost/throughput simulators are planned or absent in every product examined, including the reference course.

### Cited Findings

- Quizzes: nearly every Anthropic Academy course has exactly one quiz; Building with the Claude API has 8 across 67 lectures. Warp uses "Check your understanding" multiple-choice questions after each video. — [Claude Academy catalogue](https://academy.claude.com/courses); [Warp Learn](https://www.warp.dev/learn/build-a-self-improving-software-factory/what-is-a-software-factory)
- Prediction and scenario questions: Vercel's course uses "prediction callouts and observable checks rather than scored quizzes"; its first lesson is titled "Would You Merge This" and compares four outcomes. — [Vercel Academy](https://vercel.com/academy/creating-a-software-factory)
- Executable prompts with spaced review: Execute Program answers every prompt by running code and schedules reviews at 5 levels. — [Execute Program: spaced repetition](https://www.executeprogram.com/spaced-repetition)
- Scripted simulation without an API key: agent-edu's handbook simulations work offline; its Lab uses the learner's own DeepSeek key in the browser; its section "Play the game" is a game format. — [HUDongpin/agent-edu](https://github.com/HUDongpin/agent-edu)
- "Try it with your agent": each Haple lesson ends with a prompt to run in the learner's own coding agent, and the whole course installs as an agent skill. — [Haple/agentic-engineering](https://github.com/Haple/agentic-engineering)
- Capstones: Hugging Face's final unit is an agent submitted to a benchmark with a student leaderboard; Kaggle's 2026 capstone drew over 6,000 submissions; Harrison's cohort has three projects ending in "Build your Software Factory"; the evals course has 6 homework assignments with solutions. — [HF Agents Course](https://huggingface.co/learn/agents-course/unit0/introduction); [Google blog recap 2026](https://blog.google/innovation-and-ai/technology/developers-tools/ai-agents-intensive-recap-2026/); [Maven: Agentic Software Factory](https://maven.com/learnwithparam/agentic-software-factory); [Maven: AI Evals](https://maven.com/parlance-labs/evals)
- Teardown of real artefacts: a free harness-engineering course built by taking apart Claude Code, OpenCode and Pi was posted to Hacker News (search summary). — [HN item](https://hn.nuxt.dev/item/47676521)
- Metrics panels as lightweight simulators: the reference course shows per-step metrics (for example respond time, backlog, workers, lost jobs; users, requests per second, p95, errors, healthy servers) that change as steps add or break components. — [designed-to-scale.vercel.app](https://designed-to-scale.vercel.app) (bundle inspected 2026-12-04)
- Planned but not shipped in the reference course: its top navigation has four tabs, Learn, Practice, Design Lab and Cheatsheets; the last three show "coming soon" messages. — [designed-to-scale.vercel.app](https://designed-to-scale.vercel.app) (bundle inspected 2026-12-04)
- Sandbox at the end: Case ends explorables with a sandbox mode for the reader's own questions. — [How I make an explorable explanation](https://blog.ncase.me/how-i-make-an-explorable-explanation/)
- Leverage-point lists and checklists as take-aways: TAC's "12 Leverage Points", 12-Factor Agents, and Haple's "12 things builders agree on" page work as cheat sheets. — [agenticengineer.com](https://agenticengineer.com/tactical-agentic-coding); [humanlayer/12-factor-agents](https://github.com/humanlayer/12-factor-agents); [course site](https://learn-agentic-engineering.pages.dev)

### Inferences

- A factory simulator with dials (number of parallel agents, model tier, cache hit rate, test strictness, review policy) and outputs (cost per merged change, throughput, defect escape rate, human review queue) has no existing example in this field. It is the most distinctive practice format available and fits the evidence that interactivity helps when it lets learners control and inspect change.
- Scenario questions of the form "the review queue is growing; what do you add next?" combine retrieval practice with problem-first design and need no API key.
- Free-recall or ordering tasks (place these stages in order; pick the gate for this risk) are better supported than recognition-only multiple choice (Dunlosky).
- A two-track practice model fits the cost barrier: simulated practice in the browser at zero cost, plus optional "run this in your own agent" prompts for learners who have a subscription.
- Cheat sheets per level (for example the 12 factors, gate checklist, context budget rules) are cheap and are already planned by the reference course.

### Gaps

- No good public example of a drag-and-drop architecture lab was found in this research; none is cited.
- No evidence on completion rates for any of these practice formats.
- neetcode-style practice and Scrimba's interactive screencasts were not researched successfully.

## 6. How do curricula in a fast-moving field stay current?

### Takeaway

The pattern that works is a stable conceptual core with dated, replaceable tool modules: living documents with visible update dates, modular structure, open-source contribution, and scheduled review. Vendor curricula show how fast the surface changes (Anthropic went from about 13 to 29 courses; Kaggle renamed and re-themed its course within seven months).

### Cited Findings

- Willison's guide is "a collection of chapters", each "effectively a blog post with a less prominent date", "designed to be updated over time, not frozen at the point of first publication"; he adds 1 to 2 chapters a week and frames this as a way to publish evergreen content. — [Simon Willison, 2026-02-23](https://simonwillison.net/2026/Feb/23/agentic-engineering-patterns/)
- Hugging Face calls its course "a living project" with named maintainers, a GitHub repository and invitations for use-case pull requests. — [HF Agents Course](https://huggingface.co/learn/agents-course/unit0/introduction)
- Microsoft's curriculum grew to 18 lessons by appending new lessons (protocols, context engineering, memory, computer use, local agents, security) after the original design-pattern lessons, and keeps 54 translations current with an automated translator (Co-op Translator). — [microsoft/ai-agents-for-beginners](https://github.com/microsoft/ai-agents-for-beginners)
- Kaggle/Google re-themed its November 2025 agents intensive as a "vibe coding" course in June 2026 with agent skills, security and spec-driven development replacing some days (participant reports). — [Google blog recap 2026](https://blog.google/innovation-and-ai/technology/developers-tools/ai-agents-intensive-recap-2026/); [Google blog: 2026 course announcement](https://blog.google/innovation-and-ai/technology/developers-tools/kaggle-genai-intensive-course-vibe-coding-june-2026)
- Vercel's course page shows a "last updated" timestamp (2026-12-04). — [Vercel Academy](https://vercel.com/academy/creating-a-software-factory)
- Haple's course links every claim to a source with a verbatim quote and timestamp and takes error reports as GitHub issues by lesson and timestamp. — [Haple/agentic-engineering](https://github.com/Haple/agentic-engineering)
- A free harness course posted to HN frames its content as foundations that "power any agent", built by taking apart three different harnesses rather than teaching one tool (search summary). — [HN item](https://hn.nuxt.dev/item/47676521)
- MIT xPRO organises its AI course around long-standing principles, prefers well-tested tools, and uses a modular layout so parts can be swapped; "ongoing updates to the AI curriculum are inevitable". — [MIT xPRO](https://curve.mit.edu/mit-xpro-ai-courses-timely-relevant)
- An ESCP paper states that tool-specific AI skills become outdated within months and proposes assessing judgement on unfamiliar tools rather than memorised workflows. — [ESCP paper](https://escp.eu/sites/default/files/academ_attachments/contrib_410419_attachment_409201.pdf)
- Dependencies between materials drive upkeep cost: one lecture change can make worksheets and assignments obsolete. — [NSF PAR paper](https://par.nsf.gov/servlets/purl/10389067)
- Practitioner advice: keep a maintenance sheet that flags when specific facts expire; check versions, screenshots and links at each refresh. — [Articulate](https://community.articulate.com:443/articles/5-tips-for-building-e-learning-courses-that-are-easy-to-maintain); [DEV: refreshing programming tutorials](https://dev.to/jeffmorhous/the-ultimate-guide-to-refreshing-programming-tutorials-15c3)
- A cautionary example of tool churn: an August 2026 post suggests Gas Town, released 2026-01-01, may have been abandoned (search summary; not verified). — [Simon Willison, 2026-08-04](https://simonwillison.net/2026/Aug/4/steve-yegge/)

### Inferences

- Teach mechanisms that have been stable since 2024 (loop, tools, context window, caching, verification, isolation, gates, evals, cost) in the animated core, and keep product names, prices and commands in a separate, dated layer (side panels, "in Claude Code / Codex / Copilot this is called..." tabs).
- Store lessons as data (the reference course and Haple both do) so that a fact can be changed without re-animating, and so that translations and an llms.txt export come from the same source.
- Show a "last reviewed" date per lesson and a public changelog; accept corrections through issues. Source links per claim make later audits possible.
- Simulated practice ages more slowly than labs that depend on a live vendor API.

### Gaps

- No rigorous study comparing maintenance strategies was found; several sources are vendor blogs.
- How Anthropic, OpenAI or DeepLearning.AI decide when to retire or re-record a course was not found.

## 7. Practicalities seen in comparable free visual courses (localisation, progress without accounts, open source versus paid, build and launch, reception)

### Takeaway

The comparable free courses are static sites with no accounts: progress lives in localStorage, content is data-driven, and translations are lazy-loaded files. The reference "System Design" course has 40 lessons in 9 modules and 21 interface languages, with practice features still marked "coming soon". No public discussion of it was found.

### Cited Findings

**"System Design" by Dilum Sanjaya (designed-to-scale.vercel.app), inspected 2026-12-04**

- Self-description: "An interactive system design course: each idea is an animated diagram you step through — load balancing, caching, sharding, consensus, queues and whole-system designs, from one server to millions of users." Author meta tag: Dilum Sanjaya; the only credit link in the app goes to his X account. — [designed-to-scale.vercel.app](https://designed-to-scale.vercel.app)
- Curriculum, 9 modules and 40 lessons: 01 Foundations (How a Request Travels; Latency & Throughput; Napkin Math). 02 Scaling (Vertical vs Horizontal; Load Balancing; Stateless Services; Caching; Content Delivery). 03 Data & Storage (SQL vs NoSQL; Indexes; Storage Engines; Replication; Sharding; Consistent Hashing; Unique IDs at Scale; CAP & Consistency; Consensus & Leaders; Transactions & Isolation; Files & Media). 04 Communication (REST, RPC & GraphQL; Message Queues; Pub/Sub & Events; Real-time Updates). 05 Reliability (Redundancy & Failover; Rate Limiting; Timeouts & Retries; Observability). 06 Architecture (Monolith vs Microservices; Service Discovery; Sagas & Distributed Tx; Batch & Stream Processing). 07 Security (Authentication; Authorization; Encryption & Secrets). 08 Shipping (Testing; CI/CD & Deployments). 09 Whole Systems (HLD & LLD; Design a URL Shortener; Design a News Feed; Design a Chat System). — [designed-to-scale.vercel.app](https://designed-to-scale.vercel.app) (JavaScript bundle)
- Sequencing: fundamentals, then one scaling problem at a time, then data, communication, reliability, architecture, security, shipping, and finally whole-system case studies as the capstone. Lessons are tagged Beginner / Intermediate / Advanced with minutes and step counts. — [designed-to-scale.vercel.app](https://designed-to-scale.vercel.app) (bundle)
- Progress without accounts: state is kept in localStorage under `sdt:` keys (`done` set of lessons, `recent`, `progressOpen`); there is no sign-in. — [designed-to-scale.vercel.app](https://designed-to-scale.vercel.app) (bundle)
- Localisation: English plus 20 locales (ar, de, el, es, fr, he, hi, id, it, ja, ko, nl, pl, pt, ru, tr, uk, vi, zh-Hans, zh-Hant), loaded on demand as `./<locale>/ui.json` and per-lesson `./<locale>/lessons/<id>.json`; the document `dir` switches to right-to-left for RTL languages. — [designed-to-scale.vercel.app](https://designed-to-scale.vercel.app) (bundle)
- Build: a Vite single-page app (HTML comments reference `vite.config.js` and `src/main.js`), one JavaScript bundle of about 790 KB, hosted on Vercel; light/dark theme; respects `prefers-reduced-motion`; keyboard navigation and a search palette; a read-aloud feature exists in code but is switched off; a no-JavaScript fallback message. No GitHub link appears in the bundle, so it does not present itself as open source. — [designed-to-scale.vercel.app](https://designed-to-scale.vercel.app) (page source and bundle)
- Unshipped features: Practice, Design Lab and Cheatsheets tabs show "coming soon". — [designed-to-scale.vercel.app](https://designed-to-scale.vercel.app) (bundle)

**Other comparable projects**

- Haple's course: free, "0 sign-ups", no paywall or tracking cookies, progress "saved in this browser", content CC BY 4.0 and code MIT, hosted on Cloudflare Pages, promotes the author's newsletter in the footer; English only; MP4 downloads in 1080p; layouts for 16:9 desktop and 9:16 phone. — [course site](https://learn-agentic-engineering.pages.dev); [Haple/agentic-engineering](https://github.com/Haple/agentic-engineering)
- agent-edu: free, no account, MIT, static Next.js export with no server, database or API routes; nine languages with RTL Arabic; Vercel Analytics. — [HUDongpin/agent-edu](https://github.com/HUDongpin/agent-edu)
- Microsoft's open curricula reach 54 languages through automated translation and have 81.7k and 17.8k stars, which shows the reach of the open-source-on-GitHub model. — [microsoft/ai-agents-for-beginners](https://github.com/microsoft/ai-agents-for-beginners); [microsoft/mcp-for-beginners](https://github.com/microsoft/mcp-for-beginners)
- roadmap.sh's page reports a 363K-star open-source repo and about 2.8M registered users (search summary; snapshots conflict on rank). — [roadmap.sh/ai-agents](https://roadmap.sh/ai-agents)
- Business models seen: free as vendor marketing (Vercel, Warp, Anthropic, Google, Microsoft); free with a newsletter funnel (Haple); free essays funded by an employer (Sam Rose at ngrok, which paid for 5 to 6 weeks of full-time work on one essay per his own account); free blog plus paid premium course (Josh Comeau, who reported over USD 500,000 from his first course launch); free guide as author reputation (Willison). — [samwho.dev 2025 review](https://samwho.dev/2025/); [Indie Hackers AMA](https://www.indiehackers.com/post/launched-my-first-course-earned-over-us-500-000-ama-4382405cd5); [Simon Willison, 2026-02-23](https://simonwillison.net/2026/Feb/23/agentic-engineering-patterns/)
- Reception of visual LLM explainers: Sam Rose's prompt-caching essay was discussed on Hacker News and featured by Simon Willison. — [HN discussion mirror](https://hn.nuxt.dev/item/46290620); [Simon Willison, 2025-12-19](https://simonwillison.net/2025/dec/19/sam-rose-llms)

### Inferences

- The reference course's architecture is directly reusable: data-driven lessons (modules, lessons, steps with prose, callouts, "changes", metrics and scene entities), one rendering engine, localStorage progress, lazy-loaded locale files. Lesson text separated from scene data is what makes 20 translations feasible; with that volume and uniformity the translations are likely machine-produced, but this was not confirmed.
- 40 lessons of about 10 minutes and about 10 steps each is the scale to plan for if matching the reference course; Haple's 24 lessons of 4 minutes is the low end.
- Shipping the "Learn" track first and marking Practice / Design Lab / Cheatsheets as coming soon is how the reference course launched; practice features are the expensive part.
- An llms.txt or skill export (Haple) is a cheap extra channel for this audience, since learners' agents can read the course.
- Open-sourcing gives translation and correction contributions and trust (Microsoft, Hugging Face); the reference course shows closed source with free access is also viable.

### Gaps

- No public discussion of designed-to-scale.vercel.app was found: two web searches (by author and course name, and by exact domain) returned nothing, and X/Twitter was not searched. Launch date, traffic, build process and the author's own account are unknown.
- Whether the reference course's translations are machine-made and how they are reviewed is unknown.
- No completion or retention figures for any free visual course were found.
- Accessibility practice (screen-reader alternatives for animated diagrams) in these courses was not assessed beyond the reduced-motion and keyboard support noted.
