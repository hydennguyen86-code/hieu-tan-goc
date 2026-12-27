'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load } = require('./helpers');
const ID = 'p8-water-clock';
const H = require('./lesson-rules')(ID);

const lesson = JSON.parse(JSON.stringify(H.readLesson()).replace(/\u00a0/g, ' ')), Q = H.questions(lesson), S = lesson.steps;
const PLACES = {
  'p8wc-c1': 1, 'p8wc-c2': 2, 'p8wc-p1': 3, 'p8wc-p2': 0,
  'p8wc-p3': 2, 'p8wc-p6': 1, 'p8wc-a1': 0, 'p8wc-a2': 3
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
  assert.deepEqual(Object.keys(Q), ['c1', 'c2', 'p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'a1', 'a2', 'a3'].map((k) => 'p8wc-' + k));
  assert.deepEqual(['c1', 'c2', 'p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'a3'].map((k) => Q['p8wc-' + k].type + '/' + Q['p8wc-' + k].kind),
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
    assert.ok(H.wordCount(Q['p8wc-c1'].prompt[l]) <= 35 && H.wordCount(Q['p8wc-c2'].prompt[l]) <= 35, 'c1/c2 prompt ' + l);
    Object.values(Q).forEach((q) => assert.ok(H.wordCount(q.prompt[l]) <= 40, q.id + ' ' + l));
  });
  Q['p8wc-a3'].points.forEach((p) => assert.ok(p.vi.length <= 90 && p.en.length <= 90, p.vi));
  assert.ok(Q['p8wc-a3'].model.vi.length <= 280 && Q['p8wc-a3'].model.en.length <= 280, 'a3 model length');
  assert.ok(S.why.blocks.filter((b) => b.kind === 'myth').length >= 2);
  assert.equal(S.why.blocks.filter((b) => b.kind === 'warning').length, 1);
  assert.equal(S.review.cards.length, 5);
  assert.deepEqual(S.review.cards.map((c) => c.id), ['p8wc-r1', 'p8wc-r2', 'p8wc-r3', 'p8wc-r4', 'p8wc-r5']);
  assert.equal(lesson.videos.length, 2);
  lesson.videos.forEach((v) => {
    assert.equal(v.kind, 'video');
    assert.equal(v.verified, '2026-12-27');
    assert.match(v.url, /^https:\/\/www\.youtube\.com\/watch\?v=[\w-]{11}$/);
  });
  assert.deepEqual(S.summary.links.map((l) => l.lesson), ['p8-fluid-pressure', 'p8-buoyancy']);
});

test(ID + ': skills in the map name exactly these questions', () => {
  const src = fs.readFileSync(path.join(__dirname, '..', 'js', 'skill-map.js'), 'utf8');
  const ids = Array.from(src.matchAll(/'p8-water-clock'[^\n]*'(p8wc-[^']*)'/g), (m) => m[1].split(' ')).flat().sort();
  assert.deepEqual(ids, Object.keys(Q).sort());
});

test(ID + ': safety, extension, assumptions, clean style, sources named', () => {
  const warn = S.why.blocks.filter((b) => b.kind === 'warning').map((b) => b.text.vi).join(' ');
  [/đục lỗ chai/i, /người lớn/i, /lau ngay nước đổ/i, /chậu nước sâu gần em nhỏ/i].forEach((re) => assert.match(warn, re));
  assert.match(S.apply.mission.vi, /đã cắt bỏ phần miệng/i);
  assert.match(S.apply.mission.vi, /5 phút/i);
  assert.match(S.apply.mission.vi, /lau khô/i);
  assert.match(lesson.summary.vi, /mở rộng/i);
  assert.match(lesson.summary.en, /extension/i);
  assert.match(S.explore.intro.vi, /giả sử/i);
  assert.match(S.apply.intro.vi, /giả sử/i);
  assert.match(Q['p8wc-c1'].prompt.vi, /giả sử/i);
  assert.match(Q['p8wc-p1'].prompt.vi, /giả sử/i);
  assert.match(Q['p8wc-p4'].prompt.vi, /giả sử/i);
  assert.match(Q['p8wc-p6'].prompt.vi, /giả sử/i);
  assert.match(Q['p8wc-a2'].prompt.vi, /giả sử/i);
  assert.doesNotMatch(words(lesson), /SGK|Kết nối tri thức|Chân trời sáng tạo|Cánh diều|khôn lường|tuyệt đối|vô cùng|Torricelli|căn bậc hai/i);
  assert.doesNotMatch(lesson.summary.vi, /7,5 mm|0,75 cm|150 ml|ống tràn/i);
  assert.ok(H.wordCount(lesson.summary.vi) <= 22 && H.wordCount(lesson.summary.en) <= 22, 'short summary');
  const raw = fs.readFileSync(path.join(__dirname, '..', 'lessons', ID, 'lesson.js'), 'utf8'), head = raw.slice(0, raw.indexOf('(function (root)'));
  ['cabinet.ox.ac.uk', 'atlas.watchmuseum.org', '10.17171/3-53-12', 'illustrated-physics.com', 'mathshistory.st-andrews.ac.uk', 'vusta.vn', 'thanhnien.vn', 'anninhthudo.vn', '2026-12-27', 'giả sử'].forEach((x) => assert.ok(head.includes(x), x));
});

/* ===== Answers recomputed ===== */
test(ID + ': p4 numeric answer and common errors recomputed from prompt', () => {
  const a = Q['p8wc-p4'];
  const [dropsPerMin] = nums(a.prompt.vi, /(\d+) giọt mỗi phút/g);
  const [dropsPerMl] = nums(a.prompt.vi, /(\d+) giọt là 1 ml/g);
  const [baseArea] = nums(a.prompt.vi, /đáy (\d+) cm²/g);
  assert.deepEqual([dropsPerMin, dropsPerMl, baseArea], [50, 20, 200]);
  const dropsPerHr = dropsPerMin * 60;
  const volMl = dropsPerHr / dropsPerMl;
  const heightCm = volMl / baseArea;
  const heightMm = heightCm * 10;
  assert.equal(heightMm, a.answer);
  assert.deepEqual(a.commonErrors.map((e) => e.value), [
    heightCm,
    volMl,
    ((dropsPerMin / dropsPerMl) / baseArea) * 10
  ]);
  assert.doesNotMatch(a.wrongFeedback.vi + ' ' + a.hint.vi, /7,5|0,75|(?<![,.])\b150\b|3 000|0,125/);
});

test(ID + ': p5 (order) and p6 (hourly table) verified against their prompts', () => {
  const p5 = Q['p8wc-p5'];
  assert.equal(p5.items.length, 5);
  p5.items.forEach((it) => { assert.ok(it.text && it.text.vi && it.text.en, 'order item has { text: Bi }'); });
  assert.match(p5.items[0].text.vi, /chén đồng rỗng/i);
  assert.match(p5.items[1].text.vi, /len qua lỗ nhỏ/i);
  assert.match(p5.items[2].text.vi, /nặng dần/i);
  assert.match(p5.items[3].text.vi, /chìm hẳn xuống đáy/i);
  assert.match(p5.items[4].text.vi, /gõ kẻng báo giờ/i);

  const p6 = Q['p8wc-p6'];
  const rows = Array.from(p6.figure.svg.matchAll(/class="trow" data-clock="([A-D])" data-h="(\d+),(\d+),(\d+)"/g),
    (m) => ({ name: m[1], h: [+m[2], +m[3], +m[4]] }));
  assert.deepEqual(rows, [
    { name: 'A', h: [5, 9, 12] },
    { name: 'B', h: [4, 8, 12] },
    { name: 'C', h: [6, 11, 15] },
    { name: 'D', h: [3, 7, 12] }
  ]);
  const steady = rows.filter((r) => {
    const d1 = r.h[0], d2 = r.h[1] - r.h[0], d3 = r.h[2] - r.h[1];
    return d1 === d2 && d2 === d3;
  });
  assert.equal(steady.length, 1);
  assert.equal(steady[0].name, 'B');
  assert.match(H.right(p6, 'vi'), /Đồng hồ B/i);
  assert.match(H.right(Q['p8wc-c1'], 'vi'), /áp suất ở lỗ giảm/i);
  assert.match(H.right(Q['p8wc-c2'], 'vi'), /ống tràn/i);
});

/* ===== Pictures geometry & no leaks ===== */
test(ID + ': pictures match pot depths/widths, neutral table rows, and hide answers', () => {
  assert.equal(H.svgWords(S.hook.figure.svg, 'vi'), '?');
  /* figP1: 4 pots A(64, 72), B(34, 48), C(46, 96), D(64, 48) -> B & D match water depth (48 px = 12 cm) with different widths */
  const p1Pots = Array.from(Q['p8wc-p1'].figure.svg.matchAll(/class="pot-body" data-topw="([\d.]+)" data-botw="([\d.]+)" data-wh="([\d.]+)"/g),
    (m) => ({ w: +m[1], wh: +m[3] }));
  assert.deepEqual(p1Pots, [{ w: 64, wh: 72 }, { w: 34, wh: 48 }, { w: 46, wh: 96 }, { w: 64, wh: 48 }]);
  assert.equal(p1Pots[1].wh, p1Pots[3].wh, 'B and D share equal water depth');
  assert.notEqual(p1Pots[1].w, p1Pots[3].w, 'B and D have different widths');
  /* figP6: all four rows share the same neutral styling */
  const p6Rows = Array.from(Q['p8wc-p6'].figure.svg.matchAll(/<rect[^>]*class="trow"[^>]*\/>/g), (m) => m[0]);
  assert.equal(p6Rows.length, 4);
  p6Rows.forEach((tag) => {
    assert.match(tag, /fill="#ffffff"/);
    assert.match(tag, /stroke="#94a3b8"/);
  });
  /* question figures never reveal answers */
  const say = (k) => H.svgWords(Q['p8wc-' + k].figure.svg, 'vi');
  assert.doesNotMatch(say('p4'), /7,5|0,75|(?<![,.])\b150\b|3 000|0,125/);
  ['c1', 'c2', 'p2', 'p3', 'a1', 'a2', 'a3'].forEach((k) => assert.match(say(k), /\?/));
  assert.doesNotMatch(say('c2'), /ống tràn|rót thêm/i);
  assert.doesNotMatch(say('a2'), /tháo rửa|lọc nước/i);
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
const TASKS = ['p8wc-t1', 'p8wc-t2'];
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

test(ID + ': widget answers, fixed places, and drawn rate bars/badges follow physics', () => {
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
        const m = w.svg().match(/class="ratebar" data-h="(\d+)"/);
        assert.ok(m, c.id + ' ratebar');
        assert.equal(+m[1], barByAns[c.answer], c.id + ' ratebar height');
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
      assert.doesNotMatch(w.svg(), /class="(found|ratebar)"/);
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
  /* Widget case selector buttons are numbered 1..6, an unrelated coincidence with c1's 6 cm and 2 cm. */
  H.checkSeenBefore(lesson, states(), 'p8wc-p2', (sc, qid) => qid === 'p8wc-c1' && sc.startsWith('widget state'));
  const idxC1 = S.why.blocks.findIndex((b) => b.question && b.question.id === 'p8wc-c1');
  const idxC2 = S.why.blocks.findIndex((b) => b.question && b.question.id === 'p8wc-c2');
  const beforeC1 = words([S.hook, S.explore, S.why.blocks.slice(0, idxC1)]).toLowerCase();
  const whyBeforeC2 = words([S.hook, S.explore, S.why.blocks.slice(0, idxC2)]).toLowerCase();
  assert.doesNotMatch(beforeC1, /6 cm|2 cm|giờ thứ tư/i);
  assert.doesNotMatch(whyBeforeC2, /ống tràn|rót thêm liên tục/i);
  const learn = (words([S.hook, S.explore, S.why.blocks.filter((b) => !b.question), S.summary]) + words(states())).toLowerCase().replace(/"alt":\{[^}]*\}/g, '');
  ['7,5 mm', '0,75 cm', '150 ml', '3 000 giọt', '50 giọt', '200 cm²', 'đêm đông lạnh', 'sau 3 tháng', 'tháo rửa sạch'].forEach((x) => assert.ok(!learn.includes(x), x));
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
