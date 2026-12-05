# Course improvement plan, round 2, 2026-12-05

Two more outside reviews read the course export with the `review-course`
prompt: one by Gemini, one by ChatGPT. We did not take them as truth. We
checked each finding against the lesson text, against our research, and
where we had no research, against new sources. This report holds what we
found and what we changed.

Gemini read a file that was cut off at lesson 39 again, so it says nothing
about modules 08 to 10. ChatGPT read all 58 lessons, and grounded its
findings in about twenty of them.

## What we refused

Most major findings quote one sentence, and the lesson answers the finding
one or two steps later.

| Review claim | Why it does not hold |
|---|---|
| Lesson 45 does not teach safe recovery | Steps 6 to 8 teach the crash before the log entry, the fixed name and "a timeout means unknown, ask the receiver" |
| Lesson 22: an allowlist looks safe | Step 7 says that each exception is a hole, and names a site that stores files as a way out |
| Lesson 6: the model owns the stop | The same step makes a limit on turns part of the design. Lesson 7 is "Who says done?" |
| Lessons 3, 10, 19, 31: dates, prices, example numbers | They are facts with a source, or the lever says "the numbers are an example" |
| The later course is software only | We counted the words. Modules 08 and 09 are balanced. Lessons 37 and 40 are the two real outliers |
| Merge lessons 13 and 14, 18 and 23, fold 34 | The repetition is small, and lesson ids stay |

## What holds

1. **The questions give their answer away.** We measured all 325
   predictions and recall questions. The right option was the longest
   option in 203 (62%) and stood second in 198 (61%). The player showed the
   options in the order of the lesson, and no content rule looked at this.
   Our own evidence table already said that multiple choice works only when
   the wrong options are plausible.
2. **Lesson 36, the confidence dial.** The lever let an agent act on its
   own score from zero to ten. Studies from 2026 find that agents are much
   too sure of their own success. The three rules of the lesson (risk,
   missing information, failed tries) are the supported ones.
3. **Lesson 56, the tolerance.** The lever set a payment control from the
   workload of the clerks. The documentation of three large accounting
   systems sets a tolerance for each type of difference, with a share and a
   fixed cap.
4. **Lesson 20, "any two of the three are tolerable".** The source of the
   rule says that it is not sufficient. Text from a stranger and a tool
   that acts can do harm with no private data. The lesson also did not name
   the design that lesson 56 uses: a reader with no tools that passes only
   fields.
5. **Lesson 26, the figure store.** The step names "a figure from the wrong
   year" as the problem. An id does not repair that: the model can cite the
   wrong id.
6. **Lesson 54, "dark: nobody reads the work".** Dark means that no person
   reads each result. People still read samples, exceptions and the
   evidence. The lesson did not say so.
7. **Two gaps in "defend".** Nothing compared a factory with the old way of
   doing the work. Nothing taught how to stop a factory, contain the damage
   and start it again. Our finance research (F8: parallel run, tripwire,
   change control) already asked for the second.

Smaller points that hold: "digital twins" in lesson 50 is the name of one
team, and testers say fake or emulator; the router of lesson 49 needs a
rule for a change whose effect it cannot tell; the lever of lesson 32 calls
a trend that it extends the "true value"; lesson 4 says "cannot" one step
before it names the gaps.

## What we changed

1. **Questions.** A content rule refuses a right option that its length
   gives away, a lesson in which the longest option is right most of the
   time, and an option that points at another option. The player shows the
   options of each question in a fixed order of its own, made from the
   words of the question. The wrong options of all questions became real
   mistakes.
2. **An option can be right in part.** A question can mark an option as
   right in part, with a sentence on what it misses. The player says so to
   a learner who picks it, and then shows the better option. It counts as
   not right. Certification exams use the same form: more than one option
   works, and one is best.
3. **Every option has a reason.** Each wrong option says what the mistake
   in it is. After the pick, the player shows the reason under each option,
   and a content rule refuses an option with no reason.
4. **Precision edits** in lessons 4, 20, 26, 32, 36, 49, 50, 54 and 56.
5. **A design sheet.** The capstones ask the same questions in the same
   order, now with two more: what the old way costs, and how you stop the
   line. The learner answers them for work that they know.
6. **A new lesson** at the end of module 09: stop, contain, restart. It
   also covers a provider that is down or that retires a model.
7. **A second example with weight** in lessons 37 and 40.

## The evidence

Two research agents read these on 2026-12-05. "Summary" means that the
agent read a search summary and not the page. Check a figure before it
becomes a fact.

| Point | What the evidence says | Source |
|---|---|---|
| Length and place of the right option | Guidelines ask for options of about one length and a balanced place. Writers and guessers both prefer the middle. The size of the length effect is small to medium and weakly measured | [Haladyna 2002](https://experts.umn.edu/en/publications/a-review-of-multiple-choice-item-writing-guidelines-for-classroom/) (summary), [Attali and Bar-Hillel 2003](https://cris.huji.ac.il/en/publications/guess-where-the-position-of-correct-answers-in-multiple-choice-te/) (summary), [Casua 2018](https://journals.copmadrid.org/psed/art/psed2018a20) |
| Plausible wrong options | The benefit for later recall depends on wrong options that compete | [Little and Bjork](https://bjorklab.psych.ucla.edu/wp-content/uploads/sites/13/2017/01/LittleBjorkMC2014.pdf) (summary) |
| Confidence of an agent in itself | Agents with a low success rate predicted a high one. It gets worse over tasks of many steps | [arXiv 2602.06948](https://arxiv.org/abs/2602.06948), [arXiv 2512.24661](https://arxiv.org/abs/2512.24661) (both summary) |
| When to hand over to a person | One maker names two triggers: a limit on failed tries, and actions with high risk. It names no score of the model | [OpenAI guide](https://cdn.openai.com/business-guides-and-resources/a-practical-guide-to-building-agents.pdf) |
| Tolerances in invoice matching | One tolerance for each type, as a share, an amount or both. The default of one system is zero | [Dynamics 365](https://learn.microsoft.com/en-us/dynamics365/finance/accounts-payable/accounts-payable-invoice-matching), [SAP](https://learning.sap.com/courses/invoice-verification-in-sap-s-4hana/entering-invoices-with-variances-1) (summary), [Oracle](https://docs.oracle.com/en/cloud/saas/financials/25d/faipp/invoice-tolerances.html) (summary) |
| Two of three | The rule is a supplement and not sufficient. Untrusted text with a change of state can still harm | [Meta](https://ai.meta.com/blog/practical-ai-agent-security/), [Willison](https://simonwillison.net/2025/Nov/2/new-prompt-injection-papers/) |
| All three needed | A plan fixed before the untrusted text is read, a reader in quarantine, a check at each tool call, a person for actions with consequence | [Beurer-Kellner 2025](https://arxiv.org/abs/2506.08837) (summary), [CaMeL](https://arxiv.org/abs/2503.18813) |
| "Digital twin" | The name of one team for copies of services. A twin normally follows the real thing live. No figure for how faithful the copies are | [StrongDM](https://factory.strongdm.ai/techniques/dtu) |
| When not to build | Use the simplest solution. An agent pays where rules fail | [Anthropic](https://www.anthropic.com/engineering/building-effective-agents), [OpenAI guide](https://cdn.openai.com/business-guides-and-resources/a-practical-guide-to-building-agents.pdf) |
| A stop control | The law asks for a way to stop a high-risk system in a safe state | [EU AI Act, Article 14](https://artificialintelligenceact.eu/article/14/) |
| A model that is retired | One maker gives at least 60 days of notice, another at least 6 months for most models | [Anthropic](https://platform.claude.com/docs/en/about-claude/model-deprecations), [OpenAI](https://developers.openai.com/api/docs/deprecations) |

Thin evidence: we found no independent account that compares the full cost
of a factory with the old way, so the course teaches the method with
example numbers. How to restart a line after an incident is the opinion of
practitioners.
