'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load } = require('./helpers');
const ID = 'c8-balloon-lift';
const H = require('./lesson-rules')(ID);

const lesson = JSON.parse(JSON.stringify(H.readLesson()).replace(/\u00a0/g, ' ')), Q = H.questions(lesson), S = lesson.steps;
const PLACES = { 'c8bl-c1': 2, 'c8bl-c2': 0, 'c8bl-p1': 1, 'c8bl-p2': 3, 'c8bl-p3': 0, 'c8bl-p6': 2, 'c8bl-a1': 3, 'c8bl-a2': 1 };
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
  assert.deepEqual(Object.keys(Q), ['c1', 'c2', 'p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'a1', 'a2', 'a3'].map((k) => 'c8bl-' + k));
  assert.deepEqual(['p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'a3'].map((k) => Q['c8bl-' + k].type + '/' + Q['c8bl-' + k].kind),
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
  Q['c8bl-a3'].points.forEach((p) => assert.ok(p.vi.length <= 90, p.vi));
  assert.ok(Q['c8bl-a3'].model.vi.length <= 280, 'a3 model length ' + Q['c8bl-a3'].model.vi.length);
  assert.equal(S.why.blocks.filter((b) => b.kind === 'myth').length, 1);
  assert.equal(S.why.blocks.filter((b) => b.kind === 'warning').length, 2);
  ['c8bl-c1', 'c8bl-c2'].forEach((id) => ['vi', 'en'].forEach((l) => assert.ok(H.wordCount(Q[id].prompt[l]) <= 35, id + ' ' + l)));
  assert.doesNotMatch(JSON.stringify(lesson, (k, v) => (k === 'vi' || k === 'svg' || k === 'source' ? undefined : v)), VN, 'no accented Vietnamese in EN prose');
  H.allSvgs(lesson).forEach(([where, svg]) => assert.doesNotMatch(H.svgWords(svg, 'en'), VN, where + ' EN SVG'));
  assert.equal(S.review.cards.length, 5);
  assert.deepEqual(S.review.cards.map((c) => c.id), ['c8bl-r1', 'c8bl-r2', 'c8bl-r3', 'c8bl-r4', 'c8bl-r5']);
  assert.deepEqual(S.summary.links.map((x) => x.lesson), ['c8-mole', 'p8-buoyancy', 'c7-molecules']);
  assert.equal(lesson.videos.length, 2);
  lesson.videos.forEach((v) => {
    assert.equal(v.kind, 'video');
    assert.equal(v.verified, '2026-12-27');
    assert.match(v.url, /^https:\/\/www\.youtube\.com\/watch\?v=[\w-]{11}$/);
  });
});

test(ID + ': skills in the map name exactly these questions', () => {
  const src = fs.readFileSync(path.join(__dirname, '..', 'js', 'skill-map.js'), 'utf8');
  const ids = Array.from(src.matchAll(/'c8-balloon-lift'[^\n]*'(c8bl-[^']*)'/g), (m) => m[1].split(' ')).flat().sort();
  assert.deepEqual(ids, Object.keys(Q).sort());
});

test(ID + ': safety, extension, assumptions, clean style, verified sources named', () => {
  const warn = S.why.blocks.filter((b) => b.kind === 'warning').map((b) => b.text.vi).join(' ');
  [/ô tô kín/i, /không hít khí/i, /oxygen/i, /dây điện/i, /không tự bơm/i, /gọi người lớn/i].forEach((re) => assert.match(warn, re));
  assert.match(S.apply.mission.vi, /không dùng bình khí/i);
  assert.match(S.apply.mission.vi, /0,5 mol/);
  assert.match(S.apply.mission.vi, /thẻ giấy/);
  assert.match(lesson.summary.vi, /mở rộng/);
  assert.match(lesson.summary.en, /extension/);
  assert.ok(H.wordCount(lesson.summary.vi) <= 18 && H.wordCount(lesson.summary.en) <= 18, 'short summary');
  assert.match(S.explore.intro.vi, /giả sử/);
  assert.match(S.explore.intro.vi, /coi như/);
  assert.match(S.apply.intro.vi, /giả sử/);
  assert.match(Q['c8bl-p4'].prompt.vi, /Giả sử/);
  assert.doesNotMatch(words(lesson), /SGK|Kết nối tri thức|Chân trời sáng tạo|Cánh diều|khôn lường|tuyệt đối|vô cùng|sơ cứu bỏng|điều chế hydrogen/i);
  assert.doesNotMatch(lesson.summary.vi, /93 %|27 g|25 g|4 thẻ/);
  const raw = fs.readFileSync(path.join(__dirname, '..', 'lessons', ID, 'lesson.js'), 'utf8'), head = raw.slice(0, raw.indexOf('(function (root)'));
  [
    'chem.libretexts.org',
    'web.physics.ucsb.edu/~lecturedemonstrations/Composer/Pages/36.39.html',
    'faa.gov',
    'sprott.physics.wisc.edu/demobook/CHAPTER2.HTM',
    'specialtygases.messergroup.com/balloon-helium',
    'h2tools.org',
    'congan.thanhhoa.gov.vn/pccc-va-cnch/',
    'vietnamnet.vn/bong-bay-bom-khi-hydro-qua-bom-co-the-phat-no-bat-ky-luc-nao-2221691.html',
    'vnexpress.net/nguy-co-mat-mang-do-no-bong-bay-chua-khi-hydro-4649943.html',
    '[trích]', '2026-12-27', 'giả sử'
  ].forEach((x) => assert.ok(head.includes(x), x));
});

/* ===== Answers recomputed ===== */
test(ID + ': p4 numeric answer and common errors recomputed from prompt', () => {
  const p4 = Q['c8bl-p4'];
  const n = nums(p4.prompt.vi, /(\d+,\d+) mol/g)[0];
  const [shell, cardMass] = nums(p4.prompt.vi, /(\d+(?:,\d+)?) g/g);
  assert.deepEqual([n, shell, cardMass], [0.5, 3.5, 2]);
  const gasLift = n * (29 - 4);
  const net = gasLift - shell;
  const maxCards = Math.floor(net / cardMass);
  assert.equal(gasLift, 12.5);
  assert.equal(net, 9);
  assert.equal(maxCards, p4.answer);
  assert.ok(maxCards * cardMass < net && (maxCards + 1) * cardMass > net);
  assert.deepEqual(p4.commonErrors.map((e) => e.value), [Math.floor(gasLift / cardMass), Math.ceil(net / cardMass), net]);
  assert.doesNotMatch(p4.wrongFeedback.vi + ' ' + p4.hint.vi, /\b4 thẻ\b|\b9 g\b|12,5|14,5/);
  assert.match(p4.wrongFeedback.vi, /\?$/);
  assert.match(p4.hint.vi, /\?$/);
});

test(ID + ': c1 Moon check, p3 vacuum ratio, p5 order items, and p6 size table verified', () => {
  const c1 = Q['c8bl-c1'];
  assert.match(c1.prompt.vi, /Mặt Trăng/);
  assert.match(H.right(c1, 'vi'), /cùng rơi xuống/);
  const c1Idx = S.why.blocks.findIndex((b) => b.question && b.question.id === 'c8bl-c1');
  const mythIdx = S.why.blocks.findIndex((b) => b.kind === 'myth');
  assert.ok(mythIdx > c1Idx, 'myth callout comes after c1');

  const p3 = Q['c8bl-p3'];
  const pct = Math.round(((29 - 27) / 27) * 100);
  assert.equal(pct, 7);
  assert.match(H.right(p3, 'vi'), /7 %/);

  const p5 = Q['c8bl-p5'];
  assert.equal(p5.items.length, 4);
  p5.items.forEach((it) => {
    assert.ok(it.text && it.text.vi && it.text.en, 'order item has { text: Bi }');
    assert.doesNotMatch(it.text.vi + ' ' + it.text.en, /^\d/, 'no numbered order lines');
  });
  assert.match(p5.items[0].text.vi, /Tính số mol heli/);
  assert.match(p5.items[1].text.vi, /phần khí nâng được/);
  assert.match(p5.items[2].text.vi, /Trừ khối lượng vỏ/);
  assert.match(p5.items[3].text.vi, /So với khối lượng món quà/);
  assert.match(p5.wrongFeedback.vi, /\?$/);
  assert.match(p5.hint.vi, /\?$/);

  const p6 = Q['c8bl-p6'];
  const rows = [[1.8, 2.6], [4.5, 3.1], [11.2, 3.9]];
  assert.ok(rows[0][0] < rows[0][1] && rows[1][0] > rows[1][1] && rows[2][0] > rows[2][1]);
  assert.match(H.right(p6, 'vi'), /sức nâng nhỏ hơn khối lượng vỏ bóng S/);
});

/* ===== Pictures geometry & no leaks ===== */
test(ID + ': pictures match data and hide answers', () => {
  assert.ok(H.svgWords(S.hook.figure.svg, 'vi').includes('?'));
  assert.equal((Q['c8bl-p6'].figure.svg.match(/class="size-row"/g) || []).length, 3);
  /* figP1: both upward buoyant force arrows have equal length */
  const p1Svg = Q['c8bl-p1'].figure.svg;
  const a1 = p1Svg.match(/d="M42,(\d+) L42,(\d+) M/), a2 = p1Svg.match(/d="M238,(\d+) L238,(\d+) M/);
  assert.ok(a1 && a2);
  assert.equal(Math.abs(+a1[1] - +a1[2]), Math.abs(+a2[1] - +a2[2]));
  const say = (k) => H.svgWords(Q['c8bl-' + k].figure.svg, 'vi');
  assert.doesNotMatch(say('p4'), /12,5|\b9 g\b|\b4 thẻ\b/);
  ['c1', 'c2', 'p1', 'p2', 'p3', 'p4', 'p6', 'a1', 'a2'].forEach((k) => assert.ok(say(k).includes('?'), k));
  assert.equal(say('a3'), '');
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
const TASKS = ['c8bl-t1', 'c8bl-t2'];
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

test(ID + ': widget answers match required sequences and net-lift arithmetic', () => {
  const M = plainCopy(model());
  assert.deepEqual(answers(0), [0, 2, 2, 1, 1, 0]);
  assert.deepEqual(answers(1), [2, 0, 0, 1, 1, 2]);
  M.GAMES.forEach((g) => {
    assert.equal(g.cases.length, 6);
    [0, 1, 2].forEach((k) => assert.equal(g.cases.filter((c) => c.answer === k).length, 2));
  });
  const lift = (b) => Math.round((b.mol * (29 - (b.gas === 'H2' ? 2 : 4)) - b.shell) * 10) / 10;
  let biggerHeBeatsH2 = 0, exactEqual = 0;
  M.LIFTS.forEach((c) => {
    assert.ok(['H2', 'He'].includes(c.a.gas) && ['H2', 'He'].includes(c.b.gas));
    const la = lift(c.a), lb = lift(c.b);
    const expected = Math.abs(la - lb) < 0.05 ? 2 : la > lb ? 0 : 1;
    assert.equal(c.answer, expected, c.id + ' lift ' + la + ' vs ' + lb);
    if (expected === 2) { assert.equal(la, lb, c.id + ' equal to 0.1 g'); exactEqual++; }
    if ((c.a.gas === 'He' && c.b.gas === 'H2' && c.a.mol > c.b.mol && la > lb) ||
        (c.b.gas === 'He' && c.a.gas === 'H2' && c.b.mol > c.a.mol && lb > la)) biggerHeBeatsH2++;
  });
  assert.ok(biggerHeBeatsH2 >= 1, 'at least one bigger He beats smaller H2');
  assert.equal(exactEqual, 2, 'both equal cases match to 0.1 g');
  const w = H.mount();
  press(w, 'mode', 0);
  M.LIFTS.forEach((c, i) => {
    press(w, 'case', i);
    const rxs = Array.from(w.svg().matchAll(/<ellipse[^>]*rx="([\d.]+)"/g), (m) => +m[1]);
    assert.equal(rxs.length, 2, c.id + ' two balloons');
    if (c.a.mol > c.b.mol) assert.ok(rxs[0] > rxs[1], c.id + ' bigger mol draws bigger balloon');
    if (c.b.mol > c.a.mol) assert.ok(rxs[1] > rxs[0], c.id + ' bigger mol draws bigger balloon');
    assert.match(H.svgWords(w.svg(), 'vi'), /vỏ \d/, c.id + ' shell shown on SVG');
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
    assert.match(t.text.vi, /ngay lần đầu ở 4 câu/);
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
    assert.match(w.says('vi'), /đã hiện kết quả/);
    guess(w, 0, a[0]);
    assert.equal(find(w, 'case', 0).getAttribute('data-mark'), 'lock');
    guess(w, 1, a[1]); assert.match(w.says('vi'), /đã mở lại/);
    guess(w, 2, a[2]); guess(w, 3, a[3]); assert.deepEqual(w.calls, []);
    guess(w, 0, a[0]); assert.deepEqual(w.calls, [TASKS[g]]);

    w = H.mount();
    press(w, 'mode', g);
    a.forEach((x, c) => guess(w, c, (x + 1) % 3));
    assert.match(w.says('vi'), /đã mở lại, con bấm/);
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
  H.checkSeenBefore(lesson, states(), 'c8bl-p2');
  const learn = (words([S.hook, S.explore, S.why.blocks.filter((b) => !b.question), S.summary]) + words(states())).toLowerCase().replace(/"alt":\{[^}]*\}/g, '');
  ['0,5 mol', '3,5 g', '12,5 g', '4 thẻ', '1,8 g', '2,6 g', '11,2 g', 'lỗ li ti'].forEach((x) => assert.ok(!learn.includes(x), x));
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
