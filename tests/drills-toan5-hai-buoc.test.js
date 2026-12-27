/* Bộ luyện Toán 5 hai bước (drills/toan5-hai-buoc-1.js): 16 kĩ năng × 2 câu, -tt3 nghĩ ngược, -tt4 chọn phương án, xét lời nói hoặc tìm chỗ sai.
 * Kiểm khung, cân bằng đáp án; TÍNH LẠI đáp án; câu chọn phương án thử từng hàng của bảng; đo hình đã vẽ so với dữ liệu. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
[...pathScripts(), 'drills/toan5-hai-buoc-1.js'].forEach(env.run);
const plain = (x) => JSON.parse(JSON.stringify(x));
const SETS = plain(KL.toan5HaiBuoc1Drills);
const QS = SETS.flatMap((s) => s.questions);
const byId = Object.fromEntries(QS.map((q) => [q.id, q]));
const right = (q) => q.options.find((o) => o.correct);
const attrs = (tag) => Object.fromEntries([...tag.matchAll(/([\w-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));
const parts = (q, re) => (q.figure.svg.match(new RegExp('<\\w+[^>]*' + re + '[^>]*>', 'g')) || []).map(attrs);
const near = (a, b, msg, e) => assert.ok(Math.abs(a - b) < (e || 0.3), msg + ': ' + a + ' ≠ ' + b);

test('khung: 3 bộ, 16 kĩ năng, mỗi kĩ năng 2 câu, xem lại đúng bài, đủ hai thứ tiếng', () => {
  const skills = plain(KL.today.SKILLS);
  assert.equal(SETS.length, 3); assert.equal(QS.length, 32); assert.equal(new Set(QS.map((q) => q.id)).size, 32);
  assert.equal(new Set(SETS.flatMap((s) => s.levels.map((l) => l.key))).size, 16);
  SETS.forEach((s) => {
    assert.match(s.id, /^toan5-hb-[a-z-]+$/); assert.match(s.title.vi, /^Toán 5 · /); assert.match(s.title.en, /^Maths 5 · /);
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
  at.forEach((n) => assert.ok(n >= 5 && n <= 12, at.join()));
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
const o = (id) => D(id).dong.join(''), to = (id) => o(id).split('#').length - 1;
const buoc = (id, i, re) => { assert.match(D(id).o[i - 1].vi, re, id); say(id, new RegExp('bước ' + i + '$')); };

const giay = (c) => { const s = String(c.vi || c), g = (u) => +((s.match(new RegExp('(\\d+) ' + u)) || [0, 0])[1]); return g('giờ') * 3600 + g('phút') * 60 + g('giây'); };
const mat = (id) => { const m = D(id).mat[0]; return m.gio * 3600 + m.phut * 60; };
const gan = (a, b, id) => assert.ok(Math.abs(a - b) < 1e-9, id + ' ' + a + ' ≠ ' + b);

test('số thập phân và đơn vị diện tích: tính lại từ đề, tia số, lưới, bảng', () => {
  const v = (id) => D(id).diem.map((d) => D(id).tu + d.vach / D(id).chia);
  const [a, b] = v('m5-dc-place-tt3'), [p, q] = v('m5-dc-cmp-tt3'); kq({ 'm5-dc-place-tt3': Math.round((b - a) * 10) / 10 });
  chi('m5-dc-cmp-tt3', (t) => { const [x, y] = t.split(' ')[0].split('/').map(Number); return x / y > p && x / y < q; });
  say('m5-dc-place-tt4', /4,05 kg$/); gan(4 + 50 / 1000, 4.05, 'gạo'); chi('m5-dc-cmp-tt4', (t) => n0(t) > 2.8 && n0(t) < 2.85 && /0$/.test(t));
  say('m5-dc-apply-tt3', /^1 m 34 cm$/); gan(1.42 - 0.08, 1.34, 'Hà'); mot('m5-dc-apply-tt4', (r) => n0(r[1]) < 9.5 && n0(r[2]) < 2.4);
  kq({ 'm5-au-units-tt3': 3000 / to('m5-au-units-tt3'), 'm5-au-calc-tt3': 18000 / 150, 'm5-au-apply-tt3': 24 / to('m5-au-apply-tt3') * o('m5-au-apply-tt3').length / 10 });
  buoc('m5-au-units-tt4', 1, /2 km² = 20 ha/); assert.equal(sum(bar('m5-au-calc-tt4')), 100); say('m5-au-calc-tt4', /^Mai đúng/);
  chi('m5-au-apply-tt4', (t) => { const [x, y] = nums(t); return x * y > 10000 && (x + y) * 2 <= 500; });
});

test('tỉ lệ bản đồ, hiệu và tỉ số, máy tính', () => {
  const s = D('m5-sc-real-tt3'); assert.equal(nums(right(byId['m5-sc-real-tt3']).text.vi)[1], 25000 / (s.den - s.tu)); assert.equal(60000 / 20000 * 2, 60000 / 10000); say('m5-sc-real-tt4', /ngắn một nửa$/);
  kq({ 'm5-sc-draw-tt3': (12 - 7) * 200 / 100 }); mot('m5-sc-draw-tt4', (r) => { const x = 80000 / nums(r[1])[1]; return x >= 5 && x <= 10; });
  kq({ 'm5-dr-solve-tt3': (21 + 15) / (5 - 2) * 2, 'm5-dr-solve-tt4': 24 / (5 - 3) * 3 - 6, 'm5-dr-apply-tt3': 28 / (5 - 1) + 3 }); say('m5-dr-solve-tt4', /^Nga nói đúng/);
  mot('m5-dr-apply-tt4', (r) => 110000 / 2 - n0(r[1]) >= 10000);
  ['vi', 'en'].forEach((g) => assert.match(right(byId['m5-ca-keys-tt3']).text[g], g === 'vi' ? /^14 phẩy 5$/ : /^14\.5$/)); assert.equal((14 * 6 + 3) / 6, 14.5); buoc('m5-ca-keys-tt4', 3, /AC/);
  assert.equal(24 * 45000, 1080000); say('m5-ca-check-tt3', /thiếu một chữ số 0/); assert.equal(398 * 21, 8358); say('m5-ca-check-tt4', /^Sai, vì chữ số cuối của tích phải là 8$/);
});

test('thời gian và vận tốc', () => {
  assert.equal(mat('m5-tc-mul-tt3') - 3 * 55 * 60, giay(right(byId['m5-tc-mul-tt3']).text)); chi('m5-tc-mul-tt4', (t) => giay(t) * 6 > 24 * 3600 && giay(t) * 6 <= 26 * 3600); chi('m5-tc-div-tt3', (t) => giay(t) === 4 * (2 * 60 + 35));
  say('m5-tc-div-tt4', /^Không sai bước nào$/); assert.deepEqual([Math.floor(8 / 5), 8 % 5, 3 * 60 + 20, 200 / 5], [1, 3, 200, 40]);
  assert.equal(mat('m5-sp-calc-tt3') - 21 / 14 * 3600, giay(right(byId['m5-sp-calc-tt3']).text)); mot('m5-sp-calc-tt4', (r) => n0(r[1]) / n0(r[2]) > 12 && n0(r[2]) < 2);
  kq({ 'm5-sp-motion-tt3': 65 / 2.5 - 12 }); say('m5-sp-motion-tt4', /^Nam sai vì xe sau chậm hơn/);
});

test('hình vẽ đúng số liệu', () => {
  const dem = {};
  QS.filter((q) => q.figure).forEach((q) => {
    const h = q.data, id = q.id; dem[h.loai] = (dem[h.loai] || 0) + 1;
    assert.ok([...q.figure.svg.matchAll(/font-size="(\d+)"/g)].every((m) => +m[1] >= 20), id); assert.doesNotMatch(q.figure.svg, /NaN|undefined/, id);
    if (h.loai === 'truc') { const t = parts(q, 'data-tick="'), p = parts(q, 'data-part="point"'); assert.equal(t.length, (h.den - h.tu) * h.chia + 1, id); h.diem.forEach((d, i) => near(+p[i].cx, +t[d.vach].x1, id)); }
    if (h.loai === 'cot') { const b = parts(q, 'data-part="bar"'); assert.equal(b.length, h.cot.length, id); b.forEach((x, i) => near(x.height / b[0].height, h.cot[i].so / h.cot[0].so, id, 0.01)); }
    if (h.loai === 'luoi') assert.equal(parts(q, 'data-cell="#"').length, to(id), id);
    if (h.loai === 'dong-ho') parts(q, 'data-hand="hour"').forEach((l, i) => near((Math.atan2(l.x2 - l.x1, l.y1 - l.y2) * 6 / Math.PI + 12) % 12, h.mat[i].gio + h.mat[i].phut / 60, id, 0.05));
  });
  assert.deepEqual(dem, { truc: 2, bang: 4, luoi: 2, day: 3, cot: 1, thuoc: 1, 'dong-ho': 2 });
});
