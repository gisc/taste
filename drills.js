const scene = (title, ...lines) => ({ title, lines });
const code = (title, ...lines) => ({ title, lines, code: true });
const pick = (label, feedback) => ({ label, feedback });
const spelling = (id, lines, wrong, right) => ({
    id, skill: 'Spot the detail', scenes: [scene('Note on the door', ...lines)], q: 'Is there a typo?',
    choices: [pick('Yes', wrong ? `“${wrong}” should be “${right}”.` : 'There is no typo in this example.'), pick('No', wrong ? `Look again at “${wrong}”. It should be “${right}”.` : 'There is no typo in this example.')],
    correct: wrong ? 0 : 1, takeaway: wrong ? 'Read the word itself, not the word you expect to see.' : 'A word can look unfamiliar and still be right. Don’t assume there’s always a mistake.'
});
const comments = (id, fn, trivial, useful, position, explanation) => ({
    id, skill: 'Compare two versions', scenes: [position === 0 ? code('Comment A', ...useful, fn) : code('Comment A', ...trivial, fn), position === 1 ? code('Comment B', ...useful, fn) : code('Comment B', ...trivial, fn)],
    q: 'Which comment better helps the next person change this code safely?',
    choices: [pick('A', position === 0 ? explanation : 'A tells you mostly what the code already says.'), pick('B', position === 1 ? explanation : 'B tells you mostly what the code already says.')], correct: position,
    takeaway: 'A useful comment tells you why the code is the way it is. It doesn’t need to narrate each line.'
});
export const starter = [
    spelling('separate', ['Please keep the receipts', 'in a seperate folder.'], 'seperate', 'separate'),
    comments('refund', 'refund.delay(7)', ['// Delay refund by 7 days.'], ['// Give banks 7 days', '// to confirm the payment.'], 1, 'B explains why seven days matters. A repeats the delay without explaining it.'),
    { id: 'who-comments', skill: 'Make the call', scenes: [scene('A · Useful context', 'An agent knows why the team', 'kept an odd-looking workaround.'), scene('B · Filler', 'A human adds a comment that', 'just repeats the line below.')], q: 'Should humans or agents write code comments?', choices: [pick('Yes', 'That can make sense when the writer has real context and someone can verify it.'), pick('No', 'That can make sense when the comment repeats the code or makes a claim nobody can verify.'), pick('Depends', 'Name the condition that decides it. What would the comment say that the code cannot?')], why: 'What would make you change your answer?', takeaway: 'Judge what the comment adds, not who wrote it. Check any claimed reason. If the advice must always be followed, look for a way to enforce it.' },
    { id: 'repeating-fix', skill: 'Fix what keeps breaking', scenes: [scene('A · Reminder', 'Add another note telling', 'the agent not to use timers.'), scene('B · Rule', 'Reject new timers in this', 'module with a clear error.'), scene('C · Sample', 'Point to one file that', 'already does it correctly.')], q: 'Timers are forbidden in this module. Which change will reliably catch the next new timer?', choices: [pick('A', 'A reminder may help someone notice the rule. It cannot catch a violation on its own.'), pick('B', 'A check can reject the change as soon as it introduces a timer, and tell the author what to do.'), pick('C', 'An example gives someone a model to follow, but it cannot catch a violation.')], correct: 1, takeaway: 'When the rule is precise, turn a repeated correction into a check. If the API makes the mistake easy, change that too.' },
    { id: 'one-button', skill: 'Ask for evidence', scenes: [scene('A · Claim', '“The button works.”'), scene('B · Screenshot', 'Shows the form while it is', 'idle. No click shown.'), scene('C · Run the test', 'Two rapid clicks create', 'exactly one order.'), scene('D · Tidier code', 'Renames the button handler', 'to submitOrder().')], q: 'Which is the strongest evidence that a double click won’t create two orders in the tested case?', choices: [pick('A', 'That’s a claim. You still need to see what happened after two clicks.'), pick('B', 'The picture shows the form before the event that matters.'), pick('C', 'The test exercises the exact failure and checks how many orders were created.'), pick('D', 'A clearer name may help maintain the code. It does not establish how it behaves.')], correct: 2, takeaway: 'Ask what could go wrong. Then run a check that would actually catch it.' },
    { id: 'specific-request', skill: 'Name what you notice', scenes: [scene('A · Vague', '“Make the chart cleaner.”'), scene('B · Specific', '“Put the labels on the bars', 'so I can match them to the', 'values without a legend.”')], q: 'Which instruction gives someone a clearer target they can check?', choices: [pick('A', '“Cleaner” is an impression. Two people could make very different changes.'), pick('B', 'It names a visible change and explains why it helps the reader.')], correct: 1, takeaway: 'A useful instruction says what to change and what that change should make easier.' },
    { id: 'first-run', skill: 'Show what good looks like', scenes: [scene('A · More tools', 'Add an extension. Then say', '“Make this report better.”'), scene('B · One worked example', 'Review one report together.', 'Then try the steps again', 'in a fresh session.')], q: 'An agent keeps missing what makes a useful report. What should you try first?', choices: [pick('A', 'The extension might make editing easier. It still does not show what a useful report looks like.'), pick('B', 'A worked example gives the agent a target. A fresh run checks whether the steps make sense without your help.')], correct: 1, takeaway: 'Walk through one real example. Correct mistakes as they happen, then test the instructions in a fresh session.' },
    { id: 'bad-loop', skill: 'Start with a small test', scenes: [scene('A · Speed', 'Send 1,000 versions now.', 'Judge success by sends.'), scene('B · Small trial', 'Try five with real readers.', 'Check who can act on them.'), scene('C · Extras', 'Add more tools first.', 'Keep the same workflow.')], q: 'You don’t know if the instructions help. What is the most useful first step?', choices: [pick('A', 'More sends won’t tell you if readers could follow the instructions.'), pick('B', 'A small trial tests the part you don’t yet understand. Fix that before scaling.'), pick('C', 'Better tools may help later. They won’t tell you whether the instructions work.')], correct: 1, takeaway: 'Before speeding up a process, find out whether the process works.' }
];
const spellingBank = [
    ['receive', ['We’ll recieve the package', 'at the front desk.'], 'recieve', 'receive'],
    ['definitely', ['I’ll definitely be there.']],
    ['necessary', ['Is anything else neccessary', 'before we start?'], 'neccessary', 'necessary'],
    ['calendar', ['The dates are on the calendar.']],
    ['accommodate', ['The room can accomodate', 'twenty people.'], 'accomodate', 'accommodate'],
    ['occasion', ['Save it for a special occasion.']],
    ['privilege', ['It was a priviledge', 'to work with you.'], 'priviledge', 'privilege'],
    ['maintenance', ['The library is closed', 'for maintenance.']],
    ['tomorrow', ['Can we meet tommorow?'], 'tommorow', 'tomorrow'],
    ['rhythm', ['Clap in time with the rhythm.']],
    ['beginning', ['Read the begining again.'], 'begining', 'beginning'],
    ['parallel', ['Draw two parallel lines.']]
];
const commentBank = [
    comments('queue', 'retry.wait(30)', ['// Wait for 30 seconds.'], ['// The vendor rate limit', '// resets after 30 seconds.'], 0, 'A explains the outside limit that makes the wait necessary.'),
    comments('phone', 'stored = asText(id)', ['// Convert id to text.'], ['// Some IDs start with 0.', '// Numbers lose those zeros.'], 1, 'B explains the data loss that converting the ID to a number would cause.'),
    comments('round', 'total = round(subtotal)', ['// Round the subtotal.'], ['// Match the amount printed', '// on the till receipt.'], 0, 'A explains the external rule: the total should match the till receipt.'),
    comments('time', 'report.useZone("UTC")', ['// Use UTC.'], ['// Teams in both zones must', '// get the same daily count.'], 1, 'B explains why the report uses one time zone for everybody.')
];
const labelFor = (i) => String.fromCharCode(65 + i);
const reorder = (d, round) => {
    if (round === 0 || d.correct === undefined || d.id === 'refund' || d.id === 'queue' || d.id === 'phone' || d.id === 'round' || d.id === 'time' || d.scenes.length !== d.choices.length)
        return d;
    const n = d.scenes.length, shift = round % n;
    const order = Array.from({ length: n }, (_, i) => (i + shift) % n);
    return { ...d, scenes: order.map((old, i) => ({ ...d.scenes[old], title: `${labelFor(i)} · ${d.scenes[old].title.slice(4)}` })), choices: order.map((old, i) => ({ ...d.choices[old], label: labelFor(i) })), correct: order.indexOf(d.correct) };
};
export const bank = [...starter, ...spellingBank.map(s => spelling(...s)), ...commentBank];
export function getDrill(index) {
    if (index < starter.length)
        return starter[index];
    const pos = index - starter.length, round = Math.floor(pos / bank.length);
    // Step evenly across the reviewed bank. Since 5 and 24 are coprime, each round visits every drill once.
    const at = (pos * 5 + 7 + round * 3) % bank.length;
    return reorder(bank[at], round + 1);
}
