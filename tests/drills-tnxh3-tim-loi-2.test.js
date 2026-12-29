/* Bộ luyện TNXH 3 tìm chỗ nhầm và đổi một dữ kiện (drills/tnxh3-tim-loi-3.js, -4.js): 42 kĩ năng × 2 câu.
 * Kiểm khung, cân bằng đáp án; TÍNH LẠI từ số trong hình, bảng và đồng hồ; đối chiếu ô sai với kiến thức; đếm hình đã vẽ. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
[...pathScripts(), 'drills/tnxh3-tim-loi-3.js', 'drills/tnxh3-tim-loi-4.js'].forEach(env.run);
const plain = (x) => JSON.parse(JSON.stringify(x));
const SETS = plain([...KL.tnxh3TimLoi3Drills, ...KL.tnxh3TimLoi4Drills]);
const QS = SETS.flatMap((s) => s.questions);
const byId = Object.fromEntries(QS.map((q) => [q.id, q]));
const right = (q) => q.options.find((o) => o.correct);
test('khung: 9 bộ, 42 kĩ năng, mỗi kĩ năng 2 câu, xem lại đúng bài, đủ hai thứ tiếng', () => {
  const skills = plain(KL.today.SKILLS);
  assert.equal(SETS.length, 9); assert.equal(QS.length, 84); assert.equal(new Set(QS.map((q) => q.id)).size, 84);
  assert.equal(new Set(SETS.flatMap((s) => s.levels.map((l) => l.key))).size, 42);
  SETS.forEach((s) => {
    assert.match(s.id, /^tnxh3-tl-[a-z-]+$/); assert.match(s.title.vi, /^TNXH 3 · Tìm chỗ nhầm, thử đổi: /); assert.match(s.title.en, /^Science 3 · Spot the slip, try a change: /);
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
  at.forEach((n) => assert.ok(n >= 17 && n <= 25, at.join()));
  ['vi', 'en'].forEach((g) => {
    const len = (q) => [right(q).text[g].length, q.options.filter((o) => !o.correct).map((o) => o.text[g].length)];
    assert.ok(QS.filter((q) => { const [a, b] = len(q); return a > Math.max(...b); }).length <= QS.length / 3, g + ' dài nhất');
    assert.ok(QS.filter((q) => { const [a, b] = len(q); return a < Math.min(...b); }).length <= QS.length / 3, g + ' ngắn nhất');
  });
});

const D = (id) => byId['s3-' + id].data;
const cell = (c) => (c && c.vi) || c;
const cot = (id, k) => D(id).hang.map((r) => cell(r[k]));
const say = (id, re) => assert.match(right(byId['s3-' + id]).text.vi, re, id);
const nums = (s) => (String(s).match(/\d+(?: \d{3})*/g) || []).map((x) => +x.replace(/ /g, ''));
const sum = (a) => a.reduce((x, y) => x + y, 0);
const DUNG_HET = ['la-shade', 'rg-measure', 'mh-landforms', 'pf-diet', 'hh-mosquito', 'tw-save', 'ss-clean', 'ca-safe', 'lm-care', 'st-keep'];

test('lời hỏi không báo trước bài làm đúng hay sai; khoảng 1/4 số bài làm là đúng; vị trí chỗ sai không cố định', () => {
  const T9 = QS.filter((q) => /-tt9$/.test(q.id)), at = {}; assert.equal(T9.length, 42);
  T9.forEach((q) => {
    assert.equal(q.kind, 'find-error'); assert.doesNotMatch(q.prompt.vi, /nhầm/, q.id); assert.doesNotMatch(q.prompt.en, /mistake/, q.id);
    const dv = q.data && q.data.loai === 'bang' && !/bb-money|mv-ticket/.test(q.id) /* hai bảng giá: bài làm nằm ở lời đề */ ? ['dòng', 'in row'] : null, o = q.options.map((x) => x.text);
    o.forEach((x) => {
      assert.match(x.vi, /^(Đúng hết, không (bước|dòng|ý) nào sai$|Sai (bước|dòng|ý) \d, vì )/, q.id); assert.match(x.en, /^(All correct, no (step|row|point) is wrong$|Wrong (at step|in row|at point) \d, because )/, q.id);
      if (dv) { assert.ok(x.vi.includes(dv[0]), q.id); assert.ok(/row/.test(x.en), q.id); }
      assert.equal((x.vi.match(/^Sai \S+ (\d)/) || [])[1], (x.en.match(/^Wrong \w+ \w+ (\d)/) || [])[1], q.id);
    });
    assert.equal(o.filter((x) => /^Đúng hết/.test(x.vi)).length, 1, q.id);
    const k = o.filter((x) => /^Sai/.test(x.vi)).map((x) => x.vi.match(/\d/)[0]); assert.equal(new Set(k).size, 3, q.id);
    const m = right(q).text.vi.match(/^Sai \S+ (\d)/); at[m ? m[1] : 0] = (at[m ? m[1] : 0] || 0) + 1;
  });
  assert.deepEqual(T9.filter((q) => /^Đúng hết/.test(right(q).text.vi)).map((q) => q.level.slice(3)).sort(), [...DUNG_HET].sort());
  Object.values(at).forEach((n) => assert.ok(n <= 18, JSON.stringify(at)));
  QS.filter((q) => /-tt10$/.test(q.id)).forEach((q) => assert.equal(q.kind, 'what-if'));
});

test('gợi ý không chỉ thẳng vào chỗ sai', () => {
  QS.filter((q) => /-tt9$/.test(q.id)).forEach((q) => q.options.filter((o) => /^Đúng hết/.test(o.text.vi) && !o.correct).forEach((o) => { assert.doesNotMatch(o.feedback.vi, /(bước|dòng|ý) (\d|cuối|đầu)/, q.id); assert.doesNotMatch(o.feedback.en, /(step|row|point) \d|last (step|row|point)/, q.id); }));
});

test('bảng: dòng trái với kiến thức đúng là dòng đáp án nêu', () => {
  /** Cột k của bảng so với giá trị đúng; trả về các dòng lệch. */
  const lech = (id, k, dung) => { const c = cot(id, k); assert.equal(c.length, dung.length, id); return c.flatMap((x, i) => (x === dung[i] ? [] : [i + 1])); };
  Object.entries({
    'ct-zones': [1, ['Đới nóng', 'Đới lạnh', 'Đới ôn hoà'], 2], 'wc-chance': [1, ['Có thể', 'Có thể', 'Không thể'], 1], 'bb-groups': [1, ['Bột đường', 'Chất đạm', 'Đường'], 3],
    'mh-landforms': [1, ['Thấp, phẳng', 'Đỉnh tròn', 'Cao, sườn dốc'], 0], 'pf-diet': [1, ['Thực vật', 'Động vật', 'Cả hai nhóm'], 0], 'lp-groups': [1, ['Nông nghiệp', 'Nông nghiệp', 'Thủ công'], 2],
    'ca-join': [1, ['Vừa sức', 'Quá nặng', 'Vừa sức'], 2], 'lm-tell': [1, ['Di tích', 'Thiên nhiên', 'Thiên nhiên'], 2], 'fr-kin': [1, ['Cô (họ nội)', 'Cậu (họ ngoại)', 'Dì (họ ngoại)'], 2], 'fr-days': [1, ['Vẽ thiệp tặng', 'Nghe kể chuyện', 'Nhờ người lớn'], 3],
  }).forEach(([id, [k, dung, dong]]) => { assert.deepEqual(lech(id + '-tt9', k, dung), dong ? [dong] : [], id); say(id + '-tt9', dong ? new RegExp('^Sai dòng ' + dong + ',') : /^Đúng hết/); });
  /* Phép thử công bằng: chỉ dòng "Nước" (điều đang thử) được khác nhau. */
  const f = D('pn-fair-tt9').hang.map((x) => x.map(cell)); assert.deepEqual(f.flatMap(([a, b, c], i) => (b !== c && a !== 'Nước' ? [i + 1] : [])), [2]); assert.notEqual(f[2][1], f[2][2]); say('pn-fair-tt9', /^Sai dòng 2/);
  const so = (id, k) => cot(id, k).map((x) => nums(x)), sai = (id, ds) => { assert.equal(ds.length, 1, id); say(id, new RegExp('^Sai dòng ' + ds[0] + ',')); };
  const p = so('pn-table-tt9', 1), g = so('pn-table-tt9', 2); sai('pn-table-tt9', p.flatMap(([a, b], i) => (b - a === g[i][0] ? [] : [i + 1])));
  const m = so('mh-numbers-tt9', 0), t = so('mh-numbers-tt9', 1); sai('mh-numbers-tt9', m.flatMap(([a], i) => (Math.round(a / 100) * 100 === t[i][0] ? [] : [i + 1])));
  const n = so('st-know-tt9', 0), u = so('st-know-tt9', 1); sai('st-know-tt9', n.flatMap(([a], i) => (2026 - a === u[i][0] ? [] : [i + 1])));
  const e = cot('ec-plan-tt9', 1); assert.ok(nums(e[0])[0] >= 25 && nums(e[1])[0] >= 120); assert.equal(e[2], 'Xem điện thoại'); say('ec-plan-tt9', /^Sai dòng 3/);
});

test('sơ đồ: bước trái với kiến thức đúng là bước đáp án nêu', () => {
  Object.entries({ 'fs-hazard': [2, /Phủ khăn giấy/], 'fs-escape': [2, /Chui vào tủ/], 'hh-clean': [3, /dính dầu: thùng tái chế/], 'sc-cover': [3, /bằng nước 5 giây/], 'sc-spread': [3, /Đóng kín cửa sổ/], 'ec-habit': [3, /Tắt đèn phòng/], 'ss-safe': [2, /nhảy hai bậc/], 'lp-respect': [3, /Ấn thử/], 'bd-recycle': [3, /Vặn chặt nắp/] })
    .forEach(([id, [k, re]]) => { const o = D(id + '-tt9').o.map(cell); assert.match(o[k - 1], re, id); assert.equal(o.filter((x) => re.test(x)).length, 1, id); say(id + '-tt9', new RegExp('^Sai bước ' + k + ',')); });
});

test('bài làm có phép tính trong lời: đúng một phép tính sai, trùng bước đáp án nêu', () => {
  const de = (id) => byId['s3-' + id].prompt.vi, sai = (id, k, w) => { assert.equal(k.filter((x) => !x).length, 1, id); say(id, new RegExp('^Sai ' + w + ' ' + (k.indexOf(false) + 1) + ',')); };
  const a = D('ct-read-tt9').cot.map((x) => x.do), h = +de('ct-read-tt9').match(/= (\d+) °C/)[1]; sai('ct-read-tt9', [de('ct-read-tt9').includes('Vùng A: ' + a[0]), de('ct-read-tt9').includes('Vùng B: ' + a[1]), h === a[0] - a[1]], 'bước');
  const l = D('la-count-tt9').dong.join(''), kin = l.split('#').length - 1, nua = l.split('n').length - 1; sai('la-count-tt9', [kin === 10, nua === 4, kin + nua / 2 === 14], 'bước');
  sai('wc-tally-tt9', [4 * 5 + 2 === 22, 5 + 3 === 8, 22 - 8 === 16], 'ý'); sai('rg-data-tt9', [12 + 18 === 30, 12 + 18 + 15 === 45, 18 - 12 === 8], 'ý');
  const g = cot('bb-money-tt9', 1).map((x) => nums(x)[0]); sai('bb-money-tt9', [g[0] + g[1] === 22000, 22000 + g[2] === 30000, 35000 - 30000 === 5000], 'bước');
  sai('pf-grams-tt9', [120 * 5 === 600, 1000 === 100, 100 < 600], 'bước'); sai('tw-convert-tt9', [2 * 1000 === 200, 200 + 500 === 700, 700 - 300 === 400], 'bước'); sai('mv-time-tt9', [40 + 35 === 75, 75 === 60 + 5, 9 + 1 === 10], 'bước');
  const v = cot('mv-ticket-tt9', 1).map((x) => nums(x)[0]); sai('mv-ticket-tt9', [2 * v[1] === 24000, v[0] + 2 * v[1] + v[2] === 48000, 50000 - 48000 === 2000], 'bước');
  const b = D('bd-picto-tt9'), c = b.hang.map((x) => x.soHinh * b.moiHinh); sai('bd-picto-tt9', [c[0] === 40, c[1] === 25, c[0] + c[1] === 60], 'ý');
});

test('đổi một dữ kiện: tính lại cả trước và sau từ số trong hình', () => {
  const den = (id, a, b) => ['vi', 'en'].forEach((g) => assert.deepEqual(nums(right(byId['s3-' + id]).text[g]), [].concat(a, b), id + ' ' + g));
  const C = (id) => D(id).cot.map((x) => x.so), T = (id) => D(id).hang.map((x) => x.soHinh * D(id).moiHinh);
  const n = D('ct-read-tt10').cot.map((x) => x.do); den('ct-read-tt10', n[1] - 8, n[1] - 8 - n[0]); assert.match(right(byId['s3-ct-read-tt10']).text.vi, /ấm hơn/);
  const l = D('la-count-tt10').dong.join('').split('#').length - 1; assert.equal(l, 9); say('la-count-tt10', new RegExp('^' + (l + 2 + 2 / 2) + ' cm²$')); den('la-shade-tt10', 12 * 4, []);
  const w = T('wc-tally-tt10'); assert.equal(sum(w), 30); den('wc-tally-tt10', w[0] - w[1], w[0] - 5 - (w[1] + 5));
  den('rg-data-tt10', sum(C('rg-data-tt10')), sum(C('rg-data-tt10')) + 12); den('ca-join-tt10', sum(C('ca-join-tt10')), sum(C('ca-join-tt10')) + 20);
  const p = C('pn-table-tt10'); den('pn-table-tt10', p[0] - p[1], p[0] - p[1] - 4); const s = C('st-know-tt10'); den('st-know-tt10', s[0] - s[2], []);
  const c = C('tw-convert-tt10'); den('tw-convert-tt10', 1000 / c[0], 1000 / c[1]); den('tw-save-tt10', 5 * 2, []);
  const f = sum(T('pf-grams-tt10')) * 2; den('pf-grams-tt10', f, f + 50 * 2); const b = T('bd-picto-tt10'); den('bd-picto-tt10', b[0] - b[1], b[0] - b[1] - 20);
  den('bb-money-tt10', 40000 - 15000 - 5000, 40000 - 25000 - 5000); den('mh-numbers-tt10', 1650 - 920, 1650 - 950); den('ec-plan-tt10', 120 - 80, 120 - 80 - 25); den('mv-ticket-tt10', 2 * 22000 + 11000, 2 * 22000 + 2 * 11000); den('fr-days-tt10', 11 + 1, []);
  const m = D('mv-time-tt10').mat[0], gio = (x) => { const y = m.gio * 60 + m.phut + x; return [Math.floor(y / 60), y % 60]; }; den('mv-time-tt10', gio(30), gio(45));
});

test('hình đã vẽ: đủ số hình tròn trong biểu đồ tranh, đủ ô trong bảng và sơ đồ', () => {
  QS.filter((q) => q.figure).forEach((q) => {
    const d = q.data, svg = q.figure.svg, chuHinh = svg.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' '); /* chữ dài được ngắt dòng */
    if (d.loai === 'tranh') assert.equal((svg.match(/<circle/g) || []).length, sum(d.hang.map((h) => Math.floor(h.soHinh))) + 1, q.id);
    if (d.loai === 'bang') d.hang.flat().forEach((c) => assert.ok(svg.includes('>' + (c.vi || c)), q.id + ' ' + (c.vi || c)));
    if (d.loai === 'day') d.o.forEach((c) => ['vi', 'en'].forEach((g) => assert.ok(chuHinh.includes(c[g]), q.id + ' ' + c[g])));
  });
  assert.equal(QS.filter((q) => q.figure).length, 47);
});
