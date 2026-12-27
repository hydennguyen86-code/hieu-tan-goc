/* Bộ luyện Khoa học 4 hai bước (drills/khoahoc4-hai-buoc-1.js): 22 kĩ năng × 2 câu, -tt3 nghĩ ngược, -tt4 chọn phương án, xét lời nói hoặc tìm chỗ sai.
 * Kiểm khung, cân bằng đáp án; TÍNH LẠI đáp án; câu chọn phương án thử từng hàng của bảng; đo hình đã vẽ so với dữ liệu. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
[...pathScripts(), 'drills/khoahoc4-hai-buoc-1.js'].forEach(env.run);
const plain = (x) => JSON.parse(JSON.stringify(x));
const SETS = plain(KL.khoahoc4HaiBuoc1Drills);
const QS = SETS.flatMap((s) => s.questions);
const byId = Object.fromEntries(QS.map((q) => [q.id, q]));
const right = (q) => q.options.find((o) => o.correct);
const attrs = (tag) => Object.fromEntries([...tag.matchAll(/([\w-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));
const parts = (q, re) => (q.figure.svg.match(new RegExp('<\\w+[^>]*' + re + '[^>]*>', 'g')) || []).map(attrs);
const near = (a, b, msg, e) => assert.ok(Math.abs(a - b) < (e || 0.3), msg + ': ' + a + ' ≠ ' + b);

test('khung: 4 bộ, 22 kĩ năng, mỗi kĩ năng 2 câu, xem lại đúng bài, đủ hai thứ tiếng', () => {
  const skills = plain(KL.today.SKILLS);
  assert.equal(SETS.length, 4); assert.equal(QS.length, 44); assert.equal(new Set(QS.map((q) => q.id)).size, 44);
  assert.equal(new Set(SETS.flatMap((s) => s.levels.map((l) => l.key))).size, 22);
  SETS.forEach((s) => {
    assert.match(s.id, /^khoahoc4-hb-[a-z-]+$/); assert.match(s.title.vi, /^Khoa học 4 · /); assert.match(s.title.en, /^Science 4 · /);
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
  at.forEach((n) => assert.ok(n >= 7 && n <= 16, at.join()));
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

/** Bảng có đúng một dòng đạt và dòng đó là đáp án. */
const mot = (id, dat) => { const r = D(id).hang.map((h) => h.map((c) => c.vi || c)).filter(dat); assert.equal(r.length, 1, id); assert.ok(right(byId[id]).text.vi.endsWith(r[0][0]), id + ' ' + r[0][0]); };

test('phép thử công bằng: chỉ đúng một điều bị lệch và đáp án sửa đúng điều đó', () => {
  const lech = (id, giu) => { const [a, b] = D(id).hang.map((r) => r.map((c) => c.vi || c)); return a.map((x, i) => i).filter((i) => i > 0 && !giu.includes(i) && a[i] !== b[i]); };
  [['s4-wt-props-tt4', [], 1, /nước/i], ['s4-ar-burn-tt4', [1], 2, /^Úp kín cả hai cốc/], ['s4-wc-apply-tt4', [1], 2, /cùng lượng nước/], ['s4-wn-cause-tt4', [1], 2, /^Đậy kín nắp hộp ở cả hai/], ['s4-sn-light-tt4', [], 2, /cùng một khoảng cách/]].forEach(([id, giu, c, re]) => { assert.deepEqual(lech(id, giu), [c], id); say(id, re); });
});

test('số đo, lít, ngày: tính lại từ đề và hình', () => {
  const o = (id) => D(id).hang.map((h) => h.soHinh * D(id).moiHinh);
  assert.deepEqual(D('s4-ar-burn-tt3').cot.filter((c) => c.so / 5 === 7).map((c) => c.nhan.vi), [right(byId['s4-ar-burn-tt3']).text.vi]);
  const [, vo, mua] = o('s4-wc-clean-tt4'); kq({ 's4-wc-clean-tt4': vo + mua });
  const v = bar('s4-wn-role-tt3'); assert.equal(v[1], Math.max(...v)); assert.deepEqual(nums(right(byId['s4-wn-role-tt3']).text.vi), [Math.max(...v) - Math.min(...v)]); say('s4-wn-role-tt3', /trưa/i);
  const s = o('s4-nd-act-tt4'); assert.equal(Math.min(...s), s[2]); say('s4-nd-act-tt4', /^Đúng vì mới có 4 ngày/); assert.equal(s[2], 4);
  const [ngoai, xe] = D('s4-hc-heat-tt3').cot.map((c) => c.do); assert.deepEqual(nums(right(byId['s4-hc-heat-tt3']).text.vi).slice(0, 2), [xe - ngoai, xe - 37]);
  assert.ok(D('s4-hc-heat-tt4').cot[0].do > 37); say('s4-hc-heat-tt4', /^Sai, quạt chỉ thổi khí nóng/);
  assert.equal(new Date(Date.UTC(2026, 7, 24 - 15)).toISOString().slice(0, 10), '2026-08-09'); assert.deepEqual(nums(right(byId['s4-fl-label-tt3']).text.vi), [9, 8, 2026]);
  assert.equal(D('s4-fl-label-tt4').hang[1][1].vi || D('s4-fl-label-tt4').hang[1][1], '15/07/2026'); say('s4-fl-label-tt4', /bố mẹ/);
});

test('mỗi bảng chỉ có một dòng đạt; bước sai; số gọi khẩn cấp đúng bài gốc', () => {
  mot('s4-wt-apply-tt4', (r) => r[1] === 'Không' && r[2] === 'Có'); mot('s4-nd-act-tt3', (r) => /^(Sữa|Tôm)$/.test(r[1]) && /^(Trà sữa|Bánh kem)$/.test(r[2])); mot('s4-fl-choose-tt3', (r) => r[1] === 'Xanh tươi' && r[2] === 'Sạch sẽ');
  mot('s4-dr-act-tt4', (r) => { const [a, b] = r[1].match(/\d+/g).map(Number); return a <= 26 && 26 <= b && r[2] === 'Đủ khoá'; });
  const sai = (id, i, re) => { assert.match(D(id).o[i - 1].vi, re, id); say(id, new RegExp('bước ' + i + '$')); };
  sai('s4-wt-state-tt3', 1, /6 °C/); sai('s4-ar-apply-tt3', 2, /^2\. Mở van xả/); say('s4-hc-act-tt3', /^Không sai bước nào$/); say('s4-dr-act-tt3', /người lớn/); assert.match(D('s4-dr-act-tt3').o[0].vi, /Đứng xa mép nước/);
  QS.forEach((q) => (JSON.stringify([q.prompt, q.options, q.explain, q.data && q.data.o]).match(/\b11\d\b/g) || []).forEach((x) => assert.ok(['112', '114', '115'].includes(x), q.id + ' ' + x)));
  say('s4-fl-choose-tt4', /^Không ngửi, không uống/); say('s4-wn-cause-tt3', /^Nóng hơn, không khí trên bãi cát bay lên$/); say('s4-sn-safe-tt3', /^Mai đeo dải phản quang/);
});

test('hình vẽ đúng số liệu', () => {
  const dem = {};
  QS.filter((q) => q.figure).forEach((q) => {
    const h = q.data, id = q.id; dem[h.loai] = (dem[h.loai] || 0) + 1;
    assert.ok([...q.figure.svg.matchAll(/font-size="(\d+)"/g)].every((m) => +m[1] >= 20), id); assert.doesNotMatch(q.figure.svg, /NaN|undefined/, id);
    if (h.loai === 'tranh') assert.equal(parts(q, 'data-part="icon"').length, sum(h.hang.map((r) => r.soHinh)), id);
    if (h.loai === 'cot') { const b = parts(q, 'data-part="bar"'); assert.equal(b.length, h.cot.length, id); b.forEach((x, i) => near(x.height / b[0].height, h.cot[i].so / h.cot[0].so, id, 0.01)); }
  });
  assert.deepEqual(dem, { bang: 10, day: 4, cot: 2, tranh: 2, 'nhiet-ke': 2 });
});
