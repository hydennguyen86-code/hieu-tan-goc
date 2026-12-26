/* Đề "Ôn cuối năm · Khoa học tự nhiên 6" (exams/khtn6-hk2.js): khung đề, phủ mọi bài, cân bằng đáp án;
 * tính lại đáp số và phương án sai dạng số; đo lại hình từ SVG. Tệp tự nạp đề, không dựa vào mockExams.FILES. */
'use strict';
const assert = require('node:assert/strict');
const { test } = require('node:test');
const { load, pathScripts } = require('./helpers');

const { KL, run } = load({ lessons: true, exams: [], now: '2027-05-10T08:00:00' });
// Môn "Ôn thi KHTN 6" theo khuôn khtn8; chỉ thêm tạm khi js/courses.js chưa có.
if (!KL.courses.get('khtn6')) KL.courses.list.push({ id: 'khtn6', grade: 6, subjects: ['physics', 'chemistry', 'biology'], examOnly: true, color: '#0d9488', soft: '#ccfbf1', icon: 'science', exam: '',
  title: { vi: 'Ôn thi KHTN', en: 'Science exams' }, full: { vi: 'Ôn thi Khoa học tự nhiên 6', en: 'Grade 6 science exams' }, chapters: [] });
run('exams/khtn6-hk2.js');
pathScripts().forEach(run);
const ID = 'khtn6-hk2', M = KL.mockExams, E = JSON.parse(JSON.stringify(M.get(ID)));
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

const EARLY = ['b6-classification', 'b6-bacteria', 'b6-viruses', 'b6-protists-fungi', 'b6-plants', 'b6-animals', 'b6-biodiversity', 'p6-spring', 'p6-weight-gravity', 'p6-friction-drag'];
const LATE = ['p6-energy-forms', 'p6-energy-saving', 'p6-sun-solar-system', 'p6-moon', 'p6-earth-moon-scale'];
const FIGS = ['q01', 'q02', 'q03', 'q08', 'q12', 'q14', 'q16', 'q17', 'q19', 'q21', 'tl2', 'tl3'];
/** Bảng để điều phối chép vào tags 'exam:khtn6-hk2' của js/skill-map.js. */
const TAGS = { 'b6-cf-key': 'q01', 'b6-ba-roles': 'q02', 'b6-vi-structure': 'q03', 'b6-pf-protists': 'q04', 'b6-pl-groups': 'q05', 'b6-an-groups': 'q06', 'b6-bd-protect': 'q07', 'p6-sp-scale': 'q08', 'p6-wg-compute': 'q09', 'p6-fd-friction': 'q10',
  'p6-ef-transfer': 'q11 q13', 'p6-ef-forms': 'q12', 'p6-es-convert': 'q14 q15', 'p6-es-renew': 'q16', 'p6-ss-sun': 'q17', 'p6-ss-system': 'q18 q19', 'p6-mn-light': 'q20', 'p6-mn-phases': 'q21', 'p6-mn-apply': 'q22', 'p6-em-ratio': 'q23', 'p6-em-model': 'q24' };
const ANSWERS = { q01: 'Có chân chia thành nhiều đốt?', q03: 'X là virus, vì không có tế bào chất', q04: 'Cá thiếu thức ăn và nước cũng bớt oxygen', q05: 'Hạt kín, vì có hoa và hạt nằm trong quả', q06: 'Nhóm chim, vì mình nó có lông vũ',
  q07: 'Không mua, và kể cho người lớn đi cùng biết', q10: 'Đế có khía làm tăng ma sát với sàn', q11: '(1) nhờ tác dụng lực, (2) nhờ truyền nhiệt', q15: 'Quang năng → điện năng → hoá năng',
  q18: 'Vệ tinh, nhờ phản chiếu ánh sáng Mặt Trời', q20: 'Bóng Trái Đất che Mặt Trăng, là nguyệt thực' };
const COMPUTED = ['q02', 'q08', 'q09', 'q12', 'q13', 'q14', 'q16', 'q17', 'q19', 'q21', 'q22', 'q23', 'q24'];

test('khung đề: 24 câu (7 + 3 + 6 + 8) + 3 tự luận, 7 + 3 điểm, 60 phút, cuối năm', () => {
  assert.deepEqual([...M.validate(M.get(ID))], []);
  assert.deepEqual([E.course, E.grade, E.month, E.final, E.minutes], ['khtn6', 6, 5, true, 60]);
  assert.deepEqual(E.groups.map((g) => g.items.length), [7, 3, 6, 8]);
  assert.deepEqual(ITEMS.map((x) => x.id), Array.from({ length: 24 }, (_, i) => 'q' + String(i + 1).padStart(2, '0')));
  assert.deepEqual(JSON.parse(JSON.stringify(M.points(M.get(ID)))), { written: 3, mcq: 7 });
  ['compute', 'explain', 'find-error', 'what-if', 'real-world', 'connect'].forEach((k) => assert.ok(ITEMS.some((x) => x.kind === k), k));
});

test('10 câu phần đã ôn giữa kì, 14 câu phần sau; hai bài thực hành ở tl1; đủ kĩ năng Chương IX, X', () => {
  assert.equal(ITEMS.filter((x) => EARLY.includes(x.review)).length, 10); assert.equal(ITEMS.filter((x) => LATE.includes(x.review)).length, 14);
  assert.deepEqual([...new Set(ITEMS.map((x) => x.review))].sort(), [...EARLY, ...LATE].sort());
  assert.equal(byId('tl1').review, 'b6-lab-microbes'); assert.match(byId('tl1').prompt.vi, /nhãn mẫu/);
  KL.today.SKILLS.filter((s) => LATE.includes(s.lesson)).forEach((s) => assert.ok(TAGS[s.id], s.id));
});

/* ---------- tính lại ---------- */
test('q02: cột đúng số; trong tủ lạnh vẫn tăng nhưng chậm hơn', () => {
  const read = (c) => els('q02', 'rect', c).map((r) => r.height), w = read('warm'), c = read('cold');
  assert.deepEqual([w, c], [[10, 40, 160], [10, 12, 15]]);
  assert.ok(alt('q02').includes(w.join(', ')) && alt('q02').includes(c.join(', ')));
  assert.ok(c[1] > c[0] && c[2] > c[1] && c[2] - c[0] < w[2] - w[0]);
  assert.equal(right('q02'), 'Trong tủ lạnh, vi khuẩn vẫn tăng nhưng chậm hơn');
});

test('q08: đọc đồ thị, chiều dài ban đầu và độ dãn', () => {
  const v = els('q08', 'circle', 'pt').map((p, i) => { near((p.cx - 70) / 90, i); return (222 - p.cy) / 11; });
  assert.deepEqual(v, [8, 10, 12, 14]);
  assert.deepEqual(byId('q08').options.map((a) => nums(a.text.vi)), [[v[0], v[3]], [v[1], v[3] - v[1]], [v[0], v[3] - v[0]], [0, v[3]]]);
  assert.deepEqual(nums(right('q08')), [8, 6]);
});

test('q09: bước 1 đúng, bước 2 đổi đơn vị sai', () => {
  const [n, ten, kg, kg2, by, g] = /Bước 1: ([\d,]+) : (\d+) = ([\d,]+) \(kg\)\. Bước 2: ([\d,]+) × (\d+) = (\d+) \(g\)/.exec(byId('q09').prompt.vi).slice(1).map((s) => nums(s)[0]);
  near(n / ten, kg); assert.equal(kg, kg2); near(kg * by, g); assert.notEqual(by, 1000); near(kg * 1000, 250);
  assert.equal(right('q09'), 'Bước 2: phải nhân với 1 000');
});

test('q12: chỉ vị trí 2 vừa ở trên cao vừa có mũi tên chuyển động', () => {
  const nut = els('q12', 'circle', 'nut'), ground = 206;
  assert.ok(nut[0].cy < nut[1].cy && nut[1].cy + nut[1].r < ground - 20); assert.ok(Math.abs(nut[2].cy + nut[2].r - ground) <= 3);
  assert.equal(right('q12'), 'Chỉ ở vị trí 2');
});

test('q13: đổi ra jun rồi xếp', () => {
  const J = { P: 2500, Q: 2.4 * 1000, R: 0.9 * 1000, S: 1200 }, raw = { P: 2500, Q: 2.4, R: 0.9, S: 1200 }, up = (o) => Object.keys(o).sort((a, b) => o[a] - o[b]).join(', ');
  ['P 2 500 J', 'Q 2,4 kJ', 'R 0,9 kJ', 'S 1 200 J'].forEach((s) => assert.ok(byId('q13').prompt.vi.includes(s), s));
  assert.deepEqual(byId('q13').options.map((a) => a.text.vi), [up(J), up(raw), up(J).split(', ').reverse().join(', '), up({ ...J, Q: 24000 })]);
  assert.equal(right('q13'), up(J));
});

test('q14: hao phí tính từ thanh trong hình', () => {
  const u = els('q14', 'rect', 'useful').map((r) => Math.round(r.width / 0.42)), w = els('q14', 'rect', 'waste').map((r) => Math.round(r.width / 0.42));
  assert.deepEqual([u, w], [[300, 280], [200, 120]]); assert.deepEqual(u.map((v, i) => v + w[i]), [500, 400]);
  assert.deepEqual(optNums('q14'), [w[0], u[1], w[1], u[0]]); assert.equal(right('q14'), 'Máy N, hao phí 120 J');
  assert.doesNotMatch(svg('q14') + alt('q14'), /\b(120|200) J/);
});

test('q16: cộng các nguồn tái tạo', () => {
  const [gio, nang, rom, dau] = els('q16', 'rect', 'share').map((r) => r.width / 5);
  assert.deepEqual(nums(alt('q16')), [gio, nang, rom, dau]); assert.equal(gio + nang + rom + dau, 100);
  assert.deepEqual(optNums('q16'), [gio + nang, gio + nang + rom, dau, gio + nang + dau]); assert.equal(right('q16'), '65%');
});

test('q17: X, Y ở nửa tối, X tới ranh giới sáng trước theo chiều quay tây sang đông', () => {
  const e = els('q17', 'circle', 'earth')[0], ang = els('q17', 'circle', 'place').map((p) => { near(Math.hypot(p.cx - e.cx, p.cy - e.cy), e.r); return Math.atan2(e.cy - p.cy, p.cx - e.cx) * 180 / Math.PI; });
  assert.ok(ang.every((a) => a > -90 && a < 90) && 90 - ang[0] < 90 - ang[1]);   // nửa tối ở bên phải, quay ngược chiều kim đồng hồ
  const s = /class="spin"[^>]*y1="([\d.]+)"[^>]*y2="([\d.]+)"/.exec(svg('q17')); assert.ok(+s[2] < +s[1]);   // bên phải thì đi lên
  assert.match(right('q17'), /^X, /);
});

test('q19: K ở 0,7 AU; đáp số và các phương án sai', () => {
  const p = els('q19', 'circle', 'planet').map((c) => (c.cx - 30) / 220); [0.7, 1, 1.5].forEach((a, i) => near(p[i], a));
  const want = [p[0] * 100, p[0] * 150, p[2] * 150, Math.round(150 / p[0])]; optNums('q19').forEach((v, i) => near(v, want[i]));
  assert.equal(right('q19'), '105 triệu km'); assert.doesNotMatch(alt('q19'), /0,7/);
});

test('q21: đi ngược chiều kim đồng hồ, hai tuần là nửa vòng; mọi vị trí sáng nửa bên phải', () => {
  const e = els('q21', 'circle', 'earth')[0], m = els('q21', 'circle', 'moon').map((c) => (Math.round(Math.atan2(e.cy - c.cy, c.cx - e.cx) * 180 / Math.PI) + 360) % 360);
  assert.deepEqual(m, [0, 90, 180, 270]);
  assert.equal(m.indexOf((m[1] + 180) % 360) + 1, 4); assert.equal(Math.round(14 / 29.5 * 4), 2);
  assert.equal((svg('q21').match(/class="lit" d="M[^"]*0 0 1 /g) || []).length, 4);
  assert.equal(right('q21'), 'Vị trí 4, thấy nửa bên trái sáng');
});

test('q22: 29,5 ngày sau 3/5 là 1–2/6', () => {
  const d = new Date(Date.UTC(2027, 4, 3) + 29.5 * 864e5); assert.equal(d.getUTCMonth(), 5); assert.ok([1, 2].includes(d.getUTCDate()));
  assert.equal(right('q22'), 'Ngày 1–2 tháng 6');
});

test('q23, q24: tỉ số bề rộng, khoảng cách của mô hình', () => {
  const n = 12742 / 3474; assert.equal(n.toFixed(1), '3.7'); assert.equal(right('q23'), 'Gần 4'); assert.deepEqual(optNums('q23'), [27, 30, 2, Math.ceil(n)]);
  const d = 8, moon = d * 0.27, far = d * 30; assert.equal(moon.toFixed(1), '2.2');
  assert.deepEqual(byId('q24').options.map((a) => nums(a.text.vi)), [[2.2, far / 100], [2.2, d * 3], [2.2, Math.round(moon * 30)], [d, far / 100]]);
  assert.equal(right('q24'), 'Rộng 2,2 cm, đặt cách 2,4 m');
});

test('tl2: hao phí và năng lượng bớt được tính lại từ bảng', () => {
  const t = cells('tl2'), [a, al] = t[1].slice(1).map((s) => nums(s)[0]), [b, bl] = t[2].slice(1).map((s) => nums(s)[0]);
  assert.deepEqual([a - al, b - bl, (a - b) * 100], [54, 3, 5100]); assert.equal(al, bl);
  ['60 − 6 = 54 J', '9 − 6 = 3 J', '51 × 100 = 5 100 J = 5,1 kJ'].forEach((s) => assert.ok(byId('tl2').solution.vi.includes(s), s));
});

test('tl3: thứ tự hình Trăng đọc từ hình, khoảng cách Thiên Vương tinh', () => {
  const kind = svg('tl3').split('class="photo"').slice(1).map((s) => { const l = /class="lit" d="M[^"]*0 0 ([01]) /.exec(s); return l ? (l[1] === '1' ? 'phải' : 'trái') : /class="moon"[^>]*fill="#fde047"/.test(s) ? 'tròn' : 'không'; });
  const order = ['không', 'phải', 'tròn', 'trái'].map((k) => 'ABCD'[kind.indexOf(k)]).join(', ');
  assert.ok(byId('tl3').solution.vi.includes(`b) ${order}:`) && byId('tl3').solution.en.includes(`b) ${order}:`), order);
  assert.equal(19 * 150, 2850); assert.match(byId('tl3').solution.vi, /19 × 150 = 2 850 triệu/);
});

test('không trùng câu, trùng phương án đúng với đề giữa kì', () => {
  run('exams/khtn6-ghk2.js');
  const mid = JSON.parse(JSON.stringify(M.get('khtn6-ghk2'))).groups.flatMap((g) => g.items), key = (x) => x.options.find((a) => a.correct).text.vi;
  const seen = new Set(mid.map(key)), p = new Set(mid.map((x) => x.prompt.vi));
  ITEMS.forEach((x) => { assert.ok(!seen.has(key(x)), x.id); assert.ok(!p.has(x.prompt.vi), x.id); });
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
