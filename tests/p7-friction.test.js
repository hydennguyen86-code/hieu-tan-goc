/* [Fable] Physics model of the friction lab (lessons/p7-friction/widgets.js). Example of a per-lesson test:
 * workers add tests/<lessonId>.test.js for the pure model behind each of their widgets.
 */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const { KL } = load({ lessons: ['p7-friction'] });
const m = KL.widgets['p7-friction/pull-lab'].model;
const wood1 = { surface: 'wood', mass: 1, upright: false, wheels: false };

test('static friction equals the pull until the limit', () => {
  [0.5, 1, 2.9, 3].forEach((pull) => {
    const r = m.step(wood1, { v: 0, x: 0 }, pull, 0.016);
    assert.equal(r.v, 0); assert.equal(r.friction, pull); assert.equal(r.kind, 'static'); assert.equal(r.slipped, false);
  });
  assert.equal(m.step(wood1, { v: 0, x: 0 }, 0, 0.016).kind, 'none');
});

test('beyond the limit it slips, and sliding friction is smaller than the static limit', () => {
  const r = m.step(wood1, { v: 0, x: 0 }, 3.5, 0.016);
  assert.equal(r.slipped, true); assert.equal(r.kind, 'sliding'); assert.ok(r.v > 0);
  assert.ok(r.friction < m.limit(wood1));
  m.SURFACES.forEach((s) => assert.ok(s.mk < s.ms && s.mr < s.mk, s.id));
});

test('friction scales with pressing force, not with contact area', () => {
  assert.equal(m.limit({ surface: 'wood', mass: 2 }), 2 * m.limit(wood1));
  assert.equal(m.limit({ surface: 'wood', mass: 1, upright: true }), m.limit(wood1));
  assert.ok(m.limit({ surface: 'rubber', mass: 1 }) > m.limit({ surface: 'concrete', mass: 1 }));
  assert.ok(m.limit({ surface: 'ice', mass: 1 }) < m.limit(wood1));
});

test('rolling resistance is far below sliding friction', () => {
  assert.ok(m.moving({ surface: 'wood', mass: 1, wheels: true }) < m.moving(wood1) / 5);
});

test('a sliding block with too little pull slows down and stops (never reverses)', () => {
  let st = { v: 1, x: 0 };
  for (let i = 0; i < 2000 && st.v > 0; i++) st = m.step(wood1, st, 1, 0.016);
  assert.equal(st.v, 0);
  const rest = m.step(wood1, st, 1, 0.016);
  assert.equal(rest.kind, 'static'); assert.equal(rest.friction, 1);
});

test('every slider-reachable configuration can be made to slip (pull max 30 N)', () => {
  m.SURFACES.forEach((s) => [1, 2, 3].forEach((mass) => assert.ok(m.limit({ surface: s.id, mass }) < 30, s.id + '/' + mass)));
});

/* Đợt nguồn mở 3 (OpenSciEd MS v2.0 đơn vị 8.1, chỉ lấy ý): câu kiểm dự đoán mặt kính/khăn, hình kết quả, câu nền gạch, câu thảm cao su. */
const viFontsAtLeast18 = (svg) => [...svg.matchAll(/<text([^>]*)>/g)].forEach((t) => {
  if (/class="en"/.test(t[1])) return;
  assert.ok(+t[1].match(/font-size="([\d.]+)"/)[1] >= 18, t[0]);
});
test('nguồn mở đợt 3: pull arrows drawn at 30 px/N, question figures hide the answer', () => {
  const L = KL.lessons['p7-friction'], s = L.steps;
  assert.ok(L.version >= 5);
  const all = [].concat(s.why.blocks.filter((b) => b.type === 'check').map((b) => b.question), s.practice.questions, s.apply.questions);
  const Q = (id) => all.find((x) => x.id === id);
  const pulls = (svg) => [...svg.matchAll(/class="frc-pull" data-n="([\d.]+)"><line x1="([\d.]+)"[^>]*\/><path d="M([\d.]+),/g)].map((x) => ({ n: +x[1], len: +x[3] - +x[2] }));
  const chk = Q('p7-frc-chk-predict-surface');
  assert.ok(chk && chk.kind === 'predict');
  assert.deepEqual(pulls(chk.figure.svg), [{ n: 1.5, len: 45 }]);
  assert.match(chk.figure.svg, />\? N</);
  const res = s.why.blocks.find((b) => b.type === 'figure' && /frc-pull/.test(b.svg) && b !== chk);
  assert.deepEqual(pulls(res.svg), [{ n: 1.5, len: 45 }, { n: 4, len: 120 }]);
  assert.match(res.svg, />4 N</); assert.match(res.svg, />1,5 N</);
  const tile = Q('p7-frc-whatif-smooth-tile');
  assert.ok(tile && tile.kind === 'what-if');
  assert.match(tile.figure.svg, />6 N</); assert.match(tile.figure.svg, />\? N</);
  const mat = Q('p7-frc-apply-rubber-mat');
  assert.ok(mat && mat.kind === 'real-world');
  [chk, tile, mat].forEach((q) => assert.equal(q.options.filter((o) => o.correct).length, 1, q.id));
  [chk.figure.svg, res.svg, tile.figure.svg, mat.figure.svg].forEach(viFontsAtLeast18);
});

test('p7-friction: version and SVG text fits enclosing rect (Rule 91)', () => {
  const lesson = KL.lessons['p7-friction'];
  assert.equal(lesson.version, 7);
  const checkSvg = (svg, label) => {
    const rects = [...svg.matchAll(/<rect\b([^>]*)\/?>/g)].map((m) => {
      const a = Object.fromEntries([...m[1].matchAll(/([\w-]+)="([^"]*)"/g)].map((r) => [r[1], r[2]]));
      return { x: +(a.x || 0), y: +(a.y || 0), w: +(a.width || 0), h: +(a.height || 0) };
    }).filter((r) => r.w > 0 && r.h > 0 && !(r.x === 0 && r.y === 0 && r.w >= 390));
    for (const m of svg.matchAll(/<text\b([^>]*)>([\s\S]*?)<\/text>/g)) {
      const a = Object.fromEntries([...m[1].matchAll(/([\w-]+)="([^"]*)"/g)].map((r) => [r[1], r[2]]));
      const txt = m[2].replace(/<[^>]+>/g, '').replace(/&(gt|lt|amp);/g, 'x').trim();
      if (!txt) continue;
      const x = +(a.x || 0), y = +(a.y || 0), fs = +(a['font-size'] || 18);
      const isEn = /\ben\b/.test(a.class || '');
      const box = rects.filter((r) => x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h).sort((u, v) => u.w * u.h - v.w * v.h)[0];
      if (!box) continue;
      const est = txt.length * 0.55 * fs;
      assert.ok(est < box.w - 16, `${label}: "${txt}" (${est.toFixed(1)}) >= boxW-16 (${box.w - 16})`);
    }
  };
  const svgs = [];
  (function walk(o, p) {
    if (!o || typeof o !== 'object') return;
    if (typeof o.svg === 'string') svgs.push([p, o.svg]);
    for (const k of Object.keys(o)) walk(o[k], p + '.' + k);
  })(lesson.steps, 'steps');
  assert.ok(svgs.length > 0);
  svgs.forEach(([p, svg]) => checkSvg(svg, p));
  // why-step and summary figures: at most 400 wide, Vietnamese text at least 18
  const stepFigs = [];
  lesson.steps.why.blocks.forEach((b, i) => {
    if (b.type === 'figure') stepFigs.push(['why' + i, b.svg]);
    (b.items || []).forEach((it, j) => stepFigs.push(['why' + i + '.' + j, it.svg]));
  });
  stepFigs.push(['summary', lesson.steps.summary.figure.svg]);
  lesson.steps.summary.keyPoints.forEach((k, i) => stepFigs.push(['key' + i, k.svg]));
  assert.ok(stepFigs.length >= 15, 'step figures ' + stepFigs.length);
  stepFigs.forEach(([p, svg]) => {
    assert.ok(+svg.match(/viewBox="0 0 ([\d.]+) /)[1] <= 400, p + ' wider than 400');
    viFontsAtLeast18(svg);
  });
  assert.throws(() => checkSvg('<svg viewBox="0 0 400 220"><rect x="10" y="10" width="80" height="40"/><text x="50" y="34" font-size="20">Quá dài vượt khung</text></svg>', 'neg'));
});
