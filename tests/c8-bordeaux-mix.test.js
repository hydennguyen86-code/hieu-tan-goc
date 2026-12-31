'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load } = require('./helpers');
const ID = 'c8-bordeaux-mix';
const H = require('./lesson-rules')(ID);

const lesson = JSON.parse(JSON.stringify(H.readLesson()).replace(/\u00a0/g, ' ')), Q = H.questions(lesson), S = lesson.steps;
const PLACES = { 'c8bd-c1': 2, 'c8bd-c2': 0, 'c8bd-p1': 1, 'c8bd-p2': 3, 'c8bd-p3': 0, 'c8bd-p6': 2, 'c8bd-a1': 1, 'c8bd-a2': 3 };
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
  assert.deepEqual(Object.keys(Q), ['c1', 'c2', 'p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'a1', 'a2', 'a3'].map((k) => 'c8bd-' + k));
  assert.deepEqual(['p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'a3'].map((k) => Q['c8bd-' + k].type + '/' + Q['c8bd-' + k].kind),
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
  ['c8bd-c1', 'c8bd-c2'].forEach((id) => ['vi', 'en'].forEach((l) => assert.ok(H.wordCount(Q[id].prompt[l]) <= 35, id + ' ' + l)));
  Q['c8bd-a3'].points.forEach((p) => assert.ok(p.vi.length <= 90 && p.en.length <= 90, p.vi));
  assert.ok(Q['c8bd-a3'].model.vi.length <= 280 && Q['c8bd-a3'].model.en.length <= 280, 'a3 model length ' + Q['c8bd-a3'].model.vi.length);
  assert.ok(S.why.blocks.filter((b) => b.kind === 'myth').length >= 2);
  assert.equal(S.why.blocks.filter((b) => b.kind === 'warning').length, 1);
  assert.doesNotMatch(JSON.stringify(lesson, (k, v) => (k === 'vi' || k === 'svg' || k === 'source' ? undefined : v)), VN, 'no accented Vietnamese in EN prose');
  H.allSvgs(lesson).forEach(([where, svg]) => assert.doesNotMatch(H.svgWords(svg, 'en'), VN, where + ' EN SVG'));
  assert.equal(S.review.cards.length, 5);
  assert.deepEqual(S.review.cards.map((c) => c.id), ['c8bd-r1', 'c8bd-r2', 'c8bd-r3', 'c8bd-r4', 'c8bd-r5']);
  assert.deepEqual(S.summary.links.map((x) => x.lesson), ['c8-salts', 'c8-solutions']);
  assert.equal(lesson.videos.length, 2);
  lesson.videos.forEach((v) => {
    assert.equal(v.kind, 'video');
    assert.match(v.verified, /^2026-12-3[01]$/);
    assert.match(v.url, /^https:\/\/www\.youtube\.com\/watch\?v=[\w-]{11}$/);
  });
});

test(ID + ': skills in the map name exactly these questions', () => {
  const src = fs.readFileSync(path.join(__dirname, '..', 'js', 'skill-map.js'), 'utf8');
  const ids = Array.from(src.matchAll(/'c8-bordeaux-mix'[^\n]*'(c8bd-[^']*)'/g), (m) => m[1].split(' ')).flat().sort();
  assert.deepEqual(ids, Object.keys(Q).sort());
});

test(ID + ': safety, extension, assumptions, clean style, sources named', () => {
  const warn = S.why.blocks.filter((b) => b.kind === 'warning').map((b) => b.text.vi).join(' ');
  [/thuốc trừ bệnh cây/i, /đồng sunfat/i, /vôi/i, /mắt/i, /da/i, /người lớn/i, /găng/i, /kính/i, /khẩu trang/i, /không chạm/i].forEach((re) => assert.match(warn, re));
  const modelNote = S.why.blocks.filter((b) => b.kind === 'model').map((b) => b.text.vi).join(' ');
  assert.match(modelNote, /muối đồng khác/i);
  assert.doesNotMatch(words(lesson), /\bions?\b|phức chất|hệ keo|dạng keo|chất keo|colloid|hấp phụ|adsorb|basic sulfate|CuSO₄·5H₂O/i, 'no off-grade or disallowed terms');
  assert.match(S.apply.mission.vi, /chỉ dùng giấy/i);
  assert.match(S.apply.mission.vi, /bốn mảnh giấy/i);
  assert.match(S.apply.mission.vi, /tô màu xanh/i);
  assert.match(S.apply.mission.vi, /2 câu/i);
  assert.match(lesson.summary.vi, /mở rộng/i);
  assert.match(lesson.summary.en, /extension/i);
  assert.ok(lesson.summary.vi.length <= 160 && lesson.summary.en.length <= 160, 'summary char limit');
  assert.ok(H.wordCount(lesson.summary.vi) <= 22 && H.wordCount(lesson.summary.en) <= 20, 'short summary');
  assert.match(S.explore.intro.vi, /giả sử/i);
  assert.match(S.apply.intro.vi, /giả sử/i);
  ['c1', 'c2', 'p3', 'p4', 'p6', 'a1', 'a2'].forEach((k) => assert.match(Q['c8bd-' + k].prompt.vi, /giả sử/i, k));
  assert.doesNotMatch(words(lesson), /SGK|Kết nối tri thức|Chân trời sáng tạo|Cánh diều|khôn lường|tuyệt đối|vô cùng/i);
  const raw = fs.readFileSync(path.join(__dirname, '..', 'lessons', ID, 'lesson.js'), 'utf8'), head = raw.slice(0, raw.indexOf('(function (root)'));
  ['khuyennongvn.gov.vn', 'camnangcaytrong.com', 'anbio.vn', '10.1007/s13593-018-0503-9', 'ipm.ucanr.edu', '10.1111/j.1744-7348.1932.tb04309.x', '[trích]', '2026-12-27', 'giả sử'].forEach((x) => assert.ok(head.includes(x), x));
});

/* ===== Answers recomputed ===== */
test(ID + ': p4 numeric answer and common errors recomputed from prompt', () => {
  const p4 = Q['c8bd-p4'];
  const [mCu] = nums(p4.prompt.vi, /chứa (\d+) g CuSO₄/gi);
  const [mCa] = nums(p4.prompt.vi, /có (\d+) g Ca\(OH\)₂/gi);
  const [Mcu] = nums(p4.prompt.vi, /CuSO₄ = (\d+)/gi);
  const [Mca] = nums(p4.prompt.vi, /Ca\(OH\)₂ = (\d+)/gi);
  assert.deepEqual([mCu, mCa, Mcu, Mca], [32, 20, 160, 74]);
  const nCu = mCu / Mcu;
  const usedCa = +(nCu * Mca).toFixed(4);
  const leftCa = +(mCa - usedCa).toFixed(4);
  assert.equal(p4.answer, leftCa);
  assert.equal(p4.tolerance, 0);
  assert.deepEqual(p4.commonErrors.map((e) => e.value), [usedCa, mCu - mCa, mCa]);
  assert.doesNotMatch(p4.wrongFeedback.vi + ' ' + p4.hint.vi, /\b14,8\b|\b5,2\b|\b12\b|\b20\b|\b0,2\b/i);
  assert.match(p4.wrongFeedback.vi, /\?$/);
  assert.match(p4.hint.vi, /\?$/);
});

test(ID + ': c1, c2, p1, p5 order, p6 four-batch table verified', () => {
  assert.match(H.right(Q['c8bd-c1'], 'vi'), /sinh base xanh mới không tan/i);
  assert.match(H.right(Q['c8bd-c2'], 'vi'), /bỏ bao vôi cũ.*vôi mới/i);
  assert.match(H.right(Q['c8bd-p1'], 'vi'), /FeCl₃.*NaOH/i);
  const p5 = Q['c8bd-p5'];
  assert.equal(p5.items.length, 5);
  [/đeo găng.*thùng nhựa/i, /pha riêng.*hai thùng/i, /đổ từ từ.*khuấy/i, /thử.*giấy quỳ.*đinh sắt/i, /quét.*trong ngày/i].forEach((re, i) => {
    assert.match(p5.items[i].text.vi, re);
    assert.doesNotMatch(p5.items[i].text.vi, /^(\d|trước hết|sau đó|tiếp theo|cuối cùng)/i, 'no order cue');
  });
  const p6 = Q['c8bd-p6'], svg = H.svgWords(p6.figure.svg, 'vi');
  assert.equal((p6.figure.svg.match(/class="batch-row"/g) || []).length, 4);
  [/mới, ít/i, /hở 1 năm/i, /mới, đủ/i, /xô sắt/i, /đỏ gạch/i, /sáng/i, /vệt đỏ/i].forEach((re) => assert.match(svg, re));
  assert.doesNotMatch(svg, /\b(32|20|160|74|14,8|5,2|12)\b/, 'p6 numbers do not overlap p4');
  assert.match(H.right(p6, 'vi'), /^Mẻ C /i);
});

/* ===== Pictures geometry & no leaks ===== */
test(ID + ': pictures use neutral frames and hide answers', () => {
  assert.ok(H.svgWords(S.hook.figure.svg, 'vi').includes('?'));
  ['c1', 'c2', 'p1', 'p2', 'p3', 'p6', 'a1', 'a2', 'a3'].forEach((k) => {
    assert.doesNotMatch(Q['c8bd-' + k].figure.svg, /#dcfce7|#16a34a/i, k + ' uses neutral frame colours');
  });
  const say = (k) => H.svgWords(Q['c8bd-' + k].figure.svg, 'vi');
  assert.doesNotMatch(say('p4'), /\b14,8\b|\b5,2\b|\b12\b|\b0,2\b/);
  assert.doesNotMatch(say('a3'), /rửa trôi|cháy lá|bám bền|kết tủa|cu\(oh\)₂/i);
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
  assert.ok(figs.length >= 25, 'expected at least 25 SVGs, got ' + figs.length);
  const bad = [];
  figs.forEach(([where, svg]) => { try { H.checkRule91Svg(svg, where); } catch (e) { bad.push(e.message); } });
  assert.deepEqual(bad, []);
  assert.ok(Object.values(Q).some((q) => q.kind === 'connect' && q.figure && q.figure.svg.includes('<svg')), 'a connect question with a figure');
});

/* ===== Widget ===== */
const TASKS = ['c8bd-t1', 'c8bd-t2'];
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

test(ID + ': widget answers match required sequences and avoid p4 numbers', () => {
  const M = plainCopy(model());
  assert.deepEqual(answers(0), [0, 2, 2, 1, 1, 0]);
  assert.deepEqual(answers(1), [2, 0, 0, 1, 1, 2]);
  M.GAMES.forEach((g) => {
    assert.equal(g.cases.length, 6);
    [0, 1, 2].forEach((k) => assert.equal(g.cases.filter((c) => c.answer === k).length, 2));
  });
  assert.doesNotMatch(words(M.GAMES), /\b32\b|\b20\b|\b160\b|\b74\b|14,8|14\.8|5,2|5\.2|\b12\b|Ksor|bạn Linh/i, 'no overlap with question data');
});

test(ID + ': the result is drawn and said only after the guess', () => {
  const w = H.mount(), M = plainCopy(w.model);
  assert.deepEqual(w.calls, []);
  M.GAMES.forEach((g, gi) => {
    press(w, 'mode', gi);
    g.cases.forEach((c, i) => {
      press(w, 'case', i);
      assert.ok(!w.says('vi').includes(c.why.vi) && !w.says('en').includes(c.why.en));
      assert.doesNotMatch(w.svg(), /class="(found|best|cu-bar)"/);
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
  H.checkSeenBefore(lesson, st, 'c8bd-p2');
  const beforeC1 = (words([S.hook, S.explore, S.why.blocks.slice(0, 1)]) + words(st)).toLowerCase();
  assert.doesNotMatch(beforeC1, /đã lọc trong veo|hai cốc trong|sinh base xanh mới không tan/i, 'chain before c1 does not leak c1 answer');
  const beforeC2 = (words([S.hook, S.explore, S.why.blocks.slice(0, 4)]) + words(st)).toLowerCase();
  assert.doesNotMatch(beforeC2, /bác ksor|bỏ bao vôi cũ|dùng bao vôi mới còn đóng kín/i, 'chain before c2 does not leak c2 answer');
  const learn = (words([S.hook, S.explore, S.why.blocks.filter((b) => !b.question), S.summary]) + words(st)).toLowerCase().replace(/"alt":\{[^}]*\}/g, '');
  ['32 g', '20 g', '14,8 g', '5,2 g', 'bác ksor', 'bạn linh', 'mẻ c vì', '3 phút'].forEach((x) => assert.ok(!learn.includes(x), x));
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
