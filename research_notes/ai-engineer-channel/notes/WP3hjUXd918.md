# Context Engineering in 2026 — Louis-François Bouchard, Omar Solano & Samridhi Vaid, Towards AI
- id: WP3hjUXd918 · url: https://www.youtube.com/watch?v=WP3hjUXd918 · date: n/a (not in meta) · minutes: 63
- speaker / org: Louis-François Bouchard, Omar Solano, Samridhi Vaid, Towards AI (a course business, with an AI tutor)
- substance: 5
- lessons: 3, 11, 15, 16, 31, 47
## Gist
A team ran measured experiments on the context of their own tutor bot. Their defaults (clear old tool results, summarise at a threshold) were "unproven" and lost to the plainest strategy: keep the whole history. The reason is cost, not taste: providers charge far less for tokens they have already seen, and any compaction rewrites the history and breaks that discount. The result flips only when the history no longer fits the window. Closing rule: do not compact by default; name the constraint first.
## Ideas the course can use
- Two problems: the window is finite and quality drops as it fills; the model is stateless, so context management (in a session) and memory (across sessions) are separate jobs. (→ lesson 2, → lesson 16)
- Cheap compaction first (no model): truncate outliers to head and tail with a "truncated" note so the model can call the tool again; sliding window; clear old tool results. Then paid compaction: selective retention, rolling summary, full summary and reset. (→ lesson 16)
- Caching versus compaction: a rewritten history cannot use the cached prefix, so it pays full price. Compaction pays only if it shrinks the context by a large factor. "Summarisation is potentially a trap." (→ lesson 3, → lesson 16)
- Clearing tool results made the agent fetch them again: more calls, more cost, less recall. (→ lesson 16)
- Summaries lose exact details (setup, errors tried): recall 95% with full history versus 32% after summary. (→ lesson 16)
- Dense (meaning) search alone lost facts buried in long text, while keyword search found them; hybrid search is the fix. (→ lesson 15)
- Offload instead of delete: notes as linked chunks with a small index (about 450 tokens) that the agent scans, then opens chunk, then raw file. Smaller skills that refer to each other. (→ lesson 15, → lesson 13)
- Give the agent a browsable file tree on top of retrieval: added nothing for their questions, and was slower. A tool you add must be tested. (→ lesson 15, → lesson 31)
- Method: presets, tasks, runs, bundles; code checks for retrieval, a model judge for facts; "gate" check that compaction really fired; log tokens, cache hits, cost, time to first token on every turn. (→ lesson 31, → lesson 51)
## Evidence and numbers
- "Not touching the context was actually the best strategy" for recalling a fact over turns [00:44:15] (fact candidate: plain history beat six compaction presets on one tutor workload; own test)
- Recall "95% ... versus 32%" with summary [00:51:06] (fact candidate, small test)
- Cache price: "up to 50 times cheaper" on one provider [00:16:04]; need to compress "more than 50 times" for compaction to pay [00:17:00] (fact candidate for lesson 3; provider-specific, ages fast)
- "97% of the tokens were cached", and the run that sent the most tokens was cheapest [00:52:46]
- Dense search at 400k tokens: "0% recall" versus keyword "100%" [00:58:27]
- "No context rot up to 800k tokens" for single distinctive facts; ambiguous facts "dropped to half" [00:53:54]
- Eval cost "over $500", about $600 [00:43:23, 00:46:41]; local model with 32K window "stuck at 33%" [01:00:06]
## Against the course
- Lesson 16 (compaction, notes, resets) and lesson 2 (attention budget) imply that less in the window is better. This talk finds that, for a cached provider and a history that fits, more is cheaper and recalls better. Lesson 3 should carry the link: caching makes length cheap, compaction breaks it. Must say it is one workload and one test.
## Usable material
- Lever (strong): history length and compaction threshold vs cost per turn, recall, and cache share, with a window limit that flips the result.
- Prediction: "You summarise every 30,000 tokens to save money. What happens to the bill?" (it can rise)
- DIAGNOSIS: tutor forgets the student's error message; first wrong point: the summary step, which dropped the detail.
- Non-code: a support assistant that keeps a customer's earlier answers.
