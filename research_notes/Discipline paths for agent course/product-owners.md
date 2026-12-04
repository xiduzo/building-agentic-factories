# Product owners and product managers working with AI agents (state of practice, late 2026)

Research date: 2026-12-04. Reading notes on the evidence:

- **[read]** = I opened the page and extracted from it. **[snippet]** = seen only as a search-result summary; the claim is not verified against the page and should be checked before it becomes a `fact(...)`.
- **[vendor]** = the publisher sells a product the claim favours. **[self-report]** = a company describing itself, no outside check.
- Almost everything below is practitioner writing, company self-report or vendor telemetry. Peer-reviewed or independently replicated evidence is rare and is marked where it exists.

## 1. What do product people concretely do with agents today?

### Takeaway
The best-documented shift is prototype-first work: product people build a working prototype before (not instead of) the written document, and in a few named companies they also commit small changes to the production codebase behind engineering review. Research synthesis, bug triage, analytics agents and "planning documents in the repository" are reported too, but mostly as single-company anecdotes with no outcome numbers.

### Cited Findings

Prototyping instead of (or before) documents
- Uber (2026-04-15, written by two Uber PMs, self-report): tools named are Lovable, Figma Make, Claude Code and Cursor. One PM "explored six concepts for one problem in about 20 minutes". Headline anecdote: "Two Hours of Prototyping Unblocked Four Weeks of Discussion". "Nearly 40%" of submissions to Uber's global tech hackathon used a prototyping tool. All anecdotal; the article gives no systematic time-saved or outcome metric. [read] — [Uber Blog](https://www.uber.com/us/en/blog/ai-prototyping/)
- Uber kept the PRD: the prototype shows the what, the PRD records why a direction was chosen and the trade-offs. Sequence described: problem framing → early prototype → sharper PRD → final designs. PRD-first is still recommended for high-risk or compliance-sensitive domains, complex dependencies, mature products with ripple effects, and external products with high fidelity expectations. AI prototyping tools "often underperform" on mobile-first products. [read] — [Uber Blog](https://www.uber.com/us/en/blog/ai-prototyping/)
- Uber's named pitfalls: prototype seduction, skipping the "why", anchoring bias, poor collaboration, believing prototyping is free. Guardrails: label prototypes as representations, attach a problem statement, run problem-framing workshops, pair prototypes with feedback documents, timebox iteration. The path from prototype to production is explicitly unresolved: "We're working through how prototypes inform architecture, design systems, and engineering work without being mistaken for shippable solutions." [read] — [Uber Blog](https://www.uber.com/us/en/blog/ai-prototyping/)
- Cursor (interview with Maxime Prades, who leads Product at Cursor, published by Atlassian 2026-07-20): Cursor keeps a separate "Prototypes" repository holding clones of its core UI (IDE, agent window, admin dashboard) so PMs can build realistic prototypes fast; a PM built that repository's tooling ("that was just entirely built by a PM, every single line of code"). [read, self-report via a vendor blog] — [Atlassian](https://www.atlassian.com/blog/how-we-build/how-cursor-is-navigating-the-new-shape-of-product-craft)
- Anthropic (Jess Yan, PM for Claude Managed Agents, 2026-04-29): specs are tested by building against them: "A spec that reads elegantly in a doc can fall apart the first time you try to build against it." She reports a working prototype "within an afternoon" against pre-production API specs. No numbers on outcomes. [read, vendor] — [claude.com](https://claude.com/blog/product-management-on-the-ai-exponential)

Product people committing code
- Cursor: every PM, PMM and user-operations person can contribute to the codebase or fix a bug straight from a Slack thread. Prades: "PMs don't have to write code, but they must be able to." [read, self-report] — [Atlassian](https://www.atlassian.com/blog/how-we-build/how-cursor-is-navigating-the-new-shape-of-product-craft)
- Gamma (interview with co-founder Jon Noronha, published by Atlassian 2026-05-06): just over 70 people; "half of Gamma's PMs and Designers are committing code"; PMs use AI for bug triage, investigating customer reports and deciding whether to escalate or file the ticket themselves. Atlassian says it is moving toward "everyone ships code, regardless of job title". [read, self-report] — [Atlassian](https://www.atlassian.com/blog/how-we-build/the-bottleneck-keeps-shifting-what-ai-is-changing-about-how-we-build)
- Aakash Gupta's guide "How to Ship Your First Pull Request as a PM" (2026-04-14) names Rippling (CPO Matt MacInnis), Y Combinator (Garry Tan), Anthropic, Laurel (CPO Jiaona Zhang), OpenAI's Codex team and Superhuman as places where product leaders ship code. It draws a boundary: the "PM zone" is copy, configuration, AI prompts, planning documents in git, small front-end changes and production monitoring; engineering keeps architecture, infrastructure, security, complex logic, performance and code review. Quote: "contribute lightweight code changes without pulling in an engineer, except for code review." Evidence is anecdote and company statement; the detailed workflow is paywalled. [read, free portion only] — [Product Growth](https://www.news.aakashg.com/p/pm-guide-ship-production)
- Same guide: planning moves into the repository. A `PLANNING.md` (problem, hypothesis, success metrics, rollout) lives beside the code, and the instruction file tells the agent the product context, the standards for PM-scoped changes, review expectations and what the PM must not touch. "No more planning decks, only markdown pushed to a git repo." [read] — [Product Growth](https://www.news.aakashg.com/p/pm-guide-ship-production)
- Related teaser, not from an article I read: 1,400 designers and PMs took part in Atlassian's "AI Builders Week". [snippet of a page teaser] — [Atlassian](https://www.atlassian.com/blog/how-we-build/the-bottleneck-keeps-shifting-what-ai-is-changing-about-how-we-build)

Discovery and research synthesis
- Teresa Torres splits interview synthesis into two steps (a per-interview snapshot, then an opportunity solution tree built from the snapshots) and warns "If you're not conducting a good interview, AI can't really save you in your synthesis." Her recommended workflow is to synthesise yourself first, then have the AI do it, then compare the gaps; she names "lazy AI synthesis" as the most common anti-pattern. She has said she would add a chapter on AI evals to *Continuous Discovery Habits*: "They're a new discovery habit." [snippet] — [Product Talk](https://www.producttalk.org/generating-opportunity-solution-trees-with-ai-how-vistaly-rebuilt-its-product-around-interview-synthesis-evals-and-repair-loops/); [Product Talk podcast](https://www.producttalk.org/customer-interview-analysis-all-things-product-podcast-with-teresa-torres-petra-wille/)
- Torres, as summarised by Rian van der Merwe: an expert using AI beats AI alone; juniors who let AI do all the analysis never build expertise. [read, secondary] — [Elezea](https://elezea.com/2026/08/how-ai-is-changing-product-management/), pointing to [Product Talk](https://www.producttalk.org/customer-interview-analysis-ai/)

Data analysis and standing agents
- Anthropic PM Jess Yan describes three agents she wrote and shipped herself: adoption analytics (with memory of earlier runs), developer-sentiment monitoring (parallel sub-agents that synthesise findings) and demo building. [read, vendor, self-report] — [claude.com](https://claude.com/blog/product-management-on-the-ai-exponential)

Evals as product work
- Kevin Weil (OpenAI) is cited for the claim that writing evals is a core PM skill. [read, secondary] — [Elezea](https://elezea.com/2026/08/how-ai-is-changing-product-management/), pointing to [Lenny's Newsletter](https://www.lennysnewsletter.com/p/kevin-weil-open-ai)
- Counter-example from Gamma: an A/B test found users said they wanted their text unchanged but preferred small copy improvements; a prompt that was too literal "scored 100% on evals" yet lost the real test. [read] — [Atlassian](https://www.atlassian.com/blog/how-we-build/the-bottleneck-keeps-shifting-what-ai-is-changing-about-how-we-build)

Adoption at survey level
- State of AI in Product 2026 (Melissa Perri and Product Circle; 309 complete responses, late April to May 2026, senior product leaders, not population-weighted, "likely over-indexes toward AI-aware leaders"): 87.7% of organisations use AI coding assistants in product work, 85.4% AI tools for product work, 71.5% internal AI tools or workflows, 39.2% formal AI training, 31.1% restructured roles or teams. Where AI has the most positive impact: engineering and development 50.2%, design and prototyping 45.3%, strategic planning and roadmapping 17.5%, QA and testing 15.9%, customer support and feedback loops 12.6%. [read] — [Product Circle](https://www.productcircle.co/state-of-ai-2026)

### Inferences
- The teachable sequence for a product person is: prototype to answer a question → write the "why" → hand a bounded change to an agent → get it reviewed. The first step has the most evidence; the last has the least.
- "PM zone" lists (copy, configuration, prompts, small front-end changes) are the nearest thing to a shared convention for what a non-engineer may change. It is one author's framing, not a standard.
- Discovery is where the evidence most clearly says "do not delegate everything": the survey puts AI's positive impact on feedback loops at 12.6% against 50.2% for engineering.

### Gaps
- No source gives the share of product managers who open pull requests. The Product Circle survey does not ask it. Search summaries explicitly noted that sources "are not systematic data on how many PMs actually ship PRs".
- Backlog and ticket hygiene by agents: I found only Gamma's bug-triage anecdote. No named case study with numbers.
- A vendor report claimed weekly discovery is the most common cadence at 38% of teams; I could not verify it and it is not cited here.

## 2. What does a spec need so an agent can build from it? Named approaches and their evidence

### Takeaway
There are three families: spec-driven development toolkits (a staged chain of markdown documents), scenario or acceptance-based approaches (behaviour stated as checks, sometimes hidden from the building agent), and intent documents kept in the repository. None has controlled evidence that it beats the others; the most careful independent review (Thoughtworks, October 2025) found real costs, and the strongest positive cases are self-reports from two small teams.

### Cited Findings

Spec-driven development (SDD) toolkits
- Birgitta Böckeler (Thoughtworks, on martinfowler.com, **2025-10-15, so over a year old**) defines three levels: **spec-first** (a spec is written before the task), **spec-anchored** (the spec is kept and maintained after the task) and **spec-as-source** (humans edit only the spec, never the code). She defines a spec as a structured, behaviour-oriented natural-language artifact, distinct from "memory bank" files that hold context for every session. She calls the term "semantically diffused": some people use "spec" to mean a detailed prompt. [read] — [martinfowler.com](https://www.martinfowler.com/articles/exploring-gen-ai/sdd-3-tools.html)
- Kiro: Requirements → Design → Tasks, each a markdown file. Requirements are user stories with GIVEN/WHEN/THEN acceptance criteria; tasks trace back to requirement numbers; steering files default to `product.md`, `structure.md`, `tech.md`. [read] — [martinfowler.com](https://www.martinfowler.com/articles/exploring-gen-ai/sdd-3-tools.html)
- GitHub Spec Kit: Constitution → Specify → Plan → Tasks, driven by slash commands; each spec is a folder of many files (her example had 8) with checklists acting as a definition of done; one git branch per spec, which ties a spec's life to a change request rather than a feature. [read] — [martinfowler.com](https://www.martinfowler.com/articles/exploring-gen-ai/sdd-3-tools.html)
- Tessl Framework (private beta at the time): spec-as-source; specs map one-to-one to code files, generated code carries a "GENERATED FROM SPEC - DO NOT EDIT" header. Generating from the same spec several times gave different code. [read] — [martinfowler.com](https://www.martinfowler.com/articles/exploring-gen-ai/sdd-3-tools.html)
- Böckeler's criticisms: (1) one workflow for all sizes: Kiro turned a small bug into 4 user stories with 16 acceptance criteria; (2) review burden: "To be honest, I'd rather review code than all these markdown files"; (3) a false sense of control: the agent ignored notes about existing classes and generated duplicates; (4) unclear who the user is, since the tools speak product language but target developers; (5) brownfield use was harder; (6) the parallel with model-driven development, which never took off for business applications: SDD "might end up with the downsides of both MDD and LLMs: Inflexibility and non-determinism". Closing question: "Are we making something worse in the attempt of making it better?" [read] — [martinfowler.com](https://www.martinfowler.com/articles/exploring-gen-ai/sdd-3-tools.html)
- Thoughtworks placed Spec Kit and OpenSpec in its "Assess" ring (worth exploring, not yet worth adopting broadly). [snippet, via a secondary article] — [Level Up Coding](https://levelup.gitconnected.com/spec-driven-development-frameworks-a-year-later-pattern-families-measurements-and-a-choice-matrix-125bcddf1e64)
- Informal comparisons: OpenSpec is described as the loosest (no gates, any document editable at any time) and Spec Kit as the strictest (fixed order, checks between steps); one author recommends OpenSpec for brownfield changes and Spec Kit for greenfield. One single-author test reported 91,729 tokens for OpenSpec against 181,040 for Spec Kit on the same work, with Spec Kit needing extra bug-fix rounds. This is one informal test on specific model versions. [snippet] — [DEV Community](https://dev.to/braingrid/openspec-vs-spec-kit-vs-superpowers-stop-shopping-for-the-right-sdd-tool-147l); [Level Up Coding](https://levelup.gitconnected.com/spec-driven-development-frameworks-a-year-later-pattern-families-measurements-and-a-choice-matrix-125bcddf1e64)

Scenario and acceptance-based approaches
- StrongDM's "software factory" (team of three: Justin McCarthy, Jay Taylor, Navan Chauhan; founded July 2025; reported by Simon Willison 2026-02-07): a **scenario** is an end-to-end user story, often stored outside the codebase so the coding agent cannot see it (like a holdout set in model training), and validated by an LLM. Success is a probability, not pass/fail: "of all the observed trajectories through all the scenarios, what fraction of them likely satisfy the user?" [read] — [Simon Willison](https://simonwillison.net/2026/Feb/7/software-factory/)
- StrongDM's "Digital Twin Universe": behavioural clones of third-party services (Okta, Jira, Slack, Google Docs, Drive, Sheets) that replicate "their APIs, edge cases, and observable behaviors", so scenarios can run at volume with no rate limit or API cost. Their published "Attractor" repository holds no code, only three markdown spec files and a README telling the reader to feed them to a coding agent. [read] — [Simon Willison](https://simonwillison.net/2026/Feb/7/software-factory/)
- Why hide scenarios: agents writing their own tests only helps if the tests do not "assert true". [read] — [Simon Willison](https://simonwillison.net/2026/Feb/7/software-factory/)
- Gherkin / BDD: the 2026 material I found is advocacy from test-tool vendors (for example a May 2026 TestQuality press release calling Gherkin the only widely adopted format that is human-readable, executable and a durable record of intent). The search found **no controlled study, benchmark or survey** measuring whether Gherkin acceptance criteria improve agent output over plain-text criteria. [snippet, vendor] — [TestQuality press release](https://www.wboc.com/online_features/press_releases/gherkin-bdd-in-the-ai-era/article_76fc8e47-982d-553c-95b7-28e9d22e86fe.html)

Intent documents in the repository
- OpenAI "Harness engineering" (Ryan Lopopolo, 2026-02-11, vendor self-report): the repository is the system of record. A structured `docs/` directory holds design docs, product specs, references and quality grades; execution plans with progress and decision logs are checked in under `exec-plans/` (active and completed); small changes use lightweight ephemeral plans; linters and CI jobs check the documents stay current and cross-linked. The instruction file is about 100 lines and acts as a map. Humans "prioritize work, turn user feedback into acceptance criteria, and validate outcomes." [read] — [OpenAI](https://openai.com/index/harness-engineering/)
- Margaret-Anne Storey (arXiv:2603.22106, preprint, first submitted 2026-03-23, not shown as peer-reviewed) names the thing these documents prevent: **intent debt**, "the absence of externalized rationale that developers and AI agents need to work safely with code". [read, abstract page] — [arXiv](https://arxiv.org/abs/2603.22106)
- Jon Noronha (Gamma) describes his job as "context wrangler": turning what is in his head into writing his team and their agents can reach. [read] — [Atlassian](https://www.atlassian.com/blog/how-we-build/the-bottleneck-keeps-shifting-what-ai-is-changing-about-how-we-build)
- Example of what one planning document contains (Aakash Gupta's sample): problem, hypothesis, a success metric with a target, guardrail metrics with a maximum allowed drop, a rollout percentage and duration, and a kill condition. [read] — [Product Growth](https://www.news.aakashg.com/p/pm-guide-ship-production)

What the sources agree a spec needs
- Addy Osmani (2026-03-14): be explicit about "what a change is supposed to do before it's written", and treat "verification not as an afterthought but as a structural constraint". He also argues detailed specs do not fully close the comprehension gap. [read] — [addyosmani.com](https://addyosmani.com/blog/comprehension-debt/)
- Aakash Gupta: sharper specs give better agent output, so a weak product spec gives weak code. [read, opinion] — [Product Growth](https://www.news.aakashg.com/p/pm-guide-ship-production)

### Inferences
- Across families, the common content is: the intent (why), the behaviour stated so it can be checked, what is out of scope or must not be touched, and how success is judged after release. Format differs; these four parts recur.
- The strongest design idea for a product lesson is the **holdout scenario**: the person who owns acceptance writes checks the builder cannot see. It answers the "agent marks its own homework" problem directly and is a product-owner task, not an engineering one.
- Spec size should scale with the change. The clearest documented failure of SDD tools is applying a heavy workflow to a small change.
- A spec-as-source world, where only the spec is edited, is not supported by evidence and has a relevant failed precedent in model-driven development.

### Gaps
- No controlled comparison of SDD tools against plain agent prompting, or against each other. A "Spec-Driven Development Benchmark 2026" (Paul Francis, Uvik Software) was mentioned in a search summary but I could not retrieve it; the Level Up Coding article that cites measurements returned HTTP 403.
- Böckeler's review is from October 2025. I found no equally careful independent review dated 2026; tool details (file counts, workflow steps) may have changed.
- No evidence on whether specs written by product people perform differently from specs written by engineers.

## 3. How does the product role change when building gets cheap? Where does the bottleneck move?

### Takeaway
Named teams report that the constraint moved from writing code to deciding what to build and to review, and that product people now feel like the slow part. The claim rests on self-report from a handful of AI-native companies; one survey shows only about a third of product leaders see their organisation getting stronger, and a named critic rejects the single-bottleneck framing altogether.

### Cited Findings

Named teams and numbers
- Cursor, Maxime Prades: "The engineers were always the bottleneck. But now, at Cursor, I'm often the bottleneck." Faster engineering exposes slower product decisions, data, marketing and review. On cheap code: anyone can build four prototypes in an evening, "each of which is sloppier than the other". [read, self-report] — [Atlassian](https://www.atlassian.com/blog/how-we-build/how-cursor-is-navigating-the-new-shape-of-product-craft)
- Gamma, Jon Noronha: PM-to-engineer ratio of 1:4, against a long-standing rule of thumb of 1:10; engineers may be "two or three times more productive" but he does not think PMs sped up as much; one PM and four engineers do what used to take eight to ten engineers. [read, self-report] — [Atlassian](https://www.atlassian.com/blog/how-we-build/the-bottleneck-keeps-shifting-what-ai-is-changing-about-how-we-build)
- Instagram is reported as moving to pods of 4-6 engineers plus one "product staff" generalist; LinkedIn is reported to have replaced its APM programme with a "Product Builder" generalist programme. Both are secondhand (podcast page, newsletter). [read, secondary] — [Elezea](https://elezea.com/2026/08/how-ai-is-changing-product-management/)
- OpenAI harness team: three engineers growing to seven, about 1,500 merged PRs in five months, about 3.5 PRs per engineer per day, "on the order of a million lines", zero lines written by hand. The stated human job: "Humans steer. Agents execute." [read, vendor self-report] — [OpenAI](https://openai.com/index/harness-engineering/)
- incident.io (about 50 engineers; reported by Gergely Orosz 2026-11-12, who discloses he is an investor): total releases per day rose from 35 to 140; nearly 80% of PRs shipped to production include agent-generated code. [read] — [The Pragmatic Engineer](https://blog.pragmaticengineer.com/the-pulse-details-of-incident-ios-ai-spend/)
- Individual output figures quoted in Aakash Gupta's guide (not verified by me): Garry Tan 100 PRs a week, Boris Cherny 20-30 PRs a day, Cat Wu saying code output per engineer grew 200%. [read, secondary] — [Product Growth](https://www.news.aakashg.com/p/pm-guide-ship-production)

Where the constraint is said to go
- To decisions: a Product Manager quoted in the Product Circle survey: "Delivery of designs and code got very fast. Delivery of good decisions became the new bottleneck." [read] — [Product Circle](https://www.productcircle.co/state-of-ai-2026)
- To review: "The bottleneck shifted from writing code to reviewing it." [read] — [Product Growth](https://www.news.aakashg.com/p/pm-guide-ship-production). Telemetry in section 4 supports this.
- Upstream and downstream at once (David Sabine, Scrum.org, 2026-11-04, opinion with no data): upstream to ideas, strategy and discovery; downstream to reaching users and learning. Symptoms: the "Ready" column empties faster than good ideas fill it; stakeholders stop giving useful feedback because they cannot keep up with demos; the interface changes faster than users can absorb. He proposes measuring **time-to-learn** (from the Evidence-Based Management Guide: "The total time needed to sketch an idea or improvement, build it, deliver it to users, and learn from their usage") and rewriting a Definition of Done line to refer to real users. [read] — [Scrum.org](https://www.scrum.org/resources/blog/bottleneck-has-moved)
- To validation, which does not speed up: Leah Tharin, as summarised, says learning whether people want something is slow; at Smallpdf experiments across 50 million users took weeks. Marty Cagan: shipping faster without better discovery gets a team to the wrong place sooner, and "build to learn" differs from "build to earn". [read, secondary] — [Elezea](https://elezea.com/2026/08/how-ai-is-changing-product-management/), pointing to [Leah Tharin](https://www.leahtharin.com/p/ais-just-ship-it-problem) and [SVPG](https://www.svpg.com/the-ai-productivity-paradox/)

Survey evidence
- Product Circle 2026 (n=269 on this question): AI is strengthening the operating model 36.1%, exposing existing weaknesses 22.7%, no noticeable change 17.8%, too early to tell 17.1%, making things worse 6.3%. Organisations with a mature operating model before AI were far more likely to track time to market (54.8% against 21.4% for immature ones). [read] — [Product Circle](https://www.productcircle.co/state-of-ai-2026)

Disagreement
- John Cutler (2026-06-26) rejects the framing: "The bottleneck has shifted to conversations about how the bottleneck has shifted." "Product development is not just production, and writing code was never one cognitive activity repeated over and over." "All bottlenecks are constraints, but not all constraints are bottlenecks." He adds that anyone claiming to have figured it out is "de facto delusional or partaking in deceptive marketing", and that headcount-cut incentives shape how the story is used. Note: the "knowledge turns" idea often credited to him comes from a commenter, Alex Cooper. [read] — [The Beautiful Mess](https://cutlefish.substack.com/p/tbm-427-the-bottleneck-strike-again)
- Ratio: the Udezues argue the PM-to-engineer ratio should rise because PMs are now the constraint; against that, of 1,985 Washington-state roles Microsoft cut in May 2025, 817 were engineers and 373 were PMs. [read, secondary] — [Elezea](https://elezea.com/2026/08/how-ai-is-changing-product-management/)
- A VentureBeat guest post (2026-06-27, by an Amazon engineer) claims the PM-to-engineer ratio is effectively 1:20 and that one engineering organisation ships at "roughly three times its actual headcount". The ratio is the author's own estimate and the other figures are attributed to unnamed "industry coverage". Treat as unsupported. [read] — [VentureBeat](https://venturebeat.com/ai/claude-code-turned-every-engineer-into-three-now-companies-need-more-product-thinkers/)

### Inferences
- A lesson can safely teach "when one stage gets faster, the queue moves" with real examples (review queue, empty Ready column, stakeholder demo fatigue). It should not teach "product is the bottleneck" as a fact; that is a contested slogan.
- The stable part of the role is deciding and validating; the changing part is that the product person can now build the probe themselves.
- Every case study that reports large multipliers is a small, AI-native team building developer or AI tooling. No named case study from a regulated enterprise or a large legacy product was found.

### Gaps
- No longitudinal data on product-manager headcount or ratios; only anecdotes pointing both ways.
- Cutler offers no replacement model, so there is no agreed alternative to the bottleneck metaphor.
- The Netflix, Instagram and Whatnot team-shape claims come from podcast summary pages I did not open.

## 4. How should a product owner read an agent-driven delivery line? Which metrics are reported, which mislead?

### Takeaway
Output counts (PRs, tasks, lines) rise sharply with agent use, while review time, change size, bugs and incidents rise with them; the honest reading pairs every throughput number with a queue number and a quality number. Cost per merged change has no standard definition, and a third of product organisations track no AI-specific metric at all.

### Cited Findings

Telemetry and surveys
- Faros "AI Engineering Report 2026: The Acceleration Whiplash" (blog post 2026-04-27; two years of telemetry from 22,000 developers on 4,000 teams; **vendor**, method for "high adoption" not described, not independently verified). Low to high AI adoption: tasks completed per developer +33.7%, epics per developer +66.2%, PR size +51.3%, files per PR +59.7%, median time to first review +156.6%, median time in review +441.5%, PRs merged with no review +31.3%, bugs per developer +54%, monthly incidents +57.9%, incidents per PR "more than tripled", average time in progress +225.2%, wait-state time +81.8%, work restarts +13.8%, in-progress tasks idle for 7+ days +26%. Agent-authored PRs were under 1% of PRs in that data. [read] — [Faros](https://www.faros.ai/blog/ai-engineers-faster-delivery-slower)
- DORA 2025 "State of AI-assisted Software Development" (published 2025-09-23; about 5,000 survey respondents and 100+ hours of interviews; **survey, 2025**): AI use no longer correlates with lower delivery throughput but still correlates with instability. In 2024 the estimate was throughput down 1.5% and stability down 7.2% per 25-point rise in AI adoption; 2025 used a different measurement, so the years do not compare directly. Adoption among developers rose from 76% to 90%; 30% trust AI output "a little" or "not at all". Seven practices linked to benefit include working in small batches, a user-centric focus and AI-accessible internal data. [read, news report of the study] — [TechTarget](https://www.techtarget.com/searchsoftwarequality/news/366631712/Google-DORA-Software-delivery-caught-up-to-AI-coding-tools)
- incident.io (self-report via Orosz, 2026-11-12), compared with two years earlier: median engineer 10.1 → 10.7 PRs a week (about +10%), mean 11.1 → 14.8 (about +30%), tenured engineers 11.1 → 19 (about +70%); PR size 22 → 111 lines (4.8x); "effort points" shipped 6x; PRs with no human reviewer 12% → 43%; human comments per effort point down 80%; incidents per 1,000 PRs down 60% while total incidents rose with volume. [read] — [The Pragmatic Engineer](https://blog.pragmaticengineer.com/the-pulse-details-of-incident-ios-ai-spend/)
- incident.io cost: AI tool spend on track for about $1.6M a year, about $2,700 per engineer per month on average; a July peak above $300K in one month; about 80% to one model vendor and 20% to an editor vendor; a newer model release cut per-engineer cost by more than half. Infrastructure teams spend about 5x more per effort point. No dollar figure per PR is published. [read] — [The Pragmatic Engineer](https://blog.pragmaticengineer.com/the-pulse-details-of-incident-ios-ai-spend/)
- incident.io's unit: one **effort point** is a medium-sized PR, sized XS to XL by a model, so human and agent work can be compared. The company calls it "far from perfect" and its ROI calculation rudimentary. Token-heavy work such as exploration, benchmarking and evals often produces no PR at all, which distorts cost per PR. New engineers avoid AI in their first month, which skews comparisons. [read] — [The Pragmatic Engineer](https://blog.pragmaticengineer.com/the-pulse-details-of-incident-ios-ai-spend/)
- StrongDM's benchmark for input spend: "If you haven't spent at least $1,000 on tokens today per human engineer, your software factory has room for improvement". Willison notes that is about $20,000 a month per engineer and makes the pattern "far less interesting". [read] — [Simon Willison](https://simonwillison.net/2026/Feb/7/software-factory/)
- Academic (MSR '26, peer-reviewed venue, arXiv preprints): on 40,214 PRs from the AIDev dataset, submitter attributes dominate merge outcomes for both human and agent PRs, and review-related features have opposite effects for the two. [read, abstract] — [arXiv 2601.18749](https://arxiv.org/abs/2601.18749). Other MSR '26 results seen only in search summaries: agent PRs merged at 76.80% against 82.82% for human PRs (31,268 against 6,135 closed PRs); more review activity goes with a higher merge chance for human PRs and a lower one for agent PRs; in a study of about 33k agent PRs the most common rejection pattern was reviewer abandonment. [snippet] — [arXiv 2602.19441](https://www.arxiv.org/pdf/2602.19441); [arXiv 2601.15195](https://arxiv.org/pdf/2601.15195)
- What product organisations track (Product Circle, n=271): productivity 49.8%, cost 37.6%, time to market 32.8%, quality 25.8%, decision quality 9.2%; 33.6% track no AI-specific metric (42.9% of product managers say so, against 15.8% of C-level respondents). [read] — [Product Circle](https://www.productcircle.co/state-of-ai-2026)

Which numbers mislead, and why
- Cost per merged PR has no agreed definition. Vendor documentation warns that several agent sessions can map to one PR (deduplicate first), that a PR counts as "assisted" whether the agent wrote most of it or one line (a measure of reach, not quality), and that cost per line can fall while cost per merged PR rises because PRs got larger. One vendor proposes a "fully loaded" version adding review time and rework and counting only PRs that survive a churn window; that is its choice, not a standard. Abandoned PRs are spend with no return. "No single metric proves AI coding agents are working." [snippet, all vendor] — [Swarmia](https://help.swarmia.com/features/ai-tools/ai-impact-roi); [Dash0](https://www.dash0.com/docs/dash0/darkplane/insights/key-concepts); [Unblocked](https://getunblocked.com/blog/cost-per-merged-pr); [LinearB](https://linearb.io/resources/ai-engineering-productivity-gap); [Warp](https://www.warp.dev/articles/metrics-that-prove-ai-coding-agents-are-working)
- PR counts mislead when PR size changes: Faros reports +51.3% size, incident.io 4.8x. [read] — [Faros](https://www.faros.ai/blog/ai-engineers-faster-delivery-slower); [The Pragmatic Engineer](https://blog.pragmaticengineer.com/the-pulse-details-of-incident-ios-ai-spend/)
- Incident **rate** and incident **count** can move in opposite directions (incident.io: rate per 1,000 PRs down 60%, total up). [read] — [The Pragmatic Engineer](https://blog.pragmaticengineer.com/the-pulse-details-of-incident-ios-ai-spend/)
- A perfect eval score can coexist with a worse product (Gamma's A/B test). [read] — [Atlassian](https://www.atlassian.com/blog/how-we-build/the-bottleneck-keeps-shifting-what-ai-is-changing-about-how-we-build)
- Self-reported productivity is weak evidence: in DORA 2025 more than 80% reported higher productivity while instability persisted. [read] — [TechTarget](https://www.techtarget.com/searchsoftwarequality/news/366631712/Google-DORA-Software-delivery-caught-up-to-AI-coding-tools)
- Product-side alternatives proposed: time-to-learn (Scrum.org), and Melissa Perri's "Measure your productivity by how often you changed a decision that mattered". [read] — [Scrum.org](https://www.scrum.org/resources/blog/bottleneck-has-moved); [Elezea](https://elezea.com/2026/08/how-ai-is-changing-product-management/)

Conflicts between sources
- Faros (telemetry) reports incidents per PR more than tripling; incident.io reports incidents per 1,000 PRs down 60%. Different populations (4,000 teams against one AI-mature company) and different definitions; neither is independently audited.
- Search summaries cited a "DORA 2026" report on the return on AI investment, described by one source as running through code review and by another as "panned" for relying on narrative over new primary research, plus LinearB 2026 data that AI-assisted PRs wait over five times longer for review pickup. I did not open a primary source for any of these. [snippet] — [Kodus](https://kodus.io/en/dora-accelerate-state-of-devops/); [Unblocked](https://getunblocked.com/blog/ai-coding-gains-disappear-at-scale/)

### Inferences
- A product owner's dashboard needs four things side by side: what entered, what merged, what is waiting (review queue, idle work, restarts) and what broke after release. Any one alone is misleading in a documented way.
- For the simulator: the documented coupled effects are "more throughput → bigger changes → longer review → more unreviewed merges → more incidents in total even when the rate falls". These map directly onto dials.
- Cost per merged change is useful as a trend inside one team with one definition, and useless for comparing teams or tools.

### Gaps
- No independent, non-vendor dataset on review queues for agent-authored work at organisation scale.
- No published dollar cost per merged PR from a named company; incident.io deliberately reports per effort point.
- The DORA 2026 material was not verified against dora.dev.
- GitClear's claim that duplicated code is up 81% since 2023 was seen only secondhand and is undated. — [Elezea](https://elezea.com/2026/08/how-ai-is-changing-product-management/)

## 5. How is acceptance done when agents write the code?

### Takeaway
Practice spans a wide range: human approval of every customer-facing change at one end, optional or no human code review at the other, with validation moved to scenarios, agent reviewers and recorded evidence. Across the advanced cases, humans read less code and instead own the acceptance criteria and judge behaviour; who is accountable when nobody read the code is unsettled.

### Cited Findings
- OpenAI harness team: "Humans may review pull requests, but aren't required to." The team has "pushed almost all review effort towards being handled agent-to-agent"; agents iterate "until all agent reviewers are satisfied". The agent drives the running app through browser developer tools, queries logs and metrics in a per-worktree observability stack, and for end-to-end features records a video of the failure and of the fix, escalating to a human only "when judgment is required". Humans "turn user feedback into acceptance criteria, and validate outcomes." Cleanup PRs are mostly reviewable "in under a minute" and automerged; before automating that, the team spent every Friday, 20% of the week, cleaning up "AI slop". [read, vendor self-report] — [OpenAI](https://openai.com/index/harness-engineering/)
- StrongDM's two rules: "Code **must not be** written by humans" and "Code **must not be** reviewed by humans". Acceptance is the satisfaction score over hidden scenarios run against digital twins. Willison questions whether no human review can be sensible given how prone models are to "inhuman mistakes". [read] — [Simon Willison](https://simonwillison.net/2026/Feb/7/software-factory/)
- incident.io: PRs with no human reviewer rose from 12% to 43%; human comments per effort point fell 80%. The company says most recent incidents stem from missing production context rather than faulty code. [read] — [The Pragmatic Engineer](https://blog.pragmaticengineer.com/the-pulse-details-of-incident-ios-ai-spend/)
- Faros: 31.3% more PRs merged with no review at high AI adoption. [read, vendor] — [Faros](https://www.faros.ai/blog/ai-engineers-faster-delivery-slower)
- Conservative end: at TRM Labs human approval was still required for customer-facing pull requests and deployments; CodeRabbit is exploring a planning step where the agent describes the intended change and asks whether to proceed. [snippet, vendor blog] — [CodeRabbit](https://coderabbit.ai/blog/the-feature-works-does-it-belong)
- Product-authored changes: in the PM-ships-code pattern, engineering keeps code review; the product person changes copy, configuration and prompts "except for code review". [read] — [Product Growth](https://www.news.aakashg.com/p/pm-guide-ship-production)
- What a reviewer should hold on to (Osmani): keep a system-level mental model so mistakes are caught at the architectural level, and be "honest about the difference between "the tests passed" and "I understand what this does and why."" Tests are necessary but not sufficient. [read] — [addyosmani.com](https://addyosmani.com/blog/comprehension-debt/)
- Uber on sign-off: the PRD still carries the detail for final decisions when legal, operations, policy and other stakeholders must sign off. [read] — [Uber Blog](https://www.uber.com/us/en/blog/ai-prototyping/)
- Trust figures (survey): 30% of developers trust AI output "a little" or "not at all" (DORA 2025). [read] — [TechTarget](https://www.techtarget.com/searchsoftwarequality/news/366631712/Google-DORA-Software-delivery-caught-up-to-AI-coding-tools)

### Inferences
- Acceptance splits into two questions that used to be bundled in one review: "does it do what was intended?" (behaviour, owned by product) and "is it safe to keep?" (structure, owned by engineering or by automated checks). Agent-driven teams automate the second more than the first.
- The product owner's acceptance work moves earlier: the criteria and scenarios are written before the build, and acceptance afterwards means looking at evidence (a recording, a scenario score, a preview) instead of clicking through a demo.
- "How much is read" has an honest answer for the advanced teams: little or none of the code, by design. That is a choice with a named cost (section 7), not a neutral efficiency.

### Gaps
- No source describes a product owner's acceptance routine step by step in an agent-driven team. The OpenAI and StrongDM accounts are written by engineers.
- No data on defect escape rates for scenario-validated, unreviewed code against human-reviewed code.
- Scrum-specific guidance (Sprint Review, Definition of Done with agents) is thin: the Scrum.org series defers its Product Owner material to parts not yet published on 2026-11-04. — [Scrum.org](https://www.scrum.org/resources/blog/bottleneck-has-moved)

## 6. Is there a maturity ladder for product teams? What does the top rung look like?

### Takeaway
The only widely shared ladder is Dan Shapiro's five levels (January 2026), which is about engineering, and it places product-style work (specs and plans) at level 4, not at the top. No product-specific maturity ladder with evidence behind it was found; the top rung is documented by two small self-reporting teams.

### Cited Findings
- Dan Shapiro, "The Five Levels: from Spicy Autocomplete to the Dark Factory" (January 2026; six levels, zero-indexed), as quoted by Simon Willison on 2026-01-28: Level 0 "Spicy autocomplete"; Level 1 "The coding intern" ("writing unimportant snippets and boilerplate with full human review"); Level 2 "The junior developer" ("pair programming with the model but still reviewing every line"); Level 3 "The developer" ("Most code is generated by AI, and you take on the role of full-time code reviewer"); Level 4 "The engineering team" ("You're more of an engineering manager or product/program/project manager. You collaborate on specs and plans, the agents do the work"); Level 5 "The dark software factory" ("like a factory run by robots where the lights are out because robots don't need to see"). [read] — [Simon Willison](https://simonwillison.net/2026/Jan/28/the-five-levels/); original at [danshapiro.com](https://www.danshapiro.com/blog/2026/01/the-five-levels-from-spicy-autocomplete-to-the-software-factory/)
- Willison on level 5: nobody reviews or even looks at the code; most agent effort goes into testing, tooling and simulating related systems; the human role is designing that system, which he notes is a design role, not a product manager or spec writer role. [read] — [Simon Willison](https://simonwillison.net/2026/Jan/28/the-five-levels/)
- Scrum.org estimates level 5 teams at "clearly less than 1%". This is an estimate with no stated method. [snippet] — [Scrum.org](https://www.scrum.org/node/104830)
- Faros telemetry: agent-authored PRs were under 1% of PRs across 22,000 developers. [read, vendor] — [Faros](https://www.faros.ai/blog/ai-engineers-faster-delivery-slower)
- Top rung in practice, case A (StrongDM): three people, no human-written or human-reviewed code, hidden scenarios, a satisfaction score, digital twins of dependencies, and a token budget of $1,000 per engineer per day. [read] — [Simon Willison](https://simonwillison.net/2026/Feb/7/software-factory/)
- Top rung in practice, case B (OpenAI harness team): three to seven engineers, zero hand-written lines, review optional and mostly agent-to-agent, specs and plans in the repository, background agents that clean up drift, single agent runs "upwards of six hours". [read] — [OpenAI](https://openai.com/index/harness-engineering/)
- Product Circle offers three archetypes instead of a ladder (tool adopters, programme builders, operating-model redesigners), states they are not formal scores, and gives no shares. Pre-AI operating-model maturity in its sample: functional but uneven 46.5%, immature or ad hoc 28.6%, mature and healthy 19.0%, none 5.2%. [read] — [Product Circle](https://www.productcircle.co/state-of-ai-2026)
- Product-side role models that could form rungs: Drew Breunig (2025-08-08, older) splits PMs into application PMs (fast, customer-facing) and foundation PMs (platform, compliance, quality); LinkedIn's "Product Builder" programme; Instagram's "product staff" generalist. The reviewing author notes that none of the proposed structures match each other. [read, secondary] — [Elezea](https://elezea.com/2026/08/how-ai-is-changing-product-management/)

### Inferences
- A product ladder for the course has to be constructed, and should be labelled as the course's own synthesis. A defensible shape from the evidence: (1) chat for drafting; (2) prototype to answer a question; (3) write intent and acceptance checks an agent builds from; (4) change the product yourself inside a bounded zone with review; (5) own the acceptance system: scenarios, signals and the queue, while agents build.
- The top rung for a product person is not "writes the most code". In both top-rung cases the human work is designing how the system is checked and deciding what is worth building.
- Shapiro's level 4 is the realistic target for most product people; level 5 exists in a very small number of teams and at a cost few can pay.

### Gaps
- No maturity model for product teams with adoption data per rung.
- Shapiro's ladder was read through Willison's quotation, not the original post.
- No account of a level-5 team that includes a product manager or product owner by title.

## 7. Risks: feature flooding, comprehension and intent debt, accountability, compliance

### Takeaway
The best-named risks are the three debts (technical, cognitive, intent) and the gap between an approval record and actual understanding. Feature flooding is widely asserted but almost entirely opinion; compliance guidance for AI-authored or non-engineer changes does not yet exist in authoritative form.

### Cited Findings

Comprehension, cognitive and intent debt
- Storey's "Triple Debt Model" (arXiv preprint, 2026-03-23): technical debt lives in code, **cognitive debt** in people ("the erosion of shared understanding across a team"), **intent debt** in externalised knowledge ("the absence of externalized rationale that developers and AI agents need to work safely with code"). [read, abstract] — [arXiv](https://arxiv.org/abs/2603.22106)
- Osmani (2026-03-14): comprehension debt is "the growing gap between how much code exists in your system and how much of it any human being genuinely understands". "Making code cheap to generate doesn't make understanding cheap to skip." He cites Storey's example of a student team that by week seven could no longer make simple changes without breaking something, and nobody could explain the design decisions. [read] — [addyosmani.com](https://addyosmani.com/blog/comprehension-debt/)
- Randomised controlled trial (Anthropic, arXiv 2601.20245, vendor-run research; 52 software engineers learning a new library): the AI-assisted group finished in about the same time but scored 50% against 67% on a follow-up comprehension quiz, with the largest drop in debugging. Passive delegation hurt more than question-driven use. This is about engineers, not product people. [read, via Osmani] — [addyosmani.com](https://addyosmani.com/blog/comprehension-debt/); paper at [arXiv](https://arxiv.org/abs/2601.20245)
- Terms are used inconsistently: "cognitive debt" first named an individual-level decline in an essay-writing EEG study, while Storey uses it for a team-level property; a practitioner study found discussion peaked in March 2026 and that some treat it as a human problem AI amplifies. [snippet] — [arXiv 2610.37888](https://arxiv.org/pdf/2610.37888); [arXiv 2611.24216](https://arxiv.org/pdf/2611.24216)
- An unsourced figure in Osmani's post (delegators score below 40% on comprehension, conceptual users above 65%) has no study named. Do not use. [read] — [addyosmani.com](https://addyosmani.com/blog/comprehension-debt/)

Feature flooding and drift from intent
- Cursor: cheap code produces many rough versions; without clear goals and guardrails teams build things misaligned with the vision and roadmap, and spend tokens on low-impact work. [read] — [Atlassian](https://www.atlassian.com/blog/how-we-build/how-cursor-is-navigating-the-new-shape-of-product-craft)
- Uber: without a PRD a prototype "can drift away from the problem the team intends to solve". [read] — [Uber Blog](https://www.uber.com/us/en/blog/ai-prototyping/)
- Scrum.org: the interface changes faster than users can absorb; stakeholders stop giving useful feedback. [read, opinion] — [Scrum.org](https://www.scrum.org/resources/blog/bottleneck-has-moved)
- OpenAI harness team: agents copy existing patterns including poor ones, so drift builds up; it has to be collected continuously, like garbage collection. [read] — [OpenAI](https://openai.com/index/harness-engineering/)
- Willison on StrongDM: he doubts a software business stays defensible when a competitor can clone a new feature with a few hours of agent work. [read] — [Simon Willison](https://simonwillison.net/2026/Feb/7/software-factory/)
- A Gartner document titled "AI-Assisted Feature Reduction Is the Fastest Path to Product Improvement" is dated 2026-09-18; only the title was visible. Other feature-bloat material is opinion and vendor blogs with no data. [snippet] — [Gartner](https://www.gartner.com/en/documents/8401681); [CodeRabbit](https://www.coderabbit.ai/blog/ai-feature-bloat-why-shipping-less-is-better)

Accountability and compliance
- Tian Pan (2026-05-05, practitioner essay; its own references are mostly vendor blogs): change controls under SOC 2 CC8.1, HIPAA and PCI-DSS section 6 assume "the person who approved the code change understood it". Approval logs look identical whether a human or an agent wrote the code. SOX section 404 is cited as requiring the developer and the deployer to be different people, with documented approval from someone other than the author. [read] — [TianPan.co](https://tianpan.co/blog/2026-05-05-ai-generated-code-compliance-attestation-gap)
- Controls he recommends: record model version, prompt category, test coverage before and after and the completed review checklist per AI-assisted commit; review declared scope and integration points instead of claiming line-by-line comprehension; use automated gate output as audit evidence with humans reviewing flags; have a person judge whether AI-written tests cover the real security and compliance requirements; re-validate when the model version changes. [read] — [TianPan.co](https://tianpan.co/blog/2026-05-05-ai-generated-code-compliance-attestation-gap)
- Regulatory state as he reports it: AICPA working groups were still exploring updates to the Trust Services Criteria (2025); COSO issued generative-AI guidance in February 2026; the EU AI Act's high-risk provisions apply from August 2026, and coding assistants are generally not high-risk, but using AI to evaluate or rank developers is. I did not verify these against the primary bodies. [read] — [TianPan.co](https://tianpan.co/blog/2026-05-05-ai-generated-code-compliance-attestation-gap)
- Other points seen in search summaries only: auditors commonly flag a developer approving their own pull request; an AI-initiated change needs the same authorisation, testing and approval evidence as a human one; non-developers editing product logic raise change-control and segregation-of-duties questions where business intent can change security-relevant behaviour; small teams may use detective controls; one vendor (Amp) says it holds SOC 2 Type II without a standard pull-request workflow because auditors judged its process. [snippet] — [NHI Mgmt Group](https://nhimg.org/faq/what-breaks-when-non-developers-can-edit-product-logic-directly/); [soc2auditors.org](https://soc2auditors.org/insights/soc-2-change-management-controls/); [Runtime Wire](https://runtimewire.com/article/amp-soc-2-without-pull-requests)
- Unreviewed merges are growing in the data: 12% → 43% at incident.io; +31.3% in Faros telemetry. [read] — [The Pragmatic Engineer](https://blog.pragmaticengineer.com/the-pulse-details-of-incident-ios-ai-spend/); [Faros](https://www.faros.ai/blog/ai-engineers-faster-delivery-slower)
- Perceived risk among product leaders (Product Circle): moving too slowly 35.3%, over-investing in tools without changing how the organisation works 27.8%, moving too fast without guardrails 18.8%. [read] — [Product Circle](https://www.productcircle.co/state-of-ai-2026)
- Skill formation: Stanford Digital Economy Lab reports employment for ages 22-25 in the most AI-exposed jobs down 16% relative to other workers. [read, secondary] — [Elezea](https://elezea.com/2026/08/how-ai-is-changing-product-management/), pointing to [Stanford](https://digitaleconomy.stanford.edu/publication/canaries-in-the-coal-mine-six-facts-about-the-recent-employment-effects-of-artificial-intelligence/)

### Inferences
- Intent debt is the product owner's debt. It is the one of the three that product work creates or pays down, which makes it a natural lesson anchor.
- When a product person ships a change, the control that matters is unchanged (someone else approves, the evidence is recorded), but the approval now has to say what was actually checked. A lesson can show the difference between "approved" and "approved: scope and behaviour checked, code not read".
- Leaders fear being slow almost twice as much as being unguarded (35.3% against 18.8%), which is the pressure under which the risks above get accepted.

### Gaps
- No authoritative audit guidance (AICPA or equivalent) on AI-authored code or on non-engineers shipping changes. Everything found is practitioner or vendor interpretation.
- No measured evidence of feature flooding: no study linking agent adoption to feature count, product complexity or user outcomes.
- No documented incident traced to a product person's agent-authored change.
- Statistics quoted inside the Tian Pan essay (for example "over 60% of developers discovered AI-related errors after deployment") were not traceable to primary sources and are left out.

## 8. Existing courses and roadmaps for product managers: what they cover and miss

### Takeaway
Paid courses for product managers in 2026 centre on building AI features and agents: prototyping, evals, agent architecture and tooling. From the syllabi I could see, none covers reading a delivery line, acceptance of agent-written changes, spec approaches compared, or compliance when a non-engineer ships.

### Cited Findings
- Reforge "AI Evals" (instructors Justin Bauer and Sandhya Hegde): modules are The Evaluation Gap; AI PRDs and Eval-driven Roadmaps; Eval Lifecycle and Trace Analysis; Automated Evaluation (code-based and LLM-as-judge); Evaluating Agent Architectures. Introductory, for PMs and product leaders. It is about judging the quality of an AI feature, not about agent-driven delivery. [read, vendor page] — [Reforge](https://www.reforge.com/courses/ai-evals)
- Maven "Agentic AI for Product Managers" (Hamza Farooq, Aishwarya Ashok): $2,500, 11 live sessions, 75 lessons, 5 projects, next cohort 2027-01-17 to 2027-02-21, no coding experience needed. Visible topics: agent foundations, a coding agent's setup, instruction and skill files, MCP, "Think Like a PM, Build Like a Software Engineer", a PRD creator, multi-agent orchestration, guardrails and evals, a capstone. The visible syllabus shows no delivery metrics, no acceptance or review process, no named spec-driven workflow and no compliance content; only two of the weeks are public. [read, vendor page] — [Maven](https://maven.com/boring-bot/ml-system-design)
- Other 2026 offerings seen in search only: Maven "Prototype to Production: The AI PM Playbook" (Aman Khan; run evals on your own prototype, how code-generation agents work); Maven AI PM Bootcamp (Marily Nika; 19 live sessions, 76 lessons, 3 projects; no-code prototyping, evals, agents); Product School "AI Agents Certification" (3 weeks; a bounds and evals lab, a governance plan and deployment roadmap); Stanford MS&E 203 (readings on evaluating agents with simulated users); Johns Hopkins and UCLA Extension AI product management courses. Session counts and contents are the sellers' own. [snippet] — [Maven: Aman Khan](https://maven.com/aman-khan/thriving-as-an-ai-pm); [Maven: Marily Nika](https://maven.com/marily-nika/ai-pm-bootcamp/10/join); [Product School](https://productschool.com/courses/ai-agents-certification); [Stanford](https://web.stanford.edu/class/msande203/syllabus/); [JHU](https://ep.jhu.edu/courses/705606-product-management-for-ai); [UCLA Extension](https://espa.unex.ucla.edu/engineering/machine-learning-ai/course/ai-product-management-mgmt-x-4133)
- Free practitioner guides: Aakash Gupta's PR guide (planning document in the repository, instruction file, PM zone; mostly paywalled) and Every's AI product management guide (not opened). [read / snippet] — [Product Growth](https://www.news.aakashg.com/p/pm-guide-ship-production); [Every](https://every.to/guides/ai-product-management-guide)
- Training reach: 39.2% of organisations in the Product Circle survey have formal AI training. [read] — [Product Circle](https://www.productcircle.co/state-of-ai-2026)

### Inferences
- The market teaches "how to be the PM of an AI product" and "how to build an agent". The gap is "how to be the product owner of a delivery line where agents do the building": specs an agent can build from, acceptance, reading the queue, the debts, the audit trail.
- Existing courses are long, paid and cohort-based. A free, short, visual path that makes no model call has no close equivalent among what was found.
- Evals are the one topic every course shares; the course can assume learners may have met the word and should link it to acceptance checks instead of re-teaching it as a feature-quality topic.

### Gaps
- Full syllabi are behind sign-up for most courses; "what they miss" is judged from public pages only.
- No independent evaluation of any course's learning outcomes.
- I did not review roadmap.sh or similar public roadmaps for product managers; none surfaced in the searches.

## 9. Where do sources disagree, and what is hype with no evidence?

### Takeaway
The main disagreements are about whether there is one bottleneck at all, whether shipping can replace validation, whether code needs human review, and whether stability gets better or worse. The least supported claims are headcount multipliers, PM-to-engineer ratios and any assertion that one spec tool outperforms another.

### Cited Findings

Disagreements
- One bottleneck or many: Prades, Noronha and the Udezues say product is now the constraint; Cutler calls the framing circular and partly driven by cost-cutting incentives. — [Atlassian](https://www.atlassian.com/blog/how-we-build/how-cursor-is-navigating-the-new-shape-of-product-craft); [The Beautiful Mess](https://cutlefish.substack.com/p/tbm-427-the-bottleneck-strike-again)
- Ship to learn, or validate first: Cat Wu (Anthropic) argues for shipping quickly and revisiting work at each model release; Leah Tharin says learning what people want stays slow; Cagan separates build-to-learn from build-to-earn. — [Elezea](https://elezea.com/2026/08/how-ai-is-changing-product-management/)
- What happens to the PRD: Uber keeps it as the record of why; others move planning into markdown in the repository ("No more planning decks"); the reviewing author leaves the question open. — [Uber Blog](https://www.uber.com/us/en/blog/ai-prototyping/); [Product Growth](https://www.news.aakashg.com/p/pm-guide-ship-production)
- Human code review: StrongDM forbids it, OpenAI's harness team makes it optional, TRM Labs requires human approval for customer-facing changes, and Osmani and the VentureBeat author argue reviewing is the job. — [Simon Willison](https://simonwillison.net/2026/Feb/7/software-factory/); [OpenAI](https://openai.com/index/harness-engineering/); [addyosmani.com](https://addyosmani.com/blog/comprehension-debt/)
- Heavy specs or small steps: SDD tool makers favour staged documents up front; Böckeler favours small iterative steps and finds the documents costly to review. — [martinfowler.com](https://www.martinfowler.com/articles/exploring-gen-ai/sdd-3-tools.html)
- Stability: Faros says incidents per PR more than tripled; incident.io says incidents per 1,000 PRs fell 60%; DORA 2025 says instability still rises with AI adoption. — [Faros](https://www.faros.ai/blog/ai-engineers-faster-delivery-slower); [The Pragmatic Engineer](https://blog.pragmaticengineer.com/the-pulse-details-of-incident-ios-ai-spend/); [TechTarget](https://www.techtarget.com/searchsoftwarequality/news/366631712/Google-DORA-Software-delivery-caught-up-to-AI-coding-tools)
- Team shape: pods with a generalist, an application/foundation PM split and a "product builder" role are all proposed; none match. — [Elezea](https://elezea.com/2026/08/how-ai-is-changing-product-management/)

Claims with weak or no evidence
- "Engineering ships at three times its headcount" and "the PM-to-engineer ratio is effectively 1:20": unnamed sources and the author's own estimate. — [VentureBeat](https://venturebeat.com/ai/claude-code-turned-every-engineer-into-three-now-companies-need-more-product-thinkers/)
- "90-95% of a coding agent's own code is written by that agent": self-reported by the vendor's product chief. — [Elezea](https://elezea.com/2026/08/how-ai-is-changing-product-management/)
- Individual PR-count boasts (100 a week, 20-30 a day): unaudited, and PR count is a documented misleading metric. — [Product Growth](https://www.news.aakashg.com/p/pm-guide-ship-production)
- "Build took one-tenth of the time": the team's own estimate with no baseline. — [OpenAI](https://openai.com/index/harness-engineering/)
- "Gherkin is the right format for agents": vendor advocacy; no measured comparison found. — [TestQuality press release](https://www.wboc.com/online_features/press_releases/gherkin-bdd-in-the-ai-era/article_76fc8e47-982d-553c-95b7-28e9d22e86fe.html)
- "Tool X uses half the tokens of tool Y": one informal single-author test. — [DEV Community](https://dev.to/braingrid/openspec-vs-spec-kit-vs-superpowers-stop-shopping-for-the-right-sdd-tool-147l)
- "$1,000 of tokens per engineer per day" as a benchmark: one three-person team's slogan, challenged on cost by the person who reported it. — [Simon Willison](https://simonwillison.net/2026/Feb/7/software-factory/)
- Self-reported productivity gains in surveys (more than 80% in DORA 2025) alongside persistent instability. — [TechTarget](https://www.techtarget.com/searchsoftwarequality/news/366631712/Google-DORA-Software-delivery-caught-up-to-AI-coding-tools)

Structural weaknesses in the evidence base
- Vendor telemetry (Faros, LinearB, Swarmia, Dash0, Unblocked) dominates the metrics literature; each sells the measurement.
- Case studies come from small AI-native teams, several of which build developer tools or sell models. Two of the main channels for product-side case studies are a vendor's own blog series (Atlassian) and a newsletter whose author invests in the subject company (disclosed).
- Product Circle's own caveat: a directional snapshot, correlations not causal, sample skewed to AI-aware leaders. — [Product Circle](https://www.productcircle.co/state-of-ai-2026)

### Inferences
- The course can state as well supported: prototypes speed up alignment (anecdotal but repeated across companies); review queues and change size grow with agent use (vendor telemetry plus one company's self-report, same direction); understanding drops under passive delegation (one small randomised trial); specs need to scale with change size (one careful independent review).
- The course should present as contested, showing both sides: no-review factories, the bottleneck story, shipping as validation.
- The course should avoid stating any multiplier, ratio or per-tool comparison as fact. If one is shown, it is a `fact(...)` with `fast` review and the label "self-reported".

### Gaps
- No peer-reviewed study of product managers or product owners working with agents was found. The academic work (MSR '26, the skill-formation trial, the debt papers) studies engineers and code.
- No source reports a failed adoption in detail. Product Circle's 6.3% "making things worse" has no case behind it.
- Sources not opened and therefore not relied on: the Tessl merge-rate post, the AllStacks piece, Atlassian's State of Teams 2026 ("AI fragmentation tax"), Rich Mironov's essays, the Lenny's Newsletter interviews, the Pragmatic Engineer piece on OpenAI's software factory.
