# The Adversarial Path to the Personal Assistant: Sumit Agarwal
- id: ckLXb15BnM8 · url: https://www.youtube.com/watch?v=ckLXb15BnM8 · date: 2025-12 (approx) · minutes: 18
- speaker / org: Sumit Agarwal, co-founder, Aaro (personal assistant start-up)
- substance: 3 (a product pitch, but its three engineering rules are plain and useful for lesson 15)
- lessons: 15, 16 (the batch tags 20 and 52 do not fit; see below)
## Gist
A personal assistant built on the user's own data: they pull data out of services that do not offer easy export ("adversarial ETL"), build a profile per source, and answer with that profile as context. Demos compare generic answers (travel, morning routine) with answers tuned to the user's purchases and calendar. He closes with three rules for building with models.
## Ideas the course can use
- Rule one: avoid the model where a cheap deterministic step works. Example: an exercise log had start and end times, no duration column; the model first called it "unknowable"; the team wasted prompt budget hinting; subtracting two columns is trivial in code. "Use the LLM last". (→ 15, 7)
- Rule two: "search is still king": do not embed raw data and hope. Turn raw records into a refined profile and let the model reason on that, going to raw data only when needed. Answer as close to the model as possible. (→ 15, 16)
- Rule three: give the right data at the right time; too much data in the pipeline overwhelms and complicates it. (→ 15)
- Generic versus personal: the same prompt gets a personal answer when the profile is in context; "20 questions" is the failure of an assistant that asks for the profile instead of having it. (→ 16)
- Profile, not intake form: a profile derived from data and editable by the user; it contains errors (a child placed in kindergarten, too young). Keep edit rights with the user. (→ 16, 53)
- Hold both calendar entries until a source confirms one; a scheduled monitor will remove the wrong one later. (→ 45)
## Evidence and numbers
- Raised "$16 million" [00:01:30]; marketing, not for lessons.
## Against the course
- Contrasts with the course's general line of "let the model do the work": here the rule is to keep the model out of work that code does well. Check lessons 7 and 15.
- Privacy: the approach pulls a user's data from services by scraping and automated downloads; a data-protection reader may object. Not a course claim; do not copy the method.
## Usable material
- Diagnosis: an agent says it cannot know the run length because there is no duration column. First wrong step: model asked to do arithmetic that a derived column would give.
- Non-code: a finance agent asked to total monthly spend from raw bank lines; precompute categories first.
