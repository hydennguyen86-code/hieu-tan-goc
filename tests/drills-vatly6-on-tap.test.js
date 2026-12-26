/* Bộ luyện Vật lí 6 (drills/vatly6-on-tap.js): mỗi kĩ năng của các bài p6-… có 2 câu.
 * Kiểm khung, TÍNH LẠI đáp án và các phương án nhiễu bằng số, đo hình trên toạ độ SVG, cân vị trí và độ dài đáp án. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true, exams: true });
const KL = env.KL;
['js/skill-map.js', ...pathScripts(), 'drills/vatly6-on-tap.js'].forEach(env.run);
const SETS = KL.vatly6OnTapDrills;
const QS = SETS.flatMap((s) => s.questions);
const byId = Object.fromEntries(QS.map((q) => [q.id, q]));
const FIGS = QS.filter((q) => q.figure);
const VI = /[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ]/i;
// Các bài mà tệp này nhận phủ; môn có thêm bài mới thì bài đó thuộc tệp khác.
const LESSONS = ['p6-intro-safety', 'p6-magnifier-microscope', 'p6-measuring', 'p6-time', 'p6-spring', 'p6-weight-gravity', 'p6-friction-drag',
  'p6-energy-forms', 'p6-energy-saving', 'p6-moon', 'p6-earth-moon-scale', 'p6-sun-solar-system', 'p6-star-north'];
const right = (id) => byId[id].options.find((o) => o.correct).text.vi;
const texts = (id) => [...byId[id].options].map((o) => o.text.vi);
const nums = (s) => (String(s).replace(/−/g, '-').replace(/(\d) (?=\d{3}(?!\d))/g, '$1').replace(/(\d),(\d)/g, '$1.$2').match(/-?\d+(?:\.\d+)?/g) || []).map(Number);
const near = (x, v, msg, tol = 0.6) => assert.ok(Math.abs(x - v) <= tol, msg + ': ' + x + ' phải là ' + v);
const svg = (id) => byId[id].figure.svg;

/* Đọc hình theo data-m */
const attrs = (s) => Object.fromEntries([...s.matchAll(/([\w-]+)="([^"]*)"/g)].map((m) => [m[1], isNaN(m[2]) || m[2] === '' ? m[2] : +m[2]]));
const parts = (id, name) => [...svg(id).matchAll(/<(?:line|rect|circle|g|polyline|polygon|path)([^>]*data-m="([^"]+)"[^>]*)>/g)].filter((m) => m[2] === name).map((m) => attrs(m[1]));
const part = (id, name) => { const p = parts(id, name); assert.equal(p.length, 1, id + ' ' + name); return p[0]; };
const vec = (id, name) => part(id, name)['data-v'].split(' ').map(Number);
const points = (id, name) => part(id, name).points.split(' ').map((p) => p.split(',').map(Number));
/* Góc của kim tính từ đỉnh, theo chiều kim đồng hồ */
const clock = (l) => (Math.atan2(l.x2 - l.x1, l.y1 - l.y2) * 180 / Math.PI + 360) % 360;
/* Ô chữ của bảng ở tiếng Việt, theo hàng (bỏ hàng tiêu đề) */
const rows = (id) => {
  const r = {};
  [...svg(id).matchAll(/<text( class="(\w+)[^"]*")? x="([\d.]+)" y="([\d.]+)"[^>]*>([^<]*)</g)].filter((m) => m[2] !== 'en').forEach((m) => (r[m[4]] = r[m[4]] || []).push(m[5]));
  return Object.keys(r).sort((a, b) => a - b).map((k) => r[k]).slice(1);
};

test('phủ đủ kĩ năng p6-…, mỗi kĩ năng một câu de1 và một câu de2, xem lại đúng bài', () => {
  const want = KL.today.SKILLS.filter((s) => LESSONS.includes(s.lesson)).map((s) => s.id).sort();
  assert.ok(want.length > 0);
  assert.deepEqual([...SETS.flatMap((s) => s.levels.map((l) => l.key))].sort(), [...want]);
  SETS.forEach((s) => {
    assert.match(s.id, /^vatly6-/);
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
      const a = q.options.find((x) => x.correct).text[l];
      assert.ok(!o.feedback[l].toLowerCase().includes(a.toLowerCase()), q.id + ' lộ đáp án: ' + o.feedback[l]);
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
    'p6-mm-microscope-de2': [600 / 15, 600 / 10, 4, 100],
    'p6-ms-read-de1': [8.5 - 3, 8.5, 8.5 + 3, 8 - 3 + 1],
    'p6-tm-measure-de1': [2 * 60 + 44, 2 * 100 + 44, 3 * 60 + 44, 2 + 44],
    'p6-sp-scale-de2': [15 - (18 - 15), 18 - 15, 15 / 2, 18 / 2],
    'p6-ef-transfer-de2': [1.2 * 1000 / 2, 1.2 * 1000 * 2, 1.2 * 100 / 2, 1.2 / 2],
    'p6-es-convert-de2': [250 - 160 - 65, 250 - 160, 160 + 65, 0],
    'p6-em-ratio-de2': [900 / 30 * 0.27, 900 / 30, 900 * 0.27, 900 / 30 / 0.27],
    'p6-em-model-de2': [(366 + 385 + 405 + 380) / 4, (366 + 405) / 2, 405, 366 + 385 + 405 + 380],
    'p6-sn-height-de1': [2.5 * 10, 2.5, 90 - 2.5 * 10, 2.5 * 5],
    'p6-mn-phases-de2': [29.5 * 3 / 4, 29.5 / 4, 29.5 / 2, 29.5],
  };
  for (const [id, v] of Object.entries(T)) {
    const digits = (x) => (String(x).split('.')[1] || '').length;
    const got = texts(id).map((s) => nums(s)[0]), fits = (g, x) => Math.abs(g - x) <= 0.5 * 10 ** -digits(g) + 1e-9;
    assert.ok(fits(nums(right(id))[0], v[0]), id + ' đáp án ' + right(id) + ' phải là ' + v[0]);
    v.forEach((x) => assert.ok(got.some((g) => fits(g, x)), id + ' thiếu ' + x));
  }
  // Giờ và phút: 0,4 giờ; các lỗi đổi theo hệ 100, đọc thẳng số 4, lấy 60 : 4.
  assert.deepEqual(nums(right('p6-tm-convert-de1')), [2, Math.round(0.4 * 60)]);
  assert.deepEqual(texts('p6-tm-convert-de1').map((s) => nums(s)[1]).sort((a, b) => a - b), [4, 60 / 4, 24, 40]);
  // Bấm Start chậm 0,6 s
  const late = texts('p6-tm-measure-de2').map((s) => nums(s)[0]);
  near(nums(right('p6-tm-measure-de2'))[0], 11.3 + 0.6, 'bấm chậm', 1e-9);
  [11.3 - 0.6, 11.3].forEach((x) => assert.ok(late.some((g) => Math.abs(g - x) < 1e-9), 'thiếu ' + x));
  // Kính lúp: số nhỏ nhất đủ dài 15 mm, và chỉ một kính đủ
  assert.deepEqual(texts('p6-mm-magnifier-de2').filter((s) => 2 * nums(s)[0] >= 15), [right('p6-mm-magnifier-de2')]);
  // Trọng lượng 6 N
  const kg = texts('p6-wg-compute-de1').map((s) => [s, nums(s)[0] / (/ g$/.test(s) ? 1000 : 1)]);
  assert.deepEqual(kg.filter((x) => Math.abs(x[1] * 10 - 6) < 1e-9).map((x) => x[0]), [right('p6-wg-compute-de1')]);
  // Trên Mặt Trăng: vật nặng nhất còn dưới 5 N
  const moon = texts('p6-wg-compute-de2').filter((s) => nums(s)[0] * 1.6 <= 5).sort((a, b) => nums(b)[0] - nums(a)[0]);
  assert.equal(moon[0], right('p6-wg-compute-de2'));
  assert.match(byId['p6-wg-compute-de2'].explain.vi, /0,8 N;.*3,2 N;.*4,8 N;.*6,4 N/);
});

test('câu chọn theo bảng: tính lại từ số in trong hình', () => {
  const field = { 'Cá chép đẻ trứng': 'Sinh học', 'Động đất': 'Khoa học Trái Đất', 'Đường sao chổi': 'Thiên văn học', 'Chất trong gỉ sắt': 'Hoá học' };
  assert.deepEqual(rows('p6-is-science-de2').filter((r) => field[r[1]] !== r[2]).map((r) => 'Dòng ' + r[0]), [right('p6-is-science-de2')]);

  assert.deepEqual(rows('p6-is-safety-de2').filter((r) => r[1] === 'Đã đeo' && r[2] === 'Gọn' && r[3] === 'Đã cất xa').map((r) => 'Nhóm ' + r[0]), [right('p6-is-safety-de2')]);

  const mm = (s) => nums(s)[0] * (/ m$/.test(s) ? 1000 : / cm$/.test(s) ? 10 : 1);
  assert.deepEqual(rows('p6-ms-tool-de2').filter((r) => mm(r[1]) >= 2600 && mm(r[2]) <= 1).map((r) => 'Thước ' + r[0]), [right('p6-ms-tool-de2')]);

  const sec = rows('p6-tm-convert-de2').map((r) => { const n = nums(r[1]); return [r[0], n.length === 2 ? n[0] * 60 + n[1] : / phút$/.test(r[1]) ? n[0] * 60 : n[0]]; });
  assert.deepEqual(sec.map((x) => Math.round(x[1])), [95, 100, 96, 90]);
  assert.equal([...sec].sort((a, b) => a[1] - b[1])[0][0], right('p6-tm-convert-de2'));

  assert.deepEqual(rows('p6-fd-friction-de1').filter((r) => r[2] === 'Trượt đi').map((r) => 'Chỉ lần ' + r[0]), [right('p6-fd-friction-de1')]);

  // Hai lần kéo chỉ khác nhau ở mũi
  const F = rows('p6-fd-drag-de2');
  assert.deepEqual(texts('p6-fd-drag-de2').filter((s) => { const [a, b] = nums(s).map((n) => F[n - 1]); return a[1] !== b[1] && a[2] === b[2] && a[3] === b[3]; }), [right('p6-fd-drag-de2')]);

  const waste = rows('p6-es-renew-de2').map((r) => [r[0], r[1] - r[2]]);
  assert.deepEqual(waste.map((x) => x[1]), [2, 7, 3, 4]);
  assert.equal([...waste].sort((a, b) => b[1] - a[1])[0][0], right('p6-es-renew-de2'));

  assert.deepEqual(rows('p6-ss-system-de2').filter((r) => nums(r[1])[0] < 1).map((r) => 'Hành tinh ' + r[0]), [right('p6-ss-system-de2')]);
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
      if (VI.test(m[6])) assert.equal(m[2], 'vi', q.id + ' thiếu bản tiếng Anh: ' + m[6]);
    });
    assert.equal((s.match(/class="vi"/g) || []).length, (s.match(/class="en( en-swap)?"/g) || []).length, q.id);
    assert.ok(q.figure.alt.vi && q.figure.alt.en && !VI.test(q.figure.alt.en), q.id);
  });
});

test('hình và mô tả không ghi đáp án', () => {
  const hidden = { 'p6-is-science-de2': ['Thiên văn'], 'p6-is-safety-de1': ['điện'], 'p6-is-safety-de2': ['an toàn'], 'p6-mm-magnifier-de1': ['kính lúp'], 'p6-ms-tool-de1': ['200', 'ĐCNN'],
    'p6-ms-read-de1': ['8,5', '5,5'], 'p6-ms-read-de2': ['36', '2 °C', '1 °C'], 'p6-tm-convert-de2': ['90'], 'p6-tm-measure-de1': ['164', '44'], 'p6-sp-force-de2': ['chậm'], 'p6-sp-scale-de1': ['15 N'],
    'p6-sp-scale-de2': ['12 cm', '3 cm'], 'p6-wg-concepts-de2': ['lực hút'], 'p6-fd-friction-de1': ['ma sát'], 'p6-fd-drag-de1': ['cản', 'chậm'], 'p6-es-convert-de2': ['25 J'], 'p6-mn-light-de2': ['sai'],
    'p6-mn-phases-de1': ['đầu tháng', 'tròn'], 'p6-mn-apply-de1': ['Không Trăng', 'tối'], 'p6-em-ratio-de1': ['0,27'], 'p6-em-model-de1': ['120', 'gần'], 'p6-ss-sun-de1': ['tây'], 'p6-sn-find-de2': ['chỉ đường'], 'p6-sn-height-de2': ['nam'] };
  for (const [id, words] of Object.entries(hidden)) {
    const seen = [...svg(id).matchAll(/<text[^>]*>([^<]*)</g)].map((m) => m[1]).join(' | ') + ' | ' + byId[id].figure.alt.vi;
    words.forEach((w) => assert.ok(!seen.includes(w), id + ' lộ "' + w + '"'));
  }
});

test('đo hình: kính, chữ L, mặt cân, thước, nhiệt kế, đồng hồ', () => {
  // Bề dày tấm kính ở đầu trên, giữa, đầu dưới
  const lens = [1, 2, 3, 4].map((n) => { const p = points('p6-mm-magnifier-de1', 'lens' + n); return [0, 10, 20].map((k) => p[41 - k][0] - p[k][0]); });
  assert.deepEqual(lens.map((w, i) => (w[1] > w[0] && w[1] > w[2] ? 'Tấm ' + (i + 1) : '')).filter(Boolean), [right('p6-mm-magnifier-de1')]);

  const shape = (n) => { const p = points('p6-mm-microscope-de1', n); return [p[2][0] - p[1][0], p[1][1] - p[0][1]]; }, L = shape('slide');
  assert.deepEqual([1, 2, 3, 4].filter((n) => { const v = shape('view' + n); return v[0] === -L[0] && v[1] === -L[1]; }).map((n) => 'Hình ' + n), [right('p6-mm-microscope-de1')]);

  const major = parts('p6-ms-tool-de1', 'major').length, minor = parts('p6-ms-tool-de1', 'minor').length, spaces = (major + minor - 1) / (major - 1);
  assert.equal(right('p6-ms-tool-de1'), 'GHĐ ' + (major - 1) + ' kg, ĐCNN ' + 1000 / spaces + ' g');

  const tick = (c) => part('p6-ms-read-de1', 'cm' + c).x1, key = part('p6-ms-read-de1', 'key');
  near(key.x, tick(3), 'đầu trái', 0.01); near(key.x + key.width, tick(8.5), 'đầu phải', 0.01);
  for (let c = 0; c <= 10; c += 0.5) near(tick(c), tick(0) + 35 * c, 'vạch ' + c, 0.01);

  const y = [0, 1, 2, 3, 4, 5].map((k) => part('p6-ms-read-de2', 'mark' + k).y1), T = 40 - (part('p6-ms-read-de2', 'liquid').y - y[0]) / (y[5] - y[0]) * 10;
  near(T, 36, 'nhiệt độ', 0.01); y.slice(1).forEach((v, i) => near(v - y[i], y[1] - y[0], 'vạch đều', 0.01));
  assert.match(byId['p6-ms-read-de2'].explain.vi, /= 36 \(°C\)/); assert.match(byId['p6-ms-read-de2'].prompt.vi, new RegExp(30 + 3 * 1 + ' °C'));

  const id = 'p6-tm-measure-de1', s = clock(part(id, 'sec')) / 6, m = clock(part(id, 'min')) / 24;
  assert.equal(parts(id, 'secTick').length, 60); assert.equal(parts(id, 'minTick').length, 15);
  near(s, 44, 'kim giây', 0.05); near(m, 2 + 44 / 60, 'kim phút', 0.01);
  assert.equal(nums(right(id))[0], Math.floor(m) * 60 + Math.round(s));
});

test('đo hình: lực, lò xo, dù, thanh năng lượng', () => {
  const x = parts('p6-sp-force-de2', 'ball').map((b) => b.cx), gaps = x.slice(1).map((v, i) => v - x[i]);
  gaps.slice(1).forEach((g, i) => assert.ok(g < gaps[i], 'các chỗ sát dần')); assert.equal(right('p6-sp-force-de2'), 'Làm viên bi chậm lại');

  const g = 'p6-sp-scale-de1', cell = parts(g, 'v')[1].x1 - parts(g, 'v')[0].x1, u = part(g, 'unit');
  near(u.x2 - u.x1, cell, 'tỉ xích bằng 1 ô', 0.01); near(parts(g, 'h')[1].y1 - parts(g, 'h')[0].y1, cell, 'ô vuông', 0.01);
  const ok = [1, 2, 3, 4].filter((n) => { const v = vec(g, 'F' + n); return v[1] === v[3] && v[2] < v[0] && Math.abs((v[0] - v[2]) / cell * 5 - 15) < 0.01; });
  assert.deepEqual(ok.map((n) => 'Mũi tên ' + n), [right(g)]);

  const bar = part('p6-sp-scale-de2', 'bar'), top = bar.y + bar.height;
  [15, 18].forEach((c) => { const p = points('p6-sp-scale-de2', 'spring' + c); near((p[p.length - 1][1] - top) / c, 8, 'lò xo ' + c, 0.01); });
  assert.equal(parts('p6-sp-scale-de2', 'load15').length, 1); assert.equal(parts('p6-sp-scale-de2', 'load18').length, 2);

  const w = 'p6-wg-concepts-de2', a = [1, 2, 3, 4].map((n) => vec(w, 'a' + n)), ball = part(w, 'ball');
  a.forEach((v) => { near(v[0], ball.cx, 'gốc ở bóng', 0.01); near(Math.hypot(v[2] - v[0], v[3] - v[1]), 62, 'bốn mũi tên bằng nhau', 0.05); });
  assert.deepEqual(a.map((v, i) => (Math.abs(v[2] - v[0]) < 0.01 && v[3] > v[1] ? 'Mũi tên ' + (i + 1) : '')).filter(Boolean), [right(w)]);

  assert.ok(part('p6-fd-drag-de1', 'big')['data-r'] > part('p6-fd-drag-de1', 'small')['data-r']);
  const pk = parts('p6-fd-drag-de1', 'pack'); assert.deepEqual([pk[0].y, pk[0].width, pk[0].height], [pk[1].y, pk[1].width, pk[1].height]);

  [160, 65, 25].forEach((J, i) => near(part('p6-es-convert-de2', 'part' + (i + 1)).width, J * 1.4, 'phần ' + J, 0.01));
});

test('đo hình: Mặt Trăng, mô hình, bầu trời', () => {
  const m = 'p6-mn-light-de2', E = part(m, 'earth');
  parts(m, 'ray').forEach((r) => { const v = r['data-v'].split(' ').map(Number); assert.ok(v[2] < v[0] && v[1] === v[3], 'nắng từ bên phải'); });
  [1, 2, 3, 4].forEach((n) => { const p = part(m, 'moon' + n); near(Math.hypot(p.cx - E.cx, p.cy - E.cy), 86, 'trên quỹ đạo', 0.01); });
  assert.deepEqual([1, 2, 3, 4].filter((n) => part(m, 'lit' + n)['data-side'] !== 1).map((n) => 'Số ' + n), [right(m)]);

  const lit = part('p6-mn-phases-de1', 'lit'), disc = part('p6-mn-phases-de1', 'disc');
  assert.equal(lit['data-r'], disc.r); assert.match(lit.d, /^M200 32 A56 56 0 0 1 200 144 A36 56 0 0 0 200 32 Z$/);
  assert.ok((1 - lit['data-rx'] / disc.r) / 2 < 0.25, 'khuyết mảnh');

  const you = part('p6-mn-apply-de1', 'you'), ball = part('p6-mn-apply-de1', 'ball'), lamp = part('p6-mn-apply-de1', 'lamp');
  assert.ok(you.cx < ball.cx && ball.cx < lamp.cx && you.cy === ball.cy && ball.cy === lamp.cy, 'thẳng hàng, bóng ở giữa');

  const ratio = [1, 2, 3, 4].map((n) => part('p6-em-ratio-de1', 'moon' + n).r / part('p6-em-ratio-de1', 'earth' + n).r);
  assert.deepEqual(ratio.map((r) => +r.toFixed(3)), [0.5, 0.8, 0.27, 0.1]);
  assert.equal(right('p6-em-ratio-de1'), 'Cặp ' + (ratio.findIndex((r) => Math.abs(r - 3474 / 12742) < 0.01) + 1));

  const e = part('p6-em-model-de1', 'earth'), o = part('p6-em-model-de1', 'moon'), cm = e.r * 2 / 4;
  near(o.r * 2 / cm, 1, 'Mặt Trăng 1 cm', 0.01); near((o.cx - e.cx) / cm, 8, 'cách 8 cm', 0.01);
  assert.ok(Math.abs(1 / 4 - 0.27) < 0.03 && 8 / 4 < 30); assert.match(right('p6-em-model-de1'), /^Kích thước gần đúng, khoảng cách quá gần/);

  assert.ok(part('p6-ss-sun-de1', 'sun').cx < part('p6-ss-sun-de1', 'trunk').x, 'Mặt Trời ở bên có nhãn phía đông'); assert.equal(right('p6-ss-sun-de1'), 'Phía tây');

  const stars = parts('p6-sn-find-de2', 'star'), cloud = parts('p6-sn-find-de2', 'cloud');
  assert.equal(stars.length, 4);
  stars.forEach((s) => cloud.forEach((c) => assert.ok(Math.hypot(s.cx - c.cx, s.cy - c.cy) > s.r + c.r, 'mây không che thân gáo')));

  const angle = (n) => { const l = part('p6-sn-height-de2', 'sight' + n); return Math.atan2(l.y1 - l.y2, l.x2 - l.x1) * 180 / Math.PI; };
  near(angle(1), 18, 'tối đầu', 0.05); near(angle(2), 12, 'ba tối sau', 0.05); assert.match(right('p6-sn-height-de2'), /^Về phía nam/);
});

test('an toàn: Mặt Trời, bóng đèn, điện, lửa, đi đêm đều có lời dặn', () => {
  const all = (id) => JSON.stringify([byId[id].explain.vi, ...byId[id].options.map((o) => o.feedback.vi)]);
  assert.match(all('p6-ss-sun-de1'), /không nhìn Mặt Trời/); assert.match(all('p6-mn-apply-de1'), /không nhìn thẳng vào bóng đèn/);
  assert.match(all('p6-is-safety-de1'), /hỏi thầy cô/); assert.match(all('p6-is-safety-de2'), /báo thầy cô/); assert.match(byId['p6-is-safety-de2'].prompt.vi, /thầy cô châm đèn/);
  assert.match(all('p6-mn-apply-de2'), /người lớn/);
});
