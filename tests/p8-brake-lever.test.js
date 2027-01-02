'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load } = require('./helpers');
const ID = 'p8-brake-lever';
const H = require('./lesson-rules')(ID);

const lesson = JSON.parse(JSON.stringify(H.readLesson()).replace(/\u00a0/g, ' ')), Q = H.questions(lesson), S = lesson.steps;
const PLACES = {
  'p8bt-c1': 1, 'p8bt-c2': 0, 'p8bt-p1': 2, 'p8bt-p2': 3,
  'p8bt-p3': 1, 'p8bt-p6': 2, 'p8bt-a1': 0, 'p8bt-a2': 3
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
  assert.deepEqual(Object.keys(Q), ['c1', 'c2', 'p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'a1', 'a2', 'a3'].map((k) => 'p8bt-' + k));
  assert.deepEqual(['c1', 'c2', 'p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'a1', 'a2', 'a3'].map((k) => Q['p8bt-' + k].type + '/' + Q['p8bt-' + k].kind),
    ['mcq/explain', 'mcq/real-world', 'mcq/connect', 'mcq/find-error', 'mcq/what-if', 'numeric/compute', 'order/explain', 'mcq/real-world', 'mcq/real-world', 'mcq/real-world', 'open/explain']);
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
    assert.ok(H.wordCount(Q['p8bt-c1'].prompt[l]) <= 35 && H.wordCount(Q['p8bt-c2'].prompt[l]) <= 35, 'c1/c2 prompt ' + l);
    Object.values(Q).forEach((q) => assert.ok(H.wordCount(q.prompt[l]) <= 40, q.id + ' ' + l));
  });
  Q['p8bt-a3'].points.forEach((p) => assert.ok(p.vi.length <= 90 && p.en.length <= 90, p.vi));
  assert.ok(Q['p8bt-a3'].model.vi.length <= 280 && Q['p8bt-a3'].model.en.length <= 280, 'a3 model length');
  assert.ok(S.why.blocks.filter((b) => b.kind === 'myth').length >= 2);
  assert.equal(S.why.blocks.filter((b) => b.kind === 'warning').length, 1);
  assert.equal(S.review.cards.length, 5);
  assert.deepEqual(S.review.cards.map((c) => c.id), ['p8bt-r1', 'p8bt-r2', 'p8bt-r3', 'p8bt-r4', 'p8bt-r5']);
  assert.equal(lesson.videos.length, 2);
  lesson.videos.forEach((v) => {
    assert.equal(v.kind, 'video');
    assert.equal(v.verified, '2027-01-02');
    assert.match(v.url, /^https:\/\/www\.youtube\.com\/watch\?v=[\w-]{11}$/);
  });
  assert.deepEqual(S.summary.links.map((l) => l.lesson), ['p8-lever']);
});

test(ID + ': skills in the map name exactly these questions', () => {
  const src = fs.readFileSync(path.join(__dirname, '..', 'js', 'skill-map.js'), 'utf8');
  const ids = Array.from(src.matchAll(/'p8-brake-lever'[^\n]*'(p8bt-[^']*)'/g), (m) => m[1].split(' ')).flat().sort();
  assert.deepEqual(ids, Object.keys(Q).sort());
});

test(ID + ': safety, extension, assumptions, facts, clean style, sources named', () => {
  const warn = S.why.blocks.filter((b) => b.kind === 'warning').map((b) => b.text.vi).join(' ');
  assert.equal(warn, 'Trước khi chạy xe: bóp thử hai thắng, đội nón. Thắng lỏng thì đừng chạy. Té đập đầu mà ngất hay lơ mơ: gọi 115 hoặc 113 ngay.');
  assert.equal(S.review.cards[4].back.vi, warn);
  assert.match(S.apply.mission.vi, /chân chống/i);
  assert.match(S.apply.mission.vi, /đầu ngoài/i);
  assert.match(S.apply.mission.vi, /3 lần/i);
  assert.match(S.apply.mission.vi, /2 câu/i);
  assert.match(lesson.summary.vi, /mở rộng/i);
  assert.match(lesson.summary.en, /extension/i);
  assert.ok(lesson.summary.vi.length <= 160 && H.wordCount(lesson.summary.vi) <= 22 && H.wordCount(lesson.summary.en) <= 22, 'short summary');
  assert.match(S.explore.intro.vi, /giả sử/i);
  assert.match(S.apply.intro.vi, /giả sử/i);
  ['c1', 'c2', 'p2', 'p3', 'p4', 'p6', 'a1', 'a2'].forEach((k) => assert.match(Q['p8bt-' + k].prompt.vi, /giả sử/i));
  const allText = words(lesson);
  assert.doesNotMatch(allText, /SGK|Kết nối tri thức|Chân trời sáng tạo|Cánh diều|khôn lường|tuyệt đối|vô cùng|ở câu trên|lợi thế cơ học|hiệu suất|moment cản|tỉ số truyền|gia tốc|mechanical advantage|efficiency|gear ratio|acceleration/i);
  assert.match(allText, /4,5 lần/i);
  assert.match(allText, /16 mm/i);
  assert.match(allText, /2 mm/i);
  const raw = fs.readFileSync(path.join(__dirname, '..', 'lessons', ID, 'lesson.js'), 'utf8'), head = raw.slice(0, raw.indexOf('(function (root)'));
  ['sheldonbrown.com/cantilever-geometry.html', 'sheldonbrown.com/rim-brakes.html', 'nhs.uk/conditions/head-injury-and-concussion/', '1166/QĐ-TTg', 'tQR0_havbkA', 'XasogOUD-F8', '2026-12-31', '[trích]', 'giả sử'].forEach((x) => assert.ok(head.includes(x), x));
});

/* ===== Answers recomputed ===== */
test(ID + ': p4 numeric answer and common errors recomputed from prompt', () => {
  const a = Q['p8bt-p4'];
  const pullN = nums(a.prompt.vi, /cần lực (\d+) N/gi)[0];
  const cableMm = nums(a.prompt.vi, /móc cách chốt (\d+) mm/gi)[0];
  const tipMm = nums(a.prompt.vi, /đầu ngoài cách chốt (\d+) mm/gi)[0];
  const inMm = nums(a.prompt.vi, /sát trong cách chốt (\d+) mm/gi)[0];
  assert.deepEqual([pullN, cableMm, tipMm, inMm], [180, 24, 72, 30]);
  const fTip = (pullN * cableMm) / tipMm;
  const fIn = (pullN * cableMm) / inMm;
  const diff = fIn - fTip;
  assert.equal(diff, a.answer);
  assert.equal(a.tolerance, 0);
  assert.deepEqual(a.commonErrors.map((e) => e.value), [fIn, fTip, fIn + fTip]);
  assert.doesNotMatch(a.wrongFeedback.vi + ' ' + a.hint.vi, /(?<![\d.])(84|144|60|204)(?![\d.])/);
});

test(ID + ': p5 (order) and p6 (lever table) verified against prompts and separated from p4', () => {
  const p5 = Q['p8bt-p5'];
  assert.equal(p5.items.length, 5);
  p5.items.forEach((it) => { assert.ok(it.text && it.text.vi && it.text.en, 'order item has { text: Bi }'); });
  assert.match(p5.items[0].text.vi, /ngón tay bóp/i);
  assert.match(p5.items[1].text.vi, /quay quanh chốt.*kéo/i);
  assert.match(p5.items[2].text.vi, /hai càng thắng khép/i);
  assert.match(p5.items[3].text.vi, /má cao su ép/i);
  assert.match(p5.items[4].text.vi, /ma sát.*chậm lại/i);

  const p6 = Q['p8bt-p6'];
  const rows = Array.from(p6.figure.svg.matchAll(/class="trow" data-lever="([A-D])" data-force="(\d+)" data-travel="(\d+)"/g),
    (m) => ({ name: m[1], force: +m[2], travel: +m[3] }));
  assert.deepEqual(rows.map((r) => [r.name, r.force, r.travel]), [
    ['A', 22, 71],
    ['B', 96, 18],
    ['C', 38, 33],
    ['D', 67, 52]
  ]);
  const best = rows.filter((r) => r.force <= 45 && r.travel <= 40);
  assert.equal(best.length, 1);
  assert.equal(best[0].name, 'C');
  assert.match(H.right(p6, 'vi'), /Tay thắng C/i);

  /* p6 numbers must not collide with p4 numbers */
  const p4Nums = new Set([180, 24, 72, 30, 84, 144, 60, 204]);
  H.numbersIn(H.svgWords(p6.figure.svg, 'vi') + ' ' + p6.prompt.vi).forEach((n) => {
    assert.ok(!p4Nums.has(n), 'p6 number overlaps p4: ' + n);
  });
});

/* ===== Pictures geometry, neutral table & a3, no leaks ===== */
test(ID + ': pictures match scenes, neutral table & a3, and hide answers', () => {
  assert.match(H.svgWords(S.hook.figure.svg, 'vi'), /\?/);
  const p6Rows = Array.from(Q['p8bt-p6'].figure.svg.matchAll(/<rect[^>]*class="trow"[^>]*\/>/g), (m) => m[0]);
  assert.equal(p6Rows.length, 4);
  p6Rows.forEach((tag) => {
    assert.match(tag, /fill="#ffffff"/);
    assert.match(tag, /stroke="#94a3b8"/);
  });
  const say = (k) => H.svgWords(Q['p8bt-' + k].figure.svg, 'vi');
  assert.doesNotMatch(say('p4'), /(?<![\d.])(84|144|60|204)(?![\d.])/);
  ['c1', 'c2', 'p1', 'p2', 'p3', 'p4', 'a1', 'a2', 'a3'].forEach((k) => assert.match(say(k), /\?/));
  assert.doesNotMatch(Q['p8bt-a3'].figure.svg, /#16a34a|#15803d|#1d4ed8|#2563eb|#7c3aed|#ea580c|#fb923c|#a16207|#713f12/);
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
  assert.ok(figs.length >= 21, 'expected at least 21 SVGs, got ' + figs.length);
  const bad = [];
  figs.forEach(([where, svg]) => { try { H.checkRule91Svg(svg, where); } catch (e) { bad.push(e.message); } });
  assert.deepEqual(bad, []);
  assert.ok(Object.values(Q).some((q) => q.kind === 'connect' && q.figure && q.figure.svg.includes('<svg')), 'a connect question with a figure');
});

/* ===== Widget ===== */
const TASKS = ['p8bt-t1', 'p8bt-t2'];
const find = (w, role, v) => w.role(role).all((x) => x.tag === 'button' && x.getAttribute('data-value') === String(v))[0];
const press = (w, role, v) => { const b = find(w, role, v); assert.ok(b && w.shown(b), role + ' ' + v); b.dispatch('click'); };
const guess = (w, c, p) => { press(w, 'case', c); press(w, 'pick', p); };
const answers = (g) => plainCopy(model().GAMES[g].cases.map((c) => c.answer));

function states() {
  const w = H.mount(), out = [];
  const snap = () => {
    const svg = w.svg();
    H.checkRule91Svg(svg, 'widget');
    out.push({ vi: w.says('vi') + ' · ' + H.svgWords(svg, 'vi'), en: w.says('en') + ' · ' + H.svgWords(svg, 'en') });
  };
  [0, 1].forEach((g) => {
    press(w, 'mode', g);
    answers(g).forEach((a, c) => { press(w, 'case', c); snap(); press(w, 'pick', a); snap(); });
  });
  return out;
}

test(ID + ': widget answers, lever positions, and drawn markers follow lever physics', () => {
  const M = plainCopy(model()), w = H.mount();
  assert.deepEqual(answers(0), [1, 0, 0, 2, 2, 1]);
  assert.deepEqual(answers(1), [0, 2, 2, 1, 1, 0]);
  assert.equal(M.NEED, 4);
  press(w, 'mode', 0);
  press(w, 'case', 1);
  const farF = Array.from(w.svg().matchAll(/data-finger="(\d+)"/g), (m) => +m[1]);
  assert.ok(farF[1] > farF[0], '80 mm finger drawn farther than 60 mm reference');
  press(w, 'case', 3);
  const nearF = Array.from(w.svg().matchAll(/data-finger="(\d+)"/g), (m) => +m[1]);
  assert.ok(nearF[1] < nearF[0], '40 mm finger drawn nearer than 60 mm reference');

  M.GAMES.forEach((g, gi) => {
    press(w, 'mode', gi);
    g.cases.forEach((c, i) => {
      press(w, 'case', i);
      assert.equal(c.opts.length, 3);
      press(w, 'pick', c.answer);
      if (!gi) {
        assert.match(w.svg(), new RegExp('class="badge" data-ans="' + c.answer + '"'), c.id + ' badge');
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
      assert.doesNotMatch(w.svg(), /class="(found|badge)"/);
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
  H.checkSeenBefore(lesson, states(), 'p8bt-p2');
  const idxC1 = S.why.blocks.findIndex((b) => b.question && b.question.id === 'p8bt-c1');
  const beforeC1 = words([S.hook, S.explore, S.why.blocks.slice(0, idxC1)]).toLowerCase();
  assert.doesNotMatch(beforeC1, /tay thắng ngắn|xe trẻ em|xe của em/i);
  const general = words([S.hook, S.explore, S.why.blocks.filter((b) => !b.question && b.kind !== 'warning'), S.summary]).toLowerCase();
  assert.doesNotMatch(general, /tay nắm cửa|không lợi cả hai đường|dây bị giãn|dây gỉ|vành ướt|xuống dốc/i);
  const learn = (words([S.hook, S.explore, S.why.blocks.filter((b) => !b.question), S.summary]) + words(states())).toLowerCase().replace(/"alt":\{[^}]*\}/g, '');
  ['84', '144', '204', '180 n', '24 mm', '72 mm'].forEach((x) => assert.ok(!learn.includes(x), x));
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
