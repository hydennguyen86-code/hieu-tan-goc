'use strict';
/* p8-circuits: words, circuits traced in the SVG, two guess-first games played with real presses. */
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load } = require('./helpers');
const ID = 'p8-circuits', WIDGET = ID + '/circuit-lab';
const H = require('./lesson-rules')(ID);
const env = load({ lessons: [ID] }), KL = env.KL, m = KL.widgets[WIDGET].model;
const lesson = JSON.parse(JSON.stringify(H.readLesson()).replace(/\u00a0/g, ' ')), Q = H.questions(lesson), S = lesson.steps;
const chains = S.why.blocks.filter((b) => b.type === 'chain'), lines = chains.flatMap((b) => b.items);
const plainObj = (x) => JSON.parse(JSON.stringify(x));

/* ---------- circuits read back from the drawing ---------- */
/** Straight pieces of a path of M, L, H, V, absolute or relative. */
function pieces(d) {
  const out = []; let at = [0, 0];
  for (const c of d.matchAll(/([a-zA-Z])([^a-zA-Z]*)/g)) {
    const op = c[1].toUpperCase(), rel = c[1] !== op, v = (c[2].match(/-?(?:\d*\.)?\d+/g) || []).map(Number), step = { M: 2, L: 2, H: 1, V: 1 }[op];
    assert.ok(step, 'path command ' + c[1]);
    for (let i = 0; i < v.length; i += step) {
      const dx = rel ? at[0] : 0, dy = rel ? at[1] : 0, to = op === 'H' ? [v[i] + dx, at[1]] : op === 'V' ? [at[0], v[i] + dy] : [v[i] + dx, v[i + 1] + dy];
      if (!(op === 'M' && i === 0)) out.push([at, to]);
      at = to;
    }
  }
  return out;
}
function onSegment(p, s) {
  const dx = s[1][0] - s[0][0], dy = s[1][1] - s[0][1], L2 = dx * dx + dy * dy, u = Math.max(0, Math.min(1, L2 ? ((p[0] - s[0][0]) * dx + (p[1] - s[0][1]) * dy) / L2 : 0));
  return Math.hypot(p[0] - s[0][0] - u * dx, p[1] - s[0][1] - u * dy) < 0.6;
}
/** Number of the group of touching pieces each piece belongs to. */
function groups(items) {
  const id = items.map((_, i) => i), root = (i) => (id[i] === i ? i : root(id[i]));
  items.forEach((a, i) => items.forEach((b, j) => { if (i !== j && a.some((p) => onSegment(p, b))) id[root(i)] = root(j); }));
  return { root, at: (p) => { const i = items.findIndex((s) => onSegment(p, s)); return i < 0 ? 'free ' + p : root(i); } };
}
/** Diagram: wires, cells, lamps and fans (joined at the sides, or at top and bottom on a vertical wire), resistors. */
function circuit(svg) {
  let wires = []; const cells = [], bridges = [];
  for (const x of svg.matchAll(/<path\b([^>]*)\/>/g)) {
    if (!['#334155', '#64748b'].includes(H.attr(x[1], 'stroke')) || H.attr(x[1], 'fill') !== 'none') continue;
    const k = H.attr(x[1], 'class'), parts = pieces(H.attr(x[1], 'd'));
    if (k === 'cell-plus' || k === 'cell-minus') cells.push({ plus: k === 'cell-plus', seg: parts[0], w: H.num(x[1], 'stroke-width') }); else wires.push(...parts);
  }
  const lamps = [...svg.matchAll(/<circle (?:class="fan" )?cx="([\d.]+)" cy="([\d.]+)" r="18" fill="([^"]+)"/g)].map((x) => ({ x: +x[1], y: +x[2], lit: x[3] === '#fde68a' }));
  for (const x of svg.matchAll(/<rect class="resistor" x="(\d+)" y="(\d+)" width="(\d+)" height="(\d+)"/g)) bridges.push([[+x[1], +x[2] + x[4] / 2], [+x[1] + +x[3], +x[2] + x[4] / 2]]);
  wires = wires.filter((s) => !lamps.some((l) => s.every((p) => Math.hypot(p[0] - l.x, p[1] - l.y) < 17.5)));   // the cross of a lamp is no wire
  const g = groups(wires.concat(cells.map((c) => c.seg))), side = (l, dx, dy) => g.at([l.x + dx, l.y + dy]);
  const out = { cells, plus: [], minus: [], lamps: lamps.map((l) => { const up = String(side(l, -18, 0)).startsWith('free'); return { ...l, a: up ? side(l, 0, -18) : side(l, -18, 0), b: up ? side(l, 0, 18) : side(l, 18, 0) }; }), parts: bridges.map((b) => ({ a: g.at(b[0]), b: g.at(b[1]) })) };
  cells.forEach((c, i) => (c.plus ? out.plus : out.minus).push(g.root(wires.length + i)));
  return out;
}
/** Is there a way from the + pole to the − pole of a single cell through lamps, fans and resistors; short: through wires alone. */
function loop(svg) {
  const c = circuit(svg), seen = [c.plus[0]]; let grow = true;
  while (grow) { grow = false; c.lamps.concat(c.parts).forEach((p) => [[p.a, p.b], [p.b, p.a]].forEach((e) => { if (seen.includes(e[0]) && !seen.includes(e[1])) { seen.push(e[1]); grow = true; } })); }
  return { closed: seen.includes(c.minus[0]), short: c.plus[0] === c.minus[0], c };
}
const arrows = (svg) => [...svg.matchAll(/<path d="M([\d.]+),([\d.]+) L([\d.]+),([\d.]+) M[^"]*"([^>]*)\/>/g)].map((x) => ({ x1: +x[1], y1: +x[2], x2: +x[3], y2: +x[4], color: H.attr(x[5], 'stroke') }));
const turn = (svg, cx, cy) => Math.sign(arrows(svg).filter((a) => a.color === '#0369a1').reduce((s, a) => s + (a.x1 - cx) * (a.y2 - a.y1) - (a.y1 - cy) * (a.x2 - a.x1), 0));
/** Real drawing: do wires, a closed switch and the bulb join the two ends of the row of cells? */
function benchLoop(svg) {
  const items = [...svg.matchAll(/<path class="(?:lead|arm)" d="([^"]+)"/g)].flatMap((x) => pieces(x[1])).concat([[[160, 90], [240, 90]]]), g = groups(items);
  const two = (svg.match(/class="knob"/g) || []).length === 2;
  return g.at([two ? 104 : 148, 200]) === g.at([two ? 296 : 252, 200]);
}

test('schema, version, ids', () => {
  assert.deepEqual(Array.from(KL.validate.lesson(KL.lessons[ID])), []);
  assert.equal(lesson.version, 9); assert.equal(S.hook.answer, 0); assert.equal(S.hook.options.length, 2); assert.equal(S.explore.widget, WIDGET);
  assert.deepEqual(Object.keys(Q), ['check-path', 'one-contact', 'reverse', 'symbol', 'electrons', 'p8-cir-whatif-remove-bulb', 'torch', 'power', 'p8-cir-apply-led-polarity']);
  assert.deepEqual(S.explore.tasks.map((t) => [t.id, t.auto]), ['light', 'gap', 'reverse'].map((t) => [t, true]));
  assert.deepEqual(S.review.cards.map((c) => c.id), ['current', 'path', 'switch', 'symbol', 'direction']);
});

test('old model: the lamp needs a continuous loop, reversing the source reverses the current', () => {
  [false, true].forEach((closed) => [false, true].forEach((connected) => [false, true].forEach((reversed) => {
    const r = m.state(closed, connected, reversed), svg = m.schematic(closed, connected, reversed, true), read = loop(svg);
    assert.equal(r.lit, closed && connected); assert.equal(r.positive, reversed ? 'right' : 'left'); assert.equal(r.trace.length, r.lit ? 4 : 0);
    assert.equal(r.direction, r.lit ? (reversed ? 'anticlockwise' : 'clockwise') : null);
    if (r.lit) assert.equal(r.trace[0][0] < r.trace[3][0], !reversed);
    assert.equal(read.closed, r.lit); assert.equal(read.short, false); assert.equal(read.c.lamps[0].lit, r.lit);
    assert.equal(read.c.cells.find((c) => c.plus).seg[0][0] > 200, reversed); assert.equal(turn(svg, 201, 119), r.lit ? (reversed ? -1 : 1) : 0);
  })));
});

test('component drawings: long thin plus line, short thick minus line, switch, lamp', () => {
  [false, true].forEach((rev) => {
    const c = circuit(m.symbolCell(200, 175, rev)).cells, p = c.find((k) => k.plus), n = c.find((k) => !k.plus);
    assert.deepEqual([p.seg[1][1] - p.seg[0][1], n.seg[1][1] - n.seg[0][1], p.w, n.w], [32, 18, 3, 6]); assert.deepEqual([p.seg[0][0], n.seg[0][0]], rev ? [209, 191] : [191, 209]);
  });
  assert.match(m.symbolSwitch(146, 64, false), /M127,64L165,42/); assert.match(m.symbolSwitch(146, 64, true), /M127,64L165,64/);
  assert.deepEqual([m.symbolCell.length, m.symbolSwitch.length, m.symbolLamp.length], [3, 3, 3], 'signatures copied by p8-meters');
});

test('why: six short lines with six pictures, check between the chains, callouts, safety, links', () => {
  assert.deepEqual(S.why.blocks.map((b) => b.kind || b.type), ['chain', 'check', 'chain', 'myth', 'myth', 'model', 'warning']);
  assert.deepEqual(chains.map((b) => b.items.length), [4, 2]); assert.equal(new Set(lines.map((i) => i.svg)).size, 6);
  S.why.blocks.filter((b) => b.type === 'callout').forEach((b) => assert.ok(b.text.vi.length <= 140 && H.wordCount(b.text.en) <= 45, b.text.vi));
  ['vi', 'en'].forEach((l) => { S.summary.keyPoints.forEach((k) => assert.ok(H.wordCount(k.text[l]) <= 14)); assert.ok(H.wordCount(S.hook.reveal[l]) <= 60); });
  const all = lines.map((i) => i.text.vi).join(' ');
  [/hạt mang điện.*cùng một hướng.*\*\*dòng điện\*\*/, /cấp năng lượng/, /từ cực dương.*về cực âm/, /electron mang điện âm nên đi ngược chiều/, /\*\*kí hiệu\*\*/].forEach((r) => assert.match(all, r));
  const warn = S.why.blocks.find((b) => b.kind === 'warning').text;
  assert.match(warn.vi, /Chỉ dùng pin.*bố mẹ hoặc thầy cô.*Không bao giờ chạm.*[Kk]hông nối tắt hai cực pin/); assert.match(warn.en, /Never touch.*never short-circuit/);
  assert.match(S.hook.reveal.vi, /Đừng nối dây thẳng/); assert.match(S.hook.reveal.en, /Never run the wire straight/);
  assert.deepEqual(S.summary.links.map((x) => x.lesson), ['c7-atom', 'p7-electromagnet']);
  const src = fs.readFileSync(path.join(env.ROOT, 'lessons', ID, 'lesson.js'), 'utf8');
  assert.match(src, /Một đèn pin màu xám đậm đang tắt, nằm trên mặt gỗ\./); assert.doesNotMatch(JSON.stringify(lesson), /SGK|textbook/);
  Object.keys(Q).forEach((id) => Q[id].options.forEach((o) => assert.doesNotMatch(o.text.vi + o.text.en, /ổ cắm|220|gõ|đập|nối tắt|điện lưới|\d\s?V\b|outlet|mains|hit/i, id)));
});

test('why pictures: open switch, one direction, electrons against the agreed direction', () => {
  assert.equal(benchLoop(lines[2].svg), false); assert.doesNotMatch(lines[2].svg, /class="rays"/); assert.match(lines[1].svg, /class="rays"/);
  assert.equal((lines[1].svg.match(/class="charge"/g) || []).length, 12);
  const way = lines[4].svg; assert.equal(loop(way).closed, true); assert.equal(loop(way).c.cells.find((c) => c.plus).seg[0][0], 209); assert.equal(turn(way, 200, 130), -1);
  const a = arrows(lines[5].svg), big = a.filter((x) => x.color === '#c2410c'), e = a.filter((x) => x.color === '#1d4ed8');
  assert.equal(big.length, 1); assert.equal(e.length, 3); assert.ok(big[0].x2 > big[0].x1 && e.every((x) => x.x2 < x.x1)); assert.doesNotMatch(H.svgWords(lines[5].svg, 'vi'), /\+|−/);
  assert.match(S.hook.figure.svg, /class="loose"/); assert.doesNotMatch(S.hook.figure.svg, /#fde047/);
});

test('question figures read as circuits', () => {
  const labelAt = (s, t) => { const k = s.match(new RegExp('x="(\\d+)"[^>]*y="(\\d+)"[^>]*>' + t + '<')); return [+k[1], +k[2]]; }, add = (s, d) => s.replace('</svg>', '<path d="' + d + '" fill="none" stroke="#334155" stroke-width="3"/></svg>');
  let svg = Q['check-path'].figure.svg;
  assert.equal(loop(svg).closed, false); const join = add(svg, 'M330,104V140'); assert.equal(loop(join).closed, true); assert.equal(loop(join).short, false);
  assert.equal(loop(join.replace('M131,64L169,64', 'M131,64L169,42')).closed, false, 'the switch at B is part of the loop');
  assert.ok(labelAt(svg, 'A')[0] > 330 && labelAt(svg, 'B')[0] === 150 && labelAt(svg, 'C')[0] === 200);
  svg = Q['one-contact'].figure.svg; let c = circuit(svg);
  assert.equal(c.lamps[0].a, c.plus[0]); assert.equal(c.lamps[0].b, c.plus[0]); assert.equal(loop(svg).closed, false); assert.equal(loop(svg).short, false);
  const fixed = svg.replace('V130H130V185', 'V185H218'); assert.notEqual(fixed, svg); assert.equal(loop(fixed).closed, true); assert.equal(loop(fixed).short, false);
  assert.equal(loop(add(svg, 'M100,64V185')).closed, false, 'one more wire on +');
  svg = Q.reverse.figure.svg; c = circuit(svg); const through = (k) => (k.lamps[0].a === k.plus[0] ? 'From left to right' : 'From right to left');
  assert.equal(loop(svg).closed, true); assert.equal(arrows(svg).length, 0); assert.equal(through(c), 'From right to left');
  const after = svg.replace(m.symbolCell(200, 64, true), m.symbolCell(200, 64, false)); assert.notEqual(after, svg); assert.equal(through(circuit(after)), H.right(Q.reverse, 'en'));
  assert.match(svg, /x="240"[^>]*>\+</); assert.match(svg, /x="160"[^>]*>−</);
  svg = Q.electrons.figure.svg; assert.ok(labelAt(svg, '\\+')[0] < 100 && labelAt(svg, '−')[0] > 300); assert.equal(svg.match(/>e⁻</g).length, 3); assert.equal(arrows(svg).length, 0); assert.doesNotMatch(svg, /\?|quy ước|conventional/);
  /* empty holder: the only gap; bulb 2 neither lit nor plain */
  svg = Q['p8-cir-whatif-remove-bulb'].figure.svg; assert.equal(loop(svg).closed, false); assert.equal(loop(add(svg, 'M172,64H208')).closed, true);
  assert.doesNotMatch(svg, /#fde68a/); assert.match(svg, /cx="286" cy="64" r="18" fill="#ffedd5"/); assert.match(svg, />Đ2: \?</);
  /* LED: two cells the same way round, resistor in the loop, equal legs, "?" */
  svg = Q['p8-cir-apply-led-polarity'].figure.svg; c = circuit(svg); assert.deepEqual(c.cells.map((k) => k.plus), [true, false, true, false]);
  assert.match(svg, /M190,86V100 M210,86V100/); assert.match(svg, />Đèn LED: \?</); assert.equal(c.parts.length, 1); assert.notEqual(c.parts[0].a, c.parts[0].b);
  const led = circuit(add(svg, 'M190,100H210')), ends = [led.parts[0].a, led.parts[0].b]; assert.ok(ends.includes(led.plus[0]) && ends.includes(led.minus[1]));
});

/* ===== Widget ===== */
const OK = [[0, 2, 2, 1, 1, 0], [1, 0, 0, 2, 2, 1]], LISTS = [m.LAMP, m.FLOW], TASKS = [['light', 'gap'], ['reverse']];
const btn = (w, role, v) => w.role(role).all((x) => x.tag === 'button' && x.getAttribute('data-value') === String(v))[0];
const press = (w, role, v) => { const b = btn(w, role, v); assert.ok(b, role + ' ' + v); b.dispatch('click'); };
const play = (w, i, p) => { press(w, 'case', i); press(w, 'pick', p); };
const start = (g, edit) => { const w = H.mount(edit); press(w, 'game', g); return w; };

test('widget: right answers worked out here again from the drawings', () => {
  m.LAMP.forEach((c, i) => {
    const svg = m.picture(c, false), knobs = [...svg.matchAll(/data-plus="(\w+)"/g)].map((x) => x[1]), key = benchLoop(svg) && new Set(knobs).size === 1 ? 'lit' : 'off';
    assert.equal(c.order.indexOf(key), OK[0][i], c.id); assert.equal(new Set(c.order).size, 3); assert.equal(c.order.indexOf(m.rightOf(c)), OK[0][i]);
  });
  m.FLOW.forEach((c, i) => {
    const k = circuit(m.picture(c, false)), x = c.of === 'left' ? 60 : 340, part = k.lamps.find((l) => l.x === x), only = k.cells.filter((z) => z.plus).length === 1;
    const key = !only || !loop(m.picture(c, false)).closed ? 'none' : Math.sign(k.cells.find((z) => z.plus).seg[0][0] - 200) === Math.sign(x - 200) ? 'up' : 'down';
    assert.ok(part); assert.equal(c.order.indexOf(key), OK[1][i], c.id); assert.equal(new Set(c.order).size, 3); assert.equal(c.order.indexOf(m.rightOf(c)), OK[1][i]);
  });
});
test('widget: nothing done and no result before the guess', () => {
  [0, 1].forEach((g) => { const w = start(g); LISTS[g].forEach((c, i) => {
    press(w, 'case', i); assert.ok(!w.says('vi').includes(c.why.vi)); assert.doesNotMatch(w.says('vi'), /Đúng\. |Chưa đúng/); assert.equal(arrows(w.svg()).length, 0); assert.doesNotMatch(w.svg(), /class="ra|Chỗ hở|#fde047|#fde68a|#38bdf8/);
    assert.doesNotMatch(w.role('picture').getAttribute('aria-label'), /Đèn sáng|Đèn tắt|Mũi tên|Không có dòng/);
  }); assert.deepEqual(w.calls, []); });
  assert.match(start(1).says('vi'), /quy ước dòng điện ra khỏi pin ở cực \+/);
});
test('widget: doing what the words say completes each task', () => {
  assert.match(S.explore.intro.vi, /Đúng đủ 4 câu trong một trò/);
  [['Đèn', 0], ['Dây', 1]].forEach(([n, k]) => { assert.ok(S.explore.tasks[k].text.vi.includes('đúng 2 câu') && S.explore.tasks[k].text.vi.includes(n + ' 1, 2, 3')); assert.equal(m.LAMP.filter((c) => c.name.vi.startsWith(n)).length, 3); });
  assert.match(S.explore.tasks[2].text.vi, /đoán đúng 4 câu/);
  const w = H.mount(); [0, 1, 0, 2].forEach((i) => play(w, i, OK[0][i])); assert.deepEqual(w.calls, [], 'the same question does not count twice');
  play(w, 3, OK[0][3]); assert.deepEqual(w.calls, TASKS[0]); press(w, 'game', 1);
  [0, 1, 2].forEach((i) => play(w, i, OK[1][i])); assert.equal(w.calls.length, 2); play(w, 5, OK[1][5]); assert.deepEqual(w.calls, ['light', 'gap', 'reverse']);
  press(w, 'case', 0); assert.equal(btn(w, 'pick', OK[1][0]).getAttribute('aria-pressed'), 'true');
  assert.deepEqual(plainObj(m.tasksDone({ 'no-switch': true, clash: true, flip: true, bridge: true }, {})), { light: true }); assert.deepEqual(plainObj(m.tasksDone({}, {})), {});
});
test('widget: a wrong guess is explained, waits for a new right one, never gets stuck', () => {
  [0, 1].forEach((g) => {
    const ok = OK[g], bad = (i) => (ok[i] + 1) % 3, mine = [...TASKS[g]].sort(); let w = start(g);
    play(w, 0, bad(0)); assert.match(w.says('vi'), /Chưa đúng\./); press(w, 'pick', ok[0]); assert.match(w.says('vi'), /để sau/); assert.equal(btn(w, 'case', 0).getAttribute('data-mark'), 'lock');
    play(w, 1, ok[1]); assert.match(w.says('vi'), /đã mở lại/); assert.equal(btn(w, 'case', 0).getAttribute('data-mark'), '');
    [2, 3, 4, 5, 0].forEach((i) => play(w, i, ok[i])); assert.deepEqual([...w.calls].sort(), mine);
    w = start(g); ok.forEach((_, i) => play(w, i, bad(i))); assert.match(w.says('vi'), /thử lại các câu còn lại/); assert.deepEqual(w.calls, []);
    ok.forEach((p, i) => play(w, i, p)); assert.deepEqual([...w.calls].sort(), mine);
  });
});
test('widget: pressing without thinking finishes nothing', () => {
  [0, 1].forEach((g) => {
    [[0], [1], [2], [0, 1, 2], [2, 1, 0]].forEach((b) => { const w = start(g); OK[g].forEach((_, i) => play(w, i, b[i % b.length])); assert.deepEqual(w.calls, [], String(b)); });
    [[0, 1, 2], [2, 1, 0]].forEach((all) => { const w = start(g); OK[g].forEach((_, i) => { press(w, 'case', i); all.forEach((p) => press(w, 'pick', p)); }); assert.deepEqual(w.calls, []); });
    LISTS[g][0].order.forEach((k) => { const w = start(g); for (let n = 0; n < 3; n++) LISTS[g].forEach((c, i) => play(w, i, c.order.indexOf(k))); assert.deepEqual(w.calls, [], 'always ' + k); });
  });
});
test('widget: no simple rhythm of places (fixed step, alternating, to and fro) reaches the target', () => {
  const most = (a, n) => { const P = [], fro = [...Array(n).keys(), ...Array.from({ length: n - 2 }, (_, i) => n - 2 - i)];
    for (let s = 0; s < n; s++) for (let d = 0; d < n; d++) { P.push(a.map((_, i) => (s + d * i) % n)); P.push(a.map((_, i) => (i % 2 ? d : s))); }
    fro.forEach((_, s) => P.push(a.map((_, i) => fro[(s + i) % fro.length])));
    return Math.max(...P.map((p) => p.filter((v, i) => v === a[i]).length)); };
  OK.forEach((a) => assert.ok(most(a, 3) < m.NEED)); assert.notDeepEqual(OK[0], OK[1]); assert.ok(most([1, 0, 2, 1, 0, 2], 3) >= 4, 'negative');
});
test('widget: buttons made once, labelled groups; negatives: no lock, camel-case events', () => {
  let w = H.mount(); const before = w.buttons(); [0, 1].forEach((g) => { press(w, 'game', g); OK[g].forEach((p, i) => play(w, i, p)); });
  w.buttons().forEach((b, i) => { assert.equal(b, before[i]); assert.match(b.getAttribute('aria-pressed'), /^(true|false)$/); }); assert.equal(before.length, 11);
  ['game', 'case', 'pick'].forEach((r) => assert.ok(w.role(r).getAttribute('aria-label').length > 5));
  w = H.mount((s) => s.replace('lock[id] = true;', '')); OK[0].forEach((_, i) => { press(w, 'case', i); [0, 1, 2].forEach((p) => press(w, 'pick', p)); }); assert.ok(w.calls.length);
  w = H.mount((s) => s.replace(/\bonclick:/g, 'onClick:')); OK[0].forEach((p, i) => play(w, i, p)); assert.deepEqual(w.calls, []);
});

function states() {
  const out = [];
  [0, 1].forEach((g) => OK[g].forEach((p, i) => [null, p, (p + 1) % 3].forEach((k) => {
    const w = start(g); press(w, 'case', i); if (k !== null) press(w, 'pick', k);
    const alt = w.role('picture').getAttribute('aria-label');
    out.push({ g, i, k, alt, svg: w.svg(), vi: w.says('vi') + ' | ' + H.svgWords(w.svg(), 'vi'), en: w.says('en') + ' | ' + H.svgWords(w.svg(), 'en') });
  })));
  return out;
}
test('widget pictures after the guess: light, gap label, arrows and alt text agree with the answer', () => {
  states().filter((s) => s.k !== null).forEach((s) => {
    const c = LISTS[s.g][s.i], key = c.order[OK[s.g][s.i]], svg = s.svg;
    if (!s.g) { assert.equal(/class="rays"/.test(svg) && /#fde047/.test(svg), key === 'lit', c.id); assert.match(s.alt, key === 'lit' ? /Đèn sáng/ : /Đèn tắt/); assert.equal(/Chỗ hở/.test(svg), c.group === 'gap' && key === 'off'); return; }
    assert.equal(turn(svg, 200, 130), key === 'none' ? 0 : c.plus === 'left' ? 1 : -1, c.id); assert.equal(circuit(svg).lamps.some((l) => l.lit), key !== 'none' && [c.left, c.right].includes('lamp'));
    if (key !== 'none') { const near = arrows(svg).find((a) => Math.abs(a.x1 - (c.of === 'left' ? 94 : 306)) < 1 && a.x1 === a.x2); assert.equal(near.y2 < near.y1 ? 'up' : 'down', key); }
    assert.match(s.alt, { up: /chỉ lên/, down: /chỉ xuống/, none: /Không có dòng điện/ }[key]);
  });
});
test('rule 91: every drawn figure and widget picture', () => {
  H.rule91Negatives(); H.allSvgs(S).filter((f) => !/<image /.test(f[1])).forEach((f) => H.checkRule91Svg(f[1], f[0]));
  states().forEach((s) => H.checkRule91Svg(s.svg, 'widget ' + LISTS[s.g][s.i].id + ' ' + s.k));
});

/* ===== Questions ===== */
test('right places and texts, balance, nothing seen before its question', () => {
  H.checkQuestions(lesson, Object.fromEntries(Object.keys(Q).map((id) => [id, 0]))); H.checkBalance(lesson);
  assert.deepEqual(Object.keys(Q).map((id) => H.right(Q[id], 'en')), ['Spot A', 'Move one of the wires to the negative pole', 'From left to right', 'The positive pole', 'Toward the positive end', 'The other bulb goes out too', 'The switch and all the contacts', 'A power source such as a cell', 'Turn the LED the other way round']);
  /* "symbol": other scenes name the positive pole, but nothing earlier says which line of the symbol it is (checked below). check-path: its alt text names all three marks A, B, C alike. */
  H.checkSeenBefore(lesson, states(), 'torch', null, /^(?:vi|en) (?:symbol: "(?:cực dương của pin|the positive pole)" already in|check-path prints)/);
  const words = (o) => JSON.stringify(o, (k, v) => (k === 'svg' ? H.svgWords(v, 'vi') + H.svgWords(v, 'en') : v));
  const before = words([S.hook, S.explore, S.why, S.summary, Q['one-contact'], Q.reverse]) + words(states().map((s) => [s.vi, s.en, s.alt]));
  assert.doesNotMatch(before, /vạch (?:dài|ngắn) (?:chỉ|là)|long(?:er)? line (?:marks|is)/i);
  assert.doesNotMatch(words([S.hook, S.explore, S.why, S.summary]) + words(states().map((s) => [s.vi, s.en, s.alt])), /đui|tháo một bóng|hai bóng|two (?:torch )?bulbs|holder is|chỗ tiếp xúc/i);
});
test('feedback: a wrong option never states the right one; a right one does not start with "Đúng"', () => {
  Object.keys(Q).forEach((id) => Q[id].options.forEach((o) => ['vi', 'en'].forEach((l) => {
    if (o.correct) assert.doesNotMatch(o.feedback[l], /^(Đúng|Chính xác|Chuẩn|Right|Correct)/); else assert.ok(!H.plain(o.feedback[l]).includes(H.plain(H.right(Q[id], l))), id);
  })));
  const wrong = (id) => JSON.stringify(Q[id].options.slice(1).map((o) => o.feedback));
  assert.doesNotMatch(wrong('symbol'), /là vạch ngắn|is the short line/); assert.doesNotMatch(wrong('electrons'), /cực âm đẩy|repels them/);
  assert.doesNotMatch(wrong('p8-cir-whatif-remove-bulb'), /không có dòng điện|cũng ngừng|no current|stops the current/); assert.doesNotMatch(wrong('p8-cir-apply-led-polarity'), /ngược chiều|wrong way/);
});
