// The topics in the picker. They follow the lifecycle of any software product, so every question
// fits one, whatever the industry or the technology of the day:
// decide what to build, shape what people see, build it, run it, learn from evidence,
// work with AI, keep people safe, and communicate. New fields (a new kind of AI tool, a new
// industry) become new questions inside these topics, not new topics.
// This file is the single source of a question's topic: questions do not carry their own.
// [key, full label, description, short label for narrow screens]
export const topics = [
    ['framing', 'Product & priorities', 'What to build, for whom, and what to leave out.', 'Product'],
    ['design', 'Interface & accessibility', 'What people see, read and tap, including people with disabilities.', 'Interface'],
    ['code', 'Code & architecture', 'Code, APIs and systems that the next person can change safely.', 'Code'],
    ['ops', 'Testing & operations', 'Evidence that it works, and keeping it working in production.', 'Testing'],
    ['data', 'Data & experiments', 'Charts, metrics and experiments that tell the truth.', 'Data'],
    ['ai', 'AI systems & evals', 'Working with AI agents and models, and judging their output.', 'AI & evals'],
    ['trust', 'Security & privacy', 'Access, secrets, personal data and approvals.', 'Security'],
    ['comms', 'Writing & collaboration', 'Words, reviews and reports that other people act on.', 'Writing'],
];

const by = {
    framing: 'cut-settings fix-first observe-first outcome-metric second-request say-or-pay',
    design: 'contrast one-primary align error-message touch-target headline empty-state destructive loading search-fallback colour-only alarm-fatigue eta-range alt-text scan-clean proximity dense-table',
    code: 'refund queue phone round time boolean-trap shared-platform float-money wrong-abstraction same-key',
    ops: 'one-button log-line p99 rollout flaky n-plus-one expand-contract restore-test wake-someone',
    data: 'pretty-worse hidden-tradeoff axis-zero sensor-gap pie-rank small-gap simpson sample-mismatch feature-retention felt-faster',
    ai: 'comment-author repeating-fix first-run bad-loop empty-test-run citation deleted-test happy-path position-bias scope-creep rubric error-analysis first-failure tutor task-or-outcome long-answer done-or-said',
    trust: 'approval leaked-secret demo-data log-pii least-access mail-agent package-name',
    comms: 'separate definitely specific-request field-report cut-sentence release-note bottom-line postmortem review-comment',
};
export const topicOf = Object.fromEntries(Object.entries(by).flatMap(([k, ids]) => ids.split(' ').map(id => [id, k])));
