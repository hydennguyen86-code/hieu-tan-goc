'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load } = require('./helpers');
const ID = 'b8-allergy';
const H = require('./lesson-rules')(ID);

const lesson = JSON.parse(JSON.stringify(H.readLesson()).replace(/\u00a0/g, ' ')), Q = H.questions(lesson), S = lesson.steps;
const PLACES = { 'b8al-c1': 2, 'b8al-c2': 0, 'b8al-p2': 1, 'b8al-p3': 3, 'b8al-p4': 2, 'b8al-p5': 0, 'b8al-p6': 3, 'b8al-a1': 1, 'b8al-a2': 0 };
const chain = S.why.blocks.filter((b) => b.type === 'chain').flatMap((b) => b.items);
const plainCopy = (x) => JSON.parse(JSON.stringify(x));
const model = () => H.mount().model;
const words = (o) => JSON.stringify(o, (k, v) => (k === 'svg' ? undefined : v));
const count = (svg, s) => svg.split(s).length - 1;

/* ===== Lesson data ===== */
test(ID + ': version 1, valid, question ids and kinds, right options spread, short lines', () => {
  assert.equal(lesson.version, 1);
  const KL = load({ lessons: [ID] }).KL;
  assert.deepEqual(plainCopy(KL.validate.lesson(KL.lessons[ID])), []);
  assert.deepEqual(Object.keys(Q), ['b8al-c1', 'b8al-c2', 'b8al-p1', 'b8al-p2', 'b8al-p3', 'b8al-p4', 'b8al-p5', 'b8al-p6', 'b8al-a1', 'b8al-a2', 'b8al-a3']);
  assert.deepEqual([Q['b8al-p1'].type, Q['b8al-a3'].type, Q['b8al-p2'].kind, Q['b8al-p3'].kind, Q['b8al-p5'].kind, Q['b8al-p6'].kind], ['order', 'open', 'connect', 'find-error', 'find-error', 'what-if']);
  H.checkQuestions(lesson, PLACES);
  H.checkBalance(lesson);
  assert.deepEqual([0, 1, 2, 3].map((p) => Object.values(PLACES).filter((x) => x === p).length), [3, 2, 2, 2]);
  S.why.blocks.filter((b) => b.type === 'callout').forEach((b) => assert.ok(b.text.vi.length <= 140 && H.wordCount(b.text.en) <= 45, b.text.vi.length + ' ' + b.text.vi));
  ['vi', 'en'].forEach((l) => { assert.ok(H.wordCount(S.hook.reveal[l]) <= 60, l + H.wordCount(S.hook.reveal[l])); S.summary.keyPoints.forEach((k) => assert.ok(H.wordCount(k.text[l]) <= 14, k.text[l])); });
  assert.deepEqual(['myth', 'warning', 'real'].map((k) => S.why.blocks.filter((b) => b.kind === k).length), [2, 1, 1]);
  assert.equal(S.review.cards.length, 5);
  assert.equal(lesson.videos.length, 3);
  lesson.videos.forEach((v) => { assert.equal(v.kind, 'video'); assert.equal(v.verified, '2026-12-26'); assert.match(v.url, /^https:\/\/www\.youtube\.com\/watch\?v=[\w-]{11}$/); });
});

test(ID + ': skills in the map name exactly these questions', () => {
  const src = fs.readFileSync(path.join(__dirname, '..', 'js', 'skill-map.js'), 'utf8');
  const ids = Array.from(src.matchAll(/'b8-allergy'[^\n]*'(b8al-[^']*)'/g), (m) => m[1].split(' ')).flat().sort();
  assert.deepEqual(ids, Object.keys(Q).sort());
});

/* ===== Health advice ===== */
test(ID + ': health lines are safe, kind and carry their sources', () => {
  const by = (k) => S.why.blocks.filter((b) => b.kind === k).map((b) => b.text), all = words(lesson), find = (r) => chain.find((c) => r.test(c.text.vi));
  assert.match(by('warning')[0].vi, /gọi 115 ngay, đừng chờ.*nằm nghiêng bên trái.*theo lời 115/); assert.match(by('warning')[0].en, /call 115 now.*left side/);
  assert.match(by('real')[0].vi, /đừng đổi đồ ăn.*Đừng trêu, đừng ép/);
  assert.match(find(/kê cao chân/).text.vi, /Gọi người lớn và 115.*khó thở thì ngồi duỗi chân.*Không đứng, không đi/);
  assert.match(find(/kê cao chân/).text.en, /adult and 115.*legs raised.*sit with legs out.*No standing, no walking/);
  assert.match(find(/bút tiêm/).text.vi, /được bác sĩ kê.*vẫn phải tới bệnh viện/);
  assert.match(find(/thử máu/).text.vi, /Đừng bao giờ tự ăn thử hay cho bạn ăn thử/);
  assert.match(Q['b8al-p5'].explain.vi, /không thay được adrenaline.*115 ngay/); assert.match(Q['b8al-a3'].model.vi, /Đừng làm thế.*báo cô/);
  assert.match(S.hook.reveal.vi, /đi khám và chưa ăn lại tôm/); assert.match(S.review.cards[4].back.vi, /115.*Không đứng, không đi/);
  assert.doesNotMatch(all + words(model().GAMES), /SGK|\bmg\b|\bml\b|liều|chữa khỏi|đầu thấp|trung hoà/i);
  const raw = fs.readFileSync(path.join(__dirname, '..', 'lessons', ID, 'lesson.js'), 'utf8'), src = raw.slice(0, raw.indexOf('(function (root)'));
  ['51/2017/TT-BYT', 'thuvienphapluat.vn', 'vncdc.gov.vn', 'nhs.uk', 'allergy.org.au', 'PMC7607509', 'medlineplus.gov', 'newsinhealth.nih.gov', 'cdc.gov', 'who.int', '2026-12-26', 'giả sử'].forEach((x) => assert.ok(src.includes(x), x));
});

/* ===== Answers and pictures ===== */
test(ID + ': p1 goes sting, antibodies made, antibodies in place, second sting, histamine', () => {
  const o = Q['b8al-p1'].items.map((i) => i.text.vi); [/lần đầu/, /làm ra kháng thể/, /đứng trên tế bào/, /lại bị đốt/, /Histamine tràn ra/].forEach((r, i) => assert.match(o[i], r));
});
test(ID + ': p4, recomputed from the drawn diary: one food on every rash day and on no calm day', () => {
  const w = H.svgWords(Q['b8al-p4'].figure.svg, 'vi').split(' · ').slice(3), days = [0, 1, 2, 3, 4].map((i) => ({ food: w[3 * i + 1].split(', '), rash: w[3 * i + 2] === 'nổi mẩn' }));
  assert.equal(w.length, 15);
  const foods = Array.from(new Set(days.flatMap((d) => d.food))), sus = foods.filter((f) => days.every((d) => d.food.includes(f) === d.rash));
  assert.deepEqual(foods.sort(), ['cá', 'lạc', 'sữa', 'trứng'].sort()); assert.deepEqual(sus, ['cá']); assert.ok(H.right(Q['b8al-p4'], 'vi').includes('món ' + sus[0]));
  days.forEach((d) => assert.ok(Q['b8al-p4'].figure.alt.vi.includes(d.food.join(', ') + ', ' + (d.rash ? 'nổi mẩn' : 'yên'))));
});
test(ID + ': p2, the gaps in the wall are narrower than a red cell', () => {
  const svg = Q['b8al-p2'].figure.svg, wall = Array.from(svg.match(/d="(M30,102[^"]*)"/)[1].matchAll(/M(\d+),102 H(\d+)/g), (m) => [+m[1], +m[2]]);
  const gaps = wall.slice(1).map((s, i) => s[0] - wall[i][1]), across = 2 * +svg.match(/class="rbc"[^>]* ry="(\d+)"/)[1];
  assert.equal(gaps.length, 2); gaps.forEach((g) => assert.ok(g > 0 && g < across, g + ' ' + across));
});
test(ID + ': pictures show antibodies, histamine and the airway as the text says', () => {
  const [, first, loaded, fire, effect] = chain.map((c) => c.svg);
  assert.deepEqual([count(first, 'class="anti"'), count(first, 'class="hist"')], [3, 0]);
  assert.deepEqual([count(loaded, 'class="anti"'), count(loaded, 'class="hist"'), count(loaded, 'class="tri"')], [5, 8, 0]);
  assert.equal(count(fire, 'class="tri"'), 2);
  const c = fire.match(/class="cell" cx="(\d+)" cy="(\d+)" r="(\d+)"/).slice(1).map(Number), out = Array.from(fire.matchAll(/class="hist" cx="(\d+)" cy="(\d+)"/g), (m) => Math.hypot(m[1] - c[0], m[2] - c[1]));
  assert.equal(out.length, 8); out.forEach((d) => assert.ok(d > c[2] + 6, 'histamine outside the cell'));
  const r = Array.from(effect.matchAll(/class="air"[^>]* r="(\d+)"/g), (m) => +m[1]); assert.ok(r[0] > r[1]);
});

test(ID + ': wrong-option feedback does not print the right option', () => {
  Object.values(Q).filter((q) => q.options).forEach((q) => ['vi', 'en'].forEach((l) => q.options.forEach((o) => {
    if (!o.correct) assert.ok(!H.plain(o.feedback[l]).includes(H.plain(H.right(q, l))), q.id + ' ' + o.feedback[l]);
    else assert.doesNotMatch(o.feedback[l], /^(Đúng|Right)[.!,]/);
  })));
});

/* ===== Pictures ===== */
test(ID + ': rule 91 on every figure', () => {
  H.rule91Negatives();
  const figs = H.allSvgs(lesson); assert.ok(figs.length >= 18);
  figs.forEach(([where, svg]) => H.checkRule91Svg(svg, where));
});
test(ID + ': question pictures give data, not answers', () => {
  assert.ok(Object.values(Q).some((q) => q.kind === 'connect' && q.figure && q.figure.svg.includes('<svg')), 'a connect question with a figure');
  assert.doesNotMatch(Q['b8al-p2'].figure.alt.vi + H.svgWords(Q['b8al-p2'].figure.svg, 'vi'), /rò|chảy ra|lọt/); assert.doesNotMatch(Q['b8al-p4'].figure.alt.vi, /nghi|dị ứng/);
  assert.doesNotMatch(S.hook.figure.alt.vi, /dị ứng|kẻ địch/);
});

/* ===== Widget ===== */
const TASKS = ['b8al-t1', 'b8al-t2'];
const find = (w, role, v) => w.role(role).all((x) => x.tag === 'button' && x.getAttribute('data-value') === String(v))[0];
const press = (w, role, v) => { const b = find(w, role, v); assert.ok(b && w.shown(b), role + ' ' + v); b.dispatch('click'); };
const guess = (w, c, p) => { press(w, 'case', c); press(w, 'pick', p); };
const answers = (g) => plainCopy(model().GAMES[g].cases.map((c) => c.answer));
function states() {
  const w = H.mount(), out = [], snap = () => { H.checkRule91Svg(w.svg(), 'widget'); out.push({ vi: w.says('vi') + ' · ' + H.svgWords(w.svg(), 'vi'), en: w.says('en') + ' · ' + H.svgWords(w.svg(), 'en') }); };
  [0, 1].forEach((g) => { press(w, 'mode', g); answers(g).forEach((a, c) => { press(w, 'case', c); snap(); press(w, 'pick', a); snap(); }); });
  return out;
}

test(ID + ': widget answers follow from the case data', () => {
  const M = plainCopy(model());
  M.GAMES.forEach((g) => { assert.equal(g.cases.length, 6); [0, 1, 2].forEach((k) => assert.equal(g.cases.filter((c) => c.answer === k).length, 2)); });
  assert.notDeepEqual(answers(0), answers(1));
  M.STORIES.forEach((c) => { assert.deepEqual(c.opts.slice().sort(), ['allergy', 'germ', 'gut']); assert.equal(c.opts[c.answer], c.cause); });
  // One rule: fever and someone who had it first -> infection; milk and the belly only -> intolerance; otherwise allergy.
  M.STORIES.forEach((c) => { const t = c.ask.vi; assert.equal(c.cause, /(?<!Không )sốt/.test(t) ? 'germ' : /bụng/.test(t) ? 'gut' : 'allergy', c.id); });
  // Labels: hidden names (butter = milk, mayonnaise = egg), a warning line, or nothing on either line.
  const HIDE = { 'sữa': /(?<!cao[^,]*), bơ(?! ca cao)/, 'trứng': /mayonnaise/, 'lạc': /^$/, 'tôm': /tôm/, 'cá': /(^|[ ,])cá(,|$)|nước mắm/ };
  M.LABELS.forEach((c) => {
    assert.deepEqual(c.opts.slice().sort(), ['has', 'maybe', 'none']); assert.equal(c.opts[c.answer], c.cause);
    const who = c.ask.vi.match(/dị ứng ([^.]+)\./)[1], text = c.lines.map((l) => l.vi), warn = text.some((l) => /chung máy|có thể chứa/.test(l) && l.includes(who));
    assert.ok(HIDE[who], who); assert.equal(c.cause, warn ? 'maybe' : text.some((l) => HIDE[who].test(l)) ? 'has' : 'none', c.id);
    if (c.cause === 'none') assert.match(c.why.vi, /nhờ người lớn đọc lại|vẫn đọc lại/);
  });
  assert.doesNotMatch(words(M), /an toàn cho|chắc chắn ăn được/);
});

test(ID + ': the result is drawn and said only after the guess', () => {
  const w = H.mount(), M = plainCopy(w.model), RESULT = /class="found"/; assert.deepEqual(w.calls, []);
  M.GAMES.forEach((g, gi) => { press(w, 'mode', gi); g.cases.forEach((c, i) => {
    press(w, 'case', i); assert.ok(!w.says('vi').includes(c.why.vi) && !w.says('en').includes(c.why.en)); assert.doesNotMatch(w.svg(), RESULT);
  }); });
  assert.deepEqual(w.calls, [], 'opening cases does nothing');
  M.GAMES.forEach((g, gi) => { press(w, 'mode', gi); g.cases.forEach((c, i) => {
    guess(w, i, c.answer); assert.ok(w.says('vi').includes(c.why.vi)); const svg = w.svg();
    assert.equal(svg.match(/class="found" data-cause="(\w+)"/)[1], c.cause);
  }); });
});

test(ID + ': the tasks are done exactly as their texts say; a second guess does not count', () => {
  const w = H.mount();
  S.explore.tasks.slice(0, 2).forEach((t, i) => { assert.match(t.text.vi, /ngay lần đầu ở 4 câu/); assert.ok(t.text.vi.includes(w.model.GAMES[i].name.vi) && t.text.en.includes(w.model.GAMES[i].name.en)); });
  [0, 1].forEach((g) => {
    press(w, 'mode', g); const a = answers(g);
    guess(w, 0, a[0]); press(w, 'pick', a[0]); guess(w, 0, a[0]); guess(w, 1, a[1]); guess(w, 2, a[2]);
    assert.ok(!w.calls.includes(TASKS[g])); guess(w, 3, a[3]); assert.ok(w.calls.includes(TASKS[g]));
  });
  assert.deepEqual(Array.from(new Set(w.calls)), TASKS);
});

test(ID + ': a wrong first guess locks the case; all wrong finishes nothing and is never stuck', () => {
  [0, 1].forEach((g) => {
    let w = H.mount(); const a = answers(g); press(w, 'mode', g);
    guess(w, 0, (a[0] + 1) % 3); press(w, 'pick', a[0]); assert.match(w.says('vi'), /đã hiện kết quả/);
    guess(w, 0, a[0]); assert.equal(find(w, 'case', 0).getAttribute('data-mark'), 'lock');
    guess(w, 1, a[1]); assert.match(w.says('vi'), /đã mở lại/); guess(w, 2, a[2]); guess(w, 3, a[3]); assert.deepEqual(w.calls, []); guess(w, 0, a[0]); assert.deepEqual(w.calls, [TASKS[g]]);
    w = H.mount(); press(w, 'mode', g); a.forEach((x, c) => guess(w, c, (x + 1) % 3));
    assert.match(w.says('vi'), /đã mở lại, con bấm/); assert.deepEqual(w.calls, []);
    [5, 0, 1, 2].forEach((c) => guess(w, c, a[c])); assert.deepEqual(w.calls, [TASKS[g]]);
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
    const w = H.mount(); [0, 1].forEach((g) => { press(w, 'mode', g); cases.forEach((c) => { press(w, 'case', c); picks.forEach((p) => press(w, 'pick', p)); }); });
    assert.deepEqual(w.calls, [], 'every button once');
  }));
});

test(ID + ': buttons are made once; negative: a widget that never locks is caught', () => {
  const w = H.mount(), before = w.buttons(); guess(w, 0, 0); press(w, 'mode', 1); guess(w, 1, 1);
  const now = w.buttons(); assert.equal(now.length, before.length); now.forEach((b, i) => assert.equal(b, before[i]));
  const x = H.mount((s) => s.replace('lock[id] = true;', '')); guess(x, 0, (answers(0)[0] + 1) % 3); press(x, 'case', 0); assert.notEqual(find(x, 'case', 0).getAttribute('data-mark'), 'lock');
});

test(ID + ': no answer is shown before its question', () => {
  H.checkSeenBefore(lesson, states(), 'b8al-c1');
  const learn = (words([S.hook, S.explore, S.why.blocks.filter((b) => !b.question), S.summary]) + words(states())).toLowerCase();
  ['huyết tương', 'dao', 'đề kháng', 'hạt điều', 'kẹo lạc', 'thịt bò', 'thở rít', 'nọc', 'dìu', 'bầm'].forEach((x) => assert.ok(!new RegExp('(^|[^\\p{L}])' + x + '([^\\p{L}]|$)', 'u').test(learn.replace(/"alt":\{[^}]*\}/g, '')), x));
});
test('widget: no simple rhythm of places (fixed step, alternating, to and fro) reaches the target', () => {
  const most = (a, n) => { const L = a.length, P = [], fro = [...Array(n).keys(), ...Array.from({ length: n - 2 }, (_, i) => n - 2 - i)];
    for (let s = 0; s < n; s++) for (let d = 0; d < n; d++) { P.push(a.map((_, i) => (s + d * i) % n)); P.push(a.map((_, i) => (i % 2 ? d : s))); }
    fro.forEach((_, s) => P.push(a.map((_, i) => fro[(s + i) % fro.length])));
    return Math.max(...P.map((p) => p.filter((v, i) => v === a[i]).length), L ? 0 : NaN); };
  [0, 1].forEach((g) => assert.ok(most(answers(g), 3) < model().NEED)); assert.ok(most([1, 0, 2, 1, 0, 2], 3) >= 4, 'negative');
});
