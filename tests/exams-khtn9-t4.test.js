'use strict';
/* Đề thi thử tháng 4 Khoa học tự nhiên 9 (exams/khtn9-t4.js): khung đề, phủ kĩ năng, đáp số tính lại, phương án sai dạng số, hình đo từ SVG. */
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

// Tự nạp tệp đề, không dựa vào danh sách FILES trong js/mock-exams.js.
const ID = 'khtn9-t4';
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

const LESSONS = ['b9-chromosomes-division', 'b9-sex-linkage', 'b9-chromosome-mutation'], SCOPE = LESSONS, GROUPS = [8, 7, 7];
const TAGS = { 'b9-cd-chromosomes': 'q01 q02 q03 q04', 'b9-cd-division': 'q05 q06 q07 q08', 'b9-sl-sex': 'q09 q10 q11 q12', 'b9-sl-linkage': 'q13 q14 q15',
  'b9-cm-types': 'q16 q17 q18 q19', 'b9-cm-roles': 'q20 q21 q22' };

test('khung đề: 22 câu + 2 tự luận, 7 + 3 điểm, 45 phút', () => {
  assert.equal(E.course, 'khtn9'); assert.equal(E.grade, 9); assert.equal(E.month, 4); assert.equal(E.minutes, 45); assert.equal(E.final, undefined);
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
test('q01: chỉ hình 3 có đúng một chiếc của mỗi cặp', () => {
  const read = (cls) => [...svg('q01').matchAll(new RegExp(`<g class="${cls}" data-n="[^"]*">(.*?)</g>`, 'g'))].map((m) => [...m[1].matchAll(/class="nst"[^>]* height="([\d.]+)"/g)].map((z) => +z[1]));
  const body = read('body')[0], kinds = [...new Set(body)].sort();
  assert.equal(body.length, 8); assert.equal(kinds.length, 4); kinds.forEach((k) => assert.equal(body.filter((v) => v === k).length, 2));
  const ok = read('gam').map((l, i) => [i + 1, l]).filter(([, l]) => l.length === 4 && new Set(l).size === 4);
  assert.deepEqual(ok.map(([i]) => 'Hình ' + i), [right(byId('q01')).text.vi]);
});

test('q02, q05, q08: số NST của giao tử, lượng DNA, số loại giao tử', () => {
  const n = Object.fromEntries(cells('q02').slice(1).map((r) => [r[0], num(r[1])])), g = n['Gà'], h = n['Người'];
  assert.deepEqual(n, { 'Gà': 78, 'Người': 46, 'Lúa': 24, 'Ruồi giấm': 8 });
  nums('q02', g / 2 - h / 2, [g - h, g - h / 2, g / 2 + h / 2]);
  const d = given('q05')[0];
  nums('q05', d * 2 / 4, [d, d * 2, d / 4]);
  const pairs = (svg('q08').match(/class="nst"/g) || []).length / 2;
  nums('q08', 2 ** pairs, [2 * pairs, pairs, 2]);
});

test('q04: số 2 chỉ đúng chỗ hai chromatid dính nhau', () => {
  const s = svg('q04'), c = /class="centro" cx="([\d.]+)" cy="([\d.]+)"/.exec(s).slice(1).map(Number), t = /<text[^>]*y="([\d.]+)"[^>]*>2</.exec(s);
  [...s.matchAll(/class="arm" x1="([\d.]+)" y1="([\d.]+)" x2="([\d.]+)" y2="([\d.]+)"/g)].forEach((m) => assert.ok([[+m[1], +m[2]], [+m[3], +m[4]]].some((e) => e[0] === c[0] && e[1] === c[1])));
  assert.ok(Math.abs(Number(t[1]) - c[1]) < 10);
});

test('q06: chỉ dòng chép DNA ghi sai', () => {
  const truth = [['1', '2'], ['2', '4'], ['2n', 'n'], ['1', '1']];
  assert.deepEqual(cells('q06').slice(1).filter((r, i) => r[1] !== truth[i][0] || r[2] !== truth[i][1]).map((r) => `Dòng “${r[0]}”`), [right(byId('q06')).text.vi]);
});

test('q10, q14, q17: gà mái, cây con liên kết, cây tứ bội', () => {
  const [eggs, pct] = given('q10'), hatch = eggs * pct / 100;
  nums('q10', hatch / 2, [hatch, eggs / 2, hatch / 4]);
  const all = given('q14').pop();
  assert.equal(all, 240); nums('q14', all / 2, [all / 4, all / 3, all]);
  const two = given('q17').find((v) => v === 16);
  nums('q17', two / 2 * 4, [two + 4, two * 4, two / 2 * 3]);
});

test('q13: hai loại tinh trùng đọc từ hình', () => {
  const c = [...svg('q13').matchAll(/class="link" data-n="(\w\w)"/g)].map((m) => m[1]);
  assert.equal(right(byId('q13')).text.vi, c.join(' và '));
});

test('q15: cột đúng tỉ lệ 1 con = 0,34', () => {
  [415, 405, 92, 88].forEach((v, i) => { near(heights('q15', 'fly')[i] / 0.34, v); assert.ok(alt('q15').vi.includes(': ' + v) && svg('q15').includes(`>${v}<`)); });
});

test('q16: chỉ hình 4 có đoạn của chính NST lặp lại', () => {
  const F = [...svg('q16').matchAll(/<g class="form" data-n="(\d)">(.*?)<\/g>/g)].map((m) => [...m[2].matchAll(/>([A-Z])</g)].map((z) => z[1]).join(''));
  assert.deepEqual(F, ['ABCDE', 'ABE', 'ADCBE', 'ABCDEXY', 'ABCBCDE']);
  assert.deepEqual(F.map((t, i) => [t, i]).filter(([t]) => [...F[0]].some((c) => t.split(c).length > 2)).map(([, i]) => 'Hình ' + i), [right(byId('q16')).text.vi]);
});

test('q18, q19: lệch bội thiếu một chiếc; tam bội', () => {
  const total = (t) => { const [a, s] = t.split('A + '); return Number(a) + s.length; };
  assert.deepEqual(byId('q18').options.filter((x) => total(x.text.vi) === 45).map((x) => x.text.vi), [right(byId('q18')).text.vi]);
  assert.deepEqual(cells('q19').slice(1).filter((r) => r.slice(1).every((v) => v === '3')).map((r) => r[0]), [right(byId('q19')).text.vi]);
});

test('tl1: NST kép, chromatid, tế bào con, tam bội', () => {
  const s = byId('tl1').solution.vi, two = 14, c = 6 * 2 * 2;
  assert.ok(byId('tl1').prompt.vi.includes('2n = 14') && byId('tl1').prompt.vi.includes('Có 6 tế bào rễ'));
  [`14 · 2 = ${two * 2} (chromatid)`, `6 · 2 · 2 = ${c} (tế bào con)`, `${c} · 14 = ${c * two} (NST)`, `14 : 2 = ${two / 2} (NST)`, `7 + 7 = ${two}`, `3 · 7 = ${3 * two / 2} (NST)`].forEach((t) => assert.ok(s.includes(t), t));
});

test('tl2: cột đúng tỉ lệ 1 con = 0,9; tổng và số con nếu phân li độc lập', () => {
  const [a, b] = heights('tl2', 'test').map((h) => Math.round(h / 0.9 * 1e6) / 1e6), s = byId('tl2').solution.vi;
  assert.deepEqual([a, b], [152, 148]);
  assert.ok(s.includes(`${a} + ${b} = ${a + b} (con)`) && s.includes(`${a + b} : 4 = ${(a + b) / 4} (con)`));
});

const COMPUTED = ['q01', 'q02', 'q05', 'q06', 'q08', 'q10', 'q13', 'q14', 'q16', 'q17', 'q18', 'q19'];
const ANSWERS = { q03: 'Sợi len là DNA, hạt gỗ là protein histone', q04: 'Tâm động', q07: 'Cây bưởi tạo giao tử trong nhị hoa', q09: 'Bà nội (số 2)', q11: 'Nó có mẹ nhưng không có bố',
  q12: 'Không làm, vì luật cấm và con nào cũng quý', q15: 'Có lúc hai NST tương đồng đổi đoạn cho nhau', q20: 'Chơi với bạn như mọi người, giúp khi bạn cần',
  q21: 'Mất đoạn làm tế bào thiếu nhiều gene', q22: 'Tạo cây đa bội rồi giâm cành' };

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
