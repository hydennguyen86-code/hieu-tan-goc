/* Bộ luyện Vật lý 7 tìm chỗ nhầm và đổi một dữ kiện, phần 3 (drills/vatly7-tim-loi-3.js): 6 kĩ năng × 4 câu.
 * Kiểm khung, cân bằng đáp án; TÍNH LẠI từ số trong hình và đề rồi so với đáp án; đếm hình đã vẽ. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
[...pathScripts(), 'drills/vatly7-tim-loi-3.js'].forEach(env.run);
const plain = (x) => JSON.parse(JSON.stringify(x));
const SETS = plain(KL.vatly7TimLoi3Drills), QS = SETS.flatMap((s) => s.questions), byId = Object.fromEntries(QS.map((q) => [q.id, q]));
const right = (q) => q.options.find((o) => o.correct), cau = (id) => byId['p7-' + id], D = (id) => cau(id).data, cell = (c) => (c && c.vi) || c;
const nums = (s) => (String(s).match(/\d+(?: \d{3})*(?:,\d+)?/g) || []).map((x) => +x.replace(/ /g, '').replace(',', '.'));
const say = (id, re) => assert.match(right(cau(id)).text.vi, re, id);
const den = (id, ...a) => assert.deepEqual(nums(right(cau(id)).text.vi), a, id);

test('khung: 3 bộ, 6 kĩ năng, mỗi kĩ năng 4 câu, xem lại đúng bài, đủ hai thứ tiếng', () => {
  const skills = plain(KL.today.SKILLS);
  assert.equal(SETS.length, 3); assert.equal(QS.length, 24); assert.equal(new Set(QS.map((q) => q.id)).size, 24);
  SETS.forEach((s) => {
    assert.match(s.id, /^vatly7-tl-[a-z-]+$/); assert.match(s.title.vi, /^Vật lý 7 · Tìm chỗ nhầm, thử đổi: /); assert.match(s.title.en, /^Physics 7 · Spot the slip, try a change: /);
    s.levels.forEach((l) => {
      const qs = s.questions.filter((q) => q.level === l.key), sk = skills.find((x) => x.id === l.key);
      assert.equal(l.count, 4); assert.deepEqual(qs.map((q) => q.id), [9, 10, 11, 12].map((n) => l.key + '-tt' + n));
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
  const at = [0, 0, 0, 0]; QS.forEach((q) => { at[q.options.findIndex((o) => o.correct)]++; }); assert.deepEqual(at, [6, 6, 6, 6]);
  ['vi', 'en'].forEach((g) => {
    const len = (q) => [right(q).text[g].length, q.options.filter((o) => !o.correct).map((o) => o.text[g].length)];
    assert.ok(QS.filter((q) => { const [a, b] = len(q); return a > Math.max(...b); }).length <= 8, g + ' dài nhất');
    assert.ok(QS.filter((q) => { const [a, b] = len(q); return a < Math.min(...b); }).length <= 8, g + ' ngắn nhất');
  });
});

test('bài làm của bạn: 1/4 là đúng hết, chỗ sai chia đều ba bước, gợi ý không chỉ thẳng', () => {
  const T = QS.filter((q) => /-tt(9|11)$/.test(q.id)), at = [0, 0, 0, 0]; assert.equal(T.length, 12);
  T.forEach((q) => {
    assert.equal(q.kind, 'find-error'); assert.equal(q.data.loai, 'day', q.id); assert.equal(q.data.o.length, 3, q.id); assert.doesNotMatch(q.prompt.vi, /nhầm/, q.id); assert.doesNotMatch(q.prompt.en, /mistake/, q.id);
    q.options.forEach((o) => {
      assert.match(o.text.vi, /^(Đúng hết, không bước nào sai$|Sai bước [123], vì )/, q.id); assert.match(o.text.en, /^(All correct, no step is wrong$|Wrong at step [123], because )/, q.id);
      assert.equal((o.text.vi.match(/^Sai bước (\d)/) || [])[1], (o.text.en.match(/^Wrong at step (\d)/) || [])[1], q.id);
      if (!o.correct && /^Đúng hết/.test(o.text.vi)) { assert.doesNotMatch(o.feedback.vi, /bước (\d|cuối|đầu)/, q.id); assert.doesNotMatch(o.feedback.en, /step \d|last step/, q.id); }
    });
    assert.equal(new Set(q.options.map((o) => (o.text.vi.match(/^Sai bước (\d)/) || [0, 0])[1])).size, 4, q.id);
    at[+(right(q).text.vi.match(/^Sai bước (\d)/) || [0, 0])[1]]++;
  });
  assert.deepEqual(at, [3, 3, 3, 3]);
  QS.filter((q) => /-tt1[02]$/.test(q.id)).forEach((q) => assert.equal(q.kind, 'what-if'));
});

test('ba bước: tính lại từng bước, bước lệch là bước đáp án nêu', () => {
  const o = (id) => D(id).o.map(cell), sai = (id, k) => { const n = k.map((x, i) => (x ? 0 : i + 1)).filter(Boolean); assert.ok(n.length < 2, id); say(id, n.length ? new RegExp('^Sai bước ' + n[0] + ',') : /^Đúng hết/); };
  const g = nums(o('method-data-tt11')[0]), tong = nums(o('method-data-tt11')[1])[0], [a, b, c] = nums(o('method-data-tt11')[2]); assert.equal(g.length, 3);
  sai('method-data-tt11', [true, Math.abs(g[0] + g[1] + g[2] - tong) < 1e-9, a === tong && b === g.length && Math.abs(a / b - c) < 1e-9]);
  assert.ok(c > Math.max(...g));
  const thang = nums(o('method-data-tt9')[0])[0], uoc = nums(cau('method-data-tt9').prompt.vi)[0]; assert.equal(uoc, 14); sai('method-data-tt9', [thang > uoc, true, true]);
  const bong = nums(cau('er-angle-tt11').prompt.vi)[0], tam = nums(o('er-angle-tt11')[2]).at(-1); assert.equal(tam, 90 - bong); sai('er-angle-tt11', [true, true, tam === bong]);
  const [km, doo] = nums(cau('er-compute-tt9').prompt.vi), s1 = nums(o('er-compute-tt9')[0]), s2 = nums(o('er-compute-tt9')[1]), s3 = nums(o('er-compute-tt9')[2])[0];
  sai('er-compute-tt9', [s1[0] / s1[1] === s1[2] && s1[1] === doo, s2[0] === km && s2[1] === 360 / doo, s3 === km * 360 / doo]);
  const [d, al] = nums(o('er-compute-tt11')[0]), nhan = nums(o('er-compute-tt11')[1]); sai('er-compute-tt11', [true, nhan[1] === 360 / al, nums(o('er-compute-tt11')[2])[0] === nhan[0] * nhan[1]]); assert.equal(nhan[0], d); assert.match(cau('er-compute-tt11').explain.vi, /39 600/); assert.equal(d * 360 / al, 39600);
  const [w, gan, xa] = nums(cau('tb-cone-tt9').prompt.vi), r = nums(o('tb-cone-tt9')[1]), be = nums(o('tb-cone-tt9')[2]); sai('tb-cone-tt9', [true, r[0] === xa && r[1] === gan && r[2] === xa / gan, be[2] === w * xa / gan]); assert.ok(right(cau('tb-cone-tt9')).text.vi.includes(w + ' · 6 = ' + w * 6 + ' cm'));
  assert.match(o('method-plan-tt9')[1], /nắng.*phòng mát/); sai('method-plan-tt9', [true, false, true]); assert.match(o('method-plan-tt11')[1], /^Cùng cách đèn/); sai('method-plan-tt11', [true, true, true]);
  assert.match(o('er-angle-tt9')[0], /nghiêng/); sai('er-angle-tt9', [false, true, true]); assert.match(o('tb-cone-tt11')[0], /cùng phía với mắt/); sai('tb-cone-tt11', [false, true, true]);
  assert.match(o('tb-safe-tt9')[1], /sát cửa phải/); sai('tb-safe-tt9', [true, false, true]); assert.match(o('tb-safe-tt11')[1], /xa góc cua/); sai('tb-safe-tt11', [true, true, true]);
});

test('đổi một điều: tính lại từ số trong hình và đề', () => {
  const c = D('method-data-tt10').cot.map((x) => x.so), tb = (a) => a.reduce((x, y) => x + y, 0) / a.length; den('method-data-tt10', tb(c), tb([...c, 14]));
  const th = D('method-data-tt12'); den('method-data-tt12', th.den - th.tu, th.den - th.tu);
  const x = D('er-angle-tt10').hang.map((h) => nums(cell(h[1]))[0]); den('er-angle-tt10', x[0] - x[1], x[0] + x[1]);
  den('er-angle-tt12', 2 * nums(cau('er-angle-tt12').prompt.vi)[0]);
  const [d0, al] = D('er-compute-tt10').hang.map((h) => nums(cell(h[1]))[0]), d1 = nums(cau('er-compute-tt10').prompt.vi)[0]; assert.equal(d1, 2200); den('er-compute-tt10', (d1 - d0) * 360 / al);
  const [km, a1, km2, a2] = nums(cau('er-compute-tt12').prompt.vi); assert.equal(km, km2); den('er-compute-tt12', km * 360 / a2); assert.equal(a2, 2 * a1);
  const g = D('tb-cone-tt12').hang.map((h) => h.slice(1).map((v) => nums(cell(v))[0])); assert.equal(g[0][1] - g[0][0], g[1][1] - g[1][0]); den('tb-cone-tt12', g[1][1] - g[1][0], g[1][0]);
  const p = D('tb-safe-tt10').diem, cao = p.map((v) => nums(cell(v.nhan))[0]), b = p[1].so - p[0].so; assert.equal(p[2].so - p[1].so, b); [0, 1].forEach((i) => assert.ok(Math.abs(cao[i] - cao[i + 1] - 0.3) < 1e-9)); den('tb-safe-tt10', p[2].so + b, 1, b);
  /* Mắt lại gần gương: góc mở tính từ E' tới hai mép gương lớn dần. */
  const mo = (kc) => 2 * Math.atan(10 / kc); assert.ok(mo(20) > mo(40)); say('tb-cone-tt10', /lại gần gương, góc mở rộng ra/);
});

const gon = (x) => x.replace(/&#39;|&apos;/g, "'").replace(/\s+/g, '');
test('hình đã vẽ: đủ chữ trong bảng và sơ đồ, đủ nhãn trong biểu đồ', () => {
  const F = QS.filter((q) => q.figure); assert.equal(F.length, 19);
  F.forEach((q) => {
    const d = q.data, chu = (g) => gon([...q.figure.svg.matchAll(/<text( class="[^"]*")?[^>]*>([^<]*)/g)].filter((m) => !m[1] || m[1].includes('"' + g)).map((m) => m[2]).join('')), co = (c) => ['vi', 'en'].forEach((g) => assert.ok(chu(g).includes(gon(String((c && c[g]) || c))), q.id + ' ' + JSON.stringify(c)));
    if (d.loai === 'bang') [...d.cot, ...d.hang.flat()].forEach(co);
    if (d.loai === 'day') d.o.forEach(co);
    if (d.cot && d.loai === 'cot') d.cot.forEach((c) => co(c.nhan));
    if (d.diem) d.diem.forEach((c) => co(c.nhan));
  });
});
