/* Bộ luyện Sinh học 7 và TNXH 3 xét kết luận, chọn cách thử (drills/sinhhoc7-uoc-luong-2.js, tnxh3-uoc-luong-4.js): 42 kĩ năng × 2 câu.
 * Kiểm khung, cân bằng đáp án; TÍNH LẠI đáp án từ số trong hình và bảng; tính từng biểu thức ở phương án; đo hình đã vẽ. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
[...pathScripts(), 'drills/sinhhoc7-uoc-luong-2.js', 'drills/tnxh3-uoc-luong-4.js'].forEach(env.run);
const plain = (x) => JSON.parse(JSON.stringify(x));
const SETS = plain([...KL.sinhhoc7UocLuong2Drills, ...KL.tnxh3UocLuong4Drills]);
const QS = SETS.flatMap((s) => s.questions);
const byId = Object.fromEntries(QS.map((q) => [q.id, q]));
const right = (q) => q.options.find((o) => o.correct);
const attrs = (tag) => Object.fromEntries([...tag.matchAll(/([\w-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));
const parts = (q, re) => (q.figure.svg.match(new RegExp('<\\w+[^>]*' + re + '[^>]*>', 'g')) || []).map(attrs);
const near = (a, b, msg, e) => assert.ok(Math.abs(a - b) < (e || 0.3), msg + ': ' + a + ' ≠ ' + b);

test('khung: 9 bộ, 42 kĩ năng, mỗi kĩ năng 2 câu, xem lại đúng bài, đủ hai thứ tiếng', () => {
  const skills = plain(KL.today.SKILLS);
  assert.equal(SETS.length, 9); assert.equal(QS.length, 84); assert.equal(new Set(QS.map((q) => q.id)).size, 84);
  assert.equal(new Set(SETS.flatMap((s) => s.levels.map((l) => l.key))).size, 42);
  SETS.forEach((s) => {
    assert.match(s.id, /^(tnxh3|sinhhoc7)-ul-[a-z-]+$/); assert.match(s.title.vi, /^(TNXH 3|Sinh học 7) · Xét kết luận, chọn cách thử: /); assert.match(s.title.en, /^(Science 3|Biology 7) · Check a claim, choose a test: /);
    s.levels.forEach((l) => {
      const qs = s.questions.filter((q) => q.level === l.key), sk = skills.find((x) => x.id === l.key);
      assert.deepEqual(qs.map((q) => q.id), [l.key + '-tt7', l.key + '-tt8']);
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
  at.forEach((n) => assert.ok(n >= 17 && n <= 25, at.join()));
  ['vi', 'en'].forEach((g) => {
    const len = (q) => [right(q).text[g].length, q.options.filter((o) => !o.correct).map((o) => o.text[g].length)];
    assert.ok(QS.filter((q) => { const [a, b] = len(q); return a > Math.max(...b); }).length <= QS.length / 3, g + ' dài nhất');
    assert.ok(QS.filter((q) => { const [a, b] = len(q); return a < Math.min(...b); }).length <= QS.length / 3, g + ' ngắn nhất');
  });
});

/** Mọi số trong chuỗi; khoảng trắng nhóm nghìn, dấu phẩy (vi) hay chấm (en) thập phân, "−" là số âm. */
const nums = (c) => (String(c.vi || c).match(/−?\d+(?: \d{3})*(?:[.,]\d+)?/g) || []).map((x) => +x.replace(/ /g, '').replace('−', '-').replace(',', '.'));
const D = (id) => byId[id].data;
const sum = (a) => a.reduce((x, y) => x + y, 0);
const bar = (id) => D(id).cot.map((c) => c.so);
const say = (id, re) => assert.match(right(byId[id]).text.vi, re, id);

const bar2 = (id) => D(id).cot.map((c) => c.do);
const YES = /^(Đúng|Hợp lí|Đứng vững|Chính xác)/, NO = /^(Sai|Không|Chưa)/;
const hop = (id, yes) => say(id, yes ? YES : NO);
const chu = (id) => D(id).hang.map((r) => r.map((c) => c.vi || c));
const o = (id) => D(id).o.map((x) => x.vi.replace(/^\d+\. /, ''));
const chang = (id) => D(id).duong.map((d) => sum(d.chang.map((c) => nums(c)[0])));
const so = (x) => nums(x.replace(/(\d) (?=\d{3})/g, '$1'))[0];
const diem = (id) => D(id).diem.map((x) => x.so);
const buoc = (a) => a.slice(1).map((x, i) => x - a[i]);

const phut = (m) => m.gio * 60 + m.phut;

test('Sinh học 7: phần trăm, hiệu, giờ và tỉ lệ, tính lại', () => {
  const q = (id) => D(id).phan.map((x) => x.so); ['b7-sg-chance-tt7', 'b7-cr-cutting-tt7', 'b7-rp-flower-tt8'].forEach((id) => assert.equal(sum(q(id)), 100, id));
  assert.equal(5 * q('b7-sg-chance-tt7')[0] / 100, 4); hop('b7-sg-chance-tt7', false); say('b7-sg-chance-tt7', /ngẫu nhiên/); assert.equal(40 * q('b7-cr-cutting-tt7')[0] / 100, 30); hop('b7-cr-cutting-tt7', true);
  const g = D('b7-db-rabies-tt7').mat; assert.ok(phut(g[1]) - phut(g[0]) < 15); hop('b7-db-rabies-tt7', false); say('b7-db-rabies-tt7', /ít nhất 15 phút/); assert.equal(o('b7-db-rabies-tt8')[1], '?'); say('b7-db-rabies-tt8', /xà phòng ít nhất 15 phút/);
  const c = bar('b7-cr-percent-tt7'); near(100 * c[0] / 15, 80, 'A', 1e-9); near(100 * c[1] / 30, 60, 'B', 1e-9); hop('b7-cr-percent-tt7', false); say('b7-cr-percent-tt7', /80%.*60%/); assert.notEqual(70 + 55 + 85, 100); say('b7-cr-percent-tt8', /Biểu đồ cột/);
  const e = bar('b7-dl-schedule-tt7'); assert.equal((e[0] - e[1]) * 3, e[0] * 2); hop('b7-dl-schedule-tt7', false); say('b7-dl-schedule-tt7', /80 kWh.*hai phần ba/); assert.equal(2 + 14 - 1, 15); say('b7-dl-schedule-tt8', /15\/11.*14 nhân 6/);
  const t = D('b7-ei-conditions-tt7').cot.map((x) => nums(x.nhan)[0]), n = bar('b7-ei-conditions-tt7'); near(t[1] - t[0], t[2] - t[1], 'lệch đều', 1e-9); assert.ok(n[2] < n[0] && n[0] < n[1]); hop('b7-ei-conditions-tt7', true); say('b7-ei-conditions-tt7', /10%.*50%/);
  const f = bar('b7-gr-factors-tt7'); assert.equal(Math.max(...f), f[1]); hop('b7-gr-factors-tt7', false); const v = bar('b7-tr-climate-tt7'); assert.equal(v[1] - v[2], 4); hop('b7-tr-climate-tt7', false); hop('b7-tr-read-tt7', true);
});

test('Sinh học 7: đồ thị và bảng chọn cách thử', () => {
  assert.deepEqual(buoc(diem('b7-gr-define-tt7')), [10, 10, 10]); hop('b7-gr-define-tt7', true); assert.equal(diem('b7-hc-graph-tt7')[3] - diem('b7-hc-graph-tt7')[2], -10); hop('b7-hc-graph-tt7', false);
  assert.deepEqual(buoc(diem('b7-hc-graph-tt8')), [10, 20, 10]); assert.deepEqual(buoc(D('b7-hc-graph-tt8').diem.map((x) => nums(x.nhan)[0])), [2, 2, 2]); assert.match(byId['b7-hc-graph-tt8'].explain.vi, /11 đến 13 tuổi tăng 20 cm/);
  const h = diem('b7-wb-organs-tt7'); assert.equal(h[2] - h[0], 70); assert.equal(h[4], h[0]); hop('b7-wb-organs-tt7', true);
  const d = chu('b7-dl-photoperiod-tt7').map((x) => nums(x[2])[0]); assert.deepEqual(d, [8, 4, 10]); hop('b7-dl-photoperiod-tt7', true); say('b7-dl-photoperiod-tt7', /4 giờ/);
  const p = chu('b7-rp-control-tt7').map((x) => nums(x[2])[0]); assert.ok(p[1] > p[0]); hop('b7-rp-control-tt7', false);
  assert.deepEqual(chu('b7-ei-stages-tt8').filter((x) => +x[1] % 2 === 1 && x[2] !== 'Không').map((x) => x[0]), ['KH 2']); say('b7-ei-stages-tt8', /^KH 2/); assert.equal(o('b7-ei-stages-tt7')[2], 'Ngày 18: Ngừng đảo'); hop('b7-ei-stages-tt7', true);
  assert.deepEqual(chu('b7-tr-read-tt8').filter((x) => x[1] === 'Xà cừ' && x[2] === 'Sát gốc').map((x) => x[0]), ['Mẫu 1']); say('b7-tr-read-tt8', /^Mẫu 1/);
  say('b7-cu-behaviour-tt8', /^Cách 2/); say('b7-si-bee-tt8', /^Cách 3/); say('b7-gr-meristem-tt8', /^Cách 2/); say('b7-sg-conditions-tt8', /^Cách 3/); say('b7-si-beetle-tt8', /cửa như nhau.*đèn/); hop('b7-cu-plant-tt7', true);
  ['db-read', 'si-bee', 'hc-puberty', 'wb-whole', 'rp-asexual'].forEach((k) => hop('b7-' + k + '-tt7', true)); ['cu-behaviour', 'si-beetle', 'gr-meristem', 'sg-conditions', 'rp-flower'].forEach((k) => hop('b7-' + k + '-tt7', false));
  assert.match(byId['b7-wb-whole-tt7'].explain.vi, /115/); say('b7-db-read-tt8', /^Đứng yên/);
});

test('TNXH 3: giờ, tiền, biểu đồ và sơ đồ, tính lại', () => {
  const a = phut(D('s3-mv-time-tt7').mat[0]) + 40; assert.equal(a, 11 * 60 + 20); assert.ok(a > 11 * 60 + 15); hop('s3-mv-time-tt7', false); say('s3-mv-time-tt7', /11 giờ 20/);
  assert.equal(phut(D('s3-mv-time-tt8').mat[0]) + 40, 9 * 60); say('s3-mv-time-tt8', /40 và 15.*9 giờ/);
  const v = chu('s3-mv-ticket-tt7').map((x) => so(x[1])); assert.equal(100000 - v[0] - 2 * v[1], 45000); hop('s3-mv-ticket-tt7', true); say('s3-mv-ticket-tt7', /55 000.*45 000/);
  const n = bar('s3-st-know-tt7'); assert.equal(n[1] - n[0], 15); assert.equal(Math.max(...n), n[1]); hop('s3-st-know-tt7', true); const g = bar('s3-lp-respect-tt7'); assert.equal(sum(g) / 20, 5); hop('s3-lp-respect-tt7', true); say('s3-lp-respect-tt7', /100 tờ.*5 tập/);
  const h = (id) => D(id).hang.map((x) => x.soHinh * D(id).moiHinh); assert.equal(sum(h('s3-ca-join-tt7')), 90); hop('s3-ca-join-tt7', true);
  const c = h('s3-bd-picto-tt7'); assert.deepEqual([c[0] / 4, c[1] / 2], [5, 10]); hop('s3-bd-picto-tt7', false); say('s3-bd-picto-tt7', /5 chai.*10/); const d = h('s3-bd-picto-tt8'); assert.equal(d[0] - d[1], 32); assert.match(byId['s3-bd-picto-tt8'].explain.vi, /4 × 8 = 32/);
  assert.deepEqual(o('s3-ss-clean-tt7'), ['Xả nước', 'Rửa xà phòng', 'Lau khô tay']); hop('s3-ss-clean-tt7', true); assert.deepEqual(o('s3-bd-recycle-tt8'), ['Tráng sạch chai', 'Tháo nắp', 'Bóp dẹp']); hop('s3-bd-recycle-tt7', true); hop('s3-fr-days-tt7', true);
  assert.equal(chu('s3-lm-tell-tt7')[0][1], 'Nước chảy'); assert.equal(bar('s3-lm-care-tt8')[1], Math.max(...bar('s3-lm-care-tt8'))); say('s3-lm-care-tt8', /bãi cỏ trước và sau/); say('s3-fr-kin-tt7', /họ ngoại và gọi là cậu/);
  ['ss-safe', 'st-keep', 'ca-safe', 'lp-groups', 'fr-kin', 'lm-tell', 'lm-care'].forEach((k) => hop('s3-' + k + '-tt7', false));
  QS.filter((q) => q.id.startsWith('s3-')).forEach((q) => assert.doesNotMatch(JSON.stringify(q), /\d · \d/, q.id));
});

test('câu xét lời: đúng và sai chia gần đều', () => {
  const T = QS.filter((q) => /-tt7$/.test(q.id)).map((q) => right(q).text.vi); T.forEach((s) => assert.ok(YES.test(s) !== NO.test(s), s));
  const d = T.filter((s) => YES.test(s)).length; assert.ok(d >= 16 && d <= 26, String(d));
});

test('hình vẽ đúng số liệu', () => {
  const dem = {};
  QS.filter((q) => q.figure).forEach((q) => {
    const h = q.data, id = q.id; dem[h.loai] = (dem[h.loai] || 0) + 1;
    assert.ok([...q.figure.svg.matchAll(/font-size="(\d+)"/g)].every((m) => +m[1] >= 20 || /[₀-₉⁺⁻]/.test(JSON.stringify(h))), id); assert.doesNotMatch(q.figure.svg, /NaN|undefined/, id);
    if (h.loai === 'dong-ho') parts(q, 'data-hand="minute"').forEach((l, i) => near((Math.atan2(l.x2 - l.x1, l.y1 - l.y2) * 30 / Math.PI + 60) % 60, h.mat[i].phut, id));
  });
  assert.deepEqual(dem, { bang: 12, day: 6, 'dong-ho': 3, gap: 4, cot: 8, quat: 3, tranh: 3 });
});
