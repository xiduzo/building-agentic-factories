# Skill Issue: How We Used AI to Make Agents Actually Good at Supabase — Pedro Rodrigues, Supabase
- id: GmAQKINjv1E · url: https://www.youtube.com/watch?v=GmAQKINjv1E · date: unknown · minutes: 78
- speaker / org: Pedro Rodrigues, AI tooling engineer, Supabase (workshop titled "Level up your skills")
- substance: 4
- lessons: 13, 14, 10, 26, 28, 51, 18
## Gist
A live workshop. An agent is asked to add a company-wide report as a database view, says it works, and the page shows data. But everyone, including an ordinary employee, can see everyone's salaries: the view skipped the access rules of the tables. A short skill that names the missing flag fixes that. Then he shows a first with-and-without evaluation of the skill, and the evaluation itself gives a wrong result because it checked the wrong thing.
## Ideas the course can use
- The agent's "it works" and a visible result are not proof. The view appeared and the data showed, but the access rule was silently bypassed. A check must test who can see what, not that something shows. (→ lesson 26, lesson 18, lesson 20)
- Failure from missing product knowledge, not from poor reasoning: the model's training did not include one specific rule, and the fix is a small skill, not a better model. (→ lesson 13, lesson 14)
- Tools versus skills: a connector gives an agent the means to act (and holds the credentials, so the agent never sees the token); a skill tells it how to use that means well. "You should use both." (→ lesson 10, lesson 13)
- Loading on demand: only the name and description are in the window at the start; the body loads when chosen; files it links load later. The speaker likens it to a book with an index. (→ lesson 13)
- Triggering is not guaranteed. Three ways: hope the description matches; name the skill in the request; call it by command. A fix for weak triggering is to test prompts where it should and should not load, then reword the description. A verb such as "use" at the start of the description helped in his tests (one person's finding, not general). (→ lesson 13, lesson 14)
- Eval loop mirrors test-first work: define what good means, write the skill, run scenarios, grade, repeat. Compare two conditions: with the skill and without it. (→ lesson 51)
- Evals can be wrong too: his check looked in the wrong place, so the with-skill run "failed" and the without-skill run "passed" although the outputs were the same. Reading the outputs found it. (→ lesson 31, lesson 28)
- The hardest part of an eval is choosing scenarios that cover the real uses. (→ lesson 51)
- In production, treat skills like documentation: update them with the product, remove the ones nobody loads, install only what a job needs. (→ NEW: governing a skill library; → lesson 53)
## Evidence and numbers
- One skill used about "1.3 thousand tokens" in his window, with several skills and servers installed [00:52:32] (illustration only)
- The production tool set he names: about 29 tools; the local one 20 [00:25:19] (ages fast)
- Progressive disclosure "was something no one was talking about 6 months ago" [00:46:09] (opinion)
## Against the course
- None found. It supports lesson 12's claim that advice is not enforcement: the data-access rule had to come from a skill and a check, not from the agent's judgement.
## Usable material
- DIAGNOSIS (strong, non-code twin available): a performance-review report is built for HR; it shows correct totals; a manager and an ordinary employee can also open it. Fault is where the report is created (it ran with its creator's rights). Non-code twin: a spreadsheet of salaries shared with a link that "works".
- Prediction: "The agent says the report works and shows data. What do you check first?" (who can see it).
- Explanation prompt: "Why did the eval say the skill failed when both outputs were the same?"
- Recall: tools give means, skills give know-how.
