/* [Opus-A] Model of the stopping-distance lab (lessons/p7-braking/widgets.js). */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const { KL } = load({ lessons: ['p7-braking'] });
const m = KL.widgets['p7-braking/stop-lab'].model;
const close = (a, b, eps) => assert.ok(Math.abs(a - b) < (eps || 1e-9), a + ' != ' + b);

test('thinking distance = speed x reaction time (36 km/h = 10 m/s, 1 s -> 10 m)', () => {
  close(m.reaction({ speed: 36, road: 'dry', react: 1 }), 10);
  close(m.reaction({ speed: 54, road: 'dry', react: 1 }), 15);
  close(m.reaction({ speed: 36, road: 'dry', react: 2 }), 20);
});

test('double the speed: thinking distance x2, braking distance x4', () => {
  ['dry', 'wet'].forEach((road) => [20, 30, 40, 50].forEach((s) => {
    const a = { speed: s, road, react: 1 }, b = { speed: 2 * s, road, react: 1 };
    close(m.reaction(b) / m.reaction(a), 2, 1e-9);
    close(m.braking(b) / m.braking(a), 4, 1e-9);
    assert.ok(m.total(b) > 2 * m.total(a));
  }));
});

test('wet road: braking distance longer, thinking distance unchanged', () => {
  const dry = { speed: 50, road: 'dry', react: 1 }, wet = { speed: 50, road: 'wet', react: 1 };
  close(m.reaction(dry), m.reaction(wet));
  assert.ok(m.braking(wet) > m.braking(dry));
  close(m.braking(wet) / m.braking(dry), 0.7 / 0.4, 1e-9);
});

test('distraction changes the thinking distance only', () => {
  const ok = { speed: 50, road: 'dry', react: 1 }, phone = { speed: 50, road: 'dry', react: 2 };
  close(m.braking(ok), m.braking(phone));
  close(m.reaction(phone), 2 * m.reaction(ok));
});

test('the "wet-max" task is solvable: 50 km/h stops, 60 km/h does not (wet, 1 s, 40 m)', () => {
  assert.equal(m.maxSafe('wet', 1), 50);
  assert.ok(m.stops({ speed: 50, road: 'wet', react: 1 }));
  assert.ok(!m.stops({ speed: 60, road: 'wet', react: 1 }));
  assert.ok(m.maxSafe('dry', 1) > m.maxSafe('wet', 1));
  assert.ok(m.maxSafe('dry', 0.5) >= m.maxSafe('dry', 1) && m.maxSafe('dry', 1) >= m.maxSafe('dry', 2));
});

test('motion: full speed during reaction, then slows evenly to a stop at the predicted spot', () => {
  const c = { speed: 72, road: 'dry', react: 1 };       // 20 m/s, a = 7 m/s^2
  const r = m.at(c, 0.5); assert.equal(r.phase, 'react'); close(r.v, 20); close(r.x, 10);
  const b = m.at(c, 2); assert.equal(b.phase, 'brake'); close(b.v, 13); close(b.x, 20 + 20 - 3.5);
  const end = m.at(c, 1 + m.brakeTime(c) + 1); assert.equal(end.phase, 'stopped'); assert.equal(end.v, 0);
  close(end.x, m.total(c), 1e-9);
  // average speed while braking is half the starting speed (even slowing) -> distance = v/2 x time
  close(m.braking(c), (20 / 2) * m.brakeTime(c), 1e-9);
});

test('impact speed: 0 when stopping in time, full speed if the obstacle is inside the thinking distance', () => {
  assert.equal(m.impactSpeed({ speed: 40, road: 'dry', react: 1 }), 0);
  assert.equal(m.impactSpeed({ speed: 100, road: 'dry', react: 2 }), 100);
  const v = m.impactSpeed({ speed: 70, road: 'wet', react: 1 });
  assert.ok(v > 0 && v < 70);
});

test('hook numbers: 40 -> 80 km/h on a dry road with 1 s reaction makes the stopping distance almost 3x', () => {
  const r = m.total({ speed: 80, road: 'dry', react: 1 }) / m.total({ speed: 40, road: 'dry', react: 1 });
  assert.ok(r > 2.7 && r < 3.0, String(r));
});

/* Đợt nguồn mở 3 (OpenSciEd MS v2.0 đơn vị 8.1, chỉ lấy ý): câu p7-brk-whatif-wet-road. Hình vẽ 6 px mỗi mét, hàng đường ướt chỉ có dấu hỏi. */
const viFontsAtLeast18 = (svg) => [...svg.matchAll(/<text([^>]*)>/g)].forEach((t) => {
  if (/class="en"/.test(t[1])) return;
  assert.ok(+t[1].match(/font-size="([\d.]+)"/)[1] >= 18, t[0]);
});
test('nguồn mở đợt 3: wet-road what-if, dry bars 14 m + 14 m at 6 px/m, wet row not drawn', () => {
  const L = KL.lessons['p7-braking'];
  assert.ok(L.version >= 7);
  const q = L.steps.practice.questions.find((x) => x.id === 'p7-brk-whatif-wet-road');
  assert.ok(q && q.kind === 'what-if');
  assert.equal(q.options.filter((o) => o.correct).length, 1);
  assert.match(q.options.find((o) => o.correct).text.vi, /phản ứng/);
  assert.equal(14 * 1, 14, '14 m/s for 1 s');
  assert.equal(14 * 14 / (2 * 7), 14, 'dry braking 14² : (2 · 0,7 · 10) = 14 m');
  const w = (cls) => [...q.figure.svg.matchAll(new RegExp('class="' + cls + '" x="[\\d.]+" y="[\\d.]+" width="([\\d.]+)"', 'g'))].map((x) => +x[1]);
  assert.deepEqual(w('brk-think'), [14 * 6]);
  assert.deepEqual(w('brk-brake'), [14 * 6]);
  assert.match(q.figure.svg, />= 28 m</);
  assert.match(q.prompt.vi, /14 m\/s/); assert.doesNotMatch(q.prompt.vi + q.prompt.en, /10 m/);
  assert.equal((q.figure.svg.match(/\?</g) || []).length >= 2, true, 'wet row only asks');
  viFontsAtLeast18(q.figure.svg);
  assert.ok(L.steps.practice.questions.length <= 8);
});

test('luật 91: không có chữ tràn khung trong các SVG của p7-braking', () => {
  const L = KL.lessons['p7-braking'];
  const svgs = [];
  const walk = (x) => {
    if (!x || typeof x !== 'object') return;
    if (typeof x.svg === 'string') svgs.push(x.svg);
    Object.values(x).forEach(walk);
  };
  walk(L);
  assert.ok(svgs.length > 0);
  const num = (s, k) => {
    const m = s.match(new RegExp(k + '="([\\d.]+)"'));
    return m ? +m[1] : NaN;
  };
  const checkSvg = (svg) => {
    const rects = [...svg.matchAll(/<rect\b([^>]*)\/?>/g)].map((m) => ({
      x: num(m[1], 'x') || 0, y: num(m[1], 'y') || 0,
      w: num(m[1], 'width'), h: num(m[1], 'height'),
    })).filter((r) => r.w > 0 && r.h > 0 && r.w < 380 && r.h < 220);
    for (const m of svg.matchAll(/<text\b([^>]*)>([^<]+)<\/text>/g)) {
      const attrs = m[1], txt = m[2].trim();
      if (!txt) continue;
      const x = num(attrs, 'x'), y = num(attrs, 'y'), fs = num(attrs, 'font-size') || 16;
      const estW = txt.length * fs * 0.56;
      const box = rects.filter((r) => x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h)
        .sort((a, b) => a.w * a.h - b.w * b.h)[0];
      if (box && estW > box.w - 6) {
        return `Tràn khung: "${txt}" (ước ${estW.toFixed(1)}px > hộp ${box.w}px)`;
      }
    }
    return null;
  };
  for (const svg of svgs) {
    const err = checkSvg(svg);
    assert.equal(err, null, err || '');
  }
  const fake = '<svg viewBox="0 0 400 200"><rect x="10" y="10" width="80" height="40"/><text x="50" y="34" font-size="20">Chuoi qua dai tran ra ngoai</text></svg>';
  assert.ok(checkSvg(fake), 'phải bắt được hộp tràn giả');
});
