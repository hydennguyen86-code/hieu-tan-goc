'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load } = require('./helpers');
const ID = 'b8-bullfrog-rain';
const H = require('./lesson-rules')(ID);

const lesson = JSON.parse(JSON.stringify(H.readLesson()).replace(/\u00a0/g, ' ')), Q = H.questions(lesson), S = lesson.steps;
const PLACES = { 'b8eu-c1': 1, 'b8eu-c2': 3, 'b8eu-p1': 0, 'b8eu-p2': 2, 'b8eu-p3': 1, 'b8eu-p6': 2, 'b8eu-a1': 0, 'b8eu-a2': 3 };
const plainCopy = (x) => JSON.parse(JSON.stringify(x));
const model = () => H.mount().model;
const words = (o) => JSON.stringify(o, (k, v) => (k === 'svg' ? undefined : v));
const nums = (s, re) => Array.from(s.matchAll(re), (m) => Number(m[1].replace(/ /g, '').replace(',', '.')));
const VN = /[ăâđêôơưáàảãạắằẳẵặấầẩẫậéèẻẽẹếềểễệíìỉĩịóòỏõọốồổỗộớờởỡợúùủũụứừửữựýỳỷỹỵ]/i;

/* ===== Lesson data ===== */
test(ID + ': version 1, valid, question ids and kinds, right options spread, short lines, videos, links', () => {
  assert.equal(lesson.version, 1);
  const KL = load({ lessons: [ID] }).KL;
  assert.deepEqual(plainCopy(KL.validate.lesson(KL.lessons[ID])), []);
  assert.deepEqual(Object.keys(Q), ['c1', 'c2', 'p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'a1', 'a2', 'a3'].map((k) => 'b8eu-' + k));
  assert.deepEqual(['p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'a3'].map((k) => Q['b8eu-' + k].type + '/' + Q['b8eu-' + k].kind),
    ['mcq/connect', 'mcq/find-error', 'mcq/what-if', 'numeric/compute', 'order/explain', 'mcq/real-world', 'open/explain']);
  H.checkQuestions(lesson, PLACES);
  H.checkBalance(lesson);
  assert.deepEqual([0, 1, 2, 3].map((p) => Object.values(PLACES).filter((x) => x === p).length), [2, 2, 2, 2]);
  S.why.blocks.filter((b) => b.type === 'callout').forEach((b) => assert.ok(b.text.vi.length <= 140 && H.wordCount(b.text.en) <= 45, b.text.vi));
  S.why.blocks.filter((b) => b.type === 'chain').forEach((b) => {
    assert.ok(b.items.length >= 2);
    b.items.forEach((it) => assert.ok(H.wordCount(it.text.vi) <= 22 && H.wordCount(it.text.en) <= 26, it.text.vi));
  });
  ['vi', 'en'].forEach((l) => {
    assert.ok(H.wordCount(S.hook.reveal[l]) <= 60, l + ' ' + H.wordCount(S.hook.reveal[l]));
    const hLens = S.hook.options.map((o) => o.text[l].length);
    assert.ok(hLens[S.hook.answer] <= Math.max(...hLens.filter((_, i) => i !== S.hook.answer)), l + ' hook right option not longest');
    S.summary.keyPoints.forEach((k) => assert.ok(H.wordCount(k.text[l]) <= 14, k.text[l]));
  });
  Object.values(Q).forEach((q) => ['vi', 'en'].forEach((l) => assert.ok(H.wordCount(q.prompt[l]) <= 40, q.id + ' ' + l + ' ' + H.wordCount(q.prompt[l]))));
  ['b8eu-c1', 'b8eu-c2'].forEach((id) => ['vi', 'en'].forEach((l) => assert.ok(H.wordCount(Q[id].prompt[l]) <= 35, id + ' ' + l)));
  Q['b8eu-a3'].points.forEach((p) => assert.ok(p.vi.length <= 90 && p.en.length <= 90, p.vi));
  assert.ok(Q['b8eu-a3'].model.vi.length <= 280 && Q['b8eu-a3'].model.en.length <= 280, 'a3 model length ' + Q['b8eu-a3'].model.vi.length);
  assert.ok(S.why.blocks.filter((b) => b.kind === 'myth').length >= 2);
  assert.equal(S.why.blocks.filter((b) => b.kind === 'warning').length, 1);
  assert.doesNotMatch(JSON.stringify(lesson, (k, v) => (k === 'vi' || k === 'svg' || k === 'source' ? undefined : v)), VN, 'no accented Vietnamese in EN prose');
  H.allSvgs(lesson).forEach(([where, svg]) => assert.doesNotMatch(H.svgWords(svg, 'en'), VN, where + ' EN SVG'));
  assert.equal(S.review.cards.length, 5);
  assert.deepEqual(S.review.cards.map((c) => c.id), ['b8eu-r1', 'b8eu-r2', 'b8eu-r3', 'b8eu-r4', 'b8eu-r5']);
  assert.deepEqual(S.summary.links.map((x) => x.lesson), ['b8-ecological-factors', 'b8-populations-communities']);
  assert.equal(lesson.videos.length, 2);
  lesson.videos.forEach((v) => {
    assert.equal(v.kind, 'video');
    assert.equal(v.verified, '2026-12-31');
    assert.match(v.url, /^https:\/\/www\.youtube\.com\/watch\?v=[\w-]{11}$/);
  });
});

test(ID + ': skills in the map name exactly these questions', () => {
  const src = fs.readFileSync(path.join(__dirname, '..', 'js', 'skill-map.js'), 'utf8');
  const ids = Array.from(src.matchAll(/'b8-bullfrog-rain'[^\n]*'(b8eu-[^']*)'/g), (m) => m[1].split(' ')).flat().sort();
  assert.deepEqual(ids, Object.keys(Q).sort());
});

test(ID + ': safety, extension, assumptions, clean style, sources named', () => {
  const warn = S.why.blocks.filter((b) => b.kind === 'warning').map((b) => b.text.vi).join(' ');
  [/người lớn/i, /ủng/i, /rọi đèn/i, /rắn/i, /không bắt/i, /rửa tay/i].forEach((re) => assert.match(warn, re));
  assert.doesNotMatch(words(lesson), /Kaloula|biến thái hoàn toàn|sinh sản bùng nổ|chọn lọc giới tính|hormone|thụ tinh ngoài/i, 'no off-grade or disallowed terms');
  assert.match(S.apply.mission.vi, /3 đêm/i);
  assert.match(S.apply.mission.vi, /ngồi trong nhà/i);
  assert.match(S.apply.mission.vi, /5 phút/i);
  assert.match(S.apply.mission.vi, /2 câu/i);
  assert.match(lesson.summary.vi, /mở rộng/i);
  assert.match(lesson.summary.en, /extension/i);
  assert.ok(lesson.summary.vi.length <= 160 && lesson.summary.en.length <= 160, 'summary char limit');
  assert.match(S.explore.intro.vi, /giả sử/i);
  assert.match(S.apply.intro.vi, /giả sử/i);
  ['c1', 'c2', 'p1', 'p3', 'p4', 'p6', 'a1', 'a2'].forEach((k) => assert.match(Q['b8eu-' + k].prompt.vi, /giả sử/i, k));
  assert.doesNotMatch(words(lesson), /SGK|Kết nối tri thức|Chân trời sáng tạo|Cánh diều|khôn lường|tuyệt đối|vô cùng/i);
  const raw = fs.readFileSync(path.join(__dirname, '..', 'lessons', ID, 'lesson.js'), 'utf8'), head = raw.slice(0, raw.indexOf('(function (root)'));
  ['psasir.upm.edu.my/id/eprint/8628/1/FSAS_1997_13_A.pdf', 'salamandra-journal.org/images/salamandra/articles/1978/14-2/SAL-1978-14-2-49.pdf', 'archive.org/stream/AmphibiansIndia/Amphibians%20India_djvu.txt', 'pestsmart.org.au/wp-content/uploads/sites/3/2020/06/Kaloula_pulchra_220410.pdf', 'youtube.com/watch?v=5yBIO0o-8BI', 'youtube.com/watch?v=ISqUtff_eH0', '[trích]', '2026-12-31', 'giả sử'].forEach((x) => assert.ok(head.includes(x), x));
});

/* ===== Answers recomputed ===== */
test(ID + ': p4 numeric answer and common errors recomputed from prompt', () => {
  const p4 = Q['b8eu-p4'];
  const [eggs] = nums(p4.prompt.vi, /(\d[\d ]*) trứng/gi);
  const [pHatch] = nums(p4.prompt.vi, /(\d+)% số trứng/gi);
  const [pLand] = nums(p4.prompt.vi, /(\d+)% lớn được/gi);
  assert.deepEqual([eggs, pHatch, pLand], [5000, 90, 2]);
  const tadpoles = eggs * pHatch / 100;
  const froglets = tadpoles * pLand / 100;
  assert.equal(p4.answer, froglets);
  assert.equal(p4.answer, 90);
  assert.equal(p4.tolerance, 0);
  assert.deepEqual(p4.commonErrors.map((e) => e.value), [eggs * pLand / 100, tadpoles, eggs * (pHatch + pLand) / 100]);
  assert.doesNotMatch(p4.wrongFeedback.vi + ' ' + p4.hint.vi, /\b90 con\b|\b100\b|\b4500\b|\b4600\b/i);
  assert.match(p4.wrongFeedback.vi, /\?$/);
  assert.match(p4.hint.vi, /\?$/);
});

test(ID + ': c1, c2, p1, p5 order, p6 four-puddle table verified', () => {
  assert.match(H.right(Q['b8eu-c1'], 'vi'), /chưa có cá/i);
  assert.match(H.right(Q['b8eu-c2'], 'vi'), /sau mỗi trận mưa lớn đầu mùa/i);
  assert.match(H.right(Q['b8eu-p1'], 'vi'), /lượng mưa và độ ẩm.*vô sinh/i);
  const p5 = Q['b8eu-p5'];
  assert.equal(p5.items.length, 5);
  [/mưa lớn.*vũng/i, /chui lên khỏi chỗ núp/i, /con đực nổi.*túi kêu/i, /con cái.*trứng nổi/i, /nòng nọc nở/i].forEach((re, i) => {
    assert.match(p5.items[i].text.vi, re);
    assert.doesNotMatch(p5.items[i].text.vi, /^(\d|trước hết|sau đó|tiếp theo|cuối cùng)/i, 'no order cue');
  });
  const p6 = Q['b8eu-p6'], svg = H.svgWords(p6.figure.svg, 'vi');
  assert.equal((p6.figure.svg.match(/class="trow"/g) || []).length, 4);
  assert.doesNotMatch(svg, /\b(5 000|5000|4 500|4500|100|4600)\b/, 'p6 numbers do not overlap p4');
  assert.match(H.right(p6, 'vi'), /^Vũng C,/i);
});

/* ===== Pictures geometry & no leaks ===== */
test(ID + ': pictures use neutral frames and hide answers', () => {
  assert.ok(H.svgWords(S.hook.figure.svg, 'vi').includes('?'));
  ['c1', 'c2', 'p1', 'p2', 'p3', 'p6', 'a1', 'a2', 'a3'].forEach((k) => {
    assert.doesNotMatch(Q['b8eu-' + k].figure.svg, /#dcfce7|#16a34a/i, k + ' uses neutral frame colours');
  });
  const say = (k) => H.svgWords(Q['b8eu-' + k].figure.svg, 'vi');
  assert.doesNotMatch(say('p4'), /\b100\b|\b4500\b|\b4600\b/);
  assert.doesNotMatch(say('a3'), /kiến|mối|lăng quăng/i);
  ['c1', 'c2', 'p1', 'p2', 'p3', 'p4', 'p6', 'a1', 'a2', 'a3'].forEach((k) => assert.ok(say(k).includes('?'), k));
  assert.equal(say('p5'), '1 · 2 · 3 · 4 · 5');
});

test(ID + ': wrong-option feedback does not print the right option; right feedback avoids "Đúng."/"Right."', () => {
  Object.values(Q).filter((q) => q.options).forEach((q) => ['vi', 'en'].forEach((l) => q.options.forEach((o) => {
    if (!o.correct) assert.ok(!H.plain(o.feedback[l]).includes(H.plain(H.right(q, l))), q.id + ' ' + o.feedback[l]);
    else assert.doesNotMatch(o.feedback[l], /^(Đúng|Right)[.!,]/i);
  })));
});

/* ===== Rule 91 on every figure ===== */
test(ID + ': rule 91 on every figure', () => {
  H.rule91Negatives();
  const figs = H.allSvgs(lesson);
  assert.ok(figs.length >= 21, 'expected at least 21 SVGs, got ' + figs.length);
  const bad = [];
  figs.forEach(([where, svg]) => { try { H.checkRule91Svg(svg, where); } catch (e) { bad.push(e.message); } });
  assert.deepEqual(bad, []);
  assert.ok(Object.values(Q).some((q) => q.kind === 'connect' && q.figure && q.figure.svg.includes('<svg')), 'a connect question with a figure');
});

/* ===== Widget ===== */
const TASKS = ['b8eu-t1', 'b8eu-t2'];
const find = (w, role, v) => w.role(role).all((x) => x.tag === 'button' && x.getAttribute('data-value') === String(v))[0];
const press = (w, role, v) => { const b = find(w, role, v); assert.ok(b && w.shown(b), role + ' ' + v); b.dispatch('click'); };
const guess = (w, c, p) => { press(w, 'case', c); press(w, 'pick', p); };
const answers = (g) => plainCopy(model().GAMES[g].cases.map((c) => c.answer));

function states() {
  const w = H.mount(), out = [];
  const snap = () => {
    H.checkRule91Svg(w.svg(), 'widget');
    out.push({ vi: w.says('vi') + ' · ' + H.svgWords(w.svg(), 'vi'), en: w.says('en') + ' · ' + H.svgWords(w.svg(), 'en') });
  };
  [0, 1].forEach((g) => {
    press(w, 'mode', g);
    answers(g).forEach((a, c) => { press(w, 'case', c); snap(); press(w, 'pick', a); snap(); });
  });
  return out;
}

test(ID + ': widget answers match required sequences and avoid p4 numbers', () => {
  const M = plainCopy(model());
  assert.deepEqual(answers(0), [2, 0, 0, 1, 1, 2]);
  assert.deepEqual(answers(1), [0, 1, 1, 2, 2, 0]);
  M.GAMES.forEach((g) => {
    assert.equal(g.cases.length, 6);
    [0, 1, 2].forEach((k) => assert.equal(g.cases.filter((c) => c.answer === k).length, 2));
  });
  assert.doesNotMatch(words(M.GAMES), /\b5 000\b|\b5000\b|\b4500\b|\b4600\b|\b90%\b|bạn Quân/i, 'no overlap with question data');
});

test(ID + ': the result is drawn and said only after the guess', () => {
  const w = H.mount(), M = plainCopy(w.model);
  assert.deepEqual(w.calls, []);
  M.GAMES.forEach((g, gi) => {
    press(w, 'mode', gi);
    g.cases.forEach((c, i) => {
      press(w, 'case', i);
      assert.ok(!w.says('vi').includes(c.why.vi) && !w.says('en').includes(c.why.en));
      assert.doesNotMatch(w.svg(), /class="(found|best)"/);
    });
  });
  assert.deepEqual(w.calls, [], 'opening cases does nothing');
  M.GAMES.forEach((g, gi) => {
    press(w, 'mode', gi);
    g.cases.forEach((c, i) => {
      guess(w, i, c.answer);
      assert.ok(w.says('vi').includes(c.why.vi));
      assert.match(w.svg(), /class="found"/);
    });
  });
});

test(ID + ': tasks complete as described; a second guess on the same case does not count', () => {
  const w = H.mount();
  S.explore.tasks.slice(0, 2).forEach((t, i) => {
    assert.match(t.text.vi, /ngay lần đầu ở 4 câu/i);
    assert.ok(t.text.vi.includes(w.model.GAMES[i].name.vi) && t.text.en.includes(w.model.GAMES[i].name.en));
  });
  [0, 1].forEach((g) => {
    press(w, 'mode', g);
    const a = answers(g);
    guess(w, 0, a[0]); press(w, 'pick', a[0]); guess(w, 0, a[0]); guess(w, 1, a[1]); guess(w, 2, a[2]);
    assert.ok(!w.calls.includes(TASKS[g]));
    guess(w, 3, a[3]);
    assert.ok(w.calls.includes(TASKS[g]));
  });
  assert.deepEqual(Array.from(new Set(w.calls)), TASKS);
});

test(ID + ': wrong first guess locks the case; all wrong finishes nothing and never gets stuck', () => {
  [0, 1].forEach((g) => {
    let w = H.mount();
    const a = answers(g);
    press(w, 'mode', g);
    guess(w, 0, (a[0] + 1) % 3); press(w, 'pick', a[0]);
    assert.match(w.says('vi'), /đã hiện kết quả/i);
    guess(w, 0, a[0]);
    assert.equal(find(w, 'case', 0).getAttribute('data-mark'), 'lock');
    guess(w, 1, a[1]); assert.match(w.says('vi'), /đã mở lại/i);
    guess(w, 2, a[2]); guess(w, 3, a[3]); assert.deepEqual(w.calls, []);
    guess(w, 0, a[0]); assert.deepEqual(w.calls, [TASKS[g]]);

    w = H.mount();
    press(w, 'mode', g);
    a.forEach((x, c) => guess(w, c, (x + 1) % 3));
    assert.match(w.says('vi'), /đã mở lại, con bấm/i);
    assert.deepEqual(w.calls, []);
    [5, 0, 1, 2].forEach((c) => guess(w, c, a[c]));
    assert.deepEqual(w.calls, [TASKS[g]]);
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
    const w = H.mount();
    [0, 1].forEach((g) => { press(w, 'mode', g); cases.forEach((c) => { press(w, 'case', c); picks.forEach((p) => press(w, 'pick', p)); }); });
    assert.deepEqual(w.calls, [], 'every button once');
  }));
});

test(ID + ': buttons are made once; negative: a widget that never locks is caught', () => {
  const w = H.mount(), before = w.buttons();
  guess(w, 0, 0); press(w, 'mode', 1); guess(w, 1, 1);
  const now = w.buttons();
  assert.equal(now.length, before.length);
  now.forEach((b, i) => assert.equal(b, before[i]));
  const x = H.mount((s) => s.replace('lock[id] = true;', ''));
  guess(x, 0, (answers(0)[0] + 1) % 3); press(x, 'case', 0);
  assert.notEqual(find(x, 'case', 0).getAttribute('data-mark'), 'lock');
});

test(ID + ': no answer is shown before its question', () => {
  const st = states();
  H.checkSeenBefore(lesson, st, 'b8eu-p2');
  const beforeC1 = (words([S.hook, S.explore, S.why.blocks.slice(0, 2)]) + words(st)).toLowerCase();
  assert.doesNotMatch(beforeC1, /chưa có cá|không có cá/i, 'chain before c1 does not leak c1 answer');
  const beforeC2 = (words([S.hook, S.explore, S.why.blocks.slice(0, 5)]) + words(st)).toLowerCase();
  assert.doesNotMatch(beforeC2, /cùng chỗ.*cùng giờ/i, 'chain before c2 does not leak c2 answer');
  const learn = (words([S.hook, S.explore, S.why.blocks.filter((b) => !b.question), S.summary]) + words(st)).toLowerCase().replace(/"alt":\{[^}]*\}/g, '');
  ['4 500', '4500', 'bạn quân', 'vũng c,', 'lăng quăng', 'kéo vợt'].forEach((x) => assert.ok(!learn.includes(x), x));
});

test('widget: no simple rhythm of places (fixed step, alternating, to and fro) reaches the target', () => {
  const most = (a, n) => {
    const P = [], fro = [...Array(n).keys(), ...Array.from({ length: n - 2 }, (_, i) => n - 2 - i)];
    for (let s = 0; s < n; s++) for (let d = 0; d < n; d++) {
      P.push(a.map((_, i) => (s + d * i) % n));
      P.push(a.map((_, i) => (i % 2 ? d : s)));
    }
    fro.forEach((_, s) => P.push(a.map((_, i) => fro[(s + i) % fro.length])));
    return Math.max(...P.map((p) => p.filter((v, i) => v === a[i]).length));
  };
  [0, 1].forEach((g) => assert.ok(most(answers(g), 3) < model().NEED, answers(g).join('')));
  assert.ok(most([1, 0, 2, 1, 0, 2], 3) >= 4, 'negative');
});
