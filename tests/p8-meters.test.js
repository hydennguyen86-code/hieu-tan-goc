'use strict';
/* p8-meters: words, circuits traced in the SVG, two guess-first games played with real presses. */
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load } = require('./helpers');
const ID = 'p8-meters', WIDGET = ID + '/meter-lab';
const H = require('./lesson-rules')(ID);
const env = load({ lessons: [ID] }), KL = env.KL, M = KL.widgets[WIDGET].model;
const lesson = JSON.parse(JSON.stringify(H.readLesson()).replace(/\u00a0/g, ' ')), Q = H.questions(lesson), S = lesson.steps;
const chains = S.why.blocks.filter((b) => b.type === 'chain'), lines = chains.flatMap((b) => b.items);
const plainObj = (x) => JSON.parse(JSON.stringify(x));
const near = (a, b, tol, msg) => assert.ok(Math.abs(a - b) <= tol, (msg || '') + ' ' + a + ' vs ' + b);

/* ---------- drawings read back: discs, labels, wires as end points ---------- */
const discs = (svg, cls) => [...svg.matchAll(new RegExp('<circle class="' + cls + '"([^>]*)/>', 'g'))].map((m) => ({ x: H.num(m[1], 'cx'), y: H.num(m[1], 'cy'), r: H.num(m[1], 'r'), fill: H.attr(m[1], 'fill') }));
const labels = (svg, lang) => [...svg.matchAll(/<text\b([^>]*)>([^<]*)<\/text>/g)].filter((m) => H.attr(m[1], 'class') !== (lang === 'en' ? 'vi' : 'en')).map((m) => ({ txt: m[2], x: H.num(m[1], 'x'), y: H.num(m[1], 'y') }));
/** Straight pieces of a path of M, L, H, V. */
function pieces(d) {
  const out = []; let at = null;
  for (const c of d.matchAll(/([MLHV])\s*([^MLHV]*)/g)) {
    const v = c[2].match(/-?[\d.]+/g).map(Number);
    if (c[1] === 'M') { at = v; continue; }
    const to = c[1] === 'H' ? [v[0], at[1]] : c[1] === 'V' ? [at[0], v[0]] : v;
    out.push([at, to]); at = to;
  }
  return out;
}
const onPiece = (p, [a, b], tol = 3) => {
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, t = Math.max(0, Math.min(1, ((p[0] - a[0]) * (b[0] - a[0]) + (p[1] - a[1]) * (b[1] - a[1])) / L / L));
  return Math.hypot(a[0] + t * (b[0] - a[0]) - p[0], a[1] + t * (b[1] - a[1]) - p[1]) <= tol;
};
/** Is there a way from one point to another over wires, a closed switch and the devices of the list? The cell is never crossed. */
function joined(svg, from, to, devices) {
  const parts = [...svg.matchAll(/<path class="(?:wire|branch|switch)" d="([^"]+)"/g)].flatMap((m) => pieces(m[1])).map((p) => ({ p }));
  (devices || ['lamp', 'fan', 'meter', 'spot']).forEach((c) => discs(svg, c).forEach((o) => parts.push({ o })));
  const touch = (u, v) => {
    if (u.o && v.o) return false;
    if (u.o || v.o) { const o = u.o || v.o, w = (u.o ? v : u).p; return w.some((e) => Math.abs(Math.hypot(e[0] - o.x, e[1] - o.y) - o.r) < 3); }
    return u.p.some((e) => onPiece(e, v.p)) || v.p.some((e) => onPiece(e, u.p));
  };
  const at = (pt) => parts.filter((u) => u.p && onPiece(pt, u.p)), seen = at(from), todo = seen.slice(), goal = at(to);
  assert.ok(seen.length && goal.length, 'both points lie on a wire');
  while (todo.length) { const u = todo.pop(); if (goal.includes(u)) return true; parts.forEach((v) => { if (!seen.includes(v) && touch(u, v)) { seen.push(v); todo.push(v); } }); }
  return false;
}
/** + of a meter on the side the current comes from. */
const signsNear = (svg, c) => labels(svg, 'vi').filter((t) => /^[+−]$/.test(t.txt) && Math.hypot(t.x - c.x, t.y - 8 - c.y) < 66).sort((a, b) => Math.hypot(a.x - c.x, a.y - 8 - c.y) - Math.hypot(b.x - c.x, b.y - 8 - c.y)).slice(0, 2);

test('schema, version, ids', () => {
  assert.deepEqual(Array.from(KL.validate.lesson(KL.lessons[ID])), []);
  assert.equal(lesson.version, 3); assert.equal(S.hook.answer, 0); assert.equal(S.hook.options.length, 3); assert.equal(S.explore.widget, WIDGET);
  assert.deepEqual(Object.keys(Q), ['chk1', 'p1', 'p2', 'p3', 'p4', 'a1', 'a2', 'a3'].map((x) => 'p8me-' + x));
  assert.deepEqual(S.review.cards.map((c) => c.id), [1, 2, 3, 4, 5].map((n) => 'p8me-r' + n));
  assert.deepEqual(S.explore.tasks.map((t) => [t.id, t.auto]), ['t-ammeter-series', 't-voltmeter-parallel', 't-voltage-6', 't-wrong-place'].map((t) => [t, true]));
});

test('pure model: dial, units, places, a filament lamp', () => {
  assert.equal(M.reading(1, 0.1, 0.48), 0.5); assert.equal(M.reading(6, 0.5, 3), 3);
  assert.deepEqual([0, 0.5, 1].map((v) => M.needleAngle(1, v)), [-150, -90, -30]);
  assert.equal(M.toMilli(0.25), 250); assert.equal(M.toMilli(1.5), 1500);
  assert.deepEqual([['ammeter', 'series'], ['ammeter', 'after'], ['ammeter', 'parallel'], ['voltmeter', 'parallel'], ['voltmeter', 'series'], ['voltmeter', 'sameside']].map((x) => M.placeOk(x[0], x[1])), [true, true, false, true, false, false]);
  const V = [1.5, 3, 4.5], I = V.map((v) => M.CURRENT[String(v)]);
  assert.ok(I[0] < I[1] && I[1] < I[2]); assert.ok(I[0] / V[0] > I[1] / V[1] && I[1] / V[1] > I[2] / V[2], 'a hot filament lets through less per volt');
  I.forEach((x) => { near(M.reading(M.SCALE.ammeter.max, M.SCALE.ammeter.step, x), x, 1e-9, 'on a mark'); assert.ok(x < M.SCALE.ammeter.max); });
  V.forEach((x) => { near(M.reading(M.SCALE.voltmeter.max, M.SCALE.voltmeter.step, x), x, 1e-9, 'on a mark'); assert.ok(x < M.SCALE.voltmeter.max); });
  assert.equal(M.shown({ meter: 'ammeter', position: 'parallel', voltage: 3, closed: true }), null); assert.equal(M.shown({ meter: 'ammeter', position: 'parallel', voltage: 3, closed: false }), 0);
  assert.deepEqual(plainObj(M.tasksDone({})), {});
});

test('textbook line, safety, links, why lines, no resistance yet', () => {
  const src = fs.readFileSync(path.join(env.ROOT, 'lessons', ID, 'lesson.js'), 'utf8'), all = JSON.stringify(lesson);
  assert.match(src.split('\n')[0], /KHTN 8 KNTT, Chương V Bài 24–25 \(Cường độ dòng điện và hiệu điện thế\)/);
  const box = (k) => S.why.blocks.find((b) => b.kind === k).text;
  ['40 V', '70 mA', '220 V'].forEach((x) => assert.ok(box('warning').vi.includes(x) && box('warning').en.includes(x), x));
  assert.match(box('warning').vi, /Không đo ổ cắm/); assert.match(box('warning').en, /Never measure/);
  assert.match(box('myth').vi, /không rẽ nhánh.*bằng nhau/); assert.match(box('tip').vi, /giới hạn đo.*độ chia nhỏ nhất/);
  assert.doesNotMatch(all, /(?<![\d,.])6 V/); assert.doesNotMatch(all, /điện trở|resistance|[Oo]hm|Ω|SGK|textbook/);
  assert.match(Q['p8me-p3'].explain.vi, /Không bao giờ nối ampe kế thẳng/); assert.match(Q['p8me-p3'].explain.en, /Never wire an ammeter straight across/);
  Q['p8me-p3'].options.slice(1).forEach((o) => { assert.match(o.feedback.vi, /đoản mạch/); assert.match(o.feedback.en, /short circuit/); });
  assert.match(Q['p8me-a1'].explain.vi, /người lớn/); assert.match(Q['p8me-a3'].model.vi, /tuyệt đối không/);
  ['p8-circuits', 'p8-current-effects'].forEach((l) => assert.ok(S.summary.links.some((x) => x.lesson === l)));
  assert.ok(S.practice.questions.some((q) => q.kind === 'connect' && q.figure));
  assert.deepEqual(chains.map((b) => b.items.length), [2, 4]); assert.equal(new Set(lines.map((i) => i.svg)).size, 6);
  const order = S.why.blocks.map((b) => b.type); assert.ok(order.indexOf('check') > order.indexOf('chain') && order.indexOf('check') < order.lastIndexOf('chain'));
  S.why.blocks.filter((b) => b.type === 'callout').forEach((b) => assert.ok(b.text.vi.length <= 140 && H.wordCount(b.text.en) <= 45, b.text.vi));
  ['vi', 'en'].forEach((l) => { S.summary.keyPoints.forEach((k) => assert.ok(H.wordCount(k.text[l]) <= 14)); assert.ok(H.wordCount(S.hook.reveal[l]) <= 60); assert.ok(H.wordCount(Q['p8me-chk1'].prompt[l]) <= 35); });
  assert.match(S.explore.tasks[3].text.vi, /không thử thật/);
});

test('why and summary figures: closed loops, meters in the right place, + toward the plus pole', () => {
  const am = lines[0].svg, vo = lines[1].svg, no = ['lamp'];
  assert.equal(joined(am, [191, 180], [209, 180]), true); assert.equal(joined(am, [191, 180], [209, 180], no), false, 'the ammeter is part of the loop');
  assert.equal(joined(vo, [191, 190], [209, 190], no), true, 'the lamp loop does not need the voltmeter'); assert.equal(joined(vo, [191, 190], [209, 190], ['meter']), true, 'the voltmeter joins both sides of the lamp');
  [am, vo].forEach((s) => assert.deepEqual(signsNear(s, discs(s, 'meter')[0]).sort((a, b) => a.x - b.x).map((t) => t.txt), ['+', '−']));
  const hold = lines[2].svg, lamp = discs(hold, 'lamp');
  assert.equal(joined(hold, [95, 176], [113, 176], no), true); assert.equal(joined(hold, [287, 176], [305, 176], no), false); assert.equal(joined(hold, [287, 176], [305, 176]), true);
  assert.notEqual(lamp[0].fill, '#e2e8f0'); assert.equal(lamp[1].fill, '#e2e8f0', 'dark lamp');
  assert.match(lines[3].svg, /class="no"/); assert.equal(discs(lines[4].svg, 'post').length, 2);
  const same = S.summary.keyPoints[2].svg; ['vi', 'en'].forEach((l) => assert.deepEqual(H.numbersIn(H.svgWords(same, l)), [0.3, 0.3, 0.3]));
  assert.equal((S.hook.figure.svg.match(/class="battery"/g) || []).length, 1 + 3);
  assert.deepEqual(H.numbersIn(H.svgWords(S.summary.figure.svg, 'vi')), [1, 1000, 1, 1000, 1, 1000]);
});

test('question figures: chk1 points around each lamp; p1 gap between the lamp and the minus pole', () => {
  let svg = Q['p8me-chk1'].figure.svg; const n = discs(svg, 'node'), l = discs(svg, 'lamp');
  assert.ok(n.length === 3 && l.length === 2 && n[0].x < l[0].x && l[0].x < n[1].x && n[1].x < l[1].x && l[1].x < n[2].x);
  assert.equal(joined(svg, [191, 190], [209, 190]), true); assert.equal(joined(svg.replace(/<circle class="lamp"[^>]*>/, ''), [191, 190], [209, 190]), false, 'negative: a lamp taken out');
  svg = Q['p8me-p1'].figure.svg; const gap = discs(svg, 'gap').slice(0, 2), lamp = discs(svg, 'lamp')[0];
  assert.ok(gap.every((g) => g.x === 340) && gap[1].y - gap[0].y > 40 && lamp.x < 340);
  assert.equal(joined(svg, [258, 64], [340, 96]), true); assert.equal(joined(svg, [340, 150], [209, 190]), true); assert.equal(joined(svg, [191, 190], [209, 190]), false, 'open');
  assert.ok(!/nối tiếp|chốt|series|terminal/i.test(H.svgWords(svg, 'vi') + H.svgWords(svg, 'en') + Q['p8me-p1'].figure.alt.vi + Q['p8me-p1'].figure.alt.en));
});

/* ===== Widget ===== */
const OK = [[0, 1, 1, 2, 2, 0], [1, 0, 0, 2, 2, 1]], LISTS = [M.PLACE, M.READ], TASKS = ['t-ammeter-series', 't-voltmeter-parallel', 't-voltage-6', 't-wrong-place'];
const btn = (w, role, v) => w.role(role).all((x) => x.tag === 'button' && x.getAttribute('data-value') === String(v))[0];
const press = (w, role, v) => { const b = btn(w, role, v); assert.ok(b, role + ' ' + v); b.dispatch('click'); };
const play = (w, i, p) => { press(w, 'case', i); press(w, 'pick', p); };
const start = (g, edit) => { const w = H.mount(edit); press(w, 'game', g); return w; };

test('widget: right answers worked out here again', () => {
  const ends = { line: 'series', across: 'lamp ends', oneside: 'one side', cell: 'cell ends', main: 'both', fanway: 'fan only', lampway: 'lamp only', overfan: 'lamp ends' };
  const want = { 'am-lamp': 'series', 'vo-lamp': 'lamp ends', 'am-fan': 'fan only', 'vo-fan': 'lamp ends', 'am-all': 'both', 'vo-fork': 'lamp ends' };
  M.PLACE.forEach((c, i) => { const hit = c.spots.map((s) => ends[s] === want[c.id]); assert.equal(hit.filter(Boolean).length, 1, c.id + ' one right place'); assert.equal(hit.indexOf(true), OK[0][i], c.id); });
  /* move: same loop, same current; 3 V to 4.5 V: more; 4.5 V to 3 V: less; voltmeter in the loop or a shorted lamp: dark; voltmeter beside a wire: as usual */
  const key = { move: 'same', 'in-line': 'off', more: 'up', 'same-side': 'lit', less: 'down', short: 'off' };
  M.READ.forEach((c, i) => { assert.equal(new Set(c.order).size, 3); assert.equal(c.order.indexOf(key[c.id]), OK[1][i], c.id); });
  LISTS.forEach((l, g) => l.forEach((c, i) => assert.equal(M.orderOf(c).indexOf(M.rightOf(c)), OK[g][i])));
  assert.deepEqual(H.numbersIn(M.READ[2].why.vi), [M.CURRENT['3'], M.CURRENT['4.5']]); assert.deepEqual(H.numbersIn(M.READ[0].why.en), [M.CURRENT['4.5']]);
});
test('widget: nothing done and no result before the guess', () => {
  [0, 1].forEach((g) => { const w = start(g); LISTS[g].forEach((c, i) => {
    press(w, 'case', i); assert.ok(!w.says('vi').includes(c.why.vi)); assert.doesNotMatch(w.says('vi'), /Đúng\. |Chưa đúng/);
    if (!g) { assert.equal(discs(w.svg(), 'spot').length, 3); assert.equal(discs(w.svg(), 'meter').length, 0); assert.ok(discs(w.svg(), 'lamp').every((x) => x.fill === '#e2e8f0')); }
    else { assert.doesNotMatch(w.svg(), /old-needle|Đoản/); if (c.group === 'mix') assert.equal(discs(w.svg(), 'lamp')[0].fill, '#e2e8f0'); }
  }); assert.deepEqual(w.calls, []); });
  assert.match(start(1).says('vi'), /giả sử/); assert.match(start(1).says('en'), /assumed/);
});
test('widget: doing what the words say completes each task', () => {
  assert.match(S.explore.intro.vi, /Đúng đủ 4 câu trong một trò/); S.explore.tasks.forEach((t) => assert.match(t.text.vi, /đoán đúng 2 câu/));
  [['Ampe', 0], ['Vôn', 0], ['Số chỉ', 1], ['Nhầm', 1]].forEach(([n, g], k) => { assert.ok(S.explore.tasks[k].text.vi.includes(n + ' 1, 2, 3')); assert.equal(LISTS[g].filter((c) => c.name.vi.startsWith(n)).length, 3); });
  const w = H.mount(); [0, 1, 0, 2].forEach((i) => play(w, i, OK[0][i])); assert.deepEqual(w.calls, [], 'the same question does not count twice');
  play(w, 3, OK[0][3]); assert.deepEqual(w.calls, TASKS.slice(0, 2)); press(w, 'game', 1);
  [0, 1, 2].forEach((i) => play(w, i, OK[1][i])); assert.equal(w.calls.length, 2); play(w, 5, OK[1][5]); assert.deepEqual(w.calls, TASKS);
  press(w, 'game', 0); press(w, 'case', 0); assert.match(w.says('vi'), /Chỗ số 1\. Ampe kế nằm ngay/); assert.equal(btn(w, 'pick', OK[0][0]).getAttribute('aria-pressed'), 'true');
  /* four right but only one of a kind: that task waits */
  assert.deepEqual(plainObj(M.tasksDone({ place: { 'am-lamp': true, 'am-fan': true, 'am-all': true, 'vo-lamp': true } })), { 't-ammeter-series': true });
});
test('widget: a wrong guess is explained, waits for a new right one, never gets stuck', () => {
  [0, 1].forEach((g) => {
    const ok = OK[g], bad = (i) => (ok[i] + 1) % 3, mine = TASKS.slice(2 * g, 2 * g + 2).sort(); let w = start(g);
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
  });
  ['up', 'same', 'down', 'off', 'lit', 'more'].forEach((k) => { const w = start(1); for (let n = 0; n < 3; n++) M.READ.forEach((c, i) => { if (c.order.includes(k)) play(w, i, c.order.indexOf(k)); }); assert.deepEqual(w.calls, [], 'always ' + k); });
});
test('widget: no simple rhythm of places (fixed step, alternating, to and fro) reaches the target', () => {
  const most = (a, n) => { const P = [], fro = [...Array(n).keys(), ...Array.from({ length: n - 2 }, (_, i) => n - 2 - i)];
    for (let s = 0; s < n; s++) for (let d = 0; d < n; d++) { P.push(a.map((_, i) => (s + d * i) % n)); P.push(a.map((_, i) => (i % 2 ? d : s))); }
    fro.forEach((_, s) => P.push(a.map((_, i) => fro[(s + i) % fro.length])));
    return Math.max(...P.map((p) => p.filter((v, i) => v === a[i]).length)); };
  OK.forEach((a) => assert.ok(most(a, 3) < M.NEED)); assert.notDeepEqual(OK[0], OK[1]); assert.ok(most([1, 0, 2, 1, 0, 2], 3) >= 4, 'negative');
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
const needle = (svg) => { const m = svg.match(/<line class="needle"([^>]*)\/>/); return m && Math.atan2(H.num(m[1], 'y2') - H.num(m[1], 'y1'), H.num(m[1], 'x2') - H.num(m[1], 'x1')) * 180 / Math.PI; };
test('widget pictures: circuit, polarity, needle and lamp agree with the answer', () => {
  states().forEach((s) => {
    const c = LISTS[s.g][s.i], seen = s.k !== null, svg = s.svg, name = c.id + ' ' + s.k;
    if (!s.g) {
      if (!seen) return;
      const m = discs(svg, 'meter'), cell = [[191, 250], [209, 250]]; assert.equal(m.length, 1); assert.equal(discs(svg, 'spot').length, 0);
      if (c.meter === 'ammeter') assert.ok(joined(svg, ...cell), name);
      if (c.id === 'am-lamp' || c.id === 'am-all') assert.ok((c.plan === 'fork' ? [['lamp'], ['fan']] : [['lamp']]).every((d) => joined(svg, ...cell, d.concat('meter')) && !joined(svg, ...cell, d)), 'the meter is part of the loop');
      if (c.meter === 'voltmeter') { const y = c.plan === 'fork' ? 146 : 110; assert.ok(joined(svg, [182, y], [218, y], ['meter']), name + ' joins both ends'); }
      /* + first on the way of the current: left to right at the top, downwards on the right */
      const sg = signsNear(svg, m[0]), plus = sg.find((t) => t.txt === '+'), minus = sg.find((t) => t.txt === '−'); assert.ok(plus && minus, name);
      assert.ok(minus.x - plus.x > 20 || (minus.x === plus.x && minus.y > plus.y), name + ' polarity'); return;
    }
    const st = seen ? c.to : c.from, v = M.shown(st), max = M.SCALE[st.meter].max;
    assert.equal(joined(svg, [221, 176], [239, 176]), st.closed, name + ' switch');
    if (st.closed) assert.equal(joined(svg, [221, 176], [239, 176], ['lamp', 'spot']), !['series', 'after'].includes(st.position), name + ' meter in the loop or beside it');
    assert.equal(discs(svg, 'lamp')[0].fill !== '#e2e8f0', !!M.lampLit(st), name + ' lamp');
    if (v === null) { assert.equal(needle(svg), null); assert.match(s.vi, /Không bao giờ thử thật/); assert.match(s.en, /Never try this for real/); }
    else near(needle(svg), -150 + 120 * v / max, 0.6, name + ' needle');
    assert.equal(/old-needle/.test(svg), seen && ['more', 'less'].includes(c.id));
  });
});
test('rule 91: every drawn figure and widget picture', () => {
  H.rule91Negatives(); H.allSvgs(S).forEach((f) => H.checkRule91Svg(f[1], f[0]));
  states().forEach((s) => H.checkRule91Svg(s.svg, 'widget ' + LISTS[s.g][s.i].id + ' ' + s.k));
});

/* ===== Questions ===== */
test('right places, balance, values recomputed, nothing seen before its question', () => {
  H.checkQuestions(lesson, { 'p8me-chk1': 0, 'p8me-p1': 0, 'p8me-p2': 0, 'p8me-p3': 0, 'p8me-p4': 0, 'p8me-a1': 0, 'p8me-a2': 0 });
  H.checkBalance(lesson);
  ['vi', 'en'].forEach((l) => {
    const n = H.numbersIn(Q['p8me-p2'].prompt[l]); assert.deepEqual(n, [0.25]);
    assert.deepEqual(Q['p8me-p2'].options.map((o) => H.numbersIn(o.text[l])[0]), [M.toMilli(n[0]), n[0] * 100, n[0] * 10000]);
    assert.deepEqual(H.numbersIn(Q['p8me-p4'].prompt[l]).filter((x) => x === 0.4), [0.4]); assert.deepEqual(H.numbersIn(Q['p8me-p4'].options[0].text[l]), [0.4]);
    /* a2: the range is above the current and the marks are finer than it; only the first option has both */
    const need = M.toMilli(H.numbersIn(Q['p8me-a2'].prompt[l])[1]); assert.equal(need, 300);
    assert.deepEqual(Q['p8me-a2'].options.map((o) => { const v = H.numbersIn(o.text[l]), k = / mA/.test(o.text[l]) ? 1 : 1000; return [v[0] * k > need, v[1] * k * 10 <= need]; }), [[true, true], [false, true], [true, false]]);
  });
  H.checkSeenBefore(lesson, states(), 'p8me-a2', (old, id) => id === 'p8me-chk1' || (id === 'p8me-a1' && old.startsWith('widget')));   // chk1: 1 and 2 name the lamps; a1: 5 is the end of the dial, 2 a button name
});
test('what later questions ask stays out of the learning part', () => {
  const words = (o) => JSON.stringify(o, (k, v) => (k === 'svg' ? H.svgWords(v, 'vi') + H.svgWords(v, 'en') : v));
  const part = words([S.hook, S.explore, S.why.blocks.filter((b) => !b.question), S.summary]) + words(states().map((s) => [s.vi, s.en, s.alt]));
  const hit = part.match(/250|0[.,]4(?!\d)|0[.,]25|củ sạc|charger|tối đa|at most|kiểm tra pin|check a battery|hai đèn|two lamps/i); assert.equal(hit && hit[0], null);
});
test('feedback: a wrong option never states the right one; a right one does not start with "Đúng"', () => {
  Object.keys(Q).forEach((id) => (Q[id].options || []).forEach((o) => ['vi', 'en'].forEach((l) => {
    if (o.correct) assert.doesNotMatch(o.feedback[l], /^(Đúng|Chính xác|Chuẩn|Right|Correct)/);
    else assert.ok(!H.plain(o.feedback[l]).includes(H.plain(H.right(Q[id], l))), id);
  })));
  assert.doesNotMatch(JSON.stringify(Q['p8me-a1'].options.slice(1).map((o) => o.feedback)), /tối đa|maximum/);
  assert.doesNotMatch(JSON.stringify(Q['p8me-p3'].options.slice(1).map((o) => o.feedback)), /[Vv]ôn kế|[Vv]oltmeter/);
});
