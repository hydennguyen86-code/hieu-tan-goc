'use strict';
/* Đề thi thử tháng 5 Khoa học tự nhiên 9 (exams/khtn9-t5.js): khung đề, phủ kĩ năng, đáp số tính lại, phương án sai dạng số, hình đo từ SVG. */
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

// Tự nạp tệp đề, không dựa vào danh sách FILES trong js/mock-exams.js.
const ID = 'khtn9-t5';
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

const SCOPE = ['b9-human-genetics', 'b9-evolution'], GROUPS = [8, 6, 8];
const LESSONS = SCOPE.concat('p9-energy-sources', 'c9-organic-alkanes', 'c9-ethanol', 'c9-acetic-acid', 'c9-starch-protein', 'c9-earth-resources', 'b9-dna-gene', 'b9-chromosomes-division');
const TAGS = { 'b9-hg-human': 'q01 q02 q03 q04', 'b9-hg-tech': 'q05 q06 q07 q08', 'b9-ev-selection': 'q09 q10 q11', 'b9-ev-history': 'q12 q13 q14',
  'p9-es-fossil': 'q15', 'c9-oa-alkanes': 'q16', 'c9-et-uses': 'q17', 'c9-aa-props': 'q18', 'c9-sp-protein': 'q19', 'c9-er-crust': 'q20', 'b9-dg-structure': 'q21', 'b9-cd-division': 'q22' };

test('khung đề: 22 câu + 2 tự luận, 7 + 3 điểm, 45 phút', () => {
  assert.equal(E.course, 'khtn9'); assert.equal(E.grade, 9); assert.equal(E.month, 5); assert.equal(E.minutes, 45); assert.equal(E.final, undefined);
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
test('q01, q05: ước tính theo tuổi mẹ; vi khuẩn nhân đôi', () => {
  const [, b, c] = cells('q01').slice(1).map((r) => num(r[1].split(' : ')[1])), n = given('q01')[0];
  assert.deepEqual([b, c, n], [350, 85, 5950]);
  nums('q01', n / c - n / b, [n / c, n / b, n / c + n / b]);
  const [min, h] = given('q05'), k = h * 60 / min;
  nums('q05', 2 ** k, [2 * k, k, 2 ** (k - 1)]);
});

test('q02, q04: đôi đủ điều kiện; huyện lệch tỉ lệ giới tính', () => {
  assert.deepEqual(cells('q02').slice(1).filter((r) => num(r[1]) >= 20 && num(r[2]) >= 18 && r[3] === 'Không').map((r) => 'Đôi ' + r[0]), [right(byId('q02')).text.vi]);
  const r = cells('q04').slice(1).map((c) => [c[0], num(c[1]) / num(c[2]) * 100]);
  r.forEach(([k, v]) => assert.ok(byId('q04').explain.vi.includes(`${k}: ${v}`), `${k}: ${v}`));
  assert.deepEqual(r.filter(([, v]) => v < 104 || v > 106).map(([k]) => 'Huyện ' + k), [right(byId('q04')).text.vi]);
});

test('q08: chỉ người 1 khớp cả bốn vạch với mẫu', () => {
  const L = [...svg('q08').matchAll(/<g class="dna" data-n="(\d)">(.*?)<\/g>/g)].map((m) => [...m[2].matchAll(/class="band"[^>]* y1="([\d.]+)"/g)].map((z) => z[1]));
  assert.equal(L.length, 5); L.forEach((l) => assert.equal(l.length, 4));
  assert.deepEqual(L.map((l, i) => [i, l.join()]).filter(([i, l]) => i && l === L[0].join()).map(([i]) => 'Người ' + i), [right(byId('q08')).text.vi]);
});

test('q09, q10: hình đúng tỉ lệ; mức dài thêm mỗi đời', () => {
  [5, 40, 90].forEach((v, i) => { near(heights('q09', 'moth')[i] / 1.8, v); assert.ok(svg('q09').includes(`>${v}<`)); });
  const p = [...svg('q10').matchAll(/class="corn" cx="([\d.]+)" cy="([\d.]+)"/g)].map((m) => [(m[1] - 60) / 14, (206 - m[2]) / 10]);
  assert.deepEqual(p, [[0, 8], [10, 12], [20, 15]]);
  nums('q10', (p[2][1] - p[0][1]) / p[2][0], [p[2][1] / p[2][0], (p[1][1] - p[0][1]) / p[1][0], p[2][1] - p[0][1]]);
});

test('q12: thanh dài nhất đo từ hình', () => {
  const w = [...svg('q12').matchAll(/class="homo" x="([\d.]+)" y="[\d.]+" width="([\d.]+)"/g)].map((m) => [(372 - m[1]) / 76, m[2] / 76]), n = ['Homo sapiens', 'Homo habilis', 'Homo erectus', 'Australopithecus'];
  [[0.3, 0.3], [2.4, 1], [1.9, 1.8], [4.2, 2.2]].forEach((e, i) => e.forEach((v, k) => assert.ok(Math.abs(w[i][k] - v) < 0.01)));
  assert.equal(right(byId('q12')).text.vi, n[w.findIndex((x) => x[1] === Math.max(...w.map((z) => z[1])))]);
});

test('q14: tổ tiên chung của R và S gần ngày nay nhất', () => {
  const t = Object.fromEntries([...svg('q14').matchAll(/class="split-(\w)" cx="([\d.]+)"/g)].map((m) => [m[1], (330 - m[2]) / 30]));
  assert.deepEqual(t, { R: 2, Q: 6, P: 9 });
  assert.equal(right(byId('q14')).text.vi, 'Loài ' + Object.keys(t).sort((a, b) => t[a] - t[b])[0]);
});

test('q16, q17, q18, q20: tính theo phương trình', () => {
  const water = byId('q16').options.map((x) => '₀₁₂₃₄₅₆₇₈₉'.indexOf(x.text.vi.slice(-1)) / 2);
  assert.deepEqual(water.slice().sort(), [2, 3, 3, 4]); assert.equal(byId('q16').options[water.indexOf(4)].correct, true);
  const [mL, deg] = given('q17');
  nums('q17', mL * deg / 100, [deg, mL - deg, mL - mL * deg / 100]);
  const h = given('q18').find((v) => v === 0.3);
  nums('q18', h / 2, [h, h * 2, h / 3]);
  const c = given('q20').find((v) => v === 28), w = c * 18 / 56;
  nums('q20', w, [18, c, c + w]);
});

test('q19: chỉ mẫu S có cả hai dấu hiệu', () => {
  assert.deepEqual(cells('q19').slice(1).filter((r) => r[1] === 'Xanh tím' && r[2] === 'Đông tụ').map((r) => 'Mẫu ' + r[0]), [right(byId('q19')).text.vi]);
});

test('q22: chromatid ở kì giữa', () => {
  nums('q22', 46 * 2, [46, 23, 46 * 4]);
});

test('tl1, tl2: tỉ lệ kháng thuốc, thu hoạch và số lần phun', () => {
  const [d, r] = cells('tl1').slice(1).map((c) => c.slice(1).map(num)), s = byId('tl1').solution.vi, sum = [d[0] + r[0], d[1] + r[1]];
  assert.deepEqual(sum, [1000, 50]);
  assert.ok(s.includes(`20 : 1 000 = ${r[0] / sum[0] * 100}%`) && s.includes(`20 : 50 = ${r[1] / sum[1] * 100}%`) && s.includes('20 · 100 = 2 000'));
  const [h, p] = cells('tl2').slice(1).map((c) => c.slice(1).map(num)), z = byId('tl2').solution.vi;
  assert.deepEqual([h, p], [[6, 7.5], [5, 1]]);
  assert.ok(z.includes(`(7,5 − 6) · 4 = ${(h[1] - h[0]) * 4} (tấn)`) && z.includes(`4 : 5 = ${(p[0] - p[1]) / p[0] * 100}%`));
});

const COMPUTED = ['q01', 'q02', 'q04', 'q05', 'q08', 'q10', 'q12', 'q14', 'q16', 'q17', 'q18', 'q19', 'q20', 'q22'];
const ANSWERS = { q03: 'Thu gom vỏ chai hoá chất độc, giữ sạch nguồn nước', q06: 'Người giao hàng, đưa gene lành vào tế bào', q07: 'Ghi rõ trên nhãn để người mua tự chọn',
  q09: 'Bướm sẫm khó bị chim thấy nên để lại nhiều con hơn', q11: 'Đời nào cũng ấp trứng của những con mái đẻ sai nhất', q13: 'Chất vô cơ phản ứng tạo thành amino acid', q15: 'Nhà máy khí phát điện được cả khi lặng gió', q21: 'DNA của hai người gần như giống hệt nhau' };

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
