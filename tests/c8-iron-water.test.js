'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load } = require('./helpers');
const ID = 'c8-iron-water';
const H = require('./lesson-rules')(ID);

const lesson = JSON.parse(JSON.stringify(H.readLesson()).replace(/\u00a0/g, ' ')), Q = H.questions(lesson), S = lesson.steps;
const PLACES = { 'c8iw-c1': 1, 'c8iw-c2': 2, 'c8iw-p1': 0, 'c8iw-p2': 1, 'c8iw-p3': 0, 'c8iw-p6': 3, 'c8iw-a1': 1, 'c8iw-a2': 2 };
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
  assert.deepEqual(Object.keys(Q), ['c1', 'c2', 'p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'a1', 'a2', 'a3'].map((k) => 'c8iw-' + k));
  assert.deepEqual(['p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'a3'].map((k) => Q['c8iw-' + k].type + '/' + Q['c8iw-' + k].kind), ['mcq/connect', 'mcq/find-error', 'mcq/what-if', 'order/explain', 'numeric/compute', 'mcq/explain', 'open/real-world']);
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
  const ids = Array.from(src.matchAll(/'c8-iron-water'[^\n]*'(c8iw-[^']*)'/g), (m) => m[1].split(' ')).flat().sort();
  assert.deepEqual(ids, Object.keys(Q).sort());
});

/* ===== Facts and safety ===== */
test(ID + ': the core facts and the safety lines are there, with sources', () => {
  const by = (k) => S.why.blocks.filter((b) => b.kind === k).map((b) => b.text);
  assert.match(chain[0].text.vi, /rất ít oxygen.*tan.*muối iron\(II\)/); assert.match(chain[2].text.vi, /gặp oxygen.*iron\(III\) hydroxide.*nâu đỏ.*không tan/);
  assert.match(chain[5].text.vi, /còn đang tan nên lọt qua cát/); assert.match(chain[10].text.vi, /Trà sẫm là một dấu hiệu có sắt/);
  assert.match(chain[11].text.vi, /rất độc, không màu, không mùi, không vị/); assert.match(chain[12].text.vi, /xét nghiệm/); assert.match(chain[13].text.vi, /một phần arsenic.*10 bể.*4 bể đạt/);
  assert.match(by('myth')[0].vi, /Phèn chua là muối của nhôm/); assert.match(by('myth')[1].vi, /Đun sôi.*Không\..*mầm bệnh.*arsenic ở lại/);
  assert.match(by('warning')[0].vi, /chưa xét nghiệm.*uống.*pha sữa.*nắp giếng.*trèo lên bể/); assert.match(by('warning')[0].en, /untested well.*well cover.*climb/);
  assert.match(S.apply.mission.vi, /đừng uống/); assert.match(Q['c8iw-p3'].explain.vi, /người lớn.*không trộn/); assert.match(Q['c8iw-a2'].explain.vi, /đo lại, và đun sôi/);
  assert.doesNotMatch(words(lesson), /SGK|sách giáo khoa/i);
  // Title and summary leave the open questions open.
  assert.doesNotMatch(lesson.summary.vi, /sắt|oxygen|gỉ|arsenic|lọc|xét nghiệm/); assert.doesNotMatch(S.hook.scenario.vi + S.hook.figure.alt.vi + S.hook.prompt.vi, /sắt|oxygen|gỉ/);
  const raw = fs.readFileSync(path.join(__dirname, '..', 'lessons', ID, 'lesson.js'), 'utf8'), src = raw.slice(0, raw.indexOf('(function (root)'));
  ['cdn.who.int', 'uknowledge.uky.edu', 'pubs.usgs.gov', 'js.vnu.edu.vn', 'pubs.ext.vt.edu', '10.1021/es060144z', '10.2166/wh.2016.254', '10.1016/j.scitotenv.2014.09.055', 'eawag.ch', 'who.int/news-room', 'oregonstate.edu', 'QCVN 01-1:2024/BYT', '2026-12-26', 'giả sử'].forEach((x) => assert.ok(src.includes(x), x));
});

/* ===== Answers and pictures ===== */
/** QCVN 01-1:2024/BYT, mg/L. */
const LIMIT = { fe: 0.3, as: 0.01 };
const num = (s) => +s.replace(',', '.');
const SUB = '₀₁₂₃₄₅₆₇₈₉';
/** Atoms on one side of an equation such as 4Fe(HCO₃)₂ + O₂. */
function atoms(side) {
  const all = {};
  side.split('+').map((t) => t.trim().replace(/[₀-₉]/g, (c) => SUB.indexOf(c))).forEach((t) => {
    const [, k, f] = t.match(/^(\d*)(.*)$/), flat = f.replace(/\(([^)]*)\)(\d*)/g, (_, g, n) => g.repeat(+(n || 1)));
    for (const [, e, n] of flat.matchAll(/([A-Z][a-z]?)(\d*)/g)) all[e] = (all[e] || 0) + (+(k || 1)) * (+(n || 1));
  });
  return all;
}
test(ID + ': the equation is balanced, in the picture and in its description', () => {
  const eq = chain[3].alt.vi.match(/: (.*) → (.*?)\. /); assert.deepEqual(atoms(eq[1]), atoms(eq[2])); assert.deepEqual(atoms(eq[1]), { Fe: 4, H: 12, C: 8, O: 28 });
  assert.ok(chain[3].svg.includes(eq[1]) && chain[3].svg.includes(eq[2])); assert.notDeepEqual(atoms('4Fe(HCO₃)₂ + O₂'), atoms('4Fe(OH)₃ + 8CO₂'), 'negative');
});
test(ID + ': p5 recomputed from the prompt; the named slips are the real slips', () => {
  const n = Q['c8iw-p5'], m = n.prompt.vi.match(/có (\d+) lít nước vào.*ít nhất (\d+) phút/), flow = +m[1], min = +m[2];
  assert.equal(n.answer, flow * min); assert.deepEqual(n.commonErrors.map((e) => e.value), [flow + min, 2 * flow * min, flow * 60]); assert.ok(n.explain.vi.includes(min + ' · ' + flow + ' = ' + n.answer));
});
test(ID + ': p6, the leftover iron is dissolved, so the first stage is the weak one; bars to scale', () => {
  const f = Q['c8iw-p6'].figure, alt = f.alt.vi, tan = Array.from(alt.matchAll(/(\d+) đã tan/g), (m) => +m[1]), hat = Array.from(alt.matchAll(/(\d+) ở dạng hạt/g), (m) => +m[1]);
  assert.deepEqual(tan, [10, 7, 6, 6]); assert.deepEqual(hat, [3, 1]); assert.equal(tan[1] + hat[0], tan[0], 'no iron is lost in the rain tray'); assert.ok(tan[3] > LIMIT.fe && tan[2] + hat[1] < tan[1] + hat[0]);
  const bars = (c) => Array.from(f.svg.matchAll(new RegExp('class="' + c + '"[^>]*height="([\\d.]+)"', 'g')), (m) => +m[1] / 10); assert.deepEqual(bars('st-tan'), tan); assert.deepEqual(bars('st-hat'), hat);
  assert.match(H.right(Q['c8iw-p6'], 'vi'), /nước rơi thành nhiều giọt/); assert.match(Q['c8iw-p6'].explain.vi, /3 trong 10/);
});
test(ID + ': a2, only one well has arsenic within the limit; the others are out of reach of sand for sure', () => {
  const alt = Q['c8iw-a2'].figure.alt.vi, v = Array.from(alt.matchAll(/(Giếng [ABC]|Tối đa): sắt ([\d,]+); arsenic ([\d,]+)/g), (m) => ({ n: m[1], fe: num(m[2]), as: num(m[3]) })); assert.equal(v.length, 4);
  assert.deepEqual([v[3].fe, v[3].as], [LIMIT.fe, LIMIT.as]); const ok = v.slice(0, 3).filter((w) => w.as <= LIMIT.as); assert.deepEqual(ok.map((w) => w.n), [H.right(Q['c8iw-a2'], 'vi')]);
  assert.ok(v[0].fe <= LIMIT.fe && v[2].fe > LIMIT.fe, 'the clearest water is not the right one'); v.slice(0, 3).filter((w) => w.as > LIMIT.as).forEach((w) => assert.ok(w.fe / w.as < 250, w.n));   // Berg 2006: 250 needed for 0.01 mg/L
  const shown = H.svgWords(Q['c8iw-a2'].figure.svg, 'vi'); v.forEach((w) => [w.fe, w.as].forEach((x) => assert.ok(shown.includes(String(x).replace('.', ',')), String(x))));
});
test(ID + ': p4, sample, laboratory, limits, treatment, measure again', () => {
  const o = Q['c8iw-p4'].items.map((i) => i.text.vi); assert.equal(o.length, 5); [/lấy mẫu/, /^Gửi mẫu/, /^So từng con số/, /lắp cách xử lý/, /^Đo lại/].forEach((re, i) => assert.match(o[i], re));
});
test(ID + ': pictures keep the eight marks of iron and say what the text says', () => {
  const n = (s, k) => count(s, 'class="iron-' + k + '"');
  assert.deepEqual([n(chain[0].svg, 'tan'), n(chain[1].svg, 'tan'), n(chain[2].svg, 'tan'), n(chain[2].svg, 'hat')], [8, 8, 8, 8]);
  assert.deepEqual([n(chain[4].svg, 'tan'), n(chain[4].svg, 'hat')], [12, 12], '8 dissolved, then 4 + 4, then 8 grains');
  assert.equal(n(chain[5].svg, 'hat') + n(chain[5].svg, 'day'), 0, 'dissolved iron leaves nothing in the sand'); assert.deepEqual([n(chain[7].svg, 'hat'), n(chain[7].svg, 'day'), n(chain[8].svg, 'day')], [8, 8, 8]);
  assert.deepEqual([count(chain[13].svg, 'class="ok"'), count(chain[13].svg, 'class="over"')], [4, 6]);
  const p1 = Q['c8iw-p1'].figure.svg; assert.equal(count(p1, 'class="lid"'), 1); assert.doesNotMatch(p1, /#fde68a/, 'no yellow in the question picture'); assert.doesNotMatch(S.hook.figure.svg, /#fde68a|iron-/);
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
test(ID + ': a connect question has a picture', () => {
  assert.ok(Object.values(Q).some((q) => q.kind === 'connect' && q.figure && q.figure.svg.includes('<svg')));
});

/* ===== Widget ===== */
const TASKS = ['c8iw-t1', 'c8iw-t2'];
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
  [[M.IRON, M.WHERE, ['day', 'hat', 'tan']], [M.STEP, M.NEXT, ['air', 'sift', 'test']]].forEach(([cases, set, keys]) => {
    cases.forEach((c) => { assert.deepEqual(c.keys.slice().sort(), keys); assert.equal(c.keys[c.answer], c.cause); assert.deepEqual(c.opts[c.answer], set[c.cause]); });
    keys.forEach((k) => assert.equal(cases.filter((c) => c.cause === k).length, 2));
  });
  const says = { tan: /hầu như không có oxygen|vừa ra khỏi vòi bơm, trong veo/, hat: /vàng đục, chỗ nào cũng như nhau|khuấy mạnh/, day: /đáy xô có một lớp|Mặt cát dần có màu nâu/, air: /đi thẳng từ giếng|vẫn trong, nằm cả buổi/, sift: /đầy hạt nâu nhỏ|đã vàng đều/, test: /mới khoan|có arsenic/ };
  M.IRON.concat(M.STEP).forEach((c) => assert.match(c.ask.vi, says[c.cause], c.id));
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
    if (gi) assert.ok(found.includes({ air: 'class="tray"', sift: 'class="iron-day"', test: 'class="sample"' }[c.cause]), c.id);
    else assert.deepEqual(['tan', 'hat', 'day'].map((k) => count(found, 'class="iron-' + k + '"')), ['tan', 'hat', 'day'].map((k) => (k === c.cause ? 8 : 0)), c.id);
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
  // p1 and a2: the options are the names of the things in the question's own picture (Khay A, Giếng C); "giếng c" is also the start of "giếng có", "giếng cũng".
  H.checkSeenBefore(lesson, states(), 'c8iw-c1', null, /^(vi|en) c8iw-(p1|a2)( prints its own answer$|: "(giếng|well) c" already in )/);
  const learn = (words([S.hook, S.explore, S.why.blocks.filter((b) => !b.question), S.summary]) + words(states())).toLowerCase();
  ['tốc độ phản ứng', 'nước tẩy', 'chlorine', 'ống thép', 'chân đồi', 'suối', 'hàng xóm', 'giọt hơn', 'gấp 5 lần', 'nắp chai', 'mg/l'].forEach((x) => assert.ok(!new RegExp('(^|[^\\p{L}])' + x + '([^\\p{L}]|$)', 'u').test(learn), x));
});
test('widget: no simple rhythm of places (fixed step, alternating, to and fro) reaches the target', () => {
  const most = (a, n) => { const L = a.length, P = [], fro = [...Array(n).keys(), ...Array.from({ length: n - 2 }, (_, i) => n - 2 - i)];
    for (let s = 0; s < n; s++) for (let d = 0; d < n; d++) { P.push(a.map((_, i) => (s + d * i) % n)); P.push(a.map((_, i) => (i % 2 ? d : s))); }
    fro.forEach((_, s) => P.push(a.map((_, i) => fro[(s + i) % fro.length])));
    return Math.max(...P.map((p) => p.filter((v, i) => v === a[i]).length), L ? 0 : NaN); };
  [0, 1].forEach((g) => assert.ok(most(answers(g), 3) < model().NEED)); assert.ok(most([1, 0, 2, 1, 0, 2], 3) >= 4, 'negative');
});
