/* Bộ luyện Toán 6 tìm chỗ nhầm và đổi một dữ kiện (drills/toan6-tim-loi-1.js, -2.js): 45 kĩ năng × 2 câu.
 * Kiểm khung, cân bằng đáp án; TÍNH LẠI từ số trong hình và bảng; đối chiếu ô sai với kiến thức; đếm hình đã vẽ. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
[...pathScripts(), 'drills/toan6-tim-loi-1.js', 'drills/toan6-tim-loi-2.js'].forEach(env.run);
const plain = (x) => JSON.parse(JSON.stringify(x));
const SETS = plain([...KL.toan6TimLoi1Drills, ...KL.toan6TimLoi2Drills]);
const QS = SETS.flatMap((s) => s.questions);
const byId = Object.fromEntries(QS.map((q) => [q.id, q]));
const right = (q) => q.options.find((o) => o.correct);
test('khung: 9 bộ, 45 kĩ năng, mỗi kĩ năng 2 câu, xem lại đúng bài, đủ hai thứ tiếng', () => {
  const skills = plain(KL.today.SKILLS);
  assert.equal(SETS.length, 9); assert.equal(QS.length, 90); assert.equal(new Set(QS.map((q) => q.id)).size, 90);
  assert.equal(new Set(SETS.flatMap((s) => s.levels.map((l) => l.key))).size, 45);
  SETS.forEach((s) => {
    assert.match(s.id, /^toan6-tl-[a-z-]+$/); assert.match(s.title.vi, /^Toán 6 · Tìm chỗ nhầm, thử đổi: /); assert.match(s.title.en, /^Maths 6 · Spot the slip, try a change: /);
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
  at.forEach((n) => assert.ok(n >= 18 && n <= 27, at.join()));
  ['vi', 'en'].forEach((g) => {
    const len = (q) => [right(q).text[g].length, q.options.filter((o) => !o.correct).map((o) => o.text[g].length)];
    assert.ok(QS.filter((q) => { const [a, b] = len(q); return a > Math.max(...b); }).length <= QS.length / 3, g + ' dài nhất');
    assert.ok(QS.filter((q) => { const [a, b] = len(q); return a < Math.min(...b); }).length <= QS.length / 3, g + ' ngắn nhất');
  });
});

const cau = (id) => byId['m6-' + id];
const D = (id) => cau(id).data;
const cell = (c) => (c && c.vi) || c;
const cot = (id, k) => D(id).hang.map((r) => cell(r[k]));
const say = (id, re) => assert.match(right(cau(id)).text.vi, re, id);
const nums = (s) => (String(s).match(/\d+(?: \d{3})*(?:,\d+)?/g) || []).map((x) => +x.replace(/ /g, '').replace(',', '.'));
const gan = (a, b) => Math.abs(a - b) < 1e-9;
const sum = (a) => a.reduce((x, y) => x + y, 0);
const DUNG_HET = ['wo-props', 'pw-apply', 'dv-apply', 'pr-apply', 'gl-gcd', 'in-order', 'fr-mixed', 'pc-def', 'de-round', 'sh-kinds', 'sy-center', 'da-charts'];

test('lời hỏi không báo trước bài làm đúng hay sai; khoảng 1/4 số bài làm là đúng; vị trí chỗ sai không cố định', () => {
  const T9 = QS.filter((q) => /-tt9$/.test(q.id)), at = {}; assert.equal(T9.length, 45);
  T9.forEach((q) => {
    assert.equal(q.kind, 'find-error'); assert.doesNotMatch(q.prompt.vi, /nhầm/, q.id); assert.doesNotMatch(q.prompt.en, /mistake/, q.id);
    const w = { bang: ['dòng', 'in row'], day: ['bước', 'at step'] }[(q.data || {}).loai], o = q.options.map((x) => x.text);
    o.forEach((x) => {
      assert.match(x.vi, /^(Đúng, không có chỗ nào sai$|Sai, vì |Sai (bước|dòng|ý) \d, vì )/, q.id); assert.match(x.en, /^(Right, nothing is wrong$|Wrong, because |Wrong (at step|in row|at point) \d, because )/, q.id);
      const n = x.vi.match(/^Sai (\S+) (\d)/); assert.equal(n && n[2], (x.en.match(/^Wrong \w+ \w+ (\d)/) || [])[1] || null, q.id);
      if (n && /\(1\)/.test(q.prompt.vi)) assert.ok(n[1] === 'ý' || q.id === 'm6-an-measure-tt9', q.id);
      else if (w && n) { assert.equal(n[1], w[0], q.id); assert.ok(x.en.includes(w[1]), q.id); }
    });
    assert.equal(o.filter((x) => /^Đúng, không có/.test(x.vi)).length, 1, q.id);
    const k = o.filter((x) => /^Sai (bước|dòng|ý)/.test(x.vi)).map((x) => x.vi.match(/\d/)[0]); assert.ok(!k.length || new Set(k).size >= 2, q.id);
    const m = right(q).text.vi.match(/^Sai \S+ (\d)/); at[m ? m[1] : 0] = (at[m ? m[1] : 0] || 0) + 1;
  });
  assert.deepEqual(T9.filter((q) => /^Đúng, không có/.test(right(q).text.vi)).map((q) => q.level.slice(3)).sort(), [...DUNG_HET].sort());
  Object.values(at).forEach((n) => assert.ok(n <= 14, JSON.stringify(at)));
  QS.filter((q) => /-tt10$/.test(q.id)).forEach((q) => assert.equal(q.kind, 'what-if'));
});

test('gợi ý không chỉ thẳng vào chỗ sai', () => {
  QS.filter((q) => /-tt9$/.test(q.id)).forEach((q) => q.options.filter((o) => /^Đúng, không có/.test(o.text.vi) && !o.correct).forEach((o) => { assert.doesNotMatch(o.feedback.vi, /(bước|dòng|ý) (\d|cuối|đầu)/, q.id); assert.doesNotMatch(o.feedback.en, /(step|row|point) \d|last (step|row|point)/, q.id); }));
});

const sai = (id, k, w) => { const n = k.map((x, i) => (x ? 0 : i + 1)).filter(Boolean); if (!n.length) say(id, /^Đúng, không có/); else { assert.equal(n.length, 1, id + ' ' + n); say(id, new RegExp('^Sai ' + w + ' ' + n[0] + ',')); } };

/** Tính một biểu thức viết như trong sách: 2⁴, ·, :, −, dấu phẩy thập phân, %. */
const MU = '⁰¹²³⁴⁵⁶⁷⁸⁹';
const E = (x) => {
  const js = String(x).replace(/(\d) (?=\d{3})/g, '$1').replace(/,/g, '.').replace(/−/g, '-').replace(/·/g, '*').replace(/:/g, '/').replace(/\[/g, '(').replace(/\]/g, ')')
    .replace(/(\d+)%/g, '($1/100)').replace(/(\d+)([⁰¹²³⁴⁵⁶⁷⁸⁹]+)/g, (m, a, b) => '(' + a + '**' + [...b].map((c) => MU.indexOf(c)).join('') + ')');
  assert.match(js, /^[\d.()+\-*/ ]+$/, x); return Function('return ' + js)();
};
const o = (id) => D(id + '-tt9').o.map(cell);
const B = (id, k) => sai(id + '-tt9', k, 'bước'), R = (id, k) => sai(id + '-tt9', k, 'dòng'), Y = (id, k) => sai(id + '-tt9', k, 'ý');
const bang2 = (id) => D(id + '-tt9').hang.map((r) => r.map(cell));
/** Mỗi ô là một chuỗi "A = B = C": đúng khi mọi vế bằng nhau. */
const deu = (x) => { const v = x.split(' = ').map(E); return v.every((y) => gan(y, v[0])); };
/** Dãy biến đổi "= X": bước sai là bước có giá trị khác bước ngay trước. */
const day = (id, dau) => { let t = E(dau); B(id, o(id).map((x) => { const v = E(x.replace(/^.*tối giản: /, '').replace(/^= /, '')), ok = gan(v, t); t = v; return ok; })); };
const tong = (x) => [...x.replace(/\D/g, '')].reduce((a, c) => a + +c, 0);
const uoc = (n) => { let c = 0; for (let i = 1; i <= n; i++) if (n % i === 0) c++; return c; };
const ucln = (a, b) => (b ? ucln(b, a % b) : a);

test('Toán 6, dãy biến đổi: tính lại từng bước, bước lệch đầu tiên là bước đáp án nêu', () => {
  day('wo-props', '25 · 37 · 4'); day('in-ops', '15 − (−9) + (−14)'); day('io-brackets', '70 − (35 − 18)'); day('io-multiply', '(−5) · 7 · (−4)'); day('fo-calc', '1/3 + 2/5');
  B('pw-def', o('pw-def').map(deu)); assert.equal(E('3⁴ − 2³'), 73);
  let x = o('pw-rules').map((z) => z.replace('Tính ', '')); assert.ok(x.every(deu)); assert.match(x[1], /^60 − 3 /); B('pw-rules', [true, false, true]); assert.equal(E('60 − 3 · 2⁴'), 12);
  x = o('pw-apply'); B('pw-apply', x.map((z) => deu(z.replace(' người', ''))));
  B('gl-gcd', o('gl-gcd').map((z) => deu(z.replace('ƯCLN = ', '')))); assert.equal(ucln(48, 72), 24);
  x = o('gl-lcm'); B('gl-lcm', [x[0].split('; ').every(deu), true, deu(x[2].replace('BCNN = ', ''))]); assert.equal(18 * 20 / ucln(18, 20), 180);
  x = o('gl-apply'); assert.ok(x[0].split('; ').every(deu)); assert.equal(ucln(32, 40), 8); B('gl-apply', [true, deu(x[1].replace('ƯCLN(32, 40) = ', '')), nums(x[2])[0] === 32 / 8 && nums(x[2])[1] === 40 / 8]);
  x = o('pr-factor'); assert.ok(deu(x[0]) && E(x[1].slice(2)) === 120 && E('2·3·4·5') === 120); B('pr-factor', [true, true, x[2].split('= ')[1].split('·').every((p) => uoc(+p) === 2)]);
  B('dv-prop', [24 % 6 === 0 && 42 % 6 === 0, 15 % 6 === 0, true]);
  x = o('wo-divide'); assert.deepEqual(nums(x[0]), [95, 8, 11, 7]); B('wo-divide', [8 * 11 + 7 === 95, true, nums(x[2])[0] === Math.ceil(95 / 8)]);
  x = o('in-apply').map((z) => z.replace(/^[^:]*: /, '').replace(/ m$/, '')); B('in-apply', [E(x[0]) === -120, deu(x[1]), E(x[2]) === -85 - 25, E(x[3]) === E(x[2])]);
  B('fr-cmp', [deu(o('fr-cmp')[0]), deu(o('fr-cmp')[1]), -3 > -10]);
  assert.deepEqual(o('fr-mixed').map(nums), [[17, 5, 3, 2], [3, 2, 5], [3, 2, 5]]); B('fr-mixed', [5 * 3 + 2 === 17, true, gan(3 + 2 / 5, 17 / 5)]);
  assert.deepEqual(o('fr-apply').map((z) => z.match(/\d+\/\d+/)[0]), ['45/60', '9/12', '9/12']); B('fr-apply', [true, gan(45 / 60, 9 / 12), ucln(9, 12) === 1]);
  x = o('fo-problems').map((z) => z.replace(/^[^:]*: /, '').replace(' trang', '')); B('fo-problems', [deu(x[0]), E(x[1]) === 60 / (3 / 5), gan(E(x[2]), 60 / (3 / 5))]);
  x = o('de-calc'); B('de-calc', [deu(x[0]), gan(E(x[1]), E('4,5 − (−0,6)')), gan(nums(x[2])[0], E(x[1]))]);
  x = o('pc-calc'); B('pc-calc', [deu(x[0].replace('Đổi ', '')), gan(E(x[1].replace(/^.*: /, '')), 12 / 0.2), gan(nums(x[2])[0], E(x[1].replace(/^.*: /, '')))]);
  x = o('pc-apply'); assert.deepEqual(x.map(nums), [[20, 300, 60], [300, 60, 240], [20, 300]]); B('pc-apply', [300 * 0.2 === 60, 300 - 60 === 240, 240 * 1.2 === 300]); say('pc-apply-tt9', /288/);
  x = o('sh-measure'); B('sh-measure', [true, E(x[1].replace(/^.*: /, '')) === 14 * 8 / 2, nums(x[2])[0] === 14 * 8]);
  B('li-segments', o('li-segments').map((z, i) => deu(z.replace(/ cm$/, '').replace(/^\w+ = /, '')) && (i < 2 || nums(z).pop() === 6 + 4)));
  assert.match(o('sy-apply')[1], /mép mở/); B('sy-apply', [true, false, true]);
});

test('Toán 6, bảng: tính lại từng dòng, dòng lệch là dòng đáp án nêu', () => {
  R('dv-rules', bang2('dv-rules').map(([a]) => tong(a) % 9 === 0));
  R('dv-apply', bang2('dv-apply').map(([a, b]) => (nums(a)[1] % 9 === 0) === (b === 'Vừa hết')));
  R('pr-def', bang2('pr-def').map(([a, b]) => (uoc(+a) === 2) === (b === 'Nguyên tố')));
  R('pr-apply', bang2('pr-apply').map(([a, b]) => (uoc(+a) > 2) === (b === 'Xếp được')));
  R('in-order', bang2('in-order').map(([a, b]) => { const [x, y] = a.split(' và ').map(E), z = E(b.split(' ')[0]); return z === (/lớn/.test(b) ? Math.max(x, y) : Math.min(x, y)); }));
  const M = { chẵn: [0, 2, 4, 6], lẻ: [1, 3, 5] }, tap = bang2('st-sets').map((r) => r[1].replace(/[{}]/g, '').split('; '));
  R('st-sets', [new Set(tap[0]).size === tap[0].length, tap[1].join() === M.chẵn.join(), tap[2].join() === M.lẻ.join()]);
  const lm = (n) => [[10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']].reduce(([s, m], [v, c]) => { while (m >= v) { s += c; m -= v; } return [s, m]; }, ['', n])[0];
  R('st-numbers', bang2('st-numbers').map(([a, b]) => lm(+a) === b));
  R('io-divisors', bang2('io-divisors').map(([a]) => { const n = E(a); return n !== 0 && -16 % n === 0; }) .map(Boolean));
  R('de-round', bang2('de-round').map(([a, b]) => { const v = E(a); return gan(Math.sign(v) * Math.round(Math.abs(v) * 10 + 1e-9) / 10, E(b)); }));
  R('pc-def', bang2('pc-def').map(([a, b]) => gan(E(a), E(b))));
  R('an-kinds', bang2('an-kinds').map(([a, b]) => { const g = nums(a)[0]; return b === (g < 90 ? 'Góc nhọn' : g === 90 ? 'Góc vuông' : g < 180 ? 'Góc tù' : 'Góc bẹt'); }));
  R('sy-axis', bang2('sy-axis').map(([a, b]) => ({ 'Chữ nhật': 2, 'Tam giác đều': 3, 'Hình vuông': 4 })[a] === +b));
  R('sy-center', bang2('sy-center').map(([a, b]) => ({ 'Bình hành': 'Có', 'Tam giác đều': 'Không', 'Hình thoi': 'Có' })[a] === b));
  R('sh-kinds', bang2('sh-kinds').map(([a, b]) => ({ 'Hình thoi': 'Chéo vuông góc', 'Bình hành': 'Cạnh đối bằng', 'Chữ nhật': 'Chéo bằng nhau' })[a] === b));
});

test('Toán 6, các ý ghi trong đề: đối chiếu với bảng, biểu đồ, đồng hồ', () => {
  const m = D('an-measure-tt9').mat[0]; assert.deepEqual([m.gio, m.phut], [5, 0]); B('an-measure', [360 / 12 === 30, true, 5 * 30 === 35]);
  const c = D('da-charts-tt9').cot.map((x) => x.so); Y('da-charts', [c.indexOf(Math.max(...c)) === 2 && c[2] === 12, c[3] - c[1] === 2, sum(c) === 34]);
  assert.equal(sum(cot('da-collect-tt9', 1).map(Number)), 34); Y('da-collect', [true, true, false]);
  const t = cot('ch-outcomes-tt9', 1).map(Number), le = t.filter((n) => n % 2); Y('ch-outcomes', [t.length === 3, le.join() === '5,7,9', le.length === 3]);
  const [s, n] = cot('ch-experimental-tt9', 1).map(Number); Y('ch-experimental', [n === 11 && s + n === 25, gan(n / (s + n), 0.44), false]);
  Y('li-objects', [false, true, true]);
});

test('Toán 6, đổi một dữ kiện: tính lại đáp án từ số trong đề và hình', () => {
  const co = (id, ...a) => { const v = (right(cau(id + '-tt10')).text.vi.replace(/(\d)[⁰¹²³⁴⁵⁶⁷⁸⁹]+/g, '$1').match(/−?\d+(?: \d{3})*(?:,\d+)?(?:\/\d+)?/g) || []).map(E); a.forEach((y) => assert.ok(v.some((z) => gan(z, y)), id + ' ' + y + ' trong ' + v)); };
  co('pw-def', 27, 81); co('pw-rules', 7, 4 - 3, 5); const p = D('pw-apply-tt10').cot[1].so; co('pw-apply', p * 1e3, p * 1e4);
  co('wo-props', 16 * 100, 16 * 110, 160); assert.equal(7 * 12 + 4 + 3, 91); co('wo-divide', 91 / 7, 91 % 7);
  const [a, bb, cc] = cot('st-numbers-tt10', 1).map(E); assert.ok(bb < a && a < cc && a + 200 > cc); say('st-numbers-tt10', /thứ hai lên lớn nhất/); say('st-sets-tt10', /giữ nguyên 4 phần tử/);
  assert.ok(4720 % 5 === 0 && 4720 % 9 !== 0); say('dv-rules-tt10', /^Vẫn chia hết cho 5, không còn chia hết cho 9/); assert.ok(68 % 8 !== 0 && 32 % 8 === 0); say('dv-prop-tt10', /36 không chia hết/); assert.ok(48 % 3 === 0 && 48 % 5 !== 0); say('dv-apply-tt10', /^Vẫn chia đều nhóm 3, không còn chia đều nhóm 5/);
  assert.ok(uoc(19) === 2 && uoc(190) > 2); say('pr-def-tt10', /thành hợp số/); assert.equal(216, 2 ** 3 * 3 ** 3); say('pr-factor-tt10', /2³ · 3³/); assert.ok(uoc(29) === 2 && uoc(30) > 4); say('pr-apply-tt10', /nhiều kiểu/);
  co('gl-gcd', ucln(18, 24), ucln(36, 48)); co('gl-lcm', 12, 8); const g = D('gl-apply-tt10').cot.map((x) => x.so); co('gl-apply', ucln(...g), ucln(g[0], g[1] + 12));
  co('in-order', -4 - 5, -4); co('in-ops', -3, -13); const l = cot('in-apply-tt10', 1).map((x) => E(x.replace('+', ''))); assert.equal(sum(l), 40); assert.equal(sum(l) - 40, 0); say('in-apply-tt10', /40 nghìn thành hoà vốn/);
  co('io-brackets', 48, 16, 64); co('io-multiply', -60); co('io-divisors', uoc(6), 2 * uoc(6));
  co('fr-cmp', 3 / 7); co('fr-mixed', -4 / 9); co('fr-apply', 3 / 4, 3 / 6); co('fo-calc', 1 / 2, 9 / 8); co('fo-problems', 12, 36);
  co('de-calc', 3.6 / -0.04); assert.equal(5 * 7 - 4 * 7, 7); co('de-round', 7); assert.equal(15 / 25, 0.6); say('pc-def-tt10', /50% lên 60%/); co('pc-calc', 20, 40); co('pc-apply', 30, 180, 150);
  say('sh-kinds-tt10', /thành hình bình hành/); co('sh-measure', 32, 64); co('sy-axis', 2, 4); say('sy-center-tt10', /^Mất tâm đối xứng nhưng có thêm trục/); say('sy-apply-tt10', /đúng 1 trục đối xứng và mất tâm/);
  co('li-objects', 3, 1); co('li-segments', 14 / 2 - 10 / 2); say('an-kinds-tt10', /nhọn chuyển thành góc vuông/); say('an-measure-tt10', /^Không đổi/); say('da-collect-tt10', /^Từ số liệu/);
  assert.ok(D('da-charts-tt10').hang.every((h) => h.soHinh % 2 === 0)); say('da-charts-tt10', /một nửa/); say('ch-outcomes-tt10', /^Giữ nguyên là 2/);
  const v = D('ch-experimental-tt10').cot.map((x) => x.so); assert.equal(sum(v), 40); co('ch-experimental', v[2] / 40, (v[2] + 10) / 50);
});

/** Bỏ khoảng trắng và đưa chỉ số trên, dưới về chữ số thường: hình vẽ chỉ số bằng cỡ chữ nhỏ và ngắt dòng ô dài. */
const gon = (x) => x.normalize('NFKC').replace(/&#39;|&apos;/g, "'").replace(/−/g, '-').replace(/\s+/g, '').normalize('NFC');

test('hình đã vẽ: đủ chữ trong bảng và sơ đồ, đủ cột và nhãn trong biểu đồ', () => {
  QS.filter((q) => q.figure).forEach((q) => {
    const d = q.data, chu = gon(q.figure.svg.replace(/<[^>]*>/g, '')), co = (c) => ['vi', 'en'].forEach((g) => assert.ok(chu.includes(gon(String((c && c[g]) || c))), q.id + ' ' + JSON.stringify(c)));
    if (d.loai === 'bang') [...d.cot, ...d.hang.flat()].forEach(co);
    if (d.loai === 'day') d.o.forEach(co);
    if (d.loai === 'cot') d.cot.forEach((c) => ['vi', 'en'].forEach((g) => c.nhan[g].split(' ').forEach(co)));
  });
  assert.equal(QS.filter((q) => q.figure).length, 50);
});
