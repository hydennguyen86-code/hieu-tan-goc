/* Đề "Ôn giữa học kỳ 2 · Khoa học tự nhiên 9" (exams/khtn9-ghk2.js): cấu trúc, điểm, phủ đủ 22 kĩ năng, cân bằng đáp án;
 * tính lại đáp số và phương án sai dạng số từ dữ kiện; cân bằng phương trình; đo lại hình từ SVG. Tệp tự nạp đề, không dựa vào mockExams.FILES. */
'use strict';
const assert = require('node:assert/strict');
const { test } = require('node:test');
const { load, pathScripts } = require('./helpers');

const { KL, run } = load({ lessons: true, exams: [], now: '2027-02-28T20:00:00' });
// Môn "Ôn thi KHTN 9" theo khuôn khtn8; chỉ thêm tạm khi js/courses.js chưa có.
if (!KL.courses.get('khtn9')) KL.courses.list.push({ id: 'khtn9', grade: 9, subjects: ['physics', 'chemistry', 'biology'], examOnly: true, color: '#0d9488', soft: '#ccfbf1', icon: 'science', exam: '',
  title: { vi: 'Ôn thi KHTN', en: 'Science exams' }, full: { vi: 'Ôn thi Khoa học tự nhiên 9', en: 'Grade 9 science exams' }, chapters: [] });
run('exams/khtn9-ghk2.js');
pathScripts().forEach(run);
const ID = 'khtn9-ghk2', M = KL.mockExams, E = JSON.parse(JSON.stringify(M.get(ID)));
const ITEMS = E.groups.flatMap((g) => g.items), byId = (id) => ITEMS.find((x) => x.id === id) || E.written.find((x) => x.id === id);
const svg = (id) => byId(id).figure.svg, alt = (id, l) => byId(id).figure.alt[l || 'vi'];
const right = (id, l) => byId(id).options.find((a) => a.correct).text[l || 'vi'];
const near = (a, b, msg) => assert.ok(Math.abs(a - b) < 0.02, `${msg || ''} ${a} khác ${b}`);
/** Mọi số trong một chuỗi tiếng Việt (dấu phẩy thập phân, dấu cách hàng nghìn). */
const nums = (s) => (s.replace(/(\d) (?=\d{3})/g, '$1').match(/\d+(?:,\d+)?/g) || []).map((n) => Number(n.replace(',', '.')));
const optNums = (id) => byId(id).options.map((a) => nums(a.text.vi)[0]);
/** Thuộc tính số của các phần tử mang lớp cls. */
const els = (id, tag, cls) => [...svg(id).matchAll(new RegExp(`<${tag} class="${cls}"([^>]*)>`, 'g'))].map((m) => Object.fromEntries([...m[1].matchAll(/([\w-]+)="([^"]*)"/g)].map((a) => [a[1], isNaN(+a[2]) ? a[2] : +a[2]])));
/** Chữ của ô bảng [hàng][cột] bằng tiếng Việt. */
const cells = (id) => { const t = []; [...svg(id).matchAll(/<g class="cell" data-row="(\d)" data-col="(\d)">.*?<text[^>]*>([^<]*)</g)].forEach((m) => { (t[m[1]] = t[m[1]] || [])[m[2]] = m[3]; }); return t; };


const LESSONS = ['p9-energy-sources', 'c9-organic-alkanes', 'c9-alkenes', 'c9-fuels', 'c9-ethanol', 'c9-acetic-acid', 'c9-lipid-sugars', 'c9-starch-protein', 'c9-polymers', 'b9-dna-gene', 'b9-translation-mutation'];
const FIGS = ['q03', 'q04', 'q05', 'q08', 'q12', 'q14', 'q16', 'q18', 'q21', 'q22', 'q23', 'tl1', 'tl2'];
const MIN_EQ = 6;
/** Bảng để điều phối chép vào tags 'exam:khtn9-ghk2' của js/skill-map.js. */
const TAGS = { 'p9-es-fossil': 'q01 q02', 'p9-es-renew': 'q03', 'c9-oa-organic': 'q04', 'c9-oa-alkanes': 'q05', 'c9-al-structure': 'q06', 'c9-al-reactions': 'q07', 'c9-fu-sources': 'q08', 'c9-fu-use': 'q09',
  'c9-et-props': 'q10', 'c9-et-uses': 'q11', 'c9-aa-props': 'q12', 'c9-aa-uses': 'q13', 'c9-ls-lipid': 'q14', 'c9-ls-sugars': 'q15', 'c9-sp-starch': 'q16', 'c9-sp-protein': 'q17', 'c9-po-what': 'q18', 'c9-po-use': 'q19',
  'b9-dg-structure': 'q20', 'b9-dg-copy': 'q21', 'b9-tm-translation': 'q22 q24', 'b9-tm-mutation': 'q23' };
const ANSWERS = { q01: 'Nhà kính sưởi bằng nước nóng ngầm dưới đất', q02: 'Xác cây phải qua hàng triệu năm mới thành than', q11: 'CO₂, do nấm men biến glucose thành cồn và khí',
  q13: 'Hũ thuỷ tinh có nắp', q17: 'Protein bung ra, rối vào nhau rồi đông tụ', q19: 'Trên kệ gỗ trong kho mát, khô ráo' };
const COMPUTED = ['q03', 'q04', 'q05', 'q06', 'q07', 'q08', 'q09', 'q10', 'q12', 'q14', 'q15', 'q16', 'q18', 'q20', 'q21', 'q22', 'q23', 'q24'];

test('khung đề: 24 câu (3 + 6 + 4 + 6 + 5) + 3 tự luận, 7 + 3 điểm, 60 phút, giữa kì, mở ngày 1 tháng 3', () => {
  assert.deepEqual([...M.validate(M.get(ID))], []);
  assert.deepEqual([E.course, E.grade, E.month, E.final, E.minutes], ['khtn9', 9, 3, 'mid', 60]);
  assert.deepEqual(E.groups.map((g) => g.items.length), [3, 6, 4, 6, 5]);
  assert.deepEqual(ITEMS.map((x) => x.id), Array.from({ length: 24 }, (_, i) => 'q' + String(i + 1).padStart(2, '0')));
  assert.deepEqual(JSON.parse(JSON.stringify(M.points(M.get(ID)))), { written: 3, mcq: 7 });
  assert.equal(M.status({ mock: {} }, M.get(ID), new Date('2027-02-28T23:59:00')), 'locked');
  assert.equal(M.status({ mock: {} }, M.get(ID), new Date('2027-03-01T00:00:00')), 'new');
  ['compute', 'explain', 'find-error', 'what-if', 'real-world', 'connect'].forEach((k) => assert.ok(ITEMS.some((x) => x.kind === k), k));
});

test('phủ đủ 11 bài và mọi kĩ năng của 11 bài ấy', () => {
  assert.deepEqual([...new Set(ITEMS.map((x) => x.review))].sort(), [...LESSONS].sort());
  const all = KL.today.SKILLS.filter((s) => LESSONS.includes(s.lesson)).map((s) => s.id).sort();
  assert.equal(all.length, 22); assert.deepEqual(Object.keys(TAGS).sort(), [...all]);
});

/* ---------- tính lại ---------- */
test('q03: chỉ khoảng 0–6 và 18–24 giờ thiếu điện; cột đúng tỉ lệ', () => {
  const w = els('q03', 'rect', 'wind'), s = els('q03', 'rect', 'sun'), n = els('q03', 'line', 'need'), base = w[0].y + w[0].height, got = w.map((r) => { const t = s.find((a) => a.x === r.x); return (r.height + (t ? t.height : 0)) / 18; }), need = n.map((l) => (base - l.y1) / 18);
  assert.deepEqual([w.map((r) => r.height / 18), got, need], [[3, 2, 2, 4], [3, 7, 8, 4], [4, 5, 6, 7]]);
  const names = ['0–6', '6–12', '12–18', '18–24'], short = names.filter((_, i) => got[i] < need[i]);
  assert.equal(right('q03'), `Khoảng ${short.join(' giờ và ')} giờ`);
  assert.deepEqual(nums(alt('q03').replace(/\d+–\d+/g, '')), [3, 0, 4, 2, 5, 5, 2, 6, 6, 4, 0, 7]);
});

test('q04: đúng một thẻ là dẫn xuất hydrocarbon', () => {
  const c = [...svg('q04').matchAll(/font-size="26"[^>]*>([^<]+)</g)].map((m) => m[1]);
  assert.equal(c.length, 4);
  const ok = c.map((x) => { const a = atoms(x); return !!(a.C && a.H && Object.keys(a).length > 2 && !a.Na); });
  assert.deepEqual(ok, [false, false, true, false]); assert.equal(right('q04'), 'Thẻ C');
});

test('q05: 7 C, alkane nên 16 H; C nào cũng đủ bốn liên kết', () => {
  const c = (svg('q05').match(/class="carbon"/g) || []).length, b = els('q05', 'line', 'bond').length;
  assert.deepEqual([c, b], [7, 6]);
  const a = atoms(right('q05')); assert.deepEqual(a, { C: c, H: 4 * c - 2 * b }); assert.equal(a.H, 2 * c + 2);
  assert.deepEqual(byId('q05').options.map((x) => atoms(x.text.vi)), [{ C: 7, H: 16 }, { C: 6, H: 14 }, { C: 7, H: 14 }, { C: 7, H: 18 }]);
});

test('q06: chỉ một alkene nặng 70 amu', () => {
  const m = byId('q06').options.map((x) => mass(x.text.vi)); assert.deepEqual(m, [56, 70, 72, 70]);
  const ok = byId('q06').options.filter((x) => { const a = atoms(x.text.vi); return Object.keys(a).length === 2 && a.H === 2 * a.C && mass(x.text.vi) === 70; });
  assert.deepEqual(ok.map((x) => x.text.vi), [right('q06')]);
});

test('q07: số mol ethane và các phương án sai', () => {
  const [mix, br] = [0.5, 0.2]; optNums('q07').forEach((v, i) => near(v, [br, mix + br, mix - 2 * br, mix - br][i])); assert.equal(right('q07'), '0,3 mol');
});

test('q08: chất sôi dưới 100 °C còn là hơi; cột đúng số đo', () => {
  const v = els('q08', 'rect', 'boil').map((r) => r.height), n = ['C₅H₁₂', 'C₆H₁₄', 'C₈H₁₈', 'C₁₀H₂₂'];
  assert.deepEqual(v, [36, 69, 126, 174]); v.forEach((t, i) => assert.ok(alt('q08').includes(`${n[i]} ${t} °C`)));
  n.forEach((x) => { const a = atoms(x); assert.equal(a.H, 2 * a.C + 2); });
  assert.equal(right('q08'), n.filter((_, i) => v[i] < 100).join(' và '));
});

test('q09: gas bớt được và các phương án sai', () => {
  const g = (k) => 2400 / k / 50, want = [g(0.6), g(0.4) - g(0.6), g(0.4), 2400 * 0.2 / 50];
  optNums('q09').forEach((v, i) => near(v, want[i])); assert.equal(right('q09'), '40 g');
});

test('q10: khối lượng cồn từ độ cồn', () => {
  const want = [200 * 0.789, 50 * 0.789, 200 * 0.5, 200 * 0.5 * 0.789]; optNums('q10').forEach((v, i) => assert.ok(Math.abs(v - want[i]) < 1e-9)); assert.equal(right('q10'), '78,9 g');
});

test('q12: ống có khí theo dãy hoạt động và muối carbonate', () => {
  const T = [...svg('q12').matchAll(/y="195"[^>]*>([^<]+)</g)].map((m) => m[1]); assert.deepEqual(T, ['Fe', 'Ag', 'MgO', 'Na₂CO₃']);
  const beforeH = ['K', 'Na', 'Ca', 'Mg', 'Al', 'Zn', 'Fe', 'Pb'], gas = T.map((x, i) => (beforeH.includes(x) || x.endsWith('CO₃') ? i + 1 : 0)).filter(Boolean);
  assert.equal(right('q12'), 'Ống ' + gas.join(' và ống '));
});

test('q14: năng lượng chất béo và đường', () => {
  const [f, s] = cells('q14').slice(1).map((r) => nums(r[1])[0]); assert.deepEqual([f, s], [12, 20]);
  assert.deepEqual(optNums('q14'), [4 * s - 4 * f, 9 * s - 9 * f, 9 - 4, 9 * f - 4 * s]); assert.equal(right('q14'), 'Chất béo, hơn 28 kcal');
});

test('q15: khối lượng glucose', () => {
  near(mass('C₁₂H₂₂O₁₁'), 342); near(mass('C₆H₁₂O₆'), 180); const n = 68.4 / 342;
  optNums('q15').forEach((v, i) => near(v, [n * 180, 2 * n * 180, 68.4 / 2, 68.4][i])); assert.equal(right('q15'), '36 g');
});

test('q16: mỗi lọ ứng đúng một chất', () => {
  const P = { 'Tinh bột': ['Không tan', 'Xanh tím'], Glucose: ['Tan', 'Nâu vàng'], Cellulose: ['Không tan', 'Nâu vàng'] };
  const got = cells('q16').slice(1).map((r) => Object.keys(P).find((k) => P[k][0] === r[1] && P[k][1] === r[2])).join(', ').toLowerCase();
  assert.equal(right('q16').toLowerCase(), got);
});

test('q18: mạch 6 C, mỗi C hai F; monomer có đúng thành phần mắt xích', () => {
  const c = (svg('q18').match(/class="carbon"/g) || []).length, fl = (svg('q18').match(/>F</g) || []).length;
  assert.deepEqual([c, fl, els('q18', 'line', 'main').length], [6, 12, 5]);
  const ok = byId('q18').options.filter((x) => { const a = atoms(x.text.vi); return x.text.vi.includes('=') && a.F === (fl / c) * a.C && a.C === 2; });
  assert.deepEqual(ok.map((x) => x.text.vi), [right('q18')]);
});

test('q20: số nucleotide từ chiều dài', () => {
  const turn = 680 / 34; assert.deepEqual(optNums('q20'), [turn * 10, turn, turn * 10 * 2, 680 * 10]); assert.equal(right('q20'), '400');
});

/* ---------- từ gene đến protein ---------- */
const strip = (id, cls) => [...svg(id).matchAll(new RegExp(`<rect class="${cls}"[^>]*/><text[^>]*>([^<])<`, 'g'))].map((m) => m[1]).join('');
const RNA = { A: 'U', T: 'A', G: 'C', C: 'G' }, DNA = { A: 'T', T: 'A', G: 'C', C: 'G', U: 'A' }, chunks = (s) => s.match(/.{3}/g);
const table = (id) => Object.fromEntries(cells(id).slice(1).flatMap((r) => [[r[0], r[1]], [r[2], r[3]]]));
/** Mã di truyền chuẩn cho các codon dùng trong đề. */
const CODE = { AUG: 'Met', AAA: 'Lys', GGC: 'Gly', GUU: 'Val', UAA: 'Dừng', UGA: 'Dừng', CUU: 'Leu', CCU: 'Pro', GAA: 'Glu', GAC: 'Asp' };
const translate = (m, t) => { const out = []; for (const c of chunks(m)) { assert.ok(t[c], c); if (t[c] === 'Dừng') break; out.push(t[c]); } return out.join(' – '); };
test('q21: mạch khuôn bổ sung với mRNA', () => {
  const m = strip('q21', 'mrna'); assert.equal(m, 'ACGUAU'); assert.equal(strip('q21', 'template'), '??????');
  assert.equal(right('q21'), [...m].map((c) => DNA[c]).join('–'));
});

test('q22, tl2: bảng codon đúng mã di truyền; chuỗi amino acid dịch lại', () => {
  ['q22', 'tl2'].forEach((id) => Object.entries(table(id)).forEach(([c, a]) => assert.equal(CODE[c], a, c)));
  assert.equal(translate(strip('q22', 'mrna'), table('q22')), right('q22'));
  const t = strip('tl2', 'template'), m = [...t].map((c) => RNA[c]).join(''), sol = byId('tl2').solution.vi;
  assert.equal(t, 'TACCTTGGAATT'); assert.ok(sol.includes(`mRNA là ${chunks(m).join(' ')} `)); assert.ok(sol.includes(`Chuỗi là ${translate(m, table('tl2'))}.`));
  const mut = t.replace('CTT', 'CTG'), mm = [...mut].map((c) => RNA[c]).join('');
  assert.deepEqual([chunks(m)[1], chunks(mm)[1], translate(mm, table('tl2'))], ['GAA', 'GAC', 'Met – Asp – Pro']);
});

test('q23: hai mạch bổ sung, đoạn sau dài hơn đúng một cặp', () => {
  const [b, a] = ['before', 'after'].map((c) => strip('q23', c)), cut = (s) => [s.slice(0, s.length / 2), s.slice(s.length / 2)];
  const [b1, b2] = cut(b), [a1, a2] = cut(a); assert.equal([...b1].map((c) => DNA[c]).join(''), b2); assert.equal([...a1].map((c) => DNA[c]).join(''), a2);
  assert.equal(a1.length - b1.length, 1); assert.ok([...a1].some((_, i) => a1.slice(0, i) + a1.slice(i + 1) === b1));
  assert.equal([...b1].filter((c, i) => c !== a1[i]).length, 3);   // so từng cột thấy ba chỗ khác: phương án "Thay ba cặp"
  assert.equal(right('q23'), 'Thêm một cặp nucleotide');
});

test('q24: số nucleotide từ số amino acid', () => { assert.deepEqual(optNums('q24'), [120 * 3, 121, 121 * 3, 122 * 3]); assert.equal(right('q24'), '363'); });

test('tl1: khối lượng ethyl acetate', () => {
  near(mass('C₂H₅OH'), 46); near(mass('CH₃COOC₂H₅'), 88); near(4.6 / 46 * 88, 8.8);
  ['4,6 : 46 = 0,1 mol', '0,1 · 88 = 8,8 g'].forEach((s) => assert.ok(byId('tl1').solution.vi.includes(s), s));
});

test('tl3: điện và CO₂ bớt được', () => {
  near(5 * 0.7 * 30, 105); near(105 * 0.7, 73.5); ['5 · 70% = 3,5 kWh', '3,5 · 30 = 105 kWh', '105 · 0,7 = 73,5 kg'].forEach((s) => assert.ok(byId('tl3').solution.vi.includes(s), s));
});

test('hình và alt không lộ đáp án', () => {
  assert.doesNotMatch(alt('q05') + alt('q05', 'en'), /bảy|seven|sáu|six|\d/i); assert.doesNotMatch(alt('q12'), /khí/i); assert.doesNotMatch(alt('q14'), /kcal/);
  assert.doesNotMatch(alt('q16') + alt('q16', 'en'), /tinh bột|glucose|cellulose|starch/i); assert.doesNotMatch(alt('q18'), /=/); assert.doesNotMatch(alt('q23') + alt('q23', 'en'), /thêm|mất|added|lost/i);
});

/* ---------- công thức, phương trình hoá học ---------- */
const SUB = '₀₁₂₃₄₅₆₇₈₉', AMU = { H: 1, C: 12, N: 14, O: 16, F: 19, Na: 23, Al: 27, Cl: 35.5, K: 39, Ca: 40, Fe: 56, Br: 80, Ag: 108 };
const plain = (s) => [...s].map((c) => (SUB.includes(c) ? SUB.indexOf(c) : c)).join('');
/** Đếm nguyên tử của một công thức (có ngoặc, gạch nối, nối đôi). */
const atoms = (formula) => {
  const s = plain(formula).replace(/[–=\s]/g, ''), stack = [{}]; let m; const re = /([A-Z][a-z]?)(\d*)|(\()|(\))(\d*)/g;
  while ((m = re.exec(s))) {
    if (m[1]) stack[0][m[1]] = (stack[0][m[1]] || 0) + (+m[2] || 1);
    else if (m[3]) stack.unshift({});
    else { const g = stack.shift(); Object.keys(g).forEach((k) => { stack[0][k] = (stack[0][k] || 0) + g[k] * (+m[5] || 1); }); }
  }
  assert.equal(stack.length, 1, formula); return stack[0];
};
const mass = (formula) => Object.entries(atoms(formula)).reduce((a, [k, n]) => { assert.ok(AMU[k], k); return a + AMU[k] * n; }, 0);
const side = (s) => { const t = {}; s.split(' + ').forEach((x) => { const [, k, f] = /^(\d*)(.*)$/.exec(x.replace(/\((?:glucose|fructose)\)/, '').trim()); const a = atoms(f); Object.keys(a).forEach((e) => { t[e] = (t[e] || 0) + a[e] * (+k || 1); }); }); return t; };
const EQ = /(?:\d*[A-Z(][A-Za-z₀-₉()]*(?: \((?:glucose|fructose)\))?)(?: \+ \d*[A-Z(][A-Za-z₀-₉()]*(?: \((?:glucose|fructose)\))?)* [→⇌] (?:\d*[A-Z(][A-Za-z₀-₉()]*(?: \((?:glucose|fructose)\))?)(?: \+ \d*[A-Z(][A-Za-z₀-₉()]*(?: \((?:glucose|fructose)\))?)*/g;
test('mọi phương trình hoá học trong đề đều cân bằng', () => {
  const found = new Set((JSON.stringify(E).match(EQ) || []).filter((s) => /[₀-₉]/.test(s)));
  assert.ok(found.size >= MIN_EQ, [...found].join('\n'));
  found.forEach((s) => { const [l, r] = s.split(/ [→⇌] /); assert.deepEqual(side(l), side(r), s); });
});

/* ---------- câu kiến thức ---------- */
test('câu kiến thức: khoá đáp án đúng', () => Object.keys(ANSWERS).forEach((id) => assert.equal(right(id), ANSWERS[id], id)));

test('mỗi câu đều có đáp số được kiểm trong tệp này', () => {
  assert.deepEqual([...Object.keys(ANSWERS), ...COMPUTED].sort(), ITEMS.map((x) => x.id).sort());
});

/* ---------- cân bằng, lời văn ---------- */
test('bốn phương án, một đáp án đúng, vị trí 6/6/6/6, độ dài không mách nước', () => {
  const pos = [0, 0, 0, 0];
  ITEMS.forEach((x) => { assert.equal(x.options.length, 4, x.id); assert.equal(x.options.filter((a) => a.correct).length, 1, x.id); pos[x.options.findIndex((a) => a.correct)]++; });
  assert.deepEqual(pos, [6, 6, 6, 6]);
  ['vi', 'en'].forEach((l) => {
    let long = 0, short = 0;
    ITEMS.forEach((x) => {
      const n = right(x.id, l).length, rest = x.options.filter((a) => !a.correct).map((a) => a.text[l].length);
      if (n > Math.max(...rest)) long++;
      if (n < Math.min(...rest)) short++;
      assert.equal(new Set(x.options.map((a) => a.text[l])).size, 4, `${x.id} ${l} trùng phương án`);
      assert.equal(new Set(x.options.map((a) => a.feedback[l])).size, 4, `${x.id} ${l} trùng phản hồi`);
    });
    assert.ok(long <= 8 && short <= 8, `${l}: dài nhất ${long}, ngắn nhất ${short}`);
  });
});

test('phản hồi câu sai không đọc ra đáp án; giọng văn, dấu thập phân đúng', () => {
  ITEMS.forEach((x) => ['vi', 'en'].forEach((l) => {
    x.options.filter((a) => !a.correct).forEach((a) => assert.ok(!a.feedback[l].toLowerCase().includes(right(x.id, l).toLowerCase()), `${x.id} ${l}: phản hồi lộ đáp án`));
    assert.doesNotMatch(x.options.find((a) => a.correct).feedback[l], /^(Đúng rồi|Chính xác|Correct|Right)/, x.id);
    assert.doesNotMatch(x.prompt[l], /câu trên|như trên|question above/i, x.id);
  }));
  const walk = (v, p) => {
    if (v && typeof v.vi === 'string') {
      assert.doesNotMatch(v.vi, /\d\.\d/, `${p} vi`); assert.doesNotMatch(v.en, /\d,\d/, `${p} en`);
      assert.doesNotMatch(v.vi, /Con đã|lũy|học kì|oxi\b|thủy|hóa |axit/, p);
    } else if (v && typeof v === 'object') Object.keys(v).forEach((k) => walk(v[k], p + '.' + k));
  };
  walk({ t: E.title, s: E.scope, i: E.intro, g: E.groups, w: E.written }, 'đề');
});

test('tự luận: điểm từng ý cộng đủ, vi và en khớp, có phần tự chấm', () => {
  E.written.forEach((w) => {
    const vi = [...w.solution.vi.matchAll(/\((\d,\d+) điểm\)/g)].map((m) => +m[1].replace(',', '.')), en = [...w.solution.en.matchAll(/\((\d\.\d+) pts\)/g)].map((m) => +m[1]);
    near(vi.reduce((a, b) => a + b), w.points, w.id); assert.deepEqual(vi, en); assert.equal(vi.length, 4);
    ['Đúng hết', 'Đúng một phần', 'Chưa đúng'].forEach((s) => assert.ok(w.solution.vi.includes(`**${s}**`)));
    ['All right', 'Partly right', 'Not yet right'].forEach((s) => assert.ok(w.solution.en.includes(`**${s}**`)));
  });
});

/* ---------- hình ---------- */
test(`hình: ${FIGS.length} hình, khung 400, chữ cỡ 20 trở lên, không tràn, không đè chữ`, () => {
  const withFig = ITEMS.concat(E.written).filter((x) => x.figure);
  assert.deepEqual(withFig.map((x) => x.id), FIGS);
  const width = (t, size) => [...t].reduce((a, ch) => a + (/[iIl.,:;'|!tjfr ()]/.test(ch) ? 0.34 : /[mwMW%]/.test(ch) ? 0.9 : 0.58), 0) * size;
  withFig.forEach((x) => {
    const s = x.figure.svg, H = +/viewBox="0 0 400 ([\d.]+)"/.exec(s)[1];
    assert.ok(x.figure.alt.vi && x.figure.alt.en, x.id); assert.doesNotMatch(s, /NaN|undefined/, x.id);
    [...s.matchAll(/<line[^>]* x1="([\d.-]+)" y1="([\d.-]+)" x2="([\d.-]+)" y2="([\d.-]+)"/g)].forEach((m) => assert.ok(+m[1] >= 4 && +m[1] <= 396 && +m[3] >= 4 && +m[3] <= 396 && +m[2] >= 4 && +m[2] <= H && +m[4] >= 4 && +m[4] <= H, `${x.id}: ${m[0]}`));
    // chữ chỉ có một bản thì không được có dấu tiếng Việt
    [...s.matchAll(/<text x="[^>]*>([^<]*)</g)].forEach((m) => assert.doesNotMatch(m[1], /[à-ỹđ]/i, `${x.id}: ${m[1]}`));
    ['vi', 'en en-swap'].forEach((lang) => {
      const box = [...s.matchAll(/<text( class="([^"]+)")? x="([\d.]+)" y="([\d.]+)" text-anchor="(\w+)" font-size="(\d+)"[^>]*>([^<]+)</g)].filter((m) => !m[2] || m[2] === lang).map((m) => {
        const size = +m[6], w = width(m[7], size), left = m[5] === 'start' ? +m[3] : m[5] === 'end' ? +m[3] - w : +m[3] - w / 2;
        assert.ok(size >= 20, `${x.id} ${m[7]}`);
        assert.ok(left >= 2 && left + w <= 398 && +m[4] - size * 0.75 >= 2 && +m[4] <= H - 4, `${x.id} ${lang}: "${m[7]}" ra ngoài khung (${left}…${left + w}, y ${m[4]}/${H})`);
        return { t: m[7], l: left, r: left + w, top: +m[4] - size * 0.75, bot: +m[4] + 1 };
      });
      box.forEach((a, i) => box.slice(i + 1).forEach((b) => assert.ok(a.r <= b.l || b.r <= a.l || a.bot <= b.top || b.bot <= a.top, `${x.id} ${lang}: "${a.t}" đè "${b.t}"`)));
      [...s.matchAll(/<rect x="([\d.]+)"[^>]*? width="([\d.]+)"[^>]*\/><g class="cell"[^>]*>(.*?)(?=<rect|<\/svg>)/g)].forEach((c) => {
        [...c[3].matchAll(/<text( class="([^"]+)")?[^>]*font-size="(\d+)"[^>]*>([^<]+)</g)].filter((m) => !m[2] || m[2] === lang).forEach((m) => assert.ok(width(m[4], +m[3]) <= +c[2] - 2, `${x.id} ${lang}: "${m[4]}" tràn ô`));
      });
    });
  });
});

/* ---------- kĩ năng ---------- */
test('bảng kĩ năng phủ đủ mọi câu, mã có thật và cùng bài với câu', () => {
  assert.deepEqual(Object.values(TAGS).join(' ').split(' ').sort(), ITEMS.map((x) => x.id).sort());
  const wired = KL.skillMap.tags['exam:' + ID];   // chỉ so khi điều phối đã nối tags
  Object.keys(TAGS).forEach((k) => { const s = KL.today.skill(k); assert.ok(s, k); TAGS[k].split(' ').forEach((id) => { assert.equal(s.lesson, byId(id).review, `${k} ${id}`); if (wired) assert.equal(wired[id], k, id); }); });
});
