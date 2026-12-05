# Replacing 12K LoC with a 200 LoC Skill — David Gomes, Cursor
- id: WE_Gnowy3uw · url: https://www.youtube.com/watch?v=WE_Gnowy3uw · date: unknown · minutes: 19
- speaker / org: David Gomes, Cursor
- substance: 4
- lessons: 13, 37, 18, 24, 17
## Gist
Cursor replaced a feature (isolated working copies for parallel agents, plus "best of N" model comparison) that needed thousands of lines of code with a prompt-only command plus sub-agents. Less code to maintain, new abilities (switch mid-chat, many repos, better judging), but one real cost: the agent now has to be trusted to stay in its own working copy, where before it was physically unable to leave.
## Ideas the course can use
- Moving a rule from code to a prompt changes what it is: "it was physically impossible for it to touch other files" became "please do not forget". Same feature, weaker guarantee, "vibes-based" in long sessions. (→ lesson 18, lesson 12, lesson 24)
- Isolated working copies as the base of parallel work: separate checkouts so agents do not disturb each other; setup scripts run on each. (→ lesson 37)
- Best-of-N: the same task to several models in parallel, each in its own copy and its own context; a parent agent compares results, grades them and can combine parts of different answers. (→ lesson 38, lesson 41, lesson 30)
- Judging by a parent with context of all attempts gave better comparison than a separate judge icon, and made merging possible. (→ lesson 30)
- A harness part that is a guess: whether a model stays on the path is model-dependent (a smaller model often left the folder; two others did better), so the prompt must be tested per model. (→ lesson 24)
- Simple scorers for the staying-in-bounds rule: did work happen where expected, and did work happen where it must not. A pair of checks, one positive and one negative. (→ lesson 51, lesson 26)
- Prompt-as-code can sit on the server so it can be improved without a user update. (→ lesson 24)
- Discoverability cost: when a setting becomes a command, only people who know it use it. (→ lesson 24)
## Evidence and numbers
- "around 15,000 lines of code deleted" in the removal PR; previous version "maybe 4,000 lines", new prompt "around 40 lines" [00:03:22], [00:06:22] (the title says 12K and 200; the speaker gives different figures; fact candidates must use what he says)
- Feature shipped with the product's version 2.0 around October of the previous year [00:01:50]
- Worktrees "can be a bit slow to create... use up a lot of disk space... only work in Git repos" [00:17:21]
- Their own model had no training tasks for this environment [00:14:14]
## Against the course
- Lesson 37 may present worktrees as a neutral tool; this talk adds the real cost (disk, speed, git-only) and the guarantee trade-off. Lesson 18 (the model decides, the harness enforces) is confirmed by the loss of the physical guard.
## Usable material
- DIAGNOSIS: five agents run in parallel; one edits files in the main folder while the others stay in their copies. The fault is the instruction "stay here" that nobody enforces. Non-code twin: several agents drafting sections of one report in one shared document.
- Prediction: "You replace a code guard with a sentence in a prompt. What breaks first, and when?" (long sessions, smaller models).
- Lever: session length against how often the agent leaves its folder.
