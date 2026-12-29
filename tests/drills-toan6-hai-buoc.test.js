/* Bộ luyện Toán 6 hai bước (drills/toan6-hai-buoc-1.js): 22 kĩ năng × 2 câu, -tt3 nghĩ ngược, -tt4 chọn phương án, xét lời nói hoặc tìm chỗ sai.
 * Kiểm khung, cân bằng đáp án; TÍNH LẠI đáp án; câu chọn phương án thử từng hàng của bảng; đo hình đã vẽ so với dữ liệu. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
[...pathScripts(), 'drills/toan6-hai-buoc-1.js'].forEach(env.run);
const plain = (x) => JSON.parse(JSON.stringify(x));
const SETS = plain(KL.toan6HaiBuoc1Drills);
const QS = SETS.flatMap((s) => s.questions);
const byId = Object.fromEntries(QS.map((q) => [q.id, q]));
const right = (q) => q.options.find((o) => o.correct);
const attrs = (tag) => Object.fromEntries([...tag.matchAll(/([\w-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));
const parts = (q, re) => (q.figure.svg.match(new RegExp('<\\w+[^>]*' + re + '[^>]*>', 'g')) || []).map(attrs);
const near = (a, b, msg, e) => assert.ok(Math.abs(a - b) < (e || 0.3), msg + ': ' + a + ' ≠ ' + b);

test('khung: 4 bộ, 22 kĩ năng, mỗi kĩ năng 2 câu, xem lại đúng bài, đủ hai thứ tiếng', () => {
  const skills = plain(KL.today.SKILLS);
  assert.equal(SETS.length, 4); assert.equal(QS.length, 44); assert.equal(new Set(QS.map((q) => q.id)).size, 44);
  assert.equal(new Set(SETS.flatMap((s) => s.levels.map((l) => l.key))).size, 22);
  SETS.forEach((s) => {
    assert.match(s.id, /^toan6-hb-[a-z-]+$/); assert.match(s.title.vi, /^Toán 6 · /); assert.match(s.title.en, /^Maths 6 · /);
    s.levels.forEach((l) => {
      const qs = s.questions.filter((q) => q.level === l.key), sk = skills.find((x) => x.id === l.key);
      assert.deepEqual(qs.map((q) => q.id), [l.key + '-tt3', l.key + '-tt4']);
      assert.ok(sk, l.key); qs.forEach((q) => assert.equal(q.review, sk.lesson, q.id));
    });
  });
  QS.forEach((q) => {
    assert.equal(q.options.length, 4, q.id); assert.equal(q.options.filter((o) => o.correct).length, 1, q.id);
    ['vi', 'en'].forEach((g) => {
      assert.equal(new Set(q.options.map((o) => o.text[g])).size, 4, q.id);
      [q.prompt, q.explain, ...q.options.flatMap((o) => [o.text, o.feedback]), ...(q.figure ? [q.figure.alt] : [])].forEach((t) => { assert.ok(t[g] && t[g].trim(), q.id); assert.doesNotMatch(t[g], /[<>]/, q.id); });
    });
    q.options.filter((o) => !o.correct).forEach((o) => assert.doesNotMatch(o.feedback.vi, /con đã/i, q.id));
  });
});

test('đáp án đúng rải đều bốn chỗ, không lộ qua độ dài', () => {
  const at = [0, 0, 0, 0]; QS.forEach((q) => { at[q.options.findIndex((o) => o.correct)]++; });
  at.forEach((n) => assert.ok(n >= 7 && n <= 16, at.join()));
  ['vi', 'en'].forEach((g) => {
    const len = (q) => [right(q).text[g].length, q.options.filter((o) => !o.correct).map((o) => o.text[g].length)];
    assert.ok(QS.filter((q) => { const [a, b] = len(q); return a > Math.max(...b); }).length <= QS.length / 3, g + ' dài nhất');
    assert.ok(QS.filter((q) => { const [a, b] = len(q); return a < Math.min(...b); }).length <= QS.length / 3, g + ' ngắn nhất');
  });
});

/** Mọi số trong chuỗi; khoảng trắng nhóm nghìn, dấu phẩy (vi) hay chấm (en) thập phân, "−" là số âm. */
const nums = (c) => (String(c.vi || c).match(/−?\d+(?: \d{3})*(?:[.,]\d+)?/g) || []).map((x) => +x.replace(/ /g, '').replace('−', '-').replace(',', '.'));
const D = (id) => byId[id].data;
const col = (id, c) => D(id).hang.map((r) => nums(r[c])[0]);
const sum = (a) => a.reduce((x, y) => x + y, 0);
const bar = (id) => D(id).cot.map((c) => c.so);
const say = (id, re) => assert.match(right(byId[id]).text.vi, re, id);
const kq = (ans) => Object.entries(ans).forEach(([id, v]) => ['vi', 'en'].forEach((g) => { const x = nums(right(byId[id]).text[g])[0]; assert.ok(Math.abs(x - v) < 1e-9, id + ' ' + g + ' ' + x + ' ≠ ' + v); }));

const n0 = (c) => nums(c)[0];
const chi = (id, dung) => byId[id].options.forEach((o) => assert.equal(!!dung(o.text.vi), !!o.correct, id + ' ' + o.text.vi));
/** Bảng có đúng một dòng đạt và dòng đó là đáp án. */
const mot = (id, dat) => { const r = D(id).hang.map((h) => h.map((c) => c.vi || c)).filter(dat); assert.equal(r.length, 1, id); assert.ok(right(byId[id]).text.vi.endsWith(r[0][0]), id + ' ' + r[0][0]); };
const buoc = (id, i, re) => { assert.match(D(id).o[i - 1].vi, re, id); say(id, new RegExp('^Bước ' + i + ' ')); };
const gcd = (a, b) => (b ? gcd(b, a % b) : Math.abs(a)), lcm = (a, b) => a * b / gcd(a, b);
const nt = (n) => { if (n < 2) return false; for (let i = 2; i * i <= n; i++) if (n % i === 0) return false; return true; };
const diem = (id) => D(id).diem.map((d) => D(id).tu + d.vach / D(id).chia);
const mu = { '²': 2, '³': 3, '⁴': 4, '⁵': 5 };

test('tập hợp, số tự nhiên: tính lại', () => {
  chi('m6-st-sets-tt3', (t) => { let n = 0; for (let i = 1; i < n0(t); i += 2) n++; return n === 4; });
  mot('m6-st-sets-tt4', (r) => r[1].replace(/\s/g, '') === '{1;2;3;4}');
  const lm = (s) => { const v = { I: 1, V: 5, X: 10 }, a = [...s].map((c) => v[c]); return a.reduce((x, y, i) => x + (y < (a[i + 1] || 0) ? -y : y), 0); };
  chi('m6-st-numbers-tt3', (t) => lm(t.split(' ')[1]) + 7 === lm('XXVI')); assert.equal(lm('XXVIII'), 28); say('m6-st-numbers-tt4', /^An viết đúng/);
  kq({ 'm6-wo-props-tt3': 4500 / (63 + 37), 'm6-wo-divide-tt3': 14 * 8 + 9 }); assert.equal(25 * 19 * 4, 1900); say('m6-wo-props-tt4', /^Hà sai vì đã nhân thừa số 4 hai lần/);
  mot('m6-wo-divide-tt4', (r) => +r[1] % +r[2] === 0 && r[1] / r[2] > 10);
});

test('luỹ thừa và chia hết: tính lại', () => {
  chi('m6-pw-def-tt3', (t) => 2 ** n0(t) === 128); mot('m6-pw-def-tt4', (r) => { const n = (+r[2]) ** (+r[1]); return n > 50 && n < 100; });
  chi('m6-pw-rules-tt3', (t) => n0(t) - 3 === 4); assert.equal(72 - 12 / 2 ** 2 + 5, 74); buoc('m6-pw-rules-tt4', 1, /60 : 2²/);
  assert.deepEqual(D('m6-pw-apply-tt3').cot.filter((c) => c.so * 1e4 === 80000).map((c) => c.nhan.vi), [right(byId['m6-pw-apply-tt3']).text.vi]); assert.ok(3 * 10 ** 5 === 300000); say('m6-pw-apply-tt4', /^Nam sai vì 3 · 10⁵ bằng 300 000/);
  chi('m6-dv-rules-tt3', (t) => (4050 + 100 * n0(t)) % 9 === 0 && n0(t) > 5); mot('m6-dv-rules-tt4', (r) => { const n = n0(r[1]); return n % 15 === 0 && n % 2 === 1; });
  chi('m6-dv-prop-tt3', (t) => (32 + n0(t)) % 6 === 0); assert.equal((18 * 7 + 27 * 5) % 9, 0); say('m6-dv-prop-tt4', /^An đúng vì mỗi tích/);
  chi('m6-dv-apply-tt3', (t) => n0(t) > 40 && n0(t) < 50 && n0(t) % 8 === 3);
  const h = D('m6-dv-apply-tt4'), ok = h.hang.filter((r) => (r.soHinh * h.moiHinh) % 15 === 0); assert.equal(ok.length, 1); assert.equal(right(byId['m6-dv-apply-tt4']).text.vi, ok[0].nhan.vi);
});

test('số nguyên tố, ước và bội chung: thử từng phương án', () => {
  chi('m6-pr-def-tt3', (t) => nt(n0(t)) && nt(39 - n0(t)) && n0(t) > 39 / 2); chi('m6-pr-def-tt4', (t) => n0(t) % 10 === 1 && !nt(n0(t)));
  chi('m6-pr-factor-tt3', (t) => 12 * n0(t) === 156 && nt(n0(t))); buoc('m6-pr-factor-tt4', 2, /18 = 2² · 3$/);
  chi('m6-pr-apply-tt3', (t) => n0(t) === 105 / Math.max(...[2, 3, 5, 7, 11].filter((p) => 105 % p === 0 && p > 4)));
  chi('m6-pr-apply-tt4', (t) => { const [a, b] = nums(t); return /^Lan sai/.test(t) && a * b === 91; }); assert.ok(!nt(91));
  chi('m6-gl-gcd-tt3', (t) => gcd(n0(t), 36) === 12 && n0(t) > 20 && n0(t) < 30);
  const [a, b] = col('m6-gl-gcd-tt4', 1); kq({ 'm6-gl-gcd-tt4': (a + b) / gcd(a, b) });
  chi('m6-gl-lcm-tt3', (t) => lcm(15, n0(t)) === 60 && n0(t) > 15 && n0(t) < 25); buoc('m6-gl-lcm-tt4', 3, /2 · 3$/); assert.equal(lcm(12, 18), 36);
  chi('m6-gl-apply-tt3', (t) => n0(t) % 9 === 2 && n0(t) % 12 === 2 && n0(t) > 60 && n0(t) < 80);
  const [x, y] = bar('m6-gl-apply-tt4'); assert.deepEqual([gcd(x, y), lcm(x, y)], [12, 144]); say('m6-gl-apply-tt4', /^Mai đúng/);
});

test('số nguyên: tính lại từ trục số, bảng và đề', () => {
  const [M, N] = diem('m6-in-order-tt3'); assert.equal(N - M, 2); kq({ 'm6-in-order-tt3': -(M + 1) });
  const [A, B] = diem('m6-in-order-tt4'); assert.deepEqual([A, B], [-7, -3]); say('m6-in-order-tt4', /^Hùng sai vì −7 nằm bên trái −3/);
  kq({ 'm6-in-ops-tt3': diem('m6-in-ops-tt3')[0] - 5, 'm6-in-apply-tt3': -17 + 11 }); assert.equal(12 - (-8) + (-15), 5); say('m6-in-ops-tt4', /^Không sai bước nào/);
  mot('m6-in-apply-tt4', (r) => n0(r[1]) < 0 && n0(r[1]) + n0(r[2]) > 0);
  chi('m6-io-brackets-tt3', (t) => 50 - (18 - n0(t)) === 42); assert.equal(84 - 37 - 63, 84 - (37 + 63)); say('m6-io-brackets-tt4', /84 − \(37 \+ 63\)$/);
  chi('m6-io-multiply-tt3', (t) => 7 * n0(t) === -28); mot('m6-io-multiply-tt4', (r) => nums(r[1]).reduce((x, y) => x * y, 1) > 50);
  const d = diem('m6-io-divisors-tt3').map((m) => 20 % m === 0 && 28 % m !== 0); assert.deepEqual(d, [false, true, false, false]); say('m6-io-divisors-tt3', /^Điểm F$/);
  const u = []; for (let i = -10; i <= 10; i++) if (i && 10 % i === 0) u.push(i); assert.equal(u.length, 8); say('m6-io-divisors-tt4', /−1; −2; −5; −10/);
});

test('hình vẽ đúng số liệu', () => {
  const dem = {};
  QS.filter((q) => q.figure).forEach((q) => {
    const h = q.data, id = q.id; dem[h.loai] = (dem[h.loai] || 0) + 1;
    assert.ok([...q.figure.svg.matchAll(/font-size="(\d+)"/g)].every((m) => +m[1] >= 20), id); assert.doesNotMatch(q.figure.svg, /NaN|undefined/, id);
    if (h.loai === 'truc') { const t = parts(q, 'data-tick="'), p = parts(q, 'data-part="point"'); assert.equal(t.length, (h.den - h.tu) * h.chia + 1, id); h.diem.forEach((d, i) => near(+p[i].cx, +t[d.vach].x1, id)); }
    if (h.loai === 'cot') { const b = parts(q, 'data-part="bar"'); assert.equal(b.length, h.cot.length, id); b.forEach((x, i) => near(x.height / b[0].height, h.cot[i].so / h.cot[0].so, id, 0.01)); }
    if (h.loai === 'tranh') assert.equal(parts(q, 'data-part="icon"').length, sum(h.hang.map((r) => Math.floor(r.soHinh))), id);
  });
  assert.deepEqual(dem, { bang: 7, day: 4, cot: 2, tranh: 1, truc: 4 });
});
