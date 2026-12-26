/* Luyện kĩ năng Toán 6 học kì 1 (drills/toan6-hoc-ki-1.js): 27 kĩ năng × 2 câu.
 * Kiểm khung, cân bằng đáp án, TÍNH LẠI mọi lựa chọn từ dữ kiện, đo hình từ toạ độ SVG. Việc nối vào js/, tools/ có test khác lo. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
['drills/toan6-hoc-ki-1.js', ...pathScripts()].forEach(env.run);
const SETS = KL.toan6HocKi1Drills;
const QS = SETS.flatMap((s) => s.questions);
const byId = Object.fromEntries(QS.map((q) => [q.id, q]));
const LESSONS = ['sets', 'whole-ops', 'powers', 'divisibility', 'primes', 'gcd-lcm', 'integers', 'integer-ops', 'shapes', 'symmetry'].map((x) => 'm6-' + x);
const VI = /[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ]/i;
const plain = (x) => JSON.parse(JSON.stringify(x));
const near = (a, b, msg, eps = 1e-3) => assert.ok(Math.abs(a - b) <= eps * Math.max(1, Math.abs(b)), `${msg || ''}: ${a} ≠ ${b}`);
const rightAt = (q) => q.options.findIndex((o) => o.correct);
const opts = (id, l = 'vi') => byId[id].options.map((o) => o.text[l]);
const right = (id, l = 'vi') => opts(id, l)[rightAt(byId[id])];
const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
const divs = (n) => range(1, Math.abs(n)).filter((d) => n % d === 0);
const isPrime = (n) => n > 1 && divs(n).length === 2;
const gcd = (a, b) => (b ? gcd(b, a % b) : a);
const lcm = (a, b) => a * b / gcd(a, b);
const digitSum = (n) => String(n).split('').reduce((s, d) => s + +d, 0);
const ROMAN = { I: 1, V: 5, X: 10 };
const roman = (s) => [...s].reduce((t, c, i) => t + (ROMAN[c] < (ROMAN[s[i + 1]] || 0) ? -1 : 1) * ROMAN[c], 0);
const SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹';

/** Tính biểu thức viết trong đề hay trong lựa chọn ("3⁴ · 7²", "48 : [22 − (4² − 2)]"), bỏ đơn vị đứng sau. */
function ev(src) {
  const s = src.replace(/\s*(cái|cups|chai|bottles?|vòng|rounds|turns|bạn|pupils|điểm|points|ô|squares?|cards?|m²|cm|m)$/, '').replace(/(\d) (?=\d{3}(?!\d))/g, '$1').replace(/−/g, '-').replace(/·/g, '*').replace(/:/g, '/').replace(/\[/g, '(').replace(/\]/g, ')')
    .replace(/(\d+)([⁰¹²³⁴⁵⁶⁷⁸⁹]+)/g, (_, b, e) => `(${b}**${[...e].map((c) => SUP.indexOf(c)).join('')})`);
  assert.match(s, /^[\d.()+\-*/\s]+$/, src);
  return Function('return ' + s)() + 0;
}
const DONE = new Set();
const calc = (ids, name, body) => { ids.forEach((i) => DONE.add(i)); test(name, body); };
/** Bốn lựa chọn, đúng thứ tự trong tệp, bằng bốn giá trị tính lại; chỉ giá trị của đáp án đúng bằng ok. */
function values(id, ok, want) {
  ['vi', 'en'].forEach((l) => assert.deepEqual(plain(opts(id, l).map((t) => ev(t.split(' = ').pop()))), want.map((v) => v + 0), id + ' ' + l));
  want.forEach((v, i) => assert.equal(v === ok, !!byId[id].options[i].correct, id + ' lựa chọn ' + i));
}
/** Đúng một lựa chọn thoả pred và đó là đáp án; đọc cả vi lẫn en. */
function only(id, pred) {
  ['vi', 'en'].forEach((l) => assert.deepEqual(plain(byId[id].options.map((o) => !!pred(o.text[l]))), plain(byId[id].options.map((o) => !!o.correct)), id + ' ' + l));
}
/** Dữ kiện có thật trong đề, cả vi lẫn en. */
const asks = (id, ...parts) => parts.forEach((p) => ['vi', 'en'].forEach((l) => assert.ok(byId[id].prompt[l].includes(p), id + ' đề ' + l + ' thiếu "' + p + '"')));
const nums = (t) => (t.replace(/−/g, '-').match(/-?\d+/g) || []).map(Number);

/* ---------- đọc hình ---------- */
const FIGS = QS.filter((q) => q.figure);
const svgOf = (id) => byId[id].figure.svg;
const attrs = (tag) => Object.fromEntries([...tag.matchAll(/([\w-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));
const tags = (id, name) => [...svgOf(id).matchAll(new RegExp('<' + name + ' [^>]*>', 'g'))].map((m) => attrs(m[0]));
const allTexts = (id) => [...svgOf(id).matchAll(/<text ([^>]*)>([^<]*)<\/text>/g)].map((m) => ({ ...attrs(m[1]), s: m[2] }));
/** Chữ hiện ở một chế độ ngôn ngữ. */
const texts = (id, l = 'vi') => allTexts(id).filter((t) => !t.class || t.class.split(' ')[0] === l);
const label = (id, s) => { const t = texts(id).find((x) => x.s === s); assert.ok(t, id + ' thiếu nhãn ' + s); return [+t.x, +t.y]; };
const lines = (id) => tags(id, 'line').map((l) => ({ p: [[+l.x1, +l.y1], [+l.x2, +l.y2]], color: l.stroke, w: +l['stroke-width'], dash: !!l['stroke-dasharray'] }));
const circles = (id) => tags(id, 'circle').map((c) => ({ c: [+c.cx, +c.cy], r: +c.r, fill: c.fill }));
const polys = (id) => tags(id, 'polygon').map((p) => p.points.split(' ').map((x) => x.split(',').map(Number)));
const rects = (id) => tags(id, 'rect').map((r) => ({ x: +r.x, y: +r.y, w: +r.width, h: +r.height, fill: r.fill }));
const dist = (P, Q) => Math.hypot(P[0] - Q[0], P[1] - Q[1]);
const len = (l) => dist(...l.p);
const angle = (V, P, Q) => { const t = Math.abs(Math.atan2(P[1] - V[1], P[0] - V[0]) - Math.atan2(Q[1] - V[1], Q[0] - V[0])) * 180 / Math.PI; return Math.min(t, 360 - t); };
const sides = (p) => p.map((a, i) => dist(a, p[(i + 1) % p.length]));
const angles = (p) => p.map((a, i) => angle(a, p[(i + 1) % p.length], p[(i + p.length - 1) % p.length]));
const nearest = (list, P, key = (x) => x) => list.reduce((a, b) => (dist(key(a), P) <= dist(key(b), P) ? a : b));
const same = (A, B, eps = 0.05) => A.length === B.length && A.every((a) => B.some((b) => dist(a, b) < eps));
const centroid = (p) => [p.reduce((s, a) => s + a[0], 0) / p.length, p.reduce((s, a) => s + a[1], 0) / p.length];
/** Ảnh của P khi gấp theo đường thẳng AB. */
const fold = (P, [A, B]) => { const d = [B[0] - A[0], B[1] - A[1]], t = ((P[0] - A[0]) * d[0] + (P[1] - A[1]) * d[1]) / (d[0] ** 2 + d[1] ** 2), F = [A[0] + t * d[0], A[1] + t * d[1]]; return [2 * F[0] - P[0], 2 * F[1] - P[1]]; };
/** Bảng hai hàng: { nhãn cột: giá trị }. */
function tableOf(id) { const s = texts(id).map((t) => t.s), n = s.length / 2; return Object.fromEntries(range(1, n - 1).map((i) => [s[i], s[n + i]])); }

test('khung: mỗi kĩ năng của 10 bài có đúng 2 câu de1, de2; mỗi bộ 8–15 câu; mã, đề không trùng', () => {
  const skills = plain(KL.skillMap.toan6.filter((s) => LESSONS.includes(s.lesson)).map((s) => [s.id, s.lesson]));
  assert.deepEqual(plain(SETS.flatMap((s) => s.levels.map((l) => l.key))).sort(), skills.map((s) => s[0]).sort());
  const old = Object.values(KL.lessons).flatMap((l) => KL.mastery.scoredQuestions(l));
  const ids = new Set(old.map((q) => q.id)), prompts = new Set(old.map((q) => q.prompt.vi)), lessonOf = Object.fromEntries(skills);
  SETS.forEach((s) => {
    assert.match(s.id, /^toan6-[a-z-]+$/); assert.match(s.title.vi, /^Toán 6 kì 1 · /); assert.match(s.title.en, /^Maths 6 term 1 · /);
    [s.title, s.goal, ...s.levels.map((l) => l.title)].forEach((b) => assert.ok(b.vi && b.en && !VI.test(b.en), s.id));
    assert.ok(s.questions.length >= 8 && s.questions.length <= 15, s.id);
    assert.deepEqual(plain(s.questions.map((q) => q.id)), plain(s.levels.flatMap((l) => [l.key + '-de1', l.key + '-de2'])));
    s.levels.forEach((l) => assert.equal(l.count, 2));
    assert.deepEqual(plain(s.reviews).sort(), [...new Set(s.questions.map((q) => q.review))].sort());
  });
  assert.equal(new Set(SETS.map((s) => s.id)).size, SETS.length);
  QS.forEach((q) => { assert.equal(q.review, lessonOf[q.level], q.id); assert.ok(q.id.startsWith(q.level + '-de')); assert.ok(!ids.has(q.id) && !prompts.has(q.prompt.vi), q.id); });
  assert.equal(new Set(QS.map((q) => q.id)).size, QS.length);
  assert.equal(new Set(QS.map((q) => q.prompt.vi)).size, QS.length);
});

test('mỗi câu: 4 lựa chọn khác nhau, một đáp án đúng, đủ song ngữ, cách viết đúng quy ước', () => {
  QS.forEach((q) => {
    assert.equal(q.type, 'mcq'); assert.ok(['compute', 'real-world', 'find-error', 'explain', 'what-if', 'connect'].includes(q.kind), q.id);
    assert.equal(q.options.length, 4, q.id);
    assert.equal(q.options.filter((o) => o.correct).length, 1, q.id);
    ['vi', 'en'].forEach((l) => { assert.equal(new Set(q.options.map((o) => o.text[l])).size, 4, q.id); assert.equal(new Set(q.options.map((o) => o.feedback[l])).size, 4, q.id); });
    [q.prompt, q.explain, ...q.options.flatMap((o) => [o.text, o.feedback])].forEach((b) => {
      assert.ok(b.vi.trim() && b.en.trim(), q.id);
      assert.ok(!VI.test(b.en), q.id + ': ' + b.en);
      assert.ok(!/\d\.\d/.test(b.vi) && !/\d[.,]\d/.test(b.en), q.id + ': ' + b.vi + ' / ' + b.en);
      assert.ok(!/(^|[\s(])-\d/.test(b.vi + ' ' + b.en), q.id + ': dấu trừ phải là −');
      assert.ok(!/câu trên|như trên|con đã/i.test(b.vi), q.id + ': ' + b.vi);
    });
    assert.ok(!/(^|\s)mấy(\s|\?)/.test(q.prompt.vi), q.id);
  });
  ['find-error', 'explain', 'real-world', 'what-if'].forEach((k) => assert.ok(QS.filter((q) => q.kind === k).length >= 3, k));
});

test('phản hồi của lựa chọn sai không đọc ra đáp số', () => {
  QS.forEach((q) => ['vi', 'en'].forEach((l) => {
    const t = q.options[rightAt(q)].text[l], esc = t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    q.options.filter((o) => !o.correct).forEach((o) => {
      assert.ok(!new RegExp('(^|[^\\d·−-])' + esc + '(?![\\d⁰¹²³⁴⁵⁶⁷⁸⁹])').test(o.feedback[l]), q.id + ' ' + l + ': ' + o.feedback[l]);
      assert.ok(!/^sai|^wrong|con quên|you (forgot|added|thought)/i.test(o.feedback[l]), q.id);
    });
  }));
});

test('đáp án đúng rải đều 4 vị trí; dài nhất hoặc ngắn nhất duy nhất không quá 1/3 số câu, vi và en, cả tệp và từng bộ', () => {
  const count = (qs) => [0, 1, 2, 3].map((p) => qs.filter((q) => rightAt(q) === p).length);
  [['tất cả', QS], ...SETS.map((s) => [s.id, s.questions])].forEach(([name, group]) => {
    const c = count(group); assert.ok(Math.max(...c) - Math.min(...c) <= 1, name + ' ' + c);
    ['vi', 'en'].forEach((l) => [Math.max, Math.min].forEach((pick) => {
      const hits = group.filter((q) => {
        const n = q.options.map((o) => o.text[l].length), m = pick(...n);
        return n[rightAt(q)] === m && n.filter((x) => x === m).length === 1;
      }).map((q) => q.id);
      assert.ok(hits.length <= group.length / 3, name + ' ' + l + ' ' + pick.name + ': ' + hits.join(', '));
    }));
  });
});

/* ---------- chương I ---------- */
calc(['m6-st-sets-de1', 'm6-st-sets-de2'], 'tập hợp: đọc phần tử từ hình; liệt kê theo dấu hiệu đặc trưng', () => {
  const id = 'm6-st-sets-de1', e = tags(id, 'ellipse')[0], K = [], out = [];
  texts(id).filter((t) => /^\d+$/.test(t.s)).forEach((t) => { const c = nearest(circles(id), [+t.x, t.y - 7], (k) => k.c).c, v = ((c[0] - e.cx) / e.rx) ** 2 + ((c[1] - e.cy) / e.ry) ** 2; assert.ok(v < 0.8 || v > 1.2); (v < 1 ? K : out).push(+t.s); });
  assert.deepEqual(K.sort((a, b) => a - b), [3, 7, 11, 16]); assert.deepEqual(out, [5, 20]);
  only(id, (t) => { const m = [...t.matchAll(/(\d+) (∈|∉) K/g)]; assert.equal(m.length, 2); return m.every((x) => K.includes(+x[1]) === (x[2] === '∈')); });
  asks('m6-st-sets-de2', 'C = {6; 8; 10; 12}');
  const list = (t) => { const m = t.match(/(\d+) ([<≤]) x ([<≤]) (\d+)/), even = /chẵn|even/.test(t); return range(0, 60).filter((x) => (m[2] === '<' ? x > +m[1] : x >= +m[1]) && (m[3] === '<' ? x < +m[4] : x <= +m[4]) && (!even || x % 2 === 0)); };
  only('m6-st-sets-de2', (t) => String(list(t)) === '6,8,10,12');
  assert.deepEqual(opts('m6-st-sets-de2').map((t) => list(t).join()).join('|'), '8,10,12|4,6,8,10,12|6,7,8,9,10,11,12|6,8,10,12');
});
calc(['m6-st-numbers-de1', 'm6-st-numbers-de2'], 'số La Mã đọc từ hình; giá trị các hàng', () => {
  const id = 'm6-st-numbers-de1', val = {}; 'ABCD'.split('').forEach((k) => { const P = label(id, k); val[k] = roman(texts(id).find((t) => /^[IVX]+$/.test(t.s) && +t.x === P[0]).s); });
  assert.deepEqual(val, { A: 18, B: 21, C: 19, D: 24 });
  only(id, (t) => { const v = t.split(', ').map((k) => val[k]); return v.every((x, i) => !i || x > v[i - 1]); });
  asks('m6-st-numbers-de2', '1 000', '23', '100', '8'); values('m6-st-numbers-de2', 5 * 1000 + 23 * 100 + 8, [Number('5' + '23' + '8'), 5 * 1000 + 3 * 100 + 8, 7308, 7000 + 300 + 8 * 10]);
});
calc(['m6-wo-props-de1', 'm6-wo-props-de2'], 'tính chất phân phối: so với diện tích đo từ hình', () => {
  const id = 'm6-wo-props-de1', r = rects(id), u = r[0].h / 18; near(r[0].w / u, 26); near(r[1].w / u, 14); assert.equal(r[0].h, r[1].h); assert.equal(r[0].x + r[0].w, r[1].x);
  assert.deepEqual(texts(id).map((t) => t.s).filter((s) => / m$/.test(s)), ['18 m', '26 m', '14 m']);
  only(id, (t) => ev(t) === Math.round((r[0].w * r[0].h + r[1].w * r[1].h) / u ** 2));
  asks('m6-wo-props-de2', '78 · 101 = 78 · 100 + 1 = 7 801'); assert.equal(78 * 100 + 1, 7801); assert.equal(78 * 101, 78 * 100 + 78);
  assert.match(right('m6-wo-props-de2'), /cộng thêm 78/); assert.match(right('m6-wo-props-de2', 'en'), /add 78/);
});
calc(['m6-wo-divide-de1', 'm6-wo-divide-de2'], 'số dư nhỏ hơn số chia; đếm ngày trong tuần', () => {
  asks('m6-wo-divide-de1', '8'); only('m6-wo-divide-de1', (t) => range(0, 200).some((a) => a % +t === 8));
  asks('m6-wo-divide-de2', '45');
  const vi = ['Chủ nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'], en = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  let d = 3; for (let i = 0; i < 45; i++) d = (d + 1) % 7;
  assert.equal(right('m6-wo-divide-de2'), vi[d]); assert.equal(right('m6-wo-divide-de2', 'en'), en[d]);
  assert.deepEqual(plain(opts('m6-wo-divide-de2')), [vi[(3 + Math.floor(45 / 7)) % 7], vi[(3 + 44) % 7], vi[d], vi[3]]);
  const box = rects('m6-wo-divide-de2'); assert.equal(box.length, 7); assert.equal(new Set(box.map((b) => b.fill)).size, 2); const P = label('m6-wo-divide-de2', 'T4'), h = box.find((b) => b.fill !== '#fff'); assert.ok(P[0] > h.x && P[0] < h.x + h.w);
});
calc(['m6-pw-def-de1', 'm6-pw-def-de2'], 'luỹ thừa: tính lại tích; đếm khối từ hình', () => {
  asks('m6-pw-def-de1', '3 · 3 · 3 · 3 · 7 · 7'); values('m6-pw-def-de1', 3 * 3 * 3 * 3 * 7 * 7, [4 ** 3 * 2 ** 7, 21 ** 6, 81 * 49, 12 * 14]);
  const id = 'm6-pw-def-de2', [front] = polys(id), x = front[0][0], X = front[1][0], y = front[0][1], Y = front[2][1], L = lines(id).map((l) => l.p);
  const v = L.filter(([A, B]) => A[0] === B[0] && A[0] > x && A[0] < X && A[1] === y && B[1] === Y).length + 1, h = L.filter(([A, B]) => A[1] === B[1] && A[0] === x && B[0] === X && A[1] > y && A[1] < Y).length + 1, k = L.filter(([A, B]) => A[1] === B[1] && A[1] < y && B[0] - A[0] === X - x).length + 1;
  assert.deepEqual([v, h, k], [5, 5, 5]); near(X - x, Y - y); values(id, v * h * k, [5 ** 3, 3 ** 5, 5 ** 2, 5 * 3]);
  ['vi', 'en'].forEach((l) => opts(id, l).forEach((t) => { const [a, b] = t.split(' = '); assert.equal(ev(a), ev(b)); }));
});
calc(['m6-pw-rules-de1', 'm6-pw-rules-de2'], 'nhân luỹ thừa cùng cơ số; thứ tự phép tính', () => {
  asks('m6-pw-rules-de1', '11⁴ · 11'); values('m6-pw-rules-de1', ev('11⁴ · 11'), [11 ** 4, 11 ** 5, 121 ** 4, 121 ** 5]);
  asks('m6-pw-rules-de2', '48 : [22 − (4² − 2)]'); values('m6-pw-rules-de2', ev('48 : [22 − (4² − 2)]'), [48 / (22 - (4 * 2 - 2)), 22 - (4 ** 2 - 2), 48 / (22 - 4 ** 2 - 2), 6]);
});
calc(['m6-pw-apply-de1', 'm6-pw-apply-de2'], 'số lớn; giải đấu loại một nửa mỗi vòng', () => {
  asks('m6-pw-apply-de1', '5 000 000'); values('m6-pw-apply-de1', 5000000, [5e7, 50 ** 6, 5e6, 300]);
  asks('m6-pw-apply-de2', '64'); let n = 64, r = 0, games = 0; while (n > 1) { games += n / 2; n /= 2; r++; } values('m6-pw-apply-de2', r, [6, r - 1, 64 / 2, games]);
  assert.deepEqual(texts('m6-pw-apply-de2').map((t) => t.s), ['64', '32', '…', '1']);
});

/* ---------- chương II ---------- */
calc(['m6-dv-rules-de1', 'm6-dv-rules-de2'], 'dấu hiệu chia hết: chia thật; thử mọi cách ghép thẻ', () => {
  only('m6-dv-rules-de1', (t) => +t % 3 === 0 && +t % 5 === 0 && +t % 9 !== 0);
  const cards = texts('m6-dv-rules-de2').map((t) => t.s), all = []; assert.deepEqual([...cards].sort(), ['0', '3', '5', '7']);
  cards.forEach((a, i) => cards.forEach((b, j) => cards.forEach((c, k) => { if (a !== '0' && i !== j && j !== k && i !== k) all.push(+(a + b + c)); })));
  const good = all.filter((v) => v % 30 === 0); values('m6-dv-rules-de2', Math.max(...good), [570, 730, 735, 750]);
  assert.ok(good.includes(570) && 730 % 10 === 0 && 730 % 3 !== 0 && 735 % 15 === 0 && 735 % 2 === 1); opts('m6-dv-rules-de2').forEach((t) => assert.ok(all.includes(+t)));
});
calc(['m6-dv-prop-de1', 'm6-dv-prop-de2'], 'tổng chia hết: tính thật; thử mọi số bi', () => {
  asks('m6-dv-prop-de1', '7'); only('m6-dv-prop-de1', (t) => ev(t) % 7 === 0);
  asks('m6-dv-prop-de2', '5', '2', '3'); for (let a = 2; a < 60; a += 5) for (let b = 3; b < 60; b += 5) assert.equal((a + b) % 5, 0);
  assert.match(right('m6-dv-prop-de2'), /vừa hết/); assert.match(right('m6-dv-prop-de2', 'en'), /exactly/);
});
calc(['m6-dv-apply-de1', 'm6-dv-apply-de2'], 'xếp hàng 3 (đọc bảng); bó 9 chai', () => {
  const T = tableOf('m6-dv-apply-de1'); assert.deepEqual(T, { '6A': '40', '6B': '43', '6C': '39', '6D': '38' }); only('m6-dv-apply-de1', (t) => T[t.split(' ')[1]] % 3 === 0);
  asks('m6-dv-apply-de2', '1 256', '9'); let k = 0; while ((1256 + k) % 9) k++;
  values('m6-dv-apply-de2', k, [1256 % 9, 1, 3, 4]); assert.equal((1256 + 1) % 3, 0); assert.equal((1256 + 3) % 10, 9);
});
calc(['m6-pr-def-de1', 'm6-pr-def-de2'], 'số nguyên tố: đếm ước; phản ví dụ', () => {
  only('m6-pr-def-de1', (t) => nums(t).every(isPrime)); opts('m6-pr-def-de1').forEach((t, i) => assert.equal(nums(t).filter((n) => !isPrime(n)).length, i === 3 ? 0 : 1));
  const composite = (n) => n > 1 && !isPrime(n); only('m6-pr-def-de2', (t) => { const p = nums(t)[0]; return isPrime(p) && !composite(p + 1); });
  assert.ok(isPrime(1 + 1) && isPrime(4 + 1) && composite(7 + 1));
});
calc(['m6-pr-factor-de1', 'm6-pr-factor-de2'], 'phân tích ra thừa số nguyên tố: đọc sơ đồ cột; thử từng ước', () => {
  const T = texts('m6-pr-factor-de1'), L = T.filter((t) => t['text-anchor'] === 'end').map((t) => +t.s), R = T.filter((t) => t['text-anchor'] === 'start').map((t) => +t.s);
  assert.equal(L[0], 140); assert.equal(L.at(-1), 1); R.forEach((p, i) => { assert.ok(isPrime(p)); assert.equal(L[i] / p, L[i + 1]); });
  only('m6-pr-factor-de1', (t) => { const f = t.split(' = ')[1]; return ev(f) === 140 && nums(f.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]/g, '')).every(isPrime); });
  asks('m6-pr-factor-de2', 'a = 2² · 3 · 11'); only('m6-pr-factor-de2', (t) => ev('2² · 3 · 11') % +t !== 0);
});
calc(['m6-pr-apply-de1', 'm6-pr-apply-de2'], 'ghép hình chữ nhật; mã khoá: dò mọi bộ ba', () => {
  asks('m6-pr-apply-de1', '41'); let k = 0; while (!range(2, 41 + k - 1).some((r) => (41 + k) % r === 0)) k++;
  assert.equal(k, 1); assert.deepEqual(plain(opts('m6-pr-apply-de1').map((t) => nums(t)[0] || 0)), [0, 4, 9, k]); assert.equal(rightAt(byId['m6-pr-apply-de1']), 3);
  asks('m6-pr-apply-de2', '130'); const f = []; for (let a = 2; a < 131; a++) for (let b = a + 1; b < 131; b++) for (let c = b + 1; c < 131; c++) if (a * b * c === 130 && [a, b, c].every(isPrime)) f.push([a, b, c].join('; '));
  assert.equal(f.length, 1); only('m6-pr-apply-de2', (t) => t === f[0]); assert.deepEqual(plain(opts('m6-pr-apply-de2').map((t) => nums(t).reduce((x, y) => x * y))), [130, 130, 130, 110]);
});
calc(['m6-gl-gcd-de1', 'm6-gl-gcd-de2'], 'ước chung (đọc hàng số trong hình); ƯCLN', () => {
  const N = texts('m6-gl-gcd-de1').filter((t) => /^\d+$/.test(t.s)), row = (y) => N.filter((t) => +t.y === y).map((t) => +t.s), ys = [...new Set(N.map((t) => +t.y))];
  assert.deepEqual(row(ys[0]), divs(28)); assert.deepEqual(row(ys[1]), divs(42)); only('m6-gl-gcd-de1', (t) => String(nums(t)) === String(divs(28).filter((d) => 42 % d === 0)));
  asks('m6-gl-gcd-de2', 'a = 2³ · 3 · 7', 'b = 2² · 3² · 5'); values('m6-gl-gcd-de2', gcd(ev('2³ · 3 · 7'), ev('2² · 3² · 5')), [6, 12, 72, 35]);
  ['vi', 'en'].forEach((l) => opts('m6-gl-gcd-de2', l).forEach((t) => { const [a, b] = t.split(' = '); assert.equal(ev(a), ev(b)); }));
});
calc(['m6-gl-lcm-de1', 'm6-gl-lcm-de2'], 'BCNN; bánh răng: quay từng răng', () => {
  asks('m6-gl-lcm-de1', '14, 21'); values('m6-gl-lcm-de1', lcm(14, 21), [gcd(14, 21), 84, 14 * 21, 42]); assert.ok(84 % 14 === 0 && 84 % 21 === 0);
  asks('m6-gl-lcm-de2', '16', '24'); let t = 1; while (t % 16 || t % 24) t++;
  values('m6-gl-lcm-de2', t / 16, [3, t / 24, 16 * 24 / 16, t]);
});
calc(['m6-gl-apply-de1', 'm6-gl-apply-de2'], 'chọn ƯCLN hay BCNN: dò mọi số đĩa, mọi số bạn', () => {
  asks('m6-gl-apply-de1', '45', '75', '225'); assert.equal(lcm(45, 75), 225); const best = Math.max(...range(1, 300).filter((n) => 45 % n === 0 && 75 % n === 0)); assert.equal(best, 15);
  assert.match(right('m6-gl-apply-de1'), /số đĩa phải là ước/); assert.match(right('m6-gl-apply-de1', 'en'), /must be a divisor/); assert.ok(byId['m6-gl-apply-de1'].options[rightAt(byId['m6-gl-apply-de1'])].feedback.vi.includes('= ' + best + ' đĩa'));
  asks('m6-gl-apply-de2', '12', '16', '120', '160'); const ok = range(120, 160).filter((n) => n % 12 === 0 && n % 16 === 0); assert.equal(ok.length, 1);
  values('m6-gl-apply-de2', ok[0], [lcm(12, 16), 144, 132, 12 * 16]); assert.ok(132 % 12 === 0 && 132 % 16 !== 0);
});

/* ---------- chương III ---------- */
calc(['m6-in-order-de1', 'm6-in-order-de2'], 'thứ tự số nguyên: đo trục số, đọc bảng', () => {
  const id = 'm6-in-order-de1', O = label(id, '0'), one = label(id, '1'), u = one[0] - O[0], P = {};
  texts(id).filter((t) => /^[PQRS]$/.test(t.s)).forEach((t) => { const c = circles(id).find((k) => k.c[0] === +t.x); P[t.s] = (c.c[0] - O[0]) / u; assert.ok(lines(id).some((l) => l.w === 2 && l.p[0][0] === c.c[0])); });
  assert.deepEqual(P, { P: -4, Q: -6, R: 4, S: -1 }); asks(id, '−5', '−2'); only(id, (t) => P[t.slice(-1)] > -5 && P[t.slice(-1)] < -2);
  const T = Object.fromEntries(Object.entries(tableOf('m6-in-order-de2')).map(([k, v]) => [k, nums(v)[0]])); assert.deepEqual(T, { A: -7, B: 3, C: -12, D: 0 });
  only('m6-in-order-de2', (t) => t === Object.keys(T).sort((a, b) => T[a] - T[b]).join(', ')); assert.equal(opts('m6-in-order-de2')[0], Object.keys(T).sort((a, b) => Math.abs(T[a]) - Math.abs(T[b])).join(', '));
});
calc(['m6-in-ops-de1', 'm6-in-ops-de2'], 'cộng, trừ số nguyên', () => {
  asks('m6-in-ops-de1', '(−23) + 8'); values('m6-in-ops-de1', ev('(−23) + 8'), [23 - 8, -(23 + 8), 23 + 8, -15]);
  asks('m6-in-ops-de2', '(−46) + 29 − (−46)'); values('m6-in-ops-de2', ev('(−46) + 29 − (−46)'), [-46 + 29 - 46, 29, 46 + 29 + 46, -29]);
});
calc(['m6-in-apply-de1', 'm6-in-apply-de2'], 'độ cao chênh nhau (đo từ hình); điểm vòng 4 (đọc bảng)', () => {
  const id = 'm6-in-apply-de1', bar = lines(id).find((l) => l.w === 2 && l.p[0][0] === l.p[1][0]), sea = lines(id).find((l) => l.w === 3).p[0][1], u = (bar.p[1][1] - bar.p[0][1]) / 19;
  asks(id, '12 m', '−7 m'); near((sea - bar.p[0][1]) / u, 12); near((bar.p[1][1] - sea) / u, 7); values(id, 12 - (-7), [19, 12 - 7, -7 - 12, 12]);
  const T = tableOf('m6-in-apply-de2'); assert.deepEqual(T, { 1: '8', 2: '−15', 3: '4', 4: '?' }); const s = nums(T[1])[0] + nums(T[2])[0] + nums(T[3])[0]; asks('m6-in-apply-de2', '−5');
  values('m6-in-apply-de2', -5 - s, [s + 5, -5 + s, -5, -2]);
});
calc(['m6-io-brackets-de1', 'm6-io-brackets-de2'], 'quy tắc dấu ngoặc', () => {
  asks('m6-io-brackets-de1', '31 − (−12 + 19)'); only('m6-io-brackets-de1', (t) => ev(t) === ev('31 − (−12 + 19)'));
  asks('m6-io-brackets-de2', '(274 − 65) − (274 + 35)'); values('m6-io-brackets-de2', ev('(274 − 65) − (274 + 35)'), [-100, -65 + 35, 65 + 35, 65 - 35]);
});
calc(['m6-io-multiply-de1', 'm6-io-multiply-de2'], 'dấu của tích; mực nước trước đây', () => {
  only('m6-io-multiply-de1', (t) => ev(t) > 0); assert.equal(opts('m6-io-multiply-de1').filter((t) => ev(t) === 0).length, 1);
  asks('m6-io-multiply-de2', '4 cm', '5'); const before = -5 * -4; assert.equal(before, 20);
  only('m6-io-multiply-de2', (t) => (/^Cao|higher/.test(t) ? 1 : -1) * nums(t)[0] === before);
});
calc(['m6-io-divisors-de1', 'm6-io-divisors-de2'], 'ước, bội trong ℤ', () => {
  asks('m6-io-divisors-de1', '−8'); only('m6-io-divisors-de1', (t) => nums(t)[0] % 8 === 0); assert.equal(-8 % -4, -0);
  const d = [...divs(15), ...divs(15).map((x) => -x)], sum = (a) => a.reduce((x, y) => x + y, 0); asks('m6-io-divisors-de2', '−15');
  values('m6-io-divisors-de2', sum(d), [sum(divs(15)), 0, -sum(divs(15)), d.length]);
});

/* ---------- chương IV, V ---------- */
/** Hình (đa giác) gần nhãn chữ nhất, xét bốn hình của câu. */
const shapeAt = (id, k) => nearest(polys(id), label(id, k), centroid);
calc(['m6-sh-kinds-de1', 'm6-sh-kinds-de2'], 'nhận hình: đo cạnh và góc từ hình; đường chéo hình thang cân', () => {
  const id = 'm6-sh-kinds-de1', eq = (p) => { const s = sides(p); return s.every((x) => Math.abs(x - s[0]) < 0.05); }, rt = (p) => angles(p).every((a) => Math.abs(a - 90) < 0.05);
  const S = Object.fromEntries('ABCD'.split('').map((k) => [k, shapeAt(id, k)])); assert.equal(new Set(Object.values(S).map(String)).size, 4);
  only(id, (t) => eq(S[t.slice(-1)]) && !rt(S[t.slice(-1)])); assert.ok(eq(S.A) && rt(S.A) && !eq(S.B) && !rt(S.B) && !eq(S.D) && rt(S.D));
  { const s = sides(S.B); near(s[0], s[2]); near(s[1], s[3]); assert.ok(Math.abs(s[0] - s[1]) > 20); }
  const tz = [[0, 0], [9, 0], [7, 4], [2, 4]], rh = [[0, 0], [3, 2], [6, 0], [3, -2]]; near(dist(tz[0], tz[2]), dist(tz[1], tz[3])); assert.ok(!rt(tz)); assert.notEqual(dist(rh[0], rh[2]), dist(rh[1], rh[3]));
  assert.match(right('m6-sh-kinds-de2'), /^Chưa chắc.*hình thang cân$/); assert.match(right('m6-sh-kinds-de2', 'en'), /^Not certain.*isosceles trapezoid$/);
});
calc(['m6-sh-measure-de1', 'm6-sh-measure-de2'], 'diện tích: thiếu chiều cao; sân trừ bồn hoa (đo từ hình)', () => {
  const [p] = polys('m6-sh-measure-de1'), s = sides(p), u = s[0] / 9; near(s[2] / u, 5); near(s[3] / u, 4); assert.equal(p[0][1], p[1][1]); assert.equal(p[2][1], p[3][1]); assert.ok((p[0][1] - p[3][1]) / u < 3.9, 'cạnh 4 cm không phải chiều cao');
  assert.deepEqual(texts('m6-sh-measure-de1').map((t) => t.s).sort(), ['4 cm', '5 cm', '9 cm']); assert.equal(right('m6-sh-measure-de1'), 'Chiều cao'); assert.equal(right('m6-sh-measure-de1', 'en'), 'The height');
  const id = 'm6-sh-measure-de2', [yard] = rects(id), [b] = polys(id), v = yard.w / 12, S = b.reduce((t, a, i) => { const c = b[(i + 1) % 4]; return t + a[0] * c[1] - c[0] * a[1]; }, 0) / 2; near(yard.h / v, 8); near(dist(b[0], b[2]) / v, 6); near(dist(b[1], b[3]) / v, 4); near(angles(b)[0], angles(b)[2]); sides(b).forEach((x) => near(x, sides(b)[0]));
  assert.deepEqual(texts(id).map((t) => t.s).sort(), ['12 m', '4 m', '6 m', '8 m']);
  values(id, Math.round((yard.w * yard.h - Math.abs(S)) / v ** 2), [12 * 8 - 6 * 4, 6 * 4 / 2, 12 * 8 + 12, 84]);
});
calc(['m6-sy-axis-de1', 'm6-sy-axis-de2'], 'trục đối xứng: gấp thử từng hình; soi từng ô', () => {
  const id = 'm6-sy-axis-de1', cuts = lines(id).filter((l) => l.dash); assert.equal(cuts.length, 4);
  only(id, (t) => { const p = shapeAt(id, t.slice(-1)), c = nearest(cuts, centroid(p), (l) => [(l.p[0][0] + l.p[1][0]) / 2, (l.p[0][1] + l.p[1][1]) / 2]); return same(p.map((P) => fold(P, c.p)), p, 0.3); });
  const g = rects('m6-sy-axis-de2'), d = lines('m6-sy-axis-de2')[0].p[0][0], on = g.filter((r) => r.fill !== '#fff').map((r) => [r.x + r.w / 2, r.y]), has = (P) => on.some((q) => dist(P, q) < 0.1), miss = on.filter((P) => !has([2 * d - P[0], P[1]]));
  assert.equal(g.length, 24); miss.forEach((P) => assert.ok(g.some((r) => dist([r.x + r.w / 2, r.y], [2 * d - P[0], P[1]]) < 0.1)));
  const left = on.filter((P) => P[0] < d).length; values('m6-sy-axis-de2', miss.length, [Math.abs(left - (on.length - left)), miss.filter((P) => P[0] < d).length, 3, on.length]);
});
calc(['m6-sy-center-de1', 'm6-sy-center-de2'], 'tâm đối xứng: quay điểm K; quay các nét chữ số', () => {
  const id = 'm6-sy-center-de1', at = (k) => nearest(circles(id), [label(id, k)[0], label(id, k)[1] - 7], (c) => c.c).c, O = at('O'), K = at('K'), [sq] = polys(id), v = [K[0] - O[0], K[1] - O[1]];
  assert.ok(same(sq.map((P) => [2 * O[0] - P[0], 2 * O[1] - P[1]]), sq)); sides(sq).forEach((s) => near(s, sides(sq)[0])); assert.equal(new Set('KMNPQO'.split('').map((k) => String(at(k)))).size, 6);
  only(id, (t) => dist(at(t.slice(-1)), [O[0] - v[0], O[1] - v[1]]) < 0.1);
  assert.deepEqual([at('M'), at('P'), at('Q')], [[O[0] - v[0], K[1]], [K[0], O[1] - v[1]], [O[0] - v[1], O[1] + v[0]]]);
  const two = 'm6-sy-center-de2', L = lines(two).map((l) => l.p), boxes = rects(two), SEG = { abcdef: 0, abcdg: 3, acdefg: 6, abcdfg: 9 };
  const read = {}; boxes.forEach((b) => {
    const s = L.filter(([A]) => A[0] > b.x && A[0] < b.x + b.w && A[1] > b.y && A[1] < b.y + b.h), xs = s.flat().map((P) => P[0]), ys = s.flat().map((P) => P[1]), x0 = Math.min(...xs), y0 = Math.min(...ys), C = [(x0 + Math.max(...xs)) / 2, (y0 + Math.max(...ys)) / 2];
    const digit = (i) => { const X = x0 + 48 * i, name = { '0,0,1,0': 'a', '1,0,1,1': 'b', '1,1,1,2': 'c', '0,2,1,2': 'd', '0,1,0,2': 'e', '0,0,0,1': 'f', '0,1,1,1': 'g' }; return SEG[s.filter(([A, B]) => A[0] >= X - 1 && B[0] <= X + 31).map(([A, B]) => name[[(A[0] - X) / 30, (A[1] - y0) / 30, (B[0] - X) / 30, (B[1] - y0) / 30].join()]).sort().join('')]; };
    const m = s.map(([A, B]) => [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2]); read[[0, 1, 2].map(digit).join('')] = same(m.map((P) => [2 * C[0] - P[0], 2 * C[1] - P[1]]), m);
  });
  assert.deepEqual(Object.keys(read).sort(), [...opts(two)].sort()); only(two, (t) => read[t]);
});
calc(['m6-sy-apply-de1', 'm6-sy-apply-de2'], 'cắt giấy gấp đôi: mở ra rồi đo; chong chóng: gấp mọi hướng, quay nửa vòng', () => {
  const id = 'm6-sy-apply-de1', [p] = polys(id), f = lines(id)[0].p, u = 20, [T, R, B, F] = p; assert.equal(T[0], f[0][0]); assert.equal(F[0], f[0][0]); near(dist(T, R) / u, 4); near(dist(F, B) / u, 7); near(dist(T, F) / u, 6);
  const big = dist(B, fold(B, f)) / u, small = dist(R, fold(R, f)) / u, h = dist(T, F) / u; only(id, (t) => String(nums(t)) === String([big, small, h].map(Math.round)));
  assert.deepEqual(texts(id).map((t) => t.s).filter((s) => /cm/.test(s)).sort(), ['4 cm', '6 cm', '7 cm']);
  const w = polys('m6-sy-apply-de2'), O = circles('m6-sy-apply-de2')[0].c, maps = (g) => w.every((q) => w.some((r) => same(q.map(g), r, 0.3))); assert.equal(w.length, 4);
  assert.ok(maps((P) => [2 * O[0] - P[0], 2 * O[1] - P[1]]));
  for (let a = 0; a < 180; a += 0.25) { const t = a * Math.PI / 180, l = [O, [O[0] + Math.cos(t), O[1] + Math.sin(t)]]; assert.ok(!maps((P) => fold(P, l)), 'trục ở ' + a + '°'); }
  assert.equal(right('m6-sy-apply-de2'), 'Có tâm đối xứng, không có trục'); assert.equal(right('m6-sy-apply-de2', 'en'), 'It has a centre, but no axis');
});
test('câu nào cũng có phép tính lại', () => QS.forEach((q) => assert.ok(DONE.has(q.id), q.id)));

/* ---------- hình ---------- */
const W = (t) => [...t.s].reduce((w, c) => w + (/[ .,;1Iil()|:·…]/.test(c) ? 0.38 : /[²³°]/.test(c) ? 0.42 : /[mWM%]/.test(c) ? 0.92 : 0.64), 0) * +t['font-size'];
const box = (t) => { const w = W(t), x = +t.x - (t['text-anchor'] === 'middle' ? w / 2 : t['text-anchor'] === 'end' ? w : 0), s = +t['font-size']; return [x, +t.y - 0.74 * s, x + w, +t.y + 0.04 * s]; };
/** Mọi nét (trừ lưới mờ) dưới dạng đoạn thẳng. */
function edges(id) {
  const E = lines(id).filter((l) => l.w >= 2).map((l) => l.p), close = (p) => p.forEach((a, i) => E.push([a, p[(i + 1) % p.length]]));
  polys(id).forEach(close); rects(id).forEach((r) => close([[r.x, r.y], [r.x + r.w, r.y], [r.x + r.w, r.y + r.h], [r.x, r.y + r.h]]));
  tags(id, 'ellipse').forEach((e) => close(range(0, 119).map((i) => [+e.cx + e.rx * Math.cos(i * Math.PI / 60), +e.cy + e.ry * Math.sin(i * Math.PI / 60)])));
  return E;
}
test('hình: ít nhất 1/3 số câu, khung 400, chữ ≥ 20, không tràn, chữ không đè chữ, nét hay chấm; mô tả song ngữ', () => {
  assert.ok(FIGS.length * 3 >= QS.length, String(FIGS.length));
  FIGS.forEach((q) => {
    const m = q.figure.svg.match(/^<svg viewBox="0 0 400 (\d+)" xmlns="http:\/\/www\.w3\.org\/2000\/svg" role="img">/); assert.ok(m, q.id);
    assert.ok(!/NaN|undefined/.test(q.figure.svg), q.id); assert.ok(q.figure.alt.vi && q.figure.alt.en && !VI.test(q.figure.alt.en), q.id);
    assert.equal(allTexts(q.id).filter((t) => t.class === 'vi').length, allTexts(q.id).filter((t) => t.class === 'en en-swap').length, q.id);
    const h = +m[1], E = edges(q.id);
    ['vi', 'en'].forEach((l) => {
      const T = texts(q.id, l), B = T.map(box);
      T.forEach((t, i) => {
        const b = B[i];
        assert.ok(+t['font-size'] >= 20, q.id); if (l === 'en' || !t.class) assert.ok(!VI.test(t.s) || /^Ư/.test(t.s) && t.class, q.id + ' chữ Việt ở chế độ EN: ' + t.s);
        assert.ok(b[0] >= 0 && b[2] <= 400 && b[1] >= 0 && b[3] <= h - 3, q.id + ' tràn: ' + t.s + ' ' + b);
        B.forEach((c, j) => { if (j > i) assert.ok(b[2] <= c[0] || c[2] <= b[0] || b[3] <= c[1] || c[3] <= b[1], q.id + ' chồng: ' + t.s + ' / ' + T[j].s); });
        E.forEach(([P, Q]) => { const n = Math.max(1, Math.ceil(dist(P, Q))); for (let k = 0; k <= n; k++) { const x = P[0] + (Q[0] - P[0]) * k / n, y = P[1] + (Q[1] - P[1]) * k / n; assert.ok(!(x > b[0] && x < b[2] && y > b[1] && y < b[3]), q.id + ': nét qua chữ ' + t.s + ' tại ' + Math.round(x) + ',' + Math.round(y)); } });
        circles(q.id).forEach((c) => { const dx = Math.max(b[0] - c.c[0], 0, c.c[0] - b[2]), dy = Math.max(b[1] - c.c[1], 0, c.c[1] - b[3]); assert.ok(Math.hypot(dx, dy) > c.r - 1, q.id + ': chấm đè chữ ' + t.s); });
      });
    });
    E.flat().forEach(([x, y]) => assert.ok(x >= 1 && x <= 399 && y >= 1 && y <= h - 1, q.id + ' nét tràn ' + x + ',' + y));
  });
});
test('bánh răng: số răng đếm từ hình, hai chấm đỏ sát chỗ khớp', () => {
  const id = 'm6-gl-lcm-de2', [a, b] = polys(id), A = centroid(a), B = centroid(b), teeth = (p, C) => { const r = p.map((P) => dist(P, C)), mid = (Math.max(...r) + Math.min(...r)) / 2; return r.filter((x, i) => x > mid && r[(i + r.length - 1) % r.length] < mid).length; };
  assert.equal(teeth(a, A), 16); assert.equal(teeth(b, B), 24); assert.deepEqual(texts(id).map((t) => t.s), ['16 răng', '24 răng']); assert.deepEqual(texts(id, 'en').map((t) => t.s), ['16 teeth', '24 teeth']);
  const [p, q] = circles(id).map((c) => c.c); near(p[1], A[1]); near(q[1], A[1]); near(A[1], B[1]); assert.ok(A[0] < p[0] && p[0] < q[0] && q[0] < B[0] && q[0] - p[0] < 45);
});
test('hình không ghi đáp số; mô tả không lộ đáp án', () => {
  FIGS.forEach((q) => ['vi', 'en'].forEach((l) => {
    const a = q.options[rightAt(q)].text[l]; if (/^(Điểm|Point|Hình|Shape|Lớp|Class) \S+$/.test(a) || q.id === 'm6-sy-center-de2') return;   // đáp án là tên hay một trong các số vẽ sẵn
    assert.ok(!new RegExp('(^|[^\\d])' + a.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '(?!\\d)', 'i').test(q.figure.alt[l]), q.id + ' alt lộ đáp án'); assert.ok(!texts(q.id, l).some((t) => t.s === a), q.id + ' hình lộ đáp án');
  }));
});
