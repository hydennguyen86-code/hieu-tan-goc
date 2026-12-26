'use strict';
/* Đề thi thử tháng 2 Khoa học tự nhiên 6 (exams/khtn6-t2.js): khung đề, phủ kĩ năng, đáp số tính lại, phương án sai dạng số, hình đo từ SVG. */
const ID = 'khtn6-t2', MONTH = 2, SPREAD = 1;
/* Kĩ năng của từng câu (điều phối chép bảng này vào tags 'exam:khtn6-t2' của js/skill-map.js). */
const TAGS = { 'b6-pf-protists': 'q01 q02 q03 q04', 'b6-lm-observe': 'q05 q06 q11 q12', 'b6-pf-fungi': 'q07 q08 q09 q10', 'b6-pl-groups': 'q13 q14 q15 q16', 'b6-pl-roles': 'q17 q18 q19', 'b6-lf-groups': 'q20 q21 q22' };
const FIGS = ['q01', 'q03', 'q07', 'q10', 'q11', 'q13', 'q16', 'q18', 'q20', 'tl1', 'tl2'];
/* Chữ không được có trong hình và mô tả hình của từng câu. */
const HIDDEN = { q01: /trùng|roi|biến hình/i, q03: /sai|muỗi/, q07: /phồng|khí/, q10: /sai|lục lạp/, q11: /mũ nấm|phiến|cuống|sợi nấm|thức ăn/, q13: /mạch dẫn|có hạt/, q16: /thông|bưởi/, q18: /quang hợp|hô hấp|giảm|tăng/, q20: /chưa chắc|thiếu/, tl1: /tăng|giảm|quang hợp/, tl2: /16|lần/ };
const ANSWERS = { q01: 'Trùng giày, trùng biến hình, trùng roi', q02: 'Không tắm, không ăn ốc, cá bắt ở đó', q05: 'Lọ nước ao thầy cô vừa lấy về', q06: 'Đó là nguyên sinh vật chứ không phải vi khuẩn', q08: 'Tảo làm ra thức ăn, nấm giữ nước',
  q09: 'Bỏ đi, vì không mẹo nào biết chắc nấm lành', q11: 'Số 4', q12: 'Giữ nguyên nắp, đưa cô bỏ đi, rồi rửa tay', q14: 'Đó là chỗ chứa bào tử, đừng cắt', q15: 'Cả bốn cây đều là hạt kín', q17: 'Chiếc thước bằng thép', q19: 'Cây trúc đào', q20: 'Mẫu 3', q21: 'Hạt trần, vì có nón', q22: 'Hoa, quả hoặc nón' };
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
test('q01: X có lông quanh thân, Y không có hình cố định, Z có một roi; con nào cũng có một nhân', () => {
  const X = els('q01', 'ellipse', 'slipper')[0], Z = els('q01', 'ellipse', 'spindle')[0], at = Object.fromEntries(texts('q01').map((t) => [t.t, t.x]));
  assert.equal(at.X, X.cx); assert.equal(at.Z, Z.cx); assert.equal(els('q01', 'line', 'cilia').length, 24); assert.equal(els('q01', 'path', 'tail').length, 1); assert.equal(els('q01', 'path', 'blob').length, 1); assert.equal(els('q01', 'circle', 'nucleus').length, 3);
  els('q01', 'line', 'cilia').forEach((l) => assert.ok(Math.abs(l.x1 - X.cx) <= 30));
});

test('q03, q10: đúng một dòng sai trong bảng', () => {
  const ok = { 'Kiết lị': ['Rửa tay sạch', 'Uống nước chín'], 'Sốt rét': ['Ngủ trong màn'] };
  assert.deepEqual(cells('q03').slice(1).filter((r) => !ok[r[1]].includes(r[2])).map((r) => 'Dòng ' + r[0]), [right('q03')]);
  assert.deepEqual(cells('q10').slice(1).filter((r) => r[2] === 'Quang hợp').map((r) => 'Dòng ' + r[0]), [right('q10')]);
});

test('q04: 40 con trong 20 giọt', () => numbers('q04', [40 / 20 * 5, 40 * 5, 40 / 20, 40 / 5], 10));

test('q07: bong bóng đúng tỉ lệ; chai 1 và 3 chỉ khác nhau ở men', () => {
  assert.deepEqual(els('q07', 'circle', 'balloon').map((c) => c.r / 4.5), [10, 3]); assert.equal(els('q07', 'path', 'flat').length, 1); assert.equal(els('q07', 'path', 'bottle').length, 3);
  ['10 cm', '3 cm', '0 cm'].forEach((x) => assert.ok(texts('q07').some((t) => t.t === x), x));
  assert.match(byId('q07').figure.alt.vi, /Chai 1 có men, để ấm.*Chai 3 không men, để ấm/); assert.equal(right('q07'), 'Cần có men thì mới có khí');
});

test('q11: số 4 chỉ vào sợi nằm trong rơm, ba số kia ở phía trên rơm', () => {
  const st = els('q11', 'rect', 'straw')[0], lead = els('q11', 'line', 'lead'); assert.deepEqual(lead.map((l) => l.y1 > st.y), [false, false, false, true]);
  lead.forEach((l, i) => assert.ok(texts('q11').some((t) => t.t === String(i + 1) && t.y === l.y2)));
});

test('q13: cột đúng tỉ lệ; có mạch dẫn mà không có hạt chỉ là dương xỉ', () => {
  const w = els('q13', 'rect', 'bar').map((r) => r.width / 3); assert.deepEqual(w, texts('q13').map((t) => t.t).filter((t) => /^\d+$/.test(t)).map(Number));
  const [reu, dx, tran] = w; numbers('q13', [dx, reu + dx, reu, dx + tran], 18);
});

test('q16: hàng của cây thông có nón, hàng của cây bưởi có hoa', () => {
  const t = texts('q16'), row = (word) => t.filter((a) => /^[PQR]$/.test(a.t)).find((a) => a.y === t.find((b) => b.t === word).y).t;
  assert.equal(right('q16'), `Thông: ${row('Nón')}; bưởi: ${row('Hoa')}`);
});

test('q18: các điểm nằm đúng toạ độ; khí giảm từ 6 giờ tới 14 giờ, sau đó tăng', () => {
  const tx = texts('q18'), y = (v) => tx.find((t) => t.t === String(v) && t.x === 66).y, x = (h) => tx.find((t) => t.t === String(h) && t.y === 236).x;
  const pts = els('q18', 'circle', 'dot').map((c) => [6 + (c.cx - x(6)) / (x(22) - x(6)) * 16, 200 + (y(200) - c.cy) / (y(200) - y(600)) * 400].map((v) => Math.round(v * 10) / 10));
  assert.deepEqual(pts, [[6, 600], [10, 400], [14, 300], [18, 350], [22, 500]]);
  pts.forEach(([h, v]) => assert.match(byId('q18').figure.alt.vi, new RegExp(`${h} giờ: ${v}`)));
  const falls = pts.slice(1).filter((p, i) => p[1] < pts[i][1]).map((p) => p[0]); assert.deepEqual(falls, [10, 14]); assert.equal(right('q18'), 'Từ 6 giờ đến 14 giờ');
});

test('tl1, tl2: số liệu trong hình khớp lời giải', () => {
  const [a, b, c] = els('tl1', 'rect', 'bar').map((r) => r.height / 1.5); assert.deepEqual([a, b, c], [30, 96, 12]);
  assert.ok(byId('tl1').solution.vi.includes(`từ ${a} nghìn lên ${b} nghìn`) && byId('tl1').solution.vi.includes(`từ ${a} nghìn xuống ${c} nghìn`));
  const [co, trong] = els('tl2', 'rect', 'bar').map((r) => r.width / 6.5); assert.ok(byId('tl2').solution.vi.includes(`${trong} : ${co} = **${trong / co} lần**`)); assert.equal(trong / co, 16);
});
