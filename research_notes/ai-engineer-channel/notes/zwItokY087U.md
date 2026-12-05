# 10x Development: LLMs For the Working Programmer - Manuel Odendahl
- id: zwItokY087U · url: https://www.youtube.com/watch?v=zwItokY087U · date: unknown · minutes: 75 (workshop)
- speaker / org: Manuel Odendahl, principal engineer (independent)
- substance: 3 (personal technique set; one strong idea: split work into small language-translation steps)
- lessons: 53
## Gist
He treats a model as a translation engine between kinds of language, not as something that reasons: so he splits a job into small steps, each a transformation from one text to another (meeting transcript, then topics, then details per topic, then action items, then issues as YAML, then a script). He uses no agents; he works one prompt at a time, edits the model's earlier output instead of arguing with it, and starts fresh conversations often.
## Ideas the course can use
- Decompose a job into translation steps with a checkable output each; one shot over a 28-page transcript fails, the same job in small steps works. (→ 42, 25 style lessons on splitting work)
- Put a formal middle form (YAML list with title, owner, tags) between fuzzy text and a script. Software then acts on it; a person looks at it "before you press fire". (→ 49 gate)
- Name things in the domain's words: a variable called "year-over-year revenue" makes the model use finance text. Context is language. (→ context lessons)
- Edit the bad answer instead of correcting it in chat; clear the context after three or four prompts; keep a summary of the work as a note to hand on. (→ context lessons; compaction)
- Know when to step away: if it does not work in about 10 minutes, do it by hand or return later. He still falls into rabbit holes. (→ NEW: stop rule for a loop; cost lessons)
- Generating is cheap, so people lose track: "I generated seven programs. What am I going to do with that?" and wrote the same 5,000-line tool three times. (→ 48 review is the bottleneck)
- Fundamentals stay (how a real-time system works, so you see when the model is wrong); API details can be forgotten. (→ 53 people who can still explain)
- Humans still read the output, so what is good for people (clear readme) is good for the model. (→ 53)
## Evidence and numbers
- "I write 5,000 lines of code an hour and then I throw them away" [01:14:08] (his own claim; it also says he cannot bring this into a team).
- "if it doesn't work within 10 minutes don't force it" [01:06:06] (rule of thumb).
## Against the course
- He uses no agents ("zero-shot everything") and trusts one-person judgment; the course assumes a factory with gates. He admits he does not know how to bring his way into a team (lesson 53 nuance: single-person speed does not transfer without shared process).
- Role-play prompts (a reality TV code review, "you are the app") are a trick to get conflict; the course would call that a reviewer with a different instruction. Not a factory pattern.
## Usable material
- Non-code: the meeting-to-issues chain works for any minutes: summary, per-topic detail, action list, tickets. A good prediction ("which step fails if you do it in one go?").
- Explanation prompt: why does an edit to the model's earlier answer beat telling it "no, this is wrong"?
- Failure story: three copies of the same big tool because nobody kept a list (small; for lesson 53 people who understand the work).
