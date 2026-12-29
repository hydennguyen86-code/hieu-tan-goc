'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load } = require('./helpers');
const ID = 'p8-chimney';
const H = require('./lesson-rules')(ID);

const lesson = JSON.parse(JSON.stringify(H.readLesson()).replace(/\u00a0/g, ' ')), Q = H.questions(lesson), S = lesson.steps;
const PLACES = { 'p8cy-c1': 1, 'p8cy-c2': 2, 'p8cy-p1': 0, 'p8cy-p2': 3, 'p8cy-p3': 2, 'p8cy-p6': 1, 'p8cy-a1': 0, 'p8cy-a2': 3 };
const chain = S.why.blocks.filter((b) => b.type === 'chain').flatMap((b) => b.items);
const plainCopy = (x) => JSON.parse(JSON.stringify(x));
const model = () => H.mount().model;
const words = (o) => JSON.stringify(o, (k, v) => (k === 'svg' ? undefined : v));
const nums = (s, re) => Array.from(s.matchAll(re), (m) => Number(m[1].replace(/ /g, '').replace(',', '.')));

/* ===== Lesson data ===== */
test(ID + ': version 1, valid, question ids and kinds, right options spread, short lines', () => {
  assert.equal(lesson.version, 1);
  const KL = load({ lessons: [ID] }).KL;
  assert.deepEqual(plainCopy(KL.validate.lesson(KL.lessons[ID])), []);
  assert.deepEqual(Object.keys(Q), ['c1', 'c2', 'p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'a1', 'a2', 'a3'].map((k) => 'p8cy-' + k));
  assert.deepEqual(['p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'a3'].map((k) => Q['p8cy-' + k].type + '/' + Q['p8cy-' + k].kind),
    ['mcq/connect', 'mcq/find-error', 'mcq/what-if', 'numeric/compute', 'order/explain', 'mcq/real-world', 'open/explain']);
  H.checkQuestions(lesson, PLACES);
  H.checkBalance(lesson);
  assert.deepEqual([0, 1, 2, 3].map((p) => Object.values(PLACES).filter((x) => x === p).length), [2, 2, 2, 2]);
  S.why.blocks.filter((b) => b.type === 'chain').forEach((b) => {
    assert.ok(b.items.length >= 2, 'chain needs at least 2 items');
    b.items.forEach((it) => assert.ok(H.wordCount(it.text.vi) <= 22, it.text.vi));
  });
  ['p8cy-c1', 'p8cy-c2'].forEach((id) => ['vi', 'en'].forEach((l) => {
    assert.ok(H.wordCount(Q[id].prompt[l]) <= 35, id + ' ' + l + ' ' + H.wordCount(Q[id].prompt[l]));
  }));
  S.why.blocks.filter((b) => b.type === 'callout').forEach((b) => assert.ok(b.text.vi.length <= 140 && H.wordCount(b.text.en) <= 45, b.text.vi));
  ['vi', 'en'].forEach((l) => {
    assert.ok(H.wordCount(S.hook.reveal[l]) <= 60, l + ' ' + H.wordCount(S.hook.reveal[l]));
    S.summary.keyPoints.forEach((k) => assert.ok(H.wordCount(k.text[l]) <= 14, k.text[l]));
  });
  Q['p8cy-a3'].points.forEach((p) => assert.ok(p.vi.length <= 90, p.vi));
  assert.ok(Q['p8cy-a3'].model.vi.length <= 280, 'a3 model length ' + Q['p8cy-a3'].model.vi.length);
  assert.equal(S.why.blocks.filter((b) => b.kind === 'myth').length, 1);
  assert.equal(S.why.blocks.filter((b) => b.kind === 'warning').length, 1);
  assert.equal(S.review.cards.length, 5);
  assert.deepEqual(S.review.cards.map((c) => c.id), ['p8cy-r1', 'p8cy-r2', 'p8cy-r3', 'p8cy-r4', 'p8cy-r5']);
  assert.equal(lesson.videos.length, 2);
  lesson.videos.forEach((v) => {
    assert.equal(v.kind, 'video');
    assert.equal(v.verified, '2026-12-27');
    assert.match(v.url, /^https:\/\/www\.youtube\.com\/watch\?v=[\w-]{11}$/);
  });
  assert.deepEqual(S.summary.links.map((l) => l.lesson), ['p8-heat-transfer', 'p8-pressure', 'p8-buoyancy']);
});

test(ID + ': skills in the map name exactly these questions', () => {
  const src = fs.readFileSync(path.join(__dirname, '..', 'js', 'skill-map.js'), 'utf8');
  const ids = Array.from(src.matchAll(/'p8-chimney'[^\n]*'(p8cy-[^']*)'/g), (m) => m[1].split(' ')).flat().sort();
  assert.deepEqual(ids, Object.keys(Q).sort());
});

test(ID + ': safety, extension, assumptions, clean style, sources named', () => {
  const warn = S.why.blocks.filter((b) => b.kind === 'warning').map((b) => b.text.vi).join(' ');
  [/phòng kín/i, /khí độc/i, /mở cửa/i, /người lớn/i].forEach((re) => assert.match(warn, re));
  const safety = warn + ' ' + S.review.cards.find((c) => c.id === 'p8cy-r5').back.vi;
  [/carbon monoxide/i, /trèo mái/i, /nghịch lửa/i].forEach((re) => assert.match(safety, re));
  assert.match(S.apply.mission.vi, /không dùng lửa/i);
  assert.match(S.apply.mission.vi, /tủ lạnh/i);
  assert.match(S.apply.mission.vi, /dải giấy/i);
  assert.match(S.apply.mission.vi, /người lớn/i);
  assert.match(lesson.summary.vi, /mở rộng/i);
  assert.match(lesson.summary.en, /extension/i);
  assert.match(S.explore.intro.vi, /giả sử/i);
  assert.match(S.apply.intro.vi, /giả sử/i);
  assert.match(Q['p8cy-p1'].prompt.vi, /giả sử/i);
  assert.match(Q['p8cy-p4'].prompt.vi, /giả sử/i);
  assert.match(Q['p8cy-p6'].prompt.vi, /giả sử/i);
  assert.doesNotMatch(words(lesson), /SGK|Kết nối tri thức|Chân trời sáng tạo|Cánh diều|khôn lường|tuyệt đối|vô cùng|bom đạn|thương vong|sơ cứu/i);
  assert.doesNotMatch(lesson.summary.vi, /4,5|18 Pa|24 Pa|15 Pa|Hoàng Cầm/i);
  assert.ok(H.wordCount(lesson.summary.vi) <= 22 && H.wordCount(lesson.summary.en) <= 22, 'short summary');
  const raw = fs.readFileSync(path.join(__dirname, '..', 'lessons', ID, 'lesson.js'), 'utf8'), head = raw.slice(0, raw.indexOf('(function (root)'));
  ['extension.missouri.edu', 'woodheat.org', 'nrc-publications.canada.ca', 'learning.noraweb.org', 'dantri.com.vn', 'svhttdl.dienbien.gov.vn', '2026-12-27', 'giả sử', 'coi như', '12 N/m³'].forEach((x) => assert.ok(head.includes(x), x));
});

/* ===== Answers recomputed ===== */
test(ID + ': p1, p4 numeric, p5 order, and p6 table recomputed from prompts and figures', () => {
  const p1 = Q['p8cy-p1'];
  const h1 = nums(p1.prompt.vi, /(\d+) m/g)[0], [dx, dy] = nums(p1.prompt.vi, /d = (\d+) N\/m³/g);
  assert.deepEqual([h1, dx, dy], [5, 12, 9]);
  assert.equal((dx - dy) * h1, 15);
  assert.match(H.right(p1, 'vi'), /Kém X 15 Pa/i);

  const p4 = Q['p8cy-p4'];
  const [dOut, dIn] = nums(p4.prompt.vi, /d = (\d+) N\/m³/g), dp = nums(p4.prompt.vi, /(\d+) Pa/g)[0];
  assert.deepEqual([dOut, dIn, dp], [12, 8, 18]);
  assert.equal(dp / (dOut - dIn), p4.answer);
  assert.deepEqual(p4.commonErrors.map((e) => e.value), [dp / dOut, dp / dIn, dp / (dOut + dIn)]);
  assert.doesNotMatch(p4.wrongFeedback.vi + ' ' + p4.hint.vi, /4,5|4\.5|\b4 Pa\b/i);

  const p5 = Q['p8cy-p5'];
  assert.equal(p5.items.length, 4);
  p5.items.forEach((it) => {
    assert.ok(it.text && it.text.vi && it.text.en, 'order item has { text: Bi }');
    assert.doesNotMatch(it.text.vi, /đầu tiên|sau đó|tiếp theo|cuối cùng/i);
  });
  assert.match(p5.items[0].text.vi, /nóng lên và nở ra/i);
  assert.match(p5.items[1].text.vi, /áp suất ở chân ống/i);
  assert.match(p5.items[2].text.vi, /tràn vào qua cửa bếp/i);
  assert.match(p5.items[3].text.vi, /khói thoát đều/i);
  p5.items.forEach((it) => assert.doesNotMatch(it.text.vi, /kéo dòng không khí/i));

  const p6 = Q['p8cy-p6'];
  const dExt = nums(p6.prompt.vi, /d = (\d+) N\/m³/g)[0];
  assert.equal(dExt, 12);
  const svg6 = H.svgWords(p6.figure.svg, 'vi');
  const hs = nums(svg6, /(\d+) m\b/g), ds = nums(svg6, /(\d+) N\/m³/g);
  assert.deepEqual(hs, [8, 6, 4, 5]);
  assert.deepEqual(ds, [10, 8, 7, 10]);
  const drafts = hs.map((h, i) => (dExt - ds[i]) * h);
  assert.deepEqual(drafts, [16, 24, 20, 10]);
  const best = drafts.indexOf(Math.max(...drafts));
  assert.equal(best, PLACES['p8cy-p6']);
  assert.notEqual(hs.indexOf(Math.max(...hs)), best, 'tallest chimney is not strongest');
  assert.notEqual(ds.indexOf(Math.min(...ds)), best, 'hottest chimney is not strongest');
});

/* ===== Pictures geometry & no leaks ===== */
test(ID + ': pictures match relative sizes, geometry, and hide answers', () => {
  assert.equal(H.svgWords(S.hook.figure.svg, 'vi'), '?');
  /* figColumns: cool air downward arrow is longer than hot gas downward arrow */
  const colArrows = Array.from(chain[1].svg.matchAll(/d="M(\d+),(\d+) L\1,(\d+) M/g), (m) => +m[3] - +m[2]);
  assert.equal(colArrows.length, 2);
  assert.ok(colArrows[0] > colArrows[1], 'cool column presses harder: ' + colArrows);
  /* figTwoFactors: taller chimney has larger drawn height than shorter one */
  const twoHs = Array.from(chain[4].svg.matchAll(/class="flue" data-h="(\d+)"/g), (m) => +m[1]);
  assert.equal(twoHs.length, 2);
  assert.ok(twoHs[1] > twoHs[0], 'tall chimney drawn taller: ' + twoHs);
  /* figP1: both air columns drawn equal height */
  const p1Hs = Array.from(Q['p8cy-p1'].figure.svg.matchAll(/class="col" data-h="(\d+)"/g), (m) => +m[1]);
  assert.deepEqual(p1Hs, [134, 134]);
  /* figA3: dashed cutline sits below roof ridge (y = 78) */
  const cut = Q['p8cy-a3'].figure.svg.match(/M\d+,(\d+) H\d+[^>]*class="cutline"/);
  assert.ok(cut && +cut[1] > 78, 'cutline below ridge');
  /* question figures never reveal answers */
  const say = (k) => H.svgWords(Q['p8cy-' + k].figure.svg, 'vi');
  assert.doesNotMatch(say('p1'), /60|45|15/);
  assert.equal(say('p2'), '?');
  assert.doesNotMatch(say('p4'), /4,5|4\.5/);
  assert.doesNotMatch(say('p6'), /16|24|20/);
  assert.match(say('a1'), /\?/);
  assert.match(say('a2'), /\?/);
  assert.equal(say('a3'), '?');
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
  assert.ok(figs.length >= 24, 'expected at least 24 SVGs, got ' + figs.length);
  const bad = [];
  figs.forEach(([where, svg]) => { try { H.checkRule91Svg(svg, where); } catch (e) { bad.push(e.message); } });
  assert.deepEqual(bad, []);
  assert.ok(Object.values(Q).some((q) => q.kind === 'connect' && q.figure && q.figure.svg.includes('<svg')), 'a connect question with a figure');
});

/* ===== Widget ===== */
const TASKS = ['p8cy-t1', 'p8cy-t2'];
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

test(ID + ': widget answers, fixed places, drawn heights and arrows follow physics', () => {
  const M = plainCopy(model()), w = H.mount();
  assert.deepEqual(answers(0), [0, 2, 2, 1, 1, 0]);
  assert.deepEqual(answers(1), [2, 0, 0, 1, 1, 2]);
  M.GAMES.forEach((g, gi) => {
    press(w, 'mode', gi);
    g.cases.forEach((c, i) => {
      press(w, 'case', i);
      assert.equal(c.opts.length, 3);
      if (!gi) {
        const hs = Array.from(w.svg().matchAll(/class="flue" data-h="(\d+)"/g), (m) => +m[1]);
        assert.equal(hs.length, 2, c.id + ' two chimneys');
        if (c.kind === 'taller') assert.ok(hs[1] > hs[0], 'taller drawn taller');
        else if (c.kind === 'shorter') assert.ok(hs[1] < hs[0], 'shorter drawn shorter');
        else assert.equal(hs[1], hs[0], c.id + ' equal height');
        press(w, 'pick', c.answer);
        const len = Number(w.svg().match(/data-len="(\d+)"/)[1]);
        const expected = c.answer === 0 ? M.ARROW_STRONG : c.answer === 1 ? M.ARROW_BASE : M.ARROW_WEAK;
        assert.equal(len, expected, c.id + ' draft arrow length');
      } else {
        press(w, 'pick', c.answer);
        assert.match(w.svg(), new RegExp('data-fix="' + c.kind + '"'));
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
  H.checkSeenBefore(lesson, states(), 'p8cy-p2');
  const beforeC1 = words([S.hook, S.explore, S.why.blocks.slice(0, S.why.blocks.findIndex((b) => b.question && b.question.id === 'p8cy-c1'))]);
  assert.doesNotMatch(beforeC1, /mới nhóm|còn nguội|còn lạnh/i);
  const beforeC2 = words([S.hook, S.explore, S.why.blocks.slice(0, S.why.blocks.findIndex((b) => b.question && b.question.id === 'p8cy-c2'))]);
  assert.doesNotMatch(beforeC2, /nóc mái|mái hiên|gió xoáy|ống nằm ngang/i);
  const learn = (words([S.hook, S.explore, S.why.blocks.filter((b) => !b.question), S.summary]) + words(states())).replace(/"alt":\{[^}]*\}/g, '');
  ['4,5', '18 Pa', '24 Pa', '15 Pa', 'rộng miệng', 'hôm rất nóng', 'hôm rét đậm', 'quạt hút mùi', 'sương sớm', 'lan là là'].forEach((x) => {
    assert.ok(!learn.toLowerCase().includes(x.toLowerCase()), x);
  });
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
