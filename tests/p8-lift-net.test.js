'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load } = require('./helpers');
const ID = 'p8-lift-net';
const H = require('./lesson-rules')(ID);

const lesson = JSON.parse(JSON.stringify(H.readLesson()).replace(/\u00a0/g, ' ')), Q = H.questions(lesson), S = lesson.steps;
const PLACES = {
  'p8lf-c1': 1, 'p8lf-c2': 0, 'p8lf-p1': 2, 'p8lf-p2': 3,
  'p8lf-p3': 0, 'p8lf-p6': 1, 'p8lf-a1': 2, 'p8lf-a2': 3
};
const plainCopy = (x) => JSON.parse(JSON.stringify(x));
const model = () => H.mount().model;
const words = (o) => JSON.stringify(o, (k, v) => (k === 'svg' ? undefined : v));
const nums = (s, re) => Array.from(s.matchAll(re), (m) => Number(m[1].replace(/ /g, '').replace(',', '.')));

/* ===== Lesson data ===== */
test(ID + ': version 1, valid, question ids and kinds, right options spread, short lines', () => {
  assert.equal(lesson.version, 1);
  const KL = load({ lessons: [ID] }).KL;
  assert.deepEqual(plainCopy(KL.validate.lesson(KL.lessons[ID])), []);
  assert.deepEqual(Object.keys(Q), ['c1', 'c2', 'p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'a1', 'a2', 'a3'].map((k) => 'p8lf-' + k));
  assert.deepEqual(['c1', 'c2', 'p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'a3'].map((k) => Q['p8lf-' + k].type + '/' + Q['p8lf-' + k].kind),
    ['mcq/explain', 'mcq/real-world', 'mcq/connect', 'mcq/find-error', 'mcq/what-if', 'numeric/compute', 'order/explain', 'mcq/real-world', 'open/explain']);
  H.checkQuestions(lesson, PLACES);
  H.checkBalance(lesson);
  assert.deepEqual([0, 1, 2, 3].map((p) => Object.values(PLACES).filter((x) => x === p).length), [2, 2, 2, 2]);
  S.why.blocks.filter((b) => b.type === 'callout').forEach((b) => assert.ok(b.text.vi.length <= 140 && H.wordCount(b.text.en) <= 45, b.text.vi));
  S.why.blocks.filter((b) => b.type === 'chain').forEach((b) => {
    assert.ok(b.items.length >= 2);
    b.items.forEach((it) => assert.ok(H.wordCount(it.text.vi) <= 22, it.text.vi));
  });
  ['vi', 'en'].forEach((l) => {
    assert.ok(H.wordCount(S.hook.reveal[l]) <= 60, l + ' ' + H.wordCount(S.hook.reveal[l]));
    S.summary.keyPoints.forEach((k) => assert.ok(H.wordCount(k.text[l]) <= 14, k.text[l]));
    assert.ok(H.wordCount(Q['p8lf-c1'].prompt[l]) <= 35 && H.wordCount(Q['p8lf-c2'].prompt[l]) <= 35, 'c1/c2 prompt ' + l);
    Object.values(Q).forEach((q) => assert.ok(H.wordCount(q.prompt[l]) <= 40, q.id + ' ' + l));
  });
  Q['p8lf-a3'].points.forEach((p) => assert.ok(p.vi.length <= 90 && p.en.length <= 90, p.vi));
  assert.ok(Q['p8lf-a3'].model.vi.length <= 280 && Q['p8lf-a3'].model.en.length <= 280, 'a3 model length');
  assert.ok(S.why.blocks.filter((b) => b.kind === 'myth').length >= 2);
  assert.equal(S.why.blocks.filter((b) => b.kind === 'warning').length, 1);
  assert.equal(S.review.cards.length, 5);
  assert.deepEqual(S.review.cards.map((c) => c.id), ['p8lf-r1', 'p8lf-r2', 'p8lf-r3', 'p8lf-r4', 'p8lf-r5']);
  assert.equal(lesson.videos.length, 2);
  lesson.videos.forEach((v) => {
    assert.equal(v.kind, 'video');
    assert.match(v.verified, /^2026-12-(27|30)$/);
    assert.match(v.url, /^https:\/\/www\.youtube\.com\/watch\?v=[\w-]{11}$/);
  });
  assert.deepEqual(S.summary.links.map((l) => l.lesson), ['p8-lever', 'p8-buoyancy']);
});

test(ID + ': skills in the map name exactly these questions', () => {
  const src = fs.readFileSync(path.join(__dirname, '..', 'js', 'skill-map.js'), 'utf8');
  const ids = Array.from(src.matchAll(/'p8-lift-net'[^\n]*'(p8lf-[^']*)'/g), (m) => m[1].split(' ')).flat().sort();
  assert.deepEqual(ids, Object.keys(Q).sort());
});

test(ID + ': safety, extension, assumptions, clean style, sources named', () => {
  const warn = S.why.blocks.filter((b) => b.kind === 'warning').map((b) => b.text.vi).join(' ');
  [/bờ sông trơn/i, /người lớn/i, /áo phao/i, /khối đá/i, /cây đòn/i].forEach((re) => assert.match(warn, re));
  assert.match(S.apply.mission.vi, /30 cm/i);
  assert.match(S.apply.mission.vi, /vạch 20/i);
  assert.match(S.apply.mission.vi, /bút chì/i);
  assert.match(S.apply.mission.vi, /moment/i);
  assert.match(lesson.summary.vi, /mở rộng/i);
  assert.match(lesson.summary.en, /extension/i);
  assert.match(S.explore.intro.vi, /giả sử/i);
  assert.match(S.apply.intro.vi, /giả sử/i);
  ['c1', 'c2', 'p1', 'p2', 'p3', 'p4', 'p6', 'a1', 'a2'].forEach((k) => assert.match(Q['p8lf-' + k].prompt.vi, /giả sử/i));
  assert.doesNotMatch(words(lesson), /SGK|Kết nối tri thức|Chân trời sáng tạo|Cánh diều|khôn lường|tuyệt đối|vô cùng/i);
  const withoutLinks = words(Object.assign({}, lesson, { steps: Object.assign({}, S, { summary: Object.assign({}, S.summary, { links: [] }) }) }));
  assert.doesNotMatch(withoutLinks, /cờ lê|cờ-lê|bập bênh|xe cút kít|thang máy|cối giã gạo nước/i);
  assert.doesNotMatch(lesson.summary.vi, /100 N|1 500 N·m|cách B/i);
  assert.ok(H.wordCount(lesson.summary.vi) <= 22 && H.wordCount(lesson.summary.en) <= 22, 'short summary');
  const raw = fs.readFileSync(path.join(__dirname, '..', 'lessons', ID, 'lesson.js'), 'utf8'), head = raw.slice(0, raw.indexOf('(function (root)'));
  ['khoahocphothong.vn', 'tuoitre.vn', 'kienthuc.net.vn', 'keralatourism.org', 'cheenavala.org', 'en.wikipedia.org', '2026-12-27', 'giả sử'].forEach((x) => assert.ok(head.includes(x), x));
});

/* ===== Answers recomputed ===== */
test(ID + ': p4 numeric answer and common errors recomputed from prompt', () => {
  const a = Q['p8lf-p4'];
  const [fNet] = nums(a.prompt.vi, /lưới (\d+) N/gi);
  const [dNet] = nums(a.prompt.vi, /trục (\d+) m phía sông/gi);
  const [fStone] = nums(a.prompt.vi, /đá (\d+) N/gi);
  const [dStone] = nums(a.prompt.vi, /đá \d+ N cách trục (\d+) m/gi);
  const [dPull] = nums(a.prompt.vi, /xuống cách trục (\d+) m/gi);
  assert.deepEqual([fNet, dNet, fStone, dStone, dPull], [300, 5, 600, 2, 3]);
  const mNet = fNet * dNet;
  const mStone = fStone * dStone;
  const mRemain = mNet - mStone;
  const fPull = mRemain / dPull;
  assert.equal(fPull, a.answer);
  assert.equal(a.tolerance, 0.5);
  assert.deepEqual(a.commonErrors.map((e) => e.value), [
    mNet / dPull,
    mRemain,
    (mNet + mStone) / dPull
  ]);
  assert.doesNotMatch(a.wrongFeedback.vi + ' ' + a.hint.vi, /1 500|1500|1 200|1200|(?<![\d.])300(?![\d.])|(?<![\d.])100(?![\d.])|500|900/);
});

test(ID + ': p5 (order) and p6 (stone table) verified against their prompts', () => {
  const p5 = Q['p8lf-p5'];
  assert.equal(p5.items.length, 5);
  p5.items.forEach((it) => { assert.ok(it.text && it.text.vi && it.text.en, 'order item has { text: Bi }'); });
  assert.match(p5.items[0].text.vi, /nới dây/i);
  assert.match(p5.items[1].text.vi, /vài phút/i);
  assert.match(p5.items[2].text.vi, /sát mặt nước/i);
  assert.match(p5.items[3].text.vi, /nhấc chậm/i);
  assert.match(p5.items[4].text.vi, /xúc cá/i);

  const p6 = Q['p8lf-p6'];
  const rows = Array.from(p6.figure.svg.matchAll(/class="trow" data-setup="([A-D])" data-f="(\d+)" data-d="([\d.]+)"/g),
    (m) => ({ name: m[1], f: +m[2], d: +m[3] }));
  assert.deepEqual(rows, [
    { name: 'A', f: 300, d: 2 },
    { name: 'B', f: 650, d: 2 },
    { name: 'C', f: 900, d: 2 },
    { name: 'D', f: 700, d: 1.5 }
  ]);
  const valid = rows.filter((r) => r.f * r.d < 1600 && 1600 - r.f * r.d <= 350);
  assert.equal(valid.length, 1);
  assert.equal(valid[0].name, 'B');
  assert.equal(valid[0].f * valid[0].d, 1300);
  assert.match(H.right(p6, 'vi'), /Cách B/i);
  assert.match(H.right(Q['p8lf-c1'], 'vi'), /moment ngược chiều/i);
  assert.match(H.right(Q['p8lf-c2'], 'vi'), /nhỏ hơn moment phía lưới một ít/i);
  assert.match(H.right(Q['p8lf-p1'], 'vi'), /3 m/i);
});

/* ===== Pictures geometry & no leaks ===== */
test(ID + ': pictures match lever scale, neutral table rows, and hide answers', () => {
  assert.equal(H.svgWords(S.hook.figure.svg, 'vi'), '?');
  /* figP1: pull spots drawn to scale 96 px/m from axle O at x = 352 */
  const spots = Array.from(Q['p8lf-p1'].figure.svg.matchAll(/class="pullpos" data-d="([\d.]+)" data-x="([\d.]+)"/g),
    (m) => ({ d: +m[1], x: +m[2] }));
  assert.equal(spots.length, 4);
  spots.forEach((p) => assert.equal(p.x, 352 - p.d * 96, 'scaled lever arm ' + p.d));
  /* figP6: all four rows share identical neutral styling */
  const p6Rows = Array.from(Q['p8lf-p6'].figure.svg.matchAll(/<rect[^>]*class="trow"[^>]*\/>/g), (m) => m[0]);
  assert.equal(p6Rows.length, 4);
  p6Rows.forEach((tag) => {
    assert.match(tag, /fill="#ffffff"/);
    assert.match(tag, /stroke="#94a3b8"/);
  });
  /* question figures never reveal answers */
  const say = (k) => H.svgWords(Q['p8lf-' + k].figure.svg, 'vi');
  assert.doesNotMatch(say('p4'), /1 500|1500|1 200|1200|(?<![\d.])100(?![\d.])|500|900/);
  ['c1', 'c2', 'p1', 'p2', 'p3', 'a1', 'a2', 'a3'].forEach((k) => assert.match(say(k), /\?/));
  assert.doesNotMatch(say('c2'), /nhỏ hơn/i);
  assert.doesNotMatch(say('a2'), /áo phao|người lớn/i);
  assert.doesNotMatch(Q['p8lf-a3'].figure.svg, /#16a34a|#15803d/);
});

test(ID + ': wrong-option feedback does not print the right option; right feedback avoids "Đúng."/"Right."', () => {
  Object.values(Q).filter((q) => q.options).forEach((q) => ['vi', 'en'].forEach((l) => q.options.forEach((o) => {
    if (!o.correct) assert.ok(!H.plain(o.feedback[l]).includes(H.plain(H.right(q, l))), q.id + ' ' + o.feedback[l]);
    else assert.doesNotMatch(o.feedback[l], /^(Đúng|Right)[.!,]/);
  })));
});

/* ===== Rule 91 on every figure ===== */
test(ID + ': rule 91 on every figure', () => {
  H.rule91Negatives();
  const figs = H.allSvgs(lesson);
  assert.ok(figs.length >= 24, 'expected at least 24 SVGs, got ' + figs.length);
  const bad = [];
  figs.forEach(([where, svg]) => { try { H.checkRule91Svg(svg, where); } catch (e) { bad.push(e.message); } });
  assert.deepEqual(bad, []);
  assert.ok(Object.values(Q).some((q) => q.kind === 'connect' && q.figure && q.figure.svg.includes('<svg')), 'a connect question with a figure');
});

/* ===== Widget ===== */
const TASKS = ['p8lf-t1', 'p8lf-t2'];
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

test(ID + ': widget answers, fixed places, and drawn pull bars/badges follow physics', () => {
  const M = plainCopy(model()), w = H.mount();
  assert.deepEqual(answers(0), [0, 2, 2, 1, 1, 0]);
  assert.deepEqual(answers(1), [2, 0, 0, 1, 1, 2]);
  assert.equal(M.NEED, 4);
  const barByAns = { 0: 84, 1: 52, 2: 22 };
  M.GAMES.forEach((g, gi) => {
    press(w, 'mode', gi);
    g.cases.forEach((c, i) => {
      press(w, 'case', i);
      assert.equal(c.opts.length, 3);
      press(w, 'pick', c.answer);
      if (!gi) {
        const m = w.svg().match(/class="pullbar" data-h="(\d+)"/);
        assert.ok(m, c.id + ' pullbar');
        assert.equal(+m[1], barByAns[c.answer], c.id + ' pullbar height');
      } else {
        assert.match(w.svg(), new RegExp('>' + 'ABC'[c.answer] + '</text>'), c.id + ' clue letter');
      }
    });
  });
});

test(ID + ': the result is drawn and said only after the guess', () => {
  const w = H.mount(), M = plainCopy(w.model);
  assert.deepEqual(w.calls, []);
  M.GAMES.forEach((g, gi) => {
    press(w, 'mode', gi);
    g.cases.forEach((c, i) => {
      press(w, 'case', i);
      assert.ok(!w.says('vi').includes(c.why.vi) && !w.says('en').includes(c.why.en));
      assert.doesNotMatch(w.svg(), /class="(found|pullbar)"/);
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
  H.checkSeenBefore(lesson, states(), 'p8lf-p2');
  const idxC1 = S.why.blocks.findIndex((b) => b.question && b.question.id === 'p8lf-c1');
  const idxC2 = S.why.blocks.findIndex((b) => b.question && b.question.id === 'p8lf-c2');
  const beforeC1 = words([S.hook, S.explore, S.why.blocks.slice(0, idxC1)]).toLowerCase();
  const beforeC2 = words([S.hook, S.explore, S.why.blocks.slice(0, idxC2)]).toLowerCase();
  assert.doesNotMatch(beforeC1, /giỏ đá|hôm qua|hôm nay/i);
  assert.doesNotMatch(beforeC2, /nhỏ hơn moment phía lưới một ít/i);
  const learn = (words([S.hook, S.explore, S.why.blocks.filter((b) => !b.question), S.summary]) + words(states())).toLowerCase().replace(/"alt":\{[^}]*\}/g, '');
  ['100 n', '1 500 n·m', '1 200 n·m', '600 n', '650', '900', '1 600', '1 300', 'thanh chắn', '400 n'].forEach((x) => assert.ok(!learn.includes(x), x));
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
