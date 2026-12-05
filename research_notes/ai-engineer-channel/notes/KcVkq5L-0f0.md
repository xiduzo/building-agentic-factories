# "Your agents lack context: Here's how to fix 'You're absolutely right!'" — Brandon Waselnuk, Unblocked
- id: KcVkq5L-0f0 · url: https://www.youtube.com/watch?v=KcVkq5L-0f0 · date: n/a (not in meta) · minutes: 14
- speaker / org: Brandon Waselnuk, Unblocked
- substance: 3
- lessons: 11, 15, 48
## Gist
Agents start every session as a smart stranger. A person on the team is the "context engine" in their own head; as agents run with fewer humans in the loop, bad context compounds from a cheap early mistake into doom loops, then review tax, then silent background errors. Two common fixes fall short: a curated folder of notes (it rots, and who curates it for everyone?) and connectors alone (the agent may never call them, and it stops at the first answer it finds). The pitch: a context engine that resolves conflicts, respects permissions and answers in few tokens.
## Ideas the course can use
- The human is the context engine: you learned by shipping, being rejected, being on call. The agent has none of that at the start of a session. (→ lesson 11, → lesson 12)
- Cost of bad context compounds along the adoption curve: tab-complete (instant check), doom loops (correct and correct), parallel agents (review tax), background agents (silent). Like shift left: catch it early. (→ lesson 48, → lesson 16)
- The curated-context trap: markdown files that the agent searches; they need distribution, they rot, and nobody has the taste to curate for the whole company. (→ lesson 12)
- The connector plateau: description quality decides whether a tool is called at all, and "satisfaction of search": the agent stops at the first plausible answer, so last night's chat that says "do A, not B" is never found behind an old architecture record. "Access to information is not understanding." (→ lesson 10, → lesson 15)
- What sits below the waterline: code that compiles but ignores the rollout rule or the feature switch. (→ lesson 25, → lesson 26)
- Conflicts need a rule: which is right, the old diagram or last night's thread? And permissions must hold, so a secret project does not leak into an answer. (→ lesson 11)
- Questions like "open PRs I worked on last week about authentication" need queries, not only text search. (→ lesson 15)
## Evidence and numbers
- Same prompt, same model with and without the context engine: "about 21 million tokens without and 10.8 million with" [00:09:00] (fact candidate? vendor test, one task; use as an illustration only)
- "50% fewer tokens, faster triage, better answer quality" [00:09:47] (vendor claim)
## Against the course
- Lesson 15 praises finding it when needed; this talk adds the failure of search: the first hit wins. Lesson 15 could add "the agent stops at the first plausible answer".
## Usable material
- DIAGNOSIS: the agent reads the architecture record, ignores the later thread that reverses it; first wrong point is the retrieval step.
- Prediction: "Two sources disagree: an old design record and a newer chat. Which does the agent follow?"
- Non-code: a sales agent quoting a price list that was replaced by a later email.
- Pitch; the numbers are vendor-run. Keep the lesson use to the failure modes.
