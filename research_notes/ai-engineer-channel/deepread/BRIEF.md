# Deep-read brief

You read full transcripts of AI Engineer conference talks and write notes that a course author will
use to extend the course "Building Agentic Factories".

## The course, in short
Free, visual, vendor-neutral, no coding. Learners step through animated diagrams. Promise: after the
course a learner can DESIGN, DIAGNOSE and DEFEND a factory (agents turning requests into delivered
work) for work they know: code, but also reports, campaigns, finance, design. Readers are engineers
and non-engineers. Outline: ../course-outline.md (58 lessons). The full text is ../../../COURSE.md
(very large: never read it whole; grep for a lesson heading like "^### 25\. " and read only that
lesson, when you need to check what the course already says).
Lesson tools the course has: predictions (choose an option), levers (move a dial to reach a goal),
explanations (learner writes, compares with a sample), diagnoses (find the part of a figure where the
work first went wrong), recall questions. Product names stay out of lesson text; any number, date or
product claim becomes a "fact" with a source and review date.

## Inputs
- Your batch file: deepread/batch-NN.tsv (n, id, lessons, title, reason).
- Transcript for a video id: look it up in ../done.log (line "<id> <path to transcript.md>").
  The same folder has meta.json (description, upload date, chapters) and transcript-sentences.json
  (sentences with start times: use these for timestamps).
- If a talk has no transcript (not in done.log), write its note from meta.json/title only and mark
  "transcript: missing".

## Output 1: one note per talk: notes/<id>.md
```
# <title>
- id: <id> · url: https://www.youtube.com/watch?v=<id> · date: <upload date> · minutes: <n>
- speaker / org: ...
- substance: 1-5 (5 = a lesson-grade idea or evidence; 1 = pitch with nothing general)
- lessons: <numbers it informs>
## Gist
2-4 sentences: the argument, in plain words.
## Ideas the course can use
- bullets: patterns, mental models, vocabulary, failure modes. Each bullet ends with (→ lesson N) or (→ NEW: <topic>).
## Evidence and numbers
- "<short quote or exact claim>" [hh:mm:ss] (fact candidate: what it would support). Only claims the speaker actually says.
## Against the course
- where the talk contradicts or nuances what a lesson says (name the lesson, say what), or "none found".
## Usable material
- failure stories that could become a DIAGNOSIS step; non-code examples; prediction/lever ideas;
  recall or explanation prompts. Or "none".
```
Keep each note under ~450 words. Be faithful: no claims the talk does not make. Pitches get a short note.

## Output 2: deepread/batch-NN.summary.md (under ~900 words)
- The 5-10 strongest ideas of the batch, each with talk ids and target lessons.
- Proposed changes: per lesson (edit / new step / new diagnosis / new fact), and any NEW lesson or
  module ideas, with the talks that back each.
- Tensions: talks that disagree with each other or with the course.

## Resuming
Some notes already exist in notes/. Skip any talk whose notes/<id>.md exists (do not rewrite it), but
DO read those existing notes when you write the batch summary, so the summary covers all talks of
the batch. Do the work yourself: do not spawn sub-agents. Write each note as soon as you finish a
talk, so work survives an interruption.
