# Full Walkthrough: Writing & Using Skills — Nick Nisi and Zack Proser
- id: pFsfax19yOM · url: https://www.youtube.com/watch?v=pFsfax19yOM · date: unknown · minutes: 81
- speaker / org: Nick Nisi and Zack Proser, developer experience engineers, WorkOS
- substance: 3
- lessons: 13, 14, 12, 17, 53
## Gist
A hands-on workshop in which the room builds a small skill (a "repo roast") and the speakers explain the craft: the description is a routing rule for the model, a few constraints beat a long script of steps, scripts inject exact data, and extra files load only when needed. The long question-and-answer part covers sharing skills across 60 engineers, evals, skill versus sub-agent, and non-code uses. Much of it is chat; the lesson-grade parts are the craft rules and the sharing problem.
## Ideas the course can use
- Always-loaded file versus skill: the always-loaded file should hold only what applies to every task (one line such as "we use this package manager"); anything for one kind of task goes into a skill. (→ lesson 12, lesson 13)
- The description is for the model, not for people: it decides routing. Name the domains, the words and the conditions. Ask the model "when would you load this?" to test it. (→ lesson 13, lesson 14)
- A few constraints ("never be vague", "cite a line and a commit") work better than a long novel of steps. A common failure mode is the bloated skill. (→ lesson 14)
- Deterministic data inside a non-deterministic task: a skill can run a command and insert its exact output before the model starts, so the model does not guess (and does not spend tokens finding it). (→ lesson 14, lesson 44)
- Progressive disclosure with a "router" file: a map of "if the task is X, read file Y". Load the scoring rubric only on a scoring run. (→ lesson 13)
- Confidence score as a gate: the skill asks questions until it rates its own understanding at or above a threshold. The speakers admit the number is loose; the value is the question loop that forces the person to clarify. (→ lesson 36, lesson 25)
- Where to get skills from: mine last week's transcripts for the tasks you keep repeating, especially what failed or annoyed you; ask the agent to propose skills. Things that cause the most "cognitive resistance" (copy a Slack ask into a ticket) are the best candidates. (→ lesson 14)
- Sub-agent versus skill: use a sub-agent when work needs its own context so the main window stays clean (reviews, checks). (→ lesson 17)
- Skills outside code: recruiting reports, blog style, sales outreach, video and image pipelines; non-technical colleagues share a skill by zipping the folder. (→ lesson 13, lesson 10)
- Sharing at scale is unsolved: ten near-identical skills in a shared store, who reviews changes, who retires a skill when a new model arrives. Suggested answers: public store plus forks kept locally; versioned plugin marketplaces; ask the model to review old skills against the new model. A manager in the room said teams block shared skills out of fear of this. (→ NEW: governing a skill library; → lesson 53)
## Evidence and numbers
- "it's 91% market" said of Claude as the room's daily driver (a hand count, not data) [00:11:03]
- Their eval method: run with and without the skill, grade with a rubric, fail the skill if the grade is lower with it [00:29:41]
- "a 30% drop... based on these numbers I made up" for an over-prescribed install skill [01:09:09] (not a fact; the speaker says the number is invented)
- A useful skill "as little as 30 lines of markdown" [00:06:24]
- Confidence rubric: five parts summing to 100, gate shown at 90 then 96 [01:00:49]
## Against the course
- None found. It adds a caution to lesson 13: more content in a skill is not better (see also vy7o1g2iHY8).
## Usable material
- Non-code prediction: "A recruiting team shares one report skill. Everyone now gets the same format. What is the new risk?" (nobody owns it; it drifts).
- Explanation prompt: "What belongs in the always-loaded file, and what in a skill?"
- Diagnosis seed: two shared skills with near-equal descriptions; the agent picks the wrong one. Fault at the description (the routing step).
