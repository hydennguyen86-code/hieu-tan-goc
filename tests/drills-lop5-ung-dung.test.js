/* Bộ luyện Toán 5, Khoa học 5 trong đời thực (drills/toan5-ung-dung-1.js, khoahoc5-ung-dung-1.js): 28 kĩ năng × 2 câu.
 * Kiểm khung, phủ kĩ năng, cân bằng đáp án; TÍNH LẠI đáp án từ dữ liệu của hình; đo hình đã vẽ so với dữ liệu. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
[...pathScripts(), ...['toan5', 'khoahoc5'].map((m) => 'drills/' + m + '-ung-dung-1.js')].forEach(env.run);
const plain = (x) => JSON.parse(JSON.stringify(x));
const SETS = plain(['toan5', 'khoahoc5'].flatMap((m) => KL[m + 'UngDung1Drills']));
const QS = SETS.flatMap((s) => s.questions);
const byId = Object.fromEntries(QS.map((q) => [q.id, q]));
const right = (q) => q.options.find((o) => o.correct);
const attrs = (tag) => Object.fromEntries([...tag.matchAll(/([\w-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));
const parts = (q, re) => (q.figure.svg.match(new RegExp('<\\w+[^>]*' + re + '[^>]*>', 'g')) || []).map(attrs);
const near = (a, b, msg, e) => assert.ok(Math.abs(a - b) < (e || 0.3), msg + ': ' + a + ' ≠ ' + b);

test('khung: 4 bộ, 28 kĩ năng, mỗi kĩ năng 2 câu, xem lại đúng bài, đủ hai thứ tiếng', () => {
  const skills = plain(KL.today.SKILLS).filter((s) => ['toan5', 'khoahoc5'].includes(s.course));
  assert.equal(SETS.length, 4); assert.equal(QS.length, 56); assert.equal(new Set(QS.map((q) => q.id)).size, 56);
  assert.equal(new Set(SETS.flatMap((s) => s.levels.map((l) => l.key))).size, 28);
  SETS.forEach((s) => {
    assert.match(s.id, /^(toan5|khoahoc5)-ud-[a-z-]+$/); assert.match(s.title.vi, /^(Toán|Khoa học) 5 · /); assert.match(s.title.en, /^(Maths|Science) 5 · /);
    s.levels.forEach((l) => {
      const qs = s.questions.filter((q) => q.level === l.key), sk = skills.find((x) => x.id === l.key);
      assert.deepEqual(qs.map((q) => q.id), [l.key + '-tt1', l.key + '-tt2']);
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
  at.forEach((n) => assert.ok(n >= 11 && n <= 17, at.join()));
  ['vi', 'en'].forEach((g) => {
    const len = (q) => [right(q).text[g].length, q.options.filter((o) => !o.correct).map((o) => o.text[g].length)];
    assert.ok(QS.filter((q) => { const [a, b] = len(q); return a > Math.max(...b); }).length <= QS.length / 3, g + ' dài nhất');
    assert.ok(QS.filter((q) => { const [a, b] = len(q); return a < Math.min(...b); }).length <= QS.length / 3, g + ' ngắn nhất');
  });
});

/** Mọi số trong chuỗi; khoảng trắng nhóm nghìn, dấu phẩy (vi) hay chấm (en) thập phân. */
const nums = (c) => (String(c.vi || c).match(/\d+(?: \d{3})*(?:[.,]\d+)?/g) || []).map((x) => +x.replace(/ /g, '').replace(',', '.'));
const D = (id) => byId[id].data;
const cell = (id, r, c) => nums(D(id).hang[r][c])[0];
const col = (id, c) => D(id).hang.map((r) => nums(r[c])[0]);
const sum = (a) => a.reduce((x, y) => x + y, 0);
const bar = (id) => D(id).cot.map((c) => c.so);
const diem = (id, i) => D(id).tu + D(id).diem[i].vach / D(id).chia;
const phut = (id, i) => D(id).mat[i].gio * 60 + D(id).mat[i].phut;
const say = (id, re) => assert.match(right(byId[id]).text.vi, re, id);
const min = (a) => a.indexOf(Math.min(...a)), max = (a) => a.indexOf(Math.max(...a));

test('Toán 5: tính lại đáp án dạng số từ số liệu của hình và của đề', () => {
  const o = D('m5-au-calc-tt1').dong.join('').match(/#/g).length;
  const ans = {
    'm5-dc-place-tt1': diem('m5-dc-place-tt1', 0), 'm5-au-units-tt1': 4.5 * 10000, 'm5-au-calc-tt1': o * 2000 / 10000, 'm5-au-apply-tt1': sum(bar('m5-au-apply-tt1')) / 100, 'm5-au-apply-tt2': 100 * 80 / 10000,
    'm5-sc-real-tt1': (D('m5-sc-real-tt1').den - D('m5-sc-real-tt1').tu) * 15000 / 100, 'm5-dr-solve-tt2': 54 / (4 - 1) * (4 + 1), 'm5-dr-apply-tt2': 95000 - 120000 / (5 - 2) * 2,
    'm5-ca-keys-tt2': 195 % 12, 'm5-ca-check-tt2': (28000 + 15000) * 4, 'm5-tc-div-tt2': (60 + 48) / 4,
    'm5-sp-calc-tt1': 24 / ((phut('m5-sp-calc-tt1', 1) - phut('m5-sp-calc-tt1', 0)) / 60), 'm5-sp-motion-tt2': 120 / sum(bar('m5-sp-motion-tt2'))
  };
  Object.entries(ans).forEach(([id, v]) => ['vi', 'en'].forEach((g) => assert.ok(Math.abs(nums(right(byId[id]).text[g])[0] - v) < 1e-9, id + ' ' + g + ' ' + v)));
});

test('Toán 5: chọn dòng, so sánh, giờ khớp số liệu của hình', () => {
  assert.ok(0.68 < diem('m5-dc-cmp-tt1', 0) && diem('m5-dc-cmp-tt1', 1) > 1); say('m5-dc-cmp-tt1', /ít hơn bình A/); say('m5-dc-cmp-tt2', /^Sợi của Hoa/);
  assert.equal(min(col('m5-dc-apply-tt1', 1)), 1); say('m5-dc-apply-tt1', /^Khôi$/); say('m5-dc-apply-tt2', /^Túi đậu đen$/);
  assert.equal(max(D('m5-au-calc-tt2').hang.map((r) => nums(r[1])[0] * (/km²/.test(r[1].vi || r[1]) ? 100 : 1))), 3); say('m5-au-calc-tt2', /^Hồ Gió$/);
  const ve = D('m5-sc-draw-tt2').hang.map((r) => 45000 / nums(r[1]).at(-1)), vua = ve.filter((x) => x <= 12); assert.equal(ve.indexOf(Math.max(...vua)), 2); say('m5-sc-draw-tt2', /C$/);
  assert.deepEqual(D('m5-dr-apply-tt1').hang.map((r) => nums(r[2])[0] - nums(r[1])[0] === 44 && nums(r[1])[0] * 7 === nums(r[2])[0] * 3), [false, true, false, false]); say('m5-dr-apply-tt1', /^Dòng 2$/);
  assert.deepEqual(D('m5-ca-check-tt1').hang.map((r) => { const [a, b] = nums(r[1]); return a * b === nums(r[2])[0]; }), [true, true, false, true]); say('m5-ca-check-tt1', /^Đơn 3$/);
  assert.deepEqual(D('m5-tc-mul-tt2').hang.map((r) => { const [a, b] = nums(r[1]); return (a * 60 + b) * 7 > 1440; }), [false, true, false, false]); say('m5-tc-mul-tt2', /^Máy B$/);
  const xong = phut('m5-tc-mul-tt1', 0) + 3 * 45; say('m5-tc-mul-tt1', new RegExp('^' + Math.floor(xong / 60) + ' giờ ' + xong % 60 + ' phút$'));
  say('m5-ca-keys-tt1', /DEL/);
});

test('Khoa học 5: đáp án khớp hình; lời khuyên an toàn đủ số gọi và không đổ lỗi cho trẻ', () => {
  assert.equal(min(bar('s5-sl-role-tt1')), 2); say('s5-sl-role-tt1', /^Đồi C$/); assert.equal(max(D('s5-sl-apply-tt1').hang.map((r) => r.soHinh)), 2); say('s5-sl-apply-tt1', /^Luống 3$/);
  assert.equal(max(bar('s5-fl-poll-tt2')), 0); assert.deepEqual(D('s5-fl-parts-tt1').hang.map((r) => r[1].vi === 'Có' && r[2].vi === 'Có'), [false, true, false]); say('s5-fl-parts-tt1', /^Hoa 2$/);
  assert.deepEqual(col('s5-ls-care-tt1', 1).map((x) => x < 31.7), [false, false, true, false]); say('s5-ls-care-tt1', /^Viên bi/);
  assert.deepEqual(col('s5-ls-stages-tt1', 1).map((x) => x >= 10 && x <= 19), [false, true, false, false]); say('s5-ls-stages-tt1', /Huy/);
  const all = (id) => ['vi', 'en'].map((g) => right(byId[id]).text[g] + ' ' + byId[id].explain[g]);
  all('s5-ls-care-tt2').forEach((x) => assert.match(x, /115/)); all('s5-bs-tell-tt2').forEach((x) => assert.match(x, /111/)); all('s5-bs-tell-tt1').forEach((x) => assert.match(x, /113/));
  QS.filter((q) => /^s5-bs-/.test(q.id)).forEach((q) => { assert.ok(!q.figure, q.id); q.options.filter((x) => !x.correct).forEach((x) => assert.doesNotMatch(x.feedback.vi, /lỗi của con|tại con/, q.id)); });
});

test('hình vẽ đúng số liệu', () => {
  const dem = {};
  QS.filter((q) => q.figure).forEach((q) => {
    const h = q.data, id = q.id; dem[h.loai] = (dem[h.loai] || 0) + 1;
    assert.ok([...q.figure.svg.matchAll(/font-size="(\d+)"/g)].every((m) => +m[1] >= 20), id); assert.doesNotMatch(q.figure.svg, /NaN|undefined/, id);
    if (h.loai === 'dong-ho') parts(q, 'data-hand="minute"').forEach((l, i) => near((Math.atan2(l.x2 - l.x1, l.y1 - l.y2) * 30 / Math.PI + 60) % 60, h.mat[i].phut, id));
    if (h.loai === 'cot') { const b = parts(q, 'data-part="bar"'); assert.equal(b.length, h.cot.length, id); b.forEach((x, i) => near(+x.height, h.cot[i].so / h.vach * 26, id)); }
    if (h.loai === 'thuoc') { const v = parts(q, 'data-part="object"')[0], t = parts(q, 'data-cm="'); near(+v.width / (t[1].x1 - t[0].x1), h.den - h.tu, id); }
  });
  assert.deepEqual(dem, { truc: 2, bang: 12, day: 9, luoi: 1, cot: 4, thuoc: 1, 'dong-ho': 2, tranh: 1 });
});
