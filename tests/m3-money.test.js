/* [new-n1] Pure model of the m3-money shop widget + facts used in the lesson text. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const { KL, run } = load();
// the lesson is not in lessons/manifest.js yet (see docs/requests/new-n1.md): add the proposed row for this test only
if (!KL.nodes['m3-money']) {
  KL.manifest.lessons.push({ id: 'm3-money', grade: 3, subject: 'math', owner: 'new-n1',
    title: { vi: 'Tiền Việt Nam', en: 'Vietnamese money' }, ref: { vi: 'Toán 3 · Tiền Việt Nam', en: 'Math 3 · Vietnamese money' },
    prerequisites: ['m3-mul-div'], related: [] });
  KL.defineManifest(KL.manifest);
}
run('lessons/m3-money/widgets.js');
run('lessons/m3-money/lesson.js');
const m = KL.widgets['m3-money/shop'].model;
const lesson = KL.lessons['m3-money'];

// exhaustive minimum number of notes, independent of the greedy rule
function minNotes(amount) {
  const best = [0];
  for (let a = 1; a <= amount / 1000; a++) {
    best[a] = Infinity;
    m.DENOMS.forEach((d) => { const k = d / 1000; if (a >= k) best[a] = Math.min(best[a], best[a - k] + 1); });
  }
  return best[amount / 1000];
}

test('the lesson registers and passes the schema validator', () => {
  assert.ok(lesson, 'lesson registered');
  assert.deepEqual(Array.from(KL.validate.lesson(lesson)), []);
});

test('seven denominations, increasing', () => {
  assert.deepEqual(Array.from(m.DENOMS), [1000, 2000, 5000, 10000, 20000, 50000, 100000]);
});

test('fewest: greedy equals the exhaustive minimum for every multiple of 1 000 up to 200 000', () => {
  for (let a = 1000; a <= 200000; a += 1000) {
    const f = m.fewest(a);
    assert.equal(m.total(f), a, 'sums to ' + a);
    assert.equal(f.length, minNotes(a), 'minimal for ' + a);
  }
});

test('the numbers quoted in the lesson', () => {
  assert.deepEqual(Array.from(m.fewest(35000)), [20000, 10000, 5000]);
  assert.equal(m.fewest(65000).length, 3);                       // practice question p-fewest
  // no two notes make 35 000 or 65 000
  const pairs = []; m.DENOMS.forEach((a) => m.DENOMS.forEach((b) => pairs.push(a + b)));
  assert.ok(!pairs.includes(35000) && !pairs.includes(65000));
  assert.deepEqual(Array.from(m.fewest(23000)), [20000, 2000, 1000]);   // change for a-change
  assert.deepEqual(Array.from(m.fewest(16000)), [10000, 5000, 1000]);   // change given back in figChange
  assert.equal(m.status(50000, 27000).change, 23000);
  assert.equal(m.status(10000, 8000).change, 2000);
  assert.equal(m.status(30000, 15000 + 8000).change, 7000);
  assert.equal(m.status(50000, 15000).change, 35000);
  assert.equal(m.status(20000, 15000).change, 5000);
  assert.equal(27000 + 23000, 50000);
  // hook and myth
  assert.ok(5 * 1000 < 50000 && 50000 === 10 * 5000);
  assert.equal(13 * 2000, 26000);
  assert.equal(4 * 2000, 8000); assert.equal(3 * 2000, 6000);
  assert.deepEqual([5000, 4 * 2000, 3 * 5000, 20000], [5000, 8000, 15000, 20000]);
});

test('"enough?" question: totals of every set in p-enough', () => {
  assert.equal(20000 + 5000 + 2000, 27000);
  assert.equal(5 * 5000, 25000); assert.equal(3 * 10000, 30000); assert.equal(2 * 10000 + 5000, 25000);
});

test('status: short, exact, change; change + price = given', () => {
  assert.deepEqual({ ...m.status(20000, 35000) }, { kind: 'short', missing: 15000, change: 0 });
  assert.equal(m.status(35000, 35000).kind, 'exact');
  for (let price = 1000; price <= 100000; price += 1000) for (let given = 1000; given <= 150000; given += 7000) {
    const s = m.status(given, price);
    if (s.kind === 'change') assert.equal(price + s.change, given);
    if (s.kind === 'short') assert.equal(given + s.missing, price);
  }
});

test('shop items: the combo is bread + notebook; prices are multiples of 1 000', () => {
  const p = {}; m.ITEMS.forEach((i) => { p[i.id] = i.price; assert.equal(i.price % 1000, 0); });
  assert.equal(p.combo, p.bread + p.notebook);
  assert.equal(p.pencils, 35000);
  assert.ok(15000 + 8000 === 23000 && 30000 - 23000 === 7000);   // canteen question
});

test('two notes sets are the same only when they hold the same notes (order does not matter)', () => {
  assert.equal(m.signature([5000, 10000, 20000]), m.signature([20000, 5000, 10000]));
  assert.notEqual(m.signature([10000, 10000, 10000, 5000]), m.signature([20000, 10000, 5000]));
  assert.equal(m.total([10000, 10000, 10000, 5000]), m.total([20000, 10000, 5000]));
});

test('exchange: n small notes = one big note, only when it divides evenly', () => {
  assert.equal(m.exchange(10000, 1000), 10);
  assert.equal(m.exchange(50000, 10000), 5);
  assert.equal(m.exchange(100000, 5000), 20);
  assert.equal(m.exchange(5000, 2000), null);
  assert.equal(m.exchange(5000, 5000), null);
  assert.equal(m.exchange(1000, 5000), null);
  m.DENOMS.forEach((big) => m.DENOMS.forEach((small) => { const n = m.exchange(big, small); if (n !== null) assert.equal(n * small, big); }));
});

test('number formatting: space in Vietnamese, comma in English', () => {
  assert.equal(m.fmtVi(100000), '100 000'); assert.equal(m.fmtEn(100000), '100,000');
  assert.equal(m.fmtVi(8000), '8 000'); assert.equal(m.fmtEn(8000), '8,000');
});

test('answer-length bias of this lesson stays within the app limit (40%)', () => {
  const qs = [];
  lesson.steps.why.blocks.forEach((b) => { if (b.type === 'check') qs.push(b.question); });
  qs.concat(lesson.steps.practice.questions, lesson.steps.apply.questions).forEach((q) => qs.push(q));
  let n = 0, longest = 0;
  new Set(qs).forEach((q) => {
    if (q.type !== 'mcq' || q.options.length < 3) return;
    n++;
    const len = q.options.map((o) => o.text.vi.length), c = q.options.findIndex((o) => o.correct), max = Math.max(...len);
    if (len[c] === max && len.filter((l) => l === max).length === 1) longest++;
  });
  assert.ok(n >= 3);
  assert.ok(longest / n <= 0.4, longest + '/' + n);
});

test('lesson has a numeric question, an order question and a classify question, a myth callout and a mission', () => {
  const all = lesson.steps.practice.questions.concat(lesson.steps.apply.questions);
  ['numeric', 'order', 'classify', 'mcq'].forEach((t) => assert.ok(all.some((q) => q.type === t), t));
  assert.ok(lesson.steps.why.blocks.some((b) => b.type === 'callout' && b.kind === 'myth'));
  assert.ok(lesson.steps.apply.mission);
  assert.ok(all.some((q) => q.kind === 'connect'));
});

/* Ideas added 10/12/2026 (Illustrative Mathematics K–5 Grade 2 Unit 6, idea only; see docs/spec-lop3/m3-money.md). */
test('nguồn mở đợt 3: answers recomputed, notes drawn match the words, placed after the right questions', () => {
  assert.equal(lesson.version, 9);
  const st = lesson.steps, all = st.practice.questions.concat(st.apply.questions), Q = (id) => all.find((x) => x.id === id);
  const right = (id) => Q(id).options.find((o) => o.correct).text.vi;
  const p = st.practice.questions.map((x) => x.id), a = st.apply.questions.map((x) => x.id);
  assert.equal(p[p.indexOf('m3-mon-err-change') - 1], 'p-error');
  assert.equal(p[p.indexOf('m3-mon-whatif-swap-note') - 1], 'p-whatif');
  assert.deepEqual([...a.slice(a.indexOf('a-compare'), a.indexOf('a-compare') + 3)], ['a-compare', 'm3-mon-apply-group-notes', 'm3-mon-apply-buy-two-change']);
  const vi = (n) => m.fmtVi(n) + ' đồng';
  assert.equal(right('m3-mon-whatif-swap-note'), vi(3 * 2000 + 5000));
  assert.equal(right('m3-mon-err-change'), 'Trừ quên nhớ, đúng là ' + vi(50000 - 15000));
  assert.equal(right('m3-mon-apply-group-notes'), vi(50000 + 2 * 10000 + 5000));
  assert.equal(right('m3-mon-apply-buy-two-change'), vi(100000 - (35000 + 25000)));
  assert.match(Q('m3-mon-apply-buy-two-change').prompt.vi, /Hộp bút màu 35 000 đồng/);
  const notes = (svg) => Array.from(svg.matchAll(/font-weight="800" fill="[^"]+">([\d ]+)<\/text>/g), (x) => x[1]);
  assert.deepEqual(notes(Q('m3-mon-apply-group-notes').figure.svg), ['50 000', '10 000', '10 000', '5 000']);
  assert.equal(notes(Q('m3-mon-whatif-swap-note').figure.svg).filter((n) => n === '2 000').length, 4);
  all.filter((x) => x.id.startsWith('m3-mon-')).forEach((x) => assert.ok(!/\d \d{3}/.test(JSON.stringify(x.prompt.en) + JSON.stringify(x.options.map((o) => o.text.en))), x.id + ': English uses commas'));
});

test('luật 91: mọi chữ nằm trong ô chữ nhật SVG đều vừa bề rộng ô', () => {
  const svgs = [];
  (function walk(v, p) {
    if (!v || typeof v !== 'object') return;
    if (typeof v.svg === 'string') svgs.push({ p, svg: v.svg });
    Object.keys(v).forEach((k) => walk(v[k], p + '.' + k));
  })(lesson, 'lesson');
  assert.ok(svgs.length > 0);
  const num = (tag, k) => { const mm = tag.match(new RegExp(k + '="([\\d.]+)"')); return mm ? +mm[1] : null; };
  const bad = [];
  svgs.forEach(({ p, svg }) => {
    const rects = [...svg.matchAll(/<rect\b[^>]*>/g)].map((x) => ({
      x: num(x[0], 'x') || 0, y: num(x[0], 'y') || 0, w: num(x[0], 'width') || 0, h: num(x[0], 'height') || 0,
      fill: (x[0].match(/fill="([^"]+)"/) || [])[1] || ''
    })).filter((r) => r.w > 0 && r.h > 0 && r.w < 380 && r.fill !== 'none');
    [...svg.matchAll(/<text\b([^>]*)>([^<]*)<\/text>/g)].forEach((x) => {
      const attrs = x[1], txt = x[2].trim();
      if (!txt) return;
      const tx = num(attrs, 'x'), ty = num(attrs, 'y'), fs = num(attrs, 'font-size');
      if (tx === null || ty === null || fs === null) return;
      const isEn = /\bclass="[^"]*\ben\b/.test(attrs);
      const box = rects.filter((r) => tx >= r.x && tx <= r.x + r.w && ty >= r.y && ty <= r.y + r.h)
        .sort((a, b) => a.w * a.h - b.w * b.h)[0];
      if (!box) return;
      const est = txt.length * 0.55 * fs * (isEn ? 0.8 : 1);
      if (est >= box.w - 16) bad.push(p + ': "' + txt + '" est=' + est.toFixed(1) + ' >= ' + (box.w - 16));
    });
  });
  assert.deepEqual(bad, [], bad.join('\n'));
});
