# AI Writes Code Faster Than Your Team Can Review It
- id: -X3yXTwGs9A · url: https://www.youtube.com/watch?v=-X3yXTwGs9A · date: n/a · minutes: 19
- speaker / org: Andrew Norrish, Sourcegraph (code search vendor)
- substance: 2
- lessons: 48, 30 (also 53)
## Gist
Mostly a vendor pitch with a useful story: AI raises code volume, review becomes the limit, unreviewed code causes more incidents, and on-call engineers inherit code nobody read. He says AI wins on bounded jobs (vulnerability fixes, migrations, incident triage) and that platform teams are well placed to judge it.
## Ideas the course can use
- The story chain: more AI code, larger PRs, review pressure, less real review, more incidents, tired on-call people with no context. (→ lesson 48)
- Incident cost lands on people who never saw the code. (→ lesson 53)
- Bounded domains with full context work best. (→ lesson 8 or 46)
- Platform teams double as a measure of AI quality via incidents. (→ lesson 53)
- Examples: a security-report triage workflow; a root-cause agent that finds the deployed branch, then the commit and author, then reverts or triages. (→ NEW: an incident-response station)
## Evidence and numbers
- "Almost twice the number of PRs" merged and PRs more than double the size, developers spend "almost twice as much time" on review [00:07:53] (attributed to "some organizations"; no source named).
- Almost half of developers "don't always verify" AI code [00:08:34] (survey, unnamed).
- Comprehension of code declines (attributed to Anthropic) [00:09:14].
- Customer with "5,000 developers" built a root-cause agent [00:16:15].
- Two-thirds of code by AI by 2027, claimed [~00:06:30]. Weak: no source given on stage.
## Against the course
- None found. Statistics lack sources; do not turn them into facts without checking.
## Usable material
- DIAGNOSIS: an outage traced to a merged AI change nobody read; first fault is the review step skipped under volume pressure.
- Non-code: security reports triaged by an agent before a human sees them.
