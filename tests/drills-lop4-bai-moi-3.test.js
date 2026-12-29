/* Bộ luyện cho bốn bài lớp 4 mới (drills/toan4-, khoahoc4-bai-moi-3.js): 8 kĩ năng × 4 câu, 4 đáp án.
 * Kiểm khung, cân bằng đáp án; TÍNH LẠI đáp án từ số trong đề và dữ liệu của hình bằng cách độc lập, mỗi đáp án sai là một lỗi có tên. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
const F = ['toan4-bai-moi-3', 'khoahoc4-bai-moi-3'];
[...pathScripts(), ...F.map((f) => 'drills/' + f + '.js')].forEach(env.run);
const plain = (x) => JSON.parse(JSON.stringify(x));
const SETS = plain([KL.toan4BaiMoi3Drills, KL.khoahoc4BaiMoi3Drills].flat());
const QS = SETS.flatMap((s) => s.questions);
const byId = Object.fromEntries(QS.map((q) => [q.id, q]));
const right = (q) => q.options.find((o) => o.correct);
const wrong = (q) => q.options.filter((o) => !o.correct);
const say = (id) => right(byId[id]).text.vi;
const D = (id) => byId[id].data;
test('khung: 4 bộ, 8 kĩ năng, mỗi kĩ năng 4 câu, xem lại đúng bài, đủ hai thứ tiếng', () => {
  const skills = plain(KL.today.SKILLS).filter((s) => /^(m4-mf|s4-fc|s4-kh|s4-fu)-/.test(s.id));
  assert.equal(SETS.length, 4); assert.equal(new Set(QS.map((q) => q.id)).size, 32); assert.equal(skills.length, 8);
  assert.deepEqual(SETS.flatMap((s) => s.levels.map((l) => l.key)).sort(), skills.map((s) => s.id).sort());
  SETS.forEach((s) => s.levels.forEach((l) => {
    const qs = s.questions.filter((q) => q.level === l.key);
    assert.deepEqual(qs.map((q) => q.id), ['de1', 'de2', 'tt1', 'tt2'].map((k) => l.key + '-' + k)); assert.equal(l.count, 4);
    qs.forEach((q) => assert.equal(q.review, skills.find((x) => x.id === l.key).lesson, q.id));
  }));
  QS.forEach((q) => {
    assert.equal(q.options.length, 4, q.id); assert.equal(q.options.filter((o) => o.correct).length, 1, q.id);
    ['vi', 'en'].forEach((l) => {
      assert.equal(new Set(q.options.map((o) => o.text[l])).size, 4, q.id);
      [q.prompt, q.explain, ...q.options.flatMap((o) => [o.text, o.feedback]), ...(q.figure ? [q.figure.alt] : [])].forEach((t) => { assert.ok(t[l] && t[l].trim(), q.id); assert.doesNotMatch(t[l], /[<>]/, q.id); });
    });
    const en = JSON.stringify([q.prompt.en, q.explain.en, q.data || '', q.options.map((o) => [o.text.en, o.feedback.en])]);
    assert.doesNotMatch(JSON.stringify([q.prompt.en, q.explain.en, q.figure ? q.figure.alt.en : '', q.options.map((o) => o.feedback.en)]), /\d : \d|\d,\d/, q.id + ' tiếng Anh dùng ÷ và dấu chấm');
    assert.doesNotMatch(en, /\b(he|she|his|her|erred)\b/i, q.id);
    wrong(q).forEach((o) => { assert.doesNotMatch(o.feedback.vi, /con đã/i, q.id); assert.ok(!o.feedback.vi.includes(right(q).text.vi), q.id + ' lộ đáp án'); });
    if (q.figure) { assert.match(q.figure.svg, /^<svg viewBox="0 0 400 [\d.]+"/); assert.doesNotMatch(q.figure.svg, /NaN|undefined/, q.id); }
  });
});

test('đáp án đúng rải đều bốn chỗ, không lộ qua độ dài', () => {
  const at = [0, 0, 0, 0]; QS.forEach((q) => { at[q.options.findIndex((o) => o.correct)]++; }); assert.deepEqual(at, [8, 8, 8, 8]);
  ['vi', 'en'].forEach((l) => {
    const len = (q) => [right(q).text[l].length, wrong(q).map((o) => o.text[l].length)];
    assert.ok(QS.filter((q) => { const [a, b] = len(q); return a > Math.max(...b); }).length <= QS.length / 3, l + ' dài nhất');
    assert.ok(QS.filter((q) => { const [a, b] = len(q); return a < Math.min(...b); }).length <= QS.length / 3, l + ' ngắn nhất');
  });
});

const nums = (s) => (s.match(/\d+/g) || []).map(Number);
/** Phân số trong chuỗi, dạng [tử, mẫu]; số nguyên đứng một mình là [n, 1]. */
const phan = (s) => [...s.replace(/km²|m²/g, '').matchAll(/(\d+)(?:\/(\d+))?/g)].map((m) => [+m[1], +(m[2] || 1)]);
const bang = ([a, b], [c, d]) => a * d === b * c;
const ucln = (a, b) => (b ? ucln(b, a % b) : a);
const nhan = ([a, b], [c, d]) => [a * c, b * d], chia = ([a, b], [c, d]) => [a * d, b * c];
/** Đáp án đúng bằng giá trị tính được (và tối giản nếu đề đòi), ba đáp án sai đúng là các lỗi đã nêu tên. */
const la = (id, ok, bad) => ['vi', 'en'].forEach((l) => {
  const r = phan(right(byId[id]).text[l])[0]; assert.ok(bang(r, ok), id + ' ' + r + ' ≠ ' + ok);
  if (/tối giản/.test(byId[id].prompt.vi)) assert.equal(ucln(...r), 1, id);
  const w = wrong(byId[id]).map((o) => phan(o.text[l])[0]);
  bad.forEach((b) => assert.equal(w.filter((x) => x[0] === b[0] && x[1] === b[1]).length, 1, id + ' thiếu lỗi ' + b));
  w.forEach((x) => assert.ok(!bang(x, ok) || /tối giản/.test(byId[id].prompt.vi), id + ' đáp án sai lại đúng'));
});

test('nhân, chia phân số: tính lại từ bảng và đề', () => {
  const P = (id) => phan(byId[id].prompt.vi);
  const [dài, rộng, lối] = D('m4-mf-mul-de1').hang.map((h) => phan(h[1])[0]);
  la('m4-mf-mul-de1', nhan(dài, rộng), [[dài[0] + rộng[0], dài[1] + rộng[1]], nhan(rộng, lối), nhan(dài, lối)]);
  const cờ = P('m4-mf-mul-tt1'), v = cờ[0], n = cờ[2]; assert.deepEqual([v, n], [[3, 8], [4, 1]]); la('m4-mf-mul-tt1', nhan(n, v), [[12, 32], [7, 8], [3, 32]]);
  wrong(byId['m4-mf-mul-tt1']).forEach((o) => assert.ok(!bang(phan(o.text.vi)[0], nhan(n, v))));
  const [d, r, s] = P('m4-mf-mul-tt2'); assert.ok(bang(nhan(d, r), s)); la('m4-mf-mul-tt2', nhan([2, 1], nhan(d, r)), [[3, 20], [3, 10], [6, 5]]);
  wrong(byId['m4-mf-mul-tt2']).forEach((o) => assert.ok(!bang(phan(o.text.vi)[0], nhan([2, 1], s))));
  const b = D('m4-mf-mul-de2').o.map((o) => phan(o.vi)), [x, y] = P('m4-mf-mul-de2'), tích = nhan(x, y);
  assert.deepEqual([b[0][2][0], b[1][2][0]], tích); assert.deepEqual(b[2][0], tích); assert.ok(bang(b[2][1], tích) && ucln(...b[2][1]) === 1); assert.match(say('m4-mf-mul-de2'), /đúng cả ba bước/);
  const [xanh, , túi] = D('m4-mf-div-de1').hang.map((h) => phan(h[1])[0]); la('m4-mf-div-de1', chia(xanh, túi), [nhan(xanh, túi), [3, 1], [12, 1]]);
  const [dây, đoạn] = P('m4-mf-div-tt1'); la('m4-mf-div-tt1', chia(dây, đoạn), [nhan(dây, đoạn), [3, 1], [18, 1]]);
  const [p, q] = P('m4-mf-div-de2'); const lan = D('m4-mf-div-de2').o.map((o) => phan(o.vi)); assert.ok(!bang(lan[2][0], chia(p, q))); assert.deepEqual(lan[1][2], nhan(lan[1][0], lan[1][1])); assert.deepEqual(lan[0], [[p[1], p[0]], [q[1], q[0]]]); assert.match(say('m4-mf-div-de2'), /bước đầu tiên/);
  const [mật, chai, số, nhỏ] = P('m4-mf-div-tt2'); assert.ok(bang(chia(mật, chai), số)); la('m4-mf-div-tt2', chia(mật, nhỏ), [[3, 1], [6, 1], [8, 1]]);
});

test('chuỗi thức ăn: mọi mũi tên đúng theo bảng và đề', () => {
  const ăn = Object.fromEntries(D('s4-fc-read-de1').hang.map((h) => [h[0].vi, h[1].vi]));
  const hợp = (o) => { const c = o.text.vi.split(' → '); return c.slice(1).every((x, i) => ăn[x] === c[i]); };
  assert.deepEqual(byId['s4-fc-read-de1'].options.filter(hợp).map((o) => !!o.correct), [true]);
  assert.equal(say('s4-fc-read-tt1'), 'Bèo tấm → Cá trắm cỏ → Chim bói cá');
  const cuối = D('s4-fc-read-de2').hang.filter((h) => h[1].vi === 'Rệp cây'); assert.equal(cuối.length, 1); assert.equal(say('s4-fc-read-de2'), cuối[0][0].vi);
  const cò = D('s4-fc-balance-de1').cot.map((c) => c.so); assert.ok(cò[0] > cò[1] && cò[1] > cò[2]); assert.match(say('s4-fc-balance-de1'), /^Tăng lên/);
  assert.match(say('s4-fc-balance-tt1'), /^Thỏ ít đi, rồi đại bàng/); assert.match(say('s4-fc-balance-de2'), /giảm mạnh/); assert.match(say('s4-fc-balance-tt2'), /ốc ít đi/);
});

test('giữ nóng, giữ lạnh: đọc lại từ bảng và nhiệt kế', () => {
  const thanh = D('s4-kh-conduct-de1').hang.map((h) => [h[0].vi, nums(h[1].vi)[0]]).sort((a, b) => a[1] - b[1]); assert.ok(thanh[0][1] < thanh[1][1]); assert.equal(say('s4-kh-conduct-de1'), thanh[0][0]);
  const h = D('s4-kh-insulate-de1').hang.map((r) => r.map((c) => nums(c)[0])), phòng = nums(byId['s4-kh-insulate-de1'].prompt.vi).pop();
  assert.equal(h[0][1], h[0][2]);
  h.slice(1).forEach((r, i) => { assert.ok(r[1] > r[2] && r[2] > phòng); [1, 2].forEach((k) => assert.ok(h[i][k] > r[k])); });
  [1, 2].forEach((k) => assert.ok(h[0][k] - h[1][k] >= h[1][k] - h[2][k], 'càng nguội càng chậm'));
  const g = nums(byId['s4-kh-insulate-de1'].explain.vi); assert.deepEqual(g.slice(1), [h[0][1] - h[2][1], h[2][1], h[0][2] - h[2][2], h[2][2]]);
  assert.match(say('s4-kh-insulate-de1'), /^Cốc bọc len vì nhiệt thoát chậm/);
  const [p, sữa] = D('s4-kh-insulate-tt2').cot.map((c) => c.do); assert.ok(sữa < p); assert.match(say('s4-kh-insulate-tt2'), new RegExp('^Ấm lên nhanh hơn về gần ' + p));
  assert.match(say('s4-kh-conduct-tt1'), /khay nhôm, vì nhiệt tới đá nhanh/); assert.match(say('s4-kh-insulate-de2'), /bước thứ hai/);
});

test('nấm: đọc lại từ bảng; không đáp án nào khen ăn nấm rừng hay đồ mốc', () => {
  const nấm = D('s4-fu-nature-de1').hang.filter((h) => h[1].vi === 'Không' && !/tìm|Tự/.test(h[2].vi)); assert.equal(nấm.length, 1); assert.equal(say('s4-fu-nature-de1'), 'Sinh vật ' + nấm[0][0]);
  const bột = D('s4-fu-nature-de2').hang.map((h) => [h[0].vi, nums(h[1])[0]]).sort((a, b) => b[1] - a[1]); assert.equal(bột[0][0], 'Có men, ấm'); assert.match(say('s4-fu-nature-de2'), /^Có nấm men và để chỗ ấm/);
  const cam = D('s4-fu-safety-de1'), nhiều = [...cam.hang].sort((a, b) => b.soHinh - a.soHinh)[0]; assert.ok(say('s4-fu-safety-de1').startsWith(nhiều.nhan.vi)); assert.ok(byId['s4-fu-safety-de1'].explain.vi.includes('= ' + nhiều.soHinh * cam.moiHinh + ' quả'));
  const giày = D('s4-fu-safety-de2').hang.filter((h) => h[1].vi === 'Ấm, ẩm'); assert.equal(giày.length, 1); assert.equal(say('s4-fu-safety-de2'), giày[0][0].vi);
  assert.match(say('s4-fu-safety-tt1'), /^Không mua/); assert.match(say('s4-fu-safety-tt2'), /^Không, phải bỏ cả hũ/);
  assert.doesNotMatch(JSON.stringify(QS.map((q) => [q.prompt, q.options, q.explain])), /\b11[345]\b/);
});
