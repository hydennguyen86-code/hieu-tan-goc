/* [Qoder-dot10] m7-isosceles (Toán 7 KNTT Bài 16 "Tam giác cân. Đường trung trực của đoạn thẳng").
 * Bốn tầng, không tin hình vẽ: (1) validator + metadata + ranh giới nội dung Bài 16,
 * (2) model thuần của widget fold, (3) mọi con số ghi trong chữ (đáp án, feedback, số đo),
 * (4) mọi tam giác trong SVG: toạ độ đọc lại từ chuỗi <svg>, đo cạnh và góc bằng lượng giác.
 * Run: node --test tests/m7-isosceles.test.js
 */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const ID = 'm7-isosceles', WIDGET = 'm7-isosceles/fold';
const { KL } = load({ lessons: [ID] });
const lesson = KL.lessons[ID];
const steps = lesson.steps;
const model = KL.widgets[WIDGET].model;

const close = (a, b, eps) => Math.abs(a - b) <= (eps || 1e-9);

/* ---------------------------------------------------------------- 1. schema + phạm vi bài */
test('lesson registers, validates clean and carries the bumped version', () => {
  assert.ok(lesson, 'lesson loaded');
  assert.equal(KL.validate.lesson(lesson).length, 0, 'validator errors: ' + KL.validate.lesson(lesson).join(' | '));
  assert.equal(lesson.id, ID);
  assert.equal(lesson.version, 6, 'NC-NEON-05: switched teaching example to 30°/75°/75°, balanced options, Rule 91 SVG check');
  assert.equal(lesson.minutes, 30);
  assert.ok(lesson.terms.length >= 3 && lesson.terms.length <= 12, 'terms count ' + lesson.terms.length);
  assert.ok(lesson.videos.length >= 2 && lesson.videos.length <= 6);
  assert.ok(lesson.videos.some((v) => v.lang === 'vi') && lesson.videos.some((v) => v.lang === 'en'), 'both languages');
  lesson.videos.forEach((v) => {
    require('./helpers').assertVideo(v);
    assert.ok(v.title.vi && v.title.en, 'video title bilingual');
  });
});

test('stays inside Bài 16: no Bài 15 congruence cases, no thống kê, no quan hệ cạnh–góc', () => {
  const all = JSON.stringify(lesson).toLowerCase();
  // Bài 17 (thu thập – biểu đồ – tần số) belongs to m7-data.
  assert.ok(!/biểu đồ|tần số|dãy dữ liệu|số trung bình|trung vị|thống kê/.test(all), 'no Bài 17 data content');
  // Bài 15 (cạnh huyền – cạnh góc vuông) lives in m7-right-triangle-congruence.
  assert.ok(!/cạnh huyền - cạnh góc vuông|cạnh huyền–cạnh góc vuông|hai tam giác vuông bằng nhau/.test(all), 'no Bài 15 content');
  // "góc đối diện cạnh lớn hơn" is Bài 31 = m7-triangle-sides; here it may only appear as a forward link.
  assert.ok(!/góc đối diện cạnh lớn hơn|cạnh đối diện góc lớn hơn/.test(all), 'no Bài 31 theorem inside');
  assert.ok(!/lũy thừa|vô tỉ|song song|góc so le trong|trung tuyến|phân giác/.test(all), 'no other lesson\'s vocabulary');
  // the five Bài 16 goals are all present
  ['cạnh bên', 'cạnh đáy', 'góc ở đỉnh', 'góc ở đáy', 'đường trung trực', 'tam giác đều', 'vuông cân', 'trục đối xứng']
    .forEach((w) => assert.ok(all.includes(w), 'must teach ' + w));
});

test('every step exists and practice covers the kinds the validator demands', () => {
  ['hook', 'explore', 'why', 'summary', 'practice', 'apply', 'review'].forEach((k) => assert.ok(steps[k], k));
  const kinds = steps.practice.questions.map((q) => q.kind);
  assert.ok(kinds.includes('find-error'), 'has find-error');
  assert.ok(kinds.includes('what-if'), 'has what-if');
  assert.ok(kinds.includes('connect'), 'has connect (the lesson has prerequisites)');
  assert.ok(kinds.filter((k) => k === 'compute').length <= 2, 'at most 2 compute, got ' + kinds.join(','));
  assert.equal(steps.practice.questions.length >= 4 && steps.practice.questions.length <= 8, true, 'practice size');
  const applyScored = steps.apply.questions.filter((q) => q.type !== 'open');
  assert.equal(applyScored.length >= 2 && applyScored.length <= 5, true, 'apply size');
  assert.ok(steps.apply.questions.length - applyScored.length <= 1, 'at most one own-words question');
  assert.equal(steps.practice.questions.map((q) => q.id).join(','), 'p-parts,p-myth,p-apex,p-base,p-eq,p-multi,p-connect,p-iso-sort');
  assert.equal(steps.apply.questions.map((q) => q.id).join(','), 'a-fold,a-missing,a-cake,a-roof,a-fold-order,a-own');
  assert.equal(steps.review.cards.map((c) => c.id).join(','), 'parts,property,converse,equilateral,right-iso,bisector,not-bisector,compass');
});

test('summary links exist in the manifest and cover the prerequisites', () => {
  const links = steps.summary.links.map((l) => l.lesson);
  KL.nodes[ID].prerequisites.forEach((p) => assert.ok(links.includes(p), 'links cover prerequisite ' + p));
  links.forEach((l) => assert.ok(KL.nodes[l], 'linked lesson exists: ' + l));
  assert.equal(links.join(','), 'm7-congruent-triangles,m7-angles,m7-right-triangle-congruence,m7-triangle-sides');
  assert.equal(steps.review.cards.length >= 5 && steps.review.cards.length <= 10, true, 'review size');
});

/* ---------------------------------------------------------------- picture-first ceilings (grade 7) */
const OLDER = { chain: 24, text: 40, callout: 45, check: 35, keyPoint: 14 };
const words = (s) => s.replace(/\*\*/g, '').split(/\s+/).filter(Boolean).length;
const chains = () => steps.why.blocks.filter((b) => b.type === 'chain');

test('picture-first limits hold (and visual-first.test.js never sees an unlisted id)', () => {
  assert.equal(steps.why.blocks.map((b) => b.type).join(','), 'chain,callout,chain,check,chain,figure,check,callout');
  assert.ok(steps.why.blocks.length <= 14, 'step 3 has ' + steps.why.blocks.length + ' blocks (<=14)');
  assert.ok(chains().length >= 1);
  chains().forEach((b) => b.items.forEach((it, i) => {
    assert.ok(it.svg && it.alt && it.text, 'chain item needs { svg, alt, text }');
    assert.ok(it.alt.vi && it.alt.en, 'alt must be bilingual');
    assert.ok(words(it.text.vi) <= OLDER.chain && words(it.text.en) <= OLDER.chain, 'chain item too long: ' + it.text.vi);
  }));
  steps.why.blocks.forEach((b, i) => {
    if (b.type === 'text') assert.ok(words(b.text.vi) <= OLDER.text, 'text block ' + i);
    if (b.type === 'callout') assert.ok(words(b.text.vi) <= OLDER.callout, 'callout ' + i + ' has ' + words(b.text.vi) + ' words');
    if (b.type === 'check') assert.ok(words(b.question.prompt.vi) <= OLDER.check, 'check ' + i);
  });
  const kp = steps.summary.keyPoints;
  assert.ok(kp.length >= 3 && kp.length <= 6, 'keyPoints 3..6');
  kp.forEach((k, i) => {
    assert.ok(k.svg && k.alt && k.text, 'key point ' + i + ' needs a picture');
    assert.ok(words(k.text.vi) <= OLDER.keyPoint, 'key point too long: ' + k.text.vi);
  });
  const myths = steps.why.blocks.filter((b) => b.type === 'callout' && b.kind === 'myth');
  assert.equal(myths.length, 2, 'two myth callouts');
});

test('no glyph the app font lacks, no ALL-CAPS shouting in Vietnamese, English stays accent-free', () => {
  const raw = JSON.stringify(lesson);
  assert.ok(!/[\u{1D400}-\u{1D7FF}]/u.test(raw), 'math-alphabet letters (U+1D400–U+1D7FF) render as tofu');
  const viet = /[àáâãèéêìíòóôõùúýăđĩũơưạảấầẩẫậắằẳẵặẹẻẽếềểễệỉịọỏốồổỗộớờởỡợụủứừửữựỳỵỷỹ]/i;
  [...raw.matchAll(/"vi":"((?:[^"\\]|\\.)*)"/g)].forEach((m) => {
    const s = m[1].replace(/\\"/g, '"');
    [...s.matchAll(/\b[A-ZĐ]{3,}\b/g)].forEach((r) => {
      assert.ok(/^[ABCDEFMNOPST]+$/.test(r[0]), 'shouting word in vi text: ' + r[0] + ' -> ' + s.slice(0, 70));
    });
  });
  [...raw.matchAll(/"en":"((?:[^"\\]|\\.)*)"/g)].forEach((m) => {
    assert.ok(!viet.test(m[1]), 'en text carries Vietnamese accents: ' + m[1].slice(0, 70));
  });
});

test('the correct option is not the longest one (option-balance limit 40%)', () => {
  const qs = [steps.why.blocks[3].question, ...steps.practice.questions, ...steps.apply.questions];
  let n = 0, longest = 0; const hits = [];
  qs.forEach((q) => {
    if (q.type !== 'mcq' || !q.options || q.options.length < 3) return;
    if (q.options.filter((o) => o.correct).length !== 1) return;
    n++;
    const len = q.options.map((o) => o.text.vi.length), c = q.options.findIndex((o) => o.correct), max = Math.max(...len);
    if (len[c] === max && len.filter((l) => l === max).length === 1) { longest++; hits.push(q.id); }
  });
  assert.equal(n, 11, 'eleven scored multiple-choice questions');
  assert.ok(longest / n <= 0.4, 'correct option is the unique longest in ' + longest + '/' + n + ': ' + hits.join(', '));
});

/* ---------------------------------------------------------------- 2. the pure model */
test('model: the widget advertises three modes and clamps the apex to whole degrees', () => {
  assert.equal(model.MODES.join(','), 'apex,bisector,compass');
  assert.equal(model.MIN_APEX, 10); assert.equal(model.MAX_APEX, 170);
  assert.equal(model.LEG, 5); assert.equal(model.HALF, 3); assert.equal(model.RADIUS, 4);
  assert.equal(model.clampApex(40), 40);
  assert.equal(model.clampApex(59.6), 60, 'rounded, never a float on screen');
  assert.equal(model.clampApex(171), 170); assert.equal(model.clampApex(-40), 10);
  assert.equal(model.clampApex('abc'), 90, 'garbage falls back to the right angle, never NaN');
});

test('model: base angles and apex angle invert each other', () => {
  const b = model.baseAngles(40);
  assert.equal(b.b1 + ',' + b.b2, '70,70', 'the lesson\'s 40° apex gives 70°; 70°');
  assert.equal(model.apexOfBase(70), 40, 'and the reverse walk returns 40°');
  assert.equal(model.apexOfBase(45), 90, 'a 45° base is the right isosceles case');
  assert.equal(model.apexOfBase(60), 60, '60° base -> 60° apex -> đều');
  assert.equal(model.apexOfBase(90), null, 'a 90° base angle is impossible');
  assert.equal(model.apexOfBase(0), null); assert.equal(model.apexOfBase(-5), null);
  for (let a = model.MIN_APEX; a <= model.MAX_APEX; a += 10) {
    const g = model.baseAngles(a);
    assert.equal(g.b1 + g.b2 + a, 180, 'angle sum at apex ' + a);
    assert.ok(model.baseAlwaysAcute(a), 'base angle stays acute at apex ' + a);
    assert.equal(model.apexOfBase(g.b1), a, 'inverts back at apex ' + a);
  }
});

test('model: the sides follow from the apex angle, checked twice', () => {
  assert.ok(close(model.baseOf(5, 40), 3.4202, 1e-4), 'base of legs 5, apex 40° is 3,42 cm');
  assert.ok(close(model.heightOf(5, 40), 4.6985, 1e-4), 'the fold AD is 4,70 cm, not 5');
  assert.ok(close(model.baseOf(5, 40) ** 2 / 4 + model.heightOf(5, 40) ** 2, 25, 1e-9), 'Pythagoras on the half triangle');
  assert.ok(close(model.baseOf(5, 60), 5, 1e-12), 'apex 60° -> đều: base equals the leg');
  assert.ok(close(model.heightOf(5, 60), 4.3301, 1e-4), 'apex 60° height 4,33');
  const apex = model.apexOf(5, 6);
  assert.ok(close(apex, 73.7398, 1e-4), 'legs 5 with base 6 -> apex 73,74°');
  assert.ok(close(apex, 2 * Math.asin(6 / 10) * 180 / Math.PI, 1e-9), 'same number from arcsin');
  assert.equal(model.apexOf(3, 6), null, 'base 2·leg is degenerate -> refused');
  assert.equal(model.apexOf(5, 11), null, 'triangle inequality holds');
  const leg = model.legOf(6, 40);
  assert.ok(close(leg, 8.7714, 1e-4), 'to draw base 6 under a 40° apex the legs are 8,77');
  assert.ok(close(model.baseOf(leg, 40), 6, 1e-9), 'legOf and baseOf round-trip');
  assert.ok(close(model.apexOf(leg, 6), 40, 1e-9), 'legOf and apexOf round-trip');
  const cos = 1 - model.baseOf(5, 40) ** 2 / (2 * 25);
  assert.ok(close(Math.acos(cos) * 180 / Math.PI, 40, 1e-9), 'law of cosines agrees');
  // the p-connect distractor: base 6 with legs 4 is a real, obtuse-apex triangle
  const wide = model.apexOf(4, 6);
  assert.ok(wide > 90, 'a base longer than a leg exists: apex ' + wide.toFixed(2) + '°');
});

test('model: equilateral, right isosceles and the acute-base corollary', () => {
  assert.equal(model.isEquilateral(60), true); assert.equal(model.isEquilateral(40), false);
  assert.equal(model.isRightIsosceles(90), true); assert.equal(model.isRightIsosceles(40), false);
  const r = model.baseAngles(90);
  assert.equal(r.b1 + ',' + r.b2, '45,45', 'BT 4.26: vuông cân has 45°; 45°');
  assert.equal(model.baseAngles(60).b1, 60, 'a 60° apex is forced to equilateral');
});

test('model: what the perpendicular bisector really tests is equal distance', () => {
  const A = { x: 0, y: 0 }, B = { x: 6, y: 0 };
  const e = model.equidist({ x: 3, y: 4 }, A, B);
  assert.ok(close(e.MA, 5, 1e-12) && close(e.MB, 5, 1e-12) && e.delta === 0, 'M(3,4): MA = MB = 5 (3-4-5)');
  assert.equal(model.onBisector({ x: 3, y: 4 }, A, B), true);
  assert.equal(model.onBisector({ x: 3, y: 0 }, A, B), true, 'the midpoint itself is on it');
  const off = model.equidist({ x: 4, y: 3 }, A, B);
  assert.ok(close(off.MA, 5, 1e-12) && close(off.MB, Math.sqrt(13), 1e-12), 'M(4,3): MA = 5 but MB = √13 ≈ 3,61');
  assert.equal(model.onBisector({ x: 4, y: 3 }, A, B), false, 'not equally far -> not on the bisector');
  assert.equal(model.foot(A, B).x + ',' + model.foot(A, B).y, '3,0');
  const g = model.bisectorPoint(4);
  assert.equal(g.M.y, 4, 'the widget starts M at height 4');
  assert.equal(model.bisectorPoint(10).M.y, 6, 'height clamps at 6');
  assert.equal(model.bisectorPoint(-3).M.y, 1, 'and at 1 from below');
  assert.equal(model.bisectorPoint(0).M.y, 4, 'a zero height falls back to 4, never to 0');
  assert.equal(model.bisectorPoint('x').M.y, 4, 'garbage falls back to 4 too');
});

test('model: the compass construction needs a radius wider than half of AB', () => {
  const A = { x: -3, y: 0 }, B = { x: 3, y: 0 };
  assert.equal(model.arcPair(A, B, 3), null, 'r = AB/2 exactly: the arcs only touch, no crossing');
  assert.equal(model.arcPair(A, B, 2), null, 'r too small: nothing to draw');
  const p = model.arcPair(A, B, 4);
  assert.ok(close(p.h, Math.sqrt(7), 1e-12), 'the crossings stand √7 ≈ 2,65 above and below');
  assert.ok(close(model.dist(p.M, A), 4, 1e-12) && close(model.dist(p.M, B), 4, 1e-12), 'MA = MB = r');
  assert.ok(close(model.dist(p.N, A), 4, 1e-12) && close(model.dist(p.N, B), 4, 1e-12), 'and the same for N');
  assert.equal(p.M.x + ',' + p.N.x, '0,0', 'both crossings sit on x = 0');
  assert.ok(close(p.M.y, -p.N.y, 1e-12), 'M and N mirror across AB');
  assert.equal(model.onBisector(p.M, A, B), true, 'so MN really is the perpendicular bisector');
});

test('model: triMath/triPoints build the triangle from the numbers, not by eye', () => {
  const t = model.triMath(40, 5);
  assert.ok(close(model.dist(t.A, t.B), 5, 1e-9) && close(model.dist(t.A, t.C), 5, 1e-9), 'legs 5 in math units');
  assert.ok(close(model.angleAt(t.A, t.B, t.C), 40, 1e-9), 'apex measured from coordinates is 40°');
  const p = model.triPoints(40, 5, 26, { x: 200, y: 176 });
  assert.ok(close(model.dist(p.A, p.B), model.dist(p.A, p.C), 1e-9), 'pixel space keeps the legs equal');
  assert.ok(close(model.angleAt(p.A, p.B, p.C), 40, 1e-9), 'and the angle survives the y flip');
  assert.equal(p.B.y + ',' + p.C.y, p.O.y + ',' + p.O.y, 'the base lies flat');
  assert.equal(model.triPoints(80, 5, 20, { x: 0, y: 100 }).O.x, 0, 'O is the origin of the base');
});

/* ---------------------------------------------------------------- 3. every number in the words */
const correct = (q) => q.options.findIndex((o) => o.correct);
const allQ = [...steps.practice.questions, ...steps.apply.questions];

test('practice answers, recomputed from the model', () => {
  const byId = (id) => allQ.find((q) => q.id === id);
  assert.equal(correct(byId('p-parts')), 0, 'isosceles at P: MN is the base, PM and PN the legs');
  assert.equal(correct(byId('p-myth')), 1, 'only the two base angles match');
  assert.equal(correct(byId('p-apex')), 0, 'base 70° -> apex 40°');
  assert.equal(180 - 2 * 70, 40, 'and by hand: 180 − 140');
  assert.equal(model.apexOfBase(70), 40);
  assert.equal(correct(byId('p-base')), 0, 'opening the apex shrinks both base angles');
  assert.ok(model.baseAngles(40).b1 > model.baseAngles(90).b1, 'the what-if direction is real');
  assert.equal(model.baseAngles(90).b1, 45);
  assert.equal(correct(byId('p-eq')), 0, 'one 60° angle makes it equilateral');
  assert.equal(correct(byId('p-connect')), 0, 'equal base angles summing under 180° are acute');
  const multi = byId('p-multi');
  assert.equal(multi.type, 'multi', 'one multiple-answer question');
  assert.equal(multi.options.filter((o) => o.correct).map((o, i, a) => multi.options.indexOf(o)).join(','), '0,1');
  assert.equal(multi.options.length, 4);
});

test('apply answers: the roof, the fold and the off-centre apex', () => {
  const byId = (id) => steps.apply.questions.find((q) => q.id === id);
  assert.equal(correct(byId('a-fold')), 0, 'A on the bisector of BC is what makes AB = AC');
  assert.equal(correct(byId('a-missing')), 1, 'a midpoint line that is not square is not an axis');
  assert.equal(correct(byId('a-cake')), 1, 'the fold runs apex -> midpoint of the base');
  assert.equal(correct(byId('a-roof')), 0, 'C on the bisector of AB gives CA = CB');
  const roof = byId('a-roof');
  assert.match(roof.options[0].text.vi, /trung trực/, 'the reason is the bisector, not a length');
  const roofText = JSON.stringify(roof);
  assert.ok(!/√|5,4|5\.4|hypotenuse|cạnh huyền/.test(roofText), 'no square roots: Pythagoras is grade 8');
  const fold = byId('a-fold'), miss = byId('a-missing');
  assert.match(fold.explain.vi, /A nằm trên trung trực BC/, 'a-fold reasons from A on the bisector, not backwards');
  assert.match(miss.explain.vi, /A' không nằm trên trung trực BC/, 'a-missing names the real reason for A\'BC');
  assert.ok(!/chung đáy|share base|sharing base/.test(JSON.stringify(steps.apply)), 'the two bases are only equal in length, not shared');
  assert.equal(ticksOf(roof.figure.svg).length, 0, 'the a-roof picture does not tick CA and CB equal: that is the answer');
  assert.ok(!label(roof.figure.svg, 'CA = CB'), 'nor print CA = CB');
  assert.equal(rightsOf(roof.figure.svg).length, 1, 'it does show the right angle at the midpoint (C on the bisector)');
  assert.ok(steps.apply.mission.vi.length > 80, 'a real hands-on paper-fold mission');
});

test('hook and the check card: 40° apex, 70° base, and 140° is the pair not one angle', () => {
  assert.equal(steps.hook.answer, 1, 'the compass answer is the second option');
  assert.ok(steps.hook.options.length === 2, 'the hook is a two-way guess');
  assert.ok(steps.hook.reveal.vi.includes('đường trung trực'), 'the reveal names the concept');
  const key = steps.hook.options[steps.hook.answer].text.vi;
  assert.match(key, /trung trực/, 'the keyed hook answer is the bisector of the floor');
  assert.match(key, /5 cm/, 'measured 5 cm up');
  assert.match(steps.hook.options[0].text.vi, /tuỳ ý/, 'the arcs option uses any radius, so it does not fix the height');
  assert.match(steps.hook.reveal.vi, /chưa chắc ở độ cao 5 cm/, 'the reveal says why the arcs are not enough');
  assert.ok(steps.hook.reveal.vi.length > 40 && steps.hook.reveal.en.length > 40);
  const blk = steps.why.blocks[3];
  assert.equal(blk.type, 'check');
  const q = blk.question;
  assert.equal(q.id, 'w-base'); assert.equal(q.kind, 'compute');
  assert.equal(correct(q), 1, 'the scored answer is 70°');
  assert.equal(q.options.map((o) => o.text.vi).join(','), '40°,70°,140°');
  assert.equal(180 - 40, 140, '140° is what the two base angles share between them');
  assert.equal(140 / 2, 70);
  assert.match(q.options[2].feedback.vi, /tổng của hai góc đáy/, 'the 140° trap is explained as a sum');
  assert.ok(q.figure.svg.length > 200, 'the check card shows the 40° triangle');
  assert.equal(labels(q.figure.svg, '70°').length, 0, 'the answer 70° is not printed on the question picture');
  assert.equal(labels(q.figure.svg, '?').length, 2, 'both base angles carry a question mark');
  assert.ok(!/70/.test(q.figure.alt.vi + q.figure.alt.en), 'nor spelled out in the alt text');
});

test('myth callouts and feedback quote angles that actually exist', () => {
  const myths = steps.why.blocks.filter((b) => b.type === 'callout');
  assert.match(myths[0].text.vi, /30°; 75°; 75°/, 'the apex-is-not-a-base-angle myth');
  assert.match(myths[0].text.en, /30°; 75°; 75°/, 'and the English myth quotes the same triangle');
  assert.ok(model.baseAngles(30).b1 === 75, 'and 30/75/75 sums to 180');
  assert.equal(30 + 75 + 75, 180);
  assert.match(myths[1].text.vi, /Chỉ tam giác cân/, 'the second myth is the fold line');
  // the find-error twin says the apex is only 30° while the base is 75°
  const err = steps.practice.questions.find((q) => q.id === 'p-myth');
  assert.match(err.options[1].feedback.vi, /75° chứ không phải 30°/);
  assert.equal(model.baseAngles(40).b1 !== 40, true);
});

test('review cards are bilingual, unique and say the same thing as the model', () => {
  const cards = steps.review.cards;
  cards.forEach((c) => {
    assert.ok(c.front.vi && c.front.en && c.back.vi && c.back.en, c.id + ' bilingual');
    assert.ok(c.figure && c.figure.svg && c.figure.alt.vi && c.figure.alt.en, c.id + ' needs a picture');
  });
  const ids = cards.map((c) => c.id);
  assert.equal(new Set(ids).size, ids.length, 'ids unique inside the lesson');
  assert.match(cards.find((c) => c.id === 'property').back.vi, /c\.c\.c/, 'the property card cites SSS');
  assert.match(cards.find((c) => c.id === 'right-iso').back.vi, /45/, '45° on both base angles');
  assert.match(cards.find((c) => c.id === 'compass').back.vi, /lớn hơn nửa AB/, 'radius > AB/2 is reviewed');
  assert.ok(close(Math.sqrt(7), 2.6458, 1e-4), 'the crossing height the widget prints');
});

/* ---------------------------------------------------------------- 4. reading the SVG back */
const DEG = 180 / Math.PI;
const dist = (P, Q) => Math.hypot(P.x - Q.x, P.y - Q.y);
const angleAt = (V, P, Q) => Math.acos(((P.x - V.x) * (Q.x - V.x) + (P.y - V.y) * (Q.y - V.y)) /
  (dist(V, P) * dist(V, Q))) * DEG;
const attrsOf = (s) => { const o = {}; for (const r of s.matchAll(/([\w:-]+)="([^"]*)"/g)) o[r[1]] = r[2]; return o; };
const unesc = (t) => t.replace(/<[^>]+>/g, '').replace(/&gt;/g, '>').replace(/&lt;/g, '<').replace(/&amp;/g, '&').trim();
const viewBox = (svg) => { const m = /viewBox="0 0 ([\d.]+) ([\d.]+)"/.exec(svg); return { W: +m[1], H: +m[2] }; };
const polys = (svg) => [...svg.matchAll(/<polygon points="([^"]+)"/g)].map((r) =>
  r[1].trim().split(/\s+/).map((p) => { const [x, y] = p.split(',').map(Number); return { x, y }; }));
const linesOf = (svg) => [...svg.matchAll(/<line\b([^>]*?)\/?>/g)].map((r) => {
  const a = attrsOf(r[1]); return { p: { x: +a.x1, y: +a.y1 }, q: { x: +a.x2, y: +a.y2 }, w: +a['stroke-width'] || 1, stroke: a.stroke, dash: a['stroke-dasharray'] || null };
});
const textsOf = (svg) => [...svg.matchAll(/<text\b([^>]*)>([\s\S]*?)<\/text>/g)].map((r) => {
  const a = attrsOf(r[1]); return { x: +a.x, y: +a.y, size: +a['font-size'], cls: a.class || '', anchor: a['text-anchor'] || 'start', t: unesc(r[2]) };
});
const pathsOf = (svg) => [...svg.matchAll(/<path d="([^"]+)"[^>]*?(?:fill="([^"]*)")?[^>]*?(?:stroke="([^"]*)")?/g)]
  .map((r) => ({ d: r[1], fill: r[2], stroke: r[3] }));
/** tam giác tô góc: M vertex L arm A r,r 0 0 1 arm Z */
const wedgesOf = (svg) => [...svg.matchAll(/<path d="M([-\d.]+),([-\d.]+) L([-\d.]+),([-\d.]+) A([\d.]+),([\d.]+) 0 0 1 ([-\d.]+),([-\d.]+) Z" fill="([^"]*)"/g)]
  .map((r) => ({ v: { x: +r[1], y: +r[2] }, p: { x: +r[3], y: +r[4] }, q: { x: +r[7], y: +r[8] }, r: +r[5], fill: r[9] }))
  .map((w) => Object.assign(w, { angle: angleAt(w.v, w.p, w.q) }));
const arcsOf = (svg) => [...svg.matchAll(/<path d="M([-\d.]+),([-\d.]+) A([\d.]+),([\d.]+) 0 ([01]) ([01]) ([-\d.]+),([-\d.]+)" fill="none" stroke="([^"]*)"/g)]
  .map((r) => ({ p: { x: +r[1], y: +r[2] }, r: +r[3], q: { x: +r[7], y: +r[8] }, stroke: r[9] }));
const rightsOf = (svg) => pathsOf(svg).filter((p) => /^M[-\d.,]+ L[-\d.,]+ L[-\d.,]+$/.test(p.d));
/** vạch dấu cạnh: đoạn ngắn, nét 3 */
const ticksOf = (svg) => linesOf(svg).filter((l) => l.w === 3 && dist(l.p, l.q) < 20);
const count = (svg, tag) => svg.split('<' + tag).length - 1;
const label = (svg, txt) => textsOf(svg).find((t) => t.t === txt);
const labels = (svg, txt) => textsOf(svg).filter((t) => t.t === txt);

const fig = {
  roof: steps.hook.figure.svg,
  names: steps.why.blocks[0].items[0].svg,
  fold: steps.why.blocks[0].items[1].svg,
  converse: steps.why.blocks[0].items[2].svg,
  equi: steps.why.blocks[2].items[0].svg,
  right: steps.why.blocks[2].items[1].svg,
  check: steps.why.blocks[3].question.figure.svg,
  bisect: steps.why.blocks[4].items[0].svg,
  notbisect: steps.why.blocks[4].items[1].svg,
  compass: steps.summary.keyPoints[5].svg,
  map: steps.summary.figure.svg,
  practice: steps.practice.questions.find((q) => q.id === 'p-apex').figure.svg,
  drill: steps.apply.figure.svg
};

test('every card is a 400-wide SVG with exactly one background rect', () => {
  Object.keys(fig).forEach((k) => {
    assert.match(fig[k], /^<svg viewBox="0 0 400 \d+"/, k + ' uses the shared frame');
    assert.equal(count(fig[k], 'rect'), 1, k + ' draws only the card background');
    assert.ok(polys(fig[k]).length <= 4, k + ' draws at most four triangles');
  });
});

/* Bảng tam giác cân: cạnh bên = cạnh bên, góc dựng từ toạ độ = số ghi trên hình. */
const CARDS = [
  { key: 'names', apex: 30, base: 75, names: 'A,B,C', baseLabels: 2 },
  { key: 'fold', apex: 30, base: 75, names: 'A,B,C', baseLabels: 2 },
  { key: 'check', apex: 40, base: 70, names: 'A,B,C', baseLabels: 0 },
  { key: 'converse', apex: 80, base: 50, names: 'P,M,N', baseLabels: 2 },
  { key: 'equi', apex: 60, base: 60, names: 'A,B,C', baseLabels: 3 },
  { key: 'right', apex: 90, base: 45, names: 'A,B,C', baseLabels: 2 },
  { key: 'practice', apex: 40, base: 70, names: 'D,E,F', baseLabels: 1 }
];

test('the isosceles cards are really isosceles and the drawn angle equals the printed one', () => {
  CARDS.forEach((c) => {
    const P = polys(fig[c.key]);
    assert.equal(P.length, 1, c.key + ' draws one triangle');
    const T = P[0];
    assert.ok(close(dist(T[0], T[1]), dist(T[0], T[2]), 0.01), c.key + ' legs are equal: ' + dist(T[0], T[1]).toFixed(2) + ' vs ' + dist(T[0], T[2]).toFixed(2));
    assert.ok(close(angleAt(T[0], T[1], T[2]), c.apex, 0.2), c.key + ' apex measures ' + angleAt(T[0], T[1], T[2]).toFixed(2) + ', text says ' + c.apex);
    const b1 = angleAt(T[1], T[0], T[2]), b2 = angleAt(T[2], T[0], T[1]);
    assert.ok(close(b1, b2, 0.05), c.key + ' base angles match: ' + b1.toFixed(2) + ' vs ' + b2.toFixed(2));
    assert.ok(close(b1, c.base, 0.2), c.key + ' base measures ' + b1.toFixed(2) + ', text says ' + c.base);
    assert.equal(Math.round(angleAt(T[0], T[1], T[2]) + b1 + b2), 180, c.key + ' angle sum on screen');
    assert.ok(labels(fig[c.key], c.apex + '°').length + labels(fig[c.key], '?').length >= 1, c.key + ' labels the apex');
    assert.equal(labels(fig[c.key], c.base + '°').length, c.baseLabels, c.key + ' prints ' + c.base + '° ' + c.baseLabels + ' times');
    const NS = c.names.split(',');
    assert.equal(labels(fig[c.key], NS[0]).length, 1, c.key + ' vertex ' + NS[0]);
    assert.equal(labels(fig[c.key], NS[1]).length, 1, c.key + ' vertex ' + NS[1]);
    assert.equal(labels(fig[c.key], NS[2]).length, 1, c.key + ' vertex ' + NS[2]);
  });
});

test('the angle shading sits on the vertices the labels name', () => {
  [['names', 30, 75], ['fold', 30, 75], ['check', 40, 70], ['converse', 80, 50], ['equi', 60, 60], ['right', 90, 45]].forEach(([k, apex, base]) => {
    const w = wedgesOf(fig[k]);
    assert.equal(w.length, 3, k + ' shades three angles');
    const pur = w.filter((x) => x.fill === '#7c3aed'), teal = w.filter((x) => x.fill === '#0d9488');
    assert.equal(pur.length, 1, k + ' one purple apex wedge');
    assert.equal(teal.length, 2, k + ' two teal base wedges');
    assert.ok(close(pur[0].angle, apex, 0.6), k + ' purple wedge measures ' + pur[0].angle.toFixed(2) + ' for ' + apex);
    teal.forEach((x) => assert.ok(close(x.angle, base, 0.6), k + ' teal wedge ' + x.angle.toFixed(2) + ' for ' + base));
    const T = polys(fig[k])[0];
    assert.ok(dist(pur[0].v, T[0]) < 0.6, k + ' apex wedge is pinned on the apex');
    assert.ok(teal.some((x) => dist(x.v, T[1]) < 0.6) && teal.some((x) => dist(x.v, T[2]) < 0.6), k + ' base wedges on B and C');
  });
  assert.equal(wedgesOf(fig.practice).length, 0, 'the find-error triangle leaves the angles open');
});

test('the two legs carry one tick each, and the tick lies on the leg', () => {
  const onSeg = (Pt, U, V) => {
    const l2 = dist(U, V) ** 2;
    const t = Math.max(0, Math.min(1, ((Pt.x - U.x) * (V.x - U.x) + (Pt.y - U.y) * (V.y - U.y)) / l2));
    return dist(Pt, { x: U.x + t * (V.x - U.x), y: U.y + t * (V.y - U.y) });
  };
  ['names', 'fold', 'check', 'converse', 'equi', 'right', 'practice'].forEach((k) => {
    const T = polys(fig[k])[0], tk = ticksOf(fig[k]);
    assert.equal(tk.length, 2, k + ' marks exactly two equal sides');
    const near = tk.map((l) => onSeg({ x: (l.p.x + l.q.x) / 2, y: (l.p.y + l.q.y) / 2 }, T[0], T[1]) < onSeg({ x: (l.p.x + l.q.x) / 2, y: (l.p.y + l.q.y) / 2 }, T[0], T[2]) ? 'AB' : 'AC');
    assert.equal(near.sort().join(','), 'AB,AC', k + ' one tick on each leg');
  });
});

test('the fold line runs apex -> midpoint of the base, square to it', () => {
  ['names', 'fold', 'check'].forEach((k) => {
    const T = polys(fig[k])[0];
    const red = linesOf(fig[k]).filter((l) => l.stroke === '#dc2626' && l.dash);
    assert.equal(red.length, 1, k + ' draws one dashed fold');
    assert.ok(dist(red[0].p, T[0]) < 0.6, k + ' the fold starts at the apex');
    const mid = { x: (T[1].x + T[2].x) / 2, y: (T[1].y + T[2].y) / 2 };
    assert.ok(dist(red[0].q, mid) < 0.6, k + ' and lands on the midpoint of BC');
    assert.equal(dist(red[0].q, T[1]).toFixed(1), dist(red[0].q, T[2]).toFixed(1), k + ' the foot really bisects');
    const dot = (red[0].q.x - red[0].p.x) * (T[2].x - T[1].x) + (red[0].q.y - red[0].p.y) * (T[2].y - T[1].y);
    assert.ok(Math.abs(dot) < 1, k + ' fold is square to the base (dot ' + dot.toFixed(3) + ')');
  });
});

test('the bisector card: M is equidistant from A and B and MO is square at the midpoint', () => {
  const svg = fig.bisect, L = linesOf(svg);
  const base = L.find((l) => l.stroke === '#1e293b');
  const d = L.find((l) => l.stroke === '#dc2626' && l.dash);
  const arms = L.filter((l) => l.stroke === '#c2410c' && l.w === 4);
  assert.equal(arms.length, 2, 'MA and MB drawn');
  const M = arms[0].p, A = arms[0].q, B = arms[1].q;
  assert.ok(dist(M, arms[1].p) < 0.01, 'both arms leave the same point');
  assert.equal(dist(M, A).toFixed(2), dist(M, B).toFixed(2), 'MA = MB measured off the picture: ' + dist(M, A).toFixed(1) + ' px');
  assert.ok(close(dist(M, A) / dist(A, B), 5 / 6, 1e-3), 'the 3-4-5 ratio the model uses: ' + dist(M, A).toFixed(1) + ' / ' + dist(A, B).toFixed(1));
  assert.ok(base.p.y === base.q.y, 'AB lies flat');
  assert.ok(d.p.x === d.q.x, 'the bisector is vertical, so it is square to AB');
  const O = { x: d.p.x, y: base.p.y };
  assert.ok(close(O.x, (A.x + B.x) / 2, 0.2), 'it crosses AB at the midpoint');
  assert.ok(M.x === O.x, 'M sits on that vertical line');
  assert.ok(close(Math.abs(M.y - O.y) / Math.abs(O.x - A.x), 4 / 3, 1e-3), 'MO : AO = 4 : 3, the 3-4-5 triangle the widget prints');
  assert.equal(rightsOf(svg).length, 1, 'the square mark is drawn at O');
  assert.equal(ticksOf(svg).length, 2, 'one tick on each of MA, MB');
  ['A', 'B', 'M', 'O'].forEach((n) => assert.ok(label(svg, n), 'vertex ' + n + ' labelled'));
  assert.ok(label(svg, 'MA = MB'), 'the claim is written next to it');
  assert.match(textsOf(svg).map((t) => t.t).join(' '), /MO ⟂ AB tại O/);
});

test('the non-bisector card is square but off-centre, and MA really is longer than MB', () => {
  const svg = fig.notbisect, L = linesOf(svg);
  const base = L.find((l) => l.stroke === '#1e293b');
  const red = L.find((l) => l.stroke === '#dc2626' && l.dash);
  const green = L.find((l) => l.stroke === '#0d9488' && l.dash);
  const seg = L.find((l) => l.stroke === '#c2410c' && l.w === 4);
  const M = seg.p, A = seg.q, B = { x: red.p.x, y: base.p.y };
  assert.ok(red.p.x === red.q.x && base.p.y === base.q.y, 'the red line stands square on AB');
  assert.ok(red.p.x === B.x && A.y === B.y, 'and it lands on the END point B, not in the middle');
  assert.ok(Math.abs(green.p.x - (A.x + B.x) / 2) < 0.1, 'the green line is the one through the midpoint');
  assert.ok(Math.abs(red.p.x - (A.x + B.x) / 2) > 20, 'the square line misses the midpoint by ' + Math.abs(red.p.x - (A.x + B.x) / 2).toFixed(0) + ' px');
  assert.ok(close(dist(M, A) / dist(M, B), Math.SQRT2, 1e-9), 'MA = 78√2 = ' + dist(M, A).toFixed(2) + ' px against MB = ' + dist(M, B).toFixed(0) + ' px');
  assert.ok(dist(M, A) > dist(M, B) + 20, 'so the card may say MA ≠ MB');
  const tk = ticksOf(svg);
  assert.equal(tk.length, 3, 'one tick on MA, two on MB');
  const near = (l, U, V) => {
    const mid = { x: (l.p.x + l.q.x) / 2, y: (l.p.y + l.q.y) / 2 };
    const ab = { x: V.x - U.x, y: V.y - U.y }, t2 = ab.x * ab.x + ab.y * ab.y;
    const k = Math.max(0, Math.min(1, ((mid.x - U.x) * ab.x + (mid.y - U.y) * ab.y) / t2));
    return dist(mid, { x: U.x + k * ab.x, y: U.y + k * ab.y });
  };
  assert.equal(tk.filter((l) => near(l, M, A) < 1.5).length, 1, 'a single mark on the long MA');
  assert.equal(tk.filter((l) => near(l, M, B) < 1.5).length, 2, 'a double mark on the short MB');
  assert.equal(rightsOf(svg).length, 1, 'the right-angle mark sits at B');
  assert.ok(label(svg, 'MA ≠ MB'), 'the caption states the inequality');
});

test('the compass card: two equal arcs, radius wider than half of AB, meeting on the bisector', () => {
  const svg = fig.compass, a = arcsOf(svg), L = linesOf(svg);
  assert.equal(a.length, 2, 'two arcs');
  assert.equal(a[0].r, a[1].r, 'the same radius both times: ' + a[0].r + ' px');
  const base = L.find((l) => l.stroke === '#1e293b');
  const MN = L.find((l) => l.stroke === '#dc2626' && l.dash);
  const M = { x: MN.p.x, y: Math.min(MN.p.y, MN.q.y) }, N = { x: MN.q.x, y: Math.max(MN.p.y, MN.q.y) };
  const r = a[0].r;
  assert.ok(M.x === N.x, 'MN is drawn as a vertical line');
  const cy = (M.y + N.y) / 2;
  assert.ok(close(base.p.y, cy, 0.3) && base.p.y === base.q.y, 'AB crosses MN at its own height');
  const off = Math.sqrt(r * r - ((N.y - M.y) / 2) ** 2);
  const c1 = { x: M.x - off, y: cy }, c2 = { x: M.x + off, y: cy };
  assert.ok(close(dist(c1, M), r, 1e-9) && close(dist(c2, M), r, 1e-9), 'both centres are one radius from M');
  assert.ok(close(dist(c1, N), r, 1e-9) && close(dist(c2, N), r, 1e-9), 'and from N: M, N are the crossings of the two circles');
  a.forEach((arc) => {
    const best = Math.min(Math.max(dist(c1, arc.p), dist(c1, arc.q)), Math.max(dist(c2, arc.p), dist(c2, arc.q)));
    assert.ok(close(best, r, 0.05), 'the drawn arc ends lie on a circle of radius r centred on AB');
  });
  const AB = dist(c1, c2);
  assert.ok(r > AB / 2, 'r = ' + r + ' is wider than half of AB = ' + (AB / 2).toFixed(1) + ', which is why they cross');
  assert.ok(close(AB / (2 * model.HALF), r / model.RADIUS, 0.05), 'AB = 6 units and r = 4 units on one scale: ' + (AB / 6).toFixed(2) + ' px per cm');
  assert.ok(close(M.x, (c1.x + c2.x) / 2, 0.3), 'the crossing line runs through the midpoint of AB');
  assert.ok(close(cy, (M.y + N.y) / 2, 0.3) && close(M.y + N.y - 2 * cy, 0, 0.3), 'M and N mirror across AB');
  assert.ok(label(svg, 'A').x < c1.x && label(svg, 'B').x > c2.x, 'the A and B labels sit outside the two centres');
  const dots = [...svg.matchAll(/<circle cx="([-\d.]+)" cy="([-\d.]+)" r="6" fill="([^"]*)"/g)].map((m) => ({ x: +m[1], y: +m[2] }));
  assert.equal(dots.length, 2, 'M and N are dotted');
  assert.ok(dist(dots[0], M) < 0.6 && dist(dots[1], N) < 0.6, 'the dots mark the two crossings');
  assert.match(textsOf(svg).map((t) => t.t).join(' '), /r > AB\/2 thì hai cung cắt nhau/);
});

test('the summary map draws four honest triangles: 30°, 100°, 60°, 90°', () => {
  const P = polys(fig.map);
  assert.equal(P.length, 4, 'four cells');
  [30, 100, 60, 90].forEach((apex, i) => {
    const T = P[i];
    assert.ok(close(dist(T[0], T[1]), dist(T[0], T[2]), 0.01), 'cell ' + i + ' legs equal');
    assert.ok(close(angleAt(T[0], T[1], T[2]), apex, 0.3), 'cell ' + i + ' apex ' + angleAt(T[0], T[1], T[2]).toFixed(2) + ' for ' + apex);
    assert.ok(close(angleAt(T[1], T[0], T[2]), (180 - apex) / 2, 0.3), 'cell ' + i + ' base angles share the rest');
    assert.equal(T[1].y, T[2].y, 'cell ' + i + ' stands on a flat base');
  });
  ['AB = AC', '∠B = ∠C', '60° ⇒ đều', '90° ⇒ vuông cân'].forEach((n) => assert.ok(label(fig.map, n), 'cell note ' + n + ' present'));
  assert.equal(model.apexOfBase((180 - 100) / 2), 100, 'the wide cell is 100°; 40°; 40°');
  assert.match(textsOf(fig.map).map((t) => t.t).join(' '), /Tam giác cân ABC, AB = AC/);
});

test('the roof plan is 4 wide, 5 high, and each rafter is √29', () => {
  const T = polys(fig.roof)[0];
  const A = T[0], B = T[1], C = T[2];
  assert.ok(close(dist(C, A), dist(C, B), 0.01), 'the two rafters are equal to the pixel');
  const u = 26;                                  // lesson draws 1 cm = 26 px
  assert.ok(close(dist(A, B) / u, 4, 1e-3), 'the floor is 4 cm: ' + (dist(A, B) / u).toFixed(3));
  assert.ok(close((A.y - C.y) / u, 5, 1e-3), 'the peak stands 5 cm high');
  assert.ok(close(dist(C, A) / u, Math.sqrt(29), 5e-3), 'rafter = √(2² + 5²) = √29 ≈ 5,39 cm');
  assert.ok(close(dist(C, A) / dist(A, B), Math.sqrt(29) / 4, 1e-3), 'and the drawn ratio agrees');
  const grey = linesOf(fig.roof).find((l) => l.stroke === '#94a3b8');
  assert.ok(grey.p.y === A.y && grey.q.y === B.y, 'the ground line runs along the floor');
  const red = linesOf(fig.roof).find((l) => l.stroke === '#dc2626' && l.dash);
  assert.ok(close(red.q.x, (A.x + B.x) / 2, 0.2), 'the height drops on the midpoint of the floor');
  assert.equal(ticksOf(fig.roof).length, 2, 'both rafters marked equal');
  assert.ok(label(fig.roof, 'CA = CB'), 'the card says CA = CB');
  assert.ok(label(fig.roof, 'cao 5 cm'), 'and gives the height');
});

test('the apply picture: same base, same height, only the left apex is centred', () => {
  const P = polys(fig.drill);
  assert.equal(P.length, 2, 'two triangles share the base');
  const [L, R] = P;
  assert.equal(L[1].y, R[1].y, 'both bases on the same ground line');
  assert.equal(L[0].y, R[0].y, 'both apexes at the same height');
  assert.ok(close(dist(L[1], L[2]), dist(R[1], R[2]), 0.01), 'same base BC: ' + dist(L[1], L[2]).toFixed(1) + ' px');
  assert.ok(close(dist(L[0], L[1]), dist(L[0], L[2]), 0.01), 'left triangle is isosceles');
  assert.ok(dist(R[0], R[1]) - dist(R[0], R[2]) > 5, 'right apex leans: ' + dist(R[0], R[1]).toFixed(1) + ' vs ' + dist(R[0], R[2]).toFixed(1));
  assert.ok(close(dist(L[0], L[1]) / 26, Math.sqrt(18.25), 1e-3), 'AB = AC = √18,25 ≈ 4,3 cm at 1 cm = 26 px');
  assert.ok(close(L[0].x, (L[1].x + L[2].x) / 2, 0.2), 'left apex above the midpoint');
  assert.ok(Math.abs(R[0].x - (R[1].x + R[2].x) / 2) > 5, 'right apex is off the midpoint by ' + Math.abs(R[0].x - (R[1].x + R[2].x) / 2).toFixed(1) + ' px');
  assert.equal(ticksOf(fig.drill).length, 2, 'only the equal legs are ticked');
  assert.ok(label(fig.drill, "A'"), "the off-centre apex carries A'");
});

test('labels stay inside their cards and Vietnamese type never drops under 22 px', () => {
  Object.keys(fig).forEach((k) => {
    const { W, H } = viewBox(fig[k]);
    textsOf(fig[k]).forEach((t) => {
      const half = (t.t.length * t.size * 0.55) / 2, wid = t.t.length * t.size * 0.55;
      const left = t.anchor === 'middle' ? t.x - half : t.anchor === 'end' ? t.x - wid : t.x;
      const right = t.anchor === 'middle' ? t.x + half : t.anchor === 'end' ? t.x : t.x + wid;
      assert.ok(t.y + t.size * 0.28 <= H, k + ' "' + t.t + '" hangs ' + (t.y + t.size * 0.28 - H).toFixed(1) + ' px below the card');
      assert.ok(left >= 0 && right <= W, k + ' "' + t.t + '" spills sideways (' + left.toFixed(0) + ' → ' + right.toFixed(0) + ' in ' + W + ')');
      if (t.cls !== 'en') assert.ok(t.size >= 22, k + ' Vietnamese label "' + t.t + '" is only ' + t.size + ' px');
    });
  });
});

test('the alt text describes what the picture actually draws', () => {
  const drawn = (k) => textsOf(fig[k]).map((t) => t.t);
  assert.ok(drawn('names').includes('cạnh bên') && drawn('names').includes('cạnh đáy') && drawn('names').includes('góc ở đáy'), 'the parts card labels all three words');
  assert.match(lesson.steps.why.blocks[0].items[0].alt.vi, /một vạch/, 'alt says one mark per leg');
  assert.equal(ticksOf(fig.names).length, 2);
  assert.match(drawn('fold').join(' '), /AD là nếp gấp chung/);
  assert.match(lesson.steps.why.blocks[0].items[2].alt.vi, /50°/, 'the converse alt quotes 50°, which the card prints');
  assert.ok(labels(fig.converse, '50°').length === 2 && labels(fig.converse, '80°').length === 1);
  assert.ok(labels(fig.equi, '60°').length === 3, 'equilateral card prints 60° three times');
  assert.ok(drawn('equi').includes('60° + 60° + 60° = 180°'));
  assert.ok(labels(fig.right, '45°').length === 2 && labels(fig.right, '90°').length === 1);
  assert.equal(rightsOf(fig.right).length, 1, 'and the square mark is there');
  assert.ok(labels(fig.practice, '4').length === 2, 'DE and DF both labelled 4');
  assert.ok(labels(fig.practice, '?').length === 2, 'D and F left open for the child');
  assert.ok(labels(fig.practice, '70°').length === 1, 'only the given angle is printed');
});

/* ---------------------------------------------------------------- 5. the widget in a fake DOM */
function fakeDocument() {
  class Node {
    constructor(tag) { this.tag = tag; this.attrs = {}; this.children = []; this.parent = null; this.listeners = {}; this.style = {}; this._text = null; this._html = ''; this.hidden = false; this.disabled = false; }
    get firstChild() { return this.children[0] || null; }
    get className() { return this.attrs.class || ''; }
    set className(v) { this.attrs.class = String(v); }
    get classList() { const s = this; return { add(c) { if (!s.className.split(' ').includes(c)) s.className = (s.className + ' ' + c).trim(); }, contains(c) { return s.className.split(' ').includes(c); } }; }
    get dataset() { const o = {}; Object.keys(this.attrs).forEach((k) => { if (k.slice(0, 5) === 'data-') o[k.slice(5).replace(/-([a-z])/g, (x, c) => c.toUpperCase())] = this.attrs[k]; }); return o; }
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
    set textContent(v) { this.children = []; this._html = ''; this._text = (v === '' || v == null) ? null : String(v); }
    get textContent() { if (this.children.length) return this.children.map((c) => c.textContent).join(''); return this._text == null ? '' : this._text; }
    set innerHTML(v) {
      this.children = []; this._html = String(v); this._text = null;
      const outer = /^<svg\b([^>]*)>([\s\S]*)<\/svg>$/.exec(String(v).trim());
      const head = outer ? outer[1] : '', body = outer ? outer[2] : String(v);
      const svg = new Node('svg');
      for (const a of head.matchAll(/([\w:-]+)="([^"]*)"/g)) svg.attrs[a[1]] = a[2];
      svg._html = body; svg.parent = this; this.children.push(svg);
      for (const r of body.matchAll(/<(text|rect|circle|line|path|polygon)\b([^>]*?)(?:\/>|>([\s\S]*?)<\/\1>)/g)) {
        const n = new Node(r[1]);
        for (const a of r[2].matchAll(/([\w:-]+)="([^"]*)"/g)) n.attrs[a[1]] = a[2];
        if (r[3] != null) n._text = r[3];
        n.parent = svg; svg.children.push(n);
      }
    }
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
function click(node) {
  if (node.disabled) return;
  const ev = { target: node, type: 'click' };
  for (let n = node; n; n = n.parent) (n.listeners.click || []).forEach((fn) => fn(ev));
}

function mount() {
  const env = load({});
  env.ctx.document = fakeDocument();
  ['js/i18n.js', 'js/svg.js', 'js/components.js', 'lessons/' + ID + '/widgets.js'].forEach((f) => env.run(f));
  const done = [];
  const host = env.ctx.document.createElement('div');
  const inst = env.ctx.KL.ui.mountWidget(WIDGET, host, { lessonId: ID, done: (id) => done.push(id) });
  assert.ok(inst, 'the widget mounts');
  assert.equal(env.warnings.length, 0, 'no registry warnings: ' + env.warnings.join(' | '));
  const byClass = (c) => findAll(host, (n) => n.attrs.class === c);
  const press = (key) => {
    const b = findAll(host, (n) => n.tag === 'button' && (n.attrs['data-action'] === key || n.attrs['data-mode'] === key))[0];
    assert.ok(b, 'button ' + key + ' exists');
    click(b);
  };
  return {
    host, done, press,
    values: () => byClass('wk-value').map((n) => n.textContent),
    msg: () => byClass('wk-msg').map((n) => n.textContent).join(' '),
    svg: () => findAll(host, (n) => n.tag === 'svg')[0],
    texts: () => findAll(host, (n) => n.tag === 'text').map((n) => n.textContent)
  };
}

test('explore tasks match the widget and nothing completes before the child touches it', () => {
  assert.equal(steps.explore.widget, WIDGET);
  assert.equal(steps.explore.tasks.map((t) => t.id).join(','), 'fold,off,cut');
  steps.explore.tasks.forEach((t) => {
    assert.equal(t.auto, true, t.id + ' is auto-checked');
    assert.ok(t.text.vi && t.text.en, t.id + ' bilingual');
  });
  const w = mount();
  assert.equal(w.done.length, 0, 'mounting alone finishes no task');
  assert.equal(w.values().join(' | '), '∠A = 30° · ∠B = 75° · ∠C = 75° | BC = 2,59 · AD = 4,83', 'the opening numbers are the lesson\'s 30° example');
  assert.ok(close(model.baseOf(5, 30), 2.59, 5e-3) && close(model.heightOf(5, 30), 4.83, 5e-3), 'the readout matches the model, comma and all');
});

test('widget: nudging the apex keeps the two base angles equal and the sum at 180°', () => {
  const w = mount();
  w.press('plus');
  assert.match(w.values()[0], /∠A = 40° · ∠B = 70° · ∠C = 70°/, 'one press opens to 40°');
  assert.match(w.values()[1], /^BC = 3,42 · AD = 4,7$/, 'and the base widens: ' + w.values()[1]);
  w.press('plus');
  assert.match(w.values()[0], /∠A = 50° · ∠B = 65° · ∠C = 65°/, 'two presses: 50° apex');
  assert.ok(!w.done.includes('fold'), 'two new apex angles are not yet the three the task asks for');
  w.press('minus'); w.press('minus');
  assert.ok(!w.done.includes('fold'), 'going back over 40° and 30° adds no new value');
  w.press('minus');
  assert.ok(w.done.includes('fold'), 'the third different apex (20°) ticks the task');
  w.press('minus');
  assert.match(w.values()[0], /∠A = 10°/, 'minus walks back down');
  for (let i = 0; i < 6; i++) w.press('minus');
  assert.match(w.values()[0], /∠A = 10°/, 'the slider stops at MIN_APEX');
  for (let i = 0; i < 5; i++) w.press('plus');
  assert.match(w.values()[0], /∠A = 60° · ∠B = 60° · ∠C = 60°/, '60° apex: equilateral');
  assert.match(w.values()[1], /BC = 5 · AD = 4,33/, 'and the base grows to exactly the leg');
  for (let i = 0; i < 20; i++) w.press('plus');
  assert.match(w.values()[0], /∠A = 170° · ∠B = 5° · ∠C = 5°/, 'and stops at MAX_APEX, still with equal base angles');
  assert.equal(new Set(w.done).size, 1, 'fold fires only once');
});

test('widget: the bisector mode prints MA = MB, the compass mode prints r > AB/2', () => {
  const w = mount();
  w.press('plus'); w.press('plus'); w.press('plus');
  assert.ok(w.done.includes('fold'), 'fold fires in the apex mode: ' + w.done.join(','));
  w.press('bisector');
  assert.match(w.values()[0], /^MA = 5 · MB = 5 · MA − MB = 0$/, '3-4-5 in model units: ' + w.values()[0]);
  assert.equal(model.equidist({ x: 0, y: 4 }, { x: -3, y: 0 }, { x: 3, y: 0 }).MA, 5, 'the same 5 the widget shows');
  assert.ok(!w.done.includes('off'), 'off is still open before Đổi số liệu');
  w.press('flip');
  assert.match(w.values()[0], /^MA = 3,35 · MB = 3,35 · MA − MB = 0$/, 'lower M, still equidistant: ' + w.values()[0]);
  assert.ok(close(Math.sqrt(3 * 3 + 1.5 * 1.5), 3.3541, 1e-4), '√11,25 = 3,35');
  assert.ok(w.done.includes('off'), 'off fires');
  w.press('compass');
  assert.match(w.values()[0], /^AB = 6 · r = 4 · r > AB\/2 = 3$/, 'the construction condition on screen');
  assert.ok(!w.done.includes('cut'), 'cut is still open');
  w.press('flip');
  assert.match(w.values()[0], /r = 3,1 · r > AB\/2 = 3/, 'the tighter radius still clears half of AB');
  assert.ok(!w.done.includes('cut'), 'cut waits until the arcs actually miss');
  w.press('flip');
  assert.match(w.values()[0], /^AB = 6 · r = 2,5 · r < AB\/2 = 3$/, 'a radius under half of AB, and the readout says so');
  assert.match(w.msg(), /Hai cung không cắt nhau/, 'the verdict names the miss');
  assert.equal(arcsOf(w.svg().innerHTML).length, 2, 'both arcs are still drawn');
  assert.ok(w.done.includes('cut'), 'cut fires: ' + w.done.join(','));
  w.press('flip');
  assert.match(w.values()[0], /r = 4 · r > AB\/2/, 'and the cycle comes back to r = 4');
  assert.equal([...new Set(w.done)].sort().join(','), 'cut,fold,off');
  assert.equal(w.done.length, 3, 'each task fires exactly once');
  w.press('bisector'); w.press('flip');
  assert.match(w.values()[0], /^MA = 5 · MB = 5 · MA − MB = 0/, 'Đổi số liệu walks M back up to height 4');
  assert.equal(w.done.length, 3, 'no task re-fires after that');
});

test('widget: the scene it draws obeys the same rules the test measures off the lesson pictures', () => {
  const w = mount();
  const svg = w.svg();
  assert.equal(svg.attrs.viewBox, '0 0 400 240', 'the explore card uses the shared frame');
  assert.equal(svg.attrs.role, 'img', 'marked as an image for screen readers');
  assert.ok(/Tam giác ABC cân tại A/.test(svg.attrs['aria-label']), 'and given a Vietnamese label');
  const inner = svg.innerHTML;
  const T = polys(inner)[0];
  assert.ok(close(dist(T[0], T[1]), dist(T[0], T[2]), 0.01), 'the live triangle has equal legs');
  assert.ok(close(angleAt(T[0], T[1], T[2]), 30, 0.2), 'with a 30° apex as the readout claims');
  assert.equal(labels(inner, '75°').length, 2, 'both base angles printed');
  assert.equal(ticksOf(inner).length, 2, 'both legs ticked');
  assert.equal(findAll(svg, (n) => n.tag === 'text' && +n.attrs['font-size'] < 22).length, 0, 'no tiny Vietnamese type in the scene');
  assert.match(w.msg(), /Góc đỉnh 30°/, 'the verdict line is Vietnamese HTML, not drawn text');
  w.press('minus');
  assert.ok(close(angleAt(polys(w.svg().innerHTML)[0][0], polys(w.svg().innerHTML)[0][1], polys(w.svg().innerHTML)[0][2]), 20, 0.2), 'one step less: the picture follows the number');
});

/* ---------------------------------------------------------------- 6. review fixes (no leaks, converse, EN notes) */
test('the why step states the converse: equidistant points lie on the bisector (SGK in 83)', () => {
  const chain = steps.why.blocks[4];
  assert.equal(chain.items.length, 3, 'bisector chain: definition, not-at-midpoint, converse');
  const it = chain.items[2];
  assert.match(it.text.vi, /cách đều A và B thì nằm trên trung trực/);
  assert.match(it.text.vi, /tập hợp mọi điểm cách đều hai mút/);
  const svg = it.svg, L = linesOf(svg);
  const d = L.find((l) => l.stroke === '#dc2626' && l.dash);
  const base = L.find((l) => l.stroke === '#1e293b');
  const A = { x: base.p.x + 10, y: base.p.y }, B = { x: base.q.x - 10, y: base.q.y };
  assert.ok(close(d.p.x, (A.x + B.x) / 2, 0.01) && d.p.x === d.q.x, 'd is the vertical line through the midpoint of AB');
  const dots = (c) => L.filter((l) => l.stroke === c && l.w === 4);
  [['#c2410c', 'M'], ['#7c3aed', 'N']].forEach(([c, n]) => {
    const segs = dots(c);
    assert.equal(segs.length, 2, n + ' is joined to both ends');
    const P = segs[0].p;
    assert.ok(close(dist(P, A), dist(P, B), 0.01), n + 'A = ' + n + 'B on the picture');
    assert.ok(close(P.x, d.p.x, 0.01), n + ' lies on d');
  });
  assert.equal(ticksOf(svg).length, 6, 'one tick on MA, MB and two on NA, NB');
});

test('practice pictures do not print the answer', () => {
  const byId = (id) => allQ.find((q) => q.id === id);
  const multi = byId('p-multi');
  assert.equal(labels(multi.figure.svg, '70°').length, 0, 'p-multi asks for 70°, so the picture prints "?"');
  assert.equal(labels(multi.figure.svg, '?').length, 2);
  assert.ok(!/70/.test(multi.figure.alt.vi + multi.figure.alt.en));
  assert.ok(!byId('p-eq').figure, 'p-eq has no picture: an honest drawing would already be equilateral');
  const parts = byId('p-parts').figure.svg;
  assert.equal(ticksOf(parts).length, 0, 'p-parts: no equal-side ticks giving away the legs');
  assert.ok(!textsOf(parts).some((t) => /PM|PN|°/.test(t.t)), 'and no PM = PN or angle labels');
  ['P', 'M', 'N'].forEach((n) => assert.equal(labels(parts, n).length, 1, 'vertex ' + n));
  const T = polys(parts)[0];
  assert.ok(close(dist(T[0], T[1]), dist(T[0], T[2]), 0.01), 'still drawn isosceles at P');
});

test('worded notes in pictures have an English twin; formulas stay one line', () => {
  const all = [fig.roof, fig.names, fig.fold, fig.right, fig.bisect, fig.compass, fig.drill, fig.map];
  const viOnly = /cân tại|nếp gấp|vuông cân|tại O|thì hai cung|còn A|⇒ đều|ngang 4/;
  all.forEach((svg) => {
    textsOf(svg).filter((t) => t.cls === 'en').forEach((t) => assert.ok(!/[ăâđêôơưàáạảãèéẹẻẽìíịỉĩòóọỏõùúụủũỳýỵỷỹ]/i.test(t.t), 'EN line with Vietnamese: ' + t.t));
  });
  [['fold', 'AD is the shared fold'], ['names', 'AB = AC ⇒ isosceles at A'], ['right', 'right isosceles: base 45°'], ['bisect', 'MO ⟂ AB at O'],
    ['compass', 'r > AB/2: the arcs cross'], ['drill', "AB = AC, but A'B ≠ A'C"], ['roof', 'width 4 cm · 1 : 100'], ['map', '90°: right isosceles']].forEach(([k, en]) => {
    assert.ok(textsOf(fig[k]).some((t) => t.cls === 'en' && t.t === en), k + ' has the English note "' + en + '"');
  });
  // every Vietnamese-only worded label has an English twin right below it
  all.forEach((svg) => {
    const ts = textsOf(svg);
    ts.forEach((t, i) => { if (t.cls !== 'en' && viOnly.test(t.t)) assert.ok(ts[i + 1] && ts[i + 1].cls === 'en', 'no EN twin for "' + t.t + '"'); });
  });
  assert.ok(textsOf(fig.notbisect).some((t) => t.t === 'perpendicular at B'), 'perpendicular, not "square", at B');
});

test('the compass scene with r under half of AB draws two arcs that really miss', () => {
  const sc = model.sceneCompass(2.5, { u: 34, by: 150, boxH: 240, notePad: 46 });
  assert.equal(sc.ok, false, 'no crossing');
  const a = arcsOf(sc.svg);
  assert.equal(a.length, 2, 'both arcs drawn');
  assert.ok(sc.A.x + sc.radius < sc.B.x - sc.radius, 'the gap between them is real: ' + (sc.B.x - sc.A.x - 2 * sc.radius).toFixed(1) + ' px');
  assert.equal(model.arcPair({ x: -3, y: 0 }, { x: 3, y: 0 }, 2.5), null);
});

/* Đợt nguồn mở 3 (IM 9–12 Geometry v3, chỉ lấy ý): hình compa có P trên MN, câu kiểm m7-iso-chk-midpoint-only. Độ dài, góc tính lại từ toạ độ. */
test('nguồn mở đợt 3: compass picture PA = PB, tilted line d at 68° gives MA ≠ MB', () => {
  const num = (svg, re) => svg.match(re).slice(1).map(Number);
  const fig = lesson.steps.why.blocks.find((b) => b.type === 'figure' && /pt-p/.test(b.svg));
  assert.ok(fig);
  const Mc = num(fig.svg, /class="pt-m" cx="([\d.]+)" cy="([\d.]+)"/), Nc = num(fig.svg, /class="pt-n" cx="([\d.]+)" cy="([\d.]+)"/), P = num(fig.svg, /class="pt-p" cx="([\d.]+)" cy="([\d.]+)"/);
  const A = [110, 118], B = [290, 118], d = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
  [Mc, Nc].forEach((X) => { assert.ok(Math.abs(d(X, A) - 110) < 0.1); assert.ok(Math.abs(d(X, B) - 110) < 0.1); });
  assert.equal(P[0], 200); assert.ok(Math.abs(d(P, A) - d(P, B)) < 1e-9);
  const q = lesson.steps.why.blocks.filter((b) => b.type === 'check').map((b) => b.question).find((x) => x.id === 'm7-iso-chk-midpoint-only');
  assert.match(q.options.find((o) => o.correct).text.vi, /^Không bằng nhau/);
  const M = num(q.figure.svg, /class="pt-m" cx="([\d.]+)" cy="([\d.]+)"/), I = [200, 168];
  assert.ok(Math.abs(Math.atan2(I[1] - M[1], M[0] - I[0]) * 180 / Math.PI - 68) < 0.1);
  assert.ok(M[1] < 168, 'M above AB');
  assert.ok(Math.abs(d(M, [80, 168]) - 190.8) < 0.1 && Math.abs(d(M, [320, 168]) - 128.9) < 0.1);
  [fig.svg, q.figure.svg].forEach((svg) => [...svg.matchAll(/font-size="(\d+)"/g)].forEach((m) => assert.ok(+m[1] >= 18)));
});

/* Luật 91: kiểm tra chữ trong khung SVG không tràn (kèm phép thử âm tự kiểm) */
function checkSvgBoxRule91(svg) {
  const errs = [];
  const numA = (s, k) => { const m = new RegExp(k + '="([\\d.]+)"').exec(s); return m ? +m[1] : null; };
  const rects = [...svg.matchAll(/<rect\b([^>]*?)\/?>/g)].map((m) => ({
    x: numA(m[1], 'x') || 0, y: numA(m[1], 'y') || 0,
    w: numA(m[1], 'width') || 0, h: numA(m[1], 'height') || 0
  })).filter((r) => r.w > 0 && r.w < 380 && r.h > 0 && r.h < 220);
  for (const m of svg.matchAll(/<text\b([^>]*)>([\s\S]*?)<\/text>/g)) {
    const x = numA(m[1], 'x'), y = numA(m[1], 'y'), fs = numA(m[1], 'font-size') || 18;
    const txt = m[2].replace(/<[^>]+>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').trim();
    if (x == null || y == null || !txt) continue;
    const est = txt.length * fs * 0.55;
    for (const r of rects) {
      if (x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h + 4 && est >= r.w - 10) {
        errs.push(txt + ' (' + est.toFixed(1) + ' >= ' + (r.w - 10) + ')');
      }
    }
  }
  return errs;
}
test('luật 91: không có chữ tràn khung trong SVG của m7-isosceles', () => {
  const svgs = [];
  (function walk(v) {
    if (!v || typeof v !== 'object') return;
    if (typeof v.svg === 'string') svgs.push(v.svg);
    Object.values(v).forEach(walk);
  })(lesson);
  svgs.forEach((svg, idx) => {
    const errs = checkSvgBoxRule91(svg);
    assert.equal(errs.length, 0, 'SVG #' + idx + ' overflow: ' + errs.join('; '));
  });
  const synthetic = '<svg viewBox="0 0 400 100"><rect x="10" y="10" width="80" height="40"/><text x="50" y="35" font-size="20">OverflowText</text></svg>';
  assert.ok(checkSvgBoxRule91(synthetic).length > 0, 'negative self-test must catch overflow');
});
