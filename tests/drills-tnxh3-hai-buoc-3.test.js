/* Bộ luyện Tự nhiên và Xã hội 3 hai bước, phần 3 (drills/tnxh3-hai-buoc-3.js): 32 kĩ năng × 2 câu.
 * Kiểm khung, cân bằng đáp án; tính lại từng số (mét, gam, mi-li-lít, giờ, chai, tiền); mỗi bảng chỉ một dòng đạt; đo hình đã vẽ. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
[...pathScripts(), 'drills/tnxh3-hai-buoc-3.js'].forEach(env.run);
const plain = (x) => JSON.parse(JSON.stringify(x));
const SETS = plain(KL.tnxh3HaiBuoc3Drills);
const QS = SETS.flatMap((s) => s.questions);
const byId = Object.fromEntries(QS.map((q) => [q.id, q]));
const right = (q) => q.options.find((o) => o.correct);
const attrs = (tag) => Object.fromEntries([...tag.matchAll(/([\w-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));
const parts = (q, re) => (q.figure.svg.match(new RegExp('<\\w+[^>]*' + re + '[^>]*>', 'g')) || []).map(attrs);
const near = (a, b, msg, e) => assert.ok(Math.abs(a - b) < (e || 0.3), msg + ': ' + a + ' ≠ ' + b);

test('khung: 4 bộ, 32 kĩ năng, mỗi kĩ năng 2 câu, xem lại đúng bài, đủ hai thứ tiếng', () => {
  const skills = plain(KL.today.SKILLS);
  assert.equal(SETS.length, 4); assert.equal(QS.length, 64); assert.equal(new Set(QS.map((q) => q.id)).size, 64);
  assert.equal(new Set(SETS.flatMap((s) => s.levels.map((l) => l.key))).size, 32);
  SETS.forEach((s) => {
    assert.match(s.id, /^tnxh3-hb-[a-z-]+$/); assert.match(s.title.vi, /^TNXH 3 · Hai bước: /); assert.match(s.title.en, /^Science 3 · Two steps: /);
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
  at.forEach((n) => assert.ok(n >= 10 && n <= 23, at.join()));
  ['vi', 'en'].forEach((g) => {
    const len = (q) => [right(q).text[g].length, q.options.filter((o) => !o.correct).map((o) => o.text[g].length)];
    assert.ok(QS.filter((q) => { const [a, b] = len(q); return a > Math.max(...b); }).length <= QS.length / 3, g + ' dài nhất');
    assert.ok(QS.filter((q) => { const [a, b] = len(q); return a < Math.min(...b); }).length <= QS.length / 3, g + ' ngắn nhất');
  });
});

/** Mọi số trong chuỗi; khoảng trắng nhóm nghìn, dấu phẩy (vi) hay chấm (en) thập phân, "−" là số âm. */
const nums = (c) => (String(c.vi || c).match(/−?\d+(?: \d{3})*(?:[.,]\d+)?/g) || []).map((x) => +x.replace(/ /g, '').replace('−', '-').replace(',', '.'));
const D = (id) => byId['s3-' + id].data;
const col = (id, c) => D(id).hang.map((r) => nums(r[c])[0]);
const sum = (a) => a.reduce((x, y) => x + y, 0);
const bar = (id) => D(id).cot.map((c) => c.so);
const say = (id, re) => assert.match(right(byId['s3-' + id]).text.vi, re, id);
const kq = (ans) => Object.entries(ans).forEach(([id, v]) => ['vi', 'en'].forEach((g) => { const x = nums(right(byId['s3-' + id]).text[g])[0]; assert.ok(Math.abs(x - v) < 1e-9, id + ' ' + g + ' ' + x + ' ≠ ' + v); }));

/** Bảng có đúng một dòng đạt; trả về tên dòng đó và kiểm nó nằm trong đáp án đúng. */
const mot = (id, dat) => { const r = D(id).hang.filter((h) => dat(h.map((c) => c.vi || c))); assert.equal(r.length, 1, id); const t = r[0][0].vi || r[0][0]; assert.ok(right(byId['s3-' + id]).text.vi.toLowerCase().includes(t.toLowerCase()), id + ' ' + t); };
const n0 = (c) => nums(c)[0];

const ph = (m) => m.gio * 60 + m.phut;

test('độ cao, gam, nước, năm, ngày, tiền: tính lại', () => {
  const [ngua, , gau] = col('mh-numbers-tt4', 1), giua = byId['s3-mh-numbers-tt4'].options.filter((o) => { const x = nums(o.text.vi)[0]; return x > ngua && x < gau; }); assert.equal(giua.length, 1); assert.ok(giua[0].correct);
  assert.equal(byId['s3-mh-numbers-tt3'].options.filter((o) => Math.round(nums(o.text.vi)[0] / 100) * 100 === 1500).length, 1);
  const cho = bar('pf-grams-tt4'); assert.equal((cho[0] + cho[2]) * 5, 1250); say('pf-grams-tt4', /1 250 g nên thiếu$/);
  kq({ 'mh-numbers-tt3': 1470, 'pn-table-tt3': D('pn-table-tt3').den - 5, 'pf-grams-tt3': (1000 - 350) / 5, 'tw-convert-tt3': (2000 - 800) / 3, 'tw-save-tt3': 63 / 7, 'ec-habit-tt3': 25 - D('ec-habit-tt3').den, 'st-know-tt3': 25 + 2026 - 2019, 'fr-days-tt4': 15 + 3 });
  const ve = bar('mv-ticket-tt3'); kq({ 'mv-ticket-tt3': ve[0] + 2 * ve[1] + ve[2] + 40 }); assert.equal(25000 + 3 * 10000 - 50000, 5000); say('mv-ticket-tt4', /55 000 đồng nên còn thiếu 5 000 đồng$/);
  const dt = bar('lm-tell-tt4'); assert.equal(dt[0] + dt[1], 7); say('lm-tell-tt4', /^Sai, có 7 nơi/);
});

test('biểu đồ tranh và giờ: tính lại', () => {
  const o = (id, k) => sum(D(id).hang.map((r) => r.soHinh * k));
  kq({ 'bd-picto-tt3': 130 - o('bd-picto-tt3', 10), 'bd-recycle-tt4': o('bd-recycle-tt4', 10) / 8, 'fr-kin-tt4': o('fr-kin-tt4', 1) });
  const [m, n] = D('bd-picto-tt4').hang.map((r) => n0(r[1]) * n0(r[2])); assert.deepEqual([m, n], [50, 30]);
  assert.equal(ph(D('ec-plan-tt3').mat[0]) - 20, 8 * 60 + 5); say('ec-plan-tt3', /^8 giờ 05 phút tối$/);
  const [a, b] = D('ec-plan-tt4').mat.map(ph); assert.equal(60 + b - a, 110); say('ec-plan-tt4', /110 phút nên còn thiếu 10 phút$/);
  assert.equal(ph(D('mv-time-tt3').mat[0]) - 45, 9 * 60 + 30); say('mv-time-tt3', /^9 giờ 30 phút sáng$/);
  assert.equal(11 * 60 + 30 - ph(D('mv-time-tt4').mat[0]) - 60, 5); say('mv-time-tt4', /^Có kịp.*11 giờ 25.*dư 5 phút$/);
});

test('mỗi bảng chỉ có một dòng đạt; việc an toàn', () => {
  mot('tw-convert-tt4', (r) => /ml$/.test(r[1]) && n0(r[1]) * 3 === 1500); mot('fs-hazard-tt4', (r) => /^Xa/.test(r[1]) && n0(r[2]) <= 2); mot('fs-escape-tt4', (r) => r[1] === 'Thang bộ' && r[2] === 'Không');
  mot('sc-spread-tt4', (r) => r[1] === 'Mở hé' && n0(r[2]) > 2); mot('ss-safe-tt4', (r) => /^Tự/.test(r[2])); mot('lp-groups-tt4', (r) => /^Cây|^Vườn/.test(r[1]) && /tay$/.test(r[2])); mot('hh-clean-tt3', (r) => /dầu/.test(r[1]));
  mot('ca-join-tt4', (r) => r[1] === 'Vừa sức' && r[2] === 'Bền sách'); mot('ca-safe-tt4', (r) => r[1] === 'Có' && r[2] === 'Có'); mot('st-keep-tt4', (r) => r[1] === 'Cả trường' && r[2] === 'Cả năm');
  mot('lm-care-tt3', (r) => n0(r[1]) === 0 && n0(r[2]) === Math.max(...col('lm-care-tt3', 2))); mot('ec-habit-tt4', (r) => r[1] !== r[2] && n0(r[3]) >= 25); mot('st-know-tt4', (r) => r[2] === 'Học kì II' && /^Hội khoẻ/.test(r[0]));
  assert.deepEqual(D('pf-diet-tt4').hang.filter((r) => r[2].vi === 'Nhạt' && r[1].vi !== 'Cỏ lá').map((r) => r[0].vi), ['Hạt mèo']); say('pf-diet-tt4', /^Hạt cho mèo/);
  const [c1, c2] = D('pn-fair-tt3').hang.map((r) => r.map((c) => c.vi || c)); assert.deepEqual([1, 2, 3].filter((k) => c1[k] !== c2[k]), [2]); say('pn-fair-tt3', /đủ nước/);
  say('pn-table-tt4', /^Sai, Chậu B lá xanh/); say('fs-escape-tt3', /lửa hoặc khói/); say('ss-clean-tt4', /^Quét lớp xong rồi mới đi đổ rác$/); say('hh-mosquito-tt4', /^Bước 3 sai, phải úp ngược/); say('ss-clean-tt3', /^Bước 3 sai/); say('lp-respect-tt4', /^Bước 3 sai/);
  QS.forEach((q) => (JSON.stringify([q.prompt, q.options, q.explain]).match(/\b11[0-9]\b(?! phút| minutes| cm| =)/g) || []).forEach((x) => assert.equal(x, '114', q.id)));
});

test('hình vẽ đúng số liệu: cột, thước, đồng hồ, biểu đồ tranh', () => {
  let n = 0;
  QS.filter((q) => q.figure).forEach((q) => {
    const h = q.data, id = q.id; n++;
    assert.ok([...q.figure.svg.matchAll(/font-size="(\d+)"/g)].every((m) => +m[1] >= 20), id);
    if (h.loai === 'cot') parts(q, 'data-part="bar"').forEach((b, i) => near(+b.height, h.cot[i].so / h.vach * 26, id));
    if (h.loai === 'dong-ho') parts(q, 'data-hand="minute"').forEach((l, i) => near((Math.atan2(l.x2 - l.x1, l.y1 - l.y2) * 30 / Math.PI + 60) % 60, h.mat[i].phut, id));
    if (h.loai === 'thuoc') { const o = parts(q, 'data-part="object"')[0], t = parts(q, 'data-cm="'); near(+o.width / (t[1].x1 - t[0].x1), h.den - h.tu, id); }
    if (h.loai === 'tranh') assert.equal(parts(q, 'data-part="icon"').length + parts(q, 'data-part="half"').length / 2, sum(h.hang.map((r) => r.soHinh)), id);
  });
  assert.equal(n, 35);
});
