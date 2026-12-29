'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load } = require('./helpers');
const ID = 'c8-lacquer';
const H = require('./lesson-rules')(ID);

const lesson = JSON.parse(JSON.stringify(H.readLesson()).replace(/\u00a0/g, ' ')), Q = H.questions(lesson), S = lesson.steps;
const PLACES = { 'c8lq-c1': 1, 'c8lq-c2': 0, 'c8lq-p1': 2, 'c8lq-p2': 3, 'c8lq-p3': 1, 'c8lq-p6': 0, 'c8lq-a1': 2, 'c8lq-a2': 3 };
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
  assert.deepEqual(Object.keys(Q), ['c1', 'c2', 'p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'a1', 'a2', 'a3'].map((k) => 'c8lq-' + k));
  assert.deepEqual(['p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'a3'].map((k) => Q['c8lq-' + k].type + '/' + Q['c8lq-' + k].kind),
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
  ['c8lq-c1', 'c8lq-c2'].forEach((id) => ['vi', 'en'].forEach((l) => assert.ok(H.wordCount(Q[id].prompt[l]) <= 35, id + ' ' + l)));
  Q['c8lq-a3'].points.forEach((p) => assert.ok(p.vi.length <= 90 && p.en.length <= 90, p.vi));
  assert.ok(Q['c8lq-a3'].model.vi.length <= 280 && Q['c8lq-a3'].model.en.length <= 280, 'a3 model length ' + Q['c8lq-a3'].model.vi.length);
  assert.ok(S.why.blocks.filter((b) => b.kind === 'myth').length >= 2);
  assert.equal(S.why.blocks.filter((b) => b.kind === 'warning').length, 1);
  assert.doesNotMatch(JSON.stringify(lesson, (k, v) => (k === 'vi' || k === 'svg' || k === 'source' ? undefined : v)), VN, 'no accented Vietnamese in EN prose');
  H.allSvgs(lesson).forEach(([where, svg]) => assert.doesNotMatch(H.svgWords(svg, 'en'), VN, where + ' EN SVG'));
  assert.equal(S.review.cards.length, 5);
  assert.deepEqual(S.review.cards.map((c) => c.id), ['c8lq-r1', 'c8lq-r2', 'c8lq-r3', 'c8lq-r4', 'c8lq-r5']);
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
  const ids = Array.from(src.matchAll(/'c8-lacquer'[^\n]*'(c8lq-[^']*)'/g), (m) => m[1].split(' ')).flat().sort();
  assert.deepEqual(ids, Object.keys(Q).sort());
});

test(ID + ': safety, extension, assumptions, clean style, verified sources named', () => {
  const warn = S.why.blocks.filter((b) => b.kind === 'warning').map((b) => b.text.vi).join(' ');
  [/chưa cứng/i, /ngứa/i, /sưng/i, /lở da/i, /găng/i, /khẩu trang/i, /không sờ/i, /người lớn/i].forEach((re) => assert.match(warn, re));
  assert.match(S.apply.mission.vi, /không dùng sơn ta/i);
  assert.match(S.apply.mission.vi, /quả táo/i);
  assert.match(S.apply.mission.vi, /bọc màng/i);
  assert.match(S.apply.mission.vi, /nước sôi/i);
  assert.match(S.apply.mission.vi, /30 phút/i);
  assert.match(lesson.summary.vi, /mở rộng/i);
  assert.match(lesson.summary.en, /extension/i);
  assert.ok(H.wordCount(lesson.summary.vi) <= 22 && H.wordCount(lesson.summary.en) <= 20, 'short summary');
  assert.match(S.explore.intro.vi, /giả sử/i);
  assert.match(S.apply.intro.vi, /giả sử/i);
  assert.match(Q['c8lq-c1'].prompt.vi, /giả sử/i);
  assert.match(Q['c8lq-p3'].prompt.vi, /giả sử/i);
  assert.match(Q['c8lq-p4'].prompt.vi, /giả sử/i);
  assert.match(Q['c8lq-p6'].prompt.vi, /giả sử/i);
  const allText = words(lesson);
  assert.match(allText, /sơn công nghiệp/i);
  assert.doesNotMatch(allText, /SGK|Kết nối tri thức|Chân trời sáng tạo|Cánh diều|khôn lường|tuyệt đối|vô cùng|trùng hợp|polymer|laccase|catechol|urushiol|laccol|gốc tự do|lá khế|sơ cứu|con sờ thử/i);
  assert.doesNotMatch(lesson.summary.vi, /oxygen|enzyme|70–90%|240 g|180 g/i);
  const raw = fs.readFileSync(path.join(__dirname, '..', 'lessons', ID, 'lesson.js'), 'utf8'), head = raw.slice(0, raw.indexOf('(function (root)'));
  [
    'tandfonline.com',
    'getty.edu',
    'pmc.ncbi.nlm.nih.gov',
    'Vogl 2000',
    'hanoionline.vn',
    'tuoitre.vn',
    'baoquocte.vn',
    'dsvh.gov.vn',
    '[trích]', '2026-12-27', 'giả sử'
  ].forEach((x) => assert.ok(head.includes(x), x));
});

/* ===== Answers recomputed ===== */
test(ID + ': p4 numeric raw lacquer mass and common errors recomputed from prompt', () => {
  const p4 = Q['c8lq-p4'];
  const waterPct = nums(p4.prompt.vi, /(\d+)%/g)[0];
  const coats = nums(p4.prompt.vi, /(\d+) lớp/g)[0];
  const perCoatG = nums(p4.prompt.vi, /(\d+) g/g)[0];
  assert.deepEqual([waterPct, coats, perCoatG], [25, 12, 15]);
  const dryTotal = coats * perCoatG;
  const solidShare = 1 - waterPct / 100;
  const rawNeeded = Math.round((dryTotal / solidShare) * 100) / 100;
  assert.equal(rawNeeded, p4.answer);
  assert.equal(Math.round(rawNeeded * solidShare), dryTotal);
  assert.deepEqual(p4.commonErrors.map((e) => e.value), [
    dryTotal,
    Math.round(dryTotal * (1 + waterPct / 100)),
    Math.round(dryTotal * solidShare)
  ]);
  assert.doesNotMatch(p4.wrongFeedback.vi + ' ' + p4.hint.vi, /\b240\b|\b180\b|\b225\b|\b135\b/i);
  assert.match(p4.wrongFeedback.vi, /\?$/);
  assert.match(p4.hint.vi, /\?$/);
});

test(ID + ': c1, c2, p1, p5 order items, and p6 curing table verified', () => {
  const c1 = Q['c8lq-c1'];
  assert.match(c1.prompt.vi, /thợ đeo găng/i);
  assert.match(H.right(c1, 'vi'), /enzyme.*oxygen/i);
  assert.doesNotMatch(c1.figure.svg, /#dcfce7|#16a34a/i, 'neutral frames in c1 figure');
  const c1Idx = S.why.blocks.findIndex((b) => b.question && b.question.id === 'c8lq-c1');
  const firstMythIdx = S.why.blocks.findIndex((b) => b.kind === 'myth');
  assert.ok(firstMythIdx > c1Idx, 'first myth callout comes after c1');

  const c2 = Q['c8lq-c2'];
  assert.deepEqual(nums(c2.prompt.vi, /(\d+)%/g), [40]);
  assert.match(H.right(c2, 'vi'), /tưới nước.*che kín gió/i);
  const c2Idx = S.why.blocks.findIndex((b) => b.question && b.question.id === 'c8lq-c2');
  const realIdx = S.why.blocks.findIndex((b) => b.kind === 'real');
  assert.ok(realIdx > c2Idx, 'Ha Thai real callout comes after c2');
  assert.match(S.why.blocks[realIdx].text.vi, /Hạ Thái/i);

  const p1 = Q['c8lq-p1'];
  assert.match(H.right(p1, 'vi'), /MnO₂.*xúc tác/i);
  assert.doesNotMatch(p1.figure.svg, /#dcfce7|#16a34a|MnO₂/i, 'neutral frames and no spoiler in p1 figure');

  const p5 = Q['c8lq-p5'];
  assert.equal(p5.items.length, 5);
  p5.items.forEach((it) => {
    assert.ok(it.text && it.text.vi && it.text.en, 'order item has { text: Bi }');
    assert.doesNotMatch(it.text.vi + ' ' + it.text.en, /^\d/, 'no numbered order lines');
    assert.doesNotMatch(it.text.vi, /^(trước hết|sau đó|tiếp theo|cuối cùng)/i, 'no sequence cue words');
  });
  assert.match(p5.items[0].text.vi, /bọc vải và trát kín/i);
  assert.match(p5.items[1].text.vi, /quét một lớp sơn ta/i);
  assert.match(p5.items[2].text.vi, /ủ tấm vóc trong buồng ẩm/i);
  assert.match(p5.items[3].text.vi, /mài phẳng lớp sơn/i);
  assert.match(p5.items[4].text.vi, /đánh bóng hoàn thiện/i);
  assert.match(p5.wrongFeedback.vi, /\?$/);
  assert.match(p5.hint.vi, /\?$/);

  const p6 = Q['c8lq-p6'];
  assert.equal((p6.figure.svg.match(/class="test-row"/g) || []).length, 4);
  assert.match(H.right(p6, 'vi'), /^Cách 1[: ]/i);
  assert.doesNotMatch(p6.figure.svg, /#dcfce7|#16a34a/i, 'neutral row colours in p6 table');
});

/* ===== Pictures geometry & no leaks ===== */
test(ID + ': pictures match relative sizes, neutral frames, and hide answers', () => {
  assert.ok(H.svgWords(S.hook.figure.svg, 'vi').includes('?'));
  /* figP4: raw lacquer jar drawn strictly larger than hardened board */
  const p4Svg = Q['c8lq-p4'].figure.svg;
  const jarRect = p4Svg.match(/width="76" height="86"/);
  const boardRect = p4Svg.match(/width="46" height="74"/);
  assert.ok(jarRect && boardRect, 'raw lacquer jar drawn larger than cured coat board');

  ['c1', 'p2', 'a1'].forEach((k) => {
    assert.doesNotMatch(Q['c8lq-' + k].figure.svg, /#dcfce7|#16a34a/i, k + ' uses neutral frame colours');
  });

  const say = (k) => H.svgWords(Q['c8lq-' + k].figure.svg, 'vi');
  assert.doesNotMatch(say('p4'), /\b240\b|\b180\b|\b225\b|\b135\b/i);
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
const TASKS = ['c8lq-t1', 'c8lq-t2'];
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
  [[0, 'faster'], [1, 'slower'], [3, 'same']].forEach(([ci, st]) => {
    guess(w, ci, answers(0)[ci]);
    assert.match(w.svg(), new RegExp('data-state="' + st + '"'));
  });
  assert.doesNotMatch(words(M.GAMES), /con sờ|sờ tay|chạm tay|quạt sưởi|nitrogen/i, 'safe and no overlap with c2 or p3');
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
  H.checkSeenBefore(lesson, st, 'c8lq-p2');
  const beforeC1 = (words([S.hook, S.explore, S.why.blocks[0]]) + words(st)).toLowerCase();
  assert.doesNotMatch(beforeC1, /thợ đeo găng|nắng hanh cả ngày/i);
  const beforeC2 = (words([S.hook, S.explore, S.why.blocks.slice(0, 4)]) + words(st)).toLowerCase();
  assert.doesNotMatch(beforeC2, /tưới nước quanh sàn|40% độ ẩm/i);
  const learn = (words([S.hook, S.explore, S.why.blocks.filter((b) => !b.question), S.summary]) + words(st)).toLowerCase().replace(/"alt":\{[^}]*\}/g, '');
  ['240 g', '180 g', '225 g', '135 g', '15 g', 'khí nitrogen', '45% độ ẩm', '14 °c', 'tường khuất nắng', 'máy sưởi', 'bột nhám'].forEach((x) => assert.ok(!learn.includes(x), x));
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
