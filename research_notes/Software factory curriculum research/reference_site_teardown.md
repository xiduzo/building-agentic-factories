# Reference site teardown: "System Design — an interactive course" (designed-to-scale.vercel.app)

Researched 2026-12-04. Method: downloaded the HTML, the single JS bundle, the CSS and two translation chunks, and read them statically (nothing was executed locally). Rendered the live app in Obscura 0.2.7 over CDP for screenshots.

Source shorthand used below:

- **[HTML]** = https://designed-to-scale.vercel.app/
- **[JS]** = https://designed-to-scale.vercel.app/assets/index-BjdPFbgR.js (main bundle; all English lesson data and all app code)
- **[CSS]** = https://designed-to-scale.vercel.app/assets/index-D3X9mk_0.css
- **[NL-lesson]** = https://designed-to-scale.vercel.app/assets/load-balancing-Dc8c4D_j.js (Dutch strings for one lesson)
- **[NL-ui]** = https://designed-to-scale.vercel.app/assets/ui-B3307ytf.js (Dutch UI strings)
- **[Render]** = the live app rendered in Obscura; screenshots in `screenshots/`

Screenshots (all 1672x920, the app's own design size):

| File                                                    | Shows                                                                                                       |
| ------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| `screenshots/01-load-balancing-step1.png`               | Lesson shell, step 1 "Problem": one hot server, red metric tiles, "Watch out" callout                       |
| `screenshots/02-load-balancing-step6-health-checks.png` | Step 6 "Technique": dead server greyed with red X, "What changed" list, goals ticking off                   |
| `screenshots/03-load-balancing-step12-recap.png`        | Recap step: takeaways checklist, "Coming up" callout, next button names the next lesson, lesson marked done |
| `screenshots/04-url-shortener-step9.png`                | Whole-system lesson: cache, API servers, ID blocks, partitioned key-value store cylinders                   |
| `screenshots/05-consistent-hashing-step4.png`           | The hash-ring entity type                                                                                   |
| `screenshots/06-transactions-step5.png`                 | A non-traffic lesson (seat booking)                                                                         |
| `screenshots/07-napkin-math-step3-with-card.png`        | A "panel" card docked in the diagram ("PEAK TRAFFIC: 2,300 x 3 ≈ 7,000 req/s")                              |
| `screenshots/08-queues-step5.png`                       | Queue entity                                                                                                |
| `screenshots/09-design-chat-step6.png`                  | Advanced whole-system lesson                                                                                |
| `screenshots/10-dark-caching-step3.png`                 | Dark theme                                                                                                  |

Rendering caveats (Obscura, not the site): JetBrains Mono did not load, so screenshots show a fallback monospace; a grey textured rectangle at top-left of the sidebar is a rendering artefact; some pill labels clip their first character. Obscura lacks `SVGGeometryElement.getTotalLength()`, which the diagram engine needs, so I injected a small page-side polyfill (`getTotalLength`/`getPointAtLength`) before load; without it the diagram and step panel froze after the first step. Overlays (search dialog, language menu, toast) and the narrow "stack" layout did not render correctly in Obscura, so those are documented from code only and have no screenshot.

---

## 1. What is the complete course outline (modules, lessons, duration, difficulty, step counts, subtitles, step titles)?

### Takeaway

The course is 9 modules, 40 lessons, 445 steps and about 482 minutes (roughly 8 hours) of stated lesson time; all 40 lessons are fully authored in the bundle. Every lesson carries the same metadata (id, title, one-line summary, minutes, level, 3-5 metric tiles, a legend, 5 learning goals, 8-14 steps), and every step has a short timeline label, a "chapter" type and a full title.

### Cited Findings

Totals (computed from the lesson objects in the bundle): 40 lessons; 445 steps; 482 minutes; levels are 17 beginner, 20 intermediate, 3 advanced; lesson length ranges 8-15 minutes and 8-14 steps — [JS]

Module colours are part of the data (`color:` on each module, used for the sidebar folder icon): 01 sand, 02 green, 03 violet, 04 orange, 05 blue, 06 teal, 07 rose, 08 olive, 09 slate — [JS]

Sidebar titles are sometimes shorter than the lesson's own title ("Vertical vs Horizontal", "Consensus & Leaders", "Service Discovery", "Sagas & Distributed Tx") — [JS]

Step-chapter abbreviations in the lists below: prob = problem, solu = solution, tech = technique, trad = trade-off, insi = insight, setu = setup, reca = recap. All data in the following outline is from [JS].

**01. Foundations (3 lessons)**

1. **How a Request Travels** — 10 min, Beginner, 10 steps. "Follow one page load hop by hop — and find out where the time really goes." Metrics: DNS lookup, Connect, Request + server, Download, Total.
   Steps: Hit Enter[prob] > Find address[tech] > Connect[tech] > Request[tech] > Fetch data[tech] > Response[solu] > More files[tech] > Slow query[prob] > Far away[prob] > Recap
2. **Latency & Throughput** — 11 min, Beginner, 10 steps. "Two questions about speed — and why busy servers slow down before they're full." Metrics: p50, p99, throughput, utilization.
   Steps: Two numbers[setu] > Busier[prob] > Hockey stick[prob] > Averages lie[insi] > Add capacity[solu] > Distance[insi] > In flight[insi] > Fan-out[prob] > Batching[trad] > Recap
3. **Napkin Math** — 10 min, Beginner, 9 steps. "Turn a product idea into servers and terabytes with math that fits on a napkin." Metrics: daily users, avg req/s, peak req/s, servers, storage/year.
   Steps: The question[prob] > Requests / s[tech] > Peak[insi] > Servers[solu] > Storage[tech] > Bandwidth[tech] > Cache size[tech] > Numbers[insi] > Recap

**02. Scaling (5 lessons)**

4. **Vertical vs Horizontal Scaling** — 11 min, Beginner, 11 steps. "Your one server is melting. Do you buy a bigger one, or more of them?" Metrics: users, requests/s, p95, errors, cost/month.
   Steps: One server[setu] > Viral spike[prob] > Scale up[solu] > The ceiling[trad] > One failure[prob] > Scale out[solu] > Night time[prob] > Autoscale[solu] > Flash sale[prob] > Who routes?[prob] > Recap
5. **Load Balancing** — 12 min, Beginner, 12 steps. "One front door for many servers — and the rules for who gets which request." Metrics: users, requests/s, p95, errors, healthy servers.
   Steps: Hot spot[prob] > Add an LB[solu] > Round robin[tech] > Heavy work[prob] > Least conns[tech] > Health checks[tech] > LB fails[prob] > Standby[solu] > Failover[solu] > By path[tech] > Deploy[tech] > Recap
6. **Stateless Services** — 10 min, Beginner, 10 steps. "Why the next request must work on any server — and where the state goes instead." Metrics: Alice's requests OK, survives losing a server, add servers any time, cost per request.
   Steps: Logged in[setu] > Logged out[prob] > Sticky[solu] > A dies[prob] > Shared store[solu] > Lose one[insi] > Tokens[tech] > Uploads[prob] > Object store[solu] > Recap
7. **Caching** — 14 min, Beginner, 13 steps. "Keep the answers people ask for most somewhere much faster than the database." Metrics: p95, cache hit rate, database CPU, data shown (fresh/stale).
   Steps: DB melts[prob] > Same reads[insi] > Add cache[solu] > Hit rate[tech] > Stale[prob] > Invalidate[solu] > Eviction[trad] > Stampede[prob] > One fetch[solu] > Missing keys[prob] > Bloom filter[solu] > Layers[insi] > Recap
8. **Content Delivery** — 10 min, Beginner, 10 steps. "Copy what everyone downloads to servers near your users — and stop fighting the speed of light." Metrics: London latency, Sydney latency, origin load, hit rate.
   Steps: Far away[prob] > Same bytes[insi] > Edges[solu] > Cold edge[tech] > Old files[prob] > Versioning[solu] > Spike[insi] > Private[prob] > Shield[tech] > Recap

**03. Data & Storage (11 lessons)**

9. **SQL vs NoSQL** — 11 min, Beginner, 10 steps. "Tables, documents or plain keys — what each kind of database is good at, and what it gives up."
   Steps: Tables[setu] > Transactions[tech] > Growing pains[prob] > Documents[solu] > Key–value[tech] > Trade-offs[trad] > Use both[solu] > Search[prob] > Specialists[insi] > Recap
10. **Indexes** — 12 min, Beginner, 11 steps. "Why the same query can take two seconds or two milliseconds."
    Steps: Slow query[prob] > Phone book[insi] > Add index[solu] > Why shallow[tech] > Writes pay[trad] > Column order[tech] > Wildcards[prob] > Selectivity[prob] > EXPLAIN[tech] > Covering[tech] > Recap
11. **Storage Engines** — 14 min, Intermediate, 13 steps. "What a database actually does with your write — and why some are built for reads and others for writes."
    Steps: Two places[setu] > Crash[prob] > Log first[solu] > How sure?[trad] > Checkpoint[tech] > B-tree[insi] > Firehose[prob] > LSM-tree[solu] > Find a key[prob] > Compaction[tech] > Choosing[trad] > Columns[insi] > Recap
12. **Replication** — 12 min, Beginner, 11 steps. "Keep copies of the database on several machines — for more reads and for survival."
    Steps: One DB[prob] > Copies[solu] > Read replicas[solu] > Lag[prob] > Read your writes[tech] > Leader dies[prob] > Failover[solu] > Reports[prob] > Not a backup[prob] > Styles[insi] > Recap
13. **Sharding** — 11 min, Intermediate, 9 steps. "When the data or the writes outgrow one machine, split them across many."
    Steps: Too big[prob] > Split by range[solu] > Hot spot[prob] > Hash it[solu] > Celebrity[prob] > Split key[solu] > Cross-shard[trad] > Add a shard[prob] > Recap
14. **Consistent Hashing** — 10 min, Intermediate, 10 steps. "Add or remove servers and move only a sliver of the data."
    Steps: The problem[prob] > The ring[tech] > Keys[tech] > Add a server[solu] > Remove one[tech] > Uneven[prob] > Virtual nodes[solu] > Replicas[tech] > Cache fleet[insi] > Recap
15. **Unique IDs at Scale** — 13 min, Intermediate, 12 steps. "Giving every row a name nobody else will ever use — without one counter everyone has to queue for."
    Steps: One counter[setu] > Shards collide[prob] > Ticket server[solu] > Blocks[tech] > UUIDs[solu] > Random hurts[prob] > Time first[solu] > Snowflake[solu] > Clock[prob] > Leaks[trad] > Choosing[trad] > Recap
16. **CAP & Consistency** — 12 min, Intermediate, 11 steps. "When the network splits, copies of your data must choose between being right and being reachable."
    Steps: Two regions[setu] > Partition[prob] > Choose C[tech] > Choose A[tech] > Heal[tech] > Clocks[prob] > CAP[insi] > Quorums[tech] > Per operation[tech] > Models[insi] > Recap
17. **Consensus & Leader Election** — 14 min, Advanced, 12 steps. "How a group of servers agrees on one leader and one history — even when some of them can't be reached."
    Steps: One leader[setu] > Split brain[prob] > Majority[solu] > Election[tech] > Commit[tech] > Heal[solu] > How many[insi] > Zombie[prob] > Fencing[solu] > The price[trad] > In practice[insi] > Recap
18. **Transactions & Isolation** — 14 min, Intermediate, 13 steps. "Two people, one seat, the same millisecond. How databases keep concurrent changes correct."
    Steps: Last seat[setu] > Race[prob] > Not enough[insi] > Lock[solu] > Atomic[tech] > Versions[tech] > Levels[insi] > Phantom[prob] > Deadlock[prob] > Constraint[solu] > Slow lock[prob] > Hold[solu] > Recap
19. **Files & Media** — 14 min, Intermediate, 13 steps. "Photos and videos don't belong in your database — where they go instead, and how they get there and back."
    Steps: BLOBs[setu] > It chokes[prob] > Object storage[solu] > Through servers[prob] > Presigned[solu] > In parts[tech] > Processing[tech] > CDN[solu] > Video[tech] > In step[prob] > Lifecycle[trad] > Public bucket[prob] > Recap

**04. Communication (4 lessons)**

20. **REST, RPC & GraphQL** — 11 min, Beginner, 10 steps. "Three ways for programs to ask each other for things — and what each costs a phone on 4G."
    Steps: Contract[setu] > REST[tech] > On 4G[prob] > GraphQL[solu] > The catch[trad] > RPC[tech] > Pagination[tech] > Versions[prob] > Choosing[insi] > Recap
21. **Message Queues** — 12 min, Beginner, 11 steps. "Answer right away, do the slow work later — and never lose a job along the way."
    Steps: Slow upload[prob] > Add a queue[solu] > Spike[insi] > More workers[tech] > Crash[prob] > Acks[solu] > Poison[tech] > Order[prob] > Partitions[solu] > Backpressure[tech] > Recap
22. **Pub/Sub & Events** — 10 min, Beginner, 10 steps. "Announce that something happened, and let whoever cares react — without anyone waiting."
    Steps: Call everyone[prob] > Email down[prob] > Publish[solu] > Queue vs topic[insi] > New subscriber[solu] > Catch up[insi] > Trade-offs[trad] > Outbox[prob] > Replay[insi] > Recap
23. **Real-time Updates** — 11 min, Beginner, 10 steps. "How the server tells you something happened — chat, live scores, notifications."
    Steps: No way in[prob] > Polling[tech] > At scale[prob] > Long polling[solu] > SSE[tech] > WebSockets[tech] > Many servers[insi] > Offline[prob] > Presence[tech] > Recap

**05. Reliability (4 lessons)**

24. **Redundancy & Failover** — 12 min, Intermediate, 12 steps. "Everything fails eventually. Design so that no single failure takes you down."
    Steps: Nines[setu] > SPOFs[prob] > Two of each[solu] > One building[prob] > Zones[solu] > Zone fails[solu] > RTO & RPO[tech] > Chaos[insi] > Bad deploy[prob] > Canary[solu] > Regions[tech] > Recap
25. **Rate Limiting** — 10 min, Intermediate, 9 steps. "Give every client a fair budget, so one runaway script can't take everyone down."
    Steps: Runaway[prob] > Limit[solu] > Token bucket[tech] > Algorithms[tech] > Many gateways[prob] > Back off[tech] > Tenants[prob] > Shedding[tech] > Recap
26. **Timeouts & Retries** — 11 min, Intermediate, 11 steps. "Calling a struggling service safely: give up in time, retry carefully, and know when to stop."
    Steps: Slow call[prob] > Timeout[solu] > Retry[tech] > Retry storm[prob] > Backoff[solu] > Breaker[tech] > Closed[solu] > Idempotency[tech] > Deadlines[tech] > Bulkheads[tech] > Recap
27. **Observability** — 11 min, Intermediate, 9 steps. "Metrics, logs and traces: how to find out what's wrong, where, and why — fast."
    Steps: It's slow[prob] > Metrics[tech] > Alerts[tech] > Logs[tech] > Traces[solu] > Fixed[solu] > Incident[prob] > Post-mortem[insi] > Recap

**06. Architecture (4 lessons)**

28. **Monolith vs Microservices** — 14 min, Intermediate, 12 steps. "One codebase or many services? What each buys you, what each costs, and how to move between them."
    Steps: Monolith[setu] > Growing pains[prob] > Split[solu] > Own data[tech] > Network[prob] > Distributed monolith[prob] > Joins?[prob] > Local copy[solu] > Contracts[tech] > Choosing[insi] > Strangler[tech] > Recap
29. **Service Discovery & Gateways** — 13 min, Intermediate, 13 steps. "How services find each other when instances come and go — and one front door for everyone outside."
    Steps: Config[setu] > Churn[prob] > Registry[solu] > Churn again[insi] > Who balances[tech] > DNS[tech] > Too early[prob] > Ready[solu] > Registry down[insi] > Plumbing[prob] > Mesh[solu] > Gateway[tech] > Recap
30. **Sagas & Distributed Transactions** — 13 min, Advanced, 11 steps. "One action, several services, several databases: how to keep it all-or-nothing without one big transaction."
    Steps: Half a trip[prob] > 2PC[tech] > Blocked[prob] > Saga[solu] > Orchestration[tech] > Choreography[tech] > In between[trad] > Resume[insi] > Undo fails[prob] > Unknown[tech] > Recap
31. **Batch & Stream Processing** — 15 min, Intermediate, 14 steps. "Crunching billions of events: overnight in big batches, or continuously as they arrive."
    Steps: Live DB[prob] > Batch[solu] > Map/reduce[tech] > Skew[prob] > Combine[solu] > Too late[prob] > Stream[solu] > Windows[tech] > Late events[prob] > Lag[prob] > Partitions[solu] > Unique[tech] > Both[insi] > Recap

**07. Security (3 lessons)**

32. **Authentication** — 13 min, Intermediate, 12 steps. "Proving who someone is — without becoming the reason their password leaks."
    Steps: Plain text[prob] > Hashing[solu] > Session[tech] > Reset[tech] > Stuffing[prob] > Slow down[solu] > 2nd factor[solu] > Phishing[prob] > Passkeys[solu] > Use a provider[tech] > Tokens[prob] > Recap
33. **Authorization** — 13 min, Intermediate, 13 steps. "Knowing who someone is doesn't tell you what they may see or do. Checking that, everywhere."
    Steps: Change the URL[prob] > Ownership[solu] > Mass assign[prob] > Row-level[tech] > Roles[tech] > Sharing[tech] > Policy[tech] > Master key[prob] > Least privilege[solu] > Deputy[prob] > On behalf[solu] > Audit[tech] > Recap
34. **Encryption & Secrets** — 13 min, Intermediate, 12 steps. "Protecting data on the wire, on disk, and the keys and passwords your services use."
    Steps: Café Wi-Fi[prob] > TLS[solu] > Expired[prob] > Inside too[tech] > Stolen backup[prob] > At rest[solu] > Rotation[tech] > Leaked key[prob] > Vault[solu] > Tokenize[tech] > End-to-end[tech] > Recap

**08. Shipping (2 lessons)**

35. **Testing** — 12 min, Beginner, 11 steps. "Knowing a change is safe before your users find out — fast tests for the logic, a few slow ones for everything else."
    Steps: Is it safe?[setu] > By hand[prob] > Unit tests[solu] > Test doubles[tech] > Integration[solu] > Contracts[tech] > End-to-end[solu] > Pyramid[insi] > Flaky[prob] > Load & failure[tech] > Recap
36. **CI/CD & Deployments** — 13 min, Intermediate, 11 steps. "Getting every change to production quickly and safely — and back out again just as quickly."
    Steps: By hand[setu] > Friday[prob] > CI[solu] > One artifact[tech] > CD[solu] > Blue-green[tech] > Canary[tech] > Migrations[prob] > Flags[tech] > Measure[insi] > Recap

**09. Whole Systems (4 lessons)**

37. **HLD & LLD** — 8 min, Beginner, 8 steps. "The same system at two zoom levels: the map of services, and the inside of one of them."
    Steps: Two levels[setu] > The map[tech] > Trade-offs[trad] > Zoom in[solu] > LLD decisions[tech] > Contracts[insi] > Top-down[trad] > Recap
38. **Design a URL Shortener** — 14 min, Intermediate, 12 steps. "A first end-to-end design: from a one-line brief to a system that serves billions of redirects."
    Steps: The brief[setu] > Numbers[setu] > First draft[solu] > Hash it?[prob] > Count it[solu] > Guessable[prob] > Cache[solu] > 301 or 302[trad] > Storage[solu] > Clicks[tech] > Abuse[prob] > Recap
39. **Design a News Feed** — 14 min, Intermediate, 12 steps. "Posts from everyone you follow, in 200 ms — and the question of when to do the work."
    Steps: The brief[setu] > Numbers[setu] > Pull[solu] > Wrong side[prob] > Push[solu] > Ids only[tech] > Celebrity[prob] > Hybrid[solu] > Idle users[trad] > Scrolling[tech] > Cache lost[insi] > Recap
40. **Design a Chat System** — 14 min, Advanced, 12 steps. "Twenty million open connections, and a promise: every message arrives, in order, exactly once."
    Steps: The brief[setu] > Numbers[setu] > One server[solu] > Where is Bob?[prob] > Registry[solu] > Store first[solu] > Offline[prob] > Duplicates[prob] > Groups[tech] > Presence[trad] > Gateway dies[prob] > Recap

Chapter-type distribution across all 445 steps: problem 120, technique 106, solution 97, recap 40, insight 39, setup 23, trade-off 20 — [JS]

Callout distribution: "Good to know" (tip) 183, "Key idea" (insight) 112, "Watch out" (warn) 108, "Coming up" (next) 38 — [JS]

### Inferences

- The curriculum arc is: mental model of one request (01) → the classic scale-out story (02) → data, the largest block at 11 lessons (03) → inter-service communication (04) → failure handling (05) → architecture styles (06) → security (07) → delivery practice (08) → three capstone designs that reuse everything (09). Capstones explicitly cross-reference earlier lessons ("Napkin math first (Module 01)", "see _Caching_").
- Lessons chain: every recap's "Coming up" callout names the next lesson and frames it as the next problem ("the database behind all these stateless servers is about to become the bottleneck"). Module-ending recaps say "That finishes Foundations" / "That wraps up Scaling".
- Roughly 27% of all steps are "problem" steps and only 5% are "setup": lessons open on a failure far more often than on exposition. Counted from the data: 20 of 40 lessons open directly with a problem step, the other 20 open with a setup step, and 14 of those 20 put a problem at step 2; no lesson opens with a solution or technique.
- For a software-factory course, the directly transferable skeleton is: ~9 modules, ~40 lessons of 8-14 steps and 8-15 minutes, 5 goals per lesson, a final "whole systems" module of worked end-to-end designs.

### Gaps

- Metric-tile names are listed above only for modules 01-02; the other lessons' tiles and the full registry (142 tile definitions, each with label, icon, formatter and optional good/warn/bad threshold) are in the bundle but not reproduced here.
- No prerequisites, quizzes or estimated total time are stated anywhere in the UI; the 482-minute total is my sum of the per-lesson `minutes` fields.

---

## 2. How is one lesson structured in detail (step by step, narration, diagram behaviour, metrics)?

### Takeaway

A lesson is a linear sequence of full-state "scenes": each step has a typed chapter badge, a title, 1-3 short paragraphs, one callout, an optional "What changed" diff list, a complete set of metric values, and a declarative diagram scene; the engine tweens between consecutive scenes. The teaching pattern is a repeated **problem → fix → new problem caused by the fix → fix** loop, with techniques and trade-offs interleaved, ending in a recap whose bullets mirror the lesson goals.

### Cited Findings

**Anatomy of the lesson screen** — [JS], confirmed in [Render] (`screenshots/01`, `02`, `03`)

- Header: breadcrumb "02. Scaling / Lesson 2 of 5", H1 title, three tags (minutes, level, step count), one-line subtitle.
- Stage card: a row of metric tiles ("chips") top-left; Fit / Replay / Pause / full-screen tools top-right; the SVG diagram; a legend row at the bottom.
- Timeline card "In this lesson": numbered dots with short labels, a fill rail, "Step n of N"; dots are buttons and are coloured by chapter tone.
- Right rail: step panel (eyebrow "Step 6 / 12", chapter badge, title, body, optional inline card, callout, "What changed" list, Back / Next buttons, keyboard hint), then a "You'll learn" checklist card.
- The Next button reads "Next: {next step's short label}"; on the last step it shows the next lesson's title (or "Finish lesson"), and pre-loads the next lesson's translation.
- Goals each carry a `step` index and tick themselves when the learner reaches that step (`{text:"Round robin vs least connections",step:4}`).
- "What changed" items are prefixed `+` (added), `−` (removed) or `~` (modified) and rendered as green/red/amber diff bullets.
- Seven chapter types with fixed tones: Setup (sand), Problem (red), Solution (green), Technique (blue), Trade-off (amber), Insight (violet), Recap (ink).
- Four callout kinds: "Watch out" (warn, alert icon), "Good to know" (tip, bulb), "Key idea" (insight, sparkles), "Coming up" (next, arrow).
- Metric tiles animate between steps: numeric values count from old to new over 900 ms with cubic ease-out, the tile width tweens, a changed tile flashes, and each tile gets a good/warn/bad level from a per-metric threshold function (e.g. p95 ≤ 250 ms good, ≤ 800 warn, else bad; `null` p95 renders as "timeout").
- Inline terms are marked `<span class="term">` (bold with a green highlighter underline); body strings may contain `<b>`, `<em>`, `<code>`, tables (`class="compare"`) and lists (`class="takeaways"`).

**Worked example A — Load Balancing (12 steps, Beginner)** — [JS]; metrics are users / req/s / p95 / errors / healthy

| #   | Chapter   | Short label   | Title                              | What the diagram does                                                                                              | Metrics after step         |
| --- | --------- | ------------- | ---------------------------------- | ------------------------------------------------------------------------------------------------------------------ | -------------------------- |
| 1   | Problem   | Hot spot      | Three servers, one address         | Crowd of users, one link to Server B only; B glows red at 100% CPU, A and C at 3%; 22% of packets fail on the link | p95 1.8 s, errors 12%, 3/3 |
| 2   | Solution  | Add an LB     | Put a load balancer in front       | Orange LB block appears; links fan out; CPU ~35% each                                                              | p95 90 ms, errors 0%       |
| 3   | Technique | Round robin   | Round robin: take turns            | LB gets a "round robin" pill; packet rate slowed (4.5 → 1.6/s) "so you can follow each request"                    | unchanged                  |
| 4   | Problem   | Heavy work    | When requests aren't equal         | Every third packet is a big square ("heavy"); B at 97% with a red "23 queued" tag                                  | p95 1.2 s, errors 3%       |
| 5   | Technique | Least conns   | Least connections                  | LB pill changes; servers show "4 active / 9 active / 4 active"; routing weights .42/.16/.42                        | p95 140 ms, errors 0%      |
| 6   | Technique | Health checks | Health checks route around failure | Server C greys out with red X and "out of pool" tag; green ring "ping" packets bounce LB↔servers                   | p95 150 ms, healthy 2/3    |
| 7   | Problem   | LB fails      | Who balances the balancer?         | LB marked DOWN; all downstream links switched off; every user packet fails                                         | p95 timeout, errors 100%   |
| 8   | Solution  | Standby       | Add a standby                      | Second, dimmed LB appears with "STANDBY" tag; heartbeat link between the pair; active one tagged "ACTIVE · VIP"    | p95 90 ms, errors 0%       |
| 9   | Solution  | Failover      | Failover in seconds                | Active LB removed; standby slides into its place and takes the VIP tag                                             | p95 95 ms                  |
| 10  | Technique | By path       | Route by what's in the request     | Servers relabelled API A / API B / Images (C turns yellow with a file glyph); links labelled `/api/*`, `/images/*` | p95 85 ms                  |
| 11  | Technique | Deploy        | Case: deploying without downtime   | Tags "v1 · next", "draining → v2", "v2 ✓"; draining server's link off                                              | healthy 2/3                |
| 12  | Recap     | Recap         | Recap                              | Steady-state diagram; 5 takeaway bullets; "Coming up: Stateless Services"                                          | p95 90 ms, 3/3             |

Sample narration (step 1): "We scaled out to three servers — but users only know one address, the one in DNS. Every request lands on Server B while A and C sit idle." / "The extra hardware bought us nothing. We need a single front door that spreads requests across all of them." Callout (Watch out): "Adding servers only helps if traffic actually reaches them." — [JS]

Sample narration (step 7): "We removed one single point of failure and created another. Every request now passes through one load balancer — when it dies, so does everything behind it." Callout: "Anything that every request depends on must itself be redundant." — [JS]

Sample "What changed" (step 4): `+ Heavy requests`, `~ Server B CPU 36% → 97%`, `~ p95 latency 90 ms → 1.2 s` — [JS]

**Worked example B — Caching (13 steps, Beginner)** — [JS]; metrics are p95 / hit rate / database CPU / data shown

| #   | Chapter   | Short        | Title                                  | Metrics                           |
| --- | --------- | ------------ | -------------------------------------- | --------------------------------- |
| 1   | Problem   | DB melts     | Every page hits the database           | p95 450 ms, hit 0%, DB 92%, fresh |
| 2   | Insight   | Same reads   | The same few things, over and over     | unchanged                         |
| 3   | Solution  | Add cache    | Put a cache in front                   | p95 40, hit 80%, DB 25%           |
| 4   | Technique | Hit rate     | Hit rate is everything                 | p95 25, hit 95%, DB 8%            |
| 5   | Problem   | Stale        | The price changed. The cache didn't.   | data shown: **stale**             |
| 6   | Solution  | Invalidate   | Invalidate on write, expire with a TTL | fresh again                       |
| 7   | Trade-off | Eviction     | Memory runs out                        | hit 92%, DB 12%                   |
| 8   | Problem   | Stampede     | Case: the cache stampede               | p95 1.4 s, hit 40%, DB 100%       |
| 9   | Solution  | One fetch    | Let one request refill it              | p95 30, hit 97%, DB 9%            |
| 10  | Problem   | Missing keys | Case: asking for what isn't there      | p95 520, hit 50%, DB 85%          |
| 11  | Solution  | Bloom filter | Remember the "no" as well              | p95 28, hit 95%, DB 9%            |
| 12  | Insight   | Layers       | Caches everywhere                      | —                                 |
| 13  | Recap     | Recap        | Recap (6 bullets)                      | —                                 |

Diagram details: entity tags carry the story ("price: $25" on the database vs "price: $20 · stale" on the cache; "memory full"; "2,000 identical queries"; "home page · expired"); cache misses are amber "slow" packets, invalidations are red-ring "kill" packets — [JS]

**Worked example C — Design a URL Shortener (12 steps, Intermediate, capstone)** — [JS]; metrics are redirect time / store lookups / short codes / links kept

1. Setup "The brief" → 2. Setup "Numbers" (napkin math: 40 writes/s, 4,000 redirects/s, 12,000 peak, 6 billion links ≈ 3 TB) → 3. Solution "First draft" (two endpoints, one table) → 4. Problem "Hash it?" (truncated-hash collisions) → 5. Solution "Count it" (counter + base 62) → 6. Problem "Guessable" (sequential codes enumerable; fix by scrambling) → 7. Solution "Cache" (25 ms → 5 ms, 4,000 → 400 lookups/s) → 8. Trade-off "301 or 302" → 9. Solution "Storage" (partitioned key-value store, 3 replicas) → 10. Technique "Clicks" (events to a stream, off the critical path) → 11. Problem "Abuse" (rate limit, destination check, TTL) → 12. Recap as a three-column decision table (Question / Decision / Because).

- Metric tiles start as "—" and "?" and fill in as decisions are made (short codes: `—` → `?` → `hash · collides` (bad) → `counter · unique` (good) → `scrambled · unique`).
- Callouts state transferable principles: "Start with the simplest design that meets the brief, then ask what breaks first."; "The redirect is the product; the count is a by-product. Never put the by-product on the critical path."; "Operations are part of the design."
- Capstone structure in all three design lessons: The brief → Numbers → simplest first draft → what breaks → fix (repeat) → operational concern → recap.

### Inferences

- The pedagogy is "break it, then fix it": each concept is introduced as the remedy for a failure the learner has just watched happen, with numbers going red. Fixes frequently create the next problem (LB becomes the SPOF; cache goes stale; counter codes become guessable), which gives lessons narrative momentum.
- Three information channels are kept in lockstep per step: prose (why), diagram (what, spatially), and metric tiles (how much). "What changed" is a fourth, terse channel that tells the learner exactly where to look.
- Each step is small: 1-3 paragraphs of 1-3 sentences, one new idea, one callout. Callouts carry the generalisable rule, the body carries the concrete scenario.
- Concrete, persistent scenarios are used throughout (a shop, Alice, Server A/B/C, a price changing from $20 to $25), and "Case:" titles mark real-world incident-style steps.
- Recaps are not new content: bullets map onto the five goals and bold the key terms; capstones recap as a decision table.
- Slowing the animation deliberately ("Slowed down so you can follow each request") is listed as a change — animation speed is treated as a teaching parameter.

### Gaps

- I read narration in full for Load Balancing and (truncated per paragraph) for Caching and URL Shortener; other lessons were only surveyed by step titles and chapter types.
- Exact on-screen packet motion could not be observed as video; behaviour is described from the scene data and still frames.

---

## 3. What do Practice, Design Lab and Cheatsheets contain and how do they work?

### Takeaway

They do not exist yet. Practice, Design Lab and Cheatsheets are placeholder nav buttons that only show a "coming soon" toast; there is no quiz engine, drag-and-drop canvas, component palette, scoring or cheatsheet content anywhere in the shipped bundle.

### Cited Findings

- The nav is a static array: Learn (icon `book`, `active:true`), Practice (`settings`), Design Lab (`window`), Cheatsheets (`sheets`) — [JS]
- Clicking a non-active nav item calls a toast function with messages "Practice is coming soon", "Design Lab is coming soon", "Cheatsheets are coming soon"; the toast is a `role="status"` element shown for 2.8 s — [JS]
- The only hash route handled is `#/{lessonId}/{step}`; there are no routes for other sections — [JS]
- The same nav is duplicated inside the mobile drawer (`.drawer-nav`) — [JS]
- The placeholder labels are translated in every language file (Dutch: "Oefenen", "Ontwerplab", "Spiekbriefjes") — [NL-ui]

### Inferences

- The three tabs signal a roadmap (assessment, a sandbox for composing designs, and reference sheets) but no implementation detail can be learned from this site. A team building the equivalent must design these from scratch.
- The existing data model would support them cheaply: the scene vocabulary (entities, links, flows) is already a component palette for a "Design Lab", the recap takeaways and comparison tables are near-cheatsheets, and goals plus chapter-typed steps are natural quiz anchors. This is my reading, not something the site states.

### Gaps

- What the author intends for these sections is not stated in any source I could reach.

---

## 4. What do search, language switching, dark mode, progress tracking and other features do?

### Takeaway

Everything is client-side and stored in `localStorage` under an `sdt:` prefix. Search is a Cmd/Ctrl+K command palette over a custom in-browser index of lessons, steps and "concepts"; there are 21 languages including RTL; dark mode uses a circular view-transition reveal; progress is "reached the last step = done".

### Cited Findings

**Routing and deep links**

- URL scheme is `#/{lesson-id}/{step-number}` (1-based), e.g. `#/load-balancing/6`; every step is deep-linkable and Back/Forward work via `hashchange` — [JS]
- With no hash the app resumes `sdt:last`, else opens the first lesson — [JS]
- The document title becomes "{Lesson} · System Design" — [JS], [Render]

**Progress and persistence** (`localStorage`, JSON-encoded) — [JS], values observed in [Render]

- `sdt:done` — array of completed lesson ids; a lesson is added when the learner lands on its last step.
- `sdt:last` — `{lessonId, step}` for resume.
- `sdt:recent` — up to 8 recent `{lessonId, step}` entries (used by search's "Recent" group).
- `sdt:progressOpen` — whether the sidebar progress card is expanded.
- `sdt:theme` — `"dark"` or `"light"`; `sdt:lang` — chosen language.
- `sdt:speak`, `sdt:voices` — read-aloud toggle and per-language voice choice (feature currently compiled off, see below).
- Sidebar shows per-module counts ("1/5"), a done check icon per lesson, and a Progress card with "n / 40", a bar, and a per-module checklist with full/partial states.
- Sidebar modules behave as an accordion (one open at a time) and auto-scroll to the current lesson.
- Lessons without content would render with a lock icon and "Coming soon" title; the outline supports listing unreleased lessons.

**Search** — [JS]

- Opens with the search button, Cmd+K / Ctrl+K, or `/`; arrow keys / Tab / Ctrl+N / Ctrl+P move, Enter opens, Esc closes.
- Empty state lists "Recent" (up to 4, "Continue at step n: title") then every module with its lessons and "n/total done"; footer shows "{lessons} lessons · {steps} steps · {concepts} concepts".
- Results are grouped as Lessons (max 6), Concepts (max 5) and Steps (max 25), ordered by best score; step results show the chapter badge and "Lesson · step n of N"; matches are wrapped in `<mark>`.
- The index is built in the browser from lesson data with weighted fields (lesson title 10, summary 4, module 3, goals 3; step title 8, short label 6, body 3, callout 2, plus diagram labels, tags and panel text).
- Includes stop-word lists for 17 languages, diacritic folding, CJK bigram tokenising, light stemming, a Damerau-Levenshtein typo tolerance, and an abbreviation map (`lb`→balancer, `db`→database, `k8s`, `mq`, `ws`, `tx`, `authn`, `authz`, `2pc`, `wal`, `lsm` …).
- No-result state suggests chips: load balancer, cache, replication, consistent hashing, rate limit, websocket, sagas, quorum.
- Verified in [Render]: query "quorum" returned 6 results (4 steps across CAP, Replication and Consensus; 2 lessons).

**Languages** — [HTML], [JS], [NL-ui], [NL-lesson]

- 21 languages: English, Spanish, Portuguese, French, Italian, German, Dutch, Polish, Turkish, Indonesian, Vietnamese, Greek, Ukrainian, Russian, Chinese (Simplified), Chinese (Traditional), Japanese, Korean, Hindi, Arabic, Hebrew.
- Selection order: `?lang=` query parameter, then stored choice, then first matching browser language, else English; an auto-detected language is not stored.
- Arabic and Hebrew set `dir="rtl"`; arrow-key stepping and slide directions are mirrored; bidi marks are injected around Latin terms.
- English strings live in the main bundle; each other language loads `ui.json` plus one JSON per lesson on demand (and a combined `lessons-{lang}` chunk when several lessons are needed, e.g. for search). The page is kept hidden (`data-lang-pending`) until the strings arrive.
- Translation is gettext-style: the English string is the key (`"Hot spot": "Hotspot"`), including HTML fragments, diagram labels, tags and metric values; placeholders use `{n}`.
- Numbers and currency are formatted with `Intl.NumberFormat` per locale.

**Theme** — [HTML], [JS], [CSS]

- An inline script applies the stored dark theme before first paint; the toggle swaps `data-theme` on `<html>`, updates `<meta name="theme-color">`, re-themes the SVG gradients, and animates with `document.startViewTransition` as a circle expanding from the button over 560 ms (skipped under `prefers-reduced-motion`).

**Diagram controls and keyboard** — [JS]

- `←` / `→` step (swapped in RTL), `R` replay the current step's transition, `Space` pause/play traffic, `0` fit the whole diagram.
- Touch: pinch to zoom, drag to pan when zoomed, horizontal swipe to change step; a "Fit" button appears when zoomed; an expand button shows the diagram full screen.
- Step-panel content slides in from the direction of travel while a ghost copy of the old content slides out (200 ms).

**Responsive layout** — [HTML], [JS], [CSS]

- Three layouts chosen in JS before first paint: `desktop` (≥1200x560), `tablet` (≥960x600), `stack` (otherwise). On desktop the whole window is designed at 1672x920 and scaled down with CSS `zoom` to fit; on small layouts the sidebar becomes a drawer with backdrop.
- Titles and subtitles auto-shrink to fit one line; the timeline switches to a "tight" mode when dots get closer than 70 px.

**Read aloud (present in code, disabled in this build)** — [JS]

- A Web Speech API narrator (sentence chunking, per-language voice picker, highlight of the block being read, `L` to toggle, `P` to pause) is fully implemented but gated by a build-time flag that compiles to `{readAloud:false}`.

**Other**

- PWA manifest (standalone display, cream theme colour), Open Graph / X card, and `schema.org/Course` JSON-LD with `isAccessibleForFree: true` and "Beginner to advanced" — [HTML], [manifest](https://designed-to-scale.vercel.app/site.webmanifest)
- A credit link "designed by @DilumSanjaya" to x.com sits in the top bar and the drawer footer — [JS]
- No accounts, no backend, no analytics script found; `/_vercel/insights/script.js` returns 404 — [JS], [HTML]

### Inferences

- Because completion is "reached the final step", progress measures exposure, not mastery; this is consistent with Practice being unbuilt.
- Deep-linkable steps plus search over step text turn the course into a reference as well as a linear course.
- Treating English source strings as translation keys keeps authoring simple (authors write only English lesson objects) and makes machine translation of per-lesson JSON straightforward; the cost is that any English edit silently orphans its translations.

### Gaps

- Search dialog, language menu, toast and the narrow "stack" layout could not be captured as screenshots (Obscura rendering limits); described from code.
- How the 20 translations were produced (human or machine) is not stated.
- Whether progress syncs anywhere: no network calls exist in the bundle, so it appears device-local only.

---

## 5. What is the visual design system?

### Takeaway

A warm "paper" neo-brutalist look: one monospace family (JetBrains Mono) at a 13 px base, cream backgrounds, soft pastel fills, and near-black 1.3-1.5 px outlines with small hard offset "pop" shadows. Diagrams are hand-built isometric SVG with pastel gradient blocks and dark rounded outlines, animated by a custom requestAnimationFrame engine; no animation or charting library is used.

### Cited Findings

**Typography** — [CSS]

- Single family: `--font: "JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace`, self-hosted variable font (weights 100-800) in five unicode-range subsets (latin 40 KB, latin-ext 15 KB, cyrillic 12 KB, greek 9 KB, vietnamese 7.5 KB).
- Body 13 px / 1.4, ligatures off (`font-feature-settings: "calt" 0, "liga" 0`).
- Lesson title 30 px / 800 / -0.015em; step title 19 px / 800; nav items 14 px / 600; eyebrow labels 14 px / 700 uppercase; tags 11.5 px / 600; chapter badge 10.5 px / 800 uppercase with 0.05em tracking.

**Colour tokens, light theme** — [CSS]

- Surfaces: `--paper #f4ebe0`, `--paper-2 #f7efe4`, `--sheet #f9f2e8`, `--card #f8f0e6`, `--card-2 #f6eee3`, stage background `#faf3e9`.
- Lines: `--line #ddd3c5`, `--line-soft #e6ddd0`, `--line-strong #c6bbac`, `--edge #46413b`.
- Text: `--ink #1d1b18`, `--ink-2 #34302b`, `--muted #6f6961`, `--muted-2 #8b847a`.
- Accents: `--green #cfe3b2` (primary button / active nav), `--green-2 #b2d491`, `--green-3 #7fc278`, `--violet #e7ddf5`, `--orange #fcdcbd`, `--mint #dff0de`, `--rust #d0683a`, `--rust-2 #d97a4f`.
- Chapter/tag tints: sand `#f6e6c9`, red `#f8d5cf` (text `#7d241d`), blue `#d6e5f6`, amber `#fbe5bd`, violet `#e7ddf5`, green `#cfe3b2`, ink badge = `#1d1b18` with `#fbf6ef` text.
- Callouts: warn `#fbebe7` / border `#ebbcb3`; tip `#e8efd9` / `#c9d6b3`; insight `#ebe3f1` / `#d5c8e2`; next `#fbf7f1`.
- Packet/legend colours: response `#9fd28f`, slow / message `#efb041`, heavy `#e8834d`, "mine" (Alice) `#b79ce6`, write `#5d5466`, health-check ring `#2f8a43` on `#f4fbef`, failure `#e5534b` with `#8f2a22` border.

**Colour tokens, dark theme** (`:root[data-theme=dark]`) — [CSS]

- `--paper #211e1a`, `--sheet #28241f`, `--card #26231e`, `--line #342f28`, `--line-strong #4f473d`, `--ink #efe6d6`, `--ink-2 #ddd3c2`, `--muted #a3998b`, `--green #3f4c2b`, `--violet #493563`, `--orange #5a4531`, `--mint #3c5c3a`; drop shadows become near-black (`--drop #050403`). Every literal colour is routed through a generated `--c-xxxxxx` variable so each has a dark counterpart.

**Diagram block palette** (top-face gradient / side-face gradient) — [JS]

- orange `#fee6cc→#fcd4ad` / `#f9c697→#f3b47f`; green `#e2f2d7→#d1e9c2` / `#c3e1b2→#b3d79f`; blue `#dfebf9→#cde0f5` / `#bcd3ef→#a9c5e8`; yellow `#fff3d6→#fee7b8` / `#fcdb9c→#f6cd82`; purple `#f2eaf9→#e6dbf4` / `#d9cbef→#cbbae6`; slab `#f7f0e7→#f0e7dc` / `#ece2d5→#e3d7c8`; store `#f6f1fa→#ece4f4` / `#e2d8ee→#d6c9e6`. Diagram ink is `#211e1b`.

**Component styles** — [CSS]

- Primary "pop" button: `background: var(--green); border: 1.5px solid var(--ink); border-radius: 8px; font-weight: 700; box-shadow: inset 0 1px 0 rgba(255,255,255,.55), 1.5px 2.5px 0 var(--ink)` (hard offset shadow, no blur).
- Ghost button: 38 px high, 1.3 px `--ink-2` border, `0 1.5px 0` drop.
- Cards: `--card` fill, 1 px `--line` border, 12 px radius, soft inset highlight plus a faint long shadow.
- Tags (pills): 25 px high, 13 px radius, 1.3 px ink border, 1.5 px hard drop; chapter badges 22 px high, same treatment.
- Metric chip: min-width 112 px, 9 px radius, small uppercase label with 12 px icon above a larger value; a coloured left bar signals good/warn/bad (visible in `screenshots/02`).
- Toast: 1.5 px ink border, `2px 3px 0` hard shadow, 12 px radius, slides down from under the top bar.
- Term highlight: `linear-gradient(transparent 58%, rgba(178,212,145,.65) 58%)` — a marker-pen underline; the brand wordmark uses the same device.

**Layout and spacing** — [CSS], [JS]

- App window is a fixed, non-scrolling grid: 54 px top bar; body columns `296px | 1fr | 376px` (course tree, lesson sheet, step rail). Sheet radius 14 px; card gaps 12-14 px; paddings mostly 12-16 px, sidebar 25 px inline.
- Designed at 1672x920 and zoom-scaled; search box 330x34 px.

**Iconography** — [JS]

- Icons are an inlined map of name → SVG path primitives on a 24x24 grid, stroked (default 1.75), round caps and joins; path data matches the Lucide icon style (book, settings, search, chevrons, database, shield, flame, eye …). The same icon set supplies glyphs drawn on diagram blocks (server, balancer, globe, database, zap, cart, creditCard, signpost, shield, cpu, file …, about 55 glyphs used).
- Module folders are a small custom SVG folder tinted per module colour; the logo is a three-node tree (orange box, blue box, violet cylinder).

**Isometric diagram style** — [JS], [Render]

- 2:1 isometric projection: grid point `(x, y, z)` maps to screen `[14·(x+y), 7·(x−y) − z]`; text and glyphs are sheared onto faces with SVG `matrix(1 -0.5 0 1 …)`-style transforms.
- Entity types: `block` (hexagonal prism with glyph and label), `db` (cylinder), `crowd` (slab with little coloured people), `device`, `queue`, `zone` (floor region with caption), `ghost` (outline placeholder), `ring` (consistent-hash ring), `panel` (a 2D info card docked in a corner).
- Blocks carry state: `cpu` (pill with bar and percentage), `heat` (red glow), `dead` (grey with red X and "DOWN" tag), `dim`, and `tags` (pills with tone green/red/amber/violet/gray and an optional icon).
- Links are rounded polylines with arrowheads and styles `off`, `dashed`, `beat` (heartbeat), `cut`; labels are auto-placed to avoid collisions.
- Packets are small outlined dots/squares by kind (req, res, slow, heavy, mine, write, kill, msg, poison, push, empty, ping, fail …).
- A faint iso grid fades out radially behind the scene; soft blurred shadows and glows use SVG filters.

**Animation approach** — [JS], [CSS]

- One custom class owns an `<svg>` with layers floor / links / packets / entities / overlay / HUD and runs a permanent `requestAnimationFrame` loop.
- Scene changes: entities are keyed by id; shared ids tween (position, lift, CPU, counts, with eased tag/label cross-fades), new ones enter, missing ones exit; links tween too; depth is re-sorted during movement.
- Camera: `frame(allScenesOfLesson)` precomputes a camera plan per step (zoom snapped to 0.05, keeps the previous camera when the next scene still fits, picks a free corner for the panel card), then tweens between plans.
- Traffic: `flows` spawn packets at a `rate`, move them along link paths using `getTotalLength()` / `getPointAtLength()`, choose branches by `pick: "rr"` or `"weights"`, cycle packet kinds with `pattern`, `bounce` for responses, `fanout` for broadcast, and fail on links with probability `fail`.
- UI motion is plain CSS: keyframes `chip-flash`, `chip-in`, `value-in`, `guide-in`, `guide-out`, `fresh-in`, `fx-burst`, `fx-pop`, `fx-fade`, `pulse`, `spot`, `held`, `moved`, `speak-wave`; a `prefers-reduced-motion` block exists.
- No canvas-based rendering, GSAP, D3, Lottie, Three.js or Framer Motion signatures were found in the bundle.

### Inferences

- The visual identity comes from four consistent rules: monospace everywhere, cream paper, pastel fills, dark outline with a hard offset shadow on anything clickable. It is cheap to reproduce and themes cleanly because every colour is a CSS variable.
- Colour is semantic and reused across surfaces: red = problem/bad, green = solution/good/primary action, blue = technique, amber = trade-off/warn, violet = insight. The same tones appear on chapter badges, timeline dots, metric levels, entity tags and callouts.
- The fixed-canvas, zoom-to-fit desktop layout trades conventional responsive reflow for a slide-like composition where nothing scrolls except the step text.

### Gaps

- Exact easing constants for every tween and the full packet-kind → shape table were not catalogued.
- True font rendering is not visible in my screenshots (fallback font in Obscura).

---

## 6. What is the tech stack and how is lesson content represented as data?

### Takeaway

A static, framework-free single-page app: vanilla JavaScript template strings and DOM APIs, bundled by Vite, deployed on Vercel, with no API calls at all. English lessons are plain JS object literals built with small scene-helper functions inside one 792 KB bundle (241 KB brotli); translations are 840 lazily imported JSON chunks.

### Cited Findings

**Stack**

- Source comments in the HTML reference `src/main.js`, `vite.config.js` and `public/favicon.svg` (favicon inlined at build) — [HTML]
- The bundle starts with Vite's modulepreload polyfill and uses Vite's dynamic-import preload helper and `import.meta.glob`-style maps (`"./de/lessons/apis.json": () => import("./apis-_uFcJMu2.js")`) — [JS]
- CSS contains `--lightningcss-light` / `--lightningcss-dark` variables, i.e. Lightning CSS compiled `light-dark()` colours — [CSS]
- UI is built by assigning template-literal HTML to `innerHTML` and wiring `addEventListener`; state is one plain object (`{lessonId, step, done:Set, open:Set, metrics, recent, progressOpen}`) — [JS]
- Hosting: response headers `server: Vercel`, static file with long-lived edge cache; security headers set (HSTS, `x-frame-options: SAMEORIGIN`, `permissions-policy`, `referrer-policy`) — [HTML] response headers
- The only `fetch` in the bundle is Vite's modulepreload helper; no XHR, WebSocket, service worker or analytics — [JS]
- Browser APIs used: `ResizeObserver`, `requestAnimationFrame`, `document.startViewTransition`, `Intl.NumberFormat`, `Intl.Segmenter`, `speechSynthesis` (flagged off), touch events, `localStorage` — [JS]
- Source map is not public (`.js.map` returns 403) — [JS] URL + `.map`

**Sizes** (measured 2026-12-04)

- `index.html` 7.3 KB; main JS 792,190 bytes raw, 240,547 bytes brotli; CSS 51,252 bytes raw, 13,008 bytes brotli; OG image 95 KB — [HTML], [JS], [CSS]
- 840 lazy chunks = 20 languages x (40 lessons + `ui` + combined `lessons-{lang}`); a single translated lesson is about 13.5 KB raw, a UI file about 11.4 KB — [JS], [NL-lesson], [NL-ui]
- A lesson's English definition is roughly 9-18 KB of minified source (Load Balancing 12.4 KB) — [JS]
- Sitemap lists only `/` with lastmod 2026-11-28; the HTML `last-modified` header is Sat, 28 Nov 2026 — [sitemap](https://designed-to-scale.vercel.app/sitemap.xml), [HTML]

**Course index schema** — [JS]

```js
{ id: "scaling", num: "02", title: "Scaling", color: "green",
  lessons: [ { id: "load-balancing", title: "Load Balancing" }, … ] }
```

**Lesson schema (abridged verbatim from the bundle; helper names are minified)** — [JS]

```js
{
  id: "load-balancing",
  title: "Load Balancing",
  summary: "One front door for many servers — and the rules for who gets which request.",
  minutes: 12,
  level: "beginner",
  metrics: ["users", "rps", "p95", "errors", "healthy"],   // keys into a global metric registry
  legend:  ["req", "heavy", "ping", "fail"],                // packet kinds; [kind, "custom label"] also allowed
  goals: [
    { text: "Why a pool of servers needs one front door", step: 1 },
    { text: "Round robin vs least connections",           step: 4 }, …
  ],
  steps: [
    {
      short: "Hot spot",                 // timeline label
      chapter: "problem",                // setup | problem | solution | technique | tradeoff | insight | recap
      title: "Three servers, one address",
      body: [ "We scaled out to three servers — but users only know one address, …",
              "The extra hardware bought us nothing. …" ],   // HTML-capable strings
      callout: { kind: "warn", text: "Adding servers only helps if traffic actually reaches them." },
      changes: [ "+ Load balancer", "~ CPU 3 / 100 / 3% → ~35% each" ],   // optional; + − ~ prefixes
      metrics: { users: 2e5, rps: 6e3, p95: 1800, errors: 12, healthy: "3 / 3" },
      scene: {
        entities: { users: Ye(Ue), ...Ke({ a: v(.03), b: _(1), c: v(.03) }) },
        links:    { ub: h("users", "b", ["users", "b"], { fail: .22 }) },
        flows:    [ { route: ["ub"], rate: 6 } ]
      }
    }, …
  ]
}
```

**Scene vocabulary** — [JS]

- Entity factories (un-minified meaning): `block(x, y, opts)` → `{type:"block", x, y, color:"blue", glyph:"server", …}`; `lb(x, y, opts)` → orange block with `balancer` glyph and label `["Load","Balancer"]`; `crowd(area, count, label)`; `db(x, y, opts)`; `device`, `zone(rect, label)`, `queue(x, y, n, dir)`, `ghost`, `panel(rect, title, lines)`.
- State presets: `hot(cpu)` → `{heat:1, cpu}`; `ok(cpu)` → `{heat:0, dead:0, cpu}`; `DEAD` → `{dead:1, heat:0, cpu:-1, tags:[{text:"DOWN", tone:"red", icon:"alert"}]}`.
- Link: `link(from, to, pts, opts)` → `{from, to, pts, heads:"end", …}` where points may be entity names, `[x, y]` grid points, or offsets like `"lb-1.5"`; options include `style`, `label`, `labelAt`, `heads`, `fail`.
- Flow: `{ route: ["ul", ["la","lbb","lc"]], pick: "rr" | "weights", weights: [.42,.16,.42], rate: 3.2, pattern: ["req","heavy","req"], kind: "ping", bounce: true, fanout: true, speed, hold, delay }`.
- Per-lesson files define their own small helper functions (shared positions, default link sets) so that each step's scene is a few overrides of a base scene.
- Metric registry entries look like `p95: { label: "p95 latency", icon: "timer", fmt: ms→"90 ms"/"1.8 s"/"timeout", level: v => v==null ? "bad" : v<=250 ? "good" : v<=800 ? "warn" : "bad" }` (142 entries, each lesson picks 3-5).
- Panel-card lines use a tiny markup: a leading `= `, `! ` or `# ` marks a line's role and `**…**` bolds text (the search indexer strips these markers).

**Translation file shape** — [NL-lesson]

```js
{ "Load Balancing": "Load balancing",
  "Hot spot": "Hotspot",
  "Three servers, one address": "Drie servers, één adres",
  "200,000 users": "200.000 gebruikers", … }
```

### Inferences

- Content is authored as code, not in a CMS: a lesson is one JS module exporting an object, with scene helpers giving authors a compact DSL. Because each step stores the complete scene and complete metric set, any step can be rendered on its own (deep links, replay, search jumps) and transitions are derived by diffing, so authors never write animations.
- Template-literal-heavy minified output (backticks everywhere) and Lightning CSS variables are consistent with a recent Vite toolchain (Rolldown/Oxc-era); the exact Vite version is not exposed.
- The absence of any framework, backend or third-party runtime dependency makes this a very small operational surface: one static deploy, zero servers. The cost is a 792 KB first-load script because all 40 English lessons ship in the entry chunk.
- For a new subject the reusable engine pieces are: the scene DSL and tweening renderer, the metric-chip registry, the step/goal/chapter model, the gettext-style i18n loader and the client-side search index. The subject-specific work is the entity/glyph vocabulary and the lesson objects.

### Gaps

- Original (un-minified) source, file layout beyond `src/main.js` and `vite.config.js`, package versions and build scripts are not available.
- Whether the lesson objects are hand-written or generated from another format cannot be determined from the bundle.
- No tests, CI or content-authoring tooling are observable.

---

## 7. Is there a public repo, licence, author statement or social post about how it was built?

### Takeaway

The author is Dilum Sanjaya (@DilumSanjaya on X), who announced it on X on 16 November 2026 as an interactive app "to learn system design visually". I found no public repository, no licence, and no first-hand description of how it was built.

### Cited Findings

- The page declares `<meta name="author" content="Dilum Sanjaya">`, `twitter:creator @DilumSanjaya`, and JSON-LD naming Dilum Sanjaya as author and provider with URL https://x.com/DilumSanjaya; the course is marked free (`isAccessibleForFree: true`) — [HTML]
- Announcement post text as returned by web search: "Understanding system design helps you build better apps, even when vibe coding. Better architecture decisions. Better AI prompts. Fewer surprises when your app grows. So I built an interactive app to learn system design visually." The search summary dates it 16 Nov 2026 with about 649K views — [X post](https://x.com/DilumSanjaya/status/2122373063560110320) (post body not directly retrievable; X returned HTTP 402 to my fetch, so text, date and view count come from the search result snippet)
- A second X post by the same account was surfaced by search but its content could not be retrieved — [X post](https://x.com/DilumSanjaya/status/2125634298720260243)
- A third-party blog post dated 18 Nov 2026 describes the site as offering "40 animated system design lessons"; it names no builder, tools, repo or licence and cites no sources — [qwq32.com](https://qwq32.com/blog/designed-to-scale)
- A Threads reply from the Meta AI account describes it as "the free interactive course … built by DilumSanjaya. 40 lessons you can step through with animated diagrams" — [Threads](https://www.threads.com/@meta.ai/post/Df1P-chE-n7/yep-thats-it-designed-to-scale-vercel-app-thats-the-free-interactive-course/?hl=en) (search snippet only)
- No licence text exists on the site: `/LICENSE`, `/LICENSE.txt` and `/humans.txt` return 404, and the bundle contains no licence header or GitHub URL — [HTML] host, [JS]
- `gh search repos "designed-to-scale"` returned only unrelated repositories, and there is no GitHub user or organisation named `DilumSanjaya` (API 404) — [GitHub search](https://github.com/search?q=designed-to-scale&type=repositories)

### Inferences

- With no licence and no public source, the content and code are all-rights-reserved by default; the site can be studied for structure and patterns but its text, diagrams and code should not be reused.
- The announcement frames the audience as people building with AI assistance ("even when vibe coding", "Better AI prompts"), which is close to the audience for a software-factory course.
- The developer-style comments left in the shipped HTML (explaining the theme script, language detection and layout choice) and the uniform lesson structure are compatible with AI-assisted authoring, but nothing I found confirms or denies that.

### Gaps

- How it was built (tools, AI assistance, time taken, how diagrams and translations were produced) — no first-hand source found; X post replies were not accessible.
- Whether the author uses a different GitHub handle or plans to open-source the project is unknown.
- The view count and date of the X post are from a search snippet, not verified against the post itself.
