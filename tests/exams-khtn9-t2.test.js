'use strict';
/* Đề thi thử tháng 2 Khoa học tự nhiên 9 (exams/khtn9-t2.js): khung đề, phủ kĩ năng, đáp số tính lại, phương án sai dạng số, hình đo từ SVG. */
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

// Tự nạp tệp đề, không dựa vào danh sách FILES trong js/mock-exams.js.
const ID = 'khtn9-t2';
const { KL, run } = load({ lessons: true, exams: [], now: '2026-05-10T08:00:00' });
if (!KL.mockExams.get(ID)) run(`exams/${ID}.js`);
// Bản sao thường, vì đề được nạp trong một ngữ cảnh vm khác.
const M = KL.mockExams, E = JSON.parse(JSON.stringify(M.get(ID)));
const items = E.groups.flatMap((g) => g.items), byId = (id) => items.find((x) => x.id === id) || E.written.find((x) => x.id === id);
const right = (x) => x.options.find((a) => a.correct), svg = (id) => byId(id).figure.svg, alt = (id) => byId(id).figure.alt;
const num = (s) => Number((/-?\d+(?:,\d+)?/.exec(String(s).replace(/(\d) (?=\d{3})/g, '$1')) || ['NaN'])[0].replace(',', '.'));
const near = (a, b, msg) => assert.ok(Math.abs(a - b) < 1e-6, `${msg || ''} ${a} khác ${b}`);
/** Đáp số đúng và ba số sai, mỗi số sai tính từ đúng một lỗi. */
const nums = (id, ok, wrong) => {
  near(num(right(byId(id)).text.vi), ok, id); near(Number(/\d+(?:\.\d+)?/.exec(right(byId(id)).text.en.replace(/(\d) (?=\d{3})/g, '$1'))[0]), ok, id);
  const got = byId(id).options.filter((a) => !a.correct).map((a) => num(a.text.vi)).sort((a, b) => a - b);
  wrong.slice().sort((a, b) => a - b).forEach((v, i) => near(got[i], v, id));
  assert.equal(new Set(got.concat(ok)).size, 4, id);
};
/** Số trong đề bài tiếng Việt, theo thứ tự (bỏ chỉ số dưới của công thức). */
const given = (id) => [...byId(id).prompt.vi.replace(/(\d) (?=\d{3})/g, '$1').matchAll(/(?<![A-Za-zÀ-ỹ])\d+(?:,\d+)?/g)].map((m) => num(m[0]));
const heights = (id, cls) => [...svg(id).matchAll(new RegExp(`<rect class="${cls}[^"]*"[^>]* height="([\\d.]+)"`, 'g'))].map((m) => Number(m[1]));
/** Bảng trong hình: rows[hàng][cột] là chữ tiếng Việt đầu tiên của ô. */
const cells = (id) => {
  const rows = [];
  [...svg(id).matchAll(/<g class="cell" data-row="(\d)" data-col="(\d)">(.*?)<\/text>/g)].forEach((m) => { (rows[m[1]] = rows[m[1]] || [])[m[2]] = m[3].replace(/<[^>]+>/g, ''); });
  return rows;
};
const figures = items.concat(E.written).filter((x) => x.figure);

const LESSONS = ['c9-ethanol', 'c9-acetic-acid', 'c9-lipid-sugars', 'c9-starch-protein', 'c9-polymers'], SCOPE = LESSONS, GROUPS = [9, 5, 4, 4];
const TAGS = { 'c9-et-props': 'q01 q02', 'c9-et-uses': 'q03 q04', 'c9-aa-props': 'q05 q06 q07', 'c9-aa-uses': 'q08 q09', 'c9-ls-lipid': 'q10 q11',
  'c9-ls-sugars': 'q12 q13 q14', 'c9-sp-starch': 'q15 q16', 'c9-sp-protein': 'q17 q18', 'c9-po-what': 'q19 q20', 'c9-po-use': 'q21 q22' };

test('khung đề: 22 câu + 2 tự luận, 7 + 3 điểm, 45 phút', () => {
  assert.equal(E.course, 'khtn9'); assert.equal(E.grade, 9); assert.equal(E.month, 2); assert.equal(E.minutes, 45); assert.equal(E.final, undefined);
  assert.deepEqual(E.groups.map((g) => g.items.length), GROUPS);
  assert.deepEqual([...M.validate(M.get(ID))], []);
  const p = M.points(E);
  assert.equal(p.written, 3); assert.equal(p.mcq, 7);
  assert.deepEqual(items.map((x) => x.id), items.map((_, i) => 'q' + String(i + 1).padStart(2, '0')));
  items.concat(E.written).forEach((x) => assert.ok(LESSONS.includes(x.review), `${x.id} ${x.review}`));
});

test('bốn phương án, đáp án đúng rải đều bốn vị trí, độ dài không mách nước', () => {
  const pos = [0, 0, 0, 0];
  items.forEach((x) => { assert.equal(x.options.length, 4, x.id); assert.equal(x.options.filter((a) => a.correct).length, 1, x.id); pos[x.options.findIndex((a) => a.correct)]++; });
  pos.forEach((n) => assert.ok(n === 5 || n === 6, pos.join('/')));
  ['vi', 'en'].forEach((l) => {
    let long = 0, short = 0;
    items.forEach((x) => {
      const n = right(x).text[l].length, rest = x.options.filter((a) => !a.correct).map((a) => a.text[l].length);
      if (n > Math.max(...rest)) long++;
      if (n < Math.min(...rest)) short++;
      assert.equal(new Set(x.options.map((a) => a.text[l])).size, 4, `${x.id} ${l} trùng phương án`);
    });
    assert.ok(long <= 7 && short <= 7, `${l}: dài nhất ${long}, ngắn nhất ${short}`);
  });
});

test('phản hồi câu sai không đọc ra đáp án; giọng văn, thuật ngữ và dấu thập phân đúng', () => {
  items.forEach((x) => x.options.filter((a) => !a.correct).forEach((a) => ['vi', 'en'].forEach((l) => {
    assert.ok(!a.feedback[l].toLowerCase().includes(right(x).text[l].toLowerCase()), `${x.id} ${l}: phản hồi lộ đáp án`);
  })));
  const walk = (v, path) => {
    if (v && typeof v.vi === 'string') {
      assert.doesNotMatch(v.vi, /\d\.\d/, `${path} vi`); assert.doesNotMatch(v.en, /\d,\d/, `${path} en`);
      assert.doesNotMatch(v.vi, /Con đã|lũy|ôxi|oxi\b|thủy|tủy|tụy|hóa /, path);
    } else if (v && typeof v === 'object') Object.keys(v).forEach((k) => walk(v[k], `${path}.${k}`));
  };
  walk({ t: E.title, s: E.scope, i: E.intro, g: E.groups, w: E.written }, 'đề');
});

/* ---------- tính lại từ hình và đề ---------- */
/** Đếm nguyên tử trong một công thức có chỉ số dưới, có cả dấu ngoặc. */
const SUB = '₀₁₂₃₄₅₆₇₈₉', sub = (t) => (t ? Number([...t].map((d) => SUB.indexOf(d)).join('')) : 1);
const atoms = (f) => {
  const st = [{}];
  [...f.matchAll(/(\()|\)([₀-₉]*)|([A-Z][a-z]?)([₀-₉]*)/g)].forEach((m) => {
    if (m[1]) return st.push({});
    if (m[3]) { const t = st[st.length - 1]; t[m[3]] = (t[m[3]] || 0) + sub(m[4]); return; }
    const g = st.pop(), t = st[st.length - 1]; Object.keys(g).forEach((k) => { t[k] = (t[k] || 0) + g[k] * sub(m[2]); });
  });
  return st[0];
};
const balanced = (eq) => {
  const [l, r] = eq.replace(/ \((?:glucose|fructose)\)/g, '').split(' → ').map((s) => s.split(' + ').reduce((a, z) => {
    const m = /^(\d*)(.+)$/.exec(z.trim()), c = atoms(m[2]); Object.keys(c).forEach((k) => { a[k] = (a[k] || 0) + c[k] * (m[1] || 1); }); return a; }, {}));
  Object.keys({ ...l, ...r }).forEach((k) => assert.equal(l[k], r[k], `${eq}: ${k}`));
};
const AR = { H: 1, C: 12, O: 16, Na: 23 }, mass = (f) => { const c = atoms(f); return Object.keys(c).reduce((a, k) => a + AR[k] * c[k], 0); };

test('mọi phương trình trong đề đều cân bằng', () => {
  ['C₂H₅OH + 3O₂ → 2CO₂ + 3H₂O', 'C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂', 'CH₃COOH + NaOH → CH₃COONa + H₂O', 'C₂H₅OH + O₂ → CH₃COOH + H₂O', '2CH₃COOH + CuO → (CH₃COO)₂Cu + H₂O',
    '2CH₃COOH + CaCO₃ → (CH₃COO)₂Ca + CO₂ + H₂O', 'C₆H₁₂O₆ + Ag₂O → C₆H₁₂O₇ + 2Ag', 'C₁₂H₂₂O₁₁ + H₂O → C₆H₁₂O₆ (glucose) + C₆H₁₂O₆ (fructose)'].forEach((eq) => {
    assert.ok(JSON.stringify(E).includes(eq), eq); balanced(eq);
  });
  assert.equal(mass('C₂H₅OH'), 46); assert.equal(mass('CH₃COOH'), 60); assert.equal(mass('C₆H₁₂O₆'), 180); assert.equal(mass('NaOH'), 40); assert.equal(mass('C₆H₁₀O₅'), 162);
});

test('q01, q02, q03: cồn cháy, glycerol với natri, lên men', () => {
  const n = 23 / 46;
  nums('q01', n * 3, [n, n * 2, 46 / 23 * 3]);
  const oh = 3, H = atoms('C₃H₅(OH)₃').H;
  nums('q02', oh / 2, [oh, H / 2, 1 / 2]);
  const m = given('q03')[0];
  assert.equal(m, 90); nums('q03', m / 180 * 2 * 46, [m / 180 * 46, m / 180 * 2 * 44, m]);
});

test('q05: chỉ dòng CuO ghi sai sản phẩm', () => {
  const truth = { Mg: 'Muối, H₂', CuO: 'Muối, H₂O', NaOH: 'Muối, H₂O', 'CaCO₃': 'Muối, CO₂, H₂O' };
  assert.deepEqual(cells('q05').slice(1).filter((r) => truth[r[1]] !== r[2]).map((r) => 'Dòng ' + r[0]), [right(byId('q05')).text.vi]);
});

test('q06: đếm phân tử trong bốn cốc', () => {
  const c = {};
  [...svg('q06').matchAll(/<g class="cupg" data-n="(\w)">(.*?)<\/g>/g)].forEach((m) => { const n = (k) => (m[2].match(new RegExp(`class="${k}"`, 'g')) || []).length; c[m[1]] = [n('acid'), n('free')]; assert.equal(n('free') + n('held'), n('acid')); });
  assert.deepEqual(c, { P: [12, 12], Q: [5, 5], R: [12, 2], S: [5, 1] });
  assert.deepEqual(Object.keys(c).filter((k) => c[k][0] > 10 && c[k][1] < c[k][0] / 2).map((k) => 'Cốc ' + k), [right(byId('q06')).text.vi]);
});

test('q07: số mol acid bằng số mol NaOH', () => {
  const m = given('q07')[0];
  assert.equal(m, 30); nums('q07', m / 60 * 40, [m, 40, m / 60 / 2 * 40]);
});

test('q08: đồ thị giấm lên tới 3% ở ngày 6 rồi nằm ngang', () => {
  const p = /class="curve" points="([^"]+)"/.exec(svg('q08'))[1].split(' ').map((z) => z.split(',').map(Number)).map(([x, y]) => [(x - 50) / 32, (200 - y) / 40]);
  [[0, 0], [2, 0.8], [4, 2], [6, 3], [8, 3], [10, 3]].forEach((e, i) => e.forEach((v, k) => near(p[i][k], v)));
});

test('q10: chỉ hình 4 có đuôi trong dầu, đầu ngoài nước', () => {
  const ok = [...svg('q10').matchAll(/<g class="soap" data-n="(\d)">(.*?)<\/g>/g)].filter((m) => {
    const d = /class="drop" cx="([\d.]+)" cy="([\d.]+)" r="([\d.]+)"/.exec(m[2]).slice(1).map(Number), far = (x, y) => Math.hypot(x - d[0], y - d[1]);
    const heads = [...m[2].matchAll(/class="head" cx="([\d.]+)" cy="([\d.]+)"/g)], tails = [...m[2].matchAll(/class="tail" x1="[\d.]+" y1="[\d.]+" x2="([\d.]+)" y2="([\d.]+)"/g)];
    assert.equal(heads.length, 8); assert.equal(tails.length, 8);
    return heads.every((h) => far(+h[1], +h[2]) > d[2]) && tails.every((t) => far(+t[1], +t[2]) < d[2]);
  }).map((m) => 'Hình ' + m[1]);
  assert.deepEqual(ok, [right(byId('q10')).text.vi]);
});

test('q11, q12, q14: đếm C của chất béo, bạc, nước trong saccharose', () => {
  const C = atoms('(C₁₇H₃₅COO)₃C₃H₅').C;
  nums('q11', C, [C - 3, 17 + 1 + 3, 17 * 3]);
  const g = given('q12').find((v) => v === 36), n = g / 180;
  nums('q12', n * 2 * 108, [n * 108, g * 2, n / 2 * 108]);
  const s = atoms('C₁₂H₂₂O₁₁');
  assert.equal(s.H, 2 * s.O); nums('q14', s.O, [s.H, s.C, s.H + s.O]);
});

test('q13: đếm hình trong khung', () => {
  const n = (k) => (svg('q13').match(new RegExp(`class="${k}"`, 'g')) || []).length, glu = n('glu'), fru = n('fru'), link = n('link');
  assert.deepEqual([glu, fru, link], [7, 4, 4]);
  nums('q13', glu, [link, glu + fru, glu - link]);
});

test('q15, q17: số mắt xích và số liên kết peptide', () => {
  const [M] = given('q15'), n = M / 162;
  assert.equal(M, 486000); nums('q15', n, [M / 180, 2 * n, 6 * n]);
  const [a] = given('q17');
  nums('q17', a - 1, [a, a + 1, 2 * a]);
});

test('q19: đoạn PP có 8 C mạch chính, 4 nhóm CH₃', () => {
  const n = (k) => (svg('q19').match(new RegExp(`class="${k}"`, 'g')) || []).length;
  assert.deepEqual([n('carbon'), n('methyl'), n('main'), n('side')], [8, 4, 7, 4]);
  nums('q19', n('methyl'), [n('carbon'), n('carbon') + n('methyl'), 3]);
});

test('q20: chỉ đường A có đoạn nằm ngang, ở 80 °C từ phút 3 đến phút 6', () => {
  const L = Object.fromEntries([...svg('q20').matchAll(/class="heat" data-n="(\w)" points="([^"]+)"/g)].map((m) => [m[1], m[2].split(' ').map((z) => z.split(',').map(Number)).map(([x, y]) => [(x - 62) / 30, 210 - y])]));
  assert.deepEqual(L, { A: [[0, 20], [3, 80], [6, 80], [9, 140]], B: [[0, 20], [9, 160]] });
});

test('q22: nhựa bớt được trong 30 ngày', () => {
  const [cups, g, pct, days] = given('q22'), all = cups * g * days / 1000;
  nums('q22', all * pct / 100, [all, all * (100 - pct) / 100, cups * g * pct / 100 / 1000]);
});

test('tl1, tl2: khối lượng acetic acid và glucose', () => {
  const g = given('tl1').find((v) => v === 360), n = g / 180 * 2;
  assert.ok(byId('tl1').solution.vi.includes(`2 · 2 = ${n} (mol)`) && byId('tl1').solution.vi.includes(`4 · 60 = ${n * 60} (g)`));
  const c = given('tl2').find((v) => v === 48.6);
  assert.ok(byId('tl2').solution.vi.includes(`48,6 · 180 : 162 = ${Math.round(c * 180 / 162 * 100) / 100} (kg)`));
  assert.deepEqual(cells('tl2').slice(1).map((r) => r[1]), ['Cellulose', 'Tơ tằm', 'PE', 'Nylon']);
});

const COMPUTED = ['q01', 'q02', 'q03', 'q05', 'q06', 'q07', 'q10', 'q11', 'q12', 'q13', 'q14', 'q15', 'q17', 'q19', 'q22'];
const ANSWERS = { q04: 'Cồn đã bay hơi gần hết khỏi khăn', q08: 'Có người đậy kín lọ nên thiếu oxygen', q09: 'Khí CO₂ sinh ra làm túi phồng, dễ bung', q16: 'Tinh bột trong ống đã bị cắt hết',
  q18: 'Nước sôi làm protein đông tụ, bám chặt hơn', q20: 'Mẫu B, vì các mạch PE dài ngắn khác nhau', q21: 'Chịu lực kém hơn, dễ cong và gãy' };

test('câu kiến thức: khoá đáp án đúng; mọi câu đều được kiểm', () => {
  Object.keys(ANSWERS).forEach((id) => assert.equal(right(byId(id)).text.vi, ANSWERS[id], id));
  assert.deepEqual(Object.keys(ANSWERS).concat(COMPUTED).sort(), items.map((x) => x.id));
});

test('tự luận: điểm từng ý cộng đủ, vi và en khớp nhau, có phần tự chấm', () => {
  assert.equal(E.written.length, 2);
  E.written.forEach((w) => {
    const vi = [...w.solution.vi.matchAll(/\((\d,\d+) điểm\)/g)].map((m) => num(m[1])), en = [...w.solution.en.matchAll(/\((\d\.\d+) pts\)/g)].map((m) => Number(m[1]));
    near(vi.reduce((a, b) => a + b), w.points, w.id); assert.deepEqual(vi, en);
    ['Đúng hết', 'Đúng một phần', 'Chưa đúng'].forEach((s) => assert.ok(w.solution.vi.includes(`**${s}**`), w.id));
    ['All right', 'Partly right', 'Not yet right'].forEach((s) => assert.ok(w.solution.en.includes(`**${s}**`), w.id));
  });
});

/* ---------- hình ---------- */
test('hình: ít nhất 8, khung 400, có alt, chữ cỡ 20 trở lên, không tràn, không đè chữ', () => {
  assert.ok(figures.length >= 8);
  const width = (t, size) => [...t].reduce((a, ch) => a + (/[iIl.,:;'|!tjfr ]/.test(ch) ? 0.34 : /[mwMW%]/.test(ch) ? 0.9 : 0.6), 0) * size;
  figures.forEach((x) => {
    const s = x.figure.svg, H = +/viewBox="0 0 400 ([\d.]+)"/.exec(s)[1];
    assert.ok(x.figure.alt.vi && x.figure.alt.en, x.id);
    ['vi', 'en en-swap'].forEach((lang) => {
      const box = [...s.matchAll(/<text( class="([^"]+)")? x="([\d.]+)" y="([\d.]+)" text-anchor="(\w+)" font-size="(\d+)"[^>]*>([^<]+)</g)].filter((m) => !m[2] || m[2] === lang).map((m) => {
        const size = +m[6], w = width(m[7], size), left = m[5] === 'start' ? +m[3] : m[5] === 'end' ? +m[3] - w : +m[3] - w / 2;
        assert.ok(size >= 20, `${x.id} ${m[7]}`);
        assert.ok(left >= 4 && left + w <= 396 && +m[4] - size * 0.75 >= 2 && +m[4] <= H - 4, `${x.id} ${lang}: "${m[7]}" ra ngoài khung (${left}…${left + w}, y ${m[4]}/${H})`);
        return { t: m[7], l: left, r: left + w, top: +m[4] - size * 0.75, bot: +m[4] + 1 };
      });
      box.forEach((a, i) => box.slice(i + 1).forEach((b) => assert.ok(a.r <= b.l || b.r <= a.l || a.bot <= b.top || b.bot <= a.top, `${x.id} ${lang}: "${a.t}" đè "${b.t}"`)));
      // chữ trong ô bảng không tràn mép ô
      [...s.matchAll(/<rect x="([\d.]+)"[^>]*? width="([\d.]+)"[^>]*\/><g class="cell"[^>]*>(.*?)(?=<rect|<\/svg>)/g)].forEach((c) => {
        [...c[3].matchAll(/<text( class="([^"]+)")?[^>]*font-size="(\d+)"[^>]*>([^<]+)</g)].filter((m) => !m[2] || m[2] === lang).forEach((m) => assert.ok(width(m[4], +m[3]) <= +c[2] - 4, `${x.id} ${lang}: "${m[4]}" tràn ô`));
      });
    });
  });
});

/* ---------- kĩ năng (điều phối chép bảng này vào js/skill-map.js) ---------- */
test('bảng kĩ năng phủ đủ mọi câu và mọi kĩ năng trong phạm vi, mã có thật và cùng bài', () => {
  const ids = Object.values(TAGS).join(' ').split(' ');
  assert.deepEqual([...ids].sort(), items.map((x) => x.id).sort());
  if (!KL.today) ['js/skill-map.js', 'js/today.js'].forEach(run);
  const skills = KL.today.SKILLS;
  Object.keys(TAGS).forEach((k) => { const s = skills.find((z) => z.id === k); assert.ok(s, k); TAGS[k].split(' ').forEach((id) => assert.equal(s.lesson, byId(id).review, `${k} ${id}`)); });
  skills.filter((s) => SCOPE.includes(s.lesson)).forEach((s) => assert.ok(TAGS[s.id], `thiếu kĩ năng ${s.id}`));
});
