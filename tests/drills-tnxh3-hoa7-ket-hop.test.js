/* Bộ luyện TNXH 3, Hoá học 7, Vật lý 7 ghép hai bài (drills/tnxh3-ket-hop-2.js, hoahoc7-ket-hop-1.js, vatly7-ket-hop-2.js): 32 + 18 + 8 kĩ năng × 2 câu.
 * Kiểm khung, cân bằng đáp án; TÍNH LẠI đáp án từ số trong hình; câu chọn phương án thử từng hàng của bảng; đo hình đã vẽ so với dữ liệu. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
[...pathScripts(), 'drills/tnxh3-ket-hop-2.js', 'drills/hoahoc7-ket-hop-1.js', 'drills/vatly7-ket-hop-2.js'].forEach(env.run);
const plain = (x) => JSON.parse(JSON.stringify(x));
const SETS = plain([...KL.tnxh3KetHop2Drills, ...KL.hoahoc7KetHop1Drills, ...KL.vatly7KetHop2Drills]);
const QS = SETS.flatMap((s) => s.questions);
const byId = Object.fromEntries(QS.map((q) => [q.id, q]));
const right = (q) => q.options.find((o) => o.correct);
const attrs = (tag) => Object.fromEntries([...tag.matchAll(/([\w-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));
const parts = (q, re) => (q.figure.svg.match(new RegExp('<\\w+[^>]*' + re + '[^>]*>', 'g')) || []).map(attrs);
const near = (a, b, msg, e) => assert.ok(Math.abs(a - b) < (e || 0.3), msg + ': ' + a + ' ≠ ' + b);

test('khung: 9 bộ, 58 kĩ năng, mỗi kĩ năng 2 câu, xem lại đúng bài, đủ hai thứ tiếng', () => {
  const skills = plain(KL.today.SKILLS);
  assert.equal(SETS.length, 9); assert.equal(QS.length, 116); assert.equal(new Set(QS.map((q) => q.id)).size, 116);
  assert.equal(new Set(SETS.flatMap((s) => s.levels.map((l) => l.key))).size, 58);
  SETS.forEach((s) => {
    assert.match(s.id, /^(tnxh3|hoahoc7|vatly7)-kh-[a-z-]+$/); assert.match(s.title.vi, /^(TNXH 3|Hoá học 7|Vật lý 7) · Ghép hai bài: /); assert.match(s.title.en, /^(Science 3|Chemistry 7|Physics 7) · Two lessons in one: /);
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
/** Phút từ mốc tối (đồng hồ kim, giờ chiều tối) sang mốc sáng hôm sau. */
const ngu = (id) => { const [a, b] = clock(id); return 24 * 60 - (a + 720) + b; };
const mm = (c) => { const [a, b] = nums(c); return a * 10 + b; };
const allNums = (id) => nums(right(byId[id]).text.vi);

test('TNXH 3: tính lại đáp số từ hình', () => {
  const p = bar('s3-sc-rub-tt5'), th = bar('s3-hm-say-no-tt6'), w = D('s3-hm-know-tt5').hang.map((h) => mm(h[1])), ab = D('s3-sr-length-tt5').duong.map((d) => sum(d.chang.map(n0)));
  const [m, l] = clock('s3-dl-time-tt5'), [x, y] = clock('s3-ss-clock-tt5');
  kq({ 's3-dn-time-tt5': ngu('s3-dn-time-tt5') / 60, 's3-dl-season-tt5': (13 * 60 + 20) - (10 * 60 + 50), 's3-sr-length-tt5': ab[1] - ab[0], 's3-sc-rub-tt5': p[3] - 2, 's3-hf-fit-tt5': D('s3-hf-fit-tt5').den * 10, 's3-hf-protect-tt5': 26 - D('s3-hf-protect-tt5').den * 10, 's3-hm-say-no-tt6': th[3] - Math.min(...th), 's3-hm-apply-tt5': ngu('s3-hm-apply-tt5') / 60 - 2, 's3-hm-know-tt6': (27 - 20) * 4, 's3-pc-count-tt5': 28 * 4, 's3-sh-hours-tt5': ngu('s3-sh-hours-tt5') / 60, 's3-rc-read-tt6': 14 * 10 - 138, 's3-dr-map-tt5': sum(D('s3-dr-map-tt5').duong[0].chang.map(n0)) });
  assert.deepEqual(allNums('s3-dl-time-tt5').slice(0, 2), [Math.floor((l + 720 - m) / 60), (l + 720 - m) % 60]); assert.deepEqual(allNums('s3-ss-clock-tt5').slice(0, 2), [Math.floor((y - x) / 60), (y - x) % 60]);
  assert.deepEqual(allNums('s3-hm-know-tt5'), [w.indexOf(Math.max(...w)) + 1, Math.max(...w) - Math.min(...w)]); assert.deepEqual(allNums('s3-rc-read-tt5'), [24 - 23 + 6, +(D('s3-rc-read-tt5').den * 10 + 46).toFixed(6)]);
  assert.deepEqual(allNums('s3-sc-storm-tt5'), [12 / 3, 2, sum(D('s3-sc-storm-tt5').duong[1].chang.map(n0))]); const [t1, t2] = D('s3-sr-length-tt6').hang.map((h) => nums(h[1])); assert.deepEqual(allNums('s3-sr-length-tt6'), [2, t1[0] * 1000 + t1[1] - t2[0]]);
  const g = col('s3-pc-table-tt5', 2).map((v, i) => v - col('s3-pc-table-tt5', 1)[i]); assert.equal(g.indexOf(Math.max(...g)), 1); say('s3-pc-table-tt5', new RegExp('^Minh, thêm ' + g[1] + ' '));
  const e = D('s3-sh-enough-tt5').hang.map((h) => [24 - n0(h[1]) + n0(h[2]), n0(h[3])]); assert.deepEqual(e.map((v) => v[0] >= 9), [true, false, true]); assert.deepEqual(allNums('s3-sh-enough-tt5'), [e[1][0], e[1][1] - Math.min(...e.map((v) => v[1]))]);
  assert.deepEqual(D('s3-sh-enough-tt6').hang.map((h) => h.soHinh * 2 >= 9), [true, true, false, false]); say('s3-sh-enough-tt6', /^1 bạn \(chỉ có An\)$/); assert.equal((6 * 60 + 15 + 24 * 60 - (9 * 60 + 30)), 20 * 60 + 45); say('s3-sh-hours-tt6', /^20 giờ 45 phút$/); assert.deepEqual(clock('s3-uw-save-tt5'), [390, 330]); say('s3-uw-save-tt5', /^Bật lúc 17 giờ 30, tắt lúc 6 giờ 30 sáng$/);
});

test('TNXH 3: bảng chỉ có một dòng đạt, tìm bước sai, xét lời bạn', () => {
  mot('s3-dn-apply-tt6', (r) => { const h = n0(r[1]), co = (h + 12) % 24; return h >= 7 && h < 21 && co >= 6 && co < 22; }); mot('s3-dr-map-tt6', (r) => r[1] === 'Sang trái' && r[2] === 'Có'); mot('s3-sr-safe-tt5', (r) => r[2] === 'Có'); mot('s3-hf-fit-tt6', (r) => r[1] === 'Trong' && r[2] === 'Bật đèn');
  mot('s3-sc-apply-tt6', (r) => r[1] === 'Lông cừu'); mot('s3-uw-use-tt5', (r) => r[1] === 'Ép từ quả'); mot('s3-hm-apply-tt6', (r) => r[2] * 4 > 100 && r[1] === 'Đá cầu'); const u = D('s3-uw-apply-tt6').hang.find((r) => /Trồng cây/.test(r[2].vi)); assert.equal(u[0].vi, 'Trên'); say('s3-uw-apply-tt6', /^Phương bắc, tới Rừng cây/);
  Object.entries({ 's3-dr-apply-tt6': [4, /sau lưng/], 's3-st-apply-tt5': [3, /hơi nước/], 's3-uw-save-tt6': [1, /12 giờ/], 's3-hm-say-no-tt5': [2, /băng ngang/] }).forEach(([id, [k, re]]) => { say(id, new RegExp('^Bước ' + k + '\\b')); assert.match(D(id).o[k - 1].vi, re, id); }); say('s3-sr-safe-tt6', /^Không có bước nào sai/);
  Object.entries({ 's3-dn-spin-tt6': 0, 's3-dn-time-tt6': 1, 's3-ss-clock-tt6': 1, 's3-dr-four-tt6': 1, 's3-uw-use-tt6': 1, 's3-hf-protect-tt6': 0, 's3-pc-table-tt6': 0, 's3-st-three-tt6': 0, 's3-sc-storm-tt6': 0 }).forEach(([id, d]) => say(id, d ? /đúng/i : /sai/i));
  say('s3-ss-shadow-tt5', /^Cốc 1, vì đang ở ngoài nắng$/); say('s3-dr-four-tt5', /^Phương nam$/); say('s3-dr-apply-tt5', /trái/); say('s3-dl-season-tt6', /^Mùa đông; .*phương đông$/);
});

const AMU = { H: 1, C: 12, N: 14, O: 16, Mg: 24, Al: 27, P: 31, S: 32, Ca: 40, Fe: 56, Cu: 64 };
const SUB = '₀₁₂₃₄₅₆₇₈₉';
const dem2 = (f) => [...f.matchAll(/([A-Z][a-z]?)([₀-₉]*)/g)].map((x) => [x[1], x[2] ? +[...x[2]].map((c) => SUB.indexOf(c)).join('') : 1]);
const khoi = (f) => sum(dem2(f).map(([k, n]) => AMU[k] * n));
const toiGian = (f, va, vb) => { const [[, a], [, b]] = dem2(f); return a * va === b * vb && !(a % 2 === 0 && b % 2 === 0); };

test('Hoá học 7: tính lại đáp số, công thức đúng quy tắc hoá trị', () => {
  kq({ 'c7-atom-mass-tt5': khoi('CS₂'), 'c7-element-table-tt5': 25 * 0.16, 'c7-npk-mass-tt5': Math.round(40 * 0.15 * 78 / 94), 'c7-bond-share-tt5': (8 - bar('c7-bond-share-tt5')[1]), 'c7-bond-ion-tt5': col('c7-bond-ion-tt5', 1)[1] - 2, 'c7-mass-percent-tt5': 40 * D('c7-mass-percent-tt5').phan[0].so / 100 });
  Object.entries({ 'c7-substance-tt5': ['Al₂S₃', 3, 2], 'c7-formula-write-ratio-tt5': ['NO₂', 4, 2] }).forEach(([id, [f, a, b]]) => { assert.ok(toiGian(f, a, b), id); ['vi', 'en'].forEach((g) => assert.ok(right(byId[id]).text[g].startsWith(f) && right(byId[id]).text[g].endsWith(khoi(f) + ' amu'), id)); });
  assert.ok(toiGian('Al₂O₃', 3, 2)); say('c7-element-id-tt5', /^Al₂O₃$/); assert.ok(toiGian('Na₂S', 1, 2)); say('c7-formula-build-tt5', /^Na₂S$/); assert.equal((142 - 5 * 16) / 2, AMU.P); say('c7-valence-from-formula-tt5', /^Hoá trị V .* 31 amu$/); assert.equal(khoi('SO₂'), 2 * AMU.S); say('c7-mass-percent-tt6', /^Lan đúng/); assert.equal(50 * 0.08, 4); say('c7-npk-mass-tt6', /4 kg.*P₂O₅$/); say('c7-valence-read-tt5', /^Hoá trị II và còn 4 /);
  const m = D('c7-atom-mass-tt6').hang.map((r) => [+r[1], +r[1] + +r[2]]), cap = []; m.forEach((a, i) => m.slice(i + 1).forEach((b, k) => { if (a[1] === b[1] && a[0] !== b[0]) cap.push([i, i + 1 + k]); })); assert.deepEqual(cap, [[1, 2]]); say('c7-atom-mass-tt6', /B và nguyên tử C$/);
});

test('Hoá học 7: bảng chỉ có một dòng đạt, bước sai', () => {
  mot('c7-atom-parts-tt5', (r) => +r[1] === 12 && r[1] - r[3] === 2); mot('c7-formula-write-ratio-tt6', (r) => toiGian(r[1], 2, 2) && Math.abs(n0(r[2]) - 100 * 32 / khoi(r[1])) < 0.1); mot('c7-substance-tt6', (r) => dem2(r[1]).length === 2); mot('c7-substance-properties-tt5', (r) => n0(r[1]) > 500 && r[2] === 'Có'); mot('c7-bond-model-tt5', (r) => !/, I?IA$/.test(r[1]) && !/, I?IA$/.test(r[2]));
  const V = { Na: 1, Mg: 2, Ca: 2, Cl: 1, O: 2 }; mot('c7-formula-check-error-tt6', (r) => { const [a, b] = dem2(r[0]); return toiGian(r[0], V[a[0]], V[b[0]]) && /ion/.test(r[1]); }); const I = { I: 1, II: 2, III: 3 }; mot('c7-valence-read-tt6', (r) => { const [a, b] = dem2(r[1]); return a[1] * I[r[2].match(/\((I+)\)/)[1]] !== b[1] * 2; });
  Object.entries({ 'c7-element-table-tt6': [2, /19 \+ 9 = 28/], 'c7-bond-model-tt6': [3, /cộng hoá trị/], 'c7-formula-build-tt6': [4, /= 72/], 'c7-formula-check-error-tt5': [1, /Al\(II\), O\(III\)/] }).forEach(([id, [k, re]]) => { say(id, new RegExp('^Bước ' + k + '$')); assert.match(D(id).o[k - 1].vi, re, id); });
});

test('Vật lý 7: số ghim theo số vòng, cực từ, tam giác, bước sai', () => {
  const k = (id, n) => (D(id).cot || D(id).diem)[0].so / n, r = D('p7-et-ratio-tt5').diem; r.forEach((d) => assert.equal(d.so / n0(d.nhan), 0.3));
  kq({ 'p7-em-design-tt5': k('p7-em-design-tt5', 20) * 30 * 2, 'p7-et-ratio-tt5': 15 / 0.3 * 4 }); assert.equal(6 / 30 * 45, 9); say('p7-em-poles-tt6', /^Bình đúng.*9 ghim$/);
  mot('p7-em-design-tt6', (h) => h[2] === 'Sắt non'); mot('p7-cw-compass-tt5', (h) => /gỗ/.test(h[1])); const t = D('p7-magnet-poles-tt5').hang.map((h) => [n0(h[1]), h[2].vi]); assert.deepEqual(t.map((x) => x[0] > 1), [true, true, false, false]); assert.equal(t[0][1], 'Rơi hết'); assert.match(t[1][1], /^Còn/); say('p7-magnet-poles-tt5', /^Thanh 1 là sắt non, Thanh 2 là thép cứng$/);
  const g = D('p7-et-limits-tt6').diem.map((d) => d.so); assert.ok(g[4] - g[2] < g[2] - g[0]); say('p7-et-limits-tt6', /gần bão hoà/); say('p7-et-limits-tt5', /^Bước 2$/); assert.match(D('p7-et-limits-tt5').o[1].vi, /6 pin/); say('p7-magnet-field-tt6', /^Không bước nào sai/);
  assert.ok(500 - 400 < 700 && 700 < 400 + 500); say('p7-cw-triangle-tt5', /^AC có thể dài 700 m; ngắt điện/); const c = D('p7-cw-triangle-tt6').canh; assert.equal((c[0] + c[1] - c[2]) * 100, 200); say('p7-cw-triangle-tt6', /200 m nhưng sai/); say('p7-em-poles-tt5', /^Đẩy nhau.*\(S\)$/);
});

test('chính tả tiếng Anh: không còn "evapourate" trong mọi bộ luyện', () => {
  const fs = require('node:fs'), path = require('node:path'), dir = path.join(__dirname, '../drills');
  fs.readdirSync(dir).filter((f) => f.endsWith('.js')).forEach((f) => assert.doesNotMatch(fs.readFileSync(path.join(dir, f), 'utf8'), /vapourat/i, f));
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
  assert.deepEqual(dem, { bang: 30, cot: 6, day: 11, quat: 2, 'dong-ho': 7, duong: 3, thuoc: 3, tranh: 1, gap: 2, 'tam-giac': 2 });
});
