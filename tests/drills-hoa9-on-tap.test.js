/* Ôn tập kĩ năng Hoá học 9 (drills/hoa9-on-tap.js). Tự nạp tệp của mình, không dựa vào việc nối sẵn ở js/drills.js hay js/skill-map.js.
 * Kiểm khung và phủ kĩ năng, TÍNH LẠI đáp án và phương án sai dạng số, đọc lại bảng và đo hình từ SVG rồi suy ra đáp án,
 * đếm nguyên tử hai vế của mọi phương trình, đối chiếu điều dùng trong câu với bài gốc, cân bằng vị trí và độ dài đáp án. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
['drills/hoa9-on-tap.js', ...pathScripts()].forEach(env.run);
const plain = (x) => JSON.parse(JSON.stringify(x));
const SETS = plain(KL.hoa9OnTapDrills);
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

test('khung: 5 bộ, mỗi bộ 8–15 câu, phủ mọi kĩ năng c9-*, mỗi kĩ năng 2 câu, xem lại đúng bài', () => {
  const skills = plain(KL.skillMap.hoahoc9).filter((s) => /^c9-/.test(s.id));
  assert.deepEqual(SETS.flatMap((s) => s.levels.map((l) => l.key)).sort(), skills.map((s) => s.id).sort());
  assert.equal(SETS.length, 5);
  assert.equal(new Set(SETS.map((s) => s.id)).size, SETS.length);
  SETS.forEach((s) => {
    assert.match(s.id, /^hoa9-ot-[a-z0-9-]+$/);
    assert.match(s.title.vi, /^Hoá học 9 · /); assert.match(s.title.en, /^Chemistry 9 · /);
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
      // tiếng Anh cũng viết 1 500 như các bộ khác, không dùng dấu phẩy trong số
      const en = b.en;
      assert.ok(!/\d,\d/.test(en), q.id + ' en decimal: ' + b.en);
      assert.ok(!/Con đã/i.test(b.vi), q.id);
      const nums = (s) => (s.replace(/(\d),(\d)/g, '$1.$2').match(/\d+\.\d+/g) || []).sort();
      assert.deepEqual(nums(b.vi), nums(en), q.id + ' vi/en numbers');
    });
    ['vi', 'en'].forEach((l) => assert.match(q.prompt[l], /\?(?: \([A-Z][a-z]? = [^)]*\))?$/, q.id));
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

/* ---------- phương trình hoá học ---------- */
const SUB = '₀₁₂₃₄₅₆₇₈₉', MASS = { H: 1, C: 12, O: 16, Na: 23, Mg: 24, S: 32, Ca: 40, Cu: 64, Zn: 65, Ag: 108 }, N = 7;
const ELEMENTS = [...Object.keys(MASS), 'Al', 'N', 'Br'];
/** Số nguyên tử từng nguyên tố của một công thức; chỉ số ₙ tính là 7. */
const atoms = (f) => {
  const s = f.replace(/[–=]/g, '').replace(/ₙ/g, '@' + N + ';').replace(/[₀-₉]+/g, (m) => '@' + [...m].map((c) => SUB.indexOf(c)).join('') + ';');
  const stack = [{}], add = (o, el, n) => { o[el] = (o[el] || 0) + n; };
  let rest = s, m;
  while (rest) {
    if ((m = /^\(/.exec(rest))) stack.push({});
    else if ((m = /^\)(?:@(\d+);)?/.exec(rest))) { const g = stack.pop(); Object.entries(g).forEach(([e, n]) => add(stack[stack.length - 1], e, n * (m[1] || 1))); }
    else { m = /^([A-Z][a-z]?)(?:@(\d+);)?/.exec(rest); assert.ok(m && ELEMENTS.includes(m[1]), 'không đọc được ' + f + ' ở ' + rest); add(stack[stack.length - 1], m[1], +(m[2] || 1)); }
    rest = rest.slice(m[0].length);
  }
  assert.equal(stack.length, 1, f);
  return stack[0];
};
const mass = (f) => Object.entries(atoms(f)).reduce((s, [e, n]) => s + MASS[e] * n, 0);
const side = (t) => t.split(' + ').reduce((acc, x) => {
  const m = /^(\d+|n)?(.+)$/.exec(x), k = m[1] === 'n' ? N : +(m[1] || 1);
  Object.entries(atoms(m[2])).forEach(([e, n]) => { acc[e] = (acc[e] || 0) + n * k; });
  return acc;
}, {});
const TOKEN = '(?:\\d+|n)?\\(?[A-Z][A-Za-z₀-₉()–=]*ₙ?', EQ = new RegExp(TOKEN + '(?: \\+ ' + TOKEN + ')* → ' + TOKEN + '(?: \\+ ' + TOKEN + ')*', 'g');
const allText = (l) => QS.flatMap((q) => [q.prompt, q.explain, ...q.options.flatMap((o) => [o.text, o.feedback])].flatMap((b) => (b[l].match(EQ) || []).map((e) => [q.id, e])));

test('mọi phương trình cân bằng: đếm nguyên tử hai vế', () => {
  const vi = allText('vi'), en = allText('en');
  assert.deepEqual(vi, en, 'hai thứ tiếng ghi cùng phương trình');
  vi.forEach(([id, e]) => { const [a, b] = e.split(' → ').map(side); assert.deepEqual(a, b, id + ': ' + e); });
  // mũi tên còn lại chỉ có ở phương trình chữ của phản ứng xà phòng hoá
  const arrows = QS.flatMap((q) => [q.prompt, q.explain, ...q.options.flatMap((o) => [o.text, o.feedback])]).map((b) => (b.vi.match(/→/g) || []).length).reduce((a, b) => a + b, 0);
  assert.equal(arrows, vi.length + 1);
  assert.equal(vi.length, 16);
  assert.throws(() => assert.deepEqual(side('Cu + O₂'), side('CuO')), 'phép đếm phải bắt được phương trình lệch');
  // phân tử có trong bài gốc: phản ứng cùng dạng
  assert.deepEqual(atoms('CH₂=CH–CH₃'), { C: 3, H: 6 }); assert.deepEqual(atoms('CH₂Br–CHBr–CH₃'), { C: 3, H: 6, Br: 2 });
});

test('câu có đáp số: tính lại đáp án và từng phương án sai', () => {
  const done = [];
  const num = (s) => +/\d[\d ]*(?:,\d+)?/.exec(s)[0].replace(/ /g, '').replace(',', '.');
  const numeric = (id, answer, errors) => {
    done.push(id);
    near(num(right(id)), answer, id, 1e-9);
    const got = byId[id].options.filter((o) => !o.correct).map((o) => num(o.text.vi)).sort((a, b) => a - b);
    errors.slice().sort((a, b) => a - b).forEach((e, i) => near(got[i], e, id + ' sai', 1e-9));
    assert.equal(new Set([answer, ...errors].map((x) => x.toFixed(6))).size, 4, id);
    // bản tiếng Anh ghi cùng số
    byId[id].options.forEach((o) => near(+/\d[\d ]*(?:\.\d+)?/.exec(o.text.en)[0].replace(/ /g, ''), num(o.text.vi), id + ' en', 1e-9));
  };
  const zn = 6.5 / MASS.Zn;
  numeric('c9-mt-series-de2', zn * 2 * MASS.Ag, [zn * MASS.Ag, 6.5 * 2, zn / 2 * MASS.Ag]);
  const [m0, m1] = [...svg('c9-mt-apply-de2').matchAll(/<text(?: class="(\w+)[^"]*")?[^>]*>([\d,]+) g</g)].filter((m) => m[1] !== 'en').map((m) => val(m[2]));
  assert.deepEqual([m0, m1], [12.8, 15.2]);
  const O = m1 - m0; numeric('c9-mt-apply-de2', O / MASS.O * MASS.Cu, [m0, O / 32 * MASS.Cu, O]);
  assert.ok(O / 16 * 64 < m0); near(m0 / 64 * mass('CuO'), 16, 'nung hết', 1e-9);
  const ore = 194 / mass('ZnS');
  numeric('c9-ea-extract-de2', ore * MASS.Zn, [MASS.Zn, ore * mass('ZnO'), ore * 2 * MASS.Zn]);
  const left = 50 * 0.04 - 1.5, share = left / (50 - 1.5) * 100; done.push('c9-ea-alloys-de2');
  near(share, 1, '% carbon', 0.05); assert.ok(share < 2); assert.match(right('c9-ea-alloys-de2'), /^Thép, .*khoảng 1% carbon$/);
  numeric('c9-nm-uses-de2', (1.5 - 0.6) * 120, [1.5 * 120, 0.6 * 120, (1.5 + 0.6) * 120]);
  // khung C–C–O–C: số gạch đã dùng ở từng nguyên tử
  const H = (vC, vO) => [vC - 1, vC - 2, vO - 2, vC - 1].reduce((a, b) => a + b, 0);
  numeric('c9-oa-organic-de2', H(4, 2), [H(4, 4), 3 * 3, 3 * 2]);
  numeric('c9-oa-alkanes-de1', (20 - 2) / 2, [20 / 2, 20 - 2, (20 + 2) / 2]);
  numeric('c9-oa-alkanes-de2', 3 * 7 / 2, [3 * 7, 7, 3 * 6 / 2]);
  const hc = cells('c9-al-structure-de1', 3).map((r) => r.map(Number)); hc.forEach(([c, a, e]) => { assert.equal(a, 2 * c + 2); assert.equal(e, 2 * c); });
  numeric('c9-al-structure-de1', 2 * 8, [2 * 8 + 2, 2 * 8 - 2, hc[2][2] + 3]);
  numeric('c9-al-reactions-de2', 0.4 - 0.15, [0.15, 0.4 - 2 * 0.15, 0.4]);
  numeric('c9-fu-sources-de2', 200 * 0.95 - 200 * 0.75, [95 - 75, 200 * 0.95, 200 * 0.95 + 200 * 0.75]);
  const [b, a] = cells('c9-fu-use-de2', 2).map((r) => val(r[1]));
  numeric('c9-fu-use-de2', (b - a) * 15, [b - a, a * 15, (b - a) * 150]);
  numeric('c9-et-props-de2', 480 * 70 / 96, [480 * 0.7, 480 - 480 * 70 / 96, 480 - (96 - 70)]);
  const mg = 4.8 / MASS.Mg; numeric('c9-aa-props-de2', 2 * mg, [mg, mg / 2, 2 * 4.8]);
  numeric('c9-aa-uses-de2', 250 * 0.04, [4, 250 / 4, 250 - 250 * 0.04]);
  numeric('c9-ls-lipid-de2', 890 + 120 - 92, [890 + 120, 890 - 92, 890 + 120 + 92]);
  // tỉ lệ khối lượng thật của tristearin: (C₁₇H₃₅COO)₃C₃H₅ + 3NaOH
  assert.deepEqual([mass('(C₁₇H₃₅COO)₃C₃H₅'), 3 * mass('NaOH'), mass('C₃H₅(OH)₃'), 3 * mass('C₁₇H₃₅COONa')], [890, 120, 92, 918]);
  const can = svg('c9-ls-sugars-de2'), ml = +/Cả lon: (\d+) mL/.exec(can)[1], per = +/đường: (\d+) g/.exec(can)[1];
  numeric('c9-ls-sugars-de2', 2 * ml / 100 * per, [ml / 100 * per, 2 * per, per]);
  const st = 810 * 0.2, k = mass('C₆H₁₂O₆') / mass('C₆H₁₀O₅');
  numeric('c9-sp-starch-de2', st * k, [st, 810 * k, st - st / 162 * 18]);
  const aa = tags('c9-sp-protein-de2', 'data-aa=').map((t) => t['data-aa']), links = tags('c9-sp-protein-de2', 'data-link=').length;
  assert.equal(links, aa.length - 1);
  const cuts = aa.slice(0, -1).map((x, i) => (x === 'c' ? i : -1)).filter((i) => i >= 0), before = aa.map((x, i) => (x === 'c' ? i - 1 : -1)).filter((i) => i >= 0);
  numeric('c9-sp-protein-de2', cuts.length + 1, [cuts.length, aa.length, new Set([...cuts, ...before]).size + 1]);
  numeric('c9-fs-unit-de2', 14 / 0.4, [14, 14 * 0.4, 14 * 4]);
  const x = (23 - 12) / (32 - 12); numeric('c9-fs-mix-de2', 800 * x, [800 * (1 - x), 400, 800 * 23 / 32]);
  const unit = mass('CH₂CH(CH₃)'); assert.equal(unit, 42);
  numeric('c9-po-what-de2', unit * 1500, [28 * 1500, 27 * 1500, 43 * 1500]);
  numeric('c9-er-crust-de2', 112 / mass('CaO') * mass('Ca(OH)₂'), [112, 112 + 18, mass('Ca(OH)₂')]);
  numeric('c9-er-carbon-de2', 200 * 0.95 * 30, [200 * 0.05 * 30, 200 * 30, 200 * 0.95]);
  assert.deepEqual(QS.filter((q) => q.kind === 'compute').map((q) => q.id).sort(), done.sort());
});

test('nguyên tử khối ghi trong đề đúng và đủ cho phép tính', () => {
  QS.forEach((q) => [...q.prompt.vi.matchAll(/\b([A-Z][a-z]?) = (\d+)/g)].forEach((m) => assert.equal(+m[2], MASS[m[1]], q.id + ' ' + m[0])));
  const need = { 'c9-mt-series-de2': ['Zn', 'Ag'], 'c9-mt-apply-de2': ['Cu', 'O'], 'c9-ea-extract-de2': ['Zn', 'S'], 'c9-aa-props-de2': ['Mg'], 'c9-sp-starch-de2': ['C', 'H', 'O'], 'c9-po-what-de2': ['C', 'H'], 'c9-er-crust-de2': ['Ca', 'O', 'H'] };
  Object.entries(need).forEach(([id, els]) => ['vi', 'en'].forEach((l) => els.forEach((e) => assert.match(byId[id].prompt[l], new RegExp('\\b' + e + ' = ' + MASS[e] + '\\b'), id))));
});

test('điều dùng trong câu có trong bài gốc', () => {
  const has = (lesson, s) => assert.ok(lessonText(lesson).includes(s), lesson + ': ' + s);
  has('c9-ethanol', 'Uống ít vẫn có nguy cơ'); has('c9-ethanol', '100 mL dung dịch ở 20 °C'); has('c9-ethanol', 'natri trong dầu hoả');
  has('c9-acetic-acid', 'Acetic acid là acid yếu'); has('c9-acetic-acid', 'C₂H₅OH + O₂ → CH₃COOH + H₂O'); has('c9-acetic-acid', '2–5%');
  has('c9-fuels', 'Khí mỏ dầu có khoảng 75% methane'); has('c9-fuels', 'khoảng 95% methane'); has('c9-fuels', 'Khí CO không màu, không mùi');
  has('c9-lipid-sugars', 'không tan trong nước, tan trong xăng, dầu hoả'); has('c9-lipid-sugars', 'C₁₂H₂₂O₁₁ + H₂O → C₆H₁₂O₆ + C₆H₁₂O₆');
  has('c9-starch-protein', 'Protein đông tụ, còn liên kết peptide vẫn nguyên'); has('c9-earth-resources', 'CaO + H₂O → Ca(OH)₂');
  has('c9-earth-resources', '5% năng lượng'); has('c9-polymers', 'Recycle'); has('c9-organic-alkanes', 'dẫn xuất của hydrocarbon');
});

test('an toàn: không rủ nếm, uống, tự pha, tự đốt ở nhà', () => {
  QS.forEach((q) => [q.prompt, q.explain, ...q.options.map((o) => o.feedback)].forEach((b) => {
    assert.ok(!/(con|em) (hãy |thử |tự )?(nếm|uống|đốt|pha|trộn)/i.test(b.vi), q.id + ': ' + b.vi);
    assert.ok(!/tự làm ở nhà|ở nhà con (đốt|pha|trộn)/i.test(b.vi), q.id);
  }));
  // số liệu tự đặt trong câu có hình số liệu đều ghi giả sử
  ['c9-ea-alloys-de1', 'c9-ea-alloys-de2', 'c9-nm-uses-de1', 'c9-nm-uses-de2', 'c9-fu-sources-de1', 'c9-fu-use-de2', 'c9-ls-sugars-de2', 'c9-sp-starch-de2', 'c9-sp-protein-de2', 'c9-er-carbon-de1', 'c9-er-carbon-de2'].forEach((id) => {
    assert.match(byId[id].prompt.vi, /giả sử/i, id); assert.match(byId[id].prompt.en, /made-up|suppose/i, id);
  });
});

test('hình: ít nhất 1/3 số câu, khung 400, chữ ≥ 20, an toàn, nhãn và mô tả song ngữ', () => {
  const figs = QS.filter((q) => q.figure);
  assert.ok(figs.length >= QS.length / 3);
  figs.forEach((q) => {
    const s = q.figure.svg, h = +/^<svg viewBox="0 0 400 (\d+)"/.exec(s)[1];
    assert.ok(!/<script|\son\w+=|javascript:|<foreignObject|<image|href=/i.test(s), q.id);
    assert.ok(!/NaN|undefined/.test(s), q.id);
    assert.ok(!/>[^<]*[A-Za-z]\. [^<]*</.test(s), q.id + ': dấu phẩy trong danh sách bị đổi thành dấu chấm');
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
  const yes = (s) => /^có/.test(s);
  const trio = cells('c9-mt-series-de1', 3).map((r) => [r[0], yes(r[1]) + yes(r[2])]).sort((a, b) => b[1] - a[1]);
  assert.deepEqual(trio.map((r) => r[1]), [2, 1, 0]); assert.equal(right('c9-mt-series-de1'), trio.map((r) => r[0]).join(', '));
  const way = { Na: /Điện phân/, Mg: /Điện phân/, Fe: /CO|than/, Ag: /đẩy ra/ };
  assert.equal(right('c9-ea-extract-de1'), 'Dòng ' + only(cells('c9-ea-extract-de1', 3).filter((r) => !way[r[1]].test(r[2])))[0]);
  assert.equal(right('c9-ea-alloys-de1'), 'Mẫu ' + only(cells('c9-ea-alloys-de1', 4).filter((r) => r[1] === 'Fe' && val(r[2]) < 2 && /Cr, Ni/.test(r[3])))[0]);
  const who = (r) => (r[1] === 'không' ? 'lưu huỳnh' : /base/.test(r[2]) ? 'đồng' : 'than chì');
  assert.equal(right('c9-nm-compare-de1'), cells('c9-nm-compare-de1', 3).map((r) => r[0] + ' ' + who(r)).join(', '));
  // hai công thức cấu tạo là một chất khi viết ngược ra nhau
  const groups = (f) => f.split(/([–=])/), back = (f) => groups(f).reverse().map((g) => ({ 'CH₂': 'CH₂', 'CH₃': 'CH₃' }[g] || g)).join('');
  const d = cells('c9-al-structure-de2', 2); d.forEach((r) => assert.deepEqual(atoms(r[1]), { C: 4, H: 8 }, r[1]));
  const same = d.flatMap((r, i) => d.slice(i + 1).filter((t) => back(r[1]) === t[1]).map((t) => [r[0], t[0]]));
  assert.equal(right('c9-al-structure-de2'), 'Hình ' + only(same).join(' và hình '));
  const liq = cells('c9-et-props-de1', 3), alc = only(liq.filter((r) => r[1] === 'tan hết' && r[2] === 'sủi bọt'))[0], oil = only(liq.filter((r) => r[1] === 'nổi lên' && r[2] === 'không bọt'))[0];
  assert.equal(right('c9-et-props-de1'), alc + ' là ethylic alcohol, ' + oil + ' là dầu hoả');
  const jars = cells('c9-aa-uses-de1', 3), pair = jars.flatMap((r, i) => jars.slice(i + 1).filter((t) => r[1] !== t[1] && r[2] === t[2]).map((t) => [r[0], t[0]]));
  assert.equal(right('c9-aa-uses-de1'), 'Lọ ' + only(pair).join(' và lọ '));
  const sugar = (r) => (yes(r[1]) ? 'glucose' : yes(r[2]) ? 'saccharose' : 'nước cất');
  assert.equal(right('c9-ls-sugars-de1'), cells('c9-ls-sugars-de1', 3).map((r) => r[0] + ' ' + sugar(r)).join(', '));
  assert.match(right('c9-sp-protein-de1'), new RegExp('^Ống ' + only(cells('c9-sp-protein-de1', 2).filter((r) => r[1] === '100%'))[0] + ','));
  const [v1, g1, v2, g2] = byId['c9-fs-mix-de1'].prompt.vi.match(/\d+/g).map(Number), n1 = v1 * g1 / 1000, n2 = v2 * g2 / 1000, V = (v1 + v2) / 1000;
  const calc = [n1, n2, V, (n1 + n2) / V], mix = cells('c9-fs-mix-de1', 3), wrong = only(mix.filter((r, i) => Math.abs(val(r[2]) - calc[i]) > 1e-9));
  assert.equal(right('c9-fs-mix-de1'), 'Dòng ' + wrong[0]); near(val(wrong[2]), (g1 + g2) / 2, 'lấy trung bình cộng', 1e-9); near(calc[3], 18, '', 1e-9);
});

test('đo hình: thể của chất, đồ thị, thang pH, cột, mô hình phân tử', () => {
  const id = 'c9-nm-compare-de2', ticks = tags(id, 'data-tick='), t0 = ticks.find((t) => t['data-tick'] === '0'), t80 = ticks.find((t) => t['data-tick'] === '80'), deg = (t80.x1 - t0.x1) / 80;
  ticks.forEach((t) => near(+t.x1, +t0.x1 + t['data-tick'] * deg, 'vạch chia đều', 0.06));
  const at = (sub, T) => ['rắn', 'lỏng', 'khí'][only(tags(id, 'data-sub="' + sub + '"').filter((r) => +t0.x1 + T * deg > +r.x && +t0.x1 + T * deg < +r.x + +r.width))['data-state']];
  assert.equal(right(id), 'Chlorine ' + at('Chlorine', -20) + ', bromine ' + at('Bromine', -20));
  assert.deepEqual([at('Chlorine', -103), at('Chlorine', -101), at('Chlorine', -35), at('Chlorine', -33), at('Bromine', -8), at('Bromine', -6), at('Bromine', 58), at('Bromine', 60)], ['rắn', 'lỏng', 'lỏng', 'khí', 'rắn', 'lỏng', 'lỏng', 'khí']);
  const dye = points('c9-nm-uses-de1', 'dye').map(([x, y]) => [(x - 74) / 5.4, (236 - y) / 1.6]);
  [[0, 100], [10, 60], [20, 38], [30, 30], [40, 30], [50, 30]].forEach((p, i) => { near(dye[i][0], p[0], '', 0.02); near(dye[i][1], p[1], '', 0.1); });
  assert.ok(dye[5][1] > 0, 'vẫn còn chất màu khi đi ngang');
  const atom = {}; tags('c9-oa-organic-de1', 'data-atom=').forEach((t) => { atom[t['data-atom']] = (atom[t['data-atom']] || 0) + 1; });
  assert.match(right('c9-oa-organic-de1'), new RegExp('^C' + SUB[atom.C] + 'H' + SUB[atom.H] + 'O, dẫn xuất')); assert.equal(atom.O, 1);
  const ends = tags('c9-oa-organic-de1', 'data-bond=').flatMap((t) => t['data-bond'].split('-')).reduce((o, i) => { o[i] = (o[i] || 0) + 1; return o; }, {});
  assert.deepEqual(Object.values(ends), [4, 4, 4, 2, 1, 1, 1, 1, 1, 1], 'hoá trị C IV, O II, H I');
  const oil = (k) => tags('c9-fu-sources-de1', 'data-oil="' + k + '"').map((t) => t.width / 3.1), A = oil('A'), B = oil('B');
  [A, B].forEach((o) => near(o.reduce((a, b) => a + b, 0), 100, 'đủ 100 kg', 0.05));
  assert.equal(right('c9-fu-sources-de1'), 'Làm đường: dầu ' + (A[2] > B[2] ? 'A' : 'B') + ', trạm xăng: dầu ' + (A[0] > B[0] ? 'A' : 'B'));
  const mark = (v) => +tags('c9-aa-props-de1', 'data-ph="' + v + '"')[0].x1, cup = (c) => +tags('c9-aa-props-de1', 'data-cup="' + c + '"')[0].x1;
  assert.equal(cup('A'), mark(3)); assert.equal(cup('B'), mark(1)); assert.match(right('c9-aa-props-de1'), new RegExp('^Cốc ' + (cup('A') > cup('B') ? 'A' : 'B') + ' là acetic acid'));
  // acid 0,1 mol/L: HCl tách hết, acetic acid khoảng 1 trên 100 phân tử
  near(-Math.log10(0.1), 1, '', 1e-9); near(-Math.log10(0.1 / 100), 3, '', 1e-9);
  const spot = Object.fromEntries(tags('c9-sp-starch-de1', 'data-spot=').map((t) => [t['data-spot'], +t.cx])); assert.ok(spot['xanh tím'] < 200 && spot['nâu vàng'] > 200);
  const jar = Object.fromEntries(tags('c9-fs-unit-de1', 'data-bottle=').map((t) => [t['data-bottle'], t.height / 0.28])), g = { A: 40, B: 25 };
  near(jar.A, 250, '', 0.5); near(jar.B, 500, '', 0.5); ['A', 'B'].forEach((k) => assert.ok(svg('c9-fs-unit-de1').includes('>' + g[k] + '°N<')));
  assert.equal(right('c9-fs-unit-de1'), 'Độ đạm cao hơn: ' + (g.A > g.B ? 'A' : 'B') + ', nhiều nitrogen hơn: ' + (g.A * jar.A > g.B * jar.B ? 'A' : 'B'));
  const side = [...svg('c9-po-what-de1').matchAll(/<text[^>]*>(.*?)<\/text>/g)].map((m) => m[1].replace(/<[^>]*>/g, '')); 
  assert.equal(side.filter((x) => x === 'C').length, 6); assert.equal(side.filter((x) => /^C.*H/.test(x)).length, 3); assert.equal(side.filter((x) => x === 'H').length, 9);
  const T = bars('c9-er-crust-de1'), rise = (k) => (T[k + 1] - T[k + 0]) / 1.6; near(rise('A'), 53, '', 0.1); near(rise('B'), 0, '', 0.1);
  assert.match(right('c9-er-crust-de1'), /^A là vôi sống/);
  const co2 = points('c9-er-carbon-de1', 'co2').map(([x, y]) => [(x - 74) / 12, (236 - y) / 2000]);
  [[0, 0.06], [6, 0.07], [12, 0.04], [18, 0.03], [24, 0.06]].forEach((p, i) => { near(co2[i][0], p[0], '', 0.01); near(co2[i][1], p[1], '', 0.0002); });
  co2.slice(1).forEach((p, i) => assert.equal(p[1] < co2[i][1], p[0] > 6 && p[0] <= 18));
});

test('hình và mô tả không ghi đáp án', () => {
  const none = (id, words) => { const s = [...svg(id).matchAll(/<text[^>]*>([^<]*)</g)].map((m) => m[1]).join(' | ') + ' ' + byId[id].figure.alt.vi + ' ' + byId[id].figure.alt.en; words.forEach((w) => assert.ok(!s.toLowerCase().includes(w), id + ': ' + w)); };
  none('c9-ea-alloys-de1', ['inox', 'thép', 'gang', 'stainless']);
  none('c9-nm-compare-de1', ['đồng', 'lưu huỳnh', 'than chì', 'copper', 'sulfur', 'graphite']);
  none('c9-oa-organic-de1', ['c₃h₆o', 'dẫn xuất', 'derivative']);
  none('c9-et-props-de1', ['alcohol', 'dầu hoả', 'ethanol', 'kerosene']);
  none('c9-aa-props-de1', ['hcl', 'acetic']);
  none('c9-ls-sugars-de1', ['glucose', 'saccharose', 'sucrose']);
  none('c9-sp-starch-de1', ['tinh bột', 'starch', 'cellulose']);
  none('c9-sp-protein-de1', ['đông tụ', 'coagul', 'enzyme']);
  none('c9-fs-unit-de1', ['12,5', '10 g']);
  none('c9-po-what-de1', ['styrene', 'monomer']);
  none('c9-er-crust-de1', ['vôi', 'cao', 'lime']);
  none('c9-er-carbon-de1', ['quang hợp', 'hô hấp', 'photosynthesis', 'respiration']);
});
