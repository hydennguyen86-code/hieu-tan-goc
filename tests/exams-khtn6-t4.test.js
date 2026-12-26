'use strict';
/* Đề thi thử tháng 4 Khoa học tự nhiên 6 (exams/khtn6-t4.js): khung đề, phủ kĩ năng, đáp số tính lại, phương án sai dạng số, hình đo từ SVG. */
const ID = 'khtn6-t4', MONTH = 4, SPREAD = 1;
/* Kĩ năng của từng câu (điều phối chép bảng này vào tags 'exam:khtn6-t4' của js/skill-map.js). */
const TAGS = { 'p6-wg-concepts': 'q01 q02 q03 q04', 'p6-wg-compute': 'q05 q06 q07', 'p6-fd-friction': 'q08 q09 q10', 'p6-fd-drag': 'q11 q12 q13', 'p6-ef-transfer': 'q14 q15 q16', 'p6-ef-forms': 'q17 q18 q19', 'p6-es-convert': 'q20 q21 q22' };
const FIGS = ['q01', 'q03', 'q05', 'q08', 'q11', 'q17', 'q20', 'tl1', 'tl2'];
/* Chữ không được có trong hình và mô tả hình của từng câu. */
const HIDDEN = { q01: /sai|lực kế/, q03: /rơi|hút/, q05: /3,5|350/, q08: /ma sát|khó trượt/, q11: /càng|gấp/, q17: /đàn hồi|sai/, q20: /260/, tl1: /ma sát|120/, tl2: /75|hao phí/ };
const ANSWERS = { q02: 'Có, nhưng lực hút quá yếu nên không nhận ra', q03: 'Mũi tên 1', q04: 'Bằng nhau', q09: 'Ma sát nghỉ, vì thùng không trượt trên băng', q10: 'Tăng ma sát, tay bám xà chắc hơn', q12: 'Lực cản giảm, vì mặt cản gió nhỏ đi', q13: 'Để gió lướt qua dễ hơn, xe đỡ tốn dầu', q14: 'Từ A sang B, nhờ tác dụng lực',
  q16: 'Từ tay sang cung, rồi sang mũi tên', q18: 'Khi cháy, nó toả nhiệt và ánh sáng', q19: 'Động năng và thế năng hấp dẫn', q21: 'Bàn là đang là áo', q22: 'Động năng → điện năng → quang năng' };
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
test('q01: khối lượng đi với kg, trọng lượng đi với N; đúng một dòng sai', () => {
  const unit = { 'Khối lượng': 'kg', 'Trọng lượng': 'N' }; assert.deepEqual(cells('q01').slice(1).filter((r) => !r[3].endsWith(unit[r[1]])).map((r) => 'Dòng ' + r[0]), [right('q01')]);
  near(num(cells('q01')[1][3]) * 10, num(cells('q01')[2][3]));
});

test('q03: người đứng trên mặt đất phía dưới; mũi tên 1 hướng về tâm Trái Đất', () => {
  const e = els('q03', 'circle', 'earth')[0], a = els('q03', 'circle', 'apple')[0]; assert.ok(a.cy > e.cy + e.r); assert.equal(a.cx, e.cx);
  const d = (c) => { const l = els('q03', 'line', c)[0]; return [Math.sign(l.x2 - l.x1), Math.sign(l.y2 - l.y1)]; }; assert.deepEqual(['a1', 'a2', 'a3', 'a4'].map(d), [[0, -1], [0, 1], [-1, 0], [1, 0]]);
  const h = els('q03', 'circle', 'head')[0]; assert.ok(h.cy > e.cy && Math.hypot(h.cx - e.cx, h.cy - e.cy) > e.r + h.r);
});

test('q05: kim ở 3,5 N; đổi ra gam', () => {
  const t = texts('q05'), y = (n) => t.find((a) => a.t === String(n)).y, v = (els('q05', 'line', 'needle')[0].y1 - y(0)) / (y(5) - y(0)) * 5; near(v, 3.5); assert.equal(els('q05', 'line', 'tick').length, 11);
  const g = (s) => num(s) * (/kg/.test(s) ? 1000 : 1); assert.deepEqual(sorted(opts('q05').map(g)), sorted([v / 10 * 1000, v * 10 * 1000, v * 1000, v / 10 * 100])); near(g(right('q05')), 350);
});

test('q06, q07, q15: tính lại', () => {
  numbers('q06', [120 * 1.6, 120 * 10, 120, 120 / 1.6], 192);
  const P = 1.5 * 10; numbers('q07', [Math.floor(80 / P), Math.ceil(80 / P), 80 / 10, Math.floor(80 / 1.5)], 5);
  numbers('q15', [630 / 18, 630 - 18, 630 * 18, 630 / 18 / 10], 35);
});

test('q08: cột đúng tỉ lệ, đế khó trượt nhất', () => {
  const h = els('q08', 'rect', 'bar').map((r) => r.height / 14); assert.deepEqual(h, [4, 11, 7, 9]); assert.ok(right('q08').startsWith('Đế ' + 'ABCD'[h.indexOf(Math.max(...h))]));
});

test('q11: tăng dần, không gấp đôi, không thêm đều', () => {
  const h = els('q11', 'rect', 'bar').map((r) => r.height / 5); assert.deepEqual(h, [3, 12, 27]); assert.notEqual(h[1] / h[0], 2); near(h[1] - h[0], 9); near(h[2] - h[1], 15); assert.equal(right('q11'), 'Đi càng nhanh, không khí cản càng mạnh');
});

test('q17: đúng một dòng nối sai dạng năng lượng', () => {
  const ok = { 'Ổ bánh mì': 'Hoá năng', 'Xe đang chạy': 'Động năng', 'Màn hình đang sáng': 'Quang năng', 'Lò xo bị nén': 'Thế năng đàn hồi' };
  assert.deepEqual(cells('q17').slice(1).filter((r) => { assert.ok(ok[r[1]], r[1]); return ok[r[1]] !== r[2]; }).map((r) => 'Dòng ' + r[0]), [right('q17')]);
});

test('q20: 900 J chia thành 640 J và nhiệt; thanh vẽ đúng tỉ lệ', () => {
  const w = (c) => els('q20', 'rect', c)[0].width / 0.34; near(w('top'), 900); near(w('kin'), 640); near(w('heat'), 260); numbers('q20', [900 - 640, 0, 900 + 640, 640], 260);
});

test('tl1, tl2: tính lại', () => {
  const a = byId('tl1').solution.vi, b = byId('tl2').solution.vi; [`**${12 * 10} N**`, `**${12 * 10 / 40} cm**`].forEach((x) => assert.ok(a.includes(x), x));
  const w = (c) => els('tl2', 'rect', c)[0].width / 0.72; near(w('in'), 500); near(w('water'), 425); near(w('waste'), 75); assert.ok(b.includes(`**${500 - 425} kJ**`) && b.includes('**500 000 J**'));
  const p = els('tl1', 'line', 'push')[0]; assert.ok(p.x2 > p.x1 && p.y1 === p.y2);
});
