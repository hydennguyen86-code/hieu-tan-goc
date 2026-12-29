'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load } = require('./helpers');
const ID = 'b8-addiction';
const H = require('./lesson-rules')(ID);

const lesson = H.readLesson(), Q = H.questions(lesson), S = lesson.steps;
const PLACES = { 'b8ad-c1': 1, 'b8ad-c2': 3, 'b8ad-p1': 0, 'b8ad-p3': 2, 'b8ad-p4': 1, 'b8ad-p6': 0, 'b8ad-a1': 3, 'b8ad-a2': 2 };
const chain = S.why.blocks.filter((b) => b.type === 'chain').flatMap((b) => b.items);
const plainCopy = (x) => JSON.parse(JSON.stringify(x));
const model = () => H.mount().model;
const words = (o) => JSON.stringify(o, (k, v) => (k === 'svg' ? undefined : v));

/* ===== Lesson data ===== */
test(ID + ': version 1, valid, question ids and kinds, right options spread, short lines', () => {
  assert.equal(lesson.version, 1);
  const KL = load({ lessons: [ID] }).KL;
  assert.deepEqual(plainCopy(KL.validate.lesson(KL.lessons[ID])), []);
  assert.deepEqual(Object.keys(Q), ['c1', 'c2', 'p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'a1', 'a2', 'a3'].map((x) => 'b8ad-' + x));
  assert.deepEqual([Q['b8ad-p2'].type, Q['b8ad-p5'].type, Q['b8ad-a3'].type, Q['b8ad-p1'].kind, Q['b8ad-p3'].kind, Q['b8ad-p4'].kind], ['order', 'numeric', 'open', 'connect', 'find-error', 'what-if']);
  H.checkQuestions(lesson, PLACES);
  H.checkBalance(lesson);
  [0, 1, 2, 3].forEach((p) => assert.equal(Object.values(PLACES).filter((x) => x === p).length, 2, 'place ' + p));
  S.why.blocks.filter((b) => b.type === 'callout').forEach((b) => assert.ok(b.text.vi.length <= 140 && H.wordCount(b.text.en) <= 45, b.text.vi.length + ' ' + b.text.vi));
  ['vi', 'en'].forEach((l) => { assert.ok(H.wordCount(S.hook.reveal[l]) <= 60); S.summary.keyPoints.forEach((k) => assert.ok(H.wordCount(k.text[l]) <= 14, k.text[l])); });
  assert.equal(S.why.blocks.filter((b) => b.kind === 'myth').length, 2);
  assert.equal(S.why.blocks.filter((b) => b.kind === 'warning').length, 1);
  assert.equal(S.review.cards.length, 5);
  lesson.videos.forEach((v) => { assert.equal(v.kind, 'video'); assert.equal(v.verified, '2026-12-26'); assert.match(v.url, /^https:\/\/www\.youtube\.com\/watch\?v=[\w-]{11}$/); });
});

test(ID + ': skills in the map name exactly these questions', () => {
  const src = fs.readFileSync(path.join(__dirname, '..', 'js', 'skill-map.js'), 'utf8');
  const ids = Array.from(src.matchAll(/'b8-addiction'[^\n]*'(b8ad-[^']*)'/g), (m) => m[1].split(' ')).flat().sort();
  assert.deepEqual(ids, Object.keys(Q).sort());
});

/* ===== Prevention: what the lesson must say and must never say ===== */
test(ID + ': safe for a 13-year-old: no shaming, no how-to, help and emergency lines are right', () => {
  const all = words(lesson) + words(plainCopy(model()));
  assert.doesNotMatch(all, /SGK|heroin|cần sa|cocaine|cannabis|thuốc phiện|sảng khoái|phê thuốc|cách hút|cách dùng ma tuý|con nghiện|junkie|addict\b/i);
  const callouts = S.why.blocks.filter((b) => b.type === 'callout').map((b) => b.text);
  const has = (re, en) => assert.ok(callouts.some((t) => re.test(t.vi) && en.test(t.en)), String(re));
  has(/gọi 115 ngay, đặt nằm nghiêng, ở lại/, /call 115 at once.*on their side.*stay/);
  has(/người lớn con tin.*111.*1800 6606/, /adult you trust.*111.*1800 6606/);
  has(/không phải chỉ là hơi nước.*cấm.*2025/, /not just water vapour.*banned.*2025/);
  has(/chưa đủ 18 tuổi không được uống rượu bia, không được hút thuốc/, /under 18 may not drink alcohol or smoke/);
  has(/não họ đã thay đổi.*thương/, /brains have changed.*love/);
  assert.match(Q['b8ad-a2'].explain.vi, /không phải canh cô/); assert.match(Q['b8ad-a2'].explain.en, /does not have to watch over/);
  assert.match(words(S.review.cards[4]), /115.*nằm nghiêng.*ở lại/); assert.match(Q['b8ad-a3'].model.vi, /không kém.*1800 6606.*báo người lớn/);
  /* every phone number in the text is one of the three that were checked */
  Array.from(all.matchAll(/(?<!\d)(1800 ?\d{4}|11\d)(?!\d)/g), (m) => m[1]).forEach((n) => assert.ok(['115', '111', '1800 6606'].includes(n), n));
  const src = fs.readFileSync(path.join(__dirname, '..', 'lessons', ID, 'lesson.js'), 'utf8').slice(0, 8000);
  ['nida.nih.gov', 'niaaa.nih.gov', 'cdc.gov', 'who.int', 'suckhoedoisong.vn', 'nhs.uk', '44/2019/QH14', '173/2024/QH15', '55/2026/QH16', '2026-12-26', 'giả sử'].forEach((s) => assert.ok(src.includes(s), s));
});

/* ===== Answers worked out again ===== */
test(ID + ': p5 share, a2 dots, p2 order', () => {
  ['vi', 'en'].forEach((l) => {
    const n = H.numbersIn(Q['b8ad-p5'].prompt[l]).filter((x) => [100, 8, 650].includes(x)); assert.deepEqual(n.slice().sort((a, b) => a - b), [8, 100, 650]);
    assert.equal(650 * (100 - 8) / 100, Q['b8ad-p5'].answer);
  });
  assert.match(Q['b8ad-p5'].prompt.vi, /Giả sử/); assert.match(Q['b8ad-p5'].prompt.en, /Suppose/);
  const svg = Q['b8ad-a2'].figure.svg; assert.deepEqual([svg.split('class="free"').length - 1, svg.split('class="other"').length - 1], [Math.round(20.3), 80]);
  const o = Q['b8ad-p2'].items.map((i) => i.text.vi); [/ngừng hút/, /tín hiệu tụt/, /ngày đầu/, /chỉnh lại/, /tuần sau/].forEach((r, i) => assert.match(o[i], r));
});

test(ID + ': wrong-option feedback does not print the right option', () => {
  Object.values(Q).filter((q) => q.options).forEach((q) => ['vi', 'en'].forEach((l) => q.options.forEach((o) => {
    if (!o.correct) assert.ok(!H.plain(o.feedback[l]).includes(H.plain(H.right(q, l))), q.id + ' ' + o.feedback[l]);
    else assert.doesNotMatch(o.feedback[l], /^(Đúng|Right)[.!,]/);
  })));
});

/* ===== Pictures ===== */
/** Every cell-to-cell drawing: dots, open and shut receivers, substance, height of the signal bar in levels, everyday line. */
function synapses(svg) {
  const parts = svg.split('<rect x="18" y="24" width="82" height="152"').slice(1);
  return parts.map((p) => {
    const n = (c) => p.split('class="' + c + '"').length - 1, bar = p.match(/class="signal"[^>]* y="([\d.]+)"[^>]*height="([\d.]+)"/), usual = p.match(/d="M[\d.]+,([\d.]+) H[\d.]+"[^>]*class="usual"/);
    return { dots: n('dot'), gates: n('gate'), shut: n('shut'), sub: n('sub') > 0, level: bar && +bar[2] / 16, top: bar && +bar[1], usual: usual && +usual[1] };
  });
}
function checkSynapse(s, where) {
  assert.equal(s.gates + s.shut, 8, where); assert.equal(s.level, s.dots * s.gates / 8, where + ' bar');
  assert.ok(Math.abs(s.top - (s.usual + 16 * (4 - s.level))) < 0.01, where + ' the dashed line is level 4');
}
test(ID + ': the model is drawn to its own rule', () => {
  let n = 0; H.allSvgs(lesson).forEach(([where, svg]) => synapses(svg).forEach((s) => { n++; checkSynapse(s, where); })); assert.ok(n >= 10);
  const one = (i) => synapses(chain[i].svg)[0], pick = (s) => [s.dots, s.gates, s.sub, s.level];
  assert.deepEqual([one(0), one(1), one(2), one(4)].map(pick), [[4, 8, false, 4], [8, 8, true, 8], [8, 4, true, 4], [4, 4, false, 2]]);
  assert.deepEqual(synapses(S.summary.figure.svg).map(pick), [one(0), one(1), one(2), one(4)].map(pick));
  assert.deepEqual(Array.from(chain[3].svg.matchAll(/class="signal" data-v="(\d+)"/g), (m) => +m[1]), [8, 4], 'tolerance: half the signal');
  assert.equal(chain[3].svg.split('class="sub"').length - 1, 6, 'the same amount both times');
  assert.throws(() => checkSynapse(Object.assign({}, one(0), { level: 5 }), 'negative'));
});
test(ID + ': rule 91 on every figure', () => {
  H.rule91Negatives();
  const figs = H.allSvgs(lesson); assert.ok(figs.length >= 14);
  figs.forEach(([where, svg]) => H.checkRule91Svg(svg, where));
});
test(ID + ': question pictures give data, not answers', () => {
  const f = Q['b8ad-p1'].figure; assert.ok(Q['b8ad-p1'].kind === 'connect' && f.svg.includes('<svg'));
  assert.equal(f.svg.split('class="steam"').length - 1, 6); assert.deepEqual(Array.from(f.svg.matchAll(/class="minute" data-m="(\d+)"/g), (m) => +m[1]), [0, 20]);
  const paths = Array.from(f.svg.matchAll(/d="M(\d+),94[^"]*"/g), (m) => m[0].replace(/(\d+),/g, (_, x) => (+x - (+m[1])) + ',')); assert.deepEqual(paths.slice(0, 3), paths.slice(3), 'the steam is the same');
  assert.doesNotMatch(f.alt.vi + H.svgWords(f.svg, 'vi'), /nhạy|mùi/); assert.doesNotMatch(S.hook.figure.alt.vi, /não|nicotine/);
});

/* ===== Widget ===== */
const TASKS = ['b8ad-t1', 'b8ad-t2'];
const find = (w, role, v) => w.role(role).all((x) => x.tag === 'button' && x.getAttribute('data-value') === String(v))[0];
const press = (w, role, v) => { const b = find(w, role, v); assert.ok(b && w.shown(b), role + ' ' + v); b.dispatch('click'); };
const guess = (w, c, p) => { press(w, 'case', c); press(w, 'pick', p); };
const answers = (g) => plainCopy(model().GAMES[g].cases.map((c) => c.answer));
function states() {
  const w = H.mount(), out = [], snap = () => { H.checkRule91Svg(w.svg(), 'widget'); out.push({ vi: w.says('vi') + ' · ' + H.svgWords(w.svg(), 'vi'), en: w.says('en') + ' · ' + H.svgWords(w.svg(), 'en') }); };
  [0, 1].forEach((g) => { press(w, 'mode', g); answers(g).forEach((a, c) => { press(w, 'case', c); snap(); press(w, 'pick', a); snap(); }); });
  return out;
}

test(ID + ': widget answers follow from the model; each kind of pressure comes twice', () => {
  const M = plainCopy(model()), side = (v) => (v < 4 ? 'low' : v > 4 ? 'high' : 'same');
  M.GAMES.forEach((g) => { assert.equal(g.cases.length, 6); [0, 1, 2].forEach((k) => assert.equal(g.cases.filter((c) => c.answer === k).length, 2)); g.cases.forEach((c) => assert.deepEqual(c.opts.slice().sort(), Object.keys(g.names).sort())); });
  M.SIGNALS.forEach((c) => {
    assert.equal(c.opts[c.answer], side(c.dots * c.gates / 8), c.id); assert.equal(!!c.sub, c.dots === 8, c.id);
    ['vi', 'en'].forEach((l) => { const n = H.numbersIn(c.ask[l]); assert.ok(n.includes(c.dots) && n.includes(c.gates), c.id + l); });
  });
  assert.deepEqual(M.SIGNALS.map((c) => c.opts[c.answer]).sort(), ['high', 'high', 'low', 'low', 'same', 'same']);
  M.TALK.forEach((c) => assert.equal(c.opts[c.answer], c.kind, c.id));
  assert.deepEqual(M.TALK.map((c) => c.kind).sort(), ['crowd', 'crowd', 'dare', 'dare', 'less', 'less']);
});

test(ID + ': the result is drawn and said only after the guess', () => {
  const w = H.mount(), M = plainCopy(w.model); assert.deepEqual(w.calls, []);
  M.GAMES.forEach((g, gi) => { press(w, 'mode', gi); g.cases.forEach((c, i) => {
    press(w, 'case', i); assert.ok(!w.says('vi').includes(c.why.vi) && !w.says('en').includes(c.why.en)); assert.doesNotMatch(w.svg(), /class="signal"|class="sign"|class="usual"/);
  }); });
  assert.deepEqual(w.calls, [], 'opening cases does nothing');
  M.GAMES.forEach((g, gi) => { press(w, 'mode', gi); g.cases.forEach((c, i) => {
    guess(w, i, c.answer); assert.ok(w.says('vi').includes(c.why.vi));
    if (gi) assert.ok(w.svg().includes('class="sign" data-k="' + c.kind + '"')); else { const s = synapses(w.svg())[0]; checkSynapse(s, c.id); assert.deepEqual([s.dots, s.gates], [c.dots, c.gates]); }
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
  H.checkSeenBefore(lesson, states(), 'b8ad-c1');
  const early = words([S.hook, S.explore, S.why, S.summary]) + words(states());
  ['căng thẳng', 'đứng ngồi không yên', 'để hôm khác', 'phở', 'gấp đôi cơ hội', 'nhân viên cấp cứu', 'cuối tuần', '650', '598', 'kể thật'].forEach((x) => assert.ok(!early.toLowerCase().includes(x), x));
});
test('widget: no simple rhythm of places (fixed step, alternating, to and fro) reaches the target', () => {
  const most = (a, n) => { const L = a.length, P = [], fro = [...Array(n).keys(), ...Array.from({ length: n - 2 }, (_, i) => n - 2 - i)];
    for (let s = 0; s < n; s++) for (let d = 0; d < n; d++) { P.push(a.map((_, i) => (s + d * i) % n)); P.push(a.map((_, i) => (i % 2 ? d : s))); }
    fro.forEach((_, s) => P.push(a.map((_, i) => fro[(s + i) % fro.length])));
    return Math.max(...P.map((p) => p.filter((v, i) => v === a[i]).length), L ? 0 : NaN); };
  [0, 1].forEach((g) => assert.ok(most(answers(g), 3) < model().NEED)); assert.ok(most([1, 0, 2, 1, 0, 2], 3) >= 4, 'negative');
});
