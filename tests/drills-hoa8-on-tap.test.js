/* Ôn tập kĩ năng Hoá học 8 (drills/hoa8-on-tap.js). Tự nạp tệp của mình, không dựa vào việc nối sẵn ở js/drills.js hay js/skill-map.js.
 * Kiểm khung và phủ kĩ năng, TÍNH LẠI đáp án và mọi phương án sai dạng số, đếm nguyên tử hai vế mọi phương trình, đo hình từ SVG,
 * cân bằng vị trí và độ dài đáp án. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
['drills/hoa8-on-tap.js', ...pathScripts()].forEach(env.run);
const plain = (x) => JSON.parse(JSON.stringify(x));
const SETS = plain(KL.hoa8Drills);
const QS = SETS.flatMap((s) => s.questions);
const byId = Object.fromEntries(QS.map((q) => [q.id, q]));
const VI = /[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ]/i;
const LESSONS = ['c8-lab-safety', 'c8-reactions', 'c8-mole', 'c8-solutions', 'c8-conservation', 'c8-stoichiometry', 'c8-reaction-rate', 'c8-acids-bases', 'c8-oxides', 'c8-salts', 'c8-fertilizers'];
const right = (id) => byId[id].options.find((o) => o.correct).text.vi;
const wrongs = (id) => byId[id].options.filter((o) => !o.correct).map((o) => o.text.vi);
const svg = (id) => byId[id].figure.svg;
const M = { H: 1, C: 12, N: 14, O: 16, Na: 23, Mg: 24, S: 32, Cl: 35.5, K: 39, Ca: 40, Fe: 56, Cu: 64, Zn: 65 };
const near = (a, b, msg) => assert.ok(Math.abs(a - b) < 0.11, (msg || '') + ' ' + a + ' ≠ ' + b);

/** Đếm nguyên tử của một công thức viết bằng chỉ số dưới. */
function atoms(formula) {
  const f = formula.replace(/[₀-₉]/g, (c) => '₀₁₂₃₄₅₆₇₈₉'.indexOf(c)).replace(/[↓↑]/g, '');
  let i = 0;
  const digits = () => { let d = ''; while (/\d/.test(f[i] || '')) d += f[i++]; return d ? +d : 1; };
  const group = () => {
    const out = {}, add = (o, k) => Object.keys(o).forEach((e) => { out[e] = (out[e] || 0) + o[e] * k; });
    while (i < f.length && f[i] !== ')') {
      if (f[i] === '(') { i++; const g = group(); i++; add(g, digits()); continue; }
      const m = /^[A-Z][a-z]?/.exec(f.slice(i));
      assert.ok(m, 'formula ' + formula); i += m[0].length; add({ [m[0]]: 1 }, digits());
    }
    return out;
  };
  return group();
}
const side = (s) => s.split(' + ').reduce((sum, term) => {
  const m = /^(\d*)(.+)$/.exec(term.trim()), a = atoms(m[2]);
  Object.keys(a).forEach((e) => { sum[e] = (sum[e] || 0) + a[e] * (+m[1] || 1); });
  return sum;
}, {});
const balanced = (eq) => { const [l, r] = eq.split(' → ').map(side); try { assert.deepEqual(l, r); return true; } catch (e) { return false; } };
const molar = (f) => Object.entries(atoms(f)).reduce((s, [e, n]) => s + M[e] * n, 0);

/** Số đầu tiên trong một lựa chọn (dấu phẩy thập phân). */
const val = (s) => +/-?\d+(?:,\d+)?/.exec(s)[0].replace(',', '.');
/** Đáp án đúng bằng `answer`; ba phương án sai bằng đúng các lỗi đã nêu. */
function numeric(id, answer, errors) {
  near(val(right(id)), answer, id);
  const got = wrongs(id).map(val).sort((a, b) => a - b), want = errors.slice().sort((a, b) => a - b);
  got.forEach((g, i) => near(g, want[i], id + ' wrong'));
  assert.equal(new Set([answer, ...errors].map((x) => x.toFixed(2))).size, 4, id + ' distinct');
}

test('khung: 5 bộ, mỗi bộ 8–15 câu, phủ mọi kĩ năng của 11 bài, mỗi kĩ năng 2 câu, xem lại đúng bài', () => {
  const skills = plain(KL.skillMap.hoahoc8).filter((s) => LESSONS.includes(s.lesson));
  assert.deepEqual([...new Set(skills.map((s) => s.lesson))].sort(), LESSONS.slice().sort());
  const keys = SETS.flatMap((s) => s.levels.map((l) => l.key));
  assert.deepEqual(keys.slice().sort(), skills.map((s) => s.id).sort());
  assert.equal(new Set(SETS.map((s) => s.id)).size, SETS.length);
  SETS.forEach((s) => {
    assert.match(s.id, /^hoa8-[a-z0-9-]+$/);
    assert.ok(s.questions.length >= 8 && s.questions.length <= 15, s.id + ' ' + s.questions.length);
    assert.deepEqual(s.questions.map((q) => q.level), s.levels.flatMap((l) => [l.key, l.key]));
    s.levels.forEach((l) => {
      assert.equal(l.count, 2);
      assert.deepEqual(s.questions.filter((q) => q.level === l.key).map((q) => q.id), [l.key + '-de1', l.key + '-de2']);
      const sk = skills.find((x) => x.id === l.key);
      s.questions.filter((q) => q.level === l.key).forEach((q) => { assert.equal(q.review, sk.lesson, q.id); assert.ok(KL.lessons[q.review]); });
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
      const nums = (s) => (s.replace(/(\d),(\d)/g, '$1.$2').match(/\d+(?:\.\d+)?/g) || []).sort();
      if (b !== q.explain) assert.deepEqual(nums(b.vi).filter((n) => n.includes('.')), nums(b.en).filter((n) => n.includes('.')), q.id + ' vi/en numbers');
    });
    assert.match(q.prompt.vi, /\?/, q.id); assert.match(q.prompt.en, /\?/, q.id);
  });
});

test('phản hồi của phương án sai không đọc ra đáp số', () => {
  QS.forEach((q) => {
    const ok = q.options.find((o) => o.correct);
    ['vi', 'en'].forEach((l) => q.options.filter((o) => !o.correct).forEach((o) => {
      const a = ok.text[l].replace(/^(Khoảng|About) /, '');
      const re = new RegExp('(^|[^\\d,.A-Za-zÀ-ỹ])' + a.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '($|[^\\d,A-Za-zÀ-ỹ])');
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

test('đáp số và phương án sai dạng số: tính lại', () => {
  const naoh = molar('NaOH');
  assert.equal(naoh, 40);
  numeric('c8-ml-mass-de1', 12 / naoh, [12 * naoh, 12 / (M.Na + M.H), naoh / 12]);
  assert.equal(molar('NH₃'), 17);
  numeric('c8-ml-vol-de1', 0.6 * 24.79, [0.6 * 17, 24.79, 24.79 / 0.6]);
  assert.ok(Math.abs(3.5 * 24.79 - 86.765) < 1e-9);
  assert.equal(molar('SO₂'), 64); assert.equal(molar('CH₄'), 16);
  numeric('c8-ml-density-de1', 64 / 16, [64 - 16, 16 / 64, 64 / 29]);
  numeric('c8-so-conc-de1', 15 / (15 + 45) * 100, [45 / 60 * 100, 15, 15 / 45 * 100]);
  numeric('c8-cv-law-de1', 186.4 - 184.2, [0, 184.2, 186.4 + 184.2]);
  const c = Math.min(6 / 3, 8 / 8) * (3 + 8);
  numeric('c8-cv-law-de2', c, [6 + 8, 2 * 11, 3]);
  numeric('c8-cv-equation-de2', 12 * 6 / 4, [6, 12 + (6 - 4), 12 * 4 / 6]);
  numeric('c8-st-calc-de1', 0.25 * 2, [0.25, 0.25 / 2, 0.25 + 2]);
  assert.equal(molar('Fe₂O₃'), 160);
  numeric('c8-st-calc-de2', 40 / 160 * 2 * M.Fe, [40 / 160 * M.Fe, 40 * 2, 40 / 160 / 2 * M.Fe]);
  numeric('c8-st-yield-de1', 34 / 50 * 100, [(50 - 34) / 50 * 100, 50 - 34, 50 / 34 * 100]);
  numeric('c8-fe-npk-de2', 40 * 0.15, [40 * 0.10, 40 * 0.25, 15]);
  // thang đo: chỉ một thang lớn hơn 0,4 A
  assert.deepEqual([50, 250, 3000].filter((r) => r > 0.4 * 1000), [3000]);
  assert.match(right('c8-ls-elec-de2'), /^Thang 3 A/);
  assert.ok(molar('NH₃') / 29 < 1); assert.match(right('c8-ml-density-de2'), /^Vị trí A/); assert.equal((17 / 29).toFixed(2), '0.59');
});

test('phương trình: cân bằng trong lời giải và đáp án đúng; phương án sai sai đúng chỗ đã nêu', () => {
  const term = '(?:\\d*(?:[A-Z][a-z]?[₀-₉]*|\\((?:[A-Z][a-z]?[₀-₉]*)+\\)[₀-₉]*)+[↓↑]?)', re = new RegExp(term + '(?: \\+ ' + term + ')* → ' + term + '(?: \\+ ' + term + ')*', 'g');
  const found = { vi: new Set(), en: new Set() };
  QS.forEach((q) => ['vi', 'en'].forEach((l) => {
    const texts = [q.prompt[l], q.explain[l], ...q.options.filter((o) => o.correct).flatMap((o) => [o.text[l], o.feedback[l]])];
    texts.forEach((t) => (t.match(re) || []).forEach((eq) => { found[l].add(eq); assert.ok(balanced(eq), q.id + ': ' + eq); }));
  }));
  // 9 phương trình khác nhau: H₂O₂, FeCl₃, NH₃, CH₄, Fe₂O₃, MgO, SO₂, Zn, CaCl₂
  assert.equal(found.vi.size, 9); assert.deepEqual([...found.vi].sort(), [...found.en].sort());
  const eq = 'c8-cv-equation-de1';
  assert.ok(wrongs(eq).filter((x) => balanced(x)).every((x) => !x.includes('FeCl₃')), 'balanced distractor changes the product');
  assert.equal(wrongs(eq).filter((x) => !balanced(x)).length, 2);
  assert.ok(right(eq).includes('FeCl₃'));
  assert.ok(balanced('MgO + 2HCl → MgCl₂ + H₂O'));
  // 2 H₂O₂ − 2 H₂O = 2 O = một O₂
  const b = side('2H₂O₂'), a = side('2H₂O');
  assert.deepEqual([b.H - a.H, b.O - a.O], [0, 2]); assert.equal(right('c8-rx-atoms-de2'), 'Một phân tử O₂');
  // oxide: đúng hai nguyên tố, có O
  const oxide = (f) => { const k = Object.keys(atoms(f)); return k.length === 2 && k.includes('O'); };
  byId['c8-ox-kind-de1'].options.forEach((o) => assert.equal(o.text.vi.split(', ').every(oxide), !!o.correct, o.text.vi));
  // hoá trị: Fe trong FeSO₄; Ca(NO₃)₂
  assert.equal(right('c8-sa-name-de1'), 'Iron(' + 'I'.repeat(1 * 2 / 1) + ') sulfate');
  const ca = atoms(right('c8-sa-name-de2'));
  assert.equal(ca.Ca * 2, ca.N * 1); assert.equal(ca.O, 3 * ca.N);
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
    // mọi chữ có dấu tiếng Việt đều đi kèm một dòng tiếng Anh
    const pairs = [...s.matchAll(/<g class="bi-svg"><text class="vi"[^>]*>([^<]*)<\/text><text class="en(?: en-swap)?"[^>]*>([^<]*)<\/text><\/g>/g)];
    pairs.forEach((p) => assert.ok(!VI.test(p[2]), p[2]));
    const lone = s.replace(/<g class="bi-svg">.*?<\/g>/g, '');
    [...lone.matchAll(/<text[^>]*>([^<]*)</g)].forEach((m) => assert.ok(!VI.test(m[1]) && !/\d,\d/.test(m[1]), q.id + ': ' + m[1]));
  });
});

const attrs = (tag) => Object.fromEntries([...tag.matchAll(/([\w-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));
const tags = (id, re) => (svg(id).match(new RegExp('<\\w+[^>]*' + re + '[^>]*>', 'g')) || []).map(attrs);
const points = (id, part) => tags(id, 'data-part="' + part + '"')[0].points.split(' ').map((p) => p.split(',').map(Number));

test('đo hình: ống nghiệm, nhiệt kế, phân tử, ion, mạch LED, phòng máy', () => {
  const ax = tags('c8-ls-chem-de2', 'data-part="axis"')[0], cl = tags('c8-ls-chem-de2', 'data-part="clamp"')[0];
  const L = Math.hypot(ax.x2 - ax.x1, ax.y2 - ax.y1), ux = (ax.x2 - ax.x1) / L, uy = (ax.y2 - ax.y1) / L;
  const along = (x, y) => (x - ax.x1) * ux + (y - ax.y1) * uy;
  assert.ok(Math.abs(along(+cl.x1, +cl.y1) - L * 2 / 3) < 0.5 && Math.abs(along(+cl.x2, +cl.y2) - L * 2 / 3) < 0.5, 'clamp 1/3 from the mouth');
  assert.ok(Math.abs((250 - ax.y1) / (250 - 172) - 2 / 3) < 0.01, 'bottom at 2/3 of the flame');
  assert.ok(+ax.x2 > +ax.x1 && 352 > +ax.x2, 'mouth points to An');
  const T = (part) => { const r = tags('c8-rx-energy-de1', 'data-part="' + part + '"')[0]; return 10 + (236 - r.y) / 4.5; };
  assert.equal(T('before'), 24); assert.equal(T('after'), 38);
  const tick = (svg('c8-rx-energy-de1').match(/>20<\/text>/g) || []).length; assert.equal(tick, 2);
  const at = (s) => tags('c8-rx-atoms-de2', 'data-atom="' + s + '"');
  const top = (l) => l.filter((c) => +c.cy < 150).length, low = (l) => l.filter((c) => +c.cy > 150).length;
  assert.deepEqual([top(at('H')), top(at('O')), low(at('H')), low(at('O'))], [4, 4, 4, 2]);
  const h = tags('c8-ab-react-de2', 'data-ion="H"').length, oh = tags('c8-ab-react-de2', 'data-ion="OH"').length;
  assert.deepEqual([h, oh], [3, 5]); assert.match(right('c8-ab-react-de2'), /^Xanh, vì còn dư ion OH⁻$/);
  const led = svg('c8-ls-elec-de1');
  const sign = (s) => +new RegExp('x="([\\d.]+)" y="76"[^>]*>' + s + '<').exec(led)[1];
  assert.ok(sign('−') < sign('\\+'), 'LED minus end faces the red terminal'); assert.match(right('c8-ls-elec-de1'), /Đảo lại/);
  const A = tags('c8-ml-density-de2', 'data-part="A"')[0], B = tags('c8-ml-density-de2', 'data-part="B"')[0];
  assert.ok(+A.y < 40 && +B.y > 180);
});

test('đo hình: đồ thị và biểu đồ khớp số liệu, đáp án suy ra từ hình', () => {
  const g = points('c8-rx-energy-de2', 'gas').map(([x, y]) => [(x - 66) / 48, (266 - y) / 1.7]);
  g.forEach(([t, v]) => near(v, Math.min(t, 4) * 20)); assert.equal((tags('c8-rx-energy-de2', 'data-part="off"')[0].x1 - 66) / 48, 4);
  const vol = {}; ['A', 'B', 'C', 'D'].forEach((k) => { vol[k] = tags('c8-so-conc-de2', 'data-part="' + k + '"')[0].height / 0.3; });
  assert.deepEqual(vol, { A: 300, B: 100, C: 200, D: 400 });
  const best = (o) => Object.keys(o).sort((x, y) => o[y] - o[x])[0];
  const cm = { A: 0.18 / 0.3, B: 0.07 / 0.1, C: 0.18 / 0.2, D: 0.24 / 0.4 };
  Object.values(cm).forEach((v) => assert.ok(byId['c8-so-conc-de2'].explain.en.includes(v.toFixed(1) + ' M')));
  assert.equal(right('c8-so-conc-de2'), 'Cốc ' + best(cm));
  const H = {}; ['A', 'B', 'C', 'D'].forEach((k) => { H[k] = tags('c8-st-yield-de2', 'data-tt="' + k + '"')[0].height / tags('c8-st-yield-de2', 'data-lt="' + k + '"')[0].height; });
  [['A', 15 / 20], ['B', 24 / 30], ['C', 30 / 40], ['D', 35 / 50]].forEach(([k, v]) => assert.ok(Math.abs(H[k] - v) < 0.002, k));
  assert.equal(right('c8-st-yield-de2'), 'Mẻ ' + best(H));
  const c1 = points('c8-rr-factors-de1', 'c1'), c2 = points('c8-rr-factors-de1', 'c2');
  assert.ok(c1[3][1] < c2[3][1] - 30, 'line 1 steeper'); assert.ok(Math.abs(c1[c1.length - 1][1] - c2[c2.length - 1][1]) < 1.5, 'same final volume');
  const pH = {}; tags('c8-ab-ph-de1', 'data-ph=').forEach((t) => { pH[t['data-ph']] = (+/^M([\d.]+)/.exec(t.d)[1] - 32) / 24; });
  assert.deepEqual(pH, { A: 3, B: 5, C: 7, D: 10 });
  assert.deepEqual(Object.keys(pH).filter((k) => pH[k] > 7), ['D']); assert.equal(right('c8-ab-ph-de1'), 'Dung dịch D');
  const curve = points('c8-ab-ph-de2', 'ph').map(([x, y]) => [(x - 60) / 7.8, (262 - y) / 13]);
  curve.forEach(([v, p]) => { if (Math.abs(v - 20) < 0.05) return assert.ok(Math.abs(p - 7) < 0.05); const d = (20 - v) * 0.1 / (20 + v); if (Math.abs(v - 20) > 0.5) assert.ok(Math.abs(p - (d > 0 ? -Math.log10(d) : 14 + Math.log10(-d))) < 0.05, v + ' ' + p); });
  const mark = (tags('c8-ab-ph-de2', 'data-part="mark"')[0].x1 - 60) / 7.8; near(mark, 15);
  assert.ok(curve.find(([v]) => Math.abs(v - 15) < 0.05)[1] < 7); assert.match(right('c8-ab-ph-de2'), /^Có tính acid/);
  const dose = {}; tags('c8-fe-safe-de2', 'data-dose=').forEach((t) => { dose[t['data-dose']] = +t.height; });
  assert.deepEqual(dose, { 5: 140, 10: 180, 15: 180, 20: 150 });
  const max = Math.max(...Object.values(dose)); assert.equal(right('c8-fe-safe-de2'), Math.min(...Object.keys(dose).filter((k) => dose[k] === max).map(Number)) + ' kg');
});

test('bảng: đọc lại từ hình rồi suy ra đáp án', () => {
  /** Các ô của bảng: chữ hiện ở chế độ tiếng Việt, theo thứ tự vẽ, bỏ hàng tiêu đề. */
  const cells = (id, cols, rows) => {
    const all = [...svg(id).matchAll(/<text(?: class="(\w+)[^"]*")?[^>]*>([^<]*)<\/text>/g)].filter((m) => m[1] !== 'en').map((m) => m[2]);
    return Array.from({ length: rows }, (_, r) => all.slice(cols * (r + 1), cols * (r + 2)));
  };
  const n = {};
  cells('c8-ml-mass-de2', 4, 4).forEach(([k, f, m, mm]) => { assert.equal(molar(f), +mm, f); n[k] = m / mm; });
  assert.deepEqual(n, { A: 0.5, B: 1, C: 2, D: 1.5 }); assert.equal(right('c8-ml-mass-de2'), 'Mẫu C');
  const cat = cells('c8-rr-catalyst-de1', 3, 4).map((r) => [r[0], val(r[1]), val(r[2])]);
  assert.equal(cat.reduce((s, r) => s + r[1], 0), cat.reduce((s, r) => s + r[2], 0), 'mass conserved');
  assert.equal(right('c8-rr-catalyst-de1'), 'Chất ' + cat.filter((r) => r[1] === r[2]).map((r) => r[0]).join());
  const ox = cells('c8-ox-kind-de2', 3, 4);
  assert.equal(right('c8-ox-kind-de2'), 'Oxide ' + ox.filter((r) => r[1] === '–' && r[2] === '✓').map((r) => r[0]).join());
  assert.equal(new Set(ox.map((r) => r[1] + r[2])).size, 4, 'one oxide of each kind');
  assert.deepEqual(cells('c8-sa-name-de2', 3, 3), [['−NO₃', 't', 't'], ['=CO₃', 't', 'k'], ['≡PO₄', 't', 'k']]);
  assert.ok(svg('c8-fe-npk-de2').includes('NPK 10-25-15') && svg('c8-fe-npk-de2').includes('40 kg'));
  ['186,4 g', '184,2 g', '186.4 g', '184.2 g'].forEach((t) => assert.ok(svg('c8-cv-law-de1').includes('>' + t + '<')));
});

test('hình không ghi đáp án', () => {
  const none = (id, words) => words.forEach((w) => ['svg', 'alt'].forEach((k) => {
    const s = k === 'svg' ? [...svg(id).matchAll(/<text[^>]*>([^<]*)</g)].map((m) => m[1]).join(' | ') : byId[id].figure.alt.vi + ' ' + byId[id].figure.alt.en;
    assert.ok(!s.toLowerCase().includes(w.toLowerCase()), id + ' ' + k + ': ' + w);
  }));
  none('c8-ls-chem-de1', ['nồng độ', 'concentration', '%']);
  none('c8-rx-atoms-de2', ['O₂']);
  none('c8-rx-energy-de1', ['toả nhiệt', 'exothermic', '24', '38']);
  none('c8-rx-energy-de2', ['thu nhiệt', 'endothermic']);
  none('c8-cv-law-de1', ['2,2 g', ' 2.2 g']);
  none('c8-rr-factors-de1', ['bột', 'powder']);
  none('c8-rr-catalyst-de1', ['xúc tác', 'catalyst']);
  none('c8-ab-ph-de1', ['xanh', 'blue', 'base']);
  none('c8-ab-ph-de2', ['tính acid', 'acidic']);
  none('c8-ox-kind-de2', ['oxide acid', 'acidic']);
  none('c8-fe-npk-de2', ['K₂O', '15%']);
  none('c8-st-yield-de2', ['%']);
});
