'use strict';
/* Đề "Ôn cuối năm" Khoa học tự nhiên 8 (exams/khtn8-hk2.js): khung đề, bài phủ, đáp số tính lại, phương án sai dạng số, hình đo từ SVG. */
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

// Tự nạp tệp đề, không dựa vào danh sách FILES trong js/mock-exams.js.
const { KL, run } = load({ lessons: true, exams: [], now: '2026-05-10T08:00:00' });
run('exams/khtn8-hk2.js');
// Bản sao thường, vì đề được nạp trong một ngữ cảnh vm khác.
const M = KL.mockExams, E = JSON.parse(JSON.stringify(M.get('khtn8-hk2')));
const items = E.groups.flatMap((g) => g.items), byId = (id) => items.find((x) => x.id === id) || E.written.find((x) => x.id === id);
const right = (x) => x.options.find((a) => a.correct), svg = (id) => byId(id).figure.svg;
const num = (s) => Number((/-?\d+(?:,\d+)?/.exec(s.replace(/(\d) (?=\d{3})/g, '$1')) || ['NaN'])[0].replace(',', '.'));
const near = (a, b, msg) => assert.ok(Math.abs(a - b) < 1e-6, `${msg || ''} ${a} khác ${b}`);
const figures = items.concat(E.written).filter((x) => x.figure);

const LESSONS = ['p8-charges', 'p8-circuits', 'p8-current-effects', 'p8-meters', 'p8-thermal-energy', 'p8-heat-transfer', 'p8-thermal-expansion', 'p8-bath-mix',
  'b8-body-overview', 'b8-movement', 'b8-digestion', 'b8-circulation', 'b8-breathing', 'b8-excretion', 'b8-homeostasis', 'b8-nerves-senses', 'b8-skin-temperature', 'b8-hormones', 'b8-reproduction',
  'b8-ecological-factors', 'b8-populations-communities', 'b8-ecosystem', 'b8-biosphere', 'b8-environment'];

test('khung đề: 24 câu + 3 tự luận, 7 + 3 điểm, 60 phút, cuối năm', () => {
  assert.equal(E.course, 'khtn8'); assert.equal(E.grade, 8); assert.equal(E.month, 5); assert.equal(E.minutes, 60); assert.equal(E.final, true);
  assert.deepEqual(E.groups.map((g) => g.items.length), [4, 4, 11, 5]);
  const p = M.points(E);
  assert.equal(p.written, 3); assert.equal(p.mcq, 7);
  // Trước khi điều phối thêm course 'khtn8' vào js/courses.js, validate chỉ được báo đúng lỗi ấy.
  const errs = M.validate(E).filter((e) => !(/unknown course "khtn8"/.test(e) && !KL.courses.get('khtn8')));
  assert.deepEqual([...errs], []);
});

test('mỗi bài trong phạm vi có đúng một câu', () => {
  assert.deepEqual(items.map((x) => x.review), LESSONS);
  E.written.forEach((w) => assert.ok(LESSONS.includes(w.review), w.id));
});

test('bốn phương án, đáp án đúng chia đều 6/6/6/6, độ dài không mách nước', () => {
  const pos = [0, 0, 0, 0];
  items.forEach((x) => { assert.equal(x.options.length, 4, x.id); assert.equal(x.options.filter((a) => a.correct).length, 1, x.id); pos[x.options.findIndex((a) => a.correct)]++; });
  assert.deepEqual(pos, [6, 6, 6, 6]);
  ['vi', 'en'].forEach((l) => {
    let long = 0, short = 0;
    items.forEach((x) => {
      const n = right(x).text[l].length, rest = x.options.filter((a) => !a.correct).map((a) => a.text[l].length);
      if (n > Math.max(...rest)) long++;
      if (n < Math.min(...rest)) short++;
      assert.equal(new Set(x.options.map((a) => a.text[l])).size, 4, `${x.id} ${l} trùng phương án`);
    });
    assert.ok(long <= 8 && short <= 8, `${l}: dài nhất ${long}, ngắn nhất ${short}`);
  });
});

test('phản hồi câu sai không đọc ra đáp án; giọng văn và dấu thập phân đúng', () => {
  items.forEach((x) => x.options.filter((a) => !a.correct).forEach((a) => ['vi', 'en'].forEach((l) => {
    assert.ok(!a.feedback[l].toLowerCase().includes(right(x).text[l].toLowerCase()), `${x.id} ${l}: phản hồi lộ đáp án`);
  })));
  const walk = (v, path) => {
    if (typeof v === 'string') return;
    if (v && typeof v.vi === 'string') {
      assert.doesNotMatch(v.vi, /\d\.\d/, `${path} vi`); assert.doesNotMatch(v.en, /\d,\d/, `${path} en`);
      assert.doesNotMatch(v.vi, /Con đã|lũy|ôxi|oxi\b|võng mạc|thủy|hóa /, path);
      return;
    }
    if (v && typeof v === 'object') Object.keys(v).forEach((k) => walk(v[k], path + '.' + k));
  };
  walk({ t: E.title, s: E.scope, i: E.intro, g: E.groups, w: E.written }, 'đề');
});

/* ---------- tính lại ---------- */
test('q04: đổi mV, kV ra V, chỉ nguồn C vượt 40 V', () => {
  const volts = [...svg('q04').matchAll(/<text class="vi"[^>]*>([\d ,]+) (mV|kV)<|<text class="vi"[^>]*>([\d ,]+) (V)</g)];
  assert.ok(volts.length >= 2);
  const v = { A: 4.5, B: 12000 / 1000, C: 0.22 * 1000, D: 36 };
  ['4,5 V', '12 000 mV', '0,22 kV', '36 V'].forEach((s) => assert.ok(svg('q04').includes('>' + s + '<') && byId('q04').figure.alt.vi.includes(s), s));
  assert.deepEqual(Object.keys(v).filter((k) => v[k] > 40), ['C']);
  assert.equal(right(byId('q04')).text.vi, 'Nguồn C'); near(v.C, 220);
});

test('q08: phương trình cân bằng nhiệt; các số sai đúng là lỗi đã nêu', () => {
  const x = byId('q08'), [mh, th, mc, tc] = x.prompt.vi.match(/(\d+) L nước (\d+) °C với (\d+) L nước (\d+) °C/).slice(1).map(Number);
  const t = (mh * th + mc * tc) / (mh + mc);
  near(num(right(x).text.vi), t); near(mh * (th - t), mc * (t - tc));
  assert.deepEqual(x.options.map((a) => num(a.text.vi)), [t - tc, (th + tc) / 2, t, (mc * th + mh * tc) / (mh + mc)]);
});

test('q12: máu ra khỏi X nhiều O₂ hơn và ít CO₂ hơn, chỉ phổi hợp', () => {
  const v = [...svg('q12').matchAll(/>(\d+)<\/text>/g)].map((m) => Number(m[1]));
  assert.deepEqual(v, [14, 53, 19, 49]);
  assert.ok(v[2] > v[0] && v[3] < v[1]);
  assert.equal(right(byId('q12')).text.vi, 'Hai lá phổi');
});

test('q14: hai ngày thải tổng lượng nước bằng nhau, cột đúng tỉ lệ 1 : 10', () => {
  const s = svg('q14'), h = (k, d) => Number(new RegExp(`<rect class="${k} day${d}"[^>]* height="([\\d.]+)"`).exec(s)[1]) * 10;
  const [m1, n1, m2, n2] = [h('sweat', 1), h('urine', 1), h('sweat', 2), h('urine', 2)];
  assert.deepEqual([m1, n1, m2, n2], [400, 1400, 1000, 800]);
  assert.equal(m1 + n1, m2 + n2); assert.ok(m2 > m1 && n2 < n1);
  assert.equal(right(byId('q14')).text.vi, 'Nước ra theo mồ hôi nhiều nên thận thải ít đi');
});

test('q15: chỉ glucose ra ngoài khoảng tham khảo', () => {
  const c = {};
  [...svg('q15').matchAll(/<g class="cell" data-row="(\d)" data-col="(\d)">(.*?)<\/text>/g)].forEach((m) => { c[m[1] + m[2]] = m[3].replace(/<[^>]+>/g, ''); });
  const out = [1, 2].map((r) => { const v = num(c[r + '1']), [lo, hi] = c[r + '2'].split('–').map(num); return v < lo || v > hi; });
  assert.deepEqual(out, [true, false]);
  assert.match(right(byId('q15')).text.vi, /^Chỉ glucose ngoài khoảng, nên hỏi bác sĩ$/);
});

const HEIGHT = { an: [138, 145, 153, 158, 160], binh: [137, 141, 145, 152, 160] };
test('q18: điểm đồ thị đúng số; mỗi bạn lớn nhanh nhất ở một tuổi khác nhau, cuối cùng bằng nhau', () => {
  const fast = {};
  Object.keys(HEIGHT).forEach((k) => {
    const pts = [...svg('q18').matchAll(new RegExp(`<circle class="pt-${k}" cx="([\\d.]+)" cy="([\\d.]+)"`, 'g'))].map((m) => [Number(m[1]), Number(m[2])]);
    assert.deepEqual(pts.map((p) => (p[0] - 70) / 66), [0, 1, 2, 3, 4]);
    assert.deepEqual(pts.map((p) => 130 + (214 - p[1]) / 4), HEIGHT[k]);
    const d = HEIGHT[k].slice(1).map((v, i) => v - HEIGHT[k][i]), m = Math.max(...d);
    assert.equal(d.filter((v) => v === m).length, 1); fast[k] = d.indexOf(m);
    ['vi', 'en'].forEach((l) => assert.ok(byId('q18').figure.alt[l].includes(HEIGHT[k].join(', '))));
  });
  assert.ok(fast.an < fast.binh); assert.equal(HEIGHT.an[4], HEIGHT.binh[4]);
  assert.match(right(byId('q18')).text.vi, /^Mỗi bạn lớn nhanh vào một lúc khác nhau/);
});

test('q20: chỉ góc C nằm trong cả hai giới hạn; mỗi góc sai hỏng đúng một nhân tố', () => {
  const rows = [...byId('q20').figure.alt.vi.matchAll(/([A-D]): (\d+)–(\d+) °C, (\d+)%/g)].map((m) => [m[1], +m[2], +m[3], +m[4]]);
  assert.equal(rows.length, 4);
  rows.forEach((r) => assert.ok(svg('q20').includes(`>${r[1]}–${r[2]} °C<`) && svg('q20').includes(`>${r[3]}%<`), r[0]));
  const bad = rows.map((r) => [r[1] < 15, r[2] > 32, r[3] < 50 || r[3] > 90].filter(Boolean).length);
  assert.deepEqual(bad, [1, 1, 0, 1]);
  assert.equal(right(byId('q20')).text.vi, 'Góc C');
});

test('q21: đếm cây trong hình rồi chia diện tích', () => {
  const n = svg('q21').split('<g class="plot">').slice(1).map((s) => s.split('class="plant"').length - 1), sum = n.reduce((a, b) => a + b);
  assert.deepEqual(n, [3, 6, 4, 7]);
  assert.deepEqual(byId('q21').options.map((a) => num(a.text.vi)), [sum, sum / n.length, Math.max(...n), n.length]);
  near(num(right(byId('q21')).text.vi), sum / n.length);
});

test('q22: đếm mọi đường từ cỏ tới diều hâu trên chính mũi tên trong hình', () => {
  const s = svg('q22'), node = {}, edges = [];
  [...s.matchAll(/<rect class="node (\w+)" x="([\d.]+)" y="([\d.]+)" width="([\d.]+)" height="([\d.]+)"/g)].forEach((m) => { node[m[1]] = m.slice(2).map(Number); });
  const at = (x, y) => Object.keys(node).filter((k) => { const [a, b, w, h] = node[k]; return x >= a - 5 && x <= a + w + 5 && y >= b - 5 && y <= b + h + 5; });
  [...s.matchAll(/<line class="web" x1="([\d.]+)" y1="([\d.]+)"[^>]*\/><polygon points="([\d.]+),([\d.]+)/g)].forEach((m) => {
    const from = at(+m[1], +m[2]), to = at(+m[3], +m[4]);
    assert.equal(from.length, 1); assert.equal(to.length, 1); edges.push([from[0], to[0]]);
  });
  assert.equal(edges.length, 7);
  const count = (k) => k === 'hawk' ? 1 : edges.filter((e) => e[0] === k).reduce((a, e) => a + count(e[1]), 0);
  assert.deepEqual(byId('q22').options.map((a) => num(a.text.vi)), [edges.filter((e) => e[0] === 'grass').length, Object.keys(node).length, edges.length, count('grass')]);
  assert.equal(num(right(byId('q22')).text.vi), count('grass'));
});

test('q24: cột đúng số; tăng từ năm 4 nhưng chưa bằng năm 1', () => {
  const v = [...svg('q24').matchAll(/<rect class="turtles"[^>]* height="([\d.]+)"/g)].map((m) => Number(m[1]) / 3);
  assert.deepEqual(v, [48, 36, 24, 26, 34, 42]);
  assert.ok(byId('q24').figure.alt.vi.includes(v.join(', ')));
  assert.ok(v[3] > v[2] && v[4] > v[3] && v[5] > v[4] && Math.max(...v.slice(3)) < v[0]);
  assert.match(right(byId('q24')).text.vi, /tăng dần từ năm 4 nhưng chưa bằng năm 1/);
});

const ANSWERS = { q01: 'Tóc dương, mũ âm', q02: 'Làm hở mạch ở công tắc', q03: 'Màn hình ti vi', q05: 'Phân tử nhanh hơn, nội năng tăng lên', q06: 'Cản bớt bức xạ nhiệt từ Mặt Trời', q07: 'Chiều dài lúc đầu và độ tăng nhiệt độ của hai thanh',
  q09: 'Vận động, tuần hoàn, bài tiết', q10: 'Xương đầu và xương chi', q11: 'Số 3', q13: 'Nguy hiểm, vì khí độc CO tích lại trong nhà',
  q16: 'Trước màng lưới, kính phân kì', q17: 'Nước đọng trên da bay hơi, lấy nhiệt của da', q19: 'Chuyện này bình thường, do hormone thay đổi theo chu kì', q23: 'Thạch quyển, khí quyển, thuỷ quyển' };
test('câu kiến thức: khoá đáp án đúng', () => Object.keys(ANSWERS).forEach((id) => assert.equal(right(byId(id)).text.vi, ANSWERS[id], id)));

test('q11: số 3 chỉ vào ruột non, số 4 vào ruột già', () => {
  const s = svg('q11'), pts = [...s.matchAll(/<line class="leader"[^>]*x2="([\d.]+)" y2="([\d.]+)"/g)].map((m) => [+m[1], +m[2]]);
  assert.deepEqual(pts, [[200, 76], [250, 122], [184, 236], [272, 236]]);
  assert.match(/class="small" d="([^"]+)"/.exec(s)[1], /H250 V220 H160 V236 H250/);
  assert.match(/class="large" d="([^"]+)"/.exec(s)[1], /H272 V280/);
});

/* ---------- tự luận ---------- */
test('tự luận: điểm từng ý cộng đủ, số tính lại đúng, có phần tự chấm', () => {
  assert.equal(E.written.length, 3);
  E.written.forEach((w) => {
    const vi = [...w.solution.vi.matchAll(/\((\d,\d+) điểm\)/g)].map((m) => num(m[1])), en = [...w.solution.en.matchAll(/\((\d\.\d+) pts\)/g)].map((m) => Number(m[1]));
    near(vi.reduce((a, b) => a + b), w.points, w.id); assert.deepEqual(vi, en);
    ['Đúng hết', 'Đúng một phần', 'Chưa đúng'].forEach((s) => assert.ok(w.solution.vi.includes(`**${s}**`)));
    ['All right', 'Partly right', 'Not yet right'].forEach((s) => assert.ok(w.solution.en.includes(`**${s}**`)));
  });
  near(0.18 * 1000, 180); assert.match(byId('tl1').solution.vi, /= 180 mA/);
  assert.match(byId('tl2').solution.vi, /Thận → ống dẫn nước tiểu → bóng đái → ống đái/);
  assert.match(byId('tl2').solution.vi, /Báo ngay người lớn/);
  assert.match(byId('tl3').solution.vi, /Cây cam → sâu → kiến vàng → thằn lằn/);
});

test('tl1: ampe kế nối tiếp, cực dương của pin ở phía công tắc và điểm M', () => {
  const s = svg('tl1'), plus = +/class="plus-plate" x1="(\d+)"/.exec(s)[1], minus = +/class="minus-plate" x1="(\d+)"/.exec(s)[1];
  const amp = +/class="ammeter" cx="(\d+)"/.exec(s)[1], lamp = +/class="lamp" cx="(\d+)"/.exec(s)[1], m = +/class="node" cx="(\d+)"/.exec(s)[1];
  assert.ok(plus < minus && amp < m && m < lamp);
  assert.match(s, /class="switch" x1="81" y1="66" x2="119" y2="66"/);
});

/* ---------- hình ---------- */
test('hình: ít nhất 9, khung 400, có alt, chữ cỡ 20 trở lên, không tràn, không đè chữ', () => {
  assert.ok(figures.length >= 9);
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

test('hình không ghi sẵn đáp số', () => {
  assert.doesNotMatch(svg('q11') + byId('q11').figure.alt.vi, /ruột non|ruột già|dạ dày|thực quản/i);
  assert.doesNotMatch(byId('q02').figure.alt.vi + byId('q02').figure.alt.en, /hở|gap/);
  assert.doesNotMatch(svg('q21') + byId('q21').figure.alt.vi, /cây\/m²|mật độ/);
  assert.doesNotMatch(byId('q22').figure.alt.vi, /chuỗi/);
});

/* ---------- kĩ năng (điều phối chép bảng này vào js/skill-map.js) ---------- */
const TAGS = { 'p8-ch-transfer': 'q01', 'p8-cr-loop': 'q02', 'p8-ce-use': 'q03', 'p8-me-values': 'q04', 'p8-te-internal': 'q05', 'p8-ht-ways': 'q06', 'p8-tx-rule': 'q07', 'p8-bm-balance': 'q08',
  'b8-bo-systems': 'q09', 'b8-mv-structure': 'q10', 'b8-dg-process': 'q11', 'b8-cr-loops': 'q12', 'b8-br-airway': 'q13', 'b8-ex-role': 'q14', 'b8-ho-tests': 'q15', 'b8-ns-eye-ear': 'q16', 'b8-st-thermo': 'q17', 'b8-hm-glands': 'q18', 'b8-rp-process': 'q19',
  'b8-ef-limits': 'q20', 'b8-pc-pop-traits': 'q21', 'b8-ec-web-balance': 'q22', 'b8-bi-concept': 'q23', 'b8-en-protect': 'q24' };
test('bảng kĩ năng phủ đủ mọi câu, mã có thật và cùng bài', () => {
  const ids = Object.values(TAGS).join(' ').split(' ');
  assert.deepEqual([...ids].sort(), items.map((x) => x.id).sort());
  if (!KL.today) ['js/skill-map.js', 'js/today.js'].forEach(run);
  const skills = KL.today.SKILLS;
  Object.keys(TAGS).forEach((k) => { const s = skills.find((z) => z.id === k); assert.ok(s, k); TAGS[k].split(' ').forEach((id) => assert.equal(s.lesson, byId(id).review, `${k} ${id}`)); });
});
