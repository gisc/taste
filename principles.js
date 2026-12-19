import { bank, domains } from './drills.js';
import { principles, dispositions, changes } from './curation.js';
import { archived } from './archive.js';
const el = (tag, text, cls) => { const n = document.createElement(tag); if (text !== undefined) n.textContent = text; if (cls) n.className = cls; return n; };
const topics = new Map(domains), when = ymd => new Date(`${ymd}T00:00:00`).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
const count = (key, value) => bank.filter(d => d[key] === value);
const list = (target, entries, key) => {
    const root = document.querySelector(target);
    for (const [id, [name, why]] of Object.entries(entries)) {
        const qs = count(key, id), item = el('section', undefined, 'taste-entry');
        item.id = id;
        const areas = [...new Set(qs.map(d => topics.get(d.domain)))].join(', ');
        item.append(el('h3', name), el('p', why), el('p', `${qs.length} question${qs.length === 1 ? '' : 's'}${areas ? `: ${areas}` : ''}.`, 'taste-meta'));
        root.append(item);
    }
};
list('#principles', principles, 'principle');
list('#dispositions', dispositions, 'disposition');
const cur = bank.filter(d => d.currency === 'current');
document.querySelector('#counts').textContent = `Right now: ${bank.length} questions in practice, ${bank.length - cur.length} timeless and ${cur.length} tied to current practice, and ${archived.length} archived.`;
const log = document.querySelector('#changes');
for (const [date, note] of changes) { const li = el('li'); li.append(el('strong', `${when(date)}. `), document.createTextNode(note)); log.append(li); }
const arch = document.querySelector('#archive');
if (!archived.length) arch.append(el('p', 'Nothing archived yet.'));
for (const a of archived) {
    const item = el('section', undefined, 'taste-entry'), by = a.replacedBy && bank.find(d => d.id === a.replacedBy);
    item.id = `archived-${a.drill.id}`;
    item.append(el('h3', a.drill.q), el('p', `Archived ${when(a.archived)}. ${a.reason}`));
    if (by) item.append(el('p', `Replaced by: “${by.q}”`, 'taste-meta'));
    const opts = el('p', `Choices were: ${a.drill.choices.map(c => c.label).join(', ')}. Takeaway: ${a.drill.takeaway}`, 'taste-meta');
    item.append(opts);
    arch.append(item);
}
