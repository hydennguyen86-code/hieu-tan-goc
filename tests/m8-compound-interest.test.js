'use strict';
/* m8-compound-interest: every answer is worked out again (exact fractions of integers, not the lesson's own words), pictures are
 * measured, the widget is pressed like a child would, and nothing gives an answer away before its question. */
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');
const ID = 'm8-compound-interest';
const H = require('./lesson-rules')(ID);
const lesson = H.readLesson(), Q = H.questions(lesson), S = lesson.steps;
const m = load({ lessons: [ID] }).KL.widgets[ID + '/two-stacks'].model;
const near = (a, b, eps, msg) => assert.ok(Math.abs(a - b) <= eps, (msg || '') + ' ' + a + ' / ' + b);
const NUM = '\\d+(?: \\d{3})*(?:[.,]\\d+)?';
const toNum = (s) => Number(s.replace(/ (?=\d{3})/g, '').replace(',', '.'));
/** Grows P by pct per cent, one period after another: independent of the model's power formula. */
function grow(P, pct, n) { let a = P; for (let i = 0; i < n; i++) a += a * pct / 100; return a; }
const optNums = (id, l) => Q[id].options.map((o) => H.numbersIn(o.text[l]));
const rightNum = (id, l) => H.numbersIn(H.right(Q[id], l))[0];

test('version and schema', () => {
  assert.equal(lesson.version, 1);
  const env = load({ lessons: [ID] });
  assert.equal(JSON.stringify(env.KL.validate.lesson(env.KL.lessons[ID])), '[]');
  assert.ok(lesson.summary.vi.length <= 140 && lesson.summary.en.length <= 140);
});

test('model: simple, compound, gap, first periods', () => {
  for (const pct of [4, 5, 10, 20]) for (let n = 0; n <= 6; n++) {
    near(m.compound(100, pct / 100, n), grow(100, pct, n), 1e-5); near(m.simple(100, pct / 100, n), 100 + pct * n, 1e-6);
    if (n) near(m.interestOf(100, pct / 100, n), grow(100, pct, n - 1) * pct / 100, 1e-5);
  }
  for (const pct of m.RATES) {
    let n = 1; while (grow(100, pct, n) - 100 - pct * n < 1e-9) n++; assert.equal(m.splitAt(pct), n); assert.equal(n, 2);
    n = 1; while (grow(100, pct, n) - 100 - pct * n < m.TARGET - 1e-9) n++; assert.equal(m.gapAt(pct), n);
  }
  assert.deepEqual([m.gapAt(10), m.gapAt(20)], [5, 3]);
});

test('every answer is worked out again from the numbers of its prompt', () => {
  for (const l of ['vi', 'en']) {
    const n = (id) => H.numbersIn(Q[id].prompt[l]);
    near(H.numbersIn(S.hook.options[S.hook.answer].text[l])[0], grow(100, 10, 10), 0.5);
    /* c1: value of the four expressions */
    assert.deepEqual(n('m8ci-c1'), [250, 4, 5]);
    const val = (s) => new Function('return ' + s.replace(/(\d),(\d)/g, '$1.$2').replace(/·/g, '*').replace(/⁵/g, '**5'))();
    assert.deepEqual(Q['m8ci-c1'].options.map((o) => Math.abs(val(o.text[l]) - grow(250, 4, 5)) < 1e-6), [false, false, true, false]);
    near(val(Q['m8ci-c1'].options[3].text[l]), 250 + 5 * 10, 1e-9);
    /* c2 */
    assert.deepEqual(n('m8ci-c2'), [8, 3, 2]);
    assert.deepEqual(optNums('m8ci-c2', l)[0], [1 + 8 / (12 / 3) / 100, 2 * 12 / 3]);
    /* p1: true interest minus Tu's */
    assert.deepEqual(n('m8ci-p1').slice(0, 3), [500, 4, 2]); near(rightNum('m8ci-p1', l), grow(500, 4, 2) - 500 - 40, 1e-9);
    near(optNums('m8ci-p1', l)[1][0], 40 * 0.04, 1e-9);
    /* p2 */
    assert.deepEqual(n('m8ci-p2'), [700, 6, 2]);
    assert.deepEqual(n('m8ci-p3').sort((a, b) => a - b), [5, 5, 10, 30]); near(rightNum('m8ci-p3', l), (1.3 * 1.3 - 1) * 100, 1e-9);
    /* p4 */
    assert.deepEqual(n('m8ci-p4').slice(0, 4), [1000, 4, 12, 6]);
    near(rightNum('m8ci-p4', l), grow(1000, 2, 2) - grow(1000, 4, 1), 1e-9); near(optNums('m8ci-p4', l)[2][0], 1040 - 1020, 1e-9); near(optNums('m8ci-p4', l)[3][0], grow(1000, 4, 2) - 1040, 1e-9);
    /* applications */
    assert.deepEqual(n('m8ci-a1'), [20000, 3, 21200, 2]); near(rightNum('m8ci-a1', l), grow(20000, 3, 2) - 21200, 1e-6);
    near(optNums('m8ci-a1', l)[1][0], 21200 - 20600, 1e-9); near(optNums('m8ci-a1', l)[3][0], grow(20000, 3, 2) - 20000, 1e-6);
    assert.deepEqual(n('m8ci-a2'), [40, 20, 3]); const w = grow(40, -20, 3); near(rightNum('m8ci-a2', l), w, 1e-9);
    [40 - 3 * 8, 40 - w, grow(40, -20, 2), w].forEach((v, i) => near(optNums('m8ci-a2', l)[i][0], v, 1e-9));
    assert.deepEqual(n('m8ci-a3'), [60, 8, 50]);
    const first = (ok) => { let k = 0; while (!ok(k)) k++; return k; };
    assert.equal(rightNum('m8ci-a3', l), first((k) => grow(8, 50, k) > 30));
    assert.deepEqual(optNums('m8ci-a3', l).map((x) => x[0]), [3, 4, first((k) => grow(8, 50, k) >= 60), first((k) => 8 + 4 * k > 30)]);
    for (const v of [19, 13, 16.9, 21.97]) assert.ok(H.numbersIn(Q['m8ci-a4'].model[l]).includes(v)); near(grow(10, 30, 3), 21.97, 1e-9);
  }
  near(Q['m8ci-p2'].answer, grow(700, 6, 2), 1e-9);
  assert.deepEqual(Q['m8ci-p2'].commonErrors.map((e) => e.value), [700 + 2 * 42, 742, 86.52, 700 * 49]);
  assert.deepEqual(Q['m8ci-p6'].items.map((i) => i.bucket), ['add', 'mul', 'add', 'mul', 'add']);
});

/** Every printed product "a · b = c", "a% của b là c" is true (the wrong line of Tu is a sum, not a product). */
test('printed products are true', () => {
  let count = 0;
  (function walk(v) {
    if (typeof v === 'string') {
      const t = v.indexOf('<svg') === 0 ? H.svgWords(v, 'vi') + ' | ' + H.svgWords(v, 'en') : v;
      for (const x of t.matchAll(new RegExp('(?<![\\d.,·] ?)(' + NUM + ') · (' + NUM + ')([²³]?) = (' + NUM + ')(?! ?\\d| ·)', 'g'))) { near(toNum(x[1]) * toNum(x[2]) ** ({ '²': 2, '³': 3 }[x[3]] || 1), toNum(x[4]), 1e-6, x[0]); count++; }
      for (const x of t.matchAll(new RegExp('(' + NUM + ')% (?:của|of) (' + NUM + ')(?: là| is|,)(?: tức| or)? (' + NUM + ')', 'g'))) { near(toNum(x[1]) * toNum(x[2]) / 100, toNum(x[3]), 1e-6, x[0]); count++; }
    } else if (v && typeof v === 'object') Object.keys(v).forEach((k) => walk(v[k]));
  })(S);
  assert.ok(count >= 25, 'found ' + count);
});

/* ===== pictures ===== */
const rects = (svg, cls) => Array.from(svg.matchAll(new RegExp('<rect class="' + cls + '" x="([\\d.]+)" y="([\\d.]+)" width="([\\d.]+)" height="([\\d.]+)"', 'g')), (x) => x.slice(1, 5).map(Number));
const chain1 = S.why.blocks[0].items, chain2 = S.why.blocks[3].items;

test('pictures are to scale and show no result early', () => {
  const hook = S.hook.figure.svg; assert.equal(rects(hook, 'principal').length, 2); assert.equal(rects(hook, 'interest')[0][2], rects(hook, 'principal')[0][2]);
  assert.match(hook, /\?/); assert.doesNotMatch(H.svgWords(hook, 'vi'), /259|210/); assert.match(hook, /stroke-dasharray/);
  const bars = rects(chain1[1].svg, '(?:principal|interest)').map((r) => r[2]); near(bars[1] / bars[0], 20 / 400, 0.001); near(bars[2] / bars[0], 21 / 400, 0.001);
  const a = rects(chain2[0].svg, 'add-simple').map((r) => r[3]), b = rects(chain2[0].svg, 'add-compound').map((r) => r[3]);
  assert.deepEqual([a.length, b.length, new Set(a).size], [4, 4, 1]); near(b[0], a[0], 1e-9); [1, 2, 3].forEach((i) => near(b[i] / b[i - 1], 1.2, 0.001));
  assert.equal(chain2[1].svg.match(/class="months"><path d="([^"]+)"/)[1].match(/M/g).length, 13); assert.deepEqual(rects(chain2[1].svg, 'term').map((r) => r[2]), [168, 168]);
  /* p5: bars follow the numbers; only row B has equal quotients */
  const rows = { A: [200, 300, 400, 500], B: [200, 300, 450, 675], C: [200, 300, 420, 560] }, all = Object.values(rows).flat(), fig = Q['m8ci-p5'].figure;
  rects(fig.svg, 'money').forEach((r, i) => near(r[2], 64 * all[i] / 675, 0.01)); assert.equal(rects(fig.svg, 'money').length, 12);
  all.forEach((v) => assert.ok(H.numbersIn(H.svgWords(fig.svg, 'vi')).includes(v)));
  assert.deepEqual(Object.keys(rows).filter((k) => { const r = rows[k]; return r[1] / r[0] === r[2] / r[1] && r[2] / r[1] === r[3] / r[2]; }), ['B']);
  assert.ok(420 - 300 > 100 && 560 - 420 > 120, 'row C does add more and more');
  for (const l of ['vi', 'en']) assert.deepEqual(H.numbersIn(fig.alt[l]).slice(4), all);
  assert.doesNotMatch(H.svgWords(fig.svg, 'vi'), /1,5/);
  /* a3 */
  assert.equal(rects(Q['m8ci-a3'].figure.svg, 'weed').length, 8); assert.equal(rects(Q['m8ci-a3'].figure.svg, 'water').length, 52);
});

/* ===== widget ===== */
const btn = (w, role, v) => w.role(role).all((e) => e.tag === 'button' && e.getAttribute('data-value') === String(v))[0];
const press = (w, role, v) => btn(w, role, v).dispatch('click');
const hit = (w, role, times = 1) => { for (let i = 0; i < times; i++) w.role(role).dispatch('click'); };
const start = (game, rate) => { const w = H.mount(); press(w, 'game', game); press(w, 'rate', rate); return w; };
const goodNext = (rate) => m.NEXT[rate].findIndex((v) => Math.abs(v - grow(100, rate, 2) * rate / 100) < 1e-9);

function states() {
  const out = [], snap = (w) => out.push({ svg: w.svg(), vi: w.says('vi') + ' | ' + H.svgWords(w.svg(), 'vi'), en: w.says('en') + ' | ' + H.svgWords(w.svg(), 'en') });
  m.RATES.forEach((rate) => {
    let w = start('gap', rate); snap(w); for (let n = 1; n <= m.MAX; n++) { hit(w, 'add'); snap(w); hit(w, 'commit'); snap(w); } hit(w, 'add'); snap(w);
    m.SPLITS.forEach((g) => { w = start('split', rate); snap(w); press(w, 'split', g); hit(w, 'add', 2); snap(w); });
    [0, 1, 2, 3].forEach((g) => { w = start('next', rate); hit(w, 'add', 2); press(w, 'next', g); hit(w, 'add'); snap(w); });
  });
  return out;
}
const STATES = states();

test('widget: nothing is done or shown at the start; adding needs a guess first', () => {
  const w = H.mount(); assert.deepEqual(w.calls, []); assert.doesNotMatch(w.svg(), /class="(simple|base|extra)"/);
  hit(w, 'add', 3); assert.match(w.says('vi'), /dự đoán trước/); assert.doesNotMatch(w.svg(), /class="simple"/);
  const x = start('next', 20); hit(x, 'add', 5); assert.equal(rects(x.svg(), 'simple').length, 2, 'stops before period 3'); assert.match(x.says('vi'), /dự đoán trước/);
  const y = start('gap', 20); hit(y, 'commit'); assert.deepEqual([w.calls, x.calls, y.calls], [[], [], []]);
  assert.deepEqual(Array.from(m.GAMES).map((g) => { const z = start(g, 10); return ['split', 'next', 'commit'].map((r) => z.shown(z.role(r))); }), [[true, false, false], [false, true, false], [false, false, true]]);
});

test('widget: doing each task as it is written ticks exactly that task', () => {
  m.RATES.forEach((rate) => {
    let w = start('split', rate); press(w, 'split', 2); hit(w, 'add'); assert.deepEqual(w.calls, []); hit(w, 'add'); assert.deepEqual(w.calls, ['split']);
    w = start('next', rate); hit(w, 'add', 2); press(w, 'next', goodNext(rate)); assert.deepEqual(w.calls, []); hit(w, 'add'); assert.deepEqual(w.calls, ['next']);
  });
  const w = start('gap', 10); hit(w, 'add', m.gapAt(10)); hit(w, 'commit'); assert.deepEqual(w.calls, [], 'one rate is not enough'); hit(w, 'commit'); assert.deepEqual(w.calls, []);
  press(w, 'rate', 20); hit(w, 'add', m.gapAt(20)); hit(w, 'commit'); assert.deepEqual(w.calls, ['gap']);
  assert.deepEqual(S.explore.tasks.map((t) => t.id), Array.from(m.GAMES));
  ['Khác từ kì nào', 'Lãi kì 3', 'Hơn 10 triệu'].forEach((t, i) => { assert.ok(S.explore.tasks[i].text.vi.includes(t)); assert.ok(w.role('game').children[i].text('vi').includes(t)); });
});

test('widget: wrong work does not count, asks for the other rate, and is never stuck', () => {
  [1, 3, 4].forEach((g) => {
    const w = start('split', 10); press(w, 'split', g); hit(w, 'add', 2); assert.deepEqual(w.calls, []); assert.match(w.says('vi'), /Chưa khớp/);
    press(w, 'split', 2); assert.match(w.says('vi'), /đã kiểm tra rồi/); hit(w, 'add', 3); assert.deepEqual(w.calls, []);
    hit(w, 'reset'); press(w, 'split', 2); hit(w, 'add', 3); assert.match(w.says('vi'), /lãi suất kia/); assert.deepEqual(w.calls, []);
    press(w, 'rate', 20); press(w, 'split', g); hit(w, 'add', 2); assert.deepEqual(w.calls, []); assert.match(w.says('vi'), /đoán lần nữa/);
    hit(w, 'reset'); press(w, 'split', 2); hit(w, 'add', 2); assert.deepEqual(w.calls, ['split']);
  });
  m.RATES.forEach((rate) => [0, 1, 2, 3].filter((i) => i !== goodNext(rate)).forEach((i) => { const w = start('next', rate); hit(w, 'add', 2); press(w, 'next', i); hit(w, 'add', 4); assert.deepEqual(w.calls, []); }));
  assert.notEqual(goodNext(10), goodNext(20));
  const w = start('gap', 10); hit(w, 'add', 4); hit(w, 'commit'); assert.match(w.says('vi'), /chưa tới 10 triệu/); hit(w, 'add', 2); hit(w, 'commit'); assert.match(w.says('vi'), /chưa phải kì đầu tiên/);
  press(w, 'rate', 20); hit(w, 'add', 3); hit(w, 'commit'); assert.deepEqual(w.calls, []);
  hit(w, 'add', 9); assert.match(w.says('vi'), /chỉ vẽ tới kì 6/);
  /* negative: a widget that ticks without checking would be caught */
  const bad = H.mount((s) => s.replace('if (right) {', 'if (true) {')); press(bad, 'split', 4); hit(bad, 'add', 2); assert.deepEqual(bad.calls, ['split']);
});

test('widget pictures: both stacks to scale, the orange part is the difference', () => {
  m.RATES.forEach((rate) => {
    const w = start('gap', rate);
    for (let n = 1; n <= m.MAX; n++) {
      hit(w, 'add'); const s = w.svg(), a = rects(s, 'simple'), b = rects(s, 'base'), e = rects(s, 'extra'), sum = (l) => l.reduce((t, r) => t + r[3], 0);
      assert.deepEqual([a.length, b.length, e.length], [n, n, n > 1 ? 1 : 0]);
      near((sum(b) + sum(e)) / sum(a), (grow(100, rate, n) - 100) / (rate * n), 0.002);
      if (n > 1) { near(e[0][1] + e[0][3], Math.min(...b.map((r) => r[1])), 0.11); assert.ok(e[0][3] >= 2, 'visible'); }
    }
  });
});

/* ===== shared rules ===== */
test('labels fit in every figure and every widget picture', () => {
  H.rule91Negatives();
  const figs = H.allSvgs(S); assert.ok(figs.length >= 15); figs.forEach((f) => H.checkRule91Svg(f[1], f[0]));
  STATES.forEach((s, i) => H.checkRule91Svg(s.svg, 'widget state ' + i));
});

test('places, balance (a third at most), nothing seen before its question', () => {
  H.checkQuestions(lesson, { 'm8ci-c1': 2, 'm8ci-c2': 0, 'm8ci-p1': 3, 'm8ci-p3': 1, 'm8ci-p4': 0, 'm8ci-p5': 1, 'm8ci-a1': 2, 'm8ci-a2': 3, 'm8ci-a3': 1 });
  const mcq = Object.values(Q).filter((q) => q.type === 'mcq'); assert.equal(mcq.length, 9); assert.equal(Object.keys(Q).length, 12);
  for (const l of ['vi', 'en']) {
    const hits = (cmp) => mcq.filter((q) => { const n = H.right(q, l).length; return q.options.every((o) => o.correct || cmp(o.text[l].length, n)); }).map((q) => q.id);
    const long = hits((a, n) => a < n), short = hits((a, n) => a > n);
    assert.ok(long.length <= 3 && short.length <= 3, l + ' longest ' + long + ' | shortest ' + short);
  }
  /* a2 (a machine losing 20%) shares only the bare numbers 40, 20, 3 with the buttons and totals of the widget: not the same calculation */
  H.checkSeenBefore(lesson, STATES, 'm8ci-c1', (scene, id) => id === 'm8ci-a2' && /^widget/.test(scene));
});

test('wrong-answer lines never give the answer; the myth names the mistake; big counts ask "bao nhiêu"', () => {
  Object.values(Q).forEach((q) => { for (const l of ['vi', 'en']) {
    const bad = (q.options || []).filter((o) => !o.correct).map((o) => o.feedback[l]).concat((q.commonErrors || []).map((e) => e.feedback[l]), q.wrongFeedback ? [q.wrongFeedback[l]] : [], q.hint ? [q.hint[l]] : []);
    const ans = q.type === 'numeric' ? String(q.answer) : q.type === 'mcq' ? H.plain(H.right(q, l)) : null;
    bad.forEach((f) => { if (ans) assert.ok(!H.plain(f).includes(ans), q.id + ': ' + f); });
  } });
  const myth = S.why.blocks.filter((b) => b.kind === 'myth'); assert.equal(myth.length, 1);
  assert.match(myth[0].text.vi, /^Có bạn nghĩ “.+”\. Nhầm ở chỗ .+ Tiền lãi nhiều lên vì /);
  const all = []; (function walk(o) { if (!o || typeof o !== 'object') return; if (typeof o.vi === 'string') { all.push(o); return; } Object.keys(o).forEach((k) => walk(o[k])); })(lesson);
  all.forEach((t) => {
    assert.ok(t.en && t.en.trim()); assert.doesNotMatch(t.vi, /\d\.\d/); assert.doesNotMatch(t.en, /\d,\d/); assert.doesNotMatch(t.vi + t.en, /×|÷/);
    assert.doesNotMatch(t.vi, /(?<!thứ )mấy (triệu|người|phần trăm|lần|kì)/); assert.doesNotMatch(t.vi, /ngân hàng/i);
  });
  /* every made-up rate says so */
  Object.values(Q).filter((q) => /lãi suất|lãi kép \d/.test(q.prompt.vi)).forEach((q) => assert.match(q.prompt.vi, /[Gg]iả sử/, q.id));
});
