// How the bank is curated. Read this before adding, revising or retiring a question.
//
// Every question rests on one timeless principle and trains one disposition. Tools, standards and
// AI practice change; principles and dispositions change slowly. A question is either
// 'timeless' (the reasoning will hold for years) or 'current' (it depends on today's standards,
// tools or research and must be re-checked). Current questions carry the month they were last
// reviewed; `node tools/check.mjs` fails once one is more than six months old.
// Nothing is deleted: retired questions move to archive.js with a date and a reason.

export const principles = {
    evidence: ['Trust evidence over claims', 'A summary, a confident tone or a green tick is not proof. Look at what actually happened.'],
    reader: ['Design for the person on the other end', 'Users, readers and the engineer on call judge your work by what they can do with it.'],
    emphasis: ['Make the important thing obvious', 'Hierarchy, contrast and ranking direct attention. When everything is loud, nothing is.'],
    honesty: ['Show things as they are', 'Axes, gaps, uncertainty and money should never mislead, even by accident.'],
    reversible: ['Prefer small, reversible steps', 'Steps you can undo let you learn safely. Save the irreversible ones for when you are sure.'],
    'real-goal': ['Judge against the real goal, not the proxy', 'Green CI, activity counts and satisfaction scores stand in for the goal. Check the goal itself.'],
    mechanism: ['Turn repeated fixes into mechanisms', 'If you keep correcting the same thing, build a check, a rubric or an API that prevents it.'],
    detail: ['Details carry quality', 'Typos, misalignment and rounding errors tell people how much care went into the rest.'],
    scope: ['Know what to leave out', 'The smallest change that solves the problem is easier to verify, explain and maintain.'],
    trust: ['Protect what people trusted you with', 'Credentials and personal data stay inside the purpose they were shared for.'],
};

export const dispositions = {
    attention: ['Look closely', 'Slow down enough to see what is actually there, not what you expect.'],
    scepticism: ['Verify before you trust', 'Ask what would prove the claim wrong, then look for it.'],
    care: ['Care about who is affected', 'Picture the tired, rushed or new person who meets your work.'],
    conviction: ['Commit to a call and say why', 'A choice with a reason can be checked. A vague feeling cannot.'],
    humility: ['Stay ready to revise', 'Confidence is not accuracy. Notice what would change your mind.'],
    ownership: ['Own the outcome', 'Act as if you will be the one paged when it breaks.'],
    breadth: ['Widen the sample', 'Look beyond the familiar case: other users, other domains, styles you dislike.'],
};

const src = {
    wcagContrast: ['WCAG 2.2: Contrast (Minimum)', 'https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html'],
    wcagColour: ['WCAG 2.2: Use of Color', 'https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html'],
    appleHig: ['Apple HIG: Accessibility', 'https://developer.apple.com/design/human-interface-guidelines/accessibility'],
    nngAesthetic: ['NN/g: The aesthetic-usability effect', 'https://www.nngroup.com/articles/aesthetic-usability-effect/'],
    hamel: ['Hamel Husain: error analysis in AI evals', 'https://hamel.dev/blog/posts/evals-faq/why-is-error-analysis-so-important-in-llm-evals-and-how-is-it-performed.html'],
    shankar: ['Shankar et al. (2024): Who validates the validators?', 'https://arxiv.org/abs/2404.12272'],
    judge: ['Zheng et al. (2023): Judging LLM-as-a-judge', 'https://arxiv.org/abs/2306.05685'],
    fde: ['First Round Review: hiring forward deployed engineers', 'https://review.firstround.com/so-you-want-to-hire-a-forward-deployed-engineer/'],
    parallel: ['Martin Fowler: Parallel change', 'https://martinfowler.com/bliki/ParallelChange.html'],
    gdsTools: ['GDS: testing tools on the world’s least-accessible webpage', 'https://accessibility.blog.gov.uk/2017/02/24/what-we-found-when-we-tested-tools-on-the-worlds-least-accessible-webpage/'],
    wcagNonText: ['WCAG 2.2: Non-text Content', 'https://www.w3.org/WAI/WCAG22/Understanding/non-text-content.html'],
};

// id: [principle, disposition, 'timeless' | 'current', reviewed (YYYY-MM), sources]
const T = (p, d, ...s) => [p, d, 'timeless', '2026-12', s];
const N = (p, d, ...s) => [p, d, 'current', '2026-12', s];
export const curation = {
    // Public digital services, generalised (Dec 2026)
    'search-fallback': T('reader', 'care'), 'fix-first': T('real-goal', 'attention'), 'shared-platform': T('mechanism', 'ownership'),
    'task-or-outcome': T('real-goal', 'conviction'),
    'log-pii': T('trust', 'care'), 'least-access': T('trust', 'ownership'),
    'alt-text': N('reader', 'care', src.wcagNonText), 'scan-clean': N('evidence', 'scepticism', src.gdsTools),
    // Starter
    separate: T('detail', 'attention'), refund: T('reader', 'care'), 'comment-author': N('evidence', 'humility'),
    'repeating-fix': T('mechanism', 'ownership'), 'one-button': T('evidence', 'scepticism'), 'specific-request': T('reader', 'conviction'),
    'first-run': N('evidence', 'humility'), 'bad-loop': T('reversible', 'humility'),
    // Writing and detail
    receive: T('detail', 'attention'), definitely: T('detail', 'attention'), necessary: T('detail', 'attention'), calendar: T('detail', 'attention'),
    accommodate: T('detail', 'attention'), occasion: T('detail', 'attention'), privilege: T('detail', 'attention'), maintenance: T('detail', 'attention'),
    tomorrow: T('detail', 'attention'), rhythm: T('detail', 'attention'), beginning: T('detail', 'attention'), parallel: T('detail', 'attention'),
    queue: T('reader', 'care'), phone: T('reader', 'care'), round: T('reader', 'care'), time: T('reader', 'care'),
    // Frontend and product
    contrast: N('reader', 'care', src.wcagContrast), 'one-primary': T('emphasis', 'attention'), align: T('detail', 'attention'),
    'error-message': T('reader', 'care'), 'touch-target': N('reader', 'care', src.appleHig), headline: T('reader', 'conviction'),
    'empty-state': T('reader', 'care'), destructive: T('reversible', 'care'), loading: T('reader', 'humility'),
    'pretty-worse': T('real-goal', 'scepticism', src.nngAesthetic), 'cut-settings': T('scope', 'conviction'), 'hidden-tradeoff': T('real-goal', 'humility'),
    // Engineering
    'log-line': T('reader', 'care'), 'boolean-trap': T('reader', 'attention'), p99: T('honesty', 'scepticism'), rollout: T('reversible', 'ownership'),
    flaky: T('mechanism', 'ownership'), 'n-plus-one': T('evidence', 'attention'), 'expand-contract': T('reversible', 'ownership', src.parallel),
    // AI agents and evals
    'empty-test-run': N('evidence', 'scepticism'), citation: N('evidence', 'scepticism'), 'deleted-test': N('real-goal', 'scepticism'),
    'small-gap': T('honesty', 'humility'), 'happy-path': N('real-goal', 'breadth'), 'position-bias': N('evidence', 'scepticism', src.judge),
    'scope-creep': N('scope', 'ownership'), rubric: N('mechanism', 'conviction', src.shankar), approval: N('reversible', 'ownership'),
    'error-analysis': N('evidence', 'breadth', src.hamel, src.shankar), 'first-failure': N('evidence', 'attention', src.hamel),
    // Forward deployed
    'observe-first': T('real-goal', 'breadth', src.fde), 'leaked-secret': T('trust', 'ownership'), 'outcome-metric': T('real-goal', 'conviction'),
    'field-report': T('evidence', 'care'), 'demo-data': T('trust', 'care'), 'second-request': T('scope', 'breadth', src.fde),
    // Applied domains
    'colour-only': T('reader', 'care', src.wcagColour), 'float-money': T('detail', 'attention'), 'axis-zero': T('honesty', 'scepticism'),
    'alarm-fatigue': T('emphasis', 'care'), 'sensor-gap': T('honesty', 'attention'), 'eta-range': T('honesty', 'care'),
    'pie-rank': T('emphasis', 'attention'), tutor: N('real-goal', 'humility'),
};

// Newest first. Say what changed and why, so returning learners know what is new.
export const changes = [
    ['2026-12-19', 'New question: should you give a personal AI agent a task or an outcome?'],
    ['2026-12-19', 'Topics reorganised into eight lasting areas that follow how software is made: product and priorities, interface and accessibility, code and architecture, testing and operations, data and experiments, AI systems and evals, security and privacy, and writing and collaboration. Every question was retagged, and two security and privacy questions were added.'],
    ['2026-12-19', 'Five new questions on running digital services at scale: forgiving search, reading analytics signals together, shared platforms over one-off builds, AI-drafted alt text, and why a clean accessibility scan is not the finish line.'],
    ['2026-12-19', 'Replaced the video links under “How the practice works” with the research behind the method, with sources.'],
    ['2026-12-19', 'Every “Make the call” question now marks its strongest answer, explains why the others are weaker, and says what would change the call. The redesign question now calls for a randomized A/B test with enough users and time.'],
    ['2026-12-19', 'New modern look across the site, the heading “Develop Taste”, and a visual Why page (formerly the principles page) with an overview, topic chart, principle cards, the review cycle and this timeline.'],
    ['2026-12-19', 'Answer by tapping: where each scenario card is one option, the card itself is the button, and feedback appears as soon as you pick. Judgment questions ask for your reason before you choose.'],
    ['2026-12-19', 'Stronger colour on answers: the right answer turns green and a wrong pick red, each with a label, and judgment calls show in amber.'],
    ['2026-12-19', 'Refreshed the look: paper cards for scenes, a serif voice for questions, topic chips, a level meter, and clear right and wrong marks on answers.'],
    ['2026-12-19', 'Tagged every question with a principle and a disposition, marked which ones depend on current practice, and started the archive. Retired the “humans or agents” comment question because its Yes/No choices did not answer an either/or question; it is replaced by a clearer version.'],
    ['2026-12-19', 'Added drawn questions on frontend and product, AI agents and evals, engineering, forward deployed work and applied domains, with topics and levels.'],
];
