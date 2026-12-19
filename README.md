# Taste

Practise noticing errors, comparing alternatives, and making decisions you can explain. Each question shows one to four original scenario images. Answers with a defined criterion get immediate feedback. Judgment questions offer a trade-off without scoring the learner's opinion or their written explanation.

The starter sequence mixes spelling, code comments, recurring mistakes, verification and tool judgment. After the starter sequence, the reviewed bank keeps rotating and missed items can come back. This is repeatable practice, not an unlimited supply of unique questions. No account or back end is required. Progress is stored in the browser; written reasons are not retained or sent.

## Try it locally

Run `python -m http.server 8000` from this folder and open `http://localhost:8000/`.

## Add a question

Add a drill in `drills.js`, with a stable unique `id`, a skill label, one to four scenario images described as short lines, one question, and feedback for every choice. Give objective questions a zero-based `correct` index, and judgment questions a `why` prompt instead. End with one useful takeaway. Use original or licensed examples, keep the scenario text short and legible at 320px, test the answer and feedback, and check that changing the order does not change what the question means. If changing the number of drills, make the rotation step and bank length coprime so every drill can appear once per pass.

## Deploy

Set GitHub Pages to deploy from `main` and `/ (root)`. Use the site URL shown in the Pages settings to verify the deployed revision. This site has no build step or dependencies.
