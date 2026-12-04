# Marketers and AI agents: state of practice, late 2026

Research date: 2026-12-04. Scope: what is specific to marketing work, after a shared foundation (model call, tools, agent loop, instruction files, skills, guardrails, checks, review).

Evidence marks used in every finding:

- **[P]** = I opened the primary page and read the content.
- **[S]** = taken from a search-result summary only; the page was not opened. Check before a lesson states it as fact.
- **[V]** = vendor or self-interested source (a company describing its own product, client or results). Numbers are self-reported.

## 1. What do marketers concretely do with agents today?

### Takeaway
The best-documented agent work in marketing is operational, not creative: ad-copy variants written to platform limits, weekly metric reports, campaign and event builds across CRM and automation tools, and small internal tools (plugins, landing pages) that marketers build themselves. Ad platforms now expose official agent interfaces, but most marketing organisations still use AI as a single-task assistant.

### Cited Findings
- [P][V] Anthropic growth marketing (post dated 2026-01-26): a marketer with no coding background built two workflows in one week. (a) A Figma plugin, built in about 45 to 60 minutes, that generates all ad-creative permutations from pasted headlines; saves "nearly 30 minutes" per large batch. (b) A `/rsa` slash command that asks for campaign data, existing copy and keywords, applies skills for brand voice, product accuracy and Google Ads responsive-search-ad rules, and writes a CSV with 15 headlines and 4 descriptions per ad. Stated result: ad creation from 30 minutes to 30 seconds. The marketer reviews the CSV by hand before upload — [Anthropic](https://claude.com/blog/how-anthropic-uses-claude-marketing)
- [P][V] Same post, other teams (all self-reported, no method given): influencer marketing "100+ hours per month" freed; customer marketing drafts case studies in 30 minutes instead of 2.5 hours; product marketing saves 5 to 10 hours per launch brief; partner marketing cut trade-show preparation time 40%; digital marketing "5x" productivity year over year — [Anthropic](https://claude.com/blog/how-anthropic-uses-claude-marketing)
- [P][V] Anthropic marketing operations (2026-07-08), reporting: a scheduled task runs every Sunday evening, reads last week's review and the latest meeting transcript, checks Slack for sales priorities, queries the data warehouse and saves a draft. Monday the human sets the narrative. Weekly report went from "one to two days a week" to "up to two hours". Three skills: prep, proofreading (checks every number against a verified source), action items (creates tasks) — [Anthropic](https://claude.com/resources/articles/how-anthropics-marketing-operations-team-uses-claude-cowork-to-automate-reporting-and-campaign-builds)
- [P][V] Same article, campaign operations: a Slack intake form with four request types; a dispatcher skill runs hourly, picks the most urgent request, stamps the ticket to prevent duplicate work, and routes to a specialist skill (event build, webinar landing page, data import, apply-to-attend, approval support). The event-build skill creates the CRM campaign, automation workflows and lists, event-platform setup, email drafts and the landing page — [Anthropic](https://claude.com/resources/articles/how-anthropics-marketing-operations-team-uses-claude-cowork-to-automate-reporting-and-campaign-builds)
- [S] Ad platforms have official MCP servers. Google's Ads server is read-only and open source and enforces OAuth; Meta's is hosted and read-write, opened in beta on 2026-04-29, saves new campaigns paused, and needs a separate permission for writes — [Google Ads developer docs](https://developers.google.com/google-ads/api/docs/developer-toolkit/mcp-server); [Digital Applied](https://www.digitalapplied.com/blog/official-ads-mcp-servers-meta-google-tiktok-2026-playbook); [ppc.io](https://ppc.io/blog/ads-mcp-google-vs-meta)
- [P][V] Adoption is shallow. BCG (300 CMOs surveyed, 50 interviewed; press release 2026-06-15): 96% say AI is transforming marketing end to end; 42% use generative AI only as an assistant for individual tasks in a handful of workflows; just under a third have transformed significant parts of the function with agents; 8% run campaigns where multiple agents operate autonomously — [BCG](https://www.bcg.com/press/15june2026-cmos-ai-transforming-marketing-transform-function)
- [S][V] BCG's article projects agentic AI doing 27% of marketing team work within three years, up from 7% today (a projection, not a measurement) — [BCG](https://www.bcg.com/publications/2026/making-the-agentic-marketing-transformation-a-reality)
- [S][V] Salesforce State of Marketing 2026 (4,450 marketing decision makers, fieldwork 2025-10-08 to 2025-11-17): 75% of marketing organisations use AI in some form; 13% say they use agentic AI — [Salesforce](https://www.salesforce.com/news/stories/state-of-marketing-2026/)
- [S] Landing pages without engineers: evidence is anecdote. One author built 12 landing pages in two days with a coding agent; commentary says these tools shift engineer time rather than remove it — [Search Engine Land](https://searchengineland.com/vibe-coding-with-ai-tools-a-marketers-guide-455134); [MarTech](https://martech.org/lessons-from-letting-ai-vibe-code-a-landing-page/); [eMarketer](https://www.emarketer.com/content/faq-on-vibe-coding-marketers--building-tools--pages--workflows-without-engineers)

### Inferences
- The marketing-specific "tools" lesson is about connectors to systems of record (ad accounts, CRM, marketing automation, analytics warehouse, design files), not about code. The interesting design fact: the two big ad platforms chose different write permissions (read-only versus write-but-paused).
- Output formats matter in marketing in a way they do not in prose work: the agent's product is a CSV that fits character limits, a campaign object, a registration page that works. These are checkable.
- "Marketer builds a small tool" (plugin, slash command, landing page) is a distinct use from "marketer asks for copy" and is where the named evidence is.

### Gaps
- No independent (non-vendor) case study with a stated method for research-with-sources, personalisation or analytics agents in marketing was found.
- Personalisation by agent: found vendor positioning only, no measured, named deployment.
- Landing pages built by marketers: no team-level result with conversion or cycle-time numbers.

## 2. How is brand voice encoded, and how is generated content detected or perceived?

### Takeaway
Practice has converged on a short voice document plus real examples plus checkable rules, packaged as a skill and enforced by a check and a human read; this is practitioner consensus, not tested research. Audience evidence is firmer: consumers are markedly more negative about AI in ads than advertisers believe, and the effect of a disclosure label depends on framing.

### Cited Findings
- [P][V] Anthropic's ad workflow separates three skills: brand tone and voice, product accuracy, and platform rules. The example copy inside the skills was written with the product marketing and copywriting teams — [Anthropic](https://claude.com/blog/how-anthropic-uses-claude-marketing)
- [S][V] Practitioner advice (vendor and consultancy blogs, no measurements): turn each style rule into paired good and bad examples; build a voice evaluation set of 30 to 50 paired examples and use it as a gate; vague adjectives such as "friendly but professional" do not work, rules a script can test do (sentence length, banned phrases, banned punctuation); keep a person on the final read — [Jaypore Labs](https://jayporelabs.com/blog/agents-in-marketing); [Conversion System](https://conversionsystem.com/blog/ai-agent-brand-voice-guardrails)
- [S][V] A "2 to 3 page voice snapshot outperforms a 40-page brand bible" for agent use; separate voice (fixed) from tone (varies by situation) — claim without data — [AtomWriter](https://www.atomwriter.com/blog/brand-voice-guidelines-ai/)
- [S][V] Drift check: compare recent agent drafts with the team's best human pieces; a phrase that appears in a quarter of agent drafts and in none of the human ones goes on the banned list — [Conversion System](https://conversionsystem.com/blog/ai-agent-brand-voice-guardrails)
- [S][V] Dust customer story: Alan uses three agents, one of which is a brand-voice reviewer that runs before human approval; customer-story production went from 2 days to a few hours — [Dust](https://dust.tt/blog/how-ai-agents-transform-content-marketing)
- [P] IAB and Sonata Insights, "The AI Ad Gap Widens" (published 2026-01-15; 505 US Gen Z and Millennial consumers, 104 US ad executives; fieldwork October 2025 to January 2026): 82% of executives think consumers feel positive about AI ads, 45% of consumers do; the gap grew from 32 to 37 points since 2024. 71% of consumers believe they have seen an AI-made ad (54% in 2024). 83% of executives' companies use AI in creative (60% in 2024). Negative sentiment: 39% of Gen Z, 20% of Millennials. Consumers call AI-using brands "manipulative" 20% (executives guess 10%) and "unethical" 16% (executives 7%). Gen Z says "inauthentic" 30% — [IAB](https://www.iab.com/insights/the-ai-ad-gap-widens/)
- [P] Same study on disclosure: 89% of advertisers disclose at least sometimes, fewer than half always; 73% of consumers say knowing an ad used AI would raise purchase likelihood or make no difference; more than half want disclosure for fully AI-generated ads, AI video and AI images — [IAB](https://www.iab.com/insights/the-ai-ad-gap-widens/)
- [S] Academic results on disclosure labels conflict. A 2026 Psychology & Marketing paper: perceived clarity about AI's role improves ad evaluation. A February 2026 SAGE paper: labels raise attitude through novelty and lower it through reduced authenticity. A 2026 thesis: AI ads were rated less authentic and trustworthy only when participants correctly identified the source; disclosure alone had weak effects — [Psychology & Marketing](https://eprints.whiterose.ac.uk/id/eprint/241702/3/Psychology%20and%20Marketing%20-%202026%20-%20Le%20-%20More%20Than%20Saying%20%20It%20s%20AI%20%20%20How%20Role%20Disclosure%20Transparency%20in%20AI%E2%80%90Generated%20Ads.pdf); [SAGE](https://journals.sagepub.com/doi/10.1177/21582440261417793); [ETSU thesis](https://dc.etsu.edu/etd/4681)
- [P] Detection is probabilistic. Ahrefs states its own detector is "probabilistic and imperfect" and only runs on pages of 350 words or more — [Ahrefs](https://ahrefs.com/blog/ai-content-study/)
- [S] The FTC acted against Workado over a "98 percent accurate" claim for an AI-detection tool — [DLA Piper](https://www.dlapiper.com/en-gb/insights/publications/2026/02/ftc-resolves-another-case-involving-ai-washing)

### Inferences
- The foundation lessons on skills and checks map directly: a voice skill is examples plus testable rules; a voice check is a script for the testable part and a reviewer (agent, then human) for the rest. The marketing-specific point is that voice, product accuracy and channel rules are three separate skills, owned by different people.
- "Will people notice it is generated?" has a better answer than detector scores: a large share of the audience already assumes it, and the younger audience punishes it most.

### Gaps
- No controlled study was found that compares ways to encode brand voice (rules versus examples versus fine-tuning) on a measured outcome.
- No controlled experiment on sameness in marketing copy specifically (see section 4).
- The cited "under 25% of AI content needing voice edits" style targets in vendor guides have no source; not reported here as fact.

## 3. What do end-to-end content factories look like in named companies?

### Takeaway
Detailed, named pipelines with stages and review points are rare; the most specific is Anthropic's own marketing operations team (dispatcher, specialist skills, fresh-context audit agent, human sign-off). Big-brand numbers (Klarna, Unilever, Mondelez) are cost claims with no described review process, and most "content factory" stories are anonymous vendor or agency cases.

### Cited Findings
- [P][V] Anthropic marketing operations pipeline, stages: intake form -> hourly dispatcher (routes only, does no setup) -> specialist skill does the build and posts two scripted status updates -> a separate audit agent "starts with no prior context", submits a test registration on the live landing page, checks the confirmation email in the inbox, and marks the task complete if all pass -> "Annabel reviews each result before it ships". When a run misfires, a separate manager agent analyses the run and proposes skill changes — [Anthropic](https://claude.com/resources/articles/how-anthropics-marketing-operations-team-uses-claude-cowork-to-automate-reporting-and-campaign-builds)
- [P][V] Failure modes named in that article: metrics that exist only in Slack messages or call transcripts and not in the warehouse; cloned event templates that produced "confirmation emails surfacing the wrong city name" and broken pages; a sales reorganisation that made marketing and sales numbers disagree (the agent flagged the gap and asked instead of guessing); skills need continual updating. Advice: build the proofreading skill first; turn repeated corrections into skills; ask the agent after each session what should go back into the skills — [Anthropic](https://claude.com/resources/articles/how-anthropics-marketing-operations-team-uses-claude-cowork-to-automate-reporting-and-campaign-builds)
- [P] The article gives no error rate or accuracy figure, and says "five specialist skills" while listing six — [Anthropic](https://claude.com/resources/articles/how-anthropics-marketing-operations-team-uses-claude-cowork-to-automate-reporting-and-campaign-builds)
- [S][V] Anonymised industrial company: a content pipeline produced 68 published articles between December 2025 and August 2026; the pipeline "now stops at draft; a person publishes"; headline claim of zero retractions — [Strategized](https://strategized.ai/case-studies/ai-content-pipeline-quality-gate/)
- [S][V] Agency case (Glivera): system researches, writes, self-checks, waits for one human approval, then publishes to six channels; over 15 hours a week saved on reformatting and scheduling — [Glivera](https://glivera-team.com/case-studies/ai-content-factory-marketing-agency/)
- [S][V] Unnamed financial-services firm: agents pre-screen content for compliance and brand before human review; approval cycle from 12 days to 3, output up 40% — [Rhize](https://rhize.media/resources/ai-agents-content-operations)
- [S][V] Agency deployments: an SEO content pipeline went from three people to one full-time human in the loop by February 2026. The source's claim: pipelines fail when the review step is "assumed, not assigned"; a labelled review step with a named owner is the deciding factor — [Crossing](https://crossing.one/blog/marketing-agency-agentic-ai-deployment-2026)
- [S] Mondelez: invested more than $40 million in a generative tool aimed at cutting marketing-content production cost by 30% to 50% (a target, per Reuters as carried by Fast Company); it said it is not yet putting human likenesses in AI content — [Fast Company](https://www.fastcompany.com/91428392/mondelez-generative-ai-tool-marketing-ads)
- [S] Klarna: about $10 million annualised marketing savings attributed to AI, $6 million from image production; sales and marketing spend down 11% with more campaigns (2024 figures, secondary source) — [The Leveraged Years](https://www.theleveragedyears.com/how-companies-run-marketing-on-ai-2026)
- [S] Unilever: "12 times more content at 90% lower cost by November 2026" appears on a case-study aggregator and conflicts with earlier figures (65% faster turnaround, about 55% savings in a 2025 beauty test). Weakly sourced — [case-studies.ai](https://case-studies.ai/case-studies/customer-engagement/CE-097-ai-marketing-content-unilever/)
- [S][V] "1 marketer plus agents replaced our 6-person content team", 88% "designer-level quality": vendor-authored, no method — [Ruh AI](https://www.ruh.ai/blogs/how-1-marketer-ai-agents-replaced-our-6-person-content-team-and-kept-output-quality-up)

### Inferences
- The repeatable shape across cases: intake -> route -> build by a specialist skill -> independent check with fresh context (acts as a real user would) -> named human approves -> publish -> corrections feed back into skills. This maps onto the foundation's checks and review lessons, with the marketing twist that the check exercises the live asset (submit the form, read the email).
- Pipelines that "stop at draft" are the norm in the cases that describe their review point; none of the cases found publishes customer-facing content with no human gate.

### Gaps
- No named company outside the vendor's own story publishes stage-by-stage detail with volumes and error rates.
- No source gives the human-review design for Klarna, Unilever, Mondelez or WPP Open.
- Primary sources (earnings calls, Reuters original) for the big-brand numbers were not opened.

## 4. Quality and trust: hallucination, sameness, search policy, measured effects

### Takeaway
Search engines do not penalise generated content as such; they penalise scale without added value and they now say manual fact-checking is "critical". The strongest measured effect on traffic is not about who wrote the page but about AI answers taking the click: a pre-registered randomised experiment found about 38% fewer organic clicks when an AI Overview appears. Google states that "GEO" and "AEO" are SEO and that llms.txt, chunking and special schema do nothing for Google Search.

### Cited Findings
- [P] Google's guidance on generative AI content: generating many pages "without adding value for users may violate" the scaled content abuse policy; "It is critical to manually factcheck and review all AI-generated content for accuracy and trustworthiness"; the same review applies to titles, meta descriptions, structured data and alt text; explain how automation was used where the audience would expect it. Merchant Center: AI-generated images must carry IPTC `DigitalSourceType` = `TrainedAlgorithmicMedia`, and AI-generated product titles and descriptions must be specified separately and labelled — [Google Search Central](https://developers.google.com/search/docs/fundamentals/using-gen-ai-content)
- [S] The scaled content abuse policy dates from 2024-03-05. Secondary sources report an October 2026 wording change and a September 2026 spam update; neither was verified against Google's changelog — [Search Atlas (vendor)](https://searchatlas.com/blog/google-october-2026-ai-content-guidance-update/); [MarTech](https://martech.org/google-changed-its-content-guidance-dont-expect-a-reset/)
- [P] Google's guide to generative AI features in Search (announced May 2026): you do not need llms.txt, "AI text files", special markup or Markdown ("Google Search doesn't use them"); you do not need to chunk content; you do not need to rewrite for AI systems; chasing manufactured "mentions" "isn't as useful as it seems"; structured data is not required for AI features; "AEO" and "GEO" are SEO. What it does recommend: a unique point of view from first-hand knowledge, "non-commodity content", fact checks and updates, crawlability, page experience, Merchant Center and Business Profile data, and preparing for browser agents — [Google Search Central](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide); [announcement](https://developers.google.com/search/blog/2026/05/a-new-resource-for-optimizing)
- [P] Randomised field experiment, Agarwal (Indian School of Business) and Sen (Carnegie Mellon), SSRN working paper April 2026, pre-registered: 1,065 US desktop Chrome users from Prolific, two weeks each, January to February 2026, three arms (normal, AI Overviews hidden by extension, redirected to AI Mode). AI Overviews appeared on 42% of queries; on those, outbound organic clicks fell 38%; zero-click searches rose from 54% to 72%; clicks per search 0.38 with versus 0.61 without. Top-of-page overviews (85% of cases) drove the effect. Satisfaction and quality ratings were nearly identical with and without. Not peer-reviewed; authors call results exploratory; desktop only — [Search Engine Journal](https://www.searchenginejournal.com/ai-overviews-cut-organic-clicks-38-field-study-finds/573145/); [SSRN](https://papers.ssrn.com/sol3/papers.cfm?abstract_id=6513059)
- [S][V] Observational studies give larger or different numbers: Ahrefs about 58% lower position-one click-through (February 2026 update, 300,000 keywords); Advanced Web Ranking 20.02% to 9.69% at position one on desktop (about 1.75 million results pages, July 2026); a comparison of eight studies puts the typical drop near 40%. Seer Interactive: brands cited inside an overview get about 35% more organic clicks (single source, widely repeated) — [Driven Metrics](https://driven-metrics.com/blog/ai-overview-click-through-rate/)
- [P][V] Ahrefs, "AI content study" (page dated 2026-07-27; detector-based, correlational): in positions 1 to 3, 5.3% of pages are 100% AI-generated and pages under 50% AI hold 82.2% of the spots; indexation falls from 49.28% (low AI) to 40.35% (very high AI); low and moderate AI pages got 2 to 3 times the impressions of high and very high AI pages. Authors' caveats: AI-heavy sites may be newer or weaker; detection is imperfect — [Ahrefs](https://ahrefs.com/blog/ai-content-study/)
- [S][V] Earlier Ahrefs study (2025; 100,000 keywords, about 600,000 pages): correlation of 0.011 between share of AI content and ranking position; 86.5% of top pages contained some AI content; 4.6% were fully AI — [Ahrefs](https://www.ahrefs.com/blog/ai-generated-content-does-not-hurt-your-google-rankings)
- [S] Research with sources is unreliable without checking. Tow Center (March 2025): eight AI search tools gave incorrect answers to more than 60% of news-citation queries; Perplexity 37% wrong, Grok 3 94% wrong; tools fabricated links; paid versions were more confidently wrong. Earlier Stanford work: about 50% of generated statements had no supporting citation and about 75% of citations supported the statement — [Columbia Journalism Review](https://www.cjr.org/tow_center/we-compared-eight-ai-search-engines-theyre-all-bad-at-citing-news.php); [Stanford HAI](https://hai.stanford.edu/news/generative-search-engines-beware-facade-trustworthiness)
- [S] Sameness: evidence comes from stories and ideation, not marketing. AI-assisted stories were more similar to each other while individually rated more creative; ChatGPT users produced less semantically distinct ideas (36 participants). A theory paper predicts that in markets that reward novelty, such as marketing, competition will reduce homogenisation — [Homogenization Effects of LLMs](https://arxiv.org/html/2402.01536v2); [Anderson et al., C&C 2024](https://mkremins.github.io/publications/Homogenization_C&C2024.pdf); [Competition and Diversity in Generative AI](https://arxiv.org/pdf/2412.08610)

### Inferences
- Two different questions get mixed up and a lesson should separate them: (a) does generated content rank? (weakly negative correlation at high AI share, no penalty as such), and (b) does ranking still deliver visits? (materially less when an AI answer sits on top).
- The marketing-specific check list follows from Google's wording: every factual claim, every number, and the metadata. This is the same "fact with a source" discipline the course already uses.
- Much of the commercial "GEO" tactic list (llms.txt, chunking, special schema, seeded mentions) is contradicted by the one search engine that has published guidance. Other answer engines have published nothing comparable that I found, so the tactics are unproven there, not disproven.

### Gaps
- No measured conversion effect (as opposed to clicks or impressions) of generated versus human content with a stated method was found.
- The October 2026 Google guidance change and September 2026 spam update are unverified at the primary source.
- No 2026 audit of citation accuracy for "deep research" agents was found; the Tow Center study is from March 2025.
- The original academic GEO paper (Aggarwal et al., arXiv 2311.09735, 2023) was not opened in this session; its claimed visibility gains are not reported here.
- No controlled experiment on sameness of marketing copy.

## 5. Is there a maturity ladder, and what is the top rung?

### Takeaway
Many ladders exist, all from consultancies or vendors, with different stage names and no validation. The survey data they rest on agree on the shape: most teams are at "assistant", a third or fewer run agents in real workflows, and under one in ten run multiple agents autonomously.

### Cited Findings
- [P][V] BCG (June 2026, 300 CMOs): 42% assistant-only; just under a third transformed significant parts with agents; 8% multi-agent autonomous campaigns. BCG describes the top as "fully connected agentic operating systems" built on data foundations, a brand intelligence layer, multi-agent orchestration and talent; the press release does not define stages. 31% of B2C and 20% of B2B CMOs report significant, measurable revenue impact. About 80% made significant investments in AI upskilling; talent is called the hardest problem ("talent that they cannot recruit but must create themselves") — [BCG](https://www.bcg.com/press/15june2026-cmos-ai-transforming-marketing-transform-function)
- [S][V] Salesforce: 13% of marketers use agentic AI; high performers are nearly twice as likely as underperformers to use agents — [Salesforce](https://www.salesforce.com/news/stories/state-of-marketing-2026/)
- [S][V] Typical vendor ladders: manual -> assisted -> semi-autonomous -> autonomous, with "most marketing organisations in 2026 at assisted"; five-level variants exist. No method behind the placement claims — [FastStrat](https://faststrat.ai/5-levels-of-ai-maturity-marketing-teams/); [Pegacorn](https://pegacorncrm.com/blog/agentic-marketing-maturity-model); [MarketerIntel](https://www.marketerintel.com/article/from-prompts-to-autonomous-agents-ai-maturity-in-marketing-teams-mp50rpm4)
- [P][V] An observed top rung, from the one detailed named case: scheduled runs (weekly, hourly), a dispatcher that routes work, specialist skills, an independent audit agent, a manager agent that proposes skill fixes after a misfire, and a human who approves every shipped result — [Anthropic](https://claude.com/resources/articles/how-anthropics-marketing-operations-team-uses-claude-cowork-to-automate-reporting-and-campaign-builds)

### Inferences
- A ladder the evidence supports: (1) chat assistant for single tasks; (2) supervised agent with skills and connectors, human runs each task (the `/rsa` example); (3) scheduled agent that prepares work unattended and stops at draft (the Sunday report); (4) pipeline: intake, dispatch, specialist skills, independent audit, human gate, feedback into skills (the event-build case).
- The top rung in practice is not "no humans". It is unattended preparation and checking with a human release gate. The BCG "8% autonomous multi-agent campaigns" is a self-reported survey answer with no definition of autonomous.

### Gaps
- No validated, independent maturity model for marketing was found.
- No source describes a named team running customer-facing publication fully unattended, with results.
- The full BCG report PDF was not opened; stage definitions may be in it.

## 6. Risks specific to marketing

### Takeaway
Existing advertising law applies however the ad was made; new rules add labelling duties for realistic synthetic people and media (EU Article 50 from 2026-08-02; New York from 2026-06-09). Reputation incidents in 2026 are about undisclosed or visibly generated imagery, including one case where the ad platform's own generative tool altered the creative. Prompt injection aimed at marketing agents and at AI search is real and measured on the open web.

### Cited Findings
- [S] EU AI Act Article 50: transparency duties for AI-generated or manipulated content apply from 2026-08-02; marking and detection duties for systems already on the market before that date apply from 2026-12-02. The Commission published the Code of Practice on 2026-06-10 and non-binding guidelines on 2026-07-20. The code is voluntary; the Article 50 duties are law — [European Commission](https://digital-strategy.ec.europa.eu/en/policies/code-practice-ai-generated-content); [Paul Weiss](https://www.paulweiss.com/insights/client-memos/eu-finalises-transparency-rules-for-ai-generated-content); [McCann FitzGerald](https://www.mccannfitzgerald.com/knowledge/data-privacy-and-cyber-risk/ai-transparency-european-commissions-guidelines-on-article-50-part-2-deployer-obligations)
- [P] Deployer duties per the Commission FAQ: disclose deepfakes, and disclose AI-generated or manipulated text "published to inform the public on matters of public interest", except in defined cases. Providers must mark output in a machine-readable way — [European Commission](https://digital-strategy.ec.europa.eu/en/faqs/guidelines-and-code-practice-transparent-ai-systems)
- [S] Per law-firm and explainer summaries of the guidelines: a marketing team that produces a deepfake for an ad is a deployer under Article 50(4); the label must be perceivable without a tool, so provider metadata alone is not enough; clearly fantastical content is outside the deepfake definition; the text duty does not apply where there is human review or editorial control; evidently creative works get a lighter disclosure duty. The code offers icons with labels such as "AI generated" and "AI modified" — [artificialintelligenceact.eu](https://artificialintelligenceact.eu/transparency-rules-article-50/); [McCann FitzGerald](https://www.mccannfitzgerald.com/knowledge/data-privacy-and-cyber-risk/ai-transparency-european-commissions-guidelines-on-article-50-part-2-deployer-obligations); [European Commission FAQ](https://digital-strategy.ec.europa.eu/en/faqs/transparency-obligations-under-article-50-ai-act)
- [S] New York General Business Law 396-b amendment, in force 2026-06-09: ads shown to New York audiences must conspicuously disclose a "synthetic performer" when the advertiser has actual knowledge; $1,000 first violation, $5,000 each later one; the form of disclosure is not specified; applies to advertisers outside the state; translation-only use is exempt — [Cooley](https://www.cooley.com/news/insight/2026/2026-01-29-new-york-enacts-synthetic-performer-disclosure-law-for-advertisements-including-those-using-generative-ai); [Reed Smith](https://www.reedsmith.com/our-insights/blogs/viewpoints/102n129/fake-performer-real-penalty-what-advertisers-need-to-know-before-june-9/); [Kelley Drye](https://www.kelleydrye.com/viewpoints/blogs/ad-law-access/ny-synthetic-performer-law-goes-into-effect.md)
- [S] UK: the advertising codes have no AI-specific rules and apply however an ad is made. CAP's test: would the audience be misled without disclosure, and would a disclosure clarify or contradict the ad? Disclosure cannot rescue a misleading ad (for example an AI image exaggerating a cosmetic result). An industry best-practice guide with ASA and government involvement appeared in February 2026 — [ASA](https://www.asa.org.uk/news/disclosure-of-ai-in-advertising-striking-the-balance-between-creativity-and-responsibility.html); [Advertising Association guide](https://adassoc.org.uk/wp-content/uploads/2026/02/Best-Practice-Guide-for-the-Responsible-Use-of-Generative-AI-in-Advertising.pdf); [Lewis Silkin](https://www.lewissilkin.com/insights/2026/10/02/ai-in-advertising-regulators-signal-that-existing-rules-still-apply)
- [S] US FTC: the Consumer Review Rule bans fake reviews and testimonials; warning letters went out in December 2025. In the same month the FTC set aside its 2024 order against the AI writing tool Rytr, citing the July 2025 AI Action Plan. January 2026 Growth Cave order bars unsubstantiated claims that AI improves profitability or effectiveness — [DLA Piper, Dec 2025](https://www.dlapiper.com/en-gb/insights/publications/2025/12/ftc-warning-letters-ai-consumer-reviews); [DLA Piper, Feb 2026](https://www.dlapiper.com/en-gb/insights/publications/2026/02/ftc-resolves-another-case-involving-ai-washing)
- [S] Privacy: no single European Data Protection Board document covers LLM-driven personalisation. Relevant pieces: the definition of profiling, Guidelines 8/2020 on targeting social media users, Opinion 28/2024 on AI models, draft Guidelines 03/2026 on web scraping for generative AI (adopted for consultation 2026-07-07), and planned joint guidelines on the AI Act and data protection law — [EDPB profiling topic](https://www.edpb.europa.eu/topics/ai-and-technology/automated-decision-making-profiling-and-online-tracking_en); [EDPB work programme 2026-2027](https://www.edpb.europa.eu/system/files/2026-02/edpb_work-programme_2026-2027_en.pdf); [Reed Smith](https://www.reedsmith.com/our-insights/blogs/technology-law-dispatch/102nbqu/edpb-web-scraping-guidelines-for-ai-making-the-impossible-possible/)
- [S] Reputation incidents, 2026: REI pulled an Instagram ad in June 2026 after backlash, said Meta's generative tools had transformed a professional product photo, apologised and left Meta's generative ad programme; Meta's terms reportedly put review responsibility on the advertiser. Myer's Bagels (May 2026) and MOGO, Asbury Park (late November 2026) removed AI images and apologised. McDonald's Netherlands pulled a 45-second AI holiday ad (2025). Coca-Cola kept its AI holiday ads despite repeated backlash — [Fast Company](https://www.fastcompany.com/91562948/rei-faces-backlash-over-ai-generated-ad-suspicions-so-much-for-caring-about-the-environment); [PetaPixel](https://petapixel.com/2026/05/11/bagel-shop-removes-ai-generated-ad-images-after-customer-backlash/); [News 12](https://newjersey.news12.com/2026/11/30/ai-generated-post-draws-backlash-for-asbury-park-taco-restaurant/6TSxxcs5ldcbyv5t9FythW); [Korf Digital](https://korfdigital.com/blog/coca-cola-ai-christmas-ad-backlash-2026/)
- [S] Prompt injection through web content: Google reported finding injection attempts in public crawl data in categories including SEO manipulation, agent deterrence and data exfiltration. An arXiv study of 1.2 billion URLs found about 15,300 validated indirect injections on about 11,700 pages, roughly 70% in invisible fields. Microsoft described "Summarize with AI" buttons that pre-fill a prompt to plant a recommendation in an assistant's memory — [Search Engine World](https://www.searchengineworld.com/google-says-prompt-injection-moving-from-theory-into-real-abuse); [Vera](https://iamvera.ai/blog/hidden-ai-instructions-external-documents-retrieval/); [Subscribe PR](https://subscribepr.com/blog/can-you-manipulate-ai-search/)
- [S][V] Does hidden text work as a marketing tactic? One vendor test across AI search platforms found the injection was detected and rejected — [Otterly](https://otterly.ai/blog/blackhat-geo-experiment-hidden-text/)

### Inferences
- Marketers meet prompt injection from both sides: as a target (a research or competitor-monitoring agent reads pages that carry instructions) and as a temptation (hiding instructions on their own pages). The second is treated as spam by the one engine with published guidance and has no evidence of working.
- The REI case is a marketing-specific lesson about tools: a platform feature generated content after the human had approved the asset. The review point was before the last transformation.
- For most marketing copy the EU text-labelling duty appears not to bite (it covers public-interest text without human review); realistic synthetic images, video and voices of people do need a visible label. This reading rests on summaries, not on the guideline text.

### Gaps
- The Commission guidelines of 2026-07-20 were not read directly; whether and how they address advertising, and the exact editorial-control test, is unconfirmed. Penalty levels for Article 50 breaches were not retrieved.
- No named 2025-2026 incident was found where a company retracted marketing content because of hallucinated statistics or quotes; documented hallucination cases are in courts, academia and news.
- Copyright (ownership of generated assets, training-data claims against a brand) was not researched in this pass.
- Text of the ASA rulings named by Lewis Silkin (Woofy, ShroomIQ) was not retrieved.
- Whether the FTC policy statement on AI and deceptive practices has been issued is unknown.

## 7. How is success measured?

### Takeaway
Published results are almost all time saved per task, self-reported; a few are cycle time and volume. Quality and outcome metrics (error rate, edit rate, conversion) are essentially absent from public cases.

### Cited Findings
- [P][V] Time per asset: ad copy 30 minutes to 30 seconds; case-study draft 2.5 hours to 30 minutes; weekly report one to two days to up to two hours; launch brief 5 to 10 hours saved — [Anthropic growth](https://claude.com/blog/how-anthropic-uses-claude-marketing); [Anthropic marketing operations](https://claude.com/resources/articles/how-anthropics-marketing-operations-team-uses-claude-cowork-to-automate-reporting-and-campaign-builds)
- [S][V] Cycle time and volume: approval cycle 12 days to 3 and output up 40% (unnamed firm); 68 articles in nine months with zero retractions claimed (anonymised) — [Rhize](https://rhize.media/resources/ai-agents-content-operations); [Strategized](https://strategized.ai/case-studies/ai-content-pipeline-quality-gate/)
- [S] Cost: Mondelez targets 30% to 50% lower content production cost; Klarna about $10 million annualised — [Fast Company](https://www.fastcompany.com/91428392/mondelez-generative-ai-tool-marketing-ads); [The Leveraged Years](https://www.theleveragedyears.com/how-companies-run-marketing-on-ai-2026)
- [P][V] BCG names the outcome families CMOs use: cost efficiency, growth, speed and campaign cycle time; 31% of B2C and 20% of B2B CMOs report significant measurable revenue impact, with no metric definition — [BCG](https://www.bcg.com/press/15june2026-cmos-ai-transforming-marketing-transform-function)
- [P] Search-side measures Google recommends: click-through by page, impression share on core topics, period comparisons, combined web and social properties in Search Console — [Google Search Central](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)
- [P] The Anthropic operations article reports no error rate or accuracy figure — [Anthropic](https://claude.com/resources/articles/how-anthropics-marketing-operations-team-uses-claude-cowork-to-automate-reporting-and-campaign-builds)

### Inferences
- A lesson on measurement can honestly say: time-to-publish and cost-per-asset are what teams report; the measures that would show harm (retractions, share of drafts rejected at review, factual errors caught after publication, organic visits per page) are rarely published.
- With AI answers absorbing clicks, "traffic" is a weakening proxy for content value; this affects how a content pipeline's success is judged.

### Gaps
- No source gives a measured cost per asset including review time and model cost.
- No published human edit-rate or rejection-rate series from a named team.

## 8. Existing courses and roadmaps

### Takeaway
Courses for marketers now include an "agents" module, but from what could be seen they are tool tours plus prompting, GEO and no-code agent builders. None found teaches checks, review design, fresh-context audits or failure modes as the core.

### Cited Findings
- [S] Digital Marketing Institute, professional diploma in AI marketing: eight modules; an agentic track on briefing, deploying and measuring agents with human oversight and risk controls — [DMI](https://digitalmarketinginstitute.com/students/courses/professional-diploma-in-ai-marketing)
- [S] Udacity "AI Marketer": synthetic research, AI briefs, GEO and AEO visibility, delegating research to agents — [Udacity](https://www.udacity.com/course/ai-marketer--nd724)
- [S] Udemy "AI Digital Marketing Masterclass 2026": prompting, research, personas, brand-voice content, GEO, and an agents section that includes coding agents; a separate Udemy course covers building skills for content, SEO and paid ads — [Udemy](https://www.udemy.com/course/ai-digital-marketing-masterclass/); [Udemy](https://www.udemy.com/course/ai-marketing-agents/)
- [S] Coursera: "AI Agents 101: Tools for Marketing & Business" (six modules, one on ethics and data responsibility); "AI agents and creator tools for marketing professionals" (four modules, no-code agent builders) — [Coursera](https://www.coursera.org/learn/ai-agents-101-tools-for-marketing--business); [Coursera](https://www.coursera.org/programs/skills-for-success-tgdwx/learn/ai-agents-creator-tools-for-marketing-professionals)
- [S] DataCamp "AI for Marketing": beginner, updated March 2026, includes building custom agents — [DataCamp](https://datacamp.com/courses/ai-for-marketing)
- [S] CXL's roundup of 2026 courses says a current course should cover research, content, analytics, automation, agents and human oversight, and that advanced courses should teach building agent workflows, not prompting — [CXL](https://cxl.com/blog/best-ai-marketing-courses/)

### Inferences
- Likely gaps a visual course could fill, judged from the module titles only: (a) the factory shape (intake, dispatch, specialist skill, independent audit, human gate, feedback); (b) checks on the live asset; (c) where the review point sits relative to platform-side generation; (d) the difference between ranking and being clicked; (e) which GEO tactics the search engine itself says do nothing; (f) labelling duties by asset type.
- Several courses teach GEO and AEO as a distinct discipline, which conflicts with Google's published position.

### Gaps
- No syllabus was opened; module contents come from search summaries. Whether any course covers checks, evaluation sets or injection is unknown.
- No marketer-specific course from Anthropic, HubSpot Academy, Google, Reforge or the Marketing AI Institute surfaced in two searches; they may exist.

## 9. Where sources disagree, and what is hype

### Takeaway
The firmest disagreements are on how much AI answers cut clicks (38% in the experiment, 34% to 58% in observational studies), on whether GEO is a separate discipline, and on whether disclosure helps or hurts. The clearest hype is headcount replacement, "autonomous" campaigns, and precise big-brand savings figures that trace to no primary source.

### Cited Findings
- [P] Click loss from AI Overviews: 38% in the randomised experiment (desktop, exploratory, not peer-reviewed) versus about 58% (Ahrefs) and 52% (Advanced Web Ranking) in observational data, with a cross-study typical value near 40% — [Search Engine Journal](https://www.searchenginejournal.com/ai-overviews-cut-organic-clicks-38-field-study-finds/573145/); [Driven Metrics](https://driven-metrics.com/blog/ai-overview-click-through-rate/)
- [P] GEO as a discipline: Google says it is SEO and names llms.txt, chunking, special schema and seeded mentions as unnecessary; courses and vendors sell GEO and AEO as new skills — [Google Search Central](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide); [Udacity](https://www.udacity.com/course/ai-marketer--nd724)
- [P][V] Does generated content hurt in search? Ahrefs 2025: correlation 0.011, effectively none. Ahrefs 2026: high-AI pages are indexed less and get a half to a third of the impressions. Both are correlational and use the vendor's own detector — [Ahrefs 2025](https://www.ahrefs.com/blog/ai-generated-content-does-not-hurt-your-google-rankings); [Ahrefs 2026](https://ahrefs.com/blog/ai-content-study/)
- [P] Perception: executives and consumers disagree by 37 points on whether consumers like AI ads; yet 73% of the same consumers say disclosure would not lower purchase likelihood. Stated attitudes and stated purchase intent point in different directions — [IAB](https://www.iab.com/insights/the-ai-ad-gap-widens/)
- [S] Disclosure: academic studies find positive, negative and conditional effects (see section 2) — [SAGE](https://journals.sagepub.com/doi/10.1177/21582440261417793)
- [S] Backlash does not always cost: small businesses and REI withdrew and apologised; Coca-Cola repeated its AI holiday ads with no pullback — [Korf Digital](https://korfdigital.com/blog/coca-cola-ai-christmas-ad-backlash-2026/)
- [S][V] Hype without evidence: "1 marketer plus agents replaced a 6-person team" with "88% designer-level quality" (vendor, no method); Unilever "12 times more content at 90% lower cost" (aggregator, conflicts with earlier figures); unsourced adoption figures such as "91%" in maturity-model blogs — [Ruh AI](https://www.ruh.ai/blogs/how-1-marketer-ai-agents-replaced-our-6-person-content-team-and-kept-output-quality-up); [case-studies.ai](https://case-studies.ai/case-studies/customer-engagement/CE-097-ai-marketing-content-unilever/); [Pegacorn](https://pegacorncrm.com/blog/agentic-marketing-maturity-model)
- [S] A cautionary data point on over-automation in the same company cited for marketing savings: Klarna walked back AI-only customer service and re-hired people (secondary source) — [The Leveraged Years](https://www.theleveragedyears.com/how-companies-run-marketing-on-ai-2026)

### Inferences
- Almost every number in this field comes from a party that sells the tool, the service or the search data. The only pre-registered experiment found concerns clicks, not agent workflows.
- Because lesson text in this course may not carry bare numbers, the candidates worth registering as facts with review dates are: the BCG adoption split, the IAB perception gap, the Agarwal and Sen click effect, the Article 50 and New York dates, and Google's "not needed" list. All are `fast`-ageing.

### Gaps
- No independent replication of any vendor time-saving claim.
- No evidence either way on whether "GEO" tactics work on answer engines other than Google.

### Inferences across all questions: lesson candidates

These are inferences from the findings in sections 1 to 9, not sourced facts.

1. From chat to a marketing agent: the same task (ad variants to a platform's limits) done by chat, then by a skill-driven command that outputs an uploadable file.
2. Three skills, three owners: voice, product accuracy, channel rules; examples and testable rules beat adjectives.
3. Research with sources: the agent's citations are claims to check; what a proofreading check does to every number.
4. The content pipeline: brief, draft, edit, check, human gate, publish; where "stops at draft" sits.
5. Connectors to systems of record: read-only versus write-but-paused; what an agent may change in an ad account or CRM.
6. The independent audit: a fresh-context agent that uses the live asset as a customer would.
7. Scheduled and unattended work: the Sunday report, the hourly dispatcher, the duplicate-work stamp, flag-do-not-guess.
8. Search after AI answers: ranking versus being clicked; what the search engine says does and does not matter.
9. What must be labelled and what must be true: synthetic people and media, claims, reviews; platform tools that change an approved asset.
10. Hostile content: instructions hidden in pages an agent reads, and why hiding your own is spam.
