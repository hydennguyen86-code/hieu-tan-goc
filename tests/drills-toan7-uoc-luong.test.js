/* Bộ luyện Toán 7 ước lượng, thử lại và chọn cách làm (drills/toan7-uoc-luong-1.js, -2.js): 62 kĩ năng × 2 câu.
 * Kiểm khung, cân bằng đáp án; TÍNH LẠI đáp án từ số trong hình và bảng; tính từng biểu thức ở phương án; đo hình đã vẽ. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
[...pathScripts(), 'drills/toan7-uoc-luong-1.js', 'drills/toan7-uoc-luong-2.js'].forEach(env.run);
const plain = (x) => JSON.parse(JSON.stringify(x));
const SETS = plain([...KL.toan7UocLuong1Drills, ...KL.toan7UocLuong2Drills]);
const QS = SETS.flatMap((s) => s.questions);
const byId = Object.fromEntries(QS.map((q) => [q.id, q]));
const right = (q) => q.options.find((o) => o.correct);
const attrs = (tag) => Object.fromEntries([...tag.matchAll(/([\w-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));
const parts = (q, re) => (q.figure.svg.match(new RegExp('<\\w+[^>]*' + re + '[^>]*>', 'g')) || []).map(attrs);
const near = (a, b, msg, e) => assert.ok(Math.abs(a - b) < (e || 0.3), msg + ': ' + a + ' ≠ ' + b);

test('khung: 10 bộ, 62 kĩ năng, mỗi kĩ năng 2 câu, xem lại đúng bài, đủ hai thứ tiếng', () => {
  const skills = plain(KL.today.SKILLS);
  assert.equal(SETS.length, 10); assert.equal(QS.length, 124); assert.equal(new Set(QS.map((q) => q.id)).size, 124);
  assert.equal(new Set(SETS.flatMap((s) => s.levels.map((l) => l.key))).size, 62);
  SETS.forEach((s) => {
    assert.match(s.id, /^toan7-ul-[a-z-]+$/); assert.match(s.title.vi, /^Toán 7 · Ước lượng, thử lại: /); assert.match(s.title.en, /^Maths 7 · Estimate and check: /);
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
  at.forEach((n) => assert.ok(n >= 27 && n <= 35, at.join()));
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
const ps = (s) => nums(s)[0];
const chi = (id, dung) => byId[id].options.forEach((o) => assert.equal(!!dung(o.text.vi), !!o.correct, id + ' ' + o.text.vi));
/** Bảng có đúng một dòng đạt và đáp án gọi tên dòng đó. */
const mot = (id, dat) => { const r = D(id).hang.map((x) => x.map((c) => c.vi || c)).filter(dat); assert.equal(r.length, 1, id); assert.ok(right(byId[id]).text.vi.endsWith(r[0][0]), id + ' ' + r[0][0]); };
/** Khoảng "Từ a đến b": chỉ khoảng của đáp án chứa giá trị v. */
const khoang = (id, v) => byId[id].options.forEach((o) => { const x = nums(o.text.vi), y = nums(o.text.en); assert.deepEqual(x, y, id); const [a, b] = x.length === 2 ? x : [0, x[0]]; assert.equal(a <= v && v <= b, !!o.correct, id + ' ' + o.text.vi); });
/** Tính một biểu thức viết trong phương án (· : ÷ − ² và ngoặc; dấu phẩy hay chấm thập phân); x, a, b là số thay vào. */
const tinh = (s, v = {}) => {
  const e = s.replace(/^(Tính|Compute|Lấy) /, '').replace(/(\d) (?=\d{3})/g, '$1').replace(/(\d),(?=\d)/g, '$1.').replace(/([\d)])(?=[xab(])/g, '$1*').replace(/[xab]/g, (c) => '(' + v[c] + ')').replace(/²/g, '**2').replace(/[·×]/g, '*').replace(/°/g, '').replace(/[:÷]/g, '/').replace(/−/g, '-').replace(/ /g, '');
  assert.match(e, /^[\d.()+\-*/]+$/, s); return Function('return ' + e)();
};
/** Chỉ biểu thức của đáp án có giá trị v (thử với mỗi bộ số thay vào). */
const bt = (id, v, vars) => byId[id].options.forEach((o) => ['vi', 'en'].forEach((g) => assert.equal(Math.abs(tinh(o.text[g], vars) - v) < 1e-9, !!o.correct, id + ' ' + o.text[g])));
const hop = (id, yes) => say(id, yes ? /^(Đúng|Hợp lí|Đủ)/ : /^(Sai|Không)/);

test('số và đại số: tính lại từ hình, bảng và đề', () => {
  assert.ok((-7 / 4) * (-2 / 5) * (-3 / 8) < 0); hop('r-sign-tt7', false); khoang('r-frac-tt7', 7 / 8 + 11 / 12 - 1 / 4);
  const tr = (id) => D(id).diem.map((p) => D(id).tu + p.vach / D(id).chia);
  const [a, b] = tr('r-order-tt7'); assert.ok(a < b && b < 0); hop('r-order-tt7', true); assert.ok(-13 / 27 > -1 / 2 && -17 / 31 < -1 / 2); say('r-order-tt8', /−1\/2$/); say('r-frac-tt8', /^Cách B$/);
  assert.ok(3 ** 5 * 3 ** 2 / 3 ** 3 !== 3 ** 7); hop('pow-rules-tt7', false); assert.equal((4 ** 3) ** 2 / 4 ** 4, 16); say('pow-rules-tt8', /= 4²$/); assert.ok((-2 / 3) ** 5 < (-2 / 3) ** 4 && (-2 / 3) ** 5 > (-2 / 3) ** 3); hop('pow-sign-tt7', true); say('pow-sign-tt8', /số đối/); assert.ok(0.4 ** 3 < 0.4); hop('pow-value-tt7', false); say('pow-value-tt8', /cùng cơ số 2/);
  const [p] = tr('real-sqrt-tt7'); near(p, Math.sqrt(55), 'P', 0.05); hop('real-sqrt-tt7', true); assert.equal(11 * 11, 121); say('real-sqrt-tt8', /^Tính 11 · 11/); hop('real-sets-tt7', false); say('real-sets-tt8', /tuần hoàn/);
  assert.deepEqual(tr('real-line-tt7'), [-2.5, 2.5]); hop('real-line-tt7', true); say('real-line-tt8', /hai phía$/); near(tr('real-round-tt7')[0], 3.4, 'K', 1e-9); assert.equal(Math.round(3.4), 3); hop('real-round-tt7', true); say('real-round-tt8', /20 · 5/);
  const t = D('prop-cross-tt7').hang.map((r) => [+r[1], +r[2]]); assert.deepEqual([t[1][0] - t[0][0], t[1][1] - t[0][1]], [3, 3]); assert.notEqual(t[0][0] * t[1][1], t[0][1] * t[1][0]); hop('prop-cross-tt7', false); assert.equal(14 * 6, 21 * 4); say('prop-cross-tt8', /chéo nhau/);
  assert.notEqual(D('prop-share-tt7').phan[0].so, 100 * 3 / 12); hop('prop-share-tt7', false); const m = 48 / (8 - 4); assert.equal(8 * m - 4 * m, 48); assert.notEqual(48 / 3, m); say('prop-share-tt8', /8 − 4/);
  const k = D('pq-kind-tt7').hang.map((r) => r[1] / r[0]); assert.ok(new Set(k).size > 1); hop('pq-kind-tt7', true); say('pq-kind-tt8', /tích a · b/);
  D('pq-direct-tt7').diem.forEach((d, i) => assert.equal(d.so, 40 * (i + 1))); hop('pq-direct-tt7', true); bt('pq-direct-tt8', 420); assert.equal(8 * 15 / 12, 10); say('pq-inverse-tt7', /18 giờ/);
  const c = D('pq-inverse-tt8').hang; assert.equal(c[0][0] * c[0][1], c[1][0] * c[1][1]); say('pq-inverse-tt8', /3 · 16 rồi chia cho 6$/); assert.equal(sum(bar('dp-check-tt7')), 80); say('dp-check-tt7', /^Đúng.*= 80$/); say('dp-check-tt8', /100%/); hop('dp-decide-tt7', false); say('dp-decide-tt8', /liên tiếp nào tăng/);
  hop('aexpr-words-tt7', false); assert.equal(2 * (10 + 15), 50); bt('aexpr-words-tt8', 8000 * 3 + 14000 * 2 - 5000, { a: 3, b: 2 }); assert.equal(3 * 4 + 4 + 1, 17); hop('poly-value-tt7', false); say('poly-value-tt8', /^4 · \(−3\)² − 5 · \(−3\) \+ 6$/);
  hop('poly-collect-tt7', false); const A = (x) => 3 * x * x - 4 * x + 2 * x * x + x - 5; assert.equal(A(1), -3); assert.equal(5 - 3 - 5, -3); say('poly-collect-tt8', /x = 1/); hop('poly-root-tt7', false); assert.equal(D('poly-root-tt8').hang.filter((r) => r[1] === '0').length, 1); say('poly-root-tt8', /H\(x\) bằng 0$/);
  bt('prob-value-tt8', 12 / 20); const th = bar('prob-value-tt7'); assert.equal(th[0] / th[1], 6 / 5); assert.ok(th[0] / sum(th) < 1); hop('prob-value-tt7', false); assert.ok(!D('prob-kind-tt7').phan.some((x) => /Vàng/.test(x.nhan.vi))); hop('prob-kind-tt7', true); say('prob-kind-tt8', /cả 6 viên/);
  assert.equal(48 / 6 * 2 - 9, 7); say('ot-order-tt7', /16, lớn hơn/); say('ot-order-tt8', /2² ở trong ngoặc/); assert.notEqual(2 * 3 - 9, 15); hop('ot-move-tt7', false); say('ot-move-tt8', /\+x và 7\/10 sang trái thành −7\/10$/);
});

test('đa thức: thay số vào hai vế', () => {
  const de = (x) => (4 * x * x - 3 * x + 2) - (2 * x * x - 5 * x + 6), kqs = (x) => 2 * x * x - 8 * x - 4; assert.deepEqual([de(1), kqs(1), de(0) - kqs(0)], [0, -10, 0]); say('pop-addsub-tt7', /được 0, còn kết quả ra −10$/);
  [1, 2, 5].forEach((x) => bt('pop-addsub-tt8', 3 * x + 6, { x })); [4, 5, 9].forEach((x) => bt('pop-mul-tt8', (2 * x + 7) * (x - 2), { x })); assert.deepEqual([(3 - 2) * 6, 3 - 10], [6, -7]); hop('pop-mul-tt7', false); say('pop-check-tt7', /4 · 5 = 20/);
  D('pop-check-tt8').hang.forEach((r) => { const [x, l, p] = r.map((c) => nums(c)[0]); assert.equal((x + 2) * (x - 5), l); assert.equal(x * x - 10, p); }); say('pop-check-tt8', /mọi hạng tử chứa x thành 0/);
  [2, 3].forEach((x) => { assert.notEqual(7 * x * x * (2 * x * x - 3 * x), 14 * x ** 4 - 21 * x ** 3 + 7 * x * x); assert.equal((x + 2) * (2 * x + 2) + x + 5, 2 * x * x + 7 * x + 9); assert.equal((x + 2) * (2 * x + 3) + 3, 2 * x * x + 7 * x + 9); }); say('pdiv-mono-tt7', /thiếu \+ 7x²$/); say('pdiv-mono-tt8', /^Nhân Q\(x\)/); hop('pdiv-long-tt7', false); say('pdiv-long-tt8', /3x² cho x/);
});

test('hình học: tính lại số đo', () => {
  const v = D('prism-volume-tt7'); assert.equal(v.dai * v.rong * v.cao, 120); hop('prism-volume-tt7', true); bt('prism-volume-tt8', 1065); const c = D('box-cube-tt7'); assert.equal(4 * (c.dai + c.rong + c.cao), 80); hop('box-cube-tt7', true); assert.equal(Math.sqrt(294 / 6), 7); say('box-cube-tt8', /294 cho 6/);
  hop('prism-faces-tt7', false); say('prism-faces-tt8', /hình chữ nhật/); assert.equal((5 + 7 + 8) * 12, 240); hop('prism-lateral-tt7', true); say('prism-lateral-tt8', /^Tích của chu vi đáy/);
  const du = D('tri-ineq-tt7').hang.map((r) => r.slice(1).map((x) => nums(x)[0]).sort((x, y) => x - y)); assert.equal(du.filter(([x, y, z]) => x + y <= z).length, 1); hop('tri-ineq-tt7', false); say('tri-ineq-tt8', /8 \+ 9 có lớn hơn 15/); const t = D('tri-angle-tt7').canh; assert.ok(t[2] > t[1]); hop('tri-angle-tt7', false); say('tri-angle-tt8', /góc P/); hop('tri-perp-tt7', true); say('tri-perp-tt8', /vuông góc/);
  assert.equal(180 - 76 - 48, D('cong-sum-tt7').goc[2]); hop('cong-sum-tt7', true); say('cong-sum-tt8', /128° − 53°/); assert.ok(8 * Math.sin(40 * Math.PI / 180) < 6 && 6 < 8, 'hai tam giác khác nhau cùng dữ kiện'); hop('cong-case-tt7', false); assert.deepEqual(D('cong-case-tt8').goc.slice(0, 2), [52, 64]); say('cong-case-tt8', /g\.c\.g/);
  assert.notEqual(180 - 2 * 58, 58); hop('iso-angle-tt7', false); bt('iso-angle-tt8', 49); const q = D('iso-axis-tt7').canh; assert.equal(q[0], q[2]); hop('iso-axis-tt7', true); say('iso-axis-tt8', /trung điểm I/); bt('rt-angle-tt8', 34); assert.equal(90 - 28, 62); hop('rt-angle-tt7', true); const r = D('rt-case-tt7').canh; assert.equal(r[0] ** 2 + r[2] ** 2, r[1] ** 2); hop('rt-case-tt7', true); say('rt-case-tt8', /N = góc K/);
  assert.equal(180 - 63, 117); hop('ang-pair-tt7', true); say('ang-pair-tt8', /chung một cạnh/); hop('ang-proof-tt7', false); say('ang-proof-tt8', /kề bù/); assert.notEqual(52 * 2, 96); hop('ang-bisect-tt7', false); say('ang-bisect-tt8', /^Cách 2$/); hop('par-pairs-tt7', false); say('par-pairs-tt8', /đồng vị góc 2/); const g = D('par-test-tt7'); assert.equal(g.goc2 - g.goc, 8); hop('par-test-tt7', true); say('par-test-tt8', /180°/);
  hop('thm-gtkl-tt7', false); say('thm-gtkl-tt8', /KL: a \/\/ b$/); hop('thm-proof-tt7', false); say('thm-proof-tt8', /90° − C/);
  const p = D('gr-measure-tt7').canh; assert.ok(p[1] < p[0] + p[2]); hop('gr-measure-tt7', true); say('gr-measure-tt8', /tia đối/); const s = D('gr-shortest-tt7').hang.map((x) => nums(x[2])[0]); assert.ok(s[1] < s[0]); hop('gr-shortest-tt7', false); say('gr-shortest-tt8', /47 − 29.*47 \+ 29$/);
  assert.equal(24 * 2 / 3, 16); hop('tm-centroid-tt7', true); say('tm-centroid-tt8', /hai đường trung tuyến/); assert.equal(180 - (52 + 48) / 2, 130); say('tm-bisector-tt7', /^Bác bỏ được.*BIC tù$/); say('tm-bisector-tt8', /phân giác/); hop('tm-tell-tt7', false); say('tm-tell-tt8', /DB và DC/);
  assert.ok(D('alt-foot-tt7').goc[0] > 90); hop('alt-foot-tt7', true); say('alt-foot-tt8', /về phía A/); const [x, y, z] = D('alt-circum-tt7').canh, u = (x + y + z) / 2; near(x * y * z / 4 / Math.sqrt(u * (u - x) * (u - y) * (u - z)), 6.25, 'bán kính', 1e-9); hop('alt-circum-tt7', true); say('alt-circum-tt8', /trung trực/);
});

test('đo đạc và biểu đồ: tính lại', () => {
  const h = D('m7-pk-direct-tt7').hang.map((r) => [nums(r[0])[0], nums(r[1])[0]]); assert.deepEqual(h.filter(([a, b]) => Math.abs(b / a - 0.15) > 1e-9), [[180, 18]]); say('m7-pk-direct-tt7', /180 tờ/); say('m7-pk-direct-tt8', /250 tờ không bìa/);
  const s = D('m7-pk-cover-tt7').hang.map((r) => [nums(r[1])[0], nums(r[2])[0]]); near((s[1][1] - s[0][1]) / (s[1][0] - s[0][0]), 0.1, 'một tờ', 1e-9); hop('m7-pk-cover-tt7', true); bt('m7-pk-cover-tt8', 0.12);
  hop('data-kind-tt7', false); say('data-kind-tt8', /cả bốn khối/); assert.equal(D('data-pie-tt7').phan[2].so * 3.6, 90); hop('data-pie-tt7', true); say('data-pie-tt8', /50 : 30$/); assert.deepEqual(D('data-line-tt7').diem.map((d) => d.so), [20, 40, 40, 60]); hop('data-line-tt7', false); say('data-line-tt8', /so phần tăng với 92$/);
});

test('câu xét lời: đúng và sai chia gần đều', () => {
  const T = QS.filter((q) => /-tt7$/.test(q.id)).map((q) => right(q).text.vi), d = T.filter((s) => /^(Đúng|Hợp lí|Đủ|Bác bỏ được)/.test(s)).length, s = T.filter((x) => /^(Sai|Không)/.test(x)).length;
  assert.ok(d >= 23 && s <= 34, d + ' / ' + s);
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
    if (h.loai === 'dong-ho') parts(q, 'data-hand="minute"').forEach((l, i) => near((Math.atan2(l.x2 - l.x1, l.y1 - l.y2) * 30 / Math.PI + 60) % 60, h.mat[i].phut, id));
    if (h.loai === 'thuoc') { const o = parts(q, 'data-part="object"')[0], t = parts(q, 'data-cm="'); near(+o.width / (t[1].x1 - t[0].x1), h.den - h.tu, id); }
    if (h.loai === 'tam-giac') { const [A, B, C] = PT(parts(q, 'data-part="triangle"')[0].points), k = dist(B, C) / h.canh[1]; near(dist(A, B) / k, h.canh[0], id); near(dist(A, C) / k, h.canh[2], id); }
    if (h.loai === 'hop') [h.dai, h.rong, h.cao].forEach((x) => assert.ok(q.figure.svg.includes('>' + x + ' ' + (h.donVi.vi || h.donVi) + '<'), id + ' ' + x));
    if (h.loai === 'quat') assert.equal(sum(h.phan.map((x) => x.so)), 100, id);
    if (h.loai === 'tam-giac-goc') { const [A, B, C] = PT(parts(q, 'data-part="triangle"')[0].points); near(angle(A, B, C), h.goc[0], id, 0.5); near(angle(B, A, C), h.goc[1], id, 0.5); }
    if (h.loai === 'hai-duong') { const l = parts(q, 'data-part="line"'), c = huong(parts(q, 'data-part="cut"')[0]); near(c - huong(l[0]), h.goc, id, 0.5); near((c - huong(l[1]) + 180) % 180, h.goc2 || h.goc, id, 0.5); }
  });
  assert.deepEqual(dem, { day: 8, bang: 16, truc: 4, quat: 4, gap: 3, cot: 2, hop: 3, 'tam-giac': 6, 'tam-giac-goc': 6, 'goc-giao': 2, 'hai-duong': 3 });
});
