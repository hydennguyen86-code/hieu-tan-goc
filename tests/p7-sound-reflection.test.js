/* [rewrite-r1] Models of lessons/p7-sound-reflection/widgets.js (echo lab and sonar) and key lesson numbers. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const { KL } = load({ lessons: ['p7-sound-reflection'] });
const m = KL.widgets['p7-sound-reflection/echo-lab'].model;
const sm = KL.widgets['p7-sound-reflection/sonar'].model;
const close = (a, b, eps) => assert.ok(Math.abs(a - b) < (eps || 1e-9), a + ' != ' + b);

test('the reflected path has two legs: t = 2d / v', () => {
  close(m.path(17), 34);
  close(m.delay(17), 0.1);
  close(m.delay(85), 0.5);          // c-delay
  close(m.delay(2), 4 / 340);       // hook bedroom: about 0.012 s
  close(m.distance(0.6), 102);      // p-well
});

test('delay grows in proportion to distance (twice as far, twice as late, not four times)', () => {
  [5, 10, 15, 20, 30].forEach((d) => close(m.delay(2 * d) / m.delay(d), 2, 1e-12));
});

test('surface changes strength only, never the delay', () => {
  [3, 12, 20, 40].forEach((d) => {
    const delays = m.SURFACES.map((s) => m.delay(d));
    delays.forEach((t) => close(t, delays[0]));
    assert.ok(m.strength(d, 'tile') > m.strength(d, 'curtain'));
    assert.ok(m.strength(d, 'curtain') > m.strength(d, 'foam'));
    assert.ok(m.SURFACES.every((s) => s.R > 0 && s.R < 1));
  });
});

test('a reflection weakens with distance (spreading)', () => {
  for (let d = 1; d < 60; d += 1) assert.ok(m.levelDb(d + 1, 'tile') < m.levelDb(d, 'tile'));
  assert.ok(m.faint(60, 'foam') && !m.faint(20, 'tile'));
});

test('echo bands: textbook mark 1/15 s near 11.3 m, 0.1 s at 17 m', () => {
  close(m.minDistance(1 / 15), 340 / 30);
  assert.equal(m.band(2), 'blend');
  assert.equal(m.band(11), 'blend');
  assert.equal(m.band(11.5), 'edge');
  assert.equal(m.band(16.5), 'edge');
  assert.equal(m.band(17), 'echo');
  assert.equal(m.band(30), 'echo');
  // the slider (1 to 60 m, step 0.5) passes through all three bands, so the threshold task is reachable
  const bands = new Set();
  for (let d = m.D_MIN; d <= m.D_MAX; d += 0.5) bands.add(m.band(d));
  assert.equal([...bands].sort().join(','), 'blend,echo,edge');
});

test('sonar: depth = 1500 x t / 2, with feedback for the classic slips', () => {
  close(sm.roundTrip(1500), 2);     // c-sonar
  close(sm.depth(0.8), 600);        // a-depth
  sm.DEPTHS.forEach((h) => close(sm.depth(sm.roundTrip(h)), h));
  assert.equal(sm.judge(600, 600), 'ok');
  assert.equal(sm.judge(1200, 600), 'double');
  assert.equal(sm.judge(136, 600), 'air');
  assert.equal(sm.judge(999, 600), 'off');
});

test('lesson keeps the semester-review questions as mcq and has the required parts', () => {
  const s = KL.lessons['p7-sound-reflection'].steps;
  const scored = [...s.practice.questions, ...s.apply.questions];
  ['p-close', 'p-surface'].forEach((id) => assert.equal(scored.find((q) => q.id === id).type, 'mcq'));
  assert.ok(s.why.blocks.filter((bk) => bk.type === 'callout' && bk.kind === 'myth').length >= 2);
  assert.ok(s.why.blocks.some((bk) => bk.type === 'callout' && bk.kind === 'model'));
  assert.equal(s.explore.tasks.map((t) => t.id).join(','), 'near,threshold,double,surface,listen');
  const nums = scored.filter((q) => q.type === 'numeric');
  assert.equal(nums.find((q) => q.id === 'p-well').answer, m.distance(0.6));
  assert.equal(nums.find((q) => q.id === 'a-depth').answer, sm.depth(0.8));
});

/* Đợt nguồn mở 3 (OpenSciEd MS v2.0 đơn vị 8.2, chỉ lấy ý): câu rèm dày và câu phòng trống. */
const viFontsAtLeast18 = (svg) => [...svg.matchAll(/<text([^>]*)>/g)].forEach((t) => {
  if (/class="en"/.test(t[1])) return;
  assert.ok(+t[1].match(/font-size="([\d.]+)"/)[1] >= 18, t[0]);
});
test('nguồn mở đợt 3: echo spike at 118 ms on the 1.5 px/ms scale, curtain row only asks', () => {
  const L = KL.lessons['p7-sound-reflection'], s = L.steps;
  assert.ok(L.version >= 5);
  close(m.delay(20) * 1000, 117.6, 0.1);
  assert.equal(Math.round(m.delay(20) * 1000), 118);
  const q = s.practice.questions.find((x) => x.id === 'p7-sr-whatif-curtain-wall');
  assert.ok(q && q.kind === 'what-if');
  assert.match(q.options.find((o) => o.correct).text.vi, /118 ms/);
  const svg = q.figure.svg;
  const echo = svg.match(/class="sr-echo" data-ms="(\d+)"><rect x="([\d.]+)" y="[\d.]+" width="(\d+)"/);
  assert.equal(+echo[1], 118);
  const clap = [...svg.matchAll(/<rect x="([\d.]+)" y="[\d.]+" width="6" height="34" fill="#2563eb"/g)].map((x) => +x[1] + 3);
  assert.equal(clap.length, 2, 'two claps');
  close(+echo[2] + 3 - clap[0], 118 * 1.5, 1e-9);
  assert.equal((svg.match(/class="sr-echo"/g) || []).length, 1, 'curtain row has no echo spike');
  assert.equal((svg.match(/>20 m</g) || []).length, 2, 'same distance in both rows');
  const room = s.apply.questions.find((x) => x.id === 'p7-sr-apply-empty-room');
  assert.ok(room && room.kind === 'real-world');
  [q, room].forEach((x) => assert.equal(x.options.filter((o) => o.correct).length, 1, x.id));
  [svg, room.figure.svg].forEach(viFontsAtLeast18);
  assert.ok(s.practice.questions.length <= 8);
});

test('version bump and Rule 91 SVG layout (viewBox <= 400, font >= 18, no text overflow)', () => {
  const L = KL.lessons['p7-sound-reflection'];
  assert.equal(L.version, 6);
  function checkSvg(svg, label) {
    const vb = svg.match(/viewBox="([\d.-]+)\s+([\d.-]+)\s+([\d.-]+)\s+([\d.-]+)"/);
    assert.ok(vb, label + ': missing viewBox');
    const vbW = +vb[3];
    assert.ok(vbW <= 400, label + ': viewBox width ' + vbW + ' > 400');
    const rects = [...svg.matchAll(/<rect\b([^>]*)\/?>/g)].map((m) => {
      const a = m[1];
      return {
        x: +(a.match(/\bx="([\d.-]+)"/)?.[1] || 0),
        y: +(a.match(/\by="([\d.-]+)"/)?.[1] || 0),
        w: +(a.match(/\bwidth="([\d.-]+)"/)?.[1] || 0),
        h: +(a.match(/\bheight="([\d.-]+)"/)?.[1] || 0)
      };
    }).filter((r) => r.w > 0 && r.h > 0 && !(r.x === 0 && r.y === 0 && r.w >= vbW - 2));
    for (const m of svg.matchAll(/<text\b([^>]*)>([\s\S]*?)<\/text>/g)) {
      const a = m[1], txt = m[2].replace(/<[^>]+>/g, '').trim();
      if (!txt) continue;
      const fs = +(a.match(/font-size="([\d.]+)"/)?.[1] || 0);
      assert.ok(fs >= 18, label + ': font-size ' + fs + ' < 18 on "' + txt + '"');
      const x = +(a.match(/\bx="([\d.-]+)"/)?.[1] || 0);
      const y = +(a.match(/\by="([\d.-]+)"/)?.[1] || 0);
      const enc = rects.filter((r) => x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h + fs * 0.5)
        .sort((p, q) => p.w * p.h - q.w * q.h)[0];
      const box = enc || { x: 0, w: vbW };
      const boxW = box.w;
      const est = txt.length * 0.55 * fs;
      assert.ok(est < boxW - 16, label + ': text overflow est=' + est.toFixed(1) + ' >= ' + (boxW - 16) + ' "' + txt + '"');
      const anchor = a.match(/text-anchor="(start|middle|end)"/)?.[1] || 'start';
      const L = anchor === 'middle' ? x - est / 2 : anchor === 'end' ? x - est : x;
      const R = L + est;
      assert.ok(L >= box.x + 8 && R <= box.x + box.w - 8, label + ': text off its box L=' + L.toFixed(1) + ' R=' + R.toFixed(1) + ' allowed [' + (box.x + 8) + ', ' + (box.x + box.w - 8) + '] "' + txt + '"');
    }
  }
  const svgs = [];
  (function walk(o, p) {
    if (!o || typeof o !== 'object') return;
    if (typeof o.svg === 'string') svgs.push({ p, svg: o.svg });
    for (const [k, v] of Object.entries(o)) if (k !== 'svg') walk(v, p ? p + '.' + k : k);
  })(L, '');
  assert.ok(svgs.length > 0, 'lesson must have SVGs');
  svgs.forEach(({ p, svg }) => checkSvg(svg, p));
  assert.throws(() => checkSvg('<svg viewBox="0 0 400 100"><rect x="10" y="10" width="120" height="60"/><text x="70" y="45" font-size="18">Text qua dai cho hop 120 px</text></svg>', 'neg'));
  // off-centre middle-anchored line: narrow enough for the box, but its right end sticks out of it
  assert.throws(() => checkSvg('<svg viewBox="0 0 400 100"><rect x="10" y="10" width="200" height="60"/><text x="190" y="45" text-anchor="middle" font-size="18">Off centre line</text></svg>', 'neg-offcentre'));
  assert.doesNotThrow(() => checkSvg('<svg viewBox="0 0 400 100"><rect x="10" y="10" width="200" height="60"/><text x="110" y="45" text-anchor="middle" font-size="18">Off centre line</text></svg>', 'pos-centred'));
  // no box: the viewBox is the box, so an end-anchored line too close to the left edge fails
  assert.throws(() => checkSvg('<svg viewBox="0 0 400 100"><text x="100" y="45" text-anchor="end" font-size="18">Too far left line</text></svg>', 'neg-vb'));
});
