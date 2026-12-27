'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load } = require('./helpers');
const ID = 'c8-laterite';
const H = require('./lesson-rules')(ID);

const lesson = JSON.parse(JSON.stringify(H.readLesson()).replace(/\u00a0/g, ' ')), Q = H.questions(lesson), S = lesson.steps;
const PLACES = { 'c8lt-c1': 2, 'c8lt-c2': 0, 'c8lt-p1': 1, 'c8lt-p2': 3, 'c8lt-p3': 0, 'c8lt-p6': 2, 'c8lt-a1': 1, 'c8lt-a2': 3 };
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
  assert.deepEqual(Object.keys(Q), ['c1', 'c2', 'p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'a1', 'a2', 'a3'].map((k) => 'c8lt-' + k));
  assert.deepEqual(['p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'a3'].map((k) => Q['c8lt-' + k].type + '/' + Q['c8lt-' + k].kind),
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
  ['c8lt-c1', 'c8lt-c2'].forEach((id) => ['vi', 'en'].forEach((l) => assert.ok(H.wordCount(Q[id].prompt[l]) <= 35, id + ' ' + l)));
  Q['c8lt-a3'].points.forEach((p) => assert.ok(p.vi.length <= 90 && p.en.length <= 90, p.vi));
  assert.ok(Q['c8lt-a3'].model.vi.length <= 280 && Q['c8lt-a3'].model.en.length <= 280, 'a3 model length ' + Q['c8lt-a3'].model.vi.length);
  assert.ok(S.why.blocks.filter((b) => b.kind === 'myth').length >= 2);
  assert.equal(S.why.blocks.filter((b) => b.kind === 'warning').length, 1);
  assert.doesNotMatch(JSON.stringify(lesson, (k, v) => (k === 'vi' || k === 'svg' || k === 'source' ? undefined : v)), VN, 'no accented Vietnamese in EN prose');
  H.allSvgs(lesson).forEach(([where, svg]) => assert.doesNotMatch(H.svgWords(svg, 'en'), VN, where + ' EN SVG'));
  assert.equal(S.review.cards.length, 5);
  assert.deepEqual(S.review.cards.map((c) => c.id), ['c8lt-r1', 'c8lt-r2', 'c8lt-r3', 'c8lt-r4', 'c8lt-r5']);
  assert.deepEqual(S.summary.links.map((x) => x.lesson), ['c8-oxides', 'c8-reactions']);
  assert.equal(lesson.videos.length, 2);
  lesson.videos.forEach((v) => {
    assert.equal(v.kind, 'video');
    assert.equal(v.verified, '2026-12-27');
    assert.match(v.url, /^https:\/\/www\.youtube\.com\/watch\?v=[\w-]{11}$/);
  });
});

test(ID + ': skills in the map name exactly these questions', () => {
  const src = fs.readFileSync(path.join(__dirname, '..', 'js', 'skill-map.js'), 'utf8');
  const ids = Array.from(src.matchAll(/'c8-laterite'[^\n]*'(c8lt-[^']*)'/g), (m) => m[1].split(' ')).flat().sort();
  assert.deepEqual(ids, Object.keys(Q).sort());
});

test(ID + ': safety, extension, assumptions, clean style, verified sources named', () => {
  const warn = S.why.blocks.filter((b) => b.kind === 'warning').map((b) => b.text.vi).join(' ');
  [/hố đào/i, /sạt/i, /nặng/i, /dập tay chân/i, /không tự đào/i, /tự đẽo/i].forEach((re) => assert.match(warn, re));
  assert.match(S.apply.mission.vi, /quả nhãn/i);
  assert.match(S.apply.mission.vi, /30 phút/i);
  assert.match(S.apply.mission.vi, /gạch vụn/i);
  assert.match(S.apply.mission.vi, /rửa tay/i);
  assert.match(lesson.summary.vi, /mở rộng/i);
  assert.match(lesson.summary.en, /extension/i);
  assert.ok(H.wordCount(lesson.summary.vi) <= 22 && H.wordCount(lesson.summary.en) <= 20, 'short summary');
  assert.match(S.explore.intro.vi, /giả sử/i);
  assert.match(S.apply.intro.vi, /giả sử/i);
  assert.match(Q['c8lt-c1'].prompt.vi, /giả sử/i);
  assert.match(Q['c8lt-c2'].prompt.vi, /giả sử/i);
  assert.match(Q['c8lt-p3'].prompt.vi, /giả sử/i);
  assert.match(Q['c8lt-p4'].prompt.vi, /giả sử/i);
  assert.match(Q['c8lt-p6'].prompt.vi, /giả sử/i);
  const allText = words(lesson);
  assert.doesNotMatch(allText, /goethite|hematite|laterit hoá|SGK|Kết nối tri thức|Chân trời sáng tạo|Cánh diều|khôn lường|tuyệt đối|vô cùng|mát mùa hè|ấm mùa đông/i);
  assert.doesNotMatch(lesson.summary.vi, /FeO\(OH\)|Fe₂O₃|so le|(?<![,.])\b0,9 kg\b/i);
  const raw = fs.readFileSync(path.join(__dirname, '..', 'lessons', ID, 'lesson.js'), 'utf8'), head = raw.slice(0, raw.indexOf('(function (root)'));
  [
    'ageconsearch.umn.edu',
    'fao.org',
    '10.1097/00010694-198511000-00001',
    '10.1002/9781118941065.ch11',
    'nhandan.vn',
    'suckhoedoisong.vn',
    'kienthuc.net.vn',
    '[trích]', '2026-12-27', 'giả sử'
  ].forEach((x) => assert.ok(head.includes(x), x));
});

/* ===== Answers recomputed ===== */
test(ID + ': p4 numeric water mass and common errors recomputed from prompt', () => {
  const p4 = Q['c8lt-p4'];
  const stoneKg = nums(p4.prompt.vi, /(\d+) kg/g)[0];
  const pct = nums(p4.prompt.vi, /([\d,]+)%/g)[0];
  const grams = nums(p4.prompt.vi, /(\d+) g/g);
  assert.deepEqual([stoneKg, pct, grams[0], grams[1]], [20, 44.5, 178, 18]);
  const massFeOOH = Math.round(stoneKg * (pct / 100) * 100) / 100;
  const waterKg = Math.round((massFeOOH * grams[1] / grams[0]) * 100) / 100;
  assert.equal(massFeOOH, 8.9);
  assert.equal(waterKg, p4.answer);
  assert.equal(p4.tolerance, 0.01);
  assert.deepEqual(p4.commonErrors.map((e) => e.value), [
    Math.round((massFeOOH * grams[1] / (grams[0] / 2)) * 100) / 100,
    Math.round((massFeOOH - waterKg) * 100) / 100,
    massFeOOH
  ]);
  assert.doesNotMatch(p4.wrongFeedback.vi + ' ' + p4.hint.vi, /0,9|1,8|8,9|(?<![,.])\b8\b/i);
  assert.match(p4.wrongFeedback.vi, /\?$/);
  assert.match(p4.hint.vi, /\?$/);
});

test(ID + ': c1, c2, p1, p5 order items, and p6 sample table verified', () => {
  const c1 = Q['c8lt-c1'];
  assert.match(H.right(c1, 'vi'), /mất bớt nước.*tinh thể sắt/i);
  assert.doesNotMatch(c1.figure.svg, /#dcfce7|#16a34a/i, 'neutral frames in c1 figure');

  const c2 = Q['c8lt-c2'];
  assert.deepEqual(nums(c2.prompt.vi, /(\d+) viên/g), [200]);
  assert.match(H.right(c2, 'vi'), /xếp so le/i);

  const p1 = Q['c8lt-p1'];
  assert.equal((p1.figure.svg.match(/class="card-box"/g) || []).length, 4);
  assert.match(H.right(p1, 'vi'), /^Thẻ B \(Fe₂O₃\)/i);
  assert.doesNotMatch(p1.figure.svg, /#dcfce7|#16a34a/i, 'neutral frames in p1 figure');

  const p5 = Q['c8lt-p5'];
  assert.equal(p5.items.length, 5);
  p5.items.forEach((it) => {
    assert.ok(it.text && it.text.vi && it.text.en, 'order item has { text: Bi }');
    assert.doesNotMatch(it.text.vi + ' ' + it.text.en, /^\d/, 'no numbered order lines');
    assert.doesNotMatch(it.text.vi, /^(trước hết|sau đó|tiếp theo|cuối cùng)/i, 'no sequence cue words');
  });
  assert.match(p5.items[0].text.vi, /gạt bỏ lớp đất mặt/i);
  assert.match(p5.items[1].text.vi, /đánh rãnh/i);
  assert.match(p5.items[2].text.vi, /bẩy viên đá/i);
  assert.match(p5.items[3].text.vi, /xếp các viên ra bãi hở/i);
  assert.match(p5.items[4].text.vi, /trét mạch đất trộn trấu/i);
  assert.match(p5.wrongFeedback.vi, /\?$/);
  assert.match(p5.hint.vi, /\?$/);

  const p6 = Q['c8lt-p6'];
  assert.equal((p6.figure.svg.match(/class="sample-row"/g) || []).length, 4);
  const svgVi = H.svgWords(p6.figure.svg, 'vi');
  const mpas = nums(svgVi, /([\d,]+) MPa/g).slice(0, 4);
  const abs = nums(svgVi, /(\d+)%/g).slice(0, 4);
  assert.deepEqual(mpas, [6.2, 3.1, 4.0, 5.5]);
  assert.deepEqual(abs, [15, 8, 10, 14]);
  const [minStr] = nums(p6.prompt.vi, /([\d,]+) MPa/g);
  const [maxAbs] = nums(p6.prompt.vi, /(\d+)%/g);
  const passing = mpas.map((s, i) => (s >= minStr && abs[i] <= maxAbs ? i : -1)).filter((i) => i >= 0);
  assert.deepEqual(passing, [2]);
  assert.match(H.right(p6, 'vi'), /^Mẫu C /i);
  assert.doesNotMatch(p6.figure.svg, /#dcfce7|#16a34a/i, 'neutral row colours in p6 table');
});

/* ===== Pictures geometry & no leaks ===== */
test(ID + ': pictures use neutral frames and hide answers', () => {
  assert.ok(H.svgWords(S.hook.figure.svg, 'vi').includes('?'));
  ['c1', 'p1', 'p2', 'p6', 'a1', 'a3'].forEach((k) => {
    assert.doesNotMatch(Q['c8lt-' + k].figure.svg, /#dcfce7|#16a34a/i, k + ' uses neutral frame colours');
  });

  const say = (k) => H.svgWords(Q['c8lt-' + k].figure.svg, 'vi');
  assert.doesNotMatch(say('p4'), /0,9|1,8|8,9|(?<![,.])\b8\b/i);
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
const TASKS = ['c8lt-t1', 'c8lt-t2'];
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
  press(w, 'case', 0);
  assert.match(w.svg(), /class="half-block" data-h="38"/, 'half-thickness block drawn smaller');
  [[0, 'faster'], [1, 'slower'], [3, 'same']].forEach(([ci, st]) => {
    guess(w, ci, answers(0)[ci]);
    assert.match(w.svg(), new RegExp('data-state="' + st + '"'));
  });
  assert.doesNotMatch(words(M.GAMES), /so le|FeCl₃|Fe₂O₃|FeO\(OH\)|44,5|178|băng ngang dốc|lò gạch/i, 'no overlap with question answers');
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
  H.checkSeenBefore(lesson, st, 'c8lt-p2');
  const beforeC2 = (words([S.hook, S.explore, S.why.blocks.slice(0, 4)]) + words(st)).toLowerCase();
  assert.doesNotMatch(beforeC2, /so le/i, 'chain before c2 does not print staggered stacking answer');
  const learn = (words([S.hook, S.explore, S.why.blocks.filter((b) => !b.question), S.summary]) + words(st)).toLowerCase().replace(/"alt":\{[^}]*\}/g, '');
  ['44,5', '178', '0,9 kg', '8,9 kg', '3,5 mpa', 'mẫu c ', 'băng ngang dốc', 'lò gạch'].forEach((x) => assert.ok(!learn.includes(x), x));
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
