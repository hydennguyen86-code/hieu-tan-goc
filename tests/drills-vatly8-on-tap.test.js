/* Bộ luyện Vật lí 8 (drills/vatly8-on-tap.js): mỗi kĩ năng của 13 bài p8-… có 2 câu.
 * Kiểm khung, TÍNH LẠI đáp án và các phương án nhiễu bằng số, đo hình trên toạ độ SVG, cân vị trí và độ dài đáp án. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true, exams: true });
const KL = env.KL;
['js/skill-map.js', ...pathScripts(), 'drills/vatly8-on-tap.js'].forEach(env.run);
const SETS = KL.vatly8Drills;
const QS = SETS.flatMap((s) => s.questions);
const byId = Object.fromEntries(QS.map((q) => [q.id, q]));
const FIGS = QS.filter((q) => q.figure);
const VI = /[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ]/i;
// Các bài mà tệp này nhận phủ; môn có thêm bài mới thì bài đó thuộc tệp khác.
const LESSONS = ['p8-density', 'p8-pressure', 'p8-fluid-pressure', 'p8-buoyancy', 'p8-lever', 'p8-charges', 'p8-circuits', 'p8-current-effects',
  'p8-meters', 'p8-thermal-energy', 'p8-heat-transfer', 'p8-thermal-expansion', 'p8-bath-mix'];
const right = (id) => byId[id].options.find((o) => o.correct).text.vi;
const texts = (id) => byId[id].options.map((o) => o.text.vi);
const nums = (s) => (String(s).replace(/−/g, '-').replace(/(\d) (?=\d{3}(?!\d))/g, '$1').replace(/(\d),(\d)/g, '$1.$2').match(/-?\d+(?:\.\d+)?/g) || []).map(Number);
const near = (x, v, msg, tol = 0.6) => assert.ok(Math.abs(x - v) <= tol, msg + ': ' + x + ' phải là ' + v);
const svg = (id) => byId[id].figure.svg;

/* Đọc hình theo data-m */
const attrs = (s) => Object.fromEntries([...s.matchAll(/([\w-]+)="([^"]*)"/g)].map((m) => [m[1], isNaN(m[2]) || m[2] === '' ? m[2] : +m[2]]));
const parts = (id, name) => [...svg(id).matchAll(/<(?:line|rect|circle|g|polyline)([^>]*data-m="([^"]+)"[^>]*)>/g)].filter((m) => m[2] === name).map((m) => attrs(m[1]));
const part = (id, name) => { const p = parts(id, name); assert.equal(p.length, 1, id + ' ' + name); return p[0]; };
const vec = (id, name) => part(id, name)['data-v'].split(' ').map(Number);
const len = (v) => Math.hypot(v[2] - v[0], v[3] - v[1]);
/* Ô chữ của bảng ở tiếng Việt, theo hàng */
const cells = (id) => {
  const rows = {};
  [...svg(id).matchAll(/<text( class="(\w+)[^"]*")? x="([\d.]+)" y="([\d.]+)"[^>]*>([^<]*)</g)].filter((m) => m[2] !== 'en').forEach((m) => (rows[m[4]] = rows[m[4]] || []).push(m[5]));
  return Object.keys(rows).sort((a, b) => a - b).map((k) => rows[k]);
};

test('phủ đủ kĩ năng của 13 bài, mỗi kĩ năng một câu de1 và một câu de2, xem lại đúng bài', () => {
  const want = KL.today.SKILLS.filter((s) => LESSONS.includes(s.lesson)).map((s) => s.id).sort();
  assert.ok(want.length > 0);
  assert.deepEqual([...SETS.flatMap((s) => s.levels.map((l) => l.key))].sort(), [...want]);
  SETS.forEach((s) => {
    assert.match(s.id, /^vatly8-/);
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
      assert.ok(!/Con đã|—/.test(b.vi), q.id + ': ' + b.vi);
    });
    // Lời phản hồi của phương án sai không chép lại phương án đúng.
    q.options.filter((o) => !o.correct).forEach((o) => ['vi', 'en'].forEach((l) => {
      const a = q.options.find((x) => x.correct).text[l];
      assert.ok(!o.feedback[l].includes(a), q.id + ' lộ đáp án: ' + o.feedback[l]);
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
    'p8-dn-units-calc-de2': [1.4 * 250 + 150, 1.4 * 250, 250 + 150, 1.4 * (250 + 150)],
    'p8-dn-measure-de1': [126 / (55 - 40), 126 / 55, 126 / 40, 15 / 126],
    'p8-pr-calc-de1': [720 / (4 * 15 / 10000), 720 / (15 / 10000), 720 / 60, 720 / (60 / 100)],
    'p8-pr-calc-de2': [2500 * 400 / 10000, 2500 / 0.04, 2500 * 400, 2500 * 4],
    'p8-fp-liquid-de2': [1800 / 45 * 4, 1800 / 45, 1800 / 4, 4 * 45 / 1800],
    'p8-bu-force-de2': [500 - 10000 * 0.02, 10000 * 0.02, 500, 500 + 10000 * 0.02],
    'p8-bu-float-de2': [10000 * 0.3 - 1800, 10000 * 0.3, 10000 * 0.3 + 1800, 1800],
    'p8-ch-transfer-de1': [9 - 6, 6 - 9, 0, 9],
    'p8-me-values-de1': [240 / 1000, 220 / 1000, 240 / 100, 240],
    'p8-te-measure-de2': [(8300 - 800) / 5, 8300 / 5, (8300 + 800) / 5, 8300 - 800],
  };
  for (const [id, v] of Object.entries(T)) {
    const digits = (x) => (String(x).split('.')[1] || '').length;
    const got = texts(id).map((s) => nums(s)[0]), ok = nums(right(id))[0];
    near(ok, v[0], id, 1e-9);
    v.forEach((x) => assert.ok(got.some((g) => Math.abs(g - x) <= 0.5 * 10 ** -digits(g) + 1e-9), id + ' thiếu ' + x));
  }
});

test('câu chọn theo bảng: tính lại từ số in trong hình', () => {
  const density = cells('p8-dn-units-calc-de1').slice(1).map((r) => nums(r[2])[0] / nums(r[1])[0] * 1000);
  assert.deepEqual(density.map((d) => Math.abs(d - 1100) < 1e-6), [false, false, false, true]);
  assert.equal(right('p8-dn-units-calc-de1'), 'Chai 4');
  near(1000 * 330 / 300, 1100, 'chai 3 là bẫy lật ngược tỉ số', 1e-9);

  const p = cells('p8-pr-apply-de2').slice(1).map((r) => nums(r[1])[0] / nums(r[2])[0]);
  [45000, 24000, 37500, 40000].forEach((v, i) => near(p[i], v, 'xe ' + (i + 1), 1e-6));
  assert.deepEqual(p.map((x) => x <= 30000), [false, true, false, false]);
  assert.equal(right('p8-pr-apply-de2'), 'Xe 2');

  const gap = cells('p8-bm-real-de1').slice(1).map((r) => nums(r[1])[0] - nums(r[2])[0]);
  [1.2, 1.8, 1.1].forEach((v, i) => near(gap[i], v, 'chậu', 1e-9));
  assert.equal(right('p8-bm-real-de1'), 'Chậu B');

  const flask = cells('p8-ht-use-de2').slice(1).map((r) => r[1]);
  assert.deepEqual([...flask], ['2 lớp, khe có khí', '2 lớp, chân không', '1 lớp']);
  assert.equal(right('p8-ht-use-de2'), 'Bình 1 và bình 2');

  const effects = { 'Bàn là nóng lên': 'Nhiệt', 'Đèn LED sáng': 'Phát sáng', 'Đồng bám vào thìa': 'Hoá học', 'Cơ co giật': 'Sinh lí' };
  assert.deepEqual([...cells('p8-ce-effects-de1').slice(1)].filter((r) => effects[r[1]] !== r[2]).map((r) => 'Dòng ' + r[0]), [right('p8-ce-effects-de1')]);
});

test('câu suy luận có số: tính lại', () => {
  near(600 * 0.2 / 80, 1.5, 'lv-balance-de2', 1e-9); assert.match(byId['p8-lv-balance-de2'].explain.vi, /1,5 m/);
  assert.deepEqual([900, 1000, 1200].map((d) => 1100 < d), [false, false, true]); assert.equal(right('p8-bu-float-de1'), 'Chỉ trong nước muối');
  assert.ok(3 * (90 - 42) === 6 * (42 - 18)); assert.match(byId['p8-bm-balance-de2'].explain.vi, /t = 42 °C/);
  assert.equal((75 - 35) / (35 - 15), 2); assert.equal(right('p8-bm-balance-de1'), 'Gấp 2 lần');
  const mA = [...texts('p8-me-values-de2')].map((s) => [s, nums(s)[0] * (/ A$/.test(s) ? 1000 : 1)]);
  assert.deepEqual(mA.filter((x) => x[1] > 250).map((x) => x[0]), [right('p8-me-values-de2')]);
  assert.match(byId['p8-lv-moment-de2'].explain.vi, new RegExp('= ' + 40 * 0.2 + ' N·m'));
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
  const hidden = { 'p8-dn-units-calc-de1': ['1100', '1,1'], 'p8-dn-measure-de1': ['55', '15', '8,4'], 'p8-pr-apply-de2': ['24 000'], 'p8-ch-transfer-de1': ['+3', '3 electron'], 'p8-me-values-de1': ['240', '0,24'],
    'p8-lv-moment-de2': ['8 N', '0,2'], 'p8-lv-balance-de1': ['12'], 'p8-bm-real-de1': ['1,8'], 'p8-bm-balance-de1': ['gấp'], 'p8-cr-dir-de1': ['cực dương'], 'p8-cr-loop-de1': ['sáng'],
    'p8-me-connect-de1': ['nối tiếp', 'song song', 'ampe', 'vôn'], 'p8-ht-ways-de1': ['dẫn nhiệt', 'đối lưu', 'bức xạ'], 'p8-ch-force-de1': ['đẩy', 'hút', 'nhiễm điện'], 'p8-tx-use-de1': ['nở'], 'p8-te-internal-de1': ['nóng', 'nhanh'] };
  for (const [id, words] of Object.entries(hidden)) {
    const seen = [...svg(id).matchAll(/<text[^>]*>([^<]*)</g)].map((m) => m[1]).join(' | ') + ' | ' + byId[id].figure.alt.vi;
    words.forEach((w) => assert.ok(!seen.includes(w), id + ' lộ "' + w + '"'));
  }
});

test('đo hình cơ học: cân, bình chia độ, lực, moment, đòn bẩy', () => {
  const P = part('p8-dn-concept-de1', 'P'), Q = part('p8-dn-concept-de1', 'Q');
  assert.deepEqual([P.width, P.height], [Q.width, Q.height]); assert.ok(P.y > Q.y, 'đĩa P thấp hơn');

  const cyl = 'p8-dn-measure-de1', tick = (k) => parts(cyl, 'tick' + k)[0].y1;
  near(part(cyl, 'water40').y, tick(40), 'mực 40', 0.01); near(part(cyl, 'water55').y, tick(55), 'mực 55', 0.01);
  near((tick(40) - tick(60)) / 4, tick(40) - tick(45), 'vạch cách đều', 0.01);
  assert.ok(part(cyl, 'block').y > part(cyl, 'water55').y, 'khối chìm hẳn');

  const W = part('p8-pr-concept-de1', 'wall'), a = ['f1', 'f2', 'f3'].map((n) => vec('p8-pr-concept-de1', n));
  assert.equal(W.x1, W.x2); assert.equal(a[0][1], a[0][3]); assert.ok(a[1][0] !== a[1][2] && a[1][1] !== a[1][3]); assert.equal(a[2][0], a[2][2]);
  [a[0][2], a[1][2]].forEach((x) => near(x, W.x1, 'mũi tên chạm tường', 2.5));

  const c = parts('p8-pr-concept-de2', 'candle');
  near(c[1].height / c[0].height, 0.5, 'nến', 1e-9); assert.equal(c[0].width, c[1].width);

  const al = part('p8-bu-force-de1', 'al'), cu = part('p8-bu-force-de1', 'cu');
  near((al.width / cu.width) ** 3, 8900 / 2700, 'thể tích nhôm : đồng', 0.02);
  [900, 1000, 1200].forEach((d) => near(part('p8-bu-float-de1', 'bar' + d).height / d, 0.12, 'cột ' + d, 1e-6));
  assert.ok(part('p8-fp-air-de2', 'hole').cy < part('p8-fp-air-de2', 'water').y, 'lỗ nằm trên mặt nước');
  assert.ok(part('p8-fp-liquid-de1', 'large').width > part('p8-fp-liquid-de1', 'small').width);

  // Moment của ba lực bằng nhau: |r × F|
  const O = part('p8-lv-moment-de1', 'O'), F = ['F1', 'F2', 'F3'].map((n) => vec('p8-lv-moment-de1', n));
  F.forEach((v) => near(len(v), 72, 'ba lực bằng nhau', 0.01));
  const M = F.map((v) => Math.abs((v[0] - O.cx) * (v[3] - v[1]) - (v[1] - O.cy) * (v[2] - v[0])));
  assert.equal(M.indexOf(Math.max(...M)), 1); near(M[2], 0, 'giá F₃ qua O', 0.01); assert.equal(right('p8-lv-moment-de1'), 'Lực F₂');

  const rod = part('p8-lv-moment-de2', 'rod'), arm = part('p8-lv-moment-de2', 'arm'), f = vec('p8-lv-moment-de2', 'F');
  const L = (l) => Math.hypot(l.x2 - l.x1, l.y2 - l.y1);
  near(L(arm) / L(rod), 20 / 25, 'tỉ lệ 20 : 25', 0.005);
  near(((arm.x2 - arm.x1) * (f[2] - f[0]) + (arm.y2 - arm.y1) * (f[3] - f[1])) / L(arm) / len(f), 0, 'OH vuông góc với giá', 0.005);
  near(((f[2] - f[0]) * (arm.y2 - f[1]) - (f[3] - f[1]) * (arm.x2 - f[0])) / len(f), 0, 'H nằm trên giá', 0.5);

  const lv = 'p8-lv-balance-de1', step = part(lv, 'R1').x1 - 200;
  for (let k = 1; k <= 6; k++) { near(part(lv, 'R' + k).x1 - 200, k * step, 'R' + k, 0.01); near(200 - part(lv, 'L' + k).x1, k * step, 'L' + k, 0.01); }
  near(200 - part(lv, 'hang').x1, 4 * step, 'treo ở vạch 4', 0.01);
  assert.equal(right(lv), 'Vạch ' + parts(lv, 'left').length * 4 / parts(lv, 'right').length);
});

test('đo hình điện: điện tích, dây treo, mạch, chiều dòng điện, mặt đồng hồ', () => {
  const n = (k) => parts('p8-ch-transfer-de1', k).length;
  assert.deepEqual([n('plus0'), n('minus0'), n('plus1'), n('minus1')], [6, 6, 6, 9]); assert.equal(right('p8-ch-transfer-de1'), '+' + (n('minus1') - n('minus0')));

  const T = ['a1', 'a2', 'b1', 'b2'].map((k) => part('p8-ch-force-de1', k));
  T.forEach((l) => near(Math.hypot(l.x2 - l.x1, l.y2 - l.y1), 112, 'dây dài bằng nhau', 0.05));
  assert.ok(T[1].x2 - T[0].x2 > T[1].x1 - T[0].x1, 'hình 1 đẩy nhau'); assert.ok(T[3].x2 - T[2].x2 < T[3].x1 - T[2].x1, 'hình 2 hút nhau');

  const chunk = svg('p8-cr-loop-de1').split(/data-m="circuit/).slice(1);
  const lit = chunk.filter((s) => s.includes('data-m="plus"') && s.includes('data-m="closed"') && !s.includes('data-m="cut"') && s.includes('data-m="bulb"')).map((s) => 'Sơ đồ ' + s[0]);
  assert.equal(chunk.length, 4); assert.deepEqual([...lit], [right('p8-cr-loop-de1')]);

  const plus = part('p8-cr-dir-de1', 'plus'), minus = part('p8-cr-dir-de1', 'minus');
  assert.ok(plus.y2 - plus.y1 > minus.y2 - minus.y1 && plus['stroke-width'] < minus['stroke-width']);
  assert.ok(plus.x1 < minus.x1, 'cực dương ở bên trái nên dòng điện đi xuống ở cạnh trái');
  const up = vec('p8-cr-dir-de1', 'arrow1'), down = vec('p8-cr-dir-de1', 'arrow2');
  assert.ok(up[3] < up[1] && down[3] > down[1]); assert.match(right('p8-cr-dir-de1'), /^Mũi tên 2, đi ra từ vạch dài/);

  const e = parts('p8-cr-dir-de2', 'e').map((x) => x['data-v'].split(' ').map(Number)), wire = part('p8-cr-dir-de2', 'wire');
  e.forEach((v) => assert.ok(v[2] < v[0] && v[1] === v[3] && v[2] > wire.x)); assert.match(right('p8-cr-dir-de2'), /^Dòng điện sang phải, đầu trái nối cực dương/);

  [[15, 85], [45, 55]].forEach(([l, h]) => { near(part('p8-ce-use-de2', 'light' + l).width, l * 3, 'ánh sáng', 0.01); near(part('p8-ce-use-de2', 'heat' + h).width, h * 3, 'nhiệt', 0.01); });

  const X = part('p8-me-connect-de1', 'X'), Y = part('p8-me-connect-de1', 'Y'), node = parts('p8-me-connect-de1', 'node'), bulb = part('p8-me-connect-de1', 'bulb');
  assert.equal(X.cx, 340); assert.ok(node[0].cx < bulb.cx && bulb.cx < node[1].cx && Y.cy > node[0].cy && X.cx > node[1].cx, 'Y mắc vào hai đầu đèn, X nằm trên vòng chính');

  const dial = 'p8-me-values-de1', deg = (x, y) => Math.atan2(196 - y, x - 200) * 180 / Math.PI;
  const tk = parts(dial, 'tick').map((l) => deg(l.x1, l.y1)), needle = part(dial, 'needle'), at = deg(needle.x2, needle.y2);
  assert.equal(tk.length, 16); tk.slice(1).forEach((d, i) => near(tk[i] - d, 8, 'vạch cách đều', 0.05));
  near((tk[0] - at) / (tk[0] - tk[15]) * 300, 240, 'số chỉ của kim (mA)', 0.3);
});

test('đo hình nhiệt: phân tử, đồ thị, mực chất lỏng, băng kép, thang nhiệt độ', () => {
  const v = (k) => parts('p8-te-internal-de1', k).map((x) => len(x['data-v'].split(' ').map(Number)));
  assert.equal(v('slow').length, v('fast').length); assert.ok(Math.min(...v('fast')) > Math.max(...v('slow')) * 1.5);

  const g = 'p8-te-measure-de1', l1 = part(g, 'line1'), l2 = part(g, 'line2'), J = (x) => (x - 72) / 70 * 3000, dT = (y) => (220 - y) / 36 * 5;
  near(J(l1.x2), 12000, 'J', 0.01); near(J(l2.x2), 12000, 'J', 0.01); near(dT(l1.y2), 20, 'bình 1', 0.01); near(dT(l2.y2), 10, 'bình 2', 0.01);
  assert.match(right(g), /^Bình 2/);

  const line = part('p8-tx-rule-de1', 'start').y1, rise = [0, 1, 2].map((i) => line - part('p8-tx-rule-de1', 'col' + i).y);
  assert.ok(rise[0] > 0 && rise[0] < rise[1] && rise[1] < rise[2]);

  const pts = part('p8-tx-rule-de2', 'curve').points.split(' ').map((p) => p.split(',').map(Number)), V = pts.map((p) => 1000 + (210 - p[1]) / 700);
  assert.equal(pts.length, 9); assert.equal(V.indexOf(Math.min(...V)), 4, 'nhỏ nhất ở 4 °C');
  [1000.16, 1000.10, 1000.06, 1000.04, 1000.03, 1000.04, 1000.06, 1000.10, 1000.15].forEach((x, i) => near(V[i], x, i + ' °C', 0.001));

  const arc = (k) => part('p8-tx-use-de1', k).points.split(' ').map((p) => p.split(',').map(Number)), size = (p) => p.slice(1).reduce((s, q, i) => s + Math.hypot(q[0] - p[i][0], q[1] - p[i][1]), 0);
  const X = arc('X'), Y = arc('Y'), end = Y[Y.length - 1], C = part('p8-tx-use-de1', 'contact');
  assert.ok(size(X) > size(Y) && X[0][1] < Y[0][1] && end[1] > Y[0][1], 'X ở ngoài, dài hơn, băng kép cong xuống');
  assert.ok(end[0] > C.x && end[0] < C.x + C.width && Math.abs(C.y - end[1]) <= 8, 'đầu băng kép chạm tiếp điểm');

  const x = (k) => part('p8-bm-balance-de1', 'T' + k).cx;
  near((x(75) - x(35)) / (x(35) - x(15)), 2, 'tỉ lệ thang', 1e-6);
});

test('an toàn: điện lưới, nước nóng, bếp than, hoá chất đều có lời dặn', () => {
  const all = (id) => JSON.stringify([byId[id].explain.vi, ...byId[id].options.map((o) => o.feedback.vi)]);
  assert.match(all('p8-ce-use-de1'), /người lớn/i); assert.match(all('p8-ce-use-de1'), /220 V/); assert.match(right('p8-ce-use-de1'), /người lớn/);
  assert.match(all('p8-ce-effects-de2'), /chỉ thợ và thầy cô/); assert.match(all('p8-ch-force-de2'), /thợ được đào tạo/); assert.match(all('p8-tx-use-de2'), /chỉ thợ điện/);
  assert.match(all('p8-ht-ways-de1'), /không chạm vào bếp/); assert.match(all('p8-bm-balance-de2'), /Người lớn/); assert.match(all('p8-bm-real-de2'), /37–38 °C/);
  assert.match(all('p8-me-connect-de2'), /chỉ dùng pin/);
});
