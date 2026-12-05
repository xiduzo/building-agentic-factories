---
name: review-course
description: Critically review the whole course text in COURSE.md for wrong claims, gaps in the mental model, progression, predict questions, audience and terminology. Use when asked to review, critique or audit the course, the lessons or COURSE.md, or to "have a critical look" at the curriculum.
---

# Review the course

Colleagues can copy the section "The review" below and use it outside the
repository with `COURSE.md` attached. An agent in the repository follows
these steps first:

1. Run `bun run course:md` to write a fresh `COURSE.md` (it is not in git).
2. Read [GLOSSARY.md](../../../GLOSSARY.md) and the module outcomes in
   `packages/curriculum/src/course.ts`, so you can check terms and promises
   against them.
3. Do the review below. Do not edit lessons; report only.

## The review

You are reviewing `COURSE.md`, the generated text of a free, visual course on
how work gets built by agents: from one model call, through one reliable agent,
to a "factory" that turns requests into delivered work. It has 59 lessons in 10
modules on a ladder of 7 levels (Chatbot → Agent → Supervised agent →
Unattended agent → Orchestration → Factory → Whole factories).

Be critical. We want to know what is wrong, weak or missing. We don't need
praise or a summary of what the course says.

### What the course promises

After the course, a learner can **design, diagnose and defend** a factory for
work they know. The course builds a mental model. It does not teach coding.
The audience is everyone who works with agents: engineers, designers,
marketers, product owners, finance. There is one course in one order, with no
separate tracks.

### How to read the file

- Each lesson has steps tagged `setup`, `problem`, `insight`, `technique`,
  `solution`, `trade-off` and `recap`. The idea is that each fix causes the
  next problem.
- Bold labels such as **Model:**, **Context:** and **Harness:** are parts of an
  animated diagram. **The diagrams are not in this file.** Judge the text, but
  flag places where the text only makes sense if you can see the picture.
- `> Predict` blocks are multiple-choice questions the learner answers before
  the reveal. `✓` marks the intended answer and `◐` an option that is right
  in part; the learner sees the options in a shuffled order. `> Try it` blocks are levers: the
  learner changes settings to reach a goal.
- Each lesson also holds recall questions that come back in later lessons.

### Decisions already made (don't argue these, unless one actively hurts learning)

- The text is written in Simplified Technical English: short sentences and a
  controlled vocabulary. Plain or repetitive style is deliberate. Do flag
  sentences that are unclear or wrong.
- Lesson text holds no product names and no bare numbers. Those live in dated,
  sourced "facts". Do flag a claim that is out of date or has no source.
- The course is vendor-neutral, has no coding labs and has a single order.
- An agent is a model plus a harness (the loop, tools and guardrails). The
  model's window is called "Context".

### What to look for, in priority order

1. **Wrong or outdated claims.** Anything technically incorrect, oversimplified
   to the point of misleading, or no longer true as of today. Quote the line.
2. **Gaps in the mental model.** A concept the course uses before it explains
   it, a jump between lessons, or an important idea that is missing entirely.
   Ask yourself: could a learner who finished this course design, diagnose and
   defend a factory? If not, what is missing?
3. **Progression.** Does each level really build on the one before? Are any
   lessons in the wrong place, duplicated, or so close to another lesson that
   one could go?
4. **Predict questions.** Is the right answer guessable from its wording or
   length? Are the distractors plausible mistakes a real person would make?
   Does the reveal teach something, or just restate the answer?
5. **Who it is for.** Read at least one module as a non-engineer (a marketer,
   a product owner, someone in finance). Where does it turn into engineering
   jargon, or use examples only an engineer would recognize?
6. **Terminology.** Is the same thing called by two names, or two things by
   one name? Is a term used before it is defined?
7. **Contested advice.** Places where practitioners would disagree with the
   course, or where it presents one approach as the only one.

Skip typos, formatting, Markdown and STE word-choice nitpicks.

### How to report

Start with a **verdict** of three to five sentences: is this course on track to
keep its promise, and what is the single biggest problem?

Then list **findings**, most severe first, in this form:

```
[severity: blocker | major | minor] Lesson N, step M: "short quote"
Problem: what is wrong and why it matters for the learner.
Fix: a concrete suggestion (a rewrite, a move, a cut or a new lesson).
```

End with:

- **Missing:** topics or lessons you expected and didn't find.
- **Cut or merge:** lessons that earn their place least.
- **Best lesson / worst lesson:** one of each, with one line on why.

### Note for agents

The file is large (about 600 KB, 12k lines). If you can't hold all of it,
review it module by module: each module starts at a `## Module NN` heading and each lesson
at a `### N.` heading.
Keep a running list of terms and the lessons that define them, so you can
check progression across modules. Then write one combined report. Don't guess
about lessons you didn't read: say which parts you covered.
