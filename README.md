# Taste

Practise noticing errors, comparing alternatives, and making decisions you can explain. Each question shows one to four original scenario images. Answers with a defined criterion get immediate feedback. Judgment questions also mark a strongest answer and say what would change the call. Written reasons are never scored.

Questions are grouped into eight lasting topics that follow how software is made (see `taxonomy.js`): product and priorities, interface and accessibility, code and architecture, testing and operations, data and experiments, AI systems and evals, security and privacy, and writing and collaboration. Scenarios come from many settings, such as health, finance, logistics, agriculture, education, public services and field work with customers. Most new questions are drawn scenes: UI mockups, charts, diffs, traces and agent sessions. Learners can practise all topics or pick one.

Each question has a level: 1 notice a detail, 2 compare alternatives, 3 judge a system or process. After a varied opening, the first pass goes level by level with topics mixed. Unseen questions always come first, then the ones seen least and longest ago, and missed items come back a few rounds later. `./?q=<id>` links straight to one question. This is repeatable practice, not an unlimited supply of unique questions. No account or back end is required. Which questions were seen and missed is stored in the browser and summed up under “Your practice”; written reasons are not retained or sent.

## Try it locally

Run `python -m http.server 8000` from this folder and open `http://localhost:8000/`.

## Keeping it current

The field moves quickly, so the bank is maintained rather than finished. The rules, also shown on the [Why page](why.html):

- **Principles and dispositions are the stable core.** Every question names one timeless principle and one disposition in `curation.js`. Add a new principle only when several questions need it.
- **Timeless or current.** Mark a question `current` when its justification depends on today's standards, tools or research (WCAG, platform guidelines, AI eval practice), and give it the month it was last reviewed and its sources.
- **Six-month review.** `tools/check.mjs` fails when a current question has gone more than six months without review. GitHub Actions runs it on every push and on the first of each month. To clear it, re-check the sources, then update the month, mark it timeless, revise it, or archive it.
- **Archive, never delete.** Move a retired question to `archive.js` with the date, the reason and the replacement's id. Retired ids are dropped from learners' revisit queues automatically.
- **Log what changed.** Add a line to `changes` in `curation.js` so returning learners can see what is new.
- **Topics are open.** New fields are welcome when a principle can be practised there with a justification that holds up.

## Add a question

Add a drill in `visual-drills.js` (or `judgment-drills.js` when the tempting option is the weaker one, or `drills.js` for text-only ones), and its entry in `curation.js`, with a stable unique `id`, its topic in `taxonomy.js`, a `level`, a skill label, one to four scenes, one question, and feedback for every choice. Every question has a zero-based `correct` index for its strongest answer. Judgment questions also get a `why` prompt and a `shifts` line saying what would change the call. End with one useful takeaway, and make sure the justification would hold up if someone checked it.

A scene is either short text lines (`scene` or `code`) or a drawing made with the helpers in `visuals.js` (`art`, plus `bars`, `plot`, `pie`, `diff`, `btn`, `panel`, `bubble` and others). Every drawing needs `alt` text that describes what matters, because screen readers read it instead of the picture. Answers are shuffled every time a question is shown, so feedback must not mention letters or positions. Yes/No and numbered steps keep their order; add `fixed: true` when the choices follow the order of the picture.

Don't let the form give the answer away. Make every option one a sensible person might pick, keep the labels about the same length, and make sure the more elaborate option is sometimes the weaker one. The check fails if the strongest answer favours a position or usually has the longest label.

Run `node tools/check.mjs` before committing. It checks the structure, flags text likely to run off a drawing, and confirms each topic's rotation visits every drill. Then look at the new question at 320px wide.

## Deploy

Set GitHub Pages to deploy from `main` and `/ (root)`. Use the site URL shown in the Pages settings to verify the deployed revision. This site has no build step or dependencies.
