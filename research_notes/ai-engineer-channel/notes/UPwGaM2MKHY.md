# The Log Is The Agent - Ishaan Sehgal, Omnara
- id: UPwGaM2MKHY · url: https://www.youtube.com/watch?v=UPwGaM2MKHY · date: unknown · minutes: 19
- speaker / org: Ishaan Sehgal, Omnara (CEO)
- substance: 4 (a strong mental model for state and recovery; the lock-in warning is also useful)
- lessons: 33, 45
## Gist
An agent is not the model or the runtime; it is its append-only log of events (inputs, outputs, tool calls and results, permissions, failures). Workers read the log, advance the agent one step, write back, and may vanish. Everything else (context window, screen, debugging, audit, summary) is a view of the log. The speaker's firm sells such a platform.
## Ideas the course can use
- Agent as save file: the game engine, console and controller can be replaced and the character survives because its state is in the file. (→ 33)
- The loop is disposable: rebuild state from the log, ask the model for the next step, append, repeat; any worker can pick up where another died. (→ 33, → 45)
- Everything is a projection of the log: model context, interface, debugging, audit, even the summary. (→ 33)
- Summaries are lossy: keep the raw log and treat a summary as a view. If you keep only the summary you "lost part of the agent". (→ 33, → 20)
- The log holds the agent's view of the world, not the world: after an email is sent, going back in the log does not unsend it. (→ 45, → 26)
- Properties that follow: crash recovery (a permission prompt survives a process death), one worker serving thousands of agents, forking a run to try different models, sharing by granting access to a log instead of pasting a transcript, change of provider as an adapter problem. (→ 45)
- Lock-in sits in the log: models and tools can be swapped, but whoever holds the history holds the agent. (→ 45, → NEW: who owns the history)
- Many harnesses write logs as a side effect; one failed write loses data. (→ 45)
## Evidence and numbers
- none measured. Claims about other tools' logs (loss of data, corrupt state) are the speaker's, from "a lot of GitHub issues" [00:09:58]; do not use as facts.
## Against the course
- Nuances any lesson that treats "memory" as a separate store inside the agent: here memory is a view of one log. Not a contradiction; a different cut.
## Usable material
- DIAGNOSIS idea: a long run stops at a permission prompt, the process dies, a restart resumes with the prompt gone and the agent idle. First wrong step: the pending permission lived in process memory, not in the log.
- Non-code: a case file for a claim handler agent; any clerk can take over because all is in the file.
- Prediction: if you fork the log back to before an email was sent, is the email unsent? (no)
- Recall: what is lost if you keep only the summary?
