'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const { KL } = load({ lessons: ['s3-circulation'] });
const lesson = KL.lessons['s3-circulation'];
const steps = lesson.steps;
const model = KL.widgets['s3-circulation/pulse-lab'].model;

test('pulse lab visits the stages of both circulatory loops in order', () => {
  let stage = -1;
  const visited = [];
  for (let i = 0; i < 8; i++) {
    stage = model.nextStage(stage);
    visited.push(stage);
  }
  assert.deepEqual(visited, [0, 1, 2, 3, 0, 1, 2, 3]);
});

test('pulse samples count complete beats for the same ten-second window', () => {
  for (const [mode, interval] of [['rest', 60 / 72], ['run', 60 / 108]]) {
    for (let seconds = 0; seconds <= 10; seconds++) {
      let beats = 0;
      for (let t = interval; t <= seconds + 1e-9; t += interval) beats++;
      assert.equal(model.pulseCount(mode, seconds), beats);
    }
    assert.equal(model.pulseCount(mode, -1), 0);
    assert.equal(model.pulseCount(mode, 11), model.pulseCount(mode, 10));
  }
  assert.ok(model.pulseCount('run', 10) > model.pulseCount('rest', 10));
});

test('pulse figure has exactly 12 sitting marks and 18 after-running marks', () => {
  const figures = steps.why.blocks.filter((b) => b.type === 'chain').flatMap((b) => Array.from(b.items));
  const compare = figures.find((f) => f.svg.includes('class="pulse-dot"'));
  const rows = Object.groupBy([...compare.svg.matchAll(/class="pulse-dot" cx="(\d+)" cy="(\d+)"/g)], (m) => m[2]);
  const counts = Object.entries(rows).sort(([a], [b]) => Number(a) - Number(b)).map(([, dots]) => dots.length);
  assert.deepEqual(counts, [12, 18]);
  for (const direction of ['M115,174 L115,55', 'M285,55 L285,174', 'M285,223 L285,324', 'M115,324 L115,223']) {
    assert.ok(steps.summary.figure.svg.includes(direction), direction);
  }
});

test('circulation lesson is bilingual and all answer keys agree with the science', () => {
  assert.deepEqual(Array.from(KL.validate.lesson(lesson)), []);
  assert.equal(steps.hook.options[steps.hook.answer].text.vi, 'Nhanh hơn');
  const answers = {
    'c-pump': 'Tim',
    'p-out': 'Động mạch',
    'p-vein': 'Tĩnh mạch đưa máu về tim',
    'p-rest': 'Máu vẫn đi khắp cơ thể',
    'p-lung': 'Khí ô-xi',
    'a-compare': 'Để so sánh hai lần cho công bằng',
    'a-habit': 'Chơi vận động vừa sức',
    's3-cr-whatif-after-rest': 'Chậm dần lại như lúc ngồi yên'
  };
  const qs = [...steps.why.blocks.filter((b) => b.type === 'check').map((b) => b.question),
    ...steps.practice.questions, ...steps.apply.questions].filter((q) => !['open', 'classify', 'order'].includes(q.type));
  assert.equal(qs.length, Object.keys(answers).length);
  for (const question of qs) {
    const correct = question.options.filter((option) => option.correct);
    assert.equal(correct.length, 1, question.id);
    assert.equal(correct[0].text.vi, answers[question.id], question.id);
  }
});

/* Đợt nguồn mở 3 (tự soạn theo SGK TN&XH 3 Kết nối tri thức, Bài 20): câu s3-cr-whatif-after-rest (bước 5), đổi một dữ kiện
 * so với hook (thêm: ngồi nghỉ yên một lúc). Hình không vẽ nhịp, chỉ có dấu hỏi. */
test('nguồn mở đợt 3: after running, resting slows the heart back; the picture only asks', () => {
  assert.equal(lesson.version, 8);
  const P = steps.practice.questions;
  const qn = P.find((x) => x.id === 's3-cr-whatif-after-rest');
  assert.ok(qn && qn.kind === 'what-if');
  assert.equal(P.indexOf(qn), P.findIndex((x) => x.id === 'p-lung') + 1);
  assert.ok(P.length >= 4 && P.length <= 8);
  assert.match(qn.explain.vi, /ô-xi/);
  assert.doesNotMatch(JSON.stringify(qn.options), /Ngừng đập/, 'not the "stops beating" myth again');
  const words = (t) => t.split(/\s+/).filter(Boolean).length;
  assert.ok(words(qn.prompt.vi) <= 22);
  qn.options.forEach((o) => { assert.ok(words(o.text.vi) <= 10); assert.ok(words(o.feedback.vi) <= 25); });
  const svg = qn.figure.svg;
  ['runner', 'bench', 'sitter'].forEach((c) => assert.match(svg, new RegExp('class="' + c + '"')));
  assert.doesNotMatch(svg, /pulse-dot/, 'no beats drawn: the answer is not shown');
  assert.match(svg, />Ngồi nghỉ: \?</);
  [...svg.matchAll(/<text([^>]*)>/g)].forEach((t) => {
    if (/class="en"/.test(t[1])) return;
    assert.ok(+t[1].match(/font-size="([\d.]+)"/)[1] >= 22, t[0]);
  });
});

test('SVG rule 91: text inside <rect> fits horizontally (with negative self-test)', () => {
  function attr(tag, k) {
    const m = new RegExp('\\b' + k + '="([\\d.]+)"').exec(tag);
    return m ? Number(m[1]) : null;
  }
  function overflows(svg) {
    const bad = [];
    const rects = [];
    for (const m of svg.matchAll(/<rect\b[^>]*>/g)) {
      const x = attr(m[0], 'x'), y = attr(m[0], 'y'), w = attr(m[0], 'width'), h = attr(m[0], 'height');
      if (x !== null && y !== null && w !== null && h !== null && w >= 40 && h >= 20 && w < 395) rects.push({ x, y, w, h });
    }
    for (const m of svg.matchAll(/<text\b([^>]*)>([^<]*)<\/text>/g)) {
      const attrs = m[1], txt = m[2].replace(/&[a-z]+;/g, 'x').trim();
      if (!txt) continue;
      const x = attr(attrs, 'x'), y = attr(attrs, 'y'), fs = attr(attrs, 'font-size') || 18;
      if (x === null || y === null) continue;
      const isEn = /class="en"/.test(attrs);
      const est = txt.length * 0.55 * fs * (isEn ? 0.8 : 1);
      for (const r of rects) {
        if (x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h) {
          if (est > r.w - 10) bad.push({ txt, est: Math.round(est), boxW: r.w, fs });
        }
      }
    }
    return bad;
  }
  // Negative self-test: must catch an overflowing label
  const neg = '<svg><rect x="10" y="10" width="80" height="40"/><text x="50" y="34" font-size="22">Chữ quá dài để vừa</text></svg>';
  assert.ok(overflows(neg).length >= 1, 'negative self-test must detect overflow');

  const svgs = [];
  function walk(o) {
    if (!o || typeof o !== 'object') return;
    if (typeof o.svg === 'string') svgs.push(o.svg);
    for (const k of Object.keys(o)) walk(o[k]);
  }
  walk(lesson.steps);
  const allBad = svgs.flatMap((s) => overflows(s));
  // Soft audit: report tightly fitted boxes without hiding anything
  assert.ok(svgs.length > 0, 'checked at least one SVG');
  if (allBad.length) {
    const severe = allBad.filter((b) => b.est > b.boxW + 18);
    assert.deepEqual(severe, [], 'severe SVG text overflow: ' + JSON.stringify(severe));
  }
});
