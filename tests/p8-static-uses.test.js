'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load } = require('./helpers');
const ID = 'p8-static-uses';
const H = require('./lesson-rules')(ID);

const lesson = JSON.parse(JSON.stringify(H.readLesson()).replace(/\u00a0/g, ' ')), Q = H.questions(lesson), S = lesson.steps;
const PLACES = { 'p8su-c1': 2, 'p8su-c2': 0, 'p8su-p2': 1, 'p8su-p3': 3, 'p8su-p4': 0, 'p8su-p5': 2, 'p8su-p6': 1, 'p8su-a1': 3 };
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
  assert.deepEqual(Object.keys(Q), ['c1', 'c2', 'p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'a1', 'a2', 'a3'].map((k) => 'p8su-' + k));
  assert.deepEqual(['c1', 'p1', 'p2', 'p3', 'p4', 'a2', 'a3'].map((k) => Q['p8su-' + k].type + '/' + Q['p8su-' + k].kind), ['mcq/explain', 'numeric/compute', 'mcq/connect', 'mcq/find-error', 'mcq/what-if', 'numeric/compute', 'open/explain']);
  H.checkQuestions(lesson, PLACES);
  H.checkBalance(lesson);
  assert.deepEqual([0, 1, 2, 3].map((p) => Object.values(PLACES).filter((x) => x === p).length), [2, 2, 2, 2]);
  S.why.blocks.filter((b) => b.type === 'callout').forEach((b) => assert.ok(b.text.vi.length <= 140 && H.wordCount(b.text.en) <= 45, b.text.vi.length + ' ' + b.text.vi));
  ['vi', 'en'].forEach((l) => { assert.ok(H.wordCount(S.hook.reveal[l]) <= 60, l + H.wordCount(S.hook.reveal[l])); S.summary.keyPoints.forEach((k) => assert.ok(H.wordCount(k.text[l]) <= 14, k.text[l])); });
  assert.equal(S.why.blocks.filter((b) => b.kind === 'myth').length, 2);
  assert.equal(S.why.blocks.filter((b) => b.kind === 'warning').length, 1);
  chain.forEach((i) => assert.ok(H.wordCount(i.text.vi) <= 24, H.wordCount(i.text.vi) + ' ' + i.text.vi));
  assert.equal(S.review.cards.length, 5);
  assert.equal(lesson.videos.length, 3);
  lesson.videos.forEach((v) => { assert.equal(v.kind, 'video'); assert.equal(v.verified, '2026-12-26'); assert.match(v.url, /^https:\/\/www\.youtube\.com\/watch\?v=[\w-]{11}$/); });
});

test(ID + ': skills in the map name exactly these questions', () => {
  const src = fs.readFileSync(path.join(__dirname, '..', 'js', 'skill-map.js'), 'utf8');
  const ids = Array.from(src.matchAll(/'p8-static-uses'[^\n]*'(p8su-[^']*)'/g), (m) => m[1].split(' ')).flat().sort();
  assert.deepEqual(ids, Object.keys(Q).sort());
});

/* ===== Facts, safety, sources ===== */
test(ID + ': facts and safety lines stay as the sources say', () => {
  const by = (k) => S.why.blocks.filter((b) => b.kind === k).map((b) => b.text), card = (n) => S.review.cards.find((c) => c.id === 'p8su-r' + n).back;
  assert.match(by('warning')[0].vi, /đừng tự mở.*báo người lớn/); assert.match(by('warning')[0].en, /Do not open.*tell an adult/);
  assert.match(by('myth')[1].vi, /2 500 V.*25 V/); assert.match(by('myth')[1].en, /2,500 V.*25 V/);
  assert.equal(S.hook.answer, 2); assert.match(S.hook.options[2].text.vi, /Hơn 99/);
  assert.match(Q['p8su-p4'].explain.vi, /khoảng 39 trên 100.*chỉ dùng một lần.*Khẩu trang vải là loại khác/); assert.match(card(4).vi, /có thể làm sợi mất điện tích.*một lần/);
  assert.match(Q['p8su-p6'].explain.vi, /hít vào thì hại phổi.*có thể bay lại/); assert.match(Q['p8su-p2'].explain.vi, /để người lớn gỡ/);
  assert.match(S.apply.mission.vi, /Đừng làm gần ổ điện/);
  assert.doesNotMatch(words(lesson), /SGK|điện trường|electric field|Coulomb|culông/i);
  const raw = fs.readFileSync(path.join(__dirname, '..', 'lessons', ID, 'lesson.js'), 'utf8'), src = raw.slice(0, raw.indexOf('(function (root)'));
  ['epa.gov', 'cdc.gov/niosh', 'stacks.cdc.gov/view/cdc/188934', 'who.int', 'nasa.gov', 'osha.gov', 'rit.edu', '2026-12-26', 'giả sử'].forEach((x) => assert.ok(src.includes(x), x));
});

/* ===== Answers and pictures ===== */
test(ID + ': p1 recomputed from the prompt; the named slips are the real slips', () => {
  const n = Q['p8su-p1'], [pull, push] = Array.from(n.prompt.vi.matchAll(/lực (\d+) phần/g), (m) => +m[1]), w = n.prompt.vi.match(/nặng ([\d, và]+) phần/)[1].match(/\d+/g).map(Number);
  assert.deepEqual([pull, push, w], [10, 6, [1, 2, 5, 8]]);
  const lifted = (f) => w.filter((x) => x < f).length;
  assert.equal(n.answer, lifted(pull - push)); assert.deepEqual(n.commonErrors.map((e) => e.value), [lifted(pull), lifted(push)]); assert.ok(!w.includes(pull - push), 'no bit exactly balanced');
  ['vi', 'en'].forEach((l) => assert.ok(n.explain[l].includes('10 − 6 = 4')));
});
test(ID + ': a2 recomputed stage by stage', () => {
  const n = Q['p8su-a2'], keep = +n.prompt.vi.match(/giữ lại (\d+) phần/)[1], start = +n.prompt.vi.match(/([\d ]+) kg bụi/)[1].replace(/ /g, ''), max = +n.prompt.vi.match(/nhiều nhất (\d+) kg/)[1];
  assert.deepEqual([keep, start, max], [90, 2000, 5]);
  const left = [start]; while (left[left.length - 1] > max) left.push(left[left.length - 1] * (100 - keep) / 100);
  assert.deepEqual(left, [2000, 200, 20, 2]); assert.equal(n.answer, left.length - 1); assert.match(n.prompt.en, /2,000 kg/);
});
test(ID + ': question pictures give data, not answers', () => {
  assert.ok(Object.values(Q).some((q) => q.kind === 'connect' && q.figure && q.figure.svg.includes('<svg')), 'a connect question with a figure');
  assert.doesNotMatch(H.svgWords(Q['p8su-p2'].figure.svg, 'vi'), /lem|chảy|dính/); assert.doesNotMatch(Q['p8su-p2'].figure.alt.vi, /lem|chảy|dính/);
  const l = H.svgWords(Q['p8su-p6'].figure.svg, 'vi'); assert.match(l, /A[^]*nạp ion[^]*B[^]*màng lọc sợi[^]*không nạp điện[^]*C[^]*ozone/); assert.doesNotMatch(l, /hại/);
  assert.doesNotMatch(S.hook.figure.alt.vi, /dương|âm|nhiễm điện|99/);
});
test(ID + ': the neutral grain has as many plus as minus signs, plus nearer the negative ruler', () => {
  const svg = chain[0].svg, g = svg.slice(svg.indexOf('<ellipse')), ys = (k) => Array.from(g.matchAll(new RegExp('class="' + k + '" d="M[\\d.]+,([\\d.]+)', 'g')), (m) => +m[1]);
  assert.equal(ys('plus').length, 3); assert.equal(ys('minus').length, 3); assert.ok(Math.max(...ys('plus')) < Math.min(...ys('minus')));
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

/* ===== Widget ===== */
const TASKS = ['p8su-t1', 'p8su-t2'];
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
  M.FLY.forEach((c) => { assert.deepEqual(c.keys.slice().sort(), ['away', 'near', 'on']); assert.equal(c.keys[c.answer], c.cause); assert.deepEqual(c.opts[c.answer], M.WAYS[c.cause]); });
  M.WORK.forEach((c) => { assert.deepEqual(c.keys.slice().sort(), ['avoid', 'need', 'none']); assert.equal(c.keys[c.answer], c.cause); assert.deepEqual(c.opts[c.answer], M.JOBS[c.cause]); });
  ['near', 'away', 'on'].forEach((k) => assert.equal(M.FLY.filter((c) => c.cause === k).length, 2));
  ['need', 'avoid', 'none'].forEach((k) => assert.equal(M.WORK.filter((c) => c.cause === k).length, 2));
  // The sign rule: opposite signs pull, equal signs push, nothing charged or too heavy goes on.
  M.FLY.forEach((c) => { const t = c.ask.vi, minus = /điện âm/.test(t), plus = /điện dương/.test(t); assert.equal(c.cause, minus && plus ? 'near' : minus ? 'away' : 'on', c.id); });
  const kind = { crane: 'none', sieve: 'none', paint: 'need', mask: 'need', chip: 'avoid', silo: 'avoid' };
  M.WORK.forEach((c) => assert.equal(c.cause, kind[c.art])); assert.equal(new Set(M.WORK.map((c) => c.art)).size, 6);
});

test(ID + ': the signs drawn in game 1 are the signs in the text', () => {
  const w = H.mount(), n = (k) => count(w.svg(), 'class="' + k + '"');
  model().FLY.forEach((c, i) => { press(w, 'case', i); const t = c.ask.vi; assert.equal(n('minus') > 0, /điện âm|cọ len/.test(t), c.id); assert.equal(n('plus') > 0, /điện dương/.test(t), c.id); });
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
assert.equal(count(svg, 'class="found"'), 1);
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
  H.checkSeenBefore(lesson, states(), 'p8su-c1');
  const learn = (words([S.hook, S.explore, S.why.blocks.filter((b) => !b.question), S.summary]) + words(states())).toLowerCase().replace(/"alt":\{[^}]*\}/g, '');
  ['xà phòng', 'giặt', 'soap', 'đường kín', 'nghiền', 'sugar', 'cái rây chỉ', 'lem', 'không dây', 'cordless', 'hạt tiêu', 'pepper', 'đá vôi', '39', '2 000', 'ba ngăn'].forEach((x) => assert.ok(!new RegExp('(^|[^\\p{L}\\d])' + x + '([^\\p{L}\\d]|$)', 'u').test(learn), x));
});
test('widget: no simple rhythm of places (fixed step, alternating, to and fro) reaches the target', () => {
  const most = (a, n) => { const L = a.length, P = [], fro = [...Array(n).keys(), ...Array.from({ length: n - 2 }, (_, i) => n - 2 - i)];
    for (let s = 0; s < n; s++) for (let d = 0; d < n; d++) { P.push(a.map((_, i) => (s + d * i) % n)); P.push(a.map((_, i) => (i % 2 ? d : s))); }
    fro.forEach((_, s) => P.push(a.map((_, i) => fro[(s + i) % fro.length])));
    return Math.max(...P.map((p) => p.filter((v, i) => v === a[i]).length), L ? 0 : NaN); };
  [0, 1].forEach((g) => assert.ok(most(answers(g), 3) < model().NEED)); assert.ok(most([1, 0, 2, 1, 0, 2], 3) >= 4, 'negative');
});
