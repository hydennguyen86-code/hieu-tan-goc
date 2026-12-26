'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load } = require('./helpers');
const ID = 'c8-salt-field';
const H = require('./lesson-rules')(ID);

const lesson = JSON.parse(JSON.stringify(H.readLesson()).replace(/\u00a0/g, ' ')), Q = H.questions(lesson), S = lesson.steps;
const PLACES = { 'c8sf-c1': 2, 'c8sf-c2': 0, 'c8sf-p1': 1, 'c8sf-p2': 3, 'c8sf-p3': 0, 'c8sf-p6': 2, 'c8sf-a1': 3, 'c8sf-a2': 1 };
const plainCopy = (x) => JSON.parse(JSON.stringify(x));
const model = () => H.mount().model;
const words = (o) => JSON.stringify(o, (k, v) => (k === 'svg' ? undefined : v));
const nums = (s, re) => Array.from(s.matchAll(re), (m) => Number(m[1].replace(/ /g, '').replace(',', '.')));

/* ===== Lesson data ===== */
test(ID + ': version 1, valid, question ids and kinds, right options spread, short lines, videos, links', () => {
  assert.equal(lesson.version, 1);
  const KL = load({ lessons: [ID] }).KL;
  assert.deepEqual(plainCopy(KL.validate.lesson(KL.lessons[ID])), []);
  assert.deepEqual(Object.keys(Q), ['c1', 'c2', 'p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'a1', 'a2', 'a3'].map((k) => 'c8sf-' + k));
  assert.deepEqual(['p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'a3'].map((k) => Q['c8sf-' + k].type + '/' + Q['c8sf-' + k].kind),
    ['mcq/connect', 'mcq/find-error', 'mcq/what-if', 'numeric/compute', 'order/explain', 'mcq/real-world', 'open/explain']);
  H.checkQuestions(lesson, PLACES);
  H.checkBalance(lesson);
  assert.deepEqual([0, 1, 2, 3].map((p) => Object.values(PLACES).filter((x) => x === p).length), [2, 2, 2, 2]);
  S.why.blocks.filter((b) => b.type === 'callout').forEach((b) => assert.ok(b.text.vi.length <= 140 && H.wordCount(b.text.en) <= 45, b.text.vi));
  ['vi', 'en'].forEach((l) => {
    assert.ok(H.wordCount(S.hook.reveal[l]) <= 60, l + ' ' + H.wordCount(S.hook.reveal[l]));
    const hLens = S.hook.options.map((o) => o.text[l].length);
    assert.ok(hLens[S.hook.answer] <= Math.max(...hLens.filter((_, i) => i !== S.hook.answer)), l + ' hook right option not longest');
    S.summary.keyPoints.forEach((k) => assert.ok(H.wordCount(k.text[l]) <= 14, k.text[l]));
  });
  Q['c8sf-a3'].points.forEach((p) => assert.ok(p.vi.length <= 90, p.vi));
  assert.ok(Q['c8sf-a3'].model.vi.length <= 280, 'a3 model length ' + Q['c8sf-a3'].model.vi.length);
  assert.match(Q['c8sf-a3'].model.vi, /^Em ơi/);
  assert.equal(S.why.blocks.filter((b) => b.kind === 'myth').length, 1);
  assert.equal(S.why.blocks.filter((b) => b.kind === 'warning').length, 2);
  ['c8sf-c1', 'c8sf-c2'].forEach((id) => ['vi', 'en'].forEach((l) => assert.ok(H.wordCount(Q[id].prompt[l]) <= 35, id + ' ' + l)));
  assert.doesNotMatch(JSON.stringify(lesson, (k, v) => (k === 'vi' || k === 'svg' ? undefined : v)), /Bé/, 'no accented Bé in EN prose');
  H.allSvgs(lesson).forEach(([where, svg]) => assert.doesNotMatch(H.svgWords(svg, 'en'), /Bé/, where + ' EN SVG'));
  assert.equal(S.review.cards.length, 5);
  assert.deepEqual(S.review.cards.map((c) => c.id), ['c8sf-r1', 'c8sf-r2', 'c8sf-r3', 'c8sf-r4', 'c8sf-r5']);
  assert.deepEqual(S.summary.links.map((x) => x.lesson), ['c8-solutions', 'c6-separation', 'c8-salts']);
  assert.equal(lesson.videos.length, 2);
  lesson.videos.forEach((v) => {
    assert.equal(v.kind, 'video');
    assert.equal(v.verified, '2026-12-27');
    assert.match(v.url, /^https:\/\/www\.youtube\.com\/watch\?v=[\w-]{11}$/);
  });
});

test(ID + ': skills in the map name exactly these questions', () => {
  const src = fs.readFileSync(path.join(__dirname, '..', 'js', 'skill-map.js'), 'utf8');
  const ids = Array.from(src.matchAll(/'c8-salt-field'[^\n]*'(c8sf-[^']*)'/g), (m) => m[1].split(' ')).flat().sort();
  assert.deepEqual(ids, Object.keys(Q).sort());
});

test(ID + ': safety, extension, assumptions, clean style, verified sources named', () => {
  const warn = S.why.blocks.filter((b) => b.kind === 'warning').map((b) => b.text.vi).join(' ');
  [/không nếm/i, /nước ót/i, /giữa trưa nắng gắt/i, /người lớn/i].forEach((re) => assert.match(warn, re));
  assert.match(S.apply.mission.vi, /đĩa rộng/);
  assert.match(S.apply.mission.vi, /cốc hẹp/);
  assert.match(S.apply.mission.vi, /không nếm/);
  assert.match(lesson.summary.vi, /mở rộng/);
  assert.match(lesson.summary.en, /extension/);
  assert.ok(H.wordCount(lesson.summary.vi) <= 18 && H.wordCount(lesson.summary.en) <= 18, 'short summary');
  assert.match(S.explore.intro.vi, /giả sử/);
  assert.match(S.apply.intro.vi, /giả sử/);
  assert.match(Q['c8sf-p4'].prompt.vi, /Giả sử/);
  assert.match(S.explore.tasks[2].text.vi, /diêm dân \(người làm muối\)/);
  assert.doesNotMatch(words(lesson), /SGK|Kết nối tri thức|Chân trời sáng tạo|Cánh diều|khôn lường|tuyệt đối|vô cùng|tốt cho sức khoẻ|tốt hơn cho sức khoẻ|18 độ Bé|18 °Be|18 Bé/i);
  assert.doesNotMatch(lesson.summary.vi, /1 500|9 500|26 độ Bé|24 độ Bé|ngày 4/);
  const raw = fs.readFileSync(path.join(__dirname, '..', 'lessons', ID, 'lesson.js'), 'utf8'), head = raw.slice(0, raw.indexOf('(function (root)'));
  [
    'khuyennongvn.gov.vn/tu-van-hoi-dap/ky-thuat-qua-trinh-ket-tinh-muoi-9237.html',
    'tailieudaihoc.net/quy-trinh-van-hanh-he-thong-cap-thoat-nuoc-tren-dong-muoi-khi-gap-mua-de-nang-cao-nang-suat-va-chat-luong-san-xuat-muoi-6846/',
    'gwern.net/doc/economics/2005-gittins.pdf',
    'salt-partners.com/pdf/How%20to%20Produce%20Best%20Quality%20Solar%20Salt%20-%20BCI%20Minerals%20-%20AMR%20Jun%202021.pdf',
    '[trích]', '2026-12-27', 'giả sử'
  ].forEach((x) => assert.ok(head.includes(x), x));
});

/* ===== Answers recomputed ===== */
test(ID + ': p4 numeric answer and common errors recomputed from prompt', () => {
  const p4 = Q['c8sf-p4'];
  const [ratio, unitSalt, wantSalt, tank] = nums(p4.prompt.vi, /(\d[\d ]*) kg/g);
  assert.deepEqual([ratio, unitSalt, wantSalt, tank], [38, 1, 250, 8000]);
  const total = (wantSalt / unitSalt) * ratio;
  assert.equal(total - tank, p4.answer);
  assert.deepEqual(p4.commonErrors.map((e) => e.value), [total, tank - wantSalt, 3800]);
  assert.doesNotMatch(p4.wrongFeedback.vi + ' ' + p4.hint.vi, /\b1 ?500\b|\b9 ?500\b/);
  assert.match(p4.wrongFeedback.vi, /\?$/);
});

test(ID + ': p5 order items, p6 daily Be table, and a2 rain priority verified against prompts', () => {
  const p5 = Q['c8sf-p5'];
  assert.equal(p5.items.length, 4);
  p5.items.forEach((it) => {
    assert.ok(it.text && it.text.vi && it.text.en, 'order item has { text: Bi }');
    assert.doesNotMatch(it.text.vi + ' ' + it.text.en, /\d/, 'p5 items avoid Be numbers');
  });
  assert.match(p5.items[0].text.vi, /bay hơi sơ/);
  assert.match(p5.items[1].text.vi, /thạch cao lắng/);
  assert.match(p5.items[2].text.vi, /ô kết tinh.*muối ăn/);
  assert.match(p5.items[3].text.vi, /Tháo bỏ nước ót/);

  const p6 = Q['c8sf-p6'];
  const daily = [16, 20, 23, 26, 29];
  const dayToMove = daily.findIndex((v) => v >= 25) + 1;
  assert.equal(dayToMove, 4);
  assert.match(H.right(p6, 'vi'), new RegExp('ngày ' + dayToMove + ' \\(' + daily[dayToMove - 1] + ' độ Bé\\)'));
  assert.doesNotMatch(H.right(p6, 'vi'), /25/);

  const a2 = Q['c8sf-a2'];
  const vals = nums(a2.prompt.vi, /(\d+) độ Bé/g);
  assert.deepEqual(vals, [6, 17, 24]);
  const bestPond = vals.indexOf(Math.max(...vals)) + 1;
  assert.equal(bestPond, 3);
  assert.match(H.right(a2, 'vi'), new RegExp('ô ' + bestPond + ' \\(' + vals[bestPond - 1] + ' độ Bé\\)'));
});

/* ===== Pictures geometry & no leaks ===== */
test(ID + ': pictures match data and hide answers', () => {
  assert.ok(H.svgWords(S.hook.figure.svg, 'vi').includes('?'));
  assert.equal((Q['c8sf-p6'].figure.svg.match(/class="day-be"/g) || []).length, 5);
  const say = (k) => H.svgWords(Q['c8sf-' + k].figure.svg, 'vi');
  assert.doesNotMatch(say('p4'), /\b1 ?500\b|\b9 ?500\b/);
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
const TASKS = ['c8sf-t1', 'c8sf-t2'];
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

test(ID + ': widget answers match rhythm-proof sequences and obey Baume & salt-field rules', () => {
  const M = plainCopy(model());
  assert.deepEqual(answers(0), [0, 2, 2, 1, 1, 0]);
  assert.deepEqual(answers(1), [2, 1, 1, 0, 0, 2]);
  M.GAMES.forEach((g) => {
    assert.equal(g.cases.length, 6);
    [0, 1, 2].forEach((k) => assert.equal(g.cases.filter((c) => c.answer === k).length, 2));
  });
  M.STAGES.forEach((c) => {
    const expected = c.be < 14 ? 'evap' : c.be < 25 ? 'gyp' : c.be <= 30 ? 'salt' : 'bittern';
    assert.equal(c.stage, expected, c.id + ' stage matches Be');
    assert.equal(c.keys[c.answer], expected, c.id + ' answer key matches stage');
    assert.equal(new Set(c.keys).size, 3, c.id + ' distinct options');
  });
  assert.ok(M.STAGES.some((c) => c.stage === 'bittern'), 'includes an over-strong bittern case');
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
  H.checkSeenBefore(lesson, states(), 'c8sf-p2');
  const learn = (words([S.hook, S.explore, S.why.blocks.filter((b) => !b.question), S.summary]) + words(states())).toLowerCase().replace(/"alt":\{[^}]*\}/g, '');
  ['1 500', '9 500', '8 000', '250 kg', '26 độ bé', '29 độ bé', '17 độ bé', '24 độ bé'].forEach((x) => assert.ok(!learn.includes(x), x));
  const beforeP3 = words([S.why.blocks.filter((b) => b.type === 'callout'), S.summary]).toLowerCase();
  assert.doesNotMatch(beforeP3, /rộng và nông|rộng, nông|rộng nông/);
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
