# Pydantic is STILL all you need: Jason Liu
- id: pZ4DIH2BVqg · url: https://www.youtube.com/watch?v=pZ4DIH2BVqg · date: unknown (AI Engineer World's Fair) · minutes: 15
- speaker / org: Jason Liu (author of a structured-output library)
- substance: 4 (a clear method: ask for typed data, check it in code, retry with the error text)
- lessons: 4
## Gist
Treat a model's reply as data with a defined shape, not as a string you parse and hope. Define the shape, add small checks that say what "correct" looks like, and on failure feed the error message back for one retry. The model call becomes an implementation detail behind the type. The transcript has no timestamps beyond the start, so none are given below.
## Ideas the course can use
- Ask for a shape, not a string: a defined set of fields, nested where needed. Without it you lose compatibility, composability and reliability. (→ 4)
- Checks written as ordinary code say what correct looks like, not the prompt: a total must equal price times quantity; every link in an answer must really exist (fetch it, drop it if not); an owner must be one of the meeting participants. (→ 4, → 26)
- Retry with the error text: "often one retry ... is basically enough"; the quality of the error message matters, and it helps people and models alike. (→ 4, → 27)
- Let the model choose the search, not just answer: a search request has a query, dates, limit, and which source to use; "latest news" needs a date filter, not embeddings. A compare question gives two parallel searches. (→ 4, → 20)
- Small classifier by shape: "spam / not spam" as a fixed set of labels; a reasoning field before the label raised accuracy "about 15%". (→ 4)
- Workflows as data: agents generate a plan as a graph and an engine runs it, rather than a loop that "hopes it terminates". (→ 37)
- Own the prompts, the data and the control flow; the model is hidden behind the type. (→ 4)
- Failure rate of 4 to 5% on complex checks; tuned smaller models went to about zero (his consulting work). (→ 4)
## Evidence and numbers
- "about 15%" accuracy gain from adding reasoning before a label (speaker's claim; no source).
- "40% growth month over month" of his library, "2% of the coverage of the OpenAI download" (self-reported; not for the course).
- "four to five% failure modes ... down to zero" after tuning on function calls (his consulting; unsourced).
- Receipt check "doesn't happen for 99% of cases but when it does ... a red bar" (anecdote).
## Against the course
- none found. It argues against the idea that an agent loop is the default shape for work.
## Usable material
- Non-code: an expense report agent where "line items must sum to the total" is checked in code; a campaign brief with required fields.
- DIAGNOSIS idea: an answer contains a web link that does not exist. Clue: no check fetched the link. First wrong step: the reply was taken as text.
- Prediction: if a check fails and you retry with no error text, vs with the error text: which fixes more?
- Recall: what is the benefit of writing "what correct looks like" as a check?
