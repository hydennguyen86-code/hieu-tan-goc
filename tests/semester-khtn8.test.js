'use strict';
/* Đề ôn cuối học kì 1 KHTN 8 (science8, js/semester-khtn8.js): cấu trúc, tính lại mọi đáp số, đếm nguyên tử mọi phương trình,
 * kiểm từng phương án sai dạng số đúng là lỗi đã nêu, đo lại hình SVG. */
const assert = require('node:assert/strict');
const { test } = require('node:test');
const { load } = require('./helpers');

const { KL, run } = load({ lessons: true });
['js/quick-gold.js', 'js/courses.js', 'js/components.js', 'js/semester-khtn8.js'].forEach(run);
const E = KL.semesterExams.science8;
const plain = JSON.parse(JSON.stringify({ groups: E.groups, written: E.written, title: E.title, entry: E.entry, intro: E.intro }));
const items = plain.groups.flatMap((g) => g.items);
const byId = (id) => items.find((it) => it.question.id === id).question;
const rightOf = (id) => byId(id).options.find((o) => o.correct);

/* Các bài mà ĐỀ phủ. Môn có thêm bài mới thì danh sách này không phải đổi. */
const MAIN = {
  chemistry: ['c8-lab-safety', 'c8-reactions', 'c8-mole', 'c8-solutions', 'c8-conservation', 'c8-stoichiometry', 'c8-reaction-rate',
    'c8-acids-bases', 'c8-oxides', 'c8-salts', 'c8-fertilizers'],
  physics: ['p8-density', 'p8-pressure', 'p8-fluid-pressure', 'p8-buoyancy', 'p8-lever']
};
const OPTIONAL = {
  electricity: ['p8-charges', 'p8-circuits', 'p8-current-effects', 'p8-meters'],
  body: ['b8-movement', 'b8-digestion', 'b8-circulation', 'b8-breathing']
};
const PARTS = [MAIN.chemistry, MAIN.physics, OPTIONAL.electricity, OPTIONAL.body];

const close = (a, b, eps = 1e-9) => Math.abs(a - b) <= eps * Math.max(1, Math.abs(a), Math.abs(b));
const num = (s, lang) => parseFloat(lang === 'vi' ? s.replace(',', '.') : s);
const comma = (s) => s.replace(/(\d)\.(\d)/g, '$1,$2');

/** Bốn phương án là đúng bốn số này (theo thứ tự), số ở `at` là đáp án; đơn vị khớp ở cả hai ngôn ngữ. */
function numbers(id, values, at, unitVi, unitEn = unitVi, eps = 1e-9) {
  const q = byId(id);
  assert.equal(new Set(values).size, 4, id + ' four different values');
  for (const [lang, unit] of [['vi', unitVi], ['en', unitEn]]) {
    q.options.forEach((o, i) => {
      assert.ok(close(num(o.text[lang], lang), values[i], eps), `${id} ${lang} option ${i}: ${o.text[lang]} vs ${values[i]}`);
      assert.ok(o.text[lang].endsWith(unit), id + ' unit: ' + o.text[lang]);
      assert.equal(!!o.correct, i === at, id + ' key');
    });
  }
}
/** Dữ kiện phải còn trong đề, cả hai ngôn ngữ. */
const has = (id, ...parts) => parts.forEach((p) => { assert.ok(byId(id).prompt.vi.includes(comma(p)), id + ' vi ' + p); assert.ok(byId(id).prompt.en.includes(p), id + ' en ' + p); });

test('science8: 20 câu chính (12 Hoá, 8 Lí), 2 phần tuỳ chọn 4 câu, 3 tự luận; có ở trang ba phân môn lớp 8', () => {
  assert.equal(E.id, 'science8'); assert.equal(E.grade, 8);
  ['vatly8', 'hoahoc8', 'sinhhoc8'].forEach((c) => assert.equal(KL.courses.get(c).exam, 'science8', c));
  assert.deepEqual(plain.groups.map((g) => [g.items.length, !!g.optional]), [[12, false], [8, false], [4, true], [4, true]]);
  plain.groups.filter((g) => g.optional).forEach((g) => assert.ok(g.optionalLabel.vi && g.optionalLabel.en));
  assert.deepEqual(plain.written.map((w) => w.id), ['w1', 'w2', 'w3']);
  const ids = new Set();
  items.forEach(({ question: q }) => {
    assert.ok(!ids.has(q.id)); ids.add(q.id);
    assert.equal(q.type, 'mcq'); assert.ok(KL.validate.Q_KINDS.includes(q.kind), q.id);
    assert.equal(q.options.length, 4, q.id); assert.equal(q.options.filter((o) => o.correct).length, 1, q.id);
    assert.match(q.prompt.vi, /\?$/, q.id); assert.match(q.prompt.en, /\?$/, q.id);
    for (const lang of ['vi', 'en']) {
      assert.equal(new Set(q.options.map((o) => o.text[lang])).size, 4, q.id);
      assert.equal(new Set(q.options.map((o) => o.feedback[lang])).size, 4, q.id);
    }
  });
  const kinds = new Set(items.map((it) => it.question.kind));
  ['find-error', 'what-if', 'real-world', 'compute', 'explain'].forEach((k) => assert.ok(kinds.has(k), k));
});

test('science8: mỗi phần phủ đủ danh sách bài của đề, mọi link tới bài lớp 8 có thật', () => {
  PARTS.forEach((lessons, i) => {
    assert.deepEqual([...new Set(plain.groups[i].items.map((it) => it.review))].sort(), [...lessons].sort());
    lessons.forEach((id) => { assert.ok(KL.lessons[id], id + ' exists'); assert.equal(KL.nodes[id].grade, 8, id); });
  });
  plain.written.forEach((w) => {
    assert.ok(w.review.length);
    w.review.forEach((id) => assert.ok(PARTS.flat().includes(id) && KL.lessons[id], w.id + ' ' + id));
  });
  const old = new Set(PARTS.flat().flatMap((id) => { const s = KL.lessons[id].steps; return [...s.practice.questions, ...s.apply.questions].map((q) => q.prompt.vi); }));
  items.forEach(({ question: q }) => assert.ok(!old.has(q.prompt.vi), q.id + ' repeats a lesson question'));
});

test('science8: song ngữ đủ, dấu thập phân đúng, giọng văn đúng quy ước', () => {
  (function walk(v, where) {
    if (!v || typeof v !== 'object') return;
    if (typeof v.vi === 'string') {
      assert.ok(v.vi.trim() && v.en && v.en.trim(), where);
      assert.doesNotMatch(v.en, /[ăâđêôơưàảãạằẳẵặầẩẫậèẻẽẹềểễệìỉĩịòỏõọồổỗộờởỡợùủũụừửữựỳỷỹỵ]/i, where + ' en: ' + v.en);
      assert.doesNotMatch(v.vi, /\d\.\d/, where + ' vi: ' + v.vi);
      assert.doesNotMatch(v.en, /\d,\d(?!\d\d)/, where + ' en: ' + v.en);
      assert.doesNotMatch(v.vi, /(^|[.!?] )Con đã|Con quên|Con nhầm/, where + ' vi: ' + v.vi);
      assert.doesNotMatch(v.vi, /axit|bazơ|ôxít|oxit|hiđro|clorua|sunfat/i, where);
      assert.equal((v.vi.match(/\*\*/g) || []).length, (v.en.match(/\*\*/g) || []).length, where + ' bold');
    }
    Object.keys(v).forEach((k) => walk(v[k], where + '.' + k));
  })(plain, 'science8');
});

test('science8: vị trí và độ dài không mách đáp án; phản hồi câu sai không đọc ra đáp số', () => {
  const at = [0, 0, 0, 0], main = [0, 0, 0, 0];
  plain.groups.forEach((g) => g.items.forEach(({ question: q }) => { const i = q.options.findIndex((o) => o.correct); at[i]++; if (!g.optional) main[i]++; }));
  assert.deepEqual(at, [7, 7, 7, 7]); assert.deepEqual(main, [5, 5, 5, 5]);
  for (const lang of ['vi', 'en']) {
    for (const set of [items, items.slice(0, 20)]) {
      const hit = { max: [], min: [] };
      set.forEach(({ question: q }) => {
        const len = q.options.map((o) => o.text[lang].length), c = len[q.options.findIndex((o) => o.correct)];
        if (len.filter((l) => l === c).length > 1) return;
        ['max', 'min'].forEach((m) => { if (c === Math[m](...len)) hit[m].push(q.id); });
      });
      ['max', 'min'].forEach((m) => assert.ok(hit[m].length <= set.length / 3, `${lang} ${m}: ${hit[m]}`));
    }
    items.forEach(({ question: q }) => {
      const right = q.options.find((o) => o.correct).text[lang].toLowerCase();
      q.options.filter((o) => !o.correct).forEach((o) => assert.ok(!o.feedback[lang].toLowerCase().includes(right), q.id + ' ' + lang + ': ' + o.feedback[lang]));
    });
  }
});

/* ── Phương trình hoá học ── */
const SUB = '₀₁₂₃₄₅₆₇₈₉';
function atoms(formula) {
  const s = formula.replace(/[₀-₉]/g, (c) => SUB.indexOf(c)), out = {};
  let i = 0;
  const int = () => { let n = ''; while (/\d/.test(s[i] || '')) n += s[i++]; return n ? +n : 1; };
  (function group(into) {
    while (i < s.length && s[i] !== ')') {
      if (s[i] === '(') { const inner = {}; i++; group(inner); assert.equal(s[i++], ')'); const n = int(); for (const k in inner) into[k] = (into[k] || 0) + inner[k] * n; continue; }
      const m = /^[A-Z][a-z]?/.exec(s.slice(i)); assert.ok(m, 'cannot read ' + formula); i += m[0].length;
      into[m[0]] = (into[m[0]] || 0) + int();
    }
  })(out);
  return out;
}
const side = (text) => text.split(' + ').reduce((sum, term) => {
  const [, n, f] = /^(\d*)(.+)$/.exec(term.replace('↓', '')), a = atoms(f);
  for (const k in a) sum[k] = (sum[k] || 0) + a[k] * (n ? +n : 1);
  return sum;
}, {});
const TERM = '\\d*[A-Z][A-Za-z₀-₉()]*↓?', EQUATION = new RegExp(`${TERM}(?: \\+ ${TERM})* → ${TERM}(?: \\+ ${TERM})*`, 'g');
const M = { H: 1, C: 12, O: 16, Al: 27, S: 32, Cl: 35.5, Ca: 40 };
const mass = (f) => Object.entries(atoms(f)).reduce((s, [k, n]) => s + M[k] * n, 0);

test('mọi phương trình hoá học đều cân bằng', () => {
  assert.deepEqual(atoms('Al₂(SO₄)₃'), { Al: 2, S: 3, O: 12 });
  assert.notDeepEqual(side('Al + HCl'), side('AlCl₃ + H₂'));
  const text = JSON.stringify(plain), seen = new Set(text.match(EQUATION));
  for (const eq of seen) { const [l, r] = eq.split(' → '); assert.deepEqual(side(l), side(r), eq); }
  assert.deepEqual([...seen].sort(), ['2Al + 6HCl → 2AlCl₃ + 3H₂', '2CO + O₂ → 2CO₂', 'BaCl₂ + Na₂SO₄ → BaSO₄↓ + 2NaCl', 'CaCO₃ → CaO + CO₂',
    'CuO + 2HCl → CuCl₂ + H₂O', 'Mg(OH)₂ + 2HCl → MgCl₂ + 2H₂O'].sort());
  assert.equal((text.match(/→/g) || []).length, (text.match(EQUATION) || []).length, 'no arrow outside a checked equation');
});

test('Hoá: đáp số và phương án sai tính lại được', () => {
  const drawn = [...byId('k8-c-2').figure.svg.matchAll(/data-atom="(\w)"/g)].map((m) => m[1]);
  const C = drawn.filter((a) => a === 'C').length, O = drawn.filter((a) => a === 'O').length;
  assert.equal(O, 2 * C); numbers('k8-c-2', [1, drawn.length / 2, O, C], 3, ' phân tử', '');
  has('k8-c-3', '12.395 L', '16 g', '25 °C, 1 bar'.split(',')[0]);
  const n = 12.395 / 24.79;
  numbers('k8-c-3', [16 / n, 16 * n, Math.round(1600 / 12.395) / 100, 24.79], 0, ' g/mol');
  const S = (t) => 0.05 * t * t - t + 25; has('k8-c-4', '50 °C', '10 °C', '100 g');
  numbers('k8-c-4', [S(50), S(10), S(50) - S(10), S(50) - S(30)], 2, ' g');
  has('k8-c-5', '14 g', '10 g', '2 g', '4 g');
  numbers('k8-c-5', [14 + 10, 2 + 4, 14 + 10 + 2 + 4, 14 + 10 - 2 - 4], 3, ' g');
  has('k8-c-6', '25 g', 'Ca = 40, C = 12, O = 16'); assert.equal(mass('CaCO₃'), 100); assert.equal(25 / mass('CaCO₃') * mass('CaO'), 14);
  assert.match(byId('k8-c-6').explain.vi, /0,25 × 56 = 14 g/); assert.match(rightOf('k8-c-6').text.vi, /cân được/);
  has('k8-c-12', '3 kg', '16-8-12');
  numbers('k8-c-12', [3 / 0.08, 3 / 0.12, 3 / 0.16, 3 * 0.12], 1, ' kg');
});

test('Hoá: câu lí luận kiểm bằng dữ kiện', () => {
  // c-7: đúng một cặp chỉ khác nhiệt độ
  const cells = [...byId('k8-c-7').figure.svg.matchAll(/<text(?: class="(\w+)")?[^>]*>([^<]+)</g)].filter((m) => m[1] !== 'en').map((m) => m[2]).slice(4);
  const rows = [0, 1, 2].map((i) => cells.slice(4 * i, 4 * i + 4)), pairs = [];
  assert.deepEqual(rows.map((r) => r[0]), ['1', '2', '3']);
  [[0, 1], [0, 2], [1, 2]].forEach(([a, b]) => { if (rows[a][1] !== rows[b][1] && rows[a][2] === rows[b][2]) pairs.push(`Lần ${a + 1} và lần ${b + 1}`); });
  assert.deepEqual(pairs, [rightOf('k8-c-7').text.vi]);
  // c-8
  has('k8-c-8', '4', '6', '25 °C'); assert.match(rightOf('k8-c-8').text.vi, /^pH 6 vẫn nhỏ hơn/);
  // c-9: sản phẩm chỉ gồm nguyên tố có sẵn và đúng loại phản ứng trung hoà
  assert.equal(rightOf('k8-c-9').text.vi, 'MgCl₂ và nước');
  // c-10: bảng tính chất theo bài Oxide
  const oxide = { CuO: [1, 0], 'SO₂': [0, 1], CO: [0, 0], 'Al₂O₃': [1, 1] };   // [với HCl, với NaOH]
  byId('k8-c-10').options.forEach((o) => assert.equal(!!o.correct, oxide[o.text.vi][0] === 1 && oxide[o.text.vi][1] === 0, o.text.vi));
  // c-11: đọc bảng tan từ hình, tráo ion
  const t = [...byId('k8-c-11').figure.svg.matchAll(/<text x[^>]*>([^<]+)</g)].map((m) => m[1]);
  const cat = t.slice(0, 3), table = {}; [3, 7].forEach((k) => { table[t[k]] = Object.fromEntries(cat.map((c, i) => [c, t[k + 1 + i]])); });
  assert.deepEqual(table, { 'Cl⁻': { 'Na⁺': 't', 'Mg²⁺': 't', 'Ba²⁺': 't' }, 'SO₄²⁻': { 'Na⁺': 't', 'Mg²⁺': 't', 'Ba²⁺': 'k' } });
  const ions = (f) => [cat.find((c) => f.startsWith(c.slice(0, 2))), f.includes('SO₄') ? 'SO₄²⁻' : 'Cl⁻'];
  byId('k8-c-11').options.forEach((o) => {
    const [a, b] = o.text.vi.split(' và ').map(ions);
    assert.equal(table[a[1]][a[0]] + table[b[1]][b[0]], 'tt', 'both start dissolved');
    assert.equal(!!o.correct, table[b[1]][a[0]] === 'k' || table[a[1]][b[0]] === 'k', o.text.vi);
  });
});

test('Lí: đáp số và phương án sai tính lại được', () => {
  has('k8-l-1', '50 cm³');
  const DA = 120 / 40, DB = 60 / 40;
  numbers('k8-l-1', [DB * 50, DA * 40, DA * 50, 120 + 50], 2, ' g');
  assert.deepEqual(byId('k8-l-2').options.map((o) => o.text.vi), ['Gấp 1,5 lần', 'Gấp 6 lần', 'Gấp 3 lần', 'Giảm một nửa']);
  assert.equal(rightOf('k8-l-2').text.vi, 'Gấp ' + comma(String(3 / 2)) + ' lần'); has('k8-l-2', '3', '2');
  // l-3: cùng F gấp đôi mà thứ tự áp suất đổi theo S, nên thiếu dữ kiện
  const p = (F, A) => F / A; assert.ok(p(2, 1) > p(1, 1) && p(2, 3) < p(1, 1) && p(2, 2) === p(1, 1));
  assert.match(rightOf('k8-l-3').text.vi, /^Chưa biết/);
  numbers('k8-l-7', [15 * 60 / 40, 15 * 40 / 60, 15, 15 * 0.4], 1, ' N');
  assert.equal(rightOf('k8-l-8').text.vi, 'Bìa ở sát chốt, tay ở cuối cán');
});

test('Điện, Cơ thể người: đáp án khớp suy luận', () => {
  // d-1: thử mọi dấu của B, C
  const ok = []; for (const b of [1, -1]) for (const c of [1, -1]) if (-1 * b > 0 && b * c < 0) ok.push(c);
  assert.deepEqual(ok, [1]); assert.match(rightOf('k8-d-1').text.vi, /^Dương/); has('k8-d-1', 'A', 'B', 'C');
  // d-2: đèn sáng khi cả hai công tắc đóng; đảo pin không đổi công tắc
  const lit = [[1, 1], [0, 0], [0, 1], [1, 0]].map(([a, b]) => !!(a && b));
  assert.deepEqual(byId('k8-d-2').options.map((o) => !!o.correct), lit);
  assert.equal(rightOf('k8-d-3').text.vi, 'Tác dụng sinh lí');
  numbers('k8-d-4', [1 + 4 * 0.1, 1 + 4 * 0.2, 2 + 0.2, 9], 1, ' V');
  assert.deepEqual(['k8-s-1', 'k8-s-2', 'k8-s-3'].map((id) => rightOf(id).text.vi), ['Cơ sau co, cơ trước dãn', 'Protein', 'Tâm nhĩ phải']);
  assert.match(rightOf('k8-s-4').text.vi, /^Lồng ngực khó rộng ra/);
});

test('hình: 9 hình rộng 400, chữ ≥ 20, nằm trong khung, đúng tỉ lệ, không hiện đáp số', () => {
  const figs = items.map((it) => it.question).filter((q) => q.figure);
  assert.equal(figs.length, 9);
  figs.forEach((q) => {
    const s = q.figure.svg, H = +/viewBox="0 0 400 (\d+)"/.exec(s)[1], labels = [...s.matchAll(/<text(?: class="(\w+)")? x="([\d.]+)" y="([\d.]+)" text-anchor="(\w+)" font-size="(\d+)"[^>]*>([^<]+)</g)];
    assert.equal(labels.length, (s.match(/<text/g) || []).length);
    labels.forEach(([, cls, x, y, anchor, size, label]) => {
      assert.ok(+size >= 20); assert.ok(+size * 300 / 400 >= 14, 'phone size');
      const w = label.length * 11, x0 = anchor === 'middle' ? +x - w / 2 : anchor === 'end' ? +x - w : +x;
      assert.ok(x0 >= 4 && x0 + w <= 396 && +y >= 20 && +y <= H - 8, q.id + ' label inside: ' + label);
      for (const lang of ['vi', 'en']) assert.notEqual(label, q.options.find((o) => o.correct).text[lang], q.id);
      if (cls !== 'en') assert.ok(!/[ăâđêôơưàảãạằẳẵặầẩẫậèẻẽẹềểễệìỉĩịòỏõọồổỗộờởỡợùủũụừửữựỳỷỹỵ]/i.test(label) || cls === 'vi', q.id + ' needs English: ' + label);
    });
    assert.equal((s.match(/class="vi"/g) || []).length, (s.match(/class="en"/g) || []).length);
    for (const lang of ['vi', 'en']) assert.ok(!q.figure.alt[lang].includes(q.options.find((o) => o.correct).text[lang]), q.id + ' alt');
  });
  assert.doesNotMatch(byId('k8-d-4').figure.alt.vi, /1,8|thứ tư|vạch thứ/);
});

test('hình: đo lại từ SVG', () => {
  const svg = (id) => byId(id).figure.svg;
  const attr = (tag, names) => names.map((n) => +new RegExp(' ' + n + '="([\\d.]+)"').exec(tag)[1]);
  const part = (id, name, names) => [...svg(id).matchAll(new RegExp('<\\w+[^>]*data-part="' + name + '"[^>]*>', 'g'))].map((m) => attr(m[0], names));
  const near = (a, b, tol, msg) => assert.ok(Math.abs(a - b) <= tol, `${msg}: ${a} vs ${b}`);
  const label = (id, text) => attr(new RegExp('<text[^>]*>' + text + '</text>').exec(svg(id))[0], ['x', 'y']);
  // Độ tan: thang từ chính nhãn trục
  const y0 = label('k8-c-4', '0')[1], g = (y0 - label('k8-c-4', '100')[1]) / 100, x10 = label('k8-c-4', '10')[0], x50 = label('k8-c-4', '50')[0];
  part('k8-c-4', 'dot', ['cx', 'cy']).forEach(([x, y], i) => { near((y0 - 7 - y) / g, [20, 40, 100][i], 0.1, 'solubility'); near(10 + (x - x10) * 40 / (x50 - x10), [10, 30, 50][i], 0.1, 'temperature'); });
  // Khối lượng riêng
  const m0 = label('k8-l-1', '0')[1], pg = (m0 - label('k8-l-1', '120')[1]) / 120, pc = (label('k8-l-1', '40')[0] - label('k8-l-1', '10')[0]) / 30;
  const slope = (n) => { const [x1, a, x2, b] = part('k8-l-1', n, ['x1', 'y1', 'x2', 'y2'])[0]; return (a - b) / pg / ((x2 - x1) / pc); };
  near(slope('a'), 3, 1e-9, 'A'); near(slope('b'), 1.5, 1e-9, 'B');
  // Hai bình: độ sâu 40, 40, 60 cm trên cùng một thang
  const at = (n) => part('k8-l-4', n, ['cy'])[0][0], [w1, h1] = part('k8-l-4', 'water1', ['y', 'height'])[0], [w2, h2] = part('k8-l-4', 'water2', ['y', 'height'])[0];
  assert.equal(w1 + h1, w2 + h2); assert.equal(at('A'), at('C'));
  const cm = (at('A') - w1) / 40; near((at('B') - w2) / cm, 40, 1e-9, 'B'); near((at('C') - w2) / cm, 60, 1e-9, 'C');
  assert.deepEqual(part('k8-l-4', 'depth', ['y1', 'y2']).map(([a, b]) => (b - a) / cm), [40, 40, 60]);
  assert.match(rightOf('k8-l-4').text.vi, /^A và B bằng nhau, C lớn nhất$/);
  // Ba quả cầu: thể tích phần chìm
  const [top, h] = part('k8-l-6', 'water', ['y', 'height'])[0], balls = part('k8-l-6', 'ball', ['cx', 'cy', 'r']);
  assert.equal(new Set(balls.map((b) => b[2])).size, 1);
  const sunk = balls.map(([, y, r]) => { const d = Math.max(0, Math.min(2 * r, y + r - top)); return d * d * (3 * r - d) / (4 * r ** 3); });
  near(sunk[0], 0.5, 1e-9, 'half'); assert.equal(sunk[1], 1); assert.equal(sunk[2], 1); near(balls[2][1] + balls[2][2], top + h, 3, 'on the bottom');
  assert.ok(balls[1][1] + balls[1][2] < top + h - 20); assert.match(rightOf('k8-l-6').text.vi, /^Quả 1 nhỏ nhất, quả 2 và 3 bằng nhau$/);
  // Đòn bẩy
  const [a1, a2] = part('k8-l-7', 'armL', ['x1', 'x2'])[0], [b1, b2] = part('k8-l-7', 'armR', ['x1', 'x2'])[0];
  assert.equal(a2, b1); near((a2 - a1) / 40, (b2 - b1) / 60, 1e-9, 'arms'); assert.equal(part('k8-l-7', 'left', ['x1'])[0][0], a1); assert.equal(part('k8-l-7', 'right', ['x1'])[0][0], b2);
  // Vôn kế: vạch cách đều, đọc kim theo hai vạch số 0 và 3
  const deg = ([x1, y1, x2, y2]) => Math.atan2(y1 - y2, x2 - x1) * 180 / Math.PI, ticks = part('k8-d-4', 'tick', ['x1', 'y1', 'x2', 'y2']);
  assert.equal(ticks.length, 16);
  const [nx1, ny1, nx2, ny2] = part('k8-d-4', 'needle', ['x1', 'y1', 'x2', 'y2'])[0], dir = ticks.map((t) => deg([nx1, ny1, t[2], t[3]]));
  dir.slice(1).forEach((d, i) => near(dir[i] - d, 10, 0.1, 'spacing'));
  near((dir[0] - deg([nx1, ny1, nx2, ny2])) / (dir[0] - dir[15]) * 3, 1.8, 0.01, 'reading');
});

test('tự luận: đáp số tính lại được, mỗi bài đủ 1 điểm', () => {
  plain.written.forEach((w) => {
    for (const [lang, re] of [['vi', /\((\d,\d+) điểm\)/g], ['en', /\((\d\.\d+) pts\)/g]]) {
      assert.equal([...w.solution[lang].matchAll(re)].reduce((s, m) => s + num(m[1], lang), 0), 1, w.id + ' ' + lang);
    }
  });
  const [w1, w2, w3] = plain.written, both = (w, value, unit) => {
    const s = String(+value.toFixed(6)); assert.ok(w.solution.vi.includes(`**${comma(s)}${unit}**`), w.id + ' vi ' + s); assert.ok(w.solution.en.includes(`**${s}${unit}**`), w.id + ' en ' + s);
  };
  const al = 2.7 / 27, h2 = al * 3 / 2, v = h2 * 24.79;
  both(w1, v, ' L'); both(w1, al * 6 / 2 / 0.25, ' M'); both(w1, 2.9748 / v * 100, '%');
  ['2,7 g', '250 mL', '2,9748 L', '25 °C, 1 bar'].forEach((p) => assert.ok(w1.prompt.vi.includes(p), p));
  const V = 10 * 6 * 5 / 1e6, P = 0.75 * 10, FA = 10000 * V;
  both(w2, 0.75 / V, ' kg/m³'); both(w2, P / (10 * 6 / 1e4), ' Pa'); both(w2, FA, ' N'); both(w2, P - FA, ' N');
  ['10 cm, 6 cm', '5 cm', '0,75 kg'].forEach((p) => assert.ok(w2.prompt.vi.includes(p), p));
  assert.match(w3.solution.vi, /biến đổi hoá học/); assert.match(w3.solution.vi, /CO₂/); assert.match(w3.solution.vi, /Không được trộn/); assert.match(w3.solution.vi, /báo ngay người lớn/);
});
