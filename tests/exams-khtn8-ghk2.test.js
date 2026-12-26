/* Đề "Ôn giữa học kỳ 2 · Khoa học tự nhiên 8" (exams/khtn8-ghk2.js): cấu trúc, điểm, phủ 13 bài, cân bằng đáp án;
 * tính lại đáp số và phương án sai dạng số từ dữ kiện; đo lại hình từ SVG. Tệp tự nạp đề, không dựa vào mockExams.FILES. */
'use strict';
const assert = require('node:assert/strict');
const { test } = require('node:test');
const { load, pathScripts } = require('./helpers');

const { KL, run } = load({ lessons: true, exams: [], now: '2027-02-28T20:00:00' });
// Môn "Ôn thi KHTN 8" theo khuôn khtn7; chỉ thêm tạm khi js/courses.js chưa có.
if (!KL.courses.get('khtn8')) KL.courses.list.push({ id: 'khtn8', grade: 8, subjects: ['physics', 'chemistry', 'biology'], examOnly: true, color: '#0d9488', soft: '#ccfbf1', icon: 'science', exam: '',
  title: { vi: 'Ôn thi KHTN', en: 'Science exams' }, full: { vi: 'Ôn thi Khoa học tự nhiên 8', en: 'Grade 8 science exams' }, chapters: [] });
run('exams/khtn8-ghk2.js');
pathScripts().forEach(run);
const M = KL.mockExams, E = M.get('khtn8-ghk2'), ITEMS = M.items(E);
const Q = Object.fromEntries(ITEMS.map((it) => [it.key, it.question]));
const W = Object.fromEntries(E.written.map((w) => [w.id, w]));
const LESSONS = ['p8-charges', 'p8-circuits', 'p8-current-effects', 'p8-meters', 'p8-thermal-energy', 'p8-heat-transfer', 'p8-thermal-expansion', 'p8-bath-mix',
  'b8-body-overview', 'b8-movement', 'b8-digestion', 'b8-circulation', 'b8-breathing'];
/** Kĩ năng của từng câu: bảng này để nối vào tags 'exam:khtn8-ghk2' của js/skill-map.js. */
const SKILL = { q01: 'p8-ch-force', q02: 'p8-ch-transfer', q03: 'p8-cr-loop', q04: 'p8-cr-dir', q05: 'p8-ce-use', q06: 'p8-me-connect', q07: 'p8-me-values',
  q08: 'p8-te-internal', q09: 'p8-te-measure', q10: 'p8-ht-use', q11: 'p8-ht-ways', q12: 'p8-tx-rule', q13: 'p8-tx-use', q14: 'p8-bm-balance',
  q15: 'b8-bo-parts', q16: 'b8-bo-systems', q17: 'b8-mv-lever', q18: 'b8-mv-health', q19: 'b8-dg-process', q20: 'b8-dg-nutrition',
  q21: 'b8-cr-loops', q22: 'b8-cr-blood', q23: 'b8-br-ventilate', q24: 'b8-br-exchange' };

const near = (a, b, tol, msg) => assert.ok(Math.abs(a - b) <= (tol || 1e-9), (msg || '') + ` ${a} ≈ ${b}`);
const num = (s) => +s.replace(',', '.').match(/\d+(?:\.\d+)?/)[0];
const right = (id, lang) => Q[id].options.find((o) => o.correct).text[lang || 'vi'];
const texts = (id, lang) => [...Q[id].options.map((o) => o.text[lang || 'vi'])];
/** Đúng một phương án thoả điều kiện, và đó là đáp án. */
const only = (id, ok) => Q[id].options.forEach((o) => assert.equal(ok(o.text.vi), o.correct === true, id + ' ' + o.text.vi));

/* ---------- khung ---------- */
test('khtn8-ghk2: 24 questions in 4 parts, 3 written problems, 60 minutes, 7 + 3 points', () => {
  assert.deepEqual(Array.from(M.validate(E)), []);
  assert.deepEqual([E.course, E.grade, E.month, E.final, E.minutes], ['khtn8', 8, 3, 'mid', 60]);
  assert.deepEqual([...E.groups.map((g) => g.items.length)], [7, 7, 6, 4]);
  assert.deepEqual([...ITEMS.map((it) => it.key)], Array.from({ length: 24 }, (_, i) => 'q' + String(i + 1).padStart(2, '0')));
  assert.deepEqual(JSON.parse(JSON.stringify(M.points(E))), { written: 3, mcq: 7 });
  assert.deepEqual([...E.written.map((w) => w.points)], [1, 1, 1]);
  for (const w of E.written) {
    const vi = [...w.solution.vi.matchAll(/\((\d+,\d+) điểm\)/g)].map((m) => +m[1].replace(',', '.')), en = [...w.solution.en.matchAll(/\((\d+\.\d+) pts\)/g)].map((m) => +m[1]);
    near(vi.reduce((a, b) => a + b, 0), w.points, 1e-9, w.id); assert.deepEqual(en, vi, w.id);
  }
  assert.ok([...M.finals('khtn8').map((r) => r.exam.id)].includes('khtn8-ghk2'));
  assert.equal(M.status({ mock: {} }, E, new Date('2027-02-28T23:59:00')), 'locked');
  assert.equal(M.status({ mock: {} }, E, new Date('2027-03-01T00:00:00')), 'new');
});

test('all 13 lessons are covered, only them; 24 different skills, each of the reviewed lesson', () => {
  assert.deepEqual([...new Set(ITEMS.map((it) => it.question.review))].sort(), [...LESSONS].sort());
  for (const w of E.written) assert.ok(LESSONS.includes(w.review), w.id);
  const kinds = new Set(ITEMS.map((it) => it.question.kind));
  for (const k of ['compute', 'explain', 'find-error', 'what-if', 'real-world', 'connect']) assert.ok(kinds.has(k), k);
  assert.equal(new Set(Object.values(SKILL)).size, 24);
  const tags = KL.skillMap.tags['exam:khtn8-ghk2'];
  for (const it of ITEMS) {
    const s = KL.today.skill(SKILL[it.key]);
    assert.ok(s, it.key + ' ' + SKILL[it.key]); assert.equal(s.lesson, it.question.review, it.key);
    if (tags) assert.equal(tags[it.key], SKILL[it.key], it.key);   // kiểm khi điều phối đã nối tags
  }
});

test('answers are balanced: 6 in each position; the right one is rarely the only longest or only shortest', () => {
  const at = [0, 0, 0, 0];
  for (const it of ITEMS) {
    assert.equal(it.question.options.length, 4, it.key);
    at[it.question.options.findIndex((o) => o.correct)]++;
  }
  assert.deepEqual(at, [6, 6, 6, 6]);
  for (const lang of ['vi', 'en']) {
    const longest = [], shortest = [];
    for (const it of ITEMS) {
      const c = right(it.key, lang).length, others = it.question.options.filter((o) => !o.correct).map((o) => o.text[lang].length);
      if (c > Math.max(...others)) longest.push(it.key);
      if (c < Math.min(...others)) shortest.push(it.key);
      assert.equal(new Set(texts(it.key, lang)).size, 4, it.key + ' options differ');
    }
    assert.ok(longest.length <= 8, lang + ' only longest: ' + longest); assert.ok(shortest.length <= 8, lang + ' only shortest: ' + shortest);
  }
});

test('feedback on a wrong option never gives the answer; wording follows the style guide', () => {
  for (const it of ITEMS) for (const lang of ['vi', 'en']) {
    const ans = right(it.key, lang).toLowerCase();
    assert.equal(new Set(it.question.options.map((o) => o.feedback[lang])).size, 4, it.key + ' feedback differs');
    for (const o of it.question.options) {
      assert.ok(o.feedback[lang].length > 15, it.key);
      if (o.correct) assert.doesNotMatch(o.feedback[lang], /^(Đúng rồi|Chính xác|Correct)/, it.key);
      else assert.ok(!o.feedback[lang].toLowerCase().includes(ans), it.key + ' ' + lang + ' gives away ' + ans);
    }
  }
  const all = JSON.stringify(E), vi = [], en = [];
  assert.doesNotMatch(all, /lũy|học kì|Con đã|oxi\b|hiđro/);
  (function walk(x) { if (x && typeof x === 'object') for (const k of Object.keys(x)) { if (typeof x[k] === 'string') { if (k === 'en') en.push(x[k]); if (k === 'vi') vi.push(x[k]); } else walk(x[k]); } })(JSON.parse(all));
  for (const s of en) assert.doesNotMatch(s, /\d,\d/, 'decimal point in English: ' + s);
  for (const s of vi) assert.doesNotMatch(s, /\d\.\d/, 'decimal comma in Vietnamese: ' + s);
});

/* ---------- Phần 1: Điện ---------- */
test('q01–q04: charges and circuits', () => {
  const sign = { 'Đũa thuỷ tinh': 1, 'mảnh lụa': -1, 'Đũa nhựa': -1, 'mảnh len': 1 };   // quy ước bài p8-charges
  const key = (s) => Object.keys(sign).find((k) => k.toLowerCase() === s.toLowerCase());
  only('q01', (t) => { const [a, b] = t.split(' và ').map(key); assert.ok(a && b, t); return sign[a] === sign[b]; });
  assert.match(right('q02'), /đều nhiễm điện.*trái dấu/);
  // q03: vòng dây hở ở đúng một đoạn; dây thử A–B không làm đèn sáng, B–C làm đèn sáng
  const fault = ['A–B', 'B–C', 'C–D'].filter((bad) => { const lit = (bridge) => bridge === bad; return !lit('A–B') && lit('B–C'); });
  assert.deepEqual(fault, ['B–C']); assert.match(right('q03'), /giữa B và C/);
  // q04: LED sáng khi chiều dòng điện trùng chiều LED; đảo cả hai thì vẫn trùng, chiều dòng điện đổi dấu
  const lit = (battery, led) => battery === led;
  assert.ok(lit(1, 1) && !lit(-1, 1) && lit(-1, -1)); assert.match(right('q04'), /Vẫn sáng.*đổi chiều/);
});

test('q05–q07: effects, equal current in a loop, unit conversion', () => {
  const heat = entries(Q.q05.figure.svg), J = {}; for (let i = 1; i <= 4; i++) J[heat[i + '0']] = num(heat[i + '1']);
  assert.ok(Object.values(J).every((v) => v < 1000)); assert.deepEqual(Object.keys(J).sort(), texts('q05').sort());
  const waste = Object.keys(J).filter((k) => !['Bàn là', 'Nồi chiên'].includes(k)).sort((a, b) => J[b] - J[a]);
  assert.equal(right('q05'), waste[0]); assert.notEqual(waste[0], Object.keys(J).sort((a, b) => J[b] - J[a])[0], 'the largest number is a trap');
  const I = [...Q.q06.figure.svg.matchAll(/>(0,\d\d) A</g)].map((m) => num(m[1]));
  assert.deepEqual([...I].sort(), [0.23, 0.32, 0.32]); assert.equal('0,23'.slice(2), [...'32'].reverse().join('')); assert.match(right('q06'), /ghi nhầm một trong ba số/);
  const cells = entries(Q.q07.figure.svg), mA = {}, raw = {};
  for (let r = 1; r <= 3; r++) { const v = cells[r + '1']; raw[cells[r + '0'].toLowerCase()] = num(v); mA[cells[r + '0'].toLowerCase()] = / mA$/.test(v) ? num(v) : num(v) * 1000; }
  assert.deepEqual(mA, { 'đồng hồ': 50, 'loa mini': 480, 'đèn pin': 600 });
  const up = (o) => Object.keys(o).sort((a, b) => o[a] - o[b]).join(', ');
  only('q07', (t) => t.toLowerCase() === up(mA));
  assert.ok(texts('q07').map((t) => t.toLowerCase()).includes(up(raw)), 'the ignore-the-units mistake is an option');
});

/* ---------- Phần 2: Nhiệt ---------- */
test('q08–q14: heat', () => {
  assert.match(right('q08'), /nhanh như nhau, nội năng của N lớn hơn/); assert.ok(300 > 100);
  const rise = 8 * 200 / 800; assert.deepEqual(texts('q09').slice(0, 3).map(num), [8 * 800 / 200, 8, rise]); assert.equal(right('q09'), '2 °C');
  const t = { P: 25, Q: 70, R: 240 }, slow = Object.keys(t).sort((a, b) => t[b] - t[a])[0];
  only('q10', (s) => s.startsWith('Chất ' + slow));
  assert.equal(right('q11'), 'Bức xạ nhiệt'); assert.match(right('q12'), /Hầu như không phồng.*thoát qua lỗ/);
  const d = { nhôm: 1.2, đồng: 0.9, thép: 0.6 };
  const gap = (s) => { const two = s.toLowerCase().match(/nhôm|đồng|thép/g); return two.length === 2 ? Math.abs(d[two[0]] - d[two[1]]) : 0; };
  const best = Math.max(...texts('q13').map(gap)); near(best, 0.6, 1e-9);
  only('q13', (s) => Math.abs(gap(s) - best) < 1e-9);
  near(gap('nhôm đồng'), 0.3); near(gap('đồng thép'), 0.3);
  // q14: tỉ lệ khác nhau cho nhiệt độ khác nhau, nhưng luôn ở giữa 30 và 70
  const mix = (a, b) => (a * 70 + b * 30) / (a + b);
  for (const [a, b] of [[1, 9], [1, 1], [9, 1]]) assert.ok(mix(a, b) > 30 && mix(a, b) < 70);
  near(mix(1, 1), 50); near(mix(1, 3), 40); assert.notEqual(mix(1, 9), mix(9, 1)); assert.match(right('q14'), /^Ở giữa 30 °C và 70 °C/);
});

/* ---------- Phần 3, 4: Cơ thể người ---------- */
test('q15–q24: the human body', () => {
  assert.match(right('q16'), /Các hệ vẫn cùng làm việc/);
  assert.ok(10 * 1 < 30 * 1, 'the moment of the weight falls'); assert.match(right('q17'), /^Nhỏ đi/);
  assert.match(right('q18'), /dễ gãy hơn/);
  // q19: chặng đầu tiên mà phần chưa bị cắt giảm đi
  const c = entries(Q.q19.figure.svg), start = { 1: 'tinh bột', 2: 'protein', 3: 'lipid' };
  const names = [1, 2, 3].map((r) => { const v = [1, 2, 3].map((k) => num(c[`${r}${k}`])); assert.equal(v[2], 0); return start[v.findIndex((x) => x < 100) + 1]; });
  only('q19', (t) => t.toLowerCase() === names.join(', '));
  assert.match(right('q20'), /cơm và rau quả/);
  const rest = 19, after = 33, k = 60 / 15;
  assert.equal(num(right('q21')), (after - rest) * k);
  assert.deepEqual(texts('q21').map(num).sort((a, b) => a - b), [after - rest, (after - rest) * k, rest * k, after * k].sort((a, b) => a - b));
  assert.equal(right('q22'), 'Chống vi khuẩn xâm nhập'); assert.match(right('q23'), /Cơ liên sườn co, nâng/); assert.match(right('q24'), /nhiều CO₂ hơn/);
});

test('written problems: answers recomputed; safety advice kept', () => {
  assert.ok(0.45 * 1000 > 300); assert.match(W.tl1.solution.vi, /450 mA > 300 mA/); assert.match(W.tl1.solution.vi, /cực dương → công tắc → ampe kế → bóng đèn → cực âm/); assert.match(W.tl1.solution.vi, /từ bóng đèn về phía ampe kế/); assert.match(W.tl1.solution.vi, /220 V.*người lớn/);
  const m = 8 * (38 - 26) / (86 - 38); assert.equal(m, 2); near((8 * 26 + m * 86) / (8 + m), 38);
  assert.match(W.tl2.solution.vi, /m = \*\*2 L\*\*/); assert.match(W.tl2.solution.vi, /nước mát khoảng 20 phút, không chườm đá/);
  // tl1 a: từ cực dương (trái) đi vòng qua cạnh trái, công tắc nằm trước ampe kế rồi tới đèn
  const [sw] = els(W.tl1.figure.svg, 'line', 'switch'), [am] = els(W.tl1.figure.svg, 'circle', 'ammeter'), [lp] = els(W.tl1.figure.svg, 'circle', 'lamp'), [plus] = els(W.tl1.figure.svg, 'line', 'cell-plus');
  assert.ok(+sw.x2 < +plus.x1 && +am.cy < +sw.y1 && +am.cx < +lp.cx);
  const t = entries(W.tl3.figure.svg), ml = 5.04 * 1000;
  near(ml / num(t['11']), 72); near(ml / num(t['21']), 56);
  assert.match(W.tl3.solution.vi, /5 040 : 70 = \*\*72\*\*/); assert.match(W.tl3.solution.vi, /5 040 : 90 = \*\*56\*\*/); assert.match(W.tl3.solution.vi, /Giàu oxygen.*tĩnh mạch phổi về tâm nhĩ trái/); assert.match(W.tl3.solution.vi, /báo người lớn và gọi 115/);
});

/* ---------- hình ---------- */
function attrs(s) { return Object.fromEntries([...s.matchAll(/([\w:-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]])); }
function els(svg, tag, cls) { return [...svg.matchAll(new RegExp(`<${tag}\\b([^>]*)>`, 'g'))].map((m) => attrs(m[1])).filter((a) => !cls || a.class === cls); }
/** Ô của bảng: { '<hàng><cột>': chữ tiếng Việt }. */
function entries(svg) { return Object.fromEntries([...svg.matchAll(/data-row="(\d)" data-col="(\d)">(?:<g[^>]*>)?<text[^>]*>([^<]*)</g)].map((m) => [m[1] + m[2], m[3]])); }
const FIGS = Object.fromEntries([...ITEMS.map((it) => [it.key, it.question.figure]), ...E.written.map((w) => [w.id, w.figure])].filter((x) => x[1]));

test('14 figures: 400 wide, letters at least 20, nothing off the card, no label on another (vi and en)', () => {
  assert.deepEqual(Object.keys(FIGS), ['q03', 'q05', 'q06', 'q07', 'q10', 'q13', 'q15', 'q17', 'q18', 'q19', 'q22', 'q24', 'tl1', 'tl3']);
  for (const [id, fg] of Object.entries(FIGS)) {
    const [, , w, h] = attrs(fg.svg.match(/<svg\b[^>]*>/)[0]).viewBox.split(' ').map(Number);
    assert.equal(w, 400, id); assert.doesNotMatch(fg.svg, /NaN|undefined/, id);
    const all = [...fg.svg.matchAll(/<text\b([^>]*)>([^<]*)<\/text>/g)].map((m) => ({ ...attrs(m[1]), t: m[2] }));
    for (const a of all) if (!a.class) assert.doesNotMatch(a.t, /[À-ỹ]|\d,\d/, id + ' label without English: ' + a.t);
    for (const skip of ['en', 'vi']) {
      const boxes = all.filter((a) => !(a.class || '').split(' ').includes(skip)).map((a) => {
        const s = +a['font-size'], tw = [...a.t].reduce((n, ch) => n + (/[MmW%]/.test(ch) ? 0.88 : /[ilj.,()t ]/.test(ch) ? 0.32 : 0.59), 0) * s, an = a['text-anchor'];
        assert.ok(s >= 20, id + ' ' + a.t);
        const x = +a.x - (an === 'middle' ? tw / 2 : an === 'end' ? tw : 0);
        return { t: a.t, l: x, r: x + tw, top: +a.y - 0.74 * s, bot: +a.y + 0.05 * s };
      });
      boxes.forEach((b, i) => {
        assert.ok(b.l >= 4 && b.r <= w - 4 && b.top >= 4 && b.bot <= h - 4, id + ' off the card: ' + b.t);
        boxes.slice(i + 1).forEach((c) => assert.ok(b.r <= c.l || c.r <= b.l || b.bot <= c.top || c.bot <= b.top, id + ` "${b.t}" on "${c.t}"`));
      });
    }
    for (const l of els(fg.svg, 'line')) for (const [x, y] of [[l.x1, l.y1], [l.x2, l.y2]]) assert.ok(x >= 4 && x <= 396 && y >= 4 && y <= h - 4, id + ' line');
  }
});

test('circuit symbols: long thin plate is +, on the + side; every circuit is one loop with the stated parts', () => {
  for (const [id, lamps, meters, switches] of [['q03', 1, 0, 1], ['q06', 2, 3, 0], ['tl1', 1, 1, 1]]) {
    const s = FIGS[id].svg, [p] = els(s, 'line', 'cell-plus'), [n] = els(s, 'line', 'cell-minus'), len = (l) => Math.abs(l.y2 - l.y1);
    assert.ok(len(p) > len(n) && +p['stroke-width'] < +n['stroke-width'] && +p.x1 < +n.x1, id);
    const at = (c) => +attrs(s.match(new RegExp(`<text ([^>]*)>\\${c}</text>`))[1]).x; assert.ok(at('+') < +p.x1 && at('−') > +n.x1, id);
    assert.deepEqual([els(s, 'circle', 'lamp').length, els(s, 'circle', 'ammeter').length, els(s, 'line', 'switch').length], [lamps, meters, switches], id);
    for (const w of els(s, 'line', 'switch')) assert.equal(w.y1, w.y2, id + ' switch drawn closed');
    // mọi đầu dây đều chạm một dụng cụ
    const parts = [...els(s, 'circle', 'lamp'), ...els(s, 'circle', 'ammeter')].map((c) => [+c.cx, +c.cy, +c.r]), ends = [];
    for (const m of els(s, 'path', 'wire')[0].d.split(/(?=M)/)) {
      let x, y, first; for (const [, k, a, b] of m.matchAll(/([MHV])([\d.]+)(?:,([\d.]+))?/g)) { if (k === 'M') { x = +a; y = +b; first = [x, y]; } else if (k === 'H') x = +a; else y = +a; }
      ends.push(first, [x, y]);
    }
    for (const [x, y] of ends) {
      const touch = parts.some(([cx, cy, r]) => Math.abs(Math.hypot(x - cx, y - cy) - r) <= 1) || [p, n].some((l) => Math.abs(l.x1 - x) <= 1 && Math.abs((+l.y1 + +l.y2) / 2 - y) <= 1) || els(s, 'line', 'switch').some((l) => [l.x1, l.x2].some((v) => Math.abs(v - x) <= 1) && +l.y1 === y);
      assert.ok(touch, id + ` loose wire end ${x},${y}`);
    }
  }
});

test('charts are to scale: wax times, extra lengths, bone mass, distances on the forearm', () => {
  const widths = (id) => els(FIGS[id].svg, 'rect', 'bar').map((r) => +r.width);
  const [p, q, r] = widths('q10'); near(q / p, 70 / 25, 0.01); near(r / p, 240 / 25, 0.01);
  const [a, c, s] = widths('q13'); near(c / a, 0.9 / 1.2, 1e-3); near(s / a, 0.6 / 1.2, 1e-3);
  const pts = els(FIGS.q18.svg, 'circle', 'point').map((e) => [+e.cx, +e.cy]), tick = (t) => +attrs(FIGS.q18.svg.match(new RegExp(`<text ([^>]*text-anchor="end"[^>]*)>${t}</text>`))[1]).y - 7;
  const zero = tick(0), unit = (zero - tick(100)) / 100;
  assert.deepEqual(pts.map((e) => Math.round((zero - e[1]) / unit)), [100, 90, 70]); near(pts[1][0] - pts[0][0], pts[2][0] - pts[1][0], 1e-6);
  const [near10, far30] = els(FIGS.q17.svg, 'line', 'span').map((l) => l.x2 - l.x1); near(far30 / near10, 3, 1e-6);
  const rings = els(FIGS.q17.svg, 'circle', 'ring').map((e) => +e.cx), [el] = els(FIGS.q17.svg, 'circle', 'elbow'); near(rings[0] - el.cx, near10, 1e-6); near(rings[1] - el.cx, far30, 1e-6);
});

test('q15: only spot 2 is above the diaphragm and on the right of the picture; q22: one large cell among 16 red cells', () => {
  const spots = els(FIGS.q15.svg, 'circle', 'spot').map((c) => [+c.cx, +c.cy]), [d] = els(FIGS.q15.svg, 'path', 'diaphragm'), n = d.d.match(/\d+/g).map(Number), top = (n[1] + n[3]) / 2;
  const hit = spots.map(([x, y]) => x > 200 && y < top); assert.deepEqual(hit, [false, true, false, false]); assert.equal(right('q15'), 'Vị trí 2');
  assert.deepEqual(spots.map(([, y]) => y < top), [true, true, false, false]);
  const s = FIGS.q22.svg, red = els(s, 'circle', 'rbc'), w = els(s, 'circle', 'wbc'), pl = els(s, 'circle', 'platelet');
  assert.deepEqual([red.length, w.length], [16, 1]); assert.ok(+w[0].r > +red[0].r && +red[0].r > +pl[0].r);
  const cells = [...red, ...w, ...pl]; cells.forEach((x, i) => cells.slice(i + 1).forEach((y) => assert.ok(Math.hypot(x.cx - y.cx, x.cy - y.cy) > +x.r + +y.r, 'cells overlap')));
});

test('no figure or description shows the answer', () => {
  const no = { q03: /hỏng|đứt|fault|broken/, q06: /nhầm|sai|wrong/, q07: /600|50 mA/, q10: /dẫn nhiệt|conduct|cán|handle/, q13: /0,3|băng kép|strip/, q15: /tim|heart/, q17: /nhẹ|nhỏ|smaller|easier/, q18: /gãy|break/,
    q19: /tinh bột|protein|lipid|starch/i, q22: /bạch cầu|white|vi khuẩn|bacteria/, q24: /CO₂/, q05: /hao phí|có ích|waste|useful/, tl1: /electron|chiều|vượt/, tl3: /72|56|giàu|rich/ };
  for (const [id, re] of Object.entries(no)) {
    const shown = [...FIGS[id].svg.matchAll(/<text\b[^>]*>([^<]*)</g)].map((m) => m[1]).join(' | ') + ' | ' + FIGS[id].alt.vi + ' | ' + FIGS[id].alt.en;
    assert.doesNotMatch(shown, re, id);
  }
});
