'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');
const { mountHtmlWidget } = require('./html-widget');

const ID = 'm3-two-step';
const WIDGET = 'm3-two-step/two-step-builder';

test('m3-two-step: model problems, step1, step2, check, tasksDone', () => {
  const { KL } = load({ lessons: [ID] });
  const M = KL.widgets[WIDGET].model;

  const probs = M.problems();
  assert.equal(probs.length, 4);

  const expected = [
    { id: 'p-more', r1: 17, r2: 29 },
    { id: 'p-times', r1: 24, r2: 32 },
    { id: 'p-less', r1: 26, r2: 61 },
    { id: 'p-share', r1: 24, r2: 6 }
  ];

  probs.forEach((p, i) => {
    assert.equal(p.id, expected[i].id);
    const r1 = M.step1(p);
    const r2 = M.step2(p, r1);
    assert.equal(r1, expected[i].r1);
    assert.equal(r2, expected[i].r2);

    const good = M.check(p, { subQId: p.correctSubQ, op1Id: p.correctOp1Id, op2Id: p.correctOp2Id });
    assert.equal(good.ok, true);
    assert.equal(good.expectedR1, expected[i].r1);
    assert.equal(good.expectedR2, expected[i].r2);

    const badSub = M.check(p, { subQId: 'wrong', op1Id: p.correctOp1Id, op2Id: p.correctOp2Id });
    assert.equal(badSub.ok, false);
    assert.equal(badSub.subQOk, false);
  });

  const partial = M.tasksDone(['p-more', 'p-times']);
  assert.equal(partial['t-more'], true);
  assert.equal(partial['t-times'], true);
  assert.equal(partial['t-less'], undefined);

  const full = M.tasksDone(['p-more', 'p-times', 'p-less', 'p-share']);
  assert.equal(Object.keys(full).length, 4);
});

test('m3-two-step: numeric answers, summary.links, and connect SVG bridges', () => {
  const { KL } = load({ lessons: [ID] });
  const L = KL.lessons[ID];

  assert.ok(L.steps.summary.links.length >= 2);
  const allQ = [].concat(L.steps.practice.questions, L.steps.apply.questions);
  const connects = allQ.filter((q) => q.kind === 'connect');
  assert.ok(connects.length >= 2);
  connects.forEach((q) => {
    assert.ok(q.figure && q.figure.svg && q.figure.svg.includes('<svg'), `connect ${q.id} needs SVG`);
  });

  /* Kiểm lại câu m3ts-p3: 25 + (25 - 7) = 43 */
  const p3 = L.steps.practice.questions.find((q) => q.id === 'm3ts-p3');
  assert.equal(p3.answer, 25 + (25 - 7));

  /* Kiểm lại câu m3ts-p5: 28 + 28 : 4 = 35 (không trùng p4 "gấp 3 lần", không trùng a1 = 40) */
  const p5 = L.steps.practice.questions.find((q) => q.id === 'm3ts-p5');
  const p5Right = p5.options.find((o) => o.correct);
  assert.equal(p5Right.text.vi, String(28 + 28 / 4) + ' cây.');
  assert.equal(p5.options.indexOf(p5Right), 1);
  assert.deepEqual(Array.from(p5.options, (o) => o.text.vi), ['7 cây.', '35 cây.', '52 cây.']);
  assert.deepEqual([28 / 4, 28 + (28 - 4)], [7, 52]);
  assert.notEqual(28 + 28 / 4, 16 + (16 + 8));
  assert.ok(!/>7<|>35<|gấp/.test(p5.figure.svg), 'the p5 picture does not show Team 2 or the total');

  /* Kiểm lại câu m3ts-a1: 16 + (16 + 8) = 40 */
  const a1 = L.steps.apply.questions.find((q) => q.id === 'm3ts-a1');
  const a1Right = a1.options.find((o) => o.correct);
  assert.ok(a1Right.text.vi.includes(String(16 + (16 + 8))));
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
  assert.ok(checkSvgTextFits('<svg viewBox="0 0 400 100"><rect x="10" y="10" width="80" height="40"/><text x="50" y="36" font-size="22">Chữ rất dài tràn khung</text></svg>').length > 0);
  assert.ok(checkSvgTextFits('<svg viewBox="0 0 400 100"><text x="50" y="36" font-size="16">Nhỏ quá</text></svg>').length > 0);
  assert.ok(checkSvgTextFits('<svg viewBox="0 0 400 100"><rect width="400" height="100"/><text x="200" y="50" font-size="30">Chữ dài nằm thẳng trên thẻ 400</text></svg>').length > 0);

  const { KL } = load({ lessons: ['m3-two-step'] });
  const L = KL.lessons['m3-two-step'];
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

test('m3-two-step: a2 is not the widget sharing problem (18 + 6, : 4)', () => {
  const { KL } = load({ lessons: [ID] });
  const L = KL.lessons[ID];
  const a2 = L.steps.apply.questions.find((q) => q.id === 'm3ts-a2');
  const right = a2.options.find((o) => o.correct);
  assert.equal(right.text.vi, '(15 + 13) : 4'); assert.equal(right.text.en, '(15 + 13) ÷ 4');
  assert.deepEqual(Array.from(a2.options, (o) => o.text.vi), ['(15 + 13) : 4', '15 + 13 : 4', '(15 − 13) : 4']);
  assert.equal((15 + 13) / 4, 7);
  assert.match(a2.figure.svg, /1\) 15 \+ 13 = 28/); assert.match(a2.figure.svg, /2\) 28 : 4 = \?/);
  assert.ok(!/>[^<]*\b(18|24)\b/.test(a2.figure.svg) && !/\b(18|24)\b/.test(JSON.stringify(a2.prompt)), 'no numbers of the widget problem p-share');
  const share = KL.widgets['m3-two-step/two-step-builder'].model.problems().find((p) => p.id === 'p-share');
  assert.notDeepEqual([share.a, share.b, share.c], [15, 13, 4]);
});

test('m3-two-step: every explore task reaches ctx.done once, only after a fully correct check', () => {
  const { KL } = load({ lessons: [ID] });
  const W = KL.widgets[WIDGET], tasks = Array.from(KL.lessons[ID].steps.explore.tasks, (t) => t.id);
  const w = mountHtmlWidget(W);
  assert.deepEqual(w.calls, [], 'mounting reports nothing');
  w.press('data-check', 1);
  assert.deepEqual(w.calls, [], 'checking with nothing chosen is not enough');

  const want = [];
  W.model.problems().forEach((p, i) => {
    const wrong2 = p.op2Choices.find((c) => c.id !== p.correctOp2Id).id;
    w.press('data-prob', i).press('data-sub', p.correctSubQ).press('data-op1', p.correctOp1Id).press('data-op2', wrong2).press('data-check', 1);
    assert.deepEqual(w.calls, want, p.id + ': a wrong step 2 reports nothing');
    w.press('data-op2', p.correctOp2Id);
    assert.deepEqual(w.calls, want, p.id + ': the right choices without Check report nothing');
    w.press('data-check', 1, 2);
    want.push(p.taskId);
    assert.deepEqual(w.calls, want, p.id + ': reported once');
  });
  assert.deepEqual(w.calls, tasks, 'all lesson tasks, each once');
});
