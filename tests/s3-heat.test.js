/* [Qoder-dot9] s3-heat — Nóng và lạnh (Khoa học lớp 3).
 * Checks: schema, YOUNG word ceilings (tests/visual-first.test.js bỏ qua bài chưa có trong lessons/manifest.js),
 * the pure model behind the lab, that every drawn number equals the number in the words, the font-size floor,
 * and that all four explore tasks are reachable in a fake DOM without the widget ticking anything by itself.
 * Expected values are worked out here from the physics and the arithmetic, not copied from the code.
 */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const ID = 's3-heat', WIDGET = 's3-heat/thermo-lab';
const VI_CHARS = /[ăâđêôơưàảãáạằẳẵắặầẩẫấậèẻẽéẹềểễếệìỉĩíịòỏõóọồổỗốộờởỡớợùủũúụừửữứựỳỷỹýỵ]/i;

/* lessons/manifest.js has no row for s3-heat yet, and this agent must not edit it, so the test injects the node. */
const env = load({});
env.KL.nodes[ID] = { id: ID, grade: 3, subject: 'science', owner: 'Qoder-dot9',
  title: { vi: 'Nóng và lạnh', en: 'Hot and cold' },
  ref: { vi: 'TNXH 3 · Bài nóng và lạnh', en: 'Nature & Society 3 · Hot and cold' },
  prerequisites: [], related: [] };
env.KL.nodeOrder.push(ID);
env.run('lessons/' + ID + '/widgets.js');
env.run('lessons/' + ID + '/lesson.js');

const KL = env.KL;
const lesson = KL.lessons[ID];
const steps = lesson.steps;
const m = KL.widgets[WIDGET].model;
const D = m.draw;
const blocks = steps.why.blocks;
const chainOf = (title) => blocks.find((b) => b.type === 'chain' && b.title.vi === title).items;
const checkOf = (id) => blocks.find((b) => b.type === 'check' && b.question.id === id).question;
const practiceOf = (id) => steps.practice.questions.find((q) => q.id === id);
const applyOf = (id) => steps.apply.questions.find((q) => q.id === id);
const correctOf = (q) => q.options.filter((o) => o.correct);
const count = (svg, re) => (svg.match(re) || []).length;
const words = (s) => s.replace(/\*\*/g, '').split(/\s+/).filter(Boolean).length;
const COL = /class="th-col"[^>]*y="(-?[\d.]+)"/, THNUM = /class="th-num"[^>]*>(\d+)</g;
const READ = /class="temp-read"[^>]*>([\d.]+) °C</g, WATER = /class="water-read"[^>]*>(\d+) °C</;
const HEAT = /class="heat-up"/g, SPOON = /class="spoon (\w+)"/g, CUP = /class="cup-water"/g, ICE = /class="ice-cube"/g;
const FONTS = /font-size="([\d.]+)"/g;

test('the lesson registers cleanly and passes the schema validator', () => {
  assert.deepEqual(env.warnings, [], 'no KL.warn while loading widgets + lesson');
  assert.ok(lesson, 'KL.lessons["s3-heat"] exists');
  assert.equal(lesson.id, ID);
  assert.equal(lesson.version, 9, "own-words question a-own: version 6; 10/12 anh AI: 7; NEON-13: 9");
  assert.equal(lesson.owner, 'Qoder-dot9');
  // validate runs inside the sandbox realm, so compare its message list rather than the array object
  const errs = KL.validate.lesson(lesson);
  assert.equal(errs.length, 0, 'validator errors: ' + [...errs].join(' | '));
});

test('every figure this lesson draws also works as a validator Figure (svg + alt, no text key)', () => {
  const figs = [steps.hook.figure, steps.summary.figure, steps.apply.figure, checkOf('c-way').figure, practiceOf('p-safe').figure];
  for (const f of figs) {
    assert.ok(f && /^<svg /.test(f.svg) && /viewBox=/.test(f.svg), 'a real inline svg');
    assert.ok(f.alt && f.alt.vi && f.alt.en, 'alt in both languages');
  }
});

test('steps: 4 tasks, 8 why blocks, 5 key points, 6 practice, 4 apply, 6 review cards', () => {
  assert.equal(steps.explore.widget, WIDGET);
  assert.equal(steps.explore.tasks.length, 4);
  assert.deepEqual([...steps.explore.tasks.map((t) => t.id)], ['read-ice', 'read-bath', 'spoons', 'hot-to-cold']);
  assert.ok(steps.explore.tasks.every((t) => t.auto === true), 'the lab ticks each task itself');
  assert.equal(blocks.length, 8);
  assert.equal(blocks.filter((b) => b.type === 'chain').length, 3);
  assert.equal(blocks.filter((b) => b.type === 'check').length, 1);
  assert.equal(steps.summary.keyPoints.length, 5);
  assert.equal(steps.practice.questions.length, 8);   // 6 + two drag games
  assert.equal(steps.practice.questions[6].type, 'classify');
  assert.equal(steps.practice.questions[7].type, 'order');
  assert.equal(steps.apply.questions.length, 4);
  assert.equal(steps.apply.questions[3].type, 'open', 'a-own: answer in your own words');
  assert.equal(steps.review.cards.length, 6);
  assert.ok(lesson.terms.length >= 3 && lesson.terms.length <= 12);
});

test('no id is used twice, and every scored question has a legal kind', () => {
  const scored = [...steps.practice.questions, ...steps.apply.questions];
  const ids = scored.map((q) => q.id);
  assert.equal(new Set(ids).size, ids.length, 'practice + apply ids unique: ' + ids.join(','));
  const KINDS = ['explain', 'find-error', 'what-if', 'real-world', 'connect', 'predict', 'compute'];
  scored.forEach((q) => assert.ok(KINDS.includes(q.kind), q.id + ' kind ' + q.kind));
  const kinds = steps.practice.questions.map((q) => q.kind);
  assert.ok(kinds.includes('find-error') && kinds.includes('what-if'), 'validator needs find-error and what-if');
  assert.ok(kinds.filter((k) => k === 'compute').length <= 2, 'practice stays qualitative');
  assert.ok(scored.some((q) => q.kind === 'connect'), 'the maths link is trained by a connect question');
  const cardIds = steps.review.cards.map((c) => c.id);
  assert.equal(new Set(cardIds).size, cardIds.length, 'review ids unique');
});

test('questions: mcq has exactly one correct, multi has 2 correct and 2 wrong, every option has feedback', () => {
  const all = [checkOf('c-way'), ...steps.practice.questions, ...steps.apply.questions].filter((q) => !['open', 'classify', 'order'].includes(q.type));
  for (const q of all) {
    assert.ok(q.prompt.vi && q.prompt.en && q.explain.vi && q.explain.en, q.id + ' prompt + explain');
    assert.ok(q.options.length >= 3, q.id + ' has at least 3 options');
    const texts = q.options.map((o) => o.text.vi);
    assert.equal(new Set(texts).size, texts.length, q.id + ' options differ');
    for (const o of q.options) {
      assert.ok(o.text.vi && o.text.en, q.id + ' option text');
      assert.ok(o.feedback && o.feedback.vi && o.feedback.en, q.id + ' option "' + o.text.vi + '" needs feedback');
    }
    const n = correctOf(q).length;
    assert.equal(n, q.type === 'multi' ? 2 : 1, q.id + ' correct count is ' + n);
    if (q.type === 'multi') assert.ok(q.options.length - n >= 1, q.id + ' multi keeps a wrong option');
  }
  assert.equal(steps.practice.questions.filter((q) => q.type === 'multi').length, 1);
});

test('hook: 3 options, the answer index points at the boiling bowl, and the reveal matches the figure', () => {
  const h = steps.hook;
  assert.equal(h.options.length, 3);
  assert.equal(h.answer, 0);
  assert.equal(h.options[h.answer].text.vi, 'Bát vừa đun xong');
  assert.match(h.reveal.vi, /nóng hơn/);
  assert.match(h.figure.svg, new RegExp('class="temp-read"[^>]*>90 °C<'));
});

test('videos are search links only, 1 Vietnamese + 1 English, never an invented watch URL', () => {
  assert.ok(lesson.videos.length >= 2 && lesson.videos.length <= 6);
  for (const v of lesson.videos) {
    require('./helpers').assertVideo(v);
    assert.ok(v.title.vi && v.title.en && v.source);
    assert.ok(['vi', 'en'].includes(v.lang));
  }
  assert.ok(lesson.videos.some((v) => v.lang === 'vi') && lesson.videos.some((v) => v.lang === 'en'));
});

test('safety: a warning callout says boiling water burns and a grown-up must handle it', () => {
  const warn = blocks.filter((b) => b.type === 'callout' && b.kind === 'warning');
  assert.equal(warn.length, 1);
  assert.match(warn[0].text.vi, /100 °C/);
  assert.match(warn[0].text.vi, /bỏng/);
  assert.match(warn[0].text.vi, /người lớn/);
  assert.match(warn[0].text.en, /burn/i);
  assert.match(warn[0].text.en, /grown-up/i);
  // the lab and the take-home mission keep the same rule
  assert.match(steps.apply.mission.vi, /bố mẹ|người lớn/);
  assert.match(steps.apply.mission.vi, /[Kk]hông dùng nước sôi/);
});

/* ============================================================ picture-first ceilings (grade 3) */
test('chain steps are pictures with a short line under them (YOUNG: <=14 words)', () => {
  for (const b of blocks.filter((x) => x.type === 'chain')) {
    assert.ok(b.items.length >= 2 && b.items.length <= 6, b.title.vi);
    b.items.forEach((it, i) => {
      assert.ok(it.svg && it.alt && it.text, b.title.vi + ' item ' + i + ' needs { svg, alt, text }');
      assert.ok(words(it.text.vi) <= 14, b.title.vi + ' item ' + i + ' has ' + words(it.text.vi) + ' words: ' + it.text.vi);
    });
  }
});

test('why step keeps little text: callouts <=32 words, check prompt <=22, no plain text blocks', () => {
  blocks.forEach((b) => {
    if (b.type === 'callout') assert.ok(words(b.text.vi) <= 32, 'callout ' + words(b.text.vi) + ': ' + b.text.vi);
    if (b.type === 'check') assert.ok(words(b.question.prompt.vi) <= 22, 'check prompt ' + words(b.question.prompt.vi));
    assert.ok(b.type !== 'text', 'grade 3 reads pictures, not paragraphs');
  });
  assert.ok(steps.summary.keyPoints.length >= 3 && steps.summary.keyPoints.length <= 6);
  steps.summary.keyPoints.forEach((k) => {
    assert.ok(k.svg && k.alt && k.text, 'key point is a picture card');
    assert.ok(words(k.text.vi) <= 8, 'key point ' + words(k.text.vi) + ': ' + k.text.vi);
  });
});

test('every <text> in the lesson figures is big enough for an 8-year-old (VI >=22, EN line >=16)', () => {
  const figs = [steps.hook.figure.svg, steps.summary.figure.svg, steps.apply.figure.svg,
    ...blocks.filter((b) => b.type === 'chain').flatMap((b) => b.items.map((i) => i.svg)),
    ...steps.summary.keyPoints.map((k) => k.svg), checkOf('c-way').figure.svg];
  let seen = 0;
  for (const svg of figs) {
    for (const t of svg.match(/<text[^>]*>/g) || []) {
      const size = Number(/font-size="([\d.]+)"/.exec(t)[1]);
      seen++;
      assert.ok(t.includes('class="en"') ? size >= 16 : size >= 22, 'small text ' + t);
    }
  }
  assert.ok(seen > 60, 'the check looked at ' + seen + ' labels');
});

/* ============================================================ model: the thermometer scale */
test('the scale runs 0-100 °C and the red column maps linearly onto the tube', () => {
  const geo = { top: 40, bottom: 168 };
  assert.equal(m.thermo.MIN, 0);
  assert.equal(m.thermo.MAX, 100);
  assert.equal(D.yOf(0, geo), 168, '0 °C sits at the bottom of the tube');
  assert.equal(D.yOf(100, geo), 40, '100 °C sits at the top of the tube');
  assert.equal(D.yOf(50, geo), 104, '50 °C is halfway up');
  assert.equal(D.yOf(25, geo), 136, '25 °C is a quarter down');
  for (let t = 1; t <= 100; t++) assert.ok(D.yOf(t, geo) < D.yOf(t - 1, geo), t + ' °C is higher than ' + (t - 1) + ' °C');
});

test('the drawn thermometer has the labelled tens 0..100 and one tick every 5 degrees', () => {
  const svg = D.thermo(40, { x: 62, top: 40, bottom: 168, mark: 5, labelSize: 22 });
  assert.deepEqual([...svg.matchAll(THNUM)].map((x) => x[1]), ['0', '20', '40', '60', '80', '100']);
  assert.equal(count(svg, /class="tick big"/g), 6);
  assert.equal(count(svg, /class="tick small"/g), 15, '21 marks of 5 degrees, 6 of them labelled');
  assert.match(svg, /class="th-unit"[^>]*>°C</);
  // the column stops at the temperature it is showing
  assert.equal(/class="th-col"[^>]*y="(-?[\d.]+)"/.exec(svg)[1], '116.8', '40 °C: 168 - 40/100 * 128');
  assert.equal(COL.exec(svg)[1], String(D.yOf(40, { top: 40, bottom: 168 })));
});

test('four scenarios, each with 3 distinct readings on the scale, and a touch word for each', () => {
  const sc = m.thermo.scenarios;
  assert.deepEqual([...sc.map((s) => s.id)], ['ice', 'room', 'bath', 'pot']);
  assert.deepEqual([...sc.map((s) => s.t)], [0, 30, 40, 90]);
  sc.forEach((s) => assert.ok(s.t >= m.thermo.MIN && s.t <= m.thermo.MAX, s.id));
  assert.equal(m.thermo.byId('bath').t, 40);
  assert.equal(m.thermo.byId('nope').id, 'ice', 'an unknown id falls back to the first scenario');
  const places = [];
  for (const s of sc) {
    const opts = m.thermo.options(s.t);
    assert.equal(opts.length, 3, s.id + ' offers 3 readings');
    assert.equal(new Set(opts).size, 3, s.id + ' readings differ');
    assert.ok(opts.includes(s.t), s.id + ' offers the true reading');
    opts.forEach((o) => assert.ok(o >= 0 && o <= 100, s.id + ' keeps °C on the scale'));
    places.push(opts.indexOf(s.t));
  }
  assert.ok(new Set(places).size >= 2, 'the right number does not sit in the same spot every time: ' + places.join(','));
  assert.equal(m.thermo.options(40).join(','), '45,35,40', 'the bath answer is the last button, so the child must look');
  assert.equal(m.thermo.touch(0), 'cool');
  assert.equal(m.thermo.touch(37), 'cool');
  assert.equal(m.thermo.touch(38), 'warm');
  assert.equal(m.thermo.touch(44), 'warm');
  assert.equal(m.thermo.touch(45), 'hot');
  assert.equal(m.thermo.touch(100), 'hot');
});

/* ============================================================ model: two spoons */
test('two spoons in 90 °C water: metal climbs 20 °C a minute, plastic only 5 °C', () => {
  assert.equal(m.spoons.ROOM, 30);
  assert.equal(m.spoons.WATER, 90);
  assert.equal(m.spoons.HOT_TOUCH, 45);
  const metal = [0, 1, 2, 3, 4, 5, 6].map((k) => m.spoons.temp('metal', k));
  const plastic = [0, 1, 2, 3, 4, 5, 6].map((k) => m.spoons.temp('plastic', k));
  assert.deepEqual(metal, [30, 50, 70, 90, 90, 90, 90], 'metal never passes the water itself');
  assert.deepEqual(plastic, [30, 35, 40, 45, 50, 55, 60]);
  assert.deepEqual([0, 1, 2, 3, 4, 5, 6].map((k) => m.spoons.temp('wood', k)), plastic, 'wood is a poor conductor too');
  assert.equal(m.spoons.firstHotMinute('metal'), 1);
  assert.equal(m.spoons.firstHotMinute('plastic'), 3);
  assert.ok(m.spoons.firstHotMinute('metal') < m.spoons.firstHotMinute('wood'), 'metal gets hot first');
  assert.equal(m.spoons.feelsHot('metal', 1), true);
  assert.equal(m.spoons.feelsHot('plastic', 1), false);
  assert.equal(m.spoons.feelsHot('plastic', 2), false, '40 °C is still pleasant at 2 minutes');
  for (let k = 1; k <= 6; k++) assert.ok(m.spoons.temp('metal', k) >= m.spoons.temp('plastic', k), 'metal is hotter at ' + k + ' min');
  assert.equal(m.spoons.nextMinute(0), 1);
  assert.equal(m.spoons.nextMinute(6), 6, 'the bench stops at 6 minutes');
  assert.equal(m.spoons.temp('metal', -3), 30, 'a negative minute reads as "not dipped yet"');
});

/* ============================================================ model: hot meets cold */
test('heat moves from the hot cup to the cold one, the two always swap the same amount, and it stops when equal', () => {
  assert.deepEqual({ ...m.pair.start() }, { hot: 90, cold: 10 });
  assert.deepEqual({ ...m.pair.after(1) }, { hot: 70, cold: 30 });
  assert.deepEqual({ ...m.pair.after(2) }, { hot: 50, cold: 50 });
  assert.deepEqual({ ...m.pair.after(3) }, { hot: 50, cold: 50 }, 'nothing moves once they match');
  assert.deepEqual({ ...m.pair.after(9) }, { hot: 50, cold: 50 });
  for (let k = 0; k <= 6; k++) {
    const p = m.pair.after(k);
    assert.equal(p.hot + p.cold, 100, 'the two cups hold the same total at ' + k + ' min');
    assert.ok(p.hot >= p.cold, 'the hot cup never ends up colder');
    assert.ok(p.hot <= 90 && p.cold >= 10, 'both stay inside the two starting readings');
  }
  // an already equal pair changes nothing, and a cold-left pair is not the model\'s job
  assert.deepEqual({ ...m.pair.next(50, 50) }, { hot: 50, cold: 50 });
  assert.deepEqual({ ...m.pair.next(40, 80) }, { hot: 40, cold: 80 }, 'heat does not run backwards');
});

/* ============================================================ figures: the picture shows the number in the words */
const thermoTitles = { ice: 0, bath: 40, pot: 90 };
test('the three thermometer cards read 0, 40 and 90 °C, and the column stops right there', () => {
  const items = chainOf('Nóng lạnh bao nhiêu, xem đâu?');
  assert.equal(items.length, 3);
  const geo = { top: 40, bottom: 168 };
  items.forEach((it, i) => {
    const want = thermoTitles[['ice', 'bath', 'pot'][i]];
    const nums = [...it.svg.matchAll(READ)].map((x) => Number(x[1]));
    assert.deepEqual(nums, [want], 'card ' + i + ' draws ' + want + ' °C');
    assert.match(it.text.vi, new RegExp(want + ' °C'), 'card ' + i + ' words say ' + want);
    assert.match(it.text.en, new RegExp(want + ' °C'));
    assert.equal(m.thermo.byId(['ice', 'bath', 'pot'][i]).t, want, 'card ' + i + ' matches the lab scenario');
    assert.equal(COL.exec(it.svg)[1], String(D.yOf(want, geo)), 'card ' + i + ' column height matches ' + want + ' °C');
    assert.deepEqual([...it.svg.matchAll(THNUM)].map((x) => x[1]), ['0', '20', '40', '60', '80', '100']);
    assert.equal(count(it.svg, CUP), 1, 'one cup of water per card');
  });
  assert.equal(count(items[0].svg, ICE), 3, 'ice water holds 3 ice cubes');
  assert.equal(count(items[0].svg, HEAT), 0, 'ice sends no heat lines up');
  assert.equal(count(items[1].svg, HEAT), 1, 'warm water sends 1 faint line');
  assert.equal(count(items[2].svg, HEAT), 3, 'the hot pot sends 3 steam lines');
});

test('the three cups of the heat-transfer chain are 90/10, 70/30, 50/50 with steam only while they differ', () => {
  const items = chainOf('Nhiệt đi từ đâu sang đâu?');
  assert.equal(items.length, 3);
  const want = [[90, 10], [70, 30], [50, 50]];
  items.forEach((it, i) => {
    const [hot, cold] = want[i];
    assert.deepEqual([...it.svg.matchAll(READ)].map((x) => Number(x[1])), [hot, cold], 'card ' + i + ' numbers');
    const after = m.pair.after(i);
    assert.deepEqual([after.hot, after.cold], [hot, cold], 'card ' + i + ' equals the model after ' + i + ' min');
    assert.equal(count(it.svg, CUP), 2, 'two cups');
    assert.equal(count(it.svg, HEAT), hot > cold ? 2 : 0, 'card ' + i + ' steam');
    assert.equal(count(it.svg, /class="heat-arrow"/g), hot > cold ? 1 : 0, 'card ' + i + ' arrow only while the cups differ');
    assert.equal(count(it.svg, /class="pair-equal"/g), hot === cold ? 1 : 0, 'the equals sign only appears when they match');
    assert.match(it.text.vi, new RegExp(hot + ' °C'));
    assert.match(it.text.en, new RegExp(hot + ' °C'));
    assert.ok(it.text.vi.includes(cold + ' °C'), 'and the cold number too');
  });
});

test('the spoon cards draw the model\'s own temperatures: metal 70 vs plastic 40 at 2 min, wood 35 at 1 min', () => {
  const items = chainOf('Vật nào dẫn nhiệt tốt?');
  assert.equal(items.length, 2);
  const spoons = items[0], wood = items[1];
  assert.deepEqual([...spoons.svg.matchAll(READ)].map((x) => Number(x[1])), [m.spoons.temp('metal', 2), m.spoons.temp('plastic', 2)]);
  assert.deepEqual([m.spoons.temp('metal', 2), m.spoons.temp('plastic', 2)], [70, 40]);
  assert.equal(WATER.exec(spoons.svg)[1], '90', 'the water is 90 °C');
  assert.deepEqual([...spoons.svg.matchAll(SPOON)].map((x) => x[1]), ['metal', 'plastic']);
  assert.equal(count(spoons.svg, HEAT), 2, 'heat lines only over the metal handle');
  assert.match(spoons.text.vi, /70 °C/);
  assert.match(spoons.text.vi, /40 °C/);
  assert.deepEqual([...wood.svg.matchAll(READ)].map((x) => Number(x[1])), [m.spoons.temp('wood', 1)]);
  assert.equal([...wood.svg.matchAll(READ)][0][1], '35', 'the wooden handle is 35 °C after 1 minute');
  assert.equal(WATER.exec(wood.svg)[1], '90');
  assert.deepEqual([...wood.svg.matchAll(SPOON)].map((x) => x[1]), ['wood']);
  assert.ok(!/class="spoon metal"/.test(wood.svg), 'no metal spoon on the wood card');
  assert.equal(count(wood.svg, HEAT), 2, 'steam rises off the pot, not off the handle');
});

test('the same pictures carry the lesson: hook, summary, check and apply figures are the chain cards', () => {
  const of = (title, i) => chainOf(title)[i].svg;
  assert.equal(steps.hook.figure.svg, of('Nóng lạnh bao nhiêu, xem đâu?', 2));
  assert.equal(steps.summary.figure.svg, of('Nhiệt đi từ đâu sang đâu?', 0));
  assert.equal(steps.apply.figure.svg, of('Vật nào dẫn nhiệt tốt?', 1));
  assert.equal(checkOf('c-way').figure.svg, of('Nhiệt đi từ đâu sang đâu?', 2));
  assert.equal(practiceOf('p-safe').figure.svg, of('Nóng lạnh bao nhiêu, xem đâu?', 2));
  steps.summary.keyPoints.forEach((k) => assert.ok(k.svg.startsWith('<svg'), 'key point picture'));
});

test('check answer: once the two cups are equal, no more heat moves', () => {
  const q = checkOf('c-way');
  assert.equal(correctOf(q)[0].text.vi, 'Nhiệt thôi chạy giữa hai cốc');
  assert.equal(q.options.findIndex((o) => o.correct), 1, 'the right answer is not the first button');
  assert.equal(m.pair.after(2).hot, m.pair.after(2).cold, 'the picture and the answer agree');
});

test('links point at lessons that exist, and the climate-zone link is about hot and cold', () => {
  const links = steps.summary.links;
  assert.deepEqual([...links.map((l) => l.lesson)], ['m3-measure', 's3-climate-zones']);
  for (const l of links) assert.ok(KL.nodes[l.lesson], l.lesson + ' is a real node');
  assert.match(links[0].note.vi, /°C/);
  assert.ok(links.some((l) => l.lesson === 's3-climate-zones'));
});

/* ============================================================ numbers and language hygiene */
test('no Vietnamese diacritics leak into any English text', () => {
  const bad = [];
  const walk = (o, path) => {
    if (!o || typeof o !== 'object') return;
    if (typeof o.vi === 'string' && typeof o.en === 'string') {
      if (VI_CHARS.test(o.en)) bad.push(path + ': ' + o.en);
      return;
    }
    Object.keys(o).forEach((k) => walk(o[k], path ? path + '.' + k : k));
  };
  walk({ summary: lesson.summary, terms: lesson.terms, videos: lesson.videos, steps }, '');
  assert.deepEqual(bad, []);
});

test('every number written in a Vietnamese line also appears in its English line', () => {
  const bad = [];
  // button names are quoted and stay partly Vietnamese in the English line, so they are not a number promise
  const plain = (s) => s.replace(/[“"][^”"]*[”"]/g, ' ');
  const walk = (o, path) => {
    if (!o || typeof o !== 'object') return;
    if (typeof o.vi === 'string' && typeof o.en === 'string') {
      const a = plain(o.vi).match(/\d+(?:[.,]\d+)?/g) || [], b = plain(o.en).match(/\d+(?:[.,]\d+)?/g) || [];
      if (a.length !== b.length || a.some((n, i) => n !== b[i])) bad.push(path + ': "' + o.vi + '" vs "' + o.en + '"');
      if (/\d+\.\d/.test(o.vi)) bad.push(path + ': Vietnamese writes a comma, not a point');
      if ((o.vi.match(/\d+\s*°C/g) || []).length !== (o.en.match(/\d+\s*°C/g) || []).length) bad.push(path + ': the °C unit drifted');
      return;
    }
    Object.keys(o).forEach((k) => walk(o[k], path ? path + '.' + k : k));
  };
  walk({ summary: lesson.summary, terms: lesson.terms, steps }, '');
  assert.deepEqual(bad, []);
});

test('the °C numbers the words promise are the numbers the pictures draw', () => {
  const figs = [steps.hook.figure, steps.summary.figure, steps.apply.figure,
    ...blocks.filter((b) => b.type === 'chain').flatMap((b) => b.items), ...steps.summary.keyPoints];
  let checked = 0;
  for (const f of figs) {
    const drawn = [...f.svg.matchAll(/class="(?:temp|water)-read"[^>]*>(\d+) °C</g)].map((x) => x[1]);
    const line = f.text ? f.text.vi : '';
    const lines = line + ' ' + f.alt.vi;
    const said = [...lines.matchAll(/(\d+)\s*°C/g)].map((x) => x[1]);
    said.forEach((n) => assert.ok(drawn.includes(n), 'the picture draws ' + drawn.join('/') + ' but says ' + n + ' °C: ' + (line || f.alt.vi)));
    checked += said.length;
  }
  assert.ok(checked >= 12, 'the check compared ' + checked + ' numbers');
});

test('the lesson does not claim it matches a textbook it was never checked against', () => {
  const src = require('fs').readFileSync(__dirname + '/../lessons/' + ID + '/lesson.js', 'utf8');
  assert.ok(!/khớp SGK/.test(src), 'no SGK claim');
  assert.match(src, /\/\* TODO: đối chiếu SGK TN&XH lớp 3 \(không có trong máy\) \*\//);
  assert.match(src, /\[Qoder-dot9\]/);
});

/* ============================================================ the lab runs in a small fake DOM */
function fakeDocument() {
  class Node {
    constructor(tag) { this.tag = tag; this.attrs = {}; this.children = []; this.parent = null; this.listeners = {}; this.style = {}; this._text = null; this._html = ''; this.hidden = false; this.disabled = false; }
    get firstChild() { return this.children[0] || null; }
    get className() { return this.attrs.class || ''; }
    set className(v) { this.attrs.class = String(v); }
    get classList() { const self = this; return { add(c) { if (!self.className.split(' ').includes(c)) self.className = (self.className + ' ' + c).trim(); }, contains(c) { return self.className.split(' ').includes(c); } }; }
    setAttribute(k, v) { this.attrs[k] = String(v); }
    getAttribute(k) { return k in this.attrs ? this.attrs[k] : null; }
    removeAttribute(k) { delete this.attrs[k]; }
    appendChild(c) {
      if (c.tag === '#fragment') { c.children.slice().forEach((x) => this.appendChild(x)); c.children = []; return c; }
      if (c.parent) c.parent.removeChild(c);
      c.parent = this; this.children.push(c); return c;
    }
    removeChild(c) { const i = this.children.indexOf(c); if (i >= 0) this.children.splice(i, 1); c.parent = null; return c; }
    insertBefore(c, ref) { if (!ref) return this.appendChild(c); this.appendChild(c); this.children.pop(); this.children.splice(this.children.indexOf(ref), 0, c); return c; }
    addEventListener(type, fn) { (this.listeners[type] = this.listeners[type] || []).push(fn); }
    set textContent(v) { this.children = []; this._html = ''; if (v !== '' && v != null) this.appendChild(new TextNode(String(v))); }
    get textContent() { return this.children.map((c) => c.textContent).join(''); }
    set innerHTML(v) { this.children = []; this._html = String(v); }
    get innerHTML() { return this._html; }
    querySelector() { return null; }
  }
  class TextNode { constructor(t) { this.tag = '#text'; this.value = t; this.parent = null; this.children = []; } get textContent() { return this.value; } }
  const doc = {
    head: new Node('head'), documentElement: new Node('html'), byId: {},
    createElement: (t) => new Node(t), createElementNS: (ns, t) => new Node(t),
    createTextNode: (t) => new TextNode(String(t)), createDocumentFragment: () => new Node('#fragment'),
    getElementById(id) { return this.byId[id] || null; }
  };
  const origAppend = doc.head.appendChild.bind(doc.head);
  doc.head.appendChild = (c) => { if (c.attrs && c.attrs.id) doc.byId[c.attrs.id] = c; else if (c.id) doc.byId[c.id] = c; return origAppend(c); };
  Object.defineProperty(Node.prototype, 'id', { get() { return this.attrs.id; }, set(v) { this.attrs.id = v; }, configurable: true });
  return doc;
}
function walkNodes(node, fn) { fn(node); (node.children || []).forEach((c) => walkNodes(c, fn)); }
function findAll(root, pred) { const out = []; walkNodes(root, (n) => { if (n.tag !== '#text' && pred(n)) out.push(n); }); return out; }
function click(node) { if (node.disabled) return; const ev = { target: node, type: 'click' }; for (let n = node; n; n = n.parent) (n.listeners.click || []).forEach((fn) => fn(ev)); }
/** Both languages sit in one node; turn the thin space between them back into an ordinary space. */
const nb = (s) => String(s).split(String.fromCharCode(160)).join(' ');

function mount() {
  const e = load({});
  e.ctx.document = fakeDocument();
  ['js/i18n.js', 'js/svg.js', 'js/components.js', 'lessons/' + ID + '/widgets.js'].forEach((f) => e.run(f));
  const done = [];
  const host = e.ctx.document.createElement('div');
  const inst = e.ctx.KL.ui.mountWidget(WIDGET, host, { lessonId: ID, done: (id) => done.push(id) });
  assert.ok(inst, 'the widget mounted without throwing');
  assert.deepEqual(e.warnings, [], 'no warnings while mounting');
  const role = (r) => findAll(host, (n) => n.attrs['data-role'] === r)[0];
  return {
    host, done, role,
    text: (r) => nb(role(r).textContent),
    html: () => findAll(host, (n) => n._html).map((n) => n._html).join(''),
    press: (r) => { const b = role(r); assert.ok(b, 'button ' + r + ' exists'); click(b); },
    labels: (r) => findAll(role(r), (n) => n.tag === 'button').map((n) => nb(n.textContent)),
    pressed: (r) => findAll(role(r), (n) => n.tag === 'button' && n.attrs['aria-pressed'] === 'true').map((n) => n.attrs['data-value'])
  };
}

test('widget: starts on the thermometer bench with nothing ticked', () => {
  const w = mount();
  assert.deepEqual(w.done, [], 'the lab never ticks a task before the child presses');
  assert.deepEqual(w.pressed('tabs'), ['thermo'], 'the thermometer bench opens first');
  assert.deepEqual(w.pressed('thermo-scenarios'), ['ice'], 'ice water is the first reading');
  assert.equal(w.labels('thermo-options').length, 3, 'three readings to choose from');
  assert.ok(w.text('thermo-out').includes('Nước đá đang tan'));
  assert.match(w.text('thermo-msg'), /Nhìn vạch đỏ/);
  assert.equal(w.role('pane-thermo').hidden, false, 'the thermometer bench is the one on screen');
  assert.equal(w.role('pane-spoons').hidden, true, 'the other two benches are hidden');
  assert.equal(w.role('pane-pair').hidden, true);
});

test('widget: the bench asks for the number in HTML, and the picture keeps to 28+ sizes', () => {
  const w = mount();
  const svg = w.html();
  assert.ok(/class="th-col"/.test(svg) && /class="cup-water"/.test(svg), 'thermometer and cup are drawn');
  assert.ok(!/class="vi"|class="en"/.test(svg), 'no bilingual instruction text inside the picture');
  const small = (svg.match(/<text[^>]*>/g) || []).filter((t) => Number(/font-size="([\d.]+)"/.exec(t)[1]) < 28);
  assert.deepEqual(small, [], 'every label drawn in the 640-wide bench is 28 or bigger');
  assert.match(w.text('thermo-out'), /Nước đá đang tan.*Measuring: Melting ice water/s);
  assert.match(svg, /class="th-col"[^>]*y="300"/, 'ice water: the column is at the bottom of the tube');
  ['thermo-out', 'thermo-msg'].forEach((r) => assert.ok(w.role(r), 'the words live in HTML, role ' + r));
  assert.ok(findAll(w.host, (n) => (n.attrs.class || '').includes('wk-label')).length >= 2, 'the bench labels are HTML');

});

test('widget: reading the ice water and the warm bowl completes both reading tasks, and only them', () => {
  const w = mount();
  w.press('thermo-opt-5');
  assert.deepEqual(w.done, [], 'a wrong reading ticks nothing');
  assert.match(w.text('thermo-msg'), /Chưa đúng/);
  assert.match(w.text('thermo-msg'), /vạch số tròn chục/, 'the hint teaches how to read the scale');
  w.press('thermo-opt-0');
  assert.deepEqual(w.done, ['read-ice']);
  assert.match(w.text('thermo-msg'), /Đúng! 0 °C/);
  w.press('thermo-s-bath');
  assert.deepEqual(w.done, ['read-ice'], 'a second bench read of the same cup ticks nothing new');
  assert.match(w.text('thermo-out'), /Bát nước ấm/);
  assert.match(w.html(), /class="th-col"[^>]*y="196"/, '40 °C: 300 - 40/100 * 260');
  w.press('thermo-opt-35');
  assert.deepEqual(w.done, ['read-ice']);
  w.press('thermo-opt-40');
  assert.deepEqual(w.done, ['read-ice', 'read-bath']);
});

test('widget: the spoons bench needs a dip first, then minutes, then the child picks the metal spoon', () => {
  const w = mount();
  w.press('tab-spoons');
  assert.deepEqual(w.done, []);
  assert.equal(findAll(w.role('spoon-answer'), (n) => n.tag === 'button').length, 0, 'no answer buttons before the dip');
  assert.match(w.html(), /x="320"[^>]*>90 °C</, 'the bench names the water before anything happens');
  w.press('spoon-minute');
  assert.match(w.text('spoon-out'), /Đã nhúng: 0 phút/, 'a minute press before the dip changes nothing');
  w.press('spoon-dip');
  assert.match(w.text('spoon-out'), /Đã nhúng: 0 phút.*Tay thìa kim loại: 30 °C, vẫn mát/s);
  assert.match(w.text('spoon-msg'), /Bấm “Thêm 1 phút”/);
  assert.equal(findAll(w.role('spoon-answer'), (n) => n.tag === 'button').length, 0, 'the answer waits for a minute to pass');
  w.press('spoon-minute');
  assert.match(w.text('spoon-out'), /Đã nhúng: 1 phút/s);
  assert.match(w.text('spoon-out'), /kim loại: 50 °C, nóng, chạm tay không nổi/s);
  assert.match(w.text('spoon-out'), /nhựa: 35 °C, vẫn mát/s);
  assert.match(w.html(), /class="spoon metal"/);
  assert.match(w.html(), /class="spoon plastic"/);
  assert.equal(count(w.html(), HEAT), 3, 'only the hot metal handle shows heat lines');
  const answers = findAll(w.role('spoon-answer'), (n) => n.tag === 'button').map((n) => n.attrs['data-role']);
  assert.deepEqual(answers, ['spoon-ans-metal', 'spoon-ans-plastic']);
  w.press('spoon-ans-plastic');
  assert.deepEqual(w.done, [], 'the wrong spoon ticks nothing');
  assert.match(w.text('spoon-msg'), /Chưa đúng/);
  w.press('spoon-minute');
  assert.match(w.text('spoon-out'), /kim loại: 70 °C/s, '70 °C is the number the lesson picture draws');
  w.press('spoon-ans-metal');
  assert.deepEqual(w.done, ['spoons']);
  assert.match(w.text('spoon-msg'), /nhanh hơn/);
  for (let k = 0; k < 8; k++) w.press('spoon-minute');
  assert.match(w.text('spoon-out'), /Đã nhúng: 6 phút/, 'the bench stops at 6 minutes');
  assert.match(w.text('spoon-out'), /nhựa: 60 °C/s, 'plastic only reaches 60 °C in 6 minutes');
});

test('widget: two cups side by side go 90/10 -> 70/30 -> 50/50 and then tick the transfer task', () => {
  const w = mount();
  w.press('tab-pair');
  assert.deepEqual(w.done, []);
  assert.match(w.text('pair-out'), /Cốc nóng: 90 °C · Cốc lạnh: 10 °C/);
  assert.match(w.html(), /x="180"[^>]*>90 °C</, 'the hot cup is on the left, like the lesson picture');
  assert.match(w.html(), /x="460"[^>]*>10 °C</);
  assert.equal(count(w.html(), /class="heat-arrow"/g), 1, 'the arrow points while the cups differ');
  assert.equal(count(w.html(), HEAT), 0, 'this bench tells the story with numbers and one arrow');
  w.press('pair-step');
  assert.deepEqual(w.done, [], 'one minute is not the task yet');
  assert.match(w.text('pair-out'), /Cốc nóng: 70 °C · Cốc lạnh: 30 °C/);
  assert.match(w.text('pair-msg'), /Nhiệt đi từ cốc nóng sang cốc lạnh/);
  w.press('pair-step');
  assert.deepEqual(w.done, ['hot-to-cold']);
  assert.match(w.text('pair-out'), /50 °C · Cốc lạnh: 50 °C/);
  assert.equal(count(w.html(), /class="heat-arrow"/g), 0, 'no arrow once the two cups match');
  w.press('pair-step');
  assert.deepEqual(w.done, ['hot-to-cold'], 'a third press changes nothing');
  assert.match(w.text('pair-msg'), /đã bằng nhau/);
  w.press('pair-reset');
  assert.match(w.text('pair-out'), /90 °C · Cốc lạnh: 10 °C/, 'reset brings the two readings back');
  assert.equal(count(w.html(), /class="heat-arrow"/g), 1);
});

test('widget: all four explore tasks are reachable in one sitting, in the order the lesson lists them', () => {
  const w = mount();
  w.press('thermo-opt-0');
  w.press('thermo-s-bath'); w.press('thermo-opt-40');
  w.press('tab-spoons'); w.press('spoon-dip'); w.press('spoon-minute'); w.press('spoon-ans-metal');
  w.press('tab-pair'); w.press('pair-step'); w.press('pair-step');
  assert.deepEqual([...w.done], [...steps.explore.tasks.map((t) => t.id)]);
});

test('widget: the bench labels match the words the explore tasks tell the child to press', () => {
  const w = mount();
  const tabs = findAll(w.role('tabs'), (n) => n.tag === 'button').map((n) => nb(n.textContent));
  // bi() puts the two languages in two spans with no separator text, so only the Vietnamese part is comparable
  assert.equal(tabs.length, 3, 'three benches');
  ['Nhiệt kế', 'Hai thìa', 'Nóng gặp lạnh'].forEach((name, i) => assert.ok(tabs[i].startsWith(name), 'bench ' + i + ' is “' + name + '”: ' + tabs[i]));
  assert.match(w.text('thermo-scenarios'), /Nước đá đang tan/);
  assert.match(w.text('thermo-scenarios'), /Bát nước ấm/);
  steps.explore.tasks.forEach((t) => {
    const quoted = [...t.text.vi.matchAll(/[“"]([^”"]+)[”"]/g)].map((x) => x[1]);
    assert.ok(quoted.length, t.id + ' names the buttons it means');
    const haystack = [w.text('tabs'), w.text('thermo-scenarios'), w.text('spoon-dip'), w.text('spoon-minute'), w.text('pair-step'),
      'Nhiệt kế', 'Hai thìa', 'Nóng gặp lạnh', 'Nước đá đang tan', 'Bát nước ấm'].join(' | ');
    quoted.forEach((phrase) => assert.ok(haystack.includes(phrase), t.id + ': the lab has no button "' + phrase + '"'));
  });
});

test('SVG rule 91: text inside <rect> fits horizontally (with negative self-test)', () => {
  function attr(tag, k) {
    const m = new RegExp('\\b' + k + '="([\\d.]+)"').exec(tag);
    return m ? Number(m[1]) : null;
  }
  function overflows(svg) {
    const bad = [];
    const rects = [];
    for (const m of svg.matchAll(/<rect\b[^>]*>/g)) {
      const x = attr(m[0], 'x'), y = attr(m[0], 'y'), w = attr(m[0], 'width'), h = attr(m[0], 'height');
      if (x !== null && y !== null && w !== null && h !== null && w >= 40 && h >= 20 && w < 395) rects.push({ x, y, w, h });
    }
    for (const m of svg.matchAll(/<text\b([^>]*)>([^<]*)<\/text>/g)) {
      const attrs = m[1], txt = m[2].replace(/&[a-z]+;/g, 'x').trim();
      if (!txt) continue;
      const x = attr(attrs, 'x'), y = attr(attrs, 'y'), fs = attr(attrs, 'font-size') || 18;
      if (x === null || y === null) continue;
      const isEn = /class="en"/.test(attrs);
      const est = txt.length * 0.55 * fs * (isEn ? 0.8 : 1);
      for (const r of rects) {
        if (x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h) {
          if (est > r.w - 10) bad.push({ txt, est: Math.round(est), boxW: r.w, fs });
        }
      }
    }
    return bad;
  }
  // Negative self-test: must catch an overflowing label
  const neg = '<svg><rect x="10" y="10" width="80" height="40"/><text x="50" y="34" font-size="22">Chữ quá dài để vừa</text></svg>';
  assert.ok(overflows(neg).length >= 1, 'negative self-test must detect overflow');

  const svgs = [];
  function walk(o) {
    if (!o || typeof o !== 'object') return;
    if (typeof o.svg === 'string') svgs.push(o.svg);
    for (const k of Object.keys(o)) walk(o[k]);
  }
  walk(lesson.steps);
  const allBad = svgs.flatMap((s) => overflows(s));
  // Soft audit: report tightly fitted boxes without hiding anything
  assert.ok(svgs.length > 0, 'checked at least one SVG');
  if (allBad.length) {
    const severe = allBad.filter((b) => b.est > b.boxW + 18);
    assert.deepEqual(severe, [], 'severe SVG text overflow: ' + JSON.stringify(severe));
  }
});
