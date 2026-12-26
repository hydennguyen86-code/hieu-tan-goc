'use strict';
/* Đề thi thử tháng 1 Khoa học tự nhiên 6 (exams/khtn6-t1.js): khung đề, phủ kĩ năng, đáp số tính lại, phương án sai dạng số, hình đo từ SVG. */
const ID = 'khtn6-t1', MONTH = 1, SPREAD = 1;
/* Kĩ năng của từng câu (điều phối chép bảng này vào tags 'exam:khtn6-t1' của js/skill-map.js). */
const TAGS = { 'b6-cf-ranks': 'q01 q02 q03', 'b6-cf-kingdoms': 'q04 q05 q06', 'b6-cf-key': 'q07 q08 q09', 'b6-ba-structure': 'q10 q11 q12', 'b6-ba-roles': 'q13 q14 q15',
  'b6-lm-yoghurt': 'q16 q17 q18', 'b6-vi-structure': 'q19 q20', 'b6-vi-roles': 'q21 q22' };
const FIGS = ['q01', 'q03', 'q04', 'q06', 'q07', 'q10', 'q12', 'q15', 'q19', 'tl1', 'tl2'];
/* Chữ không được có trong hình và mô tả hình của từng câu. */
const HIDDEN = { q01: /ngành|họ/i, q03: /gần/i, q04: /Khởi sinh/, q06: /74|nhân thực/, q07: /trả lời|gấp/, q10: /cầu|xoắn|que/, q12: /4 µm|dài/, q15: /nhiều nhất|chưa hết/, q19: /khối|xoắn|hỗn hợp/, tl1: /ốc sên|cá vàng|mèo|lông vũ/, tl2: /vùng nhân|chưa có/ };
const ANSWERS = { q02: 'Bubalus bubalis', q05: 'Ảnh phóng to trùng giày', q09: 'Cả sáu loài cùng rẽ về một nhánh', q11: 'Màng tế bào và tế bào chất', q13: 'Đem thêm vi khuẩn phân huỷ vào thùng', q14: 'Thịt đã ướp muối và phơi khô',
  q15: 'Xà phòng bớt nhiều nhất, nhưng chưa hết hẳn', q17: 'Được, vì trong đó vẫn có vi khuẩn lactic sống', q18: 'Khuấy ít sữa chua vào nước cất rồi nhỏ một giọt', q20: 'Vì không có màng tế bào và tế bào chất', q21: 'Virus nhân lên trong cây bệnh, cây khác dễ bị lây', q22: 'Hắt hơi vào khuỷu tay áo' };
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
test('q01: hai ô trống trong dãy bảy đơn vị', () => {
  const RANKS = ['Giới', 'Ngành', 'Lớp', 'Bộ', 'Họ', 'Chi', 'Loài'], shown = texts('q01').map((t) => t.t).filter((t) => RANKS.includes(t) || /^\(\d\)$/.test(t));
  assert.equal(shown.length, 7); const gap = shown.map((t, i) => (/^\(/.test(t) ? RANKS[i] : null)).filter(Boolean);
  shown.forEach((t, i) => assert.ok(/^\(/.test(t) || t === RANKS[i]));
  assert.equal(right('q01').toLowerCase(), gap.join(' và ').toLowerCase());
});

test('q02: chỉ một cách viết hoa đúng tên giống, viết thường tên loài', () => {
  assert.deepEqual(opts('q02').filter((s) => /^[A-Z][a-z]+ [a-z]+$/.test(s) && s.startsWith('Bubalus')), [right('q02')]);
});

test('q03: loài chung vòng tròn với M; các khung lồng nhau đúng', () => {
  const at = Object.fromEntries(texts('q03').map((t) => [t.t, t])), g = els('q03', 'circle', 'genus'), fam = els('q03', 'rect', 'family'), ord = els('q03', 'rect', 'order')[0];
  const genus = (n) => g.findIndex((c) => Math.hypot(at[n].x - c.cx, at[n].y - c.cy) < c.r - 8), family = (n) => fam.findIndex((r) => at[n].x > r.x && at[n].x < r.x + r.width);
  const share = (n) => (genus(n) === genus('M') ? 3 : family(n) === family('M') ? 2 : 1);
  assert.deepEqual(['K', 'N', 'P'].map(share), [3, 2, 1]); assert.equal(right('q03'), 'Loài K');
  g.forEach((c) => assert.ok(fam.some((r) => c.cx - c.r > r.x && c.cx + c.r < r.x + r.width && c.cy + c.r < r.y + r.height)));
  fam.forEach((r) => assert.ok(r.x > ord.x && r.x + r.width < ord.x + ord.width));
});

test('q04, q06: giới Khởi sinh là đơn bào, chưa có màng nhân; đếm ảnh nhân thực', () => {
  assert.deepEqual(cells('q04').slice(1).filter((r) => r[1] === 'không' && r[2] === 'một').map((r) => 'Sinh vật ' + r[0]), [right('q04')]);
  const w = els('q06', 'rect', 'bar').map((r) => r.width / 6), shown = texts('q06').map((t) => t.t).filter((t) => /^\d+$/.test(t)).map(Number);
  assert.deepEqual(w, shown); const all = w.reduce((a, b) => a + b, 0);
  numbers('q06', [all - w[0], all - w[0] - w[1], all, w[3] + w[4]], 74);
});

test('q07: lá vẽ đúng tỉ lệ 9 cm × 3 cm (1 cm = 20), mép trơn, đi theo khoá', () => {
  const l = els('q07', 'line', 'long')[0], w = els('q07', 'line', 'wide')[0], len = (l.x2 - l.x1) / 20, wid = (w.y2 - w.y1) / 20;
  const d = els('q07', 'path', 'leaf')[0].d.match(/[\d.]+/g).map(Number);   // M x0,y0 Q cx,cy x1,y1 Q …
  near(d[4] - d[0], l.x2 - l.x1); near(Math.abs(d[1] - d[3]) / 2 * 2, w.y2 - w.y1);   // đỉnh cung bậc hai cao bằng nửa độ lệch của điểm điều khiển
  assert.deepEqual([len, wid], [9, 3]); const jagged = false, longer = len > 2 * wid;
  assert.equal(right('q07'), 'Ô ' + ((jagged ? 1 : 3) + (longer ? 0 : 1)));
});

test('q08: 6 câu hỏi tách được 7 nhóm', () => { let g = 1; for (let i = 0; i < 6; i++) g += 1; numbers('q08', [g, 6, 12, 5], 7); });

test('q10, q19: hình vẽ đúng loại hình dạng', () => {
  const view = els('q10', 'circle', 'view'), name = (x) => view.findIndex((v) => Math.abs(x - v.cx) < v.r);
  assert.ok(els('q10', 'circle', 'ball').every((b) => name(b.cx) === 0)); assert.ok(els('q10', 'rect', 'rod').every((b) => name(b.x + b.width / 2) === 2));
  assert.ok(els('q10', 'path', 'spiral').every((p) => name(+/^M([\d.]+)/.exec(p.d)[1]) === 1));
  view.forEach((v, i) => { els('q10', 'circle', 'ball').concat(els('q10', 'rect', 'rod').flatMap((r) => [[r.x, r.y], [r.x + r.width, r.y], [r.x, r.y + r.height], [r.x + r.width, r.y + r.height]].map(([cx, cy]) => ({ cx, cy, r: 0 })))).filter((b) => name(b.cx) === i).forEach((b) => assert.ok(Math.hypot(b.cx - v.cx, b.cy - v.cy) + b.r <= v.r, 'nằm trong vùng nhìn')); });
  assert.equal(right('q10'), 'Cầu, xoắn, que');
  assert.equal(els('q19', 'path', 'block').length, 1); assert.equal(els('q19', 'rect', 'tail').length, 1); assert.equal(els('q19', 'line', 'turn').length, 8); assert.equal(right('q19'), 'Virus 2');
});

test('q12: vi khuẩn nằm từ vạch 2 tới vạch 6', () => {
  const t = els('q12', 'line', 'tick').map((l) => l.x1), g = els('q12', 'rect', 'germ')[0], u = t[1] - t[0]; t.slice(1).forEach((x, i) => near(x - t[i], u));
  const a = (g.x - t[0]) / u, b = (g.x + g.width - t[0]) / u; assert.deepEqual([a, b], [2, 6]);
  numbers('q12', [b - a, b, b - a + 1, a + b], 4);
});

test('q15: cột đúng tỉ lệ, xà phòng thấp nhất mà khác 0', () => assert.deepEqual(els('q15', 'rect', 'bar').map((r) => r.height / 1.5), [100, 60, 8]));

test('q16: thứ tự làm sữa chua', () => {
  const step = Object.fromEntries([...byId('q16').prompt.vi.matchAll(/\((\w)\) ([^;.]+)/g)].map((m) => [m[1], m[2]])), order = right('q16').split(', ').map((k) => step[k]);
  [/pha sữa/, /trộn sữa chua giống/, /ủ ấm/, /tủ lạnh/].forEach((re, i) => assert.match(order[i], re));
});

test('tl1, tl2: khoá của Hoà và bảng còn ba ô trống', () => {
  const box = (wings, shell) => (wings ? null : shell ? 3 : 4), s = byId('tl1').solution.vi;
  assert.ok(s.includes(`tới **ô ${box(false, true)}**`) && s.includes(`tới **ô ${box(false, false)}**`)); assert.ok(s.includes(`3 + 1 = **${5 - 1} câu** cho 5 con vật`)); assert.match(s, /\*\*Columba livia\*\*/);
  assert.deepEqual(cells('tl2').flat().filter((t) => /^\(\d\)$/.test(t)), ['(1)', '(2)', '(3)']);
  assert.match(byId('tl2').solution.vi, /chỉ nhân lên được bên trong tế bào sống/);
});
