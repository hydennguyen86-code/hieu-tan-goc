/* Bộ luyện Vật lí 6, Sinh học 6 ghép hai bài (drills/vatly6-ket-hop-1.js, sinhhoc6-ket-hop-1.js): 29 + 29 kĩ năng × 2 câu.
 * Kiểm khung, cân bằng đáp án; TÍNH LẠI đáp án từ số trong hình; câu chọn phương án thử từng hàng của bảng; đo hình đã vẽ so với dữ liệu. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
[...pathScripts(), 'drills/vatly6-ket-hop-1.js', 'drills/sinhhoc6-ket-hop-1.js'].forEach(env.run);
const plain = (x) => JSON.parse(JSON.stringify(x));
const SETS = plain([...KL.vatly6KetHop1Drills, ...KL.sinhhoc6KetHop1Drills]);
const QS = SETS.flatMap((s) => s.questions);
const byId = Object.fromEntries(QS.map((q) => [q.id, q]));
const right = (q) => q.options.find((o) => o.correct);
const attrs = (tag) => Object.fromEntries([...tag.matchAll(/([\w-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));
const parts = (q, re) => (q.figure.svg.match(new RegExp('<\\w+[^>]*' + re + '[^>]*>', 'g')) || []).map(attrs);
const near = (a, b, msg, e) => assert.ok(Math.abs(a - b) < (e || 0.3), msg + ': ' + a + ' ≠ ' + b);

test('khung: 8 bộ, 58 kĩ năng, mỗi kĩ năng 2 câu, xem lại đúng bài, đủ hai thứ tiếng', () => {
  const skills = plain(KL.today.SKILLS);
  assert.equal(SETS.length, 8); assert.equal(QS.length, 116); assert.equal(new Set(QS.map((q) => q.id)).size, 116);
  assert.equal(new Set(SETS.flatMap((s) => s.levels.map((l) => l.key))).size, 58);
  SETS.forEach((s) => {
    assert.match(s.id, /^(vatly6|sinhhoc6)-kh-[a-z-]+$/); assert.match(s.title.vi, /^(Vật lí 6|Sinh học 6) · Ghép hai bài: /); assert.match(s.title.en, /^(Physics 6|Biology 6) · Two lessons in one: /);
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
  at.forEach((n) => assert.ok(n >= 24 && n <= 34, at.join()));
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
const so = (id) => D(id).diem.map((d) => d.so);
const dem1 = (id, dat) => assert.equal(nums(right(byId[id]).text.vi)[0], D(id).hang.map((h) => h.map((c) => c.vi || c)).filter(dat).length, id);
const buoc = (o) => Object.entries(o).forEach(([id, [k, re]]) => { say(id, new RegExp('^Bước ' + k + '$')); assert.match(D(id).o[k - 1].vi, re, id); });

/** Đọc "3/4", "65%", "0,72", "5/6 km" thành số. */
const ps = (c) => { const v = String(c.vi || c).replace(',', '.'), m = v.match(/^(\d+)\/(\d+)/); return m ? m[1] / m[2] : v.endsWith('%') ? parseFloat(v) / 100 : parseFloat(v); };
test('Vật lí 6: tính lại đáp số', () => {
  const dai = (id) => D(id).den - D(id).tu, lx = so('p6-sp-scale-tt5'), c = clock('p6-tm-convert-tt6'), dl = so('p6-ef-transfer-tt5'), hp = D('p6-es-convert-tt5').phan, tt = D('p6-es-renew-tt5').phan;
  const moiGam = (lx[1] - lx[0]) / 100; lx.forEach((y, i) => near(y, lx[0] + moiGam * 100 * i, 'sp-scale-tt5', 1e-9));
  kq({ 'p6-ms-read-tt5': dai('p6-ms-read-tt5') - 3, 'p6-ms-apply-tt5': dai('p6-ms-apply-tt5') * 30 / 100, 'p6-tm-convert-tt5': 40 * 2.5 * 60 / 1000, 'p6-tm-convert-tt6': (c[1] - c[0]) / 60 * 15, 'p6-tm-measure-tt6': 12 * 60 - clock('p6-tm-measure-tt6')[0], 'p6-mm-magnifier-tt5': 2.4 / 8,
    'p6-sp-scale-tt5': (17 - lx[0]) / moiGam / 1000 * 10, 'p6-sp-scale-tt6': (dai('p6-sp-scale-tt6') - 4) * 2 / 5, 'p6-wg-compute-tt5': (bar('p6-wg-compute-tt5')[2] - 100) / 1000 * 10, 'p6-fd-friction-tt6': (Math.min(...col('p6-fd-friction-tt6', 1)) - 8) * 2, 'p6-ef-transfer-tt5': (dl[1] - dl[0]) * 1000 / (5 * 60),
    'p6-es-convert-tt5': 24000 * (hp[1].so + hp[2].so) / 100 / 60, 'p6-es-renew-tt5': 800 * (tt[0].so + tt[1].so) / 100, 'p6-mn-phases-tt5': 29.5 / 2 * 24, 'p6-em-ratio-tt5': 0.38 * 100, 'p6-em-model-tt5': 3.5, 'p6-ss-sun-tt6': 0.6 * 60, 'p6-ss-system-tt5': 3 * col('p6-ss-system-tt5', 1)[1], 'p6-sn-find-tt6': 90 / 6 * 3 });
  assert.deepEqual(hp.map((x) => x.nhan.vi), ['Động năng', 'Nhiệt năng', 'Âm thanh']); assert.deepEqual(tt.map((x) => x.nhan.vi), ['Gió', 'Mặt Trời', 'Than đá', 'Khí đốt']);
  // thước ngắn nhất đo được 3 m trong một lần
  const thuoc = byId['p6-em-model-tt5'].options.map((o) => nums(o.text.vi)[0]).filter((x) => x >= 10 * 30 / 100); assert.equal(Math.min(...thuoc), 3.5);
  const cao = D('p6-sn-height-tt5').cot.filter((x) => x.so === (1 + 2.5) * 10); assert.equal(cao.length, 1); say('p6-sn-height-tt5', new RegExp('^' + cao[0].nhan.vi + '$'));
});

test('Vật lí 6: bảng có đúng một dòng đạt, bước sai, câu đúng hay sai', () => {
  mot('p6-ms-tool-tt5', (r) => n0(r[1]) >= 4.5 && n0(r[2]) === 0.1); mot('p6-ms-tool-tt6', (r) => (r[1].endsWith(' s') ? n0(r[1]) : 1e4) >= 14 && r[2] === '0,1 s');
  const di = D('p6-tm-measure-tt5').hang.map((h) => n0(h[2]) - n0(h[1])), qua = col('p6-em-ratio-tt6', 1).filter((x) => x * 30 <= 200);
  mot('p6-tm-measure-tt5', (r) => Math.abs(n0(r[2]) - n0(r[1]) - Math.min(...di)) < 1e-9); mot('p6-em-ratio-tt6', (r) => n0(r[1]) === Math.max(...qua)); mot('p6-sp-apply-tt5', (r) => Math.abs((n0(r[1]) - 12) / 1.5 * 100 / 1000 * 10 - 4) < 1e-9);
  mot('p6-wg-compute-tt6', (r) => n0(r[1]) * 10 > 5 && n0(r[1]) * 1.6 <= 5); mot('p6-mm-microscope-tt5', (r) => Math.abs(n0(r[1]) * n0(r[2]) * 0.008 - 3.2) < 1e-9); mot('p6-mm-magnifier-tt6', (r) => r[1] === 'Giấy kính' && r[2] === 'Trong hộp'); mot('p6-mn-apply-tt6', (r) => r[1] === 'Ngày 15' && r[2] === 'Tròn đông'); mot('p6-is-science-tt5', (r) => r[1] === 'Ngắm Kim tinh');
  buoc({ 'p6-ms-read-tt6': [2, /Nhìn xiên/], 'p6-is-safety-tt5': [1, /cốc nước ngay cạnh ổ cắm/], 'p6-mm-microscope-tt6': [2, /Nhìn thị kính, xoay ốc to hạ/], 'p6-sp-apply-tt6': [1, /quả 2 kg/], 'p6-es-convert-tt6': [3, /hoàn toàn mọi hao phí/] });
  say('p6-is-safety-tt6', /^Sai, .*hỏng mắt$/); say('p6-ms-apply-tt6', /^Đúng, .*từ tay sang nhôm$/); say('p6-sp-force-tt6', /^Sai/); say('p6-wg-concepts-tt6', /^Đúng, .*hút lẫn nhau$/); say('p6-fd-drag-tt6', /^Sai, nặng như nhau/); say('p6-mn-light-tt6', /^Đúng/); say('p6-em-model-tt6', /^Sai, .*30 lần$/); say('p6-es-renew-tt6', /^Đúng/);
  say('p6-mn-phases-tt6', /mùng 7 đến mùng 8$/); say('p6-mn-apply-tt5', /phải/); say('p6-ss-sun-tt5', /trái/); say('p6-sn-height-tt6', /người lớn$/);
});

test('Sinh học 6: tính lại đáp số', () => {
  const vk = so('b6-cd-math-tt5'), g = D('b6-cf-kingdoms-tt5').phan, tv = D('b6-pl-groups-tt6').phan, dv = D('b6-an-groups-tt6').phan, la = bar('b6-ba-roles-tt5'), sau = so('b6-vi-roles-tt5'), dat = bar('b6-pl-roles-tt5'), chim = so('b6-bd-protect-tt5'), o = bar('b6-lf-fieldwork-tt6');
  vk.slice(1).forEach((n, i) => assert.equal(n, vk[i] * 2));
  const ten = (p, x) => p.find((k) => (k.nhan.vi || k.nhan) === x).so, DV = ['Kiến', 'Ếch', 'Giun đất', 'Chào mào'];
  kq({ 'b6-cd-math-tt5': vk[0] * 2 ** (100 / 20), 'b6-cd-math-tt6': 3 * 2 ** 4, 'b6-cf-kingdoms-tt5': 200 * (ten(g, 'Động vật') + ten(g, 'Nấm')) / 100, 'b6-pl-groups-tt6': ten(tv, 'Dương xỉ') + ten(tv, 'Rêu'), 'b6-an-groups-tt6': 400 * (100 - 2 * ten(dv, 'Xương sống')) / 100, 'b6-ba-roles-tt5': la[1] - la[0], 'b6-vi-roles-tt5': sau[0] - sau[3], 'b6-pl-roles-tt5': dat[0] / dat[3], 'b6-bd-protect-tt5': chim[4] - chim[0], 'b6-lf-fieldwork-tt6': Math.max(...o) - Math.min(...o) });
  dem1('b6-bd-what-tt6', (r) => DV.includes(r[0]));
  const mau = D('b6-cl-size-tt5').cot.filter((x) => x.so * 40 === 2000); assert.equal(mau.length, 1); say('b6-cl-size-tt5', new RegExp('^' + mau[0].nhan.vi + '$'));
});

test('Sinh học 6: bảng có đúng một dòng đạt', () => {
  const tong = D('b6-bd-what-tt5').hang.map((h) => n0(h[1]) + n0(h[2]));
  mot('b6-cl-parts-tt5', (r) => r[1] === 'Không'); mot('b6-cl-plant-animal-tt5', (r) => r[1] === 'Có' && r[2] === 'Có'); mot('b6-lc-organisms-tt5', (r) => r[1] === 'Đơn bào' && r[2] === 'Có'); mot('b6-or-cells-tt5', (r) => r[1] === 'Nhiều' && r[2] === 'Có'); mot('b6-or-levels-tt5', (r) => r[2] === 'Nón gỗ');
  mot('b6-ba-structure-tt5', (r) => r[1] === 'Có' && r[2] === 'Có roi'); mot('b6-vi-structure-tt5', (r) => r[1] === 'Không'); mot('b6-lm-yoghurt-tt5', (r) => n0(r[1]) <= 10 && r[2] === 'Lỏng'); mot('b6-lm-observe-tt5', (r) => r[1] === 'Hiển vi' && r[2] === 'Chấm, que'); mot('b6-pl-groups-tt5', (r) => r[2] === 'Chưa rõ'); mot('b6-an-groups-tt5', (r) => r[1] === 'Không'); mot('b6-an-roles-tt5', (r) => /hạt/.test(r[1]) && ['Chào mào', 'Ếch'].includes(r[0])); mot('b6-bd-what-tt5', (r) => n0(r[1]) + n0(r[2]) === Math.max(...tong)); mot('b6-lf-groups-tt5', (r) => r[1] === '8');
  // câu chọn cặp: đúng một phương án có cả hai hàng cùng đạt
  const cap = (id, dat) => { const T = Object.fromEntries(D(id).hang.map((h) => [h[0].vi || h[0], h.map((c) => c.vi || c)])); byId[id].options.forEach((o) => assert.equal(dat(...o.text.vi.split(' và ').map((k) => T[k])), !!o.correct, id + ' ' + o.text.vi)); };
  cap('b6-cf-ranks-tt5', (a, b) => a[1] === b[1] && a[2] === 'Trong quả' && b[2] === 'Trong quả');
});

test('Sinh học 6: bước sai, câu đúng hay sai, an toàn', () => {
  buoc({ 'b6-cd-process-tt5': [2, /Tế bào chất chia đôi trước/], 'b6-lc-slide-tt5': [3, /vật kính 40x/], 'b6-cf-key-tt5': [1, /đẹp hay không/], 'b6-vi-roles-tt6': [1, /kháng sinh cũ/], 'b6-pf-fungi-tt6': [2, /Mở túi ngửi/], 'b6-lf-fieldwork-tt5': [3, /Hái nấm trắng/] });
  const an = D('b6-pf-protists-tt5').hang.filter((h) => h[2].vi === 'Ăn uống').map((h) => h[0].vi); assert.equal(right(byId['b6-pf-protists-tt5']).text.vi, an.join(' và '));
  say('b6-cl-size-tt6', /^Đúng/); say('b6-cd-meaning-tt5', /^Sai/); say('b6-lc-organisms-tt6', /^Đúng/); say('b6-or-cells-tt6', /^Sai, .*đơn bào$/); say('b6-ba-roles-tt6', /^Đúng, kháng sinh không trị virus$/); say('b6-pf-fungi-tt5', /^Sai/); say('b6-pl-roles-tt6', /^Đúng/); say('b6-an-roles-tt6', /^Sai/); say('b6-lf-groups-tt6', /^Đúng, .*6 chân/); say('b6-cf-ranks-tt6', /^Giới$/);
});

test('gợi ý của câu tìm bước sai không chỉ thẳng ra bước đó', () => {
  QS.filter((q) => q.data && q.data.loai === 'day').forEach((q) => q.options.filter((o) => !o.correct).forEach((o) => { assert.doesNotMatch(o.feedback.vi, /bước (đầu|cuối|giữa|mở đầu|\d)|ở giữa|là đúng/i, q.id); assert.doesNotMatch(o.feedback.en, /(first|last|middle|final|opening) step|step \d/i, q.id); }));
});

test('câu đúng hay sai: không để đáp án lúc nào cũng là "Sai"', () => {
  const x = QS.map((q) => right(q).text.vi), d = x.filter((v) => /^Đúng,/.test(v)).length, s = x.filter((v) => /^Sai,/.test(v)).length;
  assert.ok(d >= 6 && Math.abs(d - s) <= 3, d + ' đúng, ' + s + ' sai');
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
    if (h.loai === 'nhiet-ke') parts(q, 'data-part="level"').forEach((b, i) => near((226 - b.y) / 4, h.cot[i].do, id));
    if (h.loai === 'duong') { const d = parts(q, 'data-part="leg"').map((l) => l.x2 - l.x1), c = h.duong.flatMap((x) => x.chang.map((y) => ps(y))); assert.equal(d.length, c.length, id); d.forEach((x, i) => near(x / d[0], c[i] / c[0], id, 0.02)); }
    if (h.loai === 'gap') { const p = parts(q, 'data-part="point"'); assert.equal(p.length, h.diem.length, id); p.forEach((c, i) => near(p[0].cy - c.cy, (h.diem[i].so - h.diem[0].so) / h.vach * 26, id)); }
    if (h.loai === 'truc') { const k = parts(q, 'data-tick="'), p = parts(q, 'data-part="point"'); assert.equal(k.length, (h.den - h.tu) * h.chia + 1, id); h.diem.forEach((d, i) => near(+p[i].cx, +k[d.vach].x1, id)); }
    if (h.loai === 'dong-ho') parts(q, 'data-hand="minute"').forEach((l, i) => near((Math.atan2(l.x2 - l.x1, l.y1 - l.y2) * 30 / Math.PI + 60) % 60, h.mat[i].phut, id));
    if (h.loai === 'thuoc') { const o = parts(q, 'data-part="object"')[0], t = parts(q, 'data-cm="'); near(+o.width / (t[1].x1 - t[0].x1), h.den - h.tu, id); }
    if (h.loai === 'tam-giac') { const [A, B, C] = PT(parts(q, 'data-part="triangle"')[0].points), k = dist(B, C) / h.canh[1]; near(dist(A, B) / k, h.canh[0], id); near(dist(A, C) / k, h.canh[2], id); }
    if (h.loai === 'hop') [h.dai, h.rong, h.cao].forEach((x) => assert.ok(q.figure.svg.includes('>' + x + ' ' + (h.donVi.vi || h.donVi) + '<'), id + ' ' + x));
    if (h.loai === 'quat') assert.equal(sum(h.phan.map((x) => x.so)), 100, id);
    if (h.loai === 'tam-giac-goc') { const [A, B, C] = PT(parts(q, 'data-part="triangle"')[0].points); near(angle(A, B, C), h.goc[0], id, 0.5); near(angle(B, A, C), h.goc[1], id, 0.5); }
    if (h.loai === 'goc-giao') near(huong(parts(q, 'data-part="cut"')[0]), h.goc, id, 0.5);
    if (h.loai === 'hai-duong') { const l = parts(q, 'data-part="line"'), c = huong(parts(q, 'data-part="cut"')[0]); near(c - huong(l[0]), h.goc, id, 0.5); near((c - huong(l[1]) + 180) % 180, h.goc2 || h.goc, id, 0.5); }
  });
  assert.deepEqual(dem, { bang: 29, thuoc: 3, day: 11, 'dong-ho': 2, gap: 5, cot: 6, quat: 5 });
});
