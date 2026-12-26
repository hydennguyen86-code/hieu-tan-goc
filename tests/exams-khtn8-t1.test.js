/* Đề "Thi thử tháng 1 · Khoa học tự nhiên 8" (exams/khtn8-t1.js, chương Điện): cấu trúc, điểm, phủ bài và kĩ năng, cân bằng đáp án;
 * tính lại đáp số và phương án sai dạng số từ dữ kiện; đo lại hình từ SVG. Tệp tự nạp đề, không dựa vào mockExams.FILES. */
'use strict';
const assert = require('node:assert/strict');
const { test } = require('node:test');
const { load, pathScripts } = require('./helpers');

const { KL, run } = load({ lessons: true, exams: [], now: '2027-01-15T20:00:00' });
run('exams/khtn8-t1.js');
pathScripts().forEach(run);
const M = KL.mockExams, E = M.get('khtn8-t1'), ITEMS = M.items(E);
const Q = Object.fromEntries(ITEMS.map((it) => [it.key, it.question]));
const W = Object.fromEntries(E.written.map((w) => [w.id, w]));
const LESSONS = ['p8-charges', 'p8-circuits', 'p8-current-effects', 'p8-meters'];
/** Kĩ năng của từng câu: bảng này để nối vào tags 'exam:khtn8-t1' của js/skill-map.js. */
const SKILL = { q01: 'p8-ch-transfer', q02: 'p8-ch-transfer', q03: 'p8-ch-transfer', q04: 'p8-ch-force', q05: 'p8-ch-force', q06: 'p8-ch-force',
  q07: 'p8-cr-loop', q08: 'p8-cr-loop', q09: 'p8-cr-loop', q10: 'p8-cr-dir', q11: 'p8-cr-dir', q12: 'p8-cr-dir',
  q13: 'p8-ce-effects', q14: 'p8-ce-effects', q15: 'p8-ce-use', q16: 'p8-ce-use', q17: 'p8-me-connect', q18: 'p8-me-connect',
  q19: 'p8-me-connect', q20: 'p8-me-values', q21: 'p8-me-values', q22: 'p8-me-values' };

const near = (a, b, tol, msg) => assert.ok(Math.abs(a - b) <= (tol || 1e-9), (msg || '') + ` ${a} ≈ ${b}`);
const num = (s) => +s.replace(/(\d) (?=\d{3})/g, '$1').replace(/(\d),(?=\d)/, '$1.').replace('−', '-').match(/-?\d+(?:\.\d+)?/)[0];
const right = (id, lang) => Q[id].options.find((o) => o.correct).text[lang || 'vi'];
const texts = (id, lang) => [...Q[id].options.map((o) => o.text[lang || 'vi'])];
/** Đúng một phương án thoả điều kiện, và đó là đáp án. */
const only = (id, ok) => Q[id].options.forEach((o) => assert.equal(!!ok(o.text.vi), o.correct === true, id + ' ' + o.text.vi));
/** Các phương án (theo thứ tự) đúng bằng danh sách số; đáp án là số thứ nhất của right. */
const numbers = (id, list, ans) => { assert.deepEqual(texts(id).map(num), list, id); assert.equal(num(right(id)), ans, id); };

/* ---------- khung ---------- */
test('khtn8-t1: 22 questions in 4 parts, 2 written problems, 45 minutes, 7 + 3 points', () => {
  assert.deepEqual(Array.from(M.validate(E)), []);
  assert.deepEqual([E.course, E.grade, E.month, E.minutes], ['khtn8', 8, 1, 45]); assert.ok(!E.final);
  assert.deepEqual([...E.groups.map((g) => g.items.length)], [6, 6, 4, 6]);
  assert.deepEqual([...ITEMS.map((it) => it.key)], Array.from({ length: 22 }, (_, i) => 'q' + String(i + 1).padStart(2, '0')));
  assert.deepEqual(JSON.parse(JSON.stringify(M.points(E))), { written: 3, mcq: 7 });
  assert.deepEqual([...E.written.map((w) => w.points)], [1.5, 1.5]);
  for (const w of E.written) {
    const vi = [...w.solution.vi.matchAll(/\((\d+,\d+) điểm\)/g)].map((m) => +m[1].replace(',', '.')), en = [...w.solution.en.matchAll(/\((\d+\.\d+) pts\)/g)].map((m) => +m[1]);
    near(vi.reduce((a, b) => a + b, 0), w.points, 1e-9, w.id); assert.deepEqual(en, vi, w.id);
    assert.match(w.solution.vi, /Tự chấm:/); assert.match(w.solution.en, /Mark yourself:/);
  }
  assert.equal(M.status({ mock: {} }, E, new Date('2026-12-31T23:59:00')), 'locked');
  assert.equal(M.status({ mock: {} }, E, new Date('2027-01-01T00:00:00')), 'new');
});

test('the 4 lessons and all their skills are covered, each question with a skill of its lesson', () => {
  assert.deepEqual([...new Set(ITEMS.map((it) => it.question.review))].sort(), [...LESSONS].sort());
  for (const w of E.written) assert.ok(LESSONS.includes(w.review), w.id);
  const kinds = new Set(ITEMS.map((it) => it.question.kind));
  for (const k of ['compute', 'explain', 'find-error', 'what-if', 'real-world', 'connect']) assert.ok(kinds.has(k), k);
  const tags = KL.skillMap.tags['exam:khtn8-t1'];
  assert.deepEqual(Object.keys(SKILL), [...ITEMS.map((it) => it.key)]);
  for (const it of ITEMS) {
    const s = KL.today.skill(SKILL[it.key]);
    assert.ok(s, it.key + ' ' + SKILL[it.key]); assert.equal(s.lesson, it.question.review, it.key);
    if (tags) assert.equal(tags[it.key], SKILL[it.key], it.key);   // kiểm khi điều phối đã nối tags
  }
  const skills = ['p8-ch-transfer', 'p8-ch-force', 'p8-cr-loop', 'p8-cr-dir', 'p8-ce-effects', 'p8-ce-use', 'p8-me-connect', 'p8-me-values'];
  for (const s of skills) assert.ok(Object.values(SKILL).filter((x) => x === s).length >= 2, s);
});

test('answers are balanced: 5 or 6 in each position; the right one is rarely the only longest or only shortest', () => {
  const at = [0, 0, 0, 0];
  for (const it of ITEMS) {
    assert.equal(it.question.options.length, 4, it.key);
    at[it.question.options.findIndex((o) => o.correct)]++;
  }
  assert.deepEqual(at, [5, 6, 6, 5]);
  for (const lang of ['vi', 'en']) {
    const longest = [], shortest = [];
    for (const it of ITEMS) {
      const c = right(it.key, lang).length, others = it.question.options.filter((o) => !o.correct).map((o) => o.text[lang].length);
      if (c > Math.max(...others)) longest.push(it.key);
      if (c < Math.min(...others)) shortest.push(it.key);
      assert.equal(new Set(texts(it.key, lang)).size, 4, it.key + ' options differ');
    }
    assert.ok(longest.length <= 7, lang + ' only longest: ' + longest); assert.ok(shortest.length <= 7, lang + ' only shortest: ' + shortest);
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
  for (const s of en) { assert.doesNotMatch(s, /\d,\d/, 'decimal point in English: ' + s); assert.doesNotMatch(s, /[ăâđêôơưĂÂĐÊÔƠƯ\u1EA0-\u1EF9]/, 'Vietnamese in English: ' + s); }
  for (const s of vi) assert.doesNotMatch(s, /\d\.\d/, 'decimal comma in Vietnamese: ' + s);
});

/* ---------- Phần 1: Điện tích ---------- */
test('q01–q06: charge is counted from + and − signs; like signs repel', () => {
  const t = entries(Q.q01.figure.svg), net = Object.fromEntries([1, 2, 3].map((r) => ['Vật ' + t[r + '0'], num(t[r + '1']) - num(t[r + '2'])]));
  assert.deepEqual(net, { 'Vật A': 0, 'Vật B': -4, 'Vật C': 4 }); only('q01', (s) => net[s] > 0);
  numbers('q02', [-3, -4 + 3, 4 + 3, -4 - 3], -7);
  // q03: thảm nhận electron, proton không dịch chuyển
  only('q03', (s) => s === 'Electron tăng, proton không đổi');
  // q04: đo hướng lệch của quả cầu âm so với phương thẳng đứng trong hình
  const threads = els(Q.q04.figure.svg, 'line', 'thread'), rods = els(Q.q04.figure.svg, 'rect', 'rod');
  const sign = threads.map((l, i) => { const rodSide = Math.sign(+rods[i].x + +rods[i].width / 2 - l.x1), moved = Math.sign(l.x2 - l.x1); return moved === rodSide ? 1 : -1; });   // hút ⇒ dương, đẩy ⇒ âm
  assert.deepEqual(sign, [-1, 1]);
  const rule = { 'Đũa nhựa': -1, 'Đũa thuỷ tinh': 1 };   // quy ước bài p8-charges
  only('q04', (s) => { const [rod, why] = s.split(', vì '); return rule[rod] === sign[0] && why.startsWith(sign[0] === -1 ? 'cùng dấu' : 'khác dấu'); });
  assert.match(right('q05'), /Đã nhiễm điện.*chưa rõ âm hay dương/);
  only('q06', (s) => /dải đẩy nhau/.test(s) && /len (cũng )?hút/.test(s));
});

/* ---------- Phần 2: Mạch điện ---------- */
test('q07–q12: closed loops, reading diagrams, direction of the current', () => {
  // q07: thử mọi cách nối giấu của chốt 1 (A hoặc B); chỉ cách khớp cả hai lần chạm còn lại
  const seen = { A: false, B: true }, fit = ['A', 'B'].filter((hidden) => Object.keys(seen).every((y) => (hidden === y) === seen[y])); assert.equal(fit.length, 1); only('q07', (s) => s.endsWith('chốt 1 nối với chốt ' + fit[0]));
  // q08: sơ đồ có dây liền nối hai cực mà không qua bóng đèn nào
  const mini = [...Q.q08.figure.svg.split('<g class="mini"').slice(1)].map((s) => ({ no: s.match(/data-no="(\d)"/)[1], lamps: els(s, 'circle', 'lamp').length, open: els(s, 'line', 'switch-open').length }));
  const short = mini.filter((m) => !m.lamps && !m.open); assert.equal(short.length, 1); assert.equal(right('q08'), 'Sơ đồ ' + short[0].no);
  const t = entries(Q.q09.figure.svg), wrong = [1, 2, 3, 4].filter((r) => (t[r + '1'] === 'đóng' && t[r + '2'] === 'liền') !== (t[r + '3'] === 'sáng'));
  assert.deepEqual(wrong, [4]); assert.equal(right('q09'), 'Lần 4');
  // q10: mũi tên trên cạnh trên sang phải, hộp ở cạnh dưới ⇒ dòng điện ra khỏi hộp ở bên trái
  const [a] = els(Q.q10.figure.svg, 'line', 'current'), [box] = els(Q.q10.figure.svg, 'rect', 'box'), dir = Math.sign(a.x2 - a.x1);
  assert.ok(+box.y > +a.y1); const out = dir > 0 ? 'Bên trái' : 'Bên phải'; only('q10', (s) => s.startsWith(out) && s.endsWith('đi ra'));
  const s = Q.q11.figure.svg, n = [els(s, 'line', 'cell-plus').length, els(s, 'circle', 'lamp').length, els(s, 'line', 'switch-open').length];
  assert.equal(els(s, 'line', 'cell-minus').length, n[0]); assert.equal(right('q11'), `${n[0]} pin, ${n[1]} bóng đèn, ${n[2]} công tắc`);
  assert.ok(texts('q11').includes(`${2 * n[0]} pin, ${n[1]} bóng đèn, ${n[2]} công tắc`), 'counting every line is an option');
  const after = -1 /* trái→phải là +1, đảo pin */, electron = -after; assert.equal(right('q12'), electron > 0 ? 'Từ trái sang phải' : 'Từ phải sang trái');
});

/* ---------- Phần 3, 4: Tác dụng của dòng điện, đo ---------- */
test('q13–q16: effects of the current, plating at the negative pole, reading the temperature graph', () => {
  only('q13', (s) => /nhiệt/.test(s) && /phát sáng/.test(s));
  const [p] = els(Q.q14.figure.svg, 'line', 'cell-plus'), [m] = els(Q.q14.figure.svg, 'line', 'cell-minus'); assert.ok(+p.x1 < +m.x1);
  const neg = +m.x1 > 200 ? 'Y' : 'X'; only('q14', (s) => s === `Ở ${neg}, vì ${neg} nối với cực âm`);
  assert.match(right('q15'), /Tránh xa.*gọi ngay người lớn/);
  const g = Object.fromEntries(readCurve(Q.q16.figure.svg, 'graph', [0, 40], [20, 40])); assert.deepEqual(g, { 0: 24, 10: 28, 20: 32, 30: 36, 40: 38 });
  numbers('q16', [g[30] - g[0], g[30], g[30] - g[0], g[40] - g[0]], 12); assert.match(right('q16'), /hao phí/);
});

test('q17–q22: connecting meters, unit conversion, choosing a source', () => {
  const [p] = els(Q.q17.figure.svg, 'line', 'cell-plus'), [m] = els(Q.q17.figure.svg, 'line', 'cell-minus'); assert.ok(+p.x1 < +m.x1, '+ on the left, so P is on the + side');
  only('q17', (s) => s === 'Chốt (+) vào P, chốt (−) vào Q');
  assert.match(right('q18'), /Nối ngược hai chốt/); only('q19', (s) => /^Ampe kế nối tiếp với đèn, vôn kế nối vào hai cực pin$/.test(s));
  const g = readCurve(Q.q20.figure.svg, 'graph', [0, 4], ['0,1', '0,3']); assert.deepEqual(g, [[0, 0], [1, 0.1], [2, 0.16], [3, 0.2], [4, 0.23]]);
  assert.equal(num(right('q20')), g.find((e) => e[1] === 200 / 1000)[0]); assert.deepEqual(texts('q20').slice(0, 3).map(num), [200 / 1000, 2, 3]);
  assert.equal(right('q21'), `Pin cúc áo lớn hơn ${1550 - 1.5 * 1000} mV`); assert.equal(num(texts('q21')[3]), 1550 - 1.5);
  const t = entries(Q.q22.figure.svg), ok = [1, 2, 3].filter((r) => { const [v, a] = t[r + '1'].split(' – ').map(num); return v === 5 && a >= 0.6; }).map((r) => t[r + '0']);
  assert.deepEqual(ok, ['A']); assert.equal(right('q22'), 'Củ sạc A');
});

test('written problems: answers recomputed; safety advice kept', () => {
  const t = entries(W.tl1.figure.svg); assert.equal(num(t['22']) * 1000, 210); assert.ok(num(t['21']) > num(t['11']) && 210 > num(t['12']));
  assert.match(W.tl1.solution.vi, /\*\*210 mA\*\*/); assert.ok(48 > 40); assert.match(W.tl1.solution.vi, /48 V > 40 V.*báo thầy cô/);
  assert.match(W.tl1.solution.vi, /công tắc → ampe kế → bóng đèn/); assert.match(W.tl1.solution.vi, /song song với đèn/);
  assert.match(W.tl2.solution.vi, /\*\*−40\*\*/); assert.match(W.tl2.solution.vi, /Bám vào \*\*tấm P\*\*/); assert.match(W.tl2.solution.vi, /Gọi người lớn tắt máy, rút điện/);
  const pl = els(W.tl2.figure.svg, 'rect', 'plate').map((r) => +r.x + r.width / 2), plus = [...W.tl2.figure.svg.matchAll(/<text ([^>]*)>\+<\/text>/g)].map((m) => +attrs(m[1]).x), P = +attrs(W.tl2.figure.svg.match(/<text ([^>]*)>Tấm P</)[1]).x;
  assert.equal(plus.length, 3); assert.ok(plus.every((x) => x === pl[0] && x === P), 'plate P is the + plate');
});

/* ---------- hình ---------- */
function attrs(s) { return Object.fromEntries([...s.matchAll(/([\w:-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]])); }
function els(svg, tag, cls) { return [...svg.matchAll(new RegExp(`<${tag}\\b([^>]*)>`, 'g'))].map((m) => attrs(m[1])).filter((a) => !cls || a.class === cls); }
/** Ô của bảng: { '<hàng><cột>': chữ tiếng Việt }. */
function entries(svg) { return Object.fromEntries([...svg.matchAll(/data-row="(\d)" data-col="(\d)">(?:<g[^>]*>)?<text[^>]*>([^<]*)</g)].map((m) => [m[1] + m[2], m[3]])); }
/** Đọc các điểm đo của đồ thị ra số, theo hai vạch chia ghi trên mỗi trục (chữ của vạch lệch 7 xuống dưới tâm). */
function readCurve(svg, cls, [x1, x2], [y1, y2]) {
  const t = (s, end) => +attrs(svg.match(new RegExp(`<text ([^>]*text-anchor="${end ? 'end' : 'middle'}"[^>]*)>${s}</text>`))[1])[end ? 'y' : 'x'] - (end ? 7 : 0);
  const n = (s) => num(String(s)), X = (p) => n(x1) + (p - t(x1)) * (n(x2) - n(x1)) / (t(x2) - t(x1)), Y = (p) => n(y1) + (p - t(y1, 1)) * (n(y2) - n(y1)) / (t(y2, 1) - t(y1, 1));
  return els(svg, 'circle', cls + '-point').map((c) => [X(+c.cx), Y(+c.cy)].map((v) => Math.round(v * 1000) / 1000));
}
const FIGS = Object.fromEntries([...ITEMS.map((it) => [it.key, it.question.figure]), ...E.written.map((w) => [w.id, w.figure])].filter((x) => x[1]));

test('14 figures: 400 wide, letters at least 20, nothing off the card, no label on another (vi and en)', () => {
  assert.deepEqual(Object.keys(FIGS), ['q01', 'q04', 'q07', 'q08', 'q09', 'q10', 'q11', 'q14', 'q16', 'q17', 'q20', 'q22', 'tl1', 'tl2']);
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

test('circuit symbols: long thin plate is +, on the + side; no loose wire ends except the two probes of q07', () => {
  for (const [id, lamps, closed, open] of [['q07', 1, 0, 0], ['q08', 2, 0, 1], ['q11', 3, 0, 1], ['q14', 0, 0, 0], ['q17', 1, 1, 0], ['q10', 1, 0, 0]]) {
    const s = FIGS[id].svg, plus = els(s, 'line', 'cell-plus'), minus = els(s, 'line', 'cell-minus'), len = (l) => Math.abs(l.y2 - l.y1);
    assert.equal(plus.length, minus.length, id);
    plus.forEach((p, i) => assert.ok(len(p) > len(minus[i]) && +p['stroke-width'] < +minus[i]['stroke-width'] && +p.x1 < +minus[i].x1, id));
    const signs = (c) => [...s.matchAll(new RegExp(`<text ([^>]*)>\\${c}</text>`, 'g'))].map((m) => +attrs(m[1]).x);
    signs('+').forEach((x, i) => assert.ok(x < +plus[i].x1, id)); signs('−').forEach((x, i) => assert.ok(x > +minus[i].x1, id));
    assert.deepEqual([els(s, 'circle', 'lamp').length, els(s, 'line', 'switch').length, els(s, 'line', 'switch-open').length], [lamps, closed, open], id);
    const round = ['lamp', 'contact', 'probe'].flatMap((c) => els(s, 'circle', c)).map((c) => [+c.cx, +c.cy, +c.r]), boxes = ['box', 'plate'].flatMap((c) => els(s, 'rect', c));
    for (const w of els(s, 'path', 'wire')) for (const part of w.d.split(/(?=M)/)) {
      let x, y, first; for (const [, k, a, b] of part.matchAll(/([MHV])([\d.]+)(?:,([\d.]+))?/g)) { if (k === 'M') { x = +a; y = +b; first = [x, y]; } else if (k === 'H') x = +a; else y = +a; }
      for (const [ex, ey] of [first, [x, y]]) {
        const touch = round.some(([cx, cy, r]) => Math.hypot(ex - cx, ey - cy) <= r + 1) || [...plus, ...minus].some((l) => Math.abs(l.x1 - ex) <= 1 && Math.abs((+l.y1 + +l.y2) / 2 - ey) <= 1) ||
          boxes.some((r) => ex >= +r.x - 1 && ex <= +r.x + +r.width + 1 && ey >= +r.y - 1 && ey <= +r.y + +r.height + 1);
        assert.ok(touch, id + ` loose wire end ${ex},${ey}`);
      }
    }
  }
  assert.equal(els(FIGS.q07.svg, 'circle', 'probe').length, 2); assert.equal(els(FIGS.q07.svg, 'circle', 'stud').length, 4);
});

test('q04: equal threads, equal angles, rods do not touch the balls; tl2: six dust specks between the plates', () => {
  const th = els(FIGS.q04.svg, 'line', 'thread'), rod = els(FIGS.q04.svg, 'rect', 'rod'), ball = els(FIGS.q04.svg, 'circle', 'ball');
  near(Math.hypot(th[0].x2 - th[0].x1, th[0].y2 - th[0].y1), 100, 0.05); near(th[0].x2 - th[0].x1, th[1].x1 - th[1].x2, 0.05); assert.equal(th[0].y2, th[1].y2);
  rod.forEach((r, i) => assert.ok(+ball[i].cx - +ball[i].r - (+r.x + +r.width) >= 10, 'gap ' + i));
  const [p, q] = els(FIGS.tl2.svg, 'rect', 'plate'), d = els(FIGS.tl2.svg, 'circle', 'dust'); assert.equal(d.length, 6);
  assert.ok(d.every((c) => +c.cx > +p.x + +p.width && +c.cx < +q.x));
});

test('no figure or description shows the answer', () => {
  const no = { q01: /electron|mất|lost|dương|positive/, q04: /nhựa|thuỷ tinh|plastic|glass/, q07: /nối với chốt|joined to stud|đèn sáng|lamp (is )?on/, q08: /nối tắt|short/, q09: /nhầm|sai|wrong|mistake/, q10: /cực|pole|dương/, q11: /pin|bóng đèn|công tắc|cell|lamp|switch/,
    q14: /cực|pole|huy chương|medal/, q16: /12 °C|hao phí|waste/, q17: /vôn kế|voltmeter|chốt/, q20: /200|mA|3 V/, q22: /0,6|0\.6|chọn|choose/, tl1: /210|nối tiếp|song song|series|parallel/, tl2: /−40|bám|hút|attract|stick/ };
  assert.deepEqual(Object.keys(no).sort(), Object.keys(FIGS).sort());
  for (const [id, re] of Object.entries(no)) {
    const shown = [...FIGS[id].svg.matchAll(/<text\b[^>]*>([^<]*)</g)].map((m) => m[1]).join(' | ') + ' | ' + FIGS[id].alt.vi + ' | ' + FIGS[id].alt.en;
    assert.doesNotMatch(shown, re, id);
  }
});
