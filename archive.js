// Retired questions. Nothing is deleted: a question moves here with the date, the reason and,
// where there is one, the id of the question that replaced it. The Why page lists them.
const scene = (title, ...lines) => ({ title, lines });
const pick = (label, feedback) => ({ label, feedback });

const tooManyTypos = 'Thirteen of the fifteen writing questions asked the same thing: is there a typo? A spell-checker answers that, and the skill, slowing down to see what is really there, needs only a couple of examples. Two stay in practice. The rest make room for judgment about writing: what to cut, what to say first and how to give feedback.';
const spelling = (id, lines, wrong) => ({
    id, domain: 'comms', level: 1, skill: 'Spot the detail', scenes: [scene('Note on the door', ...lines)], q: 'Is there a typo?',
    choices: ['Yes', 'No'].map(l => pick(l, wrong ? `“${wrong}” should be “${id}”.` : 'There is no typo in this example.')), correct: wrong ? 0 : 1,
    takeaway: wrong ? 'Read the word itself, not the word you expect to see.' : 'A word can look unfamiliar and still be right. Don’t assume there’s always a mistake.'
});

export const archived = [
    {
        archived: '2026-12-19', replacedBy: 'comment-author',
        reason: 'The question asked “humans or agents?” but offered Yes, No and Depends, which do not answer an either/or question. The replacement keeps the scenario and the takeaway with choices that fit.',
        drill: { id: 'who-comments', domain: 'agents', level: 2, skill: 'Make the call', scenes: [scene('A · Useful context', 'An agent knows why the team', 'kept an odd-looking workaround.'), scene('B · Filler', 'A human adds a comment that', 'just repeats the line below.')], q: 'Should humans or agents write code comments?', choices: [pick('Yes', 'That can make sense when the writer has real context and someone can verify it.'), pick('No', 'That can make sense when the comment repeats the code or makes a claim nobody can verify.'), pick('Depends', 'Name the condition that decides it. What would the comment say that the code cannot?')], why: 'What would make you change your answer?', takeaway: 'Judge what the comment adds, not who wrote it. Check any claimed reason. If the advice must always be followed, look for a way to enforce it.' }
    },
    ...[['receive', ['We’ll recieve the package', 'at the front desk.'], 'recieve'],
        ['necessary', ['Is anything else neccessary', 'before we start?'], 'neccessary'],
        ['calendar', ['The dates are on the calendar.']],
        ['accommodate', ['The room can accomodate', 'twenty people.'], 'accomodate'],
        ['occasion', ['Save it for a special occasion.']],
        ['privilege', ['It was a priviledge', 'to work with you.'], 'priviledge'],
        ['maintenance', ['The library is closed', 'for maintenance.']],
        ['tomorrow', ['Can we meet tommorow?'], 'tommorow'],
        ['rhythm', ['Clap in time with the rhythm.']],
        ['beginning', ['Read the begining again.'], 'begining'],
        ['parallel', ['Draw two parallel lines.']]
    ].map(([id, lines, wrong]) => ({ archived: '2026-12-22', replacedBy: 'cut-sentence', reason: tooManyTypos, drill: spelling(id, lines, wrong) })),
];
