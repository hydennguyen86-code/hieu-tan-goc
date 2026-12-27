'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load } = require('./helpers');
const ID = 'b8-ragworm';
const H = require('./lesson-rules')(ID);

const lesson = JSON.parse(JSON.stringify(H.readLesson()).replace(/\u00a0/g, ' ')), Q = H.questions(lesson), S = lesson.steps;
const PLACES = { 'b8rw-c1': 2, 'b8rw-c2': 0, 'b8rw-p1': 1, 'b8rw-p2': 3, 'b8rw-p3': 0, 'b8rw-p6': 2, 'b8rw-a1': 3, 'b8rw-a2': 1 };
const plainCopy = (x) => JSON.parse(JSON.stringify(x));
const model = () => H.mount().model;
const words = (o) => JSON.stringify(o, (k, v) => (k === 'svg' ? undefined : v));
const nums = (s, re) => Array.from(s.matchAll(re), (m) => Number(m[1].replace(/ /g, '').replace(',', '.')));

/* ===== Lesson data ===== */
test(ID + ': version 1, valid, question ids and kinds, right options spread, short lines, videos, links', () => {
  assert.equal(lesson.version, 1);
  const KL = load({ lessons: [ID] }).KL;
  assert.deepEqual(plainCopy(KL.validate.lesson(KL.lessons[ID])), []);
  assert.deepEqual(Object.keys(Q), ['c1', 'c2', 'p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'a1', 'a2', 'a3'].map((k) => 'b8rw-' + k));
  assert.deepEqual(['p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'a3'].map((k) => Q['b8rw-' + k].type + '/' + Q['b8rw-' + k].kind),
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
  Object.values(Q).forEach((q) => {
    assert.ok(H.wordCount(q.prompt.vi) <= 40 && H.wordCount(q.prompt.en) <= 40, q.id + ' prompt <= 40 words');
  });
  ['b8rw-c1', 'b8rw-c2'].forEach((id) => {
    assert.ok(H.wordCount(Q[id].prompt.vi) <= 35 && H.wordCount(Q[id].prompt.en) <= 35, id + ' prompt <= 35 words');
  });
  S.why.blocks.filter((b) => b.type === 'chain').forEach((b) => {
    assert.ok(b.items.length >= 2);
    b.items.forEach((it) => assert.ok(H.wordCount(it.text.vi) <= 22, it.text.vi));
  });
  Q['b8rw-a3'].points.forEach((p) => assert.ok(p.vi.length <= 90 && p.en.length <= 90, p.vi));
  assert.ok(Q['b8rw-a3'].model.vi.length <= 280 && Q['b8rw-a3'].model.en.length <= 280, 'a3 model length ' + Q['b8rw-a3'].model.vi.length);
  assert.ok(S.why.blocks.filter((b) => b.kind === 'myth').length >= 2);
  assert.equal(S.why.blocks.filter((b) => b.kind === 'warning').length, 1);
  assert.equal(S.review.cards.length, 5);
  assert.deepEqual(S.review.cards.map((c) => c.id), ['b8rw-r1', 'b8rw-r2', 'b8rw-r3', 'b8rw-r4', 'b8rw-r5']);
  assert.deepEqual(S.summary.links.map((x) => x.lesson), ['b8-ecological-factors', 'b8-populations-communities', 'b8-ecosystem']);
  assert.equal(lesson.videos.length, 2);
  lesson.videos.forEach((v) => {
    assert.equal(v.kind, 'video');
    assert.equal(v.verified, '2026-12-27');
    assert.match(v.url, /^https:\/\/www\.youtube\.com\/watch\?v=[\w-]{11}$/);
  });
});

test(ID + ': skills in the map name exactly these questions', () => {
  const src = fs.readFileSync(path.join(__dirname, '..', 'js', 'skill-map.js'), 'utf8');
  const ids = Array.from(src.matchAll(/'b8-ragworm'[^\n]*'(b8rw-[^']*)'/g), (m) => m[1].split(' ')).flat().sort();
  assert.deepEqual(ids, Object.keys(Q).sort());
});

test(ID + ': safety, extension, assumptions, clean style, verified sources named', () => {
  const warn = S.why.blocks.filter((b) => b.kind === 'warning').map((b) => b.text.vi).join(' ');
  [/ngập nước ban đêm/i, /cống nước chảy xiết/i, /người lớn/i, /đứng trên bờ/i, /không lại gần cống/i].forEach((re) => assert.match(warn, re));
  assert.match(S.apply.mission.vi, /người lớn/i);
  assert.match(S.apply.mission.vi, /lịch treo tường|bảng con nước/i);
  assert.match(S.apply.mission.vi, /5 tối liền/i);
  assert.match(S.apply.mission.vi, /20 tháng 9/i);
  assert.match(S.apply.mission.vi, /5 tháng 10/i);
  assert.match(lesson.summary.vi, /mở rộng/i);
  assert.match(lesson.summary.en, /extension/i);
  assert.ok(H.wordCount(lesson.summary.vi) <= 18 && H.wordCount(lesson.summary.en) <= 18, 'short summary');
  assert.match(S.explore.intro.vi, /giả sử/i);
  assert.match(S.apply.intro.vi, /giả sử/i);
  assert.match(Q['b8rw-c1'].prompt.vi, /giả sử/i);
  assert.match(Q['b8rw-c2'].prompt.vi, /giả sử/i);
  assert.match(Q['b8rw-p3'].prompt.vi, /giả sử/i);
  assert.match(Q['b8rw-p4'].prompt.vi, /giả sử/i);
  assert.match(Q['b8rw-p6'].prompt.vi, /giả sử/i);
  const VN = /[ăâđêôơưáàảãạắằẳẵặấầẩẫậéèẻẽẹếềểễệíìỉĩịóòỏõọốồổỗộớờởỡợúùủũụứừửữựýỳỷỹỵ]/i;
  (function checkEn(v) {
    if (!v || typeof v !== 'object') return;
    if (typeof v.en === 'string') assert.ok(!VN.test(v.en), 'Vietnamese char in EN: ' + v.en);
    Object.values(v).forEach(checkEn);
  })([lesson, plainCopy(model().GAMES)]);
  assert.doesNotMatch(words(lesson), /SGK|Kết nối tri thức|Chân trời sáng tạo|Cánh diều|khôn lường|tuyệt đối|vô cùng|chả rươi|món ngon|ở câu trên/i);
  assert.doesNotMatch(lesson.summary.vi, /thụ tinh|nước lợ|mùn bã|3 giờ|cống|thuốc/i);
  const raw = fs.readFileSync(path.join(__dirname, '..', 'lessons', ID, 'lesson.js'), 'utf8'), head = raw.slice(0, raw.indexOf('(function (root)'));
  [
    'khuyennongvn.gov.vn',
    'thuysanvietnam.com.vn',
    'pmc.ncbi.nlm.nih.gov/articles/PMC6956720/',
    'ed.gifu-u.ac.jp',
    '10.34405/00012285',
    'biographic.com/the-moon-of-the-palolo-worm/',
    'vietnamplus.vn',
    'dost.haiphong.gov.vn',
    'baophapluat.vn',
    '[trích]', '2026-12-27', 'giả sử'
  ].forEach((x) => assert.ok(head.includes(x), x));
});

/* ===== Answers recomputed ===== */
test(ID + ': p4 numeric answer and common errors recomputed from prompt', () => {
  const p4 = Q['b8rw-p4'];
  const [area] = nums(p4.prompt.vi, /(\d[\d ]*) m²/gi);
  const [h0, h1] = nums(p4.prompt.vi, /(\d+,\d+) m(?![²³])/gi);
  const [flow] = nums(p4.prompt.vi, /(\d+) m³/gi);
  assert.deepEqual([area, h0, h1, flow], [1800, 0.2, 0.6, 240]);
  const dh = Math.round((h1 - h0) * 10) / 10;
  const needVol = area * dh;
  const hours = needVol / flow;
  assert.equal(needVol, 720);
  assert.equal(hours, p4.answer);
  assert.deepEqual(p4.commonErrors.map((e) => e.value), [
    Math.round(((area * h1) / flow) * 10) / 10,
    Math.round(((area * h0) / flow) * 10) / 10,
    Math.round(((area * (h1 + h0)) / flow) * 10) / 10
  ]);
  assert.doesNotMatch(p4.wrongFeedback.vi + ' ' + p4.hint.vi, /0,4|\b720\b|\b3 giờ\b/i);
  assert.match(p4.wrongFeedback.vi, /\?$/);
});

test(ID + ': c1, c2, p1, p2, p3, p5 order, p6 table, a1 and a2 verified against prompts', () => {
  const c1 = Q['b8rw-c1'];
  assert.match(c1.prompt.vi, /ruộng A hầu hết nổi một đêm/i);
  assert.match(H.right(c1, 'vi'), /trứng và tinh trùng dễ gặp nhau/i);

  const c2 = Q['b8rw-c2'];
  assert.match(c2.prompt.vi, /năm sau ruộng vẫn có nhiều rươi/i);
  assert.match(H.right(c2, 'vi'), /mở cống.*nước triều.*không phun thuốc/i);

  const p1 = Q['b8rw-p1'];
  assert.match(p1.prompt.vi, /Quần thể và quần xã sinh vật/i);
  assert.match(H.right(p1, 'vi'), /lớn lên từ trứng của lứa năm trước/i);

  const p2 = Q['b8rw-p2'];
  assert.match(p2.prompt.vi, /nước ngập làm chúng ngạt/i);
  assert.match(H.right(p2, 'vi'), /bùn ngập.*mùa sinh sản theo triều/i);

  const p3 = Q['b8rw-p3'];
  assert.match(p3.prompt.vi, /cống ngăn mặn đóng kín suốt cả năm/i);
  assert.match(H.right(p3, 'vi'), /giảm dần rồi mất hẳn/i);

  ['c1', 'c2', 'p1', 'p2', 'p3', 'p6', 'a1', 'a2'].forEach((k) => {
    ['vi', 'en'].forEach((l) => {
      const sents = Q['b8rw-' + k].explain[l].split(/[.!?]+/).map((s) => s.trim()).filter(Boolean);
      assert.ok(sents.length <= 3, k + ' ' + l + ' explain sentences: ' + sents.length);
    });
  });

  const p5 = Q['b8rw-p5'];
  assert.equal(p5.items.length, 5);
  p5.items.forEach((it) => {
    assert.ok(it.text && it.text.vi && it.text.en, 'order item has { text: Bi }');
    assert.doesNotMatch(it.text.vi, /^(đầu tiên|tiếp theo|sau đó|cuối cùng|\d)/i);
    assert.doesNotMatch(it.text.en, /^(first|next|then|finally|\d)/i);
  });
  assert.match(p5.items[0].text.vi, /ấu trùng rươi.*vào ruộng.*bùn/i);
  assert.match(p5.items[1].text.vi, /trong hang bùn.*gần một năm/i);
  assert.match(p5.items[2].text.vi, /phần thân.*tách nổi lên/i);
  assert.match(p5.items[3].text.vi, /triều rút.*cửa sông mặn hơn/i);
  assert.match(p5.items[4].text.vi, /phóng trứng và tinh trùng.*chết/i);

  const p6 = Q['b8rw-p6'];
  const runs = [
    { id: 'A', month: 9, tide: 3.5, nightEbb: false, sprayed: false },
    { id: 'B', month: 10, tide: 2.9, nightEbb: true, sprayed: true },
    { id: 'C', month: 11, tide: 3.1, nightEbb: true, sprayed: false },
    { id: 'D', month: 2, tide: 3.2, nightEbb: true, sprayed: false }
  ];
  const highest = runs.reduce((a, b) => (b.tide > a.tide ? b : a)).id;
  const okRuns = runs.filter((r) => r.month >= 9 && r.month <= 11 && r.nightEbb && !r.sprayed);
  assert.deepEqual(okRuns.map((r) => r.id), ['C']);
  assert.notEqual(okRuns[0].id, highest, 'highest tide run is not the answer because ebb starts at noon');
  assert.match(H.right(p6, 'vi'), /đợt C,/i);

  const a1 = Q['b8rw-a1'];
  assert.match(a1.prompt.vi, /rươi con từ đâu tới/i);
  assert.match(H.right(a1, 'vi'), /ấu trùng ngoài sông.*nước triều/i);

  const a2 = Q['b8rw-a2'];
  assert.match(a2.prompt.vi, /giăng lưới dày bịt kín cống/i);
  assert.match(H.right(a2, 'vi'), /chỉ vớt một phần.*chừa đợt/i);
});

/* ===== Pictures geometry & no leaks ===== */
test(ID + ': pictures match data and hide answers', () => {
  assert.ok(H.svgWords(S.hook.figure.svg, 'vi').includes('?'));
  const p4Svg = Q['b8rw-p4'].figure.svg;
  assert.equal((p4Svg.match(/class="p4-tile"/g) || []).length, 4);
  const say = (k) => H.svgWords(Q['b8rw-' + k].figure.svg, 'vi');
  assert.match(say('p4'), /240 m³\/giờ/i);
  assert.doesNotMatch(say('p4'), /0,4|\b720\b|\b3 giờ\b/i);
  ['c1', 'c2', 'p1', 'p2', 'p3', 'p4', 'p6', 'a1', 'a2'].forEach((k) => assert.ok(say(k).includes('?'), k));
  assert.equal(say('a3'), '');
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
const TASKS = ['b8rw-t1', 'b8rw-t2'];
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

test(ID + ': widget answers match rhythm-proof sequences and cover all six field changes and six clues', () => {
  const M = plainCopy(model());
  assert.deepEqual(answers(0), [0, 2, 2, 1, 1, 0]);
  assert.deepEqual(answers(1), [2, 0, 0, 1, 1, 2]);
  M.GAMES.forEach((g) => {
    assert.equal(g.cases.length, 6);
    [0, 1, 2].forEach((k) => assert.equal(g.cases.filter((c) => c.answer === k).length, 2));
  });
  assert.deepEqual(M.FIELDS.map((c) => c.icon), ['straw', 'herbicide', 'clogged', 'paintPost', 'hutLamp', 'oneCrop']);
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
  H.checkSeenBefore(lesson, states(), 'b8rw-p2');
  const beforeC1 = (words([S.hook, S.explore, S.why.blocks.slice(0, 2)]) + words(states())).toLowerCase();
  ['ruộng a ', 'ruộng b ', 'dễ gặp nhau', 'rải rác'].forEach((x) => assert.ok(!beforeC1.includes(x), 'leaked before c1: ' + x));
  const beforeP2 = (words([S.hook, S.explore, S.why.blocks, S.summary, S.practice.questions.slice(0, 1)]) + words(states())).toLowerCase();
  ['bơm nước', 'làm chúng ngạt'].forEach((x) => assert.ok(!beforeP2.includes(x), 'leaked before p2: ' + x));
  const learn = (words([S.hook, S.explore, S.why.blocks.filter((b) => !b.question), S.summary]) + words(states())).toLowerCase().replace(/"alt":\{[^}]*\}/g, '');
  ['3 giờ', '720 m³', '1 800 m²', '240 m³', 'cống ngăn mặn', 'đợt c,', 'giăng lưới', 'sương mùa thu'].forEach((x) => assert.ok(!learn.includes(x), x));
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
