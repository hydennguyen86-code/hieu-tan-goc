/* Bộ luyện Hoá học 6 và Vật lí 6 tìm chỗ nhầm và đổi một dữ kiện (drills/hoahoc6-tim-loi-1.js, vatly6-tim-loi-1.js): 45 kĩ năng × 2 câu.
 * Kiểm khung, cân bằng đáp án; TÍNH LẠI từ số trong hình và bảng; đối chiếu ô sai với kiến thức; đếm hình đã vẽ. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
[...pathScripts(), 'drills/hoahoc6-tim-loi-1.js', 'drills/vatly6-tim-loi-1.js'].forEach(env.run);
const plain = (x) => JSON.parse(JSON.stringify(x));
const SETS = plain([...KL.hoahoc6TimLoi1Drills, ...KL.vatly6TimLoi1Drills]);
const QS = SETS.flatMap((s) => s.questions);
const byId = Object.fromEntries(QS.map((q) => [q.id, q]));
const right = (q) => q.options.find((o) => o.correct);
test('khung: 9 bộ, 45 kĩ năng, mỗi kĩ năng 2 câu, xem lại đúng bài, đủ hai thứ tiếng', () => {
  const skills = plain(KL.today.SKILLS);
  assert.equal(SETS.length, 9); assert.equal(QS.length, 90); assert.equal(new Set(QS.map((q) => q.id)).size, 90);
  assert.equal(new Set(SETS.flatMap((s) => s.levels.map((l) => l.key))).size, 45);
  SETS.forEach((s) => {
    assert.match(s.id, /^(hoahoc6|vatly6)-tl-[a-z-]+$/); assert.match(s.title.vi, /^(Hoá học|Vật lí) 6 · Tìm chỗ nhầm, thử đổi: /); assert.match(s.title.en, /^(Chemistry|Physics) 6 · Spot the slip, try a change: /);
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

const cau = (id) => byId['c6-' + id] || byId['p6-' + id];
const D = (id) => cau(id).data;
const cell = (c) => (c && c.vi) || c;
const cot = (id, k) => D(id).hang.map((r) => cell(r[k]));
const say = (id, re) => assert.match(right(cau(id)).text.vi, re, id);
const nums = (s) => (String(s).match(/\d+(?: \d{3})*(?:,\d+)?/g) || []).map((x) => +x.replace(/ /g, '').replace(',', '.'));
const gan = (a, b) => Math.abs(a - b) < 1e-9;
const sum = (a) => a.reduce((x, y) => x + y, 0);
const DUNG_HET = ['sb-props', 'st-apply', 'mt-raw', 'sp-choose', 'ms-apply', 'sp-apply', 'mn-apply', 'fd-friction', 'es-convert', 'ss-system', 'mm-magnifier'];

test('lời hỏi không báo trước bài làm đúng hay sai; khoảng 1/4 số bài làm là đúng; vị trí chỗ sai không cố định', () => {
  const T9 = QS.filter((q) => /-tt9$/.test(q.id)), at = {}; assert.equal(T9.length, 45);
  T9.forEach((q) => {
    assert.equal(q.kind, 'find-error'); assert.doesNotMatch(q.prompt.vi, /nhầm/, q.id); assert.doesNotMatch(q.prompt.en, /mistake/, q.id);
    const w = (q.id === 'c6-ox-comp-tt9' ? ['ý', 'at point'] : { bang: ['dòng', 'in row'], day: ['bước', 'at step'] }[(q.data || {}).loai]), o = q.options.map((x) => x.text);
    o.forEach((x) => {
      assert.match(x.vi, /^(Đúng, không có chỗ nào sai$|Sai, vì |Sai (bước|dòng|ý) \d, vì )/, q.id); assert.match(x.en, /^(Right, nothing is wrong$|Wrong, because |Wrong (at step|in row|at point) \d, because )/, q.id);
      const n = x.vi.match(/^Sai (\S+) (\d)/); assert.equal(n && n[2], (x.en.match(/^Wrong \w+ \w+ (\d)/) || [])[1] || null, q.id);
      if (w && n) { assert.equal(n[1], w[0], q.id); assert.ok(x.en.includes(w[1]), q.id); }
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
const co = (id, ...a) => { const n = nums(right(cau(id)).text.vi); a.forEach((v) => assert.ok(n.some((y) => gan(y, v)), id + ' ' + v + ' ' + n)); };
const buoc = (m) => Object.entries(m).forEach(([id, [k, re]]) => { const o = D(id + '-tt9').o.map(cell); assert.equal(o.length, 3, id); if (k) assert.match(o[k - 1], re, id); sai(id + '-tt9', o.map((_, i) => i + 1 !== k), 'bước'); });

/** Kiến thức đúng của từng dòng (cột cuối), từng bước (mẫu của bước sai): ô lệch phải là ô đáp án nêu. */
test('Hoá 6, bảng và sơ đồ: ô sai nằm đúng dòng, đúng bước đáp án nêu', () => {
  const bang = (id, c, dung) => { const v = cot(id + '-tt9', c); assert.equal(v.length, dung.length, id); sai(id + '-tt9', v.map((x, i) => x === dung[i]), id === 'ox-comp' ? 'ý' : 'dòng'); };
  bang('sb-objects', 1, ['Tự nhiên', 'Nhân tạo', 'Tự nhiên']); bang('sb-props', 1, ['Vật lí', 'Vật lí', 'Hoá học']); bang('st-props', 2, ['Khó nén', 'Khó nén', 'Dễ nén']);
  bang('ox-comp', 1, ['Oxygen: 21%', 'Khí khác: 1%', 'Là hỗn hợp']); bang('ox-apply', 1, ['Giảm bụi', 'Bớt khói xe', 'Bẩn không khí']); bang('ff-food', 1, ['Tinh bột', 'Chất béo', 'Chất đạm']);
  bang('mt-materials', 1, ['Đồng', 'Nhựa', 'Thuỷ tinh']); bang('mx-kinds', 1, ['Dung dịch', 'Nhũ tương', 'Huyền phù']); bang('sp-choose', 1, ['Lọc', 'Cô cạn', 'Chiết']);
  buoc({ 'st-change': [3, /Đang tan tăng lên/], 'st-apply': [0], 'ox-role': [2, /Oxygen tự bốc cháy/], 'mt-raw': [0], 'ff-fuels': [1, /Bật đèn/], 'mx-dissolve': [1, /Giữ cục to/], 'sp-methods': [3, /Đun phần cát/] });
});

test('Hoá 6, đổi một dữ kiện: tính lại từ số trong đề và hình', () => {
  co('st-props-tt10', 200); co('st-change-tt10', 100); co('ox-comp-tt10', 200 * 0.21, 21); co('mx-dissolve-tt10', 100 + 10);
  const t = D('st-apply-tt10').cot.map((x) => x.do); assert.ok(t[1] > t[0]); say('st-apply-tt10', /^Bay hơi nhanh hơn/);
  const b = D('ox-apply-tt10').cot.map((x) => x.so); assert.ok(b[0] > b[1] && b[1] > b[2] && b[2] > 0); say('ox-apply-tt10', /^Giảm xuống/);
  say('ox-role-tt10', /^Tắt sớm hơn/); say('mt-raw-tt10', /^Giảm/); say('sp-methods-tt10', /lâu hơn.*như cũ/);
});

test('Lí 6, bảng và sơ đồ: tính lại số, đối chiếu kiến thức', () => {
  const o = (id) => D(id + '-tt9').o.map((x) => nums(cell(x))), B = (id, k) => sai(id + '-tt9', k, 'bước'), R = (id, k) => sai(id + '-tt9', k, 'dòng');
  const bang = (id, dung) => { const v = cot(id + '-tt9', 1); assert.equal(v.length, dung.length, id); R(id, v.map((x, i) => x === dung[i])); };
  let x = o('tm-convert'); assert.deepEqual(x, [[2], [0.25], [25]]); B('tm-convert', [Math.floor(2.25) === 2, gan(2.25 - 2, 0.25), 0.25 * 60 === 25]);
  x = o('sp-scale'); assert.deepEqual(x, [[100, 2], [200, 4], [14, 4, 18]]); B('sp-scale', [14 - 12 === 2, 2 * 2 === 4, 12 + 4 === 18]);
  x = o('wg-compute'); assert.deepEqual(x, [[400], [400, 10, 4000], [4000]]); B('wg-compute', [true, 400 / 1000 * 10 === 4000, true]);
  x = o('em-ratio'); assert.deepEqual(x, [[12], [3.2], [3.2, 30, 96]]); B('em-ratio', [true, Math.abs(12 * 0.27 - 3.2) < 0.05, 12 * 30 === 96]);
  const [r, d] = cot('em-model-tt9', 1).map((v) => nums(v)[0]); R('em-model', [Math.abs(r - 8 * 0.27) < 0.05, gan(d, 8 * 30 / 100), true]);
  const [cua, tao, nuoc] = cot('ms-apply-tt9', 0).map((v) => nums(v)[0]), [th, can, nk] = cot('ms-apply-tt9', 1).map((v) => nums(v)[0]); R('ms-apply', [th >= cua, can * 1000 >= tao, nk >= nuoc]);
  assert.deepEqual(cot('ms-tool-tt9', 1).map((v) => nums(v)[0]).slice(0, 2), [1, 5]); R('ms-tool', [10 <= 0.1, 5 >= 1.5, true]);
  bang('sp-force', ['Tiếp xúc', 'Không tiếp xúc', 'Không tiếp xúc']); bang('wg-concepts', ['Kilôgam (kg)', 'Lực hút', 'Dùng cân']); bang('fd-friction', ['Có lợi', 'Có hại', 'Có lợi']); bang('ef-forms', ['Thế năng', 'Hoá năng', 'Động năng']);
  bang('es-renew', ['Tái tạo', 'Không tái tạo', 'Tái tạo']); bang('mn-apply', ['Không Trăng', 'Bán nguyệt', 'Trăng tròn']); bang('ss-system', ['Ngôi sao', 'Hành tinh', 'Vệ tinh']); bang('is-science', ['Lực, ánh sáng', 'Chất, biến đổi', 'Vật sống']);
  buoc({ 'ms-read': [2, /Nhìn xiên/], 'tm-measure': [1, /Chưa về 0/], 'sp-apply': [0], 'mn-light': [1, /tự phát sáng/], 'mn-phases': [2, /Sau 1 tuần là Trăng tròn/], 'fd-drag': [3, /B chịu lực cản lớn/], 'ef-transfer': [2, /Nhiệt truyền từ đá/], 'es-convert': [0],
    'ss-sun': [2, /Mặt Trời quay quanh/], 'sn-find': [3, /hướng Nam/], 'sn-height': [2, /Co khuỷu tay/], 'is-safety': [1, /Ghé mũi/], 'mm-magnifier': [0], 'mm-microscope': [3, /Nhìn thị kính rồi hạ/] });
});

test('Lí 6, đổi một dữ kiện: tính lại từ số trong đề và hình', () => {
  const h = D('ms-read-tt10'); assert.equal(h.tu, 0); co('ms-read-tt10', h.den + 2, h.den); co('ms-apply-tt10', 0.2 + 2.4, 2.4); co('tm-convert-tt10', 1.5 + 0.5, 2 * 60);
  const m = D('tm-measure-tt10').mat[0], p = m.gio * 60 + m.phut + 10; co('tm-measure-tt10', Math.floor(p / 60), p % 60, 10);
  co('sp-scale-tt10', 3 * 300 / 150); co('sp-apply-tt10', 2); co('wg-concepts-tt10', 6, 60 / 6); co('wg-compute-tt10', 2 * 10, 3 * 10, 5 * 10);
  co('mn-phases-tt10', 2 / 2); say('mn-apply-tt10', /Trăng tròn/); co('em-ratio-tt10', 3, 20 * 30 / 100); co('em-model-tt10', 384000 / 20000, 384000 / 10000);
  const q = D('es-convert-tt10').phan.map((x) => x.so); assert.deepEqual([sum(q), q[1]], [100, 80]); say('es-convert-tt10', /^Giảm đi nhiều/); assert.ok(gan(4 / 6, 2 / 3)); say('es-renew-tt10', /^Giảm đi hai phần ba/);
  co('sn-height-tt10', 16 - 10, 16); say('sn-find-tt10', /hướng Đông/); co('mm-magnifier-tt10', 2 * 5, 2); co('mm-microscope-tt10', 40 / 10, 10 * 10, 10 * 40);
  say('ss-system-tt10', /^Dài hơn/); say('fd-friction-tt10', /^Giảm/); say('fd-drag-tt10', /^Giảm/); say('is-safety-tt10', /^Rất nguy hiểm/);
});

test('câu có lửa, gas, hoá chất: đáp án là việc an toàn; không nêu số khẩn cấp sắp đổi', () => {
  say('ff-fuels-tt9', /bật đèn có thể tạo tia lửa/); say('is-safety-tt9', /không được ghé mũi ngửi/); say('mt-materials-tt9', /nhôm dẫn điện/);
  QS.forEach((x) => assert.doesNotMatch(JSON.stringify([x.prompt, x.options, x.explain]), /\b11[2-5]\b/, x.id));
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
