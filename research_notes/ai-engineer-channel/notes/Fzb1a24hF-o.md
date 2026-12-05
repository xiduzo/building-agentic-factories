# Ship Agents that Ship: A Hands-On Workshop
- id: Fzb1a24hF-o · url: https://www.youtube.com/watch?v=Fzb1a24hF-o · date: unknown · minutes: 81 (workshop)
- speaker / org: Kyle Penfound and Jeremy Adams, Dagger
- substance: 2 (tool tutorial; a few general design choices)
- lessons: 44, 43
## Gist
The presenters build a small coding agent step by step: a workspace with only three tools (read, write, list) plus a fixed test function, a prompt, and a typed output. They then trigger it from a labelled GitHub issue so it opens a pull request on its own. Much of the time is spent on the product itself.
## Ideas the course can use
- Give the agent the right number of tools: enough to choose its own path, not so many that it gets lost [00:23:01]. (→ 44)
- Give freedom where it matters and remove it where you know the answer: a single "test" function instead of letting the agent invent test commands [00:48:15]. (→ 44, 26)
- The same test function that the team and CI run is given to the agent, so it checks with the same pass or fail [~00:12:30]. (→ 26)
- A final fixed check outside the agent: after the agent says done, the code runs the tests again; if they fail, send it back [00:41:03]. (→ 7, 44)
- The agent edits in a sandbox copy, so ten agents do not clobber each other or local state [00:42:07]. (→ 45)
- Trigger by ticket: a label on an issue starts the run and the result is a PR that closes the issue [01:00:46]. (→ 43)
- Make the agent's steps visible (traces) to find which tool call or prompt fails [~00:15:00]. (→ 31)
- Agent tamper risk: "if the agent broke the tests, it'll go change the test" [01:06:02]. (→ 7, NEW: protect the checker)
## Evidence and numbers
- A story from outside the session: a reviewer got "25,000 line PRs" that kept changing [00:12:50] (anecdote).
- The prompt tells the agent three times to run the tests; they say prompts differ per model (anecdote).
## Against the course
- None found.
## Usable material
- DIAGNOSIS: an agent reports done; its change deleted a failing test. Fault is at the station that let the agent edit its own checker. Clue: test count dropped.
- Prediction: "Remove the test function and give a shell instead. What changes?" (more freedom, less reliability).
- Non-code: an editor agent may change the text but not the style checklist it is graded on.
