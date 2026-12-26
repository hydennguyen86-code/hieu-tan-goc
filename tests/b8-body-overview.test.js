'use strict';
/* b8-body-overview v3: organs measured against the diaphragm in the drawing, systems typed again here, widget played with real presses. */
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');
const ID = 'b8-body-overview';
const H = require('./lesson-rules')(ID);
const { KL } = load({ lessons: [ID] });
const lesson = H.readLesson(), Q = H.questions(lesson), S = lesson.steps;
const M = KL.widgets['b8-body-overview/organ-match'].model;
const chains = S.why.blocks.filter((b) => b.type === 'chain'), items = chains.flatMap((c) => c.items);
const ids = (n) => n.map((x) => 'b8bo-' + x);

test('schema, version, hook, ids, links', () => {
  assert.deepEqual(Array.from(KL.validate.lesson(KL.lessons[ID])), []);
  assert.equal(lesson.version, 3); assert.equal(S.hook.answer, 0); assert.equal(S.hook.options.length, 4);
  assert.deepEqual(Object.keys(Q), ids(['c1', 'p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'a1', 'a2', 'a3']));
  assert.deepEqual(S.explore.tasks.map((t) => [t.id, t.auto]), [['thoracic', true], ['abdominal', true], ['four', true]]);
  assert.deepEqual(S.review.cards.map((c) => c.id), ids(['r1', 'r2', 'r3', 'r4', 'r5', 'r6'])); assert.equal(lesson.videos.length, 5);
  assert.deepEqual(S.summary.links.map((x) => x.lesson), ['b8-movement', 'b8-digestion']);
});
test('hook: an everyday guess without any lesson term', () => {
  ['vi', 'en'].forEach((l) => {
    assert.ok(H.wordCount(S.hook.reveal[l]) <= 60);
    const before = [S.hook.scenario[l], S.hook.prompt[l], S.hook.figure.alt[l], ...S.hook.options.map((o) => o.text[l]), H.svgWords(S.hook.figure.svg, l)].join(' ');
    assert.doesNotMatch(before, /hệ cơ quan|hệ thần kinh|phối hợp|điều khiển|điều hoà|system|control|nervous/i);
    assert.doesNotMatch(S.hook.figure.alt[l] + H.svgWords(S.hook.figure.svg, l), /não|tai|brain|ears/i);
  });
});
test('learning part: two chains with the check between, each line its own picture; the eight systems stay', () => {
  assert.deepEqual(S.why.blocks.map((b) => b.kind || b.type), ['chain', 'check', 'chain', 'tip']); assert.deepEqual(chains.map((c) => c.items.length), [3, 3]);
  assert.equal(new Set(items.map((i) => i.svg)).size, 6);
  items.forEach((i) => assert.ok(H.wordCount(i.text.vi) <= 24 && H.wordCount(i.text.en) <= 26, H.wordCount(i.text.vi) + '/' + H.wordCount(i.text.en) + ' ' + i.text.vi));
  const tip = S.why.blocks[3].text;
  assert.ok(tip.vi.length <= 140, tip.vi.length + '');
  ['vận động', 'tuần hoàn', 'hô hấp', 'tiêu hoá', 'bài tiết', 'thần kinh', 'nội tiết', 'sinh dục'].forEach((x) => { assert.ok(tip.vi.includes(x), x); assert.ok(S.review.cards[3].back.vi.toLowerCase().includes(x), x); });
  assert.equal(M.SYSTEMS.length, 8);
  const all = items.map((i) => i.text.vi).join(' ');
  ['đầu, cổ, thân, tay và chân', '**cơ hoành**', '**khoang ngực**', '**khoang bụng**', '**Hệ thần kinh**', '**hệ nội tiết**', 'hormone'].forEach((x) => assert.ok(all.includes(x), x));
  ['vi', 'en'].forEach((l) => S.summary.keyPoints.forEach((k) => assert.ok(H.wordCount(k.text[l]) <= 14, k.text[l])));
});

/* ===== where the drawn shapes really are: transforms read from the markup, ends and bends of each path taken as its extent ===== */
function boxes(svg, cls) {
  const out = [], stack = [{ k: 1, x: 0, y: 0 }];
  for (const t of svg.matchAll(/<g\b([^>]*)>|<\/g>|<path\b([^>]*)\/>/g)) {
    const top = stack[stack.length - 1];
    if (t[0] === '</g>') { stack.pop(); continue; }
    if (t[1] !== undefined) {
      const m = t[1].match(/translate\(([-\d.]+),([-\d.]+)\) scale\(([-\d.]+)\)/), v = m ? m.slice(1).map(Number) : [0, 0, 1];
      stack.push({ x: top.x + top.k * v[0], y: top.y + top.k * v[1], k: top.k * v[2] }); continue;
    }
    if (H.attr(t[2], 'class') !== cls) continue;
    const n = [...H.attr(t[2], 'd').matchAll(/(-?[\d.]+),(-?[\d.]+)/g)].map((p) => [top.x + top.k * p[1], top.y + top.k * p[2]]);
    const xs = n.map((p) => p[0]), ys = n.map((p) => p[1]);
    out.push({ l: Math.min(...xs), r: Math.max(...xs), t: Math.min(...ys), b: Math.max(...ys), x: (Math.min(...xs) + Math.max(...xs)) / 2, y: (Math.min(...ys) + Math.max(...ys)) / 2 });
  }
  assert.ok(out.length, 'shape .' + cls); return out;
}
test('lesson figure of the trunk: heart and lungs above the diaphragm, the rest below, left and right as on a person facing you', () => {
  const svg = items[2].svg, d = boxes(svg, 'diaphragm')[0];
  boxes(svg, 'lung').concat(boxes(svg, 'heart')).forEach((o) => assert.ok(o.b <= d.b, 'above'));
  ['liver', 'stomach', 'gut', 'kidney'].forEach((c) => boxes(svg, c).forEach((o) => assert.ok(o.y > d.b, c + ' below')));
  assert.ok(boxes(svg, 'liver')[0].x < d.x && boxes(svg, 'stomach')[0].x > d.x && boxes(svg, 'heart')[0].x > d.x);
  const k = boxes(svg, 'kidney'); assert.ok(k[0].x < d.x && k[1].x > d.x && k[0].y > k[1].y, 'the right kidney is a little lower');
});

/* ===== Widget ===== */
const OK = { where: [0, 2, 2, 1, 1, 0], part: [1, 0, 0, 2, 2, 1], help: [0, 1, 1, 2, 2, 0] }, GAMES = Object.keys(OK);
const LIST = { where: M.WHERE, part: M.PART, help: M.HELP }, TASK = { where: 'thoracic', part: 'abdominal', help: 'four' };
/* typed again from the textbook table of systems */
const ANSWER = {
  where: { back: 'chest', rumble: 'belly', climb: 'none', ribs: 'belly', phone: 'none', pulse: 'chest' },
  part: { nose: 'respiration', tooth: 'digestion', bruise: 'circulation', thyroid: 'endocrine', board: 'nervous', ankle: 'movement' },
  help: { smell: 'nervous', milk: 'digestion', breath: 'movement', marrow: 'circulation', grow: 'endocrine', rice: 'circulation' }
};
function find(w, role, v) { return w.role(role).all((x) => x.tag === 'button' && x.getAttribute('data-value') === String(v))[0]; }
function press(w, role, v) { const b = find(w, role, v); assert.ok(b && w.shown(b), role + ' ' + v); b.dispatch('click'); }
function play(w, g, i, p) { press(w, g + '-case', i); press(w, g + '-pick', p); }
function open(g, edit) { const w = H.mount(edit); press(w, 'mode', g); return w; }
const done = (w) => Array.from(new Set(w.calls));
function states() {
  const out = [];
  GAMES.forEach((g) => OK[g].forEach((p, i) => {
    const w = open(g), snap = () => out.push({ g, i, svg: w.svg(), vi: w.says('vi') + ' | ' + H.svgWords(w.svg(), 'vi'), en: w.says('en') + ' | ' + H.svgWords(w.svg(), 'en') });
    press(w, g + '-case', i); snap(); press(w, g + '-pick', p); snap();
  }));
  return out;
}
test('model: 8 systems, organs, cavities', () => {
  const sys = { brain: 'nervous', lungs: 'respiration', heart: 'circulation', stomach: 'digestion', pancreas: 'endocrine', kidneys: 'excretion', femur: 'movement', gonads: 'reproductive' };
  const cav = { brain: 'head', lungs: 'thoracic', heart: 'thoracic', stomach: 'abdominal', pancreas: 'abdominal', kidneys: 'abdominal', femur: 'limb', gonads: 'abdominal' };
  Object.keys(sys).forEach((o) => { assert.equal(M.systemOf(o), sys[o]); assert.equal(M.cavityOf(o), cav[o]); M.SYSTEMS.forEach((s) => assert.equal(M.acceptsSystem(o, s.id), s.id === sys[o] || (o === 'pancreas' && s.id === 'digestion'))); });
  assert.equal(M.systemOf('unknown'), null); assert.equal(M.acceptsSystem('unknown', 'nervous'), false);
  assert.deepEqual({ ...M.diaphragmSeparates() }, { above: 'thoracic', below: 'abdominal' });
});
test('widget: right answers and their places', () => {
  GAMES.forEach((g) => {
    LIST[g].forEach((c) => { assert.equal(c.result, ANSWER[g][c.id], c.id); assert.equal(new Set(c.order).size, 3); });
    assert.deepEqual(Array.from(LIST[g], (c) => c.order.indexOf(c.result)), OK[g]);
  });
  M.HELP.forEach((c) => assert.ok(c.from !== c.to && !c.order.includes(c.ask === 'from' ? c.to : c.from) || c.id === 'milk', c.id));
});
test('widget: the drawing agrees with the answer; the ring goes round its organ', () => {
  const shape = { back: 'lung-shape', rumble: 'gut-shape', climb: 'muscle-shape', ribs: 'kidney-shape', phone: 'brain-shape', pulse: 'heart-shape' };
  states().filter((s) => s.g === 'where').forEach((s) => {
    const c = M.WHERE[s.i];
    if (!/organ-ring/.test(s.svg)) { assert.doesNotMatch(s.svg, /diaphragm|-shape/); return; }
    const d = boxes(s.svg, 'diaphragm')[0], b = boxes(s.svg, shape[c.id]);
    const rings = [...s.svg.matchAll(/<ellipse class="organ-ring"([^>]*)\/>/g)].map((m) => ['cx', 'cy', 'rx', 'ry'].map((k) => H.num(m[1], k) * 0.6 + (k === 'cx' ? 16 : k === 'cy' ? 8 : 0)));
    assert.equal(rings.length, c.id === 'ribs' ? 2 : 1);
    b.forEach((o) => {
      assert.ok(rings.some((r) => Math.abs(r[0] - o.x) < r[2] && Math.abs(r[1] - o.y) < r[3] && r[3] * 2 >= (o.b - o.t) * 0.85), c.id + ' inside its ring');
      if (c.result === 'chest') assert.ok(o.b <= d.b, c.id); if (c.result === 'belly') assert.ok(o.t > d.t + 4, c.id);
    });
    if (c.id === 'climb') assert.ok(b[0].t > d.b + 80); if (c.id === 'phone') assert.ok(b[0].b < 50);
    assert.ok(boxes(s.svg, 'liver-shape')[0].x < d.x && boxes(s.svg, 'stomach-shape')[0].x > d.x);
  });
});
test('widget: nothing done and no result before the guess', () => {
  GAMES.forEach((g) => { const w = open(g); LIST[g].forEach((c, i) => {
    press(w, g + '-case', i); assert.match(w.svg(), />\?</); assert.doesNotMatch(w.says('vi'), /Đúng\./);
    if (g === 'help') { const short = { nervous: 'Thần kinh', digestion: 'Tiêu hoá', movement: 'Vận động', circulation: 'Tuần hoàn', endocrine: 'Nội tiết' }[c.result]; assert.ok(!H.svgWords(w.svg(), 'vi').includes(short), c.id); }
  }); assert.deepEqual(w.calls, []); });
});
test('widget: doing what the task texts say completes them', () => {
  S.explore.tasks.forEach((t, i) => { assert.match(t.text.vi, /đúng ngay lần đầu 4 câu/); assert.match(t.text.en, /4 cases right on the first guess/); ['vi', 'en'].forEach((l) => assert.ok(t.text[l].includes('“' + find(H.mount(), 'mode', GAMES[i]).text(l) + '”'))); });
  GAMES.forEach((g) => {
    const w = open(g);
    [0, 1, 2].forEach((i) => play(w, g, i, OK[g][i])); play(w, g, 0, OK[g][0]); assert.deepEqual(w.calls, [], 'the same one does not count twice');
    play(w, g, 3, OK[g][3]); assert.deepEqual(done(w), [TASK[g]]);
  });
});
test('widget: a wrong guess is explained, waits for a new right one, never gets stuck', () => {
  GAMES.forEach((g) => {
    const w = open(g), ok = OK[g], bad = (i) => (ok[i] + 1) % 3;
    play(w, g, 0, bad(0)); assert.match(w.says('vi'), /Chưa đúng/); press(w, g + '-pick', ok[0]); assert.match(w.says('vi'), /để sau/);
    play(w, g, 1, ok[1]); assert.match(w.says('vi'), /đã mở lại/); assert.equal(find(w, g + '-case', 0).getAttribute('data-mark'), '');
    const x = open(g); ok.forEach((_, i) => play(x, g, i, bad(i)));
    assert.match(x.says('vi'), /thử lại các câu còn lại/); assert.deepEqual(x.calls, []);
    ok.forEach((p, i) => play(x, g, i, p)); assert.deepEqual(done(x), [TASK[g]]);
  });
});
test('widget: pressing without thinking finishes nothing', () => {
  GAMES.forEach((g) => {
    [[0], [1], [2], [0, 1, 2], [2, 1, 0]].forEach((b) => { const w = open(g); OK[g].forEach((_, i) => play(w, g, i, b[i % b.length])); assert.deepEqual(w.calls, [], g + ' ' + b); });
    [[0, 1, 2], [2, 1, 0]].forEach((all) => { const w = open(g); OK[g].forEach((_, i) => { press(w, g + '-case', i); all.forEach((p) => press(w, g + '-pick', p)); }); assert.deepEqual(w.calls, []); });
    Array.from(new Set(LIST[g].flatMap((c) => Array.from(c.order)))).forEach((k) => { const w = open(g); LIST[g].forEach((c, i) => { if (c.order.includes(k)) play(w, g, i, c.order.indexOf(k)); }); assert.deepEqual(w.calls, [], g + ' always ' + k); });
  });
});
test('widget: no simple rhythm of places (fixed step, alternating, to and fro) reaches the target', () => {
  const most = (a, n) => { const P = [], fro = [...Array(n).keys(), ...Array.from({ length: n - 2 }, (_, i) => n - 2 - i)];
    for (let s = 0; s < n; s++) for (let d = 0; d < n; d++) { P.push(a.map((_, i) => (s + d * i) % n)); P.push(a.map((_, i) => (i % 2 ? d : s))); }
    fro.forEach((_, s) => P.push(a.map((_, i) => fro[(s + i) % fro.length])));
    return Math.max(...P.map((p) => p.filter((v, i) => v === a[i]).length)); };
  GAMES.forEach((g) => assert.ok(most(OK[g], 3) < M.NEED, g)); assert.equal(new Set(GAMES.map((g) => OK[g].join(''))).size, 3); assert.ok(most([1, 0, 2, 1, 0, 2], 3) >= 4, 'negative');
});
test('widget: buttons are made once and named in both languages; negative: a file that never locks', () => {
  let w = open('where'); const before = w.buttons();
  GAMES.forEach((g) => { press(w, 'mode', g); OK[g].forEach((p, i) => play(w, g, i, p)); });
  w.buttons().forEach((b, i) => { assert.equal(b, before[i]); assert.match(b.getAttribute('aria-pressed'), /^(true|false)$/); assert.match(b.parentNode.getAttribute('aria-label'), /.+ \/ .+/); });
  assert.deepEqual(done(w).sort(), Object.values(TASK).sort());
  w = open('where', (s) => s.replace('lock[id] = true;', '')); OK.where.forEach((_, i) => { press(w, 'where-case', i); [0, 1, 2].forEach((p) => press(w, 'where-pick', p)); }); assert.ok(w.calls.length);
});

test('rule 91: every drawn figure and widget picture', () => {
  H.rule91Negatives(); H.allSvgs(S).forEach((f) => H.checkRule91Svg(f[1], f[0]));
  /* Calcium and Hormone are the same word in both languages; capitals keep their length and tell the shared rule so */
  states().forEach((s) => H.checkRule91Svg(s.svg.replace(/>(Calcium|Hormone)</g, (m) => m.toUpperCase()), 'widget ' + s.g + ' ' + s.i));
});

/* ===== Words ===== */
test('right places, balance, limits, nothing seen before its question', () => {
  H.checkQuestions(lesson, { 'b8bo-c1': 1, 'b8bo-p1': 1, 'b8bo-p2': 0, 'b8bo-p3': 1, 'b8bo-p4': 2, 'b8bo-p5': 1, 'b8bo-p6': 0, 'b8bo-a2': 1, 'b8bo-a3': 0 }); H.checkBalance(lesson);
  /* b8bo-p1 answers with the bare name of an organ, met earlier as a place in the body only; what it does is checked just below */
  H.checkSeenBefore(lesson, states(), 'b8bo-p5', null, /^(vi|en) b8bo-p1: "(thận|kidneys)" already in/);
});
test('facts that later questions ask for are not said before them', () => {
  const st = states(), text = (l, upTo) => {
    const parts = [S.hook, S.explore.intro, S.why.blocks, S.summary, ...S.practice.questions], out = [st.map((s) => s[l]).join(' | ')];
    for (const p of parts) { if (p.id === upTo) break; out.push(JSON.stringify(p, (k, v) => (k === 'svg' ? H.svgWords(v, l) : k === (l === 'vi' ? 'en' : 'vi') ? undefined : v))); }
    return out.join(' | ');
  };
  const NO = {
    'b8bo-p1': { vi: /thận[^.;|"]*(lọc|nước|máu)/i, en: /kidneys?[^.;|"]*(filter|water|blood)/i },
    'b8bo-p2': { vi: /oxygen/i, en: /oxygen/i },
    'b8bo-p6': { vi: /insulin|hormone[^.;|"]*máu/i, en: /insulin|hormones?[^.;|"]*blood/i }
  };
  Object.keys(NO).forEach((id) => ['vi', 'en'].forEach((l) => { assert.doesNotMatch(text(l, id), NO[id][l], id); assert.match(JSON.stringify(Q[id]), NO[id][l], 'negative: ' + id); }));
  /* b8bo-p4: only the learning line on layers may name skin, fat, muscle and bone together, and without an order */
  assert.doesNotMatch(text('vi', 'b8bo-p4'), /→/); assert.equal(items.filter((i) => /mỡ/.test(i.text.vi)).length, 1); assert.doesNotMatch(st.map((s) => s.vi).join(), /mỡ/);
  assert.deepEqual(H.svgWords(items[1].svg, 'vi').split(' · '), ['Da', 'Xương', 'Mặt cắt ngang cánh tay']);
  /* b8bo-a3 and b8bo-a2 */
  st.forEach((s) => { assert.doesNotMatch(s.vi, /gan(?![a-zà-ỹ])|nhanh|chậm/i); assert.doesNotMatch(s.en, /liver|\bfast|slow/i); });
  /* summary map: the excretion tile does not draw a kidney */
  assert.doesNotMatch(S.summary.figure.svg, /class="kidney"/);
});
test('feedback: a wrong option never states the right one; a right one does not open with praise', () => {
  Object.keys(Q).filter((id) => Q[id].options).forEach((id) => Q[id].options.forEach((o) => ['vi', 'en'].forEach((l) => {
    if (o.correct) { assert.doesNotMatch(o.feedback[l], /^(Đúng|Chính xác|Chuẩn|Right|Correct|Exact|Spot)/, id); return; }
    assert.ok(!H.plain(o.feedback[l]).includes(H.plain(H.right(Q[id], l))), id);
  })));
  const wrong = (id) => Q[id].options.filter((o) => !o.correct).map((o) => o.feedback.vi + ' ' + o.feedback.en).join(' ');
  assert.doesNotMatch(wrong('b8bo-p6'), /theo máu|travel in blood/i); assert.doesNotMatch(wrong('b8bo-a2'), /hệ thần kinh|hệ nội tiết|hormone|nervous|endocrine/i);
  assert.doesNotMatch(wrong('b8bo-p5'), /ít đi|ít hơn|less/i); assert.doesNotMatch(wrong('b8bo-p1'), /thận|kidney/i); assert.doesNotMatch(wrong('b8bo-a3'), /là khoang bụng|is the abdominal/i);
});
test('health words: only health workers inject, a doctor decides on insulin, tell an adult', () => {
  assert.match(Q['b8bo-p3'].explain.vi, /báo ngay người lớn/); assert.match(Q['b8bo-p4'].explain.vi, /Chỉ nhân viên y tế mới được tiêm/); assert.match(Q['b8bo-p6'].explain.vi, /chỉ định của bác sĩ/);
});
