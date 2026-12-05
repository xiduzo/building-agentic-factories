# Can Your AI Analyst Keep a Secret? - Aaron Linsky, Bridgewater & Nikhil Benesch, turbopuffer
- id: u_jvuCjuvEk · url: https://www.youtube.com/watch?v=u_jvuCjuvEk · date: unknown (meta.json has no date) · minutes: 18
- speaker / org: Aaron Linsky, head of product engineering at an investment firm (Bridgewater); Nikhil Benesch, CTO of turbopuffer (a search engine vendor); the auto-transcript gives the second speaker's name differently
- substance: 3 (one clear idea: search must respect each reader's permissions before ranking; the second half is search-engine internals)
- lessons: 20, 52
## Gist
An AI analyst searches public documents, which everyone may see, and private ones, where each document has its own permission set. The permission check must be part of the search itself. Checking after the search ("post-filter") returns too few results for a user who can see little; checking first and scanning ("pre-filter") is too slow at scale. The fix is to combine the two. The investment-firm side shows why: an index of about 100 million documents, from many sources with different access terms, read by both people and agents.
## Ideas the course can use
- Public data has one answer for everyone; private data has an answer per reader. The agent's reach depends on who asked. (→ lesson 20)
- Filter before you rank, not after: post-filtering throws away most of what you found and leaves a user with a thin or empty answer ("poor recall"), and the user may know a document exists. (→ lesson 20)
- Pre-filtering alone is too slow if the user can see half of the data. Use both: narrow by what the person may see, then search near the question. The simple version: skip any group of similar documents that the person may not read at all. (→ lesson 20)
- Permissions come from outside agreements too: each of 135 outside sources has its own terms, so not all staff may read all of it. (→ lesson 52)
- New output returns to the same store, so what the agents write also needs permissions. (→ lesson 20, 16)
- A learning loop in five steps (see the world, hypothesise, investigate, systematise, run daily) with machines now moved to the centre. A non-code factory story. (→ NEW: investment research as a worked factory)
## Evidence and numbers
- Index of "about 100 million documents", "135 different external sources" [00:03:08] (fact candidates: size of an enterprise knowledge store; company claim)
- "450 million vectors... 120 millisecond searches. That's the P90 latency" [00:15:23] (fact candidate: permission-aware search at scale can stay fast; vendor claim)
- Naive full scan of 100 million documents "5 seconds" in memory, "a minute or more" from cold storage; people want about "100 milliseconds" [00:07:39] (illustrative napkin math)
- A first version without the vendor "fell over" as documents grew [00:06:08]
## Against the course
- None found. It is a technical talk and adds detail to lesson 20 rather than contradicting it. Keep vendor and the vector-search internals out of lesson text.
## Usable material
- DIAGNOSIS: an analyst agent returns a summary that uses a report the asker may not see. First wrong place: permissions applied after retrieval, or not at all.
- DIAGNOSIS: two users ask the same question; one gets thin results. First wrong place: post-filtering after ranking.
- PREDICTION: a user may see 1% of documents. Post-filter or pre-filter: which returns a fuller answer?
- Non-code: research libraries with licensed material; legal discovery; HR files.
