// Checks every drill for structure and for text that runs off its picture. Run: node tools/check.mjs
import { bank, domains, nextDrill, present, hasCards, keepsOrder, domainSize } from '../drills.js';
import { principles, dispositions, curation } from '../curation.js';
import { archived } from '../archive.js';
// Current-practice questions must be re-checked within this many months. Override today with --today=YYYY-MM-DD.
const MAX_AGE_MONTHS = 6;
const today = new Date(process.argv.find(a => a.startsWith('--today='))?.slice(8) ?? Date.now());
const months = ym => { const [y, m] = ym.split('-').map(Number); return (today.getFullYear() - y) * 12 + today.getMonth() + 1 - m; };
const problems = [], ids = new Set(), topics = new Set(domains.map(([k]) => k));
const say = (d, msg) => problems.push(`${d.id}: ${msg}`);
// Rough text width: average glyph width as a share of font size.
const width = s => [...s.s].length * (s.size ?? 15) * (s.mono ? 0.61 : 0.55);
for (const d of bank) {
    if (ids.has(d.id)) say(d, 'duplicate id'); ids.add(d.id);
    if (!topics.has(d.domain) || d.domain === 'all') say(d, `unknown domain ${d.domain}`);
    if (![1, 2, 3].includes(d.level)) say(d, 'level must be 1, 2 or 3');
    if (!principles[d.principle]) say(d, 'needs a principle in curation.js');
    if (!dispositions[d.disposition]) say(d, 'needs a disposition in curation.js');
    if (!['timeless', 'current'].includes(d.currency) || !/^\d{4}-\d{2}$/.test(d.reviewed ?? '')) say(d, 'needs timeless or current, and a reviewed month');
    else if (d.currency === 'current' && months(d.reviewed) > MAX_AGE_MONTHS) say(d, `current practice last reviewed ${d.reviewed}: re-check it, then update the month, mark it timeless, revise it, or archive it`);
    if (d.currency === 'current' && !d.sources.length) say(d, 'current practice needs at least one source');
    for (const [label, url] of d.sources) if (!label || !/^https:\/\//.test(url)) say(d, 'sources need a label and an https link');
    if (!d.scenes?.length || d.scenes.length > 4) say(d, 'needs one to four scenes');
    if (!d.q || !d.takeaway || !d.skill) say(d, 'missing question, takeaway or skill');
    if (d.choices.some(c => !c.label || !c.feedback)) say(d, 'every choice needs a label and feedback');
    if (d.correct === undefined ? !d.why : !(d.correct >= 0 && d.correct < d.choices.length)) say(d, 'needs a valid correct index, or a why prompt');
    const reorderable = hasCards(d);
    if (d.scenes.length === d.choices.length && d.choices[0].label === 'A' && !reorderable) say(d, 'title its scenes "A · …", "B · …" so the cards can be tapped and shuffled');
    if (reorderable && d.choices.some(c => /\b[B-D]\b|\bA\b(?=[,.)]| and| or)/.test(c.feedback))) say(d, 'feedback names a letter, but the scenes can be reordered');
    for (const s of d.scenes) {
        if (s.art) {
            if (!s.alt || s.alt.length < 20) say(d, `scene "${s.title}" needs alt text`);
            for (const a of s.art) {
                if (a.t !== 'text') continue;
                const w = width(a), left = a.anchor === 'middle' ? a.x - w / 2 : a.anchor === 'end' ? a.x - w : a.x;
                if (left < 8 || left + w > 352) say(d, `text "${a.s}" may overflow (${left.toFixed(0)}–${(left + w).toFixed(0)})`);
                if (a.y > s.h - 4 || a.y < 50) say(d, `text "${a.s}" sits outside the scene height`);
                if ((a.size ?? 15) < 12) say(d, `text "${a.s}" is smaller than 12px`);
            }
        } else {
            for (const l of s.lines) if ([...l].length * (s.code ? 17 * 0.61 : 19 * 0.52) > 330) say(d, `line "${l}" may overflow`);
            if (s.lines.length > 3) say(d, 'text scenes fit three lines');
        }
    }
}
for (const id of Object.keys(curation)) if (!ids.has(id)) problems.push(`curation.js lists ${id}, which is not in the bank`);
for (const a of archived) {
    if (ids.has(a.drill.id)) problems.push(`${a.drill.id}: archived but still in the bank`);
    if (!a.reason || !/^\d{4}-\d{2}-\d{2}$/.test(a.archived)) problems.push(`${a.drill.id}: archive entries need a date and a reason`);
    if (a.replacedBy && !ids.has(a.replacedBy)) problems.push(`${a.drill.id}: replacement ${a.replacedBy} is not in the bank`);
}
// Two passes through each topic: every question comes up once per pass.
for (const [k] of domains) {
    const n = domainSize(k), log = {};
    for (let turn = 1; turn <= 2 * n; turn++) { const d = nextDrill(log, k); log[d.id] = { n: (log[d.id]?.n ?? 0) + 1, at: turn }; }
    const off = bank.filter(d => k === 'all' || d.domain === k).filter(d => log[d.id]?.n !== 2);
    if (off.length) problems.push(`${k}: two passes should show every question twice, but not ${off.map(d => d.id).join(', ')}`);
}
// No shortcut to the answer. Over ten passes, no position should win much more than its share.
const wins = {}, log = {};
for (let turn = 0; turn < 10 * bank.length; turn++) {
    const raw = nextDrill(log), d = present(raw, turn), size = d.choices.length;
    if (d.choices[d.correct].feedback !== raw.choices[raw.correct].feedback) say(d, 'shuffling lost track of the strongest answer');
    log[d.id] = { n: (log[d.id]?.n ?? 0) + 1, at: turn + 1 };
    if (!keepsOrder(d)) (wins[size] ??= Array(size).fill(0))[d.correct]++;
}
for (const [size, w] of Object.entries(wins)) {
    const total = w.reduce((a, b) => a + b, 0);
    if (total >= 100 && w.some(x => Math.abs(x / total - 1 / size) > 0.1)) problems.push(`answer positions are lopsided for ${size} choices: ${w.join(', ')}`);
}
// Nor should the longest label usually be right.
const wordy = bank.filter(d => !hasCards(d) && !d.choices.every(c => /^(Yes|No|Not yet)$|^(Step|Sentence) \d$/.test(c.label)));
const longest = wordy.filter(d => d.choices.every((c, i) => i === d.correct || c.label.length < d.choices[d.correct].label.length));
if (longest.length > wordy.length * 0.4) problems.push(`the strongest answer has the longest label in ${longest.length} of ${wordy.length} questions (${longest.map(d => d.id).join(', ')}): even the labels out`);
const cur = bank.filter(d => d.currency === 'current').length;
console.log(`${bank.length} drills (${bank.length - cur} timeless, ${cur} current practice, ${archived.length} archived) in ${domains.length - 1} topics: ${domains.slice(1).map(([k, v]) => `${v} ${domainSize(k)}`).join(', ')}`);
if (problems.length) { console.log(problems.join('\n')); process.exit(1); }
console.log(`Strongest answer by position: ${Object.entries(wins).map(([n, w]) => `${n} choices ${w.join('/')}`).join('; ')}. Longest label is strongest in ${longest.length} of ${wordy.length}.`);
console.log('All checks passed.');
