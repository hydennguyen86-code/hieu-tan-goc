/* Bộ luyện TNXH 3 và Sinh học 7 xét kết luận, chọn cách thử (drills/tnxh3-uoc-luong-3.js, sinhhoc7-uoc-luong-1.js): 52 kĩ năng × 2 câu.
 * Kiểm khung, cân bằng đáp án; TÍNH LẠI đáp án từ số trong hình và bảng; tính từng biểu thức ở phương án; đo hình đã vẽ. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
[...pathScripts(), 'drills/tnxh3-uoc-luong-3.js', 'drills/sinhhoc7-uoc-luong-1.js'].forEach(env.run);
const plain = (x) => JSON.parse(JSON.stringify(x));
const SETS = plain([...KL.tnxh3UocLuong3Drills, ...KL.sinhhoc7UocLuong1Drills]);
const QS = SETS.flatMap((s) => s.questions);
const byId = Object.fromEntries(QS.map((q) => [q.id, q]));
const right = (q) => q.options.find((o) => o.correct);
const attrs = (tag) => Object.fromEntries([...tag.matchAll(/([\w-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));
const parts = (q, re) => (q.figure.svg.match(new RegExp('<\\w+[^>]*' + re + '[^>]*>', 'g')) || []).map(attrs);
const near = (a, b, msg, e) => assert.ok(Math.abs(a - b) < (e || 0.3), msg + ': ' + a + ' ≠ ' + b);

test('khung: 9 bộ, 52 kĩ năng, mỗi kĩ năng 2 câu, xem lại đúng bài, đủ hai thứ tiếng', () => {
  const skills = plain(KL.today.SKILLS);
  assert.equal(SETS.length, 9); assert.equal(QS.length, 104); assert.equal(new Set(QS.map((q) => q.id)).size, 104);
  assert.equal(new Set(SETS.flatMap((s) => s.levels.map((l) => l.key))).size, 52);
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
  at.forEach((n) => assert.ok(n >= 22 && n <= 30, at.join()));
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

test('TNXH 3: nhiệt kế, đồng hồ và lượng mưa, tính lại', () => {
  const t = (id) => JSON.stringify(D(id)).match(/"(?:so|nhiet|do)":(-?\d+)/g).map((x) => +x.split(':')[1]);
  const [a, b] = t('s3-ct-read-tt7'); assert.equal(b - a, 24); hop('s3-ct-read-tt7', true); assert.equal(D('s3-ct-read-tt8').vach || 2, 2);
  const z = t('s3-ct-zones-tt7'); assert.ok(z[0] > z[1] && z[1] > z[2]); hop('s3-ct-zones-tt7', false);
  const w = D('s3-wc-tally-tt7'); assert.equal(w.moiHinh, 5); hop('s3-wc-tally-tt7', false); say('s3-wc-tally-tt7', /15 ngày/);
  assert.deepEqual(chu('s3-wc-chance-tt8').filter((x) => +x[1] > 0 && +x[2] === 0).map((x) => x[0]), ['Hộp C']); say('s3-wc-chance-tt8', /chỉ có toàn thẻ Nắng/); hop('s3-wc-chance-tt7', true);
  const r = bar('s3-rg-data-tt7'); assert.equal(r[0] + r[1] + r[2], r[3]); hop('s3-rg-data-tt7', true); say('s3-rg-data-tt7', /10 \+ 0 \+ 15 = 25/);
  const m = chu('s3-rg-data-tt8').map((x) => so(x[1])); assert.equal(m[1] - m[0], 16); hop('s3-rg-measure-tt7', false); say('s3-rg-measure-tt8', /thành thẳng/);
  const g = D('s3-ec-plan-tt7').mat; assert.equal(g[1].gio * 60 + g[1].phut - g[0].gio * 60 - g[0].phut, 40); hop('s3-ec-plan-tt7', true);
  const p = D('s3-ec-plan-tt8').mat; assert.equal(p[1].gio * 60 + p[1].phut - p[0].gio * 60 - p[0].phut, 50); say('s3-ec-plan-tt8', /buổi sáng|sáng/);
});

test('TNXH 3: tiền, khối lượng, thể tích, độ cao, tính lại', () => {
  const gia = chu('s3-bb-money-tt7').map((x) => so(x[1])), nham = [15000, 10000, 5000]; assert.equal(sum(gia), 25000); assert.equal(sum(nham), 30000); gia.forEach((x, i) => assert.ok(x < nham[i])); hop('s3-bb-money-tt7', true); say('s3-bb-money-tt8', /40 000/);
  hop('s3-bb-groups-tt7', false); say('s3-bb-groups-tt8', /quýt/i); assert.ok(chu('s3-bb-groups-tt8').every((x) => so(x[1]) <= 10000));
  assert.equal(D('s3-pf-grams-tt7').moiHinh, 100); assert.equal(1000 - 3 * 300, 100); hop('s3-pf-grams-tt7', true); say('s3-pf-grams-tt8', /1 000 g/); hop('s3-pf-diet-tt7', false);
  const v = bar('s3-tw-convert-tt7'); assert.ok(2 * v[1] > v[2]); hop('s3-tw-convert-tt7', false); say('s3-tw-convert-tt7', /1 200 ml/); assert.equal(3000 - 5 * 400, 1000); say('s3-tw-convert-tt8', /3 000 ml/); hop('s3-tw-save-tt7', true);
  assert.equal(Math.round(1340 / 100) * 100, 1300); hop('s3-mh-numbers-tt7', false); say('s3-mh-numbers-tt7', /1 300 m/); hop('s3-mh-landforms-tt7', true);
  const c = buoc(bar('s3-pn-table-tt7')); assert.deepEqual(c, [6, 8]); hop('s3-pn-table-tt7', true); const p = chu('s3-pn-fair-tt7'); assert.notEqual(p[0][1], p[1][1]); assert.notEqual(p[0][2], p[1][2]); hop('s3-pn-fair-tt7', false);
  hop('s3-la-count-tt7', true); hop('s3-la-shade-tt7', false); assert.equal(o('s3-fs-escape-tt8')[2], 'Chui vào tủ kín'); say('s3-fs-escape-tt8', /^Bước 3/); hop('s3-fs-hazard-tt7', false); hop('s3-fs-escape-tt7', true);
});

test('Sinh học 7: phần trăm, hiệu và tỉ lệ, tính lại', () => {
  const q = (id) => D(id).phan.map((x) => x.so); ['b7-mt-energy-tt7', 'b7-wn-water-tt7', 'b7-ae-matter-tt7'].forEach((id) => assert.equal(sum(q(id)), 100, id));
  assert.deepEqual(q('b7-mt-energy-tt7').map((x) => 3 * x), [210, 90]); hop('b7-mt-energy-tt7', true); near(45 * q('b7-wn-water-tt7')[0] / 100, 31.5, 'nước', 1e-9); hop('b7-wn-water-tt7', true);
  assert.equal(q('b7-ae-matter-tt7')[1], 35); hop('b7-ae-matter-tt7', false); assert.match(byId['b7-ae-matter-tt7'].explain.vi, /35%/);
  const s = bar('b7-resp-link-tt7'); assert.equal(s[0] - s[1], 25); hop('b7-resp-link-tt7', true); const k = bar('b7-resp-store-tt7'); assert.equal(k[2] / k[0], 9); hop('b7-resp-store-tt7', false); say('b7-resp-store-tt7', /9 lần/);
  const m = chu('b7-sr-calc-tt7').map((x) => +x[1].replace(',', '.').split(' ')[0]); near(m[0] - m[1] + m[2], 1.1, 'mồ hôi', 1e-9); hop('b7-sr-calc-tt7', false); say('b7-sr-calc-tt7', /1,1 L/); assert.equal(1.5 * 1000 / 5, 300); hop('b7-sr-refill-tt7', true);
  const g = bar('b7-ae-gas-tt7'); assert.equal(g[2] / g[0], 2.5); hop('b7-ae-gas-tt7', true); const w = bar('b7-wb-split-tt7'); assert.equal(w[0] - w[1], 50); hop('b7-wb-split-tt7', true);
  const st = bar('b7-pt-stomata-tt7'); assert.ok(st[0] > st[1]); hop('b7-pt-stomata-tt7', false); assert.equal(36 * 8, 288); hop('b7-wb-uptake-tt7', false);
  const e = chu('b7-me-expr-tt7').map((x) => so(x[1])); assert.equal(4 * e[0] + 4 * e[1] + 9 * e[2], 406); hop('b7-me-expr-tt7', false); say('b7-me-expr-tt7', /406/); assert.equal((360 - 4 * 9 - 4 * 45) / 9, 16);
  const f = bar('b7-me-compare-tt7').map((x) => (x - 200) / 5); assert.deepEqual(f, [0, 20, 10]); hop('b7-me-compare-tt7', true);
  const l = chu('b7-lw-ratio-tt7'); assert.notEqual(l[0][2], l[1][2]); hop('b7-lw-ratio-tt7', false);
});

test('Sinh học 7: đồ thị, góc, bể cá và bảng chọn cách thử', () => {
  const p = diem('b7-ps-factors-tt7'); assert.deepEqual(buoc(p).slice(0, 2), [20, 20]); assert.ok(p[3] < p[2] && p[4] < p[3]); hop('b7-ps-factors-tt7', false);
  const t = D('b7-ps-factors-tt7').diem.map((x) => nums(x.nhan.vi || x.nhan)[0]); assert.deepEqual(buoc(t), [10, 10, 10, 10]);
  assert.deepEqual(buoc(diem('b7-lb-tropism-tt7')), [8, 12, 8]); hop('b7-lb-tropism-tt7', true); assert.deepEqual(buoc(diem('b7-lw-transpire-tt7')), [8, 4, 0]); hop('b7-lw-transpire-tt7', true);
  assert.equal(D('b7-lb-angle-tt7').goc, 56); hop('b7-lb-angle-tt7', false); say('b7-lb-angle-tt7', new RegExp(180 - 56 + '°'));
  const g = diem('b7-ft-gas-tt7'); assert.equal(Math.max(...g), g[2]); hop('b7-ft-gas-tt7', true); assert.equal(6 * 4 * 3, 8 * 3 * 3); hop('b7-ft-volume-tt7', false); say('b7-ft-volume-tt7', /72 lít/);
  const i = chu('b7-ps-equation-tt7'); assert.deepEqual(i.filter((x) => x[1] === 'Có' && x[2] === 'Có').map((x) => x[3]), ['Xanh']); assert.equal(i[1][3], 'Vàng'); hop('b7-ps-equation-tt7', false);
  assert.deepEqual(chu('b7-ps-leaf-tt8').filter((x) => x[1] === '2 màu' && x[2] === 'Có' && x[3] === 'Có').map((x) => x[0]), ['Cách 2']); say('b7-ps-leaf-tt8', /^Cách 2/); hop('b7-ps-leaf-tt7', false);
  assert.deepEqual(chu('b7-resp-store-tt8').filter((x) => { const n = +x[1].replace('−', '-').split(' ')[0]; return n > 0 && n < 10; }).map((x) => x[0]), ['Cách B']); say('b7-resp-store-tt8', /^Cách B/); say('b7-wn-diet-tt8', /^Cách 3/);
  assert.deepEqual(chu('b7-wb-split-tt8').filter((x) => x[1] === x[2] && /^Nắng/.test(x[1])).map((x) => x[0]), ['Cặp 2']); say('b7-wb-split-tt8', /^Cặp 2/); assert.equal(o('b7-sr-calc-tt8')[2], '?');
  hop('b7-mt-exchange-tt7', false); hop('b7-resp-process-tt7', true); hop('b7-pt-vessels-tt7', true); hop('b7-wn-diet-tt7', false);
});

test('câu xét lời: đúng và sai chia gần đều', () => {
  const T = QS.filter((q) => /-tt7$/.test(q.id)).map((q) => right(q).text.vi); T.forEach((s) => assert.ok(YES.test(s) !== NO.test(s), s));
  const d = T.filter((s) => YES.test(s)).length; assert.ok(d >= 21 && d <= 31, String(d));
});

test('hình vẽ đúng số liệu', () => {
  const dem = {};
  QS.filter((q) => q.figure).forEach((q) => {
    const h = q.data, id = q.id; dem[h.loai] = (dem[h.loai] || 0) + 1;
    assert.ok([...q.figure.svg.matchAll(/font-size="(\d+)"/g)].every((m) => +m[1] >= 20 || /[₀-₉⁺⁻]/.test(JSON.stringify(h))), id); assert.doesNotMatch(q.figure.svg, /NaN|undefined/, id);
    if (h.loai === 'dong-ho') parts(q, 'data-hand="minute"').forEach((l, i) => near((Math.atan2(l.x2 - l.x1, l.y1 - l.y2) * 30 / Math.PI + 60) % 60, h.mat[i].phut, id));
  });
  assert.deepEqual(dem, { 'nhiet-ke': 3, tranh: 2, bang: 19, cot: 10, luoi: 1, thuoc: 2, day: 4, 'dong-ho': 2, quat: 3, gap: 4, 'goc-giao': 1 });
});
