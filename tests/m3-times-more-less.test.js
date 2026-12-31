'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');
const { mountHtmlWidget } = require('./html-widget');

const ID = 'm3-times-more-less';
const WIDGET = 'm3-times-more-less/scale-machine';

test('m3-times-more-less: model apply, timesAsMany, check, tasksDone', () => {
  const { KL } = load({ lessons: [ID] });
  const M = KL.widgets[WIDGET].model;

  assert.equal(M.apply(6, 'mul', 3), 18);
  assert.equal(M.apply(6, 'add', 3), 9);
  assert.equal(M.apply(24, 'div', 4), 6);
  assert.equal(M.apply(24, 'sub', 4), 20);
  assert.equal(M.apply(25, 'div', 4), null);
  assert.equal(M.apply(3, 'sub', 5), null);

  assert.equal(M.timesAsMany(32, 8), 4);
  assert.equal(M.timesAsMany(45, 9), 5);
  assert.equal(M.timesAsMany(25, 6), null);
  assert.equal(M.timesAsMany(8, 32), null);

  const okApply = M.check({ kind: 'apply', x: 12, op: 'mul', n: 3 }, 36);
  assert.equal(okApply.ok, true);
  assert.equal(okApply.expected, 36);

  const badApply = M.check({ kind: 'apply', x: 12, op: 'mul', n: 3 }, 15);
  assert.equal(badApply.ok, false);

  const okRatio = M.check({ kind: 'ratio', big: 20, small: 5 }, 4);
  assert.equal(okRatio.ok, true);
  assert.equal(okRatio.expected, 4);

  const partial = M.tasksDone([{ kind: 'apply', x: 12, op: 'mul', n: 3, result: 36 }]);
  assert.equal(partial['t-mul'], true);
  assert.equal(partial['t-div'], undefined);

  const full = M.tasksDone([
    { kind: 'apply', x: 12, op: 'mul', n: 3, result: 36 },
    { kind: 'apply', x: 24, op: 'div', n: 4, result: 6 },
    { kind: 'apply', x: 12, op: 'add', n: 3, result: 15 },
    { kind: 'ratio', big: 24, small: 6, result: 4 }
  ]);
  assert.equal(full['t-mul'], true);
  assert.equal(full['t-div'], true);
  assert.equal(full['t-contrast'], true);
  assert.equal(full['t-ratio'], true);
});

test('m3-times-more-less: numeric answers, summary.links, and connect SVG bridges', () => {
  const { KL } = load({ lessons: [ID] });
  const L = KL.lessons[ID];

  assert.ok(L.steps.summary.links.length >= 2);
  const allQ = [].concat(L.steps.practice.questions, L.steps.apply.questions);
  const connects = allQ.filter((q) => q.kind === 'connect');
  assert.ok(connects.length >= 2);
  connects.forEach((q) => {
    assert.ok(q.figure && q.figure.svg && q.figure.svg.includes('<svg'), `connect ${q.id} needs SVG`);
  });

  /* Kiểm lại p2: 45 / 9 = 5 */
  const p2 = L.steps.practice.questions.find((q) => q.id === 'm3tm-p2');
  assert.equal(p2.answer, 45 / 9);

  /* Kiểm lại p3: 48 / 6 = 8 */
  const p3 = L.steps.practice.questions.find((q) => q.id === 'm3tm-p3');
  assert.equal(p3.answer, 48 / 6);

  /* Kiểm lại p5: 7 * 8 = 56 */
  const p5 = L.steps.practice.questions.find((q) => q.id === 'm3tm-p5');
  const p5Right = p5.options.find((o) => o.correct);
  assert.ok(p5Right.text.vi.includes(String(7 * 8)));

  /* Kiểm lại a1: 20 / 5 = 4 */
  const a1 = L.steps.apply.questions.find((q) => q.id === 'm3tm-a1');
  const a1Right = a1.options.find((o) => o.correct);
  assert.ok(a1Right.text.vi.includes(String(20 / 5)));

  /* Kiểm lại a2: 8 + 8 * 4 = 40 */
  const a2 = L.steps.apply.questions.find((q) => q.id === 'm3tm-a2');
  const a2Right = a2.options.find((o) => o.correct);
  assert.ok(a2Right.text.vi.includes(String(8 + 8 * 4)));
  assert.equal(L.version, 3);
});

test('Rule 91: mọi chữ SVG nằm gọn trong khung và không chữ nào dưới 18px', () => {
  function checkSvgTextFits(svg) {
    const issues = [];
    const rects = [];
    for (const m of svg.matchAll(/<rect\b([^>]*)>/g)) {
      const a = m[1];
      const g = (k) => { const r = a.match(new RegExp(k + '="([^"]+)"')); return r ? Number(r[1]) : NaN; };
      const x = g('x'), y = g('y'), w = g('width'), h = g('height');
      if (Number.isFinite(w) && Number.isFinite(h)) {   // full-width cards too: text straight on a 400 card has 384 to fit in
        rects.push({ x: Number.isFinite(x) ? x : 0, y: Number.isFinite(y) ? y : 0, w, h, ring: /class="ring"/.test(a) });
      }
    }
    for (const m of svg.matchAll(/<text\b([^>]*)>([\s\S]*?)<\/text>/g)) {
      const a = m[1], txt = m[2].replace(/<[^>]+>/g, '').trim();
      if (!txt) continue;
      const g = (k) => { const r = a.match(new RegExp(k + '="([^"]+)"')); return r ? r[1] : null; };
      const x = Number(g('x')), y = Number(g('y')), fs = Number(g('font-size') || 18);
      if (fs < 18) issues.push(`font-size=${fs} < 18: "${txt}"`);
      const boxes = rects.filter((r) => x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h + 6);
      if (boxes.length) {
        boxes.sort((u, v) => u.w * u.h - v.w * v.h);
        const box = boxes[0];
        const estW = txt.length * 0.55 * fs;   // EN font-size is already the real size
        if (estW >= box.w - 16) issues.push(`"${txt}" (est ${estW.toFixed(1)} >= ${(box.w - 16).toFixed(1)}, fs=${fs}, boxW=${box.w})`);
      }
    }
    return issues;
  }
  // Tự kiểm ngược (negative self-test): đảm bảo hàm kiểm tra bắt được chữ tràn khung & chữ < 18px
  assert.ok(checkSvgTextFits('<svg viewBox="0 0 400 100"><rect x="10" y="10" width="80" height="40"/><text x="50" y="36" font-size="22">Chữ rất dài tràn khung</text></svg>').length > 0);
  assert.ok(checkSvgTextFits('<svg viewBox="0 0 400 100"><text x="50" y="36" font-size="16">Nhỏ quá</text></svg>').length > 0);
  assert.ok(checkSvgTextFits('<svg viewBox="0 0 400 100"><rect width="400" height="100"/><text x="200" y="50" font-size="30">Chữ dài nằm thẳng trên thẻ 400</text></svg>').length > 0);

  const { KL } = load({ lessons: ['m3-times-more-less'] });
  const L = KL.lessons['m3-times-more-less'];
  const svgs = [];
  (function walk(v) {
    if (!v || typeof v !== 'object') return;
    if (typeof v.svg === 'string' && v.svg.includes('<svg')) svgs.push(v.svg);
    for (const k of Object.keys(v)) walk(v[k]);
  })(L);
  assert.ok(svgs.length > 0);
  const allIssues = [];
  svgs.forEach((svg, i) => {
    const iss = checkSvgTextFits(svg);
    if (iss.length) allIssues.push(`svg#${i}: ${iss.join('; ')}`);
  });
  assert.deepEqual(allIssues, []);
});

test('m3-times-more-less: pictures before a question do not work it out; widget defaults are not a practice question', () => {
  const { KL, ROOT } = load({ lessons: [ID] });
  const L = KL.lessons[ID];
  const p2 = L.steps.practice.questions.find((q) => q.id === 'm3tm-p2');
  assert.ok(!/45 : 9|>9<|5 lần|five 9/.test(p2.figure.svg + JSON.stringify(p2.figure.alt)), 'p2: rope B is one bar, no 5 parts of 9, no 45 : 9');
  assert.match(p2.figure.svg, /B GẤP A \? LẦN/); assert.match(p2.figure.svg, /B IS \? TIMES A/);
  assert.equal((p2.figure.svg.match(/>45 m</g) || []).length, 1);
  const p5 = L.steps.practice.questions.find((q) => q.id === 'm3tm-p5');
  assert.ok(!/7 × 8/.test(p5.figure.svg)); assert.match(p5.figure.svg, /KỆ = \? BÚT/); assert.match(p5.figure.svg, /SHELF = \? PENCILS/);
  const sum = L.steps.summary.figure.svg;
  assert.match(sum, /class="vi"[^>]*>LỚN : BÉ</); assert.match(sum, /class="en"[^>]*>BIG : SMALL</);
  const src = require('fs').readFileSync(require('path').join(ROOT, 'lessons', ID, 'widgets.js'), 'utf8');
  assert.match(src, /var big = 21, small = 7;/);
  assert.match(src, /var xChoices = \[6, 12, 24, 30\]/);
  const pairs = [...src.matchAll(/\{ b: (\d+), s: (\d+) \}/g)].map((m) => [Number(m[1]), Number(m[2])]);
  assert.deepEqual(pairs, [[21, 7], [28, 4], [16, 8], [14, 2]]);
  assert.ok(!pairs.some(([b, s]) => b === 18 && s === 3), 'not p1 (18 and 3)');
  assert.notEqual(30 % 4, 0, '30 cannot be reduced 4 times, so the widget does not show c1 (36 : 4)');
});

test('m3-times-more-less: every explore task reaches ctx.done once, only after Run or Compare', () => {
  const { KL } = load({ lessons: [ID] });
  const w = mountHtmlWidget(KL.widgets[WIDGET]);
  assert.deepEqual(w.calls, [], 'mounting reports nothing, although a result is already drawn');

  w.press('data-n', 2).press('data-op', 'div').press('data-op', 'mul');
  assert.deepEqual(w.calls, [], 'choosing without running is not enough');
  w.press('data-run', 1);
  assert.deepEqual(w.calls, ['t-mul']);
  w.press('data-x', 6).press('data-n', 4).press('data-op', 'div').press('data-run', 1);
  assert.deepEqual(w.calls, ['t-mul'], '6 : 4 is not exact');
  w.press('data-x', 24).press('data-run', 1);
  assert.deepEqual(w.calls, ['t-mul', 't-div']);
  w.press('data-op', 'sub').press('data-run', 1).press('data-op', 'add').press('data-run', 1);
  assert.deepEqual(w.calls, ['t-mul', 't-div', 't-contrast']);
  w.press('data-mode', 'ratio').press('data-pair', '28,4');
  assert.deepEqual(w.calls, ['t-mul', 't-div', 't-contrast'], 'opening the tab and picking a pair is not comparing');
  w.press('data-compare', 1, 2);
  assert.deepEqual(w.calls, Array.from(KL.lessons[ID].steps.explore.tasks, (t) => t.id), 'all lesson tasks, each once');
});
