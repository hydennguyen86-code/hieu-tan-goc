/* [GPT] Recompute triangle geometry and verify correspondence in the exercises. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');
const id = 'm7-congruent-triangles';
const { KL } = load({ lessons: [id] });
const lesson = KL.lessons[id], steps = lesson.steps;
const model = KL.widgets[steps.explore.widget].model;
const questions = steps.why.blocks.filter((b) => b.type === 'check').map((b) => b.question)
  .concat(steps.practice.questions, steps.apply.questions);
const sides = (p) => p.map((v, i) => Math.hypot(v[0] - p[(i + 1) % 3][0], v[1] - p[(i + 1) % 3][1]));
const close = (a, b) => assert.ok(Math.abs(a - b) < 1e-7, a + ' ≠ ' + b);
const plain = (x) => JSON.parse(JSON.stringify(x));
const answer = (id) => questions.find((q) => q.id === id).options.find((o) => o.correct).text.vi;

test('coordinates realise the specified side lengths across different triangle shapes', () => {
  for (const [ab, ac, bc] of [[4, 3, 5], [6, 4.5, 7.5], [6, 7, 9], [5, 5, 5], [7, 3, 5]]) {
    sides(model.fromSides(ab, ac, bc)).forEach((d, i) => close(d, [ab, bc, ac][i]));
  }
  const points = model.fromSides(4, 3, 5);
  const transformed = model.place(points, [212, 95], 8, 208);
  sides(transformed).forEach((d, i) => close(d, [32, 40, 24][i]));
  close(model.angles(points)[0], 90);
});

test('angle wedges combine into a straight angle for acute, right and obtuse triangles', () => {
  const samples = [[[0, 0], [5, 0], [2, 3]], [[0, 0], [4, 0], [0, 3]], [[0, 0], [5, 0], [-1, 2]]];
  for (const points of samples) {
    const angles = model.angles(points);
    close(angles.reduce((a, b) => a + b), 180);
    const [bc, ca, ab] = [sides(points)[1], sides(points)[2], sides(points)[0]];
    const expectedA = Math.acos((ab ** 2 + ca ** 2 - bc ** 2) / (2 * ab * ca)) * 180 / Math.PI;
    close(angles[0], expectedA);
  }
  assert.equal(model.wedge(200, 150, 64, 0, 180), 'M200,150L264,150A64,64 0 0 0 136,150Z');
});

test('overlay preserves length under rotation but not scaling or a non-included-angle match', () => {
  const { turn, grow, swing } = model.shapes;
  assert.equal(model.sameSize(turn.left, turn.right), true);
  assert.equal(model.sameSize(grow.left, grow.right), false);
  assert.equal(model.sameSize(swing.left, swing.right), false);
  model.angles(grow.left).forEach((a, i) => close(a, model.angles(grow.right)[i]));
  const [ab, bc, ca] = sides(swing.left), [de, ef, fd] = sides(swing.right);
  close(ab, 5); close(de, 5);
  close(bc, Math.sqrt(10)); close(ef, Math.sqrt(10));
  close(model.angles(swing.left)[0], model.angles(swing.right)[0]);
  assert.notEqual(ca, fd);
});

test('both 3–4–5 pieces in the hook diagram have identical edge lengths', () => {
  const polygons = Array.from(steps.hook.figure.svg.matchAll(/<polygon points="([^"]+)"/g), (m) => {
    return m[1].split(' ').map((pair) => pair.split(',').map(Number));
  });
  assert.equal(polygons.length, 2);
  for (const polygon of polygons) sides(polygon).forEach((d, i) => close(d, [4, 5, 3][i] * 22));
  assert.equal(steps.hook.answer, 1);
});

test('scored answers use the included angle, fixed vertex order and the 180° sum', () => {
  assert.equal(answer('p-angle'), (180 - 42 - 73) + '°');
  const other = { A: 'M', B: 'N', C: 'P' };
  assert.equal(answer('p-order'), other.A + other.C);
  assert.equal(answer('c-included'), 'Góc ' + [...'AB'].find((letter) => 'AC'.includes(letter)));
  assert.match(answer('p-ssa'), /^Không, A/);
  assert.match(answer('p-scale'), /cạnh có thể khác/);
  assert.equal(answer('p-asa'), 'Góc – cạnh – góc');
  assert.match(answer('a-frames'), /ba cặp/);
  assert.match(answer('a-hinge'), /c\.g\.c/);
});

test('bilingual schema, unique correct answers and figure labels', () => {
  assert.deepEqual(plain(KL.validate.lesson(lesson)), []);
  for (const q of questions) {
    if (['open', 'classify', 'order'].includes(q.type)) continue;   // drag games and own-words questions have no options
    assert.equal(q.options.filter((o) => o.correct).length, 1, q.id);
    assert.equal(new Set(q.options.map((o) => o.text.vi)).size, q.options.length, q.id);
  }
  for (const id of ['c.c.c', 'c.g.c', 'g.c.g', '180°']) assert.ok(steps.summary.figure.svg.includes(id), id);
});

/* ---------- angle sum (skill cong-sum): every new answer recomputed, every figure measured ---------- */
const qOf = (id) => questions.find((q) => q.id === id);
const polyOf = (svg) => Array.from(svg.matchAll(/<polygon points="([^"]+)"/g), (r) => r[1].split(' ').map((p) => p.split(',').map(Number)));
const textsOf = (svg) => Array.from(svg.matchAll(/<text x="([\d.-]+)"[^>]*y="([\d.-]+)"[^>]*>([^<]*)<\/text>/g), (r) => ({ x: +r[1], y: +r[2], t: r[3] }));
const angAt = (v, a, b) => {
  const ux = a[0] - v[0], uy = a[1] - v[1], wx = b[0] - v[0], wy = b[1] - v[1];
  return Math.acos((ux * wx + uy * wy) / (Math.hypot(ux, uy) * Math.hypot(wx, wy))) * 180 / Math.PI;
};
/** The polygon's angles, and the degree labels each sitting nearest its own corner. */
function measured(svg) {
  const [p] = polyOf(svg), angles = p.map((v, i) => angAt(v, p[(i + 1) % 3], p[(i + 2) % 3]));
  const marks = {};
  textsOf(svg).filter((t) => /^(\d+°|\?)$/.test(t.t)).forEach((t) => {
    const i = [0, 1, 2].sort((a, b) => Math.hypot(t.x - p[a][0], t.y - p[a][1]) - Math.hypot(t.x - p[b][0], t.y - p[b][1]))[0];
    marks[i] = t.t;
  });
  return { p, angles, marks };
}

test('new angle-sum questions: ids are new and practice / apply stay inside the validator limits', () => {
  const ids = questions.map((q) => q.id);
  assert.equal(new Set(ids).size, ids.length);
  ['p-equal-base', 'p-two-obtuse', 'p-sum-error', 'a-plot'].forEach((id) => assert.ok(ids.includes(id), id));
  assert.equal(steps.practice.questions.length, 8);
  assert.equal(steps.apply.questions.length, 6);   // + drag games a-case-sort, a-proof-order and own-words a-own
  assert.equal(steps.practice.questions.filter((q) => q.kind === 'compute').length, 2);
  assert.equal(lesson.version, 6);
});

test('p-equal-base: ∠B = ∠C = (180 − 40) : 2 = 70°, and the figure draws 40°, 70°, 70° with the labels at the right corners', () => {
  assert.equal(answer('p-equal-base'), (180 - 40) / 2 + '°');
  const wrong = qOf('p-equal-base').options.filter((o) => !o.correct).map((o) => o.text.vi);
  assert.deepEqual(plain(wrong), [(180 - 40) + '°', '40°', (90 - 40) + '°']);
  const f = measured(qOf('p-equal-base').figure.svg);
  [40, 70, 70].forEach((a, i) => close(Math.round(f.angles[i] * 1e6) / 1e6, a));
  assert.deepEqual(plain(f.marks), { 0: '40°', 1: '?', 2: '?' });
  f.p.forEach(([x, y]) => assert.ok(x > 10 && x < 390 && y > 30 && y < 200, 'corner inside the card'));
});

test('a-plot: 180 − 52 − 71 = 57°; the figure is the 57°, 52°, 71° triangle and each distractor is its named slip', () => {
  assert.equal(answer('a-plot'), (180 - 52 - 71) + '°');
  assert.deepEqual(plain(qOf('a-plot').options.map((o) => parseInt(o.text.vi, 10))), [180 - 52 - 71, 52 + 71, 180 - 52, 360 - 52 - 71]);
  const f = measured(qOf('a-plot').figure.svg);
  [57, 52, 71].forEach((a, i) => close(Math.round(f.angles[i] * 1e6) / 1e6, a));
  assert.deepEqual(plain(f.marks), { 0: '?', 1: '52°', 2: '71°' });
});

test('p-two-obtuse: 100 + 100 > 180, the drawn angles at B and C are 100° and the two arms move apart', () => {
  const q = qOf('p-two-obtuse');
  assert.ok(100 + 100 > 180);
  assert.match(answer('p-two-obtuse'), /^Không có tam giác/);
  const lines = Array.from(q.figure.svg.matchAll(/<line x1="([\d.-]+)" y1="([\d.-]+)" x2="([\d.-]+)" y2="([\d.-]+)"/g), (r) => r.slice(1).map(Number));
  assert.equal(lines.length, 3);
  const [base, armB, armC] = lines, B = [base[0], base[1]], C = [base[2], base[3]];
  close(Math.round(angAt(B, C, [armB[2], armB[3]]) * 1e6) / 1e6, 100);
  close(Math.round(angAt(C, B, [armC[2], armC[3]]) * 1e6) / 1e6, 100);
  assert.ok(armB[2] < B[0] && armC[2] > C[0], 'arms lean outwards');
  assert.ok(Math.abs(armC[2] - armB[2]) > Math.abs(C[0] - B[0]), 'the arm ends are farther apart than B and C');
  assert.equal(textsOf(q.figure.svg).filter((t) => t.t === '100°').length, 2);
});

test('p-sum-error: 50 + 60 + 80 = 190 ≠ 180; the three wedges are 50°, 60°, 80° and pass the straight line', () => {
  const q = qOf('p-sum-error');
  assert.equal(50 + 60 + 80, 190);
  assert.match(answer('p-sum-error'), /190°/);
  const ws = Array.from(q.figure.svg.matchAll(/<path d="M([\d.-]+),([\d.-]+)L([\d.-]+),([\d.-]+)A[\d.]+,[\d.]+ 0 0 0 ([\d.-]+),([\d.-]+)Z"/g), (r) => r.slice(1).map(Number));
  assert.equal(ws.length, 3);
  const sizes = ws.map((w) => angAt([w[0], w[1]], [w[2], w[3]], [w[4], w[5]]));
  // wedge ends are rounded to 0.01 px in the SVG, so allow 0.05°
  [50, 60, 80].forEach((a, i) => assert.ok(Math.abs(sizes[i] - a) < 0.05, 'wedge ' + i + ' = ' + sizes[i]));
  for (let i = 1; i < 3; i++) assert.ok(Math.hypot(ws[i][2] - ws[i - 1][4], ws[i][3] - ws[i - 1][5]) < 0.05, 'wedges touch');
  assert.ok(ws[2][5] > ws[0][1], 'the last wedge ends below the line (past 180°)');
  assert.ok(textsOf(q.figure.svg).some((t) => t.t === '50° + 60° + 80° = 190°'));
});

/* Đợt nguồn mở 3 (IM 6–8 v3, chỉ lấy ý): hình lật ΔABC thành ΔDEF và câu kiểm m7-ct-chk-err-order. Độ dài cạnh tính lại từ toạ độ. */
test('nguồn mở đợt 3: flip picture and vertex-order check, sides 5, 6, 7 cm at 20 px/cm', () => {
  const pts = (svg, cls) => svg.match(new RegExp('class="' + cls + '" points="([^"]+)"'))[1].split(' ').map((p) => p.split(',').map(Number));
  const fig = steps.why.blocks.find((b) => b.type === 'figure' && /tri-def/.test(b.svg));
  assert.ok(fig);
  const abc = pts(fig.svg, 'tri-abc'), def = pts(fig.svg, 'tri-def');
  const cm = (p) => sides(p).map((d) => Math.round(d / 20 * 10) / 10);
  assert.deepEqual(cm(abc), [5, 7, 6]);   // AB, BC, CA
  assert.deepEqual(cm(def), [5, 7, 6]);   // DE, EF, FD
  def.forEach((p, i) => { assert.ok(Math.abs(p[0] - (400 - abc[i][0])) < 0.11); assert.equal(p[1], abc[i][1]); });
  const q = questions.find((x) => x.id === 'm7-ct-chk-err-order');
  assert.equal(q.kind, 'find-error');
  assert.match(q.options.find((o) => o.correct).text.vi, /ΔABC = ΔFED/);
  const fed = pts(q.figure.svg, 'tri-fed');   // F, E, D
  assert.deepEqual(cm(fed), [5, 7, 6]);       // FE, ED, DF
  [fig.svg, q.figure.svg].forEach((svg) => [...svg.matchAll(/font-size="(\d+)"/g)].forEach((m) => assert.ok(+m[1] >= 18)));
});
