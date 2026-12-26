'use strict';
/* Đề thi thử tháng 5 Khoa học tự nhiên 8 (exams/khtn8-t5.js): khung đề, phủ kĩ năng, đáp số tính lại, phương án sai dạng số, hình đo từ SVG. */
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

// Tự nạp tệp đề, không dựa vào danh sách FILES trong js/mock-exams.js.
const ID = 'khtn8-t5';
const { KL, run } = load({ lessons: true, exams: [], now: '2026-05-10T08:00:00' });
if (!KL.mockExams.get(ID)) run(`exams/${ID}.js`);
// Bản sao thường, vì đề được nạp trong một ngữ cảnh vm khác.
const M = KL.mockExams, E = JSON.parse(JSON.stringify(M.get(ID)));
const items = E.groups.flatMap((g) => g.items), byId = (id) => items.find((x) => x.id === id) || E.written.find((x) => x.id === id);
const right = (x) => x.options.find((a) => a.correct), svg = (id) => byId(id).figure.svg, alt = (id) => byId(id).figure.alt;
const num = (s) => Number((/-?\d+(?:,\d+)?/.exec(s.replace(/(\d) (?=\d{3})/g, '$1')) || ['NaN'])[0].replace(',', '.'));
const near = (a, b, msg) => assert.ok(Math.abs(a - b) < 1e-6, `${msg || ''} ${a} khác ${b}`);
const heights = (id, cls) => [...svg(id).matchAll(new RegExp(`<rect class="${cls}[^"]*"[^>]* height="([\\d.]+)"`, 'g'))].map((m) => Number(m[1]));
/** Bảng trong hình: rows[hàng][cột] là chữ tiếng Việt đầu tiên của ô. */
const cells = (id) => {
  const rows = [];
  [...svg(id).matchAll(/<g class="cell" data-row="(\d)" data-col="(\d)">(.*?)<\/text>/g)].forEach((m) => { (rows[m[1]] = rows[m[1]] || [])[m[2]] = m[3].replace(/<[^>]+>/g, ''); });
  return rows;
};
const figures = items.concat(E.written).filter((x) => x.figure);

const SCOPE = ['b8-ecological-factors', 'b8-populations-communities', 'b8-ecosystem', 'b8-biosphere', 'b8-environment'];
const REVIEW = ['p8-current-effects', 'p8-circuits', 'p8-heat-transfer', 'p8-thermal-expansion', 'p8-bath-mix', 'b8-digestion', 'b8-breathing'], LESSONS = SCOPE.concat(REVIEW);
const TAGS = { 'b8-ef-habitat': 'q01', 'b8-ef-factors': 'q02', 'b8-ef-limits': 'q03', 'b8-pc-distinguish': 'q04', 'b8-pc-pop-traits': 'q05', 'b8-pc-comm-traits': 'q06',
  'b8-ec-components': 'q07', 'b8-ec-chains': 'q08', 'b8-ec-web-balance': 'q09', 'b8-bi-concept': 'q10', 'b8-bi-land': 'q11', 'b8-bi-water': 'q12',
  'b8-en-balance': 'q13', 'b8-en-impact': 'q14', 'b8-en-protect': 'q15', 'p8-ce-effects': 'q16', 'p8-cr-loop': 'q17', 'p8-ht-use': 'q18', 'p8-tx-rule': 'q19', 'p8-bm-balance': 'q20',
  'b8-dg-process': 'q21', 'b8-br-exchange': 'q22' };

test('khung đề: 22 câu + 2 tự luận, 7 + 3 điểm, 45 phút', () => {
  assert.equal(E.course, 'khtn8'); assert.equal(E.grade, 8); assert.equal(E.month, 5); assert.equal(E.minutes, 45); assert.equal(E.final, undefined);
  assert.deepEqual(E.groups.map((g) => g.items.length), [6, 6, 3, 7]);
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
      assert.doesNotMatch(v.vi, /Con đã|lũy|ôxi|oxi\b|võng mạc|thủy|tủy|tụy|hóa /, path);
    } else if (v && typeof v === 'object') Object.keys(v).forEach((k) => walk(v[k], `${path}.${k}`));
  };
  walk({ t: E.title, s: E.scope, i: E.intro, g: E.groups, w: E.written }, 'đề');
});

/* ---------- tính lại từ hình và đề ---------- */
const dots = (id, cls) => [...svg(id).matchAll(new RegExp(`<circle class="${cls}" cx="([\\d.]+)" cy="([\\d.]+)"`, 'g'))].map((m) => [Number(m[1]), Number(m[2])]);

test('phạm vi: 15 câu của Bài 41–47, 7 câu ôn gồm đủ điện, nhiệt, cơ thể người', () => {
  assert.equal(items.filter((x) => SCOPE.includes(x.review)).length, 15);
  assert.deepEqual(E.groups[3].items.map((x) => x.review), REVIEW);
});

test('q03: điểm vẽ đúng tỉ lệ; chỉ lúc 15 giờ nhiệt độ ra ngoài 12–35 °C', () => {
  const D = [[6, 18], [9, 24], [12, 33], [15, 37], [18, 29], [21, 22]], p = dots('q03', 'dot'), [lo, hi, a, b] = byId('q03').prompt.vi.match(/(\d+)–(\d+) °C, lớn tốt nhất ở (\d+)–(\d+) °C/).slice(1).map(Number);
  D.forEach((d, i) => { near(p[i][0], 74 + (d[0] - 6) * 18); near(p[i][1], 256 - (d[1] - 5) * 6); assert.ok(alt('q03').vi.includes(`${d[0]} giờ ${d[1]} °C`)); });
  assert.deepEqual(D.filter((d) => d[1] < lo || d[1] > hi).map((d) => d[0] + ' giờ'), [right(byId('q03')).text.vi]);
  const t = (h) => D.find((d) => d[0] === h)[1];
  assert.ok(t(6) < a && t(9) >= a && t(9) <= b && t(12) > b);
});

test('q05: mật độ theo thể tích; các số sai đúng là lỗi đã nêu', () => {
  const [s, d, n] = byId('q05').prompt.vi.match(/rộng (\d+) m², sâu đều ([\d,]+) m, nuôi (\d \d{3}) con/).slice(1).map(num);
  assert.deepEqual(byId('q05').options.map((x) => num(x.text.vi)), [n / (s * d), n / s, s * d, n / d]);
  near(num(right(byId('q05')).text.vi), n / (s * d)); near(num(right(byId('q05')).text.vi), 3);
});

test('q06: cột đúng tỉ lệ, tổng mỗi ao 100 con, ao 1 đồng đều hơn', () => {
  const p = ['pond1', 'pond2'].map((c) => heights('q06', c).map((h) => h / 1.5));
  assert.deepEqual(p, [[25, 25, 25, 25], [94, 2, 2, 2]]); p.forEach((v) => near(v.reduce((a, b) => a + b), 100));
  assert.ok(Math.min(...p[0]) > Math.min(...p[1])); assert.match(right(byId('q06')).text.vi, /^Ao 1/);
});

test('q08: bậc tiêu thụ tính từ hai chuỗi', () => {
  const level = (chain) => chain.length - 1;
  const [a, b] = [level(['lúa', 'gà']), level(['lúa', 'sâu', 'gà'])];
  assert.equal(right(byId('q08')).text.vi, `Bậc ${a} khi ăn thóc, bậc ${b} khi ăn sâu`);
});

test('q09: lưới thức ăn trong hình cho đúng đáp án', () => {
  const E2 = [...svg('q09').matchAll(/class="eat (\w+)-(\w+)"/g)].map((m) => m.slice(1)), eats = (k) => E2.filter((e) => e[1] === k).map((e) => e[0]), eatenBy = (k) => E2.filter((e) => e[0] === k).map((e) => e[1]);
  assert.equal(E2.length, 8);
  assert.deepEqual(eats('herring'), ['shrimp']); assert.deepEqual(eatenBy('herring').sort(), ['gull', 'mack']);
  assert.deepEqual(eats('gull'), ['herring'], 'hải âu mất toàn bộ thức ăn'); assert.deepEqual(eats('mack').sort(), ['herring', 'squid']); assert.deepEqual(eatenBy('crab'), []);
  assert.equal(right(byId('q09')).text.vi, 'Tôm nhỏ có thể tăng, hải âu có thể giảm');
});

test('q13: hai đường đúng số; ruộng 2 còn sâu nhưng ít hơn hẳn', () => {
  const D = { A: [10, 22, 40, 58, 70], B: [10, 16, 14, 9, 8] };
  Object.keys(D).forEach((k) => dots('q13', 'dot-' + k).forEach((p, i) => { near(p[0], 62 + i * 68); near(p[1], Math.round((236 - D[k][i] * 2.4) * 100) / 100); }));
  assert.ok(D.A[0] === D.B[0] && Math.min(...D.B) > 0 && D.B[4] < D.A[4] / 5);
  Object.values(D).forEach((v) => assert.ok(alt('q13').vi.includes(v.join(', '))));
  assert.match(right(byId('q13')).text.vi, /mức thấp, không diệt sạch/);
});

test('q14: CO₂ bớt được mỗi tuần; các số sai đúng là lỗi đã nêu', () => {
  const [km, days] = byId('q14').prompt.vi.match(/cách trường (\d) km.*đi học (\d) ngày/).slice(1).map(Number), [m, b] = cells('q14').slice(1).map((r) => num(r[1])), way = km * days * 2;
  near(num(right(byId('q14')).text.vi), way * (m - b)); near(way * (m - b), 1400);
  assert.deepEqual(byId('q14').options.map((x) => num(x.text.vi)).sort((x, y) => x - y), [way * (m - b) / 2, way * b, way * (m - b), way * m]);
});

test('q17: hình vẽ nút đang nhả, thanh kim loại không chạm hai đầu tiếp xúc', () => {
  const s = svg('q17'), bar = +/class="button"[^>]* y1="([\d.]+)"/.exec(s)[1], c = dots('q17', 'contact');
  assert.equal(c.length, 2); c.forEach((p) => assert.ok(p[1] - 5 > bar + 2.5));
  assert.equal(right(byId('q17')).text.vi, 'Kêu mãi, vì mạch luôn kín');
});

test('q20: nhiệt độ sau khi pha; mực nước vẽ đúng tỉ lệ', () => {
  const L = heights('q20', 'water').map((h) => h / 12), T = byId('q20').figure.alt.vi.match(/(\d+) L nước (\d+) °C.*?(\d+) L nước (\d+) °C/).slice(1).map(Number);
  assert.deepEqual(L, [T[0], T[2]]);
  const t = (T[0] * T[1] + T[2] * T[3]) / (T[0] + T[2]);
  near(t, 50); near(num(right(byId('q20')).text.vi), t);
  assert.deepEqual(byId('q20').options.map((x) => num(x.text.vi)), [20, t, (T[1] + T[3]) / 2, (T[2] * T[1] + T[0] * T[3]) / (T[0] + T[2])]);
});

const ANSWERS = { q01: 'Giun đất, dế trũi, chuột chũi', q02: 'Tán cây làm rau thiếu ánh sáng, một nhân tố vô sinh', q04: 'Không, vì chúng không cùng sống và sinh sản ở đó', q07: 'Ánh sáng',
  q10: 'Thay đổi ở khí quyển tác động tới cả sinh vật dưới nước', q11: 'Sa mạc', q12: 'Xác và vụn hữu cơ chìm từ các tầng nước trên', q15: 'Có người mua thì người bẫy càng đi bắt thêm', q16: 'Hoá học, nhiệt, phát sáng',
  q18: 'Lá khô và không khí giữa các lớp lá dẫn nhiệt kém', q19: 'Rượu nở vì nhiệt nhiều hơn thuỷ tinh', q21: 'Glucose hấp thụ được ngay, tinh bột phải bị cắt nhỏ trước', q22: 'Theo máu tới phổi, rồi ra cùng khí thở' };
test('câu kiến thức: khoá đáp án đúng', () => Object.keys(ANSWERS).forEach((id) => assert.equal(right(byId(id)).text.vi, ANSWERS[id], id)));

test('tl1: mật độ cá rô trước và sau, số loài', () => {
  const w = byId('tl1'), V = num(/(\d+) m³/.exec(w.prompt.vi)[0]), [, fish, species] = cells('tl1'), d = [fish[1] / V, fish[2] / V];
  assert.deepEqual(d, [0.4, 0.1]);
  assert.ok(w.solution.vi.includes(`${fish[1]} : ${V} = 0,4 (con/m³)`) && w.solution.vi.includes(`${fish[2]} : ${V} = 0,1 (con/m³)`) && w.solution.vi.includes(`số loài từ ${species[1]} còn ${species[2]}`));
});

test('tl2: lượng nước 20 °C cần pha; dặn khí CO, báo thầy cô và 115', () => {
  const w = byId('tl2'), [m, hot, cold, t] = w.prompt.vi.match(/có (\d) L nước (\d+) °C, muốn pha với nước suối đã lọc (\d+) °C để được nước (\d+) °C/).slice(1).map(Number), x = m * (hot - t) / (t - cold);
  near(x, 3); assert.ok(w.solution.vi.includes(`m = ${x} (L)`) && w.solution.en.includes(`m = ${x} L`));
  assert.match(w.solution.vi, /khí CO rất độc/); assert.match(w.solution.vi, /báo ngay thầy cô/); assert.match(w.solution.vi, /115/);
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
