'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');
const { mountHtmlWidget } = require('./html-widget');

const ID = 'm3-midpoint';
const WIDGET = 'm3-midpoint/find-midpoint';

test('m3-midpoint: model between, midpoint, isMidpoint, distances, status, tasksDone', () => {
  const { KL } = load({ lessons: [ID] });
  const M = KL.widgets[WIDGET].model;

  const segs = M.segments();
  assert.equal(segs.length, 3);
  assert.equal(segs[0].length, 10);
  assert.equal(segs[1].length, 10);
  assert.equal(segs[2].length, 6);

  /* between */
  assert.equal(M.between(2, 4, 10), true);
  assert.equal(M.between(2, 6, 10), true);
  assert.equal(M.between(2, 2, 10), false);
  assert.equal(M.between(2, 11, 10), false);
  assert.equal(M.between(2, 6, 10, false), false);

  /* midpoint & isMidpoint */
  assert.equal(M.midpoint(2, 10), 6);
  assert.equal(M.midpoint(1, 13), 7);
  assert.equal(M.midpoint(4, 10), 7);

  assert.equal(M.isMidpoint(2, 6, 10), true);
  assert.equal(M.isMidpoint(2, 4, 10), false);
  assert.equal(M.isMidpoint(2, 6, 10, false), false);
  assert.equal(M.isMidpoint(1, 7, 13), true);

  /* distances & status */
  const d1 = M.distances(2, 6, 10);
  assert.equal(d1.left, 4);
  assert.equal(d1.right, 4);
  assert.equal(d1.total, 8);
  const d2 = M.distances(0, 4, 12);
  assert.equal(d2.left, 4);
  assert.equal(d2.right, 8);
  assert.equal(d2.total, 12);
  assert.equal(M.status(2, 6, 10, true), 'midpoint');
  assert.equal(M.status(2, 4, 10, true), 'between');
  assert.equal(M.status(2, 6, 10, false), 'not-collinear');
  assert.equal(M.status(2, 12, 10, true), 'outside');

  /* tasksDone */
  const partial = M.tasksDone({ testedBetween: true, foundAb8: true });
  assert.equal(partial['t-between'], true);
  assert.equal(partial['t-mid8'], true);
  assert.equal(partial['t-mid12'], undefined);

  const full = M.tasksDone({ testedBetween: true, foundAb8: true, foundCd12: true, testedOff: true });
  assert.equal(Object.keys(full).length, 4);
});

test('m3-midpoint: numeric answers, summary.links, and connect SVG bridges', () => {
  const { KL } = load({ lessons: [ID] });
  const L = KL.lessons[ID];

  assert.ok(L.steps.summary.links.length >= 2);
  const allQ = [].concat(L.steps.practice.questions, L.steps.apply.questions);
  const connects = allQ.filter((q) => q.kind === 'connect');
  assert.ok(connects.length >= 2);
  connects.forEach((q) => {
    assert.ok(q.figure && q.figure.svg && q.figure.svg.includes('<svg'), `connect ${q.id} needs SVG`);
  });

  /* Kiểm lại phép tính câu m3mp-p3 (14 / 2 = 7) và m3mp-p5 (2 + (10 - 2)/2 = 6) */
  const p3 = L.steps.practice.questions.find((q) => q.id === 'm3mp-p3');
  assert.equal(p3.answer, 14 / 2);

  const p5 = L.steps.practice.questions.find((q) => q.id === 'm3mp-p5');
  const p5Right = p5.options.find((o) => o.correct);
  assert.ok(p5Right.text.vi.includes(String(2 + (10 - 2) / 2)));

  /* Kiểm lại câu m3mp-a2 (12 / 2 = 6) */
  const a2 = L.steps.apply.questions.find((q) => q.id === 'm3mp-a2');
  const a2Right = a2.options.find((o) => o.correct);
  assert.ok(a2Right.text.vi.includes(String(12 / 2)));
});

test('m3-midpoint: version >= 2 and Rule 91 SVG text fits boxes', () => {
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

test('m3-midpoint: every explore task reaches ctx.done once, only after the child moves or lifts M', () => {
  const { KL } = load({ lessons: [ID] });
  const open = () => mountHtmlWidget(KL.widgets[WIDGET]);

  const w = open();
  assert.deepEqual(w.calls, [], 'mounting reports nothing, although M starts between A and B');
  w.press('data-seg', 1).press('data-seg', 2).press('data-seg', 0);
  assert.deepEqual(w.calls, [], 'changing the segment only is not placing M');

  w.press('data-move', 1);
  assert.deepEqual(w.calls, ['t-between']);
  w.press('data-move', 1, 2);
  assert.deepEqual(w.calls, ['t-between'], 'M at 4 cm is not the midpoint yet');
  w.press('data-move', 1);
  assert.deepEqual(w.calls, ['t-between', 't-mid8']);
  w.press('data-seg', 1).press('data-move', 1, 3);
  assert.deepEqual(w.calls, ['t-between', 't-mid8'], 'M at 8 cm is not the midpoint of CD');
  w.press('data-move', 1);
  assert.deepEqual(w.calls, ['t-between', 't-mid8', 't-mid12']);
  w.press('data-col', 1);
  assert.deepEqual(w.calls, ['t-between', 't-mid8', 't-mid12', 't-off']);
  w.press('data-col', 1).press('data-move', -1).press('data-move', 1);
  assert.deepEqual(w.calls, Array.from(KL.lessons[ID].steps.explore.tasks, (t) => t.id), 'all lesson tasks, each once');

  assert.deepEqual(open().press('data-move', -1).calls, ['t-off'], 'M on A itself is not between A and B');
  assert.deepEqual(open().press('data-seg', 2).press('data-move', 1, 2).calls, [], 'EF has no task');
});
