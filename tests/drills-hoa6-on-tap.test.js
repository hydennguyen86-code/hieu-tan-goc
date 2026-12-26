/* Bộ luyện Hoá học 6 (drills/hoa6-on-tap.js): mỗi kĩ năng của các bài c6-… có 2 câu.
 * Kiểm khung, TÍNH LẠI đáp án và các phương án nhiễu bằng số, đo hình trên toạ độ SVG, cân vị trí và độ dài đáp án. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true, exams: true });
const KL = env.KL;
['js/skill-map.js', ...pathScripts(), 'drills/hoa6-on-tap.js'].forEach(env.run);
const SETS = KL.hoa6OnTapDrills;
const QS = SETS.flatMap((s) => s.questions);
const byId = Object.fromEntries(QS.map((q) => [q.id, q]));
const FIGS = QS.filter((q) => q.figure);
const VI = /[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ]/i;
// Các bài mà tệp này nhận phủ; môn có thêm bài mới thì bài đó thuộc tệp khác.
const LESSONS = ['c6-substances', 'c6-states', 'c6-oxygen-air', 'c6-materials', 'c6-fuels-food', 'c6-mixtures', 'c6-separation'];
const right = (id) => byId[id].options.find((o) => o.correct).text.vi;
const texts = (id) => [...byId[id].options].map((o) => o.text.vi);
const nums = (s) => (String(s).replace(/−/g, '-').replace(/(\d),(\d)/g, '$1.$2').match(/-?\d+(?:\.\d+)?/g) || []).map(Number);
const near = (x, v, msg, tol = 0.02) => assert.ok(Math.abs(x - v) <= tol, msg + ': ' + x + ' phải là ' + v);
const svg = (id) => byId[id].figure.svg;

/* Đọc hình theo data-m */
const attrs = (s) => Object.fromEntries([...s.matchAll(/([\w-]+)="([^"]*)"/g)].map((m) => [m[1], isNaN(m[2]) || m[2] === '' ? m[2] : +m[2]]));
const parts = (id, name) => [...svg(id).matchAll(/<(?:line|rect|circle|g|polyline|polygon|path)([^>]*data-m="([^"]+)"[^>]*)>/g)].filter((m) => m[2] === name).map((m) => attrs(m[1]));
const part = (id, name) => { const p = parts(id, name); assert.equal(p.length, 1, id + ' ' + name); return p[0]; };
const points = (id, name) => part(id, name).points.split(' ').map((p) => p.split(',').map(Number));
const labels = (id) => [...svg(id).matchAll(/<text( class="(\w+)[^"]*")? x="([\d.]+)" y="([\d.]+)"[^>]*>([^<]*)</g)].filter((m) => m[2] !== 'en').map((m) => ({ x: +m[3], y: +m[4], s: m[5] }));
/* Ô chữ của bảng ở tiếng Việt, theo hàng (bỏ hàng tiêu đề) */
const rows = (id) => {
  const r = {};
  labels(id).forEach((c) => (r[c.y] = r[c.y] || []).push(c.s));
  return Object.keys(r).sort((a, b) => a - b).map((k) => r[k]).slice(1);
};
const only = (id, prefix, keep) => assert.deepEqual(rows(id).filter(keep).map((r) => prefix + r[0]), [right(id)], id);
/* Đọc điểm của đồ thị theo số in trên hai trục: nhãn trục đứng căn phải ở x = 48, nhãn trục ngang ở cùng một hàng */
const readCurve = (id, name) => {
  const L = labels(id).filter((l) => /^\d+$/.test(l.s)), ys = L.filter((l) => l.x === 48), xs = L.filter((l) => l.x !== 48);
  const fit = (a, b, u, v) => (p) => u + (p - a) * (v - u) / (b - a), X = xs[xs.length - 1], Y = ys[ys.length - 1];
  const fx = fit(xs[0].x, X.x, +xs[0].s, +X.s), fy = fit(ys[0].y - 7, Y.y - 7, +ys[0].s, +Y.s);
  xs.forEach((l) => near(fx(l.x), +l.s, id + ' vạch ngang ' + l.s)); ys.forEach((l) => near(fy(l.y - 7), +l.s, id + ' vạch đứng ' + l.s));
  return points(id, name).map(([a, b]) => [Math.round(fx(a) * 10) / 10, Math.round(fy(b) * 10) / 10]);
};

test('phủ đủ kĩ năng c6-…, mỗi kĩ năng một câu de1 và một câu de2, xem lại đúng bài', () => {
  const want = KL.today.SKILLS.filter((s) => LESSONS.includes(s.lesson)).map((s) => s.id).sort();
  assert.ok(want.length > 0);
  assert.deepEqual([...SETS.flatMap((s) => s.levels.map((l) => l.key))].sort(), [...want]);
  SETS.forEach((s) => {
    assert.match(s.id, /^hoa6-/);
    assert.match(s.title.vi, /^Hoá học 6 · /); assert.match(s.title.en, /^Chemistry 6 · /);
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

test('câu tính: đọc số trong đề, tính lại đáp án đúng và từng phương án nhiễu', () => {
  const [N, O] = nums(byId['c6-ox-comp-de2'].prompt.vi), pct = [O / (N + O) * 100, O, O / N * 100, N / (N + O) * 100].map(Math.round);
  assert.deepEqual(texts('c6-ox-comp-de2').map((s) => nums(s)[0]), pct);
  texts('c6-ox-comp-de2').forEach((s) => assert.equal(/cao hơn$/.test(s), nums(s)[0] > 21, s));
  assert.equal(nums(right('c6-ox-comp-de2'))[0], pct[0]);

  const [all, sand, salt] = nums(byId['c6-sp-methods-de2'].prompt.vi);
  assert.deepEqual(texts('c6-sp-methods-de2').map((s) => nums(s)[0]), [all - salt, all - sand, all - sand - salt, sand + salt]);
  assert.equal(nums(right('c6-sp-methods-de2'))[0], all - sand - salt);
});

test('câu chọn theo bảng: tính lại từ số và chữ in trong hình', () => {
  only('c6-sb-objects-de2', 'Vật ', (r) => r[1] === 'Không' && r[3] === 'Không');
  only('c6-st-change-de2', 'Chất ', (r) => nums(r[1])[0] < 30 && nums(r[2])[0] > 30);
  assert.match(byId['c6-st-change-de2'].prompt.vi, /30 °C/);
  only('c6-mt-materials-de1', 'Vật liệu ', (r) => r[1] === 'Không' && r[2] === 'Không');
  only('c6-mt-materials-de2', 'Dây ', (r) => { const [a, b, c] = r.slice(1).map((s) => nums(s)[0]); return b - a >= 5 && c === a; });
  only('c6-mx-kinds-de2', 'Mẫu ', (r) => nums(r[1])[0] === 100 && nums(r[2])[0] === 0);

  const D = rows('c6-st-apply-de2'); // hai đĩa chỉ khác nhau ở quạt
  assert.deepEqual(texts('c6-st-apply-de2').filter((s) => { const [a, b] = nums(s).map((n) => D[n - 1]); return a[1] === b[1] && a[2] === b[2] && a[3] !== b[3]; }), [right('c6-st-apply-de2')]);

  const F = rows('c6-ff-food-de1').map((r) => [r[0], ...r.slice(1).map((s) => nums(s)[0])]);
  F.forEach((r) => assert.ok(r[1] + r[2] + r[3] <= 100, 'không quá 100 g'));
  assert.equal('Món ' + [...F].sort((a, b) => b[1] - a[1])[0][0], right('c6-ff-food-de1'));

  // Trong bảng còn hai loại ô "?": tính tan của V và nhiệt độ nóng chảy; cách của Hà chỉ cần tính tan
  const U = rows('c6-sp-choose-de2');
  assert.deepEqual(U.filter((r) => r.includes('?')).map((r) => r.join(' ')), ['Tan trong nước Có ?', 'Nóng chảy ở ? ?']);
  assert.match(right('c6-sp-choose-de2'), /^Chất V có tan trong nước/);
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
  const hidden = { 'c6-sb-objects-de2': ['tự nhiên', 'không sống'], 'c6-st-props-de1': ['khí', 'lỏng', 'rắn'], 'c6-st-change-de1': ['đông đặc', 'rắn'], 'c6-st-change-de2': ['thể lỏng'], 'c6-ox-comp-de1': ['78', '21%'],
    'c6-ox-role-de2': ['hô hấp'], 'c6-ox-apply-de2': ['xe'], 'c6-mt-materials-de2': ['đàn hồi', '12'], 'c6-mt-raw-de2': ['ít nhất'], 'c6-ff-food-de1': ['lương thực'], 'c6-mx-kinds-de1': ['huyền phù', 'nhũ tương', 'dung dịch'],
    'c6-mx-kinds-de2': ['tinh khiết'], 'c6-sp-methods-de1': ['lắng', 'lọc'] };
  for (const [id, words] of Object.entries(hidden)) {
    const seen = (labels(id).map((l) => l.s).join(' | ') + ' | ' + byId[id].figure.alt.vi).toLowerCase();
    words.forEach((w) => assert.ok(!seen.includes(w), id + ' lộ "' + w + '"'));
  }
});

test('đo hình: ba hộp, bốn vòng phóng to, hai bể', () => {
  const id = 'c6-st-props-de1', state = {};
  ['X', 'Y', 'Z'].forEach((n) => {
    const a = part(id, 'before' + n), b = part(id, 'after' + n), box = part(id, 'box' + n);
    near(b.y + b.height, box.y + box.height, 'nằm ở đáy hộp');
    if (b.width === box.width && b.height === box.height) { state[n] = 'khí'; return; }
    near(b.width * b.height, a.width * a.height, 'thể tích ' + n + ' không đổi');
    state[n] = b.width === a.width ? 'rắn' : 'lỏng';
    if (state[n] === 'lỏng') assert.equal(b.width, box.width);
  });
  assert.equal(['X', 'Y', 'Z'].map((n) => n + ' ' + state[n]).join(', '), right(id));

  const k = 'c6-mx-kinds-de1', reds = [1, 2, 3, 4].map((n) => parts(k, 'dot' + n).filter((d) => d.fill === '#dc2626').length);
  assert.ok(reds[0] >= 4); assert.deepEqual(reds.slice(1), [0, 0, 0]);
  assert.deepEqual([1, 2, 3, 4].filter((n) => parts(k, 'solid' + n).length).map((n) => 'Cốc ' + n), [right(k)]);
  assert.deepEqual([1, 2, 3, 4].filter((n) => parts(k, 'drop' + n).length), [3]);
  [1, 2, 3, 4].forEach((n) => { const L = part(k, 'lens' + n); [...parts(k, 'dot' + n), ...parts(k, 'drop' + n)].forEach((d) => assert.ok(Math.hypot(d.cx - L.cx, d.cy - L.cy) + d.r < L.r, 'trong vòng')); });

  const w = 'c6-sp-methods-de1', t1 = part(w, 'tank1'), mud = part(w, 'mud'), t2 = part(w, 'tank2'), sand = part(w, 'sand');
  near(mud.y + mud.height, t1.y + t1.height, 'bùn ở đáy'); assert.equal(sand.width, t2.width, 'cát chắn hết bể');
  assert.ok(sand.y + sand.height < t2.y + t2.height); parts(w, 'speck2').forEach((p) => assert.ok(p.cy + p.r < sand.y, 'hạt bùn chỉ ở trên lớp cát'));
  assert.equal(right(w), 'Bể 1 lắng, bể 2 lọc');
});

test('đo hình: thanh và cột', () => {
  const bars = [1, 2, 3, 4].map((n) => 'NOK'.split('').map((g) => part('c6-ox-comp-de1', 'b' + n + g).width)).map((b) => { const s = b[0] + b[1] + b[2]; return b.map((v) => Math.round(v / s * 100)); });
  assert.deepEqual(bars.map((b, i) => (b.join(' ') === '78 21 1' ? 'Thanh ' + (i + 1) : '')).filter(Boolean), [right('c6-ox-comp-de1')]);

  const r = 'c6-mt-raw-de2', L = labels(r).filter((l) => /^\d+$/.test(l.s)), k = part(r, 'newA').width / 60;
  const plants = ['A', 'B', 'C', 'D'].map((n) => { const v = ['new', 'old'].map((p) => { const b = part(r, p + n), t = L.find((l) => Math.abs(l.x - b.x - b.width / 2) < 0.02 && l.y > b.y && l.y < b.y + b.height); near(b.width, +t.s * k, 'thanh ' + n); return +t.s; }); return [n, ...v]; });
  const least = (f) => [...plants].sort((a, b) => f(a) - f(b))[0][0];
  assert.equal('Xưởng ' + least((p) => p[1]), right(r));
  assert.equal(least((p) => p[1] + p[2]), 'D'); assert.equal(least((p) => -p[2]), 'A');
  assert.match(byId[r].explain.vi, new RegExp(plants.map((p) => p[0] + ' ' + p[1] + ' tấn').join(', ')));

  const d = 'c6-ox-apply-de2', y = labels(d).filter((l) => l.x === 48), px = (y[0].y - y[4].y) / 80;
  const dust = [6, 7, 9, 11, 14].map((h) => [h, Math.round(part(d, 'h' + h).height / px)]);
  assert.deepEqual(dust.map((x) => x[1]), nums(byId[d].figure.alt.vi).filter((_, i) => i % 2));
  assert.deepEqual([...dust].sort((a, b) => b[1] - a[1]).slice(0, 2).map((x) => x[0]), nums(byId[d].explain.vi));
});

test('đo hình: đồ thị đọc theo số trên trục', () => {
  const cool = readCurve('c6-st-change-de1', 'curve');
  assert.deepEqual(cool, [[0, 90], [4, 60], [10, 60], [14, 30]]);
  const at = nums(byId['c6-st-change-de1'].prompt.vi)[0]; // phút được hỏi nằm giữa đoạn ngang
  assert.ok(at > cool[1][0] && at < cool[2][0]); assert.match(right('c6-st-change-de1'), /^Đang đông đặc/);

  const empty = readCurve('c6-ox-role-de2', 'empty'), seeds = readCurve('c6-ox-role-de2', 'seeds');
  assert.ok(empty.every((p) => p[1] === 21)); assert.equal(seeds[0][1], 21); assert.equal(seeds[4][1], 11);
  seeds.slice(1).forEach((p, i) => assert.ok(p[1] < seeds[i][1], 'giảm dần'));

  const X = readCurve('c6-mx-dissolve-de2', 'curve'), grams = nums(byId['c6-mx-dissolve-de2'].prompt.vi)[2];
  assert.equal(grams, 50); assert.equal(X.find((p) => p[1] === grams)[0], nums(right('c6-mx-dissolve-de2'))[0]);
  assert.deepEqual(texts('c6-mx-dissolve-de2').map((s) => nums(s)[0]), [40, grams, 60, 80]);
});

test('an toàn: lửa, điện, gas, đun nóng, nước uống, muối thí nghiệm đều có lời dặn', () => {
  const ex = (id) => byId[id].explain.vi;
  assert.match(ex('c6-sb-props-de1'), /Chỉ thầy cô/); assert.match(ex('c6-sb-props-de2'), /Chỉ thầy cô/); assert.match(ex('c6-ox-role-de1'), /không làm ở nhà/);
  assert.match(ex('c6-ox-apply-de1'), /người lớn/); assert.match(ex('c6-mt-materials-de1'), /không tự làm/); assert.match(ex('c6-ff-fuels-de2'), /người lớn/);
  assert.match(ex('c6-mx-dissolve-de1'), /người lớn/); assert.match(ex('c6-sp-methods-de1'), /diệt khuẩn/); assert.match(ex('c6-sp-methods-de2'), /không dùng để ăn/);
});
