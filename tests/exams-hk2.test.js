/* Đề "Ôn cuối năm" (cuối học kỳ 2): exams/toan3-hk2.js (20 câu, 35 phút) và exams/toan7-hk2.js (25 câu + 3 bài tự luận, 60 phút).
 * Kiểm: validate sạch, số câu, đúng một đáp án đúng, link "Xem lại bài" trỏ bài có thật cùng lớp, đề cuối năm là hàng riêng
 * (đề tháng không đổi), đo lại mọi hình (kim đồng hồ, tỉ lệ cạnh, ô bảng, bi, vòng quay, góc tam giác, trọng tâm, HB : HC)
 * và tính lại đáp án đúng. */
'use strict';
const assert = require('node:assert/strict');
const { test } = require('node:test');
const { load } = require('./helpers');

const { KL } = load({ lessons: true, exams: true, now: '2027-04-30T20:00:00' });
const M = KL.mockExams;
const ID3 = 'toan3-hk2', ID7 = 'toan7-hk2';

function q(examId, id) {
  const it = M.items(M.get(examId)).find((x) => x.key === id);
  assert.ok(it, examId + ' ' + id);
  return it.question;
}
function right(question) { return question.options.find((o) => o.correct).text.vi; }
function attributes(source) {
  return Object.fromEntries(Array.from(source.matchAll(/([\w:-]+)\s*=\s*(["'])(.*?)\2/g), ([, name, , value]) => [name, value]));
}
function els(svg, tag, cls) {
  return Array.from(svg.matchAll(new RegExp(`<${tag}\\b([^>]*)>`, 'g')), ([, a]) => attributes(a))
    .filter((e) => !cls || (e.class || '').split(' ').includes(cls));
}
function labels(svg) {   // Vietnamese (or single-language) labels
  return Array.from(svg.matchAll(/<text\b([^>]*)>([\s\S]*?)<\/text>/g)).filter(([, a]) => !/class="en"/.test(a)).map(([, , t]) => t.trim());
}
function pts(s) { return s.trim().split(/\s+/).map((p) => p.split(',').map(Number)); }
function dist(P, Q) { return Math.hypot(P[0] - Q[0], P[1] - Q[1]); }
function angleAt(V, P, Q) {
  const a = [P[0] - V[0], P[1] - V[1]], b = [Q[0] - V[0], Q[1] - V[1]];
  return Math.acos((a[0] * b[0] + a[1] * b[1]) / (Math.hypot(...a) * Math.hypot(...b))) * 180 / Math.PI;
}
const near = (a, b, tol, msg) => assert.ok(Math.abs(a - b) <= (tol || 0.01), (msg || '') + ` ${a} ≈ ${b}`);

/* ---------- khung ---------- */
test('both end-of-year tests validate and have the right size, time and points', () => {
  const e3 = M.get(ID3), e7 = M.get(ID7);
  assert.deepEqual(Array.from(M.validate(e3)), []);
  assert.deepEqual(Array.from(M.validate(e7)), []);
  assert.equal(M.items(e3).length, 20); assert.equal((e3.written || []).length, 0); assert.equal(e3.minutes, 35);
  assert.equal(M.items(e7).length, 25); assert.equal(e7.written.length, 3); assert.equal(e7.minutes, 60);
  assert.deepEqual(JSON.parse(JSON.stringify(M.points(e7))), { written: 3, mcq: 7 });
  for (const e of [e3, e7]) {
    assert.equal(e.final, true); assert.equal(e.month, 5);
    assert.ok(M.FILES.includes(e.id), e.id + ' is loaded by the app');
    for (const it of M.items(e)) assert.equal(it.question.options.filter((o) => o.correct === true).length, 1, it.key);
  }
  assert.equal(M.items(e3).filter((it) => it.question.figure).length, 7, 'grade 3: 7 of 20 questions have a picture');
  assert.equal(M.items(e7).filter((it) => it.question.figure).length + e7.written.filter((w) => w.figure).length, 9);
});

test('the correct option starts without "Đúng rồi!", "Chính xác!" or "Correct!" (the app shows its own heading)', () => {
  for (const id of [ID3, ID7]) for (const it of M.items(M.get(id))) {
    const fb = it.question.options.find((o) => o.correct).feedback;
    assert.doesNotMatch(fb.vi, /^(Đúng rồi!|Chính xác!)/, it.key);
    assert.doesNotMatch(fb.en, /^Correct!/, it.key);
  }
  assert.doesNotMatch(JSON.stringify(M.get(ID7)), /lũy/, 'write "luỹ thừa"');
});

test('"Xem lại bài": every question and written problem links a real lesson of the same grade', () => {
  for (const id of [ID3, ID7]) {
    const e = M.get(id);
    for (const it of M.items(e)) {
      assert.ok(it.question.review, it.key + ' has a review link');
      assert.ok(KL.nodes[it.review] && KL.lessons[it.review], it.key + ' -> ' + it.review);
      assert.equal(KL.nodes[it.review].grade, e.grade, it.key);
    }
    for (const w of e.written || []) assert.ok(KL.nodes[w.review] && KL.nodes[w.review].grade === 7, w.id + ' -> ' + w.review);
  }
  const linked = (id) => [...new Set(M.items(M.get(id)).map((it) => it.review))].sort();
  assert.deepEqual(linked(ID3), ['m3-chance', 'm3-clock', 'm3-data-tables', 'm3-money', 'm3-muldiv-100000', 'm3-numbers-10000',
    'm3-numbers-100000', 'm3-ops-10000', 'm3-ops-100000', 'm3-perimeter-area', 'm3-roman']);
  assert.deepEqual(linked(ID7), ['m7-algebraic-expressions', 'm7-geo-real', 'm7-polynomial', 'm7-polynomial-division', 'm7-polynomial-operations',
    'm7-prisms', 'm7-probability', 'm7-proportion', 'm7-proportional', 'm7-triangle-medians-bisectors', 'm7-triangle-perpendicular-altitudes', 'm7-triangle-sides']);
});

test('"Ôn cuối năm" is its own row after May; the five monthly rows are unchanged', () => {
  for (const course of ['toan3', 'tnxh3', 'toan7', 'khtn7']) {
    const rows = M.forCourse(course);
    assert.deepEqual([...rows.map((r) => r.month)], [1, 2, 3, 4, 5]);
    assert.deepEqual([...rows.map((r) => r.exam && r.exam.id)], [1, 2, 3, 4, 5].map((m) => course + '-t' + m));
  }
  assert.deepEqual(JSON.parse(JSON.stringify(M.finals('toan3').map((r) => [r.exam.id, r.final, r.month]))), [['toan3-ghk2', true, 3], [ID3, true, 5]]);
  assert.deepEqual(JSON.parse(JSON.stringify(M.finals('toan7').map((r) => r.exam.id))), ['toan7-ghk2', ID7]);
  assert.deepEqual(JSON.parse(JSON.stringify(M.finals('tnxh3').map((r) => [r.exam.id, r.final, r.month]))), [['tnxh3-ghk2', true, 3], ['tnxh3-hk2', true, 5]]);
  assert.deepEqual(JSON.parse(JSON.stringify(M.finals('khtn7').map((r) => [r.exam.id, r.final, r.month]))), [['khtn7-ghk2', true, 3], ['khtn7-hk2', true, 5]]);
  assert.equal(M.finals('toan7')[1].scope, M.get(ID7).scope);
  assert.equal(M.finals('toan7')[0].mid, true);
});

test('the end-of-year tests open with May (1/5/2027); parents can open them early', () => {
  const e = M.get(ID3), p = { mock: {} };
  assert.equal(M.unlockDate(e).getTime(), new Date(2027, 4, 1).getTime());
  assert.equal(M.status(p, e, new Date('2027-04-30T23:59:00')), 'locked');
  assert.equal(M.status(p, e, new Date('2027-05-01T00:00:00')), 'new');
  p.mock.early = true;
  assert.equal(M.status(p, e, new Date('2027-01-15T08:00:00')), 'new');
});

test('validate: "final" must be true when set; a written figure is checked like a question figure', () => {
  const e = JSON.parse(JSON.stringify(M.get(ID7)));
  e.final = 'yes';
  e.written[2].figure.svg = '<svg><script>x</script></svg>';
  const errs = M.validate(e);
  assert.ok(errs.some((x) => /final/.test(x)), JSON.stringify(errs));
  assert.ok(errs.some((x) => /written\[2\]\.figure\.svg/.test(x)), JSON.stringify(errs));
});

/* ---------- Toán 3: hình và đáp án ---------- */
test('toan3-hk2 q12: the clock shows 8:45 (hour hand 262.5°, minute hand 270°)', () => {
  const svg = q(ID3, 'q12').figure.svg;
  const deg = (l) => (Math.atan2(l.x2 - l.x1, -(l.y2 - l.y1)) * 180 / Math.PI + 360) % 360;
  const [h] = els(svg, 'line', 'hand-hour').map((l) => ({ x1: +l.x1, y1: +l.y1, x2: +l.x2, y2: +l.y2 }));
  const [m] = els(svg, 'line', 'hand-minute').map((l) => ({ x1: +l.x1, y1: +l.y1, x2: +l.x2, y2: +l.y2 }));
  near(deg(h), 8 * 30 + 45 * 0.5, 0.1, 'hour hand'); near(deg(m), 45 * 6, 0.1, 'minute hand');
  assert.equal(right(q(ID3, 'q12')), '8 giờ 45 phút');
});

test('toan3-hk2 q03, q05: the rectangle is 9 by 5 grid squares; the card is 12 × 7 with a 4 cm square cut out', () => {
  const s3 = q(ID3, 'q03').figure.svg, r = els(s3, 'rect', 'shape')[0];
  const xs = [...new Set(els(s3, 'line').map((l) => +l.x1).filter((x, i, a) => true))].sort((a, b) => a - b);
  const cell = xs[1] - xs[0];
  near(+r.width / cell, 9); near(+r.height / cell, 5);
  assert.ok(xs.includes(+r.x) && xs.includes(+r.x + +r.width), 'the rectangle sits on the grid');
  assert.deepEqual(labels(s3).filter((t) => /cm/.test(t)).sort(), ['5 cm', '9 cm']);
  assert.equal(right(q(ID3, 'q03')), (9 + 5) * 2 + ' cm');
  const s5 = q(ID3, 'q05').figure.svg, P = pts(els(s5, 'polygon', 'card-left')[0].points), cut = els(s5, 'rect', 'cut')[0];
  const W = Math.max(...P.map((p) => p[0])) - Math.min(...P.map((p) => p[0])), H = Math.max(...P.map((p) => p[1])) - Math.min(...P.map((p) => p[1]));
  near(W / +cut.width, 12 / 4); near(H / +cut.height, 7 / 4); assert.equal(+cut.width, +cut.height);
  assert.equal(+cut.x + +cut.width, Math.max(...P.map((p) => p[0])), 'cut at the right'); assert.equal(+cut.y + +cut.height, Math.max(...P.map((p) => p[1])), 'cut at the bottom');
  assert.equal(right(q(ID3, 'q05')), 12 * 7 - 4 * 4 + ' cm²');
});

test('toan3-hk2 q18, q19: table cells give the answers; q20 box has only 5 red marbles; q14 tag and note', () => {
  const cells = (id) => Array.from(q(ID3, id).figure.svg.matchAll(/<g class="cell" data-col="(\d)">[\s\S]*?<text[^>]*>(\d+)<\/text>/g)).map((m) => [+m[1], +m[2]]);
  const trees = cells('q18'), books = cells('q19');
  assert.deepEqual(trees, [[1, 18], [2, 25], [3, 21], [4, 16]]);
  assert.deepEqual(books, [[1, 24], [2, 30], [3, 19], [4, 22]]);
  const most = trees.reduce((a, b) => (b[1] > a[1] ? b : a));
  assert.equal(right(q(ID3, 'q18')), 'Tổ ' + most[0]);
  assert.equal(right(q(ID3, 'q19')), books[0][1] + books[2][1] - books[1][1] + ' quyển');
  const marbles = els(q(ID3, 'q20').figure.svg, 'circle', 'marble');
  assert.equal(marbles.length, 5); assert.ok(marbles.every((m) => m['data-color'] === 'red'));
  assert.equal(right(q(ID3, 'q20')), 'Không thể xảy ra');
  const l14 = labels(q(ID3, 'q14').figure.svg);
  assert.ok(l14.includes('36 000') && l14.includes('50 000'));
  assert.equal(right(q(ID3, 'q14')), '14 000 đồng');
});

test('toan3-hk2: the other answers recomputed', () => {
  const fmt = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  assert.equal(right(q(ID3, 'q06')), String(3450 + 2780));
  assert.equal(right(q(ID3, 'q07')), String(6318 / 3));
  assert.equal(right(q(ID3, 'q10')), fmt(52400 - 18700));
  assert.equal(right(q(ID3, 'q11')), fmt(24500 + (24500 - 3800)) + ' áo');
  assert.equal(right(q(ID3, 'q16')), fmt(12405 * 4));
  assert.equal(right(q(ID3, 'q17')), 14400 / 6 * 2 + ' cái bánh');
  assert.match(right(q(ID3, 'q15')), new RegExp(String(15020 / 5) + '$'));
  assert.equal(right(q(ID3, 'q09')), fmt(Math.max(48920, 49015, 48999, 49102)));
  assert.equal(right(q(ID3, 'q02')), String(Math.round(4760 / 100) * 100));
  // q13: 28/5 is a Tuesday (as in 2024), so 1/6 of the same year is a Saturday
  const d = new Date(2024, 4, 28); assert.equal(d.getDay(), 2); d.setDate(d.getDate() + 4); assert.equal(d.getDay(), 6);
  assert.equal(right(q(ID3, 'q13')), 'Thứ Bảy');
});

/* ---------- Toán 7: hình và đáp án ---------- */
test('toan7-hk2 q14: the spinner has 8 equal sectors, 3 of them prizes', () => {
  const sec = els(q(ID7, 'q14').figure.svg, 'path', 'sector');
  assert.equal(sec.length, 8);
  assert.equal(sec.filter((s) => s['data-prize'] === '1').length, 3);
  assert.equal(right(q(ID7, 'q14')), (8 - 3) + '/8');
});

test('toan7-hk2 q15 and written 3: triangles are drawn with the marked angles', () => {
  const tri = (svg) => { const [A, B, C] = pts(els(svg, 'polygon', 'tri')[0].points); return { A, B, C }; };
  const t = tri(q(ID7, 'q15').figure.svg);
  near(angleAt(t.A, t.B, t.C), 80, 0.2, '∠A'); near(angleAt(t.B, t.A, t.C), 60, 0.2, '∠B'); near(angleAt(t.C, t.A, t.B), 40, 0.2, '∠C');
  assert.equal(t.B[1], t.C[1], 'BC is horizontal');
  const sides = { BC: dist(t.B, t.C), AC: dist(t.A, t.C), AB: dist(t.A, t.B) };
  assert.equal(right(q(ID7, 'q15')), Object.keys(sides).reduce((a, b) => (sides[b] > sides[a] ? b : a)));
  assert.deepEqual(labels(q(ID7, 'q15').figure.svg).filter((x) => /°/.test(x)).sort(), ['40°', '60°', '80°']);
  const w = M.get(ID7).written[2], u = tri(w.figure.svg);
  near(angleAt(u.B, u.A, u.C), 70, 0.2, '∠B'); near(angleAt(u.C, u.A, u.B), 50, 0.2, '∠C');
  assert.deepEqual(labels(w.figure.svg).filter((x) => /°/.test(x)).sort(), ['50°', '70°'], '∠A is not given');
  assert.ok(dist(u.A, u.B) < dist(u.B, u.C) && dist(u.B, u.C) < dist(u.A, u.C), 'AB < BC < AC as the solution says');
});

test('toan7-hk2 q17: G is on the median AM with AG = 2/3 AM; M is the midpoint of BC', () => {
  const svg = q(ID7, 'q17').figure.svg, [A, B, C] = pts(els(svg, 'polygon', 'tri')[0].points), g = els(svg, 'circle', 'centroid')[0], G = [+g.cx, +g.cy];
  const Mid = [(B[0] + C[0]) / 2, (B[1] + C[1]) / 2];
  near(dist(A, G) / dist(A, Mid), 2 / 3, 0.005); near(dist(A, G) + dist(G, Mid), dist(A, Mid), 0.05, 'G on AM');
  assert.equal(els(svg, 'line', 'tick').length, 2, 'MB = MC marks');
  assert.equal(right(q(ID7, 'q17')), 12 * 2 / 3 + ' cm');
});

test('toan7-hk2 q18: AH ⊥ d, HB : HC = 4 : 7 on the same side, and AH < AB < AC', () => {
  const svg = q(ID7, 'q18').figure.svg, lines = els(svg, 'line').map((l) => ({ ...l, P: [+l.x1, +l.y1], Q: [+l.x2, +l.y2] }));
  const AH = lines.find((l) => l.stroke === '#dc2626'), AB = lines.find((l) => l.stroke === '#15803d'), AC = lines.find((l) => l.stroke === '#7c3aed');
  const H = AH.Q, B = AB.Q, Cc = AC.Q;
  assert.equal(AH.P[0], H[0], 'AH is vertical'); assert.equal(B[1], H[1]); assert.equal(Cc[1], H[1]);
  near((B[0] - H[0]) / (Cc[0] - H[0]), 4 / 7, 0.001); assert.ok(B[0] > H[0]);
  assert.ok(dist(AH.P, H) < dist(AB.P, B) && dist(AB.P, B) < dist(AC.P, Cc));
  assert.equal(right(q(ID7, 'q18')), 'AH < AB < AC');
});

test('toan7-hk2 q21–q23: cube, cuboid and prism are drawn to their measures with 3 dashed hidden edges', () => {
  const front = (svg, fill) => pts((svg.match(new RegExp('<polygon points="([^"]+)" fill="' + fill + '"')) || [])[1]);
  const box = (svg) => { const F = front(svg, '#dbeafe'); return { w: Math.abs(F[1][0] - F[0][0]), h: Math.abs(F[2][1] - F[1][1]) }; };
  const dashed = (svg) => (svg.match(/<g class="hidden-edges">([\s\S]*?)<\/g>/)[1].match(/stroke-dasharray/g) || []).length;
  const c = box(q(ID7, 'q21').figure.svg); assert.equal(c.w, c.h, 'cube front face is a square');
  const b = box(q(ID7, 'q22').figure.svg); near(b.w / b.h, 8 / 4);
  for (const id of ['q21', 'q22', 'q23']) assert.equal(dashed(q(ID7, id).figure.svg), 3, id);
  const [P, Q, R] = front(q(ID7, 'q23').figure.svg, '#fef3c7');
  near(angleAt(P, Q, R), 90, 0.01); near(dist(P, Q) / dist(P, R), 2 / 1.5); near(dist(Q, R) / dist(P, Q), 2.5 / 2);
  assert.equal(right(q(ID7, 'q21')), 5 ** 3 + ' cm³');
  assert.equal(right(q(ID7, 'q22')), 2 * (8 + 5) * 4 + ' cm²');
  assert.equal(right(q(ID7, 'q23')), (2 + 1.5 + 2.5) * 3 + ' m²');
  assert.equal(right(q(ID7, 'q24')), 60 * 40 * (50 - 35) / 1000 + ' l');
});

test('toan7-hk2: the other answers and the written solutions recomputed', () => {
  assert.equal(right(q(ID7, 'q01')), String(6 * 5 / 15));
  assert.equal(right(q(ID7, 'q03')), 'x = ' + 3 * 32 / 8 + '; y = ' + 5 * 32 / 8);
  assert.match(right(q(ID7, 'q04')), new RegExp('y = ' + 4 * 6 / 8 + '$'));
  assert.equal(right(q(ID7, 'q05')), 6 * 8 / 4 + ' giờ');
  assert.equal(right(q(ID7, 'q06')), String(3 * 4 - 2 * -1));
  assert.equal(right(q(ID7, 'q08')), '−' + 6 / 2);
  assert.equal(right(q(ID7, 'q13')), '2/5');
  const [tl1, tl2] = M.get(ID7).written;
  const k = 180 / (4 + 5 + 6);
  assert.match(tl1.solution.vi, new RegExp(`lớp 7A trồng ${4 * k} cây, lớp 7B trồng ${5 * k} cây, lớp 7C trồng ${6 * k} cây`));
  assert.match(tl2.solution.vi, /= 4x − 8/); assert.match(tl2.solution.vi, /x = 2/);
  for (const w of M.get(ID7).written) {
    const sum = Array.from(w.solution.vi.matchAll(/\((\d+),(\d+) điểm\)/g)).reduce((s, m) => s + Number(m[1] + '.' + m[2]), 0);
    near(sum, w.points, 1e-9, w.id + ' step points add up');
  }
});

test("final: 'mid' (Ôn giữa học kỳ 2) hợp lệ, xếp trước Ôn cuối năm", () => {
  const e = JSON.parse(JSON.stringify(M.get(ID7)));
  e.final = 'mid'; e.month = 3;
  assert.equal(M.validate(e).filter((x) => /final/.test(x)).length, 0);
});

/* ---------- Ôn giữa học kỳ 2 (LO-37, LO-38): đáp số tính lại ---------- */
test('Ôn giữa học kỳ 2: đúng một đáp án, review là bài HK2 cùng lớp, đáp số Toán tính lại được', () => {
  for (const id of ['toan3-ghk2', 'tnxh3-ghk2', 'toan7-ghk2', 'khtn7-ghk2']) {
    const e = M.get(id);
    assert.equal(e.final, 'mid'); assert.equal(e.month, 3);
    assert.equal(M.validate(e).length, 0, id);
    M.items(e).forEach((it) => {
      assert.equal(it.question.options.filter((o) => o.correct).length, 1, id + '/' + it.key);
      if (it.review) assert.equal(KL.nodes[it.review].grade, e.grade, id + '/' + it.key);
    });
  }
  const right = (id, n) => M.items(M.get(id))[n - 1].question.options.find((o) => o.correct).text.vi;
  assert.match(right('toan3-ghk2', 14), new RegExp(String(4638 + 2594).replace(/(\d)(\d{3})$/, '$1 $2')));
  assert.match(right('toan3-ghk2', 15), new RegExp(String(8304 - 3758).replace(/(\d)(\d{3})$/, '$1 $2')));
  assert.match(right('toan3-ghk2', 16), new RegExp(String(1408 * 6).replace(/(\d)(\d{3})$/, '$1 $2')));
  assert.match(right('toan3-ghk2', 17), new RegExp(Math.floor(4827 / 6) + ' \\(dư ' + 4827 % 6));
  assert.match(right('toan3-ghk2', 19), new RegExp(String(1350 * 4).replace(/(\d)(\d{3})$/, '$1 $2')));
  assert.match(right('toan7-ghk2', 6), new RegExp(45 / 3 * 7 + ' kg'));
  assert.match(right('toan7-ghk2', 11), new RegExp(40 * 3 / 60 + ' giờ'));
  assert.match(right('toan7-ghk2', 12), new RegExp(8 * 6 / 4 - 8 + ' công nhân'));
  assert.match(right('toan7-ghk2', 17), new RegExp('^' + (2 * 4 - 3 * 3 + 1) + '$'));
});
