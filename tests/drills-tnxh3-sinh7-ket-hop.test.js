/* Bộ luyện TNXH 3, Sinh học 7 ghép hai bài (drills/tnxh3-ket-hop-3.js, sinhhoc7-ket-hop-1.js): 26 + 26 kĩ năng × 2 câu.
 * Kiểm khung, cân bằng đáp án; TÍNH LẠI đáp án từ số trong hình; câu chọn phương án thử từng hàng của bảng; đo hình đã vẽ so với dữ liệu. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
[...pathScripts(), 'drills/tnxh3-ket-hop-3.js', 'drills/sinhhoc7-ket-hop-1.js'].forEach(env.run);
const plain = (x) => JSON.parse(JSON.stringify(x));
const SETS = plain([...KL.tnxh3KetHop3Drills, ...KL.sinhhoc7KetHop1Drills]);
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
    assert.match(s.id, /^(tnxh3|sinhhoc7)-kh-[a-z-]+$/); assert.match(s.title.vi, /^(TNXH 3|Sinh học 7) · Ghép hai bài: /); assert.match(s.title.en, /^(Science 3|Biology 7) · Two lessons in one: /);
    s.levels.forEach((l) => {
      const qs = s.questions.filter((q) => q.level === l.key), sk = skills.find((x) => x.id === l.key);
      assert.deepEqual(qs.map((q) => q.id), [l.key + '-tt5', l.key + '-tt6']);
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
const col = (id, c) => D(id).hang.map((r) => nums(r[c])[0]);
const sum = (a) => a.reduce((x, y) => x + y, 0);
const bar = (id) => D(id).cot.map((c) => c.so);
const say = (id, re) => assert.match(right(byId[id]).text.vi, re, id);
const kq = (ans) => Object.entries(ans).forEach(([id, v]) => ['vi', 'en'].forEach((g) => { const x = nums(right(byId[id]).text[g])[0]; assert.ok(Math.abs(x - v) < 1e-9, id + ' ' + g + ' ' + x + ' ≠ ' + v); }));

const n0 = (c) => nums(c)[0];
/** Bảng có đúng một dòng đạt và dòng đó là đáp án. */
const mot = (id, dat) => { const r = D(id).hang.map((h) => h.map((c) => c.vi || c)).filter(dat); assert.equal(r.length, 1, id); assert.ok(right(byId[id]).text.vi.includes(r[0][0]), id + ' ' + r[0][0]); };

const clock = (id) => D(id).mat.map((m) => m.gio * 60 + m.phut);
const allNums = (id) => nums(right(byId[id]).text.vi);

const o = (id) => D(id).dong.join('').split('#').length - 1;
const nhiet = (id) => D(id).cot.map((c) => c.do);

test('TNXH 3: tính lại đáp số từ hình', () => {
  const t = nhiet('s3-ct-read-tt5'), l = bar('s3-la-shade-tt5'), pg = sum(D('s3-pf-grams-tt5').hang.map((h) => h.soHinh)) * 50, tv = D('s3-tw-save-tt5').hang.map((h) => h.soHinh * 4), an = col('s3-bb-money-tt5', 1);
  const [a, b] = clock('s3-ec-plan-tt5'), g = D('s3-pn-table-tt5').hang.map((h) => n0(h[2]) - n0(h[1])), nui = D('s3-mh-numbers-tt5').hang.map((h) => [n0(h[1]), n0(h[2])]).sort((x, y) => y[0] - x[0]);
  assert.equal(pg * 4, 1000); assert.ok(g[0] > g[1]);
  kq({ 's3-ct-read-tt5': t[0] - t[2], 's3-la-count-tt5': o('s3-la-count-tt5') - 11, 's3-wc-tally-tt5': D('s3-wc-tally-tt5').hang[1].soHinh * 5 * 6, 's3-wc-chance-tt5': 120 - 85, 's3-rg-measure-tt5': D('s3-rg-measure-tt5').den * 10, 's3-rg-data-tt5': sum(bar('s3-rg-data-tt5')) / 5 * 1000, 's3-bb-money-tt5': (50000 - sum(an)) / 10000 * 500 / 1000, 's3-pn-fair-tt5': 1000 - 500, 's3-pn-table-tt5': 250 * 4 / 1000, 's3-pf-grams-tt5': 50000 - 35000, 's3-pf-diet-tt5': 50000 - 15000 - 25000, 's3-hh-mosquito-tt5': sum(bar('s3-hh-mosquito-tt5')), 's3-sc-spread-tt5': bar('s3-sc-spread-tt5')[0] - 100, 's3-tw-convert-tt5': sum(bar('s3-tw-convert-tt5')) * 3 / 1000, 's3-tw-save-tt5': (tv[0] - tv[1]) * 5, 's3-ec-plan-tt5': 120 - 55 - (b - a) });
  assert.deepEqual(allNums('s3-mh-numbers-tt5'), [Math.round(nui[0][0] / 100) * 100, nui[1][1] - nui[0][1]]); assert.deepEqual(allNums('s3-la-shade-tt5'), [1, 2, l[1] - l[0]]); const f = clock('s3-fs-escape-tt5'); assert.equal(allNums('s3-fs-escape-tt5')[0], f[1] - f[0]);
  const nz = nhiet('s3-ct-zones-tt5'); say('s3-ct-zones-tt5', new RegExp('^' + D('s3-ct-zones-tt5').cot[nz.indexOf(Math.max(...nz))].nhan.vi));
});

test('TNXH 3: xét lời một bạn bằng số trong hình', () => {
  const m = nhiet('s3-ct-read-tt6'), la = D('s3-la-shade-tt6').hang.map((h) => n0(h[2])), k = sum(D('s3-wc-tally-tt6').hang.map((h) => n0(h[1]) * 5 + n0(h[2]))), n = D('s3-mh-numbers-tt6').hang.map((h) => n0(h[1])), c = bar('s3-pn-table-tt6'), tc = col('s3-tw-convert-tt6', 1), [bd] = clock('s3-ec-plan-tt6');
  assert.ok(D('s3-wc-tally-tt6').hang.every((h) => n0(h[1]) * 5 + n0(h[2]) <= 7), 'một tuần chỉ có 7 ngày');
  assert.equal(k * 5, 85); say('s3-wc-tally-tt6', new RegExp('^Nam đúng, vì có ' + k + ' ')); assert.equal(m[0] - m[1], 26); say('s3-ct-read-tt6', /^Chênh 26 °C đúng, nhưng/); say('s3-la-shade-tt6', new RegExp('^Vy sai, mỗi lá Chậu B rộng hơn ' + (la[1] - la[0]) + ' ')); assert.equal(o('s3-la-count-tt6') - 7, 8); say('s3-la-count-tt6', /tăng 8 cm² đúng, nhưng/);
  assert.ok(n[1] > n[0]); say('s3-mh-numbers-tt6', /Núi 2 cao hơn Núi 1$/); assert.equal(c[0] - c[2], 12); say('s3-pn-table-tt6', /12 cm đúng, nhưng/); assert.equal(tc[1] - tc[0], 11); say('s3-tw-convert-tt6', /^Hoa nói đúng cả/); assert.equal(4 * 5000 - 2 * 8000, 4000); say('s3-bb-money-tt6', /^Lan đúng.*hai chai 1 lít$/); assert.equal(1000 / 5, 200); assert.equal(2000 / 4, 500); say('s3-pf-grams-tt6', /200 g đúng.*500 ml$/);
  assert.ok(bd + 40 < 9 * 60 + 10); assert.deepEqual(allNums('s3-ec-plan-tt6'), [Math.floor((bd + 40) / 60), (bd + 40) % 60]); say('s3-ec-plan-tt6', /^Lan đúng/); say('s3-ec-habit-tt6', /^Sai cả hai/); say('s3-ct-zones-tt6', /^Đã công bằng/); say('s3-mh-landforms-tt6', /^Đúng/); say('s3-wc-chance-tt6', /^Lan nói đúng/); say('s3-bb-groups-tt6', /mèo cần thức ăn khác$/); say('s3-fs-escape-tt6', /ra ngay bằng thang bộ/); say('s3-fs-hazard-tt6', /dưới mái hiên/); say('s3-sc-spread-tt6', /^Đọc 18 °C đúng/); assert.deepEqual(nhiet('s3-sc-spread-tt6'), [18]);
});

test('TNXH 3: bảng chỉ có một dòng đạt, tìm bước cần sửa', () => {
  mot('s3-mh-landforms-tt5', (r) => n0(r[1]) >= 100 && n0(r[1]) < 500 && n0(r[3]) < 30); mot('s3-bb-groups-tt5', (r) => r[1] === 'Phở bò' && r[2] !== 'Không' && r[3] !== 'Hộp xốp'); mot('s3-pf-diet-tt6', (r) => r[1] === 'Sô-cô-la'); mot('s3-hh-mosquito-tt6', (r) => /Đậy kín/.test(r[1])); mot('s3-fs-hazard-tt5', (r) => r[1] === 'Bên trái' && r[2] === '2 phích'); mot('s3-tw-save-tt6', (r) => r[1] === 'Tắt vòi' && r[2] === 'Hữu cơ'); mot('s3-ec-habit-tt5', (r) => n0(r[1]) >= 25 && r[2] === 'Trái' && n0(r[3]) > 2);
  Object.entries({ 's3-rg-measure-tt6': [4, /Giữ nước/], 's3-pn-fair-tt6': [2, /không tưới/], 's3-hh-clean-tt6': [3, /Xả vòi/], 's3-sc-cover-tt5': [1, /lòng tay/] }).forEach(([id, [k, re]]) => { say(id, new RegExp('^Bước ' + k + '$')); assert.match(D(id).o[k - 1].vi, re, id); });
});

const E = (p, c, f) => 4 * p + 4 * c + 9 * f;
test('Sinh học 7: tính lại đáp số từ hình', () => {
  const ps = bar('b7-ps-equation-tt5'), st = bar('b7-resp-store-tt5'), sr = col('b7-sr-calc-tt5', 1), cd = D('b7-resp-link-tt5').diem.map((d) => d.so), ox = D('b7-ft-gas-tt5').diem.map((d) => d.so), kh = bar('b7-pt-stomata-tt5'), [d, r, , n] = col('b7-ft-volume-tt5', 1), u = bar('b7-wb-uptake-tt5'), q = (id) => D(id).phan[0].so / 100;
  kq({ 'b7-mt-energy-tt5': E(...col('b7-mt-energy-tt5', 1)) * 0.2, 'b7-ps-equation-tt5': (ps[2] - 30) * 3, 'b7-ps-leaf-tt5': 30 * col('b7-ps-leaf-tt5', 1)[0], 'b7-resp-link-tt5': cd[0] - cd[2], 'b7-resp-store-tt5': (st[2] - st[0]) * 10 * 4, 'b7-wn-water-tt5': 60 * q('b7-wn-water-tt5') - 1.8, 'b7-wn-diet-tt5': E(...col('b7-wn-diet-tt5', 1).slice(0, 3)), 'b7-sr-calc-tt5': 2400 - Math.round((sr[0] - sr[1] + sr[2] - sr[3]) * 1000), 'b7-sr-refill-tt5': bar('b7-sr-refill-tt5')[2] * 1.5, 'b7-pt-vessels-tt5': 6 * 20 / 12, 'b7-pt-stomata-tt5': kh[1] - kh[2], 'b7-ae-matter-tt5': 2400 * q('b7-ae-matter-tt5') * 1.5, 'b7-lb-angle-tt5': (90 - D('b7-lb-angle-tt5').goc) / 2 * 5, 'b7-lb-tropism-tt5': D('b7-lb-tropism-tt5').diem[2].so / 4, 'b7-me-expr-tt5': (544 - E(...col('b7-me-expr-tt5', 1).slice(0, 2), 0)) / 9, 'b7-me-compare-tt5': sum(bar('b7-me-compare-tt5')), 'b7-ft-volume-tt5': d * r * n / 1000 * 6 / 90, 'b7-ft-gas-tt5': (ox[2] - ox[0]) * 50, 'b7-lw-transpire-tt5': bar('b7-lw-transpire-tt5')[0] / 24, 'b7-lw-ratio-tt5': 8 * 28 / 16, 'b7-wb-split-tt5': 60 * q('b7-wb-split-tt5') / 20 * 30, 'b7-wb-uptake-tt5': u[3] - u[2] });
  const dat = D('b7-ps-factors-tt5').diem, giam = dat.slice(1).map((x, i) => dat[i].so - x.so), k = giam.indexOf(Math.min(...giam)); say('b7-ps-factors-tt5', new RegExp('^Từ ' + dat[k].nhan.vi + ' đến ' + dat[k + 1].nhan.vi));
  const kA = E(...col('b7-me-compare-tt6', 1)), kB = E(...col('b7-me-compare-tt6', 2)); assert.equal(sum(col('b7-me-compare-tt6', 1)), sum(col('b7-me-compare-tt6', 2))); say('b7-me-compare-tt6', new RegExp('Khay B cho nhiều hơn ' + (kB - kA) + ' kcal$'));
  say('b7-lb-angle-tt6', new RegExp('^Cây nghiêng ' + (90 - 65) + '°, .*quang hợp$')); const c = D('b7-lw-ratio-tt6').hang.map((h) => n0(h[3]) / n0(h[1])); assert.deepEqual(c, [0.5, 0.5, 0.2, 0.5]); say('b7-lw-ratio-tt6', /44 °C.*giảm mạnh$/);
});

test('Sinh học 7: bảng chỉ có một dòng đạt, bước sai, xét lời', () => {
  mot('b7-ps-factors-tt6', (r) => n0(r[1]) >= 25 && n0(r[1]) <= 35 && r[2] === 'Đủ ẩm' && r[3] === 'Có'); mot('b7-resp-link-tt6', (r) => r[1] === 'Có' && r[3] === 'Mạnh'); mot('b7-resp-store-tt6', (r) => n0(r[1]) > 0 && n0(r[1]) < 10 && n0(r[2]) >= 85); mot('b7-pt-stomata-tt6', (r) => r[1] === 'Đủ ẩm' && r[2] !== 'Tối'); mot('b7-ae-gas-tt5', (r) => n0(r[1]) > 30 && n0(r[2]) < 30); mot('b7-lb-tropism-tt6', (r) => r[1] === 'Một bên' && r[2] === 'Đủ ẩm');
  const be = D('b7-ft-volume-tt6').hang.map((h) => { const [x, y, z] = h.slice(1).map(n0); return [x * y * z, x * y]; }), du = be.filter((x) => x[0] >= 60), m = Math.max(...du.map((x) => x[1])); say('b7-ft-volume-tt6', new RegExp('^Bể ' + (be.findIndex((x) => x[0] >= 60 && x[1] === m) + 1) + '$'));
  Object.entries({ 'b7-mt-exchange-tt5': [3, /thải CO₂ khi quang hợp/], 'b7-resp-process-tt5': [1, /ruột non/], 'b7-sr-refill-tt6': [2, /dạ dày ra da/], 'b7-ae-gas-tt6': [4, /xuống thận/] }).forEach(([id, [k, re]]) => { say(id, new RegExp('^Bước ' + k + '$')); assert.match(D(id).o[k - 1].vi, re, id); });
  assert.equal(E(10, 35, 12), 288); say('b7-me-expr-tt6', /^Không bước nào sai$/);
  Object.entries({ 'b7-mt-exchange-tt6': 0, 'b7-ps-equation-tt6': 0, 'b7-pt-vessels-tt6': 0, 'b7-mt-energy-tt6': 1, 'b7-ps-leaf-tt6': 1, 'b7-resp-process-tt6': 1, 'b7-wn-water-tt6': 1, 'b7-sr-calc-tt6': 1, 'b7-ae-matter-tt6': 1, 'b7-ft-gas-tt6': 1, 'b7-wb-split-tt6': 1, 'b7-wb-uptake-tt6': 1 }).forEach(([id, d]) => say(id, d ? /^Đúng/ : / sai/)); say('b7-wn-diet-tt6', /tiêu hoá rồi vào máu$/); say('b7-lw-transpire-tt6', /mạch gỗ lên lá/);
  QS.forEach((q) => assert.doesNotMatch(q.explain.vi, /ruột già/, q.id));
});

test('hình vẽ đúng số liệu', () => {
  const PT = (s) => s.split(' ').map((p) => p.split(',').map(Number)), dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
  const angle = (a, b, c) => Math.acos(((b[0] - a[0]) * (c[0] - a[0]) + (b[1] - a[1]) * (c[1] - a[1])) / dist(a, b) / dist(a, c)) * 180 / Math.PI;
  const huong = (l) => (Math.atan2(l.y1 - l.y2, l.x2 - l.x1) * 180 / Math.PI + 360) % 180;
  const dem = {};
  QS.filter((q) => q.figure).forEach((q) => {
    const h = q.data, id = q.id; dem[h.loai] = (dem[h.loai] || 0) + 1;
    assert.ok([...q.figure.svg.matchAll(/font-size="(\d+)"/g)].every((m) => +m[1] >= 20), id); assert.doesNotMatch(q.figure.svg, /NaN|undefined/, id);
    if (h.loai === 'luoi') assert.equal(parts(q, 'data-cell="#"').length, h.dong.join('').split('#').length - 1, id);
    if (h.loai === 'cot') parts(q, 'data-part="bar"').forEach((b, i) => near(+b.height, h.cot[i].so / h.vach * 26, id));
    if (h.loai === 'gap') { const p = parts(q, 'data-part="point"'); assert.equal(p.length, h.diem.length, id); p.forEach((c, i) => near(p[0].cy - c.cy, (h.diem[i].so - h.diem[0].so) / h.vach * 26, id)); }
    if (h.loai === 'dong-ho') parts(q, 'data-hand="minute"').forEach((l, i) => near((Math.atan2(l.x2 - l.x1, l.y1 - l.y2) * 30 / Math.PI + 60) % 60, h.mat[i].phut, id));
    if (h.loai === 'thuoc') { const o = parts(q, 'data-part="object"')[0], t = parts(q, 'data-cm="'); near(+o.width / (t[1].x1 - t[0].x1), h.den - h.tu, id); }
    if (h.loai === 'tam-giac') { const [A, B, C] = PT(parts(q, 'data-part="triangle"')[0].points), k = dist(B, C) / h.canh[1]; near(dist(A, B) / k, h.canh[0], id); near(dist(A, C) / k, h.canh[2], id); }
    if (h.loai === 'hop') [h.dai, h.rong, h.cao].forEach((x) => assert.ok(q.figure.svg.includes('>' + x + ' ' + (h.donVi.vi || h.donVi) + '<'), id + ' ' + x));
    if (h.loai === 'quat') assert.equal(sum(h.phan.map((x) => x.so)), 100, id);
    if (h.loai === 'tam-giac-goc') { const [A, B, C] = PT(parts(q, 'data-part="triangle"')[0].points); near(angle(A, B, C), h.goc[0], id, 0.5); near(angle(B, A, C), h.goc[1], id, 0.5); }
    if (h.loai === 'hai-duong') { const l = parts(q, 'data-part="line"'), c = huong(parts(q, 'data-part="cut"')[0]); near(c - huong(l[0]), h.goc, id, 0.5); near((c - huong(l[1]) + 180) % 180, h.goc2 || h.goc, id, 0.5); }
  });
  assert.deepEqual(dem, { bang: 34, 'nhiet-ke': 4, 'dong-ho': 3, cot: 13, day: 9, luoi: 2, tranh: 3, thuoc: 1, quat: 3, gap: 4, 'goc-giao': 1 });
});
