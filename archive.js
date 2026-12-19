// Retired questions. Nothing is deleted: a question moves here with the date, the reason and,
// where there is one, the id of the question that replaced it. The principles page lists them.
const scene = (title, ...lines) => ({ title, lines });
const pick = (label, feedback) => ({ label, feedback });

export const archived = [
    {
        archived: '2026-12-19', replacedBy: 'comment-author',
        reason: 'The question asked “humans or agents?” but offered Yes, No and Depends, which do not answer an either/or question. The replacement keeps the scenario and the takeaway with choices that fit.',
        drill: { id: 'who-comments', domain: 'agents', level: 2, skill: 'Make the call', scenes: [scene('A · Useful context', 'An agent knows why the team', 'kept an odd-looking workaround.'), scene('B · Filler', 'A human adds a comment that', 'just repeats the line below.')], q: 'Should humans or agents write code comments?', choices: [pick('Yes', 'That can make sense when the writer has real context and someone can verify it.'), pick('No', 'That can make sense when the comment repeats the code or makes a claim nobody can verify.'), pick('Depends', 'Name the condition that decides it. What would the comment say that the code cannot?')], why: 'What would make you change your answer?', takeaway: 'Judge what the comment adds, not who wrote it. Check any claimed reason. If the advice must always be followed, look for a way to enforce it.' }
    },
];
