/* Bộ luyện Toán 7 tìm chỗ nhầm và đổi một dữ kiện (drills/toan7-tim-loi-1.js, -2.js): 62 kĩ năng × 2 câu.
 * Kiểm khung, cân bằng đáp án; TÍNH LẠI từng bước trong sơ đồ để tìm bước sai; đối chiếu bảng và hình; tính trước và sau khi đổi. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
[...pathScripts(), 'drills/toan7-tim-loi-1.js', 'drills/toan7-tim-loi-2.js'].forEach(env.run);
const plain = (x) => JSON.parse(JSON.stringify(x));
const SETS = plain([...KL.toan7TimLoi1Drills, ...KL.toan7TimLoi2Drills]);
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
    assert.match(s.id, /^toan7-tl-[a-z-]+$/); assert.match(s.title.vi, /^Toán 7 · Tìm chỗ nhầm, thử đổi: /); assert.match(s.title.en, /^Maths 7 · Spot the slip, try a change: /);
    s.levels.forEach((l) => {
      const qs = s.questions.filter((q) => q.level === l.key), sk = skills.find((x) => x.id === l.key);
      assert.deepEqual(qs.map((q) => q.id), [l.key + '-tt9', l.key + '-tt10']);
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
const cell = (c) => c.vi || c;
const sum = (a) => a.reduce((x, y) => x + y, 0);
const say = (id, re) => assert.match(right(byId[id]).text.vi, re, id);
const MU = '⁰¹²³⁴⁵⁶⁷⁸⁹';
/** Tính một biểu thức như viết trong sơ đồ: số mũ nhỏ, căn, phân số, đơn thức liền nhau (4x²) là một khối. */
const tinh = (s, x) => {
  const e = s.replace(/^=\s*/, '').replace(/^[^:=]*[a-zà-ỹ]{2,}[^:]*: /i, '').replace(/(\d) (?=\d{3}(?!\d))/g, '$1').replace(/(\d),(?=\d)/g, '$1.').replace(/−/g, '-')
    .replace(new RegExp('([' + MU + '])', 'g'), (c) => '**' + MU.indexOf(c)).replace(/(\d*)x((?:\*\*\d)?)/g, (m, a, b) => '(' + (a || 1) + '*(' + x + ')' + b + ')')
    .replace(/√\(/g, 'Math.sqrt(').replace(/√(\d+)/g, 'Math.sqrt($1)').replace(/([\d)])\(/g, '$1*(').replace(/·/g, '*').replace(/[:÷]/g, '/').replace(/\|([^|]+)\|/g, 'Math.abs($1)').replace(/ /g, '');
  assert.match(e.replace(/Math\.(sqrt|abs)/g, ''), /^[\d.()+\-*/]+$/, s); return Function('return ' + e)();
};
const bang = (a, b) => Math.abs(a - b) < 1e-9;
/** Bài làm của bạn đúng hoàn toàn ở đúng những câu này. */
const DUNG_HET = ['r-frac', 'pow-sign', 'real-round', 'prop-cross', 'pq-direct', 'poly-root', 'prism-volume', 'tri-perp', 'cong-sum', 'ang-proof', 'par-test', 'm7-pk-cover', 'data-pie', 'pop-check', 'ot-move', 'alt-circum'];

test('lời hỏi không báo trước bài làm đúng hay sai; khoảng 1/4 số bài làm là đúng', () => {
  const T9 = QS.filter((q) => /-tt9$/.test(q.id)); assert.equal(T9.length, 62);
  T9.forEach((q) => { assert.equal(q.kind, 'find-error'); if (q.id === 'm7-pk-direct-tt9') return; assert.doesNotMatch(q.prompt.vi, /nhầm|đúng chưa/, q.id); assert.doesNotMatch(q.prompt.en, /mistake/i, q.id); assert.match(q.prompt.vi, /[Nn]hận xét nào/, q.id); });
  assert.deepEqual(T9.filter((q) => /^Đúng hết/.test(right(q).text.vi)).map((q) => q.level).sort(), [...DUNG_HET].sort());
  /* Bài làm sai vẫn phải có một phương án khen đúng, để "đúng hết" không tự lộ là đáp án. */
  T9.filter((q) => !DUNG_HET.includes(q.level) && !['m7-pk-direct-tt9', 'pow-value-tt9', 'real-sets-tt9'].includes(q.id)).forEach((q) => assert.ok(q.options.some((o) => !o.correct && /^Đúng hết| đúng|hợp lí|hợp lý/.test(o.text.vi)), q.id));
  QS.filter((q) => /-tt10$/.test(q.id)).forEach((q) => assert.equal(q.kind, 'what-if'));
});

test('sơ đồ biến đổi: tính từng ô, bước lệch đầu tiên trùng với đáp án', () => {
  Object.entries({ 'r-sign': 3, 'r-frac': 0, 'pow-sign': 0, 'pow-rules': 2, 'real-sqrt': 2, 'poly-value': 2, 'ot-order': 2, 'pop-addsub': 2, 'pop-mul': 2, 'pdiv-mono': 3 }).forEach(([k, buoc]) => ['vi', 'en'].forEach((g) => {
    const id = k + '-tt9', o = D(id).o.map((c) => c[g].replace(/^P\(−3\) = /, '')); let lech = 0;
    [2, 3, 5].forEach((x) => { const v = o.map((s) => tinh(s, x)), i = v.findIndex((y) => !bang(y, v[0])) + 1; lech = lech || i; if (i) { assert.equal(i, buoc, id + ' ' + v); v.slice(i).forEach((y) => assert.ok(bang(y, v[i - 1]), id + ' sau bước sai: ' + v)); } });
    assert.equal(lech, buoc, id);
    if (buoc) assert.match(right(byId[id]).text[g], new RegExp('^(Bước|Step) ' + buoc + ' '), id);
  }));
});

test('sơ đồ và bài làm khác: giải lại bằng số', () => {
  const buoc = (o) => Object.entries(o).forEach(([k, v]) => { assert.match(right(byId[k + '-tt9']).text.vi, new RegExp('^(Bước|Dòng|Bộ) ' + v + ' sai: '), k); assert.match(right(byId[k + '-tt9']).text.en, new RegExp('^(Step|Row|Set) ' + v + ' is wrong: '), k); });
  buoc({ 'aexpr-words': 3, 'iso-angle': 2, 'poly-collect': 2, 'pow-value': 2, 'box-cube': 1, 'prism-lateral': 1, 'prob-kind': 2, 'prop-share': 2, 'pq-inverse': 2, 'real-sets': 2, 'real-line': 2, 'tri-ineq': 2, 'data-kind': 3, 'gr-shortest': 2, 'pdiv-long': 3, 'thm-gtkl': 2, 'thm-proof': 3, 'tm-centroid': 2, 'tm-tell': 3 });
  assert.ok(bang(-2 / 6, -5 / 15)); assert.equal(12 / -4 * 5, -15); assert.equal(2 * 18 + 3 * 18, 90); assert.equal(12 * 10 / 8, 15); assert.ok(bang(5 / 4 - 3 / 8, 7 / 8));
  assert.equal(180 - 48 - 67, 65); assert.equal(180 - 65, 48 + 67); assert.equal(5 * 6 / 2 * 8, 120); assert.equal(180 - 35 - 50, 95); assert.ok(bang((14.8 - 8.4) / (140 - 60), 0.08)); assert.equal(Math.round(47852 / 100) * 100, 47900);
  assert.equal(300 * 35 / 100, 105); assert.ok(bang(360 * 0.35, 126)); assert.equal(D('data-pie-tt9').phan.find((p) => p.nhan.vi === 'Xoài').so, 35); assert.ok(9 < 15 && 15 < 16);
  [2, 3].forEach((x) => { assert.equal(5 * x * x - 3 * x + 2 * x ** 3 - 5 * x * x + 4 * x - 7, 2 * x ** 3 + x - 7); assert.equal((x + 1) * (2 * x + 3) + 4, 2 * x * x + 5 * x + 7); });
  assert.equal(2 * (8 + 5), 26); assert.equal(18 / 3, 6); assert.equal(180 - 68, 112); assert.equal(104 - 48, 56); assert.equal(90 - 34, 56); say('ang-pair-tt9', /112°/); say('ang-bisect-tt9', /56°/); say('rt-angle-tt9', /56°/); say('iso-angle-tt9', /Q và R/);
});

test('bảng và hình: chỉ đúng chỗ đáp án nêu là sai', () => {
  const sai = (id, dat) => D(id).hang.map((r, i) => [i + 1, dat(r.map(cell))]).filter((x) => !x[1]).map((x) => x[0]);
  assert.deepEqual(sai('pow-value-tt9', (r) => bang(tinh(r[1]), tinh(r[2]))), [2]);
  const tg = (r) => { const a = nums(r[1]).sort((x, y) => x - y); return (a[0] + a[1] > a[2]) === !/^Không/.test(r[2]); }; assert.deepEqual(sai('tri-ineq-tt9', tg), [2]); assert.deepEqual(sai('gr-shortest-tt9', tg), [2]);
  assert.deepEqual(sai('poly-root-tt9', (r) => r[0] ** 2 - 5 * r[0] + 6 === +r[1]), []);
  assert.deepEqual(sai('pop-check-tt9', (r) => tinh(r[0], 1) === nums(r[1])[0]), []); assert.notEqual(tinh('(x − 2)(x + 3)', 1), tinh('x² + 5x − 6', 1));
  assert.deepEqual(D('prism-faces-tt9').hang.map((r, i) => { const n = 3 + i; return [n + 2 === +r[1], 2 * n === +r[2], 3 * n === +r[3]]; }), [[true, true, true], [true, true, false]]); say('prism-faces-tt9', /12$/);
  const mat = [1, 2, 3, 4, 5, 6], loai = (f) => { const n = mat.filter(f).length; return n === 6 ? 'Chắc chắn' : n ? 'Ngẫu nhiên' : 'Không thể'; };
  assert.deepEqual(D('prob-kind-tt9').hang.map((r, i) => cell(r[2]) === loai([(x) => x < 7, (x) => x % 5 === 0, (x) => x % 2 === 0, (x) => x === 8][i])), [true, false, true, true]);
  assert.deepEqual(sai('real-sets-tt9', (r) => (r[2] === 'Số hữu tỉ') === !(/^√/.test(r[1]) && !Number.isInteger(Math.sqrt(+r[1].slice(1))))), [2]);
  assert.deepEqual(sai('m7-pk-direct-tt9', (r) => bang(r[2] / r[1], 0.09)), [3]); say('m7-pk-direct-tt9', /^Chồng C: .*27 mm$/);
  const k = D('pq-kind-tt9').hang.map((r) => r[0] * r[1]); assert.equal(new Set(k).size, 3); D('pq-kind-tt9').hang.forEach((r) => assert.equal(+r[0] + +r[1], 12));
  const the = D('prob-value-tt9').cot.map((c) => c.so); assert.equal(sum(the), 20); say('prob-value-tt9', /= 20/); const bong = D('dp-decide-tt9').cot.map((c) => c.so); assert.equal(sum(bong), 40); assert.equal(Math.max(...bong), bong[0]);
  const xe = D('dp-check-tt9').phan.map((p) => p.so).sort((a, b) => b - a); assert.equal(xe[0] + xe[1] + xe[2], 90); assert.equal(D('dp-check-tt9').phan.find((p) => p.so === xe[3]).nhan.vi, 'Xe máy');
  const tr = (id) => D(id).diem.map((p) => D(id).tu + p.vach / D(id).chia); assert.deepEqual(tr('r-order-tt9'), [-5 / 4, -3 / 4]); assert.deepEqual(tr('r-order-tt10'), [-1.5, 0.5]); assert.deepEqual(tr('real-line-tt10'), [3.5]);
  const nd = D('data-line-tt9').diem; assert.equal(nd.reduce((a, b) => (b.so > a.so ? b : a)).nhan.vi, '13h'); assert.equal(nd[3].so, 28);
  const [ab, bc, ca] = D('tri-angle-tt9').canh; assert.ok(bc > ca && ca > ab); say('tri-angle-tt9', /BC = 9 cm nên lớn nhất/);
  QS.filter((q) => q.data && q.data.loai === 'tam-giac-goc').forEach((q) => { assert.equal(sum(q.data.goc), 180, q.id); q.data.chu.forEach((c, i) => { if (/\d/.test(c.vi || c)) assert.equal(nums(c)[0], q.data.goc[i], q.id); }); });
  assert.equal(D('par-test-tt9').goc, 68); assert.equal(180 - 112, 68); assert.equal(180 - D('par-pairs-tt9').goc, 118);
});

test('đổi một dữ kiện: tính cả trước và sau khi đổi', () => {
  const so = (id, x) => ['vi', 'en'].forEach((g) => assert.deepEqual(nums(right(byId[id + '-tt10']).text[g]), x, id + ' ' + g));
  assert.ok([[1, -2, 3, 4], [-1, -2, -3, 4]].every(([a, b, c, d]) => a * b * c * d < 0 && -a * -b * c * d < 0)); say('r-sign-tt10', /vẫn mang dấu âm/); assert.ok(bang((1 / 2) / (2 / 3), (1 / 2) / (1 / 3) / 2)); say('r-frac-tt10', /một nửa/); assert.equal(1.5 - -0.5, 2); say('r-order-tt10', /^M' bên phải N'.*2$/);
  [1, 2, 3, 4].forEach((n) => assert.equal((-4) ** n !== -(4 ** n), n % 2 === 0)); say('pow-sign-tt10', /số chẵn$/); assert.equal(2 ** 3 * 2 ** 4, 4 * 2 ** 2 * 2 ** 3); say('pow-rules-tt10', /gấp 4 lần/); say('pow-value-tt10', /một nửa/); say('real-sqrt-tt10', /gấp 3 lần/); say('real-sets-tt10', /gấp 2 lần/);
  assert.ok(12 < 12.25 && 12.25 < 13 && 13 < 16); say('real-line-tt10', /Sang phải vạch 3,5.*trái vạch 4/); assert.equal((6.348).toFixed(1), '6.3'); so('real-round', [+(6.4 - 6.3).toFixed(1), +(6.358).toFixed(1)]);
  assert.ok(bang(3 * 2 / 3, 3 * 4 / 6)); const hieu = (t) => t * 5 / 8 - t * 3 / 8; so('prop-share', [hieu(120), hieu(240)]); assert.notEqual((4 * 1 + 5) / 1, (4 * 2 + 5) / 2); say('pq-kind-tt10', /^Không còn tỉ lệ thuận và cũng không tỉ lệ nghịch/); say('pq-direct-tt10', /20%/); assert.ok(bang(1 / 1.5, 2 / 3)); so('pq-inverse', [2, 3]);
  so('aexpr-words', [1500 + 200, 30000 - 10000]); assert.equal(3 * (-2) ** 2 + 5, 3 * 2 ** 2 + 5); so('poly-collect', [3, 2]); so('poly-root', [10 / 2 - 6 / 2, 5]); assert.equal((3 + 3) / (8 + 8), 3 / 8); so('prob-value', [3, 8]); so('box-cube', [12 * 8 * 6 / (6 * 4 * 3)]);
  so('prism-faces', [6 - 5, 12 - 9]); say('prism-volume-tt10', /giữ nguyên/); so('prism-lateral', [4 * 5 * 2.5]); assert.equal(4 * 5 * 5, 100); assert.ok(5 + 8 > 12 && 5 + 8 === 13); so('tri-ineq', [5, 8, 13]); assert.ok(5 + 6 > 8); say('tri-angle-tt10', /góc N.*MP = 8/); say('tri-perp-tt10', /dài hơn 6 m/);
  so('cong-sum', [15, 180 - 50 - 85]); so('iso-angle', [70 - 60, (180 - 60) / 2]); so('iso-axis', [1, 3]); so('ang-pair', [3, 15, 2, 15]); assert.equal(110 / 2 + 70 / 2, 90); so('ang-bisect', [90]); so('par-pairs', [10, 84]); say('par-test-tt10', /không song song/);
  /* AB = 9, AC = 6, góc B = 35°: dựng được hai tam giác khác nhau; còn góc A xen giữa thì chỉ một, và là hình đang vẽ. */
  const R = Math.PI / 180, h = 9 * Math.sin(35 * R); assert.ok(h < 6 && 6 < 9); near(Math.sqrt(81 + 36 - 108 * Math.cos(35 * R)), D('cong-case-tt10').canh[1], 'BC', 0.01); say('cong-case-tt10', /^Không còn đủ/);
  assert.ok(bang(0.5 / 50, 0.01) && bang(0.5 / 250, 0.002)); say('m7-pk-direct-tt10', /0,01 mm xuống 0,002 mm/); [40, 100].forEach((n) => assert.ok(bang(2 * (0.1 * n + 3) - (0.1 * 2 * n + 3), 3))); say('m7-pk-cover-tt10', /bé hơn gấp đôi đúng 3 mm/); assert.ok(Math.tan(30 * R) < 1); say('gr-measure-tt10', /ngắn hơn AB/); say('gr-shortest-tt10', /dài hơn 18 m/);
  const v = D('data-line-tt10').diem.map((d) => d.so); assert.ok(v[1] === v[2] && 40 > v[1]); say('data-line-tt10', /T3–T4.*đi lên/); so('ot-order', [18 - 4 * 3, (18 - 4) * 3, 36]); so('ot-move', [5, 6 - 2.5, 6 + 2.5]);
  [1, 2, 3].forEach((x) => { assert.equal((x + 3) * (x - 5), x * x - 2 * x - 15); assert.equal((x + 2) * (x + 3) + 2, x * x + 5 * x + 8); assert.equal((x + 2) * (x + 3), x * x + 5 * x + 6); assert.notEqual((x + 2) * (x - 4), x * x - 8); assert.equal(18 * x ** 5, 3 * x ** 3 * 6 * x * x); assert.equal(-(4 * x * x - 3 * x + 5), -4 * x * x + 3 * x - 5); });
  so('pop-mul', [8, -2, 15, -15]); say('pop-addsub-tt10', /−4x² \+ 3x − 5$/); say('pdiv-mono-tt10', /6x²/); say('pdiv-long-tt10', /x \+ 3, còn dư giảm về 0/); assert.equal((0 + 2) * (0 - 4), -8); so('pop-check', [-8]);
  so('rt-angle', [12, 90 - 28]); so('tm-centroid', [2]); so('tm-bisector', [(180 - 60 - 50) / 2]); so('alt-circum', [1, 0]); say('tm-tell-tt10', /trùng nhau/); say('alt-foot-tt10', /đỉnh góc vuông A/);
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
  assert.deepEqual(dem, { day: 25, truc: 3, bang: 13, quat: 2, gap: 3, cot: 2, hop: 3, 'tam-giac': 3, 'tam-giac-goc': 10, 'goc-giao': 2, 'hai-duong': 3 });
});
