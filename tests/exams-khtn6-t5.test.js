'use strict';
/* Đề thi thử tháng 5 Khoa học tự nhiên 6 (exams/khtn6-t5.js): khung đề, phủ kĩ năng, đáp số tính lại, phương án sai dạng số, hình đo từ SVG. */
const ID = 'khtn6-t5', MONTH = 5, SPREAD = 1;
/* Kĩ năng của từng câu (điều phối chép bảng này vào tags 'exam:khtn6-t5' của js/skill-map.js). Tám kĩ năng cuối là phần ôn Chương VII–IX. */
const TAGS = { 'p6-es-renew': 'q01 q02', 'p6-ss-sun': 'q03 q04', 'p6-ss-system': 'q05 q06', 'p6-mn-light': 'q07 q08', 'p6-mn-phases': 'q09 q10', 'p6-mn-apply': 'q11 q12', 'p6-em-ratio': 'q13', 'p6-em-model': 'q14',
  'b6-pf-fungi': 'q15', 'b6-pl-groups': 'q16', 'b6-an-groups': 'q17', 'b6-bd-protect': 'q18', 'p6-sp-scale': 'q19', 'p6-wg-compute': 'q20', 'p6-fd-friction': 'q21', 'p6-ef-forms': 'q22' };
const FIGS = ['q01', 'q03', 'q05', 'q06', 'q08', 'q10', 'q12', 'tl1', 'tl2'];
/* Chữ không được có trong hình và mô tả hình của từng câu. */
const HIDDEN = { q01: /triệu năm|sai/, q03: /tây|đông|chiều|sáng/, q05: /8,5|1 275/, q06: /1 700|giữa/, q08: /che|không thể/, q10: /khuyết|rằm|bên trái/, q12: /Trăng|pha/, tl1: /vệ tinh|ngôi sao|tự phát/, tl2: /tái tạo|150/ };
const ANSWERS = { q04: 'Đu quay là Trái Đất, cây là Mặt Trời', q07: 'Có, khi phía ấy quay về Mặt Trời', q08: 'Chỗ ấy vẫn là Mặt Trăng, sẽ che mất sao', q11: 'Sắp Không Trăng, nửa sáng gần như quay đi', q12: 'Trăng tròn', q15: 'Lau khô kẽ chân, thay tất khô', q16: 'Hạt trần', q17: 'Lưỡng cư', q18: 'Không ăn, và báo cho kiểm lâm', q21: 'Ma sát trượt, làm bánh quay chậm lại', q22: 'Năng lượng âm' };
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
test('phần trong tháng chiếm khoảng 2/3 số câu', () => {
  const moi = items.filter((x) => /^p6-(energy-saving|sun-solar-system|moon|earth-moon-scale)$/.test(x.review)).length; assert.equal(moi, 14); assert.ok(moi / 22 > 0.6 && moi / 22 < 0.72);
  E.written.forEach((w) => assert.match(w.review, /^p6-(sun-solar-system|energy-saving)$/));
});

test('q01: đúng một nguồn xếp sai', () => {
  const ok = { 'Dầu mỏ': 'Không tái tạo', 'Nước chảy': 'Tái tạo', 'Khí đốt': 'Không tái tạo', 'Rơm rạ': 'Tái tạo' }; assert.deepEqual(cells('q01').slice(1).filter((r) => ok[r[1]] !== r[2]).map((r) => 'Dòng ' + r[0]), [right('q01')]);
});

test('q02, q13, q14, q19, q20: tính lại', () => {
  numbers('q02', [6 * 0.05 * 0.5 * 20, 6 * 0.05 * 20, 0.05 * 0.5 * 20, 6 * 0.05 * 0.5], 3);
  near(384000 / 40000, 9.6); assert.equal(right('q13'), 'Gần 10 vòng');
  const cm = (s) => num(/cách (.*)$/.exec(s)[1]) * (/cm$/.test(s) ? 1 : 100); assert.deepEqual(sorted(opts('q14').map(cm)), sorted([15 * 30, 4 * 30, 30, Math.round(15 * 0.27)])); near(cm(right('q14')), 450);
  const g = 200 / (18 - 14); numbers('q19', [(24 - 14) * g, (24 - 18) * g, 24 * g, (24 - 14) * 100], 500);
  numbers('q20', [(1.2 + 8) * 10, 8 * 10, 1.2 + 8, (8 - 1.2) * 10], 92);
});

test('q03: phía trên là bắc nên cửa sổ bên trái là phía tây', () => {
  const r = els('q03', 'rect', 'room')[0], w = els('q03', 'rect', 'window')[0], n = els('q03', 'line', 'north')[0]; assert.ok(n.y2 < n.y1 && n.x1 === n.x2); near(w.x + w.width / 2, r.x); assert.ok(w.y > r.y && w.y + w.height < r.y + r.height); assert.equal(right('q03'), 'Buổi chiều, vì cửa sổ ở phía tây');
});

test('q05: trục đúng tỉ lệ; khoảng cách Trái Đất – Thổ tinh', () => {
  const x = (c) => els('q05', 'circle', c)[0].cx, t = els('q05', 'line', 'tick').map((l) => l.x1), au = t[1] - t[0]; near((x('earth') - x('sun')) / au, 1); near((x('saturn') - x('sun')) / au, 9.5);
  numbers('q05', [(9.5 - 1) * 150, 9.5 * 150, (9.5 + 1) * 150, 9.5 - 1], 1275);
});

test('q06: 1 700 ngày nằm giữa hai hành tinh nào', () => {
  const p = cells('q06').slice(1).map((r) => [r[0], num(r[1])]); assert.deepEqual(p.map((r) => r[1]), [365, 687, 4333]); const i = p.findIndex((r) => r[1] > 1700); assert.equal(right('q06'), `Giữa ${p[i - 1][0]} và ${p[i][0]}`);
});

test('q08: ngôi sao nằm trong phần tối của Mặt Trăng', () => {
  const m = els('q08', 'circle', 'moon')[0], lit = els('q08', 'path', 'lit')[0], s = els('q08', 'polygon', 'star')[0]; assert.ok(Math.hypot(s['data-x'] - m.cx, s['data-y'] - m.cy) + 16 < m.r);
  assert.equal(lit['data-side'], 1); assert.ok(s['data-x'] + 16 < m.cx + m.r * (1 - 2 * lit['data-k']));
});

test('q09: thêm nửa Tuần Trăng', () => { assert.equal(Math.round(16 + 29.5 / 2), 31); assert.equal(Math.floor(16 + 29.5 - 31), 14); numbers('q09', [31, 16 + 7, 14, 19], 31); });

test('q10: sáng bên trái, gần tròn, tức là sau rằm', () => { const l = els('q10', 'path', 'lit')[0]; assert.equal(l['data-side'], -1); assert.ok(l['data-k'] > 0.5 && l['data-k'] < 1); assert.equal(right('q10'), 'Khuyết dần, vẫn sáng bên trái'); });

test('q12: người ở giữa đèn và bóng', () => { const x = (c) => els('q12', 'circle', c)[0].cx; assert.ok(x('lamp') < x('child') && x('child') < x('ball')); });

test('tl1, tl2: tính lại', () => {
  const a = byId('tl1').solution.vi, b = byId('tl2').solution.vi, r = cells('tl1'); assert.deepEqual([r[2][1], r[3][1], r[4][1]], ['P', 'P', 'Mộc tinh']); assert.equal(num(r[3][2]) * 150, 4500); assert.ok(a.includes('**4 500 triệu km**')); assert.ok(num(r[3][2]) > num(r[2][2]));
  const [gio, troi, than] = els('tl2', 'rect', 'bar').map((r) => Math.round(r.width / 2.6 * 10) / 10); assert.deepEqual([gio, troi, than], [40, 35, 75]); near((gio + troi) / (gio + troi + than), 0.5);
  [`**${gio + troi} số điện**`, `**${gio - 10} số điện**`, `**${than - 30} số điện**`].forEach((x) => assert.ok(b.includes(x), x));
});
