/* Bộ luyện Sinh học 7, TNXH 3 ghép hai bài (drills/sinhhoc7-ket-hop-2.js, tnxh3-ket-hop-4.js): 26 + 16 kĩ năng × 2 câu.
 * Kiểm khung, cân bằng đáp án; TÍNH LẠI đáp án từ số trong hình; câu chọn phương án thử từng hàng của bảng; đo hình đã vẽ so với dữ liệu. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
[...pathScripts(), 'drills/sinhhoc7-ket-hop-2.js', 'drills/tnxh3-ket-hop-4.js'].forEach(env.run);
const plain = (x) => JSON.parse(JSON.stringify(x));
const SETS = plain([...KL.sinhhoc7KetHop2Drills, ...KL.tnxh3KetHop4Drills]);
const QS = SETS.flatMap((s) => s.questions);
const byId = Object.fromEntries(QS.map((q) => [q.id, q]));
const right = (q) => q.options.find((o) => o.correct);
const attrs = (tag) => Object.fromEntries([...tag.matchAll(/([\w-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));
const parts = (q, re) => (q.figure.svg.match(new RegExp('<\\w+[^>]*' + re + '[^>]*>', 'g')) || []).map(attrs);
const near = (a, b, msg, e) => assert.ok(Math.abs(a - b) < (e || 0.3), msg + ': ' + a + ' ≠ ' + b);

test('khung: 6 bộ, 42 kĩ năng, mỗi kĩ năng 2 câu, xem lại đúng bài, đủ hai thứ tiếng', () => {
  const skills = plain(KL.today.SKILLS);
  assert.equal(SETS.length, 6); assert.equal(QS.length, 84); assert.equal(new Set(QS.map((q) => q.id)).size, 84);
  assert.equal(new Set(SETS.flatMap((s) => s.levels.map((l) => l.key))).size, 42);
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
  at.forEach((n) => assert.ok(n >= 18 && n <= 24, at.join()));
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

const so = (id) => D(id).diem.map((d) => d.so);
const pic = (id) => D(id).hang.map((h) => h.soHinh * D(id).moiHinh);
const dem1 = (id, dat) => assert.equal(nums(right(byId[id]).text.vi)[0], D(id).hang.map((h) => h.map((c) => c.vi || c)).filter(dat).length, id);
const buoc = (o) => Object.entries(o).forEach(([id, [k, re]]) => { say(id, new RegExp('^Bước ' + k + '$')); assert.match(D(id).o[k - 1].vi, re, id); });

test('Sinh học 7: tính lại đáp số từ hình', () => {
  const nm = bar('b7-gr-factors-tt5'), q = (id) => D(id).phan.map((p) => p.so), rp = bar('b7-rp-asexual-tt5'), ei = bar('b7-ei-conditions-tt5'), p = so('b7-ei-stages-tt5'), cr = bar('b7-cr-percent-tt6'), sg = q('b7-sg-chance-tt5'), rc = q('b7-rp-control-tt5');
  assert.deepEqual(D('b7-ei-stages-tt5').diem.map((d) => n0(d.nhan)), [11, 14, 18, 21]);
  kq({ 'b7-gr-factors-tt5': Math.max(...nm) / 40 * 100, 'b7-sg-chance-tt5': 16 / 20 * 100 - sg[0] - sg[1], 'b7-rp-asexual-tt5': rp[0] + rp[1], 'b7-rp-flower-tt6': 32 / 40 * 100, 'b7-rp-control-tt5': 60 * (rc[1] + rc[2]) / 100, 'b7-ei-stages-tt5': p[3] - p[2], 'b7-ei-conditions-tt5': (Math.max(...ei) - ei[3]) / 40 * 100, 'b7-cr-percent-tt6': (cr[0] - cr[1]) / 25 * 100, 'b7-tr-read-tt6': 4 });
  assert.deepEqual([bar('b7-dl-schedule-tt5')[0] / 20, bar('b7-dl-schedule-tt5')[1] / 25], [0.8, 0.8]); say('b7-dl-schedule-tt5', /bằng nhau \(đều 80%\)/);
  const doc = (id) => { const a = so(id), g = a.slice(1).map((x, i) => x - a[i]); return g.indexOf(Math.max(...g)); }; const w = doc('b7-gr-define-tt5'), h = doc('b7-wb-organs-tt5'), nh = (id, i) => D(id).diem[i].nhan.vi;
  say('b7-gr-define-tt5', new RegExp('^Đoạn ' + nh('b7-gr-define-tt5', w) + '–' + nh('b7-gr-define-tt5', w + 1) + ' sinh trưởng nhanh nhất')); assert.match(right(byId['b7-gr-define-tt5']).text.en, /^W2–W3/); say('b7-wb-organs-tt5', new RegExp('^Từ ' + nh('b7-wb-organs-tt5', h) + ' đến ' + nh('b7-wb-organs-tt5', h + 1) + '$'));
  const cao = so('b7-hc-graph-tt5'), le = cao.findIndex((x, i) => i < cao.length - 1 && x > cao[i + 1]); assert.equal(n0(right(byId['b7-hc-graph-tt5']).text), n0(D('b7-hc-graph-tt5').diem[le].nhan));
  const v = bar('b7-tr-climate-tt5'); say('b7-tr-climate-tt5', new RegExp('^' + D('b7-tr-climate-tt5').cot[v.indexOf(Math.min(...v))].nhan.vi + '$')); near(62.8 / (2 * 3.14) * 10 / 5 + 5, 25, 'tuổi cây'); say('b7-tr-climate-tt6', /^Đúng, cây khoảng 25 tuổi/); assert.equal(19 - 5 + 1, 15); say('b7-dl-schedule-tt6', /^Đúng, vì đủ 15 đêm/); say('b7-cr-percent-tt5', /chỉ có 2 cành/);
});

test('Sinh học 7: bảng, bước sai, xét lời', () => {
  mot('b7-cu-plant-tt5', (r) => r[1] === 'Ẩm' && r[2] === 'Đủ' && r[3] === 'Bên'); mot('b7-sg-conditions-tt6', (r) => r[1] === 'Tơi' && r[2] === 'Ẩm' && r[3] === 'Tối'); mot('b7-cr-cutting-tt5', (r) => /^2–3/.test(r[1]) && r[2] === 'Có' && r[3] === 'Ẩm tơi'); mot('b7-dl-photoperiod-tt5', (r) => r[1] === '22h–02h' && r[2] === 'Ẩm thoáng'); mot('b7-hc-graph-tt6', (r) => r[1] === 'Đường gấp' && r[2] === 'Cột');
  dem1('b7-gr-factors-tt6', (r) => n0(r[1]) > 15 && n0(r[1]) < 42); dem1('b7-db-read-tt5', (r) => r[1] === 'Đứng yên'); dem1('b7-db-rabies-tt6', (r) => !/Nằm nghỉ/.test(r[1])); dem1('b7-gr-meristem-tt5', (r) => r[1] === 'Thân to dần'); dem1('b7-rp-asexual-tt6', (r) => /Nảy chồi|Phân mảnh/.test(r[1])); dem1('b7-wb-organs-tt6', (r) => !/chậm/.test(r[1]));
  buoc({ 'b7-cu-behaviour-tt5': [1, /bẩm sinh/], 'b7-si-bee-tt6': [3, /không gọi 115/], 'b7-tr-read-tt5': [2, /Mỗi dải sáng/], 'b7-rp-flower-tt5': [4, /thành vỏ quả/] }); say('b7-ei-stages-tt6', /^Không có bước nào sai$/);
  assert.match(byId['b7-db-rabies-tt5'].explain.vi, /ít nhất 15 phút.*đi khám ngay/); assert.match(byId['b7-si-bee-tt6'].explain.vi, /gọi 115 ngay/); assert.match(byId['b7-wb-whole-tt6'].explain.vi, /gọi 115/);
});

test('câu đúng hay sai: không để đáp án lúc nào cũng là "Sai"', () => {
  const x = QS.map((q) => right(q).text.vi), d = x.filter((v) => /^(Đúng|Hợp lí),/.test(v)).length, s = x.filter((v) => /^Sai,/.test(v)).length;
  assert.ok(d >= 9 && Math.abs(d - s) <= 3, d + ' đúng, ' + s + ' sai');
});

test('TNXH 3: tính lại đáp số, giờ và tiền', () => {
  const c = bar('s3-lp-respect-tt5'), k = bar('s3-fr-kin-tt5'), h = bar('s3-st-know-tt5'), [a] = clock('s3-ca-safe-tt5'), [b] = clock('s3-mv-time-tt5'), [e] = clock('s3-mv-time-tt6'), gio = (m) => [Math.floor(m / 60), m % 60], v = D('s3-lm-tell-tt5').hang[1];
  kq({ 's3-ss-clean-tt5': sum(pic('s3-ss-clean-tt5')), 's3-lp-respect-tt5': (c[1] - c[2]) / 5, 's3-ca-join-tt5': sum(pic('s3-ca-join-tt5')) / 5, 's3-bd-picto-tt5': sum(pic('s3-bd-picto-tt5')) / 10 * 5000, 's3-lm-tell-tt5': n0(v[1]) * 2 + n0(v[2]) * 3, 's3-mv-ticket-tt5': 20000 * (2 + 1), 's3-fr-kin-tt5': k[0] + k[1], 's3-st-know-tt5': h[2] + h[3] });
  assert.match(v[0].vi, /Nhà Hồ/); assert.deepEqual(D('s3-fr-kin-tt5').cot.map((x) => /bố$/.test(x.nhan.vi)), [true, true, false, false]);
  assert.deepEqual(allNums('s3-ca-safe-tt5'), gio(a + 45)); assert.deepEqual(allNums('s3-mv-time-tt5'), [...gio(b + 80), 16]); assert.deepEqual(allNums('s3-mv-time-tt6'), [12 + 2, ...gio(e + 35)]); assert.equal(60 / 10 * 5000, 3 * 10000); say('s3-mv-ticket-tt6', /^Đúng, vừa đủ tiền mua 3 vé$/); assert.ok(90 / 3 < 50); say('s3-bd-picto-tt6', /cùng 1 tuần/);
});

test('TNXH 3: bảng và bước sai', () => {
  mot('s3-ss-safe-tt5', (r) => /cổ vũ/.test(r[1])); mot('s3-lp-groups-tt5', (r) => /Hội An|Huế/.test(r[1]) && /Đèn lồng|Nón lá/.test(r[2])); mot('s3-lp-groups-tt6', (r) => r[1] === 'Em bố' && /Rổ tre|Bình gốm/.test(r[2])); mot('s3-fr-kin-tt6', (r) => r[1] === 'Em mẹ' && r[2] === 'Tưới hoa'); mot('s3-fr-days-tt5', (r) => /tay$/.test(r[1]) && n0(r[2]) < 15);
  dem1('s3-ca-join-tt6', (r) => !/canh nóng/.test(r[1])); dem1('s3-lm-care-tt5', (r) => /Hỏi trước|Nói khẽ/.test(r[1])); dem1('s3-st-keep-tt5', (r) => !/lan can/.test(r[1]));
  buoc({ 's3-ss-safe-tt6': [2, /kính vỡ/], 's3-ca-safe-tt6': [1, /Trèo/], 's3-bd-recycle-tt5': [3, /không bóp dẹp/] });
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
  assert.deepEqual(dem, { bang: 21, day: 8, gap: 5, cot: 10, quat: 2, tranh: 3, 'dong-ho': 3 });
});
