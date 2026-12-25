'use strict';
/* m9-frequency: answers worked out again from the prompts, tables that add up, bars and slices measured, widget played with real presses. */
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load } = require('./helpers');
const ID = 'm9-frequency';
const H = require('./lesson-rules')(ID);
const lesson = H.readLesson(), Q = H.questions(lesson), S = lesson.steps;
const env = load({ lessons: [ID] });
const M = env.KL.widgets['m9-frequency/group-data'].model;
const plain = (x) => JSON.parse(JSON.stringify(x));
const sum = (a) => a.reduce((s, v) => s + v, 0);
const near = (a, b, eps, msg) => assert.ok(Math.abs(a - b) <= eps, (msg || '') + ' ' + a + ' / ' + b);
const tags = (svg, kind, cls) => Array.from(svg.matchAll(new RegExp('<' + kind + ' class="' + cls + '"[^>]*>', 'g')), (m) => m[0]);
const bars = (svg, cls) => tags(svg, 'rect', cls || 'bar').map((t) => ({ x: H.num(t, 'x'), y: H.num(t, 'y'), w: H.num(t, 'width'), h: H.num(t, 'height') }));
const chain = S.why.blocks.filter((b) => b.type === 'chain').flatMap((b) => b.items);
const words = (svg, l) => H.svgWords(svg, l || 'vi').split(' · ');
const pct = (svg) => words(svg).filter((s) => /^\d+%$/.test(s)).map((s) => parseInt(s, 10));

test('version, validator, model of the first version', () => {
  assert.equal(lesson.version, 2);
  assert.deepEqual(plain(env.KL.validate.lesson(env.KL.lessons[ID])), []);
  const g = (d, a, w) => plain(M.groupCounts(d, a, w)), n = (b) => b.map((x) => x.count), f = (b) => b.map((x) => x.relFreq);
  assert.equal(M.SAMPLE_DATA.length, 20);
  assert.deepEqual(n(g(M.SAMPLE_DATA, 10, 5)), [4, 6, 6, 4]); assert.deepEqual(f(g(M.SAMPLE_DATA, 10, 5)), [20, 30, 30, 20]);
  assert.deepEqual(n(g(M.SAMPLE_DATA, 10, 4)), [3, 5, 5, 4, 3]); assert.equal(sum(f(g(M.SAMPLE_DATA, 10, 4))), 100);
  assert.deepEqual(n(g([10, 15, 15, 19], 10, 5)), [1, 3]); assert.deepEqual(f(g([10, 15, 15, 19], 10, 5)), [25, 75]);
  assert.equal(M.WAIT_DATA.length, 20); assert.deepEqual(n(g(M.WAIT_DATA, 0, 5)), [2, 9, 5, 4]);
});

test('answers: each one is worked out again from the numbers of its prompt', () => {
  ['vi', 'en'].forEach((l) => {
    const n = (id) => H.numbersIn(Q[id].prompt[l]), r = (id) => H.numbersIn(H.right(Q[id], l)), opts = (id) => Q[id].options.map((o) => H.numbersIn(o.text[l])[0]);
    const h = H.numbersIn(S.hook.scenario[l]).filter((v) => v !== 9);
    assert.deepEqual(h, [45, 18, 30, 15]); assert.ok(h[1] / h[0] < h[3] / h[2] && h[1] > h[3]);
    assert.match(S.hook.reveal[l], /40%.*50%/); assert.deepEqual([h[1] / h[0], h[3] / h[2]], [0.4, 0.5]);
    let g = n('m9fq-chk-1'); assert.deepEqual(g, [14, 12, 8, 6]); assert.equal(r('m9fq-chk-1')[0], 14 * 100 / sum(g));
    assert.deepEqual(opts('m9fq-chk-1'), [14, 35, sum(g), Math.round(14 * 100 / 26)]);
    assert.deepEqual(r('m9fq-chk-2'), [(12 + 18) / 2, 35]); assert.deepEqual(n('m9fq-chk-2'), [12, 18, 35]);
    g = n('m9fq-p1'); assert.deepEqual(g, [8, 60, 8, 8.4, 8.5, 8.5, 8.9, 9, 9.3, 9.6, 8.5, 9]);
    const d = g.slice(2, 10), share = (fn) => d.filter(fn).length * 100 / d.length;
    assert.equal(d.length, 8);
    assert.deepEqual(opts('m9fq-p1'), [share((v) => v >= 8.5 && v <= 9), share((v) => v >= 8.5 && v < 9), share((v) => v > 8.5 && v <= 9), share((v) => v > 8.5 && v < 9)]);
    g = n('m9fq-p3'); assert.deepEqual(g, [36, 8]); assert.deepEqual(r('m9fq-p3'), [360 * 8 / 36]); assert.deepEqual(opts('m9fq-p3'), [Math.round(3.6 * 8), 80, 8, Math.round(800 / 36)]);
    g = n('m9fq-p6'); assert.deepEqual(g, [32, 16, 8]); assert.equal(16 / 32, 0.5); assert.equal(16 / 40, 0.4); assert.match(Q['m9fq-p6'].explain[l], /= 50%.*= 40%/);
    const f = pct(S.apply.figure.svg);
    assert.deepEqual(f, [24, 36, 28, 12]); assert.equal(sum(f), 100); assert.deepEqual(H.numbersIn(S.apply.intro[l]), [50, 10]);
    const m = f.map((v) => v * 50 / 100); assert.deepEqual(m, [12, 18, 14, 6]);
    assert.deepEqual(opts('m9fq-a1'), [f[2] + f[3], m[2] + m[3], m[2], m[1] + m[2] + m[3]]);
    assert.deepEqual(opts('m9fq-a2'), [m[3], 600 * f[3] / 100, f[3], 600 / f[3]]);
    assert.match(Q['m9fq-a3'].model[l], /36%.*18.*6/);
  });
});

test('p4: the table really leaves the new groups open (8 to 20); p5: only one kind of data is continuous', () => {
  const count = (mid) => [].concat(Array(8).fill(4), mid, Array(5).fill(25)).filter((v) => v >= 0 && v < 15).length;
  assert.equal(count(Array(12).fill(17)), 8); assert.equal(count(Array(12).fill(11)), 20);
  assert.match(Q['m9fq-p4'].explain.vi, /từ 8 đến 20 bạn/);
  assert.match(H.right(Q['m9fq-p5'], 'vi'), /Quãng đường/);
});

test('p2: exactly one wrong cell, counts add up to 25', () => {
  const w = words(Q['m9fq-p2'].figure.svg).slice(2), rows = [0, 1, 2, 3].map((i) => w.slice(3 * i, 3 * i + 3));
  assert.equal(sum(rows.map((r) => +r[1])), 25);
  assert.deepEqual(rows.filter((r) => r[1] * 4 !== parseInt(r[2], 10)).map((r) => r[0]), [H.right(Q['m9fq-p2'], 'vi')]);
  assert.equal(sum(rows.map((r) => parseInt(r[2], 10))), 102);
});

/* ===== Pictures, measured ===== */
test('hook bars: 7 units for one student', () => {
  assert.deepEqual(bars(S.hook.figure.svg).map((b) => b.h / 7), [18, 15]);
  bars(S.hook.figure.svg).forEach((b) => assert.equal(b.y + b.h, 215));
});

test('breakfast: dots, strip and slices show the same 12, 5, 3', () => {
  const m = [0, 1, 2].map((k) => tags(chain[0].svg, 'circle', 'dot' + k).length);
  assert.deepEqual(m, [12, 5, 3]); assert.deepEqual(words(chain[0].svg).filter((s) => /^m =/.test(s)), m.map((v) => 'm = ' + v));
  const cells = [0, 1, 2].map((k) => bars(chain[1].svg, 'cell' + k)), all = cells.flat();
  assert.deepEqual(cells.map((c) => c.length), m); all.forEach((c, i) => { assert.equal(c.w, 17); assert.equal(c.x, 30 + 17 * i); });
  assert.deepEqual(pct(chain[1].svg), m.map((v) => v * 5).concat(100));
  const slices = tags(chain[2].svg, 'path', 'slice').map((t) => {
    const v = H.attr(t, 'd').match(/^M([\d.]+),([\d.]+) L([\d.]+),([\d.]+) A88,88 0 ([01]) 1 ([\d.]+),([\d.]+) Z$/).slice(1).map(Number);
    const ang = (x, y) => Math.atan2(x - v[0], v[1] - y) * 180 / Math.PI;
    near(Math.hypot(v[2] - v[0], v[3] - v[1]), 88, 0.02); near(Math.hypot(v[5] - v[0], v[6] - v[1]), 88, 0.02);
    const a = (ang(v[5], v[6]) - ang(v[2], v[3]) + 720) % 360; assert.equal(v[4], a > 180 ? 1 : 0); return a;
  });
  slices.forEach((a, k) => near(a, 360 * m[k] / 20, 0.05)); near(sum(slices), 360, 1e-6);
  assert.deepEqual(pct(chain[2].svg), [60, 25, 15]);
});

test('plants: table, columns and line show the same data', () => {
  const w = words(chain[4].svg).slice(3), rows = [0, 1, 2, 3, 4].map((i) => w.slice(3 * i, 3 * i + 3)), m = rows.slice(0, 4).map((r) => +r[1]), f = rows.slice(0, 4).map((r) => parseInt(r[2], 10));
  assert.deepEqual(rows.map((r) => r[0]), ['[8; 12)', '[12; 16)', '[16; 20)', '[20; 24)', 'Tổng']);
  assert.equal(sum(m), 20); assert.deepEqual(f, m.map((v) => v * 100 / 20)); assert.deepEqual(rows[4].slice(1), ['20', '100%']);
  const b = bars(chain[5].svg); assert.deepEqual(pct(chain[5].svg), f); touching(b);
  b.forEach((x, i) => near(x.h, 3 * f[i], 0.01));
  const pale = bars(chain[6].svg), pt = tags(chain[6].svg, 'circle', 'pt').map((t) => [H.num(t, 'cx'), H.num(t, 'cy')]); touching(pale);
  pt.forEach((p, i) => { near(p[0], pale[i].x + pale[i].w / 2, 0.01); near(p[1], pale[i].y, 0.01); near(pale[i].h, 3 * f[i], 0.01); });
  assert.equal(chain[6].svg.match(/class="poly" points="([^"]+)"/)[1], pt.map((p) => p.join(',')).join(' '));
  assert.deepEqual(words(chain[6].svg).slice(0, 4).map(Number), [10, 14, 18, 22]);
  const e = [bars(chain[3].svg, 'left')[0], bars(chain[3].svg, 'right')[0]]; assert.equal(e[0].x + e[0].w, 200); assert.equal(e[1].x, 200); assert.equal(e[0].w, e[1].w);
});
function touching(b) { for (let i = 1; i < b.length; i++) near(b[i].x, b[i - 1].x + b[i - 1].w, 0.01, 'columns touch'); b.forEach((x) => { near(x.w, b[0].w, 0.01); near(x.y + x.h, b[0].y + b[0].h, 0.01); }); }

test('apply chart: the four columns are 3.6 units for 1% and touch; p5: gaps in A only', () => {
  const b = bars(S.apply.figure.svg), f = pct(S.apply.figure.svg); touching(b); b.forEach((x, i) => near(x.h / 3.6, f[i], 0.01));
  assert.deepEqual(words(S.apply.figure.svg).filter((s) => /^\d+$/.test(s)), ['0', '10', '20', '30', '40']);
  const A = bars(Q['m9fq-p5'].figure.svg, 'gap'), B = bars(Q['m9fq-p5'].figure.svg, 'touch'); touching(B);
  assert.deepEqual(A.map((x) => x.h), B.map((x) => x.h)); for (let i = 1; i < 4; i++) assert.ok(A[i].x - A[i - 1].x - A[i - 1].w >= 10);
});

/* ===== Widget ===== */
const COUNT = [3, 5, 5, 4, 3], PICK = [2, 1, 1, 0, 2];
const find = (w, role, v) => { const e = w.role(role); return v === undefined ? e : e.all((x) => x.tag === 'button' && x.getAttribute('data-value') === String(v))[0]; };
const press = (w, role, v) => { const b = find(w, role, v); assert.ok(b && w.shown(b), role + ' ' + v); b.dispatch('click'); };
const type = (w, v) => { find(w, 'count-input').value = String(v); press(w, 'count-check'); };
const count = (w, i, v) => { press(w, 'count-case', i); type(w, v === undefined ? COUNT[i] : v); };
const chart = (w, i, k) => { press(w, 'chart-case', i); press(w, 'chart-pick', k === undefined ? PICK[i] : k); };

test('widget data: every right option and every sentence follows from the data', () => {
  const W5 = plain(M.groupCounts(M.WAIT_DATA, 0, 5)), W10 = plain(M.groupCounts(M.WAIT_DATA, 0, 10)), C = M.CASES;
  assert.deepEqual(plain(M.groupCounts(M.SAMPLE_DATA, 10, 4)).map((b) => b.count), COUNT); assert.deepEqual(C.map((c) => c.answer).join(), PICK.join());
  assert.deepEqual(W5.map((b) => b.relFreq), [10, 45, 25, 20]); assert.deepEqual(W10.map((b) => b.relFreq), [55, 45]);
  assert.equal(C[0].options[2].vi, W5[2].relFreq + '%'); assert.equal(C[1].options[1].vi, W10[0].relFreq + '%'); assert.equal(C[1].options[0].en, (10 + 45) / 2 + '%');
  assert.deepEqual(plain(M.groupCounts(M.WAIT_DATA, 0, 20)).map((b) => b.relFreq), [100]);
  assert.deepEqual(plain(M.groupCounts(M.WAIT_DATA.concat(M.WAIT_DATA), 0, 5)).map((b) => b.relFreq), [10, 45, 25, 20]);
});

test('widget: nothing is done and no result shown at the start', () => {
  const w = H.mount(); assert.deepEqual(w.calls, []);
  assert.doesNotMatch(w.svg(), /class="dot in"|m = /); press(w, 'count-check'); assert.match(w.says('vi'), /gõ số lượng vào ô trước/);
  press(w, 'mode', 'chart'); M.CASES.forEach((c, i) => {
    press(w, 'chart-case', i); assert.doesNotMatch(w.says('vi'), /100% =|= 55%|vẫn là 100%|giữ nguyên/);
    if (i < 2) assert.ok(!words(w.svg()).includes(c.options[c.answer].vi), c.id);
  });
  assert.deepEqual(w.calls, []);
});

test('widget: the tasks can be done exactly as their texts say', () => {
  const w = H.mount(), t = S.explore.tasks;
  assert.match(t[0].text.vi, /ngay lần đầu ở 3 nhóm/); assert.match(t[0].text.en, /first time for 3 /); assert.match(t[1].text.vi, /lần đầu 4 câu/); assert.match(t[1].text.en, /4 different/);
  assert.equal(M.NEED.count, 3); assert.equal(M.NEED.chart, 4);
  count(w, 1); type(w, 5); count(w, 0); assert.deepEqual(w.calls, [], 'the same group does not count twice'); count(w, 3); assert.deepEqual(w.calls, ['try-width-4']);
  press(w, 'mode', 'chart'); [0, 1, 2].forEach((i) => chart(w, i)); press(w, 'chart-pick', PICK[2]); assert.deepEqual(w.calls, ['try-width-4']); chart(w, 4);
  assert.deepEqual(w.calls, t.map((x) => x.id));
});

test('widget: a second guess does not count; a missed case waits for a NEW right one', () => {
  let w = H.mount(); count(w, 1, 6); assert.match(w.says('vi'), /Chưa đúng.*14; 15; 15; 16; 17, tức là 5 số\. Số 18 sang nhóm sau/);
  type(w, 5); assert.match(w.says('vi'), /để sau/); count(w, 1); assert.match(w.says('vi'), /để sau/);
  press(w, 'mode', 'chart'); chart(w, 0); press(w, 'mode', 'count'); count(w, 1); assert.match(w.says('vi'), /để sau/, 'the other game frees nothing');
  count(w, 0); assert.match(w.says('vi'), /đã mở lại/); count(w, 1); assert.deepEqual(w.calls, []); count(w, 3); assert.deepEqual(w.calls, ['try-width-4']);
  w = H.mount(); press(w, 'mode', 'chart'); chart(w, 0, 0); press(w, 'chart-pick', 2); assert.equal(find(w, 'chart-case', 0).getAttribute('data-mark'), 'lock');
  const x = H.mount((s) => s.replace('lock[id] = true;', '')); count(x, 0, 9); type(x, 3); count(x, 1); count(x, 3); assert.deepEqual(x.calls, ['try-width-4'], 'negative: the lock is what stops a second try');
});

test('widget: all wrong completes nothing and is never stuck', () => {
  const w = H.mount(); COUNT.forEach((c, i) => count(w, i, 19)); assert.match(w.says('vi'), /đã mở lại/); assert.deepEqual(w.calls, []);
  type(w, 3); count(w, 0); count(w, 1); assert.deepEqual(w.calls, ['try-width-4']);
  press(w, 'mode', 'chart'); PICK.forEach((p, i) => chart(w, i, (p + 1) % 3)); assert.match(w.says('vi'), /đã mở lại/); assert.equal(w.calls.length, 1);
  PICK.forEach((p, i) => chart(w, i)); assert.ok(w.calls.includes('try-width-10'));
});

test('widget: no fixed answer and no blind round finishes a task', () => {
  for (let v = 0; v <= 20; v++) { const w = H.mount(); for (let k = 0; k < 15; k++) count(w, k % 5, v); assert.deepEqual(w.calls, [], 'always ' + v); }
  [0, 1, 2].forEach((p) => { const w = H.mount(); press(w, 'mode', 'chart'); for (let k = 0; k < 15; k++) chart(w, k % 5, p); assert.deepEqual(w.calls, [], 'always ' + p); });
  const w = H.mount(); w.buttons().forEach((b) => { if (w.shown(b)) b.dispatch('click'); }); assert.deepEqual(w.calls, []);
  const y = H.mount(); press(y, 'mode', 'chart'); for (let i = 0; i < 5; i++) for (let k = 0; k < 3; k++) chart(y, i, k); assert.deepEqual(y.calls, [], 'every option once, in order');
});

test('widget pictures: dots and columns come from the data, one scale; controls are made once', () => {
  const w = H.mount(), before = w.buttons();
  COUNT.forEach((c, i) => {
    press(w, 'count-case', i); const dots = tags(w.svg(), 'circle', 'dot'); assert.equal(dots.length, 20);
    assert.deepEqual(dots.map((t) => (H.num(t, 'cx') - 30) / 17 + 10), plain(M.SAMPLE_DATA));
    const band = bars(w.svg(), 'band')[0]; assert.deepEqual([band.x, band.w], [30 + 68 * i, 68]);
    type(w, c); assert.equal(tags(w.svg(), 'circle', 'dot in').length, c); assert.ok(words(w.svg()).includes('m = ' + c));
  });
  press(w, 'mode', 'chart');
  M.CASES.forEach((c, i) => {
    press(w, 'chart-case', i);
    [c.before, c.after].forEach((p, k) => {
      if (k) press(w, 'chart-pick', PICK[i]);
      const b = bars(w.svg()), g = plain(M.groupCounts(M.WAIT_DATA, 0, p.width)); touching(b); assert.equal(b.length, 20 / p.width);
      b.forEach((x, j) => { near(x.h / 1.4, g[j].relFreq, 0.01); assert.equal(x.w, 16 * p.width); });
    });
  });
  assert.deepEqual(words(w.svg()).slice(0, 4), ['4', '18', '10', '8'], '40 people');
  w.buttons().forEach((b, i) => assert.equal(b, before[i])); assert.equal(w.buttons().length, before.length);
  const e = H.mount(), box = find(e, 'count-input'); box.value = '3'; box.ls.keydown.forEach((f) => f({ key: 'Enter' })); assert.match(e.says('vi'), /Đúng\./);
  const css = fs.readFileSync(path.join(env.ROOT, 'lessons', ID, 'widgets.js'), 'utf8').match(/addStyle\('m9-frequency-w',([\s\S]*?)\);/)[1];
  assert.match(css, /min-height:46px/); assert.doesNotMatch(css, /[;{]color|background/);
});

function states() {
  const out = []; let w;
  const snap = () => out.push({ svg: w.svg(), vi: w.says('vi') + ' | ' + H.svgWords(w.svg(), 'vi'), en: w.says('en') + ' | ' + H.svgWords(w.svg(), 'en') });
  COUNT.forEach((c, i) => { w = H.mount(); press(w, 'count-case', i); snap(); type(w, c); snap(); });
  PICK.forEach((p, i) => { w = H.mount(); press(w, 'mode', 'chart'); press(w, 'chart-case', i); snap(); press(w, 'chart-pick', p); snap(); });
  return out;
}

test('rule 91: every figure and every widget picture', () => {
  H.rule91Negatives();
  const figs = H.allSvgs(S); assert.ok(figs.length >= 18);
  figs.forEach((f) => H.checkRule91Svg(f[1], f[0]));
  states().forEach((s, i) => H.checkRule91Svg(s.svg, 'widget state ' + i));
});

/* ===== Words ===== */
test('wording: places of the right options, balance, limits, nothing seen before its question', () => {
  H.checkQuestions(lesson, { 'm9fq-chk-1': 1, 'm9fq-chk-2': 1, 'm9fq-p1': 1, 'm9fq-p2': 0, 'm9fq-p3': 1, 'm9fq-p4': 1, 'm9fq-p5': 0, 'm9fq-p6': 2, 'm9fq-a1': 1, 'm9fq-a2': 1 });
  H.checkBalance(lesson);
  H.checkSeenBefore(lesson, states(), 'm9fq-p3', null, /^(vi|en) m9fq-p2 prints its own answer$/);   // the options of p2 are the row names of its table
  ['vi', 'en'].forEach((l) => {
    S.why.blocks.filter((b) => b.type === 'callout').forEach((b) => { assert.ok(b.text.vi.length <= 140, b.text.vi.length + ' ' + b.text.vi); assert.ok(H.wordCount(b.text[l]) <= 45); });
    S.why.blocks.filter((b) => b.question).forEach((b) => assert.ok(H.wordCount(b.question.prompt[l]) <= 35, b.question.id));
    S.summary.keyPoints.forEach((k) => assert.ok(H.wordCount(k.text[l]) <= 14, k.text[l]));
    assert.ok(H.wordCount(S.hook.reveal[l]) <= 60, 'reveal ' + H.wordCount(S.hook.reveal[l]));
    assert.doesNotMatch(S.hook.reveal[l], /^(Đúng|Right|Correct)/);
    assert.doesNotMatch([S.hook.scenario[l], S.hook.figure.alt[l], lesson.summary[l]].join(' '), /40%|50%/);
  });
  assert.ok(S.why.blocks.filter((b) => b.kind === 'myth').length >= 2);
});

test('feedback for a wrong option never states the answer', () => {
  Object.keys(Q).forEach((id) => (Q[id].options || []).forEach((o) => {
    if (!o.correct) ['vi', 'en'].forEach((l) => { assert.ok(!H.plain(o.feedback[l]).includes(H.plain(H.right(Q[id], l))), id); assert.doesNotMatch(o.feedback[l], /=/, id); });
  }));
});

test('both languages everywhere, number style, sample size is always n', () => {
  (function walk(o, at) {
    if (!o || typeof o !== 'object') return;
    if (typeof o.vi === 'string') {
      assert.ok(o.vi.trim() && o.en.trim(), at);
      if (!/videos/.test(at)) {
        assert.doesNotMatch(o.en, /[ăđơưạảấầẩậắằẵặẹẻẽếềểễệỉịọỏốồổỗộớờởỡợụủứừửữựỳỵỷỹ]/i, at);
        assert.doesNotMatch(o.vi, /\d\.\d|×|(?<!\p{L})N(?!\p{L})|nᵢ|mᵢ|fᵢ|\b(HS|GV|SGK)\b/u, at); assert.doesNotMatch(o.en, /\d,\d|×|\bN\b/, at);
      }
      return;
    }
    Object.keys(o).forEach((k) => walk(o[k], at + '.' + k));
  })(lesson, 'lesson');
  assert.doesNotMatch(JSON.stringify(H.allSvgs(S).map((f) => H.svgWords(f[1], 'vi'))), /ᵢ|\bN\b/);
});

test('widget: no simple rhythm of places (same, fixed step, alternating, to and fro) reaches the target', () => {
  const most = (a, n) => { const P = [], fro = [...Array(n).keys(), ...Array.from({ length: n - 2 }, (_, i) => n - 2 - i)];
    for (let s = 0; s < n; s++) for (let d = 0; d < n; d++) { P.push(a.map((_, i) => (s + d * i) % n)); P.push(a.map((_, i) => (i % 2 ? d : s))); }
    fro.forEach((_, s) => P.push(a.map((_, i) => fro[(s + i) % fro.length])));
    return Math.max(...P.map((p) => p.filter((v, i) => v === a[i]).length)); };
  const games = [['chart', Array.from(M.CASES, (c) => c.answer), 3, M.NEED.chart]];
  games.forEach(([name, a, n, need]) => { assert.ok(a.every((v) => v >= 0 && v < n) && most(a, n) < need, name + ' ' + a.join('')); });
  assert.ok(most([2, 0, 1, 0, 2], 3) >= 4, 'negative: the old places can be beaten');
});
