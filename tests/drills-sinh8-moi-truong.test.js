/* Ôn tập kĩ năng Sinh học 8, phần sức khoẻ cộng đồng và môi trường (drills/sinh8-moi-truong.js).
 * Tự nạp tệp của mình, không dựa vào việc nối sẵn. Kiểm khung và phủ kĩ năng của 10 bài gốc, TÍNH LẠI đáp án và phương án sai dạng số,
 * đo hình từ SVG rồi suy ra đáp án, cân bằng vị trí và độ dài đáp án, mốc y tế khớp bài gốc. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
['drills/sinh8-moi-truong.js', ...pathScripts()].forEach(env.run);
const plain = (x) => JSON.parse(JSON.stringify(x));
const SETS = plain(KL.sinh8MoiTruongDrills);
const QS = SETS.flatMap((s) => s.questions);
const byId = Object.fromEntries(QS.map((q) => [q.id, q]));
const VI = /[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ]/i;
const LESSONS = ['herd-immunity', 'blood-donation', 'air-quality', 'uv-index', 'populations-communities', 'ecosystem', 'ecological-factors', 'biosphere', 'environment', 'fish-count'].map((x) => 'b8-' + x);
const right = (id) => byId[id].options.find((o) => o.correct).text.vi;
const wrongs = (id) => byId[id].options.filter((o) => !o.correct).map((o) => o.text.vi);
const svg = (id) => byId[id].figure.svg;
const near = (a, b, msg, e) => assert.ok(Math.abs(a - b) <= (e || 0.11), (msg || '') + ' ' + a + ' ≠ ' + b);
const val = (s) => +/\d+(?:,\d+)?/.exec(s)[0].replace(',', '.');
const attrs = (tag) => Object.fromEntries([...tag.matchAll(/([\w-]+)="([^"]*)"/g)].map((m) => [m[1], isNaN(m[2]) || m[2] === '' ? m[2] : +m[2]]));
const tags = (id, name) => (svg(id).match(new RegExp('<\\w+[^>]*\\b' + name + '[^>]*>', 'g')) || []).map(attrs);
const part = (id, p) => tags(id, 'data-part="' + p + '"')[0];
const points = (id, p) => part(id, p).points.split(' ').map((x) => x.split(',').map(Number));
/** Chữ hiện ở chế độ tiếng Việt, theo thứ tự vẽ. */
const words = (id) => [...svg(id).matchAll(/<text(?: class="(\w+)[^"]*")?[^>]*>([^<]*)<\/text>/g)].filter((m) => m[1] !== 'en').map((m) => m[2]);
/** Các ô của bảng, bỏ hàng tiêu đề. */
const cells = (id, cols) => { const w = words(id).slice(cols), out = []; while (w.length) out.push(w.splice(0, cols)); return out; };
/** Số trong đề, theo thứ tự (1 000 viết liền thành 1000). */
const nums = (id) => (byId[id].prompt.vi.match(/\d+(?:,\d+)?/g) || []).map((x) => +x.replace(',', '.'));

function numeric(id, answer, errors) {
  near(val(right(id)), answer, id, 0.5);
  const got = wrongs(id).map((s) => (/\d/.test(s) ? val(s) : 0)).sort((a, b) => a - b), want = errors.slice().sort((a, b) => a - b);
  assert.equal(got.length, want.length, id);
  got.forEach((g, i) => near(g, want[i], id + ' phương án sai', 0.5));
  assert.equal(new Set([answer, ...errors].map((x) => x.toFixed(1))).size, 4, id);
}

test('khung: 5 bộ, mỗi bộ 8–15 câu, phủ mọi kĩ năng của 10 bài, mỗi kĩ năng 2 câu, xem lại đúng bài', () => {
  const skills = plain(KL.skillMap.sinhhoc8).filter((s) => LESSONS.includes(s.lesson));
  assert.deepEqual([...new Set(skills.map((s) => s.lesson))].sort(), LESSONS.slice().sort());
  assert.deepEqual(SETS.flatMap((s) => s.levels.map((l) => l.key)).sort(), skills.map((s) => s.id).sort());
  assert.equal(new Set(SETS.map((s) => s.id)).size, 5);
  SETS.forEach((s) => {
    assert.match(s.id, /^sinh8-mt-[a-z0-9-]+$/); assert.match(s.title.vi, /^Sinh học 8 · /);
    assert.ok(s.questions.length >= 8 && s.questions.length <= 15, s.id);
    assert.deepEqual(s.questions.map((q) => q.id), s.levels.flatMap((l) => [l.key + '-de1', l.key + '-de2']));
    s.questions.forEach((q) => { assert.equal(q.id.replace(/-de\d$/, ''), q.level); assert.equal(q.review, skills.find((x) => x.id === q.level).lesson, q.id); assert.ok(KL.lessons[q.review]); });
  });
  assert.equal(new Set(QS.map((q) => q.id)).size, QS.length);
  assert.equal(new Set(QS.map((q) => q.prompt.vi)).size, QS.length);
});

test('mỗi câu: 4 lựa chọn, một đáp án đúng, song ngữ, dấu thập phân đúng, giọng văn đúng quy ước', () => {
  QS.forEach((q) => {
    assert.ok(['compute', 'real-world', 'find-error', 'explain', 'what-if'].includes(q.kind), q.id);
    assert.equal(q.options.length, 4, q.id); assert.equal(q.options.filter((o) => o.correct).length, 1, q.id);
    ['vi', 'en'].forEach((l) => assert.equal(new Set(q.options.map((o) => o.text[l])).size, 4, q.id));
    [q.prompt, q.explain, ...q.options.flatMap((o) => [o.text, o.feedback])].forEach((b) => {
      assert.ok(b.vi.trim() && b.en.trim(), q.id); assert.ok(!VI.test(b.en), q.id + ': ' + b.en);
      assert.ok(!/(^|[^M])\d\.\d/.test(b.vi.replace(/PM2\.5/g, '')), q.id + ' vi: ' + b.vi); assert.ok(!/\d,\d/.test(b.en), q.id + ' en: ' + b.en);
      assert.ok(!/Con đã|Sai rồi/.test(b.vi), q.id);
    });
    assert.match(q.prompt.vi, /\?/, q.id); assert.match(q.prompt.en, /\?/, q.id);
  });
});

test('phản hồi của phương án sai không đọc ra đáp số', () => {
  QS.forEach((q) => ['vi', 'en'].forEach((l) => {
    const a = q.options.find((o) => o.correct).text[l].replace(/^(Khoảng|About) /, '').replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const re = new RegExp('(^|[^\\d,.A-Za-zÀ-ỹ])' + a + '($|[^\\d,A-Za-zÀ-ỹ])');
    q.options.filter((o) => !o.correct).forEach((o) => assert.ok(!re.test(o.feedback[l]), q.id + ' (' + l + '): ' + o.feedback[l]));
  }));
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

test('đáp số và phương án sai dạng số: tính lại từ số trong đề', () => {
  const R = nums('b8-hi-threshold-de1')[0];
  numeric('b8-hi-threshold-de1', (R - 1) / R * 100, [100 / R, R / (R + 1) * 100, R / (R - 1) * 100]);
  const [p, n] = nums('b8-hi-protect-de1');
  numeric('b8-hi-protect-de1', n * (100 - p) / 100, [n * p / 100, 100 - p, 0]);
  const [perKg, cap, kg] = nums('b8-bd-rules-de1');
  numeric('b8-bd-rules-de1', Math.min(perKg * kg, cap), [perKg * kg, 250, 10 * kg]);
  const [t1, a1, t2, a2] = nums('b8-aq-lung-de2');
  assert.ok(t2 * a2 > t1 * a1); assert.match(right('b8-aq-lung-de2'), /^Bình/);
  ['400 L', '240 L'].forEach((x) => assert.ok(byId['b8-aq-lung-de2'].options.find((o) => o.correct).feedback.vi.includes(x)));
  assert.deepEqual([t2 * a2, t1 * a1, t1 / t2], [400, 240, 3]);
  const [M, k, m] = nums('b8-fc-estimate-de1');
  numeric('b8-fc-estimate-de1', M * k / m, [M + k, M + k - m, M * m / k]);
  const M2 = nums('b8-fc-estimate-de2')[0], fish = tags('b8-fc-estimate-de2', 'data-fish='), mk = fish.filter((f) => f['data-fish'] === 'marked').length;
  assert.deepEqual([fish.length, mk], [24, 6]);
  numeric('b8-fc-estimate-de2', M2 * fish.length / mk, [M2 * fish.length / (fish.length - mk), M2 + fish.length, M2 * mk]);
  const [max, M3, n3, m3] = nums('b8-fc-decide-de2'), N3 = M3 * n3 / m3;
  numeric('b8-fc-decide-de2', max - N3, [N3, max - M3 - n3, max - M3]);
  const f = byId['b8-ef-factors-de1'].prompt.vi.split(': ')[1].split('. ')[0].split(', '), biotic = ['sâu đục thân', 'cỏ dại', 'người làm cỏ'];
  assert.ok(biotic.every((b) => f.includes(b)));
  numeric('b8-ef-factors-de1', f.length - 3, [3, f.length - 2, f.length]);
});

test('hình: ít nhất 1/3 số câu, khung 400, chữ ≥ 20, an toàn, nhãn và mô tả song ngữ', () => {
  const figs = QS.filter((q) => q.figure);
  assert.ok(figs.length >= QS.length / 3);
  figs.forEach((q) => {
    const s = q.figure.svg, h = +/^<svg viewBox="0 0 400 ([\d.]+)"/.exec(s)[1];
    assert.ok(!/<script|\son\w+=|javascript:|<foreignObject|<image|href=|NaN|undefined/i.test(s), q.id);
    (s.match(/font-size="(\d+)"/g) || []).forEach((m) => assert.ok(+m.match(/\d+/)[0] >= 20, q.id));
    [...s.matchAll(/<text[^>]* x="([\d.]+)" y="([\d.]+)"/g)].forEach((m) => assert.ok(+m[1] > 0 && +m[1] < 400 && +m[2] > 15 && +m[2] < h - 5, q.id + ' ' + m[0]));
    assert.ok(q.figure.alt.vi && q.figure.alt.en && !VI.test(q.figure.alt.en), q.id);
    [...s.matchAll(/<text class="en[^>]*>([^<]*)</g)].forEach((m) => assert.ok(!VI.test(m[1]), m[1]));
    [...s.replace(/<g class="bi-svg">.*?<\/g>/g, '').matchAll(/<text[^>]*>([^<]*)</g)].forEach((m) => assert.ok(!VI.test(m[1]) && !/\d,\d/.test(m[1]), q.id + ': ' + m[1]));
  });
});

const AQI = [['Tốt', 50], ['Trung bình', 100], ['Kém', 150], ['Xấu', 200], ['Rất xấu', 300], ['Nguy hại', 500]];
const UV = [['Thấp', 2], ['Trung bình', 5], ['Cao', 7], ['Rất cao', 10], ['Cực cao', 99]];
const level = (scale, v) => scale.find((l) => v <= l[1])[0];
const barsOf = (id, k) => Object.fromEntries(tags(id, 'data-bar=').map((b) => [b['data-bar'], b.height / k]));

test('đo hình sức khoẻ cộng đồng: người tiếp xúc, cột, đồ thị bù máu, bảng người hiến', () => {
  assert.equal(tags('b8-hi-threshold-de1', 'data-part="contact"').length, 4);
  const im = barsOf('b8-hi-threshold-de2', 1.8), R = nums('b8-hi-threshold-de2')[0], T = (R - 1) / R * 100;
  assert.deepEqual(Object.keys(im).map((k) => Math.round(im[k])), [92, 86, 90, 81]);
  assert.equal(val(right('b8-hi-threshold-de2')), Object.values(im).filter((v) => v < T).length);
  const back = (l) => (points('b8-bd-refill-de1', l)[1][0] - 50) / 38 * 7;
  assert.ok(back('l1') >= 1 && back('l1') <= 2, 'huyết tương 1–2 ngày'); assert.ok(back('l2') >= 28 && back('l2') <= 56, 'hồng cầu 4–8 tuần');
  const ok = cells('b8-bd-rules-de2', 4).filter((r) => +r[1] >= 18 && +r[1] <= 60 && (/chưa/.test(r[3]) || val(r[3]) >= 12));
  assert.deepEqual(ok.map((r) => r[0]), ['Long']); assert.equal(right('b8-bd-rules-de2'), 'Chú Long');
});

test('đo hình không khí và UV: đồ thị, bảng, hạt bụi, bóng cọc', () => {
  const day = points('b8-aq-read-de1', 'line').map(([x, y]) => [Math.round((x - 62) / 18 + 5), Math.round((270 - y) / 1.1)]);
  assert.deepEqual(day, [[5, 88], [7, 132], [10, 118], [13, 64], [16, 72], [19, 158], [22, 109]]);
  day.forEach(([h, v]) => { assert.ok(words('b8-aq-read-de1').includes(String(v))); assert.equal(level(AQI, v) === 'Kém', new RegExp('(^|\\D)' + h + ' giờ').test(right('b8-aq-read-de1')), h + ' giờ'); });
  const t = cells('b8-aq-read-de2', 2).map((r) => [parseInt(r[0], 10), +r[1]]), rate = t.slice(1).map((r, i) => [(r[1] - t[i][1]) / (r[0] - t[i][0]), t[i][0] + ' giờ đến ' + r[0] + ' giờ', r[1] - t[i][1]]);
  assert.deepEqual(rate.map((r) => r[0]), [25, 20, 10, 3]); assert.equal(right('b8-aq-read-de2'), rate[0][1]);
  assert.equal(rate.slice().sort((a, b) => b[2] - a[2])[0][1], '6 giờ đến 9 giờ', 'bẫy tổng mức tăng');
  const slots = cells('b8-aq-act-de1', 2); assert.deepEqual(slots.map((r) => level(AQI, +r[1])), ['Kém', 'Xấu', 'Trung bình', 'Kém']);
  assert.match(right('b8-aq-act-de1'), /^Buổi chiều.*Trung bình$/);
  assert.equal(level(AQI, nums('b8-aq-act-de2')[0]), 'Trung bình');
  const d = Object.fromEntries(tags('b8-aq-lung-de1', 'data-dust=').map((c) => [c['data-dust'], c.r * 2 / 5]));
  Object.entries({ A: 1.2, B: 2.5, C: 4, D: 30 }).forEach(([k, v]) => near(d[k], v, k, 0.025));
  assert.equal(right('b8-aq-lung-de1'), 'Hạt A và hạt B');
  const wk = barsOf('b8-uv-scale-de1', 14), VN = { Mon: 'Thứ Hai', Tue: 'Thứ Ba', Wed: 'Thứ Tư', Thu: 'Thứ Năm' };
  assert.deepEqual(Object.values(wk), [5, 9, 6, 11]); assert.deepEqual(Object.keys(wk).filter((k) => level(UV, wk[k]) === 'Cao').map((k) => VN[k]), [right('b8-uv-scale-de1')]);
  const uv = points('b8-uv-scale-de2', 'line').map(([x, y]) => [(x - 62) / 30 + 8, (252 - y) / 16]);
  assert.deepEqual(uv, [[8, 2], [10, 6], [12, 10], [14, 8], [16, 3], [18, 0]]);
  const cnt = (f) => uv.filter((p) => f(p[1])).length;
  assert.equal(val(right('b8-uv-scale-de2')), cnt((v) => v >= 3)); assert.deepEqual(wrongs('b8-uv-scale-de2').map(val), [cnt((v) => v >= 8), cnt((v) => v > 3), uv.length]);
  const len = (a) => Math.hypot(a.x2 - a.x1, a.y2 - a.y1), sh = tags('b8-uv-shadow-de1', 'data-shadow=').map(len), po = tags('b8-uv-shadow-de1', 'data-pole=').map(len);
  sh.map((x, i) => x / po[i]).forEach((r, i) => near(r, [1.5, 2.2, 0.5, 1.2][i], 'bóng ' + (i + 1), 0.01));
  assert.deepEqual(sh.map((x, i) => (x < po[i] ? 'Hình ' + (i + 1) : '')).filter(Boolean), [right('b8-uv-shadow-de1')]);
  assert.deepEqual(cells('b8-uv-protect-de2', 3).filter((r) => /UV400/.test(r[2])).map((r) => 'Kính ' + r[0]), [right('b8-uv-protect-de2')]);
});

test('đo hình quần thể, quần xã, ao cá', () => {
  const kinds = tags('b8-pc-distinguish-de2', 'data-kind=').map((k) => k['data-kind']);
  assert.equal(val(right('b8-pc-distinguish-de2')), new Set(kinds).size); assert.ok(wrongs('b8-pc-distinguish-de2').some((w) => val(w) === kinds.length));
  assert.deepEqual(['slim', 'round', 'snail', 'weed'].map((k) => kinds.filter((x) => x === k).length), [5, 3, 4, 2]);
  const py = {}; tags('b8-pc-pop-traits-de2', 'data-pyr=').forEach((b) => { (py[b['data-pyr'][0]] = py[b['data-pyr'][0]] || [])[+b['data-pyr'][1]] = Math.round(b.width / 1.7); });
  assert.deepEqual(py, { A: [30, 60, 40], B: [90, 50, 20], C: [52, 50, 25], D: [20, 45, 48] });
  assert.deepEqual(Object.keys(py).filter((k) => Math.abs(py[k][0] / py[k][1] - 1) < 0.1).map((k) => 'Đàn ' + k), [right('b8-pc-pop-traits-de2')]);
  const dv = cells('b8-pc-comm-traits-de1', 3); assert.deepEqual(dv.filter((r) => r[1] === '45' && r[2] === 'đông con').map((r) => 'Nơi ' + r[0]), [right('b8-pc-comm-traits-de1')]);
  const hl = cells('b8-pc-comm-traits-de2', 3), dom = hl.slice().sort((a, b) => b[1] - a[1])[0][0], ch = hl.filter((r) => /chỉ/.test(r[2])).map((r) => r[0]).join();
  assert.equal(right('b8-pc-comm-traits-de2'), dom + ' là loài ưu thế, ' + ch + ' là loài đặc trưng');
  const es = tags('b8-fc-decide-de1', 'data-est='), max = 240 + (250 - part('b8-fc-decide-de1', 'max').y1) / 1.5;
  es.forEach((e) => near(240 + (250 - e.cy) / 1.5, e['data-est'], 'chấm')); assert.equal(max, 300);
  near(es.reduce((s, e) => s + e['data-est'], 0) / es.length, 300, 'trung bình', 5); assert.ok(es.some((e) => e['data-est'] > 300) && es.some((e) => e['data-est'] < 300));
});

test('đo hình hệ sinh thái: chiều mũi tên, lưới thức ăn, giới hạn nhiệt độ', () => {
  const v = (id, p) => part(id, p)['data-v'].split(' ').map(Number);
  const down = [1, 2, 3].map((i) => { const a = v('b8-ec-chains-de1', 'a' + i); return a[3] > a[1]; });
  assert.deepEqual(down, [true, true, false]); assert.equal(right('b8-ec-chains-de1'), 'Mũi tên 3');
  const edges = tags('b8-ec-web-balance-de1', 'data-v=').map((g) => g['data-part'].split('-')); assert.equal(edges.length, 7);
  const eats = {}; edges.forEach(([a, b]) => { (eats[b] = eats[b] || []).push(a); });
  assert.deepEqual(Object.keys(eats).filter((k) => eats[k].every((x) => x === 'tep')), ['ro']); assert.equal(right('b8-ec-web-balance-de1'), 'Cá rô');
  assert.deepEqual(cells('b8-ef-habitat-de2', 3).filter((r) => r[1] === 'dưới nước').map((r) => r[0]), [right('b8-ef-habitat-de2')]);
  const pots = cells('b8-ef-factors-de2', 3); assert.ok(pots[0][1] !== pots[1][1] && pots[0][2] !== pots[1][2]);
  const C = (x) => (x - 48) / 11 + 10, cv = points('b8-ef-limits-de1', 'curve'), top = cv.slice().sort((a, b) => a[1] - b[1])[0], best = part('b8-ef-limits-de1', 'best'), M = C(part('b8-ef-limits-de1', 'M').x1);
  near(C(cv[0][0]), 12, 'dưới'); near(C(cv[cv.length - 1][0]), 36, 'trên'); near(C(top[0]), 26, 'cực thuận'); near(M, 15, 'M');
  assert.ok(M > 12 && M < C(best.x)); assert.match(right('b8-ef-limits-de1'), /^Còn sống được/);
  const [lo, hi] = nums('b8-ef-limits-de2'), rg = tags('b8-ef-limits-de2', 'data-range=').map((r) => [r['data-range'], Math.round((r.x - 48) / 9.4 + 5), Math.round((r.x + r.width - 48) / 9.4 + 5)]);
  assert.deepEqual(rg, [['A', 16, 38], ['B', 10, 31], ['C', 12, 35], ['D', 18, 30]]);
  assert.deepEqual(rg.filter((r) => r[1] <= lo && r[2] >= hi).map((r) => 'Loài ' + r[0]), [right('b8-ef-limits-de2')]);
});

test('đo hình sinh quyển và môi trường', () => {
  const pl = Object.fromEntries(tags('b8-bi-land-de1', 'data-place=').map((c) => [c['data-place'], [Math.round((c.cx - 76) / 5.8 - 20), Math.round((262 - c.cy) / 0.08)]]));
  assert.deepEqual(pl, { A: [26, 2100], B: [28, 120], C: [-10, 250], D: [25, 1000] });
  assert.deepEqual(Object.keys(pl).filter((k) => pl[k][0] > 20 && pl[k][1] > 500 && pl[k][1] < 1400).map((k) => 'Nơi ' + k), [right('b8-bi-land-de1')]);
  const dp = Object.fromEntries(tags('b8-bi-water-de1', 'data-depth=').map((c) => [c['data-depth'], Math.round((c.cy - 70) / 0.08)]));
  assert.deepEqual(dp, { A: 100, B: 900, C: 1800, D: 2600 }); assert.deepEqual(Object.keys(dp).filter((k) => dp[k] > 200 && dp[k] < 1500).map((k) => 'Điểm ' + k), [right('b8-bi-water-de1')]);
  const peak = (l) => { const p = points('b8-en-balance-de1', l).map(([x, y]) => [(x - 60) / 60 + 1, y]).sort((a, b) => a[1] - b[1]); assert.ok(p[0][1] < p[1][1]); return p[0][0]; };
  assert.equal(peak('owls') - peak('mice'), 1); assert.match(right('b8-en-balance-de1'), /^Chuột đông nhất trước/);
  const st = tags('b8-en-impact-de1', 'data-site=').map((c) => c['data-site']), w = words('b8-en-impact-de1').filter((x) => /^\d+$/.test(x)).map(Number);
  assert.deepEqual(w, [2, 40, 24, 9]); const up = w.slice(1).findIndex((x, i) => x > w[i]); assert.equal(right('b8-en-impact-de1'), 'Giữa điểm ' + st[up] + ' và điểm ' + st[up + 1]);
  const fl = part('b8-en-impact-de1', 'flow')['data-v'].split(' ').map(Number); assert.ok(fl[2] > fl[0], 'chảy từ trái sang phải');
  const lost = barsOf('b8-en-protect-de2', 5); assert.deepEqual(Object.values(lost), [28, 9, 3]); assert.equal(28 + 9 + 3, 40);
});

test('mốc y tế khớp bài gốc và luôn có lời dặn an toàn', () => {
  const all = (id) => JSON.stringify(plain(byId[id])), src = (l) => JSON.stringify(plain(KL.lessons[l]));
  assert.match(all('b8-hi-protect-de1'), /CDC/); assert.match(src('b8-herd-immunity'), /97%/);
  assert.match(src('b8-blood-donation'), /18–60 tuổi/); assert.match(src('b8-blood-donation'), /9 mL\/kg, không quá 500 mL/); assert.match(src('b8-blood-donation'), /42 đến dưới 45 kg/);
  ['b8-bd-refill-de2', 'b8-bd-rules-de1', 'b8-bd-rules-de2'].forEach((id) => assert.match(all(id), /[Bb]ác sĩ/));
  assert.match(all('b8-bd-rules-de2'), /dưới 18 tuổi/);
  assert.match(all('b8-aq-act-de2'), /115/); assert.match(right('b8-aq-act-de2'), /Dừng.*báo/);
  assert.match(all('b8-uv-protect-de2'), /không nhìn thẳng Mặt Trời/);
  assert.match(all('b8-en-protect-de1'), /báo người lớn/); assert.match(all('b8-en-protect-de2'), /báo người lớn/);
});

test('hình không ghi đáp án', () => {
  const none = (id, list) => list.forEach((w) => { const s = words(id).join(' | ') + ' ' + byId[id].figure.alt.vi + ' ' + byId[id].figure.alt.en; assert.ok(!s.toLowerCase().includes(w.toLowerCase()), id + ': ' + w); });
  none('b8-hi-threshold-de1', ['75']); none('b8-hi-threshold-de2', ['87,5', 'ngưỡng']); none('b8-bd-refill-de1', ['huyết tương', 'plasma', 'hồng cầu', 'red cell']);
  none('b8-aq-read-de1', ['Kém', 'poor']); none('b8-aq-act-de1', ['Trung bình', 'moderate']); none('b8-aq-lung-de1', ['PM2']); none('b8-uv-scale-de1', ['mức', 'high']);
  none('b8-pc-distinguish-de2', ['quần thể', 'population']); none('b8-pc-pop-traits-de2', ['ổn định', 'stable']); none('b8-pc-comm-traits-de2', ['ưu thế', 'đặc trưng', 'dominant']);
  none('b8-fc-estimate-de2', ['144']); none('b8-ec-components-de2', ['nấm', 'vi khuẩn', 'fungi', 'bacteria']); none('b8-ef-limits-de1', ['chống chịu', 'stress']);
  none('b8-bi-land-de1', ['savan']); none('b8-bi-water-de1', ['tầng', 'layer']); none('b8-en-impact-de1', ['ống', 'pipe']);
});
