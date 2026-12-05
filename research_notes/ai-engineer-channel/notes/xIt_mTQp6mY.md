# Loop Engineering from First Principles — Kyle Mistele, HumanLayer
- id: xIt_mTQp6mY · url: https://www.youtube.com/watch?v=xIt_mTQp6mY · date: not in metadata · minutes: 18
- speaker / org: Kyle Mistele, HumanLayer
- substance: 5
- lessons: 34 (also 6, 37, 48, 49, 21)
## Gist
A blind "prompt in a bash loop" produces 40,000-line pull requests nobody can read. The fix is to treat the loop as a control loop: a measurable goal state, a sensor that finds the gap, a controller that picks one small change, an actuator (an agent with a skill) that applies it, then measure again. The talk walks through a daily migration loop with human steering and flow control.
## Ideas the course can use
- Control loop parts: set point (desired state), sensor (measure), controller (turn error into one small change), actuator (apply), disturbances (teammates add new violations), measure again. A thermostat is the picture. (→ lesson 34)
- Test for a loop-able problem: can you measure it, change it in small steps, and get feedback on each step? (→ lesson 34, 26)
- Sensor can be exact (search rules, lint) or an agent, or both. Prefer exact rules outside the agent's reach, since agents disable lint rules with comments. (→ lesson 26, 28)
- "Do not send an agent to do deterministic code's job": picking the next item can be a sort, not a model call. Pick the smallest item to cut risk. (→ lesson 44)
- Disturbance dampener: a check on every new change that stops new violations while the loop clears old ones. (→ lesson 44, 49)
- Golden patterns: hand-written examples the agent copies, since it replicates patterns. (→ lesson 13)
- Human on the loop with low friction: a tracked feedback file loaded each run; a comment on the PR triggers a re-run that fixes the code and updates the file. History and revert come with version control. (→ lesson 36, 12)
- Flow control: if the last PR from this loop is still open, do not run. At most one open PR per loop; do not stack work for reviewers. (→ lesson 48, 43)
- Speed up later: three items per run, each in its own window; or run the loop four times with one PR per person. (→ lesson 41, 17)
- Run the loop in the existing CI with schedule and secrets; no new cluster. (→ lesson 34)
## Evidence and numbers
- "150 RPC procedures to migrate ... one at a time ... 6 months" [00:15:59] (the team's own estimate).
- First attempt was "really high friction", loop switched off until feedback file and comment trigger were added [00:13:37].
- Claims about stability of other products ("took 6 months to fix the terminal flicker") are asides, not evidence [00:03:11].
## Against the course
- Lesson 34 "simplest loop that keeps going" may present a bare loop as the baseline; the speaker says the bare loop fails on teams and critical systems and the small-step loop is the real design. Does not contradict, adds the control view. Speaker also assumes the code is still read by people; lesson 54 (dark factory) argues the opposite choice.
## Usable material
- Diagnosis: a loop that ran overnight and produced one 40,000-line PR. First wrong: no controller limiting change size.
- Prediction: loop runs daily; the reviewer is away for a week; with and without flow control, how many open PRs.
- Non-code: a loop that rewrites 150 style-guide violations in a handbook, one section per day, with a checker that rejects new violations.
- Lever: change size per run vs review time.
