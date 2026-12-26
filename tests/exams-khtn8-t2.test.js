/* Đề "Thi thử tháng 2 · Khoa học tự nhiên 8" (exams/khtn8-t2.js, chương Nhiệt): cấu trúc, điểm, phủ bài và kĩ năng, cân bằng đáp án;
 * tính lại đáp số và phương án sai dạng số từ dữ kiện; đo lại hình từ SVG. Tệp tự nạp đề, không dựa vào mockExams.FILES. */
'use strict';
const assert = require('node:assert/strict');
const { test } = require('node:test');
const { load, pathScripts } = require('./helpers');

const { KL, run } = load({ lessons: true, exams: [], now: '2027-02-15T20:00:00' });
run('exams/khtn8-t2.js');
pathScripts().forEach(run);
const M = KL.mockExams, E = M.get('khtn8-t2'), ITEMS = M.items(E);
const Q = Object.fromEntries(ITEMS.map((it) => [it.key, it.question]));
const W = Object.fromEntries(E.written.map((w) => [w.id, w]));
const LESSONS = ['p8-thermal-energy', 'p8-heat-transfer', 'p8-thermal-expansion', 'p8-bath-mix'];
/** Kĩ năng của từng câu: bảng này để nối vào tags 'exam:khtn8-t2' của js/skill-map.js. */
const SKILL = { q01: 'p8-te-internal', q02: 'p8-te-internal', q03: 'p8-te-internal', q04: 'p8-te-measure', q05: 'p8-te-measure', q06: 'p8-te-measure',
  q07: 'p8-ht-ways', q08: 'p8-ht-ways', q09: 'p8-ht-ways', q10: 'p8-ht-use', q11: 'p8-ht-use', q12: 'p8-ht-use',
  q13: 'p8-tx-rule', q14: 'p8-tx-rule', q15: 'p8-tx-rule', q16: 'p8-tx-use', q17: 'p8-tx-use', q18: 'p8-bm-balance',
  q19: 'p8-bm-balance', q20: 'p8-bm-balance', q21: 'p8-bm-real', q22: 'p8-bm-real' };

const near = (a, b, tol, msg) => assert.ok(Math.abs(a - b) <= (tol || 1e-9), (msg || '') + ` ${a} ≈ ${b}`);
const num = (s) => +s.replace(/(\d) (?=\d{3})/g, '$1').replace(/(\d),(?=\d)/, '$1.').replace('−', '-').match(/-?\d+(?:\.\d+)?/)[0];
const right = (id, lang) => Q[id].options.find((o) => o.correct).text[lang || 'vi'];
const texts = (id, lang) => [...Q[id].options.map((o) => o.text[lang || 'vi'])];
/** Đúng một phương án thoả điều kiện, và đó là đáp án. */
const only = (id, ok) => Q[id].options.forEach((o) => assert.equal(!!ok(o.text.vi), o.correct === true, id + ' ' + o.text.vi));
/** Các phương án (theo thứ tự) đúng bằng danh sách số; đáp án là số thứ nhất của right. */
const numbers = (id, list, ans) => { assert.deepEqual(texts(id).map(num), list, id); assert.equal(num(right(id)), ans, id); };

/* ---------- khung ---------- */
test('khtn8-t2: 22 questions in 4 parts, 2 written problems, 45 minutes, 7 + 3 points', () => {
  assert.deepEqual(Array.from(M.validate(E)), []);
  assert.deepEqual([E.course, E.grade, E.month, E.minutes], ['khtn8', 8, 2, 45]); assert.ok(!E.final);
  assert.deepEqual([...E.groups.map((g) => g.items.length)], [6, 6, 5, 5]);
  assert.deepEqual([...ITEMS.map((it) => it.key)], Array.from({ length: 22 }, (_, i) => 'q' + String(i + 1).padStart(2, '0')));
  assert.deepEqual(JSON.parse(JSON.stringify(M.points(E))), { written: 3, mcq: 7 });
  assert.deepEqual([...E.written.map((w) => w.points)], [1.5, 1.5]);
  for (const w of E.written) {
    const vi = [...w.solution.vi.matchAll(/\((\d+,\d+) điểm\)/g)].map((m) => +m[1].replace(',', '.')), en = [...w.solution.en.matchAll(/\((\d+\.\d+) pts\)/g)].map((m) => +m[1]);
    near(vi.reduce((a, b) => a + b, 0), w.points, 1e-9, w.id); assert.deepEqual(en, vi, w.id);
    assert.match(w.solution.vi, /Tự chấm:/); assert.match(w.solution.en, /Mark yourself:/);
  }
  assert.equal(M.status({ mock: {} }, E, new Date('2027-01-31T23:59:00')), 'locked');
  assert.equal(M.status({ mock: {} }, E, new Date('2027-02-01T00:00:00')), 'new');
});

test('the 4 lessons and all their skills are covered, each question with a skill of its lesson', () => {
  assert.deepEqual([...new Set(ITEMS.map((it) => it.question.review))].sort(), [...LESSONS].sort());
  for (const w of E.written) assert.ok(LESSONS.includes(w.review), w.id);
  const kinds = new Set(ITEMS.map((it) => it.question.kind));
  for (const k of ['compute', 'explain', 'find-error', 'what-if', 'real-world', 'connect']) assert.ok(kinds.has(k), k);
  const tags = KL.skillMap.tags['exam:khtn8-t2'];
  assert.deepEqual(Object.keys(SKILL), [...ITEMS.map((it) => it.key)]);
  for (const it of ITEMS) {
    const s = KL.today.skill(SKILL[it.key]);
    assert.ok(s, it.key + ' ' + SKILL[it.key]); assert.equal(s.lesson, it.question.review, it.key);
    if (tags) assert.equal(tags[it.key], SKILL[it.key], it.key);   // kiểm khi điều phối đã nối tags
  }
  const skills = ['p8-te-internal', 'p8-te-measure', 'p8-ht-ways', 'p8-ht-use', 'p8-tx-rule', 'p8-tx-use', 'p8-bm-balance', 'p8-bm-real'];
  for (const s of skills) assert.ok(Object.values(SKILL).filter((x) => x === s).length >= 2, s);
});

test('answers are balanced: 5 or 6 in each position; the right one is rarely the only longest or only shortest', () => {
  const at = [0, 0, 0, 0];
  for (const it of ITEMS) {
    assert.equal(it.question.options.length, 4, it.key);
    at[it.question.options.findIndex((o) => o.correct)]++;
  }
  assert.deepEqual(at, [5, 5, 6, 6]);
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

/** Nhiệt độ cân bằng khi bỏ qua hao phí. */
const mix = (m1, t1, m2, t2) => (m1 * t1 + m2 * t2) / (m1 + m2);

/* ---------- Phần 1: Năng lượng nhiệt, nội năng ---------- */
test('q01–q06: spreading time, internal energy, energy table', () => {
  const t = entries(Q.q01.figure.svg), time = Object.fromEntries([1, 2, 3].map((r) => [t[r + '0'], num(t[r + '1'])]));
  assert.deepEqual(time, { A: 90, B: 40, C: 150 });
  const cold = Object.keys(time).sort((a, b) => time[b] - time[a]); assert.equal(right('q01'), cold.join(', ')); assert.ok(texts('q01').includes([...cold].reverse().join(', ')));
  only('q02', (s) => /canh đang nóng/.test(s)); only('q03', (s) => /chậm hơn, nội năng giảm/.test(s));
  const h = entries(Q.q04.figure.svg), J = [1, 2, 3, 4].map((r) => num(h[r + '0'])), C = [1, 2, 3].map((r) => num(h[r + '1'])), per = (J[1] - J[0]) / (C[1] - C[0]);
  assert.deepEqual(J, [0, 10500, 21000, 29400]); assert.equal(per, 2100); assert.equal((J[2] - J[0]) / (C[2] - C[0]), per); assert.equal(h['41'], '?');
  const rise = J[3] / per; numbers('q04', [rise, C[2] + (C[1] - C[0]), C[2] + rise, C[0] + rise], 36);
  only('q05', (s) => /là nhiệt độ/.test(s) && /jun/.test(s));
  // q06: cùng 45 °C và 38 °C, đổi lượng nước hoặc nhiệt độ đầu thì kết luận đảo ngược
  const E1 = (m, t0, t1) => m * (t1 - t0); assert.ok(E1(1, 20, 45) > E1(1, 20, 38) && E1(1, 20, 45) < E1(2, 20, 38) && E1(1, 40, 45) < E1(1, 20, 38));
  only('q06', (s) => /Lượng nước/.test(s) && /nhiệt độ lúc đầu/.test(s));
});

/* ---------- Phần 2: Sự truyền nhiệt ---------- */
test('q07–q12: convection, radiation, conduction, burns', () => {
  const s = Q.q07.figure.svg, [c] = els(s, 'rect', 'candle'), cx = +c.x + c.width / 2, [e] = els(s, 'circle', 'ember');
  assert.ok(cx > 96 && cx < 144, 'the candle is under tube A'); assert.ok(+e.cx > 256 && +e.cx < 304 && +e.cy < 62, 'the smoke starts above tube B');
  only('q07', (x) => x === 'Xuống ống B, sang ngang rồi lên ống A'); assert.equal(right('q08'), 'Bằng bức xạ nhiệt'); assert.match(right('q09'), /ở lại phía trên.*dẫn nhiệt kém/);
  const g = { M: readCurve(Q.q10.figure.svg, 'graph-m', [0, 30], [20, 80]), N: readCurve(Q.q10.figure.svg, 'graph-n', [0, 30], [20, 80]) };
  assert.deepEqual(g, { M: [[0, 80], [10, 71], [20, 64], [30, 58]], N: [[0, 80], [10, 58], [20, 45], [30, 38]] });
  for (const k of ['M', 'N']) { const d = g[k].slice(1).map((p, i) => g[k][i][1] - p[1]); assert.ok(d[0] > d[1] && d[1] > d[2], k + ' cools more and more slowly'); }
  const slow = g.M[3][1] > g.N[3][1] ? 'M' : 'N'; only('q10', (x) => x === `Đường ${slow}, vì nước nguội chậm hơn`);
  assert.equal(right('q11'), 'Thùng xe màu trắng, ống màu đen'); assert.match(right('q12'), /Báo người lớn, xả nước mát khoảng 20 phút/); assert.match(Q.q12.explain.vi, /Không chườm đá/);
});

/* ---------- Phần 3: Sự nở vì nhiệt ---------- */
test('q13–q17: extra length, expanding gas, water at 4 °C, bridge gap, cracked glass', () => {
  numbers('q13', [5, 5 * 25 / 10, 5 + (25 - 10), 5 / (25 / 10)], 12.5);
  only('q14', (s) => /^Đi ra xa bình, sau đó đi về phía bình$/.test(s));
  const rho = { 1: 0.9999, 4: 0.99997, 9: 0.99978 };   // g/cm³, số liệu thật
  assert.ok(1 / rho[1] > 1 / rho[4] && 1 / rho[9] > 1 / rho[4]); assert.equal(right('q15'), 'Cả hai bình cùng dâng lên');
  const gap = els(Q.q16.figure.svg, 'line', 'gap').map((l) => (l.x2 - l.x1) / 1.5); near(gap[0], 44, 1e-6); near(gap[1], 18, 1e-6);
  only('q16', (s) => s === `Hình ${gap[0] < gap[1] ? 1 : 2}, vì nhịp cầu dài ra`); assert.match(right('q17'), /^Mặt trong nở ra trước/);
});

/* ---------- Phần 4: Pha nước ---------- */
test('q18–q22: mixing hot and cold water', () => {
  numbers('q18', [(64 + 24) / 2, 64 - 24, mix(3, 64, 5, 24), mix(5, 64, 3, 24)], 49);
  for (const hot of [60, 80, 95]) { const cold = (7 * 35 - 2 * hot) / 5; near(mix(2, hot, 5, cold), 35); near(mix(4, hot, 10, cold), 35); }   // cặp nhiệt độ nào cũng cho 35
  assert.deepEqual(texts('q19').slice(0, 3).map(num), [35, 70, 17.5]); assert.equal(right('q19'), 'Vẫn là 35 °C');
  const m = 14 * (36 - 22) / (92 - 36); near(mix(14, 22, m, 92), 36); numbers('q20', [14 + m, 14 * (92 - 36) / (36 - 22), m, 14], 3.5);
  assert.ok(48 > 46); assert.match(right('q21'), /chưa khuấy đều.*đo sai/);
  const s = [...Q.q22.figure.svg.matchAll(/class="vi"[^>]*>([^<]*)</g)].map((x) => x[1]), at = (re) => s.findIndex((x) => re.test(x)) + 1;
  assert.equal(right('q22'), [/nước lạnh/, /nước nóng/, /Khuấy/, /nhiệt kế/].map(at).join(' → '));
});

test('written problems: answers recomputed; safety advice kept', () => {
  const m = 12 * (42 - 26) / (90 - 42), x = (12 + m) * (42 - 39) / (90 - 42); assert.equal(m, 4); assert.equal(x, 1);
  near(mix(12, 26, m, 90), 42); near(mix(12 + m, 39, x, 90), 42);
  assert.match(W.tl1.solution.vi, /m = \*\*4 L\*\*/); assert.match(W.tl1.solution.vi, /x = \*\*1 L\*\*/); assert.match(W.tl1.solution.vi, /chỉ người lớn rót nước nóng/);
  // tl2: tiếp điểm nằm dưới băng kép ⇒ ngắt mạch phải cong lên ⇒ thanh dưới ở phía ngoài, nở nhiều hơn
  const s = W.tl2.figure.svg, [a] = els(s, 'rect', 'strip-x'), [b] = els(s, 'rect', 'strip-y'), tip = +els(s, 'path', 'contact')[0].d.match(/L270,(\d+)/)[1];
  assert.equal(+a.y + +a.height, +b.y); near(+b.y + +b.height, tip, 1.5, 'the strip rests on the contact'); assert.ok(tip > +a.y);
  assert.match(W.tl2.solution.vi, /cong \*\*lên\*\*/); assert.match(W.tl2.solution.vi, /\*\*Thanh Y\*\* nở nhiều hơn/); assert.match(W.tl2.solution.vi, /chỉ người lớn được dùng/);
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

test('10 figures: 400 wide, letters at least 20, nothing off the card, no label on another (vi and en)', () => {
  assert.deepEqual(Object.keys(FIGS), ['q01', 'q04', 'q07', 'q10', 'q14', 'q15', 'q16', 'q20', 'q22', 'tl2']);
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

test('figures are to scale: temperature line, bridge gap; the drop sits in the tube; both flasks start at one mark', () => {
  const x = els(FIGS.q20.svg, 'circle', 'mark').map((c) => +c.cx); near((x[1] - x[0]) / (x[2] - x[0]), (36 - 22) / (92 - 22), 1e-6);
  const d = els(FIGS.q16.svg, 'rect', 'deck').map((r) => [+r.x, +r.x + +r.width]), g = els(FIGS.q16.svg, 'line', 'gap');
  [0, 1].forEach((i) => { near(d[2 * i][1], +g[i].x1, 0.01); near(d[2 * i + 1][0], +g[i].x2, 0.01); }); assert.equal(d[0][0], d[2][0]); assert.equal(d[1][1], d[3][1]);
  const [t] = els(FIGS.q14.svg, 'rect', 'tube'), [p] = els(FIGS.q14.svg, 'rect', 'drop'); assert.ok(+p.x > +t.x && +p.x + +p.width < +t.x + +t.width && +p.y >= +t.y && +p.y + +p.height <= +t.y + +t.height);
  const m = els(FIGS.q15.svg, 'line', 'mark'); assert.equal(m.length, 2); assert.equal(m[0].y1, m[1].y1);
  assert.equal(els(FIGS.q22.svg, 'rect', 'step').length, 4);
});

test('no figure or description shows the answer', () => {
  const no = { q01: /nóng|lạnh|°C|warm|cool|hot/, q04: /36 °C|2 100/, q07: /khói|smoke|đối lưu|convection/, q10: /gỗ|nhôm|wood|alumin/i, q14: /nở|đẩy|expand|push|tay|hand/, q15: /dâng|hạ|nở|rise|fall|expand/, q16: /nóng|rét|hot\b|cold/,
    q20: /3,5|3\.5/, q22: /→|thứ tự|order/, tl2: /cong|nở|bend|expand/ };
  assert.deepEqual(Object.keys(no).sort(), Object.keys(FIGS).sort());
  for (const [id, re] of Object.entries(no)) {
    const shown = [...FIGS[id].svg.matchAll(/<text\b[^>]*>([^<]*)</g)].map((m) => m[1]).join(' | ') + ' | ' + FIGS[id].alt.vi + ' | ' + FIGS[id].alt.en;
    assert.doesNotMatch(shown, re, id);
  }
});
