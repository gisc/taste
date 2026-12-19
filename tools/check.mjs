// Checks every drill for structure and for text that runs off its picture. Run: node tools/check.mjs
import { bank, domains, getDrill, domainSize } from '../drills.js';
const problems = [], ids = new Set(), topics = new Set(domains.map(([k]) => k));
const say = (d, msg) => problems.push(`${d.id}: ${msg}`);
// Rough text width: average glyph width as a share of font size.
const width = s => [...s.s].length * (s.size ?? 15) * (s.mono ? 0.61 : 0.55);
for (const d of bank) {
    if (ids.has(d.id)) say(d, 'duplicate id'); ids.add(d.id);
    if (!topics.has(d.domain) || d.domain === 'all') say(d, `unknown domain ${d.domain}`);
    if (![1, 2, 3].includes(d.level)) say(d, 'level must be 1, 2 or 3');
    if (!d.scenes?.length || d.scenes.length > 4) say(d, 'needs one to four scenes');
    if (!d.q || !d.takeaway || !d.skill) say(d, 'missing question, takeaway or skill');
    if (d.choices.some(c => !c.label || !c.feedback)) say(d, 'every choice needs a label and feedback');
    if (d.correct === undefined ? !d.why : !(d.correct >= 0 && d.correct < d.choices.length)) say(d, 'needs a valid correct index, or a why prompt');
    const reorderable = d.correct !== undefined && d.scenes.length === d.choices.length && d.scenes.every((s, i) => s.title.startsWith(`${'ABCD'[i]} · `));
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
for (const [k] of domains) {
    const n = domainSize(k), seen = new Set();
    for (let i = n; i < 2 * n; i++) seen.add(getDrill(i, k).id);
    if (seen.size !== n) problems.push(`${k}: second pass visits ${seen.size} of ${n} drills`);
}
console.log(`${bank.length} drills in ${domains.length - 1} topics: ${domains.slice(1).map(([k, v]) => `${v} ${domainSize(k)}`).join(', ')}`);
if (problems.length) { console.log(problems.join('\n')); process.exit(1); }
console.log('All checks passed.');
