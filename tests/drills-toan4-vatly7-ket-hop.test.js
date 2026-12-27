/* Bộ luyện Vật lý 7, Toán 4 ghép hai bài (drills/vatly7-ket-hop-3.js, toan4-ket-hop-1.js): 6 + 29 kĩ năng × 2 câu.
 * Kiểm khung, cân bằng đáp án; TÍNH LẠI đáp án từ số trong hình; câu chọn phương án thử từng hàng của bảng; đo hình đã vẽ so với dữ liệu. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
[...pathScripts(), 'drills/vatly7-ket-hop-3.js', 'drills/toan4-ket-hop-1.js'].forEach(env.run);
const plain = (x) => JSON.parse(JSON.stringify(x));
const SETS = plain([...KL.vatly7KetHop3Drills, ...KL.toan4KetHop1Drills]);
const QS = SETS.flatMap((s) => s.questions);
const byId = Object.fromEntries(QS.map((q) => [q.id, q]));
const right = (q) => q.options.find((o) => o.correct);
const attrs = (tag) => Object.fromEntries([...tag.matchAll(/([\w-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));
const parts = (q, re) => (q.figure.svg.match(new RegExp('<\\w+[^>]*' + re + '[^>]*>', 'g')) || []).map(attrs);
const near = (a, b, msg, e) => assert.ok(Math.abs(a - b) < (e || 0.3), msg + ': ' + a + ' ≠ ' + b);

test('khung: 5 bộ, 35 kĩ năng, mỗi kĩ năng 2 câu, xem lại đúng bài, đủ hai thứ tiếng', () => {
  const skills = plain(KL.today.SKILLS);
  assert.equal(SETS.length, 5); assert.equal(QS.length, 70); assert.equal(new Set(QS.map((q) => q.id)).size, 70);
  assert.equal(new Set(SETS.flatMap((s) => s.levels.map((l) => l.key))).size, 35);
  SETS.forEach((s) => {
    assert.match(s.id, /^(toan4|vatly7)-kh-[a-z-]+$/); assert.match(s.title.vi, /^(Toán 4|Vật lý 7) · Ghép hai bài: /); assert.match(s.title.en, /^(Maths 4|Physics 7) · Two lessons in one: /);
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
  at.forEach((n) => assert.ok(n >= 14 && n <= 21, at.join()));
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

const tb = (a) => sum(a) / a.length;
/** Đổi "2 tấn 3 tạ", "345 yến", "3 250 kg" ra ki-lô-gam. */
const kg = (c) => sum([...String(c.vi || c).matchAll(/(\d+(?: \d{3})*) (tấn|tạ|yến|kg)/g)].map((m) => +m[1].replace(/ /g, '') * { 'tấn': 1000, 'tạ': 100, 'yến': 10, kg: 1 }[m[2]]));
const tron = (x, h) => Math.round(x / h) * h;

test('Vật lý 7: tính lại đáp số từ hình', () => {
  const g = so('p7-er-compute-tt5');
  kq({ 'p7-method-data-tt5': 360 / tb(col('p7-method-data-tt5', 1)) * 900, 'p7-er-angle-tt5': tb([6, 8, 7]), 'p7-er-compute-tt5': 360 / Math.min(...g) * 1300 });
  assert.equal(D('p7-er-compute-tt5').diem[g.indexOf(Math.min(...g))].nhan.vi, '12h00');
  assert.equal(tb(bar('p7-method-data-tt6')), 20 * 300 / 50); say('p7-method-data-tt6', /^Sai, trung bình ba lần là 120 cm/);
  mot('p7-tb-cone-tt5', (r) => n0(r[1]) >= 16 * 200 / 40 && r[2] === '1 mm'); mot('p7-tb-safe-tt5', (r) => r[1] === 'Tắt máy' && /^Cọc/.test(r[2]));
  buoc({ 'p7-method-plan-tt5': [1, /nghiêng/], 'p7-tb-cone-tt6': [3, /đo 1 lần/] });
  near(tb([3.8, 4.1, 4.1]), 4, 'trung bình', 1e-9); say('p7-tb-safe-tt6', /^Sai, em bé thấp hơn cọc/); assert.match(byId['p7-tb-safe-tt6'].explain.vi, /Đừng đứng gần đầu xe tải/);
});

test('Toán 4: tính lại đáp số', () => {
  const o = (id) => { const s = D(id).dong.join(''); return [s.split('#').length - 1, s.length]; }, ps = (id, a, b) => assert.deepEqual(allNums(id).slice(0, 2), [a, b], id);
  const [t, all] = o('m4-fr-def-tt5'), [t2, all2] = o('m4-fr-def-tt6'); ps('m4-fr-def-tt5', (t + 2) / 2, all); ps('m4-fr-def-tt6', t2 / 3, all2); ps('m4-fr-rel-tt5', (8 - 2) / 2, 5); ps('m4-fr-apply-tt5', 3, 4 + 1); say('m4-fr-rel-tt6', /^Đúng, vì có 4 chiếc/); say('m4-fr-apply-tt6', /^Đúng, vì Hà tô 6 phần/);
  const p = pic('m4-sd-spot-tt5'), sua = bar('m4-av-apply-tt5'), g3 = clock('m4-an-apply-tt5')[0] / 2;
  assert.deepEqual([clock('m4-an-kinds-tt6')[0] / 2, (180 - 40) / 2], [180, 70]); say('m4-an-kinds-tt6', /^Góc nhọn$/); assert.equal(60 * 2 - 25, 95); say('m4-an-kinds-tt5', /^Góc tù$/);
  kq({ 'm4-an-apply-tt5': g3 / 3 * 2, 'm4-an-meas-tt5': tb([75 - 15, 50, 70]), 'm4-bn-read-tt5': 600000, 'm4-bn-apply-tt5': 24 * 50000, 'm4-ex-val-tt5': tron(12000 * 4 + 48600, 10000), 'm4-ex-form-tt5': (34 + 8) / 2 * 4, 'm4-ex-apply-tt5': (35 + 18) * 12, 'm4-ex-apply-tt6': sum(bar('m4-ex-apply-tt6')) / 15, 'm4-fg-gaps-tt5': 15 * 14, 'm4-fg-length-tt5': 9 * 12 + 8 * 6 + 30, 'm4-sd-find-tt5': (42 * 2 + 12) / 2, 'm4-sd-spot-tt5': (p[0] - p[1]) / 2, 'm4-x2-method-tt5': 32 * 25, 'm4-x2-apply-tt5': tb(bar('m4-x2-apply-tt5')) * 13, 'm4-d2-apply-tt5': 1440 / 36, 'm4-av-find-tt5': tb(D('m4-av-find-tt5').hang.map((r) => kg(r[1]))) / 100, 'm4-av-apply-tt5': 448 / tb(sua), 'm4-av-apply-tt6': (25 * 4 - 18 - 22 + 8) / 2, 'm4-ms-convert-tt5': (8 * 3 + 6) * 100, 'm4-ms-compare-tt6': tb(pic('m4-ms-compare-tt6')) * 100, 'm4-ct-span-tt5': (240 + 30) / 2, 'm4-ct-span-tt6': tb([120, 100, 140]), 'm4-cr-round-tt5': tron(1500 * 24, 10000), 'm4-cr-round-tt6': tron(tb(bar('m4-cr-round-tt6')), 10000), 'm4-cr-apply-tt5': tron(3540000, 100000) / 1000 % 1000 });
  assert.equal(String(kg('2 tấn 4 tạ 5 kg'))[1], '4'); say('m4-bn-build-tt5', /^Hàng trăm$/);
  assert.equal(kg('2 tấn 5 tạ') + 45 * 80 - 6000, 100); say('m4-ms-compare-tt5', /quá tải 1 tạ$/); assert.equal(Math.ceil((1844 + 4 * 12) / 100), 19); say('m4-ct-which-tt5', /^Thế kỉ XIX$/);
});

test('Toán 4: bảng có đúng một dòng đạt, bước sai, xét lời', () => {
  mot('m4-bn-build-tt6', (r) => String(Math.floor(n0(r[1]) / 1000) % 1000).includes('7') && tron(n0(r[1]), 1e6) === 5e6); mot('m4-bn-apply-tt6', (r) => n0(r[1]) / 15 === 120000);
  mot('m4-ex-form-tt6', (r) => (n0(r[1]) + n0(r[2])) * 2 < 110 && n0(r[1]) * n0(r[2]) === 672); mot('m4-sd-spot-tt6', (r) => n0(r[1]) === 76 && n0(r[2]) === 10);
  mot('m4-d2-trial-tt5', (r) => { const [a, b] = nums(r[1]); return tron(b, 10) === 40 && a / b === 7; }); mot('m4-d2-apply-tt6', (r) => n0(r[1]) * 25 === 1200); mot('m4-ms-convert-tt6', (r) => kg(r[1]) > 2000 && tron(kg(r[1]), 1000) === 2000);
  mot('m4-cr-cmp-tt6', (r) => n0(r[1]) > 2.5e6 && Math.floor(n0(r[1]) / 1e4) % 10 === 6);
  const c = D('m4-cr-cmp-tt5').hang.map((r) => [kg(r[1]), r[0].vi]).sort((a, b) => b[0] - a[0]); assert.ok(right(byId['m4-cr-cmp-tt5']).text.vi.includes(c[1][1]));
  buoc({ 'm4-an-meas-tt6': [1, /a \+ b/], 'm4-fg-length-tt6': [2, /13 × 5/], 'm4-x2-method-tt6': [3, /1 000$/], 'm4-d2-trial-tt6': [1, /350$/] });
  assert.equal(324 / 18, 18); assert.equal(28 * 32, 896); say('m4-fg-gaps-tt6', /^Đúng/); say('m4-x2-apply-tt6', /^Đúng/); say('m4-sd-find-tt6', /^Sai/); say('m4-av-find-tt6', /chia 4 được 12 kg$/); say('m4-ct-which-tt6', /^Đúng/); say('m4-cr-apply-tt6', /^Sai.*thế kỉ XX/); say('m4-an-apply-tt6', /^Đúng.*35°/); say('m4-bn-read-tt6', /3 060 000 .*3 000 000$/); say('m4-ex-val-tt6', /^Sai, vì thiếu dấu ngoặc/);
});

test('câu đúng hay sai: không để đáp án lúc nào cũng là "Sai"', () => {
  const x = QS.map((q) => right(q).text.vi), d = x.filter((v) => /^Đúng,/.test(v)).length, s = x.filter((v) => /^Sai,/.test(v)).length;
  assert.ok(d >= 7 && Math.abs(d - s) <= 3, d + ' đúng, ' + s + ' sai');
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
  assert.deepEqual(dem, { day: 6, bang: 13, cot: 5, gap: 1, luoi: 2, 'dong-ho': 2, tranh: 2 });
});
