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
    citations: ['Naser (2026): audit of invented references', 'https://arxiv.org/abs/2603.03299v1'],
    impossible: ['ImpossibleBench (2025): do coding agents exploit tests?', 'https://arxiv.org/abs/2510.20270'],
    agentEvals: ['Anthropic: demystifying evals for AI agents', 'https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents'],
    smallChanges: ['Google engineering practices: small changes', 'https://google.github.io/eng-practices/review/developer/small-cls.html'],
    injection: ['OWASP (2026): prompt injection', 'https://genai.owasp.org/llm2026/llm012026-prompt-injection/'],
    tutor: ['Wharton: generative AI without guardrails in a school trial', 'https://knowledge.wharton.upenn.edu/article/without-guardrails-generative-ai-can-harm-education'],
    proximity: ['NN/g: proximity', 'https://www.nngroup.com/articles/gestalt-proximity/'],
    abstraction: ['Sandi Metz: The wrong abstraction', 'https://sandimetz.com/blog/2016/1/20/the-wrong-abstraction'],
    monitoring: ['Google SRE book: monitoring', 'https://sre.google/sre-book/monitoring-distributed-systems/'],
    blameless: ['Google SRE book: postmortem culture', 'https://sre.google/sre-book/postmortem-culture/'],
    simpson: ['Simpson’s paradox in clinical research', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9960320'],
    srm: ['Microsoft: diagnosing sample ratio mismatch', 'https://www.microsoft.com/en-us/research/articles/diagnosing-sample-ratio-mismatch-in-a-b-testing/'],
    uplift: ['METR (2026): measuring developer speed-up', 'https://metr.org/blog/2026-02-24-uplift-update/'],
    packages: ['Spracklen et al. (2025): package hallucinations', 'https://arxiv.org/abs/2406.10279v3'],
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
    separate: T('detail', 'attention'), refund: T('reader', 'care'), 'comment-author': T('evidence', 'humility'),
    'repeating-fix': T('mechanism', 'ownership'), 'one-button': T('evidence', 'scepticism'), 'specific-request': T('reader', 'conviction'),
    'first-run': T('evidence', 'humility'), 'bad-loop': T('reversible', 'humility'),
    // Writing and detail
    definitely: T('detail', 'attention'),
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
    'empty-test-run': T('evidence', 'scepticism'), citation: N('evidence', 'scepticism', src.citations), 'deleted-test': N('real-goal', 'scepticism', src.impossible),
    'small-gap': T('honesty', 'humility'), 'happy-path': N('real-goal', 'breadth', src.agentEvals), 'position-bias': N('evidence', 'scepticism', src.judge),
    'scope-creep': T('scope', 'ownership', src.smallChanges), rubric: N('mechanism', 'conviction', src.shankar), approval: N('reversible', 'ownership', src.injection),
    'error-analysis': N('evidence', 'breadth', src.hamel, src.shankar), 'first-failure': N('evidence', 'attention', src.hamel),
    // Forward deployed
    'observe-first': T('real-goal', 'breadth', src.fde), 'leaked-secret': T('trust', 'ownership'), 'outcome-metric': T('real-goal', 'conviction'),
    'field-report': T('evidence', 'care'), 'demo-data': T('trust', 'care'), 'second-request': T('scope', 'breadth', src.fde),
    // Applied domains
    'colour-only': T('reader', 'care', src.wcagColour), 'float-money': T('detail', 'attention'), 'axis-zero': T('honesty', 'scepticism'),
    'alarm-fatigue': T('emphasis', 'care'), 'sensor-gap': T('honesty', 'attention'), 'eta-range': T('honesty', 'care'),
    'pie-rank': T('emphasis', 'attention'), tutor: N('real-goal', 'humility', src.tutor),
    // Tempting but weaker (Dec 2026)
    proximity: T('emphasis', 'attention', src.proximity), 'dense-table': T('reader', 'breadth'), 'say-or-pay': T('evidence', 'scepticism'),
    'wrong-abstraction': T('scope', 'conviction', src.abstraction), 'same-key': T('reversible', 'ownership'),
    'restore-test': T('evidence', 'scepticism'), 'wake-someone': T('emphasis', 'care', src.monitoring),
    simpson: T('honesty', 'scepticism', src.simpson), 'sample-mismatch': T('evidence', 'scepticism', src.srm),
    'feature-retention': T('evidence', 'humility'), 'felt-faster': N('honesty', 'humility', src.uplift),
    'long-answer': N('real-goal', 'scepticism', src.judge), 'done-or-said': N('real-goal', 'scepticism', src.agentEvals),
    'mail-agent': N('trust', 'ownership', src.injection), 'package-name': N('trust', 'scepticism', src.packages),
    'cut-sentence': T('scope', 'attention'), 'release-note': T('reader', 'care'), 'bottom-line': T('emphasis', 'care'),
    postmortem: T('mechanism', 'care', src.blameless), 'review-comment': T('reader', 'conviction'),
};

// Newest first. Say what changed and why, so returning learners know what is new.
export const changes = [
    ['2026-12-22', 'Answers now move around. On questions with two answer cards, the second was right about nine times in ten, so you could score well without looking. Cards and options are shuffled each time, and an automatic check keeps the balance. Answer labels were evened out too, because the longest one was usually right.'],
    ['2026-12-22', 'Twenty harder questions where the tempting option is the weaker one: a misleading average, a broken A/B test, a longer AI answer that a judge prefers, tidy code that ties two rules together, an agent that says “done”, and five on writing.'],
    ['2026-12-22', 'Eleven spelling questions moved to the archive, and Writing now covers cutting, leading with the ask, incident reports, release notes and review comments.'],
    ['2026-12-22', 'Your practice: a summary shows how much you have seen, how often you were right first time, and which principles catch you out. Every question also has its own link.'],
    ['2026-12-22', 'Evidence tightened. Every current-practice question now cites a source, the booking test uses numbers that forty people can produce, the tutoring question reports what a school trial found, and grey text now meets the contrast minimum we teach.'],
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
