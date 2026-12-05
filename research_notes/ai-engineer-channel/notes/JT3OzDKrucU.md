# Combine Skills and MCP to Close the Context Gap — Pedro Rodrigues, Supabase
- id: JT3OzDKrucU · url: https://www.youtube.com/watch?v=JT3OzDKrucU · date: n/a (not in meta) · minutes: 18
- speaker / org: Pedro Rodrigues, AI tooling engineer, Supabase
- substance: 4
- lessons: 10, 13, 14, 31
## Gist
A tool connection gives the agent hands; it does not give it know-how. Supabase wrote a skill (one document) for a product where mistakes are costly, and tested it with evals. Their test: the same agent, same task, with the tool connection only and with the connection plus the skill. Only the second built a safe database view. Three rules for writing a skill: do not duplicate your docs, whatever can be skipped will be skipped, be opinionated.
## Ideas the course can use
- Tools and skills do different jobs: tools are access, skills are guidance. "The bottom line is not the context, it is the guidance." (→ lesson 10, → lesson 13)
- What a skill must carry: security pitfalls the model misses, fresh facts newer than its training, and your preferred workflow. (→ lesson 13)
- If something can be skipped it will be skipped: agents rarely load a second reference file, almost never a third. Put what must not be missed in the main skill file; they moved a security checklist from a reference file into it after the agent missed it. (→ lesson 13, → lesson 15)
- Point to the one source of truth (your docs) instead of copying it; be insistent that the agent goes and reads it. Exposing docs as a file system that the agent can browse. (→ lesson 15, → lesson 14)
- Be opinionated about workflow: change the schema freely in development, run the advisor, fix, and only then write the migration, so the agent does not write a migration on every change. (→ lesson 14)
- A skill is a document you can test: evals on six scenarios, four agents from two vendors, three conditions (nothing, tools only, tools plus skill). (→ lesson 31, → lesson 51)
- Distribution of skills is unsolved: packaged in repos, plugins differ by harness. (→ lesson 13)
## Evidence and numbers
- Skill plus connection "outperform any other conditions on every model that we tested" [00:12:02 to 00:13:00]; six scenarios, four agents, three conditions (fact candidate: skill plus tools beat tools alone in one vendor's test; small and self-run)
- Without the security flag, a view over a table with row rules "will bypass the RLS" and expose data [00:03:35 to 00:04:33] (example of a silent, costly mistake; keep product terms out of the lesson text)
## Against the course
- Lesson 15 says find it when needed. Here the lesson is the limit of lazy loading: agents skip files, so critical rules must be always loaded. Add this to lesson 13 or 15 as a tension.
## Usable material
- DIAGNOSIS: the agent has the tool connection, builds a view that exposes every user's rows; first wrong point is the missing guidance, not the tool call.
- Prediction: "A rule sits in the third reference file. Does the agent read it?"
- Lever: where a rule lives (main file, reference file, docs) vs how often the agent follows it.
- Non-code: a campaign agent with access to the mailing tool but no rule on consent lists.
