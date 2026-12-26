'use strict';
/* c8-acids-bases v10: answers recomputed from the pH and the formulas, figures counted, widget played with real presses. */
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load, isPhoto } = require('./helpers');
const ID = 'c8-acids-bases';
const H = require('./lesson-rules')(ID);
const { KL, ROOT } = load({ lessons: [ID] });
const raw = H.readLesson(), lesson = JSON.parse(JSON.stringify(raw).replace(/\u00a0/g, ' ')), Q = H.questions(lesson), S = lesson.steps;
const M = KL.widgets[ID + '/ph-lab'].model, chains = S.why.blocks.filter((b) => b.type === 'chain'), items = chains.flatMap((c) => c.items);
const src = fs.readFileSync(path.join(ROOT, 'lessons', ID, 'lesson.js'), 'utf8');
const words = (o, l) => JSON.stringify(o, (k, v) => (k === 'svg' ? H.svgWords(v, l) : k === (l === 'vi' ? 'en' : 'vi') ? undefined : v));
const count = (svg, re) => (svg.match(re) || []).length;

/* ===== Lesson ===== */
test('schema, version, ids, links, hook', () => {
  assert.deepEqual(Array.from(KL.validate.lesson(KL.lessons[ID])), []);
  assert.equal(lesson.version, 10); assert.equal(S.hook.answer, 0); assert.equal(S.hook.options.length, 3);
  assert.deepEqual(Object.keys(Q), ['check-ph', 'p-ph-order', 'p-base', 'p-ions', 'p-neutralise', 'c8-ab-whatif-pure-water', 'a-garden', 'a-paper', 'c8-ab-apply-unlabeled']);
  assert.deepEqual(S.explore.tasks.map((t) => [t.id, t.auto]), [['acid', true], ['neutral', true], ['base', true]]);
  assert.deepEqual(S.review.cards.map((c) => c.id), ['acid', 'base', 'neutral', 'mix', 'tool']); assert.equal(lesson.videos.length, 4);
  assert.deepEqual(S.summary.links.map((x) => x.lesson), ['c8-reactions', 'b8-digestion']);
  ['vi', 'en'].forEach((l) => assert.ok(H.wordCount(S.hook.reveal[l]) <= 60, H.wordCount(S.hook.reveal[l]) + ''));
  assert.doesNotMatch(words([S.hook.scenario, S.hook.prompt, S.hook.figure, S.hook.options], 'vi'), /acid|quỳ|pH|ion/, 'a guess before any rule');
  assert.doesNotMatch(H.svgWords(S.hook.figure.svg, 'vi') + S.hook.figure.alt.vi, /tím/);
  assert.equal(S.hook.options[S.hook.answer].text.vi, 'Đổi sang tím');
});
test('safety', () => {
  const w = S.why.blocks.filter((b) => b.kind === 'warning').map((b) => b.text); assert.equal(w.length, 2);
  [/gây bỏng: con không đụng, không trộn/, /Chỉ thử acid, base cùng thầy cô/, /Không nếm, ngửi hoá chất/].forEach((r) => assert.match(w[0].vi, r));
  [/burn: do not touch or mix/, /only with a teacher/, /Never taste or sniff/].forEach((r) => assert.match(w[0].en, r));
  assert.match(w[1].vi, /Dính da: rửa ngay vòi nước nhiều phút, báo thầy cô\. Vào mắt: mở mi, rửa ít nhất 15 phút, đi khám/);
  assert.match(w[1].en, /under running water for many minutes, tell the teacher\. Eyes: hold lids open, rinse at least 15 minutes, get medical help/);
  assert.doesNotMatch(w[1].vi, /trung hoà|giấm/, 'never neutralise a splash'); assert.match(S.explore.intro.vi, /trên màn hình/);
  assert.match(Q['p-neutralise'].explain.vi, /Không ai được nếm/); assert.match(Q['p-neutralise'].explain.en, /Nobody should ever taste/);
  assert.match(Q['c8-ab-whatif-pure-water'].explain.vi, /chỉ thầy cô rót từ từ acid vào nước, không làm ngược lại/); assert.match(Q['c8-ab-whatif-pure-water'].explain.en, /only a teacher pours the acid slowly into water, never the reverse/);
  assert.match(H.right(Q['a-garden'], 'vi'), /người lớn/); assert.match(Q['a-garden'].explain.vi, /chỉ người lớn bón/); assert.doesNotMatch(H.right(Q['a-garden'], 'en'), /a little lime/);
  assert.match(Q['c8-ab-apply-unlabeled'].explain.vi, /không nếm, không ngửi, để thầy cô xử lí/);
  ['check-ph', 'p-base', 'p-ions', 'p-neutralise', 'c8-ab-whatif-pure-water', 'a-paper', 'c8-ab-apply-unlabeled'].forEach((id) => { assert.match(Q[id].prompt.vi, /thầy cô/i, id); assert.match(Q[id].prompt.en, /teacher/, id); Q[id].options.forEach((o) => assert.doesNotMatch(o.text.vi, /nếm|ngửi/)); });
  M.DIP.forEach((c) => assert.match(c.say.vi, /Thầy cô nhúng/));
});
test('learning part: two chain blocks with the check between, each line its own picture', () => {
  assert.deepEqual(S.why.blocks.map((b) => b.kind || b.type), ['chain', 'myth', 'check', 'chain', 'myth', 'model', 'warning', 'warning']);
  assert.deepEqual(chains.map((c) => c.items.length), [5, 2]); assert.equal(new Set(items.map((i) => i.svg)).size, 7);
  const all = items.map((i) => i.text.vi).join(' ');
  ['H⁺', 'khí hydrogen', 'nguyên tử kim loại', 'OH⁻', 'kiềm', 'không tan', 'Dưới 7', 'trung tính', 'trung hoà', 'gốc acid', 'muối'].forEach((x) => assert.ok(all.includes(x), x));
  /* litmus strips: dry purple above, colourless solution, wet end red then blue */
  [[items[0], '#b91c1c'], [items[2], '#1d4ed8']].forEach(([it, c]) => { assert.match(it.svg, /<rect x="83" y="16" width="14" height="64" rx="5" fill="#6d28d9"\/>/); assert.ok(it.svg.includes('height="24" rx="5" fill="' + c + '"')); assert.doesNotMatch(it.svg, /#fee2e2|#dbeafe/); });
  assert.equal(count(items[1].svg, /class="bubble"/g), 6); assert.equal(count(items[3].svg, /class="solid"/g), 1);
  const cells = [...S.summary.figure.svg.matchAll(/data-ph="(\d+)" x="(\d+)"/g)].map((m) => [+m[1], +m[2]]);
  assert.deepEqual(cells, Array.from({ length: 15 }, (_, i) => [i, 20 + 24 * i])); assert.equal(count(items[4].svg, /data-ph=/g), 15);
});

/* ===== Chemistry ===== */
const SUB = '₀₁₂₃₄₅₆₇₈₉';
function atoms(f) {
  const n = (s) => (s ? Number([...s].map((c) => SUB.indexOf(c)).join('')) : 1), st = [{}];
  for (const m of f.matchAll(/([A-Z][a-z]?)([₀-₉]*)|(\()|\)([₀-₉]*)/g)) {
    const top = st[st.length - 1];
    if (m[3]) st.push({}); else if (m[1]) top[m[1]] = (top[m[1]] || 0) + n(m[2]);
    else { const g = st.pop(), up = st[st.length - 1]; Object.keys(g).forEach((k) => { up[k] = (up[k] || 0) + g[k] * n(m[4]); }); }
  }
  return st[0];
}
const side = (s) => { const a = {}; s.split(' + ').forEach((t) => { const m = t.trim().match(/^(\d*)(.+)$/), x = atoms(m[2]); Object.keys(x).forEach((k) => { a[k] = (a[k] || 0) + x[k] * Number(m[1] || 1); }); }); return JSON.stringify(Object.entries(a).sort()); };
const balanced = (e) => { const s = e.split(' → ').map(side); return s[0] === s[1]; };
test('every equation is balanced', () => {
  const F = '\\d?[A-Z][A-Za-z₀-₉()]*', T = F + '(?: \\+ ' + F + ')*', all = new Set(['vi', 'en'].flatMap((l) => words(S, l).match(new RegExp(T + ' → ' + T, 'g')) || []));
  assert.deepEqual([...all].sort(), ['HCl + NaOH → NaCl + H₂O', 'KOH + HNO₃ → KNO₃ + H₂O', 'Zn + 2HCl → ZnCl₂ + H₂'].sort());
  all.forEach((e) => assert.ok(balanced(e), e)); assert.ok(!balanced('Zn + HCl → ZnCl₂ + H₂'), 'negative');
});
test('questions: each answer from the numbers and ions of its prompt', () => {
  ['vi', 'en'].forEach((l) => {
    assert.deepEqual(Q['check-ph'].options.map((o) => M.classify(H.numbersIn(o.text[l])[0])), ['acid', 'base', 'neutral']);
    const p = H.numbersIn(Q['p-ph-order'].prompt[l]).slice(0, 3); assert.deepEqual(p, [5, 3, 9]);
    assert.deepEqual([[p[1], p[0], p[2]], [p[2], p[0], p[1]], [p[0], p[2], p[1]]].map((x) => x.every((v, i) => !i || v > x[i - 1])), [true, false, false]);
    const a = H.numbersIn(Q['a-paper'].prompt[l]); assert.deepEqual(a, [2, 4]); assert.deepEqual(a.map(M.litmus), ['red', 'red'], 'litmus cannot separate them');
    assert.equal(M.classify(H.numbersIn(Q['a-garden'].prompt[l])[0]), 'acid');
    assert.deepEqual(Q['p-ions'].options.map((o) => /Na⁺/.test(o.text[l])), [true, false, false], 'one test has Na⁺ without a base');
  });
  /* diluting 10⁻³ mol/L with water that has its own 10⁻⁷: the pH goes up and never passes 7 */
  let last = 3; [10, 1e3, 1e5, 1e8].forEach((k) => { const c = 1e-3 / k, ph = -Math.log10((c + Math.sqrt(c * c + 4e-14)) / 2); assert.ok(ph > last && ph < 7, 'pH ' + ph); last = ph; });
});
test('open-source questions keep their credit; question pictures show no result', () => {
  assert.equal(count(src, /OpenSciEd Middle School Science v2\.0,? \(?CC BY-NC 4\.0/g), 3); assert.equal(count(src, /[Ss]ituations? changed (?:on )?24\/12\/2026/g), 3);
  const w = Q['c8-ab-whatif-pure-water'], a = Q['c8-ab-apply-unlabeled'], n = Q['p-neutralise'];
  assert.match(H.svgWords(w.figure.svg, 'vi'), /pH 3 .*pH = \?/); assert.doesNotMatch(H.svgWords(w.figure.svg, 'vi') + w.figure.alt.vi, /7/);
  assert.match(H.svgWords(a.figure.svg, 'vi'), /Cốc 1: \? · Cốc 2: \?/); assert.doesNotMatch(H.svgWords(a.figure.svg, 'vi') + a.figure.alt.vi, /giấm|chanh/i);
  assert.equal(count(a.figure.svg, /height="42" rx="5" fill="#b91c1c"/g), 2);
  assert.match(H.svgWords(n.figure.svg, 'vi'), /\?/); assert.doesNotMatch(H.svgWords(n.figure.svg, 'vi') + n.figure.alt.vi, /NaCl|[Mm]uối/);
});

/* ===== Widget ===== */
const OK = { dip: [0, 2, 2, 1, 1, 0], scale: [1, 0, 0, 2, 2, 1], ion: [2, 1, 1, 0, 0, 2] }, GAMES = Object.keys(OK);
const LIST = { dip: M.DIP, scale: M.SCALE, ion: M.IONS }, TASK = { dip: 'acid', scale: 'neutral', ion: 'base' };
const find = (w, role, v) => w.role(role).all((x) => x.tag === 'button' && x.getAttribute('data-value') === String(v))[0];
function press(w, role, v) { const b = find(w, role, v); assert.ok(b && w.shown(b), role + ' ' + v); b.dispatch('click'); }
function play(w, g, i, p) { press(w, g + '-case', i); press(w, g + '-pick', p); }
function open(g, edit) { const w = H.mount(edit); press(w, 'mode', g); return w; }
const done = (w) => Array.from(new Set(w.calls));

test('model: classes, litmus range 4.5-8.3, sourced pH values', () => {
  [0, 2, 5, 6.999].forEach((p) => assert.equal(M.classify(p), 'acid')); assert.equal(M.classify(7), 'neutral'); [7.001, 8, 14].forEach((p) => assert.equal(M.classify(p), 'base'));
  assert.deepEqual([3, 4.4, 4.6, 6.8, 7, 8.2, 8.4, 10].map(M.litmus), ['red', 'red', 'purple', 'purple', 'purple', 'purple', 'blue', 'blue']); assert.equal(M.classify(NaN), null); assert.equal(M.litmus(NaN), null);
  const range = { orange: [3.3, 4.2], cola: [2.3, 2.5], coffee: [5, 5.03], milk: [6.5, 6.8], sea: [7.5, 8.4], soap: [9, 10], ammonia: [11, 11.5] };
  assert.deepEqual(Object.keys(M.PH).sort(), Object.keys(range).sort()); Object.keys(range).forEach((k) => assert.ok(M.PH[k] >= range[k][0] && M.PH[k] <= range[k][1], k));
  M.DIP.forEach((c) => assert.equal(c.ph, M.PH[c.id] || 7, c.id));
});
test('widget: right places follow from pH and from the ions drawn', () => {
  M.DIP.forEach((c) => { assert.equal(c.result, c.ph < 4.5 ? 'red' : c.ph > 8.3 ? 'blue' : 'purple'); if (c.ph !== 7) assert.notEqual(c.result, 'purple', 'no case where litmus and pH seem to disagree'); });
  M.SCALE.forEach((c) => { const p = Array.from(c.order, (k) => M.PH[k]), f = { acid: (x) => x, base: (x) => -x, neutral: (x) => Math.abs(x - 7) }[c.want], v = p.map(f), best = Math.min(...v); assert.equal(v.filter((x) => x === best).length, 1); assert.equal(c.order[v.indexOf(best)], c.result); });
  M.IONS.forEach((c) => { const s = Array.from(c.ions || [], (x) => x[0]); assert.equal(c.result, s.includes('H⁺') ? 'H' : s.includes('OH⁻') ? 'OH' : 'none', c.id); if (c.ions) assert.equal(c.ions[0][1], c.ions[1][1], 'charges balance'); });
  GAMES.forEach((g) => { assert.deepEqual(Array.from(LIST[g], (c) => c.order.indexOf(c.result)), OK[g]); LIST[g].forEach((c) => assert.equal(new Set(c.order).size, 3)); });
});
test('widget: nothing done and no result before the guess', () => {
  GAMES.forEach((g) => { const w = open(g);
    OK[g].forEach((_, i) => { press(w, g + '-case', i); assert.match(w.svg(), />\?</); assert.doesNotMatch(w.svg(), /class="(wet|pointer|best|pin|plus|minus|whole|solid)"/); assert.doesNotMatch(w.says('vi'), /Đúng\./); if (g === 'dip') assert.doesNotMatch(w.says('vi'), /pH (?:khoảng|bằng)/); });
    assert.deepEqual(w.calls, []); });
});
test('widget: doing what the task texts say completes them', () => {
  S.explore.tasks.forEach((t, i) => { assert.match(t.text.vi, /đúng ngay lần đầu 4 câu/); assert.match(t.text.en, /4 cases right on the first guess/); assert.ok(t.text.vi.includes('“' + find(H.mount(), 'mode', GAMES[i]).text('vi') + '”')); assert.equal(TASK[GAMES[i]], t.id); });
  GAMES.forEach((g) => { const w = open(g);
    [0, 1, 2].forEach((i) => play(w, g, i, OK[g][i])); play(w, g, 0, OK[g][0]); assert.deepEqual(w.calls, [], 'the same one does not count twice');
    play(w, g, 3, OK[g][3]); assert.deepEqual(done(w), [TASK[g]]); });
});
test('widget: a wrong guess is explained, waits for a new right one, never gets stuck', () => {
  GAMES.forEach((g) => { const w = open(g), ok = OK[g], bad = (i) => (ok[i] + 1) % 3;
    play(w, g, 0, bad(0)); assert.match(w.says('vi'), /Chưa đúng/); press(w, g + '-pick', ok[0]); assert.match(w.says('vi'), /để sau/);
    play(w, g, 1, ok[1]); assert.match(w.says('vi'), /đã mở lại/); assert.equal(find(w, g + '-case', 0).getAttribute('data-mark'), '');
    const x = open(g); ok.forEach((_, i) => play(x, g, i, bad(i))); assert.match(x.says('vi'), /thử lại các câu còn lại/); assert.deepEqual(x.calls, []);
    ok.forEach((p, i) => play(x, g, i, p)); assert.deepEqual(done(x), [TASK[g]]); });
});
test('widget: pressing without thinking finishes nothing', () => {
  GAMES.forEach((g) => {
    [[0], [1], [2], [0, 1, 2], [2, 1, 0]].forEach((b) => { const w = open(g); OK[g].forEach((_, i) => play(w, g, i, b[i % b.length])); assert.deepEqual(w.calls, [], g + ' ' + b); });
    [[0, 1, 2], [2, 1, 0]].forEach((all) => { const w = open(g); OK[g].forEach((_, i) => { press(w, g + '-case', i); all.forEach((p) => press(w, g + '-pick', p)); }); assert.deepEqual(w.calls, []); });
  });
  /* always the same colour or ion; always the lowest or highest pH */
  [['dip', ['red', 'blue', 'purple']], ['ion', ['H', 'OH', 'none']]].forEach(([g, ks]) => ks.forEach((k) => { const w = open(g); LIST[g].forEach((c, i) => play(w, g, i, c.order.indexOf(k))); assert.deepEqual(w.calls, [], k); }));
  [Math.min, Math.max].forEach((f) => { const w = open('scale'); M.SCALE.forEach((c, i) => { const p = Array.from(c.order, (k) => M.PH[k]); play(w, 'scale', i, p.indexOf(f(...p))); }); assert.deepEqual(w.calls, []); });
});
test('widget: no simple rhythm of places (fixed step, alternating, to and fro) reaches the target', () => {
  const most = (a, n) => { const P = [], fro = [...Array(n).keys(), ...Array.from({ length: n - 2 }, (_, i) => n - 2 - i)];
    for (let s = 0; s < n; s++) for (let d = 0; d < n; d++) { P.push(a.map((_, i) => (s + d * i) % n)); P.push(a.map((_, i) => (i % 2 ? d : s))); }
    fro.forEach((_, s) => P.push(a.map((_, i) => fro[(s + i) % fro.length])));
    return Math.max(...P.map((p) => p.filter((v, i) => v === a[i]).length)); };
  GAMES.forEach((g) => assert.ok(most(OK[g], 3) < M.NEED, g)); assert.equal(new Set(GAMES.map((g) => OK[g].join(''))).size, 3); assert.ok(most([1, 0, 2, 1, 0, 2], 3) >= 4, 'negative');
});
test('widget: the picture follows the result; buttons are made once; negative: a file that never locks', () => {
  let w = open('dip'); const before = w.buttons(), FILL = { red: '#dc2626', purple: '#7c3aed', blue: '#2563eb' };
  GAMES.forEach((g) => { press(w, 'mode', g); LIST[g].forEach((c, i) => { play(w, g, i, OK[g][i]); const svg = w.svg();
    if (g === 'dip') { assert.equal(svg.match(/class="wet"[^>]* fill="([^"]+)"/)[1], FILL[c.result]); assert.ok(Math.abs(svg.match(/ L([\d.]+),180 Z/)[1] - (32 + 24 * c.ph)) < 0.06, c.id); }
    if (g === 'scale') { const x = Number(svg.match(/class="best" x="([\d.]+)"/)[1]) + 15; assert.ok(Math.abs(x - (32 + 24 * M.PH[c.result])) < 0.11, c.id); assert.equal(count(svg, /class="pin"/g), 2); }
    if (g === 'ion') { assert.equal(count(svg, /class="plus"/g), count(svg, /class="minus"/g)); assert.equal(count(svg, />H⁺</g) > 0, c.result === 'H'); assert.equal(count(svg, />OH⁻</g) > 0, c.result === 'OH'); }
  }); });
  w.buttons().forEach((b, i) => assert.equal(b, before[i])); assert.deepEqual(done(w).sort(), ['acid', 'base', 'neutral']);
  w = open('dip', (s) => s.replace('lock[id] = true;', '')); OK.dip.forEach((_, i) => { press(w, 'dip-case', i); [0, 1, 2].forEach((p) => press(w, 'dip-pick', p)); }); assert.ok(w.calls.length);
});
function states() {
  const out = [], nb = (s) => s.replace(/\u00a0/g, ' ');
  GAMES.forEach((g) => OK[g].forEach((p, i) => {
    const w = open(g), snap = () => out.push({ svg: w.svg(), vi: nb(w.says('vi') + ' | ' + H.svgWords(w.svg(), 'vi')), en: nb(w.says('en') + ' | ' + H.svgWords(w.svg(), 'en')) });
    press(w, g + '-case', i); snap(); press(w, g + '-pick', p); snap();
  }));
  return out;
}
test('rule 91: every drawn figure and widget picture', () => {
  H.rule91Negatives();
  H.allSvgs(S).filter((f) => !isPhoto(f[1])).forEach((f) => H.checkRule91Svg(f[1], f[0]));
  states().forEach((s, i) => H.checkRule91Svg(s.svg, 'widget state ' + i));
});

/* ===== Words ===== */
test('right places, balance, limits, nothing seen before its question', () => {
  H.checkQuestions(lesson, Object.fromEntries(Object.keys(Q).map((id) => [id, 0]))); H.checkBalance(lesson);
  /* both only share pH 3 and the condition 25 °C: one orders three solutions, the other dilutes one */
  H.checkSeenBefore(lesson, states(), 'p-ph-order', (scene, id) => scene === 'p-ph-order' && id === 'c8-ab-whatif-pure-water',
    /check-ph: "ph 1" already in widget|a-paper: data 2, 4 already in widget/);   // "pH 1" is the start of "pH 11"; 2 and 4 are the names Bộ 2, Bộ 4
  states().forEach((s) => assert.doesNotMatch(s.vi, /pH [124](?![\d,])/));
  S.why.blocks.filter((b) => b.type === 'callout').forEach((b) => assert.ok(b.text.vi.length <= 140 && H.wordCount(b.text.en) <= 45, b.text.vi.length + ' ' + b.text.vi));
  ['vi', 'en'].forEach((l) => S.summary.keyPoints.forEach((k) => assert.ok(H.wordCount(k.text[l]) <= 14, k.text[l])));
});
test('what later questions ask stays out of the learning part', () => {
  const part = ['vi', 'en'].map((l) => words([S.hook, S.explore, S.why.blocks.filter((b) => !b.question), S.summary], l) + states().map((s) => s[l]).join(' ')).join(' ');
  const hit = part.match(/magnesium|NaCl|NaOH|Na⁺|nước muối|salt water|nước vôi|limewater|giấy pH|pH paper|pha loãng|dilut(?:ed|ing)|giấm|vinegar|bón ít vôi/iu); assert.equal(hit && hit[0], null);
});
test('feedback: a wrong option never states the right one; a right one does not open with praise', () => {
  Object.keys(Q).forEach((id) => Q[id].options.forEach((o) => ['vi', 'en'].forEach((l) => {
    if (!o.correct) assert.ok(!(H.plain(o.feedback[l]) + ' ').match(new RegExp(H.plain(H.right(Q[id], l)).replace(/[()⁺]/g, '.') + '(?!\\d)')), id);
    else { assert.doesNotMatch(o.feedback[l], /^(Đúng|Chính xác|Chuẩn|Right|Correct|Exact)/, id); assert.notEqual(o.feedback[l], Q[id].explain[l], id); }
  })));
});
test('a no-break space between a number and its unit in Vietnamese', () => {
  const s = JSON.stringify(raw, (k, v) => (k === 'videos' || k === 'svg' || k === 'en' ? undefined : v)), hit = s.match(/.{0,20}\d (?:g|mL|L|°C|phút)(?![\p{L}\d])/u); assert.equal(hit && hit[0], null);
});
