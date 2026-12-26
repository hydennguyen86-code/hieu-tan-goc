/* Luyện học kì 1 Toán 3 (drills/toan3-hoc-ki-1.js): 10 kĩ năng × 3 câu, 3 bộ.
 * Kiểm khung, phủ kĩ năng, cân bằng đáp án, TÍNH LẠI đáp số và từng phương án sai dạng số, ĐO hình từ toạ độ SVG.
 * Tự nạp tệp, không dựa vào js/drills.js đã nối sẵn. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const env = load({ lessons: ['m3-find-unknown', 'm3-times-more-less', 'm3-two-step', 'm3-midpoint', 'm3-angles-shapes'] });
const KL = env.KL;
['js/drills.js', 'drills/toan3-hoc-ki-1.js', 'js/skill-map.js'].forEach(env.run);
const SETS = KL.toan3Hk1Drills, QS = SETS.flatMap((s) => s.questions);
const byId = Object.fromEntries(QS.map((q) => [q.id, q]));
const right = (q) => q.options.find((o) => o.correct);
const VI = /[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ]/i;
const SKILLS = ['fu-addsub', 'fu-muldiv', 'tm-scale', 'tm-ratio', 'ts-plan', 'ts-solve', 'mp-between', 'mp-mid', 'as-angle', 'as-shape'];
const svg = (id) => byId[id].figure.svg;
const count = (s, re) => (s.match(re) || []).length;
const words = (s) => s.split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w)).length;
/** [x, y, width, height] của mọi <rect> có lớp cls. */
const rects = (id, cls) => [...svg(id).matchAll(new RegExp('<rect class="' + cls + '" x="([\\d.]+)" y="([\\d.]+)" width="([\\d.]+)" height="([\\d.]+)"', 'g'))].map((m) => m.slice(1).map(Number));
const lines = (id, cls) => [...svg(id).matchAll(new RegExp('<line class="' + cls + '" x1="([\\d.]+)" y1="([\\d.]+)" x2="([\\d.]+)" y2="([\\d.]+)"', 'g'))].map((m) => m.slice(1).map(Number));
const points = (s) => Object.fromEntries([...s.matchAll(/<circle cx="([\d.]+)" cy="([\d.]+)" r="\d+" fill="[^"]+" class="pt" data-name="(\w+)"/g)].map((m) => [m[3], [+m[1], +m[2]]]));
/** Góc giữa hai cạnh vẽ từ cùng một đỉnh. */
const angle = ([a, b]) => { assert.deepEqual(a.slice(0, 2), b.slice(0, 2)); const d = Math.abs(Math.atan2(a[3] - a[1], a[2] - a[0]) - Math.atan2(b[3] - b[1], b[2] - b[0])) * 180 / Math.PI; return d > 180 ? 360 - d : d; };
const near = (x, v, tol, msg) => assert.ok(Math.abs(x - v) <= tol, msg + ': ' + x + ' ≠ ' + v);

test('3 bộ, mỗi bộ 8–15 câu; 10 kĩ năng × 3 câu; review đúng bài gốc của kĩ năng; đăng ký được', () => {
  assert.deepEqual([...SETS.map((s) => s.id)], ['hk1-tim-so-toan3', 'hk1-hai-buoc-toan3', 'hk1-hinh-toan3']);
  assert.deepEqual([...SETS.flatMap((s) => s.levels.map((l) => l.key))], SKILLS);
  assert.equal(QS.length, 30); assert.equal(new Set(QS.map((q) => q.id)).size, 30);
  SETS.forEach((s) => {
    assert.ok(s.questions.length >= 8 && s.questions.length <= 15, s.id);
    assert.deepEqual([...new Set(s.questions.map((q) => q.review))], [...s.reviews]);
    s.levels.forEach((l) => {
      const qs = s.questions.filter((q) => q.level === l.key);
      assert.equal(l.count, 3); assert.deepEqual([...qs.map((q) => q.id)], [1, 2, 3].map((n) => l.key + '-de' + n));
      const sk = KL.skillMap.toan3.find((x) => x.id === l.key);
      qs.forEach((q) => assert.equal(q.review, sk.lesson, q.id));
    });
    const ex = KL.semesterExams['luyen-' + s.id];
    assert.ok(ex && ex.drill && ex.grade === 3); assert.equal(ex.groups.reduce((n, g) => n + g.items.length, 0), s.questions.length);
    assert.ok(KL.drillSets.toan3.includes('luyen-' + s.id));
  });
});

test('mỗi câu: 4 lựa chọn khác nhau, một đáp án đúng, song ngữ, câu ngắn, giọng đúng', () => {
  QS.forEach((q) => {
    assert.ok(['compute', 'real-world', 'find-error', 'explain', 'what-if'].includes(q.kind), q.id);
    assert.equal(q.options.length, 4, q.id); assert.equal(q.options.filter((o) => o.correct).length, 1, q.id);
    ['vi', 'en'].forEach((l) => { assert.equal(new Set(q.options.map((o) => o.text[l])).size, 4, q.id); assert.equal(new Set(q.options.map((o) => o.feedback[l])).size, 4, q.id); });
    [q.prompt, q.explain, ...q.options.flatMap((o) => [o.text, o.feedback])].forEach((b) => {
      assert.ok(b.vi.trim() && b.en.trim(), q.id); assert.ok(!VI.test(b.en), q.id + ': ' + b.en);
      assert.ok(!/Con đã|mấy/.test(b.vi) || /mấy lần số bé/.test(b.vi), q.id + ': ' + b.vi);
    });
    assert.match(q.prompt.vi, /\?/); assert.ok(words(q.prompt.vi) <= 32, q.id + ' đề dài ' + words(q.prompt.vi));
    q.prompt.vi.split(/[.?!]\s+|:\s/).forEach((s) => assert.ok(words(s) <= 20, q.id + ' câu dài: ' + s));
  });
  SKILLS.forEach((sk) => assert.ok(new Set(QS.filter((q) => q.level === sk).map((q) => q.kind)).size >= 2, sk));
});

test('đáp án rải đều vị trí; dài nhất hoặc ngắn nhất duy nhất ≤ 1/3, tính riêng vi và en', () => {
  const pos = [0, 0, 0, 0]; QS.forEach((q) => pos[q.options.findIndex((o) => o.correct)]++);
  pos.forEach((n) => assert.ok(n >= 6 && n <= 9, 'vị trí ' + pos));
  SETS.forEach((s) => assert.equal(new Set(s.questions.map((q) => q.options.findIndex((o) => o.correct))).size, 4, s.id));
  ['vi', 'en'].forEach((l) => [Math.max, Math.min].forEach((f) => {
    const hit = QS.filter((q) => { const len = q.options.map((o) => o.text[l].length), m = f(...len); return right(q).text[l].length === m && len.filter((x) => x === m).length === 1; });
    assert.ok(hit.length <= 10, l + ' ' + f.name + ' ' + hit.length + ': ' + hit.map((q) => q.id));
  }));
});

test('câu có đáp số: tính lại đáp án và mọi phương án sai (đúng thứ tự lỗi); phản hồi sai không đọc ra đáp số', () => {
  // id: [đáp số, các số của phương án sai theo thứ tự xuất hiện]
  const want = {
    'fu-addsub-de1': [72 - 46, 72 + 46, 34, 72 - 46 + 10], 'fu-addsub-de3': [84 - 37, 37, 84 + 37, 84 - 37 + 10],
    'fu-muldiv-de1': [8 * 5, 8 + 5, 8 - 5, 7 * 5], 'fu-muldiv-de3': [30 / 3, 5, 5 - 3, 5 + 3],
    'tm-scale-de1': [9 * 4, 9 + 4, 9 - 4, 9 * 3], 'tm-scale-de3': [24 / 3, 24 - 3, 24 + 3, 24 * 3],
    'tm-ratio-de1': [28 / 4, 28 - 4, 28 + 4, 24 / 4], 'tm-ratio-de2': [(12 + 4) / (4 + 4), 12 / 4, (12 + 4) / 4, 12 - 4], 'tm-ratio-de3': [54 / 6, 54 - 6, 48 / 6, 54 + 6],
    'ts-solve-de1': [6 + 6 * 4, 6 * 4, 6 + 6 + 4, 6 + 4], 'ts-solve-de3': [7 * 5 + 3, 7 * 5, 7 + 5 + 3, (7 + 3) * 5], 'mp-mid-de3': [12 * 2, 12 / 2, 12, 12 + 2]
  };
  for (const [id, [ok, ...bad]] of Object.entries(want)) {
    const q = byId[id], num = (o, l) => parseInt(o.text[l], 10);
    ['vi', 'en'].forEach((l) => { assert.equal(num(right(q), l), ok, id); assert.deepEqual([...q.options.filter((o) => !o.correct).map((o) => num(o, l))], bad, id); });
    q.options.filter((o) => !o.correct).forEach((o) => ['vi', 'en'].forEach((l) => {
      // "= đáp số" không được xuất hiện trong phản hồi sai
      assert.ok(!new RegExp('= ' + ok + '(?!\\d)').test(o.feedback[l]), id + ': ' + o.feedback[l]);
    }));
    assert.match(q.explain.vi, new RegExp('= ' + ok + '(?!\\d)'), id);
  }
  // câu chữ có số
  const says = (id, ...ss) => ss.forEach((s) => assert.ok((right(byId[id]).feedback.vi + byId[id].explain.vi).includes(s), id + ' ' + s));
  says('fu-addsub-de2', '24 + 39 = ' + (24 + 39)); says('fu-muldiv-de2', '36 : 4 = ' + 36 / 4); says('tm-scale-de2', '7 × 3 = ' + 7 * 3);
  says('ts-plan-de1', '8 × 3 = ' + 8 * 3, '24 − 5 = ' + (24 - 5)); says('ts-plan-de2', '4 × 6 = ' + 4 * 6, '32 − 24 = ' + (32 - 24));
  says('ts-solve-de2', '42 − 12 = ' + (42 - 12), '30 : 6 = ' + 30 / 6); says('mp-mid-de2', '22 − 10 = ' + (22 - 10), '22 : 2 = ' + 22 / 2);
});

test('mọi phép tính viết trong phản hồi và lời giải đều đúng (trừ phép tính sai được trích)', () => {
  const quoted = [];   // phép tính sai của bạn trong đề đều là phép đúng số, chỉ sai cách chọn
  QS.forEach((q) => ['vi', 'en'].forEach((l) => [q.prompt, q.explain, ...q.options.map((o) => o.feedback)].forEach((b) => {
    for (const m of b[l].matchAll(/(\d+) ([+−×:÷]) (\d+) = (\d+)/g)) {
      const a = +m[1], c = +m[3], v = { '+': a + c, '−': a - c, '×': a * c, ':': a / c, '÷': a / c }[m[2]];
      if (v !== +m[4]) quoted.push(q.id + ' ' + m[0]);
    }
  })));
  assert.deepEqual(quoted, []);
});

test('hình: ≥ 1/2 số câu, khung 400, chữ ≥ 20, an toàn, chữ có vi và en, alt không lộ đáp án', () => {
  const figs = QS.filter((q) => q.figure);
  assert.equal(figs.length, 20);
  SETS[2].questions.forEach((q) => assert.ok(q.figure, q.id));
  figs.forEach((q) => {
    const s = q.figure.svg;
    assert.match(s, /^<svg viewBox="0 0 400 \d+"/, q.id);
    assert.ok(!/<script|\son\w+=|javascript:|<foreignObject|<image|href=|NaN|undefined/i.test(s), q.id);
    [...s.matchAll(/font-size="([\d.]+)"/g)].forEach((m) => assert.ok(+m[1] >= 20, q.id + ' ' + m[0]));
    assert.equal(count(s, /class="vi"/g), count(s, /class="en"/g), q.id);
    [...s.matchAll(/<text class="en"[^>]*>([^<]*)</g)].forEach((m) => assert.ok(!VI.test(m[1]), q.id));
    [...s.matchAll(/<text text|<text x="[^>]*>([^<]*)</g)].forEach((m) => assert.ok(!VI.test(m[1] || ''), q.id + ' nhãn chỉ có tiếng Việt: ' + m[1]));
    assert.ok(q.figure.alt.vi && q.figure.alt.en && !VI.test(q.figure.alt.en), q.id);
    ['vi', 'en'].forEach((l) => assert.ok(!q.figure.alt[l].includes(right(q).text[l]), q.id + ' alt lộ đáp án'));
  });
  for (const [id, n] of [['fu-addsub-de1', 26], ['fu-muldiv-de1', 40], ['tm-scale-de1', 36], ['tm-ratio-de1', 7], ['ts-solve-de1', 30], ['ts-solve-de1', 24], ['mp-mid-de2', 12], ['mp-mid-de3', 24], ['ts-plan-de1', 24]])
    assert.ok(!new RegExp('>' + n + '( c?m)?<').test(svg(id)), id + ' hiện ' + n);
});

test('hình thanh và hình đếm: đo lại tỉ lệ, đếm lại vật', () => {
  const [a, b] = rects('fu-addsub-de1', 'part'); near(a[2] / b[2], 46 / 26, 0.01, 'fu-addsub-de1'); assert.equal(a[0] + a[2], b[0]);
  const p = rects('fu-muldiv-de1', 'part'); assert.equal(p.length, 5); assert.equal(new Set(p.map((r) => r[2])).size, 1);
  const seg = rects('tm-scale-de1', 'seg'); assert.equal(seg.length, 4); seg.forEach((r) => assert.equal(r[2], rects('tm-scale-de1', 'short')[0][2]));
  assert.equal(count(svg('tm-scale-de2'), /class="star"/g), 7);
  assert.equal(rects('tm-ratio-de1', 'snake')[0][2] / rects('tm-ratio-de1', 'worm')[0][2], 28 / 4);
  assert.equal(count(svg('ts-plan-de1'), /class="box"/g), 3); assert.equal(count(svg('ts-plan-de1'), /class="cake"/g), 24);
  rects('ts-plan-de1', 'box').forEach(([x, , w]) => assert.equal([...svg('ts-plan-de1').matchAll(/<circle cx="([\d.]+)"/g)].filter((m) => +m[1] > x && +m[1] < x + w).length, 8));
  assert.ok(rects('ts-plan-de3', 'small')[0][2] < rects('ts-plan-de3', 'big')[0][2]);
  const s4 = rects('ts-solve-de1', 'seg'); assert.equal(s4.length, 4); s4.forEach((r) => assert.equal(r[2], rects('ts-solve-de1', 'one')[0][2]));
});

test('hình điểm: thẳng hàng, ở giữa và trung điểm đo từ toạ độ, chỉ một phương án đúng', () => {
  const between = (E, F, M) => (M[0] - E[0]) * (F[1] - E[1]) === (M[1] - E[1]) * (F[0] - E[0]) && M[0] > Math.min(E[0], F[0]) && M[0] < Math.max(E[0], F[0]);
  let P = points(svg('mp-between-de1'));
  assert.deepEqual(['P', 'Q', 'R', 'S'].filter((k) => between(P.M, P.N, P[k])), ['P']); assert.equal(right(byId['mp-between-de1']).text.vi, 'Điểm P');
  assert.notEqual(P.P[0] * 2, P.M[0] + P.N[0], 'P không phải trung điểm');
  P = points(svg('mp-between-de2')); assert.ok(between(P.C, P.E, P.D)); assert.ok(!between(P.C, P.D, P.E));
  P = points(svg('mp-between-de3')); assert.ok(!between(P.red, P.blue, P.yellow)); assert.equal(P.yellow[0] - P.red[0], P.blue[0] - P.yellow[0]);
  const rows = [...svg('mp-mid-de1').matchAll(/<g class="row" data-row="(\w)".*?(?=<g class="row"|$)/g)].map((m) => [m[1], points(m[0])]);
  assert.equal(rows.length, 4);
  assert.deepEqual(rows.filter(([, r]) => between(r.E, r.F, r.M) && r.M[0] - r.E[0] === r.F[0] - r.M[0]).map((r) => r[0]), ['C']);
  assert.equal(right(byId['mp-mid-de1']).text.vi, 'Hình C');
  assert.equal((rows[2][1].M[0] - rows[2][1].E[0]) / 32, 3);
  P = points(svg('mp-mid-de2')); near((P.I[0] - P.G[0]) / (P.H[0] - P.G[0]), 10 / 22, 0.001, 'mp-mid-de2');
  const post = rects('mp-mid-de3', 'post').map((r) => r[0]); assert.equal(post[1] - post[0], post[2] - post[1]);
});

test('hình góc: đo lại độ mở; kim đồng hồ đúng giờ; hình phẳng đúng số cạnh và tỉ lệ', () => {
  const ang = Object.fromEntries(['A', 'B', 'C', 'D'].map((k) => [k, angle(lines('as-angle-de1', 'arm' + k))]));
  Object.entries({ A: 55, B: 125, C: 70, D: 90 }).forEach(([k, v]) => near(ang[k], v, 0.3, 'góc ' + k));
  assert.equal(right(byId['as-angle-de1']).text.vi, 'Góc D');
  near(angle(lines('as-angle-de2', 'arm')), 120, 0.3, 'as-angle-de2');
  const V = lines('as-angle-de2', 'arm')[0]; assert.ok(svg('as-angle-de2').includes('class="eke" d="M' + V[0] + ' ' + V[1] + ' L300 180 L170 80 Z'), 'ê ke trùng đỉnh, góc vuông');
  Object.entries({ A: 2, B: 5, C: 9, D: 6 }).forEach(([k, h]) => {
    const [hr] = lines('as-angle-de3', 'hour' + k), [mi] = lines('as-angle-de3', 'min' + k);
    assert.equal(mi[0], mi[2]); assert.ok(mi[3] < mi[1], 'kim dài chỉ 12');
    near((Math.atan2(hr[2] - hr[0], hr[1] - hr[3]) * 180 / Math.PI + 360) % 360, h * 30, 0.3, 'giờ ' + k);
    assert.equal(Math.abs(angle([hr, mi]) - 90) < 0.3, k === 'C');
  });
  assert.equal(right(byId['as-angle-de3']).text.vi, 'Đồng hồ C');
  const sides = (c) => svg('as-shape-de1').match(new RegExp('<polygon class="' + c + '" points="([^"]+)"'))[1].split(' ').length;
  assert.deepEqual(['A', 'B', 'C'].map(sides), [3, 5, 4]); assert.match(svg('as-shape-de1'), /class="D" d="[^"]*Q/); assert.equal(right(byId['as-shape-de1']).text.vi, 'Hình C');
  const r = rects('as-shape-de2', 'r')[0]; near(r[2] / r[3], 7 / 3, 0.001, 'as-shape-de2');
  const R = rects('as-shape-de3', 'r')[0], [cut] = lines('as-shape-de3', 'cut');
  assert.deepEqual(cut.slice(0, 2), R.slice(0, 2)); assert.equal(cut[3], R[1] + R[3]); assert.ok(cut[2] > R[0] && cut[2] < R[0] + R[2], 'không tới đỉnh');
});
