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
  assert.equal(answer('p-angle'), (90 - (180 - 42 - 73)) + '°');
  const other = { A: 'N', B: 'P', C: 'M' };
  assert.equal(answer('p-order'), [other.A, other.C].sort().join(''));
  assert.equal(answer('c-included'), 'Góc ' + [...'AB'].find((letter) => 'AC'.includes(letter)));
  assert.match(answer('p-ssa'), /^Vẫn bằng nhau, nhưng viết ΔABC = ΔDFE$/);
  assert.match(answer('p-scale'), /^Góc F không nằm ở đầu cạnh DE$/);
  assert.match(answer('p-asa'), /75°/);
  assert.match(answer('a-frames'), /^So thanh thứ ba/);
  assert.match(answer('a-hinge'), /góc xen giữa khác/);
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
  assert.equal(lesson.version, 7);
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
  assert.ok(textsOf(q.figure.svg).some((t) => t.t === '50° + 60° + 80° = ?'));
  assert.ok(!/190/.test(q.figure.svg) && !/190/.test(q.figure.alt.vi), 'the picture does not give the total');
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

/* ---------- Luật 91 + hình học: đọc mọi SVG của bài, kể cả hình trong thẻ, ô kéo thả, câu tự trả lời ---------- */
const FACTOR = 0.55, EDGE = 2;
function allFigures(root) {
  const out = [];
  (function walk(o, where) {
    if (!o || typeof o !== 'object') return;
    if (typeof o.svg === 'string') out.push([where, o.svg]);
    Object.keys(o).forEach((k) => { if (k !== 'svg') walk(o[k], where + '.' + ((o[k] && o[k].id) || k)); });
  })(root, '');
  return out;
}
const attrOf = (tag, k) => { const r = tag.match(new RegExp('(?:^|\\s)' + k + '="([^"]*)"')); return r ? r[1] : null; };
const mulM = (a, b) => [a[0] * b[0] + a[2] * b[1], a[1] * b[0] + a[3] * b[1], a[0] * b[2] + a[2] * b[3], a[1] * b[2] + a[3] * b[3], a[0] * b[4] + a[2] * b[5] + a[4], a[1] * b[4] + a[3] * b[5] + a[5]];
function matrixOf(tag, where) {
  let r = [1, 0, 0, 1, 0, 0];
  for (const t of (attrOf(tag, 'transform') || '').matchAll(/(\w+)\(([^)]*)\)/g)) {
    const v = t[2].trim().split(/[\s,]+/).map(Number);
    if (t[1] === 'translate') r = mulM(r, [1, 0, 0, 1, v[0], v[1] || 0]);
    else if (t[1] === 'scale') r = mulM(r, [v[0], 0, 0, v.length > 1 ? v[1] : v[0], 0, 0]);
    else assert.fail(where + ': transform ' + t[1] + ' chưa được đo');
  }
  return r;
}
/** Every label with its box in viewBox units; nested <g>, transform and <tspan> are followed. */
function labelsOf(svg, where) {
  const stack = [{ m: [1, 0, 0, 1, 0, 0], bi: 0 }], labels = [];
  let bi = 0;
  for (const tok of svg.matchAll(/<g\b([^>]*)>|<\/g>|<text\b([^>]*)>([\s\S]*?)<\/text>/g)) {
    const top = stack[stack.length - 1];
    if (tok[0] === '</g>') { stack.pop(); assert.ok(stack.length, where + ': thừa </g>'); continue; }
    if (tok[1] !== undefined) { stack.push({ m: mulM(top.m, matrixOf(tok[1], where)), bi: /\bbi-svg\b/.test(attrOf(tok[1], 'class') || '') ? ++bi : top.bi }); continue; }
    const a = tok[2], m = mulM(top.m, matrixOf(a, where)), cls = attrOf(a, 'class') || '';
    const lang = /\ben\b/.test(cls) ? 'en' : /\bvi\b/.test(cls) ? 'vi' : '';
    const spans = [...tok[3].matchAll(/<tspan\b([^>]*)>([^<]*)<\/tspan>/g)].map((s) => [s[1], s[2]]);
    let y0 = parseFloat(attrOf(a, 'y') || 0);
    (spans.length ? spans : [['', tok[3]]]).forEach(([sa, raw]) => {
      y0 += parseFloat(attrOf(sa, 'dy') || 0);
      const t = raw.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').trim();
      const x0 = parseFloat(attrOf(sa, 'x') || attrOf(a, 'x') || 0), fs = parseFloat(attrOf(a, 'font-size') || 0) * m[0];
      const x = m[0] * x0 + m[4], y = m[3] * y0 + m[5], w = t.length * FACTOR * fs, anc = attrOf(a, 'text-anchor') || 'start';
      const left = anc === 'middle' ? x - w / 2 : anc === 'end' ? x - w : x;
      labels.push({ t, x, y, fs, lang, bi: top.bi, left, right: left + w, top: y - 0.8 * fs, bottom: y + 0.25 * fs });
    });
  }
  assert.equal(stack.length, 1, where + ': thiếu </g>');
  return labels;
}
const VN_MARK = /[ăâđêôơưàáạảãấầẩẫậắằẳẵặèéẹẻẽếềểễệìíịỉĩòóọỏõốồổỗộớờởỡợùúụủũứừửữựỳýỵỷỹ]/i;
function checkSvg91(svg, where, minTile) {
  const vb = svg.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/);
  assert.ok(vb, where + ': viewBox');
  const W = +vb[1], H = +vb[2];
  assert.ok(W <= 400, where + ': viewBox rộng ' + W + ' > 400');
  assert.doesNotMatch(svg, /&amp;amp;/, where + ': &amp;amp;');
  const labels = labelsOf(svg, where);
  labels.forEach((l) => {
    const min = l.lang === 'en' ? 18 : W < 400 ? (minTile || 28) : 21;
    assert.ok(l.fs >= min - 1e-6, where + ': chữ nhỏ ' + l.fs + ' < ' + min + ' «' + l.t + '»');
    assert.ok(l.left >= EDGE && l.right <= W - EDGE, where + ': tràn ngang [' + l.left.toFixed(1) + ', ' + l.right.toFixed(1) + '] «' + l.t + '»');
    assert.ok(l.top >= EDGE && l.bottom <= H - EDGE, where + ': tràn dọc [' + l.top.toFixed(1) + ', ' + l.bottom.toFixed(1) + '] / ' + H + ' «' + l.t + '»');
    // language switch: words belong to one language and stand in a pair; only names, numbers and units are neutral
    const words = l.t.replace(/\bcm\b|xOy/g, '');
    if (!l.lang) assert.ok(!VN_MARK.test(words) && !/[a-z]{2,}/i.test(words.replace(/\b[A-Z]{2,3}\b/g, '')) && !/\d,\d/.test(words), where + ': chữ thiếu lớp vi / en «' + l.t + '»');
    else {
      assert.ok(l.bi, where + ': nhãn ngoài g.bi-svg «' + l.t + '»');
      assert.ok(labels.some((o) => o.bi === l.bi && o.lang === (l.lang === 'vi' ? 'en' : 'vi')), where + ': thiếu cặp ngôn ngữ «' + l.t + '»');
      if (l.lang === 'en') assert.ok(!VN_MARK.test(l.t), where + ': chữ Việt trong nhãn EN «' + l.t + '»');
    }
  });
  labels.forEach((v) => labels.forEach((n) => {
    if (v.lang === 'vi' && n.lang === 'en' && v.bi === n.bi) assert.ok(n.y - v.y >= 1.1 * v.fs - 1e-6, where + ': khoảng cách VI/EN ' + (n.y - v.y) + ' «' + v.t + '»');
  }));
  // two labels must not cover each other (line gap inside a pair is checked above, so use the ink height here)
  labels.forEach((p, i) => labels.slice(i + 1).forEach((r) => {
    const dx = Math.min(p.right, r.right) - Math.max(p.left, r.left);
    const dy = Math.min(p.y, r.y) - Math.max(p.y - 0.74 * p.fs, r.y - 0.74 * r.fs);
    assert.ok(dx <= 0 || dy <= 0, where + ': hai chữ đè nhau «' + p.t + '» và «' + r.t + '»');
  }));
  return labels;
}
const degOf = (from, to) => (Math.atan2(from[1] - to[1], to[0] - from[0]) * 180 / Math.PI + 360) % 360;
const turn = (a, b) => (((b - a) % 360) + 360) % 360;
const gapDeg = (a, b) => Math.min(turn(a, b), turn(b, a));
/** Filled sectors: vertex, start direction, size (counter-clockwise on screen), radius. */
function sectorsOf(svg) {
  const n = '(-?[\\d.]+(?:e-?\\d+)?)';
  const re = new RegExp('d="M\\s*' + n + ',' + n + '\\s*L\\s*' + n + ',' + n + '\\s*A\\s*' + n + ',' + n + ' 0 ([01]) 0 ' + n + ',' + n + '\\s*Z"', 'g');
  return [...svg.matchAll(re)].map((r) => {
    const v = [+r[1], +r[2]], from = degOf(v, [+r[3], +r[4]]), to = degOf(v, [+r[8], +r[9]]);
    return { v, from, to, size: turn(from, to), r: +r[5] };
  });
}
/** Drawn segments: <line>, polygon sides, polylines. */
function segmentsOf(svg) {
  const segs = [...svg.matchAll(/<line\b([^>]*)>/g)].map((r) => [[+attrOf(r[1], 'x1'), +attrOf(r[1], 'y1')], [+attrOf(r[1], 'x2'), +attrOf(r[1], 'y2')]]);
  for (const r of svg.matchAll(/<polygon\b([^>]*)>/g)) {
    const p = attrOf(r[1], 'points').split(' ').map((q) => q.split(',').map(Number));
    p.forEach((q, i) => segs.push([q, p[(i + 1) % p.length]]));
  }
  return segs;
}
/** Directions of the drawn sides leaving the point v (tolerance 1 px). */
function raysAt(svg, v) {
  const out = [];
  segmentsOf(svg).forEach(([a, b]) => {
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]), t = ((v[0] - a[0]) * (b[0] - a[0]) + (v[1] - a[1]) * (b[1] - a[1])) / (L * L);
    const d = Math.abs((v[0] - a[0]) * (b[1] - a[1]) - (v[1] - a[1]) * (b[0] - a[0])) / L;
    if (d > 1 || t * L < -1 || (t - 1) * L > 1) return;
    if (t * L > 5) out.push(degOf(b, a));
    if ((1 - t) * L > 5) out.push(degOf(a, b));
  });
  return out;
}
/** Each sector fits between two drawn sides; each «n°» label inside a sector's opening equals the drawn size (1°).
 *  Returns the labels measured, so a test can say which ones it relied on. */
function measureAngles(svg, where, skip) {
  const secs = sectorsOf(svg), done = [];
  secs.forEach((s) => {
    const rays = raysAt(svg, s.v);
    [s.from, s.to].forEach((d) => assert.ok(rays.some((r) => gapDeg(r, d) <= 1), where + ': cung ' + s.from.toFixed(1) + '–' + s.to.toFixed(1) + '° không nằm giữa hai cạnh đã vẽ'));
  });
  labelsOf(svg, where).filter((l) => /^\d+°$/.test(l.t)).forEach((l) => {
    const c = [(l.left + l.right) / 2, l.y - 0.36 * l.fs];
    const hit = secs.filter((s) => turn(s.from, degOf(s.v, c)) < s.size && Math.hypot(c[0] - s.v[0], c[1] - s.v[1]) < s.r + 60)
      .sort((a, b) => Math.hypot(c[0] - a.v[0], c[1] - a.v[1]) - Math.hypot(c[0] - b.v[0], c[1] - b.v[1]))[0];
    if (!hit || (skip || []).includes(l.t)) return;
    assert.ok(Math.abs(hit.size - parseInt(l.t, 10)) <= 1, where + ': ghi ' + l.t + ' nhưng vẽ ' + hit.size.toFixed(1) + '°');
    done.push(l.t);
  });
  return done;
}
const seenIn = (svg, lang) => labelsOf(svg, '').filter((l) => l.lang !== (lang === 'vi' ? 'en' : 'vi')).map((l) => l.t);

test('bộ đo hình tự kiểm: báo lỗi trái, phải, trên, dưới, đè chữ, thiếu lớp, transform, góc sai', () => {
  const card = (inner, w) => '<svg viewBox="0 0 ' + (w || 400) + ' 100">' + inner + '</svg>';
  const txt = (x, y, t, o) => '<text ' + ((o && o.cls) ? 'class="' + o.cls + '" ' : '') + 'x="' + x + '" y="' + y + '" text-anchor="' + ((o && o.anc) || 'middle') + '" font-size="' + ((o && o.fs) || 22) + '">' + t + '</text>';
  const pair = (vi, en) => '<g class="bi-svg">' + vi + en + '</g>';
  assert.doesNotThrow(() => checkSvg91(card(pair(txt(200, 40, 'Góc bẹt', { cls: 'vi' }), txt(200, 66, 'Straight angle', { cls: 'en', fs: 18 })) + txt(40, 40, '50°')), 'ok'));
  const bad = {
    left: [card(txt(10, 40, '180°')), /tràn ngang/], right: [card(txt(392, 40, '180°')), /tràn ngang/],
    offCentreEnd: [card(txt(30, 40, '180° = 180°', { anc: 'end' })), /tràn ngang/], offCentreStart: [card(txt(330, 40, '180° = 180°', { anc: 'start' })), /tràn ngang/],
    top: [card(txt(200, 14, 'B')), /tràn dọc/], bottom: [card(txt(200, 97, 'D')), /tràn dọc/],
    overlap: [card(txt(200, 50, '35°') + txt(210, 54, '40°')), /đè nhau/],
    noClass: [card(txt(200, 50, 'Góc bẹt')), /thiếu lớp/], noClassEn: [card(txt(200, 50, 'Bisector')), /thiếu lớp/], noTwin: [card('<g class="bi-svg">' + txt(200, 50, 'Góc bẹt', { cls: 'vi' }) + '</g>'), /thiếu cặp/],
    decimal: [card(txt(200, 50, '4,5 cm')), /thiếu lớp/],
    moved: [card('<g transform="translate(180,0)"><g>' + txt(200, 50, '180°') + '</g></g>'), /tràn ngang/],
    gap: [card(pair(txt(200, 40, 'Góc bẹt', { cls: 'vi' }), txt(200, 60, 'Straight', { cls: 'en', fs: 18 }))), /khoảng cách/],
    small: [card(txt(200, 50, '50°', { fs: 20 })), /chữ nhỏ/], smallTile: [card(txt(100, 50, '50°', { fs: 22 }), 200), /chữ nhỏ/], wide: [card(txt(200, 50, 'A'), 480), /rộng/]
  };
  Object.keys(bad).forEach((k) => assert.throws(() => checkSvg91(bad[k][0], k), bad[k][1], k));
  const wedge = (deg) => '<path d="M100,90 L150,90 A50,50 0 0 0 ' + (100 + 50 * Math.cos(deg * Math.PI / 180)) + ',' + (90 - 50 * Math.sin(deg * Math.PI / 180)) + ' Z"/>';
  const arms = '<line x1="100" y1="90" x2="180" y2="90"/><line x1="100" y1="90" x2="' + (100 + 80 * Math.cos(Math.PI * 50 / 180)) + '" y2="' + (90 - 80 * Math.sin(Math.PI * 50 / 180)) + '"/>';
  assert.deepEqual(measureAngles(card(wedge(50) + arms + txt(170, 62, '50°')), 'ok'), ['50°']);
  assert.throws(() => measureAngles(card(wedge(50) + arms + txt(170, 62, '60°')), 'sai số'), /nhưng vẽ/);
  assert.throws(() => measureAngles(card(wedge(70) + arms), 'sai cung'), /không nằm giữa/);
});

const FIGS = allFigures(steps);
test('luật 91 và chuyển ngôn ngữ: mọi hình, thẻ ôn, ô kéo thả (ô sắp thứ tự chữ ≥ 34)', () => {
  assert.ok(FIGS.length >= 38, 'đọc đủ hình: ' + FIGS.length);
  FIGS.forEach(([where, svg]) => checkSvg91(svg, where, /a-proof-order/.test(where) ? 34 : 28));
});

test('mọi góc vẽ khớp số ghi (1°) và mọi cung nằm giữa hai cạnh đã vẽ', () => {
  const joined = /why\.blocks\.0\.items\.1|keyPoints\.0|cards\.sum|p-sum-error/;   // ba góc ghép quanh một điểm: đo riêng
  const got = {};
  FIGS.forEach(([where, svg]) => { if (!joined.test(where)) got[where.split('.').filter((x) => /-/.test(x))[0] + (where.match(/items\.\d/) || [''])[0]] = measureAngles(svg, where); });
  assert.deepEqual(got['p-ssa'], ['50°', '50°']); assert.deepEqual(got['p-equal-base'], ['40°']); assert.deepEqual(got['p-two-obtuse'], ['100°', '100°']);
  assert.deepEqual(got['a-plot'], ['52°', '71°']); assert.deepEqual(got['a-case-sortitems.1'], ['60°']); assert.deepEqual(got['a-case-sortitems.4'], ['35°']);
  const parts = sectorsOf(steps.why.blocks[0].items[1].svg);
  assert.ok(Math.abs(parts.reduce((a, p) => a + p.size, 0) - 180) < 0.1);
});

test('why.blocks[4]: a true side–side–angle counterexample (AB = DE, BC = EF, ∠A = ∠D, AC ≠ DF)', () => {
  const [abc, def] = polyOf(steps.why.blocks[4].svg);
  const [ab, bc, ca] = sides(abc), [de, ef, fd] = sides(def);
  close(ab, de); close(bc, ef);
  close(angAt(abc[0], abc[1], abc[2]), angAt(def[0], def[1], def[2]));
  assert.ok(Math.abs(ca - fd) > 40, 'AC and DF must visibly differ: ' + ca + ' vs ' + fd);
  const s = sectorsOf(steps.why.blocks[4].svg);
  assert.equal(s.length, 2);
  s.forEach((x, i) => assert.ok(Math.abs(x.size - angAt([abc, def][i][0], [abc, def][i][1], [abc, def][i][2])) < 0.1, 'the arc covers the inside of angle ' + 'AD'[i]));
});

const ratio = (a, b, label) => assert.ok(Math.abs(a / b - 1) <= 0.02, label + ': ' + a + ' / ' + b);
/** The corner a one-letter label names: the nearest polygon vertex. */
function corners(svg) {
  const pts = polyOf(svg).flat(), out = {};
  labelsOf(svg, '').filter((l) => /^[A-Z]$/.test(l.t)).forEach((l) => {
    const c = [l.x, l.y - 0.36 * l.fs];
    out[l.t] = pts.slice().sort((a, b) => Math.hypot(a[0] - c[0], a[1] - c[1]) - Math.hypot(b[0] - c[0], b[1] - c[1]))[0];
  });
  return out;
}
const len = (c, k) => Math.hypot(c[k[0]][0] - c[k[1]][0], c[k[0]][1] - c[k[1]][1]);

test('p-ssa: AB = DF = 5, AC = DE = 7, ∠A = ∠D = 50°, so ΔABC = ΔDFE and AB ≠ DE', () => {
  const c = corners(qOf('p-ssa').figure.svg);
  ratio(len(c, 'AB'), len(c, 'DF'), 'AB = DF'); ratio(len(c, 'AC'), len(c, 'DE'), 'AC = DE'); ratio(len(c, 'BC'), len(c, 'FE'), 'BC = FE');
  ratio(len(c, 'AB') / len(c, 'AC'), 5 / 7, '5 : 7');
  [angAt(c.A, c.B, c.C), angAt(c.D, c.E, c.F)].forEach((a) => assert.ok(Math.abs(a - 50) < 1));
  assert.ok(Math.abs(len(c, 'AB') - len(c, 'DE')) > 20);
});

test('p-scale: AB = DE, ∠A = ∠D, ∠B = ∠F but F is not an end of DE; ∠C = ∠E, and the triangles differ', () => {
  const c = corners(qOf('p-scale').figure.svg), at = (v, a, b) => angAt(c[v], c[a], c[b]);
  ratio(len(c, 'AB'), len(c, 'DE'), 'AB = DE');
  [['A', 'BC', 'D', 'EF'], ['B', 'AC', 'F', 'DE'], ['C', 'AB', 'E', 'DF']].forEach(([p, x, r, y]) => assert.ok(Math.abs(at(p, x[0], x[1]) - at(r, y[0], y[1])) < 1, p + ' = ' + r));
  assert.ok(Math.abs(len(c, 'AC') - len(c, 'DF')) > 10, 'not congruent');
});

test('p-order: ticks and arcs of the picture match A–N, B–P, C–M', () => {
  const c = corners(qOf('p-order').figure.svg);
  ratio(len(c, 'AB'), len(c, 'NP'), 'AB = NP'); ratio(len(c, 'BC'), len(c, 'PM'), 'BC = PM'); ratio(len(c, 'AC'), len(c, 'NM'), 'AC = NM');
  assert.ok(Math.abs(len(c, 'AC') - len(c, 'NP')) > 10 && Math.abs(len(c, 'AC') - len(c, 'PM')) > 10, 'only MN fits AC');
});

test('a-frames: 6 and 8 are drawn to scale and the third bar has no number', () => {
  const svg = qOf('a-frames').figure.svg;
  assert.deepEqual(labelsOf(svg, '').map((l) => l.t).sort(), ['6 cm', '6 cm', '8 cm', '8 cm']);
  const polys = polyOf(svg);
  polys.forEach((p) => ratio(sides(p)[2] / sides(p)[0], 6 / 8, '6 : 8'));
  sides(polys[0]).forEach((d, i) => ratio(d, sides(polys[1])[i], 'same frame'));
});

/** Triangles with two sides b (next to the angle) and a (opposite the angle): lengths of the third side. */
function ssa(a, b, deg) {
  const r = deg * Math.PI / 180, d = a * a - (b * Math.sin(r)) ** 2;
  return d < 0 ? [] : [...new Set([b * Math.cos(r) + Math.sqrt(d), b * Math.cos(r) - Math.sqrt(d)])].filter((x) => x > 1e-9);
}
test('a-case-sort: every tile is drawn to its numbers; tile 4 allows exactly two triangles', () => {
  const it = qOf('a-case-sort').items, P0 = it.map((x) => polyOf(x.svg));
  const triple = (p) => sides(p).slice().sort((a, b) => a - b);
  triple(P0[0][0]).forEach((d, i) => ratio(d / triple(P0[0][0])[0], [5, 6, 7][i] / 5, 'tile 0'));
  { const [p] = P0[1], s = sides(p); ratio(s[2] / s[0], 4 / 7, 'tile 1'); assert.ok(Math.abs(angAt(p[0], p[1], p[2]) - 60) < 1); }
  { const [p] = P0[2]; assert.ok(Math.abs(angAt(p[0], p[1], p[2]) - 40) < 1 && Math.abs(angAt(p[1], p[0], p[2]) - 65) < 1); }
  { const [a, b] = P0[3].map(triple), per = (t) => t.reduce((x, y) => x + y, 0), k = per(a) / 18;
    ratio(per(a), per(b), 'equal perimeters');
    [5, 6, 7].forEach((n, i) => ratio(a[i] / k, n, 'tile 3 left')); [4, 7, 7].forEach((n, i) => ratio(b[i] / k, n, 'tile 3 right')); }
  { const [p] = P0[4], s = sides(p), k = s[2] / 8;               // p[0] holds the angle, p[2] is the shared corner of the 8 and 5 sides
    ratio(s[1] / k, 5, 'the 5 cm side'); assert.ok(Math.abs(angAt(p[0], p[1], p[2]) - 35) < 1);
    const third = ssa(5, 8, 35);
    assert.equal(third.length, 2, 'two triangles'); assert.ok(Math.abs(third[0] - third[1]) > 1);
    ratio(s[0] / k, third[0], 'the drawn triangle is one of the two');
    assert.equal(ssa(8, 5, 35).length, 1, 'the angle opposite the longer side would give one triangle only');
    assert.match(it[4].alt.vi, /đối diện cạnh 5 cm/); assert.equal(it[4].bucket, 'b3'); }
  assert.deepEqual(plain(it.map((x) => x.bucket)), ['b1', 'b1', 'b2', 'b3', 'b3']);
});

test('a-proof-order: the first tile marks what the second one lists: AB, ∠B, BC', () => {
  const [first, second] = qOf('a-proof-order').items;
  const polys = polyOf(first.svg), ticks = [...first.svg.matchAll(/<line\b/g)].length;
  assert.equal(polys.length, 2); assert.equal(ticks, 6, 'one tick on AB and two on BC, twice'); assert.equal(sectorsOf(first.svg).length, 2);
  assert.deepEqual(labelsOf(second.svg, '').map((l) => l.t), ['AB = DE', '∠B = ∠E', 'BC = EF']);
});

test('a-own: OA = OC on one line, OD = 0.6 OB on the other, so CD differs from AB', () => {
  const q = qOf('a-own'), seg = segmentsOf(q.figure.svg), O = [200, 130];
  const [A, C] = seg[0], [B, D] = seg[1], d = (p, r) => Math.hypot(p[0] - r[0], p[1] - r[1]);
  ratio(d(O, A), d(O, C), 'OA = OC'); ratio(d(O, D) / d(O, B), 0.6, 'OD = 0.6 OB');
  assert.ok(gapDeg(degOf(O, A), degOf(O, C) + 180) < 1 && gapDeg(degOf(O, B), degOf(O, D) + 180) < 1, 'straight lines through O');
  assert.ok(Math.abs(d(A, B) - d(C, D)) > 20);
  assert.equal(q.points.length, 3);
  ['OA = OC', 'đối đỉnh', 'c.g.c', 'OD = OB', 'ΔOAB = ΔOCD', 'CD = AB'].forEach((t) => { assert.ok(q.model.vi.includes(t), t); assert.ok(q.points.some((p) => p.vi.includes(t)), t); });
  assert.match(q.explain.vi, /người lớn/); assert.match(q.explain.en, /adult/);
});

test('one language at a time: the numbers a question needs stay in the picture', () => {
  const need = { 'p-ssa': ['50°', '5 cm', '7 cm'], 'p-equal-base': ['40°'], 'a-plot': ['52°', '71°'], 'a-frames': ['6 cm', '8 cm'], 'p-sum-error': ['50°', '60°', '80°'] };
  Object.keys(need).forEach((id) => ['vi', 'en'].forEach((lang) => need[id].forEach((t) => assert.ok(seenIn(qOf(id).figure.svg, lang).includes(t), id + ' ' + lang + ' ' + t))));
});
