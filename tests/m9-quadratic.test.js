'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const { KL } = load({ lessons: ['m9-quadratic'] });
const { solve } = KL.widgets['m9-quadratic/roots-lab'].model;

test('a nonzero leading coefficient is required and the root cases satisfy the equation', () => {
  assert.equal(solve(0, 1, 2), null);
  assert.equal(solve(1, 0, 1).roots.length, 0);
  assert.equal(solve(1, -4, 4).roots[0], 2);
  for (const a of [-2, 1, 3]) {
    const b = -5 * a, c = 6 * a, { roots, delta } = solve(a, b, c);
    assert.ok(delta > 0);
    assert.deepEqual(Array.from(roots), [2, 3]);
    for (const x of roots) assert.equal((a * x + b) * x + c, 0);
  }
});

test('the roots in the lesson and the x-intercepts in the diagram agree', () => {
  const { steps } = KL.lessons['m9-quadratic'];
  assert.match(steps.summary.keyPoints[0].svg, /L168 132.*L232 132/);
  assert.match(steps.summary.keyPoints[1].svg, /L200 132/);
  const expected = ['The coefficient of x² is zero', '−6', 'From two to zero',
    'Adding or subtracting zero is the same', 'Twice, at x = 1 and x = −1', '4 m', '2 and 3', '1 m'];
  assert.equal(4 * (4 + 3), 28);
  assert.equal(2 + 3, 5);
  assert.equal(2 * 3, 6);
  [...steps.practice.questions, ...steps.apply.questions].forEach((q, i) => {
    assert.equal(q.options.filter(o => o.correct).length, 1, q.id);
    assert.equal(q.options.find(o => o.correct).text.en, expected[i], q.id);
  });
});

/* Nguồn mở đợt 3 (tự soạn theo SGK Toán 9 KNTT, Bài 18): hình bảng giá trị y = x², câu đổi a = 1 thành a = −1, câu cổng vòm. */
const viFontsAtLeast18 = (svg) => [...svg.matchAll(/<text([^>]*)>/g)].forEach((t) => {
  if (/class="en"/.test(t[1])) return;
  assert.ok(+t[1].match(/font-size="([\d.]+)"/)[1] >= 18, t[0]);
});
const pathPts = (svg, cls) => svg.match(new RegExp('class="' + cls + '" d="([^"]+)"'))[1].split(/[ML]/).filter((x) => x.trim()).map((x) => x.trim().split(' ').map(Number));

test('nguồn mở đợt 3: table points of y = x², flipped-a what-if, arch drop (not to scale)', () => {
  const L = KL.lessons['m9-quadratic'], s = L.steps;
  assert.ok(L.version >= 6);
  const Q = (id) => [...s.practice.questions, ...s.apply.questions].find((q) => q.id === id);
  // table figure: 5 points at (270 + 32x, 176 − 32x²), the curve passes through them
  const fig = s.why.blocks.find((b) => b.type === 'figure' && /qd-parabola/.test(b.svg));
  assert.ok(fig && fig.caption);
  const pts = [...fig.svg.matchAll(/class="qd-pt" cx="([\d.]+)" cy="([\d.]+)"/g)].map((m) => [+m[1], +m[2]]);
  assert.deepEqual(pts, [-2, -1, 0, 1, 2].map((x) => [270 + 32 * x, 176 - 32 * x * x]));
  const curve = pathPts(fig.svg, 'qd-parabola');
  curve.forEach(([px, py]) => { const x = (px - 270) / 32; assert.ok(Math.abs(176 - 32 * x * x - py) < 0.02); });
  ['>−2<', '>−1<', '>4<', '>(2; 4)<'].forEach((t) => assert.ok(fig.svg.includes(t), t));
  // what-if: only the old graph y = x² + 1 is drawn (never meets the axis y = 140), the new one is a "?"
  const flip = Q('m9-quad-whatif-flip-a');
  assert.equal(flip.kind, 'what-if');
  assert.equal(flip.options.find((o) => o.correct).text.vi, 'Hai lần, tại x = 1 và x = −1');
  [1, -1].forEach((x) => assert.equal(-x * x + 1, 0));
  assert.equal(0 * 0 - 4 * -1 * 1, 4);
  const old = pathPts(flip.figure.svg, 'qd-old');
  old.forEach(([px, py]) => { const x = (px - 200) / 36; assert.ok(Math.abs(140 - 24 * (x * x + 1) - py) < 0.02); assert.ok(py < 140); });
  assert.equal((flip.figure.svg.match(/<path class="qd-/g) || []).length, 1);
  assert.match(flip.figure.svg, />y = −x² \+ 1: \?</);
  // arch: −0.25 · 2² = −1 → 1 m; the figure is not to scale: drawn drop 70 px vs 72 px across, which reads ≈ 1.94 m, not any option
  const arch = Q('m9-quad-apply-arch-height');
  assert.equal(arch.kind, 'real-world');
  assert.equal(arch.options.find((o) => o.correct).text.vi, '1 m');
  assert.equal(-0.25 * 2 * 2, -1);
  const drop = arch.figure.svg.match(/class="qd-drop" d="M([\d.]+) ([\d.]+) V([\d.]+)"/);
  const across = arch.figure.svg.match(/class="qd-run" d="M([\d.]+) ([\d.]+) H([\d.]+)"/);
  const runPx = +across[3] - +across[1], dropPx = +drop[3] - +drop[2];
  assert.equal(runPx, 72); assert.equal(dropPx, 70);
  const measured = 2 * dropPx / runPx;
  arch.options.forEach((o) => assert.ok(Math.abs(parseFloat(o.text.en) - measured) > 0.3, o.text.en));
  assert.match(arch.figure.svg, />\? m</);
  assert.ok(!/>1 m</.test(arch.figure.svg));
  [fig.svg, flip.figure.svg, arch.figure.svg].forEach(viFontsAtLeast18);
});
