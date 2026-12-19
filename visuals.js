// Small drawing kit for scenario images. Every scene is drawn on a 360-wide SVG canvas.
// The title sits at y=27 and a rule at y=41, so content starts around y=56.
// Stroke width is `sw` (`w` is a rectangle's width). Colours can be theme tokens (see TONES in practice.js) or hex values.
export const R = (x, y, w, h, o = {}) => ({ t: 'rect', x, y, w, h, ...o });
export const T = (x, y, s, o = {}) => ({ t: 'text', x, y, s, ...o });
export const L = (x1, y1, x2, y2, o = {}) => ({ t: 'line', x1, y1, x2, y2, ...o });
export const C = (cx, cy, r, o = {}) => ({ t: 'circle', cx, cy, r, ...o });
export const P = (d, o = {}) => ({ t: 'path', d, ...o });

// A scene drawn with shapes. `alt` is read aloud in place of the picture, so describe what matters.
export const art = (title, alt, h, ...shapes) => ({ title, alt, h, art: shapes.flat(Infinity).filter(Boolean) });

// Lines of text, one per row.
export const rows = (x, y, items, { gap = 21, ...o } = {}) =>
    items.map((s, i) => Array.isArray(s) ? T(x, y + i * gap, s[0], { ...o, ...s[1] }) : T(x, y + i * gap, s, o));

export const btn = (x, y, w, h, label, { fill = 'accent', color = '#ffffff', stroke, size = 15 } = {}) =>
    [R(x, y, w, h, { r: 7, fill, stroke }), T(x + w / 2, y + h / 2 + size * 0.36, label, { anchor: 'middle', fill: color, size, weight: 600 })];

// A rounded panel, used for cards, dialogs and phone screens.
export const panel = (x, y, w, h, o = {}) => R(x, y, w, h, { r: 9, fill: 'page', stroke: 'ink4', ...o });

// A chat or speech bubble with one or more lines.
export const bubble = (x, y, w, lines, { fill = 'page', stroke = 'ink4', size = 15, color = 'ink', mono } = {}) =>
    [R(x, y, w, 14 + lines.length * 21, { r: 10, fill, stroke }), rows(x + 12, y + 24, lines, { size, fill: color, mono })];

// Code diff lines. Lines starting with + or - get green or red bands.
export const diff = (x, y, w, items) => items.map((s, i) => {
    const k = s[0], bg = k === '+' ? 'goodBg' : k === '-' ? 'badBg' : null;
    return [bg && R(x, y + i * 22 - 16, w, 22, { fill: bg }), T(x + 6, y + i * 22, s, { mono: true, size: 14, fill: k === '+' ? 'good' : k === '-' ? 'bad' : 'ink' })];
});

// Vertical bar chart. `min` is where the axis starts, which matters for honest charts.
export function bars({ x = 40, y = 66, w = 296, h = 64, values, labels = [], min = 0, max, fill = 'accent', fills = [], fmt = String, axisLabels = true }) {
    const n = values.length, gap = Math.min(18, w / n / 3), bw = (w - gap * (n - 1)) / n, top = max ?? Math.max(...values);
    const out = values.map((v, i) => {
        const bh = Math.max(1.5, (v - min) / (top - min) * h), bx = x + i * (bw + gap);
        return [R(bx, y + h - bh, bw, bh, { fill: fills[i] ?? fill, r: 2 }), T(bx + bw / 2, y + h - bh - 6, fmt(v), { anchor: 'middle', size: 14, weight: 600 }),
            labels[i] && T(bx + bw / 2, y + h + 17, labels[i], { anchor: 'middle', size: 14, fill: 'ink2' })];
    });
    out.push(L(x - 4, y + h, x + w, y + h, { stroke: 'ink2', sw: 1.2 }));
    if (axisLabels) out.push(T(x - 8, y + h + 5, String(min), { anchor: 'end', size: 13, fill: 'ink2' }), L(x - 4, y, x - 4, y + h, { stroke: 'ink4', sw: 1 }), T(x - 8, y + 5, String(top), { anchor: 'end', size: 13, fill: 'ink2' }));
    return out;
}

// Horizontal bars with labels on the left.
export function hbars({ x = 74, y = 58, w = 250, gap = 19, values, labels, max, fill = 'accent', fmt = String }) {
    const top = max ?? Math.max(...values);
    return values.map((v, i) => [T(x - 8, y + i * gap + 11, labels[i], { anchor: 'end', size: 14, fill: 'ink2' }),
        R(x, y + i * gap, v / top * (w - 34), gap - 6, { fill, r: 2 }), T(x + v / top * (w - 34) + 5, y + i * gap + 11, fmt(v), { size: 13, fill: 'ink2' })]);
}

// Line chart. A null point breaks the line, so missing data shows as a gap.
export function plot({ x = 44, y = 58, w = 292, h = 66, series, min = 0, max, yLabels = [], xLabels = [] }) {
    const top = max ?? Math.max(...series.flatMap(s => s.pts.filter(v => v !== null)));
    const out = [L(x, y + h, x + w, y + h, { stroke: 'ink2', sw: 1.2 }), L(x, y, x, y + h, { stroke: 'ink4', sw: 1 })];
    yLabels.forEach(([v, s]) => out.push(T(x - 7, y + h - (v - min) / (top - min) * h + 5, s, { anchor: 'end', size: 13, fill: 'ink2' })));
    xLabels.forEach(([i, s, n]) => out.push(T(x + i / (n - 1) * w, y + h + 17, s, { anchor: 'middle', size: 13, fill: 'ink2' })));
    for (const s of series) {
        const n = s.pts.length;
        let d = '', pen = false;
        s.pts.forEach((v, i) => {
            if (v === null) { pen = false; return; }
            const px = (x + i / (n - 1) * w).toFixed(1), py = (y + h - (v - min) / (top - min) * h).toFixed(1);
            d += `${pen ? 'L' : 'M'}${px} ${py}`;
            pen = true;
        });
        out.push(P(d, { fill: 'none', stroke: s.stroke ?? 'accent', sw: s.sw ?? 2.4, dash: s.dash }));
    }
    return out;
}

// Pie chart. Used to show why some charts are harder to read than others.
export function pie(cx, cy, r, values, fills, labels = []) {
    const total = values.reduce((a, b) => a + b, 0);
    let a = -Math.PI / 2;
    return values.map((v, i) => {
        const b = a + v / total * 2 * Math.PI, mid = (a + b) / 2;
        const p = (t, rr = r) => `${(cx + rr * Math.cos(t)).toFixed(1)} ${(cy + rr * Math.sin(t)).toFixed(1)}`;
        const shape = [P(`M${cx} ${cy}L${p(a)}A${r} ${r} 0 ${b - a > Math.PI ? 1 : 0} 1 ${p(b)}Z`, { fill: fills[i % fills.length], stroke: 'raised', sw: 1.5 }),
            labels[i] && T(+p(mid, r * 0.64).split(' ')[0], +p(mid, r * 0.64).split(' ')[1] + 5, labels[i], { anchor: 'middle', size: 13, weight: 600, fill: '#ffffff' })];
        a = b;
        return shape;
    });
}

// Small pill with text, for statuses and alerts.
export const chip = (x, y, w, label, { fill = 'raised', color = 'ink', stroke = 'ink4', size = 13 } = {}) =>
    [R(x, y, w, 22, { r: 11, fill, stroke }), T(x + w / 2, y + 15.5, label, { anchor: 'middle', size, weight: 600, fill: color })];
