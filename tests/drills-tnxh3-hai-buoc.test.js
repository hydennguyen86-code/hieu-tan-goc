/* Bộ luyện Tự nhiên và Xã hội 3 hai bước (drills/tnxh3-hai-buoc-1.js): 36 kĩ năng × 2 câu.
 * Kiểm khung, cân bằng đáp án; tính lại số răng, độ C, giờ, km; mỗi bảng chỉ một dòng đạt; quy tắc an toàn; đo hình đã vẽ. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
[...pathScripts(), 'drills/tnxh3-hai-buoc-1.js'].forEach(env.run);
const plain = (x) => JSON.parse(JSON.stringify(x));
const SETS = plain(KL.tnxh3HaiBuoc1Drills);
const QS = SETS.flatMap((s) => s.questions);
const byId = Object.fromEntries(QS.map((q) => [q.id, q]));
const right = (q) => q.options.find((o) => o.correct);
const attrs = (tag) => Object.fromEntries([...tag.matchAll(/([\w-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));
const parts = (q, re) => (q.figure.svg.match(new RegExp('<\\w+[^>]*' + re + '[^>]*>', 'g')) || []).map(attrs);
const near = (a, b, msg, e) => assert.ok(Math.abs(a - b) < (e || 0.3), msg + ': ' + a + ' ≠ ' + b);

test('khung: 4 bộ, 36 kĩ năng, mỗi kĩ năng 2 câu, xem lại đúng bài, đủ hai thứ tiếng', () => {
  const skills = plain(KL.today.SKILLS);
  assert.equal(SETS.length, 4); assert.equal(QS.length, 72); assert.equal(new Set(QS.map((q) => q.id)).size, 72);
  assert.equal(new Set(SETS.flatMap((s) => s.levels.map((l) => l.key))).size, 36);
  SETS.forEach((s) => {
    assert.match(s.id, /^tnxh3-hb-[a-z-]+$/); assert.match(s.title.vi, /^TNXH 3 · Hai bước: /); assert.match(s.title.en, /^Science 3 · Two steps: /);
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
  at.forEach((n) => assert.ok(n >= 12 && n <= 24, at.join()));
  ['vi', 'en'].forEach((g) => {
    const len = (q) => [right(q).text[g].length, q.options.filter((o) => !o.correct).map((o) => o.text[g].length)];
    assert.ok(QS.filter((q) => { const [a, b] = len(q); return a > Math.max(...b); }).length <= QS.length / 3, g + ' dài nhất');
    assert.ok(QS.filter((q) => { const [a, b] = len(q); return a < Math.min(...b); }).length <= QS.length / 3, g + ' ngắn nhất');
  });
});

/** Mọi số trong chuỗi; khoảng trắng nhóm nghìn, dấu phẩy (vi) hay chấm (en) thập phân, "−" là số âm. */
const nums = (c) => (String(c.vi || c).match(/−?\d+(?: \d{3})*(?:[.,]\d+)?/g) || []).map((x) => +x.replace(/ /g, '').replace('−', '-').replace(',', '.'));
const D = (id) => byId['s3-' + id].data;
const col = (id, c) => D(id).hang.map((r) => nums(r[c])[0]);
const sum = (a) => a.reduce((x, y) => x + y, 0);
const bar = (id) => D(id).cot.map((c) => c.so);
const say = (id, re) => assert.match(right(byId['s3-' + id]).text.vi, re, id);
const kq = (ans) => Object.entries(ans).forEach(([id, v]) => ['vi', 'en'].forEach((g) => { const x = nums(right(byId['s3-' + id]).text[g])[0]; assert.ok(Math.abs(x - v) < 1e-9, id + ' ' + g + ' ' + x + ' ≠ ' + v); }));

/** Tên các dòng của bảng đạt điều kiện; phải đúng một dòng và nằm trong đáp án đúng. */
const mot = (id, dat) => { const r = D(id).hang.filter((h) => dat(h.map((c) => c.vi || c))); assert.equal(r.length, 1, id); assert.ok(right(byId['s3-' + id]).text.vi.includes(r[0][0].vi), id); };
const do_ = (id) => D(id).cot.map((c) => c.do);

test('số răng, độ C, giờ, ki-lô-mét: tính lại', () => {
  kq({ 'bt-count-tt3': 32 - sum(col('bt-count-tt3', 1)), 'cz-apply-tt3': do_('cz-apply-tt3')[0] - do_('cz-apply-tt3')[1], 'dn-time-tt3': 18 - 6, 'sc-storm-tt4': col('sc-storm-tt4', 1)[1] / 3 });
  const [a, b] = col('sc-storm-tt4', 1); assert.ok(b < a); say('sc-storm-tt4', /gần hơn/); say('dn-time-tt3', /nửa vòng/); assert.equal(12 / 24, 0.5);
  const [, B, C] = do_('ht-flow-tt3'); assert.equal(B, C); say('ht-flow-tt3', /^Không truyền/);
  const sua = do_('ht-apply-tt3'); assert.equal(sua.indexOf(Math.max(...sua)), 0); say('ht-apply-tt3', /^Cốc 1, .* thoát ra chậm$/);
  assert.equal(do_('st-change-tt3')[1], 0); say('st-change-tt3', /thể rắn/);
  assert.deepEqual(D('nv-protect-tt3').hang.filter((h) => h.soHinh * 2 < 9).map((h) => h.nhan.vi), ['Chi']); say('nv-protect-tt3', /^Bạn Chi vì chỉ ngủ 6 giờ/);
  const nuoc = bar('dg-habit-tt3'); assert.equal(nuoc.indexOf(Math.min(...nuoc)), 1); say('dg-habit-tt3', /^Bạn Bình/);
  const m = bar('cr-pulse-tt4'); assert.equal(m[0], m[2]); assert.ok(m[1] > m[0]);
  assert.deepEqual(col('ht-safe-tt4', 1), [0, 25, 37, 100]); assert.deepEqual(col('dn-spin-tt4', 1), [24, 365]); assert.deepEqual(col('lf-land-tt4', 1), [6, 4]);
});

test('mỗi bảng chỉ có một dòng đạt', () => {
  mot('pp-care-tt3', (r) => r[1] === 'Quá nhiều'); mot('ap-cover-tt3', (r) => r[1] === 'Da trần'); mot('dg-path-tt3', (r) => r[1] === 'Ngoài ống');
  mot('cr-flow-tt3', (r) => r[1] === 'Trao ô-xi'); mot('cz-zones-tt3', (r) => r[1] === 'Gấu trắng'); mot('lf-land-tt3', (r) => /^Cao$/.test(r[1]) && /phẳng/.test(r[2]));
  mot('lf-water-tt3', (r) => r[1] === 'Đứng yên' && r[2] === 'Đất quanh'); mot('mt-props-tt3', (r) => r[1] === 'Cứng' && r[2] === 'Thấy rõ'); mot('mt-test-tt4', (r) => r[1] === 'Đọng ở trên');
  mot('sc-rub-tt3', (r) => /^Nhảy/.test(r[1])); assert.equal(D('ht-safe-tt3').hang.filter((r) => r[1].vi === 'Ấm hẳn lên').length, 1);
  say('ht-safe-tt3', /^Inox/); say('nv-apply-tt3', /điện thoại tới 11 giờ/); say('lf-land-tt3', /cao nguyên$/); say('cz-map-tt3', /^Đới nóng/); assert.equal(D('cz-map-tt3').o[3].vi, '?');
});

test('việc an toàn: người lớn lo đồ nóng, mảnh vỡ; mũ vừa đầu; không giật răng, không chạm chó lạ', () => {
  say('ht-apply-tt4', /^Nhờ người lớn/); say('st-apply-tt4', /^Nhờ người lớn/); say('mt-apply-tt4', /gọi người lớn/); say('nv-protect-tt4', /vừa đầu, cài quai/); say('bt-care-tt4', /không tự giật/);
  say('ap-apply-tt4', /không tự chạm/); say('sc-storm-tt3', /^Tắm vòi sen và ra ban công/); say('ht-safe-tt4', /nguy hiểm/);
  QS.forEach((q) => { assert.doesNotMatch(q.prompt.en + q.explain.en, /assumed/, q.id); assert.doesNotMatch(q.options.map((o) => o.text.vi).join(), /ổ cắm|ổ điện/, q.id); });
});

test('hình vẽ đúng số liệu: cột, nhiệt kế, đồng hồ, biểu đồ tranh', () => {
  let n = 0;
  QS.filter((q) => q.figure).forEach((q) => {
    const h = q.data, id = q.id; n++;
    assert.ok([...q.figure.svg.matchAll(/font-size="(\d+)"/g)].every((m) => +m[1] >= 20), id);
    if (h.loai === 'cot') parts(q, 'data-part="bar"').forEach((b, i) => near(+b.height, h.cot[i].so / h.vach * 26, id));
    if (h.loai === 'nhiet-ke') parts(q, 'data-part="level"').forEach((b, i) => near((226 - b.y) / 4, h.cot[i].do, id));
    if (h.loai === 'dong-ho') parts(q, 'data-hand="minute"').forEach((l, i) => near((Math.atan2(l.x2 - l.x1, l.y1 - l.y2) * 30 / Math.PI + 60) % 60, h.mat[i].phut, id));
    if (h.loai === 'tranh') assert.equal(parts(q, 'data-part="icon"').length + parts(q, 'data-part="half"').length / 2, sum(h.hang.map((r) => r.soHinh)), id);
  });
  assert.equal(n, 34);
});
