'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');
const { mountHtmlWidget } = require('./html-widget');

const ID = 'm3-find-unknown';
const WIDGET = 'm3-find-unknown/missing-box';

test('m3-find-unknown: model items, inverse, solve, check, tasksDone', () => {
  const { KL } = load({ lessons: [ID] });
  const M = KL.widgets[WIDGET].model;

  const list = M.items();
  assert.equal(list.length, 6);

  const expected = {
    addend: 38,
    minuend: 82,
    subtrahend: 54,
    factor: 7,
    dividend: 24,
    divisor: 7
  };

  list.forEach((it) => {
    const inv = M.inverse(it);
    assert.ok(inv && inv.op && inv.expr);
    const ans = M.solve(it);
    assert.equal(ans, expected[it.id]);

    const okRes = M.check(it, ans);
    assert.equal(okRes.ok, true);
    assert.equal(okRes.expected, ans);
    assert.equal(okRes.substitutedResult, it.b);

    const badRes = M.check(it, ans + 1);
    assert.equal(badRes.ok, false);
  });

  const partial = M.tasksDone(['addend', 'minuend']);
  assert.equal(partial['t-add'], true);
  assert.equal(partial['t-sub'], undefined);

  const full = M.tasksDone(['addend', 'minuend', 'subtrahend', 'factor', 'dividend', 'divisor']);
  assert.equal(full['t-add'], true);
  assert.equal(full['t-sub'], true);
  assert.equal(full['t-mul'], true);
  assert.equal(full['t-div'], true);
});

test('m3-find-unknown: numeric answers, summary.links, and connect SVG bridges', () => {
  const { KL } = load({ lessons: [ID] });
  const L = KL.lessons[ID];

  assert.ok(L.steps.summary.links.length >= 2);
  const allQ = [].concat(L.steps.practice.questions, L.steps.apply.questions);
  const connects = allQ.filter((q) => q.kind === 'connect');
  assert.ok(connects.length >= 2);
  connects.forEach((q) => {
    assert.ok(q.figure && q.figure.svg && q.figure.svg.includes('<svg'), `connect ${q.id} needs SVG`);
  });

  /* Kiểm lại p2: 56 / 7 = 8 */
  const p2 = L.steps.practice.questions.find((q) => q.id === 'm3fu-p2');
  assert.equal(p2.answer, 56 / 7);

  /* Kiểm lại p3: 128 + 75 = 203 */
  const p3 = L.steps.practice.questions.find((q) => q.id === 'm3fu-p3');
  assert.equal(p3.answer, 128 + 75);

  /* Kiểm lại p5: 63 / 7 = 9 */
  const p5 = L.steps.practice.questions.find((q) => q.id === 'm3fu-p5');
  const p5Right = p5.options.find((o) => o.correct);
  assert.ok(p5Right.text.vi.includes(String(63 / 7)));

  /* Kiểm lại a1: 60 - 25 = 35 */
  const a1 = L.steps.apply.questions.find((q) => q.id === 'm3fu-a1');
  const a1Right = a1.options.find((o) => o.correct);
  assert.ok(a1Right.text.vi.includes(String(60 - 25)));

  /* Kiểm lại a2: (40 - 15) / 5 = 5 */
  const a2 = L.steps.apply.questions.find((q) => q.id === 'm3fu-a2');
  const a2Right = a2.options.find((o) => o.correct);
  assert.ok(a2Right.text.vi.includes(String((40 - 15) / 5)));
});

test('m3-find-unknown: version >= 2 and Rule 91 SVG text fits boxes', () => {
  const { KL } = load({ lessons: [ID] });
  const L = KL.lessons[ID];
  assert.equal(L.version, 3);
  function checkSvg(svg) {
    const num = (s, k) => {
      const m = s.match(new RegExp(k + '="([\\d.]+)"'));
      return m ? +m[1] : null;
    };
    const rects = [...svg.matchAll(/<rect\b([^>]*)\/?>/g)].map((m) => ({
      x: num(m[1], 'x') || 0, y: num(m[1], 'y') || 0,
      w: num(m[1], 'width') || 0, h: num(m[1], 'height') || 0
    })).filter((r) => r.w > 0 && r.w < 380 && r.h > 10);
    const bad = [];
    for (const m of svg.matchAll(/<text\b([^>]*)>([\s\S]*?)<\/text>/g)) {
      const x = num(m[1], 'x'), y = num(m[1], 'y');
      const fs = num(m[1], 'font-size') || 16;
      const isEn = /class="[^"]*\ben\b/.test(m[1]) || /<tspan[^>]*class="[^"]*\ben\b/.test(m[2]);
      const raw = m[2].replace(/<[^>]+>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').trim();
      if (x == null || y == null || !raw) continue;
      const boxes = rects.filter((r) => x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h + 8)
        .sort((a, b) => a.w * a.h - b.w * b.h);
      if (!boxes.length) continue;
      const est = raw.length * 0.55 * fs * (isEn ? 0.8 : 1);
      if (est >= boxes[0].w - 16) bad.push({ raw, fs, w: boxes[0].w, est });
    }
    return bad;
  }
  const badSynth = checkSvg('<svg viewBox="0 0 400 200"><rect x="10" y="10" width="80" height="40"/><text x="50" y="36" font-size="20">Nhãn quá dài tràn khung</text></svg>');
  assert.ok(badSynth.length > 0, 'negative self-test must catch overflowing box');
  const svgs = [];
  (function walk(o) {
    if (!o) return;
    if (typeof o === 'string') { if (o.includes('<svg')) svgs.push(o); return; }
    if (Array.isArray(o)) o.forEach(walk);
    else if (typeof o === 'object') Object.values(o).forEach(walk);
  })(L);
  assert.ok(svgs.length > 0);
  for (const s of svgs) assert.deepEqual(checkSvg(s), []);
});

test('m3-find-unknown: every explore task reaches ctx.done once, only after the right inverse is checked', () => {
  const { KL } = load({ lessons: [ID] });
  const W = KL.widgets[WIDGET];
  const w = mountHtmlWidget(W);
  assert.deepEqual(w.calls, [], 'mounting reports nothing');
  w.press('data-check', 1);
  assert.deepEqual(w.calls, [], 'checking with nothing chosen is not enough');

  /* subtraction and division need both of their unknowns */
  const after = { addend: ['t-add'], minuend: [], subtrahend: ['t-sub'], factor: ['t-mul'], dividend: [], divisor: ['t-div'] };
  const want = [];
  W.model.items().forEach((it, i) => {
    w.press('data-idx', i).press('data-choice', it.choices.find((c) => c.id !== it.correctChoiceId).id).press('data-check', 1);
    assert.deepEqual(w.calls, want, it.id + ': a wrong choice reports nothing');
    w.press('data-choice', it.correctChoiceId);
    assert.deepEqual(w.calls, want, it.id + ': choosing without Check reports nothing');
    w.press('data-check', 1, 2);
    want.push(...after[it.id]);
    assert.deepEqual(w.calls, want, it.id);
  });
  assert.deepEqual(w.calls, Array.from(KL.lessons[ID].steps.explore.tasks, (t) => t.id), 'all lesson tasks, each once');
});
