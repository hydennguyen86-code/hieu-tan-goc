/* Bộ luyện Toán 3 tìm chỗ nhầm và đổi một dữ kiện (drills/toan3-tim-loi-1.js, -2.js): 58 kĩ năng × 2 câu.
 * Kiểm khung, cân bằng đáp án; TÍNH LẠI đáp án từ số trong hình và bảng; tính từng biểu thức ở phương án; đo hình đã vẽ. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
[...pathScripts(), 'drills/toan3-tim-loi-1.js', 'drills/toan3-tim-loi-2.js'].forEach(env.run);
const plain = (x) => JSON.parse(JSON.stringify(x));
const SETS = plain([...KL.toan3TimLoi1Drills, ...KL.toan3TimLoi2Drills]);
const QS = SETS.flatMap((s) => s.questions);
const byId = Object.fromEntries(QS.map((q) => [q.id, q]));
const right = (q) => q.options.find((o) => o.correct);
const attrs = (tag) => Object.fromEntries([...tag.matchAll(/([\w-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));
const parts = (q, re) => (q.figure.svg.match(new RegExp('<\\w+[^>]*' + re + '[^>]*>', 'g')) || []).map(attrs);
const near = (a, b, msg, e) => assert.ok(Math.abs(a - b) < (e || 0.3), msg + ': ' + a + ' ≠ ' + b);

test('khung: 11 bộ, 58 kĩ năng, mỗi kĩ năng 2 câu, xem lại đúng bài, đủ hai thứ tiếng', () => {
  const skills = plain(KL.today.SKILLS);
  assert.equal(SETS.length, 11); assert.equal(QS.length, 116); assert.equal(new Set(QS.map((q) => q.id)).size, 116);
  assert.equal(new Set(SETS.flatMap((s) => s.levels.map((l) => l.key))).size, 58);
  SETS.forEach((s) => {
    assert.match(s.id, /^toan3-tl-[a-z-]+$/); assert.match(s.title.vi, /^Toán 3 · Tìm chỗ nhầm, thử đổi: /); assert.match(s.title.en, /^Maths 3 · Spot the slip, try a change: /);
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
  at.forEach((n) => assert.ok(n >= 25 && n <= 33, at.join()));
  ['vi', 'en'].forEach((g) => {
    const len = (q) => [right(q).text[g].length, q.options.filter((o) => !o.correct).map((o) => o.text[g].length)];
    assert.ok(QS.filter((q) => { const [a, b] = len(q); return a > Math.max(...b); }).length <= QS.length / 3, g + ' dài nhất');
    assert.ok(QS.filter((q) => { const [a, b] = len(q); return a < Math.min(...b); }).length <= QS.length / 3, g + ' ngắn nhất');
  });
});

/** Mọi số trong chuỗi; khoảng trắng nhóm nghìn. Phân số 1/3 cho hai số. */
const nums = (s) => (String(s).match(/\d+(?: \d{3})*/g) || []).map((x) => +x.replace(/ /g, ''));
const D = (id) => byId[id].data;
const say = (id, re) => assert.match(right(byId[id]).text.vi, re, id);
/** Mọi đẳng thức "biểu thức = số" trong chuỗi; trả về [chuỗi, vế trái đã tính, vế phải]. */
const dangThuc = (s) => [...String(s).replace(/÷/g, ':').replace(/(\d) (?=\d{3}(?!\d))/g, '$1').matchAll(/((?:\(?\d+\)? [+−×:] )+\(?\d+\)?) = (\d+)(?! [+−×:/]|[\d/])/g)].map((m) => {
  let e = m[1]; while ((e.match(/\(/g) || []).length > (e.match(/\)/g) || []).length) e = e.replace('(', ''); while ((e.match(/\)/g) || []).length > (e.match(/\(/g) || []).length) e = e.replace(/\)(?!.*\))/, '');
  return [m[0], Function('return ' + e.replace(/×/g, '*').replace(/:/g, '/').replace(/−/g, '-'))(), +m[2]];
});
/** Bài làm của bạn đúng hoàn toàn ở đúng những câu này. */
const DUNG_HET = ['md-rem', 'pa-area', 'ck-read', 'ms-convert', 'o4-addsub', 'mm-zeros', 'ex-left', 'ts-solve', 'fu-muldiv', 'n4-compare', 'n5-round', 'o5-sub', 'm5-div', 'ch-kind', 'ro-read', 'as-shape'];

test('lời hỏi không báo trước bài làm đúng hay sai; khoảng 1/4 số bài làm là đúng', () => {
  const T9 = QS.filter((q) => /-tt9$/.test(q.id)); assert.equal(T9.length, 58);
  T9.forEach((q) => { assert.doesNotMatch(q.prompt.vi, /nhầm/, q.id); assert.doesNotMatch(q.prompt.en, /mistake/, q.id); assert.equal(q.kind, 'find-error'); });
  const dung = T9.filter((q) => /^Đúng|nói đúng/.test(right(q).text.vi)).map((q) => q.level); assert.deepEqual(dung.sort(), [...DUNG_HET].sort());
  T9.filter((q) => !DUNG_HET.includes(q.level)).forEach((q) => { if (q.id !== 'dc-conclude-tt9') assert.equal(q.options.filter((o) => !o.correct && /^(Đúng|Được rồi)/.test(o.text.vi)).length >= 1, true, q.id); });
  QS.filter((q) => /-tt10$/.test(q.id)).forEach((q) => assert.equal(q.kind, 'what-if'));
});

test('mọi phép tính trong lời giải đều đúng, ở cả hai thứ tiếng', () => {
  let n = 0;
  QS.forEach((q) => ['vi', 'en'].forEach((g) => dangThuc(q.explain[g].replace(/\d+ [:÷] \d+ = \d+ \((dư|rem)[^)]*\)/g, '')).forEach(([s, a, b]) => { n++; assert.equal(a, b, q.id + ': ' + s); })));
  assert.ok(n > 120, 'chỉ đọc được ' + n + ' phép tính');
});

test('bài làm trong sơ đồ: từng phép tính đúng theo bước trước, phương án chê sai phép tính thì phải chê nhầm', () => {
  QS.filter((q) => q.data && q.data.loai === 'day').forEach((q) => q.data.o.forEach((c) => dangThuc(c.vi.replace(/\(dư.*/, '')).forEach(([s, a, b]) => assert.equal(q.id === 'md-rem-tt9' ? Math.floor(a) : a, b, q.id + ': ' + s))));
  let n = 0;
  QS.filter((q) => /-tt9$/.test(q.id)).forEach((q) => q.options.forEach((o) => {
    const m = o.text.vi.replace(/(\d) (?=\d{3}(?!\d))/g, '$1').match(/vì (\d+) ([+−×:]) (\d+) phải bằng (\d+)/); if (!m) return;
    const v = { '+': +m[1] + +m[3], '−': m[1] - m[3], '×': m[1] * m[3], ':': m[1] / m[3] }[m[2]]; n++; assert.ok(!o.correct && v !== +m[4], q.id + ' ' + o.text.vi);
  }));
  assert.ok(n >= 20, 'phương án chê phép tính: ' + n);
});

test('tìm chỗ nhầm: đối chiếu với hình, bảng và đề', () => {
  const buoc = (id, k) => { assert.match(right(byId[id]).text.vi, new RegExp('^Sai (bước|dòng|ý|việc) ' + k + ','), id); assert.match(right(byId[id]).text.en, new RegExp('^Wrong (at|in) (step|row|point) ' + k + ','), id); };
  Object.entries({ 'md-meaning': 1, 'fr-equal': 3, 'fr-compare': 2, 'fr-of': 1, 'pa-peri': 2, 'pa-which': 2, 'mo-change': 3, 'ck-dur': 1, 'ck-cal': 2, 'dt-calc': 3, 'o4-muldiv': 2, 'ex-order': 1, 'mm-add-sub': 2, 'mm-mul-div': 2, 'km-convert': 1, 'km-unit': 2, 'mp-between': 2, 'mp-mid': 2, 'ts-plan': 1, 'fu-addsub': 1, 'tm-scale': 1, 'tm-ratio': 2, 'n4-read': 2, 'n4-round': 2, 'n5-read': 2, 'o5-add': 3, 'o5-story': 1, 'm5-mul': 3, 'm5-story': 3, 'sm-tools': 3, 'sm-circle': 1, 'sy-solid': 2 }).forEach(([k, v]) => buoc(k + '-tt9', v));
  ['mm-add-sub-tt9', 'mm-mul-div-tt9'].forEach((id) => { const sai = D(id).hang.map((r, i) => [i + 1, dangThuc((r[0].vi || r[0]) + ' = ' + (r[1].vi || r[1]))[0]]).filter(([, e]) => e[1] !== e[2]).map((x) => x[0]); assert.deepEqual(sai, [2], id); });
  const hang = (n, c) => { const s = String(n), i = s.indexOf(c); return +c * 10 ** (s.length - 1 - i); };
  assert.deepEqual(D('n5-read-tt9').hang.map((r) => hang(nums(r[0].vi || r[0])[0], '7') === nums(r[1].vi || r[1])[0]), [true, false, true]);
  const xep = (id) => D(id).hang.map((r) => nums(r[1].vi || r[1])[0]);
  const a = xep('n4-compare-tt9'); assert.deepEqual(a, [...a].sort((x, y) => y - x));
  const v = xep('n5-compare-tt9'); assert.ok(v[0] > v[1] && v[1] < v[2] && v[2] < v[3]); assert.deepEqual(nums(right(byId['n5-compare-tt9']).text.en), [v[0], v[1]]);
  const LM = { I: 1, V: 5, X: 10 }, lm = (s) => [...s].reduce((t, c, i) => t + (LM[c] < (LM[s[i + 1]] || 0) ? -LM[c] : LM[c]), 0);
  D('ro-read-tt9').hang.forEach((r) => assert.equal(lm(r[0].vi || r[0]), nums(r[1].vi || r[1])[0]));
  D('ck-cal-tt9').hang.forEach((r, i) => assert.equal(new Date(2027, nums(r[0].vi)[0], 0).getDate() === nums(r[1].vi)[0], i !== 1));
  const c = D('ck-read-tt9').mat[0]; assert.deepEqual([c.gio, c.phut, 60 - c.phut], [9, 40, 20]);
  const k = D('ro-clock-tt9').mat[0]; assert.equal(lm(right(byId['ro-clock-tt9']).text.vi.match(/[IVX]+$/)[0]), k.phut / 5);
  const t = D('ms-unit-tt9'); assert.equal(t.den, 9); assert.equal(t.tu, 2);
  const b = D('dt-read-tt9').hang.find((r) => (r[0].vi || r[0]) === '3B').map((x) => x.vi || x); assert.equal(+b[1], 14); assert.notEqual(+b[2], 14); say('dt-read-tt9', /cột Nam của lớp 3B/);
  const ve = Object.fromEntries(D('dc-conclude-tt9').cot.map((x) => [x.nhan.vi, x.so])); assert.equal(Math.max(...Object.values(ve)), ve['Thứ Bảy']);
  const the = D('ch-make-tt9').cot.map((x) => x.so); assert.ok(the[1] > 0 && the[2] > 0);
  const o = D('sm-compose-tt9').dong.join(''); assert.equal([...o].filter((x) => x === '#').length, 6); assert.equal([...o].filter((x) => x === 'n').length, 2);
  assert.equal(34650 + 18520, 53170); assert.equal(12315 * 4, 49260); assert.equal(4218 / 6, 703); assert.equal(64028 / 4, 16007); assert.equal(70000 - 25360, 44640); assert.equal(4285 + 1647, 5932);
});

/** Đường đối xứng của phần tô: [dọc, ngang] qua chính giữa phần tô. */
const doiXung = (d) => { const o = d.flatMap((r, y) => [...r].flatMap((c, x) => (c === '#' ? [[x, y]] : []))), X = o.map((p) => p[0]), Y = o.map((p) => p[1]), sx = Math.min(...X) + Math.max(...X), sy = Math.min(...Y) + Math.max(...Y), co = new Set(o.map(String)); return [o.every(([x, y]) => co.has(String([sx - x, y]))), o.every(([x, y]) => co.has(String([x, sy - y])))]; };

test('đổi một dữ kiện: tính cả trước và sau khi đổi', () => {
  /** [trước, sau]: đáp án nêu phần thay đổi rồi "từ trước … sau". */
  Object.entries({ 'tm-scale': [8 * 3, 10 * 3], 'mp-between': [11 + 13, 11 + 18], 'ms-unit': [34 - 28, 34 - 25], 'dt-calc': [24 - 12, 24 - 20], 'mm-add-sub': [6400 + 1600, 8400 + 1600], 'ex-order': [32 - 16 / 4, (32 - 16) / 4], 'ex-left': [36 / 6 * 2, 36 / (6 * 2)], 'ts-solve': [17 + 12, 17 + 15], 'fu-addsub': [54 - 19, 64 - 19], 'fu-muldiv': [42 / 6, 48 / 6], 'n4-round': [6200, 6300], 'n5-round': [53000, 54000], 'o5-add': [25400 + 17600, 27400 + 18600], 'o5-sub': [50000 - 18500, 55000 - 18500], 'o5-story': [62000 - 33000, 62000 - 30000], 'm5-mul': [11205 * 3, 12205 * 3], 'm5-story': [42000 - 12000, 42000 - 17000], 'ro-read': [11, 9], 'sm-tools': [6 - 1, 9 - 1], 'sm-circle': [5 * 2, 7 * 2] })
    .forEach(([k, [a, b]]) => ['vi', 'en'].forEach((g) => { const x = right(byId[k + '-tt10']); assert.deepEqual(nums(x.text[g]), [Math.abs(b - a), a, b], k + ' ' + g); assert.match(x.text.vi, b > a ? /^(Tăng|Dài thêm)/ : /^Giảm/, k); }));
  assert.equal(Math.round(6248 / 100) * 100, 6200); assert.equal(Math.round(6258 / 100) * 100, 6300); assert.equal(Math.round(53480 / 1000), 53); assert.equal(Math.round(53580 / 1000), 54);
  Object.entries({ 'md-meaning': [20], 'fr-of': [30 / 5 - 30 / 6], 'mo-change': [4000], 'pa-area': [4], 'ck-dur': [15], 'o4-muldiv': [1214 * 4 - 1204 * 4], 'n5-read': [68035 - 48035], 'n5-compare': [83610 - 83590], 'fr-equal': [1, 5], 'pa-which': [(8 + 5) * 2 - (8 + 4) * 2, 8 * 5 - 8 * 4], 'mo-count': [3 - 1 + 4 - 3], 'ck-read': [15, 3, 40], 'ms-convert': [20, 72 - 20], 'mp-mid': [2, (2 + 8) / 2, (4 + 10) / 2], 'tm-ratio': [3, 4], 'mm-mul-div': [2, 3000, 18000 / 3], 'm5-div': [8000, 48000 / 3], 'n4-read': [400, 40, 10], 'o4-addsub': [3718 + 1850], 'km-unit': [1000], 'sm-compose': [4] })
    .forEach(([k, x]) => assert.deepEqual(nums(right(byId[k + '-tt10']).text.vi), x, k));
  const kho = D('md-meaning-tt10'); assert.ok(kho.hang.every((h) => h.soHinh * kho.moiHinh === 20));
  const g = D('tm-ratio-tt10').hang.map((h) => h.soHinh); assert.equal(g[1] / g[0], 3); assert.equal((g[1] + 2) / g[0], 4);
  const cat = D('pa-peri-tt10').dong, vien = (d) => { const c = (y, x) => (d[y] || '')[x] === '#'; let n = 0; d.forEach((r, y) => [...r].forEach((_, x) => { if (c(y, x)) [[0, 1], [0, -1], [1, 0], [-1, 0]].forEach(([p, q]) => { if (!c(y + p, x + q)) n++; }); })); return n; };
  assert.equal(vien(cat), 18); assert.equal(vien([cat[0].slice(0, -1) + '.', ...cat.slice(1)]), 18); say('pa-peri-tt10', /giữ nguyên là 18 cm/);
  const o = D('fr-equal-tt10').dong.join(''); assert.equal([...o].filter((x) => x === '#').length * 3, o.length); assert.equal(3 * 5, o.length);
  const e = D('dt-read-tt10').hang.find((r) => (r[0].vi || r[0]) === 'Thứ Ba').map((x) => x.vi || x); assert.equal(+e[1] + 6, 34); say('dt-read-tt10', /cột Bánh mì tăng lên 34/);
  const d = D('km-convert-tt10').duong[0].chang.map((c) => c.vi); assert.deepEqual(d, ['1 km', '450 m']); assert.equal(1000 + 450 + 550, 2000);
  const h = D('dc-conclude-tt10').hang.map((r) => r.soHinh); assert.equal(h[0] + 2, h[1]); assert.ok(h[2] < h[1]); say('dc-conclude-tt10', /bằng Tổ B.*25/);
  const s = D('sy-axis-tt10').dong; assert.deepEqual(doiXung(s), [true, true]); assert.deepEqual(doiXung([...s.slice(0, 3), '..##..']), [true, false]); say('sy-axis-tt10', /1 đường, là đường dọc/);
  assert.equal(doiXung(D('sy-axis-tt9').dong)[0], false);
  assert.equal(new Date(2026, 4, 12).getDay(), 2); assert.equal(new Date(2026, 4, 19).getDay(), 2); say('ck-cal-tt10', /Thứ Ba/);
  say('md-rem-tt10', /1 túi đầy và không còn dư/); assert.equal((31 + 4) % 5, 0); assert.ok(4725 > 4652); say('n4-compare-tt10', /thứ nhất trở nên lớn hơn/);
  assert.equal((2 - 3 + 12) % 12, 11); say('ro-clock-tt10', /XI$/); say('mm-zeros-tt10', /từ 2 lên 3/); assert.match(String(200 * 5), /[1-9]0{3}$/); assert.match(String(200 * 4), /[1-9]0{2}$/);
  say('ch-kind-tt10', /có thể sang chắc chắn/); say('ch-make-tt10', /chắc chắn sang có thể/);
  const tt = D('sm-tools-tt10'); assert.deepEqual([tt.tu, tt.den], [1, 6]); const mm = D('mp-mid-tt10'); assert.deepEqual([mm.tu, mm.den], [2, 8]);
});
