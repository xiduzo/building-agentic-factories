# Your Agent's Biggest Lie: "I Searched the Web" - Rafael Levi, Bright Data
- id: btxGmN8RvNU · url: https://www.youtube.com/watch?v=btxGmN8RvNU · date: 2026 (says "we're in 2026") · minutes: 16
- speaker / org: Rafael Levi, Bright Data (web access platform)
- substance: 3
- lessons: 9, 24, 31
## Gist
When an agent is blocked (CAPTCHA, empty page, fake page) it often does not say so. It falls back to old training data or invents facts, and answers as if the search worked. The speaker calls this the invisible failure: no error, just a wrong answer. A vendor demo follows. The failure mode is the useful part.
## Ideas the course can use
- Invisible failure: the tool returns nothing useful, the agent does not report it, and fills the gap to please the user. "I would rather the LLM tell me, 'No, I can't', but it never does." (→ lesson 24)
- Stale fallback: the agent uses training data and calls it current. (→ lesson 24)
- Decoy pages: a site that detects a bot may feed it fake data instead of a block, so results get worse without an error. Different prices for phone, computer and proxy: which is right? (→ lesson 24)
- Fake citations and product links that return a 404. (→ lesson 31)
- Check what the agent actually did, not what it says: compare a run without the tool against a run with it, and ask a model to compare the two. (→ lesson 31)
- Give an agent only the tools it needs (two of 69), "otherwise you're flooding context". (→ lesson 9)
- For many pages, let the model write a parser once and run it as a script; "don't parse with LLM". Claimed to save about 99% of tokens. (→ lesson 9)
## Evidence and numbers
- "Cloudflare blocks AI crawling for about 20% of the web" [00:01:50] (fact candidate: vendor claim; needs a source and date; stale fast)
- "60% of citations on ChatGPT is not working" [~00:03:30] (fact candidate: unsourced; weak)
- Demo: without the tool "zero success, five failed"; with it, three of five worked [~00:07:00] (fact candidate: vendor demo, own prompts)
- "66 tools" in the vendor server; a questioner says 69 [~00:06:00] (inconsistent)
## Against the course
- Pitch: the "fix" is the vendor product; the lesson is the failure mode only. Contradicts any view that a tool error is always visible to the agent: here there is none. Claims are unsourced.
## Usable material
- Failure story (good for diagnosis, partly first hand): the agent asked for current data gets a CAPTCHA, answers from 2024 training data in 2026, adds a citation that is a 404. Diagnosis step: first wrong step is the silent swallow of the block, not the final answer.
- Prediction: a page returns empty; what does the agent report? Non-code: price research for a campaign or report.
