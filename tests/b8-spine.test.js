'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load } = require('./helpers');
const ID = 'b8-spine';
const H = require('./lesson-rules')(ID);

const clean = (x) => JSON.parse(JSON.stringify(x).replace(/\u00a0/g, ' '));
const lesson = clean(H.readLesson()), Q = H.questions(lesson), S = lesson.steps;
const PLACES = { 'b8sp-c1': 2, 'b8sp-c2': 0, 'b8sp-p1': 1, 'b8sp-p3': 3, 'b8sp-p5': 2, 'b8sp-p6': 0, 'b8sp-a1': 1, 'b8sp-a2': 3 };
const chain = S.why.blocks.filter((b) => b.type === 'chain').flatMap((b) => b.items);
const model = () => clean(H.mount().model);
const words = (o) => JSON.stringify(o, (k, v) => (k === 'svg' ? undefined : v));
const source = () => fs.readFileSync(path.join(__dirname, '..', 'lessons', ID, 'lesson.js'), 'utf8');

/* ===== Lesson data ===== */
test(ID + ': version 1, valid, question ids and kinds, right options spread, short lines', () => {
  assert.equal(lesson.version, 1);
  const KL = load({ lessons: [ID] }).KL;
  assert.deepEqual(clean(KL.validate.lesson(KL.lessons[ID])), []);
  assert.deepEqual(Object.keys(Q), ['c1', 'c2', 'p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'a1', 'a2', 'a3'].map((x) => 'b8sp-' + x));
  assert.deepEqual(['p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'a3'].map((x) => Q['b8sp-' + x].type + '/' + Q['b8sp-' + x].kind), ['mcq/connect', 'numeric/compute', 'mcq/find-error', 'order/explain', 'mcq/find-error', 'mcq/what-if', 'open/explain']);
  H.checkQuestions(lesson, PLACES);
  H.checkBalance(lesson);
  [0, 1, 2, 3].forEach((p) => assert.equal(Object.values(PLACES).filter((x) => x === p).length, 2, 'place ' + p));
  S.why.blocks.filter((b) => b.type === 'callout').forEach((b) => assert.ok(b.text.vi.length <= 140 && H.wordCount(b.text.en) <= 45, b.text.vi.length + ' ' + b.text.vi));
  ['vi', 'en'].forEach((l) => { assert.ok(H.wordCount(S.hook.reveal[l]) <= 60, 'reveal ' + H.wordCount(S.hook.reveal[l])); S.summary.keyPoints.forEach((k) => assert.ok(H.wordCount(k.text[l]) <= 14, k.text[l])); });
  assert.equal(S.why.blocks.filter((b) => b.kind === 'myth').length, 2);
  assert.equal(S.why.blocks.filter((b) => b.kind === 'warning').length, 1);
  assert.equal(S.review.cards.length, 5);
  lesson.videos.forEach((v) => { assert.equal(v.kind, 'video'); assert.equal(v.verified, '2026-12-26'); assert.match(v.url, /^https:\/\/www\.youtube\.com\/watch\?v=[\w-]{11}$/); });
});

test(ID + ': skills in the map name exactly these questions', () => {
  const src = fs.readFileSync(path.join(__dirname, '..', 'js', 'skill-map.js'), 'utf8');
  const ids = Array.from(src.matchAll(/'b8-spine'[^\n]*'(b8sp-[^']*)'/g), (m) => m[1].split(' ')).flat().sort();
  assert.deepEqual(ids, Object.keys(Q).sort());
});

/* ===== Health advice ===== */
test(ID + ': health lines are safe, blame nobody and give no doses', () => {
  const warn = S.why.blocks.find((b) => b.kind === 'warning').text;
  assert.match(warn.vi, /nói với bố mẹ để đi khám.*tê, yếu hai chân.*tai nạn nặng: đi cấp cứu ngay/); assert.match(warn.en, /tell your parents.*numb, weak legs.*emergency care now/);
  const book = S.why.blocks.filter((b) => b.kind === 'real'); assert.equal(book.length, 1); assert.match(book[0].text.vi, /Sách học của con có thể ghi/);
  assert.match(chain[8].text.vi, /8 trên 10.*Không ai có lỗi/); assert.match(chain[8].text.en, /8 of 10.*Nobody is to blame/);
  assert.match(chain[10].text.vi, /nhân viên y tế.*Họ xem lưng/); assert.match(Q['b8sp-a3'].points[1].vi, /khi bác sĩ chỉ định/);
  assert.doesNotMatch(words(lesson), /SGK|\d ?mg|viên uống|giảm cân|béo|thừa cân|gầy|lùn|tự kiểm tra lưng|% (trọng lượng|cân nặng)|body weight/i);
  const src = source().slice(0, 6500);
  ['orthoinfo.org', 'medlineplus.gov', 'nhs.uk', 'srs.org', 'nasa.gov', 'PMC7719906', 'suckhoedoisong.vn', '10.1136/bjsports-2017-098927', '10.1007/s11657-018-0543-4', '2026-12-26', 'giả sử', 'KHÁC SÁCH'].forEach((s) => assert.ok(src.includes(s), s));
  assert.match(Q['b8sp-p2'].prompt.vi, /[Gg]iả sử/); assert.match(Q['b8sp-p2'].prompt.en, /[Ss]uppose/);
});

/* ===== Answers worked out again ===== */
test(ID + ': p2 difference in years, p4 order of evidence', () => {
  ['vi', 'en'].forEach((l) => { const [age, lam, tai, loss, low] = H.numbersIn(Q['b8sp-p2'].prompt[l]); assert.equal(age, 40); assert.equal((lam - low) / loss - (tai - low) / loss, Q['b8sp-p2'].answer); });
  [/Một bạn kể/, /đúng một lần/, /còn thẳng, khám lại suốt ba năm/, /Gom nhiều nghiên cứu/].forEach((r, i) => assert.match(Q['b8sp-p4'].items[i].text.vi, r));
});
const poly = (s) => s.match(/points="([^"]+)"/)[1].split(' ').map((p) => p.split(',').map(Number));
test(ID + ': p1: only line B is level or slow first and falls fastest just after 50', () => {
  const lines = Array.from(Q['b8sp-p1'].figure.svg.matchAll(/<polyline class="line" data-id="(\w)"[^>]*>/g), (m) => [m[1], poly(m[0])]);
  assert.deepEqual(lines.map((l) => l[0]), ['A', 'B', 'C', 'D']);
  const fits = lines.filter(([, p]) => { assert.equal(p.length, 61); const drop = (a, b) => (p[b - 20][1] - p[a - 20][1]) / (b - a); return drop(20, 40) < 0.1 && drop(50, 60) > 3 * Math.max(0.1, drop(40, 50)) && drop(50, 60) > 2 * drop(60, 80); });
  assert.deepEqual(fits.map((f) => f[0]), ['B']); assert.match(H.right(Q['b8sp-p1'], 'vi'), /B$/);
  const life = poly(chain[1].svg.match(/<polyline class="life"[^>]*>/)[0]), y = (a) => life[a][1];
  assert.ok(y(14) < y(5) && y(27) < y(14) && Math.abs(y(27) - y(39)) < 0.5 && y(60) > y(40) && y(80) > y(60), 'rises, stays, falls');
});
test(ID + ': a2: four packings; only D has books low, near the back and the bag high on the back', () => {
  const svg = Q['b8sp-a2'].figure.svg, sacks = Array.from(svg.matchAll(/class="sack" data-id="(\w)" x="(\d+)" y="(\d+)"/g)), books = Array.from(svg.matchAll(/class="book" x="(\d+)" y="(\d+)"/g), (m) => [+m[1], +m[2]]);
  assert.equal(books.length, 12);
  const good = sacks.filter((s, i) => { const mine = books.slice(3 * i, 3 * i + 3), near = mine.every((b) => b[0] - s[2] < 40), low = mine.every((b) => b[1] - s[3] > 30), top = (+s[3] - 12) % 164 < 30; return near && low && top; }).map((s) => s[1]);
  assert.deepEqual(good, ['D']); assert.match(H.right(Q['b8sp-a2'], 'vi'), /^Cách D/); assert.match(H.right(Q['b8sp-a2'], 'en'), /^Way D/);
});
test(ID + ': spines have 24 vertebrae, the straight one is straight, 8 of 10 boxes are unknown', () => {
  const xs = (s) => Array.from(s.matchAll(/class="vert" x="([\d.]+)" y="[\d.]+" width="([\d.]+)"/g), (m) => +m[1] + m[2] / 2);
  const both = xs(chain[7].svg); assert.equal(both.length, 48);
  const spread = (a) => Math.max(...a) - Math.min(...a); assert.ok(spread(both.slice(0, 24)) < 0.5 && spread(both.slice(24)) > 20);
  const side = xs(chain[6].svg), steps = side.slice(1).map((x, i) => Math.sign(x - side[i])).filter(Boolean), turns = steps.slice(1).filter((x, i) => x !== steps[i]).length; assert.equal(side.length, 24); assert.equal(turns, 3, 'three curves from the side');
  assert.deepEqual([chain[8].svg.split('class="unknown"').length - 1, chain[8].svg.split('class="known"').length - 1], [8, 2]);
  const w = Array.from(chain[4].svg.matchAll(/class="bone" data-w="(\d+)"/g), (m) => +m[1]); assert.ok(w[0] > 2 * w[1]);
});

test(ID + ': wrong-option feedback does not print the right option', () => {
  Object.values(Q).filter((q) => q.options).forEach((q) => ['vi', 'en'].forEach((l) => q.options.forEach((o) => {
    if (!o.correct) assert.ok(!H.plain(o.feedback[l]).includes(H.plain(H.right(q, l))), q.id + ' ' + o.feedback[l]);
    else assert.doesNotMatch(o.feedback[l], /^(Đúng|Right)[.!,]/);
  })));
});

/* ===== Pictures ===== */
test(ID + ': rule 91 on every figure', () => {
  H.rule91Negatives();
  const figs = H.allSvgs(lesson); assert.ok(figs.length >= 18);
  figs.forEach(([where, svg]) => H.checkRule91Svg(svg, where));
});
test(ID + ': question pictures give data, not answers', () => {
  assert.ok(Object.values(Q).some((q) => q.kind === 'connect' && q.figure && q.figure.svg.includes('<svg')), 'a connect question with a figure');
  assert.equal(H.svgWords(Q['b8sp-p1'].figure.svg, 'vi').replace(/[ABCD50 ·]/g, ''), '');
  assert.doesNotMatch(Q['b8sp-a2'].figure.alt.vi, /đỡ mỏi|tốt|đúng/); assert.doesNotMatch(S.hook.figure.alt.vi, /cong|mỏi|ê vai/);
});

/* ===== Widget ===== */
const TASKS = ['b8sp-t1', 'b8sp-t2'];
const find = (w, role, v) => w.role(role).all((x) => x.tag === 'button' && x.getAttribute('data-value') === String(v))[0];
const press = (w, role, v) => { const b = find(w, role, v); assert.ok(b && w.shown(b), role + ' ' + v); b.dispatch('click'); };
const guess = (w, c, p) => { press(w, 'case', c); press(w, 'pick', p); };
const answers = (g) => (model().GAMES[g].cases.map((c) => c.answer));
function states() {
  const w = H.mount(), out = [], snap = () => { H.checkRule91Svg(w.svg(), 'widget'); out.push({ vi: w.says('vi') + ' · ' + H.svgWords(w.svg(), 'vi'), en: w.says('en') + ' · ' + H.svgWords(w.svg(), 'en') }); };
  [0, 1].forEach((g) => { press(w, 'mode', g); answers(g).forEach((a, c) => { press(w, 'case', c); snap(); press(w, 'pick', a); snap(); }); });
  return out;
}

test(ID + ': widget answers follow from the numbers', () => {
  const M = model();
  M.GAMES.forEach((g) => { assert.equal(g.cases.length, 6); [0, 1, 2].forEach((k) => assert.equal(g.cases.filter((c) => c.answer === k).length, 2)); });
  M.BUILD.forEach((c) => {
    assert.deepEqual(c.opts.slice().sort(), ['down', 'same', 'up']); assert.equal(c.opts[c.answer], ['down', 'same', 'up'][Math.sign(c.build - c.remove) + 1], c.id);
    ['vi', 'en'].forEach((l) => assert.deepEqual(H.numbersIn(c.ask[l]).slice(-2), [c.build, c.remove], c.id));
  });
  M.STUDY.forEach((c) => {
    assert.deepEqual(c.opts.slice().sort(), ['cant', 'no', 'yes']);
    const more = c.heavy > 1.5 * c.light, want = c.what !== c.about || c.light === null ? 'cant' : more ? 'yes' : 'no';
    if (c.what === 'curve' || c.about === 'curve') assert.notEqual(c.opts[c.answer], 'yes', c.id + ': no case may support bags curving spines');
    const first = [c.ask.vi, c.ask.en].map((s) => s.split('?')[0]);   // the question comes first and names what it asks
    assert.match(first[0], c.about === 'curve' ? /^Câu hỏi:.*cột sống cong/ : /^Câu hỏi:.*ê vai/, c.id); assert.match(first[1], c.about === 'curve' ? /^Question:.*curve the spine/ : /^Question:.*sore shoulders/, c.id)
    assert.equal(c.opts[c.answer], want, c.id);
    if (c.light !== null) { // each number stands beside its own group in the text
      const near = (s, g) => (s.match(new RegExp('(?:nhóm|tháng) cặp ' + g + ' có (\\d+)', 'i')) || [])[1];
      if (c.heavy !== c.light) assert.deepEqual([+near(c.ask.vi, 'nặng'), +near(c.ask.vi, 'nhẹ')], [c.heavy, c.light], c.id);
      if (c.heavy !== c.light) ['heavy', 'light'].forEach((g) => assert.match(c.ask.en, new RegExp(c[g] + ' with ' + g + ' bags'), c.id));
    }
    ['vi', 'en'].forEach((l) => { const n = H.numbersIn(c.ask[l]); assert.ok(n.includes(1000) && n.includes(c.heavy) && (c.light === null || n.includes(c.light)), c.id); });
  });
  assert.deepEqual(M.STUDY.filter((c) => c.opts[c.answer] === 'yes').map((c) => [c.id, c.about, c.what]), [['s2', 'sore', 'sore'], ['s6', 'sore', 'sore']]);
  assert.match(M.GAMES[1].rule.vi, /tưởng tượng/); assert.match(M.GAMES[1].rule.en, /made up/);
});

test(ID + ': the result is drawn and said only after the guess', () => {
  const w = H.mount(), M = model(), says = (l) => w.says(l).replace(/\u00a0/g, ' ');
  assert.deepEqual(w.calls, []);
  M.GAMES.forEach((g, gi) => { press(w, 'mode', gi); g.cases.forEach((c, i) => {
    press(w, 'case', i); assert.ok(!says('vi').includes(c.why.vi) && !says('en').includes(c.why.en)); assert.equal(w.svg().split('class="bone"').length - 1, gi ? 0 : 1); assert.doesNotMatch(w.svg(), /class="bar"/);
  }); });
  assert.deepEqual(w.calls, [], 'opening cases does nothing');
  M.GAMES.forEach((g, gi) => { press(w, 'mode', gi); g.cases.forEach((c, i) => {
    guess(w, i, c.answer); assert.ok(says('vi').includes(c.why.vi)); const s = w.svg();
    if (!gi) {
      const [a, b] = Array.from(s.matchAll(/class="bone" data-w="([\d.]+)"/g), (m) => +m[1]); assert.equal(c.opts[c.answer], b > a ? 'up' : b < a ? 'down' : 'same'); assert.ok(b >= 3 && b <= 15);
      assert.deepEqual([s.split('class="in"').length - 1, s.split('class="out"').length - 1], [c.build, c.remove]);
    } else {
      const bars = Array.from(s.matchAll(/class="bar" data-v="(\d+)"[^>]*? width="([\d.]+)"/g), (m) => [+m[1], +m[2]]); assert.deepEqual(bars.map((x) => x[0]), [c.heavy, c.light].filter((x) => x !== null));
      if (bars.length === 2) assert.ok(Math.abs(bars[0][1] / bars[1][1] - c.heavy / c.light) < 0.02, 'bars in proportion');
    }
  }); });
});

test(ID + ': the tasks are done exactly as their texts say; a second guess does not count', () => {
  const w = H.mount(), M = model();
  S.explore.tasks.slice(0, 2).forEach((t, i) => { assert.match(t.text.vi, /ngay lần đầu ở 4 câu/); assert.ok(t.text.vi.includes(M.GAMES[i].name.vi) && t.text.en.includes(M.GAMES[i].name.en)); });
  [0, 1].forEach((g) => {
    press(w, 'mode', g); const a = answers(g);
    guess(w, 0, a[0]); press(w, 'pick', a[0]); guess(w, 0, a[0]); guess(w, 1, a[1]); guess(w, 2, a[2]);
    assert.ok(!w.calls.includes(TASKS[g])); guess(w, 3, a[3]); assert.ok(w.calls.includes(TASKS[g]));
  });
  assert.deepEqual(Array.from(new Set(w.calls)), TASKS);
});

test(ID + ': a wrong first guess locks the case; all wrong finishes nothing and is never stuck', () => {
  [0, 1].forEach((g) => {
    let w = H.mount(); const a = answers(g); press(w, 'mode', g);
    guess(w, 0, (a[0] + 1) % 3); press(w, 'pick', a[0]); assert.match(w.says('vi'), /đã hiện kết quả/);
    guess(w, 0, a[0]); assert.equal(find(w, 'case', 0).getAttribute('data-mark'), 'lock');
    guess(w, 1, a[1]); assert.match(w.says('vi'), /đã mở lại/); guess(w, 2, a[2]); guess(w, 3, a[3]); assert.deepEqual(w.calls, []); guess(w, 0, a[0]); assert.deepEqual(w.calls, [TASKS[g]]);
    w = H.mount(); press(w, 'mode', g); a.forEach((x, c) => guess(w, c, (x + 1) % 3));
    assert.match(w.says('vi'), /đã mở lại, con bấm/); assert.deepEqual(w.calls, []);
    [5, 0, 1, 2].forEach((c) => guess(w, c, a[c])); assert.deepEqual(w.calls, [TASKS[g]]);
  });
});

test(ID + ': blind pressing does not finish a task', () => {
  const orders = [[0, 1, 2, 3, 4, 5], [5, 4, 3, 2, 1, 0]];
  orders.forEach((cases) => [[0, 0, 0], [1, 1, 1], [2, 2, 2], [0, 1, 2], [2, 1, 0]].forEach((beat) => {
    const w = H.mount();
    [0, 1].forEach((g) => { press(w, 'mode', g); cases.forEach((c, i) => guess(w, c, beat[i % 3])); });
    assert.deepEqual(w.calls, [], cases + ' / ' + beat);
  }));
  [[0, 1, 2], [2, 1, 0]].forEach((picks) => orders.forEach((cases) => {
    const w = H.mount(); [0, 1].forEach((g) => { press(w, 'mode', g); cases.forEach((c) => { press(w, 'case', c); picks.forEach((p) => press(w, 'pick', p)); }); });
    assert.deepEqual(w.calls, [], 'every button once');
  }));
});

test(ID + ': buttons are made once; negative: a widget that never locks is caught', () => {
  const w = H.mount(), before = w.buttons(); guess(w, 0, 0); press(w, 'mode', 1); guess(w, 1, 1);
  const now = w.buttons(); assert.equal(now.length, before.length); now.forEach((b, i) => assert.equal(b, before[i]));
  const x = H.mount((s) => s.replace('lock[id] = true;', '')); guess(x, 0, (answers(0)[0] + 1) % 3); press(x, 'case', 0); assert.notEqual(find(x, 'case', 0).getAttribute('data-mark'), 'lock');
});

test(ID + ': no answer is shown before its question', () => {
  H.checkSeenBefore(lesson, states(), 'b8sp-c1');
  const early = words([S.hook, S.explore, S.why, S.summary]) + words(states());
  ['strogen', 'mãn kinh', ' bơi', 'cổ tay', ' đai', 'áo mưa', 'dây thắt', 'đang cao', 'đau trước', 'trạm vũ trụ nào'].forEach((x) => assert.ok(!early.includes(x), x));
});
test('widget: no simple rhythm of places (fixed step, alternating, to and fro) reaches the target', () => {
  const most = (a, n) => { const L = a.length, P = [], fro = [...Array(n).keys(), ...Array.from({ length: n - 2 }, (_, i) => n - 2 - i)];
    for (let s = 0; s < n; s++) for (let d = 0; d < n; d++) { P.push(a.map((_, i) => (s + d * i) % n)); P.push(a.map((_, i) => (i % 2 ? d : s))); }
    fro.forEach((_, s) => P.push(a.map((_, i) => fro[(s + i) % fro.length])));
    return Math.max(...P.map((p) => p.filter((v, i) => v === a[i]).length), L ? 0 : NaN); };
  [0, 1].forEach((g) => assert.ok(most(answers(g), 3) < model().NEED)); assert.ok(most([1, 0, 2, 1, 0, 2], 3) >= 4, 'negative');
});
