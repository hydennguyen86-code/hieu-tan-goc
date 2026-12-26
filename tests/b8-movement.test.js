'use strict';
/* b8-movement v5: anatomy measured from the drawings, three guess-first games played with real presses, no answer read before its question. */
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');
const ID = 'b8-movement';
const H = require('./lesson-rules')(ID);
const { KL } = load({ lessons: [ID] });
const lesson = H.readLesson(), Q = H.questions(lesson), S = lesson.steps;
const M = KL.widgets['b8-movement/lever-lab'].model;
const chains = S.why.blocks.filter((b) => b.type === 'chain'), items = chains.flatMap((c) => c.items);
const PLACES = { 'b8-mv-c1': 0, 'b8-mv-c2': 0, 'b8-mv-p2': 0, 'b8-mv-p3': 0, 'b8-mv-p4': 0, 'b8-mv-whatif-cast-joint': 0, 'b8-mv-p6': 0, 'b8-mv-a2': 0, 'b8-mv-a3': 0, 'b8-mv-a4': 0 };
/** All words of a part of the lesson in one language, figure labels included. */
const words = (o, l) => JSON.stringify(o, (k, v) => (k === 'svg' ? H.svgWords(v, l) : k === (l === 'vi' ? 'en' : 'vi') ? undefined : v));

test('schema, version, hook, ids, links', () => {
  assert.deepEqual(Array.from(KL.validate.lesson(KL.lessons[ID])), []);
  assert.equal(lesson.version, 5); assert.equal(S.hook.answer, 0); assert.equal(S.hook.options.length, 4);
  assert.deepEqual(S.practice.questions.map((q) => q.id), ['b8-mv-p1', 'b8-mv-p2', 'b8-mv-p3', 'b8-mv-p4', 'b8-mv-whatif-cast-joint', 'b8-mv-p5', 'b8-mv-p6']);
  assert.deepEqual(S.apply.questions.map((q) => q.id), ['b8-mv-a1', 'b8-mv-a2', 'b8-mv-a3', 'b8-mv-a4']);
  assert.deepEqual(S.explore.tasks.map((t) => [t.id, t.auto]), [['parts', true], ['flex', true], ['extend', true], ['health', true]]);
  assert.deepEqual(S.review.cards.map((c) => c.id), ['mv-parts', 'mv-comp', 'mv-lever', 'mv-diseases', 'mv-firstaid']); assert.equal(lesson.videos.length, 4);
  assert.deepEqual(S.summary.links.map((x) => x.lesson), ['p8-lever', 'b8-nerves-senses', 'b8-digestion']);
});
test('hook: the pupil can feel the answer; nothing before the guess says that muscles pull', () => {
  ['vi', 'en'].forEach((l) => {
    assert.ok(H.wordCount(S.hook.reveal[l]) <= 60);
    const before = [lesson.summary[l], S.hook.scenario[l], S.hook.prompt[l], S.hook.figure.alt[l], H.svgWords(S.hook.figure.svg, l)].join(' ');
    assert.doesNotMatch(before, /kéo|đẩy|cơ trước|cơ sau|đòn bẩy|pull|push|front|lever|contract/i);
  });
  assert.match(S.hook.scenario.vi, /phồng và cứng/);
});
test('learning part: one idea and one picture a line, checks between; the curriculum facts stay', () => {
  assert.deepEqual(S.why.blocks.map((b) => b.kind || b.type), ['chain', 'check', 'chain', 'check', 'myth', 'chain', 'tip']); assert.deepEqual(chains.map((c) => c.items.length), [3, 3, 2]);
  assert.equal(new Set(items.map((i) => i.svg)).size, 8);
  items.forEach((i) => assert.ok(H.wordCount(i.text.vi) <= 24 && H.wordCount(i.text.en) <= 26, H.wordCount(i.text.vi) + '/' + H.wordCount(i.text.en) + ' ' + i.text.vi));
  S.why.blocks.filter((b) => b.type === 'callout').forEach((b) => assert.ok(b.text.vi.length <= 140, b.text.vi.length + ''));
  const all = items.map((i) => i.text.vi).join(' ') + S.why.blocks.filter((b) => b.type === 'callout').map((b) => b.text.vi).join(' ');
  ['206 xương', 'xương đầu, xương thân, xương chi', '**Chất khoáng**', '**Chất hữu cơ**', '**khớp**', 'Dây chằng', '600 cơ', '**gân**', 'đòn bẩy', 'chỉ kéo, không đẩy', '**cơ đối kháng**', '**Loãng xương**', '**Vẹo cột sống**', 'nhiều nguyên nhân', 'calcium và vitamin D', 'vận động đều'].forEach((x) => assert.ok(all.includes(x), x));
  ['vi', 'en'].forEach((l) => S.summary.keyPoints.forEach((k) => assert.ok(H.wordCount(k.text[l]) <= 14, k.text[l])));
});
test('posture is about a tired back, a curved spine is nobody\'s fault; safety words stay', () => {
  const claims = /gây (?:ra )?(?:cong )?vẹo|kéo (?:lệch )?cột sống|cột sống lệch|cause[sd]? (?:a )?(?:scoliosis|curved spine)|contribute to (?:spinal|scoliosis)|pulls? the spine/i;
  ['vi', 'en'].forEach((l) => assert.doesNotMatch(words(S, l) + states().map((s) => s[l]).join(' '), claims));
  assert.match('Đeo nặng một bên kéo cột sống lệch dần', claims, 'negative case');
  assert.match(Q['b8-mv-a1'].explain.vi, /nhiều nguyên nhân, không phải lỗi của ai/); assert.match(Q['b8-mv-a1'].explain.en, /many causes and is nobody's fault/);
  assert.match(Q['b8-mv-p2'].explain.vi, /dừng lại và báo ngay người lớn/); assert.match(Q['b8-mv-p2'].explain.en, /stop and tell an adult at once/);
  assert.match(Q['b8-mv-a3'].options[0].text.vi, /không nắn kéo.*115/);
});

/* ===== anatomy measured from the drawings ===== */
const pairs = (d) => [...d.matchAll(/(-?[\d.]+),(-?[\d.]+)/g)].map((m) => [+m[1], +m[2]]);
/** Tendon path right before a muscle belly: top on the upper bone, bend, end on the lower bone. */
function muscleOf(svg, cls) {
  const m = svg.match(new RegExp('d="([^"]*)"[^>]*/><ellipse class="' + cls + '"([^>]*)>')); assert.ok(m, 'muscle ' + cls);
  const p = pairs(m[1]); return { top: p[0], low: p[p.length - 1], fill: H.attr(m[2], 'fill') };
}
function far(p, a, b) { const l = (b[0] - a[0]) ** 2 + (b[1] - a[1]) ** 2, u = Math.max(0, Math.min(1, ((p[0] - a[0]) * (b[0] - a[0]) + (p[1] - a[1]) * (b[1] - a[1])) / l)); return Math.hypot(p[0] - a[0] - u * (b[0] - a[0]), p[1] - a[1] - u * (b[1] - a[1])); }
function checkArm(svg, mode, ox, working) {
  const g = M.draw.armGeometry(mode, ox), front = muscleOf(svg, 'biceps'), back = muscleOf(svg, 'triceps'), side = (p) => (p[0] - g.elbow[0]) * g.u[0] + (p[1] - g.elbow[1]) * g.u[1];
  [front, back].forEach((m) => { assert.ok(far(m.top, [ox, 32], g.elbow) <= 8.5, 'upper end on the upper-arm bone'); assert.ok(far(m.low, g.back, g.wrist) <= 7.5, 'lower end on the forearm bone'); });
  assert.ok(side(front.low) > 20, 'front muscle ends beyond the joint'); assert.ok(side(back.low) < -10, 'back muscle ends on the tip behind the joint');
  const pull = svg.match(/<g class="pull"><path d="([^"]*)"/);
  if (!working) { assert.equal(pull, null, 'no pull is shown'); assert.equal(front.fill, back.fill, 'no muscle is marked'); return; }
  const p = pairs(pull[1]), m = working === 'front' ? front : back;
  assert.deepEqual(p[0], m.low, 'the pull starts where the muscle is attached'); assert.ok(p[1][1] < p[0][1] - 40, 'and points up along the muscle');
  assert.notEqual(front.fill, back.fill); assert.equal(m.fill, '#ef4444');
}
test('muscles join bones on both sides of the elbow; each pull starts at the attachment; the hook does not show who pulls', () => {
  checkArm(items[4].svg, 'flex', 90, 'front');
  const pair = items[5].svg, cut = pair.indexOf('M266,30'); assert.ok(cut > 0);
  checkArm(pair.slice(0, cut), 'flex', 52, 'front'); checkArm(pair.slice(cut), 'extend', 268, 'back');
  checkArm(M.draw.armSvg('rest'), 'rest', 90, null); checkArm(S.hook.figure.svg, 'flex', 110, null); checkArm(Q['b8-mv-a2'].figure.svg, 'flex', 100, null);
  assert.throws(() => checkArm(items[4].svg.replace(/<g class="pull"><path d="M[\d.]+,/, '<g class="pull"><path d="M200,'), 'flex', 90, 'front'), /attached/);
  assert.doesNotMatch(words(Q['b8-mv-a2'].figure, 'vi'), /lệnh|tín hiệu|không co/i);
});
test('skeleton with skull and jaw, vertebrae, curved ribs, pelvis, two bones in forearm and lower leg', () => {
  const svg = M.draw.partsSvg(''), part = (id) => { const a = svg.indexOf('<g class="sk-' + id + '">'); return svg.slice(a, svg.indexOf('</g>', a)); };
  assert.match(part('head'), /class="jaw"/); assert.equal((part('trunk').match(/class="vertebra"/g) || []).length, 9);
  assert.equal((part('trunk').match(/class="rib"/g) || []).length, 14); assert.equal((part('limbs').match(/class="pelvis"/g) || []).length, 2);
  const L = [...part('limbs').matchAll(/<line([^>]*)\/>/g)].map((m) => [H.num(m[1], 'y1'), H.num(m[1], 'y2')]);
  [[158, 212], [284, 332]].forEach((y) => assert.equal(L.filter((l) => l[0] >= y[0] && l[1] <= y[1] && l[1] - l[0] > 38).length, 8, 'two bones x two sides x (edge + fill)'));
});
const holes = (svg) => [...svg.matchAll(/<circle class="hole"([^>]*)\/>/g)].map((m) => ({ x: H.num(m[1], 'cx'), y: H.num(m[1], 'cy'), r: H.num(m[1], 'r') })), area = (h) => h.reduce((s, c) => s + c.r * c.r, 0);
test('B has less bone than A in the question; osteoporosis has less bone in the lesson, inside the same outline', () => {
  const svg = Q['b8-mv-p6'].figure.svg, cut = svg.indexOf('<g class="piece-B">'), A = holes(svg.slice(0, cut)), B = holes(svg.slice(cut));
  assert.ok(A.length > 2 * B.length && area(B) > 2 * area(A), 'fewer, much bigger holes in B');
  const r = [...svg.matchAll(/<rect x="[\d.]+" y="14"([^>]*)\/>/g)].map((m) => m[1]); assert.equal(r.length, 2); assert.equal(r[0], r[1]);
  assert.doesNotMatch(words(Q['b8-mv-p6'].figure, 'vi') + words(Q['b8-mv-p6'].figure, 'en'), /loãng|xốp|gãy|osteo|porous|break/i);
  const all = holes(items[6].svg), n = all.filter((h) => h.x < 200), o = all.filter((h) => h.x > 200);
  assert.ok(area(o) > 1.5 * area(n)); n.forEach((c) => assert.ok(Math.hypot(c.x - 104, c.y - 92) + c.r < 72)); o.forEach((c) => assert.ok(Math.hypot(c.x - 296, c.y - 92) + c.r < 72));
});
test('one straight and one curved back, 14 vertebrae each, seen from behind', () => {
  const xs = [...items[7].svg.matchAll(/class="vertebra" x="([\d.]+)" y="[\d.]+" width="([\d.]+)"/g)].map((m) => +m[1] + m[2] / 2), wide = (a) => Math.max(...a) - Math.min(...a);
  assert.equal(xs.length, 28); assert.ok(wide(xs.slice(0, 14)) < 0.2); assert.ok(wide(xs.slice(14)) > 15); assert.match(items[7].svg, />Nhìn từ sau</);
});
test('the cast question: a right angle at the elbow, free fingers, a picture that only asks, a temporary "no"', () => {
  const q = Q['b8-mv-whatif-cast-joint'], svg = q.figure.svg, d = pairs(svg.match(/class="arm" d="([^"]*)"/)[1]);
  assert.equal((d[0][0] - d[1][0]) * (d[2][0] - d[1][0]) + (d[0][1] - d[1][1]) * (d[2][1] - d[1][1]), 0, '90 degrees');
  assert.match(svg, /class="cast"/); assert.match(svg, /class="hand"/); assert.doesNotMatch(svg, /class="lock"|cố định|held still|không thể|cannot|chậm|slow|khoá|lock|#dc2626|máu|blood/i);
  assert.equal(q.options[0].text.vi, 'Tạm thời không gập duỗi được'); assert.match(q.explain.vi, /tháo bột thì tập lại được/); assert.doesNotMatch(q.prompt.vi + q.prompt.en, /cố định|held still|fixed|khoá/i);
});

/* ===== Widget ===== */
const OK = { parts: [0, 2, 2, 1, 1, 0], pull: [1, 0, 0, 2, 2, 1], health: [2, 0, 0, 1, 1, 2] }, GAMES = Object.keys(OK), LIST = { parts: M.WHICH, pull: M.PULL, health: M.TROUBLE };
/* typed again from the anatomy sources named at the top of lesson.js */
const ANSWER = {
  parts: { jaw: 'head', cheek: 'head', chest: 'trunk', tail: 'trunk', collar: 'limbs', toe: 'limbs' },
  pull: { step: 'front', bag: 'front', toes: 'front', door: 'back', up: 'back', firm: 'both' },
  health: { cramp: 'muscle', eye: 'muscle', crack: 'joint', knee: 'joint', short: 'bone', heal: 'bone' }
};
const find = (w, role, v) => w.role(role).all((x) => x.tag === 'button' && x.getAttribute('data-value') === String(v))[0];
function press(w, role, v) { const b = find(w, role, v); assert.ok(b && w.shown(b), role + ' ' + v); b.dispatch('click'); }
function play(w, g, i, p) { press(w, g + '-case', i); press(w, g + '-pick', p); }
function open(g, edit) { const w = H.mount(edit); press(w, 'mode', g); return w; }
const done = (w) => Array.from(new Set(w.calls)).sort(), TASKS = { parts: ['parts'], pull: ['extend', 'flex'], health: ['health'] };
let cache;
function states() {
  if (cache) return cache; cache = [];
  GAMES.forEach((g) => OK[g].forEach((p, i) => {
    const w = open(g), snap = (after) => cache.push({ g, i, after, svg: w.svg(), vi: w.says('vi') + ' | ' + H.svgWords(w.svg(), 'vi'), en: w.says('en') + ' | ' + H.svgWords(w.svg(), 'en') });
    press(w, g + '-case', i); snap(false); press(w, g + '-pick', p); snap(true);
  }));
  return cache;
}
test('old model functions stay for the shared tests', () => {
  assert.deepEqual(Array.from(M.parts()), ['head', 'trunk', 'limbs']); assert.equal(M.armState('flex').biceps, 'contracted'); assert.equal(M.armState('extend').triceps, 'contracted');
  assert.equal(M.boneHealth('osteoporosis').density, 'low'); assert.equal(M.postureRisk('slouch').risk, 'scoliosis', 'code name kept for tests/b8-cum4-bosung.test.js, never shown');
});
test('widget: right answers and their places', () => {
  GAMES.forEach((g) => {
    LIST[g].forEach((c) => { assert.equal(c.result, ANSWER[g][c.id], c.id); assert.equal(new Set(c.order).size, 3); });
    assert.deepEqual(Array.from(LIST[g], (c) => c.order.indexOf(c.result)), OK[g]);
  });
  M.PULL.forEach((c) => { const say = c.say.vi; assert.equal(/gập/.test(say), c.move === 'bend', c.id); assert.equal(/duỗi/.test(say), c.move === 'straight', c.id); });
});
test('widget: before the guess no muscle is marked; after it the pull lies on the side the bone turns to', () => {
  states().filter((s) => s.g === 'pull').forEach((s) => {
    const c = M.PULL[s.i], red = (s.svg.match(/#ef4444/g) || []).length, pulls = (s.svg.match(/class="pull"/g) || []).length;
    if (!s.after) { assert.equal(red + pulls, 0, c.id); assert.match(s.svg, /class="turn"/); return; }
    assert.equal(pulls, c.result === 'both' ? 2 : 1, c.id); assert.equal(red, pulls, c.id);
    if (c.joint === 'finger') return;
    /* y grows downwards: a bone lifted towards the front turns to a smaller angle */
    assert.equal(c.result, c.to < c.from ? 'front' : c.to > c.from ? 'back' : 'both', c.id);
    const g = M.sideJoint(c.joint, c.to, ''), d = [Math.cos(c.to * Math.PI / 180), Math.sin(c.to * Math.PI / 180)];
    assert.ok(far(Array.from(g.F), Array.from(g.J), [g.J[0] + d[0] * 80, g.J[1] + d[1] * 80]) <= 9.5, 'front muscle ends on the bone');
    assert.ok(far(Array.from(g.B), [g.J[0] - d[0] * 24, g.J[1] - d[1] * 24], [g.J[0] + d[0] * 80, g.J[1] + d[1] * 80]) <= 9.5, 'back muscle ends on the bone');
  });
});
test('widget: nothing done and no result before the guess', () => {
  GAMES.forEach((g) => { const w = open(g); LIST[g].forEach((c, i) => {
    press(w, g + '-case', i); assert.doesNotMatch(w.says('vi'), /Đúng\./); assert.ok(!w.says('vi').includes(c.why.vi));
    if (g !== 'pull') { assert.match(w.svg(), />\?</); assert.doesNotMatch(w.svg(), /class="(?:bone|end|muscle)"|#b91c1c/); }
  }); assert.deepEqual(w.calls, []); });
});
test('widget: doing what the task texts say completes them, no sooner', () => {
  const g4 = { parts: 'parts', flex: 'pull', extend: 'pull', health: 'health' };
  S.explore.tasks.forEach((t) => ['vi', 'en'].forEach((l) => assert.ok(t.text[l].includes('**' + find(H.mount(), 'mode', g4[t.id]).text(l) + '**'), t.id)));
  ['parts', 'health'].forEach((g) => {
    const w = open(g); [0, 1, 2].forEach((i) => play(w, g, i, OK[g][i])); play(w, g, 0, OK[g][0]); assert.deepEqual(w.calls, [], 'the same one does not count twice');
    play(w, g, 3, OK[g][3]); assert.deepEqual(done(w), [g]);
  });
  const at = (id) => M.PULL.findIndex((c) => c.id === id), w = open('pull'), go = (id) => play(w, 'pull', at(id), OK.pull[at(id)]);
  ['step', 'bag', 'toes'].forEach(go); assert.deepEqual(w.calls, []); go('firm'); assert.deepEqual(done(w), ['flex']);
  go('door'); assert.deepEqual(done(w), ['flex']); go('up'); assert.deepEqual(done(w), ['extend', 'flex']);
});
test('widget: a wrong guess is explained, waits for a new right one, never gets stuck', () => {
  GAMES.forEach((g) => {
    const w = open(g), ok = OK[g], bad = (i) => (ok[i] + 1) % 3;
    play(w, g, 0, bad(0)); assert.match(w.says('vi'), /Chưa đúng/); press(w, g + '-pick', ok[0]); assert.match(w.says('vi'), /để sau/);
    play(w, g, 1, ok[1]); assert.match(w.says('vi'), /đã mở lại/); assert.equal(find(w, g + '-case', 0).getAttribute('data-mark'), '');
    const x = open(g); ok.forEach((_, i) => play(x, g, i, bad(i)));
    assert.match(x.says('vi'), /thử lại các câu còn lại/); assert.deepEqual(x.calls, []);
    ok.forEach((p, i) => play(x, g, i, p)); assert.deepEqual(done(x), TASKS[g]);
  });
});
test('widget: pressing without thinking finishes nothing', () => {
  GAMES.forEach((g) => {
    [[0], [1], [2], [0, 1, 2], [2, 1, 0]].forEach((b) => { const w = open(g); OK[g].forEach((_, i) => play(w, g, i, b[i % b.length])); assert.deepEqual(w.calls, [], g + ' ' + b); });
    [[0, 1, 2], [2, 1, 0]].forEach((all) => { const w = open(g); OK[g].forEach((_, i) => { press(w, g + '-case', i); all.forEach((p) => press(w, g + '-pick', p)); }); assert.deepEqual(w.calls, []); });
    Array.from(LIST[g][0].order).forEach((k) => { const w = open(g); LIST[g].forEach((c, i) => play(w, g, i, c.order.indexOf(k))); assert.deepEqual(w.calls, [], g + ' always ' + k); });
  });
});
test('widget: no simple rhythm of places (fixed step, alternating, to and fro) reaches the target', () => {
  const most = (a, n) => { const P = [], fro = [...Array(n).keys(), ...Array.from({ length: n - 2 }, (_, i) => n - 2 - i)];
    for (let s = 0; s < n; s++) for (let d = 0; d < n; d++) { P.push(a.map((_, i) => (s + d * i) % n)); P.push(a.map((_, i) => (i % 2 ? d : s))); }
    fro.forEach((_, s) => P.push(a.map((_, i) => fro[(s + i) % fro.length])));
    return Math.max(...P.map((p) => p.filter((v, i) => v === a[i]).length)); };
  GAMES.forEach((g) => assert.ok(most(OK[g], 3) < M.NEED, g)); assert.equal(new Set(GAMES.map((g) => OK[g].join(''))).size, 3); assert.ok(most([1, 0, 2, 1, 0, 2], 3) >= 4, 'negative');
});
test('widget: buttons are made once and named in both languages; negatives: a file that never locks, a dead event name', () => {
  let w = open('parts'); const before = w.buttons();
  GAMES.forEach((g) => { press(w, 'mode', g); OK[g].forEach((p, i) => play(w, g, i, p)); });
  w.buttons().forEach((b, i) => { assert.equal(b, before[i]); assert.match(b.getAttribute('aria-pressed'), /^(true|false)$/); assert.match(b.parentNode.getAttribute('aria-label'), /.+ \/ .+/); });
  assert.deepEqual(done(w), ['extend', 'flex', 'health', 'parts']);
  w = open('parts', (s) => s.replace('lock[id] = true;', '')); OK.parts.forEach((_, i) => { press(w, 'parts-case', i); [0, 1, 2].forEach((p) => press(w, 'parts-pick', p)); }); assert.ok(w.calls.length);
  w = H.mount((s) => s.replace(/onclick:/g, 'onClick:')); OK.parts.forEach((p, i) => play(w, 'parts', i, p)); assert.deepEqual(w.calls, []);
});

test('rule 91: every drawn figure and widget picture', () => {
  H.rule91Negatives(); H.allSvgs(S).filter((f) => !/<image/.test(f[1])).forEach((f) => H.checkRule91Svg(f[1], f[0]));
  states().forEach((s) => H.checkRule91Svg(s.svg, 'widget ' + s.g + ' ' + s.i));
});

/* ===== Words ===== */
test('right places, balance, limits, nothing seen before its question', () => {
  H.checkQuestions(lesson, PLACES); H.checkBalance(lesson); H.checkSeenBefore(lesson, states(), 'b8-mv-a2');
  assert.deepEqual(Q['b8-mv-a1'].options.map((o) => !!o.correct), [true, true, true, false]);
});
test('facts that later questions ask for are not said before them', () => {
  const st = states(), text = (l, upTo) => {
    const parts = [S.hook, S.explore, ...S.why.blocks, S.summary, ...S.practice.questions, ...S.apply.questions], out = [st.map((s) => s[l]).join(' | ')];
    for (const p of parts) { if (p.id === upTo || (p.question && p.question.id === upTo)) break; out.push(words(p, l)); }
    return out.join(' | ');
  };
  const NO = {
    'b8-mv-c1': { vi: /giòn|nứt gãy/i, en: /brittle/i }, 'b8-mv-c2': { vi: /đùi[^.;|"]*cẳng chân|đầu gối[^.;|"]*duỗi/i, en: /thigh[^.;|"]*lower leg/i },
    'b8-mv-p1': { vi: /xương (sọ não|sườn|đùi)[^.;|"]*thuộc/i, en: /(cranium|femur|ribs?)\b[^.;|"]*(belong|trunk|limb)/i }, 'b8-mv-p2': { vi: /gân gót/i, en: /heel tendon/i },
    'b8-mv-whatif-cast-joint': { vi: /không gập duỗi/i, en: /cast holds/i }, 'b8-mv-p6': { vi: /vách/i, en: /bone walls/i }, 'b8-mv-a3': { vi: /không nắn|115/i, en: /do not pull|115/i }
  };
  Object.keys(NO).forEach((id) => ['vi', 'en'].forEach((l) => { assert.doesNotMatch(text(l, id), NO[id][l], id); assert.match(words(Q[id], l), NO[id][l], 'negative: ' + id); }));
});
test('feedback: a wrong option never states the right one; a right one does not open with praise', () => {
  Object.keys(Q).filter((id) => Q[id].options).forEach((id) => Q[id].options.forEach((o) => ['vi', 'en'].forEach((l) => {
    if (o.correct) assert.doesNotMatch(o.feedback[l], /^(Đúng|Chính xác|Chuẩn|Right|Correct|Exact|Spot)/, id);
    else if (Q[id].type === 'mcq') assert.ok(!H.plain(o.feedback[l]).includes(H.plain(H.right(Q[id], l))), id);
  })));
  const wrong = (id) => Q[id].options.filter((o) => !o.correct).map((o) => o.feedback.vi + ' ' + o.feedback.en).join(' ');
  assert.doesNotMatch(wrong('b8-mv-p3'), /mềm|soft/i); assert.doesNotMatch(wrong('b8-mv-p4'), /cơ [^.]*kéo|muscle/i); assert.doesNotMatch(wrong('b8-mv-a2'), /thần kinh|lệnh|nerve|signal/i);
  assert.doesNotMatch(Q['b8-mv-p5'].wrongFeedback.vi + Q['b8-mv-p5'].wrongFeedback.en, /→/);
});
