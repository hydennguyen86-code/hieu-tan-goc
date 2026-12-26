/* Luyện kĩ năng Toán 8, bốn bài mới (drills/toan8-bai-moi.js): 8 kĩ năng × 3 câu, 2 bộ.
 * Kiểm khung, cân bằng đáp án, TÍNH LẠI mọi lựa chọn từ dữ kiện, đo hình từ toạ độ SVG. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
['drills/toan8-bai-moi.js', 'js/courses.js', ...pathScripts()].forEach(env.run);
const SETS = KL.toan8BaiMoiDrills;
const QS = SETS.flatMap((s) => s.questions);
const byId = Object.fromEntries(QS.map((q) => [q.id, q]));
const LESSONS = ['m8-compound-interest', 'm8-climate-charts', 'm8-triangular-pyramid', 'm8-hypotenuse-median'];
const VI = /[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ]/i;
const plain = (x) => JSON.parse(JSON.stringify(x));
const near = (a, b, msg, eps = 1e-9) => assert.ok(Math.abs(a - b) < eps, `${msg}: ${a} ≠ ${b}`);
/** Mọi số trong chuỗi, theo kiểu viết của vi (1 000,5) hoặc en (1,000.5). "√481" thành căn. */
const nums = (s, l) => {
  const t = l === 'vi' ? s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1').replace(/(\d),(\d)/g, '$1.$2') : s.replace(/(\d),(?=\d{3}(?!\d))/g, '$1');
  return [...t.matchAll(/(√?)(\d+(?:\.\d+)?)/g)].map((m) => (m[1] ? Math.sqrt(+m[2]) : +m[2]));
};
const right = (id) => byId[id].options.find((o) => o.correct).text;
const DONE = new Set();

test('khung: mỗi kĩ năng của 4 bài có đúng 3 câu; mã không trùng; nhãn kĩ năng trong skill-map khớp', () => {
  const skills = plain(KL.skillMap.toan8.filter((s) => LESSONS.includes(s.lesson)).map((s) => [s.id, s.lesson]));
  assert.equal(skills.length, 8);
  assert.deepEqual(plain(SETS.map((s) => s.id)), ['toan8-lai-kep-khi-hau', 'toan8-chop-tam-giac-trung-tuyen']);
  assert.deepEqual(plain(SETS.flatMap((s) => s.levels.map((l) => l.key))).sort(), skills.map((s) => s[0]).sort());
  const old = new Set(Object.values(KL.lessons).flatMap((l) => KL.mastery.scoredQuestions(l).map((q) => q.id))), lessonOf = Object.fromEntries(skills);
  SETS.forEach((s) => {
    assert.ok(s.title.vi && s.goal.vi && !VI.test(s.title.en + s.goal.en));
    assert.deepEqual(plain(s.questions.map((q) => q.id)), plain(s.levels.flatMap((l) => [1, 2, 3].map((n) => l.key + '-de' + n))));
    s.levels.forEach((l) => { assert.equal(l.count, 3); assert.ok(l.title.vi && l.title.en && !VI.test(l.title.en)); });
    assert.deepEqual(plain(s.reviews).sort(), [...new Set(s.questions.map((q) => q.review))].sort());
    const tags = KL.skillMap.tags['luyen-' + s.id];
    assert.deepEqual(plain(tags), plain(Object.fromEntries(s.questions.map((q) => [q.id, q.level]))));
  });
  QS.forEach((q) => { assert.equal(q.review, lessonOf[q.level], q.id); assert.ok(!old.has(q.id), q.id); });
  assert.equal(new Set(QS.map((q) => q.id)).size, 24);
  ['find-error', 'real-world', 'compute', 'explain'].forEach((k) => assert.ok(QS.some((q) => q.kind === k), k));
});

test('mỗi câu: 4 lựa chọn khác nhau, một đáp án đúng, đủ song ngữ, số thập phân đúng kiểu, giọng phản hồi', () => {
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
      assert.ok(!/Con đã/i.test(b.vi) && !/You (have|already)/.test(b.en), q.id);
    });
    // phản hồi của lựa chọn sai không đọc ra đáp án
    q.options.filter((o) => !o.correct).forEach((o) => ['vi', 'en'].forEach((l) => assert.ok(!o.feedback[l].includes(right(q.id)[l]), q.id + ' lộ: ' + o.feedback[l])));
  });
  // lãi suất, số liệu khí hậu tự đặt đều ghi "giả sử"
  SETS[0].questions.forEach((q) => { assert.match(q.prompt.vi, /^Giả sử/, q.id); assert.match(q.prompt.en, /^Suppose/, q.id); });
});

test('đáp án đúng rải đều 4 vị trí; dài nhất hoặc ngắn nhất duy nhất không quá 1/3 số câu, vi và en', () => {
  SETS.forEach((s) => {
    const pos = [0, 0, 0, 0];
    s.questions.forEach((q) => pos[q.options.findIndex((o) => o.correct)]++);
    assert.deepEqual(pos, [3, 3, 3, 3], s.id);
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
  const below = (x, step, lim) => { let n = 0; while (x >= lim) { x = step(x); n++; } return n; };
  const V = 9 * 3 / 3, half = 126 / 14;
  // id: [đáp số đúng, các giá trị sai theo lỗi, đúng thứ tự lựa chọn, dữ kiện phải có trong đề]
  const want = {
    'm8-ci-formula-de2': [120 * 1.025 ** 2 - 120, [120 * 0.05, 120 * 1.05 ** 2 - 120, 120 * 1.025 ** 2], [120, 5, 6]],
    'm8-ci-growth-de1': [250 * 0.6 ** 3, [250 * 0.4 ** 3, 250 * 0.6 ** 2, 250 * 0.6 ** 4], [250, 60]],
    'm8-ci-growth-de3': [below(64, (x) => x * 0.75, 20), [below(64, (x) => x * 0.25, 20), below(64, (x) => x - 16, 20), below(64, (x) => x * 0.75, 20.5)], [64, 25, 20]],
    'm8-tp-net-de1': [3 * 8, [6 * 8, 3 * 5 + 3 * 8, 3 * 5], []],
    'm8-tp-net-de2': [Math.hypot(15, 24 / 3), [Math.hypot(15, 24 * 2 / 3), Math.hypot(15, 24 / 2), Math.hypot(15, 24)], [15, 24]],
    'm8-tp-measure-de1': [2 * half / 3, [half, half / 3, 2 * half], [14, 126]],
    'm8-tp-measure-de2': [Math.floor(V / 2.4), [Math.ceil(V / 2.4), Math.floor(27 / 2 / 2.4), Math.floor(27 / 2.4)], [9, 3, 2.4]],
    'm8-hm-forward-de1': [Math.hypot(24, 70) / 2, [Math.hypot(24, 70), (24 + 70) / 2, 70 / 2], [24, 70]],
    'm8-hm-forward-de2': [64 / 2, [64, (180 - 64) / 2, 90 - 64], [64]],
    'm8-hm-forward-de3': [10 + 13 + 13, [10 + 26 + 13, Math.sqrt(26 ** 2 - 10 ** 2) + 13 + 13, 10 + 26 + Math.sqrt(26 ** 2 - 10 ** 2)], [10, 26]],
    'm8-hm-converse-de3': [90 - 38, [38, 2 * 38, 180 - 2 * 38], [38]]
  };
  for (const [id, [ok, bad, given]] of Object.entries(want)) {
    DONE.add(id);
    const opts = byId[id].options;
    ['vi', 'en'].forEach((l) => {
      near(nums(right(id)[l], l)[0], ok, id);
      opts.filter((o) => !o.correct).forEach((o, i) => { near(nums(o.text[l], l)[0], bad[i], id + ' lựa chọn sai ' + i); assert.ok(Math.abs(bad[i] - ok) > 1e-6, id); });
      given.forEach((n) => assert.ok(nums(byId[id].prompt[l], l).some((x) => Math.abs(x - n) < 1e-9), id + ' đề ' + l + ' thiếu ' + n));
    });
  }
  // hình có thật: trung đoạn dài hơn khoảng cách từ tâm đáy tới cạnh; cạnh bên dài hơn khoảng cách tới đỉnh
  assert.ok(14 > 6 * Math.sqrt(3) / 6 && 12 > 10 * Math.sqrt(3) / 6 && 8 > 5 / Math.sqrt(3) && 9 > 6 / Math.sqrt(3));
});

test('câu suy luận: thử từng lựa chọn bằng toán', () => {
  const each = (id, pred) => { DONE.add(id); ['vi', 'en'].forEach((l) => byId[id].options.forEach((o, i) => assert.equal(!!pred(o.text[l], l, i), !!o.correct, id + ': ' + o.text[l]))); };
  // 60 · 1,015⁸, kì hạn 3 tháng: lãi suất năm và số năm nào cho đúng phép tính ấy
  each('m8-ci-formula-de1', (t, l) => { const [r, y] = nums(t, l); return Math.abs(1 + r / 100 / 4 - 1.015) < 1e-12 && y * 4 === 8; });
  { // Thiếu kì hạn: cùng dữ kiện mà kì hạn khác thì số tiền khác
    const f = (m) => 90 * (1 + 0.072 * m / 12) ** (36 / m);
    assert.ok(f(1) - f(12) > 0.5); near(0.072 / 12, 0.006, 'kì 1 tháng'); each('m8-ci-formula-de3', (t) => /kì hạn dài mấy tháng|length of each term/.test(t));
  }
  near(800 * 1.25, 1000, 'tuần 1'); near(1000 * 0.75, 750, 'tuần 2');
  each('m8-ci-growth-de2', (t) => /^(Tuần 2|Week 2).*25%.*1[ ,]000/.test(t));
  { // Hai nơi trồng rau: đọc bảng trong hình
    const rows = table(), fit = (r) => r.every((v) => v >= 18 && v <= 30), mean = (r) => r.reduce((a, b) => a + b, 0) / 4;
    assert.ok(!fit(rows.P) && fit(rows.Q)); near(mean(rows.P), 24, 'TB P'); near(mean(rows.Q), 26, 'TB Q');
    each('m8-cc-decide-de1', (t) => /^Q,/.test(t));
  }
  each('m8-cc-decide-de2', (t) => /tháng 6 nhiều năm ở trạm K|^June temperatures over many years at K/.test(t));
  { // Mặt bên có cạnh bên, cạnh bên, cạnh đáy
    each('m8-tp-net-de3', (t) => /^(Mặt bên|Each side face).*9 cm, 9 cm, 6 cm/.test(t));
  }
  near(15 * 12 + 10 * 8.7, 267, 'phép tính của Thảo'); near(180 + 43.5, 223.5, 'số đúng'); near(5 * Math.sqrt(3), 8.7, 'đường cao đáy', 0.05);
  each('m8-tp-measure-de3', (t) => /một nửa của tích 10 · 8,7|half of the product 10 · 8\.7/.test(t));
  // Góc A chắc chắn vuông? Dựng mọi tam giác thoả dữ kiện (M là gốc, B = (−b; 0), C = (b; 0)) rồi đo góc A.
  each('m8-hm-converse-de1', (t) => {
    const g = Object.fromEntries([...t.matchAll(/([A-Z]{2}) = (\d+)/g)].map((m) => [m[1], +m[2]])), angles = [];
    for (let b = 1; b <= 20; b += 0.5) for (let deg = 5; deg < 180; deg += 5) for (let m = 1; m <= 20; m += 0.5) {
      if (g.BC && 2 * b !== g.BC) continue; if (g.AM && m !== g.AM) continue;
      const A = [m * Math.cos(deg * Math.PI / 180), m * Math.sin(deg * Math.PI / 180)], u = [-b - A[0], -A[1]], v = [b - A[0], -A[1]], AB = Math.hypot(...u), AC = Math.hypot(...v);
      if (g.AB && Math.abs(AB - g.AB) > 0.3) continue; if (g.AC && Math.abs(AC - g.AC) > 0.3) continue;
      angles.push(Math.acos((u[0] * v[0] + u[1] * v[1]) / AB / AC) * 180 / Math.PI);
    }
    assert.ok(angles.length > 1, t); return angles.every((a) => Math.abs(a - 90) < 1e-6);
  });
  { // Ba cọc trên đường tròn tâm M: AB = AC chưa đủ, tam giác đều thì góc 60°, M thuộc BC thì vuông
    const ang = (b, c) => { const P = (d) => [Math.cos(d * Math.PI / 180), Math.sin(d * Math.PI / 180)], A = P(90), u = P(b).map((x, i) => x - A[i]), v = P(c).map((x, i) => x - A[i]); return Math.acos((u[0] * v[0] + u[1] * v[1]) / Math.hypot(...u) / Math.hypot(...v)) * 180 / Math.PI; };
    assert.ok(Math.abs(ang(150, 30) - 90) > 10); near(ang(210, 330), 60, 'đều', 1e-6); [100, 140, 260].forEach((b) => near(ang(b, b + 180), 90, 'M thuộc BC', 1e-6));
    each('m8-hm-converse-de2', (t) => /^(Cọc M nằm trên đoạn BC|Post M lies on segment BC)$/.test(t));
  }
});

/* ---------- hình ---------- */
const figs = QS.filter((q) => q.figure);
const all = (s, re) => [...s.matchAll(re)].map((m) => m.slice(1));
const svgOf = (id) => byId[id].figure.svg;
const polys = (id) => all(svgOf(id), /<polygon points="([^"]+)"/g).map(([p]) => p.split(' ').map((x) => x.split(',').map(Number)));
const lines = (s) => all(s, /<line x1="([\d.-]+)" y1="([\d.-]+)" x2="([\d.-]+)" y2="([\d.-]+)"/g).map((a) => a.map(Number));
const rects = (s) => all(s, /<rect x="([\d.-]+)" y="([\d.-]+)" width="([\d.-]+)" height="([\d.-]+)" fill="#93c5fd"/g).map((a) => a.map(Number));
const dots = (s) => all(s, /<circle cx="([\d.-]+)" cy="([\d.-]+)"/g).map((a) => a.map(Number));
const texts = (s) => all(s, /<text(?: class="(\w+)")? x="([\d.-]+)" y="([\d.-]+)" text-anchor="(\w+)" font-size="(\d+)"[^>]*>([^<]+)</g).map(([cls, x, y, a, z, t]) => {
  const w = [...t].reduce((n, c) => n + (c === ' ' ? 0.3 : /[mM]/.test(c) ? 0.95 : /[A-Z]/.test(c) ? 0.75 : 0.6), 0) * z, l = a === 'end' ? x - w : a === 'middle' ? x - w / 2 : +x;
  return { cls, t, x: +x, l, r: l + w, top: y - 0.75 * z, bottom: +y, size: +z };
});
const dist = (P, Q) => Math.hypot(P[0] - Q[0], P[1] - Q[1]);
const angle = (V, P, Q) => { const u = [P[0] - V[0], P[1] - V[1]], v = [Q[0] - V[0], Q[1] - V[1]]; return Math.acos((u[0] * v[0] + u[1] * v[1]) / Math.hypot(...u) / Math.hypot(...v)) * 180 / Math.PI; };
function table() {
  const T = texts(svgOf('m8-cc-decide-de1')).filter((t) => t.x > 100), rows = [...new Set(T.map((t) => t.bottom))].sort((a, b) => a - b).map((y) => T.filter((t) => t.bottom === y).sort((a, b) => a.x - b.x).map((t) => +t.t));
  assert.deepEqual(rows[0], [1, 4, 7, 10]); return { P: rows[1], Q: rows[2] };
}

test('hình: ít nhất 10, khung 400, chữ ≥ 20, không tràn, chữ không đè chữ hay nét; chữ có vi và en; alt song ngữ', () => {
  assert.ok(figs.length >= 10, 'số hình ' + figs.length);
  figs.forEach((q) => {
    const s = q.figure.svg, h = +s.match(/^<svg viewBox="0 0 400 (\d+)"/)[1];
    assert.ok(!/NaN|undefined|<script|\son\w+=|<image|href=/.test(s), q.id);
    assert.ok(q.figure.alt.vi && q.figure.alt.en && !VI.test(q.figure.alt.en), q.id);
    const T = texts(s), segs = lines(s);
    polys(q.id).forEach((p) => p.forEach((P, i) => segs.push([...P, ...p[(i + 1) % p.length]])));
    assert.equal(T.length, (s.match(/<text/g) || []).length, q.id);
    T.filter((t) => !t.cls).forEach((t) => assert.ok(!VI.test(t.t) && !/[a-z]{3}/.test(t.t), q.id + ' chữ chưa song ngữ: ' + t.t));
    assert.equal(T.filter((t) => t.cls === 'vi').length, T.filter((t) => t.cls === 'en').length, q.id);
    T.forEach((a, i) => {
      assert.ok(a.size >= 20 && a.l >= 0 && a.r <= 400 && a.top >= 0 && a.bottom <= h - 4, q.id + ' chữ tràn: ' + a.t);
      T.slice(i + 1).forEach((b) => assert.ok(a.r <= b.l || b.r <= a.l || a.bottom <= b.top || b.bottom <= a.top, `${q.id}: "${a.t}" đè "${b.t}"`));
      segs.forEach(([x1, y1, x2, y2]) => {
        for (let k = 0; k <= 400; k++) {
          const x = x1 + (x2 - x1) * k / 400, y = y1 + (y2 - y1) * k / 400;
          assert.ok(!(x > a.l && x < a.r && y > a.top && y < a.bottom), `${q.id}: nét đè chữ "${a.t}"`);
        }
      });
      rects(s).forEach(([x, y, w, k]) => assert.ok(a.r <= x || a.l >= x + w || a.bottom <= y || a.top >= y + k, `${q.id}: cột đè chữ "${a.t}"`));
    });
    segs.forEach(([x1, y1, x2, y2]) => assert.ok(Math.min(x1, x2) >= 2 && Math.max(x1, x2) <= 398 && Math.min(y1, y2) >= 2 && Math.max(y1, y2) <= h - 2, q.id + ' nét tràn'));
  });
});

test('biểu đồ: đọc lại số từ cột, điểm và vạch trục rồi giải câu hỏi', () => {
  /** Trục: các số ghi ở một bên, đổi tung độ thành số đo (tuyến tính). */
  const axis = (T, side) => { const A = T.filter((t) => /^\d+$/.test(t.t) && side(t)).map((t) => [t.bottom - 7, +t.t]).sort((a, b) => a[1] - b[1]), [p, r] = [A[0], A[A.length - 1]], g = (y) => p[1] + (y - p[0]) * (r[1] - p[1]) / (r[0] - p[0]); A.forEach(([y, v]) => near(g(y), v, 'vạch trục', 0.5)); return g; };
  const pairOk = (id, rain, temp) => ['vi', 'en'].forEach((l) => byId[id].options.forEach((o) => { const [r, t] = nums(o.text[l], l); assert.equal(Math.abs(r - rain) < 1 && Math.abs(t - temp) < 0.3, !!o.correct, id + ' ' + o.text[l]); }));
  const read = (id) => { const s = svgOf(id), T = texts(s), L = axis(T, (t) => t.r < 52), R = axis(T, (t) => t.l > 345); return { months: T.filter((t) => /^\d+$/.test(t.t) && t.r > 52 && t.l < 345).map((t) => +t.t), rain: rects(s).map((r) => L(r[1])), temp: dots(s).map((d) => R(d[1])), rainR: rects(s).map((r) => R(r[1])), tempL: dots(s).map((d) => L(d[1])), y: dots(s).map((d) => d[1]), base: Math.max(...rects(s).map((r) => r[1] + r[3])) }; };
  { const c = read('m8-cc-read-de1'), k = c.months.indexOf(5); assert.deepEqual(c.months, [4, 5, 6, 7, 8, 9]); pairOk('m8-cc-read-de1', c.rain[k], c.temp[k]);
    const w = byId['m8-cc-read-de1'].options.map((o) => nums(o.text.vi, 'vi')); near(w[0][0], c.tempL[k], 'đổi trục: mm', 1); near(w[0][1], c.rainR[k], 'đổi trục: °C', 0.3); near(w[2][0], c.rainR[k], 'cột theo °C', 0.3); near(w[3][0], 120, 'vạch dưới'); DONE.add('m8-cc-read-de1'); }
  { const s = svgOf('m8-cc-read-de2'), T = texts(s), A = axis(T, (t) => t.r < 46), B = axis(T, (t) => t.r < 250 && t.l > 200 && t.bottom < 225), R = rects(s), a = A(R[1][1]), b = B(R[4][1]);
    near(a, 80, 'A tháng 7', 0.5); near(b, 160, 'B tháng 7', 1); near(R[1][3] / R[4][3], 2, 'chiều cao trên hình', 0.01); near(400 / 100, 4, 'tỉ số thang');
    assert.deepEqual(T.filter((t) => /^[678]$/.test(t.t)).map((t) => +t.t), [6, 7, 8, 6, 7, 8]);
    byId['m8-cc-read-de2'].options.forEach((o) => { const m = o.text.vi.match(/^([AB]) mưa gấp (\d) lần ([AB])$/), v = { A: a, B: b }; assert.equal(m ? Math.abs(v[m[1]] / v[m[3]] - m[2]) < 0.02 : Math.abs(a - b) < 1, !!o.correct, o.text.vi); }); DONE.add('m8-cc-read-de2'); }
  { const c = read('m8-cc-read-de3'); near(c.temp[0], 24, 'tháng 1', 0.1); near(c.temp[5], 32, 'tháng 6', 0.1); near((c.base - c.y[5]) / (c.base - c.y[0]), 3, 'cao gấp 3 trên hình', 0.02); assert.ok(c.temp[5] / c.temp[0] < 1.5);
    assert.match(right('m8-cc-read-de3').vi, /trục °C không bắt đầu từ 0/); DONE.add('m8-cc-read-de3'); }
  { const s = svgOf('m8-cc-decide-de3'), R = rects(s), T = texts(s), v = R.map((r) => { const t = T.find((x) => Math.abs(x.x - r[0] - r[2] / 2) < 1 && x.bottom < r[1]); near(r[3], +t.t * 1.5, 'cột', 0.11); return +t.t; });
    const litres = v.map((x) => x * 60); assert.deepEqual(litres, [1200, 2700, 3900, 5400]); const first = 3 + litres.findIndex((x) => x >= 3000);
    assert.deepEqual([nums(right('m8-cc-decide-de3').vi, 'vi')[0], first], [5, 5]); DONE.add('m8-cc-decide-de3'); }
});

test('hình học vẽ đúng tỉ lệ với đề (đo từ toạ độ SVG)', () => {
  const ratio = (px, real, msg) => { const u = px[0] / real[0]; px.forEach((p, i) => near(p / u, real[i], msg, 0.012 * Math.max(...real))); };
  { const D = dots(svgOf('m8-ci-growth-de1')).map(([, y]) => 195 - y); ratio(D, [250, 150, 90, 54], 'bóng nảy'); }
  { const P = polys('m8-tp-net-de1'); assert.equal(P.length, 4); const [a, b, c] = P[3]; ratio([dist(a, b), dist(b, c), dist(c, a)], [5, 5, 5], 'đáy');
    P.slice(0, 3).forEach(([p, q, t]) => ratio([dist(p, q), dist(q, t), dist(t, p)], [5, 8, 8], 'mặt bên')); }
  /** Hình chóp chiếu song song, mắt chếch 24°: khôi phục toạ độ thật từ hình rồi đo. */
  const solid = (id) => { const [[S, A, B], [, , C]] = polys(id), O = [(A[0] + B[0] + C[0]) / 3, (A[1] + B[1] + C[1]) / 3], e = 24 * Math.PI / 180, back = (P) => [P[0] - O[0], -(P[1] - O[1]) / Math.sin(e)]; near(S[0], O[0], id + ' S trên trọng tâm', 0.15);
    const [a, b, c] = [A, B, C].map(back); return { S, A, B, C, O, h: (O[1] - S[1]) / Math.cos(e), sides: [dist(a, b), dist(b, c), dist(c, a)] }; };
  { const k = solid('m8-tp-net-de2'), am = k.sides[0] * Math.sqrt(3) / 2; ratio([am, k.h, ...k.sides.map((x) => x * Math.sqrt(3) / 2)], [24, 15, 24, 24, 24], 'chóp S.ABC'); }
  { const k = solid('m8-tp-measure-de2'); ratio([k.h, ...k.sides], [3, ...Array(3).fill(Math.sqrt(36 / Math.sqrt(3)))], 'lều'); near(36 / Math.sqrt(3) * Math.sqrt(3) / 4, 9, 'sàn 9 m²'); }
  ['m8-tp-net-de2', 'm8-tp-measure-de2'].forEach((id) => { const k = solid(id), d = all(svgOf(id), /<line x1="([\d.]+)" y1="([\d.]+)" x2="([\d.]+)" y2="([\d.]+)"[^>]*stroke-dasharray/g).map((a) => a.map(Number)); assert.ok(d.some(([x, y, z, t]) => dist([x, y], k.A) < 0.2 && dist([z, t], k.C) < 0.2), id + ' cạnh khuất AC nét đứt'); });
  { const [[D, E, F]] = polys('m8-hm-forward-de1'), I = dots(svgOf('m8-hm-forward-de1'))[0]; ratio([dist(D, E), dist(D, F), dist(E, F), dist(D, I), dist(E, I)], [24, 70, 74, 37, 37], 'DEF'); }
  { const [[P, Q, R]] = polys('m8-hm-forward-de2'), N = dots(svgOf('m8-hm-forward-de2'))[0]; near(angle(P, Q, R), 90, 'P', 0.1); near(angle(N, P, Q), 64, 'PNQ', 0.1); near(angle(R, P, Q), 32, 'R', 0.1); near(dist(N, Q), dist(N, R), 'N', 0.1); }
  { const [[A, B, C]] = polys('m8-hm-forward-de3'), M = dots(svgOf('m8-hm-forward-de3'))[0]; ratio([dist(B, C), dist(A, B), dist(C, A), dist(A, M), dist(B, M)], [26, 10, 24, 13, 13], 'vườn'); }
  { const [[A, B, C]] = polys('m8-hm-converse-de2'), M = dots(svgOf('m8-hm-converse-de2')).pop(); ratio([A, B, C].map((P) => dist(P, M)), [3, 3, 3], 'cọc'); assert.ok(Math.max(angle(A, B, C), angle(B, A, C), angle(C, A, B)) < 80, 'tam giác nhọn'); }
  { const [[A, B, C]] = polys('m8-hm-converse-de3'), M = dots(svgOf('m8-hm-converse-de3'))[0]; near(angle(B, A, C), 38, 'B', 0.1); near(angle(C, A, B), 52, 'C', 0.1); ratio([dist(M, A), dist(M, B), dist(M, C)], [1, 1, 1], 'M'); }
});

test('hình và alt không hiện đáp số; mọi câu đều có phép tính lại', () => {
  const show = { 'm8-ci-growth-de1': ['250', '1', '2', '3', '?'], 'm8-tp-net-de1': ['5 cm', '8 cm'], 'm8-tp-net-de2': ['?'], 'm8-tp-measure-de2': ['3 m'], 'm8-hm-forward-de1': ['24 cm', '70 cm', '?'], 'm8-hm-forward-de2': ['64°', '?'],
    'm8-hm-forward-de3': ['10 m', '26 m'], 'm8-hm-converse-de2': ['3 m'], 'm8-hm-converse-de3': ['38°', '?'] };
  for (const [id, ls] of Object.entries(show)) assert.deepEqual(texts(svgOf(id)).map((t) => t.t).filter((t) => /\d|\?/.test(t)).sort(), [...ls].sort(), id);
  const hide = { 'm8-ci-growth-de1': /\b54\b/, 'm8-cc-read-de1': /\b150\b/, 'm8-cc-read-de2': /\b(80|160)\b/, 'm8-cc-read-de3': /không bắt đầu|not start/, 'm8-tp-net-de1': /\b24\b/, 'm8-tp-net-de2': /\b17\b|trọng tâm|centroid/, 'm8-tp-measure-de2': /người|people/,
    'm8-hm-forward-de1': /\b37\b/, 'm8-hm-forward-de2': /\b32\b/, 'm8-hm-forward-de3': /\b(13|36)\b/, 'm8-hm-converse-de3': /\b52\b/, 'm8-cc-decide-de1': /đạt|fits/, 'm8-cc-decide-de3': /đủ|enough/, 'm8-hm-converse-de2': /vuông|right/ };
  assert.deepEqual(plain(figs.map((q) => q.id)).sort(), Object.keys(hide).sort());
  for (const [id, re] of Object.entries(hide)) ['vi', 'en'].forEach((l) => assert.ok(!re.test(byId[id].figure.alt[l]), id + ' alt ' + l));
  assert.deepEqual(plain(QS.map((q) => q.id).filter((id) => !DONE.has(id))), []);
});
