/* Đề "Ôn giữa học kỳ 2 · Khoa học tự nhiên 6" (exams/khtn6-ghk2.js): cấu trúc, điểm, phủ đủ 26 kĩ năng, cân bằng đáp án;
 * tính lại đáp số và phương án sai dạng số từ dữ kiện; đo lại hình từ SVG. Tệp tự nạp đề, không dựa vào mockExams.FILES. */
'use strict';
const assert = require('node:assert/strict');
const { test } = require('node:test');
const { load, pathScripts } = require('./helpers');

const { KL, run } = load({ lessons: true, exams: [], now: '2027-02-28T20:00:00' });
// Môn "Ôn thi KHTN 6" theo khuôn khtn8; chỉ thêm tạm khi js/courses.js chưa có.
if (!KL.courses.get('khtn6')) KL.courses.list.push({ id: 'khtn6', grade: 6, subjects: ['physics', 'chemistry', 'biology'], examOnly: true, color: '#0d9488', soft: '#ccfbf1', icon: 'science', exam: '',
  title: { vi: 'Ôn thi KHTN', en: 'Science exams' }, full: { vi: 'Ôn thi Khoa học tự nhiên 6', en: 'Grade 6 science exams' }, chapters: [] });
run('exams/khtn6-ghk2.js');
pathScripts().forEach(run);
const ID = 'khtn6-ghk2', M = KL.mockExams, E = JSON.parse(JSON.stringify(M.get(ID)));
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

const LESSONS = ['b6-classification', 'b6-bacteria', 'b6-viruses', 'b6-protists-fungi', 'b6-lab-microbes', 'b6-plants', 'b6-animals', 'b6-biodiversity', 'b6-lab-field', 'p6-spring', 'p6-weight-gravity', 'p6-friction-drag'];
const FIGS = ['q01', 'q02', 'q03', 'q07', 'q09', 'q11', 'q16', 'q18', 'q19', 'q20', 'q21', 'tl2', 'tl3'];
/** Bảng để điều phối chép vào tags 'exam:khtn6-ghk2' của js/skill-map.js. */
const TAGS = { 'b6-cf-ranks': 'q01', 'b6-cf-kingdoms': 'q02', 'b6-ba-structure': 'q03', 'b6-ba-roles': 'q04', 'b6-vi-structure': 'q05', 'b6-vi-roles': 'q06', 'b6-pf-protists': 'q07', 'b6-pf-fungi': 'q08',
  'b6-lm-yoghurt': 'q09', 'b6-lm-observe': 'q10', 'b6-pl-groups': 'q11', 'b6-pl-roles': 'q12', 'b6-an-groups': 'q13', 'b6-an-roles': 'q14', 'b6-bd-what': 'q15', 'b6-bd-protect': 'q16', 'b6-lf-groups': 'q17',
  'p6-sp-force': 'q18', 'p6-sp-scale': 'q19', 'p6-sp-apply': 'q20', 'p6-wg-concepts': 'q21', 'p6-wg-compute': 'q22', 'p6-fd-friction': 'q23', 'p6-fd-drag': 'q24' };
/** Hai kĩ năng hỏi bằng tự luận. */
const WRITTEN_SKILLS = { 'b6-cf-key': 'tl1', 'b6-lf-fieldwork': 'tl2' };
const ANSWERS = { q03: 'Vùng nhân, chưa có màng bao', q04: 'Chất đạm làm từ khí nitrogen', q05: 'Có vỏ protein bọc quanh lõi di truyền', q06: 'Vaccine giúp cơ thể làm quen với mầm bệnh trước',
  q07: '(1) muỗi Anophen; (2) thức ăn, nước bẩn', q08: 'Nấm phân huỷ rơm để lấy thức ăn', q10: 'Đóng kín hộp, soi kính lúp qua nắp', q11: 'Rêu, dương xỉ, hạt trần', q12: 'Lá che bớt nắng và thoát hơi nước',
  q13: 'Cua có chân chia đốt, còn trai thì không', q14: 'Giun đào hang làm đất tơi xốp hơn', q17: 'Chưa chắc, cần tìm thêm hoa, quả hoặc nón', q23: 'Xoa sáp nến vào khe trượt ngăn kéo gỗ', q24: 'Không khí cản tờ vo tròn ít hơn tờ phẳng' };
const COMPUTED = ['q01', 'q02', 'q09', 'q15', 'q16', 'q18', 'q19', 'q20', 'q21', 'q22'];

test('khung đề: 24 câu (17 + 7) + 3 tự luận, 7 + 3 điểm, 60 phút, giữa kì, mở ngày 1 tháng 3', () => {
  assert.deepEqual([...M.validate(M.get(ID))], []);
  assert.deepEqual([E.course, E.grade, E.month, E.final, E.minutes], ['khtn6', 6, 3, 'mid', 60]);
  assert.deepEqual(E.groups.map((g) => g.items.length), [17, 7]);
  assert.deepEqual(ITEMS.map((x) => x.id), Array.from({ length: 24 }, (_, i) => 'q' + String(i + 1).padStart(2, '0')));
  assert.deepEqual(JSON.parse(JSON.stringify(M.points(M.get(ID)))), { written: 3, mcq: 7 });
  assert.equal(M.status({ mock: {} }, M.get(ID), new Date('2027-02-28T23:59:00')), 'locked');
  assert.equal(M.status({ mock: {} }, M.get(ID), new Date('2027-03-01T00:00:00')), 'new');
  ['compute', 'explain', 'find-error', 'what-if', 'real-world', 'connect'].forEach((k) => assert.ok(ITEMS.some((x) => x.kind === k), k));
});

test('phủ đủ 12 bài và mọi kĩ năng của 12 bài ấy', () => {
  assert.deepEqual([...new Set(ITEMS.map((x) => x.review))].sort(), [...LESSONS].sort());
  const all = KL.today.SKILLS.filter((s) => LESSONS.includes(s.lesson)).map((s) => s.id).sort();
  assert.equal(all.length, 26);
  assert.deepEqual([...Object.keys(TAGS), ...Object.keys(WRITTEN_SKILLS)].sort(), [...all]);
  Object.keys(WRITTEN_SKILLS).forEach((k) => assert.equal(KL.today.skill(k).lesson, byId(WRITTEN_SKILLS[k]).review, k));
});

/* ---------- tính lại ---------- */
test('q01: nhóm các cây theo từ đầu của tên khoa học', () => {
  const g = {}; cells('q01').slice(1).forEach(([name, sci]) => { const k = sci.split(' ')[0]; (g[k] = g[k] || []).push(name.toLowerCase()); });
  assert.deepEqual(g, { Citrus: ['bưởi', 'quýt'], Solanum: ['cà chua', 'khoai tây'] });
  assert.equal(right('q01').toLowerCase(), Object.values(g).map((p) => p.join(' với ')).join('; '));
});

test('q02: đúng một dòng xếp sai giới', () => {
  const T = { 'Vi khuẩn lactic': 'Khởi sinh', 'Trùng roi': 'Nguyên sinh', 'Giun đất': 'Động vật', 'Nấm kim châm': 'Nấm' };
  const bad = cells('q02').slice(1).filter((r) => T[r[1]] !== r[2]).map((r) => 'Dòng ' + r[0]);
  assert.deepEqual(bad, [right('q02')]);
});

test('q09: điểm đồ thị đúng số; chỉ hũ 1 ở trong khoảng 40–45 °C suốt 6 giờ', () => {
  const read = (c) => els('q09', 'circle', c).map((p, i) => { near(p.cx, 70 + i * 96); return 20 + (210 - p.cy) / 5; }), a = read('pt-box'), b = read('pt-desk');
  assert.deepEqual([a, b], [[45, 44, 42, 41], [45, 36, 31, 28]]);
  assert.ok(alt('q09').includes(a.join(', ')) && alt('q09').includes(b.join(', ')));
  assert.ok(a.every((t) => t > 40 && t <= 45) && !b.every((t) => t >= 40));
  assert.match(right('q09'), /^Hũ 1, vì suốt 6 giờ vẫn ấm trên 40 °C$/);
});

test('q15: số loài sau mỗi cách; chỉ một cách làm tăng số loài', () => {
  const species = [1, 1, 1 + 5, 1], i = byId('q15').options.findIndex((a) => a.correct);
  assert.equal(species.indexOf(Math.max(...species)), i); assert.match(byId('q15').options[i].feedback.vi, /có 6 loài thay vì 1 loài, dù chỉ thêm 10 cây/);
});

test('q16: cột đúng số loài và giảm dần', () => {
  const v = els('q16', 'rect', 'fish').map((r) => r.height / 8);
  assert.deepEqual(v, [18, 14, 9]); assert.deepEqual(nums(alt('q16')).filter((_, i) => i % 2), v);
  assert.equal(right('q16'), 'Ngăn nước thải và hạn chế đánh bắt cá');
});

test('q18: bi không chạm nam châm, đường đi thẳng rồi cong về phía nam châm', () => {
  const m = els('q18', 'rect', 'magnet')[0], b = els('q18', 'circle', 'ball');
  assert.equal(b[0].cy, b[1].cy); assert.ok(b[2].cy < b[1].cy && m.y < b[2].cy);
  b.forEach((p) => { const dx = Math.max(m.x - p.cx, 0, p.cx - m.x - m.width), dy = Math.max(m.y - p.cy, 0, p.cy - m.y - m.height); assert.ok(Math.hypot(dx, dy) > p.r + 5); });
  assert.equal(right('q18'), 'Lực không tiếp xúc, làm viên bi đổi hướng');
});

test('q19: mũi tên dài 3 ô, sang trái, mỗi ô 15 N', () => {
  const tip = +/class="force"[^>]*\/><polygon points="([\d.]+),/.exec(svg('q19'))[1], at = els('q19', 'circle', 'at')[0].cx, unit = els('q19', 'line', 'unit')[0], sq = unit.x2 - unit.x1, n = (at - tip) / sq;
  assert.equal(n, 3); assert.ok(svg('q19').includes('1 ô = 15 N')); assert.equal(els('q19', 'rect', 'box')[0].x, at);
  assert.equal(right('q19'), `Sang trái, ${n * 15} N`);
  assert.deepEqual(optNums('q19'), [n * 15, n * 15, 15 / n, 15 + n]);
});

test('q20: khối lượng túi bi theo độ dãn; hình đúng thước', () => {
  const [l0, m, l1, l2] = [6, 100, 8, 13];
  [l0, l1, l2].forEach((c) => assert.ok(byId('q20').prompt.vi.includes(`vạch ${c} cm`)));
  const tick = els('q20', 'line', 'tick').map((t) => t.y1), step = tick[1] - tick[0];
  assert.deepEqual(els('q20', 'line', 'mark').map((t) => (t.y1 - tick[0]) / step), [l0, l1, l2]);
  assert.deepEqual(optNums('q20'), [(l2 - l1) / (l1 - l0) * m, l2 / (l1 - l0) * m, (l2 - l0) * m, (l2 - l0) / (l1 - l0) * m]);
  assert.equal(right('q20'), '350 g');
});

test('q21: dây dọi thẳng đứng, tường nghiêng 8° so với dây', () => {
  const p = els('q21', 'line', 'plumb')[0]; assert.equal(p.x1, p.x2);
  const d = /class="wall" d="M([\d.]+) 206 L([\d.]+) 36/.exec(svg('q21')); near(Math.atan((d[2] - d[1]) / 170) * 180 / Math.PI, 8);
  assert.equal(right('q21'), 'Trái Đất hút quả nặng theo phương thẳng đứng');
});

test('q22: trọng lượng khay trứng và các phương án sai', () => {
  const kg = (10 * 60 + 100) / 1000;
  const want = [kg, 10 * 60 / 1000 * 10, kg * 10, 700 * 10]; optNums('q22').forEach((v, i) => near(v, want[i]));
  assert.equal(right('q22'), '7 N');
});

test('tl1: 4 loài cần 3 câu hỏi; khoá mẫu tách đủ, ếch rơi vào ô rắn', () => {
  const F = { tôm: [0, 0, 0], rắn: [1, 0, 0], vịt: [1, 1, 0], thỏ: [1, 0, 1], ếch: [1, 0, 0] };   // xương sống, lông vũ, lông mao
  const go = (a) => !F[a][0] ? 'tôm' : F[a][1] ? 'vịt' : F[a][2] ? 'thỏ' : 'rắn';
  ['tôm', 'rắn', 'vịt', 'thỏ'].forEach((a) => assert.equal(go(a), a)); assert.equal(go('ếch'), 'rắn');
  assert.match(byId('tl1').solution.vi, /Cần 3 câu hỏi/); assert.match(byId('tl1').solution.vi, /tới ô của rắn/);
});

test('tl2: nhãn 8 × 5, có 3 trong 5 mục; góc B nhiều loài hơn', () => {
  const c = els('tl2', 'rect', 'card')[0]; near(c.width / c.height, 8 / 5);
  assert.match(svg('tl2'), /Tên: .*Nơi lấy: .*Ngày lấy: /); assert.doesNotMatch(svg('tl2') + alt('tl2'), /môi trường|người lấy|habitat|collector/i);
  const [a, sa, b, sb] = /(\d+) cây thuộc (\d+) loài.*?(\d+) cây thuộc (\d+) loài/.exec(byId('tl2').prompt.vi).slice(1).map(Number);
  assert.ok(sb > sa && a > b); assert.match(byId('tl2').solution.vi, new RegExp(`Góc B, vì có ${sb} loài, nhiều hơn ${sa} loài`));
});

test('tl3: độ dãn, chiều dài, trọng lượng và mũi tên tính lại từ bảng', () => {
  const t = cells('tl3'), m = t[0].slice(1).map(Number), l = t[1].slice(1).map((s) => nums(s)[0]), k = (l[1] - l[0]) / m[1];
  m.forEach((v, i) => near(l[i], l[0] + k * v));
  near(l[2] - l[0], 3); near(l[0] + k * 500, 19.5); near(0.3 * 10 / 2, 1.5);
  ['15 − 12 = 3 cm', '12 + 7,5 = 19,5 cm', '10 × 0,3 = 3 N', '3 : 2 = 1,5 cm'].forEach((s) => assert.ok(byId('tl3').solution.vi.includes(s), s));
});

test('hình và alt không lộ đáp án', () => {
  assert.doesNotMatch(svg('q03') + alt('q03'), /vùng nhân|nucleoid/i);
  assert.doesNotMatch(svg('q07') + alt('q07'), /muỗi|thức ăn|mosquito/i);
  assert.doesNotMatch(svg('q11') + alt('q11'), /rêu|dương xỉ|hạt trần|moss|fern|gymno/i);
  assert.doesNotMatch(alt('q19'), /45/); assert.doesNotMatch(alt('q20'), /350/); assert.doesNotMatch(alt('q21') + alt('q21', 'en'), /thẳng đứng|vertical/);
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
