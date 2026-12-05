# 12 Rules for a Software Factory That Doesn't Ship Slop — Dex Horthy, Factory
- id: -NFMsM2y0Vk · url: https://www.youtube.com/watch?v=-NFMsM2y0Vk · date: unknown (meta has none; a benchmark release is "today") · minutes: 20
- speaker / org: Dex Horthy, Factory (earlier a founder of a coding-agent workspace company)
- substance: 5
- lessons: 44, 48
## Gist
A software factory is good engineering with agents as the builders. The old factory (tracker, build, test, PR, CI, canary, monitoring, customer feedback) is the same shape; to make it agentic, add forward pressure (what starts work) and back pressure (what pushes quality up before a human looks). Left alone, agents make a code base worse over time, so keep a human who understands it, who plans, and who owns the result. He ends with an "anti-slop" statement.
## Ideas the course can use
- Forward pressure and back pressure. Forward: route requests and incidents straight into the factory, so a page arrives with a pull request. Back pressure: agent review, agent tests, linters, CI, formal checks, so low-hanging problems are fixed before a person sees it. Makes "loop" concrete. (→ lesson 44; → NEW: forward and back pressure)
- Know your enemy: unattended agents handle one-off tasks well but do not improve a code base over time; a benchmark that grows a code base in steps measures it. Slop can amplify as models learn from slop. (→ lesson 44; → lesson 48)
- Plan before you build, by expected pain: how likely to change later times how hard to change. Spend care on database schemas, not on button colour. A short prompt may be fine; a five-hour spec may be too much. (→ lesson 44; → NEW: expected pain of rework)
- Review costs stay constant while production cost goes to zero: slop is "less effort to produce than the reader spends to understand". Asymmetry between maker and checker. (→ lesson 48; → NEW: slop asymmetry)
- Slop compounds: the next agent reads and copies what sits in docs, chat and code. (→ lesson 44)
- Help the agent test its own work (screenshots, browser, video, calls) so it can climb toward an outcome. (→ lesson 44)
- Encode quality as rules: lint packs with about a hundred rules against known agent habits. (→ lesson 44)
- Slop is fine behind a feature flag where you only test demand; it is bad when it harms the outcome. (→ lesson 48)
- Put all decisions in one place (a "unified forge") so agents see why, not only what. (→ context lessons)
- Some parts cannot be bought: verification is yours, because only you know how to test your code. (→ lesson 44)
- Measure outcomes (what shipped, who uses it) over lines, PRs or number of agents. (→ lesson 44)
## Evidence and numbers
- "GPT-5.5 got a 15% ... Astra I think scored 16.3" on Slop Code Bench [~00:01:00] (fact candidate: best models score about 16% on a benchmark of evolving a code base; dated, a university lab's benchmark)
- "30% of PRs merging without review" from a cited study [~00:02:00] (fact candidate; source not given by speaker)
- "200 custom rules. 50 of them based on things we've been doing for a while" [~00:06:00]
- "we've only been reading text for about 5,000 [years]" (as a reason for visual output) [~00:11:00]
## Against the course
- Lesson 44 (or the verification lessons): if they say tests and checks are enough, he says checks are necessary but not sufficient; some human review stays, scaled to stakes.
## Usable material
- Diagnosis: the factory ships features fast; six months later nobody can change the code. First wrong step: no back pressure on structure, only on tests.
- Prediction: "Build time drops from days to minutes, review stays hours. What happens to the queue?"
- Non-code: a campaign factory where drafts cost nothing and review does; the same asymmetry.
- Explanation prompt: define slop in your own words and say who pays for it.
