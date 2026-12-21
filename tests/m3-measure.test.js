/* [new-n3] Pure model of the m3-measure kitchen-lab widget + lesson facts. The lesson is not in lessons/manifest.js yet
 * (see docs/requests/new-n3.md), so this test adds its manifest row itself before loading the files. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const ROW = { id: 'm3-measure', grade: 3, subject: 'math', owner: 'new-n3',
  title: { vi: 'Đo lường: mi-li-mét, gam, mi-li-lít, độ C', en: 'Measuring: millimetres, grams, millilitres, °C' },
  ref: { vi: 'Toán 3 · Đo lường: mm, g, ml, °C', en: 'Math 3 · Measuring: mm, g, ml, °C' }, prerequisites: [], related: ['m3-mul-div', 'm3-perimeter-area'] };

const env = load({ lessons: ['m3-mul-div', 'm3-perimeter-area'] });
const { KL } = env;
if (!KL.nodes['m3-measure']) KL.defineManifest({ version: KL.manifest.version, lessons: KL.manifest.lessons.concat([ROW]) });
env.run('lessons/m3-measure/widgets.js'); env.run('lessons/m3-measure/lesson.js');
const m = KL.widgets['m3-measure/kitchen-lab'].model;
const lesson = KL.lessons['m3-measure'];

test('the lesson validates', () => {
  assert.deepEqual(Array.from(KL.validate.lesson(lesson)), []);
  assert.deepEqual(env.warnings, []);
});

test('unit conversions: 1 cm = 10 mm, 1 kg = 1000 g, 1 l = 1000 ml', () => {
  assert.equal(m.units.cmToMm(1), 10); assert.equal(m.units.cmToMm(3), 30); assert.equal(m.units.kgToG(1), 1000); assert.equal(m.units.kgToG(5), 5000); assert.equal(m.units.lToMl(1), 1000);
  assert.deepEqual({ ...m.units.mmToCm(42) }, { cm: 4, mm: 2 });
  assert.deepEqual({ ...m.units.mmToCm(45) }, { cm: 4, mm: 5 });
  assert.deepEqual({ ...m.units.mmToCm(7) }, { cm: 0, mm: 7 });
});

test('ruler: eraser 42 mm, reading from 0 or from 1 cm', () => {
  const len = m.ruler.objects.eraser.mm;
  assert.equal(len, 42);
  assert.equal(m.ruler.endMark(0, len), 42);
  assert.equal(m.ruler.endMark(10, len), 52);
  assert.equal(m.ruler.lengthFrom(10, 52), 42);
  assert.deepEqual({ ...m.ruler.check(len, 0, 42) }, { ok: true, kind: 'ok' });
  assert.deepEqual({ ...m.ruler.check(len, 10, 42) }, { ok: true, kind: 'ok' });
  assert.equal(m.ruler.check(len, 10, 52).kind, 'endmark', 'reading the right end when starting at 1 cm is the classic slip');
  assert.equal(m.ruler.check(len, 0, 52).kind, 'off');
  assert.equal(m.ruler.check(len, 0, 4).kind, 'off');
});

test('every object fits on the ruler even when it starts at 1 cm, and the magnifier window holds the right end', () => {
  Object.keys(m.ruler.objects).forEach((k) => [0, 10].forEach((s) => {
    const len = m.ruler.objects[k].mm, end = m.ruler.endMark(s, len), w = m.ruler.window(end, m.ruler.LENGTH_MM);
    assert.ok(end <= m.ruler.LENGTH_MM, k);
    assert.ok(w.from >= 0 && w.to <= m.ruler.LENGTH_MM && w.to - w.from === 20);
    assert.ok(end >= w.from && end <= w.to, k + ' end inside the window');
  }));
});

test('a cm-only ruler cannot tell the two hook erasers apart (41 mm and 48 mm)', () => {
  assert.equal(m.ruler.cmOnly(41), 4); assert.equal(m.ruler.cmOnly(48), 4);
  assert.notEqual(41, 48);
  assert.equal(m.ruler.cmOnly(m.ruler.objects.rice.mm), 0, 'a rice grain is "less than 1 cm"');
});

test('balance: 700 g is found with 500 + 200 and balances', () => {
  assert.equal(m.balance.items.sugar.g, 700);
  assert.ok(m.balance.balanced(700, [500, 200]));
  assert.ok(m.balance.balanced(700, [200, 200, 200, 100]));
  assert.ok(!m.balance.balanced(700, [500, 100]));
  assert.equal(m.balance.fewest(700), 2);
  assert.equal(m.balance.fewest(1000), 2);
  assert.equal(m.balance.fewest(800), 3);
  Object.keys(m.balance.items).forEach((k) => assert.notEqual(m.balance.fewest(m.balance.items[k].g), null, k + ' can be balanced'));
  assert.equal(m.balance.kgText(1000), '1 kg'); assert.equal(m.balance.kgText(700), null);
});

test('balance: the heavier side sinks; equal masses are level; tilt is capped', () => {
  assert.ok(m.balance.tilt(700, 0) > 0, 'item heavier: left sinks');
  assert.ok(m.balance.tilt(700, 900) < 0, 'weights heavier: right sinks');
  assert.equal(m.balance.tilt(700, 700), 0);
  assert.equal(m.balance.tilt(1000, 0), m.balance.MAX_TILT);
  assert.equal(m.balance.tilt(0, 1000), -m.balance.MAX_TILT);
});

test('balance myth: size does not decide mass (small iron block outweighs the big pillow)', () => {
  assert.ok(m.balance.items.iron.g > m.balance.items.pillow.g);
});

test('jug: 250 ml is reachable in 10 ml steps, levels stay 0..500 ml', () => {
  let lv = 0; for (let i = 0; i < 25; i++) lv = m.jug.pour(lv, 10);
  assert.equal(lv, 250);
  assert.equal(m.jug.pour(450, 100), 500); assert.equal(m.jug.pour(30, -100), 0);
  assert.equal(m.jug.clamp(247), 250);
  assert.equal(m.jug.between(250), null); assert.deepEqual(Array.from(m.jug.between(230)), [200, 250]);
  assert.equal(m.units.lToMl(1) / 250, 4, 'four 250 ml cups fill a 1 litre bottle');
});

test('thermometer: options contain the true reading, are distinct, and every scenario is a safe temperature', () => {
  m.thermo.scenarios.forEach((s) => {
    const o = m.thermo.options(s.t);
    assert.equal(o.length, 3); assert.equal(new Set(o).size, 3); assert.ok(o.includes(s.t), s.id);
    assert.ok(s.t >= m.thermo.MIN && s.t <= m.thermo.MAX);
    assert.ok(s.t < 45, 'the child never reads a hot-water scenario: ' + s.id);
  });
  assert.ok(m.thermo.scenarios.some((s) => s.t === 37));
  assert.ok(m.thermo.scenarios.some((s) => s.t === 0));
});

test('lesson: math facts in the content', () => {
  const ids = {}; lesson.steps.practice.questions.concat(lesson.steps.apply.questions).forEach((q) => { ids[q.id] = q; });
  assert.equal(ids['p-cm-mm'].answer, 3 * 10);
  assert.equal(ids['a-bag'].answer, 2 * 1000 - 500);
  assert.deepEqual(Array.from(ids['p-order'].items.map((i) => i.text.vi)), ['800 g', '1 kg', '1 100 g', '2 kg']);
  const grams = [800, 1000, 1100, 2000]; assert.deepEqual(grams.slice().sort((a, b) => a - b), grams);
  const bal = ids['a-balance']; assert.equal(bal.options.find((o) => o.correct).text.vi, (500 + 200 + 100) + ' g');
  const c = lesson.steps.why.blocks.filter((b) => b.type === 'check').map((b) => b.question);
  assert.equal(c.find((x) => x.id === 'c-mm').options.find((o) => o.correct).text.vi, (4 * 10 + 5) + ' mm');
  assert.equal(c.find((x) => x.id === 'c-kg').options.find((o) => o.correct).text.vi, '5 000 g');
  assert.equal(c.find((x) => x.id === 'c-ml').options.find((o) => o.correct).text.vi, (1000 / 250) + ' ly');
});

test('lesson: has myth callouts about size/weight and reading from 1, and a safe at-home mission', () => {
  const myths = lesson.steps.why.blocks.filter((b) => b.type === 'callout' && b.kind === 'myth').map((b) => b.text.vi);
  assert.ok(myths.some((t) => /to hơn thì nặng hơn/.test(t)));
  assert.ok(myths.some((t) => /đầu kia|vạch 1/.test(t)));
  assert.ok(/nước nóng/.test(lesson.steps.apply.mission.vi));
});

/* Ideas added 10/12/2026 (Illustrative Mathematics K–5 Grade 3 Unit 6, idea only; see docs/spec-lop3/m3-measure.md). */
test('nguồn mở đợt 3: benchmark tiles keep the lesson values, the unit what-if and the milk estimate', () => {
  const L = KL.lessons['m3-measure'], st = L.steps;
  assert.equal(L.version, 9);
  const bench = st.why.blocks[st.why.blocks.length - 1];
  assert.equal(bench.type, 'figure');
  assert.equal((bench.svg.match(/class="bench"/g) || []).length, 4);
  ['vài mm', '≈ 100 g', 'vài ml', '37 °C'].forEach((v) => assert.ok(bench.svg.includes('>' + v + '<'), v));
  assert.ok(!/≈ 2 mm|≈ 5 ml/.test(bench.svg), 'no invented values');
  const p = st.practice.questions.map((x) => x.id), a = st.apply.questions.map((x) => x.id);
  assert.equal(p[p.indexOf('m3-meas-whatif-unit') - 1], 'p-whatif');
  assert.equal(a[a.indexOf('m3-meas-apply-estimate-milk') - 1], 'a-sort');
  const w = st.practice.questions.find((x) => x.id === 'm3-meas-whatif-unit');
  assert.equal(w.kind, 'what-if');
  assert.equal(w.options.find((o) => o.correct).text.vi, 'lít');
  // the same two jobs and units as a-sort
  const sort = st.apply.questions.find((x) => x.id === 'a-sort');
  assert.equal(sort.items.find((i) => i.text.vi === 'Một thìa thuốc ho').bucket, 'ml');
  assert.equal(sort.items.find((i) => i.text.vi === 'Can dầu ăn lớn').bucket, 'l');
  const milk = st.apply.questions.find((x) => x.id === 'm3-meas-apply-estimate-milk');
  assert.equal(milk.options.find((o) => o.correct).text.vi, '200 ml');
  assert.ok(2 < 200 && 200 < 500 && 500 < 1000 && 1000 < 20 * 1000);
  assert.match(milk.explain.vi, /\(minh hoạ\)/);
  assert.ok(!/>200 ml</.test(milk.figure.svg), 'the picture does not show the answer');
});

test('luật 91: chữ trong các ô SVG không tràn chiều rộng khung', () => {
  const svgs = [];
  (function walk(o, p) {
    if (typeof o === 'string' && o.indexOf('<svg') === 0) svgs.push({ p, svg: o });
    else if (o && typeof o === 'object') Object.keys(o).forEach((k) => walk(o[k], p + '.' + k));
  })(lesson, 'lesson');
  const num = (t, k) => { const m2 = new RegExp(k + '="([\\d.]+)"').exec(t); return m2 ? parseFloat(m2[1]) : null; };
  svgs.forEach(({ p, svg }) => {
    const rs = (svg.match(/<rect\b[^>]*>/g) || []).map((t) => ({
      x: num(t, 'x') || 0, y: num(t, 'y') || 0, w: num(t, 'width') || 0, h: num(t, 'height') || 0
    })).filter((r) => r.w > 0 && r.h > 0 && r.w < 390);
    const re = /<text\b([^>]*)>([^<]*)<\/text>/g;
    let m2;
    while ((m2 = re.exec(svg)) !== null) {
      const attrs = m2[1], content = m2[2].trim();
      if (!content) continue;
      const x = num(attrs, 'x'), y = num(attrs, 'y'), fs = num(attrs, 'font-size') || 18;
      if (x === null || y === null) continue;
      const box = rs.filter((r) => x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h + 8)
        .sort((a, b) => a.w * a.h - b.w * b.h)[0];
      if (!box) continue;
      const est = content.length * 0.55 * fs;
      assert.ok(est < box.w - 16, `${p}: "${content}" (${est.toFixed(1)}px) >= ${box.w - 16}px`);
    }
  });
});
