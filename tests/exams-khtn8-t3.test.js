'use strict';
/* Đề thi thử tháng 3 Khoa học tự nhiên 8 (exams/khtn8-t3.js): khung đề, phủ kĩ năng, đáp số tính lại, phương án sai dạng số, hình đo từ SVG. */
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

// Tự nạp tệp đề, không dựa vào danh sách FILES trong js/mock-exams.js.
const ID = 'khtn8-t3';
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

const LESSONS = ['b8-body-overview', 'b8-movement', 'b8-digestion', 'b8-circulation', 'b8-breathing'], SCOPE = LESSONS;
const TAGS = { 'b8-bo-parts': 'q01', 'b8-bo-organs': 'q02', 'b8-bo-systems': 'q03', 'b8-mv-structure': 'q04', 'b8-mv-lever': 'q05', 'b8-mv-health': 'q06',
  'b8-dg-organs': 'q07', 'b8-dg-process': 'q08 q09', 'b8-dg-nutrition': 'q10 q11', 'b8-cr-blood': 'q12', 'b8-cr-vessels': 'q13 q14', 'b8-cr-loops': 'q15 q16',
  'b8-br-airway': 'q17 q18', 'b8-br-ventilate': 'q19 q20', 'b8-br-exchange': 'q21 q22' };

test('khung đề: 22 câu + 2 tự luận, 7 + 3 điểm, 45 phút', () => {
  assert.equal(E.course, 'khtn8'); assert.equal(E.grade, 8); assert.equal(E.month, 3); assert.equal(E.minutes, 45); assert.equal(E.final, undefined);
  assert.deepEqual(E.groups.map((g) => g.items.length), [6, 5, 5, 6]);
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
test('q01: quả cầu nằm dưới cơ hoành và dưới rốn, trong thân người', () => {
  const s = svg('q01'), ball = /class="ball" cx="([\d.]+)" cy="([\d.]+)" r="(\d+)"/.exec(s).slice(1).map(Number), navel = +/class="navel" cx="[\d.]+" cy="([\d.]+)"/.exec(s)[1];
  const dome = /class="diaphragm" d="M(\d+),(\d+) Q(\d+),(\d+) (\d+),(\d+)"/.exec(s).slice(1).map(Number);
  assert.ok(ball[1] - ball[2] > navel && navel > Math.max(dome[1], dome[5]) && ball[0] > dome[0] && ball[0] < dome[4]);
  assert.equal(right(byId('q01')).text.vi, 'Khoang bụng, có ruột');
  assert.doesNotMatch(alt('q01').vi, /khoang|ruột/i);
});

test('q04: cột đúng tỉ lệ 1% = 1,5; mẫu ít chất khoáng nhất là đáp án', () => {
  const min = heights('q04', 'mineral').map((h) => h / 1.5), org = heights('q04', 'organic').map((h) => h / 1.5), names = ['A', 'B', 'C', 'D'];
  min.forEach((v, i) => { near(v + org[i], 100); assert.ok(alt('q04').vi.includes(`Mẫu ${names[i]}: ${v}%`)); });
  const low = Math.min(...min);
  assert.equal(min.filter((v) => v === low).length, 1);
  assert.equal(right(byId('q04')).text.vi, 'Mẫu ' + names[min.indexOf(low)]);
});

test('q07: chỉ dòng tuỵ ghi sai nơi nhận dịch', () => {
  const truth = { 'Nước bọt': 'Miệng', 'Tuyến vị': 'Dạ dày', 'Tuỵ': 'Ruột non', 'Gan': 'Ruột non' };
  const wrong = cells('q07').slice(1).filter((r) => truth[r[1]] !== r[2]).map((r) => r[0]);
  assert.deepEqual(wrong, ['3']); assert.equal(right(byId('q07')).text.vi, 'Dòng 3');
});

test('q11: chỉ rau quả thiếu và đồ ngọt thừa', () => {
  const diff = {};
  cells('q11').slice(1).forEach((r) => { diff[r[0]] = r[2] - r[1]; });
  assert.deepEqual(diff, { 'Tinh bột': 0, 'Rau, quả': -4, 'Chất đạm': 0, 'Đồ ngọt': 3 });
  assert.equal(right(byId('q11')).text.vi, 'Thêm rau quả, bớt đồ ngọt');
});

test('q12: cột cao đúng số, vạch lúc khoẻ ở 100, chỉ bạch cầu tăng mạnh', () => {
  const h = heights('q12', 'cells'), s = svg('q12');
  assert.deepEqual(h, [98, 190, 103]);
  const [y, base] = [+/class="healthy"[^>]* y1="([\d.]+)"/.exec(s)[1], +/<rect class="cells red"[^>]* y="([\d.]+)"/.exec(s)[1] + h[0]];
  near(base - y, 100); assert.ok(h.filter((v) => Math.abs(v - 100) > 10).length === 1);
  assert.match(right(byId('q12')).text.vi, /tăng bạch cầu/);
});

test('q14: hai van nằm đúng chỗ nối; hình và alt không nói van đóng hay mở', () => {
  const s = svg('q14'), r = (c) => new RegExp(`<rect class="${c}" x="([\\d.]+)" y="([\\d.]+)" width="([\\d.]+)" height="([\\d.]+)"`).exec(s).slice(1).map(Number);
  const v = [...s.matchAll(/class="valve" x1="([\d.]+)" y1="([\d.]+)" x2="([\d.]+)"/g)].map((m) => m.slice(1).map(Number)), a = r('atrium'), t = r('artery'), n = r('ventricle');
  [[v[0], a], [v[1], t]].forEach(([p, box]) => { assert.ok(p[0] >= box[0] && p[2] <= box[0] + box[2]); near(p[1], box[1] + box[3]); near(p[1], n[1]); });
  assert.doesNotMatch(s, /Đóng|Mở|Closed|Open/); assert.equal(right(byId('q14')).text.vi, 'Van 1 đóng, van 2 mở');
});

test('q20: lượng khí mỗi phút của hai bạn', () => {
  const [n1, v1, n2, v2] = byId('q20').prompt.vi.match(/(\d+) lần mỗi phút, mỗi lần hít (\d+) mL.*?(\d+) lần mỗi phút, mỗi lần hít (\d+) mL/).slice(1).map(Number);
  assert.ok(n2 * v2 > n1 * v1 && n1 > n2);
  near(num(right(byId('q20')).text.vi), n2 * v2); near(num(byId('q20').options.find((a) => /^An.*mL$/.test(a.text.vi)).text.vi), n1 * v1);
});

test('q21: O₂ lấy được = chênh lệch hít vào và thở ra; các số sai đúng là lỗi đã nêu', () => {
  const V = num(/(\d+) mL khí/.exec(byId('q21').prompt.vi)[0]), c = cells('q21').map((r) => r.map(num)), [a, b] = [c[1][1], c[1][2]].map(Number);
  assert.deepEqual([a, b], [21, 17]); near(a + c[2][1], 100); near(b + c[2][2], 100);
  assert.deepEqual(byId('q21').options.map((x) => num(x.text.vi)).sort((x, y) => x - y), [a - b, V * (a - b) / 100, V * b / 100, V * a / 100]);
  near(num(right(byId('q21')).text.vi), V * (a - b) / 100);
});

const ANSWERS = { q02: 'Tiêu hoá, hô hấp, tuần hoàn, thần kinh', q03: 'Tiêu hoá, hô hấp, tuần hoàn', q05: 'Cơ sau cổ co, kéo giữ đầu lại', q06: 'Chỗ gãy bị động vào có thể nặng thêm',
  q08: 'Thức ăn càng nhỏ thì enzyme cắt càng nhanh', q09: 'Mặt hấp thụ nhỏ đi, mỗi lần chỉ thu được ít chất', q10: 'Dùng thớt sạch khác và rửa kĩ dưa chuột', q13: 'Máu trong đó có áp suất thấp', q15: 'Phổi',
  q16: 'Lượng máu tim đẩy đi trong một nhịp', q17: 'Khó tới được phế nang hơn', q18: 'Người ngồi gần vẫn hít phải chất độc trong khói', q19: 'Thả cho màng nâng lên lại', q22: 'Ngừng lại, vì hai bên đã nhiều O₂ như nhau' };
test('câu kiến thức: khoá đáp án đúng', () => Object.keys(ANSWERS).forEach((id) => assert.equal(right(byId(id)).text.vi, ANSWERS[id], id)));

test('tl1: lượng O₂ mỗi phút, đường đi qua nửa trái của tim, dặn báo người lớn', () => {
  const w = byId('tl1'), m = w.prompt.vi.match(/đẩy đi (5 600) mL máu mỗi phút, và cứ (\d+) mL máu nhường cho các cơ quan (\d+) mL O₂/), v = num(m[1]) / num(m[2]) * num(m[3]);
  near(v, 280); assert.ok(w.solution.vi.includes(`56 × 5 = ${v} (mL)`) && w.solution.en.includes(`56 × 5 = ${v} mL`));
  assert.match(w.solution.vi, /tâm nhĩ trái, xuống tâm thất trái/); assert.match(w.solution.vi, /báo người lớn và gọi 115/);
});

test('tl2: bảng còn đúng ba ô trống, lời giải điền đủ', () => {
  assert.deepEqual(cells('tl2').flat().filter((t) => /^\(\d\)$/.test(t)), ['(1)', '(2)', '(3)']);
  const s = byId('tl2').solution.vi;
  ['(1) là miệng', '(2) là amino acid', '(3) là ruột non'].forEach((t) => assert.ok(s.includes(t), t));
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
