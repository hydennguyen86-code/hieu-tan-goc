'use strict';
/* m7-geo-real (Hình học trong thực tiễn): widget model, recomputed answers, the 3 exam questions, figure fonts. */
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const id = 'm7-geo-real';
const { KL } = load({ lessons: [id] });
const model = KL.widgets[id + '/field-lab'].model;
const L = KL.lessons[id];
const { hook, why, practice, apply } = L.steps;
const all = [...why.blocks.filter((b) => b.type === 'check').map((b) => b.question), ...practice.questions, ...apply.questions];
const byId = Object.fromEntries(all.map((q) => [q.id, q]));
const right = (qid) => byId[qid].options.find((o) => o.correct).text.vi;
const closes = (a, b, c) => a + b > c && a + c > b && b + c > a;

test('widget: the river triangles match only when DC = BC, and then DE = AB = 35 m', () => {
  for (let dc = 10; dc <= 30; dc++) assert.equal(!!model.congruent(dc), dc === model.BC, 'dc ' + dc);
  assert.equal(model.de(model.BC), model.AB);
  assert.equal(model.AB, 35);
});

test('widget: AM is shortest at the foot H and grows on both sides', () => {
  assert.equal(model.am(0), model.AH);
  for (let m = 1; m <= 12; m++) { assert.ok(model.am(m) > model.AH); assert.equal(model.am(m), model.am(-m)); assert.ok(model.am(m) > model.am(m - 1)); }
});

test('widget: the third bar closes the frame exactly between 20 cm and 100 cm', () => {
  assert.deepEqual(Array.from(model.range()), [model.BAR2 - model.BAR1, model.BAR1 + model.BAR2]);
  for (let c = 10; c <= 120; c += 10) assert.equal(!!model.closes(model.BAR1, model.BAR2, c), closes(40, 60, c), 'c ' + c);
});

test('answers recomputed', () => {
  assert.equal(hook.options[hook.answer].text.vi, '35 m');           // ΔABC = ΔEDC → AB = DE
  assert.equal(right('c-roof'), (180 - 100) / 2 + '°');
  assert.ok(30 + 40 < 75 && right('c-bars').includes('30 + 40 = 70'));
  assert.equal(right('p-apex'), 180 - 2 * 35 + '°');
  assert.equal(right('p-connect'), '50°');
  assert.equal(right('a-awning'), (180 - 120) / 2 + '°');
  assert.equal(right('a-pond'), '42 m');
  assert.ok(closes(40, 60, 50) && right('p-third-bar') === '50 cm');
  assert.ok(Math.sqrt(144 + 81) > 12 && Math.sqrt(144 + 81) === 15 && right('p-closer').includes('12 m') && right('p-closer').includes('15 m'));
});

test('every lesson figure uses a 400-wide frame and Vietnamese fonts of at least 18 (English lines are the helper\'s smaller second line)', () => {
  const figs = [hook.figure, L.steps.summary.figure, ...all.map((q) => q.figure), ...why.blocks.flatMap((b) => (b.items || []).map((i) => i.figure || i)).filter((x) => x && x.svg), ...L.steps.summary.keyPoints]
    .filter((f) => f && f.svg);
  assert.ok(figs.length >= 10);
  for (const f of figs) {
    assert.match(f.svg, /viewBox="0 0 400 \d+"/);
    for (const m of f.svg.matchAll(/<text(?![^>]*class="en")[^>]*font-size="(\d+(?:\.\d+)?)"/g)) assert.ok(+m[1] >= 18, 'font ' + m[1]);
  }
});

test('exam questions: one per exam, tagged to this lesson, answers recomputed', () => {
  const ex = load({ exams: ['toan7-t3', 'toan7-t4', 'toan7-hk2'] }).KL;
  const find = (eid, qid) => ex.mockExams.items(ex.mockExams.get(eid)).find((it) => it.question.id === qid);
  const perp = find('toan7-t3', 'm7-gr-perp'), kite = find('toan7-t4', 'm7-gr-kite'), canal = find('toan7-hk2', 'm7-gr-canal');
  for (const it of [perp, kite, canal]) { assert.ok(it); assert.equal(it.question.review, id); }
  const ans = (it) => it.question.options.find((o) => o.correct).text.vi;
  assert.equal(ans(perp), 'AH < AB');
  const sets = kite.question.options.map((o) => o.text.vi.match(/\d+/g).map(Number));
  assert.deepEqual(sets.map((s) => closes(...s)), kite.question.options.map((o) => !!o.correct));
  assert.equal(ans(canal), '24 m');
  // canal figure: A, C, D collinear, BC = CE (to scale, 1 m = 4 units), DE = AB = 24 m
  const svg = canal.question.figure.svg, P = (x, y) => [x, y];
  const [A, B, C, E, D] = [P(110, 30), P(110, 126), P(170, 126), P(230, 126), P(230, 222)];
  assert.ok(svg.includes(A.join(',')) && svg.includes(D.join(',')));
  assert.equal((C[0] - A[0]) * (D[1] - A[1]) - (C[1] - A[1]) * (D[0] - A[0]), 0);
  assert.equal(C[0] - B[0], 15 * 4); assert.equal(E[0] - C[0], 15 * 4); assert.equal(D[1] - E[1], 24 * 4); assert.equal(B[1] - A[1], 24 * 4);
});

/* Đợt nguồn mở 3 (Illustrative Mathematics 6–8, v3, lớp 7 đơn vị 7, CC BY 4.0, chỉ lấy ý): câu m7-gr-apply-angle45 (bước 6).
 * Hình 5 px/m: B, C trên bờ, AB vuông góc bờ, ∠ACB = 45° nên AB = BC; hình không đánh dấu AB = BC. */
test('nguồn mở đợt 3: sandbar distance with a 45° sight line, AB = BC = 24 m', () => {
  assert.ok(L.version >= 2);
  const q = byId['m7-gr-apply-angle45'];
  assert.ok(q && q.kind === 'real-world');
  assert.equal(apply.questions.indexOf(q), apply.questions.findIndex((x) => x.id === 'a-pond') + 1);
  assert.equal(q.options.filter((o) => o.correct).length, 1);
  const angleA = 180 - 90 - 45;
  assert.equal(angleA, 45, 'isosceles at B');
  assert.equal(parseInt(right('m7-gr-apply-angle45'), 10), 24);
  const svg = q.figure.svg;
  const seg = (cls) => svg.match(new RegExp('class="' + cls + '" x1="([\\d.]+)" y1="([\\d.]+)" x2="([\\d.]+)" y2="([\\d.]+)"')).slice(1).map(Number);
  const [ax, ay, bx, by] = seg('ab'), [b2x, b2y, cx, cy] = seg('bc');
  assert.equal(ax, bx, 'AB is perpendicular to the horizontal bank');
  assert.deepEqual([b2x, b2y], [bx, by]);
  assert.equal(b2y, cy);
  assert.equal((cx - b2x) / 5, 24, 'BC drawn 24 m at 5 px/m');
  assert.equal(Math.round(Math.atan2(by - ay, cx - ax) * 180 / Math.PI), 45, '∠ACB drawn 45°');
  assert.match(svg, />24 m</);
  assert.match(svg, />45°</);
  assert.match(svg, />AB = \?</);
  assert.doesNotMatch(svg, /stroke="#dc2626"/, 'no equal-length ticks give the answer away');
  [...svg.matchAll(/<text([^>]*)>/g)].forEach((t) => {
    if (/class="en"/.test(t[1])) return;
    assert.ok(+t[1].match(/font-size="([\d.]+)"/)[1] >= 18, t[0]);
  });
  assert.ok(apply.questions.filter((x) => x.type !== 'open').length <= 5);
});

test('luật 91: chữ trong các ô SVG không tràn chiều rộng khung', () => {
  const num = (t, k) => { const m2 = new RegExp(k + '="([\\d.]+)"').exec(t); return m2 ? parseFloat(m2[1]) : null; };
  const svgs = [];
  (function walk(o, p) {
    if (typeof o === 'string') { if (o.indexOf('<svg') === 0) svgs.push({ p, svg: o }); }
    else if (o && typeof o === 'object') for (const k in o) walk(o[k], p + '.' + k);
  })(L, 'L');
  svgs.forEach(({ p, svg }) => {
    const rs = (svg.match(/<rect\b[^>]*>/g) || []).map((t) => ({
      x: num(t, 'x') || 0, y: num(t, 'y') || 0, w: num(t, 'width') || 0, h: num(t, 'height') || 0
    })).filter((r) => r.w > 0 && r.h > 0 && r.w < 390);
    const re = /<text\b([^>]*)>([^<]*)<\/text>/g;
    let m2;
    while ((m2 = re.exec(svg)) !== null) {
      const attrs = m2[1], content = m2[2].replace(/&lt;/g, '<').replace(/&gt;/g, '>').trim();
      if (!content) continue;
      const x = num(attrs, 'x'), y = num(attrs, 'y'), fs = num(attrs, 'font-size') || 18;
      if (x === null || y === null) continue;
      const box = rs.filter((r) => x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h + 8)
        .sort((a, b) => a.w * a.h - b.w * b.h)[0];
      if (!box) continue;
      const est = content.length * 0.55 * fs * (/class="en"/.test(attrs) ? 0.8 : 1);
      assert.ok(est < box.w - 16, `${p}: "${content}" (${est.toFixed(1)}px) >= ${box.w - 16}px`);
    }
  });
});
