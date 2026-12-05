# Building agent fleet architectures your CISO doesn't hate — Lou Bichard, Gitpod
- id: d9rsC6_VLoA · url: https://www.youtube.com/watch?v=d9rsC6_VLoA · date: unknown · minutes: 14
- speaker / org: Lou Bichard, field CTO, Gitpod
- substance: 2 (vendor architecture story; one general pattern: where the code and data run)
- lessons: 52, 22, 18
## Gist
A vendor of secure dev environments tells how its product moved from hosted multi-tenant, to self-hosted, to a "runner" that sits in the customer's own cloud while the vendor keeps only metadata. Agents run in the same environments with the same access as a human developer, and every action is audit logged because the platform is API first. The lesson for a buyer: ask where the agent runs and where code and data live.
## Ideas the course can use
- Split the system in two planes: the part that touches secrets and source code runs in the customer's network; the vendor keeps only low-value metadata (user ids). A buyer's question is "what leaves my network?" (→ 52)
- An agent needs the same things a developer needs: source, internal systems, a database. So it gets a developer-grade environment, and the access of that environment is its blast radius. (→ 52, 22)
- Design the platform API-first so that every action is logged; agent tasks then inherit the audit log for free. (→ 53)
- Fewer variants lower the cost to run: the vendor picked one cloud and one simple runner (a single container) instead of portable Kubernetes. (→ NEW: simple deployment shape as a security feature)
## Evidence and numbers
- "developers actually work inside of Gitpod for around 37 hours a week" [~00:01:30] (vendor claim; weak).
- "we had a ton of crypto mining and abuse" on the free multi-tenant version [~00:03:30] (what free compute attracts).
- The runner is "a single ECS task ... single figures of dollars" a month [~00:06:30] (vendor cost claim).
## Against the course
- None found. It nuances lesson 22: the sandbox is chosen by who owns the network, not only by file and network rules.
## Usable material
- Failure story (small): free compute without limits drew crypto mining. Could be a clue in a diagnosis on "no limit on who may run work".
- Non-code: a report agent that must read client files: run it inside the client's account, not the vendor's.
- Prediction idea: "the vendor keeps only user ids; which loss hurts the customer most?"
