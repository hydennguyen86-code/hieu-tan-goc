/* Ôn tập kĩ năng Sinh học 6 (drills/sinh6-on-tap.js). Tự nạp tệp của mình, không dựa vào việc nối sẵn ở js/drills.js hay js/skill-map.js.
 * Kiểm khung và phủ kĩ năng, TÍNH LẠI đáp án và phương án sai dạng số, đọc lại bảng và đo hình từ SVG rồi suy ra đáp án,
 * đối chiếu điều dùng trong câu với bài gốc, cân bằng vị trí và độ dài đáp án. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
['drills/sinh6-on-tap.js', ...pathScripts()].forEach(env.run);
const plain = (x) => JSON.parse(JSON.stringify(x));
const SETS = plain(KL.sinh6OnTapDrills);
const QS = SETS.flatMap((s) => s.questions);
const byId = Object.fromEntries(QS.map((q) => [q.id, q]));
const VI = /[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ]/i;
const right = (id) => byId[id].options.find((o) => o.correct).text.vi;
const svg = (id) => byId[id].figure.svg;
const near = (a, b, msg, e) => assert.ok(Math.abs(a - b) < (e || 0.11), (msg || '') + ' ' + a + ' ≠ ' + b);
const val = (s) => +/\d+(?:,\d+)?/.exec(s)[0].replace(',', '.');
const lessonText = (id) => fs.readFileSync(path.join(__dirname, '..', 'lessons', id, 'lesson.js'), 'utf8');

const attrs = (tag) => Object.fromEntries([...tag.matchAll(/([\w-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));
const tags = (id, re) => (svg(id).match(new RegExp('<\\w+[^>]*' + re + '[^>]*>', 'g')) || []).map(attrs);
const points = (id, part) => tags(id, 'data-part="' + part + '"')[0].points.split(' ').map((p) => p.split(',').map(Number));
const bars = (id) => Object.fromEntries(tags(id, 'data-bar=').map((t) => [t['data-bar'], +t.height]));
/** Các ô của bảng: chữ hiện ở chế độ tiếng Việt, theo thứ tự vẽ, bỏ hàng tiêu đề. */
const cells = (id, cols) => {
  const all = [...svg(id).matchAll(/<text(?: class="(\w+)[^"]*")?[^>]*>([^<]*)<\/text>/g)].filter((m) => m[1] !== 'en').map((m) => m[2]);
  assert.equal(all.length % cols, 0, id);
  return Array.from({ length: all.length / cols - 1 }, (_, r) => all.slice(cols * (r + 1), cols * (r + 2)));
};
const only = (list, msg) => { assert.equal(list.length, 1, msg); return list[0]; };

test('khung: 6 bộ, mỗi bộ 8–15 câu, phủ mọi kĩ năng b6-*, mỗi kĩ năng 2 câu, xem lại đúng bài', () => {
  const skills = plain(KL.skillMap.sinhhoc6).filter((s) => /^b6-/.test(s.id));
  assert.deepEqual(SETS.flatMap((s) => s.levels.map((l) => l.key)).sort(), skills.map((s) => s.id).sort());
  assert.equal(SETS.length, 6);
  assert.equal(new Set(SETS.map((s) => s.id)).size, SETS.length);
  SETS.forEach((s) => {
    assert.match(s.id, /^sinh6-ot-[a-z0-9-]+$/);
    assert.match(s.title.vi, /^Sinh học 6 · /); assert.match(s.title.en, /^Biology 6 · /);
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

test('mỗi câu: 4 lựa chọn, một đáp án đúng, song ngữ, dấu thập phân đúng, giọng văn đúng quy ước', () => {
  QS.forEach((q) => {
    assert.ok(['compute', 'real-world', 'find-error', 'explain', 'what-if'].includes(q.kind), q.id);
    assert.equal(q.options.length, 4, q.id);
    assert.equal(q.options.filter((o) => o.correct).length, 1, q.id);
    ['vi', 'en'].forEach((l) => assert.equal(new Set(q.options.map((o) => o.text[l])).size, 4, q.id));
    [q.prompt, q.explain, ...q.options.flatMap((o) => [o.text, o.feedback])].forEach((b) => {
      assert.ok(b.vi.trim() && b.en.trim(), q.id);
      assert.ok(!VI.test(b.en), q.id + ': ' + b.en);
      assert.ok(!/\d\.\d/.test(b.vi), q.id + ' vi decimal: ' + b.vi);
      assert.ok(!/\d,\d/.test(b.en), q.id + ' en decimal: ' + b.en);
      assert.ok(!/Con đã/i.test(b.vi), q.id);
      const nums = (s) => (s.replace(/(\d),(\d)/g, '$1.$2').match(/\d+\.\d+/g) || []).sort();
      assert.deepEqual(nums(b.vi), nums(b.en), q.id + ' vi/en numbers');
    });
    assert.match(q.prompt.vi, /\?$/, q.id); assert.match(q.prompt.en, /\?$/, q.id);
  });
  ['find-error', 'what-if', 'compute'].forEach((k) => assert.ok(QS.filter((q) => q.kind === k).length >= 3, k));
});

test('phản hồi của phương án sai không đọc ra đáp số', () => {
  QS.forEach((q) => {
    const ok = q.options.find((o) => o.correct);
    ['vi', 'en'].forEach((l) => q.options.filter((o) => !o.correct).forEach((o) => {
      const re = new RegExp('(^|[^\\d,.A-Za-zÀ-ỹ])' + ok.text[l].replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '($|[^\\d,A-Za-zÀ-ỹ])', 'i');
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

test('câu có đáp số: tính lại đáp án và từng phương án sai', () => {
  const numeric = (id, answer, errors) => {
    near(val(right(id)), answer, id, 1e-9);
    const got = byId[id].options.filter((o) => !o.correct).map((o) => val(o.text.vi)).sort((a, b) => a - b);
    errors.slice().sort((a, b) => a - b).forEach((e, i) => near(got[i], e, id + ' wrong', 1e-9));
    assert.equal(new Set([answer, ...errors]).size, 4, id);
  };
  const grow = (n, times) => { for (let i = 0; i < times; i++) n *= 2; return n; };
  numeric('b6-cd-math-de1', grow(5, 2), [grow(1, 2), 5 + 4, grow(5, 1)]);
  let h = 0; while (grow(1, h) < 32) h++;
  assert.equal(grow(1, 6), 64);
  numeric('b6-cd-math-de2', h, [6 / 2, 6 - 2, 6 + 1]);
  const per = 100 - 95;
  numeric('b6-an-groups-de2', per * 200 / 100, [per, 95, 95 * 200 / 100]);
  numeric('b6-vi-structure-de2', Math.round(2 / 0.1), [2, Math.round(1 / 0.1), 200]);
  assert.equal(right('b6-or-cells-de1'), (30 + 2) + ' cơ thể, 30 đơn bào');
  const shape = (k) => tags('b6-ba-structure-de1', 'data-shape="' + k + '"');
  const balls = shape('ball').map((b) => [+b.cx, +b.cy]), linked = balls.filter((b, i) => balls.some((c, j) => i !== j && Math.hypot(b[0] - c[0], b[1] - c[1]) < 27)), alone = balls.length - linked.length;
  assert.deepEqual([linked.length, alone, shape('rod').length, shape('spiral').length], [5, 3, 3, 2]);
  numeric('b6-ba-structure-de1', balls.length, [alone, alone + 1, balls.length + 5]);
  const eye = cells('b6-cl-size-de2', 2).map((r) => val(r[1])), seen = (min) => eye.filter((x) => x >= min).length;
  numeric('b6-cl-size-de2', seen(100), [seen(1000), seen(90), seen(10)]);
  // cl-size-de1 đo ở phần hình
  assert.deepEqual(QS.filter((q) => q.kind === 'compute').map((q) => q.id).sort(), ['b6-an-groups-de2', 'b6-ba-structure-de1', 'b6-cd-math-de1', 'b6-cd-math-de2', 'b6-cl-size-de1', 'b6-or-cells-de1', 'b6-vi-structure-de2']);
});

test('điều dùng trong câu có trong bài gốc', () => {
  const has = (lesson, s) => assert.ok(lessonText(lesson).includes(s), lesson + ': ' + s);
  has('b6-cells', '0,1 mm'); has('b6-lab-microbes', '40–45 °C'); has('b6-animals', '95 loài không có xương sống');
  has('b6-protists-fungi', 'nấm đảm như nấm rơm, nấm túi như nấm men, nấm tiếp hợp như mốc bánh mì');
  has('b6-viruses', 'dạng xoắn, dạng khối và dạng hỗn hợp'); has('b6-viruses', 'sốt xuất huyết cũng do virus');
  has('b6-plants', 'Mọi phần của trúc đào đều độc'); has('b6-animals', 'nuôi con bằng sữa'); has('b6-animals', 'Thịt lợn gạo');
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
    [...s.replace(/<g class="bi-svg">.*?<\/g>/g, '').matchAll(/<text[^>]*>([^<]*)</g)].forEach((m) => assert.ok(!VI.test(m[1]) && !/\d,\d/.test(m[1]), q.id + ': ' + m[1]));
  });
});

test('chữ trong ô bảng và ô sơ đồ nằm giữa ô, thẳng hàng, ở cả ba chế độ song ngữ, chỉ vi, chỉ en', () => {
  const shown = { both: (c) => !/en-swap/.test(c), vi: (c) => !/\ben\b/.test(c), en: (c) => !/\bvi\b/.test(c) };
  let tables = 0;
  QS.filter((q) => q.figure).forEach((q) => {
    const boxes = tags(q.id, 'data-mid='), texts = (svg(q.id).match(/<text[^>]*>/g) || []).map(attrs);
    if (boxes.some((b) => b['data-mid'] === 'row')) tables++;
    boxes.forEach((b) => Object.keys(shown).forEach((mode) => {
      const inside = texts.filter((t) => shown[mode](t.class || '') && +t.x > +b.x && +t.x < +b.x + +b.width && +t.y > +b.y && +t.y < +b.y + +b.height);
      assert.ok(inside.length, q.id + ' ' + mode + ': ô trống');
      // chữ cỡ 20: đường chân chữ ở dưới giữa ô 7 đơn vị
      inside.forEach((t) => { near(+t.y, +b.y + b.height / 2 + 7, q.id + ' ' + mode, 0.6); assert.equal(+t['font-size'], 20); });
      assert.equal(new Set(inside.map((t) => t.x)).size, inside.length, q.id + ' ' + mode + ': hai dòng chồng trong một ô');
    }));
  });
  assert.equal(tables, 14);
  ['b6-or-levels-de1', 'b6-cf-key-de1', 'b6-vi-structure-de2'].forEach((id) => assert.ok(tags(id, 'data-mid="cell"').length, id));
});

test('bảng: đọc lại từ hình rồi suy ra đáp án', () => {
  const kind = (r) => (r[2] === 'không' ? 'cơ thỏ' : r[3] === 'có' ? 'lá lúa' : 'rễ lúa');
  assert.equal(right('b6-cl-plant-animal-de1').toLowerCase(), cells('b6-cl-plant-animal-de1', 4).map(kind).join(', '));
  const [young, old] = cells('b6-cd-meaning-de2', 3);
  assert.ok(val(old[1]) > val(young[1]) && val(old[2]) > val(young[2])); assert.match(right('b6-cd-meaning-de2'), /cả số tế bào và cỡ tế bào/);
  assert.equal(right('b6-lc-slide-de2'), 'Nhóm ' + only(cells('b6-lc-slide-de2', 4).filter((r) => r[1] === 'mỏng' && r[2] === 'có' && r[3] === 'nghiêng'))[0]);
  const level = { 'Quả tim': 'Cơ quan', 'Vỏ mỏng của hành': 'Mô', 'Mũi, khí quản, phổi': 'Hệ cơ quan', 'Hồng cầu': 'Tế bào' };
  assert.equal(right('b6-or-levels-de2'), 'Dòng ' + only(cells('b6-or-levels-de2', 3).filter((r) => level[r[1]] !== r[2]))[0]);
  const names = Object.fromEntries(cells('b6-cf-ranks-de2', 2).map((r) => [r[0], r[1].split(' ')[0]]));
  const kin = only(Object.keys(names).filter((k) => k !== 'Khoai lang' && names[k] === names['Khoai lang']));
  assert.equal(right('b6-cf-ranks-de2'), kin + ', vì cùng chi ' + names[kin]);
  const tr = cells('b6-cf-key-de2', 4), yes = (c) => tr.filter((r) => r[c] === 'có').length;
  assert.deepEqual([yes(1), yes(2), yes(3)], [3, 2, 1]); assert.equal(right('b6-cf-key-de2'), 'Có lông vũ hay không?');
  const cause = { Lao: 'vi khuẩn', 'Sốt xuất huyết': 'virus', 'Cúm': 'virus', 'Sốt rét': 'nguyên sinh vật' };
  assert.equal(right('b6-vi-roles-de1'), 'Dòng ' + only(cells('b6-vi-roles-de1', 3).filter((r) => cause[r[1]] !== r[2]))[0]);
  const br = cells('b6-pf-fungi-de2', 4), pairs = [[0, 1], [0, 2], [1, 2]].filter(([a, b]) => br[a][1] !== br[b][1] && br[a][2] === br[b][2]);
  const [i, j] = only(pairs); assert.equal(right('b6-pf-fungi-de2'), 'Lát ' + br[i][0] + ' và lát ' + br[j][0]);
  assert.ok(val(br[1][3].slice(5)) < val(br[2][3].slice(5)));
  assert.equal(right('b6-pl-groups-de1'), 'Cây ' + only(cells('b6-pl-groups-de1', 3).filter((r) => r[2] === 'hạt trong quả'))[0]);
  const fish = cells('b6-bd-what-de1', 3), species = (c) => fish.filter((r) => +r[c] > 0).length, sum = (c) => fish.reduce((s, r) => s + +r[c], 0);
  assert.deepEqual([species(1), species(2)], [4, 2]); assert.ok(sum(2) > sum(1)); assert.match(right('b6-bd-what-de1'), /^Giảm, .*hai loài$/);
  const pl = Object.fromEntries(cells('b6-bd-what-de2', 4).map((r) => [r[0], { t: +/^−?\d+/.exec(r[1])[0].replace('−', '-'), rain: val(r[2]), n: +r[3] }]));
  assert.ok(pl.X.t >= pl.Z.t && pl.X.rain < 25 && pl.Y.t < 0 && pl.Y.rain > pl.X.rain && pl.Z.n > 10 * Math.max(pl.X.n, pl.Y.n)); assert.equal(right('b6-bd-what-de2'), 'X quá ít nước, Y quá lạnh');
  assert.equal(right('b6-lf-groups-de2'), 'Con ' + only(cells('b6-lf-groups-de2', 2).filter((r) => /chân nhiều đốt/.test(r[1])))[0]);
  const bf = cells('b6-lf-fieldwork-de2', 4); assert.equal(bf[0][1], bf[1][1]); assert.equal(only(bf.filter((r) => r[2] === '...'))[0], '2'); assert.match(right('b6-lf-fieldwork-de2'), /lần 2 đếm trong bao lâu/);
  assert.ok(/4\. Mở hộp/.test(svg('b6-lm-observe-de2'))); assert.equal(right('b6-lm-observe-de2'), 'Việc 4');
});

test('đo hình: tỉ lệ, biểu đồ, đồ thị khớp số liệu và đáp án', () => {
  const sc = tags('b6-cl-size-de1', 'data-part="scale"')[0], um = 100 / (sc.x2 - sc.x1), size = tags('b6-cl-size-de1', 'data-cell=').map((c) => [c['data-cell'], c.width * um]);
  assert.deepEqual(size, [['A', 75], ['B', 25], ['C', 50], ['D', 100]]); assert.equal(right('b6-cl-size-de1'), 'Tế bào ' + only(size.filter((c) => c[1] === 50))[0]);
  const g = points('b6-cd-process-de1', 'size').map(([x, y]) => [(x - 60) / 34, 16 + (236 - y) / 17]);
  [[0, 19], [5, 24], [5, 19], [9, 23]].forEach((p, i) => { near(g[i][0], p[0], '', 0.01); near(g[i][1], p[1], '', 0.01); });
  const drop = only(g.slice(1).filter((p, i) => p[1] < g[i][1])); assert.equal(right('b6-cd-process-de1'), 'Lúc ' + Math.round(drop[0]) + ' giờ');
  const cs = tags('b6-cd-process-de2', 'data-part="cell"'), ns = tags('b6-cd-process-de2', 'data-part="nucleus"');
  const per = cs.map((c) => ns.filter((n) => +n.cx > +c.x && +n.cx < +c.x + +c.width && +n.cy > +c.y && +n.cy < +c.y + +c.height).length);
  assert.deepEqual(per.slice().sort(), [1, 1, 1, 1, 1, 1, 1, 2, 2]);
  const F = tags('b6-lc-slide-de1', 'data-part="field"')[0];
  tags('b6-lc-slide-de1', 'data-part="onion"').forEach((b) => [[0, 0], [1, 0], [0, 1], [1, 1]].forEach(([u, v]) => { const d = Math.hypot(+b.x + u * b.width - F.cx, +b.y + v * b.height - F.cy); assert.ok(d < F.r && d > F.r / 4 + 5, 'nằm trong vùng nhìn, ngoài phần giữa mà kính 40x thấy'); }));
  const [bac] = tags('b6-vi-structure-de2', 'data-part="bacterium"'), [vir] = tags('b6-vi-structure-de2', 'data-part="virus"');
  near(bac.width / (2 * vir.r), 20, 'vi khuẩn gấp 20 lần virus', 1e-9);
  const D = (k) => points('b6-vi-roles-de2', k).map(([x, y]) => [(x - 40) / 23, (236 - y) / 21]), peak = (l) => l.reduce((a, b) => (b[1] > a[1] ? b : a));
  const p1 = peak(D('first')), p2 = peak(D('second')); near(p1[0], 10, '', 0.01); near(p2[0], 6, '', 0.01); assert.ok(p2[1] > 3 * p1[1]); assert.match(right('b6-vi-roles-de2'), /^Lần 2, .*nhanh và nhiều hơn/);
  const m = bars('b6-pf-protists-de2'); near(m[1] / m[2], 60 / 25, '', 0.01); near(m[2] / m[3], 25 / 10, '', 0.01);
  const a = bars('b6-an-roles-de1'); near(a.open / a.net, 24 / 5, '', 0.02);
  const T = tags('b6-lm-yoghurt-de2', 'data-temp=').map((t) => [t['data-temp'], 20 + (230 - t.y) / 3]);
  assert.deepEqual(T.map((t) => t[1]), [72, 28, 56, 42]); assert.equal(right('b6-lm-yoghurt-de2'), 'Thùng ' + only(T.filter((t) => t[1] >= 40 && t[1] <= 45))[0]);
  const B = points('b6-bd-protect-de2', 'birds').map(([x, y]) => [Math.round((x - 72) / 56 + 1), Math.round((246 - y) / 3.4)]);
  assert.deepEqual(B, [[1, 40], [2, 28], [3, 16], [4, 18], [5, 25], [6, 34]]);
  near((tags('b6-bd-protect-de2', 'data-part="reserve"')[0].x1 - 72) / 56 + 1, 3.5, 'cuối năm 3', 1e-9);
  assert.ok(B[3][1] > B[2][1] && B[4][1] > B[3][1] && B[5][1] > B[4][1] && B[5][1] < B[0][1]); assert.match(right('b6-bd-protect-de2'), /^Từ năm 4, .*tăng/);
});

test('đo hình: sơ đồ đúng bộ phận, đúng chỗ', () => {
  const tip = Object.fromEntries(tags('b6-cl-plant-animal-de2', 'data-tip=').map((t) => [t['data-tip'], [+t.cx, +t.cy]])), part = (k) => tags('b6-cl-plant-animal-de2', 'data-part="' + k + '"');
  const inside = ([x, y], r) => x > +r.x && x < +r.x + +r.width && y > +r.y && y < +r.y + +r.height;
  const [wall, mem, vac, nuc] = ['wall', 'membrane', 'vacuole', 'nucleus'].map((k) => part(k)[0]);
  near(tip[1][0], +wall.x, 'số 1 ở thành', 6); near(tip[2][0], +mem.x, 'số 2 ở màng', 1.5); assert.ok(+mem.x - wall.x > 6, 'màng nằm trong thành');
  assert.ok(Math.hypot(tip[3][0] - nuc.cx, tip[3][1] - nuc.cy) < +nuc.r); assert.ok(inside(tip[5], vac));
  assert.ok(part('chloroplast').some((c) => Math.abs(tip[4][0] - c.cx) < +c.rx && Math.abs(tip[4][1] - c.cy) < +c.ry));
  part('chloroplast').forEach((c) => assert.ok(!inside([+c.cx, +c.cy], vac)));
  assert.match(byId['b6-cl-plant-animal-de2'].prompt.vi, /4 không bào lớn, 5 lục lạp/); assert.equal(right('b6-cl-plant-animal-de2'), 'Số 4 và số 5');
  const e = tags('b6-lc-organisms-de1', 'data-part="body"')[0], hair = tags('b6-lc-organisms-de1', 'data-part="hair"');
  assert.ok(hair.length >= 30); hair.forEach((h) => near(((h.x1 - e.cx) / e.rx) ** 2 + ((h.y1 - e.cy) / e.ry) ** 2, 1, 'lông mọc từ mép thân', 0.02)); assert.equal(right('b6-lc-organisms-de1'), 'Trùng giày');
  const leaf = tags('b6-cf-key-de1', 'data-leaf='); assert.deepEqual(leaf.map((l) => l['data-leaf']), ['1', '2', '3', '4']);
  const walk = (a) => (a.wings ? (a.feathers ? 1 : 2) : (a.shell ? 3 : 4)); assert.equal(right('b6-cf-key-de1'), 'Ô ' + walk({ wings: false, shell: true }));
  const cup = Object.fromEntries(tags('b6-pl-roles-de1', 'data-cup=').map((c) => [c['data-cup'], c.fill])); assert.deepEqual(cup, { P: '#92400e', Q: '#e0f2fe' }); assert.match(right('b6-pl-roles-de1'), /^Khay đất trống, vì không có rễ/);
  const box = Object.fromEntries(tags('b6-lf-groups-de1', 'data-sample=').map((b) => [b['data-sample'], b])), where = (k) => new Set(tags('b6-lf-groups-de1', 'data-part="' + k + '"').map((s) => only(Object.keys(box).filter((n) => inside([+s.cx, +s.cy], box[n])))));
  assert.deepEqual([...where('spot')], ['A']); assert.deepEqual([...where('cone-seed')], ['C']); assert.equal(right('b6-lf-groups-de1'), 'Mẫu ' + only([...where('pod-seed')]));
});

test('hình và mô tả không ghi đáp án', () => {
  const none = (id, words) => { const s = [...svg(id).matchAll(/<text[^>]*>([^<]*)</g)].map((m) => m[1]).join(' | ') + ' ' + byId[id].figure.alt.vi + ' ' + byId[id].figure.alt.en; words.forEach((w) => assert.ok(!s.toLowerCase().includes(w), id + ': ' + w)); };
  none('b6-cl-size-de1', ['50 µm']);
  none('b6-cl-plant-animal-de1', ['rễ', 'thỏ', 'root', 'rabbit']);
  none('b6-cl-plant-animal-de2', ['lục lạp', 'không bào', 'chloroplast', 'vacuole']);
  none('b6-cd-process-de1', ['phân chia', 'divid']);
  none('b6-lc-organisms-de1', ['trùng', 'paramecium']);
  none('b6-or-levels-de1', ['chồi', 'shoot']);
  none('b6-vi-structure-de1', ['hỗn hợp', 'complex']);
  none('b6-vi-structure-de2', ['20']);
  none('b6-pf-fungi-de1', ['đảm', 'tiếp hợp', 'club', 'zygote']);
  none('b6-pf-protists-de2', ['muỗi', 'mosquito']);
  none('b6-pl-groups-de1', ['hoa', 'flower']);
  none('b6-lf-groups-de1', ['quả', 'hạt kín', 'fruit', 'angiosperm']);
  none('b6-lf-groups-de2', ['chân khớp', 'arthropod']);
  none('b6-an-roles-de1', ['bee', 'thụ phấn', 'pollinat']);
  none('b6-bd-what-de2', ['lạnh', 'cold', 'khô', 'dry']);
});
