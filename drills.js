import { topics, topicOf } from './taxonomy.js';
import { visualDrills } from './visual-drills.js';
import { judgmentDrills } from './judgment-drills.js';
import { curation } from './curation.js';
const scene = (title, ...lines) => ({ title, lines });
const code = (title, ...lines) => ({ title, lines, code: true });
const pick = (label, feedback) => ({ label, feedback });
const spelling = (id, lines, wrong, right) => ({
    id, level: 1, skill: 'Spot the detail', scenes: [scene('Note on the door', ...lines)], q: 'Is there a typo?',
    choices: [pick('Yes', wrong ? `“${wrong}” should be “${right}”.` : 'There is no typo in this example.'), pick('No', wrong ? `Look again at “${wrong}”. It should be “${right}”.` : 'There is no typo in this example.')],
    correct: wrong ? 0 : 1, takeaway: wrong ? 'Read the word itself, not the word you expect to see.' : 'A word can look unfamiliar and still be right. Don’t assume there’s always a mistake.'
});
const comments = (id, fn, trivial, useful, position, explanation) => ({
    id, level: 2, skill: 'Compare two versions', scenes: [position === 0 ? code('A · Comment', ...useful, fn) : code('A · Comment', ...trivial, fn), position === 1 ? code('B · Comment', ...useful, fn) : code('B · Comment', ...trivial, fn)],
    q: 'Which comment better helps the next person change this code safely?',
    choices: [pick('A', position === 0 ? explanation : 'It mostly repeats what the code already says.'), pick('B', position === 1 ? explanation : 'It mostly repeats what the code already says.')], correct: position,
    takeaway: 'A useful comment tells you why the code is the way it is. It doesn’t need to narrate each line.'
});
export const starter = [
    spelling('separate', ['Please keep the receipts', 'in a seperate folder.'], 'seperate', 'separate'),
    comments('refund', 'refund.delay(7)', ['// Delay refund by 7 days.'], ['// Give banks 7 days', '// to confirm the payment.'], 1, 'It explains why the delay is seven days, so nobody shortens it by accident.'),
    { id: 'comment-author', level: 2, skill: 'Make the call', scenes: [scene('A · Useful context', 'An agent knows why the team', 'kept an odd-looking workaround.'), scene('B · Filler', 'A human adds a comment that', 'just repeats the line below.')], q: 'Who should write code comments: humans or agents?', choices: [pick('People, since they know the history', 'People often know the history, but a person can also write filler, as example B shows. Who wrote it does not decide its value.'), pick('Agents, since they are thorough', 'Agents are fast and can surface context, but they can state reasons nobody has checked. Speed is not the test either.'), pick('Whoever knows the reason', 'Strongest. A comment earns its place by explaining something the code cannot, and any claimed reason gets checked by someone who knows.')], correct: 2,
        why: 'What would make you change your answer?',
        shifts: 'If nobody can check a reason an agent gives, leave that comment out rather than keep an unverified claim.', takeaway: 'Judge what the comment adds, not who wrote it. Check any claimed reason. If the advice must always be followed, look for a way to enforce it.' },
    { id: 'repeating-fix', level: 2, skill: 'Fix what keeps breaking', scenes: [scene('A · Reminder', 'Add another note telling', 'the agent not to use timers.'), scene('B · Rule', 'Reject new timers in this', 'module with a clear error.'), scene('C · Sample', 'Point to one file that', 'already does it correctly.')], q: 'Timers are forbidden in this module. Which change will reliably catch the next new timer?', choices: [pick('A', 'A reminder may help someone notice the rule. It cannot catch a violation on its own.'), pick('B', 'A check can reject the change as soon as it introduces a timer, and tell the author what to do.'), pick('C', 'An example gives someone a model to follow, but it cannot catch a violation.')], correct: 1, takeaway: 'When the rule is precise, turn a repeated correction into a check. If the API makes the mistake easy, change that too.' },
    { id: 'one-button', level: 1, skill: 'Ask for evidence', scenes: [scene('A · Claim', '“The button works.”'), scene('B · Screenshot', 'Shows the form while it is', 'idle. No click shown.'), scene('C · Run the test', 'Two rapid clicks create', 'exactly one order.'), scene('D · Tidier code', 'Renames the button handler', 'to submitOrder().')], q: 'Which is the strongest evidence that a double click won’t create two orders in the tested case?', choices: [pick('A', 'That’s a claim. You still need to see what happened after two clicks.'), pick('B', 'The picture shows the form before the event that matters.'), pick('C', 'The test exercises the exact failure and checks how many orders were created.'), pick('D', 'A clearer name may help maintain the code. It does not establish how it behaves.')], correct: 2, takeaway: 'Ask what could go wrong. Then run a check that would actually catch it.' },
    { id: 'specific-request', level: 1, skill: 'Name what you notice', scenes: [scene('A · Vague', '“Make the chart cleaner.”'), scene('B · Specific', '“Put the labels on the bars', 'so I can match them to the', 'values without a legend.”')], q: 'Which instruction gives someone a clearer target they can check?', choices: [pick('A', '“Cleaner” is an impression. Two people could make very different changes.'), pick('B', 'It names a visible change and explains why it helps the reader.')], correct: 1, takeaway: 'A useful instruction says what to change and what that change should make easier.' },
    { id: 'first-run', level: 2, skill: 'Show what good looks like', scenes: [scene('A · More tools', 'Add an extension. Then say', '“Make this report better.”'), scene('B · One worked example', 'Review one report together.', 'Then try the steps again', 'in a fresh session.')], q: 'An agent keeps missing what makes a useful report. What should you try first?', choices: [pick('A', 'The extension might make editing easier. It still does not show what a useful report looks like.'), pick('B', 'A worked example gives the agent a target. A fresh run checks whether the steps make sense without your help.')], correct: 1, takeaway: 'Walk through one real example. Correct mistakes as they happen, then test the instructions in a fresh session.' },
    { id: 'bad-loop', level: 2, skill: 'Start with a small test', scenes: [scene('A · Speed', 'Send 1,000 versions now.', 'Judge success by sends.'), scene('B · Small trial', 'Try five with real readers.', 'Check who can act on them.'), scene('C · Extras', 'Add more tools first.', 'Keep the same workflow.')], q: 'You don’t know if the instructions help. What is the most useful first step?', choices: [pick('A', 'More sends won’t tell you if readers could follow the instructions.'), pick('B', 'A small trial tests the part you don’t yet understand. Fix that before scaling.'), pick('C', 'Better tools may help later. They won’t tell you whether the instructions work.')], correct: 1, takeaway: 'Before speeding up a process, find out whether the process works.' }
];
// Retired spelling questions live in archive.js.
const spellingBank = [
    ['definitely', ['I’ll definitely be there.']]
];
const commentBank = [
    comments('queue', 'retry.wait(30)', ['// Wait for 30 seconds.'], ['// The vendor rate limit', '// resets after 30 seconds.'], 0, 'It explains the outside limit that makes the wait necessary.'),
    comments('phone', 'stored = asText(id)', ['// Convert id to text.'], ['// Some IDs start with 0.', '// Numbers lose those zeros.'], 1, 'It explains the data loss that converting the ID to a number would cause.'),
    comments('round', 'total = round(subtotal)', ['// Round the subtotal.'], ['// Match the amount printed', '// on the till receipt.'], 0, 'It explains the external rule: the total should match the till receipt.'),
    comments('time', 'report.useZone("UTC")', ['// Use UTC.'], ['// Teams in both zones must', '// get the same daily count.'], 1, 'It explains why the report uses one time zone for everybody.')
];
export const domains = [['all', 'All topics'], ...topics.map(([k, label]) => [k, label])];
const labelFor = (i) => String.fromCharCode(65 + i);
// Scenes titled "A · …" with one choice per scene are the answer cards themselves.
export const hasCards = d => d.scenes.length === d.choices.length && d.scenes.every((s, i) => s.title.startsWith(`${labelFor(i)} · `) && d.choices[i].label === labelFor(i));
// Some choices have a natural order (Yes/No, Step 1–4) or follow the picture (`fixed: true`).
export const keepsOrder = d => !!d.fixed || d.choices.every(c => /^(Yes|No|Not yet)$|^(Step|Sentence) \d$/.test(c.label));
// A repeatable shuffle from a text seed, so a reload shows the same order.
const shuffled = (n, seed) => {
    let h = 2166136261;
    for (const ch of seed) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
    const order = Array.from({ length: n }, (_, i) => i);
    for (let i = n - 1; i > 0; i--) {
        h = Math.imul(h ^ (h >>> 15), 2246822507) ^ i;
        const j = ((h ^ (h >>> 13)) >>> 0) % (i + 1);
        [order[i], order[j]] = [order[j], order[i]];
    }
    return order;
};
// The question as shown on a given turn. Answers move around, so their position never gives them away.
export function present(d, turn) {
    if (keepsOrder(d)) return d;
    const order = shuffled(d.choices.length, `${d.id}:${turn}`), correct = order.indexOf(d.correct);
    if (!hasCards(d)) return { ...d, choices: order.map(i => d.choices[i]), correct };
    return { ...d, correct, scenes: order.map((from, to) => ({ ...d.scenes[from], title: `${labelFor(to)} · ${d.scenes[from].title.slice(4)}` })), choices: order.map((from, to) => ({ ...d.choices[from], label: labelFor(to) })) };
}
// Attach each drill's principle, disposition and review status from curation.js.
const curate = d => { const [principle, disposition, currency, reviewed, sources] = curation[d.id] ?? []; return { ...d, domain: topicOf[d.id], principle, disposition, currency, reviewed, sources: sources ?? [] }; };
export const bank = [...starter, ...visualDrills, ...judgmentDrills, ...spellingBank.map(s => spelling(...s)), ...commentBank].map(curate);
// First pass: easier levels first. Within a level, each topic's drills are spread evenly so practice stays mixed.
const progressive = list => [1, 2, 3].flatMap(level => domains.flatMap(([k]) => {
    const group = list.filter(d => d.level === level && d.domain === k);
    return group.map((d, i) => ({ d, at: (i + 0.5) / group.length }));
}).sort((a, b) => a.at - b.at).map(x => x.d));
// A varied first session: looking, cutting, evidence and trade-offs across several topics.
const openers = ['pretty-worse', 'one-button', 'cut-sentence', 'dense-table', 'repeating-fix', 'say-or-pay', 'comment-author', 'long-answer'];
const byId = new Map(bank.map(d => [d.id, d]));
const sequences = Object.fromEntries(domains.map(([k]) => [k, k === 'all' ? [...openers.map(id => byId.get(id)), ...progressive(bank.filter(d => !openers.includes(d.id)))] : progressive(bank.filter(d => d.domain === k))]));
export const inDomain = (id, domain) => domain === 'all' || byId.get(id)?.domain === domain;
export const domainSize = domain => sequences[domain].length;
// The next question: anything unseen first, in sequence order, then whatever was seen least and longest ago.
// `log` maps a question id to { n: times answered, at: turn last answered }.
export function nextDrill(log, domain = 'all') {
    const rank = d => log[d.id] ? [log[d.id].n, log[d.id].at] : [0, 0];
    return sequences[domain].reduce((best, d) => { const [n, at] = rank(d), [bn, bat] = rank(best); return n < bn || (n === bn && at < bat) ? d : best; });
}
