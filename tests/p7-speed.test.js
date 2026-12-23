/* [Opus-A] Model of the race widget (lessons/p7-speed/widgets.js): distance-time behaviour and unit maths. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const { KL } = load({ lessons: ['p7-speed'] });
const m = KL.widgets['p7-speed/race'].model;
const close = (a, b, eps) => assert.ok(Math.abs(a - b) < (eps || 1e-9), a + ' != ' + b);

test('speed = distance / time; constant runner covers v metres every second', () => {
  const r = { v: 6, delay: 0, rest: 0 };
  close(m.finishTime(r), 20);
  [1, 2, 5, 10].forEach((t) => close(m.position(r, t), 6 * t));
  close(m.runAverage(r), 6);
});

test('1 m/s = 3.6 km/h, both ways', () => {
  close(m.toKmh(1), 3.6); close(m.toKmh(10), 36); close(m.toMs(36), 10); close(m.toMs(m.toKmh(7)), 7);
});

test('distance never decreases and never exceeds the track (one-way motion)', () => {
  const cfgs = [{ v: 2, delay: 5, rest: 3 }, { v: 12, delay: 0, rest: 0 }, { v: 7, delay: 2, rest: 3 }];
  cfgs.forEach((r) => {
    let prev = 0;
    for (let t = 0; t <= 80; t += 0.05) {
      const s = m.position(r, t);
      assert.ok(s >= prev - 1e-9, 'decreased at t=' + t); assert.ok(s <= m.TRACK + 1e-9);
      prev = s;
    }
    close(m.position(r, m.finishTime(r) + 5), m.TRACK);
  });
});

test('a late start is a flat stretch at 0; a rest is a flat stretch at 60 m; speed there is 0', () => {
  const r = { v: 5, delay: 3, rest: 3 };
  close(m.position(r, 2), 0); assert.equal(m.speedAt(r, 2), 0);
  const tHalf = 3 + 60 / 5;
  close(m.position(r, tHalf + 1), 60); close(m.position(r, tHalf + 2.5), 60); assert.equal(m.speedAt(r, tHalf + 1), 0);
  assert.equal(m.speedAt(r, tHalf + 4), 5);
  close(m.finishTime(r), 3 + 24 + 3);
});

test('average speed with a rest is lower than the running speed', () => {
  const r = { v: 6, delay: 0, rest: 3 };
  close(m.runAverage(r), 120 / 23);
  assert.ok(m.runAverage(r) < r.v);
});

test('average speed is NOT the mean of the speeds (60 m at 6 m/s then 60 m at 2 m/s = 3 m/s)', () => {
  close(m.average(120, 60 / 6 + 60 / 2), 3);
  assert.notEqual(m.average(120, 60 / 6 + 60 / 2), (6 + 2) / 2);
});

test('a later start can tie only with a higher speed (e.g. 6 m/s at 0 s vs 8 m/s at 5 s)', () => {
  const a = { v: 6, delay: 0, rest: 0 }, b = { v: 8, delay: 5, rest: 0 };
  assert.ok(m.sameFinish(a, b));
  assert.equal(m.faster(a, b), 'b');
  // the sliders can reach a tie for start-delay differences of 2..5 s (whole-number speeds 2..12 m/s)
  for (let d = 2; d <= 5; d++) {
    let found = false;
    for (let va = m.V_MIN; va <= m.V_MAX; va++) for (let vb = m.V_MIN; vb <= m.V_MAX; vb++) {
      if (m.sameFinish({ v: va, delay: 0, rest: 0 }, { v: vb, delay: d, rest: 0 })) found = true;
    }
    assert.ok(found, 'no tie reachable with delay ' + d);
  }
});

test('steeper graph = faster: slope between two moving times equals the speed', () => {
  const r = { v: 9, delay: 2, rest: 0 };
  close((m.position(r, 8) - m.position(r, 4)) / 4, 9);
});

test('mystery pairs always have different speeds and fit on the graph', () => {
  let seed = 1; const rnd = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
  for (let i = 0; i < 200; i++) {
    const p = m.mystery(rnd);
    assert.notEqual(p.a.v, p.b.v);
    assert.ok(m.axisMax(p.a, p.b) >= Math.max(m.finishTime(p.a), m.finishTime(p.b)));
  }
  assert.ok(m.axisMax({ v: 2, delay: 5, rest: 3 }, { v: 2, delay: 5, rest: 3 }) >= 68);
});

test('version bumped to 6', () => {
  assert.equal(KL.lessons["p7-speed"].version, 6);
});

test('SVG (luật 91): mọi chữ trong khung đều gọn hơn khung và không hạ cỡ dưới 18', () => {
  function checkSvgTextFitsBoxes(svg, label) {
    const rects = [...svg.matchAll(/<rect([^>]*)>/g)].map((m) => {
      const a = m[1], g = (k) => { const r = a.match(new RegExp(k + '="([\\d.]+)"')); return r ? +r[1] : null; };
      return { x: g('x') || 0, y: g('y') || 0, w: g('width') || 0, h: g('height') || 0 };
    }).filter((r) => r.w > 0 && r.h > 0);
    for (const m of svg.matchAll(/<text([^>]*)>([^<]*)<\/text>/g)) {
      const a = m[1], txt = m[2].replace(/<[^>]+>/g, '').trim();
      if (!txt) continue;
      const g = (k) => { const r = a.match(new RegExp(k + '="([\\d.]+)"')); return r ? +r[1] : null; };
      const x = g('x'), y = g('y'), fs = g('font-size') || 18;
      const isEn = /class="[^"]*\ben\b/.test(a);
      if (!isEn) assert.ok(fs >= 18, label + ': font-size < 18: ' + txt);
            if (x == null || y == null) continue;
      const boxes = rects.filter((r) => x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h && r.w < 395);
      if (!boxes.length) continue;
      const inner = boxes.reduce((a, b) => (a.w * a.h < b.w * b.h ? a : b));
      const est = txt.length * 0.55 * fs * (isEn ? 0.8 : 1);
      assert.ok(est < inner.w - 16, label + ': "' + txt + '" (' + est.toFixed(1) + ') >= box ' + inner.w + '-16');
    }
  }
  const svgs = [];
  (function walk(v, p) {
    if (!v || typeof v !== 'object') return;
    if (typeof v.svg === 'string') svgs.push([p, v.svg]);
    for (const [k, val] of Object.entries(v)) walk(val, p + '.' + k);
  })(KL.lessons["p7-speed"], "p7-speed");
  assert.ok(svgs.length > 0);
  svgs.forEach(([p, s]) => checkSvgTextFitsBoxes(s, p));
  assert.throws(() => checkSvgTextFitsBoxes(
    '<svg viewBox="0 0 200 100"><rect x="20" y="20" width="80" height="40"/><text x="60" y="45" font-size="18">Chữ siêu dài chắc chắn tràn khung</text></svg>',
    'negative-self-test'
  ));
});
