/* Luyện kĩ năng Toán 8 học kì 2, xác suất và hình học (drills/toan8-hinh-xac-suat.js): 10 kĩ năng × 2 câu.
 * Kiểm khung, cân bằng đáp án, TÍNH LẠI mọi lựa chọn từ dữ kiện, đo hình từ toạ độ SVG. Việc nối vào js/, tools/ có test khác lo. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
['drills/toan8-hinh-xac-suat.js', ...pathScripts()].forEach(env.run);
const SETS = KL.toan8HinhXacSuatDrills;
const QS = SETS.flatMap((s) => s.questions);
const byId = Object.fromEntries(QS.map((q) => [q.id, q]));
const LESSONS = ['m8-probability', 'm8-similar', 'm8-pythagoras', 'm8-similar-right', 'm8-pyramids'];
const VI = /[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ]/i;
const plain = (x) => JSON.parse(JSON.stringify(x));
const near = (a, b, msg, eps = 1e-9) => assert.ok(Math.abs(a - b) < eps, `${msg}: ${a} ≠ ${b}`);
/** Số đầu tiên của lựa chọn: "0,6", "3/5", "√1241 cm", "105 cm²". */
const val = (s) => {
  const t = s.replace(/(\d),(\d)/g, '$1.$2'), m = t.match(/^(√?)(\d+(?:\.\d+)?)(?:\/(\d+))?/);
  assert.ok(m, s);
  const v = m[3] ? +m[2] / +m[3] : +m[2];
  return m[1] ? Math.sqrt(v) : v;
};

test('khung: mỗi kĩ năng của 5 bài có đúng 2 câu de1, de2; mỗi bộ 8–16 câu; mã không trùng', () => {
  const skills = plain(KL.skillMap.toan8.filter((s) => LESSONS.includes(s.lesson)).map((s) => [s.id, s.lesson]));
  assert.equal(skills.length, 10);
  assert.deepEqual(plain(SETS.flatMap((s) => s.levels.map((l) => l.key))).sort(), skills.map((s) => s[0]).sort());
  const old = new Set(Object.values(KL.lessons).flatMap((l) => KL.mastery.scoredQuestions(l).map((q) => q.id)));
  SETS.forEach((s) => {
    assert.match(s.id, /^toan8-[a-z-]+$/);
    assert.ok(s.title.vi && s.title.en && s.goal.vi && s.goal.en && !VI.test(s.title.en + s.goal.en));
    assert.ok(s.questions.length >= 8 && s.questions.length <= 16, s.id);
    assert.deepEqual(plain(s.questions.map((q) => q.id)), plain(s.levels.flatMap((l) => [l.key + '-de1', l.key + '-de2'])));
    s.levels.forEach((l) => { assert.equal(l.count, 2); assert.ok(l.title.vi && l.title.en && !VI.test(l.title.en)); });
    assert.deepEqual(plain(s.reviews).sort(), [...new Set(s.questions.map((q) => q.review))].sort());
  });
  const lessonOf = Object.fromEntries(skills);
  QS.forEach((q) => { assert.equal(q.review, lessonOf[q.level], q.id); assert.ok(q.id.startsWith(q.level + '-de')); assert.ok(!old.has(q.id), q.id); });
  assert.equal(new Set(QS.map((q) => q.id)).size, QS.length);
});

test('mỗi câu: 4 lựa chọn khác nhau, một đáp án đúng, đủ song ngữ, số thập phân đúng kiểu', () => {
  QS.forEach((q) => {
    assert.equal(q.type, 'mcq'); assert.ok(['compute', 'real-world', 'find-error', 'explain', 'what-if'].includes(q.kind), q.id);
    assert.equal(q.options.length, 4, q.id);
    assert.equal(q.options.filter((o) => o.correct).length, 1, q.id);
    ['vi', 'en'].forEach((l) => {
      assert.equal(new Set(q.options.map((o) => o.text[l])).size, 4, q.id);
      assert.equal(new Set(q.options.map((o) => o.feedback[l])).size, 4, q.id);
    });
    [q.prompt, q.explain, ...q.options.flatMap((o) => [o.text, o.feedback])].forEach((b) => {
      assert.ok(b.vi.trim() && b.en.trim(), q.id);
      assert.ok(!VI.test(b.en), q.id + ': ' + b.en);
      assert.ok(!/\d\.\d/.test(b.vi), q.id + ' vi: ' + b.vi); assert.ok(!/\d,\d(?!\d\d)/.test(b.en), q.id + ' en: ' + b.en);
    });
  });
});

test('đáp án đúng rải đều 4 vị trí; dài nhất hoặc ngắn nhất duy nhất không quá 1/3 số câu, vi và en', () => {
  SETS.forEach((s) => {
    const pos = [0, 0, 0, 0];
    s.questions.forEach((q) => pos[q.options.findIndex((o) => o.correct)]++);
    pos.forEach((n) => assert.equal(n, s.questions.length / 4, s.id + ' ' + pos));
  });
  ['vi', 'en'].forEach((l) => [Math.max, Math.min].forEach((pick) => {
    const hits = QS.filter((q) => {
      const len = q.options.map((o) => o.text[l].length), c = q.options.findIndex((o) => o.correct), m = pick(...len);
      return len[c] === m && len.filter((x) => x === m).length === 1;
    }).map((q) => q.id);
    assert.ok(hits.length <= QS.length / 3, l + ' ' + pick.name + ': ' + hits.join(', '));
  }));
});

test('câu có số: tính lại đáp số và lỗi sinh ra từng lựa chọn sai', () => {
  const range = (n) => Array.from({ length: n }, (_, i) => i + 1);
  const sh = Math.sqrt(5 ** 2 - (6 / 2) ** 2);                    // trung đoạn của mái chòi
  const water = 12 ** 2 * 10 / 3, base = 10 * 8;
  // id: [đáp số đúng, các giá trị sai theo lỗi, đúng thứ tự lựa chọn]
  const want = {
    'm8-pr-classic-de1': [(4 + 5) / (4 + 6 + 5), [2 / 3, 6 / 15, 9 / 6]],
    'm8-pr-experiment-de1': [(45 + 9) / 90, [45 / 90, 36 / 90, 54 / 36]],
    'm8-pm-area-de1': [3 * 10 * 7 / 2, [3 * 10 * 7, 4 * 10 * 7 / 2, 10 * 7 / 2]],
    'm8-pm-area-de2': [4 * 6 * sh / 2, [4 * 6 * 5 / 2, 4 * 6 * sh / 2 + 36, 4 * 6 * sh]],
    'm8-pm-volume-de1': [3 * 72 / 24, [72 / 24, 72 / 24 / 3, 72 / 24 * 9]],
    'm8-pm-volume-de2': [water / base, [12 ** 2 * 10 / base, 12 ** 2 * 10 / 2 / base, 48 * 10 / 3 / base]],
    'm8-sm-ratio-de1': [45 * 3 / 5, [45 / (3 / 5), 45 * (3 / 5) ** 2, 45 * 2 / 5]],
    'm8-sm-ratio-de2': [75 * 30 / (30 + 20), [75 * 20 / 30, 75 * 20 / 50, 75 - 20]],
    'm8-py-theorem-de1': [Math.sqrt(29 ** 2 - 20 ** 2), [29 - 20, 29 + 20, Math.hypot(20, 29)]],
    'm8-sr-right-de2': [Math.sqrt(2 * 8), [(2 + 8) / 2, 2 * 8, 8 - 2]]
  };
  for (const [id, [ok, bad]] of Object.entries(want)) {
    const opts = byId[id].options;
    ['vi', 'en'].forEach((l) => {
      near(val(opts.find((o) => o.correct).text[l]), ok, id);
      opts.filter((o) => !o.correct).forEach((o, i) => { near(val(o.text[l]), bad[i], id + ' lựa chọn sai ' + i); assert.ok(Math.abs(bad[i] - ok) > 1e-6, id); });
    });
  }
  // dữ kiện nằm đúng trong đề
  const has = (id, ...ns) => ['vi', 'en'].forEach((l) => ns.forEach((n) => assert.match(byId[id].prompt[l], new RegExp('(^|\\D)' + n + '(\\D|$)'), id + ' ' + n)));
  has('m8-pr-classic-de1', 4, 6, 5); has('m8-pr-experiment-de1', 90, 36, 45, 9); assert.equal(36 + 45 + 9, 90);
  has('m8-pm-area-de1', 10, 7); has('m8-pm-area-de2', 6, 5); has('m8-pm-volume-de1', 72, 24); has('m8-pm-volume-de2', 12, 10, 8);
  has('m8-sm-ratio-de1', '3/5', 45); has('m8-sm-ratio-de2', 30, 20, 75); has('m8-py-theorem-de1', 20, 29); has('m8-sr-right-de2', 2, 8);
  // hình có thật: trung đoạn dài hơn khoảng cách từ tâm đáy tới cạnh
  assert.ok(7 > 10 * Math.sqrt(3) / 6 && sh > 3);

  { // Rút thẻ 1..30: đếm thật
    const A = range(30).filter((n) => n % 2 === 0), B = range(30).filter((n) => n % 5 === 0), both = A.filter((n) => B.includes(n)), any = range(30).filter((n) => n % 2 === 0 || n % 5 === 0);
    assert.deepEqual([A.length, B.length, any.length], [15, 6, 18]); assert.deepEqual(both, [10, 20, 30]);
    has('m8-pr-classic-de2', 30, 15, 6, '21/30');
    assert.match(byId['m8-pr-classic-de2'].options.find((o) => o.correct).text.vi, /hai lần các số 10, 20, 30/);
    near(any.length / 30, 3 / 5, 'explain');
  }
  // Hai loại hạt: cùng 45 và 60 hạt nảy mầm nhưng tỉ số có thể nghiêng về bên nào cũng được, nên thiếu số hạt đã gieo
  assert.ok(45 / 50 > 60 / 100 && 45 / 100 < 60 / 100);
  assert.match(byId['m8-pr-experiment-de2'].options.find((o) => o.correct).text.vi, /đã đem gieo/);
});

test('câu suy luận: thử từng lựa chọn bằng toán', () => {
  const ok = (id) => byId[id].options.find((o) => o.correct).text;
  { // Thứ tự đỉnh: chỉ một cách viết cho ba tỉ số bằng nhau
    const d = { AB: 4, BC: 6, CA: 5, MN: 10, NP: 8, PM: 12 }, len = (x, y) => d[x + y] || d[y + x];
    const good = byId['m8-sm-cases-de1'].options.filter((o) => {
      const m = o.text.vi.match(/^△(\w)(\w)(\w) ∽ △(\w)(\w)(\w)$/), r = [[1, 2], [2, 3], [3, 1]].map(([i, j]) => len(m[i], m[j]) / len(m[i + 3], m[j + 3]));
      return Math.max(...r) - Math.min(...r) < 1e-9;
    });
    assert.equal(good.length, 1); assert.ok(good[0].correct);
  }
  near(3 / 9, 4 / 12, 'AD:AC = AE:AB'); assert.notEqual(3 / 12, 4 / 9);
  assert.match(ok('m8-sm-cases-de2').vi, /AD với AC, AE với AB/);
  near(Math.hypot(9, 12), 15, '9, 12 là cạnh góc vuông'); near(12 ** 2 - 9 ** 2, 63, '12 là cạnh huyền'); assert.ok(9 + Math.sqrt(63) > 12);
  assert.match(ok('m8-py-theorem-de2').vi, /^Chưa chắc/);
  byId['m8-py-apply-de1'].options.forEach((o) => { const [a, b, c] = o.text.vi.match(/\d+/g).map(Number); assert.equal(a * a + b * b === c * c, !!o.correct, o.text.vi); });
  near(Math.hypot(240, 44), 244, 'đường chéo tủ'); assert.ok(244 > 242 && 240 < 242); assert.match(ok('m8-py-apply-de2').vi, /^Không.*244 cm$/);
  { // Xoay tủ: điểm cao nhất trong lúc xoay đúng bằng đường chéo
    let top = 0; for (let t = 0; t <= 90; t += 0.01) top = Math.max(top, 240 * Math.sin(t * Math.PI / 180) + 44 * Math.cos(t * Math.PI / 180));
    near(top, 244, 'cao nhất khi xoay', 1e-3);
  }
  near(6 / 4, 9 / 6, 'cạnh huyền và cạnh góc vuông'); near(Math.sqrt(81 - 36) / Math.sqrt(36 - 16), 1.5, 'cạnh còn lại cũng cùng tỉ số');
  assert.match(ok('m8-sr-right-de1').vi, /^Đồng dạng, vì AB : DE bằng BC : EF$/);
  assert.match(ok('m8-sr-figures-de1').vi, /hình vuông/);
  { // Khổ tranh: không méo, vừa giấy, lớn nhất
    const fits = byId['m8-sr-figures-de2'].options.map((o) => { const [a, b] = o.text.vi.match(/\d+/g).map(Number); return { a, ok: a * 12 === b * 8 && a <= 20 && b <= 24, c: !!o.correct }; });
    fits.forEach((x) => assert.equal(x.ok, x.c)); near(Math.min(20 / 8, 24 / 12) * 8, fits.find((x) => x.c).a, 'k lớn nhất');
  }
});

/* ---------- hình ---------- */
const figs = QS.filter((q) => q.figure);
const all = (s, re) => [...s.matchAll(re)].map((m) => m.slice(1));
const polys = (id) => all(byId[id].figure.svg, /<polygon points="([^"]+)"/g).map(([p]) => p.split(' ').map((x) => x.split(',').map(Number)));
const lines = (s) => all(s, /<line x1="([\d.-]+)" y1="([\d.-]+)" x2="([\d.-]+)" y2="([\d.-]+)"/g).map((a) => a.map(Number));
const texts = (s) => all(s, /<text x="([\d.-]+)" y="([\d.-]+)" text-anchor="(\w+)" font-size="(\d+)"[^>]*>([^<]+)</g).map(([x, y, a, z, t]) => {
  const w = [...t].reduce((n, c) => n + (c === ' ' ? 0.3 : /[mM]/.test(c) ? 0.95 : /[A-Z]/.test(c) ? 0.75 : 0.6), 0) * z, l = a === 'end' ? x - w : a === 'middle' ? x - w / 2 : +x;
  return { t, l, r: l + w, top: y - 0.75 * z, bottom: +y, size: +z };
});
const dist = (P, Q) => Math.hypot(P[0] - Q[0], P[1] - Q[1]);
const labels = (id) => texts(byId[id].figure.svg).map((t) => t.t);

test('hình: khung 400, chữ ≥ 20, không tràn, chữ không đè chữ hay nét; alt song ngữ', () => {
  assert.ok(figs.length >= QS.length / 4 && figs.length <= QS.length / 3, 'số hình ' + figs.length);
  figs.forEach((q) => {
    const s = q.figure.svg, h = +s.match(/^<svg viewBox="0 0 400 (\d+)"/)[1];
    assert.ok(!/NaN|undefined|<script|\son\w+=|<image|href=/.test(s), q.id);
    assert.ok(q.figure.alt.vi && q.figure.alt.en && !VI.test(q.figure.alt.en), q.id);
    const T = texts(s), segs = lines(s);
    polys(q.id).forEach((p) => p.forEach((P, i) => segs.push([...P, ...p[(i + 1) % p.length]])));
    assert.equal(T.length, (s.match(/<text/g) || []).length, q.id);
    T.forEach((a, i) => {
      assert.ok(a.size >= 20 && a.l >= 0 && a.r <= 400 && a.top >= 0 && a.bottom <= h - 4, q.id + ' chữ tràn: ' + a.t);
      T.slice(i + 1).forEach((b) => assert.ok(a.r <= b.l || b.r <= a.l || a.bottom <= b.top || b.bottom <= a.top, `${q.id}: "${a.t}" đè "${b.t}"`));
      segs.forEach(([x1, y1, x2, y2]) => {
        for (let k = 0; k <= 400; k++) {
          const x = x1 + (x2 - x1) * k / 400, y = y1 + (y2 - y1) * k / 400;
          assert.ok(!(x > a.l && x < a.r && y > a.top && y < a.bottom), `${q.id}: nét đè chữ "${a.t}"`);
        }
      });
    });
    segs.forEach(([x1, y1, x2, y2]) => assert.ok(Math.min(x1, x2) >= 2 && Math.max(x1, x2) <= 398 && Math.min(y1, y2) >= 2 && Math.max(y1, y2) <= h - 2, q.id + ' nét tràn'));
  });
});

test('hình vẽ đúng tỉ lệ với đề (đo từ toạ độ SVG)', () => {
  const ratio = (px, real, msg) => { const u = px[0] / real[0]; px.forEach((p, i) => near(p / u, real[i], msg, 0.08 * Math.max(1, real[i] / 10))); };
  { const [[A, B, C], [M, N, P]] = polys('m8-sm-cases-de1'); ratio([dist(A, B), dist(B, C), dist(C, A), dist(M, N), dist(N, P), dist(P, M)], [4, 6, 5, 10, 8, 12], 'sm-cases-de1'); }
  { const [[A, B, C]] = polys('m8-sm-cases-de2'), [x1, y1, x2, y2] = lines(byId['m8-sm-cases-de2'].figure.svg)[0], D = [x1, y1], E = [x2, y2];
    ratio([dist(A, B), dist(A, C), dist(A, D), dist(A, E)], [12, 9, 3, 4], 'sm-cases-de2'); near(dist(A, D) + dist(D, B), dist(A, B), 'D trên AB', 0.1); near(dist(A, E) + dist(E, C), dist(A, C), 'E trên AC', 0.1); near(dist(D, E) / dist(B, C), 1 / 3, 'DE : BC', 0.01); }
  { const [[A, B, C]] = polys('m8-sm-ratio-de2'), [x1, y1, x2, y2] = lines(byId['m8-sm-ratio-de2'].figure.svg)[0], M = [x1, y1], N = [x2, y2];
    ratio([dist(A, M), dist(M, B), dist(B, C), dist(M, N)], [30, 20, 75, 45], 'sm-ratio-de2'); near(y1, y2, 'MN ngang'); near(B[1], C[1], 'BC ngang'); near(dist(A, N) + dist(N, C), dist(A, C), 'N trên AC', 0.1); }
  { const [[P, Q, R]] = polys('m8-py-apply-de2'), L = lines(byId['m8-py-apply-de2'].figure.svg); ratio([dist(P, Q), dist(Q, R), L[0][1] - L[1][1]], [240, 44, 242], 'py-apply-de2'); near(R[1], L[0][1], 'tủ nằm trên sàn'); }
  { const [[A, B, C]] = polys('m8-sr-right-de2'), [x1, y1, x2, y2] = lines(byId['m8-sr-right-de2'].figure.svg)[0], H = [x2, y2]; assert.deepEqual([x1, y1], A);
    ratio([dist(B, H), dist(H, C), dist(A, H)], [2, 8, 4], 'sr-right-de2'); near(dist(A, B) ** 2 + dist(A, C) ** 2, dist(B, C) ** 2, 'góc A vuông', 1); }
  { // Hình chóp: khôi phục từ phép chiếu; đỉnh ở ngay trên tâm đáy, cao √7 khi cạnh đáy 6
    const [[S, P, Q], [, , R]] = polys('m8-pm-area-de2'), O = [(P[0] + R[0]) / 2, (P[1] + R[1]) / 2], u = dist(P, Q) / 6;
    near(S[0], O[0], 'S trên tâm', 0.1); near((O[1] - S[1]) / u, Math.sqrt(5 ** 2 - (3 ** 2 + 3 ** 2)), 'chiều cao', 0.01); }
});

test('hình ghi đủ dữ kiện, không ghi đáp số', () => {
  const show = { 'm8-sm-cases-de1': ['4', '5', '6', '8', '10', '12'], 'm8-sm-ratio-de2': ['30 cm', '20 cm', '75 cm', '?'], 'm8-py-apply-de2': ['240 cm', '44 cm', '242 cm'], 'm8-sr-right-de2': ['2 m', '8 m', '?'], 'm8-pm-area-de2': ['5 m', '6 m'], 'm8-sm-cases-de2': [] };
  assert.deepEqual(plain(figs.map((q) => q.id)).sort(), Object.keys(show).sort());
  for (const [id, ls] of Object.entries(show)) assert.deepEqual(labels(id).filter((t) => /\d|\?/.test(t)).sort(), [...ls].sort(), id);
  [['m8-sm-ratio-de2', /45/], ['m8-py-apply-de2', /244/], ['m8-sr-right-de2', /\b4\b/], ['m8-pm-area-de2', /48|\b4\b/], ['m8-sm-cases-de1', /∽|NPM/], ['m8-sm-cases-de2', /∽|ACB|1\/3/]]
    .forEach(([id, re]) => ['vi', 'en'].forEach((l) => assert.ok(!re.test(byId[id].figure.alt[l]) , id + ' alt')));
});
