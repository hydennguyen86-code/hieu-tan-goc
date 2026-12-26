/* Đề "Ôn cuối năm · Khoa học tự nhiên 9" (exams/khtn9-hk2.js): khung đề, phủ đủ 17 bài và mọi kĩ năng nửa sau, cân bằng đáp án;
 * tính lại đáp số và phương án sai dạng số; cân bằng phương trình; đo lại hình từ SVG. Tệp tự nạp đề, không dựa vào mockExams.FILES. */
'use strict';
const assert = require('node:assert/strict');
const { test } = require('node:test');
const { load, pathScripts } = require('./helpers');

const { KL, run } = load({ lessons: true, exams: [], now: '2027-05-10T08:00:00' });
// Môn "Ôn thi KHTN 9" theo khuôn khtn8; chỉ thêm tạm khi js/courses.js chưa có.
if (!KL.courses.get('khtn9')) KL.courses.list.push({ id: 'khtn9', grade: 9, subjects: ['physics', 'chemistry', 'biology'], examOnly: true, color: '#0d9488', soft: '#ccfbf1', icon: 'science', exam: '',
  title: { vi: 'Ôn thi KHTN', en: 'Science exams' }, full: { vi: 'Ôn thi Khoa học tự nhiên 9', en: 'Grade 9 science exams' }, chapters: [] });
run('exams/khtn9-hk2.js');
pathScripts().forEach(run);
const ID = 'khtn9-hk2', M = KL.mockExams, E = JSON.parse(JSON.stringify(M.get(ID)));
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


const EARLY = ['p9-energy-sources', 'c9-organic-alkanes', 'c9-alkenes', 'c9-fuels', 'c9-ethanol', 'c9-acetic-acid', 'c9-lipid-sugars', 'c9-starch-protein', 'c9-polymers', 'b9-dna-gene', 'b9-translation-mutation'];
const LATE = ['c9-earth-resources', 'b9-chromosomes-division', 'b9-sex-linkage', 'b9-chromosome-mutation', 'b9-human-genetics', 'b9-evolution'];
const FIGS = ['q03', 'q08', 'q09', 'q10', 'q12', 'q13', 'q14', 'q15', 'q17', 'q18', 'q20', 'q21', 'q23', 'q25', 'tl3'];
const MIN_EQ = 5;
/** Bảng để điều phối chép vào tags 'exam:khtn9-hk2' của js/skill-map.js. */
const TAGS = { 'p9-es-renew': 'q01', 'c9-oa-alkanes': 'q02', 'c9-al-reactions': 'q03', 'c9-fu-use': 'q04', 'c9-et-uses': 'q05', 'c9-aa-props': 'q06', 'c9-ls-lipid': 'q07', 'c9-sp-starch': 'q08', 'c9-po-what': 'q09', 'b9-tm-mutation': 'q10',
  'c9-er-crust': 'q11 q12', 'c9-er-carbon': 'q13', 'b9-cd-chromosomes': 'q14', 'b9-cd-division': 'q15', 'b9-sl-sex': 'q16', 'b9-sl-linkage': 'q17', 'b9-cm-types': 'q18', 'b9-cm-roles': 'q19',
  'b9-hg-human': 'q20 q21', 'b9-hg-tech': 'q22', 'b9-ev-selection': 'q23 q24', 'b9-ev-history': 'q25' };
/** Kĩ năng hỏi bằng tự luận. */
const WRITTEN_SKILLS = { 'b9-dg-structure': 'tl2', 'b9-dg-copy': 'tl2' };
const ANSWERS = { q05: 'Từ chối, vì chưa đủ 18 tuổi và bia vẫn hại sức khoẻ', q06: 'Chỉ H của nhóm –COOH phản ứng với NaOH', q08: 'Khi chuối chín, phần lớn tinh bột đã thành đường', q12: 'Clinker và thạch cao', q22: '4 → 2 → 3 → 1',
  q23: 'Cây thấp có sẵn ít bị cắt mất hoa nên để lại nhiều hạt hơn', q24: 'Di – nhập gene' };
const COMPUTED = ['q01', 'q02', 'q03', 'q04', 'q07', 'q09', 'q10', 'q11', 'q13', 'q14', 'q15', 'q16', 'q17', 'q18', 'q19', 'q20', 'q21', 'q25'];

test('khung đề: 25 câu (10 + 3 + 6 + 3 + 3) + 3 tự luận, 7 + 3 điểm, 60 phút, cuối năm, mở ngày 1 tháng 5', () => {
  assert.deepEqual([...M.validate(M.get(ID))], []);
  assert.deepEqual([E.course, E.grade, E.month, E.final, E.minutes], ['khtn9', 9, 5, true, 60]);
  assert.deepEqual(E.groups.map((g) => g.items.length), [10, 3, 6, 3, 3]);
  assert.deepEqual(ITEMS.map((x) => x.id), Array.from({ length: 25 }, (_, i) => 'q' + String(i + 1).padStart(2, '0')));
  assert.deepEqual(JSON.parse(JSON.stringify(M.points(M.get(ID)))), { written: 3, mcq: 7 });
  assert.equal(M.status({ mock: {} }, M.get(ID), new Date('2027-04-30T23:59:00')), 'locked');
  assert.equal(M.status({ mock: {} }, M.get(ID), new Date('2027-05-01T00:00:00')), 'new');
  ['compute', 'explain', 'find-error', 'what-if', 'real-world', 'connect'].forEach((k) => assert.ok(ITEMS.some((x) => x.kind === k), k));
});

test('phủ đủ 17 bài; 2/5 số câu nửa đầu, 3/5 nửa sau; mọi kĩ năng nửa sau có câu trắc nghiệm', () => {
  const all = [...EARLY, ...LATE], seen = new Set([...ITEMS, ...E.written].map((x) => x.review));
  assert.deepEqual([...seen].sort(), [...all].sort());
  assert.deepEqual([EARLY, LATE].map((l) => ITEMS.filter((x) => l.includes(x.review)).length), [10, 15]);
  const late = KL.today.SKILLS.filter((s) => LATE.includes(s.lesson)).map((s) => s.id); assert.equal(late.length, 12);
  late.forEach((k) => assert.ok(TAGS[k], k));
  Object.keys(WRITTEN_SKILLS).forEach((k) => { assert.ok(!TAGS[k]); assert.equal(KL.today.skill(k).lesson, byId(WRITTEN_SKILLS[k]).review, k); });
});

test('không lặp đề giữa kì: khác lời dẫn, khác hình', () => {
  run('exams/khtn9-ghk2.js'); const G = M.get('khtn9-ghk2'), old = Array.from(G.groups).flatMap((g) => Array.from(g.items)).concat(Array.from(G.written));
  const now = [...ITEMS, ...E.written];
  now.forEach((x) => old.forEach((y) => { assert.notEqual(x.prompt.vi, y.prompt.vi); if (x.figure && y.figure) assert.notEqual(x.figure.svg, y.figure.svg); }));
});

/* ---------- tính lại ---------- */
test('q01: số giờ chạy hết công suất', () => { assert.deepEqual(optNums('q01'), [240 * 2, 30 * 24, 240 / 2, 240 - 2]); assert.equal(right('q01'), '120 giờ'); });

test('q02: số phân tử O₂ khi đốt pentane', () => {
  const a = atoms('C₅H₁₂'), co2 = a.C, h2o = a.H / 2; assert.deepEqual([co2, h2o], [5, 6]);
  assert.deepEqual(optNums('q02'), [(2 * co2 + h2o) / 2, 2 * co2 + h2o, co2 + h2o, co2]); assert.equal(right('q02'), '8');
});

test('q03: chỉ một chất có C=C; C nào cũng đủ bốn liên kết', () => {
  const c = [...svg('q03').matchAll(/<g class="formula"><text[^>]*>([^<]+)</g)].map((m) => m[1]); assert.equal(c.length, 4);
  assert.deepEqual(c.map((x) => /C[H₀-₉]*=C/.test(x)), [false, true, false, false]); assert.equal(right('q03'), 'Chất B');
  assert.deepEqual(atoms(c[0]), { C: 3, H: 8 }); assert.deepEqual(atoms(c[1]), { C: 4, H: 8 }); assert.deepEqual(atoms(c[2]), { C: 2, H: 6, O: 1 }); assert.deepEqual(atoms(c[3]), { C: 2, H: 4, O: 2 });
});

test('q04: M trung bình của biogas', () => {
  near(mass('CH₄'), 16); near(mass('CO₂'), 44); const want = [(16 + 44) / 2, 0.4 * 16 + 0.6 * 44, 16, 0.6 * 16 + 0.4 * 44];
  byId('q04').options.forEach((x, i) => near(nums(x.text.vi)[0], want[i])); assert.ok(want[3] < 29 && want[1] > 29); assert.match(right('q04'), /^Nhẹ hơn một chút.*27,2$/);
});

test('q07: số mol glycerol', () => { optNums('q07').forEach((v, i) => near(v, [15, 15 * 3, 15 / 2, 15 / 3][i])); assert.equal(right('q07'), '5 mol'); });

test('q09: chỉ Hình 3 có cầu nối giữa các mạch', () => {
  const p = els('q09', 'rect', 'panel'), k = els('q09', 'line', 'cross'); assert.equal(k.length, 8);
  k.forEach((l) => assert.ok(l.x1 > p[2].x && l.x1 < p[2].x + p[2].width && l.y1 > p[2].y && l.y2 < p[2].y + p[2].height)); assert.equal(right('q09'), 'Hình 3');
});

test('q10: bảng codon đúng mã di truyền; chỉ D dừng sớm sau 9 amino acid', () => {
  const CODE = { UGC: 'Cys', UGG: 'Trp', AGU: 'Ser', UGA: 'Dừng' }, r = cells('q10').slice(1);
  r.forEach((x) => { assert.equal(CODE[x[1]], x[2]); assert.equal([...x[1]].filter((c, i) => c !== 'UGU'[i]).length, 1, x[1]); });
  assert.deepEqual(r.filter((x) => x[2] === 'Dừng').map((x) => x[0]), ['D']); assert.equal(right('q10'), `D, vì chuỗi dừng lại chỉ sau ${10 - 1} amino acid`);
});

test('q11: khối lượng nhôm trong Al₂O₃', () => {
  const m = mass('Al₂O₃'); assert.equal(m, 102); assert.deepEqual(optNums('q11'), [204 * 48 / m, 204 * 54 / m, 204 * 27 / m, 204 / 2]); assert.equal(right('q11'), '108 kg');
});

test('q13: carbon vào trừ carbon ra', () => {
  const v = [...svg('q13').matchAll(/<line class="(into|out)"[^>]*\/><polygon[^>]*\/><text[^>]*>(\d+)</g)].map((m) => [m[1], +m[2]]); assert.deepEqual(v, [['into', 10], ['into', 120], ['out', 122], ['out', 3]]);
  const net = v.reduce((a, [d, n]) => a + (d === 'into' ? n : -n), 0), sum = v.reduce((a, x) => a + x[1], 0);
  assert.deepEqual(optNums('q13'), [sum, 10, net + 3, net]); assert.equal(right('q13'), '5 tỉ tấn');
});

test('q14: đếm NST trong hình; các chiếc dài khác nhau', () => {
  const c = els('q14', 'rect', 'chr'), n = c.length; assert.equal(n, 5); assert.equal(new Set(c.map((r) => r.height)).size, n); assert.equal(els('q14', 'circle', 'cen').length, n);
  const o = els('q14', 'circle', 'cell')[0]; c.forEach((r) => [[r.x, r.y], [r.x + r.width, r.y], [r.x, r.y + r.height], [r.x + r.width, r.y + r.height]].forEach(([x, y]) => assert.ok(Math.hypot(x - o.cx, y - o.cy) < o.r)));
  assert.deepEqual(optNums('q14'), [n, 2 * n, 4 * n, 3 * n]); assert.equal(right('q14'), '10 NST');
});

test('q15: đồ thị 6 → 12 → 6 → 3, chép một lần, chia hai lần', () => {
  const p = /class="dna" d="M([^"]+)"/.exec(svg('q15'))[1].split(' L').map((a) => (212 - +a.split(' ')[1]) / 13); assert.deepEqual(p, [6, 6, 12, 12, 6, 6, 3, 3]);
  const up = p.filter((v, i) => i && v > p[i - 1]).length, down = p.filter((v, i) => i && v < p[i - 1]).length; assert.deepEqual([up, down, p.at(-1) / p[0]], [1, 2, 0.5]);
  assert.match(right('q15'), /^Giảm phân, vì cuối cùng chỉ còn một nửa/);
});

test('q16: số NST trong tinh trùng châu chấu', () => { const auto = 24 - 2; assert.deepEqual(nums(right('q16')), [auto / 2, auto / 2 + 1]); assert.deepEqual(byId('q16').options.map((x) => nums(x.text.vi)), [[12], [auto + 1], [11, 12], [12, 13]]); });

test('q17: kẻ bảng AB/ab tự thụ phấn', () => {
  const l = [...svg('q17').matchAll(/font-size="26"[^>]*>(\w)</g)].map((m) => m[1]); assert.deepEqual(l, ['A', 'B', 'a', 'b']);
  const g = [l[0] + l[1], l[2] + l[3]], n = {}; g.forEach((x) => g.forEach((y) => { const k = (/A/.test(x + y) ? 'cao' : 'thấp') + ', ' + (/B/.test(x + y) ? 'đỏ' : 'trắng'); n[k] = (n[k] || 0) + 1; }));
  assert.equal(right('q17'), Object.entries(n).map(([k, v]) => `${v} ${k}`).join(' : '));
});

test('q18: khúc CD lặp lại ngay cạnh', () => {
  const s = (c) => [...svg('q18').matchAll(new RegExp(`<rect class="${c}"[^>]*/><text[^>]*>([A-Z])<`, 'g'))].map((m) => m[1]).join('');
  assert.deepEqual([s('before'), s('after')], ['ABCDEF', 'ABCDEF'.replace('CD', 'CDCD')]); assert.equal(right('q18'), 'Lặp đoạn, số gene tăng lên');
});

test('q19: số NST của cây con 3n', () => { const n = 14 / 2, kid = 4 * n / 2 + n; assert.equal(kid, 3 * n); assert.deepEqual(optNums('q19'), [4 * n, kid, kid, 4 * n + 2 * n]); assert.equal(right('q19'), '21 NST, gần như không có hạt'); });

test('q20: thử mọi kiểu gene hợp với sơ đồ; chỉ mẹ luôn là Aa', () => {
  const G = ['AA', 'Aa', 'aa'], kid = (p, q, k) => [...p].some((x) => [...q].some((y) => [x, y].sort().join('') === k)), ok = [];
  G.forEach((ong) => G.forEach((ba) => G.forEach((me) => G.forEach((bo) => G.forEach((con) => { if (ong === 'aa' && [ba, me, bo, con].every((x) => x !== 'aa') && kid(ong, ba, me) && kid(me, bo, con)) ok.push({ Bà: ba, Bố: bo, Mẹ: me, 'Con gái': con }); })))));
  assert.ok(ok.length > 1); assert.deepEqual(Object.keys(ok[0]).filter((k) => ok.every((x) => x[k] === 'Aa')), [right('q20')]);
  assert.equal((svg('q20').match(/class="man ill"/g) || []).length, 1); assert.equal(els('q20', 'circle', 'woman').length, 3); assert.equal(els('q20', 'rect', 'man').length, 1);
});

test('q21: tổng số NST', () => {
  const c = cells('q21'); assert.deepEqual([nums(c[1][1])[0], nums(c[2][0])[0], nums(c[2][1])[0], c[3][1]], [3, 21, 2, 'XX']);
  assert.equal(right('q21'), `Bé gái, có ${3 + 21 * 2 + c[3][1].length} NST, mắc hội chứng Down`);
});

test('q23: cột đúng số phần trăm và tăng dần', () => { assert.deepEqual(els('q23', 'rect', 'short').map((r) => r.height / 2), [15, 40, 70]); assert.match(alt('q23'), /15%.*40%.*70%/); });

test('q25: xếp bốn mốc theo thứ tự', () => {
  const T = { 'Các amino acid': 1, 'Tế bào nhân sơ': 2, 'Tế bào nhân thực': 3, 'Cơ thể đa bào': 4 }, r = cells('q25').slice(1); r.forEach((x) => assert.ok(T[x[1]], x[1]));
  assert.equal(right('q25'), r.sort((a, b) => T[a[1]] - T[b[1]]).map((x) => x[0]).join(' → '));
});

test('tl1: vôi sống và CO₂', () => {
  near(mass('CaCO₃'), 100); near(mass('CaO'), 56); near(30 * 56 / 100, 16.8); near(30 * 44 / 100, 13.2); near(3 * 44 / 12, 11); near(13.2 + 11, 24.2);
  ['30 · 56 : 100 = 16,8', '30 · 44 : 100 = 13,2', '3 · 44 : 12 = 11', '13,2 + 11 = 24,2'].forEach((s) => assert.ok(byId('tl1').solution.vi.includes(s), s));
});

test('tl2: nucleotide, liên kết hydrogen, tái bản hai lần', () => {
  const [pairs, A] = [300, 180], gc = pairs - A; assert.equal(gc, 120); assert.equal(A * 2 + gc * 3, 720);
  let mol = [['cũ', 'cũ']]; for (let i = 0; i < 2; i++) mol = mol.flatMap((m) => m.map((s) => [s, 'mới']));
  assert.deepEqual([mol.length, mol.filter((m) => !m.includes('cũ')).length], [4, 2]);
  ['T = A = 180', 'G = C = 120', '180 · 2 + 120 · 3 = 720', '2 · 2 = 4 phân tử', '4 − 2 = 2 phân tử', '16 NST'].forEach((s) => assert.ok(byId('tl2').solution.vi.includes(s), s));
});

test('tl3: lệch bội, tam bội, giao tử', () => {
  const v = cells('tl3').slice(1).map((r) => +r[1]), n = v[0] / 2; assert.deepEqual([v, v[1] - v[0], v[2] / n, n], [[12, 13, 18], 1, 3, 6]);
  ['13 = 12 + 1', '18 = 3 · 6', '12 : 2 = 6'].forEach((s) => assert.ok(byId('tl3').solution.vi.includes(s), s));
});

test('hình và alt không lộ đáp án', () => {
  assert.doesNotMatch(alt('q03') + alt('q03', 'en'), /nối đôi|double/i); assert.doesNotMatch(alt('q08') + alt('q08', 'en'), /tinh bột|đường|starch|sugar/i); assert.doesNotMatch(svg('q12') + alt('q12'), /clinker|thạch cao/i);
  assert.doesNotMatch(alt('q14') + alt('q14', 'en'), /\d|năm|five/i); assert.doesNotMatch(alt('q15'), /phân/); assert.doesNotMatch(alt('q18') + alt('q18', 'en'), /lặp|duplic/i); assert.doesNotMatch(alt('q20') + svg('q20'), /Aa/);
  assert.doesNotMatch(alt('q21') + svg('q21').replace(/<[^>]+>/g, ' '), /47|Down/); assert.doesNotMatch(svg('tl3') + alt('tl3'), /bội|ploid/);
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
test('bốn phương án, một đáp án đúng, vị trí 7/6/6/6, độ dài không mách nước', () => {
  const pos = [0, 0, 0, 0];
  ITEMS.forEach((x) => { assert.equal(x.options.length, 4, x.id); assert.equal(x.options.filter((a) => a.correct).length, 1, x.id); pos[x.options.findIndex((a) => a.correct)]++; });
  assert.deepEqual(pos, [7, 6, 6, 6]);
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
