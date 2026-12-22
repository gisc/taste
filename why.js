import { bank, domains } from './drills.js';
import { topics as topicInfo } from './taxonomy.js';
const blurb = new Map(topicInfo.map(([k, , b]) => [k, b]));
import { principles, dispositions, changes } from './curation.js';
import { archived } from './archive.js';

const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text !== undefined) n.textContent = text; return n; };
const svgEl = (tag, attrs) => { const n = document.createElementNS('http://www.w3.org/2000/svg', tag); for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, v); return n; };
const topics = domains.slice(1), when = ymd => new Date(`${ymd}T00:00:00`).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;

// Simple line icons, one per principle (24×24, stroke only).
const ICONS = {
    evidence: ['c:11 11 6', 'M15.5 15.5 20 20'],
    reader: ['c:12 8 3.5', 'M5 20c1-4 4-6 7-6s6 2 7 6'],
    emphasis: ['c:12 12 8', 'c:12 12 3'],
    honesty: ['M4 19h16', 'M7 19v-8', 'M12 19V5', 'M17 19v-5'],
    reversible: ['M9 5 4 10l5 5', 'M4 10h10a5 5 0 0 1 0 10h-3'],
    'real-goal': ['M6 21V4', 'M6 4h11l-2 4 2 4H6'],
    mechanism: ['M12 3l7 3v5c0 5-3 8-7 10-4-2-7-5-7-10V6z', 'M9 12l2 2 4-4'],
    detail: ['M12 3l2.5 6.5L21 12l-6.5 2.5L12 21l-2.5-6.5L3 12l6.5-2.5z'],
    scope: ['c:6 7 2.5', 'c:6 17 2.5', 'M8.2 8.4 20 17', 'M8.2 15.6 20 7'],
    trust: ['M6 11h12v9H6z', 'M8.5 11V8a3.5 3.5 0 0 1 7 0v3'],
};
const icon = id => {
    const s = svgEl('svg', { viewBox: '0 0 24 24', class: 'taste-icon', 'aria-hidden': 'true' });
    for (const p of ICONS[id] ?? []) {
        if (p.startsWith('c:')) { const [cx, cy, r] = p.slice(2).split(' '); s.append(svgEl('circle', { cx, cy, r })); }
        else s.append(svgEl('path', { d: p }));
    }
    return s;
};

// Overview numbers.
const current = bank.filter(d => d.currency === 'current').length;
const stats = document.querySelector('#stats');
for (const [n, label] of [[bank.length, 'questions in practice'], [topics.length, 'topics, and growing'], [Object.keys(principles).length, 'timeless principles'], [current, 'reviewed every 6 months']]) {
    const tile = el('div', 'taste-stat'); tile.append(el('strong', null, String(n)), el('span', null, label)); stats.append(tile);
}

// Topic chart: timeless and current questions per topic, as labelled bars.
const chart = document.querySelector('#topics'), most = Math.max(...topics.map(([k]) => bank.filter(d => d.domain === k).length));
const legend = el('div', 'taste-legend'); legend.append(el('span', 'taste-key taste-key-t', 'Timeless'), el('span', 'taste-key taste-key-c', 'Current practice')); chart.append(legend);
for (const [k, name] of topics) {
    const qs = bank.filter(d => d.domain === k), cur = qs.filter(d => d.currency === 'current').length, row = el('div', 'taste-bar-row');
    row.dataset.domain = k; row.title = blurb.get(k) ?? '';
    const label = el('span', 'taste-bar-label'); label.append(el('span', 'taste-dot'), document.createTextNode(name));
    const track = el('div', 'taste-bar'); track.setAttribute('role', 'img'); track.setAttribute('aria-label', `${name}: ${qs.length - cur} timeless, ${cur} current`);
    const t = el('span', 'taste-bar-t'), c = el('span', 'taste-bar-c'); t.style.width = `${(qs.length - cur) / most * 100}%`; c.style.width = `${cur / most * 100}%`;
    track.append(t, c);
    row.append(label, track, el('span', 'taste-bar-n', String(qs.length)));
    chart.append(row);
}

// Principle cards.
const grid = document.querySelector('#principles');
for (const [id, [name, why]] of Object.entries(principles)) {
    const qs = bank.filter(d => d.principle === id), card = el('article', 'taste-card'); card.id = id;
    const areas = [...new Set(qs.map(d => d.domain))];
    const head = el('div', 'taste-card-head'); head.append(icon(id), el('span', 'taste-count-badge', plural(qs.length, 'question')));
    const dots = el('div', 'taste-card-areas'); for (const a of areas) { const d = el('span', 'taste-dot'); d.dataset.domain = a; d.title = new Map(domains).get(a); dots.append(d); }
    dots.setAttribute('aria-label', `Topics: ${areas.map(a => new Map(domains).get(a)).join(', ')}`);
    const list = el('details', 'taste-card-list'), ul = el('ul'); list.append(el('summary', null, 'See the questions'), ul);
    for (const d of qs) { const li = el('li'), a = el('a', null, d.q); a.href = `./?q=${d.id}`; li.append(a); ul.append(li); }
    card.append(head, el('h3', null, name), el('p', null, why), dots, list);
    grid.append(card);
}

// Habits of mind.
const pills = document.querySelector('#dispositions');
for (const [id, [name, why]] of Object.entries(dispositions)) {
    const n = bank.filter(d => d.disposition === id).length, p = el('article', 'taste-pill'); p.id = id;
    const top = el('div', 'taste-pill-top'); top.append(el('h3', null, name), el('span', 'taste-count-badge', String(n)));
    p.append(top, el('p', null, why)); pills.append(p);
}

// Change log.
const log = document.querySelector('#changes');
for (const [date, note] of changes) { const li = el('li'); li.append(el('time', null, when(date)), el('p', null, note)); log.append(li); }

// Archive.
const arch = document.querySelector('#archive-list');
if (!archived.length) arch.append(el('p', 'taste-lede', 'Nothing archived yet.'));
// Questions retired together for the same reason share one card.
const batches = new Map();
for (const a of archived) batches.set(a.reason, [...(batches.get(a.reason) ?? []), a]);
for (const batch of batches.values()) {
    const [a] = batch, card = el('article', 'taste-card taste-archived'), by = a.replacedBy && bank.find(d => d.id === a.replacedBy);
    card.id = `archived-${a.drill.id}`;
    const head = el('div', 'taste-card-head'); head.append(el('span', 'taste-badge-muted', 'Archived'), el('time', 'taste-meta', when(a.archived)));
    card.append(head, el('h3', null, batch.length > 1 ? `${a.drill.q} (${plural(batch.length, 'question')})` : a.drill.q), el('p', null, a.reason));
    if (by) { const p = el('p', 'taste-meta'), link = el('a', null, by.q); link.href = `./?q=${by.id}`; p.append(el('strong', null, 'Replaced by: '), link); card.append(p); }
    card.append(el('p', 'taste-meta', `Choices were ${a.drill.choices.map(c => c.label).join(', ')}.`));
    const full = el('details', 'taste-card-list'), ul = el('ul'); full.append(el('summary', null, 'See what was retired'), ul);
    for (const { drill } of batch) ul.append(el('li', null, `${drill.scenes.map(s => `${s.title}: ${s.lines.join(' ')}`).join(' / ')} (${drill.takeaway})`));
    card.append(full); arch.append(card);
}
