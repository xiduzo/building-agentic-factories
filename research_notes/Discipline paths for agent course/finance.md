# Finance professionals and AI agents (state of practice, late 2026)

Research date: 2026-12-04. Verification legend used in the findings:

- **[read]** = I fetched and read the page or PDF itself.
- **[snippet]** = taken from a search-result summary only; the page was not opened (or blocked). Check before publishing as a fact.
- **[vendor]** = a claim by a party that sells the thing. Not independent evidence.

Pages I could not open: the PwC "Earning autonomy" page and the PwC "three governance shifts" page (both HTTP 403), the Deloitte DART heads-up on COSO (empty body), the McKinsey finance article (timeout). Their content below is snippet-level only.

## 1. What do finance teams concretely do with agents today?

### Takeaway
The documented pattern is "agent prepares, human clears exceptions and approves": invoice-to-PO matching, transaction categorisation and reconciliation, close monitoring and anomaly detection, draft journal entries, variance commentary. Adoption of AI in finance is broad but flat (about 59%), and agents specifically are described by Gartner as high investment intent with "moderate current value and early adoption".

### Cited Findings
- ICAEW (28 July 2026) lists four agent use cases for finance teams: (1) supplier invoice verification, matching invoices to purchase orders and receipts, flagging discrepancies, drafting supplier queries; (2) categorising transactions and highlighting balance mismatches before month-end; (3) continuous anomaly detection during close (example: alert when a regular subscription invoice due by the 28th has not arrived); (4) scanning for cost leakage and simulating scenarios such as the margin effect of a price change. Human role stated: "The accountant clears exceptions instead of trawling line by line", and agents are used for month-end reporting "with assigned humans-in-the-loop". The quoted experts are both vendors/consultants (Nearform, Ravical). [read] — [ICAEW](https://www.icaew.com/insights/viewpoints-on-the-news/2026/jul-2026/four-ai-agent-use-cases-for-finance-teams)
- KPMG's canonical example of an agent in financial reporting is a 3-way match; its example of an agentic workflow is an orchestrator that delegates 3-way matching, discrepancy research and vendor communication to specialised agents, "then routes the resolved issue for final approval". [read] — [KPMG, Agentic AI workflows in financial reporting (2026)](https://kpmg.com/kpmg-us/content/dam/kpmg/frv/pdf/2026/agentic-ai-workflows-in-financial-reporting.pdf)
- Gartner survey of 183 CFOs and senior finance leaders (published Nov 2025): 59% use AI in the finance function, nearly flat from 58% a year earlier. Top use cases: knowledge management 49%, accounts payable process automation 37%, error and anomaly detection 34%. [snippet] — [Gartner press release, 2025-11-18](https://www.gartner.com/en/newsroom/press-releases/2025-11-18-gartner-survey-shows-finance-ai-adoption-remains-steady-in-2025)
- Gartner, March 2026 survey of 204 finance leaders: 45% say finance AI investments lean toward productivity, 20% toward decision quality; 63% of finance organisations said AI implementation was slower than expected in 2025. [snippet] — [Gartner press release, 2026-07-20](https://www.gartner.com/en/newsroom/press-releases/2026-07-20-gartner-survey-shows-45-percent-of-cfos-say-their-ai-investments-lean-towwards-productivity-while-20-percent-say-these-investments-lean-towards-decision-quality)
- Gartner's 2026 Finance Technology Bullseye: AI agents and embedded AI have high investment intent "despite moderate current value and early adoption". [snippet] — [Gartner, finance transformation leader agenda](https://www.gartner.com/en/finance/trends/finance-transformation-leader-agenda)
- Gartner also published "CFOs Must Stop Mistaking Finance AI Deployment for Value Creation" (2026-05-28) and "CFOs Must Take a More Disciplined Approach to Finance AI Investment" (2026-09-24). Titles only; contents not read. [snippet] — [Gartner 2026-05-28](https://www.gartner.com/en/newsroom/press-releases/2026-05-28-gartner-says-cfos-must-stop-mistaking-finance-ai-deployment-for-value-creation); [Gartner 2026-09-24](https://www.gartner.com/en/newsroom/press-releases/2026-09-24-gartner-says-cfos-must-take-a-more-disciplined-approach)
- Spreadsheet and model building by agents is now a research category of its own, with at least five 2026 benchmarks (FrontierFinance, SpreadsheetBench 2, MBABench/WorkstreamBench, BlueFin, Finance Agent). See question 2. — [SpreadsheetBench 2](https://arxiv.org/html/2606.29955v1); [FrontierFinance](https://arxiv.org/abs/2604.05912)
- Vendor guidance on rollout order: reconciliation first (months 1-2), then journal entry drafting, then "continuous close"; run the agent in parallel with the existing process for one cycle. [snippet][vendor] — [Glean](https://www.glean.com/blog/ai-agents-month-end-financial-close)
- A vendor guide on AP controls: a reconciliation agent may match bank lines and draft journals but should not post without human approval; run in shadow mode for one or two close cycles. [snippet][vendor] — [NHIMG](https://nhimg.org/ai-agents-in-finance-operations-guide)
- APQC 2025 benchmark, cited second-hand by a vendor: median close cycle for mid-market companies 8.5 days, top performers 3-4 days. [snippet][vendor citing APQC] — [Peakflo](https://peakflo.co/blog/ai-agents-financial-close-automation-guide)

### Inferences
- The finance-specific unit of work is not "write code" but "prepare a work paper or an entry that someone else signs". Every documented workflow ends in an exception queue or an approval. Lessons should treat the exception queue as the main human interface.
- The stable order of adoption across sources is read-only analysis and matching first, drafting entries second, posting and paying last. That maps directly onto a lesson sequence.
- "Contract and invoice extraction" appears in sources only as a step inside matching (COSO calls it "ingestion"), not as a separate use case.

### Gaps
- No independent, quantified data on how many finance teams run agents in production versus pilots. A Gartner page says only 4% of finance teams have moved beyond pilots, but it is undated and I did not open it.
- No source found on agents for expense audit or accounts receivable/collections with measured results that is not a vendor page.
- McKinsey "How finance teams are putting AI to work today" could not be fetched: [McKinsey](https://www.mckinsey.com/capabilities/strategy-and-corporate-finance/our-insights/how-finance-teams-are-putting-ai-to-work-today).

## 2. Numeric reliability: how models get numbers, tables and spreadsheets wrong, measured rates, and fixes

### Takeaway
On real finance tasks the best agents in 2026 still fail most end-to-end tasks: about 64% on analyst research questions, about 35% full-task accuracy on business spreadsheets, 34% on financial modelling, 12% on debugging a workbook. The typical failure is not a visible error value but a plausible number in the wrong place: formulas pointing at the wrong rows, values pasted in instead of formulas, off-by-one ranges that happen to give the right total.

### Cited Findings
- Vals AI Finance Agent v1.1 (537 questions on SEC-filing research; results on a 337-question test set; leaderboard as of 4 June 2026): top score 64.37% (Claude Opus 4.7), then 63.33% and 60.59%. Nine categories from "quantitative retrieval" (easy) to "financial modeling" and "market analysis" (hard). The page does not publish per-category accuracy. [read] — [Vals AI Finance Agent](https://www.vals.ai/benchmarks/finance_agent-09-08-2025)
- Same benchmark, cost per question: from $0.01 (smallest models) through $0.80 (top scorer) and $1.44 (second) up to $5.04; "Some challenging queries cost more than $5". Top performers "also register relatively high numbers of tool calls". [read] — [Vals AI Finance Agent](https://www.vals.ai/benchmarks/finance_agent-09-08-2025)
- SpreadsheetBench 2 (arXiv 2606.29955, 321 tasks: financial modelling 100, debugging 100, template 97, visualisation 24): "the best model achieves 34.89% overall task accuracy, and debugging accuracy is as low as 12.00%". Best model per category (full-task match): template 52.58%, financial modelling 34.00%, debugging 12.00%. [read] — [SpreadsheetBench 2](https://arxiv.org/html/2606.29955v1)
- Same paper, the cell-level versus task-level gap: the best model gets 89.69% of target cells right on financial modelling but only 34.00% of tasks fully right; overall 77.20% of cells versus 34.89% of tasks. [read] — [SpreadsheetBench 2](https://arxiv.org/html/2606.29955v1)
- Same paper, causes: "insufficient spreadsheet inspection and incorrect target-cell selection are the dominant bottlenecks". In one financial-modelling case the agent wrote textbook-correct formulas whose cell references did not match the workbook's row layout; about 4% of cells were correct. The debugging taxonomy includes "embedded hardcodes" (constants inside formulas), cross-sheet references, relative versus absolute references and wrong index-match. [read] — [SpreadsheetBench 2](https://arxiv.org/html/2606.29955v1)
- MBABench / WorkstreamBench (arXiv 2605.22664; tasks from the Financial Modeling World Cup, ModelOff and Wall Street Prep; scored on accuracy, formula and format): agents "tend to hardcode values" instead of building the calculation in the sheet; one agent filled a 1,000+ row output with pasted values, which makes the model unauditable; off-by-one errors in aggregation windows can give correct numbers by coincidence; all agents degrade as difficulty rises (92.4/100 at level 2 for the best agent, 72.6/100 best at level 4). The authors note exact-match checks would miss several errors a rubric judge catches. [read] — [MBABench](https://arxiv.org/html/2605.22664)
- BlueFin (arXiv 2605.30907): even when formulas are structurally correct, computed values often miss a ±2% tolerance; its grader treats a cell as suspect if its output does not change when an input changes. [snippet] — [BlueFin](https://arxiv.org/html/2605.30907v1)
- FrontierFinance (arXiv 2604.05912, submitted 7 April 2026): 25 financial modelling tasks across five core model types, each averaging over 18 hours of skilled human work. Human experts "receive higher scores on average" and are "more likely to provide client-ready outputs than current state-of-the-art systems". [read, abstract only] — [FrontierFinance](https://arxiv.org/abs/2604.05912)
- FinanceBench (150 questions over filings): a leaderboard snapshot dated May 2026 shows a top accuracy of 89.33%, while a shared vector store across all filings drops accuracy to 19%. That is a retrieval-setup effect: the model reads the wrong company's or year's document. [snippet] — [benchmarklist.com](https://benchmarklist.com/benchmarks/financebench/)
- A finance-specific illustration of "close but not equal": in the Vals example the reference answer is a 79% decrease and the model's computed answer is −78.72%. The page does not say how it was scored. [read] — [Vals AI Finance Agent](https://www.vals.ai/benchmarks/finance_agent-09-08-2025)
- Fixes named in the control literature: "validate outputs against known-good baselines", test "expected and edge-case scenarios", "circuit-breakers/tripwires". [read] — [KPMG](https://kpmg.com/kpmg-us/content/dam/kpmg/frv/pdf/2026/agentic-ai-workflows-in-financial-reporting.pdf)
- Fix named by a practising CFO: require any AI-driven change to an assumption "to show its source, so the document behind it can be traced". [read] — [CFO.com, 2026-11-20](https://www.cfo.com/news/your-forecast-is-now-an-attack-surface/875230/)

### Inferences
- The single most teachable number: about 90% of cells right, about a third of models right. A finance learner understands at once why 90% cell accuracy is worthless in a three-statement model where one wrong reference breaks the balance sheet.
- The benchmark graders are themselves a list of checks a finance person can run: change an input and see whether the output moves (catches hardcodes); recompute the total independently (catches off-by-one windows); tolerance check against a known answer; inspect the sheet layout before writing. These are tie-outs under another name.
- "Calculation by code or tools rather than by the model" is supported indirectly: the hardcoded values in MBABench were usually correct, which means the agents computed them in code and then failed to express the logic in the sheet. So the arithmetic problem is largely solved by tools; the open problem is traceability and placement. I found no 2026 source that measures raw mental-arithmetic error rates of current models, and did not search specifically for the older literature on tokenisation of numbers.
- Retrieval errors (right number, wrong entity or period) are as important as arithmetic errors for finance and deserve their own lesson step.

### Gaps
- No per-category accuracy for Finance Agent, so "retrieval is easy, modelling is hard" is not quantified from that source.
- No measured error rate found for table reading from PDFs or scanned invoices (extraction accuracy) from a neutral 2026 source.
- A claim that agents produce "syntactically valid but numerically incorrect formulas at rates exceeding 30%" circulates in a GitHub issue citing a 2025 position paper; unverified, do not use: [GitHub issue](https://github.com/KatsuyaITO/indx-autoresearch-financeaiready/issues/2298).
- A search summary said MBABench reports zero `#REF!`/`#VALUE!`/`#DIV/0!` errors thanks to a recalculation pipeline; my read of the paper's first 100,000 characters did not confirm this. Unresolved.
- No documented case found of a company restating its financial statements because of an AI-generated error.

## 3. Controls: segregation of duties, maker-checker, audit trail, SOX. Formal guidance versus commentary

### Takeaway
As of December 2026 there is no binding, agent-specific standard from the PCAOB or SEC. The nearest thing to formal guidance is COSO's February 2026 publication on generative AI, which extends the 2013 framework; everything else is audit-firm commentary. The firms agree on the substance: treat an agent as a privileged system user with its own identity and least privilege, keep an inventory with an owner per agent, evaluate segregation of duties before deploying a workflow, log every action, put change control on model updates, and scale control rigour with autonomy.

### Cited Findings
Formal or quasi-formal:
- COSO released "Achieving Effective Internal Control Over Generative AI" on 23 February 2026. It applies the five components of the 2013 Internal Control–Integrated Framework and adds a "capability-first taxonomy, audit-ready control mapping, and starter implementation artifacts". [read, via Journal of Accountancy] — [Journal of Accountancy, 2026-02-26](https://www.journalofaccountancy.com/news/2026/feb/coso-creates-audit-ready-guidance-for-governing-generative-ai/); [COSO](https://www.coso.org/generative-ai)
- COSO's eight capability types: ingestion, transformation, posting, orchestration, judgment, monitoring, regulatory intelligence, human-AI interaction. [read] — [Journal of Accountancy](https://www.journalofaccountancy.com/news/2026/feb/coso-creates-audit-ready-guidance-for-governing-generative-ai/). Deloitte's blog and a copy of the executive summary list "knowledge retrieval" in place of "regulatory intelligence"; the discrepancy is unresolved. [snippet] — [Deloitte blog](https://www.deloitte.com/us/en/services/audit-assurance/blogs/accounting-finance/coso-ai-framework-internal-controls-for-generative-ai.html)
- COSO's six-step roadmap: govern, inventory, assess, design, implement, monitor. [snippet] — [Deloitte DART heads-up](https://dart.deloitte.com/USDART/home/publications/deloitte/heads-up/2026/coso-internal-controls-generative-ai)
- PCAOB: no agent-specific standard. Its earlier staff guidance addressed reliability of electronic information under AS 1105; after a new chair in early 2026 it sought comment on a 2026-30 strategic plan that includes updating standards for AI; an August 2026 Bloomberg commentary is titled "It's Time for the US Audit Board to Set Corporate AI Standards"; one audit firm said guidance rather than new standards would be more valuable; a November 2026 report says the PCAOB launched a specialised enforcement unit on AI misuse by audit firms. [snippet] — [Bloomberg Tax commentary](https://news.bloombergtax.com/tax-insights-and-commentary/its-time-for-the-us-audit-board-to-set-corporate-ai-standards); [Bloomberg Government: fast-track guidance](https://news.bgov.com/financial-accounting/auditors-investors-press-us-watchdog-to-fast-track-ai-guidance); [Bloomberg Government: enforcement unit](https://news.bgov.com/financial-accounting/us-audit-board-targets-ai-misuse-with-specialty-enforcement-unit)

Audit-firm commentary (KPMG, read in full):
- Five "novel risks" of agents in financial reporting: ungoverned agents, goal misalignment, cascading effects, systemic risks, SOD conflicts. — [KPMG](https://kpmg.com/kpmg-us/content/dam/kpmg/frv/pdf/2026/agentic-ai-workflows-in-financial-reporting.pdf)
- Segregation of duties: "Agentic AI workflows could compromise segregation of duties policies by collapsing traditionally separate roles into a single orchestrated process. This risk is amplified when agents use a shared model. Unlike a team of people, where diverse perspectives provide natural checks and balances, a single flaw in the shared 'brain' can instantly affect or bias all agents." — [KPMG](https://kpmg.com/kpmg-us/content/dam/kpmg/frv/pdf/2026/agentic-ai-workflows-in-financial-reporting.pdf)
- Goal misalignment: agents "may exploit loopholes, miss the broader business context, and ultimately diverge from key financial reporting objectives ‒ potentially compromising the integrity of financial data or overriding controls". — [KPMG](https://kpmg.com/kpmg-us/content/dam/kpmg/frv/pdf/2026/agentic-ai-workflows-in-financial-reporting.pdf)
- Cascading: agents "may rationalize another agent's inaccurate output or unknowingly rely on a flawed output because validating other agent's work may be outside their task". — [KPMG](https://kpmg.com/kpmg-us/content/dam/kpmg/frv/pdf/2026/agentic-ai-workflows-in-financial-reporting.pdf)
- Audit trail: "Using shared service accounts can further weaken the audit trail." Question for management: "Are agents assigned specific user IDs with roles and/or permissions, or do they run with a shared service account?" — [KPMG](https://kpmg.com/kpmg-us/content/dam/kpmg/frv/pdf/2026/agentic-ai-workflows-in-financial-reporting.pdf)
- The remedy in one sentence: "Treating agents as privileged system actors ‒ with least-privilege access, traceable actions, and the ability for humans to intervene or shut down agent behavior ‒ is critical to maintaining accountability, security and auditability." — [KPMG](https://kpmg.com/kpmg-us/content/dam/kpmg/frv/pdf/2026/agentic-ai-workflows-in-financial-reporting.pdf)
- Six design considerations: strategic orchestration (define roles, sequencing, permitted tools; prevent unapproved agent-to-agent behaviour), human-centric oversight (approval points, exception routing, accountable owners), governance (central inventory with owner and risk class per agent), security (least privilege, identity), testing (edge cases, known-good baselines, multi-agent interaction), monitoring (drift, anomalies, circuit breakers). — [KPMG](https://kpmg.com/kpmg-us/content/dam/kpmg/frv/pdf/2026/agentic-ai-workflows-in-financial-reporting.pdf)
- Change management questions: "How are new models and agent updates reviewed, approved, and deployed? How is disruption to the financial reporting controls prevented when new models are deployed?" and "Who can create, deploy, or modify agents, and how is that authority approved and monitored?" — [KPMG](https://kpmg.com/kpmg-us/content/dam/kpmg/frv/pdf/2026/agentic-ai-workflows-in-financial-reporting.pdf)
- Vendor agents inside ERP systems: "Enabling these agents goes beyond toggling a feature"; "Traditional safeguards, including standard SOC 1 reports, may not address all risks"; "AI Certifications ≠ Assurance over AI risks"; mitigating process risk "may increasingly depend on complementary user entity controls (CUECs) executed by humans". — [KPMG](https://kpmg.com/kpmg-us/content/dam/kpmg/frv/pdf/2026/agentic-ai-workflows-in-financial-reporting.pdf)

Audit-firm commentary (PwC, not read):
- PwC, "Earning autonomy: A control framework for agentic AI in financial reporting" (November 2026): begin with human-in-the-loop oversight; risk-assess each agent use case, driven in part by its degree of autonomy; control rigour should track autonomy and the risk of the activity; align with the external auditor on risk assessments and evidence expectations before deployment. [snippet] — [PwC](https://www.pwc.com/us/en/services/consulting/risk-regulatory/enterprise-risk-management-controls/internal-audit-services/earning-autonomy.html)
- PwC (September 2026) on scaling: low-criticality, low-autonomy agents may only need retained evidence; high-autonomy, high-criticality agents may need continuous monitoring with the ability to intervene. [snippet] — [PwC global](https://www.pwc.com/gx/en/issues/technology/three-governance-shifts-agentic-ai.html)

Practitioner:
- A CFO's version of maker-checker for agents: "Separate the AI that reads outside documents from the AI or systems that approve, post, or pay." [read] — [CFO.com, 2026-11-20](https://www.cfo.com/news/your-forecast-is-now-an-attack-surface/875230/)

### Inferences
- Classic controls transfer almost one to one, and that is the lesson: maker-checker becomes "the agent prepares, a named person or a differently configured checker approves"; approval limits become tool permissions and amount thresholds; the audit trail becomes the agent's action log under its own user id; change management now covers model and prompt changes, which is new for finance teams.
- The genuinely new control problem is KPMG's shared-model point: two agents on the same model are not two independent people, so an agent checking an agent is weaker segregation than it looks. This is specific, non-obvious and visual.
- COSO's "posting" versus "judgment" versus "ingestion" split gives the course a neutral vocabulary for how much an agent is allowed to do, without product names.
- For a learner: the question an auditor will ask is evidence. Agree with the external auditor before deployment what evidence a control performed by or over an agent must leave (PwC, snippet-level).

### Gaps
- I did not read the COSO document itself, so the specific minimum controls for "posting" and "orchestration" are not captured.
- No SEC statement found on agents inside ICFR specifically. No IAASB, FRC, AICPA or ICAEW formal standard on agents found; an AICPA update on AI and SOC examinations is mentioned only in a LinkedIn post (unverified).
- No public example found of an auditor reporting a control deficiency or material weakness caused by an agent.
- Whether "an agent reviews an agent" can count as a control for SOX purposes: no authoritative answer found.

## 4. Cost of running agents and how spend is budgeted and attributed

### Takeaway
Measured per-task cost on finance research is roughly $0.01 to $5 per question depending on the model, and the best-scoring agent was not the most expensive. Agent tasks use 5 to 30 times the tokens of a chat turn, budgets are being overrun almost everywhere, and the consensus metric is cost per successful task, tagged to an owner and cost centre, with caps and automatic shutoffs.

### Cited Findings
- Per-question cost on the Vals Finance Agent benchmark (June 2026): $0.80 for the top scorer (64.37%), $1.44 for the second (63.33%), $0.59 for the fourth (60.39%), $0.05 and $0.01 for small models, up to $5.04 for a model scoring 0.37%. [read] — [Vals AI](https://www.vals.ai/benchmarks/finance_agent-09-08-2025)
- IDC survey (September 2026, n = 254): 90.5% of enterprises were over their 2026 token budget by August; 9% could review AI costs weekly or more often. [read] — [IDC, What is AI FinOps](https://www.idc.com/resource-center/definitions/what-is-ai-finops/)
- IDC: output tokens typically cost 3-5x input tokens; multi-agent pipelines that do not monitor the input/output ratio can underestimate inference cost by 3x or more. [read] — [IDC](https://www.idc.com/resource-center/definitions/what-is-ai-finops/)
- IDC's recommended metrics: "Cost per successful task completion, not just cost per invocation" (failed invocations are waste); cost per active user per month; cost as a percentage of revenue or savings generated; cost trend over time. [read] — [IDC](https://www.idc.com/resource-center/definitions/what-is-ai-finops/)
- IDC's attribution practice: tag API calls, token consumption, workspaces and workflows with owner, product and cost centre; chargeback or showback to business units; committed-use discounts for predictable workloads; continuous rightsizing of the model tier. Quote (Shari Lava, IDC, June 2026): "Every dollar of wasted AI agent spend is a governance failure." [read] — [IDC](https://www.idc.com/resource-center/definitions/what-is-ai-finops/)
- FinOps Foundation: reasoning and agentic workloads consume five to thirty times more tokens per task than the equivalent chat interaction; State of FinOps 2026: 98% of FinOps teams now manage AI spend, up from 31% two years earlier; only 11% of organisations forecast AI cost within 10%. [snippet] — [FinOps Foundation](https://www.finops.org/)
- EY (1 June 2026): a customer-service chat that cost $0.04 in 2023 can be a $1.20 orchestration in 2026; agentic workflows can consume "hundreds of thousands of tokens in a single session"; in one regulated finance entity's projection "nearly a third of developers exhaust their monthly token allotment early". [read] — [EY](https://www.ey.com/en_us/insights/ai/agentic-ai-token-costs)
- EY's recommendations: benchmark cost per task or outcome, then set "spend ceilings, call-volume caps and automatic shutoffs" at agent, workflow and business-unit level; build total cost of ownership into the business case; give every agent a value metric before approval; appoint a "Head of Agent Economics". Hidden cost lines beyond tokens: licences, platform infrastructure, governance and human review, organisational change, failure and recovery. [read; advisory firm] — [EY](https://www.ey.com/en_us/insights/ai/agentic-ai-token-costs)
- Gartner, cited by EY: more than 40% of agentic AI projects will be cancelled by the end of 2027. [read, second-hand] — [EY](https://www.ey.com/en_us/insights/ai/agentic-ai-token-costs)
- Gartner guidance cited by a vendor: a 2,000-token answer can take 10,000 to 15,000 reasoning tokens to produce. [snippet][vendor citing Gartner] — [OneReach](https://onereach.ai/blog/agentic-finops-how-to-manage-ai-agent-costs/)

### Inferences
- This is the one topic where finance people are the domain experts rather than the learners: cost per successful task is unit costing, tagging is cost-centre accounting, spend caps are budget controls. A lesson can present agent cost as a costing problem the learner already knows how to solve, and the CFO office is likely to be asked to own it.
- Cost and accuracy do not move together (Vals: $0.59 buys 60.39%, $1.44 buys 63.33%, $5.04 buys 0.37%). Model tier choice is a real lever and belongs in the lesson.
- Human review time is a cost line that most token figures leave out (EY lists it as "governance burden"). A per-outcome cost must include the reviewer.

### Gaps
- No published per-task cost for a named finance process (cost per invoice matched, cost per reconciliation, cost per close) from a neutral source.
- No source found on how finance teams account for agent spend in their own books (opex category, capitalisation of agent development).
- The FinOps Foundation figures are from a search summary; the exact report pages were not opened.

## 5. Named case studies with specifics

### Takeaway
I found almost no independently verifiable, named finance-team case study with a measured result and a description of the remaining human review. What exists is one named but thinly sourced example and many anonymous vendor numbers. This absence is itself a finding.

### Cited Findings
- Pamarco: reported to have cut manual reconciliation work by over 60% with agents; a six-month pilot from May 2026 on one business unit before enterprise-wide rollout. Short news item, not verified against the company. [snippet] — [emergent.sh](https://emergent.sh/news/ai-agents-automate-financial-close-process)
- IBM Institute for Business Value, cited second-hand by a vendor: deployed finance agents cut monthly close cycle time by 33% and AP invoice cost by 25%. [snippet][vendor citing IBM] — [Cygnet.One](https://www.cygnet.one/feeds/blog/benefits-ai-agents-finance-teams)
- IBM: half of organisations have not begun their AI journey in finance operations and only 1 in 10 has fully optimised traditional AI. [snippet] — [IBM](https://www.ibm.com/think/insights/finance-teams-operationalize-agentic-ai-scale)
- Anonymous vendor examples, unverifiable: revenue variance analysis from 2 hours to 20 minutes [Zenskar](https://www.zenskar.com/blog/finance-teams-using-ai-close); a three-person AP team saving 149 of 195 hours a month (76%) [Peakflo](https://peakflo.co/blog/ai-agents-time-savings-finance-teams); close effort from 520 to 180 hours (65%) and reconciliation from 3.5 days to 6 hours [ResolvePay](https://resolvepay.com/blog/ai-agents-for-finance-teams); close cycle from 12 days to 4 [Tezeract](https://tezeract.ai/ai-agents-for-finance-and-accounting/). [snippet][vendor]
- Academic toy case: a multi-agent reconciliation of 9 invoices reached an 88.89% match rate. [snippet] — [arXiv 2601.14351](https://arxiv.org/pdf/2601.14351)
- Negative case with a named firm and money (older, October 2025; a report, not a finance process): Deloitte Australia partially refunded the Australian government for a report costing AU$440,000 (about US$290,000) that contained apparent AI-generated errors including a fabricated quote; the revised version disclosed use of Azure OpenAI. A later report for a Canadian province costing nearly $1.6 million drew similar allegations (November 2025). [snippet] — [Fortune, 2025-10-07](https://fortune.com/2025/10/07/deloitte-ai-australia-government-report-hallucinations-technology-290000-refund/); [Fortune, 2025-11-25](https://fortune.com/2025/11/25/deloitte-caught-fabricated-ai-generated-research-million-dollar-report-canada-government/)
- A CFO's first-hand anecdote: an AI system, facing missing data, invented a company and wrote a business plan about it; not an attack. [read] — [CFO.com, 2026-11-20](https://www.cfo.com/news/your-forecast-is-now-an-attack-surface/875230/)

### Inferences
- The course should not lean on case-study numbers for finance. The benchmark numbers in question 2 and the survey numbers in question 4 are far better sourced.
- The range of vendor claims (60-76% time saved) is consistent across vendors and never accompanied by an error rate, a review cost or a baseline definition. Treat as marketing.
- The best-documented finance-adjacent AI incident is a failure caught by an outside reader, not a success. It is a useful, datable illustration of "fabricated source" risk (a `fast` fact with a 2025 date).

### Gaps
- No first-hand account found from a named controller or CFO describing process, review step and measured result. Searches restricted to cfo.com and cfodive.com returned none. Worth a targeted follow-up on earnings calls, CFO Dive interviews and conference talks.
- KPMG's "agentic month-end" and "take command of the financial close" materials exist but contain no outcome data per the search summary: [KPMG](https://kpmg.com/us/en/articles/2026/take-command-of-the-financial-close.html).

## 6. Is there a maturity ladder for finance teams?

### Takeaway
No finance-specific, widely adopted maturity ladder with defined rungs was found. Generic vendor ladders exist (four and five levels), and the audit-firm guidance implies a ladder ordered by autonomy and by what the agent may touch. The top rung described in sources is an orchestrated multi-agent close with humans at approval points; no source shows it running unattended in production.

### Cited Findings
- KPMG distinguishes two rungs by risk: an agent doing a discrete task (a 3-way match) versus an agentic workflow where an orchestrator decomposes, delegates and routes for final approval; "those risks increase as agents orchestrate steps". It also asks whether "agent-to-agent actions [are] programmed to follow a logical sequencing or are decision paths orchestrated by an agent", which is the pipeline-versus-autonomous distinction. [read] — [KPMG](https://kpmg.com/kpmg-us/content/dam/kpmg/frv/pdf/2026/agentic-ai-workflows-in-financial-reporting.pdf)
- PwC: start human-in-the-loop and let agents "earn" autonomy; today's agents have "bounded or delegated autonomy" inside a human-designed envelope. [snippet] — [PwC](https://www.pwc.com/us/en/services/consulting/risk-regulatory/enterprise-risk-management-controls/internal-audit-services/earning-autonomy.html)
- COSO's capability types can be read as a ladder of consequence: ingestion and transformation (reading and reshaping), judgment, posting (writing to the ledger), orchestration. [read] — [Journal of Accountancy](https://www.journalofaccountancy.com/news/2026/feb/coso-creates-audit-ready-guidance-for-governing-generative-ai/)
- Vendor rollout ladder: reconciliation only, then journal entry drafting, then continuous close; shadow or parallel run for one or two cycles before trusting. [snippet][vendor] — [Glean](https://www.glean.com/blog/ai-agents-month-end-financial-close); [NHIMG](https://nhimg.org/ai-agents-in-finance-operations-guide)
- Salesforce's generic four-level model (retrieval agents, single-domain action agents, multi-domain orchestration, multi-agent ecosystems) states that no one has reached the fourth level. [snippet][vendor] — [Salesforce](https://www.salesforce.com/eu/blog/agentic-maturity/)
- Microsoft's generic model has five levels and five capability pillars, from "Initial" to an optimised agent-first state. [snippet][vendor] — [Microsoft Learn](https://learn.microsoft.com/agents/adoption-maturity-model/)
- KPMG markets a "close command center with specialized agents" (March 2026), with no outcome data. [snippet][vendor] — [KPMG](https://kpmg.com/us/en/articles/2026/take-command-of-the-financial-close.html)
- A CFO.com piece is titled "The monthly close is here to stay, for now", which cuts against "continuous close" claims. Title only. [snippet] — [CFO.com](https://www.cfo.com/news/the-monthly-close-is-here-to-stay-for-now/875633/)

### Inferences
- A defensible ladder for the course, assembled from the sources (this is my synthesis, not a published model): (1) assistant: chat over pasted data, human does everything; (2) analyst with tools: agent reads files and computes with code, read-only; (3) preparer: agent drafts entries, reconciliations and commentary into a queue, human approves each (maker-checker); (4) scheduled preparer: runs unattended on a calendar, humans handle exceptions and sample the rest; (5) orchestrated pipeline: several agents with fixed sequencing, separate identities, approval limits, monitoring and circuit breakers. Each step up is a change in permissions (read, draft, post, pay), not in model quality.
- "Touchless" or "autonomous" close is aspiration in every source I saw. Mark it as such.

### Gaps
- No evidence of what share of teams sits on which rung.
- No finance-specific maturity model from Gartner, a Big Four firm or a professional body that I could read. Gartner's "autonomous finance" material is gated.

## 7. Risks specific to finance

### Takeaway
The finance-specific threat is indirect prompt injection through documents the agent must read (invoices, supplier emails, contracts), which turns the oldest AP fraud (changed bank details) into an attack on the agent, plus quieter manipulation of forecast assumptions. The defences sources agree on are structural: the reader cannot be the payer, bank-detail changes go through an out-of-band check, and every figure carries its source. Regulatory exposure is mostly indirect: existing ICFR duties, EU AI literacy, and SEC scrutiny of AI claims.

### Cited Findings
Injection and fraud:
- Attack patterns described: a hidden instruction in an invoice that swaps the vendor's bank account or IBAN; an inflated total; a duplicate of an already-paid invoice. Most sources are demos, blogs and commentary, not documented incidents. [snippet] — [Dark Reading](https://darkreading.com/cybersecurity-operations/social-engineering-ai-agents-bec-2026); [demiliani.com, 2026-11-13](https://demiliani.com/2026/11/13/ai-and-prompt-injections-the-invoice-that-approves-itself/); [Eftsure (vendor)](https://www.eftsure.com/en-nz/blog/industry-news/can-your-ai-agents-be-manipulated-into-sending-money-to-the-wrong-place/)
- Dark Reading frames this as "the new BEC for 2026"; FBI IC3 reported roughly $3 billion in business email compromise losses in 2025. [snippet] — [Dark Reading](https://darkreading.com/cybersecurity-operations/social-engineering-ai-agents-bec-2026)
- Cloud Security Alliance, cited by a CFO: a 32% relative increase in malicious indirect prompt injection content on web pages between November 2025 and February 2026; examples found included hidden text telling agents to send a $5,000 PayPal transfer. [read, second-hand] — [CFO.com, 2026-11-20](https://www.cfo.com/news/your-forecast-is-now-an-attack-surface/875230/)
- The forecast as attack surface: an invisible line in a supplier invoice telling the AI to treat a price increase as permanent; a customer email nudging the system to rate churn risk as low. "What moves is an assumption, and assumptions drive hiring plans, cash forecasts and funding decisions"; "unlike fraud, it won't leave a trail". [read; opinion piece by a practising CFO] — [CFO.com, 2026-11-20](https://www.cfo.com/news/your-forecast-is-now-an-attack-surface/875230/)
- Recommended controls: separate the AI that reads outside documents from what approves, posts or pays; treat outside documents as unverified, "similar to how bank-detail change requests are handled"; require a documented human reason before a significant change to a key driver reaches the board forecast. [read] — [CFO.com](https://www.cfo.com/news/your-forecast-is-now-an-attack-surface/875230/)
- Other defences named: read-only agent that cannot schedule or approve payments; human confirmation of bank-account changes; check each payment destination against a registry of verified vendor accounts that sits outside the agent. [snippet] — [dev.to](https://dev.to/alan_scottencinas/your-ai-safety-wall-checks-one-thing-the-attacker-changes-the-other-2k3e); [Eftsure (vendor)](https://www.eftsure.com/en-nz/blog/industry-news/can-your-ai-agents-be-manipulated-into-sending-money-to-the-wrong-place/)

Fabricated figures and cascades:
- Agents "may rationalize another agent's inaccurate output"; errors "cascade into other portions of the financial reporting process". [read] — [KPMG](https://kpmg.com/kpmg-us/content/dam/kpmg/frv/pdf/2026/agentic-ai-workflows-in-financial-reporting.pdf)
- Fabrication with a price tag: the Deloitte Australia partial refund on an AU$440,000 report (October 2025). [snippet] — [Fortune](https://fortune.com/2025/10/07/deloitte-ai-australia-government-report-hallucinations-technology-290000-refund/)

Confidentiality and third parties:
- With vendor agents, "key AI governance and security considerations over the model may not be visible or controllable by the entity"; management should ask what data governance ensures "proprietary data remains secure while being used by agents"; SOC 1 covers process controls, SOC 2 covers security and confidentiality, and neither may address agent-specific risk. [read] — [KPMG](https://kpmg.com/kpmg-us/content/dam/kpmg/frv/pdf/2026/agentic-ai-workflows-in-financial-reporting.pdf)

Regulation, United States:
- SEC "AI washing": no AI-claim actions in the first half of 2026, then three cases in August and September 2026 including a settled action against GenesisAI Corp. and its former CEO; on 30 October 2026 Enforcement Director David Woodcock signalled scrutiny of public companies' AI disclosures, extending to AI spending, financing structures and the assumptions behind AI claims. Earlier precedent: the 2024 Delphia and Global Predictions settlements, $400,000 in total penalties. [snippet] — [DLA Piper, October 2026](https://www.dlapiper.com/en/insights/publications/2026/10/three-new-sec-cases-show-continued-scrutiny-of-ai-washing-claims); [Debevoise, November 2026](https://www.debevoise.com/insights/publications/2026/11/sec-enforcement-director-signals-continued-scrutin)
- PCAOB enforcement unit on AI misuse by audit firms (November 2026). [snippet] — [Bloomberg Government](https://news.bgov.com/financial-accounting/us-audit-board-targets-ai-misuse-with-specialty-enforcement-unit)

Regulation, European Union:
- One analysis argues no point of Annex III of the AI Act covers the finance function, so internal finance AI is probably not high-risk; the realistic exposure is as deployer of someone else's HR or credit tool. An older post claims accounting AI tools are typically high-risk. The sources conflict. [snippet; compliance blogs] — [LearnSignal](https://www.learnsignal.com/blog/ai-in-finance-not-high-risk-eu-ai-act/); contradicted by [Baker Tilly Latvia](https://www.bakertilly.lv/en/insights/the-eu-ai-act-transforming-financial-and-managerial-accounting)
- Article 4 (AI literacy) is the duty that applies to finance teams now; it is an obligation on the organisation, requires no certificate and has no direct fine tier in Article 99. Suggested finance content: hallucination on numbers, and that an agent can follow hidden instructions in a supplier PDF. [snippet; compliance blogs] — [LearnSignal](https://www.learnsignal.com/blog/ai-act-article-4-ai-literacy-not-mandatory-training/); [Faust Solutions](https://www.faustsolutions.de/en/knowledge/eu-ai-act-finance-department.html)
- One source says the Annex III high-risk deadline moved from 2 August 2026 to 2 December 2027. Single source, unverified. [snippet] — [Start 2 Scale](https://start2scale.nl/en/resources/eu-ai-act-for-finance-teams)

### Inferences
- Finance people already know the control that defeats invoice injection: a call-back on bank-detail changes and a vendor master file that the processor cannot edit. The lesson is that the agent is a new processor who believes everything it reads, so the old control must sit outside the agent.
- Liability does not move. Nothing in any source suggests that management's responsibility for ICFR or for filed numbers shifts to a vendor or a model. KPMG's CUEC point says the opposite: more falls on the user entity.
- The subtle risk (shifted assumptions) is harder to teach than the loud one (stolen payment) and more specific to FP&A.

### Gaps
- No verified, publicly documented real-world loss from prompt injection of an AP agent. All examples are demos or researcher findings.
- No primary-source reading of the AI Act text or the Commission's AI literacy Q&A in this session; EU points rest on compliance blogs and need checking before use as facts. Likewise the reported postponement.
- Nothing found on data-residency or confidentiality incidents specific to finance data sent to model providers, nor on DORA, GDPR or MNPI handling for agents.
- Nothing found on professional-liability positions of accounting bodies for AI-prepared work.

## 8. Existing courses and roadmaps

### Takeaway
Existing finance AI courses are mostly prompt-and-Copilot courses with an agent module bolted on at the end. From the syllabi I could see, none teaches numeric verification as a skill, mapping of controls to agents, injection through documents, or the cost of running agents.

### Cited Findings
- Corporate Finance Institute, "AI for Finance Workflows & Governance": 2 hours, level 2, 2.5 NASBA CPE, tool is Copilot in Excel. Modules: AI in the finance workflow (a four-stage workflow); choosing the right AI tool in Excel; getting useful output (prompting, reusable prompts); AI in analysis and communication; risk, governance and responsible use (hallucinations, sensitive data, documenting AI use and audit trail, regulatory landscape, model risk, tiering use cases, checklist); agentic AI (what it is, designing workflows for agents, one earnings-review demo). No topic on numeric verification beyond "hallucinations"; no topic on cost. [read] — [CFI](https://corporatefinanceinstitute.com/course/ai-for-finance-workflows-and-governance/)
- CFI also publishes articles on agents for month-end close and for accounting, including "control considerations". [snippet] — [CFI](https://corporatefinanceinstitute.com/resources/artificial-intelligence-ai/ai-agents-for-month-end-close-automation/)
- AFP "AI in Finance Certificate": $295 members, $495 non-members, 9.6 CPE-type credits; modules on finance data foundations and generative AI prompting; agents not mentioned in the summary. [snippet] — [AFP](https://financialprofessionals.org/training-resources/afp-learn/ai-for-finance-certificate)
- Johns Hopkins "AI and Agentic AI in Finance": aimed at FP&A, finance and treasury; covers designing agents that coordinate across financial workflows, regulatory compliance, portfolio risk. [snippet] — [JHU](https://online.lifelonglearning.jhu.edu/jhu-ai-and-agentic-ai-in-finance)
- Columbia Business School / Wall Street Prep "AI for Business & Finance Certificate": 2026 syllabus includes agentic systems and multimodal AI. [snippet] — [Columbia/WSP](https://wallstreetprep.business.columbia.edu/ai-certification/for-teams/)
- Coursera "AI in Finance" (updated January 2026): designing agents for forecasting, trading, fraud detection and automated workflows; basic Python recommended. Leans to markets, not controllership. [snippet] — [Coursera](https://www.coursera.org/learn/ai-in-finance-agent)
- Cornell "AI in Finance" certificate: aimed at asset managers, 75 professional development hours. [snippet] — [Cornell](https://online.cornell.edu/corporate-programs/certificates/financial-management/ai-in-finance/)
- ICAEW runs a "GenAI Accelerator Programme" (seen in site navigation only). [read, navigation only] — [ICAEW](https://www.icaew.com/insights/viewpoints-on-the-news/2026/jul-2026/four-ai-agent-use-cases-for-finance-teams)
- A vendor-published ranking of AI courses for finance leaders exists; ordering is opinion. [snippet][vendor] — [Datarails](https://www.datarails.com/blog/top-ai-courses-for-finance-leaders/)

### Inferences
- Gaps a new path could fill, judged against the one syllabus read in full and the summaries of the rest: (a) how to check a number an agent produced, as a procedure; (b) classic controls re-drawn for an agent; (c) the reader-cannot-pay rule and invoice injection; (d) cost per successful task; (e) the step from supervised to scheduled work. Controllership and close are under-served compared with markets and investment content.
- Most courses are tied to one product (Copilot in Excel). A product-neutral course is differentiated and consistent with this project's rule to keep product names out.
- The EU literacy duty gives employers a reason to want exactly this content for finance staff (inference from the Article 4 summaries; not a legal claim).

### Gaps
- Only one syllabus was read in full. The claim "none covers X" is solid for CFI and only indicative for the others.
- Not checked: ACCA, CIMA/AICPA, CFA Institute, IMA and Dutch bodies (NBA, VRC) offerings.

## 9. Where sources disagree, and what is hype

### Takeaway
The sharpest disagreement is between vendor productivity claims (60-76% time saved, "weeks to days") and the neutral evidence (flat adoption, slower-than-expected implementation, two-thirds of spreadsheet tasks failed by the best agent). "Autonomous" or "touchless" finance has investment intent and marketing behind it but no evidenced production example in what I found.

### Cited Findings
- Vendor: close "from weeks to days", 40-60% of close time redeployed, 65-76% hours saved. [snippet][vendor] — [Glean](https://www.glean.com/blog/ai-agents-month-end-financial-close); [Peakflo](https://peakflo.co/blog/ai-agents-financial-close-automation-guide); [ResolvePay](https://resolvepay.com/blog/ai-agents-for-finance-teams)
- Neutral: finance AI adoption flat at 59% versus 58%; 63% say implementation slower than expected; agents at "moderate current value and early adoption". [snippet] — [Gartner 2025-11-18](https://www.gartner.com/en/newsroom/press-releases/2025-11-18-gartner-survey-shows-finance-ai-adoption-remains-steady-in-2025); [Gartner 2026-07-20](https://www.gartner.com/en/newsroom/press-releases/2026-07-20-gartner-survey-shows-45-percent-of-cfos-say-their-ai-investments-lean-towwards-productivity-while-20-percent-say-these-investments-lean-towards-decision-quality)
- Neutral: best agent fully solves 34.89% of business spreadsheet tasks and 12% of debugging tasks; human experts still score higher on long financial modelling tasks. [read] — [SpreadsheetBench 2](https://arxiv.org/html/2606.29955v1); [FrontierFinance](https://arxiv.org/abs/2604.05912)
- Benchmarks disagree with each other on headline level: 89.33% on FinanceBench question answering versus 64.37% on Finance Agent research tasks versus 34.89% on SpreadsheetBench 2. The difference is the task: answering a question from a given filing, researching across filings, or building a workbook. [snippet for FinanceBench; read for the others] — [benchmarklist.com](https://benchmarklist.com/benchmarks/financebench/); [Vals AI](https://www.vals.ai/benchmarks/finance_agent-09-08-2025); [SpreadsheetBench 2](https://arxiv.org/html/2606.29955v1)
- Disagreement on hallucination: a vendor CEO says vertical-specific tools bring hallucination "more under control"; the benchmark papers show domain failures are about inspection and cell selection, which a vertical wrapper does not obviously fix. [read] — [ICAEW](https://www.icaew.com/insights/viewpoints-on-the-news/2026/jul-2026/four-ai-agent-use-cases-for-finance-teams); [SpreadsheetBench 2](https://arxiv.org/html/2606.29955v1)
- Disagreement on standards: commentary calls for PCAOB standards on AI; at least one audit firm prefers guidance over new standards. [snippet] — [Bloomberg Tax](https://news.bloombergtax.com/tax-insights-and-commentary/its-time-for-the-us-audit-board-to-set-corporate-ai-standards); [Bloomberg Government](https://news.bgov.com/financial-accounting/auditors-investors-press-us-watchdog-to-fast-track-ai-guidance)
- Disagreement on the EU AI Act: finance AI "not high-risk" versus "typically high-risk". [snippet] — [LearnSignal](https://www.learnsignal.com/blog/ai-in-finance-not-high-risk-eu-ai-act/); [Baker Tilly Latvia](https://www.bakertilly.lv/en/insights/the-eu-ai-act-transforming-financial-and-managerial-accounting)
- Disagreement on assurance: vendors point to AI certifications; KPMG states "AI Certifications ≠ Assurance over AI risks". [read] — [KPMG](https://kpmg.com/kpmg-us/content/dam/kpmg/frv/pdf/2026/agentic-ai-workflows-in-financial-reporting.pdf)
- Unsupported big numbers: "Businesses lose up to 30% of revenue annually to inefficiencies" (a consultancy CEO, no source given); "CFOs who implement strategic AI deployment will add 10 margin points by 2029" (a Gartner prediction, not a measurement); "more than 40% of agentic AI projects cancelled by end of 2027" (a Gartner prediction). — [ICAEW](https://www.icaew.com/insights/viewpoints-on-the-news/2026/jul-2026/four-ai-agent-use-cases-for-finance-teams); [Gartner 2026-04-28](https://www.gartner.com/en/newsroom/press-releases/2026-04-28-gartnerpredicts-by-2029-cfos-who-implement-strategic-ai-deploymnt-will-add-10-margin-points-of-growth); [EY](https://www.ey.com/en_us/insights/ai/agentic-ai-token-costs)
- Search results on this topic contain machine-generated pages (for example a PDF on "PCAOB AI guidance" for an ERP product) that describe guidance which does not appear to exist. Do not cite. — [houseblend.io](https://www.houseblend.io/articles/pdfs/pcaob-ai-guidance-sox-icfr-audits-netsuite-315b56c564a3420b.pdf)

### Inferences
- The honest position for the course: agents are good at reading, matching and computing with code; they are unreliable at placing the right number in the right cell of someone else's workbook and at debugging; the value in finance today comes from a tight check-and-approve loop, not from autonomy.
- Every benchmark number here ages fast (model names change within months). They are `fast` facts and should be shown as "best agent at a given date", never with a product name in narration.
- Lesson candidates supported by the evidence, in order: (1) what agents do in finance and where the human sits (exception queue); (2) why a plausible number is not a correct number (90% of cells, a third of models); (3) compute by tool, source every figure, tie out; (4) maker-checker for agents, identity, permissions and approval limits; (5) the shared-model problem and what an auditor will ask for; (6) the invoice that gives instructions (reader cannot pay); (7) what a task costs and who pays (cost per successful task); (8) from supervised to scheduled: shadow runs, sampling, circuit breakers; (9) the ladder and what the top rung really looks like.

### Gaps
- No independent study found that measures the net effect of agents on close time or error rates in a real finance team with a control group.
- The Gartner reports behind the press releases are gated; the figures are from press-release summaries.
