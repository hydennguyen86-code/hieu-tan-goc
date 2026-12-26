'use strict';
/* Đề thi thử tháng 3 Khoa học tự nhiên 9 (exams/khtn9-t3.js): khung đề, phủ kĩ năng, đáp số tính lại, phương án sai dạng số, hình đo từ SVG. */
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

// Tự nạp tệp đề, không dựa vào danh sách FILES trong js/mock-exams.js.
const ID = 'khtn9-t3';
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

const LESSONS = ['c9-earth-resources', 'b9-dna-gene', 'b9-translation-mutation'], SCOPE = LESSONS, GROUPS = [8, 7, 7];
const TAGS = { 'c9-er-crust': 'q01 q02 q03 q04', 'c9-er-carbon': 'q05 q06 q07 q08', 'b9-dg-structure': 'q09 q10 q11 q12', 'b9-dg-copy': 'q13 q14 q15',
  'b9-tm-translation': 'q16 q17 q18 q19', 'b9-tm-mutation': 'q20 q21 q22' };

test('khung đề: 22 câu + 2 tự luận, 7 + 3 điểm, 45 phút', () => {
  assert.equal(E.course, 'khtn9'); assert.equal(E.grade, 9); assert.equal(E.month, 3); assert.equal(E.minutes, 45); assert.equal(E.final, undefined);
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
const DNA = { A: 'T', T: 'A', G: 'C', C: 'G' }, RNA = { A: 'U', T: 'A', G: 'C', C: 'G' }, CODON = { AUG: 'Met', UUC: 'Phe', GAG: 'Glu', GAA: 'Glu', GCA: 'Ala', AAA: 'Lys', CCU: 'Pro', GUG: 'Val', UAA: null, UAG: null, UGA: null };
const flip = (s, m) => [...s].map((c) => m[c] || c).join('');
const bonds = (s) => [...s].reduce((a, c) => a + (c === 'G' || c === 'C' ? 3 : c === 'A' || c === 'T' ? 2 : 0), 0);
const chain = (template) => { const out = []; for (const t of template.split('–')) { const a = CODON[flip(t, RNA)]; assert.notEqual(a, undefined, t); if (!a) break; out.push(a); } return out.join(' – '); };

test('q01: cột đúng tỉ lệ 1% = 3,6; nhôm trong 200 kg đất đá', () => {
  const pc = heights('q01', 'crust').map((h) => h / 3.6), m = given('q01')[0];
  [46.1, 28.2, 8.2, 5.6, 4.2].forEach((v, i) => near(pc[i], v));
  nums('q01', m * pc[2] / 100, [m * pc[3] / 100, m * pc[1] / 100, pc[2]]);
});

test('q02: chỉ dòng vôi sống ghi sai nguyên liệu', () => {
  const truth = { 'Gạch': 'Đất sét', 'Thuỷ tinh': 'Cát, soda, đá vôi', Clinker: 'Đá vôi, đất sét', 'Vôi sống': 'Đá vôi' };
  assert.deepEqual(cells('q02').slice(1).filter((r) => truth[r[1]] !== r[2]).map((r) => 'Dòng ' + r[0]), [right(byId('q02')).text.vi]);
});

test('q03, q05, q07: CO₂ khi nấu thuỷ tinh, trong không khí, CH₄ đổi ra CO₂', () => {
  const m = given('q03').find((v) => v === 10.6), M = 2 * 23 + 12 + 48, co2 = 12 + 32;
  assert.deepEqual([M, co2], [106, 44]); nums('q03', m * co2 / M, [m, m * (M - co2) / M, m / 2]);
  const [a, b] = heights('q05', 'air').map((h) => h / 4 / 1000), L = given('q05').find((v) => v === 10000);
  near(a, 0.028); near(b, 0.042); nums('q05', L * (b - a) / 100, [L * b / 100, L * a / 100, L * (b - a)]);
  const k = given('q07').find((v) => v === 28), t = given('q07').find((v) => v === 2.5);
  nums('q07', t * k, [t, t + k, k / t]);
});

test('q09: đếm liên kết hydrogen của bốn đoạn trong hình', () => {
  const g = [...svg('q09').matchAll(/<g class="seq" data-n="(\d)">(.*?)<\/g>/g)].map((m) => [m[1], [...m[2].matchAll(/>([ATGC])</g)].map((z) => z[1])]);
  assert.equal(g.length, 4);
  const n = g.map(([, L]) => { const top = L.filter((_, i) => i % 2 === 0).join(''), bot = L.filter((_, i) => i % 2).join(''); assert.equal(top.length, 6); assert.equal(flip(top, DNA), bot); return bonds(top); });
  assert.deepEqual(n, [14, 13, 16, 15]);
  assert.equal(right(byId('q09')).text.vi, 'Đoạn ' + g[n.indexOf(Math.max(...n))][0]);
});

test('q10, q13, q15: cặp G–C, nucleotide A cần thêm, A của RNA', () => {
  const [pairs, h] = given('q10'), gc = h - 2 * pairs;
  near(num(right(byId('q10')).text.vi), gc);
  byId('q10').options.filter((x) => !x.correct).forEach((x) => { const g = num(x.text.vi); assert.notEqual(3 * g + 2 * (pairs - g), h); });
  const [all, g] = given('q13');
  nums('q13', all - g, [g, 2 * (all - g), all]);
  const c = cells('q15'), n = Object.fromEntries(c[0].slice(1).map((k, i) => [k, num(c[1][i + 1])]));
  nums('q15', n.T, [n.A, n.G, n.C]);
});

test('q11: chỉ loài 1 bổ sung với mẫu', () => {
  const c = cells('q11');
  assert.deepEqual(c.slice(1).filter((r) => r[1] === flip(c[0][1], DNA)).map((r) => r[0]), [right(byId('q11')).text.vi]);
});

test('q14: chỉ hình 3 mỗi DNA con có một mạch cũ, một mạch mới', () => {
  const ok = [...svg('q14').matchAll(/<g class="copy" data-n="(\d)">(.*?)<\/g>/g)].filter((m) => {
    const k = [...m[2].matchAll(/class="(old|new)"/g)].map((z) => z[1]);
    assert.equal(k.length, 4); return k[0] !== k[1] && k[2] !== k[3];
  }).map((m) => 'Hình ' + m[1]);
  assert.deepEqual(ok, [right(byId('q14')).text.vi]);
});

test('q16, q17: phiên mã rồi dịch mã; thời gian đọc mRNA', () => {
  const t = /[TAGC]{3}(?:–[TAGC]{3})+/.exec(byId('q16').prompt.vi)[0];
  cells('q16').slice(1).forEach((r) => assert.equal(CODON[r[0]], r[1]));
  assert.equal(right(byId('q16')).text.vi, chain(t));
  const [v, aa] = given('q17');
  nums('q17', aa * 3 / v, [aa / v, aa / 3, aa * 3]);
});

test('q20, q21: thay một cặp A–T bằng G–C; chỉ UAA là codon kết thúc', () => {
  const [a, b] = cells('q20').slice(1).map((r) => r.slice(1).map(num));
  assert.equal(a[0] + a[1], b[0] + b[1]); assert.deepEqual([b[0] - a[0], b[1] - a[1]], [-1, 1]);
  assert.equal(right(byId('q20')).text.vi, 'Thay một cặp A–T bằng một cặp G–C');
  const stop = byId('q21').options.filter((x) => { const [p, n] = x.text.vi.split(' thành '); assert.equal([...p].filter((c, i) => c !== n[i]).length, 1); assert.ok(n in CODON); return CODON[n] === null; });
  assert.equal(stop.length, 1); assert.equal(stop[0].correct, true);
});

test('tl1: mRNA, chuỗi amino acid, liên kết hydrogen, đột biến', () => {
  const t = /[TAGC]{3}(?:–[TAGC]{3})+/.exec(byId('tl1').prompt.vi)[0], s = byId('tl1').solution.vi, p = t.split('–');
  cells('tl1').slice(1).forEach((r) => assert.equal(CODON[r[0]] || 'Kết thúc', r[1]));
  assert.ok(s.includes('mRNA: ' + flip(t, RNA))); assert.ok(s.includes('b) ' + chain(t) + ','));
  const at = [...t].filter((c) => 'AT'.includes(c)).length, gc = [...t].filter((c) => 'GC'.includes(c)).length;
  assert.ok(s.includes(`${at} cặp A–T và ${gc} cặp G–C: ${at} · 2 + ${gc} · 3 = ${bonds(t)}`));
  assert.equal(p[3], 'CTC'); p[3] = 'ATC';
  assert.ok(s.includes('chuỗi mới là ' + chain(p.join('–')) + ' ('));
});

test('tl2: cột đúng tỉ lệ 1 tấn = 26; CO₂ và diện tích rừng', () => {
  const m = heights('tl2', 'coal').map((h) => h / 26), sum = m.reduce((a, b) => a + b), s = byId('tl2').solution.vi, co2 = sum * 44 / 12;
  assert.deepEqual(m, [3, 4, 6, 5]);
  assert.ok(s.includes(`${m.join(' + ')} = ${sum} (tấn)`) && s.includes(`${sum} · 44 : 12 = ${co2} (tấn)`) && s.includes(`${co2} : 11 = ${co2 / 11} (ha)`));
});

const COMPUTED = ['q01', 'q02', 'q03', 'q05', 'q07', 'q09', 'q10', 'q11', 'q13', 'q14', 'q15', 'q16', 'q17', 'q20', 'q21'];
const ANSWERS = { q04: 'Nung nóng làm đất sét biến đổi, cứng hẳn', q06: 'Kim cương và than chì', q08: 'Độ pH giảm, nước biển acid hơn', q12: 'Gene là một đoạn DNA có chức năng xác định',
  q18: 'Dòng 2', q19: 'Tính trạng còn tuỳ vào môi trường sống', q22: 'Buổi trưa tia UV mạnh, dễ gây đột biến ở tế bào da' };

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
