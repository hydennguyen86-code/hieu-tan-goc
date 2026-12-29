'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load } = require('./helpers');
const ID = 'c8-firefly';
const H = require('./lesson-rules')(ID);

const lesson = JSON.parse(JSON.stringify(H.readLesson()).replace(/\u00a0/g, ' ')), Q = H.questions(lesson), S = lesson.steps;
const PLACES = { 'c8ff-c1': 1, 'c8ff-c2': 0, 'c8ff-p1': 2, 'c8ff-p2': 3, 'c8ff-p3': 1, 'c8ff-p6': 0, 'c8ff-a1': 2, 'c8ff-a2': 3 };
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
  assert.deepEqual(Object.keys(Q), ['c1', 'c2', 'p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'a1', 'a2', 'a3'].map((k) => 'c8ff-' + k));
  assert.deepEqual(['p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'a3'].map((k) => Q['c8ff-' + k].type + '/' + Q['c8ff-' + k].kind),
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
  ['c8ff-c1', 'c8ff-c2'].forEach((id) => ['vi', 'en'].forEach((l) => assert.ok(H.wordCount(Q[id].prompt[l]) <= 35, id + ' ' + l)));
  Q['c8ff-a3'].points.forEach((p) => assert.ok(p.vi.length <= 90 && p.en.length <= 90, p.vi));
  assert.ok(Q['c8ff-a3'].model.vi.length <= 280 && Q['c8ff-a3'].model.en.length <= 280, 'a3 model length ' + Q['c8ff-a3'].model.vi.length);
  assert.ok(S.why.blocks.filter((b) => b.kind === 'myth').length >= 2);
  assert.equal(S.why.blocks.filter((b) => b.kind === 'warning').length, 1);
  assert.doesNotMatch(JSON.stringify(lesson, (k, v) => (k === 'vi' || k === 'svg' || k === 'source' ? undefined : v)), VN, 'no accented Vietnamese in EN prose');
  H.allSvgs(lesson).forEach(([where, svg]) => assert.doesNotMatch(H.svgWords(svg, 'en'), VN, where + ' EN SVG'));
  assert.equal(S.review.cards.length, 5);
  assert.deepEqual(S.review.cards.map((c) => c.id), ['c8ff-r1', 'c8ff-r2', 'c8ff-r3', 'c8ff-r4', 'c8ff-r5']);
  assert.deepEqual(S.summary.links.map((x) => x.lesson), ['c8-reactions', 'c8-reaction-rate']);
  assert.equal(lesson.videos.length, 2);
  lesson.videos.forEach((v) => {
    assert.equal(v.kind, 'video');
    assert.equal(v.verified, '2026-12-27');
    assert.match(v.url, /^https:\/\/www\.youtube\.com\/watch\?v=[\w-]{11}$/);
  });
});

test(ID + ': skills in the map name exactly these questions', () => {
  const src = fs.readFileSync(path.join(__dirname, '..', 'js', 'skill-map.js'), 'utf8');
  const ids = Array.from(src.matchAll(/'c8-firefly'[^\n]*'(c8ff-[^']*)'/g), (m) => m[1].split(' ')).flat().sort();
  assert.deepEqual(ids, Object.keys(Q).sort());
});

test(ID + ': safety, extension, assumptions, clean style, verified sources named', () => {
  const warn = S.why.blocks.filter((b) => b.kind === 'warning').map((b) => b.text.vi).join(' ');
  [/không cắt/i, /cắn/i, /đập vỡ/i, /thuỷ tinh/i, /gây rát/i, /mắt/i, /miệng/i, /người lớn/i].forEach((re) => assert.match(warn, re));
  assert.match(S.apply.mission.vi, /hai que phát sáng/i);
  assert.match(S.apply.mission.vi, /nước mát/i);
  assert.match(S.apply.mission.vi, /nước ấm tay/i);
  assert.match(S.apply.mission.vi, /10 phút/i);
  assert.match(S.apply.mission.vi, /ba nguồn sáng/i);
  assert.match(lesson.summary.vi, /mở rộng/i);
  assert.match(lesson.summary.en, /extension/i);
  assert.ok(H.wordCount(lesson.summary.vi) <= 22 && H.wordCount(lesson.summary.en) <= 20, 'short summary');
  assert.match(S.explore.intro.vi, /giả sử/i);
  assert.match(S.apply.intro.vi, /giả sử/i);
  assert.match(Q['c8ff-c1'].prompt.vi, /giả sử/i);
  assert.match(Q['c8ff-p3'].prompt.vi, /giả sử/i);
  assert.match(Q['c8ff-p4'].prompt.vi, /giả sử/i);
  assert.match(Q['c8ff-p6'].prompt.vi, /giả sử/i);
  const allText = words(lesson);
  const viOnly = JSON.stringify(lesson, (k, v) => (k === 'en' || k === 'svg' ? undefined : v));
  const enOnly = JSON.stringify(lesson, (k, v) => (k === 'vi' || k === 'svg' ? undefined : v));
  assert.ok((viOnly.match(/luciferin/gi) || []).length <= 1, 'luciferin mentioned at most once in VI');
  assert.ok((enOnly.match(/luciferin/gi) || []).length <= 1, 'luciferin mentioned at most once in EN');
  assert.doesNotMatch(allText, /SGK|Kết nối tri thức|Chân trời sáng tạo|Cánh diều|khôn lường|tuyệt đối|vô cùng|\bATP\b|trạng thái kích thích|photon|sơ cứu/i);
  assert.doesNotMatch(lesson.summary.vi, /oxygen|enzyme|luciferin|41|(?<![,.])\b3 J\b/i);
  const raw = fs.readFileSync(path.join(__dirname, '..', 'lessons', ID, 'lesson.js'), 'utf8'), head = raw.slice(0, raw.indexOf('(function (root)'));
  [
    'nature.com',
    'onlinelibrary.wiley.com',
    'cmnh.org',
    'journals.aps.org',
    'science.org',
    'vnexpress.net',
    'vietnamplus.vn',
    'baophapluat.vn',
    '[trích]', '2026-12-27', 'giả sử'
  ].forEach((x) => assert.ok(head.includes(x), x));
});

/* ===== Answers recomputed ===== */
test(ID + ': p4 numeric heat released and common errors recomputed from prompt', () => {
  const p4 = Q['c8ff-p4'];
  const lampJ = nums(p4.prompt.vi, /(\d+) J/g)[0];
  const pcts = nums(p4.prompt.vi, /(\d+)%/g);
  assert.deepEqual([lampJ, pcts[0], pcts[1]], [40, 5, 40]);
  const lightJ = lampJ * (pcts[0] / 100);
  const coldTotalJ = lightJ / (pcts[1] / 100);
  const coldHeatJ = Math.round((coldTotalJ - lightJ) * 100) / 100;
  assert.equal(coldHeatJ, p4.answer);
  assert.deepEqual(p4.commonErrors.map((e) => e.value), [
    Math.round(lampJ - lightJ),
    Math.round(coldTotalJ),
    Math.round(lampJ * (1 - pcts[1] / 100))
  ]);
  assert.doesNotMatch(p4.wrongFeedback.vi + ' ' + p4.hint.vi, /(?<![,.])\b3\b|(?<![,.])\b5\b|(?<![,.])\b2\b|\b38\b|\b24\b/i);
  assert.match(p4.wrongFeedback.vi, /\?$/);
  assert.match(p4.hint.vi, /\?$/);
});

test(ID + ': c1, c2, p1, p5 order items, and p6 source table verified', () => {
  const c1 = Q['c8ff-c1'];
  assert.deepEqual(nums(c1.prompt.vi, /(\d+) °C/g), [26, 100]);
  assert.match(H.right(c1, 'vi'), /ít sinh nhiệt.*nung dây nóng/i);
  assert.doesNotMatch(c1.figure.svg, /#dcfce7|#16a34a/i, 'neutral frames in c1 figure');
  const c1Idx = S.why.blocks.findIndex((b) => b.question && b.question.id === 'c8ff-c1');
  const firstMythIdx = S.why.blocks.findIndex((b) => b.kind === 'myth');
  assert.ok(firstMythIdx > c1Idx, '100% myth callout comes after c1');
  assert.match(S.why.blocks[firstMythIdx].text.vi, /41/);

  const c2 = Q['c8ff-c2'];
  assert.match(H.right(c2, 'vi'), /ngăn lạnh/i);

  const p1 = Q['c8ff-p1'];
  assert.match(H.right(p1, 'vi'), /hộp tối om.*tự phát sáng/i);
  assert.doesNotMatch(p1.figure.svg, /#dcfce7|#16a34a/i, 'neutral frames in p1 figure');

  const p5 = Q['c8ff-p5'];
  assert.equal(p5.items.length, 5);
  p5.items.forEach((it) => {
    assert.ok(it.text && it.text.vi && it.text.en, 'order item has { text: Bi }');
    assert.doesNotMatch(it.text.vi + ' ' + it.text.en, /^\d/, 'no numbered order lines');
    assert.doesNotMatch(it.text.vi, /^(trước hết|sau đó|tiếp theo|cuối cùng)/i, 'no sequence cue words');
  });
  assert.match(p5.items[0].text.vi, /thần kinh/i);
  assert.match(p5.items[1].text.vi, /nhiều khí oxygen/i);
  assert.match(p5.items[2].text.vi, /phản ứng với oxygen.*enzyme/i);
  assert.match(p5.items[3].text.vi, /toả ra.*ánh sáng lạnh/i);
  assert.match(p5.items[4].text.vi, /oxygen.*giảm.*tối lại/i);
  assert.match(p5.wrongFeedback.vi, /\?$/);
  assert.match(p5.hint.vi, /\?$/);

  const p6 = Q['c8ff-p6'];
  assert.equal((p6.figure.svg.match(/class="src-row"/g) || []).length, 4);
  assert.match(H.right(p6, 'vi'), /^Nguồn A[: ]/i);
  assert.doesNotMatch(p6.figure.svg, /#dcfce7|#16a34a/i, 'neutral row colours in p6 table');
});

/* ===== Pictures geometry & no leaks ===== */
test(ID + ': pictures match relative sizes, thermometer levels, arrow lengths, neutral frames, and hide answers', () => {
  assert.ok(H.svgWords(S.hook.figure.svg, 'vi').includes('?'));
  /* figColdVsHeat: candle heat arrow longer than light arrow; firefly light arrow longer than heat arrow */
  const coldSvg = S.why.blocks[0].items[2].svg;
  const arrowLen = (cls) => {
    const m = coldSvg.match(new RegExp('d="M(\\d+),\\d+ L(\\d+),\\d+[^"]*"[^>]*class="' + cls + '"'));
    assert.ok(m, cls);
    return Math.abs(+m[2] - +m[1]);
  };
  assert.ok(arrowLen('heat-candle') > arrowLen('light-candle'), 'candle heat arrow longer than light arrow');
  assert.ok(arrowLen('light-firefly') > arrowLen('heat-firefly'), 'firefly light arrow longer than heat arrow');

  /* figC1: firefly thermometer strictly lower than filament bulb thermometer */
  const c1Levels = Array.from(Q['c8ff-c1'].figure.svg.matchAll(/class="thermo" data-level="([\d.]+)"/g), (m) => +m[1]);
  assert.equal(c1Levels.length, 2);
  assert.ok(c1Levels[0] < c1Levels[1], 'firefly thermometer lower than bulb thermometer');

  ['c1', 'p1', 'p2', 'p6', 'a1'].forEach((k) => {
    assert.doesNotMatch(Q['c8ff-' + k].figure.svg, /#dcfce7|#16a34a/i, k + ' uses neutral frame colours');
  });

  const say = (k) => H.svgWords(Q['c8ff-' + k].figure.svg, 'vi');
  assert.doesNotMatch(say('p4'), /(?<![,.])\b3\b|(?<![,.])\b2\b|\b38\b|\b24\b|\b5 J\b/i);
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
  assert.ok(figs.length >= 24, 'expected at least 24 SVGs, got ' + figs.length);
  const bad = [];
  figs.forEach(([where, svg]) => { try { H.checkRule91Svg(svg, where); } catch (e) { bad.push(e.message); } });
  assert.deepEqual(bad, []);
  assert.ok(Object.values(Q).some((q) => q.kind === 'connect' && q.figure && q.figure.svg.includes('<svg')), 'a connect question with a figure');
});

/* ===== Widget ===== */
const TASKS = ['c8ff-t1', 'c8ff-t2'];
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

test(ID + ': widget answers match required sequences and visual states', () => {
  const M = plainCopy(model());
  assert.deepEqual(answers(0), [0, 2, 2, 1, 1, 0]);
  assert.deepEqual(answers(1), [2, 0, 0, 1, 1, 2]);
  M.GAMES.forEach((g) => {
    assert.equal(g.cases.length, 6);
    [0, 1, 2].forEach((k) => assert.equal(g.cases.filter((c) => c.answer === k).length, 2));
  });
  const w = H.mount();
  press(w, 'mode', 0);
  [[0, 'brighter'], [1, 'dimmer'], [3, 'same']].forEach(([ci, st]) => {
    guess(w, ci, answers(0)[ci]);
    assert.match(w.svg(), new RegExp('data-state="' + st + '"'));
  });
  assert.doesNotMatch(words(M.GAMES), /ngăn lạnh|tủ lạnh|nước ấm|phơi nắng|cắt vỏ|lắc thật mạnh/i, 'safe and no overlap with c2 options');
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
  H.checkSeenBefore(lesson, st, 'c8ff-p2');
  const beforeC1 = (words([S.hook, S.explore, S.why.blocks[0]]) + words(st)).toLowerCase();
  assert.doesNotMatch(beforeC1, /26 °c|trên 100 °c/i);
  const beforeC2 = (words([S.hook, S.explore, S.why.blocks.slice(0, 4)]) + words(st)).toLowerCase();
  assert.doesNotMatch(beforeC2, /ngăn lạnh|tủ lạnh/i);
  const learn = (words([S.hook, S.explore, S.why.blocks.filter((b) => !b.question), S.summary]) + words(st)).toLowerCase().replace(/"alt":\{[^}]*\}/g, '');
  ['40 j', '3 j', '38 j', '24 j', '5 j', 'lều vải', 'gương phản chiếu', 'cháy âm ỉ', 'bắt nhốt', 'xịt thuốc'].forEach((x) => assert.ok(!learn.includes(x), x));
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
