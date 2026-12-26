'use strict';
/* Đề thi thử tháng 4 Khoa học tự nhiên 8 (exams/khtn8-t4.js): khung đề, phủ kĩ năng, đáp số tính lại, phương án sai dạng số, hình đo từ SVG. */
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

// Tự nạp tệp đề, không dựa vào danh sách FILES trong js/mock-exams.js.
const ID = 'khtn8-t4';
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

const LESSONS = ['b8-excretion', 'b8-homeostasis', 'b8-nerves-senses', 'b8-hormones', 'b8-skin-temperature', 'b8-reproduction'], SCOPE = LESSONS;
const TAGS = { 'b8-ex-role': 'q01', 'b8-ex-pathway': 'q02', 'b8-ex-health': 'q03', 'b8-ho-internal': 'q04', 'b8-ho-balance': 'q05 q07', 'b8-ho-tests': 'q06',
  'b8-ns-pathway': 'q08', 'b8-ns-eye-ear': 'q09 q10', 'b8-ns-protect': 'q11', 'b8-hm-glands': 'q12', 'b8-hm-compare': 'q13', 'b8-hm-health': 'q14',
  'b8-st-skin': 'q15', 'b8-st-thermo': 'q16 q17', 'b8-st-care': 'q18', 'b8-rp-organs': 'q19', 'b8-rp-process': 'q20 q21', 'b8-rp-health': 'q22' };

test('khung đề: 22 câu + 2 tự luận, 7 + 3 điểm, 45 phút', () => {
  assert.equal(E.course, 'khtn8'); assert.equal(E.grade, 8); assert.equal(E.month, 4); assert.equal(E.minutes, 45); assert.equal(E.final, undefined);
  assert.deepEqual(E.groups.map((g) => g.items.length), [7, 7, 4, 4]);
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

test('q02: ống thận vừa trả nước về máu vừa cho nước đi tiếp', () => {
  assert.equal([...svg('q02').matchAll(/class="flow"/g)].length, 2); assert.equal([...svg('q02').matchAll(/class="back"/g)].length, 1);
  assert.match(right(byId('q02')).text.vi, /^Tăng lên/);
});

test('q03: chỉ một món giữ tổng muối dưới 5 g; mỗi món sai đều vượt mức', () => {
  const m = byId('q03').prompt.vi.match(/dưới (\d) g.*bữa sáng đã có ([\d,]+) g, bữa trưa ([\d,]+) g/).slice(1).map(num), left = m[0] - m[1] - m[2];
  near(left, 1.3);
  const ok = cells('q03').slice(1).filter((r) => num(r[1]) < left).map((r) => r[0]);
  assert.deepEqual(ok, [right(byId('q03')).text.vi]);
  assert.deepEqual(cells('q03').slice(1).map((r) => r[0]).sort(), byId('q03').options.map((x) => x.text.vi).sort());
  cells('q03').slice(2).forEach((r) => assert.ok(num(r[1]) < m[0], 'món nào cũng dưới 5 g nếu quên hai bữa trước'));
});

test('q05: bốn điểm đúng số, đều nằm trong dải 7,35–7,45, chênh nhau 0,03', () => {
  const band = /class="band" x="[\d.]+" y="([\d.]+)" width="[\d.]+" height="([\d.]+)"/.exec(svg('q05')).slice(1).map(Number), v = dots('q05', 'dot').map((p) => 7.45 - (p[1] - band[0]) / band[1] * 0.1);
  [7.39, 7.41, 7.4, 7.38].forEach((x, i) => { near(Math.round(v[i] * 1e4) / 1e4, x); assert.ok(alt('q05').vi.includes(x.toFixed(2).replace('.', ',')) && x > 7.35 && x < 7.45); });
  near(Math.round((Math.max(...v) - Math.min(...v)) * 1e4) / 1e4, 0.03); assert.ok(right(byId('q05')).feedback.vi.includes('0,03'));
});

test('q06: 412 trong khoảng của phòng M, ngoài khoảng của phòng N; khoảng ghép sai lấy số nhỏ hơn', () => {
  const [m, n] = cells('q06').slice(1).map((r) => [Number(r[1]), ...r[2].split('–').map(Number)]);
  assert.ok(m[0] >= m[1] && m[0] <= m[2] && m[0] > n[2] && byId('q06').prompt.vi.includes(String(m[0])));
  assert.ok(right(byId('q06')).text.vi.startsWith(`${m[1]}–${m[2]}`));
  assert.ok(byId('q06').options.some((x) => x.text.vi.startsWith(`${Math.min(m[1], n[1])}–${Math.min(m[2], n[2])}`)));
});

test('q07: điểm vẽ đúng tỉ lệ; A về gần mức đầu, B thì chưa; cả hai cao nhất lúc 1 giờ', () => {
  const D = { A: [4.8, 7.4, 6, 4.9], B: [5.9, 10.2, 9.6, 8.8] };
  Object.keys(D).forEach((k) => {
    const p = dots('q07', 'dot-' + k);
    D[k].forEach((v, h) => { near(p[h][0], 70 + h * 92); near(p[h][1], Math.round((236 - (v - 3) * 22) * 100) / 100, k + h); assert.ok(alt('q07').vi.includes(v.toFixed(1).replace('.', ','))); });
    assert.equal(D[k].indexOf(Math.max(...D[k])), 1);
  });
  assert.ok(D.A[3] - D.A[0] < 0.2 && D.B[3] - D.B[0] > 2); assert.match(right(byId('q07')).text.vi, /A đã về gần mức đầu, B thì chưa/);
});

test('q10: thể thuỷ tinh nằm sau giác mạc, trước màng lưới, vạch số 2 chỉ vào nó; hình không ghi tên', () => {
  const s = svg('q10'), lens = /class="lens" cx="(\d+)" cy="(\d+)" rx="(\d+)" ry="(\d+)"/.exec(s).slice(1).map(Number), lead = [...s.matchAll(/class="lead" x1="[\d.]+" y1="[\d.]+" x2="([\d.]+)" y2="([\d.]+)"/g)].map((m) => [Number(m[1]), Number(m[2])]);
  assert.ok(((lead[1][0] - lens[0]) / lens[2]) ** 2 + ((lead[1][1] - lens[1]) / lens[3]) ** 2 <= 1);
  assert.ok(lead[0][0] < lens[0] - lens[2] && lead[2][0] > lens[0] + lens[2]);
  assert.equal(right(byId('q10')).text.vi, 'Số 2'); assert.doesNotMatch(s + alt('q10').vi, /thuỷ tinh|giác mạc|màng lưới/i);
});

test('q11 và q14: cột đúng tỉ lệ, chiều thay đổi khớp đáp án', () => {
  assert.deepEqual(heights('q11', 'errors').map((h) => h / 12), [3, 4, 9, 13]);
  const g = heights('q14', 'goitre').map((h) => h / 5);
  assert.deepEqual(g, [30, 20, 9]); g.forEach((v) => assert.ok(alt('q14').vi.includes(v + '%')));
  assert.match(right(byId('q11')).text.vi, /ngủ ít hơn thì sai nhiều hơn/); assert.match(right(byId('q14')).text.vi, /có thể là một nguyên nhân/);
});

test('q17: chỉ một phòng làm người đó run', () => {
  const cold = cells('q17').slice(1).filter((r) => r[1] === 'Co' && r[3] === 'Có').map((r) => r[0]);
  assert.deepEqual(cold, ['4']); assert.equal(right(byId('q17')).text.vi, 'Phòng 4');
});

test('q18: dòng áo mưa nilông là dòng phải bỏ', () => {
  const bad = cells('q18').slice(1).filter((r) => /nilông/.test(r[1])).map((r) => r[0]);
  assert.deepEqual(bad, ['3']); assert.equal(right(byId('q18')).text.vi, 'Dòng 3');
});

test('q20: ngày 18 nằm giữa thụ tinh (15) và làm tổ (21), trục chia đều', () => {
  const d = byId('q20').prompt.vi.match(/ngày 15.*ngày 21.*ngày 18/), x = [...svg('q20').matchAll(/class="day" x1="([\d.]+)"/g)].map((m) => Number(m[1])), e = dots('q20', 'event').map((p) => p[0]);
  assert.ok(d); assert.equal(x.length, 7); x.slice(1).forEach((v, i) => near(v - x[i], 48));
  assert.deepEqual(e, [x[0], x[6]]); assert.match(right(byId('q20')).text.vi, /trên đường.*chưa có nhau thai/);
});

const ANSWERS = { q01: 'Thận yếu khó thải bớt muối và nước dư', q04: 'Khi nước thấm qua thành ruột vào máu', q08: 'Tín hiệu cần thời gian đi từ mắt qua não tới tay', q09: 'Truyền rung động từ màng nhĩ vào xương tai',
  q12: 'Em cao chậm hơn nhiều so với trẻ cùng tuổi', q13: 'Hormone đi khắp cơ thể, chỉ tế bào đích đáp ứng', q15: 'Lớp biểu bì, che kín ở ngoài cùng', q16: 'Máu ra sát da nhiều hơn nên cơ thể mất nhiệt nhanh', q19: 'Tinh hoàn',
  q21: 'Ống hẹp, không có niêm mạc dày nuôi phôi và dễ bị vỡ', q22: 'Kể với bố mẹ hoặc người lớn tin cậy để được đưa đi khám' };
test('câu kiến thức: khoá đáp án đúng; câu an toàn có 115, 111', () => {
  Object.keys(ANSWERS).forEach((id) => assert.equal(right(byId(id)).text.vi, ANSWERS[id], id));
  ['q18', 'q21'].forEach((id) => assert.ok(byId(id).explain.vi.includes('115') && byId(id).explain.en.includes('115'), id));
  assert.ok(byId('q22').explain.vi.includes('111') && byId('q22').explain.en.includes('111'));
});

test('tl1: cân bằng nước vào và nước ra', () => {
  const w = byId('tl1'), n = [...w.prompt.vi.replace(/(\d) (?=\d{3})/g, '$1').matchAll(/(\d+) mL/g)].map((m) => Number(m[1]));
  assert.deepEqual(n, [1500, 800, 300, 600, 400, 100, 500]);
  const vao = n[0] + n[1] + n[2], ra = vao - n[3] - n[4] - n[5];
  assert.deepEqual([vao, ra, ra - n[6]], [2600, 1500, 1000]);
  ['= 2 600 (mL)', '= 1 500 (mL)', '= 1 000 (mL)', 'Thận → ống dẫn nước tiểu → bóng đái → ống đái'].forEach((t) => assert.ok(w.solution.vi.includes(t), t));
});

test('tl2: đường tín hiệu và hormone', () => {
  const s = byId('tl2').solution.vi;
  ['Ốc tai → dây thần kinh thính giác → não → dây thần kinh vận động → cơ tay', 'Adrenaline, do tuyến trên thận', 'báo người lớn'].forEach((t) => assert.ok(s.includes(t), t));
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
