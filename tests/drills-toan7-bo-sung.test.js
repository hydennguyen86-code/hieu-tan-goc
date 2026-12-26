/* Luyện bổ sung Toán 7 (drills/toan7-bo-sung.js). Tự nạp tệp của mình, không dựa vào việc nối sẵn ở js/drills.js hay js/skill-map.js.
 * Kiểm khung và phủ kĩ năng, TÍNH LẠI đáp án và phương án sai dạng số, thử đa thức bằng nhiều giá trị x,
 * đọc lại bảng và đo hình từ SVG rồi suy ra đáp án, cân bằng vị trí và độ dài đáp án. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
['drills/toan7-bo-sung.js', ...pathScripts()].forEach(env.run);
const plain = (x) => JSON.parse(JSON.stringify(x));
const SETS = plain(KL.toan7BoSungDrills);
const QS = SETS.flatMap((s) => s.questions);
const byId = Object.fromEntries(QS.map((q) => [q.id, q]));
const VI = /[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ]/i;
const right = (id) => byId[id].options.find((o) => o.correct).text.vi;
const wrong = (id) => byId[id].options.filter((o) => !o.correct).map((o) => o.text.vi);
const svg = (id) => byId[id].figure.svg;
const near = (a, b, msg, e) => assert.ok(Math.abs(a - b) < (e || 0.11), (msg || '') + ' ' + a + ' ≠ ' + b);
/** Số đầu tiên trong chuỗi: dấu trừ −, dấu phẩy thập phân, phân số, khoảng trắng nhóm nghìn. */
const val = (s) => { const m = /(−?)(\d+(?: \d{3})*(?:,\d+)?)(?:\/(\d+))?/.exec(s); return (m[1] ? -1 : 1) * +m[2].replace(/ /g, '').replace(',', '.') / (m[3] ? +m[3] : 1); };
const attrs = (tag) => Object.fromEntries([...tag.matchAll(/([\w-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));
const tags = (id, re) => (svg(id).match(new RegExp('<\\w+[^>]*' + re + '[^>]*>', 'g')) || []).map(attrs);
const texts = (id) => [...svg(id).matchAll(/<text(?: class="(\w+)[^"]*")?[^>]*>([^<]*)<\/text>/g)].filter((m) => m[1] !== 'en').map((m) => m[2]);
const rows = (id, cols) => { const all = texts(id); assert.equal(all.length % cols, 0, id); return Array.from({ length: all.length / cols }, (_, r) => all.slice(cols * r, cols * (r + 1))); };
const only = (list, msg) => { assert.equal(list.length, 1, msg); return list[0]; };
const seg = (id, k) => { const t = tags(id, 'data-seg="' + k + '"')[0]; return { x1: +t.x1, y1: +t.y1, x2: +t.x2, y2: +t.y2 }; };
const len = (s) => Math.hypot(s.x2 - s.x1, s.y2 - s.y1);
const P = (id, k) => { const t = tags(id, 'data-pt="' + k + '"')[0]; return [+t.cx, +t.cy]; };
const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
/** Góc ABC (độ), đỉnh ở b. */
const ang = (a, b, c) => { const u = [a[0] - b[0], a[1] - b[1]], v = [c[0] - b[0], c[1] - b[1]]; return Math.acos((u[0] * v[0] + u[1] * v[1]) / Math.hypot(...u) / Math.hypot(...v)) * 180 / Math.PI; };
/** Toạ độ các đỉnh của một path M … L … Z. */
const verts = (id, part) => [...tags(id, 'data-part="' + part + '"')[0].d.matchAll(/[ML](-?[\d.]+) (-?[\d.]+)/g)].map((m) => [+m[1], +m[2]]);
/** Tính giá trị một biểu thức viết như trong đề (số mũ nhỏ, dấu −, nhân ẩn). */
const SUP = { '²': 2, '³': 3, '⁴': 4, '⁵': 5, '⁶': 6, '⁷': 7, '¹⁰': 10 };
const ev = (s, v) => {
  const js = s.replace(/−/g, '-').replace(/¹⁰|[²³⁴⁵⁶⁷]/g, (m) => '**' + SUP[m]).replace(/·/g, '*').replace(/ : /g, ' / ')
    .replace(/(\d|\))\s*(?=[a-z(])/g, '$1*').replace(/([a-z])(?=[a-z(])/g, '$1*').replace(/-(\d*\*?)([a-z]\*\*)/g, (m, c, x) => '+(-1)*' + (c || '') + x);
  return Function(...Object.keys(v), 'return ' + js)(...Object.values(v));
};
const same = (a, b, vars, msg) => vars.forEach((v) => near(ev(a, v), ev(b, v), msg || a, 1e-6));
const XS = [-3, -1, 2, 5].map((x) => ({ x }));
/** Đúng một lựa chọn bằng biểu thức chuẩn. */
const poly = (id, expr, vars) => { const ok = byId[id].options.filter((o) => (vars || XS).every((v) => Math.abs(ev(o.text.vi, v) - (typeof expr === 'function' ? expr(v) : ev(expr, v))) < 1e-6)); assert.equal(only(ok, id).correct, true, id); };
const isPoly = (id, list) => list.forEach((e, i) => assert.ok(wrong(id).some((w) => XS.every((v) => Math.abs(ev(w, v) - ev(e, v)) < 1e-6)), id + ' lỗi ' + i));

test('khung: 3 bộ, mỗi bộ 8–15 câu, 19 kĩ năng có thật của Toán 7, mỗi kĩ năng 2 câu, xem lại đúng bài', () => {
  const skills = plain(KL.today.SKILLS).filter((s) => s.course === 'toan7'), keys = SETS.flatMap((s) => s.levels.map((l) => l.key));
  assert.deepEqual(keys.slice().sort(), 'prop-cross prop-share pq-kind pq-inverse poly-value poly-collect prob-value tri-ineq tri-angle tri-perp gr-measure gr-shortest prism-lateral pop-addsub pop-mul pdiv-mono pdiv-long aexpr-words tm-centroid'.split(' ').sort());
  assert.equal(SETS.length, 3);
  SETS.forEach((s) => {
    assert.match(s.id, /^toan7-bs-[a-z0-9-]+$/);
    assert.match(s.title.vi, /^Luyện bổ sung · /); assert.match(s.title.en, /^More practice · /);
    assert.ok(s.questions.length >= 8 && s.questions.length <= 15, s.id);
    assert.deepEqual(s.questions.map((q) => q.level), s.levels.flatMap((l) => [l.key, l.key]));
    s.levels.forEach((l) => {
      assert.equal(l.count, 2);
      const qs = s.questions.filter((q) => q.level === l.key), sk = skills.find((x) => x.id === l.key);
      assert.deepEqual(qs.map((q) => q.id), [l.key + '-de1', l.key + '-de2']);
      qs.forEach((q) => { assert.equal(q.review, sk.lesson, q.id); assert.ok(KL.lessons[q.review]); });
    });
  });
  assert.equal(new Set(QS.map((q) => q.id)).size, QS.length);
});

test('mỗi câu: 4 lựa chọn, một đáp án đúng, song ngữ, dấu thập phân đúng kiểu, giọng văn đúng quy ước', () => {
  QS.forEach((q) => {
    assert.ok(['compute', 'real-world', 'find-error', 'explain', 'what-if'].includes(q.kind), q.id);
    assert.equal(q.options.length, 4, q.id);
    assert.equal(q.options.filter((o) => o.correct).length, 1, q.id);
    ['vi', 'en'].forEach((l) => assert.equal(new Set(q.options.map((o) => o.text[l])).size, 4, q.id));
    [q.prompt, q.explain, ...q.options.flatMap((o) => [o.text, o.feedback])].forEach((b) => {
      assert.ok(b.vi.trim() && b.en.trim(), q.id);
      assert.ok(!VI.test(b.en), q.id + ': ' + b.en);
      assert.ok(!/\d\.\d/.test(b.vi) && !/\d,\d/.test(b.en), q.id + ': ' + b.vi);
      assert.ok(!/Con đã|(câu|như) trên/i.test(b.vi), q.id + ': ' + b.vi);
      assert.ok(!/(^| )-\d/.test(b.vi + b.en), q.id + ': dấu trừ phải là −');
    });
    assert.match(q.prompt.vi, /[?.]$/, q.id);
  });
  ['find-error', 'what-if', 'compute', 'real-world', 'explain'].forEach((k) => assert.ok(QS.filter((q) => q.kind === k).length >= 2, k));
});

test('phản hồi của phương án sai không đọc ra đáp số', () => {
  QS.forEach((q) => {
    const ok = q.options.find((o) => o.correct);
    ['vi', 'en'].forEach((l) => q.options.filter((o) => !o.correct).forEach((o) => {
      const re = new RegExp('(^|[^\\d/A-Za-zÀ-ỹ])' + ok.text[l].replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '($|[^\\d/A-Za-zÀ-ỹ])', 'i');
      assert.ok(!re.test(o.feedback[l]), q.id + ' (' + l + '): ' + o.feedback[l]);
    }));
  });
});

test('đáp án đúng rải đều bốn vị trí; dài nhất / ngắn nhất duy nhất ≤ 1/3 số câu ở cả vi và en', () => {
  const pos = [0, 0, 0, 0];
  QS.forEach((q) => { pos[q.options.findIndex((o) => o.correct)]++; });
  assert.ok(Math.max(...pos) - Math.min(...pos) <= 1, pos.join(' '));
  ['vi', 'en'].forEach((l) => {
    let long = 0, short = 0;
    QS.forEach((q) => {
      const r = q.options.find((o) => o.correct).text[l].length, w = q.options.filter((o) => !o.correct).map((o) => o.text[l].length);
      if (r > Math.max(...w)) long++;
      if (r < Math.min(...w)) short++;
    });
    assert.ok(long <= QS.length / 3 && short <= QS.length / 3, l + ' ' + long + ' ' + short);
  });
});

/** Đáp án và ba phương án sai dạng số: tính lại theo đúng lỗi ghi ở chú thích. */
const seen = new Set();
const numeric = (id, answer, errors) => {
  seen.add(id);
  near(val(right(id)), answer, id, 1e-6);
  const w = wrong(id).filter((t) => /\d/.test(t)).map(val).sort((a, b) => a - b), e = errors.slice().sort((a, b) => a - b);
  assert.equal(w.length, e.length, id); w.forEach((x, i) => near(x, e[i], id + ' wrong', 1e-6));
  assert.equal(new Set([answer, ...errors]).size, errors.length + 1, id);
};

test('tỉ lệ, xác suất: tính lại đáp án và phương án sai', () => {
  assert.equal(9 * 12, 108); assert.equal(15 * 20, 300); assert.equal(9 * 20, 12 * 15); assert.notEqual(9 * 15, 12 * 20);
  assert.match(right('prop-cross-de1'), /9 · 20 với 12 · 15/);
  numeric('prop-cross-de2', 9 * 36 / 12, [9 + (36 - 12), 36 * 12 / 9, 36 / (12 - 9)]);
  numeric('prop-share-de1', 84 / (5 + 7), [84 / 2, 84 / 7, 84 / 12 * 5]);
  const cell = tags('prop-share-de1', 'data-cell='); assert.equal(cell.filter((c) => c['data-cell'] === 'A').length, 5); assert.equal(cell.filter((c) => c['data-cell'] === 'B').length, 7);
  assert.equal(new Set(cell.map((c) => c.width)).size, 1);
  const part = 48 / (6 - 2); assert.deepEqual([2, 5, 6].map((k) => k * part), [24, 60, 72]); assert.match(right('prop-share-de2'), /48 quyển/);
  const [x, y] = rows('pq-kind-de1', 5).map((r) => r.slice(1).map(Number)), prod = x.map((a, i) => a * y[i]), quo = x.map((a, i) => y[i] / a);
  assert.equal(new Set(prod).size, 1); assert.ok(new Set(quo).size > 1); assert.equal(right('pq-kind-de1'), 'Tỉ lệ nghịch, hệ số ' + prod[0]);
  assert.ok(wrong('pq-kind-de1').includes('Tỉ lệ thuận, hệ số ' + quo[0])); assert.ok(wrong('pq-kind-de1').includes('Tỉ lệ nghịch, hệ số ' + (x[0] + y[0])));
  const [h, c] = rows('pq-kind-de2', 4).map((r) => r.slice(1).map(Number)); h.forEach((t, i) => assert.equal(c[i], 24 - 3 * t));
  assert.equal(new Set(h.map((t, i) => t * c[i])).size, 3); assert.equal(new Set(h.map((t, i) => c[i] / t)).size, 3); assert.match(right('pq-kind-de2'), /không tỉ lệ thuận, cũng không tỉ lệ nghịch/);
  numeric('pq-inverse-de1', -6 * 5 / 10, [3, 5 / -6 * 10, 5 - (10 + 6)]);
  numeric('pq-inverse-de2', 160 * 30 * 30 / (40 * 40), [160 * 30 / 40, 160 - 10, Math.round(160 * 40 / 30)]);
  tags('pq-inverse-de2', 'data-tile=').forEach((t) => { near(t.width / 4, +t['data-tile']); near(t.height / 4, +t['data-tile']); });
  // vòng quay: đo góc từng ô từ đường cung
  const spin = {}; tags('prob-value-de1', 'data-spin=').forEach((t) => {
    const n = t.d.match(/-?[\d.]+/g).map(Number), c0 = [n[0], n[1]]; (spin[t['data-spin']] = spin[t['data-spin']] || []).push(ang([n[2], n[3]], c0, [n[9], n[10]]));
  });
  Object.values(spin).forEach((s) => near(s.reduce((a, b) => a + b, 0), 360, '', 1));
  assert.equal(right('prob-value-de1'), 'Vòng ' + only(Object.keys(spin).filter((k) => spin[k].length === 5 && spin[k].every((a) => Math.abs(a - 72) < 0.5))));
  assert.deepEqual(Object.values(spin).map((s) => s.length), [4, 5, 5, 6]);
  numeric('prob-value-de2', 20 - 8, [20, 20 + 8, 20 - 3]);
});

test('biểu thức, đa thức: thử nhiều giá trị của biến, đúng một lựa chọn khớp', () => {
  // 3(a − b)² và lời đọc của từng lựa chọn
  const read = { 'Ba lần bình phương của hiệu a và b': (a, b) => 3 * (a - b) ** 2, 'Bình phương của ba lần hiệu a và b': (a, b) => (3 * (a - b)) ** 2, 'Ba lần hiệu của bình phương a và bình phương b': (a, b) => 3 * (a * a - b * b), 'Hiệu của ba lần bình phương a và bình phương b': (a, b) => 3 * a * a - b * b };
  const fits = byId['aexpr-words-de1'].options.filter((o) => [[2, 1], [5, 2], [4, 7]].every(([a, b]) => read[o.text.vi](a, b) === ev('3(a − b)²', { a, b })));
  assert.equal(only(fits).correct, true);
  poly('aexpr-words-de2', ({ x, y }) => x * y - 4 * 9, [{ x: 20, y: 12 }, { x: 15, y: 9 }]);
  assert.equal(tags('aexpr-words-de2', 'data-part="corner"').length, 4); tags('aexpr-words-de2', 'data-part="corner"').forEach((c) => assert.equal(c.width, c.height));
  const p = (x) => -(x * x) - 4 * x + 3; near(ev('−x² − 4x + 3', { x: -3 }), p(-3));
  numeric('poly-value-de1', p(-3), [9 + 12 + 3, -9 - 12 + 3, -9 + (-4 - 3) + 3]);
  const [xs, qs] = rows('poly-value-de2', 5).map((r) => r.slice(1).map(val)); assert.deepEqual(xs, [-2, -1, 1, 2]);
  assert.equal(val(right('poly-value-de2').replace('Cột x = ', '')), only(xs.filter((x, i) => 2 * x * x + 3 * x !== qs[i]))); assert.equal(qs[1], 2 * -1 + 3 * -1);
  same(right('poly-collect-de1'), '4x − 3x² + 6 − x + 5x²', XS); assert.match(right('poly-collect-de1'), /^2x² \+ 3x \+ 6$/); isPoly('poly-collect-de1', ['8x² + 3x + 6', '2x² + 5x + 6', '2x² + 3x + 6']);
  const zero = (k) => [1, 2, 5].every((x) => Math.abs(3 * x ** 4 + k * x * x + 2 * x - 3 * x ** 4 - 5 * x * x - 2 * x) < 1e-9);
  assert.equal(val(right('poly-collect-de2')), only([5, -5, 0, 3].filter(zero))); assert.deepEqual(wrong('poly-collect-de2'), ['k = −5', 'k = 0', 'k = 3']); seen.add('poly-collect-de2');
  poly('pop-addsub-de1', '(4x² − x + 6) − (x² − 5x − 2)'); isPoly('pop-addsub-de1', ['4x² − x + 6 − x² − 5x − 2', '4x² − x + 6 − x² + 5x − 2', '4x² − x + 6 + x² − 5x − 2']);
  poly('pop-addsub-de2', '(5x + 6) − (x + 4) − (2x − 1)'); isPoly('pop-addsub-de2', ['5x + 6 − 3x + 3', '5x + 6 + 3x + 3', '5x + 6 − x − 4']);
  const tri = verts('pop-addsub-de2', 'tri').map((v) => v.map((c) => c / 24)); near(dist(tri[1], tri[2]), ev('2x + 3', { x: 4 })); near(dist(tri[0], tri[1]), 4 + 4); near(dist(tri[0], tri[2]), 2 * 4 - 1); near(11 + 8 + 7, 5 * 4 + 6);
  poly('pop-mul-de1', '(x + 6)(x − 2)'); isPoly('pop-mul-de1', ['x² + 4x + 12', 'x² − 12', 'x² + 4x + 6 − 2']);
  assert.deepEqual(rows('pop-mul-de1', 3), [['·', 'x', '−2'], ['x', 'x²', '−2x'], ['6', '6x', '?']]);
  poly('pop-mul-de2', '(x + 7)(x + 3) − (x + 7)x'); isPoly('pop-mul-de2', ['3x + 7', '(x + 7)(x + 3)', 'x + 7 + 3']);
  const yard = (k) => tags('pop-mul-de2', 'data-part="' + k + '"')[0]; [yard('old'), yard('new')].forEach((r) => near(r.width / 21, 5 + 7)); near(yard('old').height / 21, 5); near(yard('new').height / 21, 3); near(+yard('old').y + +yard('old').height, +yard('new').y);
  poly('pdiv-mono-de1', ({ x }) => (-20 * x ** 7) / (4 * x ** 3)); isPoly('pdiv-mono-de1', ['5x⁴', '−5x¹⁰', '−16x⁴']);
  poly('pdiv-mono-de2', ({ x }) => (15 * x ** 3 + 10 * x * x) / (5 * x * x)); isPoly('pdiv-mono-de2', ['3x³ + 2x²', '3x⁵ + 2x⁴', '5x']);
  const deg = (s) => (/x³/.test(s) ? 3 : /x²/.test(s) ? 2 : /x/.test(s) ? 1 : 0); assert.equal(only(byId['pdiv-long-de1'].options.filter((o) => deg(o.text.vi) < 2)).correct, true);
  const qr = byId['pdiv-long-de2'].options.filter((o) => { const [, q, r] = /^Thương (.+), dư (−?\d+)$/.exec(o.text.vi); return XS.every(({ x }) => Math.abs((x + 3) * ev(q, { x }) + val(r) - (2 * x * x + 9 * x + 11)) < 1e-9); });
  assert.equal(only(qr).correct, true); assert.equal(11 - 15 * 3, -34); assert.equal(11 + 9, 20); assert.equal(11 - 9 * 3, -16);
});

test('tam giác, đo gián tiếp, lăng trụ: tính lại đáp án', () => {
  const tri = (a, b, c) => { const s = [a, b, c].sort((x, y) => x - y); return s[0] + s[1] > s[2]; };
  numeric('tri-ineq-de1', only([6, 7, 11, 15].filter((x) => !tri(5, 11, x))), [7, 11, 15]);
  let best = 0; for (let a = 1; a < 24; a++) for (let b = 1; a + b < 24; b++) if (tri(a, b, 24 - a - b)) best = Math.max(best, a);
  numeric('tri-ineq-de2', best, [24 / 2, 24 / 3, 24 - 2]);
  const [A, B, C] = verts('tri-angle-de1', 'tri'); near(ang(B, A, C), 48, 'A', 0.4); near(ang(A, B, C), 61, 'B', 0.4); near(ang(A, C, B), 71, 'C', 0.4);
  const L = { BC: dist(B, C), CA: dist(C, A), AB: dist(A, B) }; assert.equal(right('tri-angle-de1'), Object.keys(L).sort((a, b) => L[a] - L[b]).join(' < '));
  // AB = 8, AC = 10: với mọi BC hợp lệ, ∠B > ∠C; ∠A và ∠B thay nhau lớn nhất
  const deg3 = (a, b, c) => Math.acos((b * b + c * c - a * a) / (2 * b * c)); const big = new Set();
  for (let bc = 3; bc < 18; bc++) { const a = deg3(bc, 10, 8), b = deg3(10, bc, 8), c = deg3(8, bc, 10); assert.ok(b > c); big.add(a > b ? 'A' : 'B'); }
  assert.equal(big.size, 2); assert.equal(right('tri-angle-de2'), '∠B lớn hơn ∠C');
  const id = 'tri-perp-de1', lens = { AP: len(seg(id, 'AP')), AQ: len(seg(id, 'AQ')), AR: len(seg(id, 'AR')) }, d = seg(id, 'd');
  near(ang(P(id, 'A'), P(id, 'Q'), P(id, 'R')), 90, 'vuông', 0.6); near(P(id, 'A')[0], P(id, 'P')[0], 'AP thẳng đứng', 0.3);
  ['P', 'Q', 'R'].forEach((k) => near(dist(P(id, k), [d.x1, d.y1]) + dist(P(id, k), [d.x2, d.y2]), len(d), k + ' nằm trên d', 0.3));
  assert.equal(right(id), 'Đoạn ' + Object.keys(lens).sort((a, b) => lens[a] - lens[b])[0]);
  assert.ok(35 < 40); assert.match(right('tri-perp-de2'), /^Không thể/);
  const h = 'gr-measure-de1', O = P(h, 'O'); [['A', 18], ['C', 18], ['B', 25], ['D', 25]].forEach(([k, m]) => near(dist(P(h, k), O) / 5, m, k)); near(ang(P(h, 'A'), O, P(h, 'C')), 180, '', 0.6); near(ang(P(h, 'B'), O, P(h, 'D')), 180, '', 0.6);
  const ab = dist(P(h, 'A'), P(h, 'B')), eq = byId[h].options.map((o) => o.text.vi.slice(-2)).filter((s) => Math.abs(dist(P(h, s[0]), P(h, s[1])) - ab) < 1); assert.equal(right(h), 'Đoạn ' + only(eq));
  const i = 'gr-measure-de2'; near(ang(P(i, 'A'), P(i, 'B'), P(i, 'C')), 80, '', 0.4); near(ang(P(i, 'A'), P(i, 'C'), P(i, 'B')), 50, '', 0.4); near(dist(P(i, 'B'), P(i, 'C')) / 6, 36); near(dist(P(i, 'A'), P(i, 'B')) / 6, 36);
  assert.equal(180 - 80 - 50, 50); numeric(i, 36, [72, 36 * 50 / 80]);
  const sets = rows('gr-shortest-de1', 4).slice(1).map((r) => r.map(val)); assert.equal(right('gr-shortest-de1'), 'Bộ ' + only(sets.filter((r) => tri(r[1], r[2], r[3])))[0]);
  const g = 'gr-shortest-de2'; near(len(seg(g, 'NH')) / 8, 21); near(len(seg(g, 'NK')) / 8, 29); near(dist(P(g, 'H'), P(g, 'K')) / 8, 20); near(ang(P(g, 'N'), P(g, 'H'), P(g, 'K')), 90);
  assert.equal(21 * 21 + 20 * 20, 29 * 29); numeric(g, 21 * 40000, [29 * 40000, 20 * 40000, 50 * 40000]);
  const f = tags('prism-lateral-de1', 'data-face='); f.forEach((r) => { near(r.width / 15, +r['data-face']); near(r.height / 15, 10); });
  const w = f.map((r) => +r['data-face']); assert.deepEqual(w, [5, 6, 7]); numeric('prism-lateral-de1', 18 * 10, [(5 + 6) * 10, 5 * 6 * 7, 18 + 10]);
  assert.equal(right('prism-lateral-de2'), 'Chu vi của mặt đáy');
  const m = 'tm-centroid-de1', am = seg(m, 'AM'), at = Object.fromEntries(tags(m, 'data-mark=').map((t) => [t['data-mark'], Math.hypot(t.cx - am.x1, t.cy - am.y1) / len(am)]));
  [1 / 3, 1 / 2, 2 / 3, 1].forEach((r, k) => near(at[k + 1], r, '', 0.005)); assert.equal(right(m), 'Điểm ' + only(Object.keys(at).filter((k) => Math.abs(at[k] - 2 / 3) < 0.005)));
  const t = 'tm-centroid-de2', G = P(t, 'G'); near(dist(P(t, 'B'), G) / 17, 8); near(dist(P(t, 'P'), G) / 17, 3); near(dist(P(t, 'B'), P(t, 'N')) / 17, 12); near(dist(P(t, 'C'), P(t, 'P')) / 17, 9);
  [['P', 'A', 'B'], ['N', 'A', 'C']].forEach(([k, a, b]) => [0, 1].forEach((j) => near(P(t, k)[j], (P(t, a)[j] + P(t, b)[j]) / 2, k, 0.2)));
  numeric(t, 12 + 9, [16 + 6, 12 + 3 * 1.5, 8 + 3]);
  const s = 'prop-cross-de2', px = (k) => { const l = tags(s, 'data-part="' + k + '"')[0]; return Math.hypot(l.x2 - l.x1, l.y2 - l.y1) / 6; }; near(px('pole'), 9); near(px('pole-shadow'), 12); near(px('tree-shadow'), 36); near(px('tree'), 27);
});

test('mọi câu dạng số đều được tính lại', () => {
  QS.filter((q) => q.options.every((o) => /^(k = )?−?\d[\d ,/]*( (cm|dm|m|cm²|đồng|viên|quả|phiếu))?$/.test(o.text.vi))).forEach((q) => assert.ok(seen.has(q.id), q.id));
  assert.ok(seen.size >= 12);
});

test('hình: ít nhất 1/3 số câu, khung 400, chữ ≥ 20, an toàn, nhãn và mô tả song ngữ', () => {
  const figs = QS.filter((q) => q.figure);
  assert.ok(figs.length >= QS.length / 3);
  figs.forEach((q) => {
    const s = q.figure.svg, h = +/^<svg viewBox="0 0 400 (\d+)"/.exec(s)[1];
    assert.ok(!/<script|\son\w+=|javascript:|<foreignObject|<image|href=/i.test(s), q.id);
    assert.ok(!/NaN|undefined/.test(s), q.id);
    (s.match(/font-size="(\d+)"/g) || []).forEach((m) => assert.ok(+m.match(/\d+/)[0] >= 20, q.id + ' ' + m));
    [...s.matchAll(/<text[^>]* x="([\d.]+)" y="([\d.]+)"/g)].forEach((m) => assert.ok(+m[1] > 0 && +m[1] < 400 && +m[2] > 15 && +m[2] < h, q.id));
    assert.ok(q.figure.alt.vi && q.figure.alt.en && !VI.test(q.figure.alt.en), q.id);
    [...s.matchAll(/<g class="bi-svg"><text class="vi"[^>]*>([^<]*)<\/text><text class="en(?: en-swap)?"[^>]*>([^<]*)<\/text><\/g>/g)].forEach((p) => assert.ok(!VI.test(p[2]), p[2]));
    [...s.replace(/<g class="bi-svg">.*?<\/g>/g, '').matchAll(/<text[^>]*>([^<]*)</g)].forEach((m) => assert.ok(!VI.test(m[1]), q.id + ': ' + m[1]));
  });
});

test('chữ trong ô bảng và ô sơ đồ nằm giữa ô, thẳng hàng, ở cả ba chế độ song ngữ, chỉ vi, chỉ en', () => {
  const shown = { both: (c) => !/en-swap/.test(c), vi: (c) => !/\ben\b/.test(c), en: (c) => !/\bvi\b/.test(c) };
  let n = 0;
  QS.filter((q) => q.figure).forEach((q) => {
    const boxes = tags(q.id, 'data-mid='), list = (svg(q.id).match(/<text[^>]*>/g) || []).map(attrs);
    boxes.forEach((b) => Object.keys(shown).forEach((mode) => {
      n++;
      const inside = list.filter((t) => shown[mode](t.class || '') && +t.x > +b.x && +t.x < +b.x + +b.width && +t.y > +b.y && +t.y < +b.y + +b.height);
      assert.ok(inside.length, q.id + ' ' + mode + ': ô trống');
      inside.forEach((t) => { near(+t.y, +b.y + b.height / 2 + 7, q.id + ' ' + mode, 0.6); assert.equal(+t['font-size'], 20); });
      if (b['data-mid'] === 'cell') { assert.equal(inside.length, 1, q.id); near(+inside[0].x, +b.x + b.width / 2, q.id, 0.6); }
      assert.equal(new Set(inside.map((t) => t.x)).size, inside.length, q.id + ' ' + mode + ': hai dòng chồng trong một ô');
    }));
  });
  assert.ok(n > 30);
});
