/* Bộ luyện Toán 4 và Khoa học 4 tìm chỗ nhầm và đổi một dữ kiện (drills/toan4-tim-loi-1.js, khoahoc4-tim-loi-1.js): 51 kĩ năng × 2 câu.
 * Kiểm khung, cân bằng đáp án; TÍNH LẠI từ số trong hình và bảng; đối chiếu ô sai với kiến thức; đếm hình đã vẽ. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
[...pathScripts(), 'drills/toan4-tim-loi-1.js', 'drills/khoahoc4-tim-loi-1.js'].forEach(env.run);
const plain = (x) => JSON.parse(JSON.stringify(x));
const SETS = plain([...KL.toan4TimLoi1Drills, ...KL.khoahoc4TimLoi1Drills]);
const QS = SETS.flatMap((s) => s.questions);
const byId = Object.fromEntries(QS.map((q) => [q.id, q]));
const right = (q) => q.options.find((o) => o.correct);
test('khung: 10 bộ, 51 kĩ năng, mỗi kĩ năng 2 câu, xem lại đúng bài, đủ hai thứ tiếng', () => {
  const skills = plain(KL.today.SKILLS);
  assert.equal(SETS.length, 10); assert.equal(QS.length, 102); assert.equal(new Set(QS.map((q) => q.id)).size, 102);
  assert.equal(new Set(SETS.flatMap((s) => s.levels.map((l) => l.key))).size, 51);
  SETS.forEach((s) => {
    assert.match(s.id, /^(toan4|khoahoc4)-tl-[a-z-]+$/); assert.match(s.title.vi, /^(Toán|Khoa học) 4 · Tìm chỗ nhầm, thử đổi: /); assert.match(s.title.en, /^(Maths|Science) 4 · Spot the slip, try a change: /);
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
  at.forEach((n) => assert.ok(n >= 21 && n <= 30, at.join()));
  ['vi', 'en'].forEach((g) => {
    const len = (q) => [right(q).text[g].length, q.options.filter((o) => !o.correct).map((o) => o.text[g].length)];
    assert.ok(QS.filter((q) => { const [a, b] = len(q); return a > Math.max(...b); }).length <= QS.length / 3, g + ' dài nhất');
    assert.ok(QS.filter((q) => { const [a, b] = len(q); return a < Math.min(...b); }).length <= QS.length / 3, g + ' ngắn nhất');
  });
});

const cau = (id) => byId['m4-' + id] || byId['s4-' + id];
const D = (id) => cau(id).data;
const cell = (c) => (c && c.vi) || c;
const cot = (id, k) => D(id).hang.map((r) => cell(r[k]));
const say = (id, re) => assert.match(right(cau(id)).text.vi, re, id);
const nums = (s) => (String(s).match(/\d+(?: \d{3})*(?:,\d+)?/g) || []).map((x) => +x.replace(/ /g, '').replace(',', '.'));
const gan = (a, b) => Math.abs(a - b) < 1e-9;
const sum = (a) => a.reduce((x, y) => x + y, 0);
const DUNG_HET = ['fr-rel', 'an-kinds', 'fg-gaps', 'x2-method', 'av-find', 'ms-convert', 'cr-cmp', 'wt-apply', 'ar-burn', 'wc-clean', 'wn-role', 'nd-act', 'sn-safe'];

test('lời hỏi không báo trước bài làm đúng hay sai; khoảng 1/4 số bài làm là đúng; vị trí chỗ sai không cố định', () => {
  const T9 = QS.filter((q) => /-tt9$/.test(q.id)), at = {}; assert.equal(T9.length, 51);
  T9.forEach((q) => {
    assert.equal(q.kind, 'find-error'); assert.doesNotMatch(q.prompt.vi, /nhầm/, q.id); assert.doesNotMatch(q.prompt.en, /mistake/, q.id);
    const w = { bang: ['dòng', 'in row'], day: ['bước', 'at step'] }[(q.data || {}).loai], o = q.options.map((x) => x.text);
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
  Object.values(at).forEach((n) => assert.ok(n <= 16, JSON.stringify(at)));
  QS.filter((q) => /-tt10$/.test(q.id)).forEach((q) => assert.equal(q.kind, 'what-if'));
});

test('gợi ý không chỉ thẳng vào chỗ sai', () => {
  QS.filter((q) => /-tt9$/.test(q.id)).forEach((q) => q.options.filter((o) => /^Đúng, không có/.test(o.text.vi) && !o.correct).forEach((o) => { assert.doesNotMatch(o.feedback.vi, /(bước|dòng|ý) (\d|cuối|đầu)/, q.id); assert.doesNotMatch(o.feedback.en, /(step|row|point) \d|last (step|row|point)/, q.id); }));
});

const sai = (id, k, w) => { const n = k.map((x, i) => (x ? 0 : i + 1)).filter(Boolean); if (!n.length) say(id, /^Đúng, không có/); else { assert.equal(n.length, 1, id + ' ' + n); say(id, new RegExp('^Sai ' + w + ' ' + n[0] + ',')); } };
const v = (id, k) => cot(id, k).map((x) => nums(x)[0]);

test('Toán 4, bảng: tính lại từng dòng, dòng lệch là dòng đáp án nêu', () => {
  const R = (id, k) => sai(id, k, 'dòng');
  R('bn-read-tt9', cot('bn-read-tt9', 0).map((s, i) => { const c = s.replace(/ /g, ''); assert.equal(c.split('6').length, 2); return 6 * 10 ** (c.length - 1 - c.indexOf('6')) === v('bn-read-tt9', 1)[i]; }));
  const ss = v('cr-cmp-tt9', 1); R('cr-cmp-tt9', ss.map((x, i) => i === 0 || x > ss[i - 1]));
  R('cr-apply-tt9', v('cr-apply-tt9', 1).map((x, i) => Math.round(x / 1000) * 1000 === v('cr-apply-tt9', 2)[i]));
  const loai = (g) => (g < 90 ? 'Góc nhọn' : g === 90 ? 'Góc vuông' : g < 180 ? 'Góc tù' : 'Góc bẹt');
  R('an-kinds-tt9', v('an-kinds-tt9', 0).map((g, i) => loai(g) === cot('an-kinds-tt9', 1)[i]));
  R('an-meas-tt9', cot('an-meas-tt9', 1).map((c, i) => { const [a, b] = nums(c); return b - a === v('an-meas-tt9', 2)[i]; }));
  R('an-apply-tt9', v('an-apply-tt9', 0).map((h, i) => loai(Math.min(h * 30, 360 - h * 30)) === cot('an-apply-tt9', 1)[i]));
  const LM = { XV: 15, XVIII: 18, XX: 20, XXI: 21 }; R('ct-which-tt9', v('ct-which-tt9', 0).map((n, i) => Math.ceil(n / 100) === LM[cot('ct-which-tt9', 1)[i]]));
  const kg = (s) => { const g = { tấn: 1000, tạ: 100, yến: 10 }; return [...s.matchAll(/(\d+) (tấn|tạ|yến)/g)].reduce((a, m) => a + m[1] * g[m[2]], 0); };
  R('ms-convert-tt9', cot('ms-convert-tt9', 0).map((s, i) => kg(s) === v('ms-convert-tt9', 1)[i]));
  const m = cot('ms-compare-tt9', 1).map(kg); assert.equal(m[0] + m[1], 4100); assert.equal(m[2], 4000); say('ms-compare-tt9', /^Sai, vì 4 tấn 1 tạ nặng hơn giới hạn 4 tấn$/);
  const e = cot('ex-apply-tt9', 1); assert.deepEqual(e, ['12 × 3 = 36', '6 + 4 = 10', '36 + 10 = 46']); R('ex-apply-tt9', [12 * 3 === 36, 6 * 4 === 10, 36 + 10 === 46]);
  assert.match(cot('x2-apply-tt9', 1).join(), /28 → 30,30×35 = 1 050,Thiếu tiền/); R('x2-apply-tt9', [Math.round(28 / 10) * 10 === 30, 30 * 35 === 1050, 28 * 35 > 1000]);
});

test('Toán 4, sơ đồ và lời ghi: đúng một bước sai đầu tiên, trùng bước đáp án nêu', () => {
  const S = (id, res, k) => { const o = D(id).o.map(cell); assert.equal(o.length, res.length, id); res.forEach((re, i) => assert.ok(o[i].includes(re), id + ' ' + o[i])); sai(id, k, 'bước'); };
  S('fr-rel-tt9', ['5 : 8', '5 là tử số', '8 là mẫu số', '5/8'], [true, true, true, true]);
  S('av-find-tt9', ['64', '4 ngày', '64 : 4 = 16'], [18 + 0 + 22 + 24 === 64, true, 64 / 4 === 16]);
  S('bn-build-tt9', ['7', '50', '900', '7 50 900'], [true, '50' === '050', true, false].map((x, i) => (i === 3 ? true : x)));
  S('cr-round-tt9', ['chữ số 4', 'Sau 4 là 6, làm tròn lên', 'Tăng 4 thành 5, giữ số 3', '500 000'], [true, 6 >= 5, true, Math.round(3462800 / 1e5) * 1e5 === 500000]);
  S('ct-span-tt9', ['100', '50', '1966 + 50 = 2006'], [true, 100 / 2 === 50, 1966 + 50 === 2006]);
  S('ex-val-tt9', ['12 + 5 × 3', '12 + 5 = 17', '17 × 3 = 51'], [true, 12 + 5 * 3 === 17 * 3, 17 * 3 === 51]);
  S('ex-form-tt9', ['a + b × 2', '16 + 9 × 2', '16 + 18 = 34'], [16 + 9 * 2 === (16 + 9) * 2, true, 16 + 18 === 34]);
  S('fg-gaps-tt9', ['60 : 5 = 12', 'khép kín', 'Số cọc bằng số khoảng hở', '12'], [60 / 5 === 12, true, true, true]);
  S('fg-length-tt9', ['8 × 12 = 96', '7 × 6 = 42', '10', '96 + 42 + 10 = 148'], [8 * 12 === 96, (8 - 1) * 6 === 42, 10 === 2 * 10, 96 + 42 + 10 === 148]);
  S('sd-find-tt9', ['84 − 16 = 68', '68', '68 + 16 = 84'], [84 - 16 === 68, 68 / 2 === 68, 68 + 16 === 84]);
  S('sd-spot-tt9', ['36', '36 + 10 = 46', '46 : 2 = 23'], [36 * 2 === 36, 36 + 10 === 46, 46 / 2 === 23]);
  S('x2-method-tt9', ['26 = 20 + 6', '34 × 6 = 204', '34 × 20 = 680', '204 + 680 = 884'], [true, 34 * 6 === 204, 34 * 20 === 680, 204 + 680 === 34 * 26]);
  S('d2-trial-tt9', ['38 thành 40', '40 × 6 = 240', '38 × 6 = 228', 'Dư 28, giảm thương còn 5'], [true, 40 * 6 === 240, 38 * 6 === 228, Math.floor(256 / 38) === 5]);
  S('d2-apply-tt9', ['310 : 36', '36 × 8 = 288', '310 − 288 = 22', '8 xe'], [true, 36 * 8 === 288, 310 - 288 === 22, Math.ceil(310 / 36) === 8]);
  const o = (id) => { const s = D(id).dong.join(''); return [s.split('#').length - 1, s.length]; };
  assert.deepEqual(o('fr-def-tt9'), [7, 12]); sai('fr-def-tt9', [true, (12 - 7) / 12 === 5 / 7], 'ý');
  const [an, ca] = o('fr-apply-tt9'); sai('fr-apply-tt9', [ca === 8, ca - an === 5, an > ca - an], 'ý');
  const d = D('av-apply-tt9').cot.map((x) => x.so); assert.deepEqual(d, [16, 20, 16]); sai('av-apply-tt9', [20 * 4 === 60, sum(d) === 52, 60 - 52 === 8], 'bước');
  const b = Object.fromEntries(D('bn-apply-tt9').cot.map((x) => [cell(x.nhan), x.so])); assert.equal(b.T7 + b.CN, 14); say('bn-apply-tt9', /^Sai, vì 14 trăm nghìn là 1 400 000 đồng$/);
});

test('Toán 4, đổi một dữ kiện: tính lại từ số trong hình và đề', () => {
  const den = (id, ...a) => assert.deepEqual(nums(right(cau(id)).text.vi), a, id);
  den('fr-def-tt10', 4 + 2, 10); den('fr-rel-tt10', 4, 7 + 2); den('bn-read-tt10', 10, 3000000);
  assert.equal([...'1047085'].sort().reverse().join(''), '8754100'); den('bn-build-tt10', 7);
  const [ta, tb] = D('bn-apply-tt10').duong.map((x) => sum(x.chang.map((c) => nums(cell(c))[0]))); assert.equal(ta, tb + 100000); say('bn-apply-tt10', /^Bằng nhau/);
  const c = D('cr-cmp-tt10').hang.map((x) => x.soHinh * 100000); assert.deepEqual(c, [300000, 500000, 400000]); den('cr-cmp-tt10', c[0] + 250000);
  den('cr-round-tt10', 490000 - 480000, Math.round(484200 / 1e4) * 1e4); assert.ok(75 + 30 > 90 && 75 + 30 < 180); say('an-kinds-tt10', /góc tù/); den('an-meas-tt10', 60); den('an-apply-tt10', 180);
  den('ct-span-tt10', 8, 1925 - 8 + 100); say('ct-which-tt10', /XIX$/); assert.equal(Math.ceil(1801 / 100), 19);
  den('ex-val-tt10', (6 - 4) * 3, 40 - 6 * 3); den('ex-form-tt10', 2 * 5); den('ex-apply-tt10', 4 - 2); den('fg-gaps-tt10', 1, 8); den('fg-length-tt10', 6 * (15 - 12));
  den('sd-find-tt10', 2, (50 + 10) / 2); den('sd-spot-tt10', 2 * 9 - 2 * 7, 2 * 9); den('x2-method-tt10', 27 * 24 - 27 * 14); den('x2-apply-tt10', 2 * 24, 20 * 24); den('d2-trial-tt10', 576 / 48); den('d2-apply-tt10', 360 / 12);
  const s = D('av-find-tt10').hang.map((x) => x.soHinh * 2); assert.equal(sum(s) / 3, 6); den('av-find-tt10', (sum(s) + 6) / 4); den('av-apply-tt10', 6 / 3, 36 / 3); den('ms-convert-tt10', 2400 - 600);
  const x = D('ms-compare-tt10').cot.map((q) => q.so); assert.equal(x[0] + 2, x[2] - 2); den('ms-compare-tt10', x[0] + 2);
});

test('Khoa học 4, bảng: đối chiếu từng dòng với kiến thức, dòng lệch là dòng đáp án nêu', () => {
  Object.entries({
    'wt-props': ['Tan hết', 'Không tan', 'Không tan'], 'ar-props': ['Không màu', 'Không cố định', 'Nén được'], 'ar-burn': ['Chiếm nhiều', 'Duy trì cháy', 'Chiếm rất ít'], 'wc-apply': ['Cặn chìm xuống', 'Giữ cặn bẩn', 'Diệt vi khuẩn'],
    'wn-role': ['Có ích', 'Có ích', 'Gây hại'], 'dr-risk': ['Nguy hiểm', 'Nguy hiểm', 'An toàn'], 'nd-sign': ['Thiếu vit D', 'Thiếu vit A', 'Ăn thừa chất'], 'sn-light': ['Được chiếu', 'Tự phát sáng', 'Được chiếu'],
  }).forEach(([id, dung]) => { const c = cot(id + '-tt9', 1); assert.equal(c.length, 3, id); sai(id + '-tt9', c.map((x, i) => x === dung[i]), 'dòng'); });
  const ngay = (s) => { const [d, m, y] = s.split('/').map(Number); return Date.UTC(2000 + y, m - 1, d); };
  sai('fl-label-tt9', cot('fl-label-tt9', 1).map((h, i) => (ngay(h) >= ngay('15/04/26') ? 'Còn hạn' : 'Hết hạn') === cot('fl-label-tt9', 2)[i]), 'dòng');
  sai('fl-choose-tt9', cot('fl-choose-tt9', 1).map((d, i) => (d === 'Mắt đục' ? 'Không mua' : 'Nên mua') === cot('fl-choose-tt9', 2)[i]), 'dòng');
});

test('Khoa học 4, sơ đồ và lời ghi: ô sai nằm đúng bước đáp án nêu', () => {
  Object.entries({ 'wt-state': [2, /gương đông đặc/], 'ar-apply': [3, /quạt thổi mạnh/], 'wc-cycle': [2, /Gặp nóng/], 'wn-apply': [2, /sát cửa kính/], 'dr-act': [2, /Nhảy xuống ao/], 'hc-act': [3, /Bỏ đi/], 'wt-apply': [0], 'wc-clean': [0], 'nd-act': [0], 'sn-safe': [0] })
    .forEach(([id, [k, re]]) => { const o = D(id + '-tt9').o.map(cell); assert.equal(o.length, 3, id); if (k) assert.match(o[k - 1], re, id); sai(id + '-tt9', [1, 2, 3].map((x) => x !== k), 'bước'); });
  assert.match(cau('wn-cause-tt9').prompt.vi, /\(2\) Khí nóng chìm xuống/); sai('wn-cause-tt9', [true, false, true], 'ý');
  assert.match(cau('hc-heat-tt9').prompt.vi, /\(3\) Nhiệt từ người truyền ra/); sai('hc-heat-tt9', [true, true, false], 'ý');
});

test('Khoa học 4, đổi một điều kiện: tính lại từ hình', () => {
  const den = (id, ...a) => assert.deepEqual(nums(right(cau(id)).text.vi), a, id), so = (id) => D(id).cot.map((x) => x.so), nk = (id) => D(id).cot.map((x) => x.do);
  const b = so('ar-burn-tt10'); den('ar-burn-tt10', (b[1] - b[0]) / 5);
  const w = D('wc-clean-tt10').hang.map((x) => x.soHinh * 4); den('wc-clean-tt10', w[0] + w[1]);
  const f = D('fl-label-tt10').hang.map((x) => x.soHinh * 2); den('fl-label-tt10', f[0] + f[2]);
  const p = so('sn-safe-tt10'); den('sn-safe-tt10', p[2] - p[0]);
  assert.deepEqual(nk('wt-state-tt10'), [4, 30]); say('wt-state-tt10', /khô/);
  const g = nk('wn-cause-tt10'); assert.ok(g[0] < g[1] && 22 < g[0]); say('wn-cause-tt10', /từ bãi cỏ ra mặt hồ/);
  const x = nk('hc-heat-tt10'); assert.ok(x[1] > 44 && 44 > 37); say('hc-heat-tt10', /^Không đổi, nhiệt vẫn truyền vào cơ thể/);
});

test('an toàn: không ghi số điện thoại khẩn cấp; đáp án luôn là việc an toàn', () => {
  QS.filter((q) => q.id.startsWith('s4-')).forEach((q) => assert.doesNotMatch(JSON.stringify([q.prompt, q.options, q.explain]), /\b11[1-5]\b/, q.id));
  Object.entries({ 'dr-risk-tt10': /Lên bờ ngay/, 'dr-act-tt9': /cả hai có thể chìm/, 'wn-apply-tt10': /ở trong nhà an toàn/, 'hc-act-tt9': /ở lại cùng người lớn/, 'hc-act-tt10': /xin xuống xe/, 'fl-choose-tt10': /^Không mua/ }).forEach(([id, re]) => say(id, re));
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
  assert.equal(QS.filter((q) => q.figure).length, 60);
});
