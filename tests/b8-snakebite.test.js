'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load } = require('./helpers');
const ID = 'b8-snakebite';
const H = require('./lesson-rules')(ID);

const lesson = JSON.parse(JSON.stringify(H.readLesson()).replace(/\u00a0/g, ' ')), Q = H.questions(lesson), S = lesson.steps;
const PLACES = { 'b8sb-c1': 2, 'b8sb-c2': 0, 'b8sb-p3': 3, 'b8sb-p4': 1, 'b8sb-p5': 2, 'b8sb-p6': 1, 'b8sb-a1': 3, 'b8sb-a2': 0 };
const chain = S.why.blocks.filter((b) => b.type === 'chain').flatMap((b) => b.items);
const callouts = S.why.blocks.filter((b) => b.type === 'callout');
const plainCopy = (x) => JSON.parse(JSON.stringify(x));
const model = () => H.mount().model;
const words = (o) => JSON.stringify(o, (k, v) => (k === 'svg' ? undefined : v));
const count = (svg, s) => svg.split(s).length - 1;

/* ===== Lesson data ===== */
test(ID + ': version 1, valid, question ids and kinds, right options spread, short lines', () => {
  assert.equal(lesson.version, 1);
  const KL = load({ lessons: [ID] }).KL;
  assert.deepEqual(plainCopy(KL.validate.lesson(KL.lessons[ID])), []);
  assert.deepEqual(Object.keys(Q), ['c1', 'c2', 'p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'a1', 'a2', 'a3'].map((k) => 'b8sb-' + k));
  assert.deepEqual(['p1', 'p2', 'p3', 'p4', 'a3'].map((k) => Q['b8sb-' + k].type + '/' + Q['b8sb-' + k].kind), ['order/explain', 'numeric/connect', 'mcq/what-if', 'mcq/find-error', 'open/explain']);
  H.checkQuestions(lesson, PLACES);
  H.checkBalance(lesson);
  assert.deepEqual([0, 1, 2, 3].map((p) => Object.values(PLACES).filter((x) => x === p).length), [2, 2, 2, 2]);
  callouts.forEach((b) => assert.ok(b.text.vi.length <= 140 && H.wordCount(b.text.en) <= 45, b.text.vi.length + ' ' + b.text.vi));
  ['vi', 'en'].forEach((l) => { assert.ok(H.wordCount(S.hook.reveal[l]) <= 60, l + H.wordCount(S.hook.reveal[l])); S.summary.keyPoints.forEach((k) => assert.ok(H.wordCount(k.text[l]) <= 14, k.text[l])); });
  assert.equal(callouts.filter((b) => b.kind === 'myth').length, 2);
  assert.equal(callouts.filter((b) => b.kind === 'warning').length, 1);
  assert.ok(S.why.blocks.length <= 14);
  chain.forEach((i) => assert.ok(H.wordCount(i.text.vi) <= 24, H.wordCount(i.text.vi) + ' ' + i.text.vi));
  assert.equal(S.review.cards.length, 5);
  assert.equal(lesson.videos.length, 3);
  lesson.videos.forEach((v) => { assert.equal(v.kind, 'video'); assert.equal(v.verified, '2026-12-26'); assert.match(v.url, /^https:\/\/www\.youtube\.com\/watch\?v=[\w-]{11}$/); });
});

test(ID + ': skills in the map name exactly these questions', () => {
  const src = fs.readFileSync(path.join(__dirname, '..', 'js', 'skill-map.js'), 'utf8');
  const ids = Array.from(src.matchAll(/'b8-snakebite'[^\n]*'(b8sb-[^']*)'/g), (m) => m[1].split(' ')).flat().sort();
  assert.deepEqual(ids, Object.keys(Q).sort());
});

/* ===== Safety: first aid ===== */
test(ID + ': first-aid lines are safe and carry their sources', () => {
  const by = (k) => callouts.filter((b) => b.kind === k).map((b) => b.text), card = (n) => S.review.cards.find((c) => c.id === 'b8sb-r' + n).back;
  assert.match(by('warning')[0].vi, /Khó thở, sụp mí.*báo 115 ngay.*Đừng ở nhà chờ/); assert.match(by('warning')[0].en, /115 at once.*Do not stay home/);
  assert.match(by('myth')[0].vi, /Rạch, hút nọc, đắp lá.*Đừng/); assert.match(by('myth')[1].vi, /Buộc thật chặt, chườm đá, uống rượu\? Đều đừng/);
  assert.match(by('tip')[0].vi, /vết nào cũng cần tới bệnh viện/); assert.match(by('tip')[1].vi, /băng ép.*con đừng tự làm/);
  assert.match(chain[6].text.vi, /Rời xa con rắn.*115/); assert.match(chain[7].text.vi, /yên.*Người lớn nẹp/); assert.match(chain[8].text.vi, /Tháo nhẫn/); assert.match(chain[9].text.vi, /Chỉ chụp ảnh khi đang đứng xa/);
  assert.match(chain[10].text.vi, /không tự đi, không tự lái/); assert.match(chain[11].text.vi, /Bác sĩ theo dõi, khi cần thì truyền/);
  assert.match(H.right(Q['b8sb-c2'], 'vi'), /Đi viện luôn/); assert.match(H.right(Q['b8sb-p5'], 'vi'), /Báo 115.*làm theo lời/); assert.match(Q['b8sb-p5'].explain.vi, /chỉ tháo khi có bác sĩ/); assert.match(H.right(Q['b8sb-a2'], 'vi'), /lùi vào nhà, gọi người lớn/);
  assert.match(card(3).vi, /người lớn nẹp/); assert.match(card(4).vi, /Không rạch, hút, buộc thật chặt, chườm đá, đắp lá, áp đá, uống rượu/);
  // No dose, no drug to take, no promise of a cure, no limb height, no bandage technique, no textbook name.
  assert.doesNotMatch(words(lesson), /SGK|\bmg\b|liều|chữa khỏi|paracetamol|aspirin|thấp hơn tim|cao hơn tim|quấn băng|below the heart|above the heart/i);
  const raw = fs.readFileSync(path.join(__dirname, '..', 'lessons', ID, 'lesson.js'), 'utf8'), src = raw.slice(0, raw.indexOf('(function (root)'));
  ['MỞ RỘNG', 'medbox.org', 'who.int', '5152/QĐ-BYT', 'bachmai.gov.vn', 'nhandan.vn', 'cdc.gov', 'nhs.uk', 'travelhealthpro.org.uk', 'libretexts.org', 'vinmec.com', 'băng ép', '2026-12-26', 'giả sử'].forEach((x) => assert.ok(src.includes(x), x));
});
test(ID + ': made-up numbers say so on screen; title data do not give the hook away', () => {
  [S.hook.scenario.vi, S.explore.intro.vi, Q['b8sb-p2'].prompt.vi, Q['b8sb-a1'].prompt.vi].forEach((x) => assert.match(x, /giả sử/i));
  assert.doesNotMatch(lesson.summary.vi + S.hook.figure.alt.vi, /nằm yên|ngồi yên|bạch huyết|đừng chạy/);
});

/* ===== Answers and pictures ===== */
test(ID + ': p2 recomputed from the bars and the ruler; the named slips are the real slips', () => {
  const n = Q['b8sb-p2'], svg = n.figure.svg, tick = Array.from(svg.matchAll(/d="M([\d.]+),192 V208"[^>]*class="tick"/g), (m) => +m[1]);
  assert.equal(tick.length, 10);
  const at = (x) => Math.round((x - tick[0]) / (tick[1] - tick[0]) * 100) / 10;
  const run = Array.from(svg.matchAll(/class="run" x="([\d.]+)" y="[\d.]+" width="([\d.]+)"/g), (m) => [at(+m[1]), at(+m[1] + +m[2])]);
  assert.deepEqual(run, [[10, 30], [10, 90]]);
  const [a, b] = run, len = (r) => r[1] - r[0];
  assert.equal(n.answer, len(b) / len(a)); assert.deepEqual(n.commonErrors.map((e) => e.value), [b[1] / a[1], len(b) - len(a), b[1] / len(a)]);
  assert.match(n.prompt.vi, /cùng 30 phút/); assert.ok(n.explain.vi.includes('80 : 20 = 4') && n.explain.en.includes('80 ÷ 20 = 4'));
  assert.ok(n.figure.alt.vi.includes('từ vạch 10 tới vạch 30') && n.figure.alt.vi.includes('từ vạch 10 tới vạch 90'));
});
test(ID + ': p1, the way from hand to gums in the order the lesson teaches', () => {
  const o = Q['b8sb-p1'].items.map((i) => i.text.vi); assert.equal(o.length, 5);
  [/Khe giữa/, /Mạch bạch huyết/, /Hạch.*nách/, /Tĩnh mạch.*tim/, /Động mạch/].forEach((re, i) => assert.match(o[i], re));
});
test(ID + ': pictures of the lymph vessel say what the text says', () => {
  const lymph = Array.from(chain[2].svg.matchAll(/class="lymph"[^>]* height="(\d+)"/g), (m) => +m[1]);
  assert.equal(lymph.length, 2); assert.ok(lymph[0] >= 2 * lymph[1], 'the squeezed vessel is narrower');
  assert.equal(count(chain[3].svg, 'class="valve"'), 3); assert.equal(count(chain[4].svg, 'class="node"'), 2); assert.equal(count(chain[5].svg, 'class="lid"'), 2);
  assert.ok(count(chain[0].svg, 'class="venom"') >= 6); [7, 10].forEach((i) => assert.equal(count(chain[i].svg, 'class="splint"'), 1));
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
  const figs = H.allSvgs(lesson); assert.ok(figs.length >= 20);
  figs.forEach(([where, svg]) => H.checkRule91Svg(svg, where));
});
test(ID + ': a connect question has a figure', () => {
  assert.ok(Object.values(Q).some((q) => q.kind === 'connect' && q.figure && q.figure.svg.includes('<svg')));
});

/* ===== Widget ===== */
const TASKS = ['b8sb-t1', 'b8sb-t2'];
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
  [[M.MOVES, M.FAR, ['far', 'mid', 'near']], [M.TASKS, M.WHO, ['adult', 'me', 'no']]].forEach(([cases, set, keys]) => {
    cases.forEach((c) => { assert.deepEqual(c.keys.slice().sort(), keys); assert.equal(c.keys[c.answer], c.cause); assert.deepEqual(c.opts[c.answer], set[c.cause]); });
    keys.forEach((k) => assert.equal(cases.filter((c) => c.cause === k).length, 2));
  });
  // Splinted and still: near. Running or cycling: far. Anything between: halfway.
  M.MOVES.forEach((c) => assert.equal(c.cause, /đã nẹp/.test(c.ask.vi) ? 'near' : /chạy|đạp xe/.test(c.ask.vi) ? 'far' : 'mid', c.id));
  M.TASKS.forEach((c) => assert.equal(c.cause, /Rạch|Chườm/.test(c.ask.vi) ? 'no' : /thanh gỗ|ra xe/.test(c.ask.vi) ? 'adult' : 'me', c.id));
  assert.ok(M.REACH.near < M.REACH.mid && M.REACH.mid < M.REACH.far);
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
    if (!gi) assert.equal(Math.max(...Array.from(svg.matchAll(/class="venom" cx="([\d.]+)"/g), (m) => +m[1])), M.REACH[c.cause], c.id);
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
  H.checkSeenBefore(lesson, states(), 'b8sb-c1');
  const learn = (words([S.hook, S.explore, S.why.blocks.filter((b) => !b.question), S.summary]) + words(states())).toLowerCase();
  ['tim đập chậm', 'vạch bụi', 'nách', 'chân răng', 'một nửa', 'gấp 4', 'thóc', 'thùng kín', 'tháo dây', 'chổi', 'chậu', 'cả người vận động'].forEach((x) => assert.ok(!learn.includes(x), x));
});
test('widget: no simple rhythm of places (fixed step, alternating, to and fro) reaches the target', () => {
  const most = (a, n) => { const L = a.length, P = [], fro = [...Array(n).keys(), ...Array.from({ length: n - 2 }, (_, i) => n - 2 - i)];
    for (let s = 0; s < n; s++) for (let d = 0; d < n; d++) { P.push(a.map((_, i) => (s + d * i) % n)); P.push(a.map((_, i) => (i % 2 ? d : s))); }
    fro.forEach((_, s) => P.push(a.map((_, i) => fro[(s + i) % fro.length])));
    return Math.max(...P.map((p) => p.filter((v, i) => v === a[i]).length), L ? 0 : NaN); };
  [0, 1].forEach((g) => assert.ok(most(answers(g), 3) < model().NEED)); assert.ok(most([1, 0, 2, 1, 0, 2], 3) >= 4, 'negative');
});
