# The Last Human Code Review: Building Trust in AI-Generated Code — Itamar Friedman, Qodo
- id: s-aixZYJG4c · url: https://www.youtube.com/watch?v=s-aixZYJG4c · date: unknown · minutes: 19
- speaker / org: Itamar Friedman, Qodo (CEO, co-founder)
- substance: 3 (a clear argument for context over model, wrapped in a vendor vision)
- lessons: 30, 48
## Gist
Review has two jobs: check quality, and spread alignment and learning from seniors to others. He says the models are no longer the limit; the limit is context: rules, standards, past outages and the contracts between services, most of which sit in people's heads. A team can drop the human review step only after it has written this context down in a form that both people and agents can read.
## Ideas the course can use
- Review has two jobs, validation and alignment/learning. If you automate it, say which job you keep. (→ 30)
- Context is the limit, not the model: without it even a strong model says "did you consider error handling?", which is sometimes critical and sometimes not. (→ 30, → 20)
- Rules are spread across agent files, skill files and tools, each team with its own version; the same agent may write and review. No single governance layer. (→ 44)
- Write for two readers: a trace a person can audit ("12 rules used, 4 broken, with links") and a note an agent can act on. (→ 30)
- Readiness test: count human comments per pull request; when about a hundred in a row get no human comment, the review is ready to automate. (→ 48)
- Gradual auto-approve and auto-block: add blocking rules and approving rules step by step. (→ 49)
- A graph of services with the contract on each edge lets review catch "service one changed its contract and broke service two" and two open changes that will collide. (→ 30)
- Two groups of leaders: "every line trusted by a human" versus "push and fix fast". Your stance sets which tools you need. (→ 48)
## Evidence and numbers
- "benchmarks for code review did not change a lot throughout the latest model" [00:05:20] (speaker's claim from a lab visit; weak as a fact)
- Goal stated: "2027 ... zero outages, zero bugs in production, at least the critical and the high ones" [00:18:04] (vendor aim, not evidence)
## Against the course
- Mild: if a lesson says "better models give better review", he says context gives more. He also says the human review will go, which fits lesson 48 only if the gate stays by consequence (lesson 49).
## Usable material
- Diagnosis idea: a change passes review, then breaks another service. The first wrong step: the reviewer saw only the diff, not the contract between the two services.
- Non-code: a campaign review by an agent that does not know the brand rules used last quarter after a complaint.
- Explanation prompt: why does "tribal knowledge" block automation of review?
- Lever idea: number of rules the reviewer can see against share of comments people still add by hand.
