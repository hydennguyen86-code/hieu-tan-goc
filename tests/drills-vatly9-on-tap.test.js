/* Bộ luyện Vật lí 9 (drills/vatly9-on-tap.js): mỗi kĩ năng của các bài p9-… có 2 câu.
 * Kiểm khung, TÍNH LẠI đáp án và các phương án nhiễu bằng số, đo hình trên toạ độ SVG, cân vị trí và độ dài đáp án. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true, exams: true });
const KL = env.KL;
['js/skill-map.js', ...pathScripts(), 'drills/vatly9-on-tap.js'].forEach(env.run);
const SETS = KL.vatly9OnTapDrills;
const QS = SETS.flatMap((s) => s.questions);
const byId = Object.fromEntries(QS.map((q) => [q.id, q]));
const FIGS = QS.filter((q) => q.figure);
const VI = /[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ]/i;
// Các bài mà tệp này nhận phủ; môn có thêm bài mới thì bài đó thuộc tệp khác.
const LESSONS = ['p9-mechanical-energy', 'p9-work-power', 'p9-pendulum-clock', 'p9-refraction', 'p9-total-reflection-prism', 'p9-lab-report', 'p9-lenses',
  'p9-lab-focal-length', 'p9-ohm', 'p9-electric-power', 'p9-power-bank', 'p9-induction-ac', 'p9-energy-sources', 'p9-rooftop-solar'];
const right = (id) => byId[id].options.find((o) => o.correct).text.vi;
const texts = (id) => [...byId[id].options].map((o) => o.text.vi);
const nums = (s) => (String(s).replace(/−/g, '-').replace(/(\d) (?=\d{3}(?!\d))/g, '$1').replace(/(\d),(\d)/g, '$1.$2').match(/-?\d+(?:\.\d+)?/g) || []).map(Number);
const near = (x, v, msg, tol = 0.6) => assert.ok(Math.abs(x - v) <= tol, msg + ': ' + x + ' phải là ' + v);
const svg = (id) => byId[id].figure.svg;
const deg = (r) => r * 180 / Math.PI;

/* Đọc hình theo data-m */
const attrs = (s) => Object.fromEntries([...s.matchAll(/([\w-]+)="([^"]*)"/g)].map((m) => [m[1], isNaN(m[2]) || m[2] === '' ? m[2] : +m[2]]));
const parts = (id, name) => [...svg(id).matchAll(/<(?:line|rect|circle|ellipse|g|polyline|polygon|path)([^>]*data-m="([^"]+)"[^>]*)>/g)].filter((m) => m[2] === name).map((m) => attrs(m[1]));
const part = (id, name) => { const p = parts(id, name); assert.equal(p.length, 1, id + ' ' + name); return p[0]; };
const vec = (id, name) => part(id, name)['data-v'].split(' ').map(Number);
const points = (id, name) => part(id, name).points.split(' ').map((p) => p.split(',').map(Number));
/* Góc của một mũi tên so với pháp tuyến thẳng đứng, có dấu theo chiều sang phải */
const fromNormal = (v) => deg(Math.atan2(v[2] - v[0], v[3] - v[1]));
/* Ô chữ của bảng ở tiếng Việt, theo hàng (bỏ hàng tiêu đề) */
const rows = (id) => {
  const r = {};
  [...svg(id).matchAll(/<text( class="(\w+)[^"]*")? x="([\d.]+)" y="([\d.]+)"[^>]*>([^<]*)</g)].filter((m) => m[2] !== 'en').forEach((m) => (r[m[4]] = r[m[4]] || []).push(m[5]));
  return Object.keys(r).sort((a, b) => a - b).map((k) => r[k]).slice(1);
};
const top = (list) => [...list].sort((a, b) => b[1] - a[1]);

test('phủ đủ kĩ năng p9-…, mỗi kĩ năng một câu de1 và một câu de2, xem lại đúng bài', () => {
  const want = KL.today.SKILLS.filter((s) => LESSONS.includes(s.lesson)).map((s) => s.id).sort();
  assert.ok(want.length > 0);
  assert.deepEqual([...SETS.flatMap((s) => s.levels.map((l) => l.key))].sort(), [...want]);
  SETS.forEach((s) => {
    assert.match(s.id, /^vatly9-/);
    assert.ok(s.questions.length >= 8 && s.questions.length <= 15, s.id);
    assert.deepEqual([...s.reviews].sort(), [...new Set(s.questions.map((q) => q.review))].sort());
    s.levels.forEach((l) => {
      const qs = s.questions.filter((q) => q.level === l.key);
      assert.equal(l.count, qs.length);
      assert.deepEqual([...qs.map((q) => q.id)], [l.key + '-de1', l.key + '-de2']);
      qs.forEach((q) => { assert.equal(q.review, KL.today.skill(l.key).lesson, q.id); assert.ok(KL.nodes[q.review], q.id); });
    });
  });
  assert.equal(new Set(SETS.map((s) => s.id)).size, SETS.length);
  assert.equal(new Set(QS.map((q) => q.id)).size, QS.length);
});

test('mỗi câu: 4 lựa chọn, một đáp án đúng, đủ vi và en, lời phản hồi đúng giọng', () => {
  QS.forEach((q) => {
    assert.ok(['compute', 'real-world', 'find-error', 'explain', 'what-if', 'predict', 'connect'].includes(q.kind), q.id);
    assert.equal(q.options.length, 4, q.id);
    assert.equal(q.options.filter((o) => o.correct).length, 1, q.id);
    ['vi', 'en'].forEach((l) => assert.equal(new Set(q.options.map((o) => o.text[l])).size, 4, q.id));
    [q.prompt, q.explain, ...q.options.flatMap((o) => [o.text, o.feedback])].forEach((b) => {
      assert.ok(b.vi.trim() && b.en.trim(), q.id);
      assert.ok(!VI.test(b.en), q.id + ': ' + b.en);
      assert.ok(!/\d\.\d/.test(b.vi), q.id + ' dấu phẩy thập phân: ' + b.vi);
      assert.ok(!/\d,\d/.test(b.en), q.id + ' decimal point: ' + b.en);
      assert.ok(!/Con đã|—|(?:câu|như) trên/.test(b.vi), q.id + ': ' + b.vi);
    });
    // Lời phản hồi của phương án sai không chép lại phương án đúng.
    q.options.filter((o) => !o.correct).forEach((o) => ['vi', 'en'].forEach((l) => {
      const a = q.options.find((x) => x.correct).text[l].toLowerCase(), f = o.feedback[l].toLowerCase();
      const esc = a.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      assert.ok(!new RegExp('(^|[^\\p{L}\\d])' + esc + '($|[^\\p{L}\\d])', 'u').test(f), q.id + ' lộ đáp án: ' + o.feedback[l]);
    }));
  });
});

test('đáp án trải đều bốn vị trí; đáp án dài nhất hoặc ngắn nhất không quá 1/3 số câu ở mỗi tiếng', () => {
  const pos = [0, 0, 0, 0];
  QS.forEach((q) => pos[q.options.findIndex((o) => o.correct)]++);
  assert.ok(Math.max(...pos) - Math.min(...pos) <= 1, pos.join(' '));
  ['vi', 'en'].forEach((l) => {
    let long = 0, short = 0;
    QS.forEach((q) => {
      const c = q.options.find((o) => o.correct).text[l].length, rest = q.options.filter((o) => !o.correct).map((o) => o.text[l].length);
      if (c > Math.max(...rest)) long++;
      if (c < Math.min(...rest)) short++;
    });
    assert.ok(long <= QS.length / 3 && short <= QS.length / 3, l + ' ' + long + ' ' + short);
  });
});

test('câu tính: tính lại đáp án đúng và từng phương án nhiễu', () => {
  // [đáp án đúng, các lỗi tính]
  const T = {
    'p9-me-forms-de2': [10 * 3 * (4 + 2), 10 * 3 * 4, 10 * 3 * 2, 3 * 6],
    'p9-me-transfer-de2': [10 * 0.4 * (2.5 - 1.5), 10 * 0.4 * 2.5, 10 * 0.4 * 1.5, 10 * 0.4 * (2.5 + 1.5)],
    'p9-me-apply-de2': [0.5 * 20 ** 2 / 10, 20 ** 2 / 10, 20 / 10],
    'p9-wp-work-de2': [90 * 1000 / 1500, 90 / 1500, 1500 / 90, 1500 * 90 / 1000],
    'p9-pc-period-de2': [20 * 2 * Math.sqrt(0.36), 20 * 2 * 0.36, 20 * Math.sqrt(0.36), 2 * Math.sqrt(0.36)],
    'p9-rf-index-de2': [0.9 / (0.6 / 0.4), 0.9 - (0.6 - 0.4), 0.4, 0.9 * (0.6 / 0.4)],
    'p9-rf-apply-de1': [1.2 * 1.33, 1.2 / 1.33, 1.2, 1.2 + 1.33],
    'p9-ln-magnifier-de1': [25 / 2, 25 * 2, 2 / 25, 25 - 2],
    'p9-lf-compute-de2': [40 + 4 * 95, 40 + 95, 40 + 2 * 95, 4 * 95],
    'p9-oh-law-de2': [6 / 2 / 2, 6 / 2, 6, 6 * 4],
    'p9-oh-circuits-de1': [0.3 * (7 + 13), 0.3 * 7, 0.3 * 13, (7 + 13) / 0.3],
    'p9-oh-circuits-de2': [6 / 10, 6 / 10 + 6 / 15, 6 / 15, 0],
    'p9-ep-power-de1': [18 / 12, 12 * 18, 12 / 18, 18 - 12],
    'p9-ep-energy-de2': [5 * 20 * 30 / 1000, 5 * 20 * 30, 5 * 20 / 1000, 5 * 30 / 1000],
    'p9-pb-limit-de1': [Math.floor(100 / 12), Math.ceil(100 / 12), Math.floor(160 / 12), 100 - 12],
    'p9-es-fossil-de2': [120 / 6 - 120 / 8, 120 / 6, 120 / 8, 120 / (8 - 6)],
    'p9-rs-count-de1': [3 * 3.2 * 30, 3.2 * 30, 3 * 3.2, 3 * 12 * 30],
    'p9-rs-count-de2': [Math.ceil(11 / (0.6 * 3)), Math.floor(11 / (0.6 * 3)), Math.ceil(11 / 3), Math.ceil(11 / 0.6)],
  };
  for (const [id, v] of Object.entries(T)) {
    const digits = (x) => (String(x).split('.')[1] || '').length;
    const got = texts(id).map((s) => nums(s)[0]).filter((x) => x !== undefined), fits = (g, x) => Math.abs(g - x) <= 0.5 * 10 ** -digits(g) + 1e-9;
    assert.ok(fits(nums(right(id))[0], v[0]), id + ' đáp án ' + right(id) + ' phải là ' + v[0]);
    v.forEach((x) => assert.ok(got.some((g) => fits(g, x)), id + ' thiếu ' + x));
  }
  // Tia hợp mặt nước 35° và 52°; hai góc thoả định luật khúc xạ với n ≈ 1,33
  assert.deepEqual(nums(right('p9-rf-law-de2')), [90 - 35, 90 - 52]);
  near(Math.sin(55 * Math.PI / 180) / Math.sin(38 * Math.PI / 180), 1.33, 'chiết suất nước', 0.005);
  // Kính ô tô khô thì phản xạ toàn phần ở 45°, ướt thì không
  assert.ok(Math.SQRT1_2 > 1 / 1.52 && Math.SQRT1_2 < 1.33 / 1.52);
  near(nums(right('p9-tr-total-de2'))[0], 1.33 / 1.52, 'sin góc tới hạn', 0.0051);
  assert.equal(Math.round(deg(Math.asin(1 / 1.52))), 41);
  // Hai dây nung nối tiếp
  const I = 15 / 30; assert.equal((20 * I * I) / (10 * I * I), 2); assert.match(right('p9-ep-power-de2'), /^Dây 20 Ω, gấp đôi/);
  // Cỡ pin lớn nhất không quá 100 Wh
  const ok = texts('p9-pb-limit-de2').filter((s) => 22.2 * nums(s)[0] / 1000 <= 100).sort((a, b) => nums(b)[0] - nums(a)[0]);
  assert.equal(ok[0], right('p9-pb-limit-de2'));
  // Hà: 3,7 · 6
  assert.match(byId['p9-pb-wh-de2'].explain.vi, /3,7 · 6 = 22,2/); near(3.7 * 6, 22.2, 'Wh', 1e-9);
});

test('câu chọn theo bảng: tính lại từ số in trong hình', () => {
  const ke = rows('p9-me-forms-de1').map((r) => ['Xe ' + r[0], 0.5 * nums(r[1])[0] * nums(r[2])[0] ** 2]);
  assert.deepEqual(ke.map((x) => x[1]), [960, 1000, 1080, 980]); assert.equal(top(ke)[0][0], right('p9-me-forms-de1'));

  const W = rows('p9-me-transfer-de1').map((r) => [r[0], +r[1] + +r[2]]);
  assert.deepEqual(W.slice(1).map((w, i) => (w[1] < W[i][1] ? 'Đoạn từ ' + W[i][0] + ' đến ' + w[0] : '')).filter(Boolean), [right('p9-me-transfer-de1')]);

  const L = rows('p9-pc-period-de1').map((r) => nums(r[1])[0]);
  assert.deepEqual(texts('p9-pc-period-de1').filter((s) => { const [a, b] = nums(s); return L[a - 1] === L[b - 1]; }), [right('p9-pc-period-de1')]);

  const n = rows('p9-rf-index-de1').map((r) => ['Chất ' + r[0], 300000 / nums(r[1])[0]]);
  assert.deepEqual(n.map((x) => x[1]), [1.25, 2, 1.5]); assert.equal(top(n)[0][0], right('p9-rf-index-de1'));

  const limit = { 'Thuỷ tinh → không khí': 42, 'Nước → không khí': 49, 'Không khí → thuỷ tinh': Infinity };
  assert.deepEqual(rows('p9-tr-total-de1').filter((r) => nums(r[2])[0] >= limit[r[1]]).map((r) => 'Tia ' + r[0]), [right('p9-tr-total-de1')]);

  const use = { 'Phễu chiết': 'Tách dầu, nước', 'Điện kế': 'Tìm dòng điện nhỏ', 'Bát sứ': 'Cô cạn nước muối', 'Lọ tối màu': 'Đựng AgNO₃' };
  assert.deepEqual(rows('p9-lr-tools-de1').filter((r) => use[r[1]] !== r[2]).map((r) => 'Dòng ' + r[0]), [right('p9-lr-tools-de1')]);

  assert.deepEqual(rows('p9-ln-magnifier-de2').filter((r) => nums(r[2])[0] < 25 / nums(r[1])[0]).map((r) => r[0]), [right('p9-ln-magnifier-de2')]);

  const T = rows('p9-lf-compute-de1').map((r) => [+r[1], +r[2]]), mean = (k) => T.reduce((s, r) => s + r[k], 0) / 3, sum = mean(0) + mean(1);
  assert.deepEqual([mean(0), mean(1)], [122, 118]);
  assert.equal(nums(right('p9-lf-compute-de1'))[0], sum / 4);
  assert.deepEqual(texts('p9-lf-compute-de1').map((s) => nums(s)[0]).sort((a, b) => a - b), [sum / 4, sum / 2, 3 * sum / 4, sum]);

  const res = rows('p9-oh-law-de1').map((r) => ['Vật ' + r[0], [2, 4, 6].map((u, k) => u / nums(r[k + 1])[0])]);
  assert.deepEqual(res.filter((x) => x[1].every((v) => Math.abs(v - x[1][0]) < 1e-9)).map((x) => x[0]), [right('p9-oh-law-de1')]);

  const E = rows('p9-ep-energy-de1').map((r) => [r[0], nums(r[1])[0] * nums(r[2])[0] / (/phút/.test(r[2]) ? 60 : 1)]);
  assert.deepEqual(E.map((x) => Math.round(x[1])), [1000, 500, 540, 1440]); assert.equal(top(E)[0][0], right('p9-ep-energy-de1'));

  const P = rows('p9-pb-wh-de1').map((r) => ['Bộ pin ' + r[0], nums(r[1])[0] * nums(r[2])[0] / 1000]);
  [37, 29.6, 38.85, 35.52].forEach((v, i) => near(P[i][1], v, 'Wh', 1e-9)); assert.equal(top(P)[0][0], right('p9-pb-wh-de1'));

  assert.deepEqual(rows('p9-pb-safety-de1').filter((r) => +r[1] <= 2 && nums(r[2])[0] <= 100 && r[3] === 'Xách tay').map((r) => 'Khách ' + r[0]), [right('p9-pb-safety-de1')]);

  const gas = rows('p9-es-renew-de2').filter((r) => r[1] === 'Chín').map((r) => ['Cách ' + r[0], -nums(r[2])[0]]);
  assert.equal(top(gas)[0][0], right('p9-es-renew-de2'));

  // Công suất theo nắng, bớt 0,3 đến 0,4% cho mỗi 1 °C trên 25 °C
  [0.003, 0.004].forEach((c) => assert.equal(top(rows('p9-rs-conditions-de1').map((r) => ['Lúc ' + r[0], nums(r[1])[0] * (1 - c * (nums(r[2])[0] - 25))]))[0][0], right('p9-rs-conditions-de1')));
});

test('hình: ít nhất 1/3 số câu, khung 400, chữ cỡ 20 trở lên, nhãn đủ hai tiếng, mô tả song ngữ', () => {
  assert.ok(FIGS.length >= QS.length / 3, String(FIGS.length));
  FIGS.forEach((q) => {
    const s = q.figure.svg, h = +s.match(/^<svg viewBox="0 0 400 (\d+)"/)[1];
    assert.ok(!/<script|\son\w+=|javascript:|<foreignObject|<image|href=|NaN|undefined/i.test(s), q.id);
    const tx = [...s.matchAll(/<text( class="([^"]+)")? x="([\d.-]+)" y="([\d.-]+)"[^>]*font-size="(\d+)"[^>]*>([^<]*)</g)];
    assert.equal(tx.length, (s.match(/<text/g) || []).length, q.id);
    tx.forEach((m) => {
      assert.ok(+m[5] >= 20, q.id);
      assert.ok(+m[3] >= 0 && +m[3] <= 400 && +m[4] >= 18 && +m[4] <= h - 5, q.id + ' chữ ra ngoài: ' + m[6]);
      if (VI.test(m[6]) || /\d,\d/.test(m[6])) assert.equal(m[2], 'vi', q.id + ' thiếu bản tiếng Anh: ' + m[6]);
      if (/^en/.test(m[2] || '')) assert.ok(!/\d,\d/.test(m[6]), q.id + ' ' + m[6]);
    });
    assert.equal((s.match(/class="vi"/g) || []).length, (s.match(/class="en( en-swap)?"/g) || []).length, q.id);
    assert.ok(q.figure.alt.vi && q.figure.alt.en && !VI.test(q.figure.alt.en), q.id);
  });
});

test('hình và mô tả không ghi đáp án', () => {
  const hidden = { 'p9-me-forms-de1': ['1080', '1 080'], 'p9-me-forms-de2': ['6 m', '180'], 'p9-me-transfer-de1': ['42', 'ma sát'], 'p9-me-apply-de2': ['20 m '], 'p9-wp-power-de1': ['300', '150', 'gấp'], 'p9-pc-use-de2': ['3,2 s'],
    'p9-rf-law-de1': ['đúng'], 'p9-rf-law-de2': ['55', '38'], 'p9-rf-index-de1': ['1,5'], 'p9-rf-apply-de2': ['cao hơn'], 'p9-tr-total-de1': ['42°', '49°'], 'p9-tr-prism-de1': ['đỏ', 'vàng', 'lam'], 'p9-lr-tools-de1': ['sai'],
    'p9-ln-rays-de1': ['phân kì', 'hội tụ'], 'p9-ln-rays-de2': ['2F'], 'p9-lf-method-de2': ['nâng'], 'p9-lf-compute-de2': ['420', '380'], 'p9-oh-circuits-de1': ['6 V', '20 Ω'], 'p9-oh-circuits-de2': ['0,6'], 'p9-ep-power-de2': ['2,5', '5 W'],
    'p9-ep-energy-de1': ['Wh'], 'p9-ia-induction-de1': ['không đổi'], 'p9-ia-induction-de2': ['Hz', '5 chu kì'], 'p9-rs-conditions-de2': ['nghỉ', 'mạnh'] };
  for (const [id, words] of Object.entries(hidden)) {
    const seen = [...svg(id).matchAll(/<text[^>]*>([^<]*)</g)].map((m) => m[1]).join(' | ') + ' | ' + byId[id].figure.alt.vi;
    words.forEach((w) => assert.ok(!seen.includes(w), id + ' lộ "' + w + '"'));
  }
});

test('đo hình: độ cao, dốc, đồ thị công, xích đu', () => {
  const y = (n) => part('p9-me-forms-de2', n).y1, u = (y('yard') - y('floor')) / 4;
  near((y('base') - y('yard')) / u, 2, 'hầm sâu 2 m', 0.01);
  const box = part('p9-me-forms-de2', 'box'); assert.ok(box.y + box.height <= y('floor'), 'thùng nằm trên sàn');

  const ramp = part('p9-me-apply-de2', 'ramp'); assert.ok(ramp.y2 < ramp.y1 && ramp.x2 > ramp.x1);

  // Trục đồ thị: 0 s ở gốc, 10 s ở x = 376; 1 200 J ở đầu các đường
  const g = 'p9-wp-power-de1', X = part(g, 'X'), Y = part(g, 'Y'), kx = (part(g, 'axisX').x2 - 8 - X.x1) / 10;
  near((X.x2 - X.x1) / kx, 4, 'X tới giây 4', 0.01); near((Y.x2 - Y.x1) / kx, 8, 'Y tới giây 8', 0.01); assert.equal(X.y2, Y.y2);
  near((X.y1 - X.y2) / (part(g, 'axisY').y1 - part(g, 'axisY').y2 - 8), 1, 'cùng 1 200 J', 0.01);
  near(((X.y1 - X.y2) / (X.x2 - X.x1)) / ((Y.y1 - Y.y2) / (Y.x2 - Y.x1)), 2, 'X dốc gấp đôi', 0.001); assert.equal(right(g), 'Máy X lớn gấp đôi máy Y');

  const swing = [1.6, 2.56, 3.2, 6.4], rope = swing.map((_, i) => { const r = part('p9-pc-use-de2', 'rope' + (i + 1)); return r.y2 - r.y1; });
  swing.forEach((v, i) => near(rope[i] / rope[0], v / 1.6, 'dây ' + v, 0.01));
  assert.deepEqual(swing.map((v, i) => (Math.abs(2 * Math.sqrt(v) - 3.2) < 1e-9 ? 'Xích đu ' + (i + 1) : '')).filter(Boolean), [right('p9-pc-use-de2')]);
});

test('đo hình: khúc xạ, lăng kính, thấu kính, thước', () => {
  const id = 'p9-rf-law-de1', want = deg(Math.asin(Math.sin(50 * Math.PI / 180) / 1.33));
  [1, 2, 3, 4].forEach((n) => near(fromNormal(vec(id, 'in' + n)), 50, 'góc tới', 0.1));
  assert.deepEqual([1, 2, 3, 4].filter((n) => Math.abs(fromNormal(vec(id, 'out' + n)) - want) < 0.5).map((n) => 'Hình ' + n), [right(id)]);

  near(90 - fromNormal(vec('p9-rf-law-de2', 'in')), 35, 'góc với mặt nước', 0.05); near(90 - fromNormal(vec('p9-rf-law-de2', 'out')), 52, 'góc trong nước', 0.05);

  // Tia từ chim tới mắt theo đúng định luật; kéo ngược tia vào mắt thì qua phía trên con chim
  const a = vec('p9-rf-apply-de2', 'in'), b = vec('p9-rf-apply-de2', 'out'), sin = (v) => Math.abs(v[2] - v[0]) / Math.hypot(v[2] - v[0], v[3] - v[1]);
  near(sin(a) / sin(b), 1.33, 'n nước', 0.005); assert.deepEqual([a[2], a[3]], [b[0], b[1]]);
  const back = b[1] - (a[0] - b[0]) * (b[3] - b[1]) / (b[0] - b[2]); assert.ok(back < a[1], 'ảnh cao hơn chim'); assert.match(right('p9-rf-apply-de2'), /^Cao hơn/);

  // Ba tia tới màn: tia lệch ít (chiết suất nhỏ) ở trên, đáy lăng kính ở dưới
  const r = [1, 2, 3].map((n) => part('p9-tr-prism-de1', 'ray' + n)); assert.ok(r[0].y2 < r[1].y2 && r[1].y2 < r[2].y2 && new Set(r.map((l) => l.x2)).size === 1);
  const pr = points('p9-tr-prism-de1', 'prism'); assert.ok(pr[0][1] < pr[1][1] && pr[1][1] === pr[2][1]);

  // Ảnh qua thấu kính phân kì: 1/d′ = 1/d + 1/f, chiều cao theo tỉ số d′/d
  const L = part('p9-ln-rays-de1', 'lens'), O = L.x + L.width / 2, ob = vec('p9-ln-rays-de1', 'object'), im = vec('p9-ln-rays-de1', 'image');
  const d = O - ob[0], d2 = O - im[0]; near((im[1] - im[3]) / (ob[1] - ob[3]), d2 / d, 'tỉ số ảnh', 0.01); near(1 / (1 / d2 - 1 / d), 100, 'tiêu cự', 0.2); assert.match(right('p9-ln-rays-de1'), /^Phân kì/);

  const q = 'p9-ln-rays-de2', C = part(q, 'lens').cx, f = C - part(q, 'F').cx, at = [1, 2, 3, 4].map((n) => (C - vec(q, 'at' + n)[0]) / f * 20);
  [60, 40, 30, 15].forEach((v, i) => near(at[i], v, 'chỗ ' + (i + 1), 0.01));
  assert.deepEqual(at.map((v, i) => (v > 20.01 && v < 39.99 ? 'Chỗ ' + (i + 1) : '')).filter(Boolean), [right(q)]);

  // Thấu kính tụt k thì ảnh tụt 2k, ra khỏi màn; d = d′
  const m = 'p9-lf-method-de2', ax = part(m, 'axis').y1, c = part(m, 'center'), i2 = part(m, 'image'), sc = part(m, 'screen');
  near(i2.cy - ax, 2 * (c.cy - ax), 'ảnh tụt gấp đôi', 0.01); assert.ok(i2.cy > sc.y2); near((sc.y1 + sc.y2) / 2, ax, 'màn đúng trục', 0.01); near(i2.cx - c.cx, c.cx - 50, 'hai bên cách đều', 0.01);

  const w = 'p9-lf-compute-de2', mm = [0, 100, 200, 300, 400, 500].map((v) => part(w, 'mm' + v).x1), k = (mm[5] - mm[0]) / 500;
  mm.forEach((x, i) => near(x, mm[0] + 100 * i * k, 'vạch', 0.02)); const o = part(w, 'object'); near((o.x + o.width / 2 - mm[0]) / k, 40, 'vật ở vạch 40', 0.05);
});

test('đo hình: đường sức từ, dòng xoay chiều, tấm pin', () => {
  const p = points('p9-ia-induction-de1', 'flux'), kx = (part('p9-ia-induction-de1', 'axisX').x2 - 8 - p[0][0]) / 7, t = p.map((v) => Math.round((v[0] - p[0][0]) / kx * 100) / 100);
  assert.deepEqual(t, [0, 2, 5, 7]);
  const flat = p.slice(1).map((v, i) => (v[1] === p[i][1] ? 'Từ giây ' + t[i] + ' đến giây ' + t[i + 1] : '')).filter(Boolean); assert.deepEqual(flat, [right('p9-ia-induction-de1')]);

  const w = points('p9-ia-induction-de2', 'wave'), tick = parts('p9-ia-induction-de2', 'tick').map((l) => l.x1), mid = 104;
  const peaks = w.filter((v, i) => i && i < w.length - 1 && v[1] < w[i - 1][1] && v[1] < w[i + 1][1]); assert.equal(peaks.length, 2);
  const T = (peaks[1][0] - peaks[0][0]) / (tick[1] - tick[0]) * 0.1; near(T, 0.2, 'chu kì', 0.001); near(w[20][1], mid + 0, 'cắt trục', 0.01);
  assert.equal(nums(right('p9-ia-induction-de2'))[0], Math.round(2 / T));

  const work = (n) => { const g = parts('p9-rs-conditions-de2', 'group' + n), l = parts('p9-rs-conditions-de2', 'leaf' + n); assert.equal(g.length, 3); assert.equal(l.length, 2); return g.filter((b) => !l.some((e) => e.cx > b.x && e.cx < b.x + b.width)).length; };
  assert.deepEqual([work('X'), work('Y')], [2, 1]); assert.match(right('p9-rs-conditions-de2'), /^Tấm X/);

  const v = vec('p9-lr-tools-de2', 'knob'); assert.ok(v[0] === v[2] && v[3] > v[1], 'núm chỉ vào Tắt');
});

test('an toàn: nước sâu, cục sạc móp, ổ điện ngập, quy định bay đều có lời dặn', () => {
  assert.match(byId['p9-rf-apply-de1'].explain.vi, /sâu hơn con thấy/);
  assert.match(right('p9-pb-safety-de2'), /^Ngừng dùng/); assert.match(byId['p9-pb-safety-de1'].explain.vi, /xem trang của hãng/);
  assert.match(right('p9-ia-effects-de2'), /chỗ khô, gọi người lớn/); assert.match(byId['p9-ia-effects-de2'].explain.vi, /chưa ngắt điện/);
});
