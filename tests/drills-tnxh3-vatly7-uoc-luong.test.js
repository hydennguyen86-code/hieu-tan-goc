/* Bộ luyện TNXH 3 và Vật lý 7 xét kết luận, chọn cách thử (drills/tnxh3-uoc-luong-1.js, vatly7-uoc-luong-1.js): 49 kĩ năng × 2 câu.
 * Kiểm khung, cân bằng đáp án; TÍNH LẠI đáp án từ số trong hình và bảng; tính từng biểu thức ở phương án; đo hình đã vẽ. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
[...pathScripts(), 'drills/tnxh3-uoc-luong-1.js', 'drills/vatly7-uoc-luong-1.js'].forEach(env.run);
const plain = (x) => JSON.parse(JSON.stringify(x));
const SETS = plain([...KL.tnxh3UocLuong1Drills, ...KL.vatly7UocLuong1Drills]);
const QS = SETS.flatMap((s) => s.questions);
const byId = Object.fromEntries(QS.map((q) => [q.id, q]));
const right = (q) => q.options.find((o) => o.correct);
const attrs = (tag) => Object.fromEntries([...tag.matchAll(/([\w-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));
const parts = (q, re) => (q.figure.svg.match(new RegExp('<\\w+[^>]*' + re + '[^>]*>', 'g')) || []).map(attrs);
const near = (a, b, msg, e) => assert.ok(Math.abs(a - b) < (e || 0.3), msg + ': ' + a + ' ≠ ' + b);

test('khung: 8 bộ, 49 kĩ năng, mỗi kĩ năng 2 câu, xem lại đúng bài, đủ hai thứ tiếng', () => {
  const skills = plain(KL.today.SKILLS);
  assert.equal(SETS.length, 8); assert.equal(QS.length, 98); assert.equal(new Set(QS.map((q) => q.id)).size, 98);
  assert.equal(new Set(SETS.flatMap((s) => s.levels.map((l) => l.key))).size, 49);
  SETS.forEach((s) => {
    assert.match(s.id, /^(tnxh3|vatly7)-ul-[a-z-]+$/); assert.match(s.title.vi, /^(TNXH 3|Vật lý 7) · Xét kết luận, chọn cách thử: /); assert.match(s.title.en, /^(Science 3|Physics 7) · Check a claim, choose a test: /);
    s.levels.forEach((l) => {
      const qs = s.questions.filter((q) => q.level === l.key), sk = skills.find((x) => x.id === l.key);
      assert.deepEqual(qs.map((q) => q.id), [l.key + '-tt7', l.key + '-tt8']);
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
  at.forEach((n) => assert.ok(n >= 21 && n <= 28, at.join()));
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

const bar2 = (id) => D(id).cot.map((c) => c.do);
const tinh = (s, v) => { const e = s.replace(/(\d),(?=\d)/g, '$1.').replace(/·/g, '*').replace(/−/g, '-').replace(/v/g, '(' + v + ')').replace(/ /g, ''); assert.match(e, /^[\d.()+*/-]+$/, s); return Function('return ' + e)(); };
const hop = (id, yes) => say(id, yes ? /^(Đúng|Hợp lí|Công bằng)/ : /^(Sai|Không)/);
const chu = (id) => D(id).hang.map((r) => r.map((c) => c.vi || c));
const o = (id) => D(id).o.map((x) => x.vi.replace(/^\d+\. /, ''));

test('TNXH 3: tính lại từ hình và bảng', () => {
  const [a, b, c] = bar('s3-pp-needs-tt7'); assert.ok(b < c && c < a); say('s3-pp-needs-tt7', /Cây C vẫn thấp hơn Cây A/);
  const r = bar('s3-bt-count-tt7'); assert.equal(sum(r), 22); assert.notEqual(r[0] * 4, sum(r)); say('s3-bt-count-tt7', /4 răng nên tổng là 22/);
  const m = chu('s3-cr-pulse-tt7').map((x) => nums(x[2])[0] / nums(x[1])[0]); near(m[0], m[1], 'nhịp mỗi giây', 1e-9); hop('s3-cr-pulse-tt7', true);
  const g = (x) => x.gio * 60 + x.phut, ng = D('s3-nv-protect-tt7').mat; assert.equal((g(ng[1]) + 720 - g(ng[0])) / 60, 9.5); hop('s3-nv-protect-tt7', true);
  const an = D('s3-dg-care-tt7').mat; assert.equal(g(an[1]) - g(an[0]), 45); hop('s3-dg-care-tt7', true);
  const t = D('s3-nv-apply-tt7'); assert.equal(t.hang[2].soHinh * t.moiHinh, 6); hop('s3-nv-apply-tt7', false);
  const [x, y] = bar2('s3-ht-flow-tt7'); assert.ok(x > 40 && y < 21, 'nóng giảm về 40, mát tăng tới 21'); hop('s3-ht-flow-tt7', true);
  assert.equal(bar2('s3-cz-apply-tt7')[1] - bar2('s3-cz-apply-tt7')[0], 12); hop('s3-cz-apply-tt7', false); assert.equal(bar2('s3-ht-safe-tt7')[2], 42); hop('s3-ht-safe-tt7', false);
  const th = chu('s3-mt-test-tt7'); assert.notEqual(th[0][0], th[1][0]); assert.deepEqual(th[0].slice(1), th[1].slice(1)); say('s3-mt-test-tt7', /^Công bằng/);
});

test('TNXH 3: thứ tự sơ đồ và dòng bảng khớp kết luận', () => {
  const vt = (id, a, b) => { const l = o(id); assert.ok(l.indexOf(a) >= 0 && l.indexOf(b) >= 0, id); return l.indexOf(a) < l.indexOf(b); };
  assert.ok(vt('s3-dg-path-tt7', 'Ruột non', 'Dạ dày')); hop('s3-dg-path-tt7', false);
  assert.ok(vt('s3-nv-parts-tt7', 'Cổ quay lại', 'Não xử lí')); hop('s3-nv-parts-tt7', false);
  assert.deepEqual([o('s3-cr-flow-tt7')[1], o('s3-cr-flow-tt7')[3]], ['Tĩnh mạch đưa đi', 'Động mạch đưa về']); hop('s3-cr-flow-tt7', false);
  assert.ok(vt('s3-pp-parts-tt7', 'Thân dẫn lên', 'Lá nhận nước')); hop('s3-pp-parts-tt7', true);
  assert.deepEqual(chu('s3-lf-water-tt7')[2], ['Vùng C', 'Đất bao', 'Ngọt']); hop('s3-lf-water-tt7', true);
  assert.deepEqual(chu('s3-lf-land-tt7')[1], ['Vùng 2', 'Nhô cao', 'Khá phẳng']); hop('s3-lf-land-tt7', true);
  assert.deepEqual(chu('s3-mt-props-tt7')[2], ['Mẫu 3', 'Cứng', 'Chắn', 'Nổi']); hop('s3-mt-props-tt7', true);
  assert.deepEqual(chu('s3-ht-apply-tt7')[1], ['Cách 2', 'Đặt nước mát']); hop('s3-ht-apply-tt7', true);
  assert.deepEqual(chu('s3-pp-care-tt7')[1], ['Chậu 2', '4 lần', 'Vàng úa']); hop('s3-pp-care-tt7', false);
  assert.deepEqual(chu('s3-ap-move-tt8')[3], ['Ếch', '?', '?']); say('s3-ap-move-tt8', /nhảy trên bờ rồi bơi/);
});

test('Vật lý 7: chuyển động và lực, tính lại', () => {
  const f = chu('p7-force-friction-tt7').map((x) => [x[1], ...x.slice(2).map((y) => nums(y)[0])]), k = f.map((x) => x[2] / x[1]);
  near(k[0], k[2], 'cùng sàn gạch', 1e-9); near(k[1] / k[0], 1.5, 'thảm gấp 1,5 lần chứ không phải 3', 1e-9); near(f[1][2] / f[0][2], 3, 'hai số đọc', 1e-9); assert.notEqual(f[0][1], f[1][1]); hop('p7-force-friction-tt7', false);
  const s = D('p7-speed-calc-tt7').duong[0].chang.map((x) => nums(x.vi)[0]); assert.deepEqual(s, [8 * 300, 12 * 300]); assert.equal(sum(s) / 600, 10); hop('p7-speed-calc-tt7', true);
  const d = D('p7-speed-graph-tt7').diem.map((x) => x.so); assert.equal(d[1], d[2]); hop('p7-speed-graph-tt7', false);
  near(42 / 60, 0.7, 'giờ', 1e-9); near(18 / 60, 0.3, 'giờ', 1e-9); hop('p7-te-expr-tt7', true);
  const dung = (v) => 1.5 * v + 0.5 * (v + 6); byId['p7-te-expr-tt8'].options.forEach((x) => assert.equal([10, 14].every((v) => Math.abs(tinh(x.text.vi, v) - dung(v)) < 1e-9), !!x.correct, x.text.vi));
  const kq = chu('p7-te-value-tt7').filter((x) => nums(x[1])[0] === 0.5 * 18 + 0.25 * 12); assert.deepEqual(kq.map((x) => x[0]), ['An']); say('p7-te-value-tt7', /của An/);
  assert.equal(5 * 3.6, 18); say('p7-te-value-tt8', /nhân với 3,6/); const p = bar('p7-road-safety-tt7'); assert.equal(p[1] / p[0], 4); hop('p7-road-safety-tt7', true);
});

test('Vật lý 7: âm và ánh sáng, tính lại', () => {
  const [kk, thep] = chu('p7-sound-travel-tt7').map((x) => 250 / nums(x[1])[0]); assert.ok(kk > 320 && kk < 350 && thep < 5000, 'thép ghi sai'); say('p7-sound-travel-tt7', /thanh thép/);
  const td = chu('p7-sound-pitch-tt8'), hai = ['Lần A', 'Lần C'].map((n) => td.find((x) => x[0] === n)); assert.notEqual(hai[0][1], hai[1][1]); assert.equal(hai[0][2], hai[1][2]); say('p7-sound-pitch-tt8', /Lần A và Lần C/);
  const n = chu('p7-tp-independent-tt7'); assert.equal(nums(n[1][1])[0] / nums(n[0][1])[0], 1.5); assert.equal(n[0][2], n[1][2]); hop('p7-tp-independent-tt7', true);
  const v = chu('p7-echo-tt7').map((x) => 2 * nums(x[1])[0] / 340); assert.ok(v[0] < 1 / 15 && v[1] > 1 / 15); hop('p7-echo-tt7', false); say('p7-echo-tt8', /^Chia đôi/);
  const b = bar('p7-nm-threshold-tt7'); assert.ok(b[2] < 70 && b[2] - b[3] === 15); hop('p7-nm-threshold-tt7', false);
  const l = D('p7-nm-graph-tt8').diem.map((x) => x.so), tang = l.slice(1).map((x, i) => x - l[i]); assert.equal(tang.filter((x) => x === Math.max(...tang)).length, 1);
  const bt = chu('p7-shadow-tt7').map((x) => x.slice(1).map((y) => nums(y)[0])); assert.ok(bt[1][0] > bt[0][0] && bt[1][1] < bt[0][1]); hop('p7-shadow-tt7', false);
  assert.equal(90 - 36, 54); say('p7-reflect-law-tt7', /54°/); assert.ok(chu('p7-mirror-tt7').every((x) => x[2] === '24 cm')); hop('p7-mirror-tt7', true);
  const an = D('p7-ma-count-tt7').cot.filter((c) => 360 / nums(c.nhan)[0] - 1 !== c.so); assert.deepEqual(an.map((c) => c.nhan.vi), ['45°']); say('p7-ma-count-tt7', /45°.*7 ảnh/);
  assert.deepEqual(chu('p7-ps-path-tt7')[1], ['Ống 2', '42°', '42°']); hop('p7-ps-path-tt7', false);
  const g = chu('p7-ps-tilt-tt7').filter((x) => nums(x[2])[0] !== 2 * nums(x[1])[0]); assert.deepEqual(g.map((x) => x[0]), ['Lần 3']); say('p7-ps-tilt-tt7', /^Hợp lí.*Lần 3/); say('p7-ps-tilt-tt8', /xoay 6°/);
});

test('câu xét lời: đúng và sai chia gần đều', () => {
  const T = QS.filter((q) => /-tt7$/.test(q.id)).map((q) => right(q).text.vi), d = T.filter((s) => /^(Đúng|Hợp lí|Công bằng)/.test(s)).length, s = T.filter((x) => /^(Sai|Không)/.test(x)).length;
  assert.ok(d >= 21 && s <= 25, d + ' / ' + s);
});

test('hình vẽ đúng số liệu', () => {
  const dem = {};
  QS.filter((q) => q.figure).forEach((q) => {
    const h = q.data, id = q.id; dem[h.loai] = (dem[h.loai] || 0) + 1;
    assert.ok([...q.figure.svg.matchAll(/font-size="(\d+)"/g)].every((m) => +m[1] >= 20), id); assert.doesNotMatch(q.figure.svg, /NaN|undefined/, id);
    if (h.loai === 'dong-ho') parts(q, 'data-hand="minute"').forEach((l, i) => near((Math.atan2(l.x2 - l.x1, l.y1 - l.y2) * 30 / Math.PI + 60) % 60, h.mat[i].phut, id));
  });
  assert.deepEqual(dem, { day: 10, bang: 22, cot: 5, gap: 4, 'dong-ho': 2, 'nhiet-ke': 3, tranh: 1, duong: 2 });
});
