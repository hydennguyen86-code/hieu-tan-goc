/* Ôn tập kĩ năng Sinh học 9 (drills/sinh9-on-tap.js). Tự nạp tệp của mình, không dựa vào việc nối sẵn ở js/drills.js hay js/skill-map.js.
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
['drills/sinh9-on-tap.js', ...pathScripts()].forEach(env.run);
const plain = (x) => JSON.parse(JSON.stringify(x));
const SETS = plain(KL.sinh9OnTapDrills);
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

test('khung: 5 bộ, mỗi bộ 8–15 câu, phủ mọi kĩ năng b9-*, mỗi kĩ năng 2 câu, xem lại đúng bài', () => {
  const skills = plain(KL.skillMap.sinhhoc9).filter((s) => /^b9-/.test(s.id));
  assert.deepEqual(SETS.flatMap((s) => s.levels.map((l) => l.key)).sort(), skills.map((s) => s.id).sort());
  assert.equal(SETS.length, 5);
  assert.equal(new Set(SETS.map((s) => s.id)).size, SETS.length);
  SETS.forEach((s) => {
    assert.match(s.id, /^sinh9-ot-[a-z0-9-]+$/);
    assert.match(s.title.vi, /^Sinh học 9 · /); assert.match(s.title.en, /^Biology 9 · /);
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
  ['find-error', 'real-world', 'compute'].forEach((k) => assert.ok(QS.filter((q) => q.kind === k).length >= 3, k));
  assert.ok(QS.some((q) => q.kind === 'what-if'));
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

const PAIR = { A: 'T', T: 'A', G: 'C', C: 'G' }, RNA = { A: 'U', T: 'A', G: 'C', C: 'G' }, ANTI = { A: 'U', U: 'A', G: 'C', C: 'G' };
/** Giao tử của một kiểu gene, các cặp phân li độc lập: { aB: 0.25, … }. */
const gametes = (g) => g.match(/../g).reduce((acc, p) => {
  const next = {};
  Object.entries(acc).forEach(([k, v]) => [...p].forEach((c) => { next[k + c] = (next[k + c] || 0) + v / 2; }));
  return next;
}, { '': 1 });
/** Đời con: kiểu gene, chữ hoa viết trước. */
const cross = (x, y) => {
  const out = {};
  Object.entries(gametes(x)).forEach(([a, p]) => Object.entries(gametes(y)).forEach(([b, q]) => {
    const k = [...a].map((c, i) => [c, b[i]].sort().join('')).join('');
    out[k] = (out[k] || 0) + p * q;
  }));
  return out;
};
const share = (kids, ok) => Object.entries(kids).filter(([g]) => ok(g)).reduce((s, [, p]) => s + p, 0);

test('câu có đáp số: tính lại đáp án và từng phương án sai', () => {
  const numeric = (id, answer, errors) => {
    near(val(right(id)), answer, id, 1e-9);
    const got = byId[id].options.filter((o) => !o.correct).map((o) => val(o.text.vi)).sort((a, b) => a - b);
    assert.deepEqual(got, errors.slice().sort((a, b) => a - b), id + ' wrong');
    assert.equal(new Set([answer, ...errors]).size, 4, id);
  };
  // 360 hạt đen gồm TT và Tt
  const soy = cross('Tt', 'Tt'), black = share(soy, (g) => /T/.test(g));
  numeric('b9-mn-cross-de2', 360 * soy.TT / black, [360 * soy.TT, 360 / 2, 360 * soy.Tt / black]);
  near(478 * soy.tt, 118, 'số hạt vàng gần dự kiến', 2);
  const cof = cross('AaBb', 'aaBb'), dwarf = (g) => /aa/.test(g), red = (g) => /B/.test(g);
  numeric('b9-dh-cross-de2', 240 * share(cof, (g) => dwarf(g) && red(g)), [240 * share(cross('AaBb', 'AaBb'), (g) => dwarf(g) && red(g)), 240 * share(cof, dwarf), 240 * share(cof, red)]);
  const gm = gametes('AaBbdd');
  assert.deepEqual(gm, { ABd: 0.25, Abd: 0.25, aBd: 0.25, abd: 0.25 });
  assert.equal(right('b9-dh-assort-de2'), '1/' + 1 / gm.aBd);
  assert.deepEqual(byId['b9-dh-assort-de2'].options.map((o) => o.text.vi).sort(), ['1/2', '1/3', '1/4', '1/8']);
  const pairs = 50, A = 20, G = pairs - A;
  numeric('b9-dg-copy-de2', 2 * G - G, [A, 2 * G, 2 * pairs - A]);
  numeric('b9-cd-division-de2', 2 ** 3 * 18, [3 * 18, 2 ** 3 * 9, 3 * 2 * 18]);
  const line = points('b9-sl-sex-de2', 'females').map(([x, y]) => [26 + (x - 74) / 45, (236 - y) / 1.6]);
  [[26, 0], [28, 20], [30, 80], [32, 100]].forEach((p, i) => { near(line[i][0], p[0], '', 0.01); near(line[i][1], p[1], '', 0.1); });
  const female = Math.round(line[2][1]) / 100;
  numeric('b9-sl-sex-de2', Math.round(200 * (1 - female)), [200 * female, Math.round(100 * (1 - female)), 200 / 2]);
  near((line[1][1] + line[2][1]) / 2, 50, 'nửa đực nửa cái ở 29 °C', 0.1);
  const sick = cross('Aa', 'Aa').aa;
  assert.match(right('b9-hg-human-de2'), new RegExp('^1/' + 1 / sick + ','));
  const pots = tags('b9-gi-terms-de2', 'data-plant=').map((t) => t['data-plant']);
  assert.equal(pots.length, 6);
  assert.equal(right('b9-gi-terms-de2'), new Set(pots).size + ' kiểu gene, ' + new Set(pots.map((g) => /M/.test(g))).size + ' kiểu hình');
  assert.deepEqual(QS.filter((q) => q.kind === 'compute').map((q) => q.id).sort(), ['b9-cd-division-de2', 'b9-dg-copy-de2', 'b9-dh-assort-de2', 'b9-dh-cross-de2', 'b9-gi-terms-de2', 'b9-lh-order-de2', 'b9-mn-cross-de2', 'b9-sl-sex-de2']);
  const page = 4500 / 450, era = (a, b) => Math.round((a - b) / page);
  numeric('b9-lh-order-de2', era(230, 66), [era(230, 0), era(66, 0), era(230, -66)]);
});

test('điều dùng trong câu có trong bài gốc', () => {
  const has = (lesson, s) => assert.ok(lessonText(lesson).includes(s), lesson + ': ' + s);
  has('b9-chromosomes-division', 'quấn quanh protein histone'); has('b9-dna-gene', '8,5 cm'); has('b9-dna-gene', '20 000 gene mã hoá protein');
  has('b9-sex-linkage', 'con mái có hai chiếc khác nhau (ZW)'); has('b9-sex-linkage', 'viết là XO');
  has('b9-human-genetics', 'một số dạng điếc bẩm sinh'); has('b9-human-genetics', 'Đu đủ chuyển gene chống được bệnh do virus');
  has('b9-chromosome-mutation', 'Tế bào đa bội nhiều DNA hơn và thường to hơn'); has('b9-translation-mutation', 'Tia UV, tia X');
  has('b9-evolution', 'thành tế bào sơ khai'); has('b9-dna-gene', 'Dọc mỗi mạch là liên kết cộng hoá trị');
  assert.match(fs.readFileSync(path.join(__dirname, '..', 'lessons', 'b9-chromosomes-division', 'widgets.js'), 'utf8'), /Bắp cải[^\n]*18|18[^\n]*Bắp cải/);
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
  assert.equal(tables, 12);
});

test('bảng: đọc lại từ hình rồi suy ra đáp án', () => {
  const row = (id, r) => assert.equal(right(id), 'Dòng ' + only(r)[0], id);
  const rab = cells('b9-gi-terms-de1', 4), bad = rab.filter((r) => (r[1][0] === r[1][1] ? 'có' : 'không') !== r[3] || (/D/.test(r[1]) ? 'xám' : 'trắng') !== r[2]);
  assert.equal(right('b9-gi-terms-de1'), 'Thỏ ' + only(bad)[0]);
  const dna = cells('b9-dg-structure-de2', 5).map((r) => [r[0], ...r.slice(1).map(val)]);
  dna.forEach((r) => assert.equal(r[1] + r[2] + r[3] + r[4], 100));
  assert.equal(right('b9-dg-structure-de2'), 'Mẫu ' + only(dna.filter((r) => r[1] !== r[2] || r[3] !== r[4]))[0]);
  // ba đoạn mRNA và bảng codon chung một hình
  const words = [...svg('b9-tm-translation-de2').matchAll(/<text(?: class="(\w+)[^"]*")?[^>]*>([^<]*)<\/text>/g)].filter((m) => m[1] !== 'en').map((m) => m[2]);
  const code = {}, piece = {};
  words.forEach((w, i) => { if (/^[AUGC]{3}$/.test(w)) code[w] = words[i + 1]; if (/^([AUGC]{3} ?){4}$/.test(w)) piece[words[i - 1]] = w.split(' '); });
  const real = { CUU: 'Leu', CUA: 'Leu', AAA: 'Lys', AAG: 'Lys', AUG: 'Met', UAG: 'dừng' };
  assert.deepEqual(code, real);
  const chain = Object.fromEntries(Object.entries(piece).map(([k, c]) => [k, c.map((x) => code[x]).join('–')]));
  assert.deepEqual(chain, { X: 'Met–Leu–Lys–dừng', Y: 'Met–Lys–Leu–dừng', Z: 'Met–Leu–Lys–dừng' });
  assert.equal(right('b9-tm-translation-de2'), only([['X', 'Y'], ['X', 'Z'], ['Y', 'Z']].filter(([a, b]) => chain[a] === chain[b])).join(' và '));
  assert.equal(right('b9-tm-mutation-de2'), 'Đột biến ' + only(cells('b9-tm-mutation-de2', 3).filter((r) => +r[1] === 150 - 3 / 3 && r[2] === 'vẫn khớp'))[0]);
  const want = { 'Tế bào lá': '16 NST', 'Giao tử cái': 16 / 2 + ' NST', 'Hợp tử': '16 NST', 'Tế bào rễ': 16 / 2 + ' cặp' };
  row('b9-cd-chromosomes-de2', cells('b9-cd-chromosomes-de2', 3).filter((r) => want[r[1]] !== r[2]));
  const div = cells('b9-cd-division-de1', 3); assert.deepEqual(div.map((r) => r.slice(1)), [['1', '2'], ['2', '4'], ['2n', 'n']]); assert.match(right('b9-cd-division-de1'), /^Cách X, .*2n$/);
  assert.equal(right('b9-sl-sex-de1'), only(cells('b9-sl-sex-de1', 3).filter((r) => r[2][0] !== r[2][1]))[0]);
  const fly = cells('b9-sl-linkage-de2', 2).filter((r) => +r[1] > 0).map((r) => (/đỏ/.test(r[0]) ? 'M' : 'm') + (/thẳng/.test(r[0]) ? 'N' : 'n')).sort();
  assert.deepEqual(fly, ['Mn', 'mN']); assert.equal(right('b9-sl-linkage-de2'), 'M cùng chiếc với n, m cùng chiếc với N');
  const beet = cells('b9-cm-roles-de2', 3), top = (c) => beet.reduce((a, b) => (+b[c] > +a[c] ? b : a))[0];
  assert.equal(right('b9-cm-roles-de2'), 'Bác Hai chọn ' + top(1) + ', trại giống chọn ' + top(2));
  const group = { 'Bạch tạng': 'Bệnh', 'Dính ngón tay': 'Tật', 'Thừa ngón tay': 'Tật', 'Điếc do gene': 'Bệnh' };
  row('b9-hg-human-de1', cells('b9-hg-human-de1', 3).filter((r) => group[r[1]] !== r[2]));
});

test('đo hình: phép lai, tế bào, DNA, nhiễm sắc thể', () => {
  const at = (k) => tags('b9-mn-gamete-de2', 'data-' + k + '='), mid = (b, a) => +b[a] + b[a === 'x' ? 'width' : 'height'] / 2;
  const wrong = at('child').filter((c) => {
    const f = only(at('father').filter((g) => mid(g, 'x') === mid(c, 'x')))['data-father'], m = only(at('mother').filter((g) => mid(g, 'y') === mid(c, 'y')))['data-mother'];
    return [f, m].sort().join('') !== c['data-child'];
  });
  const w = only(wrong), xs = at('child').map((c) => +c.x), ys = at('child').map((c) => +c.y);
  assert.equal(right('b9-mn-gamete-de2'), 'Hàng ' + (+w.y === Math.max(...ys) ? 'dưới' : 'trên') + ', cột ' + (+w.x === Math.max(...xs) ? 'phải' : 'trái'));
  const two = Object.fromEntries(tags('b9-mn-cross-de1', 'data-double=').map((t) => [t['data-double'], t.width / 1.5]));
  const one = Object.fromEntries(tags('b9-mn-cross-de1', 'data-single=').map((t) => [t['data-single'], t.width / 1.5]));
  Object.keys(two).forEach((k) => near(two[k] + (one[k] || 0), 200, k, 0.01));
  const dist = (k, p) => Math.abs(two[k] / 200 - p); near(two.X, 148, '', 0.1); near(two.Y, 101, '', 0.1);
  assert.equal(right('b9-mn-cross-de1'), 'Phép lai ' + only(Object.keys(two).filter((k) => dist(k, 0.5) < 0.05)));
  const g = bars('b9-dh-cross-de1'), sum = Object.values(g).reduce((a, b) => a + b, 0);
  Object.values(g).sort((a, b) => a - b).forEach((v, i) => near(v, sum * [1, 3, 3, 9][i] / 16, 'gần 9 : 3 : 3 : 1', 5));
  assert.equal(right('b9-dh-cross-de1'), 'Nhóm ' + Object.keys(g).reduce((a, b) => (g[b] < g[a] ? b : a)));
  // mỗi vạch gene nằm trên đúng một thanh; tìm cây dị hợp cả hai cặp trên hai cặp NST khác nhau
  const id = 'b9-dh-assort-de1', cellBox = tags(id, 'data-cell='), rods = tags(id, 'data-rod='), good = [];
  cellBox.forEach((c) => {
    const inC = rods.filter((r) => +r.x > +c.x && +r.x < +c.x + +c.width), loc = {};
    assert.equal(inC.length, 4);
    tags(id, 'data-in="' + c['data-cell'] + '"').forEach((m) => { const r = only(inC.filter((k) => +m.x1 === +k.x && +m.y1 > +k.y && +m.y1 < +k.y + +k.height)), G = m['data-gene'].toUpperCase(); (loc[G] = loc[G] || []).push([m['data-gene'], r['data-rod']]); });
    if (['A', 'B'].every((G) => loc[G].length === 2 && loc[G][0][0] !== loc[G][1][0]) && loc.A[0][1] !== loc.B[0][1]) good.push(c['data-cell']);
  });
  assert.equal(right(id), 'Cây ' + only(good));
  const seq = (qid, re) => [...svg(qid).matchAll(re)].map((m) => m[1]);
  const L = seq('b9-dg-structure-de1', /<text[^>]*>([ATGC])<\/text>/g), across = tags('b9-dg-structure-de1', 'data-part="across"');
  for (let i = 0; i < 5; i++) { assert.equal(PAIR[L[2 * i]], L[2 * i + 1]); assert.equal(across.filter((t) => +t['data-pair'] === i).length, /[AT]/.test(L[2 * i]) ? 2 : 3); }
  const [t1, t2] = tags('b9-dg-structure-de1', 'data-tip=');
  assert.ok(tags('b9-dg-structure-de1', 'data-part="along"').some((s) => +t1.cx > +s.x1 && +t1.cx < +s.x2 && Math.abs(t1.cy - s.y1) < 4), 'số 1 ở chỗ nối dọc mạch');
  assert.ok(across.some((s) => Math.abs(t2.cx - s.x1) < 8 && +t2.cy > +s.y1 && +t2.cy < +s.y2), 'số 2 ở chỗ nối giữa hai mạch');
  assert.equal(right('b9-dg-structure-de1'), 'Số 1 cộng hoá trị, số 2 hydrogen');
  const base = (k) => tags('b9-dg-copy-de1', 'data-row="' + k + '"').map((t) => t['data-base']);
  assert.deepEqual(base('template').map((c) => RNA[c]), base('new')); assert.match(right('b9-dg-copy-de1'), /^Phiên mã, .*U$/);
  const codon = tags('b9-tm-translation-de1', 'data-codon=')[1]['data-codon'];
  assert.equal(codon, 'GCU'); assert.equal(right('b9-tm-translation-de1'), [...codon].map((c) => ANTI[c]).join(''));
  const seg = (k) => tags('b9-cm-types-de1', 'data-seg="' + k + '"').map((t) => t['data-letter']).join('');
  const [b1, b2, a1, a2] = ['before1', 'before2', 'after1', 'after2'].map(seg);
  assert.equal(b1.slice(a1.length), a2.slice(b2.length)); assert.ok(b1.startsWith(a1) && a2.startsWith(b2) && a1 !== b1); assert.equal(right('b9-cm-types-de1'), 'Chuyển đoạn');
});

test('đo hình: gia đình, vạch DNA, đồ thị rệp, thanh thời gian', () => {
  const who = Object.fromEntries(tags('b9-hg-human-de2', 'data-who=').map((t) => [t['data-who'], t.fill]));
  assert.equal(who.father, '#ffffff'); assert.equal(who.mother, '#ffffff'); assert.equal(who.first, '#475569');
  const lane = {}; tags('b9-hg-tech-de2', 'data-lane=').forEach((t) => { (lane[t['data-lane']] = lane[t['data-lane']] || []).push(+t['data-band']); near(+t.y + t.height / 2, 50 + t['data-band'] * 24, 'vạch đúng mức', 0.01); });
  Object.values(lane).forEach((l) => assert.equal(l.length, 4));
  const fits = (n) => lane.baby.every((b) => lane['m' + n].includes(b) || lane['f' + n].includes(b));
  assert.equal(only([1, 2].filter(fits)), 1); assert.match(right('b9-hg-tech-de2'), /^Cặp 1,/);
  assert.equal(lane.baby.filter((b) => lane.m1.includes(b)).length, 2); assert.equal(lane.baby.filter((b) => lane.m2.includes(b)).length, 2);
  assert.ok(!lane.m2.concat(lane.f2).includes(Math.max(...lane.baby)));
  const ap = points('b9-ev-selection-de2', 'share').map(([x, y]) => [(x - 74) / 40, (236 - y) / 1.6]);
  [5, 20, 45, 70, 85, 72, 58, 45].forEach((v, i) => { near(ap[i][0], i, '', 0.01); near(ap[i][1], v, '', 0.1); });
  const stop = (tags('b9-ev-selection-de2', 'data-part="stop"')[0].x1 - 74) / 40; assert.equal(stop, 4);
  ap.slice(1).forEach((p, i) => assert.equal(p[1] > ap[i][1], p[0] <= stop)); assert.ok(ap[0][1] > 0);
  const live = tags('b9-ev-history-de2', 'data-species=').map((t) => [t['data-species'], (372 - t.x) / 80, (372 - t.x - t.width) / 80]);
  [[4.2, 2], [2.4, 1.4], [1.9, 0.1], [0.3, 0]].forEach((p, i) => { near(live[i][1], p[0], '', 0.01); near(live[i][2], p[1], '', 0.01); });
  assert.deepEqual(live.filter((l) => l[1] >= 1.7 && l[2] <= 1.7).map((l) => l[0]), ['habilis', 'erectus']); assert.equal(right('b9-ev-history-de2'), 'Homo habilis hoặc Homo erectus');
});

test('thứ tự việc của Mendel đúng quan hệ trước sau', () => {
  const order = right('b9-gi-method-de1').split(' → ').map(Number), before = (a, b) => order.indexOf(a) < order.indexOf(b);
  assert.ok(before(2, 4) && before(4, 1) && before(1, 3));
  byId['b9-gi-method-de1'].options.filter((o) => !o.correct).forEach((o) => { const r = o.text.vi.split(' → ').map(Number), b = (x, y) => r.indexOf(x) < r.indexOf(y); assert.ok(!(b(2, 4) && b(4, 1) && b(1, 3))); });
});

test('hình và mô tả không ghi đáp án', () => {
  const none = (id, words) => { const s = [...svg(id).matchAll(/<text[^>]*>([^<]*)</g)].map((m) => m[1]).join(' | ') + ' ' + byId[id].figure.alt.vi + ' ' + byId[id].figure.alt.en; words.forEach((w) => assert.ok(!s.toLowerCase().includes(w), id + ': ' + w)); };
  none('b9-gi-terms-de2', ['đỏ', 'vàng', 'red', 'yellow']);
  none('b9-dh-cross-de1', ['thấp', 'trắng', 'short', 'white']);
  none('b9-dg-structure-de1', ['hydrogen', 'cộng hoá trị', 'covalent']);
  none('b9-dg-copy-de1', ['rna', 'phiên mã', 'tái bản', 'transcription', 'replication']);
  none('b9-tm-translation-de1', ['cga']);
  none('b9-cd-division-de1', ['nguyên phân', 'giảm phân', 'mitosis', 'meiosis']);
  none('b9-cm-types-de1', ['chuyển đoạn', 'translocation']);
  none('b9-hg-human-de2', ['aa', '1/4']);
  none('b9-ev-history-de1', ['tiền sinh học', 'sơ khai', 'prebiotic', 'protocell']);
  none('b9-ev-history-de2', ['1,7', '1.7']);
});

test('chuyển gene và lịch sử sự sống: đọc lại hình rồi suy ra đáp án', () => {
  const end = (k) => tags('b9-gt-how-de1', 'data-end="' + k + '"').map((t) => t['data-base']), l = end('left'), r = end('right');
  assert.equal(l.length, 4); assert.equal(r.length, 4);
  assert.equal(l.filter((c, i) => PAIR[c] === r[i]).length, 0, 'không cặp nào khớp'); assert.match(right('b9-gt-how-de1'), /^Không, .*không bắt cặp/);
  const plate = cells('b9-gt-how-de2', 3);
  assert.deepEqual(plate, [['1', 'không có', 'mọc kín'], ['2', 'có', 'mọc kín']]);
  const seed = Object.fromEntries(cells('b9-gt-judge-de2', 3).map((x) => [x[0], { hat: val(x[1]), phun: +x[2], tien: val(x[1]) + +x[2] * 0.6 }]));
  near(seed['Thường'].tien, 5, '', 1e-9); near(seed['Mới'].tien, 5.6, '', 1e-9);
  assert.equal(seed['Thường'].phun - seed['Mới'].phun, 4); assert.match(right('b9-gt-judge-de2'), /tốn tiền hơn, nhưng bớt được bốn lần/);
  const layers = (id) => tags(id, 'data-layer=').sort((a, b) => a.y - b.y).map((t) => [t['data-layer'], +t['data-age']]);
  const below = layers('b9-lh-evidence-de1'), i = below.findIndex((x) => x[0] === 'shell');
  assert.equal(i, below.length - 1); assert.ok(below[1][1] < below[3][1]);
  assert.match(right('b9-lh-evidence-de1'), new RegExp('^Cổ hơn ' + below[i - 1][1] + ' triệu năm'));
  const flip = layers('b9-lh-evidence-de2'); assert.deepEqual(flip.map((x) => x[0]), ['ash', 'shell', 'ash']); assert.ok(flip[0][1] > flip[2][1]);
  assert.match(right('b9-lh-evidence-de2'), new RegExp('lật ngược.*từ ' + flip[2][1] + ' đến ' + flip[0][1] + ' triệu năm'));
  const has = (lesson, x) => assert.ok(lessonText(lesson).includes(x), lesson + ': ' + x);
  has('b9-gene-tech', 'enzyme nối gắn liền mạch'); has('b9-gene-tech', 'ruột cắt nhỏ DNA'); has('b9-life-history', 'Đá bị uốn hay lật thì phải xem xét lại');
  has('b9-life-history', '575'); has('b9-life-history', '470'); has('b9-life-history', '0,066');
});
