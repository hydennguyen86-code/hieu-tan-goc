/* Bộ luyện Khoa học 5 hai bước (drills/khoahoc5-hai-buoc-1.js): 12 kĩ năng × 2 câu, -tt3 nghĩ ngược, -tt4 chọn phương án, xét lời nói hoặc tìm chỗ sai.
 * Kiểm khung, cân bằng đáp án; TÍNH LẠI đáp án; câu chọn phương án thử từng hàng của bảng; đo hình đã vẽ so với dữ liệu. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
[...pathScripts(), 'drills/khoahoc5-hai-buoc-1.js'].forEach(env.run);
const plain = (x) => JSON.parse(JSON.stringify(x));
const SETS = plain(KL.khoahoc5HaiBuoc1Drills);
const QS = SETS.flatMap((s) => s.questions);
const byId = Object.fromEntries(QS.map((q) => [q.id, q]));
const right = (q) => q.options.find((o) => o.correct);
const attrs = (tag) => Object.fromEntries([...tag.matchAll(/([\w-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));
const parts = (q, re) => (q.figure.svg.match(new RegExp('<\\w+[^>]*' + re + '[^>]*>', 'g')) || []).map(attrs);
const near = (a, b, msg, e) => assert.ok(Math.abs(a - b) < (e || 0.3), msg + ': ' + a + ' ≠ ' + b);

test('khung: 2 bộ, 12 kĩ năng, mỗi kĩ năng 2 câu, xem lại đúng bài, đủ hai thứ tiếng', () => {
  const skills = plain(KL.today.SKILLS);
  assert.equal(SETS.length, 2); assert.equal(QS.length, 24); assert.equal(new Set(QS.map((q) => q.id)).size, 24);
  assert.equal(new Set(SETS.flatMap((s) => s.levels.map((l) => l.key))).size, 12);
  SETS.forEach((s) => {
    assert.match(s.id, /^khoahoc5-hb-[a-z-]+$/); assert.match(s.title.vi, /^Khoa học 5 · /); assert.match(s.title.en, /^Science 5 · /);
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
  at.forEach((n) => assert.ok(n >= 4 && n <= 9, at.join()));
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
const kq = (ans) => Object.entries(ans).forEach(([id, v]) => ['vi', 'en'].forEach((g) => { const x = nums(right(byId[id]).text[g])[0]; assert.ok(Math.abs(x - v) < 1e-9, id + ' ' + g + ' ' + x + ' ≠ ' + v); }));

const cell = (id) => D(id).hang.map((r) => r.map((c) => c.vi || c));

test('số đo: tính lại từ đề và hình', () => {
  const [nuoc, duong] = cell('s5-mx-kind-tt3').map((r) => nums(r[1])[0]); say('s5-mx-kind-tt3', /^Hà sai/); assert.deepEqual(nums(right(byId['s5-mx-kind-tt3']).text.vi), [duong - nuoc]);
  kq({ 's5-mx-apply-tt3': sum(D('s5-mx-apply-tt3').cot.filter((c) => !/sắt/.test(c.nhan.vi)).map((c) => c.so)) });
  const troi = cell('s5-sl-role-tt3').map((r) => nums(r[2])[0]); assert.ok(troi[0] > troi[1] && troi[1] > troi[2]); say('s5-sl-role-tt3', /^Hà sai vì khay có cỏ càng dày/);
  const [ong, luoi, tay] = bar('s5-fl-poll-tt4'); assert.ok(luoi * 3 < tay && tay > ong / 2); say('s5-fl-poll-tt4', /dù không nhờ ong$/);
  const [xe, banh, ong2] = cell('s5-ls-care-tt3').map((r) => nums(r[1])[0]); assert.ok(ong2 === 31.7 && banh < ong2 && xe > ong2); say('s5-ls-care-tt3', /^Cất xa em, vì bánh xe/);
  const gd = (t) => (t < 10 ? 'ấu thơ' : t < 20 ? 'vị thành niên' : t < 60 ? 'trưởng thành' : 'già');
  const tuoi = Object.fromEntries(cell('s5-ls-stages-tt3').map((r) => [r[0].toLowerCase(), gd(nums(r[1])[0])]));
  byId['s5-ls-stages-tt3'].options.forEach((o) => { const t = o.text.vi.toLowerCase(), ok = t.startsWith('cả ') ? tuoi['cô hoa'] === 'trưởng thành' && tuoi['bà nội'] === 'trưởng thành' : t.split(' còn ').every((v) => { const [ai, g] = v.split(' ở tuổi '); return tuoi[ai] === g; }); assert.equal(ok, !!o.correct, t); });
});

test('suy luận từ bằng chứng; phép thử công bằng; an toàn đúng bài gốc', () => {
  assert.match(byId['s5-sl-comp-tt3'].prompt.vi, /không có gì nổi/); say('s5-sl-comp-tt3', /^Mùn$/); say('s5-sl-apply-tt3', /^Xới tơi đất/); say('s5-sl-role-tt4', /cùng một độ dốc/); say('s5-mx-apply-tt4', /cùng/);
  assert.match(D('s5-mx-sep-tt3').o[0].vi, /không hút gì/); say('s5-mx-sep-tt3', /^Cát và muối$/);
  assert.deepEqual(cell('s5-fl-parts-tt3'), [['Hoa X', 'Có', 'Không'], ['Hoa Y', 'Không', 'Có']]); say('s5-fl-parts-tt3', /^Lấy phấn hoa X chấm lên đầu nhuỵ hoa Y$/); say('s5-fl-poll-tt3', /chưa được thụ tinh$/);
  say('s5-bs-rule-tt4', /bố mẹ ở cạnh/); say('s5-bs-tell-tt3', /^Không sai bước nào/); say('s5-bs-tell-tt4', /^Không tự trách.*111$/); say('s5-ls-care-tt4', /đọng nước/);
  QS.forEach((q) => (JSON.stringify([q.prompt, q.options, q.explain]).match(/\b11\d\b/g) || []).forEach((x) => assert.ok(['111', '113', '115'].includes(x), q.id + ' ' + x)));
});

test('hình vẽ đúng số liệu', () => {
  const dem = {};
  QS.filter((q) => q.figure).forEach((q) => {
    const h = q.data, id = q.id; dem[h.loai] = (dem[h.loai] || 0) + 1;
    assert.ok([...q.figure.svg.matchAll(/font-size="(\d+)"/g)].every((m) => +m[1] >= 20), id); assert.doesNotMatch(q.figure.svg, /NaN|undefined/, id);
    if (h.loai === 'tranh') assert.equal(parts(q, 'data-part="icon"').length, sum(h.hang.map((r) => r.soHinh)), id);
    if (h.loai === 'cot') { const b = parts(q, 'data-part="bar"'); assert.equal(b.length, h.cot.length, id); b.forEach((x, i) => near(x.height / b[0].height, h.cot[i].so / h.cot[0].so, id, 0.01)); }
  });
  assert.deepEqual(dem, { bang: 6, day: 2, cot: 2 });
});
