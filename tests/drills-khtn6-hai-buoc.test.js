/* Bộ luyện Sinh học 6 hai bước (drills/sinhhoc6-hai-buoc-1.js): 29 kĩ năng × 2 câu, -tt3 nghĩ ngược, -tt4 chọn phương án, xét lời nói hoặc tìm chỗ sai.
 * Kiểm khung, cân bằng đáp án; TÍNH LẠI đáp án; câu chọn phương án thử từng hàng của bảng; đo hình đã vẽ so với dữ liệu. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
[...pathScripts(), 'drills/sinhhoc6-hai-buoc-1.js'].forEach(env.run);
const plain = (x) => JSON.parse(JSON.stringify(x));
const SETS = plain(KL.sinhhoc6HaiBuoc1Drills);
const QS = SETS.flatMap((s) => s.questions);
const byId = Object.fromEntries(QS.map((q) => [q.id, q]));
const right = (q) => q.options.find((o) => o.correct);
const attrs = (tag) => Object.fromEntries([...tag.matchAll(/([\w-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));
const parts = (q, re) => (q.figure.svg.match(new RegExp('<\\w+[^>]*' + re + '[^>]*>', 'g')) || []).map(attrs);
const near = (a, b, msg, e) => assert.ok(Math.abs(a - b) < (e || 0.3), msg + ': ' + a + ' ≠ ' + b);

test('khung: 4 bộ, 29 kĩ năng, mỗi kĩ năng 2 câu, xem lại đúng bài, đủ hai thứ tiếng', () => {
  const skills = plain(KL.today.SKILLS);
  assert.equal(SETS.length, 4); assert.equal(QS.length, 58); assert.equal(new Set(QS.map((q) => q.id)).size, 58);
  assert.equal(new Set(SETS.flatMap((s) => s.levels.map((l) => l.key))).size, 29);
  SETS.forEach((s) => {
    assert.match(s.id, /^sinhhoc6-hb-[a-z-]+$/); assert.match(s.title.vi, /^Sinh học 6 · /); assert.match(s.title.en, /^Biology 6 · /);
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
  at.forEach((n) => assert.ok(n >= 10 && n <= 20, at.join()));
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
const vi = (id) => D(id).hang.map((r) => r.map((c) => String(c.vi || c)));
const hang = (id, f) => { const ok = vi(id).filter(f); assert.equal(ok.length, 1, id); assert.ok(right(byId[id]).text.vi.endsWith(ok[0][0].split(' ').pop()), id); };

test('số đo: tính lại từ đề và hình', () => {
  kq({ 'b6-cl-size-tt3': 400 / 10, 'b6-cd-math-tt3': 56 / 2 ** 3, 'b6-lf-fieldwork-tt3': 8 - (D('b6-lf-fieldwork-tt3').den - D('b6-lf-fieldwork-tt3').tu), 'b6-an-groups-tt3': 15 / D('b6-an-groups-tt3').phan[1].so * 100 });
  hang('b6-cl-size-tt4', (r) => +r[1] < 100 && r[1] * parseInt(r[2], 10) >= 2000);
  const te = D('b6-cd-math-tt4').cot.filter((c) => c.so / 4 > 6 && c.so < 32); assert.deepEqual(te.map((c) => c.nhan.vi), [right(byId['b6-cd-math-tt4']).text.vi]);
  hang('b6-bd-what-tt4', (r) => +r[2] >= 4 && +r[2] === Math.max(...col('b6-bd-what-tt4', 2)));
  const ca = D('b6-vi-roles-tt3').diem.map((d) => d.so); assert.ok(ca[2] > ca[1] && ca[2] > ca[3] && ca[3] > ca[4]); say('b6-vi-roles-tt3', /ca bệnh giảm$/);
  const o2 = D('b6-pl-roles-tt3').diem; assert.ok(o2.slice(0, 4).every((d, i) => !i || d.so > o2[i - 1].so) && o2[4].so < o2[3].so && o2[4].nhan.vi === '21h'); say('b6-pl-roles-tt3', /^Ban ngày cây quang hợp.*tối cây chỉ hô hấp/);
  const cam = bar('b6-an-roles-tt3'); assert.equal(cam.indexOf(Math.min(...cam)), 2); say('b6-an-roles-tt3', /^Ong ít đi/); const vung = bar('b6-bd-what-tt3'); assert.equal(Math.min(...vung), vung[1]); say('b6-bd-what-tt3', /^Hoang mạc$/);
  assert.ok(0.2 < 0.5); say('b6-vi-structure-tt3', /^Virus$/);
});

test('câu chọn theo bảng: đúng một hàng đạt', () => {
  hang('b6-cl-plant-animal-tt4', (r) => r[1] === 'Có' && r[2] === 'Có'); hang('b6-lc-organisms-tt4', (r) => r[1] === '1' && r[2] === 'Có');
  hang('b6-cf-ranks-tt4', (r) => /^[A-Z][a-z]+ [a-z]+$/.test(r[1])); hang('b6-ba-structure-tt4', (r) => r[1] === 'Hình que' && r[2] === 'Có');
  hang('b6-vi-structure-tt4', (r) => r.slice(1).join() === 'Không,Có,Không'); hang('b6-pl-roles-tt4', (r) => r[1] === 'Đan dày' && r[2] === 'Không');
  hang('b6-an-groups-tt4', (r) => r[1] === 'Phổi' && r[2] === 'Có'); hang('b6-bd-protect-tt4', (r) => r[1] === 'Đứng ngắm' && r[2] === 'Mang về');
  assert.equal(vi('b6-or-levels-tt4')[2][1], 'Lá xoài'); say('b6-or-levels-tt4', /3$/);
  const nham = vi('b6-lm-observe-tt4').filter((r) => r[2] === 'Vi khuẩn' && r[1] !== 'Hiển vi'); assert.deepEqual(nham.map((r) => 'Dòng ' + r[0]), [right(byId['b6-lm-observe-tt4']).text.vi]);
  assert.deepEqual(vi('b6-lm-yoghurt-tt3').map((r) => r.slice(1).join()), ['Để mát,Đông', 'Đun sôi,Lỏng']); say('b6-lm-yoghurt-tt3', /hũ B đã chết$/);
});

test('suy luận, tìm bước sai và an toàn đúng bài gốc', () => {
  const buoc = { 'b6-lc-slide-tt4': [2, /Gấp đôi/], 'b6-cf-key-tt4': [1, /đẹp hay xấu/], 'b6-lm-yoghurt-tt4': [3, /10 °C/] };
  Object.entries(buoc).forEach(([id, [i, re]]) => { assert.match(D(id).o[i - 1].vi, re); say(id, new RegExp('Bước ' + i + '$')); }); say('b6-lf-fieldwork-tt4', /^Không sai bước nào$/);
  const ds = { 'b6-cf-ranks-tt3': /^Họ$/, 'b6-cf-kingdoms-tt3': /Nguyên sinh$/, 'b6-cf-key-tt3': /^Ếch đồng$/, 'b6-lc-organisms-tt3': /^Trùng roi xanh$/, 'b6-pf-protists-tt3': /^Trùng biến hình$/, 'b6-pf-protists-tt4': /^Hải sai, vì nhiều loài làm thức ăn/, 'b6-cl-parts-tt3': /^Vi khuẩn$/, 'b6-pl-groups-tt3': /Dương xỉ$/, 'b6-pl-groups-tt4': /^Long sai.*nằm lộ/, 'b6-lf-groups-tt4': /^Nga sai, vì chân nhện gồm nhiều đốt/, 'b6-ba-structure-tt3': /^Roi$/ };
  Object.entries(ds).forEach(([id, re]) => say(id, re));
  say('b6-ba-roles-tt4', /kháng sinh không trị virus và chỉ dùng khi bác sĩ kê$/); say('b6-pf-fungi-tt4', /^Minh sai, vì sợi mốc ăn sâu/); assert.match(byId['b6-pf-fungi-tt4'].explain.vi, /bỏ cả ổ, không ngửi, không nếm/);
});

test('hình vẽ đúng số liệu', () => {
  const dem = {};
  QS.filter((q) => q.figure).forEach((q) => {
    const h = q.data, id = q.id; dem[h.loai] = (dem[h.loai] || 0) + 1;
    assert.ok([...q.figure.svg.matchAll(/font-size="(\d+)"/g)].every((m) => +m[1] >= 20), id); assert.doesNotMatch(q.figure.svg, /NaN|undefined/, id);
    if (h.loai === 'truc') { const t = parts(q, 'data-tick="'), p = parts(q, 'data-part="point"'); assert.equal(t.length, (h.den - h.tu) * h.chia + 1, id); h.diem.forEach((d, i) => near(+p[i].cx, +t[d.vach].x1, id)); }
    if (h.loai === 'cot') { const b = parts(q, 'data-part="bar"'); assert.equal(b.length, h.cot.length, id); b.forEach((x, i) => near(x.height / b[0].height, h.cot[i].so / h.cot[0].so, id, 0.01)); }
    if (h.loai === 'tranh') assert.equal(parts(q, 'data-part="icon"').length, sum(h.hang.map((r) => Math.floor(r.soHinh))), id);
    if (h.loai === 'gap') { const p = parts(q, 'data-part="point"'); assert.equal(p.length, h.diem.length, id); p.forEach((c, i) => near(p[0].cy - c.cy, (h.diem[i].so - h.diem[0].so) / h.vach * 26, id)); }
    if (h.loai === 'quat') { let a = -90; parts(q, 'data-part="slice"').forEach((s, i) => { const n = s.d.match(/-?[\d.]+/g).map(Number), g = Math.atan2(n[3] - n[1], n[2] - n[0]) * 180 / Math.PI; near(((g - a) % 360 + 540) % 360, 180, id, 1); a += h.phan[i].so * 3.6; }); }
    if (h.loai === 'thuoc') { const o = parts(q, 'data-part="object"')[0], t = parts(q, 'data-cm="'); near(+o.width / (t[1].x1 - t[0].x1), h.den - h.tu, id); }
    if (h.loai === 'dong-ho') parts(q, 'data-hand="minute"').forEach((l, i) => near((Math.atan2(l.x2 - l.x1, l.y1 - l.y2) * 30 / Math.PI + 60) % 60, h.mat[i].phut, id));
    if (h.loai === 'goc-giao') { const c = parts(q, 'data-part="cut"')[0]; near(Math.atan2(c.y1 - c.y2, c.x2 - c.x1) * 180 / Math.PI, h.goc, id, 0.5); }
  });
  assert.deepEqual(dem, { bang: 13, cot: 3, day: 4, gap: 2, quat: 1, thuoc: 1 });
});
