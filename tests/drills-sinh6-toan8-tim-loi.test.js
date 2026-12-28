/* Bộ luyện Sinh học 6 và Toán 8 tìm chỗ nhầm và đổi một dữ kiện (drills/sinhhoc6-tim-loi-1.js, toan8-tim-loi-1.js, -2.js): 97 kĩ năng × 2 câu.
 * Kiểm khung, cân bằng đáp án; TÍNH LẠI từ số trong hình và bảng; đối chiếu ô sai với kiến thức; đếm hình đã vẽ. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
[...pathScripts(), 'drills/sinhhoc6-tim-loi-1.js', 'drills/toan8-tim-loi-1.js', 'drills/toan8-tim-loi-2.js'].forEach(env.run);
const plain = (x) => JSON.parse(JSON.stringify(x));
const SETS = plain([...KL.sinhhoc6TimLoi1Drills, ...KL.toan8TimLoi1Drills, ...KL.toan8TimLoi2Drills]);
const QS = SETS.flatMap((s) => s.questions);
const byId = Object.fromEntries(QS.map((q) => [q.id, q]));
const right = (q) => q.options.find((o) => o.correct);
test('khung: 20 bộ, 97 kĩ năng, mỗi kĩ năng 2 câu, xem lại đúng bài, đủ hai thứ tiếng', () => {
  const skills = plain(KL.today.SKILLS);
  assert.equal(SETS.length, 20); assert.equal(QS.length, 194); assert.equal(new Set(QS.map((q) => q.id)).size, 194);
  assert.equal(new Set(SETS.flatMap((s) => s.levels.map((l) => l.key))).size, 97);
  SETS.forEach((s) => {
    assert.match(s.id, /^(toan8|sinhhoc6)-tl-[a-z-]+$/); assert.match(s.title.vi, /^(Toán 8|Sinh học 6) · Tìm chỗ nhầm, thử đổi: /); assert.match(s.title.en, /^(Maths 8|Biology 6) · Spot the slip, try a change: /);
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
  at.forEach((n) => assert.ok(n >= 40 && n <= 57, at.join()));
  ['vi', 'en'].forEach((g) => {
    const len = (q) => [right(q).text[g].length, q.options.filter((o) => !o.correct).map((o) => o.text[g].length)];
    assert.ok(QS.filter((q) => { const [a, b] = len(q); return a > Math.max(...b); }).length <= QS.length / 3, g + ' dài nhất');
    assert.ok(QS.filter((q) => { const [a, b] = len(q); return a < Math.min(...b); }).length <= QS.length / 3, g + ' ngắn nhất');
  });
});

const cau = (id) => byId['m8-' + id] || byId['b6-' + id];
const D = (id) => cau(id).data;
const cell = (c) => (c && c.vi) || c;
const cot = (id, k) => D(id).hang.map((r) => cell(r[k]));
const say = (id, re) => assert.match(right(cau(id)).text.vi, re, id);
const nums = (s) => (String(s).match(/\d+(?: \d{3})*(?:,\d+)?/g) || []).map((x) => +x.replace(/ /g, '').replace(',', '.'));
const gan = (a, b) => Math.abs(a - b) < 1e-9;
const sum = (a) => a.reduce((x, y) => x + y, 0);
const DUNG_HET = ['pl-degree', 'id-diff', 'cb-apply', 'fa-cond', 'fo-apply', 'wp-setup', 'fg-coords', 'lf-graph', 'sl-lines', 'py-apply', 'sm-cases', 'pm-volume', 'pa-signs', 'th-converse', 'ab-reason', 'ci-growth', 'tp-measure', 'cl-parts', 'lc-organisms', 'cf-key', 'vi-structure', 'lm-yoghurt', 'pl-roles', 'bd-protect'];

test('lời hỏi không báo trước bài làm đúng hay sai; khoảng 1/4 số bài làm là đúng; vị trí chỗ sai không cố định', () => {
  const T9 = QS.filter((q) => /-tt9$/.test(q.id)), at = {}; assert.equal(T9.length, 97);
  T9.forEach((q) => {
    assert.equal(q.kind, 'find-error'); assert.doesNotMatch(q.prompt.vi, /nhầm/, q.id); assert.doesNotMatch(q.prompt.en, /mistake/, q.id);
    const w = { bang: ['dòng', 'in row'], day: ['bước', 'at step'] }[(q.data || {}).loai], o = q.options.map((x) => x.text);
    o.forEach((x) => {
      assert.match(x.vi, /^(Đúng, không có chỗ nào sai$|Sai, vì |Sai (bước|dòng|ý) \d, vì )/, q.id); assert.match(x.en, /^(Right, nothing is wrong$|Wrong, because |Wrong (at step|in row|at point) \d, because )/, q.id);
      const n = x.vi.match(/^Sai (\S+) (\d)/); assert.equal(n && n[2], (x.en.match(/^Wrong \w+ \w+ (\d)/) || [])[1] || null, q.id);
      if (n && /\(1\)/.test(q.prompt.vi)) assert.ok(n[1] === 'ý', q.id);
      else if (w && n) { assert.equal(n[1], w[0], q.id); assert.ok(x.en.includes(w[1]), q.id); }
    });
    assert.equal(o.filter((x) => /^Đúng, không có/.test(x.vi)).length, 1, q.id);
    const k = o.filter((x) => /^Sai (bước|dòng|ý)/.test(x.vi)).map((x) => x.vi.match(/\d/)[0]); assert.ok(!k.length || new Set(k).size >= 2, q.id);
    const m = right(q).text.vi.match(/^Sai \S+ (\d)/); at[m ? m[1] : 0] = (at[m ? m[1] : 0] || 0) + 1;
  });
  assert.deepEqual(T9.filter((q) => /^Đúng, không có/.test(right(q).text.vi)).map((q) => q.level.slice(3)).sort(), [...DUNG_HET].sort());
  Object.values(at).forEach((n) => assert.ok(n <= 30, JSON.stringify(at)));
  QS.filter((q) => /-tt10$/.test(q.id)).forEach((q) => assert.equal(q.kind, 'what-if'));
});

test('gợi ý không chỉ thẳng vào chỗ sai', () => {
  QS.filter((q) => /-tt9$/.test(q.id)).forEach((q) => q.options.filter((o) => /^Đúng, không có/.test(o.text.vi) && !o.correct).forEach((o) => { assert.doesNotMatch(o.feedback.vi, /(bước|dòng|ý) (\d|cuối|đầu)/, q.id); assert.doesNotMatch(o.feedback.en, /(step|row|point) \d|last (step|row|point)/, q.id); }));
});

const sai = (id, k, w) => { const n = k.map((x, i) => (x ? 0 : i + 1)).filter(Boolean); if (!n.length) say(id, /^Đúng, không có/); else { assert.equal(n.length, 1, id + ' ' + n); say(id, new RegExp('^Sai ' + w + ' ' + n[0] + ',')); } };

const o = (id) => D(id + '-tt9').o.map(cell);
const B = (id, k) => sai(id + '-tt9', k, 'bước'), R = (id, k) => sai(id + '-tt9', k, 'dòng'), Y = (id, k) => sai(id + '-tt9', k, 'ý');
const bang2 = (id) => D(id + '-tt9').hang.map((r) => r.map(cell));
const MU = '⁰¹²³⁴⁵⁶⁷⁸⁹';
/** Tính giá trị một biểu thức đại số viết như trong sách (3x²y, (x−1)(x+1), 30/v, 2·5) tại các giá trị cho trước. */
const V = (x, w) => {
  const js = String(x).replace(/(\d) (?=\d{3})/g, '$1').replace(/(\d),(?=\d)/g, '$1.').replace(/ /g, '').replace(/\[/g, '(').replace(/\]/g, ')').replace(/−/g, '-').replace(/·/g, '*').replace(/:/g, '/').replace(/%/g, '*0.01')
    .replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]+/g, (m) => '^' + [...m].map((c) => MU.indexOf(c)).join('')).replace(/(\d|\)|[a-z])(?=[a-z(])/g, '$1*').replace(/(\^\d+)(?=[a-z(])/g, '$1*').replace(/\^/g, '**')
    .replace(/[a-z]/g, (c) => { assert.ok(w && c in w, 'thiếu ' + c + ' trong ' + x); return '(' + w[c] + ')'; }).replace(/-(\(?-?[\d.]+\)?)\*\*/g, (m, a) => '-1*' + a + '**');
  assert.match(js, /^[\d.()+\-*/]+$/, x + ' → ' + js); return Function('return ' + js.replace(/^-1\*/, '(-1)*').replace(/\(-1\*/g, '((-1)*'))();
};
const LAN = [{ x: 3, y: 2, a: 4, b: 5, v: 10, t: 2 }, { x: 7, y: 5, a: 6, b: 3, v: 15, t: 5 }, { x: -4, y: 11, a: -2, b: 7, v: 20, t: 4 }];
const bang = (a, b) => LAN.every((w) => Math.abs(V(a, w) - V(b, w)) < 1e-6);
const than = (x) => x.replace(/^[^:()]*: /, '');
/** Rút gọn biểu thức dau: bước sai là bước có giá trị khác bước ngay trước. */
const rut = (id, dau, ...boc) => { let t = dau; B(id, (boc.length ? boc : o(id).map(than)).map((x) => { const ok = bang(x, t); t = x; return ok; })); };
/** Mỗi vế "A = B": đúng khi hai vế bằng nhau với mọi giá trị thử. */
const deu = (x) => { const v = x.split(/ ?= ?/); return v.slice(1).every((y) => bang(y, v[0])); };

test('phép tính trong bài kiểm: máy tính biểu thức đọc đúng', () => {
  assert.equal(V('2·(−3)² − 3·2 + 4'), 16); assert.equal(V('−2³'), -8); assert.equal(V('3x²y', { x: 2, y: 5 }), 60); assert.equal(V('(x−1)(x+1)/(x−1)', { x: 4 }), 5); assert.equal(V('−x(x+6)', { x: 2 }), -16); assert.equal(V('6 400−16'), 6384);
});

test('Toán 8, đại số: tính lại từng bước, bước lệch đầu tiên là bước đáp án nêu', () => {
  rut('id-square', '(3x − 2)² + 6x'); rut('id-diff', '84·76', ...o('id-diff').map((x) => than(x).split('=')[0])); assert.ok(deu(than(o('id-diff')[2])));
  rut('po-addsub', '(5x − 3y) − (2x − 7y)'); rut('po-mul', '(x − 4)(2x + 3)'); rut('fc-group', 'x² − y² + 4x − 4y'); rut('cb-binom', '(x − 2)³', '(x − 2)³', ...o('cb-binom').slice(1)); rut('cb-apply', '(x + 1)³ − x³');
  let x = o('id-apply'); B('id-apply', [deu(x[0]), deu(x[1]), bang(x[2].slice(4), '(x²+6x+9)+(−x²+6x)')]); assert.ok(bang('(x + 3)² − x(x + 6)', '9'));
  x = o('fc-common').map(than); B('fc-common', [deu(x[0]), bang(x[1], '5x(x − 3) + 2(3 − x)'), bang(x[2], x[1])]);
  x = o('pl-value').map((z) => than(z).replace('Q = ', '')); assert.equal(V(x[0]), 16); B('pl-value', [V(x[0]) === V('2x² − 3y + 4', { x: -3, y: 2 }), V(x[1]) === V(x[0]), V(x[2]) === V(x[1])]);
  x = o('pl-degree'); B('pl-degree', [bang(x[0], '3x⁴ − 2x²y + 5 − 3x⁴ + xy'), bang(x[1], x[0]), +x[2].slice(-1) === 2 + 1]);
  rut('fo-addsub', '5x/(x − 2) − (2x − 3)/(x − 2)'); rut('fo-muldiv', '((x + 1)/4) : ((x + 1)/12)', than(o('fo-muldiv')[0]), '1/3', '1/3'); rut('fo-apply', '30/v + 30/(v + 5)');
  rut('fa-equal', '(2x + 4)/(2x + 6)', than(o('fa-equal')[0]), '2/3', '2/3');
  x = o('fa-apply'); assert.ok(bang(x[0].slice(4), '(x² − 1)/(x − 1)') && bang(than(x[1]).slice(4), 'x + 1')); B('fa-apply', [true, true, V('x − 1', { x: 1 }) !== 0]);
  assert.equal(V('x² − 7x', { x: 0 }), 0); assert.equal(V('x² − 7x', { x: 7 }), 0); assert.match(o('fc-apply')[0], /Chia cho x/); B('fc-apply', [false, true, true]);
  const nghiem = (p, z) => { const [a, b] = p.split('='); return gan(V(a, { x: z }), V(b, { x: z })); };
  x = o('le-solve').map((z) => than(z)); assert.ok(nghiem('5x − 4 = 2x + 8', 4)); B('le-solve', [nghiem(x[0], 4), nghiem(x[1], 12 / 7) && nghiem(x[0], 12 / 7), gan(V(x[2].slice(4)), 12 / 7)]);
  x = o('le-apply'); B('le-apply', [nghiem(x[0], 5), nghiem(x[1], 5), nghiem(x[2], 5)]);
  x = o('wp-solve'); B('wp-solve', [nghiem(x[0], 39), nghiem(x[0], 51) && nghiem(x[1], 51), nums(x[2])[0] === 51]); assert.equal(39 + 39 + 12, 90);
  x = o('wp-check').map(than); B('wp-check', [nghiem(x[0], 3.75), nghiem(x[1].split(',')[0], 3.75), Number.isInteger(nums(x[2])[0])]);
  x = o('fg-apply'); assert.equal(V('10+5t', { t: 4 }), 30); B('fg-apply', [/10\+5t/.test(x[0]), nums(x[1])[1] === 30, nums(x[2])[0] === 5 * 4]);
  x = o('lf-graph'); assert.ok(deu(x[1].replace('Tính y=', ''))); B('lf-graph', [true, V('3x − 5', { x: 2 }) === 1, true]);
  x = o('lf-apply'); B('lf-apply', [nums(x[0])[1] === 20, bang(x[1].slice(4), '20 − 2t'), nums(x[2])[1] === V(x[1].slice(4), { t: 3 })]);
  x = o('sl-calc').map(than); B('sl-calc', [x[0] === '8−2=6', x[1] === '3−1=2', gan(V(x[2].split('=')[1]), 6 / 2)]);
  B('sl-apply', [100 > 40, 20 > 35, true]); assert.ok(V('40 + 35x', { x: 5 }) > V('100 + 20x', { x: 5 }) && V('40 + 35x', { x: 4 }) === V('100 + 20x', { x: 4 }));
});

test('Toán 8, bảng đại số: tính lại từng dòng', () => {
  const mu = (m) => { const r = {}; m.replace(/([a-z])([²³⁴]?)/g, (_, c, p) => { r[c] = p ? MU.indexOf(p) : 1; }); return r; }, khoa = (m) => JSON.stringify(Object.entries(mu(m)).sort());
  R('pl-terms', bang2('pl-terms').map(([a, b]) => { const [p, q] = a.split(' và '); return (khoa(p) === khoa(q)) === (b === 'Đồng dạng'); }));
  R('po-div', bang2('po-div').map(([a, b]) => { const m = mu(a); return ((m.x || 0) >= 2 && (m.y || 0) >= 1) === (b === 'Chia hết'); }));
  R('cb-sumdiff', bang2('cb-sumdiff').map(([a, b]) => bang(a, b)));
  R('fa-cond', bang2('fa-cond').map(([a, b]) => { const m = a.split(' / ')[1], loai = [...Array(41)].map((_, n) => n - 20).filter((n) => V(m, { x: n }) === 0); return b === 'Mọi số x' ? !loai.length : loai.join() === String(V(b.slice(4))); }));
  R('le-form', bang2('le-form').map(([a, b]) => { const f = (n) => V(a.split(' = ')[0], { x: n }), d = f(1) - f(0); return (d !== 0 && f(2) - f(1) === d) === (b === 'Phải'); }));
  R('fg-func', bang2('fg-func').map(([a, b]) => V('3x − 2', { x: V(a) }) === V(b)));
  R('fg-coords', bang2('fg-coords').map(([a, b]) => { const [x, y] = a.match(/\((.*)\)/)[1].split('; ').map((z) => V(z)); return b === (x === 0 ? 'Trục tung Oy' : y === 0 ? 'Trục hoành Ox' : x < 0 && y > 0 ? 'Góc phần tư II' : '?'); }));
  R('lf-form', bang2('lf-form').map(([a, b]) => { const f = (n) => V(a.slice(2), { x: n }), [p, q] = b.split(', ').map((z) => V(z.slice(2))); return p === f(1) - f(0) && q === f(0); }));
  R('sl-lines', bang2('sl-lines').map(([a, b]) => { const [p, q] = a.split(' và '), k = (z) => V(z, { x: 1 }) - V(z, { x: 0 }), c = (z) => V(z, { x: 0 }); return b === (k(p) !== k(q) ? 'Cắt nhau' : c(p) === c(q) ? 'Trùng nhau' : 'Song song'); }));
  R('wp-setup', [cot('wp-setup-tt9', 1)[0] === 'x + 4', nums(cot('wp-setup-tt9', 1)[1])[0] === 36 / 2, bang(cot('wp-setup-tt9', 1)[2].split('=')[0], 'x + (x + 4)')]);
});

test('Toán 8, hình học và số liệu: tính lại từng bước, từng dòng', () => {
  B('qu-angles', [true, 75 + 105 + 80 === 250, 360 - 250 === 110]);
  assert.match(o('py-theorem')[0], /BC²=AB²\+AC²/); B('py-theorem', [Math.sqrt(9 ** 2 + 15 ** 2) === 0, 81 + 225 === 306, Math.abs(17.5 ** 2 - 306) < 1]); assert.equal(12 ** 2 + 9 ** 2, 15 ** 2);
  assert.ok(o('py-apply').slice(0, 2).every(deu)); B('py-apply', [true, true, 7 ** 2 + 24 ** 2 === 25 ** 2]);
  let x = o('pa-props'); B('pa-props', [nums(x[0])[0] === 180 - 70, true, nums(x[2])[2] === 12 / 2]);
  x = o('rr-rhsq'); assert.ok(deu(x[1].slice(4))); B('rr-rhsq', [nums(x[0]).join() === [18 / 2, 80 / 2].join(), true, nums(x[2]).pop() ** 2 === 1681]); assert.equal(41 ** 2, 1681);
  B('th-direct', [gan(4 / 6, 4 / 10), true, nums(o('th-direct')[2])[0] === 4 * 15 / 6]);
  x = o('ml-props'); B('ml-props', [true, nums(x[1])[2] === 2 * 7, gan(nums(x[2])[0], 10 + 12 + nums(x[1])[2])]);
  assert.match(o('ml-use')[2], /m²/); B('ml-use', [true, nums(o('ml-use')[1])[2] === 2 * 28, false]);
  B('ab-ratio', [gan(15 / 9, 9 / 15), true, gan(50 / 3, 150 / 9)]); assert.equal(9 * 10 / 15, 6);
  B('sm-ratio', [gan(6 / 8 * 9, 8 * 9 / 6), true, gan(nums(o('sm-ratio')[2])[0], 6 * 9 / 8)]); assert.equal(8 * 9 / 6, 12);
  x = o('sr-right'); B('sr-right', [true, gan(2 * 1.5 / 6, 2 * 6 / 1.5), gan(nums(x[2])[0], 2 * 1.5 / 6)]);
  x = o('pm-area'); B('pm-area', [nums(x[0])[2] === 4 * 6 / 2, true, nums(x[2])[2] === 24 * 5]);
  x = o('pm-volume'); B('pm-volume', [nums(x[0]).pop() === 9 * 9, true, nums(x[2])[0] === 81 * 10 / 3]);
  x = o('tp-measure'); B('tp-measure', [nums(x[0]).pop() === 3 * 8 / 2, nums(x[1])[2] === 12 * 10, gan(nums(x[2])[0], 120 + 27.7)]);
  x = o('hm-forward').map((z) => nums(z).pop()); B('hm-forward', [x[0] === 16 / 2, x[1] === 35, x[2] === 90 - x[1]]);
  x = o('ci-formula'); B('ci-formula', [nums(x[0])[0] === 6 / 2, true, gan(nums(x[2])[0], 10 * 1.06 ** 2)]);
  x = o('ci-growth'); B('ci-growth', [nums(x[0])[0] === 0.9, true, gan(nums(x[2])[0], 4 * 0.81)]);
  x = o('pr-experiment'); assert.match(x[2], /Chắc chắn/); B('pr-experiment', [deu(x[0]), deu(x[1]), false]);
  R('sr-figures', bang2('sr-figures').map((r, i) => i < 2 || gan(nums(r[1])[2] / nums(r[1])[0], nums(r[1])[3] / nums(r[1])[1])));
  R('sm-cases', [true, true, 6 / 3 === 8 / 4 && 8 / 4 === 10 / 5]);
  R('th-converse', bang2('th-converse').map(([a, b, c]) => { const [p, q] = nums(a), [r, s] = nums(b); return (p * s === q * r) === (c === 'Có'); }));
  R('hm-converse', bang2('hm-converse').map(([a, b]) => { const n = nums(a); return (!n.length || n[1] === n[0] / 2) === (b === 'Có'); }));
  R('qu-isotrap', [true, true, false]); assert.equal(cot('qu-isotrap-tt9', 1)[2], 'AD = BC'); R('pa-signs', [true, true, true]); R('rr-rect', bang2('rr-rect').map((r) => !/⊥/.test(r[1])));
  R('tp-net', bang2('tp-net').map((r, i) => i > 0 || nums(r[1])[0] === 3)); R('dc-collect', bang2('dc-collect').map((r) => ({ 'Tên CLB': 'Không số', 'Số sách': 'Rời rạc', 'Giờ chạy': 'Liên tục' })[r[1]] === r[2]));
  R('dc-chart', bang2('dc-chart').map((r) => ({ 'So 4 lớp': 'Cột', 'Tỉ lệ %': 'Quạt tròn', 'Mưa 1 năm': 'Đoạn thẳng' })[r[1]] === r[2]));
  const muoi = [...Array(10)].map((_, n) => n + 1), P = { 'Số chẵn': (n) => n % 2 === 0, 'Nguyên tố': (n) => [2, 3, 5, 7].includes(n), 'Bội của 3': (n) => n % 3 === 0 };
  R('pr-classic', bang2('pr-classic').map((r) => muoi.filter(P[r[1]]).length === +r[2].split('/')[0]));
  const kh = bang2('cc-read').map((r) => r.slice(1).map(Number)); assert.equal(kh[1][0], 3 * kh[1][1]); Y('cc-read', [kh[2][0] > kh[1][0], false, kh[1][1] - kh[0][1] === 8]);
  const g = bang2('cc-decide').map((r) => r.slice(1).map(Number)), duoc = ([t, m]) => t >= 20 && t <= 26 && m < 100; Y('cc-decide', [duoc(g[0]), g[1][0] > 26, duoc(g[2])]);
  Y('ab-reason', [true, true, true]);
});

test('Toán 8, đổi một dữ kiện: tính lại đáp án', () => {
  const vv = (id) => right(cau(id + '-tt10')).text.vi, co = (id, ...a) => { const v = nums(vv(id)); a.forEach((y) => assert.ok(v.some((z) => gan(z, y)), id + ' ' + y + ' trong ' + v)); };
  const bt = (id, a, b) => { assert.ok(vv(id).replace(/ /g, '').includes(b.replace(/ /g, '')), id + ': ' + vv(id)); assert.ok(bang(a, b), id); };
  bt('po-addsub', '(5x − 3y) + (2x − 7y)', '7x − 10y'); bt('po-mul', '(x − 4)(2x − 3)', '2x² − 11x + 12'); bt('fc-common', '5x(x − 3) − 2(3 − x)', '(x − 3)(5x + 2)'); bt('fc-group', 'x² − y² + 4x + 4y', '(x+y)(x−y+4)');
  bt('fo-muldiv', '((x + 1)/4)·((x + 1)/12)', '(x + 1)²/48'); assert.ok(bang('4/(a − 3) + 2/(3 − a)', '2/(a − 3)')); assert.match(vv('fo-addsub'), /^2\/\(x − 3\)/); bt('id-apply', '(a + 2)² − a²', '4a + 4'); assert.ok(bang('(2a)³', '8a³')); co('cb-apply', 8);
  assert.equal(V('x² + 5x', { x: -3 }), -6); assert.match(vv('pl-value'), /−6/); co('id-diff', 9, 85 * 75); assert.equal(84 * 76 - 85 * 75, 9); assert.ok(bang('(a − b)(a² + ab + b²)', 'a³ − b³') && bang('(a + b)(a² − ab + b²)', 'a³ + b³')); say('cb-sumdiff-tt10', /\(a \+ b\).*−ab/);
  assert.equal(5 * 5 - 4, 2 * 5 + 11); co('le-solve', 1, 5); assert.equal((80 - 32) / 12, 4); co('le-apply', 1, 4, 48); assert.equal((44 / 2 - 4) / 2, 9); co('wp-setup', 2, 9); co('wp-solve', 5, 44); assert.equal(44 + 56, 100); co('wp-check', 4); assert.equal(8 * 4 + 5, 37);
  co('fg-func', 4); co('fg-apply', 10 + 10 * 4); co('lf-graph', 2); assert.notEqual(3 * 2 - 3, 1); co('lf-apply', 20 / 4); co('sl-calc', (12 - 2) / (3 - 1)); co('sl-apply', 60); co('fa-cond', 2); co('fc-apply', 2); say('pl-degree-tt10', /lên 4 vì 6x⁴/); say('sl-lines-tt10', /cắt nhau/);
  co('py-theorem', 17, 289); assert.equal(8 ** 2 + 15 ** 2, 17 ** 2); co('py-apply', 1, 4, 3); co('pr-classic', 5, 10); co('pr-experiment', 30); co('sm-ratio', 3, 9); co('sr-right', 30, 45); assert.ok(gan(10 * 0.6, 6) && gan(15 * 0.6, 9)); co('sr-figures', 6, 9, 2, 3);
  co('pm-area', 6 * 4 / 2 * 10); co('pm-volume', 4, 12 * 12 * 10 / 3); co('pa-props', 2 * (10 + 5), 2 * (10 + 5) - 26); co('rr-rect', 14 / 2); co('th-direct', 3, 15 * 6 / 10); co('th-converse', 5, 3 * 4 / 2); co('ml-props', 6, 48 / 2); co('ml-use', 28); co('ab-ratio', 16 / 2); say('ab-reason-tt10', /giữ 2 : 3/);
  assert.equal((120 - 90) / (100 - 90), 3); co('dc-chart', 3, 20); co('ci-formula', 32, 20 * 1.04 ** 2); assert.equal(Math.round((20 * 1.04 ** 2 - 20 * 1.08) * 1000), 32); co('ci-growth', 20, 500 * 1.2 * 0.8, 600); co('cc-decide', 9, 25, 210, 5); co('tp-net', 5, 8); co('tp-measure', 30, 30 * 6 / 3); co('hm-forward', 2, 20 / 2);
});

test('Sinh học 6: dòng, bước, ý sai đúng theo kiến thức; phép tính tính lại', () => {
  const x = o('cl-size'); assert.match(x[0], /100 µm/); B('cl-size', [1000 === 100, 50 / 100 === 0.5, 0.5 > 0.1]);
  const m = o('cd-math'); B('cd-math', [2 ** 4 === nums(m[0]).pop(), nums(m[1]).pop() === 2 * 8, nums(m[2])[0] === 16]); assert.equal(nums(right(cau('cd-math-tt10')).text.vi).join(), [3 * 2 ** 4, 4 * 2 ** 3].join()); assert.equal(3 * 2 ** 3, 24); assert.equal(nums(right(cau('cl-size-tt10')).text.vi)[0], 10 * 40);
  const TRA = { 'cl-plant-animal': { 'Lá rong': 'Có Có', 'Vảy hành': 'Có Không', Miệng: 'Không Không' }, 'or-cells': { 'Trùng giày': 'Đơn bào', 'Cây bèo tấm': 'Đa bào', 'Ốc bươu': 'Đa bào' }, 'lc-organisms': { 'Trùng roi xanh': 'Đơn bào', 'Vảy củ hành': 'Đa bào', 'Rong đuôi chó': 'Đa bào' }, 'cf-kingdoms': { 'VK E. coli': 'Khởi sinh', 'Tảo lục': 'Nguyên sinh', 'Nấm men': 'Nấm' }, 'pl-groups': { 'Cây thông': 'Hạt trần', 'Rêu tường': 'Rêu', 'Cây dương xỉ': 'Dương xỉ' }, 'an-groups': { 'Rùa biển': 'Bò sát', 'Cá heo': 'Thú', 'Chim cánh cụt': 'Chim' }, 'lf-groups': { 'Ốc sên': 'Thân mềm', 'Cua đồng': 'Chân khớp', 'Chuồn chuồn': 'Chân khớp' } };
  Object.entries(TRA).forEach(([id, t]) => R(id, bang2(id).map((r) => { assert.ok(t[r[0]], id + ' ' + r[0]); return t[r[0]] === r.slice(1).join(' '); })));
  R('cl-parts', [true, true, true]); R('bd-protect', [true, true, true]); R('ba-structure', bang2('ba-structure').map((r) => r[1] !== 'Có màng nhân')); R('pf-protists', bang2('pf-protists').map((r) => r.join() !== 'Trùng sốt rét,Lây qua nước')); R('pf-fungi', bang2('pf-fungi').map((r) => r.join() !== 'Nấm men,Có mũ nấm to'));
  const xau = { 'cd-meaning': /không phân chia/, 'lc-slide': /Xoay ngay sang vật kính 40x/, 'cf-ranks': /Panthera Tigris/, 'cf-key': /^$/, 'or-levels': /Hệ cơ quan/, 'ba-roles': /bếp ấm qua đêm/, 'vi-structure': /^$/, 'vi-roles': /kháng sinh/, 'lm-yoghurt': /^$/, 'lm-observe': /kính lúp/, 'pl-roles': /^$/, 'an-roles': /Bắt hết chim/, 'lf-fieldwork': /Nhổ cây/ };
  Object.entries(xau).forEach(([id, re]) => B(id, o(id).map((z) => !re.test(z))));
  Y('cd-process', [true, false, true]); assert.equal(cau('cd-process-tt9').figure, undefined); const v = bang2('bd-what').map((r) => r.slice(1).map(Number)); Y('bd-what', [false, v[0][0] > v[1][0], true]);
  say('lc-slide-tt10', /bọt khí/); say('vi-structure-tt10', /nhân lên/); say('cf-kingdoms-tt10', /Khởi sinh/); say('cl-parts-tt10', /nhân thực/); say('pf-fungi-tt10', /chết/); say('lm-yoghurt-tt10', /chua gắt/);
});

/** Bỏ khoảng trắng và đưa chỉ số trên, dưới về chữ số thường: hình vẽ chỉ số bằng cỡ chữ nhỏ và ngắt dòng ô dài. */
const gon = (x) => x.normalize('NFKC').replace(/&#39;|&apos;/g, "'").replace(/−/g, '-').replace(/\s+/g, '').normalize('NFC');

test('hình đã vẽ: đủ chữ trong bảng và sơ đồ, đủ cột và nhãn trong biểu đồ', () => {
  QS.filter((q) => q.figure).forEach((q) => {
    const d = q.data, chu = gon(q.figure.svg.replace(/<[^>]*>/g, '')), co = (c) => ['vi', 'en'].forEach((g) => assert.ok(chu.includes(gon(String((c && c[g]) || c))), q.id + ' ' + JSON.stringify(c)));
    if (d.loai === 'bang') [...d.cot, ...d.hang.flat()].forEach(co);
    if (d.loai === 'day') d.o.forEach((x) => ['vi', 'en'].forEach((g) => String((x && x[g]) || x).split(' ').forEach(co)));
    if (d.loai === 'cot') d.cot.forEach((c) => ['vi', 'en'].forEach((g) => c.nhan[g].split(' ').forEach(co)));
  });
  assert.equal(QS.filter((q) => q.figure).length, 123);
});
