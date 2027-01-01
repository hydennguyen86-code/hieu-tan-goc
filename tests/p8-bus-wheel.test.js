'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load } = require('./helpers');
const ID = 'p8-bus-wheel';
const H = require('./lesson-rules')(ID);

const lesson = JSON.parse(JSON.stringify(H.readLesson()).replace(/\u00a0/g, ' ')), Q = H.questions(lesson), S = lesson.steps;
const PLACES = { 'p8lv-c1': 1, 'p8lv-c2': 3, 'p8lv-p1': 0, 'p8lv-p2': 2, 'p8lv-p3': 1, 'p8lv-p6': 2, 'p8lv-a1': 0, 'p8lv-a2': 3 };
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
  assert.deepEqual(Object.keys(Q), ['c1', 'c2', 'p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'a1', 'a2', 'a3'].map((k) => 'p8lv-' + k));
  assert.deepEqual(['p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'a3'].map((k) => Q['p8lv-' + k].type + '/' + Q['p8lv-' + k].kind),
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
  ['p8lv-c1', 'p8lv-c2'].forEach((id) => ['vi', 'en'].forEach((l) => assert.ok(H.wordCount(Q[id].prompt[l]) <= 35, id + ' ' + l)));
  Q['p8lv-a3'].points.forEach((p) => assert.ok(p.vi.length <= 90 && p.en.length <= 90, p.vi));
  assert.ok(Q['p8lv-a3'].model.vi.length <= 280 && Q['p8lv-a3'].model.en.length <= 280, 'a3 model length ' + Q['p8lv-a3'].model.vi.length);
  assert.ok(S.why.blocks.filter((b) => b.kind === 'myth').length >= 2);
  assert.equal(S.why.blocks.filter((b) => b.kind === 'warning').length, 1);
  assert.doesNotMatch(JSON.stringify(lesson, (k, v) => (k === 'vi' || k === 'svg' || k === 'source' ? undefined : v)), VN, 'no accented Vietnamese in EN prose');
  H.allSvgs(lesson).forEach(([where, svg]) => assert.doesNotMatch(H.svgWords(svg, 'en'), VN, where + ' EN SVG'));
  assert.equal(S.review.cards.length, 5);
  assert.deepEqual(S.review.cards.map((c) => c.id), ['p8lv-r1', 'p8lv-r2', 'p8lv-r3', 'p8lv-r4', 'p8lv-r5']);
  assert.deepEqual(S.summary.links.map((x) => x.lesson), ['p8-lever', 'p8-fluid-pressure']);
  assert.equal(lesson.videos.length, 2);
  lesson.videos.forEach((v) => {
    assert.equal(v.kind, 'video');
    assert.equal(v.verified, '2027-01-01');
    assert.match(v.url, /^https:\/\/www\.youtube\.com\/watch\?v=[\w-]{11}$/);
  });
});

test(ID + ': skills in the map name exactly these questions', () => {
  const src = fs.readFileSync(path.join(__dirname, '..', 'js', 'skill-map.js'), 'utf8');
  const ids = Array.from(src.matchAll(/'p8-bus-wheel'[^\n]*'(p8lv-[^']*)'/g), (m) => m[1].split(' ')).flat().sort();
  assert.deepEqual(ids, Object.keys(Q).sort());
});

test(ID + ': safety, extension, assumptions, clean style, sources named', () => {
  const warn = S.why.blocks.filter((b) => b.kind === 'warning').map((b) => b.text.vi).join(' ');
  [/không leo lên ghế tài xế/i, /không đụng vô lăng/i, /cần số/i, /cài dây an toàn/i].forEach((re) => assert.match(warn, re));
  assert.doesNotMatch(words(lesson), /ngẫu lực|tỉ số truyền|góc caster|momen quán tính|công suất/i, 'no off-grade terms');
  assert.match(S.apply.mission.vi, /bút chì/i);
  assert.match(S.apply.mission.vi, /dĩa nhựa/i);
  assert.match(S.apply.mission.vi, /5 lần/i);
  assert.match(S.apply.mission.vi, /2 câu/i);
  assert.match(lesson.summary.vi, /mở rộng/i);
  assert.match(lesson.summary.en, /extension/i);
  assert.ok(lesson.summary.vi.length <= 160 && lesson.summary.en.length <= 160, 'summary char limit');
  assert.ok(H.wordCount(lesson.summary.vi) <= 22 && H.wordCount(lesson.summary.en) <= 20, 'short summary');
  assert.match(S.explore.intro.vi, /giả sử/i);
  assert.match(S.apply.intro.vi, /giả sử/i);
  ['c1', 'c2', 'p3', 'p4', 'p6', 'a1', 'a2'].forEach((k) => assert.match(Q['p8lv-' + k].prompt.vi, /giả sử/i, k));
  assert.doesNotMatch(words(lesson), /SGK|Chân trời sáng tạo|Cánh diều|khôn lường|tuyệt đối|vô cùng/i);
  const raw = fs.readFileSync(path.join(__dirname, '..', 'lessons', ID, 'lesson.js'), 'utf8'), head = raw.slice(0, raw.indexOf('(function (root)'));
  ['publications.lib.chalmers.se/records/fulltext/218165/local_218165.pdf', 'publications.lib.chalmers.se/publication/206138-truck-steering-system-and-driver-interaction', 'eur-lex.europa.eu/eli/reg/2025/3/oj/eng/pdf', 'Fbbx1ChE7fg', 'mRI4DY1vGrA', '[trích]', '2026-12-31', 'giả sử'].forEach((x) => assert.ok(head.includes(x), x));
});

/* ===== Answers recomputed ===== */
test(ID + ': p4 numeric answer and common errors recomputed from prompt', () => {
  const p4 = Q['p8lv-p4'];
  const [r1, r2] = nums(p4.prompt.vi, /bán kính (\d+,\d+) m/gi);
  const [f1] = nums(p4.prompt.vi, /ở vành (\d+) N/gi);
  assert.deepEqual([r1, r2, f1], [0.25, 0.2, 60]);
  const moment = f1 * r1;
  const ans = moment / r2;
  assert.equal(p4.answer, ans);
  assert.equal(p4.tolerance, 0);
  assert.deepEqual(p4.commonErrors.map((e) => e.value), [Math.round((f1 * r2) / r1), moment, f1]);
  assert.doesNotMatch(p4.wrongFeedback.vi + ' ' + p4.hint.vi, /\b75\b|\b48\b|\b15\b/i);
  assert.match(p4.wrongFeedback.vi, /\?$/);
  assert.match(p4.hint.vi, /\?$/);
});

test(ID + ': c1, c2, p1, p5 order, p6 four-wheel table verified', () => {
  assert.match(H.right(Q['p8lv-c1'], 'vi'), /quãng dài hơn/i);
  assert.match(H.right(Q['p8lv-c2'], 'vi'), /3 vô lăng.*khác bán kính.*lực kế 5 lần/i);
  assert.match(H.right(Q['p8lv-p1'], 'vi'), /tay quay dài/i);
  const p5 = Q['p8lv-p5'];
  assert.equal(p5.items.length, 5);
  [/tay đẩy vành/i, /trục lái xoay/i, /bánh răng kéo/i, /bánh trước xéo/i, /đầu xe đổi hướng/i].forEach((re, i) => {
    assert.match(p5.items[i].text.vi, re);
    assert.doesNotMatch(p5.items[i].text.vi, /^(\d|trước hết|sau đó|tiếp theo|cuối cùng)/i, 'no order cue');
  });
  const p6 = Q['p8lv-p6'], svg = H.svgWords(p6.figure.svg, 'vi');
  assert.equal((p6.figure.svg.match(/class="trow"/g) || []).length, 4);
  [/\b36\b/, /\b600\b/, /\b54\b/, /\b400\b/, /\b48\b/, /\b450\b/, /\b40\b/, /\b540\b/].forEach((re) => assert.match(svg, re));
  assert.doesNotMatch(svg, /(?<![\d,])(75|15|0,25|0,20|60)(?![\d,])/, 'p6 numbers do not overlap p4');
  assert.match(H.right(p6, 'vi'), /^Mẫu C/i);
});

/* ===== Pictures geometry & no leaks ===== */
test(ID + ': pictures use neutral frames and hide answers', () => {
  assert.ok(H.svgWords(S.hook.figure.svg, 'vi').includes('?'));
  ['c1', 'c2', 'p1', 'p2', 'p3', 'p6', 'a1', 'a2', 'a3'].forEach((k) => {
    assert.doesNotMatch(Q['p8lv-' + k].figure.svg, /#dcfce7|#16a34a/i, k + ' uses neutral frame colours');
  });
  const say = (k) => H.svgWords(Q['p8lv-' + k].figure.svg, 'vi');
  assert.doesNotMatch(say('p4'), /\b75\b|\b48\b|\b15\b/);
  assert.doesNotMatch(say('a3'), /ghế hành khách|kẹt tay|cần số/i);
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
  assert.ok(figs.length >= 25, 'expected at least 25 SVGs, got ' + figs.length);
  const bad = [];
  figs.forEach(([where, svg]) => { try { H.checkRule91Svg(svg, where); } catch (e) { bad.push(e.message); } });
  assert.deepEqual(bad, []);
  assert.ok(Object.values(Q).some((q) => q.kind === 'connect' && q.figure && q.figure.svg.includes('<svg')), 'a connect question with a figure');
});

/* ===== Widget ===== */
const TASKS = ['p8lv-t1', 'p8lv-t2'];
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

test(ID + ': widget answers match required sequences and avoid p4/question leaks', () => {
  const M = plainCopy(model());
  assert.deepEqual(answers(0), [1, 0, 0, 2, 2, 1]);
  assert.deepEqual(answers(1), [0, 2, 2, 1, 1, 0]);
  M.GAMES.forEach((g) => {
    assert.equal(g.cases.length, 6);
    [0, 1, 2].forEach((k) => assert.equal(g.cases.filter((c) => c.answer === k).length, 2));
  });
  const gameText = JSON.stringify(M.GAMES, (k, v) => (k === 'before' || k === 'after' ? undefined : v));
  assert.doesNotMatch(gameText, /(?<![\da-z])(75|48|15|0,25|0,20|60)(?![\d])|trợ lực hỏng|lốp non|chở nặng|quãng dài|tời kéo ghe|đi qua trục/i, 'no overlap with question data');
});

test(ID + ': the result is drawn and said only after the guess', () => {
  const w = H.mount(), M = plainCopy(w.model);
  assert.deepEqual(w.calls, []);
  M.GAMES.forEach((g, gi) => {
    press(w, 'mode', gi);
    g.cases.forEach((c, i) => {
      press(w, 'case', i);
      assert.ok(!w.says('vi').includes(c.why.vi) && !w.says('en').includes(c.why.en));
      assert.doesNotMatch(w.svg(), /class="found"/);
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
  H.checkSeenBefore(lesson, st, 'p8lv-p2');
  const beforeC1 = (words([S.hook, S.explore, S.why.blocks.slice(0, 1)]) + words(st)).toLowerCase();
  assert.doesNotMatch(beforeC1, /quãng dài hơn|thiệt đường đi/i, 'chain before c1 does not leak c1 answer');
  const learn = (words([S.hook, S.explore, S.why.blocks.filter((b) => !b.question), S.summary]) + words(st)).toLowerCase().replace(/"alt":\{[^}]*\}/g, '');
  ['tời kéo ghe', 'trợ lực hỏng', 'đi qua trục', 'lốp non', 'bao cát', '75 n'].forEach((x) => assert.ok(!learn.includes(x), x));
  assert.doesNotMatch(learn, /mẫu c(?![a-zà-ỹ])/i, 'mẫu C');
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
