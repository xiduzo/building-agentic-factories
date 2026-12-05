# AI Coding Agents Are Breaking Big Codebases — Dan Adler, Sourcegraph
- id: Bdrs3uAX0_M · url: https://www.youtube.com/watch?v=Bdrs3uAX0_M · date: unknown · minutes: 12
- speaker / org: Dan Adler, CEO, Sourcegraph (code search and batch changes)
- substance: 2
- lessons: 46, 48
## Gist
A pitch with a clear point: most software lives in big, old code bases of thousands of repositories, and agents that write more code faster make them decay (different standards in different places, duplicated code, brittle links between services, new vulnerabilities). Agents search by grep; a map of the code base is infrastructure they lack.
## Ideas the course can use
- Output volume is the problem for owners: "a tidal wave of code" to review, and reviewers are exhausted. (→ 48)
- Decay signs from many agents writing alone: coding standards that differ by place, a library exists but the agent does not know and writes its own, cross-service links grow brittle. (→ 46, → 15)
- "Understanding is a context problem. You can't grep what you literally cannot see." Instruction files that describe the repo "barely move the needle" for very large code bases (his claim). (→ 46, → 15)
- A fleet-wide change: one prompt, run across hundreds of repositories, use the agent where judgment is needed and a fixed script where it is not, track that 100% of the places are covered, wait for CI and review comments. (→ 46, → 37, → 44)
## Evidence and numbers
- "72% of software industry employment is in companies with more than 500 people" [00:00:01] (unsourced; fact candidate only with a source).
- An early user patched a config risk on two repos, then the tool found "80 other potential vulnerabilities" elsewhere [00:10:44] (vendor testimonial).
- A bank leader: "I have 90,000 repositories to make it in" [00:06:08].
## Against the course
- He says repo-description files do not help at big scale; a lesson that teaches such files as the main context tool should be framed as "fine for one repo".
## Usable material
- A quoted worry from a car maker's technology leader, used as an opening: a developer said "I don't know what this code does. AI wrote it for me." [00:04:38]. Could open a diagnosis on ownership of generated work. Second-hand, not first-hand.
- Non-code analogue: the same shape holds for a policy library across hundreds of documents.
- No first-hand failure story. Pitch.
