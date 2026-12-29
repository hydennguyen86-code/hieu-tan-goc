/* Bộ luyện Hoá học 7 và Vật lý 7 hai bước (drills/hoahoc7-hai-buoc-1.js, vatly7-hai-buoc-2.js): 24 kĩ năng × 2 câu.
 * Kiểm khung, cân bằng đáp án; thử quy tắc hoá trị, khối lượng và số ảnh bằng phép tính; mỗi bảng chỉ một dòng đạt; đo hình đã vẽ. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
[...pathScripts(), 'drills/hoahoc7-hai-buoc-1.js', 'drills/vatly7-hai-buoc-2.js'].forEach(env.run);
const plain = (x) => JSON.parse(JSON.stringify(x));
const SETS = [...plain(KL.hoahoc7HaiBuoc1Drills), ...plain(KL.vatly7HaiBuoc2Drills)];
const QS = SETS.flatMap((s) => s.questions);
const byId = Object.fromEntries(QS.map((q) => [q.id, q]));
const right = (q) => q.options.find((o) => o.correct);
const attrs = (tag) => Object.fromEntries([...tag.matchAll(/([\w-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));
const parts = (q, re) => (q.figure.svg.match(new RegExp('<\\w+[^>]*' + re + '[^>]*>', 'g')) || []).map(attrs);
const near = (a, b, msg, e) => assert.ok(Math.abs(a - b) < (e || 0.3), msg + ': ' + a + ' ≠ ' + b);

test('khung: 4 bộ, 24 kĩ năng, mỗi kĩ năng 2 câu, xem lại đúng bài, đủ hai thứ tiếng', () => {
  const skills = plain(KL.today.SKILLS);
  assert.equal(SETS.length, 4); assert.equal(QS.length, 48); assert.equal(new Set(QS.map((q) => q.id)).size, 48);
  assert.equal(new Set(SETS.flatMap((s) => s.levels.map((l) => l.key))).size, 24);
  SETS.forEach((s) => {
    assert.match(s.id, /^(hoahoc7|vatly7)-hb-[a-z-]+$/); assert.match(s.title.vi, /^(Hoá học|Vật lý) 7 · /); assert.match(s.title.en, /^(Chemistry|Physics) 7 · /);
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
  at.forEach((n) => assert.ok(n >= 8 && n <= 16, at.join()));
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

/** Công thức hoá học: đếm nguyên tử, kiểm quy tắc hoá trị, tính khối lượng phân tử. */
const chi = (s) => +[...s].map((c) => '₀₁₂₃₄₅₆₇₈₉'.indexOf(c)).join('') || 1;
const dem = (ct) => { const o = {}; const di = (s, k) => [...s.matchAll(/\(([^)]+)\)([₀-₉]*)|([A-Z][a-z]?)([₀-₉]*)/g)].forEach((m) => { if (m[1]) di(m[1], k * chi(m[2])); else o[m[3]] = (o[m[3]] || 0) + k * chi(m[4]); }); di(ct, 1); return o; };
const HT = { Na: 1, Mg: 2, Al: 3, Zn: 2, O: 2, Cl: 1, Si: 4, P: 3, Fe: 3, Ca: 2, N: 3, F: 1, H: 1 }, KL_NT = { H: 1, C: 12, N: 14, O: 16, S: 32, Fe: 56, Cu: 64 };
const can = (ct, ht) => { const [[a, x], [b, y]] = Object.entries(dem(ct)); return x * (ht || HT)[a] === y * (ht || HT)[b]; };
const toi = (ct) => { const [x, y] = Object.values(dem(ct)); let a = x, b = y; while (b) [a, b] = [b, a % b]; return a === 1; };
const khoi = (ct) => sum(Object.entries(dem(ct)).map(([k, n]) => n * KL_NT[k]));
const la = (id, s) => assert.ok(right(byId[id]).text.vi.includes(s), id + ' ' + s);

test('nguyên tử, bảng tuần hoàn, nhãn phân bón: tính lại', () => {
  const [, O, Sx] = bar('c7-atom-mass-tt3'), pr = bar('c7-element-table-tt3')[3] - 1;
  kq({ 'c7-atom-parts-tt3': (34 - 1) / 3, 'c7-atom-mass-tt3': (80 - Sx) / O, 'c7-element-table-tt3': 31 - pr, 'c7-npk-mass-tt3': 9 / 0.15, 'c7-element-id-tt4': Object.keys(dem('NaHCO₃')).length });
  la('c7-atom-parts-tt4', '+' + (12 - 10));
  const cap = (id, dat) => { const h = D(id).hang, r = []; h.forEach((a, i) => h.slice(i + 1).forEach((b) => { if (dat(a, b)) r.push([a[0].vi || a[0], b[0].vi || b[0]]); })); assert.equal(r.length, 1, id); r[0].forEach((x) => la(id, x)); };
  const n = (c) => nums(c)[0], v = (c) => c.vi || c;
  cap('c7-atom-mass-tt4', (a, b) => n(a[1]) === n(b[1]) && Math.abs(n(a[1]) + n(a[2]) - n(b[1]) - n(b[2])) === 2);
  cap('c7-element-id-tt3', (a, b) => n(a[1]) === n(b[1])); la('c7-element-id-tt3', 'Na');
  cap('c7-table-layout-tt4', (a, b) => v(a[2]) === v(b[2]) && v(a[2]) === 'IA'); say('c7-table-layout-tt3', /2, 8, 2 và có 12 proton/);
  const kl = D('c7-element-table-tt4').hang.filter((r) => v(r[3]) === 'K.loại' && n(r[2]) - n(r[1]) > n(r[1])); assert.equal(kl.length, 1); la('c7-element-table-tt4', v(kl[0][0]));
  const bao = D('c7-npk-element-tt3').hang, mx = Math.max(...bao.map((r) => n(r[1]))), dat = bao.filter((r) => n(r[1]) === mx && n(r[3]) > n(r[2])); assert.equal(dat.length, 1); la('c7-npk-element-tt3', v(dat[0][0]));
  const dam = D('c7-npk-mass-tt4').hang.map((r) => n(r[1]) * +v(r[2]).split('-')[0] / 100); assert.deepEqual(dam, [5, 6]); say('c7-npk-mass-tt4', /^Bao 2 nhiều hơn 1 kg$/);
  assert.equal(sum(D('c7-npk-element-tt4').phan.map((p) => p.so)), 100); say('c7-npk-element-tt4', /^P₂O₅ và K₂O .* thân lá$/);
});

test('phân tử và liên kết', () => {
  kq({ 'c7-substance-tt3': 30 - 2 * 12, 'c7-bond-share-tt3': 4, 'c7-bond-share-tt4': (2 * 6 + 2 - (2 * 4)) / 2, 'c7-bond-ion-tt3': 2 + 8 + 2 }); assert.equal(khoi('C₂H₆'), 30);
  const ion = D('c7-substance-properties-tt3').hang.filter((r) => nums(r[1])[0] > 500 && r[3].vi === 'Có'); assert.equal(ion.length, 1); la('c7-substance-properties-tt3', ion[0][0].vi);
  say('c7-bond-model-tt3', /^Hai nguyên tử K .* 1 electron cho 1 nguyên tử O$/); say('c7-bond-model-tt4', /dùng chung .* cộng hoá trị$/); say('c7-bond-ion-tt4', /Al³⁺ và ba ion âm F⁻/); say('c7-substance-tt4', /^Minh sai .* hỗn hợp/); say('c7-substance-properties-tt4', /không di chuyển tự do/);
});

test('hoá trị và công thức: thử quy tắc hoá trị cho từng công thức', () => {
  const v = (c) => c.vi || c;
  assert.ok(can('SO₂', { S: 4, O: 2 }) && can('SF₆', { S: 6, F: 1 })); la('c7-valence-read-tt3', 'IV và VI'); assert.ok(can('N₂O₃')); la('c7-valence-read-tt4', 'N(III)');
  [['c7-formula-build-tt3', 'SiO₂'], ['c7-formula-write-ratio-tt3', 'Ca₃N₂'], ['c7-formula-write-ratio-tt4', 'P₂O₃']].forEach(([id, ct]) => { la(id, ct); assert.ok(can(ct) && toi(ct), id); });
  ['c7-formula-build-tt3', 'c7-formula-write-ratio-tt4'].forEach((id) => assert.equal(byId[id].options.filter((o) => can(o.text.vi) && toi(o.text.vi)).length, 1, id));
  const the = D('c7-formula-build-tt4').hang.filter((r) => can(v(r[1])) && nums(r[2])[0] === khoi(v(r[1]))); assert.equal(the.length, 1); la('c7-formula-build-tt4', v(the[0][0]));
  kq({ 'c7-mass-percent-tt3': 12 / 0.4, 'c7-mass-percent-tt4': 9 / 0.2 - 9, 'c7-formula-write-ratio-tt3': 120 / 2 * 3 });
  assert.deepEqual(D('c7-mass-percent-tt3').phan.map((p) => p.so), [32 / khoi('SO₃') * 100, 48 / khoi('SO₃') * 100]); assert.deepEqual(D('c7-mass-percent-tt4').phan.map((p) => p.so), [80, 20]); assert.equal(khoi('CuO'), 80);
  assert.ok(can('XCl₄', { X: 4, Cl: 1 }) && can('XO₂', { X: 4, O: 2 })); say('c7-valence-from-formula-tt3', /^XCl₄$/);
  const ba = D('c7-valence-from-formula-tt4').hang.map((r) => v(r[0])).filter((ct) => { const [[, x], [b, y]] = Object.entries(dem(ct)); return y * HT[b] / x === 3; }); assert.deepEqual(ba, ['Al₂O₃', 'NH₃']); ba.forEach((ct) => la('c7-valence-from-formula-tt4', ct));
  const chua = D('c7-formula-check-error-tt3').hang.filter((r) => { assert.ok(can(v(r[1])), v(r[1])); return !toi(v(r[1])); }); assert.equal(chua.length, 1); la('c7-formula-check-error-tt3', v(chua[0][0])); la('c7-formula-check-error-tt3', 'MgO');
  const sai = D('c7-formula-check-error-tt4').hang.filter((r) => { assert.ok(!can(v(r[1])), v(r[1])); return !can(v(r[2])); }); assert.equal(sai.length, 1); la('c7-formula-check-error-tt4', v(sai[0][0])); assert.ok(can('MgCl₂')); la('c7-formula-check-error-tt4', 'MgCl₂');
});

test('gương, vùng mù, nam châm', () => {
  const anh = (g) => 360 / g - 1, o = bar('p7-ma-count-tt4');
  kq({ 'p7-ma-count-tt3': 60 - 360 / (anh(60) + 4 + 1), 'p7-tb-cone-tt3': 60 * 180 / 20 }); assert.equal(o[1], anh(60)); assert.equal(o[1] - o[o.indexOf(anh(90))], 2); say('p7-ma-count-tt4', /^Ống 2 .* 2 ảnh$/);
  say('p7-ma-flip-tt3', /^Không bị đảo vì phản xạ 2 lần/); say('p7-ma-flip-tt4', /2 lần \(chẵn\) hiện xuôi/); say('p7-tb-cone-tt4', /^Xe P/); say('p7-tb-safe-tt3', /^Vị trí C/); say('p7-tb-safe-tt4', /vùng mù, phải ra xa xe/);
  assert.deepEqual(D('p7-magnet-poles-tt3').hang.map((r) => r.slice(1).map((c) => c.vi)), [['Hút', 'Đẩy'], ['Hút', 'Hút'], ['Không hút', 'Không hút']]); say('p7-magnet-poles-tt3', /^A là nam châm, B là sắt/);
  assert.deepEqual(col('p7-magnet-field-tt4', 1), [20, 20, 55, 20]); say('p7-magnet-field-tt4', /cửa sắt không đáng tin/); say('p7-magnet-poles-tt4', /^P là nam châm, vì lực từ ở giữa/); say('p7-magnet-field-tt3', /^Đầu bên trái là cực Bắc/);
  QS.forEach((q) => assert.doesNotMatch(q.prompt.en + q.explain.en, /assumed/, q.id));
});

test('hình vẽ đúng số liệu', () => {
  const PT = (s) => s.split(' ').map((p) => p.split(',').map(Number)), dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
  const angle = (a, b, c) => Math.acos(((b[0] - a[0]) * (c[0] - a[0]) + (b[1] - a[1]) * (c[1] - a[1])) / dist(a, b) / dist(a, c)) * 180 / Math.PI;
  const huong = (l) => (Math.atan2(l.y1 - l.y2, l.x2 - l.x1) * 180 / Math.PI + 360) % 180;
  const dem = {};
  QS.filter((q) => q.figure).forEach((q) => {
    const h = q.data, id = q.id; dem[h.loai] = (dem[h.loai] || 0) + 1;
    assert.ok([...q.figure.svg.matchAll(/font-size="(\d+)"/g)].every((m) => +m[1] >= 20), id); assert.doesNotMatch(q.figure.svg, /NaN|undefined/, id);
    if (h.loai === 'truc') { const t = parts(q, 'data-tick="'), p = parts(q, 'data-part="point"'); assert.equal(t.length, (h.den - h.tu) * h.chia + 1, id); h.diem.forEach((d, i) => near(+p[i].cx, +t[d.vach].x1, id)); }
    if (h.loai === 'cot') parts(q, 'data-part="bar"').forEach((b, i) => near(+b.height, h.cot[i].so / h.vach * 26, id));
    if (h.loai === 'gap') { const p = parts(q, 'data-part="point"'); assert.equal(p.length, h.diem.length, id); p.forEach((c, i) => near(p[0].cy - c.cy, (h.diem[i].so - h.diem[0].so) / h.vach * 26, id)); }
    if (h.loai === 'quat') { let a = -90; parts(q, 'data-part="slice"').forEach((s, i) => { const n = s.d.match(/-?[\d.]+/g).map(Number), g = Math.atan2(n[3] - n[1], n[2] - n[0]) * 180 / Math.PI; near(((g - a) % 360 + 540) % 360, 180, id, 1); a += h.phan[i].so * 3.6; }); }
    if (h.loai === 'thuoc') { const o = parts(q, 'data-part="object"')[0], t = parts(q, 'data-cm="'); near(+o.width / (t[1].x1 - t[0].x1), h.den - h.tu, id); }
    if (h.loai === 'tam-giac') { const [A, B, C] = PT(parts(q, 'data-part="triangle"')[0].points), k = dist(B, C) / h.canh[1]; near(dist(A, B) / k, h.canh[0], id); near(dist(A, C) / k, h.canh[2], id); }
    if (h.loai === 'tam-giac-goc') { const [A, B, C] = PT(parts(q, 'data-part="triangle"')[0].points); near(angle(A, B, C), h.goc[0], id, 0.5); near(angle(B, A, C), h.goc[1], id, 0.5); }
    if (h.loai === 'goc-giao') near(huong(parts(q, 'data-part="cut"')[0]), h.goc, id, 0.5);
    if (h.loai === 'hai-duong') { const l = parts(q, 'data-part="line"'), c = huong(parts(q, 'data-part="cut"')[0]); near(c - huong(l[0]), h.goc, id, 0.5); near((c - huong(l[1]) + 180) % 180, h.goc2 || h.goc, id, 0.5); }
  });
  assert.deepEqual(dem, { day: 5, cot: 4, bang: 18, quat: 3 });
});
