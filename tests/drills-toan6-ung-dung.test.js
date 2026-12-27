/* Bộ luyện Toán 6 trong đời thực (drills/toan6-ung-dung-1.js, -2.js): 45 kĩ năng × 2 câu.
 * Kiểm khung, phủ kĩ năng, cân bằng đáp án; TÍNH LẠI đáp án từ dữ liệu của hình; đo hình đã vẽ so với dữ liệu. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
[...pathScripts(), ...[1, 2].map((i) => 'drills/toan6-ung-dung-' + i + '.js')].forEach(env.run);
const plain = (x) => JSON.parse(JSON.stringify(x));
const SETS = plain([1, 2].flatMap((i) => KL['toan6UngDung' + i + 'Drills']));
const QS = SETS.flatMap((s) => s.questions);
const byId = Object.fromEntries(QS.map((q) => [q.id, q]));
const right = (q) => q.options.find((o) => o.correct);
const attrs = (tag) => Object.fromEntries([...tag.matchAll(/([\w-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));
const parts = (q, re) => (q.figure.svg.match(new RegExp('<\\w+[^>]*' + re + '[^>]*>', 'g')) || []).map(attrs);
const near = (a, b, msg, e) => assert.ok(Math.abs(a - b) < (e || 0.3), msg + ': ' + a + ' ≠ ' + b);

test('khung: 6 bộ, 45 kĩ năng, mỗi kĩ năng 2 câu, xem lại đúng bài, đủ hai thứ tiếng', () => {
  const skills = plain(KL.today.SKILLS).filter((s) => s.course === 'toan6');
  assert.equal(SETS.length, 6); assert.equal(QS.length, 90); assert.equal(new Set(QS.map((q) => q.id)).size, 90);
  assert.equal(new Set(SETS.flatMap((s) => s.levels.map((l) => l.key))).size, 45);
  SETS.forEach((s) => {
    assert.match(s.id, /^toan6-ud-[a-z-]+$/); assert.match(s.title.vi, /^Toán 6 · /); assert.match(s.title.en, /^Maths 6 · /);
    s.levels.forEach((l) => {
      const qs = s.questions.filter((q) => q.level === l.key), sk = skills.find((x) => x.id === l.key);
      assert.deepEqual(qs.map((q) => q.id), [l.key + '-tt1', l.key + '-tt2']);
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
  at.forEach((n) => assert.ok(n >= 18 && n <= 27, at.join()));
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
const diem = (id, i) => D(id).tu + D(id).diem[i].vach / D(id).chia;
const say = (id, re) => assert.match(right(byId[id]).text.vi, re, id);
const min = (a) => a.indexOf(Math.min(...a)), max = (a) => a.indexOf(Math.max(...a));
const gcd = (a, b) => (b ? gcd(b, a % b) : a), lcm = (a, b) => a * b / gcd(a, b);
const kin = (id) => D(id).dong.join('').match(/#/g).length;
const prime = (n) => n > 1 && Array.from({ length: n - 2 }, (_, i) => i + 2).every((d) => n % d);
const kim = (m) => { const g = Math.abs(m.gio % 12 * 30 + m.phut / 2 - m.phut * 6); return Math.min(g, 360 - g); };

test('số nguyên: tính lại đáp án từ số liệu của hình và của đề', () => {
  const luoi = D('m6-gl-gcd-tt2').dong, c = gcd(luoi.length, luoi[0].length), tr = D('m6-in-apply-tt1').hang.map((r) => nums(r[1])[0] + nums(r[2])[0]);
  const ans = {
    'm6-pw-def-tt2': 9 ** 2, 'm6-pw-rules-tt2': 50 - 3 * 2 ** 3, 'm6-pr-factor-tt2': 2 ** 3 * 3 * 7, 'm6-pr-apply-tt2': [2, 3, 5, 7, 11, 13].filter((p) => 66 % p === 0).length,
    'm6-gl-gcd-tt2': luoi.length * luoi[0].length / c / c, 'm6-gl-lcm-tt1': lcm(...col('m6-gl-lcm-tt1', 1)), 'm6-gl-lcm-tt2': Math.floor(120 / lcm(8, 14)), 'm6-gl-apply-tt1': bar('m6-gl-apply-tt1').reduce(gcd),
    'm6-in-ops-tt1': diem('m6-in-ops-tt1', 0) + 7 - 3, 'm6-in-apply-tt1': sum(tr), 'm6-in-apply-tt2': -35 + 14, 'm6-st-numbers-tt2': 14 - 9, 'm6-wo-props-tt2': 8 * 23 * 125, 'm6-wo-divide-tt2': Math.floor(115 / 8),
    'm6-io-brackets-tt2': (164 - 47) - (64 - 47), 'm6-io-multiply-tt1': 6 * col('m6-io-multiply-tt1', 1)[0] + 8 * col('m6-io-multiply-tt1', 1)[1], 'm6-dv-rules-tt2': [...Array(10).keys()].find((d) => (760 + d) % 45 === 0)
  };
  Object.entries(ans).forEach(([id, v]) => ['vi', 'en'].forEach((g) => assert.ok(Math.abs(nums(right(byId[id]).text[g])[0] - v) < 1e-9, id + ' ' + g + ' ' + v)));
  assert.deepEqual(bar('m6-pw-def-tt1'), [2, 4, 8, 16]); say('m6-pw-def-tt1', /^2⁵$/); say('m6-pw-apply-tt2', /^10⁴ túi$/); assert.ok(18 % 4 && [3, 6, 9].every((n) => 18 % n === 0)); say('m6-io-divisors-tt2', /^4 vòng$/);
});

test('số nguyên: chọn dòng, thứ tự khớp số liệu của hình', () => {
  const one = (id, a, re) => { assert.equal(a.filter(Boolean).length, 1, id); say(id, re(a.indexOf(true))); };
  one('m6-dv-prop-tt1', D('m6-dv-prop-tt1').hang.map((r) => [1, 2].every((i) => nums(r[i])[0] % 6 === 0)), (i) => new RegExp('^Trường ' + (i + 1) + '$'));
  one('m6-dv-apply-tt1', bar('m6-dv-apply-tt1').map((n) => n % 15 === 0), (i) => new RegExp('^' + D('m6-dv-apply-tt1').cot[i].nhan.vi + '$'));
  one('m6-dv-apply-tt2', D('m6-dv-apply-tt2').hang.map((r) => r.soHinh * 10 % 4 === 0), (i) => new RegExp('^' + D('m6-dv-apply-tt2').hang[i].nhan.vi + '$'));
  one('m6-pr-def-tt1', col('m6-pr-def-tt1', 1).map(prime), (i) => new RegExp('^Phòng ' + 'ABCD'[i] + '$'));
  one('m6-wo-divide-tt1', col('m6-wo-divide-tt1', 1).map((n) => Math.ceil(n / 29) >= 4), (i) => new RegExp('^Khối ' + (i + 6) + '$'));
  one('m6-io-divisors-tt1', [0, 1, 2, 3].map((i) => diem('m6-io-divisors-tt1', i) % 3 !== 0), (i) => new RegExp('^Điểm ' + 'ABCD'[i] + '$'));
  assert.equal(kin('m6-pr-apply-tt1'), 19); assert.ok(prime(19)); say('m6-pr-apply-tt1', /19 là số nguyên tố/);
  assert.deepEqual([0, 1, 2, 3].map((i) => diem('m6-in-order-tt1', i)), [-5, -2, 1, 4]); say('m6-in-order-tt1', /^M, N, P, Q$/);
  const R = { I: 1, V: 5, X: 10 }, la = (x) => [...x].reduce((t, c, i) => t + (R[c] < (R[x[i + 1]] || 0) ? -R[c] : R[c]), 0);
  assert.equal(max(D('m6-st-numbers-tt1').hang.map((r) => la(r[1]))), 2); say('m6-st-numbers-tt1', /^Minh$/);
});

test('phân số, hình, dữ liệu: tính lại đáp án từ số liệu của hình và của đề', () => {
  const h = D('m6-da-charts-tt1').hang.map((r) => r.soHinh * 8), m = D('m6-an-measure-tt1').mat.map(kim), b = bar('m6-da-charts-tt2'), n = col('m6-ch-experimental-tt1', 1), t = D('m6-li-segments-tt1');
  const G = D('m6-sh-measure-tt1').dong, o = (r, c) => !!(G[r] && G[r][c] === '#');
  const vien = sum(G.flatMap((d, r) => [...d].map((_, c) => (o(r, c) ? [[r - 1, c], [r + 1, c], [r, c - 1], [r, c + 1]].filter(([x, y]) => !o(x, y)).length : 0))));
  const ans = {
    'm6-sy-apply-tt1': 12, 'm6-pc-def-tt1': kin('m6-pc-def-tt1') / 20 * 100, 'm6-pc-calc-tt1': 450 * 0.24, 'm6-pc-calc-tt2': 54 / 0.45, 'm6-pc-apply-tt2': 8000000 * 1.05, 'm6-sh-measure-tt1': vien,
    'm6-fo-calc-tt2': 3.5 / 0.25, 'm6-fo-problems-tt1': sum(bar('m6-fo-problems-tt1')) * 2 / 5, 'm6-fo-problems-tt2': 240 / (3 / 8), 'm6-de-calc-tt1': diem('m6-de-calc-tt1', 1) - diem('m6-de-calc-tt1', 0),
    'm6-li-segments-tt1': (t.tu + t.den) / 2, 'm6-li-segments-tt2': (diem('m6-li-segments-tt2', 0) + diem('m6-li-segments-tt2', 1)) / 2, 'm6-an-kinds-tt1': kim(D('m6-an-kinds-tt1').mat[0]), 'm6-an-measure-tt1': m[1] - m[0],
    'm6-da-charts-tt1': Math.max(...h) - Math.min(...h), 'm6-da-charts-tt2': b[2] + b[3] - b[0] - b[1], 'm6-ch-outcomes-tt1': col('m6-ch-outcomes-tt1', 1).filter((x) => x % 3 === 0).length, 'm6-ch-experimental-tt1': n[1] / sum(n)
  };
  Object.entries(ans).forEach(([id, v]) => ['vi', 'en'].forEach((g) => assert.ok(Math.abs(nums(right(byId[id]).text[g])[0] - v) < 1e-9, id + ' ' + g + ' ' + v)));
  const ps = { 'm6-fr-cmp-tt1': kin('m6-fr-cmp-tt1') / 12, 'm6-fr-mixed-tt1': diem('m6-fr-mixed-tt1', 0), 'm6-fr-apply-tt1': 36 / 60, 'm6-fr-apply-tt2': 15 / 6 };
  Object.entries(ps).forEach(([id, v]) => { const x = right(byId[id]).text.vi.match(/^(?:(\d+) )?(\d+)\/(\d+)/).slice(1).map((y) => +(y || 0)); assert.equal(gcd(x[1], x[2]), 1, id); near(x[0] + x[1] / x[2], v, id, 1e-9); });
});

test('phân số, hình, dữ liệu: chọn dòng, đối xứng khớp hình', () => {
  assert.equal(min(D('m6-fr-cmp-tt2').hang.map((r) => { const [a, c] = r[1].split('/'); return a / c; })), 3); say('m6-fr-cmp-tt2', /^Dũng$/);
  assert.equal(min(D('m6-pc-apply-tt1').hang.map((r) => nums(r[1])[0] * (1 - nums(r[2])[0] / 100))), 1); say('m6-pc-apply-tt1', /^Quầy B$/);
  assert.deepEqual(col('m6-de-round-tt1', 1).map((x) => Math.round(Math.round(x * 100) / 10) === 135), [true, false, true, false]); say('m6-de-round-tt1', /^An và Chi$/); assert.ok(9 * 46.2 > 400);
  assert.equal(sum(col('m6-da-collect-tt1', 1)), 36); assert.equal(col('m6-da-collect-tt1', 1)[2], -2); say('m6-da-collect-tt1', /−2$/);
  const doi = (id) => { const g = D(id).dong.map((d) => [...d]), n = g.length, k = [...Array(n).keys()], eq = (f) => k.every((r) => k.every((c) => { const [x, y] = f(r, c); return g[r][c] === g[x][y]; }));
    assert.equal(g[0].length, n); return { truc: [eq((r, c) => [r, n - 1 - c]), eq((r, c) => [n - 1 - r, c]), eq((r, c) => [c, r]), eq((r, c) => [n - 1 - c, n - 1 - r])].filter(Boolean).length, tam: eq((r, c) => [n - 1 - r, n - 1 - c]) }; };
  assert.equal(doi('m6-sy-axis-tt1').truc, 4); say('m6-sy-axis-tt1', /^4 trục$/); assert.deepEqual(doi('m6-sy-center-tt1'), { truc: 0, tam: true }); say('m6-sy-center-tt1', /^Chỉ có tâm/);
  const p = [0, 1, 2].map((i) => diem('m6-li-objects-tt1', i)); assert.ok(p[0] < p[1] && p[1] < p[2]); say('m6-li-objects-tt1', /NM và NP/);
});

test('hình vẽ đúng số liệu', () => {
  const dem = {};
  QS.filter((q) => q.figure).forEach((q) => {
    const h = q.data, id = q.id; dem[h.loai] = (dem[h.loai] || 0) + 1;
    assert.ok([...q.figure.svg.matchAll(/font-size="(\d+)"/g)].every((m) => +m[1] >= 20), id); assert.doesNotMatch(q.figure.svg, /NaN|undefined/, id);
    if (h.loai === 'dong-ho') parts(q, 'data-hand="minute"').forEach((l, i) => near((Math.atan2(l.x2 - l.x1, l.y1 - l.y2) * 30 / Math.PI + 60) % 60, h.mat[i].phut, id));
    if (h.loai === 'cot') { const b = parts(q, 'data-part="bar"'); assert.equal(b.length, h.cot.length, id); b.forEach((x, i) => near(+x.height, h.cot[i].so / h.vach * 26, id)); }
    if (h.loai === 'thuoc') { const v = parts(q, 'data-part="object"')[0], t = parts(q, 'data-cm="'); near(+v.width / (t[1].x1 - t[0].x1), h.den - h.tu, id); }
  });
  assert.deepEqual(dem, { bang: 16, day: 17, cot: 5, tranh: 2, luoi: 7, truc: 7, thuoc: 1, 'dong-ho': 2 });
});
