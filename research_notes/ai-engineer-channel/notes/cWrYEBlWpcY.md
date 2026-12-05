# Stop Shipping LLM Settings That Only Win on Paper - Rohan Pandey & Balaji Varadarajan, DigitalOcean
- id: cWrYEBlWpcY · url: https://www.youtube.com/watch?v=cWrYEBlWpcY · date: unknown · minutes: 6
- speaker / org: Rohan Pandey, Balaji Varadarajan, DigitalOcean
- substance: 2 (a demo of a search tool for model-serving settings; the title promises more than the content)
- lessons: 4, 51
## Gist
The demo shows an agent that searches for the best serving settings of a model (how it is hosted, not how it is prompted) by trying many settings, scoring each, and changing them with a method that narrows the search. It runs for hours and ends with a report and a tuned settings file. Only the speaker's own runs are shown; the title's "win on paper" idea is not argued.
## Ideas the course can use
- Settings found by search against several traffic types (short chat, long chat, retrieval, batch classification) instead of one default: a setting is good only for the load it was tested on. (→ 51)
- Score each trial by useful output per unit time ("good put"), then keep the best trial; a report records each trial. (→ 51)
- A search loop with a fixed number of trials, run in the background, is a cheap way to use compute to tune a system. (→ 4)
## Evidence and numbers
- "improvement of 17.5% in terms of tokens generated" on one model after 50 trials [00:04:36] (own run; no source; fact candidate only as an illustration)
- On a second model, nine trials: "token throughput doubled" and inter-token delay "reduced by almost half" [00:05:09]
- Runs took "a couple of hours" up to "four or five hours" [00:03:31]
## Against the course
- none found.
## Usable material
- Non-code: none strong. A kitchen with a default oven setting versus one tested for each dish.
- Prediction: a setting wins on the short chat test; will it win for long documents too? (not necessarily)
- No failure story.
