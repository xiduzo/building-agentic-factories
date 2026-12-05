# How to Fail at AI Strategy: Hamel Husain & Greg Ceccarelli
- id: 89aQ7T6cMwA · url: https://www.youtube.com/watch?v=89aQ7T6cMwA · date: unknown · minutes: 17
- speaker / org: Hamel Husain (ML consultant) and Greg Ceccarelli (executive, AI startup)
- substance: 3 (a satire built by inversion; the advice behind it is solid but without data)
- lessons: 53, 31, 51
## Gist
A tongue-in-cheek guide to failing: split teams into silos, fake the diagnosis, hide behind jargon, give work to people with no context, throw tools at problems, trust off-the-shelf metrics, and never look at data. Read in reverse, it says: involve domain experts, name the real problem, look at the data yourself, and measure what matters to users.
## Ideas the course can use
- Jargon keeps the domain experts out: calling a prompt "an agent" kept the mental health experts out of the room; "RAG" and "prompt injection" hide plain ideas ("give the AI the right context", "users can trick the AI"). The people who know the customer should write the instructions. (→ 53, 42)
- Tool thrown at every problem: a retrieval fails, so buy a new vector store; an agent fails, so swap framework; fine-tune "without any measurement". Look at the failure first. (→ 31, 51)
- Generic metrics (cosine similarity, BLEU, ROUGE, a dashboard of every off-the-shelf score) that do not track outcomes or real failure modes; "hoarding random metrics until one goes up and to the right". (→ 51)
- "Avoid looking at data": the leader should look at real runs; put the data where domain experts can read it (a spreadsheet or Airtable, not a system only engineers can use). (→ 31)
- Never skip beta tests: shipping untested chat bots to customers is the failure. (→ 49)
- Evals are not "a vendor problem". (→ 51)
## Evidence and numbers
- None. Quoted advice only, e.g. an inverted rule from Munger "invert, always invert" [00:00:00]. Book "same material coming out February 27th" (year not said).
## Against the course
- None found. It matches lessons 31 (read the runs) and 51 (evals for your own factory). It adds domain experts' access to the data as a design need.
## Usable material
- Explanation prompt: list three plain-words replacements for "agents", "RAG" and "prompt injection" for a non-engineer.
- Prediction: "Retrieval returns the wrong documents. First move?" (read twenty failing cases; do not buy a tool).
- Non-code: a mental-health review team that cannot see the transcripts because the system is engineer-only.
- No first-hand failure story with details (one client example of the jargon effect).
