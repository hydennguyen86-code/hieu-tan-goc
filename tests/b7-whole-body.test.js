/* Pure model + drawings (read from the SVG strings) + structure for b7-whole-body.
 * Vietnamese wording is NOT checked (only non-empty). Figures are found by position, id or `en`.
 * Sources of the science claims: docs/spec-lop7/b7-whole-body.md (SGK in 99, 100, 120, 132, 173, 174). */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const { KL } = load({ lessons: ['b7-whole-body'] });
const W = KL.widgets['b7-whole-body/organ-team'];
const M = W.model;
const D = M.draw;
const lesson = KL.lessons['b7-whole-body'];
const steps = lesson.steps;
const blocks = steps.why.blocks;
const chains = blocks.filter((b) => b.type === 'chain');
const callouts = blocks.filter((b) => b.type === 'callout');
const checks = blocks.filter((b) => b.type === 'check').map((b) => b.question);
const practice = steps.practice.questions;
const apply = steps.apply.questions;
const scored = [].concat(practice, apply, checks);

const same = (a, b, msg) => assert.deepStrictEqual(JSON.parse(JSON.stringify(a)), JSON.parse(JSON.stringify(b)), msg);
const bi = (x, where) => { assert.ok(x && typeof x.vi === 'string' && x.vi.trim() && typeof x.en === 'string' && x.en.trim(), where + ' is bilingual'); };
const VN = /[àáảãạăằắẳẵặâầấẩẫậèéẻẽẹêềếểễệìíỉĩịòóỏõọôồốổỗộơờớởỡợùúủũụưừứửữựỳýỷỹỵđ]/i;
const words = (s) => s.replace(/\*\*/g, '').split(/\s+/).filter(Boolean).length;

/* ---------- reading SVG strings ---------- */
const svgOf = (x) => { assert.equal(typeof x.svg, 'string', 'has an svg'); return x.svg; };
const count = (s, re) => (s.match(re) || []).length;
const ARROW = /<path d="M(-?[\d.]+),(-?[\d.]+) L(-?[\d.]+),(-?[\d.]+) M-?[\d.]+,-?[\d.]+ L-?[\d.]+,-?[\d.]+ L-?[\d.]+,-?[\d.]+"/g;
const arrowsOf = (s) => [...s.matchAll(ARROW)].map((r) => ({ x1: +r[1], y1: +r[2], x2: +r[3], y2: +r[4] }));
const viTexts = (s) => [...s.matchAll(/<text class="vi"[^>]*font-size="([\d.]+)"[^>]*>([^<]*)<\/text>/g)].map((r) => ({ size: +r[1], t: r[2] }));
const plainTexts = (s) => [...s.matchAll(/<text(?![^>]*class=)[^>]*font-size="([\d.]+)"[^>]*>([^<]*)<\/text>/g)].map((r) => ({ size: +r[1], t: r[2] }));
const allSizes = (s) => [...s.matchAll(/<text[^>]*font-size="([\d.]+)"/g)].map((r) => +r[1]);
const dropsDrawn = (s) => count(s, /q7,10 0,15 q-7,-5 0,-15 Z/g);       /* dropHeap */
const skinDrops = (s) => count(s, /q5,8 0,12 q-5,-4 0,-12 Z/g);         /* skin tile */
const heatWaves = (s) => count(s, /q-9,-14 0,-26 q9,-12 0,-24/g);
const urineCups = (s) => count(s, /Z" fill="none" stroke="#7c3aed"/g);
const cellsFull = (s) => count(s, /fill="#bae6fd"/g);
const cellsPale = (s) => count(s, /fill="#e0f2fe"/g);
const beatRings = (s) => count(s, /<circle cx="0" cy="0" r="[\d.]+" fill="none" stroke="#dc2626"/g);
const fishOf = (s) => count(s, /<ellipse cx="0" cy="0" rx="34" ry="20"/g);

/* ======================= 1. the pure model ======================= */
test('model: the three activity levels and their four illustrative numbers', () => {
  same(M.LEVELS, ['rest', 'walk', 'run']);
  same(['rest', 'walk', 'run'].map((l) => M.breaths(l)), [18, 25, 40]);
  same(['rest', 'walk', 'run'].map((l) => M.heart(l)), [80, 110, 160]);
  same(['rest', 'walk', 'run'].map((l) => M.sweatDrops(l)), [0, 6, 14]);
  same(['rest', 'walk', 'run'].map((l) => M.urine(l)), [40, 24, 8]);
  /* every number moves away from the resting value when the body works, and monotonic */
  M.ORGANS.forEach((o) => {
    const v = M.LEVELS.map((l) => M.valueOf(l, o.id));
    assert.ok(v[2] !== v[0], o.id + ' changes between rest and run');
    assert.ok(v[0] > v[1] && v[1] > v[2] || v[0] < v[1] && v[1] < v[2], o.id + ' is monotonic: ' + v.join(','));
  });
});

test('model: lungs, heart and skin go up while the kidneys go down', () => {
  assert.equal(M.rising('run', 'lungs'), true);
  assert.equal(M.rising('run', 'heart'), true);
  assert.equal(M.rising('run', 'skin'), true);
  assert.equal(M.rising('run', 'kidney'), false, 'the kidneys make LESS urine: the body saves water');
  assert.equal(M.changedFromRest('rest'), 0);
  assert.equal(M.changedFromRest('run'), 4, 'all four organs answer');
});

test('model: the urine cups multiply out to the printed millilitres', () => {
  M.LEVELS.forEach((l) => assert.equal(M.cups(l) * M.cupMl(), M.urine(l), l + ': cups x size = mL'));
  assert.ok(M.cups('run') < M.cups('rest'), 'fewer cups when running');
});

test('model: the drawn sweat drops and heat waves are counted, not decorative', () => {
  assert.equal(M.drawnDrops('rest'), 0);
  assert.equal(M.drawnDrops('walk'), 6);
  assert.equal(M.drawnDrops('run'), 10, 'capped at ten so the picture stays readable');
  assert.ok(M.drawnDrops('run') <= M.sweatDrops('run'));
  same(['rest', 'walk', 'run'].map((l) => M.heat(l)), [0, 2, 5]);
});

test('model: every organ has a reason for every level, in both languages', () => {
  M.ORGANS.forEach((o) => M.LEVELS.forEach((l) => {
    const w = M.why(l, o.id);
    bi(w, o.id + '/' + l);
    assert.ok(words(w.vi) <= 34, o.id + '/' + l + ' reason is short');
  }));
  assert.equal(M.why('run', 'skin').vi.includes('QUAN TRỌNG'), true, 'sweat is important, not spare water');
  assert.equal(M.why('run', 'heart').vi.includes('người đưa thư'), true, 'blood is the messenger');
});

test('model: the five-link cause -> effect chain has exactly one right order', () => {
  same(M.STEPS.map((s) => s.id), ['cell', 'need', 'blood', 'answer', 'cool']);
  assert.equal(M.checkOrder(M.STEPS.map((s) => s.id)).ok, true);
  assert.equal(M.checkOrder([]).ok, false);
  assert.equal(M.checkOrder(M.STEPS.map((s) => s.id).reverse()).ok, false);
  const wrong = M.checkOrder(['cell', 'blood']);
  assert.equal(wrong.ok, false);
  assert.equal(wrong.wrongIndex, 1, 'the blood cannot change before the cells need more oxygen');
  assert.ok(wrong.text.vi.includes('Ô số 2'), 'feedback names the place that is wrong');
  const part = M.checkOrder(['cell', 'need', 'blood']);
  assert.equal(part.ok, false);
  assert.ok(part.text.vi.includes('3/5'), 'partial order says how far it got');
  /* feedback never gives the answer away: no card words of the step that belongs there */
  [wrong, part].forEach((r) => M.STEPS.forEach((sp) => {
    assert.ok(!r.text.vi.includes(sp.text.vi) && !r.text.vi.includes(sp.short.vi), 'feedback leaks the card ' + sp.id);
    assert.ok(!r.text.en.includes(sp.text.en) && !r.text.en.includes(sp.short.en), 'English feedback leaks the card ' + sp.id);
  }));
  assert.ok(!/Đúng ra|Tiếp theo|should be|Next:/.test(JSON.stringify([wrong, part])), 'no "next card" wording');
  assert.equal(M.stepAt(4).id, 'cool');
  assert.equal(M.stepAt(9), null);
  assert.equal(M.stepOf, undefined, 'only the documented helpers exist');
});

test('model: the chain runs muscle -> cells -> blood (inner stimulus) -> lungs and heart together -> skin/kidneys', () => {
  const txt = M.STEPS.map((s) => s.text.vi).join(' ');
  ['Cơ chân', 'Tế bào cơ', 'Máu', 'Phổi', 'tim', 'Da', 'thận'].forEach((w) => assert.ok(txt.includes(w), 'chain names ' + w));
  assert.ok(txt.includes('carbon dioxide') && txt.includes('oxygen'), 'the gases are named (SGK terms)');
  assert.ok(M.stepAt(2).text.vi.includes('kích thích'), 'blood rich in carbon dioxide is named as a stimulus from inside (Hình 42.1)');
  const both = M.stepAt(3).text.vi;
  assert.ok(both.includes('Phổi') && both.includes('tim') && both.includes('cùng lúc'), 'lungs and heart answer at the same time, on one card');
  assert.ok(M.stepAt(4).text.vi.includes('mồ hôi') && M.stepAt(4).text.vi.includes('nước tiểu'), 'the kidneys save water after sweating');
});

test('model: the card row is a fixed shuffle that never spells the answer', () => {
  const pool = M.pool(), ans = M.STEPS.map((s) => s.id);
  same(pool.slice().sort(), ans.slice().sort(), 'every card is offered once');
  assert.notDeepEqual(pool, ans, 'cards are not in the answer order');
  assert.notDeepEqual(pool, ans.slice().reverse(), 'cards are not the answer reversed');
  same(M.pool(), pool, 'the order is fixed');
  const src = require('fs').readFileSync(require('path').join(__dirname, '..', 'lessons', 'b7-whole-body', 'widgets.js'), 'utf8');
  const scene = src.slice(src.indexOf('function chainScene'), src.indexOf('function drawList'));
  assert.ok(!/STEPS\[i\]\.(short|text)/.test(scene), 'the empty boxes show only their number, not the card that belongs there');
});

/* ======================= 2. drawings count what the words say ======================= */
test('drawings: dropHeap, heat and the organ tiles draw exactly the counted objects', () => {
  [0, 1, 4, 6, 10].forEach((k) => assert.equal(dropsDrawn(D.dropHeap(200, 100, 160, k)), k, k + ' drops in the heap'));
  [0, 2, 5].forEach((k) => assert.equal(heatWaves(D.heat(200, 150, k)), k, k + ' heat waves'));
  [0, 1, 3, 6].forEach((k) => assert.equal(skinDrops(D.skin(k)), k, k + ' drops on the skin tile'));
  [1, 3, 5].forEach((k) => assert.equal(urineCups(D.kidney(k)), k, k + ' urine cups beside the kidney'));
  [1, 2, 3].forEach((k) => assert.equal(beatRings(D.heart(k)), k, k + ' beat rings round the heart'));
  [1, 2, 3].forEach((k) => assert.equal(count(D.lungs(k), /q7,10/g) + count(D.lungs(k), /M-46/g), k, k + ' air streams into the lungs'));
});

test('drawings: the child changes pose with the activity level', () => {
  const rest = D.person(100, 150, 1, 'rest');
  const run = D.person(100, 150, 1, 'run');
  assert.ok(rest.includes('stroke="#64748b"'), 'resting child sits on a stool');
  assert.ok(!run.includes('stroke="#64748b"'), 'running child has no stool');
  assert.notEqual(rest, run);
});

/* ======================= 3. the lesson figures ======================= */
test('every why-step picture keeps the grade 7 picture-first limits', () => {
  assert.ok(chains.length >= 3, 'at least three reasoning chains');
  chains.forEach((c, i) => {
    assert.ok(c.items.length >= 2 && c.items.length <= 6, 'chain ' + i + ' has 2-6 links');
    c.items.forEach((it, k) => {
      assert.ok(it.svg && it.alt && it.text, 'chain ' + i + '.' + k + ' is a picture card');
      bi(it.text, 'chain ' + i + '.' + k + ' text');
      bi(it.alt, 'chain ' + i + '.' + k + ' alt');
      assert.ok(words(it.text.vi) <= 24, 'chain ' + i + '.' + k + ' <= 24 words');
      assert.ok(!VN.test(it.text.en), 'chain ' + i + '.' + k + ' english is plain');
    });
  });
});

test('the four myths the lesson must break are all present in step 3', () => {
  const myths = callouts.filter((c) => c.kind === 'myth').map((c) => c.text.vi).join(' ');
  assert.ok(myths.includes('kích thích từ bên ngoài') && myths.includes('bên trong'), 'myth: organs change pace only on an outside stimulus');
  assert.ok(!/máu đầy khí thải tự|Chỉ có não ra lệnh/.test(myths), 'no claim that the blood acts on the lungs without the body\'s control');
  assert.ok(myths.includes('vui'), 'myth: the heart races from being happy');
  assert.ok(myths.includes('nước thừa'), 'myth: sweat is just spare water');
  assert.ok(myths.includes('cộng lại'), 'myth: the body is parts added up');
  assert.ok(callouts.some((c) => c.kind === 'model' && c.text.vi.includes('minh hoạ')), 'the illustrative numbers are flagged as a model');
  assert.ok(callouts.some((c) => c.kind === 'tip'), 'there is a safety tip about drinking water');
});

test('organ-coordination arrows are one-way, because SGK draws the chain in one direction', () => {
  const chainA = chains[0];
  chainA.items.forEach((it, k) => {
    const s = svgOf(it);
    assert.ok(arrowsOf(s).length >= 1, 'link ' + k + ' shows at least one arrow');
    arrowsOf(s).forEach((a) => assert.ok(a.x1 !== a.x2 || a.y1 !== a.y2, 'link ' + k + ': no zero-length arrow'));
    /* KL.svg.arrow is the only thing that writes stroke-linejoin="round", and it puts one head at the far end */
    assert.equal(count(s, /stroke-linejoin="round"/g), arrowsOf(s).length, 'link ' + k + ': every arrow has a single head');
  });
});

test('the cell chain draws whole cells and the division count is real', () => {
  const chainB = chains[1];
  const one = svgOf(chainB.items[0]);
  assert.equal(cellsFull(one) + count(one, /fill="#bae6fd"/g), 0, 'tier diagram uses boxes, not cells');
  const div = svgOf(chainB.items[2]);
  assert.equal(cellsFull(div), 7, '1 + 2 + 4 cells are drawn, and they match the words');
  assert.equal(fishOf(svgOf(chainB.items[2])), 0);
});

test('the broken-organ chain: a fish, four pale cells, eight sweat drops', () => {
  const chainC = chains[2];
  const clean = svgOf(chainC.items[0]);
  const dirty = svgOf(chainC.items[1]);
  assert.equal(fishOf(clean), 1, 'one clean fish');
  assert.equal(fishOf(dirty), 1, 'one muddy fish');
  assert.ok(dirty.includes('fill="#94a3b8"'), 'the muddy fish is drawn pale grey');
  assert.equal(cellsPale(dirty), 4, 'four pale cells: every cell goes short of oxygen');
  assert.equal(count(dirty, /fill="#78350f"/g), 5, 'five mud clumps on the gills');
  const dry = svgOf(chainC.items[2]);
  assert.equal(dropsDrawn(dry), 8, 'eight sweat drops drawn');
  assert.equal(beatRings(dry), 3, 'the heart is drawn at its fast rate');
  assert.equal(urineCups(dry), 0, 'the thirst picture uses a glass, not cups');
});

test('every Vietnamese label inside a 400-wide figure is at least size 22', () => {
  const figs = [].concat(
    steps.hook.figure, steps.summary.figure, steps.apply.figure,
    blocks.filter((b) => b.type === 'figure'),
    chains.flatMap((c) => c.items),
    steps.summary.keyPoints,
    scored.map((q) => q.figure).filter(Boolean),
    steps.review.cards.map((c) => c.figure).filter(Boolean)
  );
  assert.ok(figs.length > 20, 'there are plenty of pictures to check');
  figs.forEach((f, i) => {
    const s = svgOf(f);
    assert.ok(/^<svg viewBox="0 0 400 \d+"/.test(s), 'figure ' + i + ' uses the 400-wide frame');
    const small = viTexts(s).filter((t) => t.size < 22).concat(plainTexts(s).filter((t) => t.size < 22));
    assert.deepEqual(small, [], 'figure ' + i + ' has labels smaller than 22: ' + JSON.stringify(small));
  });
});

test('the hook asks about the four organs that change while running', () => {
  const s = svgOf(steps.hook.figure);
  ['Phổi?', 'Tim?', 'Da?', 'Thận?'].forEach((w) => assert.ok(s.includes(w), 'hook shows ' + w));
  assert.equal(dropsDrawn(s), 4, 'four sweat drops on the ground');
  assert.equal(s.includes('Lungs?') && s.includes('Kidneys?'), true, 'hook tiles are bilingual');
});

test('the summary map holds the whole lesson in one picture', () => {
  const s = svgOf(steps.summary.figure);
  ['Môi trường', 'Cơ thể', 'Tế bào', 'Phổi', 'Tim', 'Da', 'Thận', 'Trao đổi chất', 'Sinh trưởng', 'Cảm ứng', 'Sinh sản']
    .forEach((w) => assert.ok(s.includes(w), 'map labels ' + w));
  assert.ok(arrowsOf(s).length >= 5, 'the four tiers are joined by arrows');
  assert.ok(/[4-9]\d\d/.test(s.match(/viewBox="0 0 400 (\d+)"/)[1]), 'the map is taller than a card, as it stacks four tiers');
});

test('key points are picture cards with short lines, six of them', () => {
  const kp = steps.summary.keyPoints;
  assert.ok(kp.length >= 3 && kp.length <= 6);
  kp.forEach((k, i) => {
    svgOf(k); bi(k.text, 'keyPoint ' + i); bi(k.alt, 'keyPoint ' + i);
    assert.ok(words(k.text.vi) <= 14, 'keyPoint ' + i + ' <= 14 words: ' + k.text.vi);
  });
  const all = kp.map((k) => k.text.vi).join(' ');
  assert.ok(all.includes('phối hợp'), 'a point says organs cooperate');
  assert.ok(all.includes('Hỏng một cơ quan'), 'a point says one broken organ hurts the whole body');
});

/* ======================= 4. the widget frame is readable on a phone ======================= */
test('widget: labels drawn in its 640-wide frames are at least size 30', () => {
  const fs = require('fs'), path = require('path');
  const src = fs.readFileSync(path.join(__dirname, '..', 'lessons', 'b7-whole-body', 'widgets.js'), 'utf8');
  const tSizes = [...src.matchAll(/T\([^;]*?size: (\d+)/g)].map((m) => +m[1]);
  assert.ok(tSizes.length >= 3, 'the widget draws labels through T(): ' + tSizes.length);
  tSizes.forEach((n) => assert.ok(n >= 30, 'widget T() font-size ' + n + ' must be >= 30'));
  const literals = [...src.matchAll(/font-size="(\d+)"/g)].map((m) => +m[1]);
  assert.ok(literals.length >= 2, 'the widget also writes numbers straight into the svg');
  literals.forEach((n) => assert.ok(n >= 30, 'widget literal font-size ' + n + ' must be >= 30'));
  assert.ok(!/fetch\(|localStorage|XMLHttpRequest|setTimeout\(/.test(src), 'the widget runs locally, no network, no storage, no timers');
});

test('widget: organs and tiles stay in sync with the model', () => {
  same(M.ORGANS.map((o) => o.id), ['lungs', 'heart', 'skin', 'kidney']);
  M.ORGANS.forEach((o) => bi(o.name, o.id + ' name'));
  const kid = M.ORGANS.find((o) => o.id === 'kidney');
  assert.equal(kid.down, true);
  assert.equal(M.valueOf('run', 'nope'), 0);
  assert.equal(M.norm({ level: 'fly', step: 'x' }).level, 'rest', 'unknown level falls back to rest');
  assert.equal(M.norm({ level: 'run' }).step, 'grow');
});

/* ======================= 5. structure, questions, sources ======================= */
test('lesson skeleton matches SPEC section 3', () => {
  assert.equal(lesson.id, 'b7-whole-body');
  assert.equal(lesson.version, 6, "dot10 rewrote this lesson; 06/12 so do noi kien thuc (3); 10/12 anh AI (4); 11/12 nguon mo dot 3 (5)");
  assert.equal(lesson.owner, 'Qoder-dot10');
  assert.ok(lesson.summary.vi.length <= 160, 'hook summary fits one line');
  bi(lesson.summary, 'summary');
  assert.ok(lesson.terms.length >= 3 && lesson.terms.length <= 12, '3-12 terms');
  lesson.terms.forEach((t, i) => {
    assert.ok(t.vi && t.en, 'term ' + i);
    assert.ok(!VN.test(t.en), 'term ' + i + ' english: ' + t.en);
    if (t.note) bi(t.note, 'term ' + i + ' note');
  });
  assert.ok(blocks.length >= 3 && blocks.length <= 14, 'step 3 has 3-14 blocks');
  assert.ok(checks.length >= 1, 'step 3 has a check');
  ['hook', 'explore', 'why', 'summary', 'practice', 'apply', 'review'].forEach((k) => assert.ok(steps[k], k + ' exists'));
});

test('no invented video links: every video is a search', () => {
  assert.ok(lesson.videos.length >= 2 && lesson.videos.length <= 6);
  assert.ok(lesson.videos.some((v) => v.lang === 'vi') && lesson.videos.some((v) => v.lang === 'en'), 'vi + en videos');
  lesson.videos.forEach((v, i) => {
    require('./helpers').assertVideo(v);
    bi(v.title, 'video ' + i + ' title');
  });
});

test('practice and apply: right question mix, every option has feedback', () => {
  assert.ok(practice.length >= 4 && practice.length <= 8, '4-8 practice questions');
  const kinds = scored.map((q) => q.kind);
  assert.ok(kinds.includes('find-error') && kinds.includes('what-if'), 'find-error and what-if are present');
  assert.equal(kinds.filter((k) => k === 'compute').length, 0, 'no arithmetic was invented');
  assert.ok(kinds.includes('connect'), 'the lesson connects to its siblings');
  scored.forEach((q) => {
    assert.ok(q.id && q.type && q.kind, q.id + ' has id/type/kind');
    bi(q.prompt, q.id + ' prompt'); bi(q.explain, q.id + ' explain');
    (q.options || []).forEach((o, i) => {
      bi(o.text, q.id + ' option ' + i);
      assert.ok(o.feedback, q.id + ' option ' + i + ' has feedback');
      bi(o.feedback, q.id + ' option ' + i + ' feedback');
      if (o.correct) assert.ok(o.feedback.vi.length > 15, q.id + ' right answer explains why');
    });
    if (q.type === 'mcq') assert.equal(q.options.filter((o) => o.correct).length, 1, q.id + ' has one right answer');
    if (q.type === 'multi') assert.ok(q.options.filter((o) => o.correct).length >= 2 && q.options.filter((o) => !o.correct).length >= 1, q.id + ' multi mix');
  });
});

test('the order question is the reverse case (you stop running): true order, five links, no card copied from the widget', () => {
  const ord = practice.find((q) => q.type === 'order');
  assert.ok(ord, 'step 5 has an order question');
  assert.equal(ord.items.length, M.STEPS.length, 'five links, as many as in the game');
  same(ord.items.map((it) => it.text.en), [
    'You stop running and the leg muscles rest.',
    'With the muscles resting, their cells need less oxygen and give off less carbon dioxide.',
    'The blood picks up less carbon dioxide from the muscles, so its carbon dioxide gradually falls.',
    'The stimulus from the blood weakens, so breathing and heartbeat gradually slow.',
    'Breathing and heartbeat are back to their level before the run.'
  ], 'order items are written in the correct order');
  ord.items.forEach((it, i) => M.STEPS.forEach((st) => ['vi', 'en'].forEach((l) => {
    assert.notEqual(it.text[l], st.text[l], 'order item ' + i + ' repeats the widget card ' + st.id);
    assert.notEqual(it.text[l], st.short[l], 'order item ' + i + ' repeats the widget button ' + st.id);
  })));
  const pic = svgOf(ord.figure);
  assert.equal(arrowsOf(pic).length, 0, 'the picture has no arrow, so it does not give the order');
  ['Cơ', 'Máu', 'Phổi', 'Tim', '?'].forEach((w) => assert.ok(pic.includes('>' + w + '<'), 'the picture names ' + w));
  ord.items.forEach((it, i) => assert.ok(!VN.test(it.text.en), 'order item ' + i + ' english'));
  assert.ok(ord.wrongFeedback, 'order has wrongFeedback');
});

test('the classify question matches each running job to the organ that does it', () => {
  const cls = practice.find((q) => q.type === 'classify');
  same(cls.buckets.map((b) => b.id), ['lungs', 'heart', 'skin', 'kidney']);
  assert.ok(cls.items.length >= 4 && cls.items.length <= 8, '4-8 items');
  cls.items.forEach((it, i) => {
    assert.ok(M.ORGANS.some((o) => o.id === it.bucket), 'item ' + i + ' uses a real organ bucket');
    assert.ok(it.feedback, 'item ' + i + ' has feedback');
  });
  const byBucket = {};
  cls.items.forEach((it) => { byBucket[it.bucket] = (byBucket[it.bucket] || 0) + 1; });
  M.ORGANS.forEach((o) => assert.ok(byBucket[o.id] >= 1 && byBucket[o.id] <= 2, o.id + ' carries one or two jobs, not ' + byBucket[o.id]));
});

test('nothing from grade 8 anatomy slipped in', () => {
  const dump = JSON.stringify(lesson).toLowerCase();
  ['tiểu não', 'noradrenaline', 'adrenaline', 'vòng tuần hoàn', 'nephron', 'cầu thận', 'ống lượn',
    'hồng cầu', ' bạch cầu', 'tim bơm theo vòng', 'hormone', 'sheath', 'myelin'].forEach((w) => {
    assert.ok(!dump.includes(w), 'the lesson must not teach ' + w);
  });
});

test('the science stays inside what the grade 7 book says', () => {
  const dump = JSON.stringify(lesson.steps.why.blocks).toLowerCase();
  assert.ok(dump.includes('một thể thống nhất'), 'the body is one whole (Lesson 42 title)');
  assert.ok(dump.includes('mô') && dump.includes('hệ cơ quan'), 'cell - tissue - organ - system (in 173)');
  assert.ok(dump.includes('cơ sở') && dump.includes('điều khiển'), 'cell level is the base, body level steers (in 173)');
  assert.ok(dump.includes('béo phì'), 'the obesity box (in 174) is used');
  assert.ok(dump.includes('tách tế bào'), 'the book question about a cell taken out of the body (in 173)');
  const acts = blocks.filter((b) => b.type === 'figure').map((b) => b.caption.vi).join(' ');
  assert.ok(/cho vật chất, năng lượng/.test(acts) && /tác động trở lại/.test(acts), 'Hình 42.2: metabolism feeds the other activities and they act back (in 174)');
});

test('review cards: one idea each, a myth card and a cross-lesson card', () => {
  const cards = steps.review.cards;
  assert.ok(cards.length >= 5 && cards.length <= 10, '5-10 cards');
  const ids = new Set();
  cards.forEach((c) => {
    assert.ok(!ids.has(c.id), 'card id ' + c.id + ' unique'); ids.add(c.id);
    bi(c.front, c.id + ' front'); bi(c.back, c.id + ' back');
    assert.ok(words(c.back.vi) <= 34, c.id + ' back is at most two sentences');
    if (c.figure) svgOf(c.figure);
  });
  assert.ok(cards.some((c) => c.id.includes('myth')), 'a card fights a myth');
  assert.ok(cards.some((c) => c.id.includes('to-') || c.id.includes('metabolism')), 'a card links to another lesson');
});

test('links explain the sibling lessons', () => {
  const links = steps.summary.links;
  assert.ok(links.length >= 1);
  links.forEach((l) => {
    assert.ok(KL.nodes[l.lesson], l.lesson + ' is a real lesson id');
    bi(l.note, 'link to ' + l.lesson);
  });
  assert.ok(links.some((l) => l.lesson === 'b7-respiration'), 'the running scenario is credited to the cell respiration lesson');
  assert.ok(!links.some((l) => l.lesson === 'b7-water-nutrients'), 'urine and sweat are taught in b7-animal-exchange, not b7-water-nutrients');
  assert.ok(links.some((l) => l.lesson === 'b7-animal-exchange'), 'the sweat/urine link points at Bài 31');
  assert.ok(!/bài Trao đổi chất ở/.test(JSON.stringify(lesson)), 'no link to a lesson the app does not have');
});

test('step 2 tasks match the widget game and the widget is named after the lesson', () => {
  assert.equal(steps.explore.widget, 'b7-whole-body/organ-team');
  assert.ok(steps.explore.tasks.length >= 2 && steps.explore.tasks.length <= 5);
  steps.explore.tasks.forEach((t) => { bi(t.text, 'task ' + t.id); assert.ok(t.id, 'task has an id'); });
  assert.equal(typeof W, 'function', 'the widget factory is registered');
});

test('no Vietnamese diacritics leaked into any english string', () => {
  const seen = [];
  (function walk(o, path) {
    if (o === null || o === undefined) return;
    if (Array.isArray(o)) return o.forEach((v, i) => walk(v, path + '[' + i + ']'));
    if (typeof o === 'object') {
      if ('vi' in o && 'en' in o) { if (VN.test(o.en)) seen.push(path + ' :: ' + o.en); } else Object.keys(o).forEach((k) => walk(o[k], path + '.' + k));
    }
  })(lesson, 'lesson');
  assert.deepEqual(seen, [], 'english strings stay plain');
});

test('every question id and card id is unique across the lesson', () => {
  const ids = scored.map((q) => q.id).concat(steps.review.cards.map((c) => c.id));
  assert.equal(new Set(ids).size, ids.length, 'no repeated id');
});

test('question pictures do not print the answer, and the summary map colours match picB4', () => {
  const q = (id) => scored.find((x) => x.id === id);
  const fishQ = svgOf(q('p-fish').figure), sweatQ = svgOf(q('p-sweat').figure);
  ['thiếu', 'chết', 'lack', 'dies'].forEach((w) => assert.ok(!fishQ.includes(w), 'p-fish picture must not say ' + w));
  ['nhiệt', 'heat', 'giữ nước', 'save water'].forEach((w) => assert.ok(!sweatQ.includes(w), 'p-sweat picture must not say ' + w));
  const fishCard = svgOf(steps.review.cards.find((c) => c.id === 'r-fish').figure);
  assert.ok(fishQ.includes('>Weak heart<') && !fishQ.includes('#78350f'), 'p-fish: clean gills, weak heart (not the muddy gills taught in step 3)');
  assert.notEqual(fishQ, fishCard, 'p-fish no longer repeats the muddy-gill picture');
  assert.ok(!fishCard.includes('thiếu') && !fishCard.includes('chết'), 'the review card front does not show its own answer');
  /* picB4: green arrow body -> cell (steers), blue arrow cell -> body (base). In the map the body is above the cell. */
  const map = svgOf(steps.summary.figure);
  const vert = [...map.matchAll(/<path d="M(\d+),(\d+) L(\d+),(\d+) M[^"]*" fill="none" stroke="(#[0-9a-f]{6})"/g)]
    .map((r) => ({ x: +r[1], y1: +r[2], y2: +r[4], c: r[5] })).filter((a) => a.y1 >= 220 && a.y1 <= 270);
  assert.equal(vert.find((a) => a.y2 > a.y1).c, '#15803d', 'down (body -> cell, steers) is green');
  assert.equal(vert.find((a) => a.y2 < a.y1).c, '#2563eb', 'up (cell -> body, base) is blue');
});

/* ---------- nguồn mở đợt 3 (11/12/2026, tự soạn theo p-cell-out) ---------- */
test('nguồn mở đợt 3: a liver cell in a warm solution with nutrients and O2 lives on for a while; the picture asks, it does not answer', () => {
  const ids = practice.map((x) => x.id);
  assert.equal(ids[ids.indexOf('p-cell-out') + 1], 'b7-wb-whatif-cell-fed');
  assert.ok(practice.length <= 8);
  const q = practice.find((x) => x.id === 'b7-wb-whatif-cell-fed');
  assert.equal(q.kind, 'what-if');
  const right = q.options.filter((o) => o.correct);
  assert.equal(right.length, 1);
  assert.equal(right[0].text.en, 'Survives for a while longer, because it still receives nutrients and oxygen');
  const old = practice.find((x) => x.id === 'p-cell-out').options.find((o) => o.correct);
  assert.match(old.text.en, /soon dies/, 'the anchor question: without supply the cell dies');
  const s = q.figure.svg;
  assert.equal(cellsFull(s), 1, 'one cell drawn');
  assert.match(s, />\?</);
  assert.doesNotMatch(s, /song|sống|alive|chết|dies/i, 'no outcome written in the picture');
  viTexts(s).concat(plainTexts(s)).forEach((t) => assert.ok(t.size >= 22, t.t + ' size ' + t.size));
});

/* ================= Luật 91: cỡ chữ >= 18, W <= 400, vừa khung theo text-anchor, giãn dòng VI/EN; tính cả <g transform> lồng ================= */
function checkSvgTextBounds(svg, where) {
  const vb = svg.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/);
  assert.ok(vb, where + ': viewBox');
  const W = +vb[1], H = +vb[2];
  assert.ok(W <= 400, where + ': viewBox width ' + W + ' > 400');
  const attr = (a, k) => { const m = a.match(new RegExp('(?:^|\\s)' + k + '="([^"]*)"')); return m ? m[1] : null; };
  const num = (a, k, d) => { const v = attr(a, k); return v === null ? d : parseFloat(v); };
  /* walk the tags with a stack of transforms: x' = k*x + dx, y' = k*y + dy */
  const compose = (p, tr) => {
    let c = p;
    for (const m of (tr || '').matchAll(/(\w+)\(([^)]*)\)/g)) {
      const v = m[2].trim().split(/[\s,]+/).map(Number);
      if (m[1] === 'translate') c = { k: c.k, dx: c.dx + c.k * v[0], dy: c.dy + c.k * (v[1] || 0) };
      else if (m[1] === 'scale') { assert.ok(v.length < 2 || v[1] === v[0], where + ': uneven scale'); c = { k: c.k * v[0], dx: c.dx, dy: c.dy }; }
      else assert.fail(where + ': transform ' + m[1] + ' on a group or a text is not measured');
    }
    return c;
  };
  const stack = [{ k: 1, dx: 0, dy: 0, id: 0 }], rects = [], texts = [];
  let gid = 0;
  for (const m of svg.matchAll(/<g\b([^>]*)>|<\/g>|<rect\b([^>]*?)\/?>|<text\b([^>]*)>([\s\S]*?)<\/text>/g)) {
    const top = stack[stack.length - 1];
    if (m[0] === '</g>') { assert.ok(stack.length > 1, where + ': unbalanced </g>'); stack.pop(); }
    else if (m[1] !== undefined) stack.push(Object.assign(compose(top, attr(m[1], 'transform')), { id: ++gid }));
    else if (m[2] !== undefined) {
      const x = num(m[2], 'x', 0), y = num(m[2], 'y', 0);
      rects.push({ x: top.k * x + top.dx, y: top.k * y + top.dy, w: top.k * num(m[2], 'width', 0), h: top.k * num(m[2], 'height', 0) });
    } else {
      const c = compose(top, attr(m[3], 'transform'));
      const spans = [...m[4].matchAll(/<tspan\b[^>]*>([^<]*)<\/tspan>/g)].map((t) => t[1]);
      const lines = (spans.length ? spans : [m[4].replace(/<[^>]+>/g, '')])
        .map((t) => t.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&amp;/g, '&').trim());
      const txt = lines.reduce((a, b) => (b.length > a.length ? b : a), '');
      if (!txt) continue;
      const fs = c.k * num(m[3], 'font-size', 16), x = c.k * num(m[3], 'x', 0) + c.dx, y = c.k * num(m[3], 'y', 0) + c.dy;
      const wide = txt.length * 0.55 * fs, anchor = attr(m[3], 'text-anchor') || 'start';
      const left = anchor === 'middle' ? x - wide / 2 : anchor === 'end' ? x - wide : x;
      texts.push({ txt, fs, x, y, left, right: left + wide, g: top.id, cls: attr(m[3], 'class') || '' });
    }
  }
  assert.equal(stack.length, 1, where + ': unbalanced <g>');
  const boxes = rects.filter((r) => r.w > 24 && r.w < W * 0.96 && r.h >= 24);
  texts.forEach((t) => {
    const at = where + ' "' + t.txt + '" [' + t.left.toFixed(1) + ',' + t.right.toFixed(1) + ']';
    assert.ok(t.fs >= 18 - 1e-6, at + ' font-size ' + t.fs);
    assert.ok(t.left >= 2 && t.right <= W - 2, at + ' canvas overflow W=' + W);
    assert.ok(t.y - 0.8 * t.fs >= 0 && t.y + 0.25 * t.fs <= H, at + ' canvas overflow y=' + t.y + ' H=' + H);
    const box = boxes.filter((r) => t.x >= r.x && t.x <= r.x + r.w && t.y >= r.y && t.y <= r.y + r.h + 4)
      .sort((a, b) => a.w * a.h - b.w * b.h)[0];
    if (box) assert.ok(t.left >= box.x + 8 && t.right <= box.x + box.w - 8, at + ' box overflow in [' + box.x + ',' + (box.x + box.w) + ']');
    if (/\ben\b/.test(t.cls)) {
      const vi = texts.filter((v) => v.g === t.g && /\bvi\b/.test(v.cls)).pop();
      if (vi && Math.abs(vi.x - t.x) < 40) assert.ok(t.y - vi.y >= 1.1 * vi.fs - 1e-6, at + ' VI/EN gap ' + (t.y - vi.y) + ' < 1.1 x ' + vi.fs);
    }
  });
  /* no two labels on top of each other (0.72 of the size above the baseline, 0.1 below) */
  texts.forEach((a, i) => texts.slice(i + 1).forEach((b) => {
    const overX = Math.min(a.right, b.right) - Math.max(a.left, b.left);
    const overY = Math.min(a.y + 0.1 * a.fs, b.y + 0.1 * b.fs) - Math.max(a.y - 0.72 * a.fs, b.y - 0.72 * b.fs);
    assert.ok(overX <= 0 || overY <= 0, where + ' "' + a.txt + '" overlaps "' + b.txt + '"');
  }));
}

test('luật 91: chữ SVG >= 18, W <= 400, vừa khung theo text-anchor và giãn dòng VI/EN (+ các ca phủ định)', () => {
  const allFigs = [];
  (function walk(o, where) {
    if (!o || typeof o !== 'object') return;
    if (typeof o.svg === 'string') allFigs.push({ where, svg: o.svg });
    Object.keys(o).forEach((k) => walk(o[k], where + '.' + k));
  })(lesson, 'lesson');
  assert.ok(allFigs.length > 20);
  allFigs.forEach((f) => checkSvgTextBounds(f.svg, f.where));
  const wrap = (inner, w) => '<svg viewBox="0 0 ' + (w || 400) + ' 120">' + inner + '</svg>';
  const ok = '<rect x="100" y="20" width="200" height="70" rx="8"/><g class="bi-svg"><text class="vi" x="200" y="48" text-anchor="middle" font-size="22">Tế bào</text><text class="en" x="200" y="73" text-anchor="middle" font-size="18">Cell</text></g>';
  checkSvgTextBounds(wrap(ok), 'pos-ok');
  checkSvgTextBounds(wrap('<g transform="translate(20 10)"><g transform="scale(1)">' + ok + '</g></g>'), 'pos-nested');
  const bad = (svg, where, re) => assert.throws(() => checkSvgTextBounds(svg, where), re, where);
  bad(wrap('<rect x="100" y="20" width="120" height="60" rx="8"/><text x="160" y="56" text-anchor="middle" font-size="18">Chuỗi chữ rất dài vượt khung</text>'), 'neg-box-overflow', /box overflow/);
  bad(wrap('<rect x="20" y="20" width="180" height="60" rx="8"/><text x="190" y="56" text-anchor="middle" font-size="18">Chữ lệch mép</text>'), 'neg-middle-offcenter', /box overflow/);
  bad(wrap('<text x="396" y="56" text-anchor="middle" font-size="18">Tràn</text>'), 'neg-canvas', /canvas overflow/);
  bad(wrap(ok.replace('font-size="18"', 'font-size="14"')), 'neg-en-14', /font-size 14/);
  bad(wrap(ok, 640), 'neg-w-640', /width 640/);
  bad(wrap('<g transform="translate(150 0)"><g transform="translate(140 10) scale(1.2)"><text x="60" y="40" font-size="18">Tế bào</text></g></g>'), 'neg-nested-transform', /canvas overflow/);
  bad(wrap(ok.replace('y="73"', 'y="71"')), 'neg-gap', /VI\/EN gap/);
  bad(wrap(ok + '<text x="210" y="50" font-size="18">Mô</text>'), 'neg-overlap', /overlaps/);
});
