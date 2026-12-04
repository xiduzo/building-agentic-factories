# Designers: from zero to proficient with AI agents (state of practice, late 2026)

Research date: 2026-12-04. Reading notes on source quality:

- **[P]** primary source that I fetched and read. **[S]** claim I saw only in a search-result summary or a secondary write-up; not checked against the original. **[V]** vendor or vendor-sponsored source.
- The most-cited survey, "AI in Design 2026" (Designer Fund + Foundation Capital), lists Anthropic, Framer, Stripe, Sierra, Notion, Shopify and Linear as report partners, and its case studies are about those same companies. Treat its case studies as self-described practice, not independent evaluation. Its own text says the sample may lean towards AI-forward designers.
- Two ACM pages returned HTTP 403 and one Substack post is paywalled; what I could not read is marked.

## 1. What do designers concretely do with agents today?

### Takeaway

By 2026 the centre of gravity moved from "chat for ideas" to code: most surveyed product designers use a coding agent, about half say they have shipped generated code to production, and prototypes in code are replacing static mockups as the review object. Agent use is strongest for code, desk research and analysis of own research data, and weakest for anything that involves real users.

### Cited Findings

Adoption and task mix (surveys):

- AI in Design 2026: fielded March 2026; weekly AI use 91% (54% in 2025), daily 75%; average 7 off-the-shelf AI tools per designer (3 in 2025). [P][V] — [stateofaidesign.com/chapters/tools](https://stateofaidesign.com/chapters/tools)
- Same report: 76% have used an AI coding tool (Claude Code, Codex, Cursor, Copilot); 85% including app builders (Lovable, Replit, Bolt); 65% use Claude Code; 50% have pushed AI-generated code to production; 20% identify as design engineers. By stage: 68% early-stage, 50% growth-stage, 33% public-company designers have shipped code. [P][V] — [stateofaidesign.com/chapters/craft](https://stateofaidesign.com/chapters/craft)
- Same report, year-over-year growth in AI use by task: code generation and front-end implementation +31 points (largest), wireframing +27, design systems and components +24, UI copy +18, design QA and accessibility +16, developer handoff +12, user research and synthesis +9. [P][V] — [stateofaidesign.com/chapters/tools](https://stateofaidesign.com/chapters/tools)
- Sample size of that report is 906 designers in 60+ countries, published 2026-05-20. The report pages did not render the number for me; it comes from the publisher's blog and secondary coverage. [S] — [designerfund.com/blog/ai-in-design-2026](https://designerfund.com/blog/ai-in-design-2026)
- NN/g survey (independent of tool vendors; convenience sample; fielded 2026-08-24 to 2026-09-11; 2,814 responses cut to 521 complete: 246 designers, 145 researchers, 21 PMs, 109 other): 66% use at least one agentic tool; 48% use agentic AI for multistep tasks; 47% use agentic coding tools or app builders; designers 71%, researchers 57%, content roles 35%. [P] — [nngroup.com/articles/ai-in-ux-survey-26](https://www.nngroup.com/articles/ai-in-ux-survey-26/)
- NN/g, frequency of AI use per task (1 never, 5 always): writing or editing code 3.99, desk research 3.83, analysing own research data 3.81; evaluating or reviewing designs 2.59; testing designs with users 1.97; interviewing users 1.82. 61% never use AI to interview users; 11% use AI interviewers; 11% use synthetic users. [P] — [nngroup.com/articles/ai-in-ux-survey-26](https://www.nngroup.com/articles/ai-in-ux-survey-26/)
- UX Tools "State of Prototyping, Spring 2026": 1,478 responses, 2026-03-14 to 2026-04-06, 18 regions; headline: AI is the most-used design tool after Figma. [S] — [uxtools.co/survey/2026/state-of-prototyping](https://www.uxtools.co/survey/2026/state-of-prototyping)
- Figma "State of the Designer 2026": 91% say AI tools help them raise the level of their work; 89% faster; 80% better collaboration. [S][V] — [figma.com/blog/state-of-the-designer-2026](https://www.figma.com/blog/state-of-the-designer-2026/)

Prompt-to-prototype:

- 43% say prototypes are now an expected design output; handoff meetings decrease as teams share live prototypes. [P][V] — [stateofaidesign.com/chapters/craft](https://stateofaidesign.com/chapters/craft)
- Shopify: more than 5,500 prototype sites on the internal host "Quick"; coded prototypes are often "the final experience itself"; a designer shared a live prototype that used real merchant data and existing Shop components. [P][V] — [stateofaidesign.com/cases/shopify](https://stateofaidesign.com/cases/shopify)
- Stripe: "ProtoDash", built by a design manager as a side project because generic AI prototypes did not look like Stripe; it turns a prompt into a React prototype built from Sail, Stripe's design system. [P][V] — [stateofaidesign.com/cases/stripe](https://stateofaidesign.com/cases/stripe)
- Notion: "Prototype Playground" lets colleagues explore ideas in code outside the production codebase, with a shared feed. Anthropic: an internal prototyping tool grounded in the design system became the product Claude Design. [P][V] — [stateofaidesign.com/cases/notion](https://stateofaidesign.com/cases/notion); [stateofaidesign.com/cases/anthropic](https://stateofaidesign.com/cases/anthropic)

Design-to-code and code-to-design:

- Figma MCP server: gives agents design context (layout, variables, components, screenshots, comments, FigJam and Make resources) and lets them write to the canvas: frames, components, variables and auto layout in Figma Design, FigJam and Slides. Writing outside drafts needs the remote server and a Full seat. Clients listed include Claude Code, Claude Desktop, Cursor, VS Code and Codex. [P][V] — [developers.figma.com/docs/figma-mcp-server](https://developers.figma.com/docs/figma-mcp-server/)
- Figma describes skills as task-level instructions that combine MCP tool calls in a recommended order; they "don't replace the MCP connection or add new capabilities". Figma recommends its skills when writing to the canvas. [P][V] — [developers.figma.com/docs/figma-mcp-server](https://developers.figma.com/docs/figma-mcp-server/)

Designers shipping code in the product repository:

- Atlassian (Eduardo Sonnino, Principal Designer, 2026-02-27): a designer coded the last polish of a cursor-glow animation in the Rovo Desktop app and opened a pull request. Steps: clone, let the agent work out how to run the app, prompt, clean up, branch, PR, engineering review. [P] — [atlassian.com/blog/ai-at-work/designers-workflow-for-shipping-code](https://www.atlassian.com/blog/ai-at-work/designers-workflow-for-shipping-code)
- Shopify: about 60% of designers push code to production, "a 38% increase since last September". [P][V] — [stateofaidesign.com/cases/shopify](https://stateofaidesign.com/cases/shopify)
- DoorDash: every designer is expected to ship PRs; after two weeks of setup and a two-day hackathon the team shipped 200 PRs. Ramp: designers create PRs with an internal tool, "Inspect". Anthropic: every designer ships code in the first week. [P][V] — [stateofaidesign.com/chapters/teams](https://stateofaidesign.com/chapters/teams); [stateofaidesign.com/cases/anthropic](https://stateofaidesign.com/cases/anthropic)
- Linear (designer Isha Kumar): asks the agent whether a behaviour is intentional before deciding; implements the fix in Conductor beside other sessions; reviews the code; rewrites the agent's PR description in her own words; names a reviewer. She estimates AI handles most "paper cuts" but about a tenth of net-new design work. [P][V] — [stateofaidesign.com/cases/linear](https://stateofaidesign.com/cases/linear)

UX copy:

- Stripe "Dante": a writing agent that checks copy against the style guide (sentence case, en dashes, Oxford commas) in Slack, GitHub and the command line during development, in place of one final editorial pass. [P][V] — [stateofaidesign.com/cases/stripe](https://stateofaidesign.com/cases/stripe)
- Notion: a content designer (Jeslyn Kim) built a writing agent for microcopy, labels and naming; she monitors its output and refines its rules. [P][V] — [stateofaidesign.com/cases/notion](https://stateofaidesign.com/cases/notion)

Research:

- Linear: a designer used the company agent to gather feedback from Twitter, Slack and support calls, then sketched three approaches in Figma for review; agents are "exploratory probes". [P][V] — [stateofaidesign.com/cases/linear](https://stateofaidesign.com/cases/linear)
- Anthropic: a user researcher built a weekly survey system and a product-quality dashboard in about a week; the case study says a similar project "might have taken two or three researchers a couple of months" (an estimate, not a measurement). [P][V] — [stateofaidesign.com/cases/anthropic](https://stateofaidesign.com/cases/anthropic)
- NN/g on synthetic users (generated February 2026 with the Synthetic Users platform): only 20% of synthetic respondents were UX professionals against 67% of humans; "mode collapse" keeps the common answers and drops the long tail. Advice: supplement, never replace. [S] — [nngroup.com/articles/synthetic-users-vs-human-respondents](https://www.nngroup.com/articles/synthetic-users-vs-human-respondents/)
- NN/g survey: the tasks with users show the smallest time savings; about 9 in 10 who used AI for code, desk research or data analysis said it was faster. [P] — [nngroup.com/articles/ai-in-ux-survey-26](https://www.nngroup.com/articles/ai-in-ux-survey-26/)

### Inferences

- A designer path needs three working surfaces, not one: the design file (through MCP), a throwaway prototype space, and the product repository. Named teams run a prototype sandbox (Quick, Prototype Playground, ProtoDash) apart from production.
- The strongest design-specific agents in the case studies are narrow and rule-bound (a copy checker, a prototype generator tied to the design system), built by the designer who owns the standard.
- Research synthesis is used a lot but grew the least (+9 points) and has the most negative practitioner sentiment; it deserves a lesson on limits, not on speed.

### Gaps

- No survey measures how many designers run unattended or scheduled agents. NN/g's "agentic" category does not split supervised from unattended.
- I found no named-team write-up of agent-run accessibility audits with results. Evidence there is academic (question 3) or vendor marketing.
- Design-system maintenance by agents (deprecations, token migrations, documentation) is claimed often; zeroheight's gated report (question 2) is the only data I found and I could not read the full text.
- The Into Design Systems recap of WhatsApp, Miro, Adobe, Atlassian and GitHub talks is paywalled; only the intro was readable. — [intodesignsystems.substack.com/p/design-teams-shipping-with-ai](https://intodesignsystems.substack.com/p/design-teams-shipping-with-ai)

## 2. What makes a design system or design file "agent-readable"?

### Takeaway

Vendors and practitioners agree on the ingredients: real components, variables or tokens in place of raw values, purposeful names, auto layout, annotations, a component-to-code mapping, and a rules file or skill that states the system in text. Evidence that it works is thin: vendor documentation, before-and-after screenshots and one two-run experiment. I found no controlled study.

### Cited Findings

- Figma's own checklist for files that agents read: make anything that repeats a component; link components to code with Code Connect ("the most effective way to get your agent to reuse your real components"); use variables for spacing, colour, radius and typography so the agent can "reference your tokens instead of hardcoded values"; replace default layer names (Frame1268, Group5) with purpose names (CardContainer, CTA_Button); use auto layout and resize the frame to check it; add annotations for behaviour that is hard to show; add dev resources to layers. [P][V] — [developers.figma.com/docs/figma-mcp-server/structure-figma-file](https://developers.figma.com/docs/figma-mcp-server/structure-figma-file/)
- Figma also lists: write effective prompts, add custom rules and instructions, avoid selecting large, heavy frames. One skill workflow is "Generating design system rules aligned to your codebase". [P][V] — [developers.figma.com/docs/figma-mcp-server](https://developers.figma.com/docs/figma-mcp-server/)
- Without Code Connect the server returns generic layout data; with it, real component imports, property mappings and usage snippets. Secondary guides say Code Connect needs an Organization or Enterprise plan. [S] — [alexbobes.com/tech/figma-mcp-the-cto-guide-to-design-to-code-in-2026](https://alexbobes.com/tech/figma-mcp-the-cto-guide-to-design-to-code-in-2026/)
- A September 2026 review reported that identical design-context calls sometimes used Code Connect and sometimes fell back to raw React and Tailwind, and reported permission errors for users with edit access. [S] — [mcpverdict.com/mcp/servers/design/figma](https://mcpverdict.com/mcp/servers/design/figma/)
- DESIGN.md: Google Labs open-sourced a draft specification (Apache 2.0), a Markdown file in the project root that describes a design system for coding agents; a CLI (`@google/design.md`) lints and diffs files; token structure follows the Design Tokens format and can export to W3C DTCG. One source calls the spec alpha. No adoption figures found. [S][V] — [blog.google (Stitch DESIGN.md)](https://blog.google/innovation-and-ai/models-and-research/google-labs/stitch-design-md/?linkId=61549168); [spec on GitHub](https://raw.githubusercontent.com/google-labs-code/design.md/main/docs/spec.md)
- Anthropic, "Improving frontend design through Skills" (2025-11-12, older material): a roughly 400-token `<frontend_aesthetics>` skill covering typography, colour and theme, motion and backgrounds, with a list of defaults to avoid. Evidence offered: before-and-after screenshots only, no metrics. Stated limit: "Even with explicit instructions to avoid certain patterns, the model can default to other common choices" (it names Space Grotesk). [P][V] — [claude.com/blog/improving-frontend-design-through-skills](https://claude.com/blog/improving-frontend-design-through-skills)
- Stripe's principle: recurring workflow pain becomes an internal tool that encodes the standard, in place of a document alone (ProtoDash for Sail, Dante for the style guide). [P][V] — [stateofaidesign.com/cases/stripe](https://stateofaidesign.com/cases/stripe)
- AirOps preloads design-system components into coding tools; teams build prompt libraries and skills that embed brand guidelines. [P][V] — [stateofaidesign.com/chapters/teams](https://stateofaidesign.com/chapters/teams)
- Thanh (product designer, 2026-12-03): the design doc lives in the repository; about ten design-doc rules have become tests that run on every PR; one developer PR needed a written exception to the doc's 44 px touch-target rule. [P] — [designedbythanh.substack.com/p/designers-in-the-repo-automated-prs](https://designedbythanh.substack.com/p/designers-in-the-repo-automated-prs)
- Sierra: the design team (nearly 20 times smaller than an engineering organisation of 100+) moved upstream to shared components, patterns and systems: "we should build the infrastructure that engineers use to create new features". [P][V] — [stateofaidesign.com/cases/sierra](https://stateofaidesign.com/cases/sierra)
- One experiment (SysGears, two runs, one author): Figma MCP plus Playwright MCP cut pixel difference from 19.10% to 0.26%, model working time from 13 min 24 s to 6 min 6 s, and cost from $3.89 to $2.58 against a screenshot-only run; design data took about a third of the session's context. [S] — [sysgears.com (design-accurate frontend with AI)](https://sysgears.com/articles/close-enough-isnt-good-enough-making-ai-agents-build-ui-that-matches-the-design/)
- zeroheight "State of AI in Design Systems 2026": 123 practitioners; 82% of design-system teams use AI in some form; 63% are most satisfied with AI for writing documentation; top worry is output quality. A zeroheight webinar page gives 56% AI use and "only 15% feel it lives up to the hype"; it is unclear whether that is the same data set. [S][V] — [zeroheight.com/resources/state-of-ai-in-design-systems](https://zeroheight.com/resources/state-of-ai-in-design-systems/); [webinar page](https://webinars.zeroheight.com/register/zeroheight-design-systems-report-2026-ai-and-design-systems-the-promise-and-the-reality)
- 62% of designers name inconsistent or unreliable output as the top challenge with AI tools; "missing product/brand context" is on the same list. [P][V] — [stateofaidesign.com/chapters/tools](https://stateofaidesign.com/chapters/tools)

### Inferences

- "Agent-readable" has four layers a lesson can draw as a stack: (a) structure in the file (components, variables, names, auto layout), (b) mapping to code (Code Connect or equal), (c) prose rules (a rules file, DESIGN.md, a skill), (d) rules turned into checks (tests on every PR). Each layer down is harder to ignore. Layer (d) is the only one with a hard guarantee.
- The design-system team gains a second reader. Sierra and Stripe show the consequence: designers spend more time on the system and the tools, less on single screens.
- Vendors show screenshots; nobody publishes reuse rates. Present the practice as reasonable, not proven.

### Gaps

- No controlled study that compares agent output with and without tokens, Code Connect or a rules file. The SysGears run compares MCP with screenshots, not system quality.
- No adoption numbers for DESIGN.md or Code Connect.
- The inconsistency report on Code Connect is one secondary review; I could not confirm it in Figma's documentation.

## 3. How do people judge generated interfaces?

### Takeaway

Two known defect classes: sameness (the default look) and repeated accessibility defects. The accessibility evidence is peer-reviewed but mixed on severity, and one finding is counter-intuitive: asking for accessibility in the prompt did not help. Review practice in real teams is ordinary PR review plus screenshots, state checks and a human who decides before reading the agent's suggestion.

### Cited Findings

Sameness:

- Anthropic's explanation of the default look ("distributional convergence"): "Safe design choices–those that work universally and offend no one–dominate web training data." "Without direction, Claude samples from this high-probability center." Typical result: Inter, purple gradients on white, minimal animation. [P][V] (2025-11-12) — [claude.com/blog/improving-frontend-design-through-skills](https://claude.com/blog/improving-frontend-design-through-skills)
- Guriţă and Vatavu note "recurring design patterns featuring similar color schemes and navigation structures" across five AI design tools (figure caption). [P] — [mintviz.usv.ro/publications/2025.WWW.pdf](https://mintviz.usv.ro/publications/2025.WWW.pdf)
- A second ACM paper says AI tools "replicate homogenized patterns that may limit creativity", and that violations occur but are of low severity. [S] — [dl.acm.org/doi/10.1145/3715336.3735691](https://dl.acm.org/doi/10.1145/3715336.3735691)
- Designers' own words: "It's easy to get enamored by a decent one shot and overlook the flaws." Prolific prototyping produces options that look polished and are poorly designed. [P][V] — [stateofaidesign.com/chapters/craft](https://stateofaidesign.com/chapters/craft)

Accessibility:

- Guriţă and Vatavu, WWW Companion 2025 (older material): 50 interfaces from 5 tools (Figma, GalileoAI, Uizard, Banani, Visily), scored by two accessibility experts, blind to tool, against five WCAG 2.1 criteria on a 0 to 4 severity scale. Mean severity 0.47 (moderate); text contrast (M=1.08) and target size (M=0.86) were the main violations. The accessibility-oriented prompt "did not improve compliance in our dataset, but actually reduced it (M=0.54 vs. M=0.39)". Three of the tools improved through dialogue and iterative refinement. [P] — [mintviz.usv.ro/publications/2025.WWW.pdf](https://mintviz.usv.ro/publications/2025.WWW.pdf)
- "Generated Inaccessible: Measuring WCAG Violations in AI UI Design Tools" (ACM): generated interfaces met 29.0% of tested WCAG criteria; contrast and use of colour were weakest; participants judged 39% of AI violations as needing a "major redesign" against 22% for manual designs. Page returned 403; figures from a search summary only. [S] — [dl.acm.org/doi/10.1145/3800424.3800430](https://dl.acm.org/doi/10.1145/3800424.3800430)
- Preprint audit of deployed Lovable apps: unnamed buttons 29.8% against 14.9% in hand-built controls; overall not more automatically detectable violations, but the same defects repeat. [S] — [researchsquare.com/article/rs-11284210/v1](https://www.researchsquare.com/article/rs-11284210/v1)
- Springer study of Android screens: screens generated with an explicit accessibility request had more errors in most prompts. [S] — [link.springer.com/article/10.1007/s10209-026-01373-0](https://link.springer.com/article/10.1007/s10209-026-01373-0)
- Study of 300 LLM-generated web interfaces: 541 violations in six fault types, with a focus on semantic violations that automatic checkers miss. [S] — [arxiv.org/html/2503.15885v1](https://arxiv.org/html/2503.15885v1)

Review practice:

- Atlassian's checklist before a designer's PR: theme parity (light and dark), keyboard accessibility, empty states, long strings, zoom levels, performance; keep diffs small; prefer variable-level changes; "Always create Pull Requests, never direct-merge". [P] — [atlassian.com/blog/ai-at-work/designers-workflow-for-shipping-code](https://www.atlassian.com/blog/ai-at-work/designers-workflow-for-shipping-code)
- Thanh: every agent question carries what is wrong, what the agent read, its recommendation and why, any conflict with past decisions, and a screenshot. To resist anchoring: "If I read its suggestion first, my answer starts from it and rarely moves far", so the designer writes an answer first for bigger calls. [P] — [designedbythanh.substack.com/p/designers-in-the-repo-automated-prs](https://designedbythanh.substack.com/p/designers-in-the-repo-automated-prs)
- Anthropic design: smaller, more frequent crits on live demos in place of long specs. Meaghan Choi generates several interactive HTML options to compare before production. [P][V] — [stateofaidesign.com/cases/anthropic](https://stateofaidesign.com/cases/anthropic)
- DoorDash kept the standard PR process and added a design review step for UI changes. Some companies use AI to rate PR risk and auto-merge low-risk designer changes; others deploy designer work to sandboxes or have engineers rebuild prototypes. [P][V] — [stateofaidesign.com/chapters/craft](https://stateofaidesign.com/chapters/craft)
- Visual regression against design review: regression compares a capture with an approved baseline (Chromatic, Percy, Applitools, Argos, Lost Pixel); design review judges against criteria. Advice: inspect the first baseline as a design review. Vendor blog. [S][V] — [21st.dev/blog/visual-regression-testing-vs-ai-design-review](https://21st.dev/blog/visual-regression-testing-vs-ai-design-review)
- Critique skills exist as open packages; the "impeccable" critique skill starts by asking whether the result looks AI-generated; one variant adds a detector for 25 patterns. [S] — [skills.sh/pbakaus/impeccable/critique](https://skills.sh/pbakaus/impeccable/critique)
- About 80% of designers say AI assists but does not replace their quality judgement, final polish or creative direction. NN/g: evaluating designs is one of the least-used AI tasks (2.59 of 5) with small time savings. [P] — [stateofaidesign.com/chapters/craft](https://stateofaidesign.com/chapters/craft); [nngroup.com/articles/ai-in-ux-survey-26](https://www.nngroup.com/articles/ai-in-ux-survey-26/)

### Inferences

- A prompt is a weak control for accessibility; a check is a strong one. This matches the shared foundation (guardrails and checks) and gives the design path a concrete, evidence-backed example.
- Generated UI fails in the unhappy states (empty, long text, dark theme, zoom, keyboard). A "state matrix" is the review tool the sources keep describing without naming.
- Automatic checkers see contrast and labels; they miss semantic faults. Human review stays.
- The 29.0% figure and the "low severity" finding measure different things (share of criteria met against severity of each violation). Do not merge them into one headline.

### Gaps

- No study on how well an agent critique agrees with expert human critique.
- No measurement of sameness. All "AI slop" sources are blogs or the vendor explanation; the mechanism is plausible but unmeasured.
- The accessibility studies mostly test prompt-to-UI design tools from 2024 and 2025, not coding agents working inside a design system with tests. Results may not transfer.

## 4. How is the designer-developer handoff changing?

### Takeaway

In the named teams, handoff shrinks from "deliver a file" to "share a running prototype" or "open a pull request", with engineers as reviewers. Numbers exist, but nearly all are self-reported by the company or by one person.

### Cited Findings

| Who | What changed | Numbers | Source |
| --- | --- | --- | --- |
| Shopify (VP Design Katarina Batina) | Designers push code; prototypes hosted on Quick; a Slack coding agent "River"; six-month apprenticeship for juniors | about 60% of designers push to production, +38% since "last September"; 5,500+ prototype sites | [P][V] [cases/shopify](https://stateofaidesign.com/cases/shopify) |
| DoorDash | Expectation that every designer ships PRs; standard PR process plus a design review step; monthly PR goal set by VP Design | 200 PRs after two weeks of setup and a two-day hackathon | [P][V] [chapters/teams](https://stateofaidesign.com/chapters/teams) |
| Atlassian (Eduardo Sonnino) | Designers code the last polish of small UI changes and open a PR | glow animation was at "about 80% of the design intent" before the pass (anecdote) | [P] [atlassian.com](https://www.atlassian.com/blog/ai-at-work/designers-workflow-for-shipping-code) |
| Sierra (Wayne Fan, Nick Hiotis) | Figma only for concepts and rough wireframes; live prototypes in Cursor on real product environments; "pair designing" | design team nearly 20x smaller than 100+ engineers; multi-day handoff loop replaced by a cycle "all before lunch" | [P][V] [cases/sierra](https://stateofaidesign.com/cases/sierra) |
| Anthropic (Joel Lewenstein, Meaghan Choi) | Every designer ships code in week one; crits on live demos | "weeks" to "days" (no measurement) | [P][V] [cases/anthropic](https://stateofaidesign.com/cases/anthropic) |
| Watershed | Each designer gets an engineering "buddy" for environments and PR review; designers do not maintain the code or go on call | none | [P][V] [chapters/teams](https://stateofaidesign.com/chapters/teams) |
| Ramp | AI coding tools for everyone from day one; designers create PRs with "Inspect" | none | [P][V] [chapters/teams](https://stateofaidesign.com/chapters/teams) |
| Linear (Charlie Aufmann, Maxime Heckel) | Research becomes issue descriptions that an agent builds into working previews with real data; designer paired with a staff engineer | AI does about a tenth of net-new design (one designer's estimate) | [P][V] [cases/linear](https://stateofaidesign.com/cases/linear) |
| Thanh (one designer, employer not named) | Agents build design PRs on a schedule; designer answers questions; developers review and merge | about 30 min a day against up to half a day per complex PR; an estimated 10+ hours a week freed | [P] [designedbythanh](https://designedbythanh.substack.com/p/designers-in-the-repo-automated-prs) |

- Atlassian's limits on when a designer should not code the change: it alters business logic; performance is already fragile; the component is in a shared platform library; it touches security or compliance. [P] — [atlassian.com](https://www.atlassian.com/blog/ai-at-work/designers-workflow-for-shipping-code)
- Role drift: 65% of designers do more PM, engineering or design-engineer work; 40% say PMs and engineers do more design work; 34% say collaboration became messier; 20% say collaboration decreased (5% in 2025). [P][V] — [stateofaidesign.com/chapters/teams](https://stateofaidesign.com/chapters/teams)
- Pressure: 73% report rising expectations (45% faster turnaround, 37% more output); 19% report reduced headcount with the same or higher output expectations. [P][V] — [stateofaidesign.com/chapters/teams](https://stateofaidesign.com/chapters/teams)
- NN/g conclusion: time saved is often absorbed by higher expectations or by fixing other people's AI output; measure productivity at system level (total effort to ship acceptable work), not task level. [P] — [nngroup.com/articles/ai-in-ux-survey-26](https://www.nngroup.com/articles/ai-in-ux-survey-26/)
- WhatsApp Web design-system team is reported as one designer and one engineer; Anthropic designers reportedly keep Figma and Claude Code open about 80% of the time. Both secondhand; not verified. [S] — [intodesignsystems.substack.com/p/design-teams-shipping-with-ai](https://intodesignsystems.substack.com/p/design-teams-shipping-with-ai)

### Inferences

- Three handoff models coexist and a lesson can compare them: (1) prototype in a sandbox, engineers rebuild; (2) designer PR into production, engineers review; (3) agents build from a frozen design, the designer answers design questions, developers merge.
- Review capacity moves to engineers and becomes the limit. Atlassian's small diffs and Thanh's question board are two answers to the same limit.
- Ownership after merge is unsolved in most accounts. Only Watershed states a rule (designers do not maintain or go on call).

### Gaps

- No independent before-and-after measurement of cycle time, defect rate or rework for designer-authored PRs.
- A search summary said AI-generated PRs are accepted less often and reviewed more slowly (Faros, LinearB). I could not find those figures in the pages I read; left out as unverified.
- Shopify's "38% increase" does not state whether it is relative or in percentage points.

## 5. Is there a maturity ladder for designers, and what is the top rung?

### Takeaway

I found no published, design-specific maturity ladder. The general models (Microsoft, Salesforce, Gartner) are enterprise-level. The rungs can be rebuilt from practice, and the best-documented top rung is one designer's write-up of scheduled agents with stopping rules, not a team standard.

### Cited Findings

- General models only: Microsoft's agentic adoption model has five levels and five pillars; Salesforce's has four levels and says of the top level that no one has reached it; Gartner published an AI Agent Development Maturity Model on 2026-10-26 (paywalled). None is about design. [S] — [learn.microsoft.com/en-us/agents/adoption-maturity-model](https://learn.microsoft.com/en-us/agents/adoption-maturity-model); [salesforce.com/blog/agentic-maturity](https://www.salesforce.com/blog/agentic-maturity/); [gartner.com/en/documents/8554873](https://www.gartner.com/en/documents/8554873)
- Rung "chat assistant": general chatbots used by 96% of UX practitioners. [P] — [nngroup.com/articles/ai-in-ux-survey-26](https://www.nngroup.com/articles/ai-in-ux-survey-26/)
- Rung "supervised agent": 66% use at least one agentic tool; designers 71%. Examples: Atlassian's PR flow, Linear's session in Conductor "alongside her other sessions" (parallel supervised sessions). [P] — [nngroup.com](https://www.nngroup.com/articles/ai-in-ux-survey-26/); [atlassian.com](https://www.atlassian.com/blog/ai-at-work/designers-workflow-for-shipping-code); [cases/linear](https://stateofaidesign.com/cases/linear)
- Rung "own tools and standing agents": Anthropic designers build custom IDEs, mini-apps and skills; Stripe keeps a library of internal agents and a leaderboard of internal plugins; Notion and Stripe run copy agents owned by content designers. Internal-tool use grows with company size: 74% at 2,000+ employees against 26% at 1 to 50. [P][V] — [cases/anthropic](https://stateofaidesign.com/cases/anthropic); [cases/stripe](https://stateofaidesign.com/cases/stripe); [chapters/tools](https://stateofaidesign.com/chapters/tools)
- Rung "unattended, scheduled": Thanh's pipeline. The approved design is built in code and frozen; agents split it into ordered PRs with a brief each; a read-only agent compares brief, frozen design and current code, and each gap becomes a question (about four in ten questions appear before any code exists); builds run on a schedule with checks, screenshots, a review round and a draft PR. Stopping rules live in three places (a skill file, each brief, the design doc): small details are applied and marked unconfirmed, bigger calls stop and wait. Agents cannot merge, browse the web or open secret files; a script pushes only to design-work branches. One board holds agent questions and developers' design calls, refreshed from GitHub every 15 minutes. "Don't watch your agents. Decide when they can interrupt you." [P] — [designedbythanh.substack.com/p/designers-in-the-repo-automated-prs](https://designedbythanh.substack.com/p/designers-in-the-repo-automated-prs)
- Failure modes at that rung, from the same source: agents guess when nothing tells them to stop, and "the guess looks as finished as the rest of the work"; a run ended before its subagent finished and the next run treated the half-done work as complete; an agent drafted a reply about something already fixed. "If you automate anything, plan for silent failures." "Agents build faster than a team decides." [P] — [designedbythanh.substack.com/p/designers-in-the-repo-automated-prs](https://designedbythanh.substack.com/p/designers-in-the-repo-automated-prs)
- AirOps calls designers "Agent Captains" who oversee agents doing production work. The report mentions a Slack research agent and a PR-looping agent but gives no usage rate. Some companies auto-merge low-risk designer changes after an AI risk rating. [P][V] — [chapters/teams](https://stateofaidesign.com/chapters/teams); [chapters/tools](https://stateofaidesign.com/chapters/tools); [chapters/craft](https://stateofaidesign.com/chapters/craft)

### Inferences

- A defensible ladder for the course: (0) chat for ideas and copy; (1) prompt-to-prototype in a sandbox; (2) supervised agent in the design file and the repository, one PR at a time; (3) the designer encodes standards as rules, skills and checks, and runs standing narrow agents (copy, prototype); (4) scheduled or background agents that build from a frozen design and stop on design questions; (5) a pipeline where design rules are tests and low-risk changes merge without a person. Rung 5 is claimed in one sentence of a survey report with no named team. Label it as reported, not shown.
- What changes between rungs is not the tool. It is where the designer's attention goes: from making the output, to reviewing it, to deciding when the agent may interrupt.
- The top-rung write-up is by one person with unusual skill. The ladder should not suggest that rung 4 is common.

### Gaps

- No source gives the share of designers at each rung.
- No team-level description of unattended design agents with outcome data. The largest companies describe tools and culture, not background agents.
- "Agent Captains" (AirOps) is a label with no description of the work.

## 6. Risks specific to design

### Takeaway

Four risks have citable ground: ownership of generated assets (prompts alone do not make a US copyright), training on customer design files (a setting whose default differs per plan), research methods that replace users, and skill and judgement erosion (well-argued, unmeasured for designers). Brand dilution is argued from sameness, with no measurement.

### Cited Findings

- US Copyright Office, Part 2 report (2025-01-29, older material): generative AI outputs are protectable "only where a human author has determined sufficient expressive elements"; not through "the mere provision of prompts"; human selection, arrangement or modification can be protected, for the human part only. The DC Circuit (Thaler, March 2025) also requires human authorship. US law only. [S] — [copyright.gov/newsnet/2025/1060.html](https://www.copyright.gov/newsnet/2025/1060.html)
- Figma AI terms: input and output are Customer Content and the customer keeps the rights. Content training is a setting: on by default for Professional (admins can opt out), off by default for Organization and Enterprise. Turning it off applies only to content added afterwards. [S][V] — [figma.com/legal/ai-terms](https://www.figma.com/legal/ai-terms/); [help.figma.com/hc/en-us/articles/17725942479127](https://help.figma.com/hc/en-us/articles/17725942479127)
- 21% of designers use unsanctioned AI tools; 42% pay out of pocket for approved tools. [P][V] — [stateofaidesign.com/chapters/teams](https://stateofaidesign.com/chapters/teams)
- NN/g barriers: output quality 54%; data security and privacy 50%; ethics and sustainability 34%; lack of policy 22%. Access: 59% an approved set of tools, 10% locked-down versions. [P] — [nngroup.com/articles/ai-in-ux-survey-26](https://www.nngroup.com/articles/ai-in-ux-survey-26/)
- NN/g negative comments (149 coded): unreliable output and verification burden 40; cognitive offloading or skill atrophy 26; ethical or environmental concern 25; mandated adoption 24; devaluation of UX expertise 20; burden from other people's AI use 17. [P] — [nngroup.com/articles/ai-in-ux-survey-26](https://www.nngroup.com/articles/ai-in-ux-survey-26/)
- Skill atrophy: a CHIWORK 2026 paper (Mehta, conceptual) describes "invisible deskilling", a junior-senior apprenticeship gap and a gap between confidence and competence, and calls for longitudinal studies. The closest controlled result is on 52 mostly junior software engineers (the AI group scored lower on a quiz, most on debugging), not designers. [S] — [Mehta 2026 (CHIWORK)](https://agency-and-skill.github.io/submissions/Mehta_2026_The-Impact-of-AI-Assisted-Tools-on-Design-Thinking-and-Skills_CHIWORK.pdf); [thenextweb.com/news/ai-never-skilling-critical-thinking-research](https://thenextweb.com/news/ai-never-skilling-critical-thinking-research)
- Practitioner voices: Linear's Isha Kumar keeps AI out of her core creative loop: AI "invites infinite usage, and that makes you trust yourself less". Respondents worry that speed cuts the incubation time strong ideas need. 9% find it hard to separate their contribution from the AI's. [P][V] — [cases/linear](https://stateofaidesign.com/cases/linear); [chapters/craft](https://stateofaidesign.com/chapters/craft)
- Automation bias and anchoring in review, with a counter-measure (write your answer first). [P] — [designedbythanh.substack.com/p/designers-in-the-repo-automated-prs](https://designedbythanh.substack.com/p/designers-in-the-repo-automated-prs)
- Counter-practices: Shopify runs a six-month design apprenticeship with mentors on shipped products; Sierra limits automation for details that carry personality (a hand-drawn icon on a 16-by-16 grid, a few hours, dozens of options). [P][V] — [cases/shopify](https://stateofaidesign.com/cases/shopify); [cases/sierra](https://stateofaidesign.com/cases/sierra)
- Synthetic users misrepresent the population (20% against 67% UX professionals) and lose the long tail. [S] — [nngroup.com/articles/synthetic-users-vs-human-respondents](https://www.nngroup.com/articles/synthetic-users-vs-human-respondents/)

### Inferences

- Research-data privacy is a concrete lesson topic: interview recordings and transcripts hold personal data, half of practitioners name privacy as a barrier, and a fifth use unsanctioned tools. The agent-specific twist is permissions: what the agent may read (Thanh blocks secret files and the web).
- For generated brand assets the practical rule from the US position is "human-shaped work is protectable, raw output is not". The course can state the principle and must say that law differs per country and changes; it is a `fast` fact.

### Gaps

- No source on EU or Dutch law in this pass. The Copyright Office's later part on training and liability was not found.
- I did not read Figma's legal pages directly; plan defaults come from a search summary of the help centre and should be re-checked before use.
- No measured case of brand dilution from generated UI. No incident report of leaked research data through a design agent.
- No longitudinal data on designer skill change.

## 7. Existing courses and roadmaps

### Takeaway

The market is cohort courses and cheap self-paced courses centred on one tool (mostly Claude Code) and on getting a non-coder to a working prototype. From the visible outlines, none covers review of generated UI, accessibility evidence, agent-readable design systems as a layered practice, unattended agents or risk. I could not read a full syllabus, so "misses" below is from listings, not from course content.

### Cited Findings

- Maven, "Claude Code for Designers" (Rupa Chaturvedi, HCAI Institute): four-week cohort, 26 May to 22 June 2026; includes a Claude Code overview module; students write a component library specification to keep visuals consistent across features. The course page returned 404 when fetched. [S] — [maven.com/hcaiinstitute/claude-code-for-designers](https://www.maven.com/hcaiinstitute/claude-code-for-designers)
- Maven, "Advanced Claude Code for Designers" and "Designing as a Super IC" (same institute): for senior designers who already use coding agents; build a working prototype of an AI feature; use skills for workflows; updated curriculum from July 2026. [S] — [maven.com/hcaiinstitute/advanced-claude-code-for-designers](https://maven.com/hcaiinstitute/advanced-claude-code-for-designers); [maven.com/hcaiinstitute/superic](https://maven.com/hcaiinstitute/superic)
- Maven, "Claude Code for Designers" (Superunknown Studios, a second course with the same name): no-code; students build and demo a working agent in workshops; sessions 6 to 22 October. [S] — [maven.com/superunknown-studios/claude-code-for-designers](https://maven.com/superunknown-studios/claude-code-for-designers)
- "AI for Designers" (independent, launched 2026-05-01, $79): tool map, Claude setup in three modes, Figma MCP setup, a CLI bonus; for designers with no coding experience. [S] — [dishain.github.io/ai-for-designers-en](https://dishain.github.io/ai-for-designers-en/)
- Coursera "Claude Design Fundamentals" (SkillsBooster Academy, updated May 2026, four assignments); Udemy courses on Claude Design and on prototypes and developer handoff with Claude Code. [S] — [coursera.org/learn/claude-design-fundamentals](https://www.coursera.org/learn/claude-design-fundamentals/paidmedia); [udemy.com/course/claude-design-ai](https://www.udemy.com/course/claude-design-ai/)
- Figma's own resource "MCP for Designers". [S][V] — [figma.com/resource-library/mcp-for-designers](https://www.figma.com/resource-library/mcp-for-designers/)
- How designers actually learn: peer learning 70% (24% in 2025); social media, newsletters and communities 76% (41%); formal company training 20%; structured tinkering time 25%. NN/g: lack of training is a barrier for 23%. [P] — [stateofaidesign.com/chapters/teams](https://stateofaidesign.com/chapters/teams); [nngroup.com/articles/ai-in-ux-survey-26](https://www.nngroup.com/articles/ai-in-ux-survey-26/)
- Into Design Systems "AI Conference 2026" for designers: 21 speakers, 1,000 live attendees from 50+ countries. [P] — [intodesignsystems.substack.com/p/design-teams-shipping-with-ai](https://intodesignsystems.substack.com/p/design-teams-shipping-with-ai)

### Inferences

- Existing courses teach a tool; they age with the tool. A concept course (surfaces, layers of agent-readability, review, stopping rules, the ladder) with no product names has a clear place beside them.
- The dominant learning channel is peers, and 20% get formal training. Free, short and visual fits the demand.
- The first hurdle for non-coders in every source is the environment (clone, run, branch, PR). Atlassian and Anthropic both name it. A lesson on "the repository for designers" earns its place.

### Gaps

- No full syllabus read; the "misses" claim needs a check of two or three course pages by hand.
- No roadmap site for designers and agents found (nothing like the developer roadmap sites).
- No completion or outcome data for any course.

## 8. Where sources disagree, and what is hype

### Takeaway

The disagreements are about degree and about who was asked. The partner-backed survey paints confident, code-shipping designers; the independent NN/g survey finds faster tasks, mixed feelings and no clear gain in quality or happiness. Several popular claims have no evidence behind them.

### Cited Findings

Disagreements:

- Sentiment. AI in Design 2026: 53% report a positively transformed relationship with their work, 18% decreased satisfaction. NN/g: mean feeling 3.57 of 5 (just above neutral); of comments 41% purely negative, 20% purely positive; researchers more negative than designers (51% against 33% purely negative). [P] — [stateofaidesign.com/chapters/craft](https://stateofaidesign.com/chapters/craft); [nngroup.com/articles/ai-in-ux-survey-26](https://www.nngroup.com/articles/ai-in-ux-survey-26/)
- Adoption level. 91% weekly AI use (Designer Fund) against 72% generative AI use in a Figma report as cited by a secondary source; different samples and questions. [S] — [designerfund.com/blog/ai-in-design-2026](https://designerfund.com/blog/ai-in-design-2026); [medium.com/design-bootcamp (reports summary)](https://medium.com/design-bootcamp/reports-reveal-the-surprising-reality-of-design-in-2026-abcfd8b5c459)
- Sample bias. A critique notes only 12% of the Designer Fund sample sit in an agency and brand design is a small minority; the report itself says to read it as a direction. [S] — [houseofgai.com/blog/ai-in-design-2026-report-graphic-designers](https://www.houseofgai.com/blog/ai-in-design-2026-report-graphic-designers)
- Design systems. 82% of design-system teams use AI (zeroheight landing page) against 56% and "only 15% feel it lives up to the hype" (zeroheight webinar page). [S][V] — [zeroheight.com/resources/state-of-ai-in-design-systems](https://zeroheight.com/resources/state-of-ai-in-design-systems/); [webinar page](https://webinars.zeroheight.com/register/zeroheight-design-systems-report-2026-ai-and-design-systems-the-promise-and-the-reality)
- Accessibility severity. 29.0% of tested criteria met and 39% "major redesign" (one ACM paper) against low severity that rarely creates real barriers (another ACM paper) against moderate severity M=0.47 on a 0 to 4 scale (Guriţă and Vatavu). — [10.1145/3800424.3800430](https://dl.acm.org/doi/10.1145/3800424.3800430) [S]; [10.1145/3715336.3735691](https://dl.acm.org/doi/10.1145/3715336.3735691) [S]; [mintviz.usv.ro/publications/2025.WWW.pdf](https://mintviz.usv.ro/publications/2025.WWW.pdf) [P]
- "Ask for accessibility in the prompt". Common advice; two studies found it did not help or made results worse. — [mintviz.usv.ro/publications/2025.WWW.pdf](https://mintviz.usv.ro/publications/2025.WWW.pdf) [P]; [Springer](https://link.springer.com/article/10.1007/s10209-026-01373-0) [S]
- Should every designer ship code? DoorDash sets it as an expectation with a monthly PR goal; Stripe says "No top down mandate"; Maze dropped a rigid AI policy for organic experimentation; Atlassian limits it to small UI changes; Linear's CEO says "Code is a medium of commitment" and warns against collapsing the search too early. In NN/g's data, mandated or pressured adoption is a top reason for negative comments (24 of 149). [P] — [chapters/teams](https://stateofaidesign.com/chapters/teams); [atlassian.com](https://www.atlassian.com/blog/ai-at-work/designers-workflow-for-shipping-code); [cases/linear](https://stateofaidesign.com/cases/linear); [nngroup.com](https://www.nngroup.com/articles/ai-in-ux-survey-26/)
- Is the design file dying? Sierra uses Figma only for concepts and rough wireframes; Shopify designers call their Figma prototype "very static and very not real"; UX Tools still finds Figma the most-used design tool, and Figma's MCP now lets agents write to the canvas. — [cases/sierra](https://stateofaidesign.com/cases/sierra) [P]; [cases/shopify](https://stateofaidesign.com/cases/shopify) [P]; [uxtools.co](https://www.uxtools.co/survey/2026/state-of-prototyping) [S]; [developers.figma.com](https://developers.figma.com/docs/figma-mcp-server/) [P]
- Synthetic users. Vendors sell them as a replacement for research; NN/g finds measurable distortion; 11% of practitioners use them. — [nngroup.com/articles/synthetic-users-vs-human-respondents](https://www.nngroup.com/articles/synthetic-users-vs-human-respondents/) [S]; [nngroup.com/articles/ai-in-ux-survey-26](https://www.nngroup.com/articles/ai-in-ux-survey-26/) [P]

Claims with no evidence behind them (in what I found):

- Speed claims in case studies ("weeks to days", "two or three researchers a couple of months" to "about a week", "all before lunch") are estimates by the people involved. — [cases/anthropic](https://stateofaidesign.com/cases/anthropic); [cases/sierra](https://stateofaidesign.com/cases/sierra)
- "A skill fixes the AI look": shown with screenshots; the vendor itself states the model drifts to the next common default. — [claude.com/blog/improving-frontend-design-through-skills](https://claude.com/blog/improving-frontend-design-through-skills)
- "A structured design system makes agents accurate": vendor documentation and one two-run experiment. — [developers.figma.com](https://developers.figma.com/docs/figma-mcp-server/structure-figma-file/); [sysgears.com](https://sysgears.com/articles/close-enough-isnt-good-enough-making-ai-agents-build-ui-that-matches-the-design/)
- "Auto-merge of low-risk designer changes": one sentence in a survey report, no named company. — [stateofaidesign.com/chapters/craft](https://stateofaidesign.com/chapters/craft)
- "Half of designers ship code to production": self-reported in an AI-forward sample; "production" is not defined; falls to 33% at public companies. — [stateofaidesign.com/chapters/craft](https://stateofaidesign.com/chapters/craft)

### Inferences

- The honest summary for learners: agents make the making faster; they do not make the judging faster, and the judging is where the work now sits. Both surveys support this from opposite moods.
- Company stage decides a lot (68% against 33% shipping code; startups 85% agentic use against government 42%). A path should not present startup practice as the norm.
- Every number in this file is a `fast` fact in the course's sense: surveys from March to September 2026 in a field that moved 37 points in a year.

### Gaps

- No independent replication of any case-study number.
- No data on quality outcomes (defects, accessibility conformance, user outcomes) of designer-shipped code against engineer-shipped code.
- Hands-on agent-in-design-file workflows (agents editing Figma, Penpot or other files) have vendor documentation but no practitioner evaluation that I found.
