/* Ôn tập kĩ năng Toán 4 (drills/toan4-on-tap.js). Tự nạp tệp của mình, không dựa vào việc nối sẵn ở js/drills.js hay js/skill-map.js.
 * Kiểm khung và phủ kĩ năng, TÍNH LẠI đáp án và phương án sai dạng số, đọc lại bảng và đo hình từ SVG rồi suy ra đáp án,
 * cân bằng vị trí và độ dài đáp án. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
['drills/toan4-on-tap.js', ...pathScripts()].forEach(env.run);
const plain = (x) => JSON.parse(JSON.stringify(x));
const SETS = plain(KL.toan4OnTapDrills);
const QS = SETS.flatMap((s) => s.questions);
const byId = Object.fromEntries(QS.map((q) => [q.id, q]));
const VI = /[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ]/i;
const right = (id) => byId[id].options.find((o) => o.correct).text.vi;
const wrong = (id) => byId[id].options.filter((o) => !o.correct).map((o) => o.text.vi);
const svg = (id) => byId[id].figure.svg;
const near = (a, b, msg, e) => assert.ok(Math.abs(a - b) < (e || 0.11), (msg || '') + ' ' + a + ' ≠ ' + b);
/** Số đầu tiên trong chuỗi, bỏ khoảng trắng nhóm nghìn. */
const val = (s) => +/\d+(?: \d{3})*/.exec(s)[0].replace(/ /g, '');
const attrs = (tag) => Object.fromEntries([...tag.matchAll(/([\w-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));
const tags = (id, re) => (svg(id).match(new RegExp('<\\w+[^>]*' + re + '[^>]*>', 'g')) || []).map(attrs);
const texts = (id) => [...svg(id).matchAll(/<text(?: class="(\w+)[^"]*")?[^>]*>([^<]*)<\/text>/g)].filter((m) => m[1] !== 'en').map((m) => m[2]);
/** Các ô của bảng ở chế độ tiếng Việt, bỏ hàng tiêu đề. */
const cells = (id, cols) => {
  const all = texts(id);
  assert.equal(all.length % cols, 0, id);
  return Array.from({ length: all.length / cols - 1 }, (_, r) => all.slice(cols * (r + 1), cols * (r + 2)));
};
const only = (list, msg) => { assert.equal(list.length, 1, msg); return list[0]; };
/** Góc giữa hai tia cùng gốc (x1, y1). */
const angle = (a, b) => { const t = (r) => Math.atan2(r.y1 - r.y2, r.x2 - r.x1) * 180 / Math.PI; const d = Math.abs(t(a) - t(b)); return d > 180 ? 360 - d : d; };

test('khung: 6 bộ, mỗi bộ 8–15 câu, phủ mọi kĩ năng m4-* của Toán 4, mỗi kĩ năng 2 câu, xem lại đúng bài', () => {
  const skills = plain(KL.skillMap.toan4).filter((s) => /^m4-/.test(s.id) && !/^m4-(af|pl|mf|bc|ur|sc|au|eo|cf|ds|se)-/.test(s.id));   // Cộng, trừ phân số: bài mới, chưa có câu luyện
  assert.deepEqual(SETS.flatMap((s) => s.levels.map((l) => l.key)).sort(), skills.map((s) => s.id).sort());
  assert.equal(SETS.length, 6);
  assert.equal(new Set(SETS.map((s) => s.id)).size, SETS.length);
  SETS.forEach((s) => {
    assert.match(s.id, /^toan4-ot-[a-z0-9-]+$/);
    assert.match(s.title.vi, /^Toán 4 · /); assert.match(s.title.en, /^Maths 4 · /);
    assert.ok(s.questions.length >= 8 && s.questions.length <= 15, s.id);
    assert.deepEqual(s.questions.map((q) => q.level), s.levels.flatMap((l) => [l.key, l.key]));
    s.levels.forEach((l) => {
      assert.equal(l.count, 2);
      const qs = s.questions.filter((q) => q.level === l.key), sk = skills.find((x) => x.id === l.key);
      assert.deepEqual(qs.map((q) => q.id), [l.key + '-de1', l.key + '-de2']);
      qs.forEach((q) => { assert.equal(q.review, sk.lesson, q.id); assert.ok(KL.lessons[q.review]); });
    });
  });
  assert.equal(new Set(QS.map((q) => q.id)).size, QS.length);
});

test('mỗi câu: 4 lựa chọn, một đáp án đúng, song ngữ, chỉ số tự nhiên và phân số, giọng văn đúng quy ước', () => {
  QS.forEach((q) => {
    assert.ok(['compute', 'real-world', 'find-error', 'explain', 'what-if'].includes(q.kind), q.id);
    assert.equal(q.options.length, 4, q.id);
    assert.equal(q.options.filter((o) => o.correct).length, 1, q.id);
    ['vi', 'en'].forEach((l) => assert.equal(new Set(q.options.map((o) => o.text[l])).size, 4, q.id));
    [q.prompt, q.explain, ...q.options.flatMap((o) => [o.text, o.feedback])].forEach((b) => {
      assert.ok(b.vi.trim() && b.en.trim(), q.id);
      assert.ok(!VI.test(b.en), q.id + ': ' + b.en);
      // lớp 4 chưa học số thập phân, phần trăm
      assert.ok(!/\d[.,]\d|%/.test(b.vi + ' ' + b.en), q.id + ': ' + b.vi);
      assert.ok(!/Con đã|(câu|như) trên/i.test(b.vi), q.id + ': ' + b.vi);
    });
    assert.match(q.prompt.vi, /\?$/, q.id); assert.match(q.prompt.en, /\?$/, q.id);
  });
  ['find-error', 'what-if', 'compute'].forEach((k) => assert.ok(QS.filter((q) => q.kind === k).length >= 3, k));
});

test('phản hồi của phương án sai không đọc ra đáp số', () => {
  QS.forEach((q) => {
    const ok = q.options.find((o) => o.correct);
    ['vi', 'en'].forEach((l) => q.options.filter((o) => !o.correct).forEach((o) => {
      const re = new RegExp('(^|[^\\d/A-Za-zÀ-ỹ])' + ok.text[l].replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '($|[^\\d/A-Za-zÀ-ỹ])', 'i');
      assert.ok(!re.test(o.feedback[l]), q.id + ' (' + l + '): ' + o.feedback[l]);
    }));
  });
});

test('đáp án đúng rải đều bốn vị trí; dài nhất / ngắn nhất duy nhất ≤ 1/3 số câu ở cả vi và en', () => {
  const pos = [0, 0, 0, 0];
  QS.forEach((q) => { pos[q.options.findIndex((o) => o.correct)]++; });
  assert.ok(Math.max(...pos) - Math.min(...pos) <= 1, pos.join(' '));
  ['vi', 'en'].forEach((l) => {
    let long = 0, short = 0;
    QS.forEach((q) => {
      const r = q.options.find((o) => o.correct).text[l].length, w = q.options.filter((o) => !o.correct).map((o) => o.text[l].length);
      if (r > Math.max(...w)) long++;
      if (r < Math.min(...w)) short++;
    });
    assert.ok(long <= QS.length / 3 && short <= QS.length / 3, l + ' ' + long + ' ' + short);
  });
});

/** Đáp án và ba phương án sai dạng số: tính lại theo đúng lỗi ghi ở chú thích. */
const seen = new Set();
const numeric = (id, answer, errors) => {
  seen.add(id);
  assert.equal(val(right(id)), answer, id);
  assert.deepEqual(wrong(id).map(val).sort((a, b) => a - b), errors.slice().sort((a, b) => a - b), id + ' wrong');
  assert.equal(new Set([answer, ...errors]).size, 4, id);
};
const roundTo = (x, p) => Math.floor((x + p / 2) / p) * p;

test('số lớn, so sánh, làm tròn: tính lại đáp án và phương án sai', () => {
  const M = 1e6, digits = texts('m4-bn-read-de2').filter((t) => /^\d$/.test(t)).map(Number), big = +digits.join('');
  assert.equal(big, 46283150);
  const p = 10 ** (digits.length - 1 - digits.indexOf(6));
  numeric('m4-bn-read-de2', 6 * p, [60 * p, 6, 6 * p / 10]);
  numeric('m4-bn-build-de1', 4 * M + 7e5 + 2e3 + 50, [4 * M + 7e5 + 2e4 + 50, 4725, 4 * M + 7e5 + 2e3 + 5]);
  const perms = (a) => (a.length < 2 ? [a] : a.flatMap((x, i) => perms([...a.slice(0, i), ...a.slice(i + 1)]).map((r) => [x, ...r])));
  const cards = texts('m4-bn-build-de2'); assert.equal(cards.length, 6);
  const nums = perms(cards).map((r) => r.join('')).filter((s) => s[0] !== '0'), ok = nums.filter((s) => s[3] === '0').map(Number);
  numeric('m4-bn-build-de2', Math.max(...ok), [Math.max(...nums.map(Number)), Math.max(...nums.filter((s) => s[4] === '0').map(Number)), 856031]);
  assert.ok(ok.includes(856031));
  const shown = +texts('m4-bn-apply-de1').filter((t) => /^\d$/.test(t)).join('');
  assert.equal(shown, 309990); numeric('m4-bn-apply-de1', shown + 10, [309900, shown + 1000, 400000]);
  const notes = cells('m4-bn-apply-de2', 2).map((r) => [val(r[0]), +r[1]]), sum = (l) => l.reduce((s, r) => s + r[0] * r[1], 0);
  numeric('m4-bn-apply-de2', sum(notes), [sum(notes.map((r) => [r[0], 1])), sum(notes.slice(0, 2)), sum([notes[0], notes[1], [100000, notes[2][1]]])]);
  numeric('m4-cr-cmp-de1', only(byId['m4-cr-cmp-de1'].options.map((o) => +o.text.vi).filter((d) => 5380200 + d * 1000 > 5387900)), [7, 6, 0]);
  const t = cells('m4-cr-cmp-de2', 2).map((r) => [r[0], val(r[1])]), names = (l) => l.map((r) => r[0]).join(', '), up = t.slice().sort((a, b) => a[1] - b[1]);
  assert.equal(right('m4-cr-cmp-de2'), names(up));
  assert.deepEqual(wrong('m4-cr-cmp-de2').sort(), [names(up.slice().reverse()), 'C, B, A, D', 'A, D, B, C'].sort());
  numeric('m4-cr-round-de1', roundTo(4738500, 1e4), [4730000, roundTo(4738500, 1e3), roundTo(4738500, 1e5)]);
  assert.equal(right('m4-cr-round-de2'), only(byId['m4-cr-round-de2'].options.filter((o) => roundTo(val(o.text.vi), 1000) === 72000)).text.vi);
  assert.equal(roundTo(48650, 1e4), 50000); assert.equal(roundTo(48650, 1e3), 49000); assert.match(right('m4-cr-apply-de1'), /^Cả hai bạn đều đúng$/);
  [250000, 290000, 312000, 349999].forEach((x) => assert.equal(roundTo(x, 1e5), 300000)); [249999, 350000].forEach((x) => assert.notEqual(roundTo(x, 1e5), 300000));
  // đọc số: từng lớp của 7 090 300
  assert.match(right('m4-bn-read-de1'), /^bảy triệu không trăm chín mươi nghìn ba trăm$/);
});

test('nhân, chia, biểu thức, dây cờ: tính lại đáp án và phương án sai', () => {
  const boxes = Object.fromEntries(tags('m4-x2-method-de1', 'data-part=').map((b) => [b['data-part'], (b.width / 8) * (b.height / 8)]));
  assert.deepEqual(boxes, { A: 600, B: 80, C: 180, D: 24 }); assert.equal(34 * 26, 600 + 80 + 180 + 24);
  assert.equal(right('m4-x2-method-de1'), 'Ô ' + only(Object.keys(boxes).filter((k) => boxes[k] === 180)));
  numeric('m4-x2-method-de2', 58 * 31, [58 + 174, 580 + 174, 58 * 30]);
  // phép cộng viết trong hình đúng là 58 + 174 thẳng cột phải
  const col = {}; [...svg('m4-x2-method-de2').matchAll(/x="(\d+)" y="(\d+)"[^>]*>(\d)</g)].forEach((m) => { (col[m[2]] = col[m[2]] || []).push([+m[1], m[3]]); });
  const rows = Object.keys(col).map(Number).sort((a, b) => a - b).map((y) => col[y]);
  assert.deepEqual(rows.map((r) => +r.map((c) => c[1]).join('')), [58, 31, 58, 174, 232]); rows.forEach((r) => assert.equal(r[r.length - 1][0], 226));
  numeric('m4-x2-apply-de1', roundTo(68, 10) * roundTo(32, 10), [7 * 30, 60 * 30, 68 * 32]);
  numeric('m4-x2-apply-de2', (26 + 4) * 18, [26 * 18, 26 * 18 + 4, 4 * 18]);
  assert.equal(38 * 6, 228); assert.ok(243 - 228 < 38); assert.equal(right('m4-d2-trial-de1'), 'Thương là ' + Math.floor(243 / 38) + ', dư ' + 243 % 38);
  const tr = cells('m4-d2-trial-de2', 3).map((r) => { const [a, b] = r[1].split(' : ').map(Number); return [r[0], +r[2] - Math.floor(a / b)]; });
  assert.deepEqual(tr.map((r) => r[1]), [0, 1, -1, 0]); assert.equal(right('m4-d2-trial-de2'), 'Bạn ' + only(tr.filter((r) => r[1] > 0))[0]);
  numeric('m4-d2-apply-de1', 27 * 14 + 9, [27 * 14, 27 * 14 - 9, 27 + 14 + 9]);
  assert.equal(3264 % 32, 0); numeric('m4-d2-apply-de2', 3264 / 32, [12, 120, 3264 - 32]);
  numeric('m4-ex-val-de1', 14 - 6 / 2, [(14 - 6) / 2, 14 - 6, 14 / 2 - 6]);
  const [a, b, c] = texts('m4-ex-val-de2').map(val); assert.deepEqual([a, b, c], [9, 5, 4]);
  numeric('m4-ex-val-de2', a * b - c, [a * (b - c), +('' + a + b) - c, a * b + c]);
  const ev = (s, v) => Function(...Object.keys(v), 'return ' + s.replace(/×/g, '*'))(...Object.values(v));
  [[7, 3], [10, 4]].forEach(([x, y]) => assert.equal(right('m4-ex-form-de1'), only(byId['m4-ex-form-de1'].options.filter((o) => ev(o.text.vi, { a: x, b: y }) !== 2 * (x + y))).text.vi));
  const sticks = (k) => 3 + 2 * (k - 1);
  assert.equal(tags('m4-ex-form-de2', 'data-stick=').length, sticks(3));
  assert.equal(right('m4-ex-form-de2'), only(byId['m4-ex-form-de2'].options.filter((o) => [1, 2, 3, 8].every((k) => ev(o.text.vi, { n: k }) === sticks(k)))).text.vi);
  assert.equal(right('m4-ex-apply-de1'), only(byId['m4-ex-apply-de1'].options.filter((o) => [2, 5, 9].every((k) => { let s = 45; for (let i = 0; i < k; i++) s += 8; return ev(o.text.vi, { n: k }) === s; }))).text.vi);
  numeric('m4-ex-apply-de2', 260 / 4, [260 / 2, 260 * 4, 260 - 4]);
  numeric('m4-fg-gaps-de1', 15 - 1, [15, 16, 13]);
  const flags = tags('m4-fg-gaps-de2', 'data-flag=').length; assert.equal(flags, 10); numeric('m4-fg-gaps-de2', flags - 1, [flags, flags + 1, flags - 2]);
  numeric('m4-fg-length-de1', 3 * 20 + 2 * 8 + 2 * 15, [3 * 20 + 3 * 8 + 2 * 15, 3 * 20 + 2 * 8 + 15, 3 * 20 + 2 * 8]);
  const left = 120 - 5 * 16 - 2 * 10; numeric('m4-fg-length-de2', left / 4, [left / 5, left, (120 - 5 * 16) / 4]);
});

test('tổng – hiệu, trung bình cộng, phân số, góc, khối lượng, thế kỉ: tính lại', () => {
  numeric('m4-sd-find-de1', (76 - 18) / 2, [(76 + 18) / 2, 76 - 18, 76 / 2]);
  numeric('m4-sd-find-de2', (46 + 28) / 2, [(46 - 28) / 2, 46 + 28, 46 / 2]);
  let top = 40, low = 22; assert.equal(top - 9, low + 9); top -= 18; low += 18; assert.equal(right('m4-sd-spot-de2'), 'Kệ dưới hơn kệ trên ' + (low - top) + ' quyển');
  const mean = (l) => l.reduce((s, x) => s + x, 0) / l.length;
  const cols = {}; tags('m4-av-find-de1', 'data-col=').forEach((t) => { cols[t['data-col']] = (cols[t['data-col']] || 0) + 1; });
  const h = Object.values(cols); assert.deepEqual(h, [9, 4, 6, 1]); assert.deepEqual(texts('m4-av-find-de1').map(Number), h);
  numeric('m4-av-find-de1', mean(h), [20, 20 / 2, Math.max(...h)]);
  const g = cells('m4-av-find-de2', 6)[0].slice(1).map(Number); numeric('m4-av-find-de2', mean(g), [mean(g.filter((x) => x)), 15, Math.max(...g)]);
  assert.equal(mean([3, 4, 5]), 4); assert.equal(4 * 3, 12);
  const cup = tags('m4-av-apply-de2', 'data-bar=').map((b) => b.height / 10); assert.deepEqual(cup, [10, 15, 8, 14]);
  const four = cup.reduce((s, x) => s + x, 0); numeric('m4-av-apply-de2', 12 * 5 - four, [12, four, 12 * 5]);
  const bars = {}; tags('m4-fr-def-de1', 'data-row=').forEach((t) => { (bars[t['data-row']] = bars[t['data-row']] || []).push(t); });
  const good = Object.keys(bars).filter((k) => { const w = bars[k].map((t) => +t.width); return Math.max(...w) - Math.min(...w) < 0.2 && w.length === 5 && bars[k].filter((t) => t['data-on'] === '1').length === 3; });
  assert.equal(right('m4-fr-def-de1'), 'Thanh ' + only(good));
  assert.equal(bars.A.length, 8); assert.equal(bars.B.length, 5); Object.values(bars).forEach((b) => near(b.reduce((s, t) => s + +t.width, 0), 300, '', 0.5));
  assert.equal(right('m4-fr-def-de2'), (12 - 3 - 4) + '/12');
  assert.equal(right('m4-fr-rel-de1'), '6 : 11'); assert.equal(right('m4-fr-rel-de2'), '6/' + (6 + 1) + ' cái bánh');
  const ticks = tags('m4-fr-apply-de1', 'data-part="tick"').map((t) => +t.x1), done = tags('m4-fr-apply-de1', 'data-part="done"')[0];
  ticks.slice(1).forEach((x, i) => near(x - ticks[i], 46, 'vạch cách đều'));
  assert.equal(right('m4-fr-apply-de1'), ticks.indexOf(+done.x2) + '/' + (ticks.length - 1)); assert.ok(wrong('m4-fr-apply-de1').includes('6/8'));
  assert.equal(right('m4-an-kinds-de2'), 64 + 47 > 90 && 64 + 47 < 180 ? 'Góc tù' : '');
  numeric('m4-an-meas-de2', 65, [115, 115 - 65, 115 + 65]);
  const KG = { 'tấn': 1000, 'tạ': 100, 'yến': 10, kg: 1 }, kg = (s) => [...s.matchAll(/(\d+(?: \d{3})*) (tấn|tạ|yến|kg)/g)].reduce((t, m) => t + val(m[1]) * KG[m[2]], 0);
  numeric('m4-ms-convert-de1', kg('5 tạ 8 yến'), [58, 508, 5080]);
  const slip = cells('m4-ms-convert-de2', 2)[0]; assert.notEqual(kg(slip[0]), kg(slip[1])); numeric('m4-ms-convert-de2', kg(slip[0]), [4006, 460, 10000]);
  const loads = cells('m4-ms-compare-de1', 2).map((r) => [r[0], kg(r[1])]), max = Math.max(...loads.map((l) => l[1]));
  assert.equal(right('m4-ms-compare-de1'), 'Lô ' + only(loads.filter((l) => l[1] === max))[0]);
  numeric('m4-ms-compare-de2', (kg('6 tạ') - kg('3 tạ 5 yến')) / kg('5 yến'), [kg('6 tạ') / 50, kg('3 tạ 5 yến') / 50, kg('3 tạ') / 50]);
  const cent = (y) => Math.ceil(y / 100), roman = { XV: 15, XVII: 17, XVIII: 18, XX: 20 };
  assert.equal(right('m4-ct-which-de1'), only(byId['m4-ct-which-de1'].options.filter((o) => cent(+o.text.vi) !== 16)).text.vi);
  assert.equal(right('m4-ct-which-de2'), 'Dòng ' + only(cells('m4-ct-which-de2', 4).filter((r) => cent(+r[2]) !== roman[r[3]]))[0]);
  numeric('m4-ct-span-de1', 3 * 100 + 20, [3 * 10 + 20, 3 * 50 + 20, 3 + 20]);
  assert.deepEqual([cent(1898), cent(1903)], [19, 20]);
  const yrs = (s) => +/(\d+) năm/.exec(s)[1]; assert.equal(yrs(right('m4-ct-span-de2')), 1903 - 1898);
});

test('đo góc trong hình', () => {
  const rays = tags('m4-an-kinds-de1', 'data-ray='), by = {}; rays.forEach((r) => { (by[r['data-ray']] = by[r['data-ray']] || []).push(r); });
  const size = Object.fromEntries(Object.keys(by).map((k) => [k, angle(by[k][0], by[k][1])]));
  Object.entries({ A: 40, B: 115, C: 90, D: 75 }).forEach(([k, d]) => near(size[k], d, k, 0.3));
  assert.equal(right('m4-an-kinds-de1'), 'Góc ' + only(Object.keys(size).filter((k) => size[k] > 91 && size[k] < 179)));
  const len = (r) => Math.hypot(r.x2 - r.x1, r.y2 - r.y1); assert.ok(['A', 'C', 'D'].every((k) => len(by[k][0]) > len(by.B[0])) && ['B', 'C', 'D'].every((k) => len(by[k][0]) < len(by.A[0])));
  const j = tags('m4-an-kinds-de2', 'data-ray='); near(angle(j[0], j[1]), 64, '', 0.3); near(angle(j[1], j[2]), 47, '', 0.3);
  const [A, B] = tags('m4-an-meas-de1', 'data-ray='), d = angle(A, B); near(d, 140, '', 0.3); assert.ok(A.x2 > A.x1);
  numeric('m4-an-meas-de1', Math.round(d), [180 - 140, 160, 120]);
  const part = (k) => tags('m4-an-apply-de1', 'data-part="' + k + '"')[0], s = part('slide'), l = part('ladder'), gr = part('ground');
  const foot = { x1: s.x2, y1: s.y2, x2: s.x1, y2: s.y1 }, dir = (x) => ({ x1: s.x2, y1: s.y2, x2: x, y2: s.y2 });
  const four = [angle(foot, dir(gr.x1)), angle(l, { x1: l.x1, y1: l.y1, x2: gr.x2, y2: l.y1 }), angle(foot, dir(gr.x2)), angle(s, { x1: l.x2, y1: l.y2, x2: l.x1, y2: l.y1 })];
  [35, 90, 145, 55].forEach((x, i) => near(four[i], x, 'góc ' + (i + 1), 0.3)); assert.equal(right('m4-an-apply-de1'), 'Góc ' + (four.findIndex((x) => x > 91) + 1));
});

test('đo hình: sơ đồ đoạn thẳng, dây cờ, vòng cờ đúng tỉ lệ', () => {
  const bar = Object.fromEntries(tags('m4-sd-find-de1', 'data-bar=').map((b) => [b['data-bar'], b.width / 4.6])); near(bar.long, 47); near(bar.short, 29); near(bar.gap, 18); near(bar.long + bar.short, 76);
  const flag = tags('m4-fg-length-de1', 'data-seg="flag"').map((t) => t['data-w'] / 3.4), seg = (k) => tags('m4-fg-length-de1', 'data-seg="' + k + '"').map((t) => (t.x2 - t.x1) / 3.4);
  assert.equal(flag.length, 3); flag.forEach((w) => near(w, 20)); assert.equal(seg('gap').length, 2); seg('gap').forEach((w) => near(w, 8)); assert.equal(seg('end').length, 2); seg('end').forEach((w) => near(w, 15));
  // chỗ cắt nằm đúng giữa hai lá cờ: không lá nào chứa hướng 0°
  const cut = tags('m4-fg-gaps-de2', 'data-part="cut"')[0], pts = tags('m4-fg-gaps-de2', 'data-flag=').map((t) => t.points.split(' ').map((p) => p.split(',').map(Number)));
  const right2 = pts.filter((p) => p[2][0] > 238); assert.equal(right2.length, 2); assert.ok(right2.every((p) => p.every((v) => Math.abs(v[1] - cut.y1) > 5)));
});

test('mọi câu dạng số đều được tính lại', () => {
  QS.filter((q) => q.options.every((o) => /^[\d ]+( (cm|m|kg|đồng|cây|thùng|tuổi|khối|bàn|cốc|bao|năm|khoảng hở))?$|^\d+°$/.test(o.text.vi))).forEach((q) => assert.ok(seen.has(q.id) || ['m4-cr-round-de2', 'm4-ct-which-de1'].includes(q.id), q.id));
});

test('hình: ít nhất 1/3 số câu, khung 400, chữ ≥ 20, an toàn, nhãn và mô tả song ngữ', () => {
  const figs = QS.filter((q) => q.figure);
  assert.ok(figs.length >= QS.length / 3);
  figs.forEach((q) => {
    const s = q.figure.svg, h = +/^<svg viewBox="0 0 400 (\d+)"/.exec(s)[1];
    assert.ok(!/<script|\son\w+=|javascript:|<foreignObject|<image|href=/i.test(s), q.id);
    assert.ok(!/NaN|undefined/.test(s), q.id);
    (s.match(/font-size="(\d+)"/g) || []).forEach((m) => assert.ok(+m.match(/\d+/)[0] >= 20, q.id + ' ' + m));
    [...s.matchAll(/<text[^>]* x="([\d.]+)" y="([\d.]+)"/g)].forEach((m) => assert.ok(+m[1] > 0 && +m[1] < 400 && +m[2] > 15 && +m[2] < h, q.id));
    assert.ok(q.figure.alt.vi && q.figure.alt.en && !VI.test(q.figure.alt.en), q.id);
    [...s.matchAll(/<g class="bi-svg"><text class="vi"[^>]*>([^<]*)<\/text><text class="en(?: en-swap)?"[^>]*>([^<]*)<\/text><\/g>/g)].forEach((p) => assert.ok(!VI.test(p[2]), p[2]));
    [...s.replace(/<g class="bi-svg">.*?<\/g>/g, '').matchAll(/<text[^>]*>([^<]*)</g)].forEach((m) => assert.ok(!VI.test(m[1]), q.id + ': ' + m[1]));
  });
});

test('chữ trong ô bảng và ô sơ đồ nằm giữa ô, thẳng hàng, ở cả ba chế độ song ngữ, chỉ vi, chỉ en', () => {
  const shown = { both: (c) => !/en-swap/.test(c), vi: (c) => !/\ben\b/.test(c), en: (c) => !/\bvi\b/.test(c) };
  let n = 0;
  QS.filter((q) => q.figure).forEach((q) => {
    const boxes = tags(q.id, 'data-mid='), list = (svg(q.id).match(/<text[^>]*>/g) || []).map(attrs);
    boxes.forEach((b) => Object.keys(shown).forEach((mode) => {
      n++;
      const inside = list.filter((t) => shown[mode](t.class || '') && +t.x > +b.x && +t.x < +b.x + +b.width && +t.y > +b.y && +t.y < +b.y + +b.height);
      assert.ok(inside.length, q.id + ' ' + mode + ': ô trống');
      inside.forEach((t) => { near(+t.y, +b.y + b.height / 2 + 7, q.id + ' ' + mode, 0.6); assert.equal(+t['font-size'], 20); });
      if (b['data-mid'] === 'cell') { assert.equal(inside.length, 1, q.id); near(+inside[0].x, +b.x + b.width / 2, q.id, 0.6); }
      assert.equal(new Set(inside.map((t) => t.x)).size, inside.length, q.id + ' ' + mode + ': hai dòng chồng trong một ô');
    }));
  });
  assert.ok(n > 60);
});
