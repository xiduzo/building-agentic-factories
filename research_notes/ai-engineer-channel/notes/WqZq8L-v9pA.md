# What Data from 20m Pull Requests Reveal About AI Transformation — Nick Arcolano, Jellyfish
- id: WqZq8L-v9pA · url: https://www.youtube.com/watch?v=WqZq8L-v9pA · date: unknown (data from June 2024 to about mid-2025) · minutes: 18
- speaker / org: Nicholas Arcolano, head of research, Jellyfish (engineering analytics)
- substance: 5
- lessons: 47, 48
## Gist
From about 20 million pull requests, 200,000 developers and 1,000 companies, he reports how adoption, throughput and side effects move together. Strongest findings: more adoption goes with about double the PRs per engineer, but only where code is not spread over very many repos; in the most spread-out setups there is no gain. He sees no clear quality damage yet, and autonomous agents are still a tiny share of merged work.
## Ideas the course can use
- Adoption is the first thing to fix: "you're not going to see gains until you get folks using these tools at scale" [00:10:42]. Measure it as the share of coding time that uses AI tools. (→ 48)
- Throughput and speed: about 2x PRs per engineer from zero to full adoption; median cycle time (first commit to merge) about 24% shorter. (→ 48)
- Side effect: PRs about 18% larger, mostly new lines in the same files, not more files. (→ 48)
- Quality: no statistically significant link between adoption and bug tickets created or reverts; more bugs resolved because teams point AI at well-scoped, verifiable bug tickets. "No smoking gun on quality yet." (→ 41, → 48)
- Where gains vanish: architecture. Count active repos per engineer per week (scale-independent). Centralized and balanced setups show about 4x, distributed about 2x, "highly distributed" almost no gain, even slightly negative. Reason he gives: tools work best one repo at a time, and the links between repos are "locked in the heads of senior engineers". (→ 46, → 15)
- Counting PRs in absolute terms misleads (distributed setups need more PRs for the same work because of migrations); track the change. (→ 48)
- Fully autonomous agents are early: about 44% of companies tried them in three months, mostly as trials, under 2% of merged PRs. (→ 53, → 42)
- A "50% or more of code written with AI" share went from about 2% of tracked companies to nearly half in a year; he doubts lines of code as a metric. (→ 48)
## Evidence and numbers
- Dataset: "about 20 million pull requests ... 200,000 developers ... around a thousand companies", June 2024 to now [00:01:34] (vendor data; fact candidates need source and date).
- Median company adoption about 22% last summer, "close to 90%" now [00:03:07].
- "44% of companies have done anything with autonomous agents ... in the past 3 months"; "less than 2%" of merged PRs [00:04:38].
- "a 24% decrease in cycle times", "18% larger" PRs, about "2x" PR throughput, "4x" for centralized and balanced architectures [00:06:10 to 00:13:49].
## Against the course
- Complements the Postman and Sourcegraph talks (context across repos is the limit). Counter-note to claims of automatic large gains: the gains depend on how work is organised.
- If the course implies autonomous agents are the main mode today, this says interactive tools drive nearly all gains so far (data is from mid-2025, so check how old this is).
## Usable material
- Prediction: "Two companies adopt AI the same amount. One keeps code in one repo, one in forty. Which gains more?" Lever: dial the number of repos and see the throughput gain fall.
- Diagnosis seed (data-based, not a story): a team with high adoption and no gain; the fault is in the shape of the system, not in the people.
- Non-code analogue: a policy library split over many documents that no one cross-references.
