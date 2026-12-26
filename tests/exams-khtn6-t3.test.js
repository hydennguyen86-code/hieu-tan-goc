'use strict';
/* Đề thi thử tháng 3 Khoa học tự nhiên 6 (exams/khtn6-t3.js): khung đề, phủ kĩ năng, đáp số tính lại, phương án sai dạng số, hình đo từ SVG. */
const ID = 'khtn6-t3', MONTH = 3, SPREAD = 1;
/* Kĩ năng của từng câu (điều phối chép bảng này vào tags 'exam:khtn6-t3' của js/skill-map.js). */
const TAGS = { 'b6-an-groups': 'q01 q02 q03', 'b6-an-roles': 'q04 q05 q06', 'b6-bd-what': 'q07 q08', 'b6-bd-protect': 'q09 q10', 'b6-lf-groups': 'q11 q12', 'b6-lf-fieldwork': 'q13 q14', 'p6-sp-force': 'q15 q16 q17', 'p6-sp-scale': 'q18 q19 q20', 'p6-sp-apply': 'q21 q22' };
const FIGS = ['q01', 'q03', 'q04', 'q07', 'q08', 'q11', 'q18', 'q19', 'q20', 'q21', 'tl1', 'tl2'];
/* Chữ không được có trong hình và mô tả hình của từng câu. */
const HIDDEN = { q01: /phổi|sữa|Thú/, q03: /giun|cuốn chiếu|chân khớp|chia đốt/i, q04: /bọ rùa|giúp/i, q07: /loài|7/, q08: /lạnh|khắc nghiệt/, q11: /chim|rắn|ốc|bò sát|thân mềm/i, q18: /75/, q19: /thừa|3 ô|ngắn/, q20: /dãn|5 cm/, q21: /nên|chọn/, tl1: /xương sống|loài|chân khớp/, tl2: /giới hạn|dãn/ };
const ANSWERS = { q03: 'Có chân chia đốt', q05: 'Đổ nước đọng trong chậu, lốp xe cũ', q06: 'Ăn bớt ốc và sâu hại lúa', q08: 'Trên đỉnh khắc nghiệt nên ít loài sống được', q09: 'Nhờ người lớn tìm nơi nhận nuôi nó', q11: 'Chim, bò sát, thân mềm', q12: '“Thân có vảy, chưa chắc nhóm nào”',
  q13: 'Hai vườn được đếm vào hai buổi khác nhau', q14: 'Lùi ra xa, xem bằng ống nhòm một lúc rồi đi', q15: 'Lưới bị biến dạng, quả cầu đổi hướng', q16: 'Trái Đất kéo giọt mưa rơi xuống', q17: 'Lực còn có thể làm vật đổi hình dạng' };
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

// Tự nạp tệp đề, không dựa vào danh sách FILES trong js/mock-exams.js.
const { KL, run } = load({ lessons: true, exams: [], now: '2027-01-15T20:00:00' });
if (!KL.mockExams.isLoaded(ID)) run(`exams/${ID}.js`);
if (!KL.today) ['js/skill-map.js', 'js/today.js'].forEach(run);
// Bản sao thường, vì đề được nạp trong một ngữ cảnh vm khác.
const M = KL.mockExams, E = JSON.parse(JSON.stringify(M.get(ID)));
const items = E.groups.flatMap((g) => g.items), byId = (id) => items.find((x) => x.id === id) || E.written.find((x) => x.id === id);
const right = (id, l) => byId(id).options.find((a) => a.correct).text[l || 'vi'], opts = (id) => byId(id).options.map((a) => a.text.vi), svg = (id) => byId(id).figure.svg;
/** Số đầu tiên của một chữ tiếng Việt: "1 200 J" → 1200, "2,5 N" → 2.5. */
const num = (s) => Number((/[-−]?\d+(?:,\d+)?/.exec(String(s).replace(/(\d) (?=\d{3}(?!\d))/g, '$1')) || ['NaN'])[0].replace(',', '.').replace('−', '-'));
const near = (a, b, msg) => assert.ok(Math.abs(a - b) < 1e-6, `${msg || ''} ${a} khác ${b}`);
const sorted = (list) => [...list].sort((a, b) => a - b);
/** Bốn phương án đúng bằng danh sách số (không kể thứ tự), đáp án là ans. */
const numbers = (id, list, ans) => { const a = sorted(opts(id).map(num)), b = sorted(list); a.forEach((v, i) => near(v, b[i], id)); assert.equal(a.length, b.length, id); near(num(right(id)), ans, id); };
const attrs = (s) => Object.fromEntries([...s.matchAll(/([\w:-]+)="([^"]*)"/g)].map((m) => [m[1], /^-?[\d.]+$/.test(m[2]) ? Number(m[2]) : m[2]]));
const els = (id, tag, cls) => [...svg(id).matchAll(new RegExp(`<${tag}\\b([^>]*)>`, 'g'))].map((m) => attrs(m[1])).filter((a) => !cls || a.class === cls);
/** Chữ tiếng Việt trong hình: { t, x, y } với y là tâm chữ. */
const texts = (id) => [...svg(id).matchAll(/<text\b([^>]*)>([^<]+)</g)].map((m) => ({ ...attrs(m[1]), t: m[2] })).filter((a) => !/\ben\b/.test(a.class || '')).map((a) => ({ t: a.t, x: a.x, y: a.y - 7 }));
/** Bảng trong hình: rows[hàng][cột] là chữ tiếng Việt của ô (hai dòng thì nối bằng dấu cách). */
const cells = (id) => {
  const rows = [];
  [...svg(id).matchAll(/<g class="cell" data-row="(\d)" data-col="(\d)">(.*?)(?=<rect|<\/svg>|$)/g)].forEach((m) => { (rows[m[1]] = rows[m[1]] || [])[m[2]] = [...m[3].matchAll(/<text( class="([^"]+)")?[^>]*>([^<]+)</g)].filter((t) => !t[2] || t[2] === 'vi').map((t) => t[3]).join(' '); });
  return rows;
};
const figures = items.concat(E.written).filter((x) => x.figure);

test('khung đề: 22 câu + 2 tự luận, 7 + 3 điểm, 45 phút', () => {
  assert.deepEqual([E.id, E.course, E.grade, E.month, E.minutes, E.final], [ID, 'khtn6', 6, MONTH, 45, undefined]);
  assert.deepEqual([...M.validate(M.get(ID))], []);
  const p = M.points(E);
  assert.equal(p.written, 3); assert.equal(p.mcq, 7);
  assert.deepEqual(items.map((x) => x.id), Array.from({ length: 22 }, (_, i) => 'q' + String(i + 1).padStart(2, '0')));
  assert.deepEqual(E.written.map((w) => [w.id, w.points]), [['tl1', 1.5], ['tl2', 1.5]]);
  assert.match(E.title.vi, new RegExp(`tháng ${MONTH} · Khoa học tự nhiên 6`));
});

test('bảng kĩ năng phủ đủ mọi câu, đều tay, mã có thật và cùng bài', () => {
  assert.deepEqual(Object.values(TAGS).join(' ').split(' ').sort(), items.map((x) => x.id).sort());
  const count = Object.values(TAGS).map((v) => v.split(' ').length);
  assert.ok(Math.max(...count) - Math.min(...count) <= SPREAD, count.join());
  Object.keys(TAGS).forEach((k) => { const s = KL.today.skill(k); assert.ok(s, k); TAGS[k].split(' ').forEach((id) => assert.equal(s.lesson, byId(id).review, `${k} ${id}`)); });
  const linked = KL.skillMap.tags['exam:' + ID];   // kiểm khi điều phối đã nối tags
  if (linked) Object.keys(TAGS).forEach((k) => TAGS[k].split(' ').forEach((id) => assert.equal(linked[id], k, id)));
  E.written.forEach((w) => assert.ok(KL.nodes[w.review] && KL.nodes[w.review].grade === 6, w.id));
  const kinds = new Set(items.map((x) => x.kind));
  ['compute', 'explain', 'find-error', 'what-if', 'real-world', 'connect'].forEach((k) => assert.ok(kinds.has(k), k));
});

test('bốn phương án, đáp án đúng rải đều bốn vị trí, độ dài không mách nước', () => {
  const pos = [0, 0, 0, 0];
  items.forEach((x) => { assert.equal(x.options.length, 4, x.id); assert.equal(x.options.filter((a) => a.correct).length, 1, x.id); pos[x.options.findIndex((a) => a.correct)]++; });
  assert.deepEqual(sorted(pos), [5, 5, 6, 6], pos.join('/'));
  ['vi', 'en'].forEach((l) => {
    const long = [], short = [];
    items.forEach((x) => {
      const n = right(x.id, l).length, rest = x.options.filter((a) => !a.correct).map((a) => a.text[l].length);
      if (n > Math.max(...rest)) long.push(x.id);
      if (n < Math.min(...rest)) short.push(x.id);
      assert.equal(new Set(x.options.map((a) => a.text[l])).size, 4, `${x.id} ${l} trùng phương án`);
      assert.equal(new Set(x.options.map((a) => a.feedback[l])).size, 4, `${x.id} ${l} trùng phản hồi`);
    });
    assert.ok(long.length <= 7 && short.length <= 7, `${l}: dài nhất ${long}; ngắn nhất ${short}`);
  });
});

test('phản hồi câu sai không đọc ra đáp án; giọng văn, thuật ngữ và dấu thập phân đúng', () => {
  items.forEach((x) => x.options.filter((a) => !a.correct).forEach((a) => ['vi', 'en'].forEach((l) => {
    assert.ok(!a.feedback[l].toLowerCase().includes(right(x.id, l).toLowerCase()), `${x.id} ${l}: phản hồi lộ đáp án "${right(x.id, l)}"`);
  })));
  const walk = (v, path) => {
    if (v && typeof v.vi === 'string') {
      assert.doesNotMatch(v.vi, /\d\.\d/, `${path} vi`); assert.doesNotMatch(v.en, /\d,\d/, `${path} en`);
      assert.doesNotMatch(v.vi, /con đã|câu trên|như trên|lũy|ôxi|oxi\b|thủy|hóa |khóa |tỏa |axit|học kì/i, path);
      assert.doesNotMatch(v.en, /question above|as above/i, path);
    } else if (v && typeof v === 'object') Object.keys(v).forEach((k) => walk(v[k], `${path}.${k}`));
  };
  walk({ t: E.title, s: E.scope, i: E.intro, g: E.groups, w: E.written }, 'đề');
});

test('tự luận: điểm từng ý cộng đủ, vi và en khớp nhau, có phần tự chấm', () => {
  E.written.forEach((w) => {
    const vi = [...w.solution.vi.matchAll(/\((\d,\d+) điểm\)/g)].map((m) => num(m[1])), en = [...w.solution.en.matchAll(/\((\d\.\d+) pts\)/g)].map((m) => Number(m[1]));
    near(vi.reduce((a, b) => a + b), w.points, w.id); assert.deepEqual(vi, en, w.id);
    ['Đúng hết', 'Đúng một phần', 'Chưa đúng'].forEach((s) => assert.ok(w.solution.vi.includes(`**${s}**`), w.id));
    ['All right', 'Partly right', 'Not yet right'].forEach((s) => assert.ok(w.solution.en.includes(`**${s}**`), w.id));
  });
});

test('hình: đủ số lượng, khung 400, có alt, chữ cỡ 20 trở lên, không tràn, không đè chữ', () => {
  assert.deepEqual(figures.map((x) => x.id), FIGS); assert.ok(figures.length >= 8);
  const width = (t, size) => [...t].reduce((a, ch) => a + (/[iIl.,:;'|!tjfr ]/.test(ch) ? 0.34 : /[mwMW%]/.test(ch) ? 0.9 : 0.6), 0) * size;
  figures.forEach((x) => {
    const s = x.figure.svg, H = +/viewBox="0 0 400 ([\d.]+)"/.exec(s)[1];
    assert.ok(x.figure.alt.vi && x.figure.alt.en, x.id); assert.doesNotMatch(s, /NaN|undefined/, x.id);
    els(x.id, 'line').forEach((l) => assert.ok([l.x1, l.x2].every((v) => v >= 4 && v <= 396) && [l.y1, l.y2].every((v) => v >= 2 && v <= H - 2), x.id + ' đường ra ngoài khung'));
    [...s.matchAll(/<text( class="([^"]+)")?[^>]*>([^<]+)</g)].filter((m) => !m[2]).forEach((m) => assert.doesNotMatch(m[3], /[à-ỹđÀ-ỸĐ]|\d,\d/, `${x.id} chữ thiếu tiếng Anh: ${m[3]}`));
    ['vi', 'en en-swap'].forEach((lang) => {
      const box = [...s.matchAll(/<text( class="([^"]+)")? x="([-\d.]+)" y="([-\d.]+)" text-anchor="(\w+)" font-size="(\d+)"[^>]*>([^<]+)</g)].filter((m) => !m[2] || m[2] === lang).map((m) => {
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

test('hình và mô tả hình không lộ đáp án', () => {
  Object.entries(HIDDEN).forEach(([id, re]) => assert.doesNotMatch(texts(id).map((t) => t.t).concat(byId(id).figure.alt.vi).join(' | '), re, id));
  assert.deepEqual(Object.keys(HIDDEN).sort(), [...FIGS].sort());
});

test('câu kiến thức: đáp án đúng khớp bài gốc', () => Object.keys(ANSWERS).forEach((id) => assert.equal(right(id), ANSWERS[id], id)));

/* ---------- tính lại từ đề và từ hình ---------- */
test('q01: đúng một dòng xếp sai nhóm', () => {
  const ok = { 'Cá ngựa': 'Cá', 'Cá sấu': 'Bò sát', 'Cá heo': 'Thú', Mực: 'Thân mềm' };
  assert.deepEqual(cells('q01').slice(1).filter((r) => ok[r[1]] !== r[2]).map((r) => 'Dòng ' + r[0]), [right('q01')]);
});

test('q02: 3 cá, 5 tôm, 4 ghẹ, 6 sò, 2 mực', () => {
  const [ca, tom, ghe, so, muc] = [...byId('q02').prompt.vi.matchAll(/(\d) con/g)].map((m) => +m[1]); assert.deepEqual([ca, tom, ghe, so, muc], [3, 5, 4, 6, 2]);
  numbers('q02', [tom + ghe, tom + ghe + so + muc, so + muc, tom], 9);
});

test('q03: cả hai con có vòng, chỉ con 2 có chân', () => { assert.equal(els('q03', 'line', 'ring1').length, els('q03', 'line', 'ring2').length); els('q03', 'path', 'leg').forEach((p) => assert.match(p.d, /,172 /)); assert.equal(els('q03', 'path', 'leg').length, 12); });

test('q04: hai đường đúng số đo, chỉ luống có bọ rùa giảm', () => {
  const v = (c) => els('q04', 'circle', c).map((p) => Math.round((196 - p.cy) / 0.4)); assert.deepEqual([v('dotA'), v('dotB')], [[80, 45, 10], [80, 160, 320]]);
  assert.equal(right('q04'), 'Bọ rùa giúp bớt rệp hại cây');
  const t = texts('q04'), zero = t.find((a) => a.t === '0').y, top = t.find((a) => a.t === '300').y; near((zero - top) / 300, 0.4);
});

test('q07: số loài khác nhau ở hai ao', () => {
  const t = texts('q07').filter((a) => !/^Ao/.test(a.t)), a = t.filter((x) => x.x === 104).map((x) => x.t), b = t.filter((x) => x.x === 296).map((x) => x.t), chung = a.filter((x) => b.includes(x)).length;
  numbers('q07', [new Set([...a, ...b]).size, a.length + b.length, b.length, chung], 7);
});

test('q08: cột đúng tỉ lệ, càng cao càng ít loài', () => assert.deepEqual(els('q08', 'rect', 'bar').map((r) => Math.round(r.width / 1.8 * 10) / 10), [15, 70, 120]));

test('q10: 60 ha, trồng 5, chặt 5, cháy 3, 4 năm', () => numbers('q10', [60 + (5 - 3) * 4, 60 + (5 - 5 - 3) * 4, 60 + 5 * 4, 60 + 2], 68));

test('q18, q19: độ dài mũi tên đo từ hình theo tỉ xích', () => {
  const unit = (id) => { const u = els(id, 'line', 'unit')[0]; return u.x2 - u.x1; };
  const len = (id, cls) => { const p = new RegExp(`<line class="${cls}" x1="([\\d.]+)"[^>]*/><polygon points="([\\d.]+),`).exec(svg(id)); return (p[2] - p[1]) / unit(id); };
  const n = Math.round(len('q18', 'force') * 10) / 10; assert.equal(n, -3); near(els('q18', 'circle', 'origin')[0].cx, els('q18', 'rect', 'box')[0].x);
  numbers('q18', [3 * 25, 3, 25 + 3, 4 * 25], 75);
  near(len('q19', 'f40'), -40 / 20); near(len('q19', 'f60') - 60 / 20, 1); assert.equal(right('q19'), 'Vẽ mũi tên 60 N ngắn đi 1 ô');
});

test('q20: hai lò xo vẽ đúng chiều dài; độ dãn 4 và 5 cm', () => {
  const L = texts('q20').map((t) => /^(\d+) cm$/.exec(t.t)).filter(Boolean).map((m) => +m[1]); assert.deepEqual(L, [10, 14, 6, 11]);
  const m = els('q20', 'rect', 'mass'); assert.deepEqual(m.map((r) => (r.y - 50) / 10), [14, 11]);
  const [d1, d2] = [L[1] - L[0], L[3] - L[2]]; assert.ok(d2 > d1); assert.equal(right('q20'), `Lò xo II, dãn ${d2} cm`); assert.ok(opts('q20').includes(`Lò xo I, dãn ${d1} cm`));
});

test('q21: trong các lực kế đo được 8 N, chọn ĐCNN nhỏ nhất', () => {
  const ok = cells('q21').slice(1).map((r) => [r[0], num(r[1]), num(r[2])]).filter((r) => r[1] > 8).sort((a, b) => a[2] - b[2]); assert.equal(right('q21'), 'Lực kế ' + ok[0][0]);
});

test('q22: 5 viên bi 20 g dãn 10 cm', () => numbers('q22', [5 * 20 / 10 * 6, 6 * 20, 6, 5 * 20 - (10 - 6)], 60));

test('tl1: sáu loài, cào cào nhiều nhất', () => {
  const t = texts('tl1').map((a) => a.t), n = t.filter((a) => /^\d+$/.test(a)).map(Number); assert.deepEqual(n, [12, 8, 3, 6, 1, 2]);
  assert.ok(byId('tl1').solution.vi.includes(`**${n.length} loài**`) && byId('tl1').solution.vi.includes(`${Math.max(...n)} con`));
});

test('tl2: điểm trên đồ thị đúng số đo; tính lại từng ý', () => {
  const p = els('tl2', 'circle', 'dot').map((c) => [Math.round((c.cx - 62) / 0.6), 9 + (246 - c.cy) / 12]); assert.deepEqual(p, [[0, 11], [100, 13], [200, 15], [300, 17], [400, 19], [500, 25]]);
  const t = texts('tl2'); near(t.find((a) => a.t === '9').y, 246); near(t.find((a) => a.t === '25').y, 246 - 16 * 12);
  const s = byId('tl2').solution.vi, k = (p[1][1] - p[0][1]) / 100; [`**${p[0][1]} cm**`, `**${p[3][1] - p[0][1]} cm**`, `**${(16 - p[0][1]) / k} g**`, `**${p[0][1] + 500 * k} cm**`, `**${6 / 2} cm**`].forEach((x) => assert.ok(s.includes(x), x));
});
