# Your Attention Is the Bottleneck, Not Your Agents — Zack Proser, WorkOS
- id: so9l_MwS2yg · url: https://www.youtube.com/watch?v=so9l_MwS2yg · date: n/a · minutes: 25
- speaker / org: Zack Proser, Applied AI team, WorkOS
- substance: 3
- lessons: 48, 53
## Gist
Agents can loop without limit; the person cannot. Attention degrades under load, so he builds a personal stack: a layer that filters chat and ticket noise, voice input, remote control of a running agent session so he can step away, and a weekly pass in which an agent reads his own past sessions to find missing skills. Personal workflow talk with a few usable points on verification gates and on learning.
## Ideas the course can use
- The human's attention is the hard constraint; scaling output linearly with the tools leads to burnout "turbo". (→ lesson 48, 53)
- Verification gates in three levels: 1 lint, build, unit tests via hooks; 2 the agent must click through the app in a browser; 3 a second agent checks against written rules and feeds back. "Speed requires safety." (→ lesson 48, 51)
- Close the loop: give the agent the tool to run and check its own fix (here it posted into a chat channel and watched the bot respond), so the human returns to a finished loop. (→ lesson 26, 48)
- Filter layer: an agent reads chat and tickets, de-duplicates asks, and surfaces the real ones so the human stays on the key task. (→ lesson 48)
- Weekly pass over session logs: look for where you spent thinking tokens or argued over ambiguity; the delta is a missing skill or tool; the harness gets smarter. (→ lesson 53)
- Chunky multi-layer features break parallel work; answer: separate working copies, agent teams with clear prompts, stronger gates. (→ lesson 48)
## Evidence and numbers
- Anecdotal: voice at about 184 words per minute; agents loop a night shift on tickets tagged "agent ready" every 15 minutes (his plan). No data.
## Against the course
- Somewhat against "more parallel agents is better": cites a well-known developer who runs four agents and is wiped out by 11:00. Nuance only.
## Usable material
- Q&A first-hand: "don't use AI to do something you don't already know how to do" (so you can catch the wrong answer); for early-career people, hand-code some to build the scar tissue. Fits a lesson on who can supervise.
- Diagnosis: engineer fixes 150 bugs a day in parallel; quality unverified; first wrong point: no gate or human capacity limit.
- Non-code: a person running agents on a campaign still must judge "is the criterion met for the business".
