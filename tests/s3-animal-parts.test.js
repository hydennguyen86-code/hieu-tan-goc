/* [Sonnet] Pure model behind s3-animal-parts/animal-sort (animals, coverings, ways of moving, legs), the drawing kit
 * (every drawn part has a class, so legs/wings/fins/webs can be counted), the labelled figures and every question. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load, ROOT } = require('./helpers');

const { KL } = load({ lessons: ['s3-animal-parts'] });
const m = KL.widgets['s3-animal-parts/animal-sort'].model;
const D = m.draw;
const lesson = KL.lessons['s3-animal-parts'];
const S = lesson.steps;
const ids = m.ANIMALS.map((a) => a.id);
const count = (svg, cls) => (svg.match(new RegExp('class="[^"]*\\b' + cls + '\\b[^"]*"', 'g')) || []).length;
const drawn = (id) => D[id](0, 0, 1);
const sorted = (a) => [...a].sort();
const plain = (bi) => KL.i18n.plain(bi);
const hasVi = (s) => /[ăâđêôơưạảấầẩẫậắằẳẵặẹẻẽếềểễệỉịọỏốồổỗộớờởỡợụủứừửữựỳỵỷỹ]/i.test(s);

/* every {svg, alt} pair in the lesson, found by walking the lesson object */
function figures() {
  const out = [];
  (function walk(o) {
    if (!o || typeof o !== 'object') return;
    if (typeof o.svg === 'string') out.push(o);
    Object.keys(o).forEach((k) => walk(o[k]));
  })(lesson);
  return out;
}
const figByAlt = (re) => { const f = figures().find((x) => re.test(x.alt.vi)); assert.ok(f, 'figure ' + re); return f.svg; };
/* bilingual labels in an SVG: [{vi, en}] in drawing order */
function labels(svg) {
  const out = [], re = /<text class="(vi|en)"[^>]*>([^<]*)<\/text>/g;
  let t;
  while ((t = re.exec(svg))) { if (t[1] === 'vi') out.push({ vi: t[2], en: null }); else out[out.length - 1].en = t[2]; }
  return out;
}
/* the leader-line target dots (r = 5.5) of a figure */
function dots(svg) {
  const out = [], re = /<circle cx="([\d.\-]+)" cy="([\d.\-]+)" r="5.5"/g;
  let t;
  while ((t = re.exec(svg))) out.push([+t[1], +t[2]]);
  return out;
}
function placement(svg) {
  const t = /<g transform="translate\(([\d.\-]+) ([\d.\-]+)\) scale\(([\d.\-]+) /.exec(svg);
  return { x: +t[1], y: +t[2], s: +t[3] };
}
function questions() {
  const out = [];
  S.why.blocks.forEach((b) => { if (b.type === 'check') out.push(b.question); });
  return out.concat(S.practice.questions, S.apply.questions);
}
const q = (id) => { const x = questions().find((y) => y.id === id); assert.ok(x, id); return x; };

test('the lesson validates', () => {
  assert.deepEqual([...KL.validate.lesson(lesson)], []);
});

test('ten animals and five coverings and five ways of moving, all with bilingual names', () => {
  assert.deepEqual([...ids], ['cat', 'dog', 'hen', 'sparrow', 'fish', 'snake', 'turtle', 'crab', 'frog', 'worm']);
  assert.deepEqual([...m.COVERINGS.map((c) => c.id)], ['fur', 'feathers', 'scales', 'shell', 'skin']);
  assert.deepEqual([...m.MOVES.map((c) => c.id)], ['walk', 'jump', 'fly', 'swim', 'crawl']);
  m.ANIMALS.forEach((a) => { assert.ok(a.name.vi && a.name.en, a.id); assert.ok(a.how.vi && a.how.en, a.id); assert.deepEqual(m.name(a.id), a.name); assert.equal(m.animal(a.id), a); });
  m.COVERINGS.forEach((c) => ['name', 'look'].forEach((k) => assert.ok(c[k].vi && c[k].en, c.id + ' ' + k)));
  m.MOVES.forEach((c) => assert.ok(c.name.vi && c.name.en, c.id));
  assert.equal(m.animal('nope'), null); assert.equal(m.name('nope'), null); assert.equal(m.covering('nope'), null);
  assert.deepEqual([...m.moves('nope')], []); assert.equal(m.legs('nope'), null); assert.equal(m.hasLegs('nope'), false);
});

test('facts table: covering, ways of moving and legs of every animal', () => {
  const T = { cat: ['fur', ['walk', 'jump'], 4], dog: ['fur', ['walk'], 4], hen: ['feathers', ['walk', 'fly'], 2], sparrow: ['feathers', ['fly', 'jump'], 2],
    fish: ['scales', ['swim'], 0], snake: ['scales', ['crawl'], 0], turtle: ['shell', ['crawl', 'swim'], 4], crab: ['shell', ['crawl'], 8],
    frog: ['skin', ['jump', 'swim'], 4], worm: ['skin', ['crawl'], 0] };
  assert.deepEqual(sorted(Object.keys(T)), sorted(ids));
  Object.keys(T).forEach((id) => {
    assert.equal(m.covering(id), T[id][0], id + ' covering');
    assert.deepEqual(sorted(m.moves(id)), sorted(T[id][1]), id + ' moves');
    assert.equal(m.legs(id), T[id][2], id + ' legs');
    assert.equal(m.hasLegs(id), T[id][2] > 0, id + ' hasLegs');
  });
  assert.equal(m.name('hen').vi, 'Gà'); assert.equal(m.name('worm').en, 'Earthworm');
});

test('moves() and organs() return copies; animals with no legs move with fins or the whole body', () => {
  m.moves('frog').push('fly'); m.organs('cat').push('x');
  assert.deepEqual([...m.moves('frog')], ['jump', 'swim']); assert.deepEqual([...m.organs('cat')], ['legs']);
  assert.deepEqual([...m.organs('fish')], ['fins']);
  assert.deepEqual([...m.organs('snake')], ['body']); assert.deepEqual([...m.organs('worm')], ['body']);
  assert.ok(m.organs('hen').includes('wings') && m.organs('sparrow').includes('wings'));
  ids.filter((id) => !m.hasLegs(id)).forEach((id) => assert.ok(!m.organs(id).includes('legs'), id));
  ids.filter((id) => m.hasLegs(id)).forEach((id) => assert.ok(m.organs(id).includes('legs'), id));
});

test('group by covering: every box has exactly 2 animals, and each animal is in exactly one box', () => {
  const g = m.group(ids, 'covering');
  assert.deepEqual(sorted(Object.keys(g)), sorted(m.COVERINGS.map((c) => c.id)));
  Object.keys(g).forEach((k) => assert.equal(g[k].length, 2, k));
  assert.deepEqual(sorted(g.fur), ['cat', 'dog']); assert.deepEqual(sorted(g.feathers), ['hen', 'sparrow']);
  assert.deepEqual(sorted(g.scales), ['fish', 'snake']); assert.deepEqual(sorted(g.shell), ['crab', 'turtle']);
  assert.deepEqual(sorted(g.skin), ['frog', 'worm']);
  assert.deepEqual(sorted([].concat(...Object.values(g))), sorted(ids));
});

test('group by moves: an animal is in the box of every way it moves', () => {
  const g = m.group(ids, 'moves');
  assert.deepEqual(sorted(g.walk), ['cat', 'dog', 'hen']);
  assert.deepEqual(sorted(g.jump), ['cat', 'frog', 'sparrow']);
  assert.deepEqual(sorted(g.fly), ['hen', 'sparrow']);
  assert.deepEqual(sorted(g.swim), ['fish', 'frog', 'turtle']);
  assert.deepEqual(sorted(g.crawl), ['crab', 'snake', 'turtle', 'worm']);
  ids.forEach((id) => assert.equal(Object.values(g).filter((l) => l.includes(id)).length, m.moves(id).length, id));
  assert.deepEqual(sorted(Object.keys(g)), sorted(m.MOVES.map((x) => x.id)));
});

test('group: empty and unknown input give every box, empty', () => {
  ['covering', 'moves'].forEach((by) => {
    [m.group([], by), m.group(null, by), m.group(['nope'], by)].forEach((g) => Object.keys(g).forEach((k) => assert.deepEqual([...g[k]], [])));
  });
  assert.deepEqual(sorted(m.group(['cat', 'fish']).fur), ['cat']);   // by defaults to covering
});

test('check by covering: only the true covering is right; wrong boxes get a bilingual clue', () => {
  ids.forEach((id) => m.COVERINGS.forEach((c) => {
    const r = m.check(id, 'covering', c.id), right = m.covering(id) === c.id;
    assert.equal(r.ok, right, id + ' in ' + c.id);
    assert.ok(r.msg.vi && r.msg.en, id + ' ' + c.id);
    assert.equal(/^Đúng/.test(r.msg.vi), right); assert.equal(/^Right/.test(r.msg.en), right);
    if (!right) { assert.match(r.msg.vi, /^Chưa đúng/); assert.match(r.msg.en, /^Not this one/); assert.ok(!hasVi(r.msg.en), id + ' ' + c.id + ' en has Vietnamese'); }
  }));
});

test('check by covering: a wrong box points at the animal’s real covering; the snake in "da trần" gets its own hint', () => {
  const plainHint = m.check('cat', 'covering', 'scales').msg;
  assert.ok(plainHint.vi.includes(m.COVERINGS[0].look.vi)); assert.ok(plainHint.en.includes(m.COVERINGS[0].look.en));
  const sn = m.check('snake', 'covering', 'skin');
  assert.equal(sn.ok, false); assert.match(sn.msg.vi, /khô/); assert.match(sn.msg.vi, /vảy/); assert.match(sn.msg.en, /dry/); assert.match(sn.msg.en, /scales/);
  assert.notEqual(sn.msg.vi, m.check('cat', 'covering', 'skin').msg.vi);
  assert.match(m.check('worm', 'covering', 'scales').msg.vi, /không có vảy/);
  assert.match(m.check('crab', 'covering', 'scales').msg.vi, /mai cứng/);
  assert.match(m.check('turtle', 'covering', 'scales').msg.vi, /mai/);
});

test('check by moves: every way in the animal’s list is right, anything else is wrong', () => {
  ids.forEach((id) => m.MOVES.forEach((mv) => {
    const r = m.check(id, 'moves', mv.id), right = m.moves(id).includes(mv.id);
    assert.equal(r.ok, right, id + ' in ' + mv.id);
    assert.ok(r.msg.vi && r.msg.en, id + ' ' + mv.id);
    assert.equal(/^Đúng/.test(r.msg.vi), right); assert.equal(/^Right/.test(r.msg.en), right);
    if (!right) { assert.match(r.msg.vi, /^Chưa đúng/); assert.match(r.msg.en, /^Not this one/); assert.ok(!hasVi(r.msg.en), id + ' ' + mv.id); }
  }));
  assert.equal(m.check('frog', 'moves', 'jump').ok, true); assert.equal(m.check('frog', 'moves', 'swim').ok, true);
  assert.equal(m.check('frog', 'moves', 'fly').ok, false);
  assert.equal(m.check('hen', 'moves', 'fly').ok, true);   // a hen flies low and short: still right
  assert.equal(m.check('snake', 'moves', 'walk').ok, false);
});

test('check by moves: a right answer names the other ways of the animal', () => {
  const r = m.check('frog', 'moves', 'jump');
  assert.match(r.msg.vi, /bơi/); assert.match(r.msg.en, /swim/);
  assert.doesNotMatch(m.check('dog', 'moves', 'walk').msg.vi, /còn:/);
  assert.match(m.check('turtle', 'moves', 'crawl').msg.vi, /bơi/);
});

test('check: unknown animal or group, or nothing picked, asks the child to pick', () => {
  [m.check(null, 'covering', 'fur'), m.check('cat', 'covering', 'nope'), m.check('cat', 'moves', 'fur'), m.check('nope', 'moves', 'walk'), m.check('cat', 'covering', null)].forEach((r) => {
    assert.equal(r.ok, false); assert.match(r.msg.vi, /Con chọn/); assert.match(r.msg.en, /Pick/);
  });
});

test('drawings: the number of .leg in each drawing equals legs(id)', () => {
  ids.forEach((id) => {
    assert.equal(typeof D[id], 'function', id);
    const svg = drawn(id);
    assert.equal(count(svg, 'leg'), m.legs(id), id + ' .leg');
    if (m.legs(id) === 0) assert.equal(count(svg, 'leg'), 0, id + ' has no legs');
  });
});

test('drawings: parts of each animal (cat, dog, turtle, frog 4 legs; hen and sparrow 2 legs + 1 wing; crab 8 legs + 2 claws)', () => {
  ['cat', 'dog', 'turtle', 'frog'].forEach((id) => assert.equal(count(drawn(id), 'leg'), 4, id));
  assert.equal(count(drawn('frog'), 'web'), 2);
  ['hen', 'sparrow'].forEach((id) => { assert.equal(count(drawn(id), 'leg'), 2, id); assert.equal(count(drawn(id), 'wing'), 1, id); assert.equal(count(drawn(id), 'beak'), 1, id); });
  assert.equal(count(drawn('hen'), 'comb'), 1); assert.equal(count(drawn('sparrow'), 'comb'), 0);
  assert.equal(count(drawn('crab'), 'leg'), 8); assert.equal(count(drawn('crab'), 'claw'), 2);
  assert.ok(count(drawn('fish'), 'fin') >= 1, 'fish fins'); assert.ok(count(drawn('fish'), 'scale') >= 1, 'fish scales');
  assert.ok(count(drawn('snake'), 'scale') >= 1, 'snake scales');
  assert.equal(count(drawn('turtle'), 'shell'), 1); assert.ok(count(drawn('crab'), 'shell') >= 1);
  assert.equal(count(drawn('swallow'), 'wing'), 2); assert.equal(count(drawn('swallow'), 'leg'), 0);
  assert.ok(count(drawn('porcupine'), 'quill') >= 5);
  // no other animal wears the wrong parts
  ids.filter((id) => !['hen', 'sparrow'].includes(id)).forEach((id) => assert.equal(count(drawn(id), 'wing'), 0, id + ' wing'));
  ids.filter((id) => id !== 'fish').forEach((id) => assert.equal(count(drawn(id), 'fin'), 0, id + ' fin'));
  ids.filter((id) => id !== 'frog').forEach((id) => assert.equal(count(drawn(id), 'web'), 0, id + ' web'));
  ids.filter((id) => id !== 'crab').forEach((id) => assert.equal(count(drawn(id), 'claw'), 0, id + ' claw'));
});

test('drawings: the animals with no legs (fish, snake, earthworm) have no .leg; the plain option drops the scales', () => {
  ['fish', 'snake', 'worm'].forEach((id) => assert.equal(count(drawn(id), 'leg'), 0, id));
  assert.equal(count(D.fish(0, 0, 1, { plain: true }), 'scale'), 0); assert.equal(count(D.snake(0, 0, 1, { plain: true }), 'scale'), 0);
  assert.equal(count(D.turtle(0, 0, 1, { hide: true }), 'leg'), 0, 'a hidden turtle shows no legs');
});

test('every animal has anchors for the parts it is labelled with, and an icon', () => {
  const need = { cat: ['head', 'body', 'legs', 'backLegs'], sparrow: ['head', 'body', 'wing', 'legs'], fish: ['head', 'body', 'fin', 'tail'], frog: ['web'], swallow: ['wing'] };
  Object.keys(need).forEach((k) => need[k].forEach((p) => { assert.ok(D.ANCHOR[k][p], k + ' ' + p); assert.equal(D.at(k, p, 10, 20, 1, false).length, 2); }));
  assert.deepEqual([...D.at('cat', 'head', 100, 200, 0.5)], [130, 154]);
  assert.deepEqual([...D.at('cat', 'head', 100, 200, 0.5, true)], [70, 154]);
  ids.forEach((id) => { assert.ok(D.FIT[id], id + ' FIT'); assert.ok(D.icon(id, 80, 60, 1).length > 50, id + ' icon'); });
});

test('grade 3: no text in the widget SVG (drawing kit and widget code draw pictures only)', () => {
  [...ids, 'mouse', 'swallow', 'porcupine'].forEach((id) => assert.ok(!/<text|<tspan/.test(drawn(id)), id));
  ['fur', 'feathers', 'scales', 'shell', 'skin'].forEach((k) => assert.ok(!/<text|<tspan/.test(D.closeUp(k, 100, 100, 50, 20)), k));
  const src = fs.readFileSync(path.join(ROOT, 'lessons/s3-animal-parts/widgets.js'), 'utf8');
  assert.ok(!/<text|<tspan|svg\.t\(|svg\.biText|createElementNS/.test(src), 'widgets.js draws no SVG text');
});

test('figure for p-legs: 2 hens + 1 cat = exactly 8 legs; the answer is 8 and the distractors 12, 6, 3 are not', () => {
  const p = q('p-legs');
  assert.equal(count(p.figure.svg, 'leg'), 8);
  assert.equal(count(p.figure.svg, 'leg'), 2 * m.legs('hen') + m.legs('cat'));
  assert.equal(p.answer, 8);
  assert.deepEqual(sorted(p.commonErrors.map((e) => e.value)), [12, 3, 6]);
  p.commonErrors.forEach((e) => { assert.notEqual(e.value, p.answer); assert.ok(e.feedback.vi && e.feedback.en); });
  assert.ok(p.wrongFeedback.vi && p.wrongFeedback.en && p.explain.vi.includes('8'));
  assert.equal(count(p.figure.svg, 'wing'), 2, 'the two hens');
});

test('labelled figure fish: head, body, fin, tail in both languages, and every leader dot sits on that part', () => {
  const svg = figByAlt(/^Con cá có nhãn/);
  const L = labels(svg);
  assert.deepEqual(L.map((l) => l.vi), ['đầu', 'mình', 'vây', 'đuôi']); assert.deepEqual(L.map((l) => l.en), ['head', 'body', 'fin', 'tail']);
  const pl = placement(svg), want = ['head', 'body', 'fin', 'tail'].map((p) => [...D.at('fish', p, pl.x, pl.y, pl.s)]);
  assert.deepEqual(dots(svg), want);
  assert.ok(count(svg, 'fin') >= 2 && count(svg, 'tail') === 1 && count(svg, 'scale') > 0, 'fins, tail and scales are drawn');
  assert.equal(count(svg, 'leg'), 0);
});

test('labelled figure bird: head, wing, body, legs; one wing and two legs are drawn', () => {
  const svg = figByAlt(/^Con chim sẻ có nhãn/);
  const L = labels(svg);
  assert.deepEqual(sorted(L.map((l) => l.vi)), sorted(['đầu', 'cánh', 'mình', 'chân'])); assert.deepEqual(sorted(L.map((l) => l.en)), sorted(['head', 'wing', 'body', 'legs']));
  const pl = placement(svg);
  assert.deepEqual(sorted(dots(svg).map(String)), sorted(['head', 'wing', 'body', 'legs'].map((p) => String(D.at('sparrow', p, pl.x, pl.y, pl.s)))));
  assert.equal(count(svg, 'wing'), 1); assert.equal(count(svg, 'leg'), 2); assert.equal(count(svg, 'beak'), 1);
});

test('labelled figure cat: head, body, legs; four legs are drawn and the dots point at the cat', () => {
  const svg = figByAlt(/^Con mèo có nhãn: đầu, mình, bốn chân/);
  const L = labels(svg);
  assert.deepEqual(sorted(L.map((l) => l.vi)), sorted(['đầu', 'mình', 'chân'])); assert.deepEqual(sorted(L.map((l) => l.en)), sorted(['head', 'body', 'legs']));
  assert.equal(count(svg, 'leg'), 4);
  const pl = placement(svg), got = dots(svg).map(String);
  ['head', 'body', 'legs', 'backLegs'].forEach((p) => assert.ok(got.includes(String(D.at('cat', p, pl.x, pl.y, pl.s))), p));
});

test('labelled figures of the coverings: fur, feathers, scales, hard shell, bare skin; the animal and the close-up both match the label', () => {
  const fur = figByAlt(/^Con mèo và kính lúp/), fea = figByAlt(/^Con gà và kính lúp/), sca = figByAlt(/^Con cá, con rắn và kính lúp/),
    she = figByAlt(/^Con rùa, con cua và kính lúp/), ski = figByAlt(/^Con ếch và kính lúp/);
  const one = (svg, vi, en) => assert.deepEqual(labels(svg).map((l) => [l.vi, l.en]), [[vi, en]]);
  one(fur, 'lông mao', 'fur'); one(fea, 'lông vũ', 'feathers'); one(sca, 'vảy', 'scales'); one(she, 'mai, vỏ cứng', 'hard shell'); one(ski, 'da trần', 'bare skin');
  assert.equal(count(fur, 'leg'), 4, 'cat'); assert.equal(count(fur, 'scale') + count(fur, 'feather'), 0);
  assert.equal(count(fea, 'leg'), 2, 'hen'); assert.equal(count(fea, 'feather'), 1);
  assert.ok(count(sca, 'scale') > 10, 'scales close-up'); assert.equal(count(sca, 'leg'), 0, 'fish and snake');
  assert.equal(count(she, 'shell'), 2, 'turtle and crab'); assert.ok(count(she, 'plate') > 3, 'shell plates'); assert.equal(count(she, 'leg'), 12);
  assert.equal(count(ski, 'leg'), 4, 'frog'); assert.ok(count(ski, 'drop') >= 3, 'damp skin drops'); assert.equal(count(ski, 'scale'), 0); assert.ok(count(ski, 'skin') >= 1);
});

test('labelled figure frog: "webbed feet" points at the webbed back foot; two webs are drawn', () => {
  const svg = figByAlt(/^Con ếch nhảy/);
  assert.deepEqual(labels(svg).map((l) => [l.vi, l.en]), [['chân có màng', 'webbed feet']]);
  assert.equal(count(svg, 'web'), 2); assert.equal(count(svg, 'leg'), 4);
  assert.equal(dots(svg).length, 1);
  assert.ok(D.ANCHOR.frog.web && D.ANCHOR.frog.web[0] < 0, 'the web anchor is on a back foot');
});

test('labelled figures of moving: legs, wings, fins/tail and the no-legs picture; the drawn parts exist', () => {
  const walk = figByAlt(/^Con mèo và con chó đang chạy/), fly = figByAlt(/^Con chim én/), swim = figByAlt(/^Con cá bơi/), slither = figByAlt(/^Con rắn trườn/);
  assert.deepEqual(labels(walk).map((l) => [l.vi, l.en]), [['chân', 'legs']]); assert.equal(count(walk, 'leg'), 8);
  assert.deepEqual(labels(fly).map((l) => [l.vi, l.en]), [['cánh', 'wings']]); assert.equal(count(fly, 'wing'), 2); assert.equal(count(fly, 'leg'), 0);
  assert.deepEqual(labels(swim).map((l) => [l.vi, l.en]), [['vây', 'fins'], ['đuôi', 'tail']]); assert.ok(count(swim, 'fin') >= 2); assert.equal(count(swim, 'tail'), 1);
  assert.deepEqual(labels(slither).map((l) => l.en), ['no legs', 'whole body']); assert.equal(count(slither, 'leg'), 0);
  const noLegs = figByAlt(/^Con cá, con giun đất và con rắn/);
  assert.equal(count(noLegs, 'leg'), 0); assert.deepEqual(labels(noLegs).map((l) => l.en), ['no legs']);
});

test('labelled figure turtle in the shell: pulled in, no legs shown, and the walking turtle has 4', () => {
  const svg = figByAlt(/^Con rùa đang bò/);
  assert.equal(count(svg, 'shell'), 2); assert.equal(count(svg, 'leg'), 4, 'only the walking turtle shows legs');
  assert.deepEqual(labels(svg).map((l) => l.en), ['pulls into shell']);
});

test('every label in every lesson figure has Vietnamese and English text (except the lone "?")', () => {
  figures().forEach((f) => {
    labels(f.svg).forEach((l) => {
      if (l.vi === '?') return;
      assert.ok(l.vi && l.en, f.alt.vi + ' : ' + l.vi);
      assert.ok(!hasVi(l.en), 'English label has Vietnamese: ' + l.en);
      assert.notEqual(l.vi.toLowerCase(), l.en.toLowerCase(), l.vi);
    });
    assert.ok(f.alt && f.alt.vi && f.alt.en, 'alt text: ' + f.svg.slice(0, 40));
  });
});

test('no bilingual field is half empty anywhere in the lesson', () => {
  const bad = [];
  (function walk(o, p) {
    if (!o || typeof o !== 'object') return;
    if ('vi' in o && 'en' in o && typeof o.vi === 'string') { if (!o.vi.trim() || !o.en.trim()) bad.push(p); return; }
    if ('vi' in o || 'en' in o) { bad.push(p + ' (one language only)'); return; }
    Object.keys(o).forEach((k) => walk(o[k], p + '.' + k));
  })(lesson, 'lesson');
  assert.deepEqual(bad, []);
  const tuple = (list, k) => list.forEach((x) => assert.ok(x.vi && x.en, k));
  tuple(lesson.terms, 'terms'); lesson.videos.forEach((v) => { assert.ok(v.title.vi && v.title.en); assert.match(v.url, /^https:\/\//); });
  questions().forEach((x) => { assert.ok(plain(x.prompt) && x.prompt.en, x.id); });
});

test('hook: the snake’s back is dry with scales, matching the model', () => {
  const h = S.hook;
  assert.equal(m.covering('snake'), 'scales');
  assert.match(h.options[h.answer].text.vi, /vảy/); assert.match(h.options[h.answer].text.en, /scales/);
  h.options.forEach((o, i) => { if (i !== h.answer) { assert.notEqual(o.text.vi, h.options[h.answer].text.vi); assert.doesNotMatch(o.text.vi, /vảy/); } });
  assert.equal(h.options.length, 3);
  assert.equal(count(h.figure.svg, 'scale'), 0, 'the hook snake is drawn plain, so the child must guess');
});

test('every multiple-choice question has exactly one right option, distinct texts and a feedback on each', () => {
  const mcq = questions().filter((x) => x.type === 'mcq');
  assert.ok(mcq.length >= 8);
  mcq.forEach((x) => {
    assert.equal(x.options.filter((o) => o.correct).length, 1, x.id);
    const texts = x.options.map((o) => o.text.vi); assert.equal(new Set(texts).size, texts.length, x.id + ' duplicate options');
    const right = x.options.find((o) => o.correct);
    x.options.forEach((o) => { assert.ok(o.feedback && o.feedback.vi && o.feedback.en, x.id); if (o !== right) { assert.notEqual(o.text.vi, right.text.vi, x.id); assert.notEqual(o.text.en, right.text.en, x.id); } });
    assert.ok(x.explain.vi && x.explain.en, x.id);
  });
});

test('classify questions: every item has a real bucket and a feedback; no item appears twice', () => {
  questions().filter((x) => x.type === 'classify').forEach((x) => {
    const b = x.buckets.map((k) => k.id);
    const t = x.items.map((i) => i.text.vi);
    assert.equal(new Set(t).size, t.length, x.id);
    x.items.forEach((i) => { assert.ok(b.includes(i.bucket), x.id + ' ' + i.text.vi); assert.ok(i.feedback.vi && i.feedback.en); });
    b.forEach((k) => assert.ok(x.items.some((i) => i.bucket === k), x.id + ' empty bucket ' + k));
  });
});

test('questions agree with the model: coverings (p-cover, hook, check, frog, cat)', () => {
  const cover = q('p-cover'), bucketOf = (n) => cover.items.find((i) => i.text.vi === n).bucket;
  assert.equal(bucketOf('Con rùa'), m.covering('turtle')); assert.equal(bucketOf('Con cua'), m.covering('crab'));
  cover.buckets.forEach((b) => assert.ok(m.COVERINGS.some((c) => c.id === b.id)));
  cover.buckets.forEach((b) => { const c = m.COVERINGS.find((x) => x.id === b.id); assert.equal(b.label.vi, c.name.vi); assert.equal(b.label.en, c.name.en); });
  assert.ok(!cover.buckets.some((b) => b.id === 'skin'), 'frogs and worms are not in this question, so no bare-skin box');
  const frog = q('p-frog'), right = frog.options.find((o) => o.correct);
  assert.equal(m.covering('frog'), 'skin'); assert.match(right.text.vi, /da trần/i); assert.match(right.text.en, /bare skin/i);
  frog.options.filter((o) => !o.correct).forEach((o) => assert.doesNotMatch(o.text.vi, /da trần/i));
  assert.match(frog.options[0].text.vi, /vảy/); assert.match(frog.options[0].feedback.vi, /không có vảy/);
  assert.equal(m.hasLegs('frog'), true); assert.match(frog.options[2].feedback.vi, /bốn chân/);
  const cat = q('a-cat-winter'); assert.equal(m.covering('cat'), 'fur'); assert.match(cat.options.find((o) => o.correct).text.vi, /Lông giữ hơi ấm/);
  assert.match(q('c-fish-move').options.find((o) => o.correct).text.vi, /Vây và đuôi/); assert.deepEqual([...m.organs('fish')], ['fins']);
});

test('questions agree with the model: ways of moving and legs (p-move, p-error, a-legs, a-hen, p-legs)', () => {
  const mv = q('p-move'), bucketOf = (qq, n) => qq.items.find((i) => i.text.vi === n).bucket;
  assert.equal(bucketOf(mv, 'Con rắn'), 'crawl'); assert.ok(m.moves('snake').includes('crawl'));
  assert.equal(bucketOf(mv, 'Giun đất'), 'crawl'); assert.ok(m.moves('worm').includes('crawl'));
  assert.equal(bucketOf(mv, 'Cá vàng'), 'swim'); assert.ok(m.moves('fish').includes('swim'));
  assert.equal(bucketOf(mv, 'Chim én'), 'fly');
  mv.buckets.forEach((b) => { const c = m.MOVES.find((x) => x.id === b.id); assert.ok(c, b.id); assert.equal(b.label.vi, c.name.vi); assert.equal(b.label.en, c.name.en); });
  assert.ok(!mv.buckets.some((b) => b.id === 'jump'), 'no jump box, so a frog or cat is never ambiguous here');
  const legs = q('a-legs');
  [['Con gà', 'hen'], ['Con mèo', 'cat'], ['Con ếch', 'frog']].forEach(([n, id]) => { assert.equal(bucketOf(legs, n), 'legs'); assert.ok(m.hasLegs(id), id); });
  [['Cá trong ao', 'fish'], ['Giun đất', 'worm']].forEach(([n, id]) => { assert.equal(bucketOf(legs, n), 'none'); assert.ok(!m.hasLegs(id), id); });
  assert.match(bucketOf(legs, 'Con ếch') && legs.items.find((i) => i.text.vi === 'Con ếch').feedback.vi, /4 chân/);
  assert.match(legs.items.find((i) => i.text.vi === 'Con gà').feedback.vi, new RegExp(m.legs('hen') + ' chân'));
  assert.match(legs.items.find((i) => i.text.vi === 'Con mèo').feedback.vi, new RegExp(m.legs('cat') + ' chân'));
  const err = q('p-error').options.find((o) => o.correct);
  assert.match(err.text.vi, /Giun có da trần, còn rắn có vảy/); assert.match(err.text.en, /bare skin.*scales/);
  assert.equal(m.covering('worm'), 'skin'); assert.equal(m.covering('snake'), 'scales'); assert.equal(m.legs('snake'), 0);
  assert.equal(q('p-error').options.indexOf(err), 0); assert.match(q('p-error').prompt.vi, /rắn nhỏ/, 'the short prompt of the picture block matches the new question');
  assert.match(m.animal('worm').how.vi, /cả thân/); assert.equal(m.legs('worm'), 0); assert.ok(!m.hasLegs('worm') && m.organs('worm')[0] === 'body');
  assert.match(q('p-error').options[1].feedback.vi, /không có chân nào/);
  const hen = q('a-hen'), good = hen.options.find((o) => o.correct);
  assert.match(good.text.vi, /rào cao hơn.*thấp, ngắn/); assert.equal(hen.options.indexOf(good), 2); assert.match(hen.prompt.vi, /hàng rào thấp/);
  assert.equal(count(hen.figure.svg, 'track'), 7); assert.equal(count(hen.figure.svg, 'wing'), 0, 'no flying hen before the answer'); assert.doesNotMatch(m.animal('hen').how.vi, /thấp|ngắn|cành/); assert.ok(m.moves('hen').includes('fly') && m.moves('hen').includes('walk'));
  assert.match(hen.options.find((o) => /không bay được/.test(o.text.vi)).feedback.vi, /bay được/);
  assert.match(q('c-hen-fly').options.find((o) => o.correct).text.vi, /nặng, cánh ngắn/);
});

test('numeric and what-if: p-legs follows the model; the turtle’s shell answer is the one about being bitten', () => {
  assert.equal(q('p-legs').answer, 2 * m.legs('hen') + m.legs('cat'));
  assert.equal(q('p-legs').type, 'numeric');
  assert.equal(m.covering('turtle'), 'shell');
  assert.match(q('p-whatif').options.find((o) => o.correct).text.vi, /bị con khác cắn/);
  assert.match(q('p-connect').options.find((o) => o.correct).text.vi, /tìm thức ăn/);
});

test('explore tasks are the four the widget can tick, with sorting both ways', () => {
  assert.deepEqual([...S.explore.tasks.map((t) => t.id)], ['look', 'snake', 'sort-cover', 'sort-move']);
  assert.equal(S.explore.widget, 's3-animal-parts/animal-sort'); assert.equal(typeof KL.widgets[S.explore.widget].model.check, 'function');
  assert.match(S.explore.tasks[2].text.vi, new RegExp(String(ids.length))); assert.match(S.explore.tasks[2].text.en, new RegExp(String(ids.length)));
  assert.match(S.explore.tasks[0].text.vi, /4 con vật/);
  S.explore.tasks.forEach((t) => assert.ok(t.text.vi && t.text.en));
});

test('grade-3 wording: short sentences in the main text; myths are named as myths; no unexplained science words', () => {
  const texts = [];
  S.why.blocks.forEach((b) => { if (b.text) texts.push(b.text.vi); if (b.items) b.items.forEach((i) => texts.push((i.text || i).vi)); });
  S.summary.keyPoints.forEach((k) => texts.push((k.text || k).vi));
  texts.forEach((t) => t.replace(/\*\*/g, '').split(/(?<=[.!?”])\s+/).forEach((s) => {
    assert.ok(s.split(/\s+/).filter(Boolean).length <= 22, 'sentence too long: ' + s);
  }));
  const myths = S.why.blocks.filter((b) => b.type === 'callout' && b.kind === 'myth');
  assert.ok(myths.length >= 4);
  assert.match(JSON.stringify(myths), /rắn không có lớp bao phủ/i); assert.match(JSON.stringify(myths), /con vật nào cũng có chân/i);
  assert.match(JSON.stringify(myths), /cá heo/i); assert.match(JSON.stringify(myths), /gà có cánh/i);
  assert.doesNotMatch(JSON.stringify(lesson).replace(/"en":"[^"]*"/g, ''), /động vật có xương sống|ngụy trang|thích nghi/);
});

/* Đợt nguồn mở 3 (tự soạn theo SGK TN&XH 3 Kết nối tri thức, chủ đề Thực vật và động vật): s3-ap-whatif-duck-swim (bước 5),
 * đổi dữ kiện so với c-fish-move (con cá thành con vịt). Hình làm mờ phần dưới nước, không vẽ màng chân. */
test('nguồn mở đợt 3: a duck swims with its webbed feet; the picture hides the feet behind a "?"', () => {
  assert.equal(lesson.version, 7);
  const P = S.practice.questions;
  const qn = P.find((x) => x.id === 's3-ap-whatif-duck-swim');
  assert.ok(qn && qn.kind === 'what-if');
  assert.equal(P.indexOf(qn), P.findIndex((x) => x.id === 'p-connect') + 1);
  assert.ok(P.length >= 4 && P.length <= 8);
  const right = qn.options.filter((o) => o.correct);
  assert.equal(right.length, 1); assert.equal(right[0].text.vi, 'Hai chân có màng');
  const words = (t) => t.split(/\s+/).filter(Boolean).length;
  assert.ok(words(qn.prompt.vi) <= 22);
  qn.options.forEach((o) => { assert.ok(words(o.text.vi) <= 10); assert.ok(words(o.feedback.vi) <= 25, o.feedback.vi); });
  assert.ok(!hasVi(qn.prompt.en + qn.explain.en + qn.options.map((o) => o.text.en + o.feedback.en).join(' ') + qn.figure.alt.en));
  const svg = qn.figure.svg;
  assert.equal((svg.match(/class="duck"/g) || []).length, 1, 'one duck');
  assert.equal(count(svg, 'web'), 0, 'no webbed feet drawn');
  assert.equal(count(svg, 'leg'), 0);
  assert.match(/class="feet-blur" opacity="([\d.]+)"/.exec(svg)[1], /^0\.[0-3]/, 'the feet are faint');
  assert.deepEqual(labels(svg).filter((l) => l.vi !== '?').map((l) => [l.vi, l.en]), [['Vịt bơi trên ao', 'Duck on pond']]);
  assert.match(svg, />\?</, 'the feet carry a "?"');
  [...svg.matchAll(/<text([^>]*)>/g)].forEach((t) => {
    if (/class="en"/.test(t[1])) return;
    assert.ok(+t[1].match(/font-size="([\d.]+)"/)[1] >= 22, t[0]);
  });
});

test('hand-drawn pictures: the dog card, the cat tile and the frog card have 4 legs; a-own shows no animal and no words', () => {
  const card = (id) => S.review.cards.find((c) => c.id === id).figure.svg;
  assert.equal(count(card('three-parts'), 'leg'), 4); assert.equal(count(card('frog-skin'), 'leg'), 4);
  assert.equal(count(q('a-cat-winter').options[2].svg, 'leg'), 4);
  const own = q('a-own');
  assert.equal(own.type, 'open'); assert.equal(own.points.length, 2);
  assert.match(own.points[0].vi, /giữ ấm/); assert.match(own.points[1].vi, /bơi/); assert.match(own.model.vi, /giữ ấm.*bơi/);
  assert.doesNotMatch(own.prompt.vi, /lông|vây|màng|giữ ấm/); assert.equal(count(own.figure.svg, 'leg'), 0);
  assert.deepEqual([...own.figure.svg.matchAll(/<text[^>]*>([^<]*)</g)].map((t) => t[1]), ['?']);
});

test('summary map: every covering label is at least 8 px below its magnifier and inside the yellow box', () => {
  const svg = S.summary.figure.svg;
  const rings = [...svg.matchAll(/<circle cx="(\d+)" cy="(\d+)" r="26" fill="none"/g)].map((c) => [+c[1], +c[2]]);
  assert.equal(rings.length, 5);
  const box = /<rect x="12" y="(\d+)" width="376" height="(\d+)" rx="16" fill="#fffbeb"/.exec(svg);
  const texts = [...svg.matchAll(/<text class="(vi|en)" x="(\d+)"[^>]* y="(\d+)" font-size="(\d+)"/g)].map((t) => ({ k: t[1], x: +t[2], y: +t[3], fs: +t[4] }));
  rings.forEach(([x, y]) => {
    const vi = texts.find((t) => t.k === 'vi' && t.x === x && t.y > y), en = texts.find((t) => t.k === 'en' && t.x === x && t.y > y);
    assert.ok(vi.y - vi.fs - (y + 26 + 3.5) >= 6, 'gap under the ring at ' + x);   // the accent top is about 1 x font size above the baseline
    assert.ok(en.y + 8 <= +box[1] + +box[2], 'inside the box at ' + x);
    rings.filter((r) => r[1] > y).forEach((r) => assert.ok(r[1] - 30 >= en.y + 6, 'next row is clear of the English label'));
  });
});

/* ================= Luật 91: VI và EN >= 18, khung rộng <= 400, vừa khung theo text-anchor (cộng dồn <g transform>), giãn dòng VI/EN >= 1,1 ================= */
function checkSvgTextBounds(svg, where) {
  const vb = svg.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/);
  assert.ok(vb, where + ': viewBox');
  const W = +vb[1];
  assert.ok(W <= 400, where + ': viewBox width ' + W + ' > 400');
  const attr = (tag, k) => { const m = tag.match(new RegExp('\\s' + k + '="([^"]*)"')); return m ? m[1] : null; };
  const numOf = (tag, k, d) => { const v = parseFloat(attr(tag, k)); return Number.isNaN(v) ? d : v; };
  const mul = (m, n) => [m[0] * n[0] + m[2] * n[1], m[1] * n[0] + m[3] * n[1], m[0] * n[2] + m[2] * n[3], m[1] * n[2] + m[3] * n[3], m[0] * n[4] + m[2] * n[5] + m[4], m[1] * n[4] + m[3] * n[5] + m[5]];
  const matrixOf = (tag) => {   // translate / scale / rotate, theo thứ tự viết
    let m = [1, 0, 0, 1, 0, 0];
    for (const t of (attr(tag, 'transform') || '').matchAll(/(\w+)\(([^)]*)\)/g)) {
      const v = t[2].trim().split(/[\s,]+/).map(Number);
      if (t[1] === 'translate') m = mul(m, [1, 0, 0, 1, v[0], v[1] || 0]);
      else if (t[1] === 'scale') m = mul(m, [v[0], 0, 0, v.length > 1 ? v[1] : v[0], 0, 0]);
      else if (t[1] === 'rotate') {
        const a = v[0] * Math.PI / 180, c = Math.cos(a), s = Math.sin(a), cx = v[1] || 0, cy = v[2] || 0;
        m = mul(mul(mul(m, [1, 0, 0, 1, cx, cy]), [c, s, -s, c, 0, 0]), [1, 0, 0, 1, -cx, -cy]);
      } else assert.fail(where + ': transform ' + t[1] + ' chưa được đo');
    }
    return m;
  };
  const at = (m, x, y) => [m[0] * x + m[2] * y + m[4], m[1] * x + m[3] * y + m[5]];
  const plain = (s) => s.replace(/<[^>]+>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').trim();
  const rects = [], texts = [];
  const stack = [{ m: [1, 0, 0, 1, 0, 0], bi: 0 }];
  let biId = 0;
  for (const tok of svg.matchAll(/<g\b([^>]*)>|<\/g>|<rect\b([^>]*)\/>|<text\b([^>]*)>([\s\S]*?)<\/text>/g)) {
    const top = stack[stack.length - 1];
    if (tok[0] === '</g>') { stack.pop(); assert.ok(stack.length, where + ': thừa </g>'); }
    else if (tok[1] !== undefined) stack.push({ m: mul(top.m, matrixOf(tok[1])), bi: /class="bi-svg/.test(tok[1]) ? ++biId : top.bi });
    else if (tok[2] !== undefined) {
      const a = tok[2], m = mul(top.m, matrixOf(a));
      if (Math.abs(m[1]) > 1e-6 || Math.abs(m[2]) > 1e-6) continue;   // khung xoay không phải khung chữ
      const p = at(m, numOf(a, 'x', 0), numOf(a, 'y', 0)), r = at(m, numOf(a, 'x', 0) + numOf(a, 'width', 0), numOf(a, 'y', 0) + numOf(a, 'height', 0));
      rects.push({ x: Math.min(p[0], r[0]), y: Math.min(p[1], r[1]), w: Math.abs(r[0] - p[0]), h: Math.abs(r[1] - p[1]) });
    } else {
      const a = tok[3], m = mul(top.m, matrixOf(a));
      const k = Math.hypot(m[0], m[1]), fs = numOf(a, 'font-size', 18), isEn = /\bclass="[^"]*\ben\b/.test(a);
      const spans = [...tok[4].matchAll(/<tspan\b([^>]*)>([^<]*)<\/tspan>/g)].map((s) => ({ a: s[1], t: s[2] }));
      let y = numOf(a, 'y', 0);
      (spans.length ? spans : [{ a: '', t: tok[4] }]).forEach((s) => {
        y += numOf(s.a, 'dy', 0);
        const txt = plain(s.t);
        if (!txt) return;
        const p = at(m, numOf(s.a, 'x', numOf(a, 'x', 0)), y);
        texts.push({ txt, x: p[0], y: p[1], fs: fs * k, isEn, bi: top.bi, anchor: attr(a, 'text-anchor') || 'start' });
      });
    }
  }
  assert.equal(stack.length, 1, where + ': thiếu </g>');
  const boxes = rects.filter((r) => r.w > 24 && r.h >= 24 && r.w < W - 1);   // chỉ bỏ nền phủ hết khung
  for (let id = 1; id <= biId; id++) {
    const vis = texts.filter((t) => t.bi === id && !t.isEn), ens = texts.filter((t) => t.bi === id && t.isEn);
    if (!vis.length || !ens.length) continue;
    const v = vis[vis.length - 1], e = ens[0];
    if (Math.abs(v.x - e.x) < 40) assert.ok(e.y - v.y >= 1.1 * v.fs - 1e-6, where + ' VI/EN gap ' + (e.y - v.y) + ' < 1.1 x ' + v.fs + ' "' + e.txt + '"');
  }
  texts.forEach(({ txt, x, y, fs, anchor }) => {
    assert.ok(fs >= 18 - 1e-6, where + ' font-size ' + fs + ' for "' + txt + '"');
    const estW = txt.length * 0.55 * fs;
    let left = x, right = x + estW;
    if (anchor === 'middle') { left = x - estW / 2; right = x + estW / 2; }
    else if (anchor === 'end') { left = x - estW; right = x; }
    assert.ok(left >= 2 && right <= W - 2, where + ' canvas overflow "' + txt + '" [' + left.toFixed(1) + ',' + right.toFixed(1) + '] W=' + W);
    const box = boxes.filter((r) => x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h + 4)
      .sort((a, b) => a.w * a.h - b.w * b.h)[0];
    if (box) {
      assert.ok(left >= box.x + 2 && right <= box.x + box.w - 2,
        where + ' box overflow "' + txt + '" [' + left.toFixed(1) + ',' + right.toFixed(1) + '] in [' + box.x + ',' + (box.x + box.w) + ']');
    }
  });
}

test('luật 91: chữ SVG (VI, EN) >= 18, vừa khung theo text-anchor và giãn dòng VI/EN (+ 6 ca phủ định)', () => {
  const figs = figures().filter((f) => !/<image\b/.test(f.svg));
  assert.ok(figs.length >= 30, 'figures found: ' + figs.length);
  figs.forEach((f) => checkSvgTextBounds(f.svg, f.alt.vi.slice(0, 50)));
  const svg = (w, inner) => '<svg viewBox="0 0 ' + w + ' 120">' + inner + '</svg>';
  // một nhãn hợp lệ phải qua, để biết các ca dưới trượt đúng vì lỗi đã cài
  checkSvgTextBounds(svg(400, '<rect x="100" y="20" width="200" height="70"/><g transform="translate(100 10)"><g class="bi-svg"><text class="vi" x="100" y="40" text-anchor="middle" font-size="18">Bầu nhuỵ</text><text class="en" x="100" y="61" text-anchor="middle" font-size="18">Ovary</text></g></g>'), 'pos');
  assert.throws(() => checkSvgTextBounds(svg(400, '<rect x="100" y="20" width="120" height="60" rx="8"/><text x="160" y="56" text-anchor="middle" font-size="18">Chuỗi chữ rất dài vượt khung</text>'), 'neg-box-overflow'), /box overflow/);
  assert.throws(() => checkSvgTextBounds(svg(400, '<rect x="20" y="20" width="180" height="60" rx="8"/><text x="150" y="56" text-anchor="middle" font-size="18">Chữ lệch mép phải</text>'), 'neg-middle-offcenter'), /box overflow/);
  assert.throws(() => checkSvgTextBounds(svg(400, '<text x="30" y="56" text-anchor="middle" font-size="18">Tràn mép</text>'), 'neg-canvas'), /canvas overflow/);
  assert.throws(() => checkSvgTextBounds(svg(400, '<g class="bi-svg"><text class="vi" x="200" y="40" text-anchor="middle" font-size="18">Noãn</text><text class="en" x="200" y="61" text-anchor="middle" font-size="14">Ovule</text></g>'), 'neg-en-14'), /font-size 14/);
  assert.throws(() => checkSvgTextBounds(svg(640, '<text x="200" y="56" text-anchor="middle" font-size="18">Noãn</text>'), 'neg-w-640'), /width 640/);
  assert.throws(() => checkSvgTextBounds(svg(400, '<g transform="translate(150 0)"><g transform="translate(200 0)"><text x="0" y="56" font-size="18">Bầu nhuỵ</text></g></g>'), 'neg-nested-g'), /canvas overflow/);
});
