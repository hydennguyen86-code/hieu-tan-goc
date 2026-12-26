'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load } = require('./helpers');
const ID = 'c8-rust';
const H = require('./lesson-rules')(ID);

const lesson = JSON.parse(JSON.stringify(H.readLesson()).replace(/\u00a0/g, ' ')), Q = H.questions(lesson), S = lesson.steps;
const PLACES = { 'c8ru-c1': 2, 'c8ru-c2': 1, 'c8ru-p1': 1, 'c8ru-p3': 0, 'c8ru-p4': 2, 'c8ru-p5': 3, 'c8ru-a1': 0, 'c8ru-a2': 1 };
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
  assert.deepEqual(Object.keys(Q), ['c1', 'c2', 'p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'a1', 'a2', 'a3'].map((k) => 'c8ru-' + k));
  assert.deepEqual(['p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'a3'].map((k) => Q['c8ru-' + k].type + '/' + Q['c8ru-' + k].kind), ['mcq/connect', 'order/explain', 'mcq/what-if', 'mcq/find-error', 'mcq/explain', 'numeric/compute', 'open/real-world']);
  H.checkQuestions(lesson, PLACES);
  H.checkBalance(lesson);
  assert.deepEqual([0, 1, 2, 3].map((p) => Object.values(PLACES).filter((x) => x === p).length), [2, 3, 2, 1]);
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
  const ids = Array.from(src.matchAll(/'c8-rust'[^\n]*'(c8ru-[^']*)'/g), (m) => m[1].split(' ')).flat().sort();
  assert.deepEqual(ids, Object.keys(Q).sort());
});

/* ===== Facts and safety ===== */
test(ID + ': the core facts and the safety lines are there, with sources', () => {
  const by = (k) => S.why.blocks.filter((b) => b.kind === k).map((b) => b.text);
  assert.match(chain[0].text.vi, /oxygen và nước.*chất mới/); assert.match(chain[1].text.vi, /cả hai/); assert.match(chain[3].text.vi, /nặng hơn.*thêm oxygen và nước/);
  assert.match(chain[4].text.vi, /xốp/); assert.match(chain[5].text.vi, /bám chặt/); assert.match(chain[8].text.vi, /kẽm ở quanh đó mòn trước/); assert.match(chain[9].text.vi, /pha chromium/);
  assert.match(by('myth')[0].vi, /Không, bệnh do vi khuẩn.*rửa sạch, báo người lớn, hỏi nhân viên y tế về tiêm phòng/); assert.match(by('myth')[0].en, /bacteria in dirt.*health worker/);
  assert.match(by('warning')[0].vi, /người lớn.*Không bao giờ trộn/); assert.match(by('warning')[0].en, /adults.*Never mix/);
  assert.match(S.apply.mission.vi, /đừng sờ vào cạnh sắc hay đinh/);
  // No equation with symbols here, no textbook name, no promise.
  assert.doesNotMatch(words(lesson), /SGK|Fe₂O₃|FeO|không bao giờ gỉ/);
  const raw = fs.readFileSync(path.join(__dirname, '..', 'lessons', ID, 'lesson.js'), 'utf8'), src = raw.slice(0, raw.indexOf('(function (root)'));
  ['edu.rsc.org', 'chem.libretexts.org', 'canada.ca', 'galvanizeit.org', 'assda.asn.au', 'uh.edu', 'cyclingweekly.com', 'ces.ncsu.edu', 'cdc.gov', 'daibieunhandan.vn', '2026-12-26', 'giả sử'].forEach((x) => assert.ok(src.includes(x), x));
});

/* ===== Answers and pictures ===== */
test(ID + ': p6 recomputed from the prompt; the named slips are the real slips', () => {
  const n = Q['c8ru-p6'], v = n.prompt.vi.replace(/(\d) (?=\d{3})/g, '$1'), years = +v.match(/(\d+) năm/)[1], paint = +v.match(/(\d+) nghìn đồng mỗi lần/)[1], zinc = +v.match(/Mạ kẽm[^\d]*(\d+) nghìn/)[1];
  assert.match(v, /ba năm một lần/); assert.deepEqual([years, paint, zinc], [12, 400, 1100]);
  let coats = 0; for (let y = 0; y < years; y += 3) coats++;
  assert.equal(coats, 4); assert.equal(n.answer, coats * paint - zinc);
  assert.deepEqual(n.commonErrors.map((e) => e.value), [(coats + 1) * paint - zinc, (coats - 1) * paint - zinc, zinc - paint]);
  assert.ok(n.explain.vi.includes('4 · 400 = 1 600') && n.explain.en.includes('1,600 − 1,100 = 500'));
});
test(ID + ': p5, exactly one pair of cups differs in the oil and in nothing else', () => {
  const alt = Q['c8ru-p5'].figure.alt.vi, cups = Array.from(alt.matchAll(/Cốc ([A-D]): đinh (để trần|có dầu|có sơn), nước (nhạt|mặn)/gi), (m) => ({ n: m[1], nail: m[2], water: m[3] }));
  assert.equal(cups.length, 4);
  const fair = []; cups.forEach((a, i) => cups.slice(i + 1).forEach((b) => { if (a.water === b.water && [a.nail, b.nail].includes('có dầu') && [a.nail, b.nail].includes('để trần')) fair.push('Cốc ' + a.n + ' và cốc ' + b.n); }));
  assert.deepEqual(fair, [H.right(Q['c8ru-p5'], 'vi')]);
  const svg = Q['c8ru-p5'].figure.svg; assert.deepEqual([count(svg, 'class="nail clean"'), count(svg, 'class="nail oil"'), count(svg, 'class="nail paint"'), count(svg, 'fill="#99f6e4"')], [2, 1, 1, 2]);
  assert.equal(count(svg, 'class="rust"'), 0, 'no result in the picture');
});
test(ID + ': p2, the order goes from bare steel to more bare steel', () => {
  const o = Q['c8ru-p2'].items.map((i) => i.text.vi); assert.equal(o.length, 5);
  [/thép lộ ra/, /Nước mưa đọng/, /Đốm gỉ đầu tiên/, /chui xuống dưới/, /phồng lên/].forEach((re, i) => assert.match(o[i], re));
});
test(ID + ': pictures say what the text says', () => {
  const rust = (s) => count(s, 'class="rust"');
  assert.equal(rust(chain[1].svg), 0); assert.equal(rust(chain[2].svg), 5 + 8);
  const pans = Array.from(chain[3].svg.matchAll(/d="M\d+,(\d+) h108/g), (m) => +m[1]); assert.equal(pans.length, 2); assert.ok(pans[1] > pans[0], 'the rusted nail is heavier');
  assert.ok(chain[3].svg.indexOf('nail clean') < chain[3].svg.indexOf('nail much'));
  assert.ok(count(chain[4].svg, 'class="hole"') >= 6); assert.equal(count(chain[5].svg, 'class="hole"'), 0); assert.equal(count(chain[5].svg, 'class="film"'), 1);
  assert.equal(count(chain[8].svg, 'class="zinc"'), 2);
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
  assert.equal(count(Q['c8ru-p1'].figure.svg, 'class="rust"'), 0);
  assert.doesNotMatch(S.hook.figure.alt.vi + S.hook.scenario.vi, /gỉ|xốp/);
  assert.doesNotMatch(lesson.summary.vi, /oxygen|nước|muối|kẽm|dầu/);
});

/* ===== Widget ===== */
const TASKS = ['c8ru-t1', 'c8ru-t2'];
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
  [[M.JARS, M.MISS, ['both', 'h2o', 'o2']], [M.THINGS, M.WAY, ['inox', 'oil', 'paint']]].forEach(([cases, set, keys]) => {
    cases.forEach((c) => { assert.deepEqual(c.keys.slice().sort(), keys); assert.equal(c.keys[c.answer], c.cause); assert.deepEqual(c.opts[c.answer], set[c.cause]); });
    keys.forEach((k) => assert.equal(cases.filter((c) => c.cause === k).length, 2));
  });
  // Rust only where both are there; where one is missing the nail is clean, or stopped after a little rust.
  M.JARS.forEach((c) => { assert.equal(M.LOOK[c.id] === 'some', c.cause === 'both', c.id); const t = c.ask.vi; assert.equal(c.cause, /đuổi hết khí|đã ngừng/.test(t) ? 'o2' : /hút ẩm|sa mạc/.test(t) ? 'h2o' : 'both', c.id); });
  M.THINGS.forEach((c) => { const t = c.ask.vi; assert.equal(c.cause, /xoay|mài/.test(t) ? 'oil' : /cho vào miệng|hơi nước rất nóng/.test(t) ? 'inox' : 'paint', c.id); });
});

test(ID + ': the result is drawn and said only after the guess', () => {
  const w = H.mount(), M = plainCopy(w.model); assert.deepEqual(w.calls, []);
  M.GAMES.forEach((g, gi) => { press(w, 'mode', gi); g.cases.forEach((c, i) => {
    press(w, 'case', i); assert.ok(!w.says('vi').includes(c.why.vi) && !w.says('en').includes(c.why.en)); assert.doesNotMatch(w.svg(), /class="found"/);
  }); });
  assert.deepEqual(w.calls, [], 'opening cases does nothing');
  M.GAMES.forEach((g, gi) => { press(w, 'mode', gi); g.cases.forEach((c, i) => {
    guess(w, i, c.answer); assert.ok(w.says('vi').includes(c.why.vi)); const found = w.svg().split('class="found"')[1];
    assert.ok(found.startsWith(' data-cause="' + c.cause + '"'));
    assert.ok(found.includes(gi ? { paint: 'class="paint"', oil: 'class="drop"', inox: 'class="shine"' }[c.cause] : 'class="nail ' + M.LOOK[c.id] + '"'), c.id);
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
  H.checkSeenBefore(lesson, states(), 'c8ru-c1');
  const learn = (words([S.hook, S.explore, S.why.blocks.filter((b) => !b.question), S.summary]) + words(states())).toLowerCase();
  ['hơi nước trong', 'nồm', 'chảo', 'gang', 'bu lông', 'cọc thép', 'sóng', 'phồng', 'rang', 'còn ướt', 'giàn'].forEach((x) => assert.ok(!new RegExp('(^|[^\\p{L}])' + x + '([^\\p{L}]|$)', 'u').test(learn), x));
});
test('widget: no simple rhythm of places (fixed step, alternating, to and fro) reaches the target', () => {
  const most = (a, n) => { const L = a.length, P = [], fro = [...Array(n).keys(), ...Array.from({ length: n - 2 }, (_, i) => n - 2 - i)];
    for (let s = 0; s < n; s++) for (let d = 0; d < n; d++) { P.push(a.map((_, i) => (s + d * i) % n)); P.push(a.map((_, i) => (i % 2 ? d : s))); }
    fro.forEach((_, s) => P.push(a.map((_, i) => fro[(s + i) % fro.length])));
    return Math.max(...P.map((p) => p.filter((v, i) => v === a[i]).length), L ? 0 : NaN); };
  [0, 1].forEach((g) => assert.ok(most(answers(g), 3) < model().NEED)); assert.ok(most([1, 0, 2, 1, 0, 2], 3) >= 4, 'negative');
});
