# SimulationMaxxing: How we ship agents 20x faster
- id: KMR_RBoCa4M · url: https://www.youtube.com/watch?v=KMR_RBoCa4M · date: n/a · minutes: about 16
- speaker / org: Aman Gupta (Nubank, a large bank in Latin America) and Shreya Rajpal (Snowglobe, a simulation vendor)
- substance: 4
- lessons: 50, 51
## Gist
Evals need metrics and data, and data is the bottleneck: hand-made data is slow, and production traces mean testing on live customers. They generate test conversations with simulated users (personas, mocked tools, consistent fake data), run judges on them, and cut the time to know whether a change helps from weeks to hours. The key duty is to check that the simulation tracks real production.
## Ideas the course can use
- Evals are metrics plus data; metrics have a known recipe (judge aligned to human labels), data is the hard part. (→ lesson 51)
- Agent test data is a trajectory, not a row: many turns, tool calls, and state that must stay consistent. That is why it is costly. (→ lesson 51)
- Two old sources of eval data and their cost: hand-made (slow) and production traces (free but you test on real users and cannot run many experiments in parallel). Simulation is the third. (→ lesson 50)
- A simulation has inputs: the agent wrapped, tools mocked, personas and use cases to steer; outputs: many conversations plus per-turn judge scores. A persona has traits, grounding data (fake address, fake card) and a tone. (→ lesson 50)
- Close the sim-to-real gap: compare sim scores with production scores, with human review of the sim data. A simulation you did not check is not evidence. (→ lesson 50, 51)
- Try many ideas in simulation, ship one live test instead of five or six. Also try new models cheaply in the same rig. (→ lesson 50, 31)
- Self-improvement loop: ship, observe, build evals, simulate, optimize harness, verify, ship. (→ lesson 44, 51)
## Evidence and numbers
- "135 million customers"; quarterly revenue above 5 billion in Q1 2026 [00:00:40 approx.] (context only; ages).
- Time to learn if a change works: weeks with offline data and live A/B; "less than a day" with simulation [00:06:30 approx.] (self-reported).
- Correlation between sim and real eval scores "pretty high"; 80% of domain expert labels confirmed sims give usable data [00:11:20 approx.] (no figure for the correlation).
- One agent's satisfaction score doubled; one agent's self-service rate up 4% [00:12:30 approx.]. Title says 20x; the talk gives no measure of 20x. Treat as marketing.
- Caught a regression before production [00:11:50 approx.].
## Against the course
- If lesson 50 says simulation replaces live testing, nuance: this talk keeps live A/B tests, just fewer, and demands sim-to-real checks.
## Usable material
- Prediction: simulation says change B is better; live data says worse. Which part to doubt first (the persona set, the judge, the mocked tools)?
- Lever: share of test data from simulation versus production; time to answer versus trust.
- Non-code: a support or HR-policy agent tested with simulated employees with fixed fake records.
- Explanation prompt: why is testing on production traces slow for parallel experiments?
