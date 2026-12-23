/* [Qoder-dot10] Gate for m7-right-triangle-congruence (Toán 7 KNTT Bài 15, trang in 75–79 / PDF 076–080).
 * Checks: schema, the pure widget model on EVERY subset of facts, and — most importantly — that the pictures
 * really are what their labels claim: every polygon parsed back from the SVG must be right-angled at A, the
 * ticked sides must be equal in pixels, and every shaded wedge must measure the angle the lesson states.
 */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const ID = 'm7-right-triangle-congruence';
const { KL, run } = load({ lessons: false });
if (!KL.nodes[ID]) {   // Qoder adds the manifest row; until then inject the node so the lesson can register
  KL.nodes[ID] = { id: ID, grade: 7, subject: 'math', title: { vi: 'Các trường hợp bằng nhau của tam giác vuông', en: 'Congruent right triangles' },
    ref: { vi: 'Toán 7 · Chương IV Bài 15', en: 'Maths 7 · Chapter IV Lesson 15' }, prerequisites: ['m7-congruent-triangles'], related: [] };
  KL.nodeOrder.push(ID);
}
run('lessons/' + ID + '/widgets.js');
run('lessons/' + ID + '/lesson.js');

const lesson = KL.lessons[ID];
const S = lesson.steps;
const m = KL.widgets[ID + '/bench'].model;
const DEG = 180 / Math.PI;
const near = (x, y, tol, msg) => assert.ok(Math.abs(x - y) <= tol, (msg || '') + ' expected ' + y + ' got ' + x);
const dist = (p, q) => Math.hypot(p.x - q.x, p.y - q.y);
const angleAt = (V, P, Q) => {
  const ux = P.x - V.x, uy = P.y - V.y, vx = Q.x - V.x, vy = Q.y - V.y;
  return Math.acos((ux * vx + uy * vy) / (Math.hypot(ux, uy) * Math.hypot(vx, vy))) * DEG;
};
const attrsOf = (s) => { const o = {}; for (const r of s.matchAll(/([\w:-]+)="([^"]*)"/g)) o[r[1]] = r[2]; return o; };
const unesc = (t) => t.replace(/<[^>]+>/g, '').replace(/&gt;/g, '>').replace(/&lt;/g, '<').replace(/&amp;/g, '&').trim();
const parse = (p) => { const [x, y] = p.split(',').map(Number); return { x: x, y: y }; };
const polys = (svg) => [...svg.matchAll(/<polygon points="([^"]+)"/g)].map((r) => r[1].trim().split(/\s+/).map(parse));
const linesOf = (svg) => [...svg.matchAll(/<line\b([^>]*?)\/?>/g)].map((r) => {
  const a = attrsOf(r[1]);
  return { p: { x: +a.x1, y: +a.y1 }, q: { x: +a.x2, y: +a.y2 }, w: +a['stroke-width'] || 1, stroke: a.stroke, dash: a['stroke-dasharray'] || null };
});
const textsOf = (svg) => [...svg.matchAll(/<text\b([^>]*)>([\s\S]*?)<\/text>/g)].map((r) => {
  const a = attrsOf(r[1]);
  return { x: +a.x, y: +a.y, size: +a['font-size'], cls: a.class || '', t: unesc(r[2]) };
});
const wedgesOf = (svg) => [...svg.matchAll(/<path d="M([-\d.]+),([-\d.]+) L([-\d.]+),([-\d.]+) A([\d.]+),([\d.]+) 0 0 1 ([-\d.]+),([-\d.]+) Z" fill="([^"]*)"/g)]
  .map((r) => ({ v: { x: +r[1], y: +r[2] }, p: { x: +r[3], y: +r[4] }, q: { x: +r[7], y: +r[8] }, r: +r[5], fill: r[9] }))
  .map((w) => Object.assign(w, { angle: angleAt(w.v, w.p, w.q) }));
const viewBoxH = (svg) => +svg.match(/viewBox="0 0 (\d+) (\d+)"/)[2];
const viewBoxW = (svg) => +svg.match(/viewBox="0 0 (\d+) (\d+)"/)[1];
const words = (s) => s.replace(/\*\*/g, '').split(/\s+/).filter(Boolean).length;

/* every picture the lesson draws */
const figures = [];
(function collect() {
  const add = (where, f) => { if (f && typeof f.svg === 'string') figures.push({ where: where, svg: f.svg }); };
  add('hook.figure', S.hook.figure);
  S.why.blocks.forEach((b, i) => {
    if (b.type === 'figure') add('why[' + i + ']', b);
    if (b.type === 'chain') b.items.forEach((it, k) => add('why[' + i + '] chain ' + (k + 1), it));
    if (b.type === 'check') add('why[' + i + '] check', b.question.figure);
  });
  add('summary.figure', S.summary.figure);
  S.summary.keyPoints.forEach((k, i) => add('keyPoint ' + (i + 1), k));
  add('apply.figure', S.apply.figure);
  S.practice.questions.concat(S.apply.questions).forEach((q) => add('question ' + q.id, q.figure));
  S.review.cards.forEach((c) => add('card ' + c.id, c.figure));
})();
const figOf = (where) => (figures.find((f) => f.where === where) || {}).svg;

/* ---------- schema ---------- */

test('lesson registers, validates against the schema, and owns its widget', () => {
  assert.ok(lesson, 'lesson must register once its manifest row exists');
  assert.equal(lesson.version, 6);
  assert.deepEqual(Array.from(KL.validate.lesson(lesson)), []);
  assert.ok(Object.keys(KL.widgets).some((k) => k === ID + '/bench'));
});

test('every option of every question carries feedback and prompts stay bilingual', () => {
  const qs = [];
  S.why.blocks.forEach((b) => { if (b.type === 'check') qs.push(b.question); });
  S.practice.questions.forEach((q) => qs.push(q));
  S.apply.questions.forEach((q) => qs.push(q));
  assert.ok(qs.length >= 8);
  qs.forEach((q) => {
    assert.ok(q.prompt.vi && q.prompt.en && q.explain.vi && q.explain.en, q.id);
    if (['open', 'classify', 'order'].includes(q.type)) return;   // drag games and own-words questions have no options
    q.options.forEach((o) => {
      assert.ok(o.text.vi && o.text.en && o.feedback.vi && o.feedback.en, q.id + ': every option needs feedback');
    });
    assert.equal(q.options.filter((o) => o.correct).length, 1, q.id + ': exactly one correct option');
  });
  const kinds = S.practice.questions.map((q) => q.kind);
  assert.ok(kinds.includes('find-error') && kinds.includes('what-if') && kinds.includes('connect'));
  assert.ok(kinds.filter((k) => k === 'compute').length <= 2);
});

test('videos are searches only, no invented links; one Vietnamese and one English at least', () => {
  lesson.videos.forEach((v) => {
    require('./helpers').assertVideo(v);
  });
  assert.ok(lesson.videos.some((v) => v.lang === 'vi') && lesson.videos.some((v) => v.lang === 'en'));
});

/* ---------- picture-first limits (tests/visual-first.test.js, grade 7 column) ---------- */

const OLDER = { chain: 24, text: 40, callout: 45, check: 35, keyPoint: 14, blocks: 14 };
test('why step stays inside the grade 7 picture-first budget', () => {
  const blocks = S.why.blocks;
  assert.ok(blocks.length >= 3 && blocks.length <= OLDER.blocks, 'blocks ' + blocks.length);
  assert.ok(blocks.filter((b) => b.type === 'chain').length >= 1);
  assert.ok(blocks.filter((b) => b.type === 'check').length >= 1);
  blocks.forEach((b, i) => {
    if (b.type === 'chain') b.items.forEach((it, k) => {
      assert.ok(it.svg && it.alt && it.text, 'block ' + i + ' item ' + k + ' needs { svg, alt, text }');
      assert.ok(words(it.text.vi) <= OLDER.chain, 'chain ' + i + '.' + k + ' = ' + words(it.text.vi) + ' words');
    });
    if (b.type === 'text') assert.ok(words(b.text.vi) <= OLDER.text, 'text ' + i);
    if (b.type === 'callout') assert.ok(words(b.text.vi) <= OLDER.callout, 'callout ' + i + ' = ' + words(b.text.vi));
    if (b.type === 'check') assert.ok(words(b.question.prompt.vi) <= OLDER.check, 'check ' + i);
  });
});

test('key points are 3-6 picture cards with a short Vietnamese label', () => {
  const k = S.summary.keyPoints;
  assert.ok(k.length >= 3 && k.length <= 6);
  k.forEach((c, i) => {
    assert.ok(c.svg && c.alt && c.text, 'keyPoint ' + i);
    assert.ok(words(c.text.vi) <= OLDER.keyPoint, 'keyPoint ' + i + ' = ' + words(c.text.vi) + ' words: ' + c.text.vi);
  });
});

test('summary explains each prerequisite and the lesson links to real ids', () => {
  const linked = S.summary.links.map((l) => l.lesson);
  KL.nodes[ID].prerequisites.forEach((p) => assert.ok(linked.includes(p), 'missing link to ' + p));
  linked.forEach((l) => assert.ok(KL.nodes[l], 'unknown lesson in links: ' + l));
});

/* ---------- pure model ---------- */

test('the widget works on right triangles with the right angle at A', () => {
  /* the model lives in the vm context: compare plain copies, not cross-realm objects */
  assert.deepEqual(Array.from(m.KEYS), ['AB', 'AC', 'BC', 'B', 'C']);
  assert.deepEqual(Object.assign({}, m.fromLegs(4, 3)), { AB: 4, AC: 3, BC: 5 });
  assert.equal(m.otherLeg(5, 3), 4);
  assert.equal(m.otherLeg(5, 4), 3);
  assert.equal(m.otherLeg(5, 5), null, 'hypotenuse must beat the leg');
  assert.equal(m.otherLeg(4, 5), null);
  assert.equal(m.otherLeg(5, 0), null);
  assert.equal(m.otherLeg(0, 3), null);
  near(m.angleB(m.fromLegs(4, 3)), 36.86989765, 1e-6);
  near(m.angleC(m.fromLegs(4, 3)), 53.13010235, 1e-6);
  near(m.angleB(m.fromLegs(4, 3)) + m.angleC(m.fromLegs(4, 3)), 90, 1e-9, 'acute angles of a right triangle');
});

test('constructors round-trip: every triangle they build satisfies its own data', () => {
  [15, 30, 45, 60, 75, 89].forEach((d) => {
    ['B', 'C'].forEach((at) => {
      const t = m.fromHypAngle(10, at, d);
      near(t.AB * t.AB + t.AC * t.AC, 100, 1e-8, 'Pythagoras hyp=10 ' + at + d);
      near(at === 'B' ? m.angleB(t) : m.angleC(t), d, 1e-9, 'angle kept ' + at + d);
    });
    ['AB', 'AC'].forEach((legKey) => ['B', 'C'].forEach((at) => {
      const t = m.fromLegAngle(legKey, 6, at, d);
      near(t[legKey], 6, 1e-9, 'given leg kept');
      near(t.AB * t.AB + t.AC * t.AC, t.BC * t.BC, 1e-8, 'Pythagoras ' + legKey + at + d);
      near(at === 'B' ? m.angleB(t) : m.angleC(t), d, 1e-6, 'angle ' + legKey + at + d);
    }));
  });
});

const SUBSETS = [];
(function build() {
  const k = m.KEYS;
  for (let mask = 1; mask < (1 << k.length); mask++) {
    const s = k.filter((_, i) => mask & (1 << i));
    if (s.length <= 3) SUBSETS.push(s);
  }
})();

test('decide: the four SGK cases (nine fact pairs, leg + opposite angle reduced to leg + adjacent angle) and their supersets decide; angles alone never do', () => {
  const table = {
    ABAC: 'ggv', ABBC: 'huyenGV', ACBC: 'huyenGV', BCB: 'huyenGon', BCC: 'huyenGon',
    ABB: 'gvKe', ACC: 'gvKe', ABC: 'gvDoi', ACB: 'gvDoi'
  };
  SUBSETS.forEach((s) => {
    const pairs = [];
    for (let i = 0; i < s.length; i++) for (let j = i + 1; j < s.length; j++) pairs.push(s[i] + s[j]);
    const hit = pairs.map((p) => table[p]).filter(Boolean);
    const r = m.decide(s);
    if (s.length === 1) {
      assert.equal(r, null, 'one fact never suffices: ' + s);
      return;
    }
    if (hit.length) {
      assert.ok(r, 'should decide ' + s);
      assert.ok(hit.includes(r.case), 'case ' + r.case + ' among ' + hit + ' for ' + s);
      assert.ok(r.name.vi && r.name.en, 'named case');
    } else {
      assert.equal(r, null, 'angles only must not decide: ' + s);
    }
  });
  assert.equal(m.decide(['B', 'C']), null, 'two acute angles only fix the shape, not the size');
  assert.equal(m.decide([]), null);
  /* every SGK case by name, and the hypotenuse never counts as a leg */
  assert.equal(m.decide(['AB', 'AC']).case, 'ggv');
  assert.equal(m.decide(['AB', 'B']).case, 'gvKe');
  assert.equal(m.decide(['AC', 'C']).case, 'gvKe');
  assert.equal(m.decide(['BC', 'C']).case, 'huyenGon');
  assert.equal(m.decide(['BC', 'AB']).case, 'huyenGV');
  assert.equal(m.decide(['BC']), null, 'a hypotenuse alone is not enough');
});

test('sample: the two triangles honour every equality the child switched on, and congruent matches decide', () => {
  SUBSETS.forEach((s) => {
    const r = m.sample(s), L = r.left, R = r.right, tol = 1e-9;
    near(Math.hypot(L.AB, L.AC), L.BC, 1e-9, 'left Pythagoras');
    near(Math.hypot(R.AB, R.AC), R.BC, 1e-9, 'right Pythagoras ' + s);
    assert.ok(L.AB > 0 && L.AC > 0 && R.AB > 0 && R.AC > 0);
    if (s.includes('AB')) near(L.AB, R.AB, 1e-6, 'AB equal promised ' + s);
    if (s.includes('AC')) near(L.AC, R.AC, 1e-6, 'AC equal promised ' + s);
    if (s.includes('BC')) near(L.BC, R.BC, 1e-6, 'hypotenuse equal promised ' + s);
    if (s.includes('B')) near(m.angleB(L), m.angleB(R), 1e-6, 'angle B equal promised ' + s);
    if (s.includes('C')) near(m.angleC(L), m.angleC(R), 1e-6, 'angle C equal promised ' + s);
    assert.equal(r.congruent, !!m.decide(s), 'congruence agrees with the verdict for ' + s);
    assert.equal(r.enough, !!m.decide(s), 'enough flag agrees for ' + s);
  });
  /* the two counterexamples the lesson shows */
  const hyp = m.sample(['BC']);
  near(hyp.left.BC, hyp.right.BC, 1e-9, 'same hypotenuse 5 cm');
  assert.equal(m.congruent(hyp.left, hyp.right), false);
  near(hyp.right.AB, 4.5315389, 1e-6); near(hyp.right.AC, 2.1130913, 1e-6);
  const ang = m.sample(['B', 'C']);
  assert.equal(m.congruent(ang.left, ang.right), false);
  near(ang.right.AB / ang.left.AB, 2, 1e-9, 'the wrong pair is an enlargement');
  near(m.angleB(ang.left), m.angleB(ang.right), 1e-9);
});

test('the two-sided myth is real: 3 cm + 5 cm can be a leg+hypotenuse or two legs', () => {
  const t1 = m.fromLegs(3, 4);                 // AB = 3, BC (hypotenuse) = 5
  const t2 = m.fromLegs(3, 5);                 // DE = 3, DF = 5, both legs
  near(t1.BC, 5, 1e-9);
  near(t2.BC, Math.sqrt(34), 1e-9);
  assert.ok(t2.BC > 5, 'a hypotenuse beats every leg, so the second triangle is bigger');
  assert.equal(m.congruent(t1, t2), false);
});

/* ---------- the pictures, measured back out of the SVG ---------- */

test('every triangle drawn in the lesson really is right-angled at its vertex A', () => {
  let n = 0;
  figures.forEach((f) => {
    polys(f.svg).forEach((p, i) => {
      assert.equal(p.length, 3, f.where + ' polygon ' + i);
      near(angleAt(p[0], p[1], p[2]), 90, 0.15, f.where + ' polygon ' + i + ' must be a right angle at A');
      n++;
    });
  });
  assert.ok(n >= 14, 'expected many triangles, measured ' + n);
});

test('labels never spill out of the frame and Vietnamese type stays readable (>= 22 in a 400 frame)', () => {
  figures.forEach((f) => {
    const h = viewBoxH(f.svg), w = viewBoxW(f.svg);
    textsOf(f.svg).forEach((t) => {
      assert.ok(t.y <= h - 2, f.where + ': text at y=' + t.y + ' below the ' + h + ' frame: ' + t.t);
      if (t.cls === 'en') return;
      if (w === 400 && /[ăâđêôơưàảãáạằẳẵắặầẩẫấậèẻẽéẹềểễếệìỉĩíịòỏõóọồổỗốộờởỡớợùủũúụừửữứựỳỷỹýỵ]/i.test(t.t)) {
        assert.ok(t.size >= 22, f.where + ': Vietnamese label smaller than 22 (' + t.size + '): ' + t.t);
      }
    });
  });
});

test('the two legs figure: tick marks sit on equal sides of the two triangles', () => {
  const svg = figOf('why[0] chain 2'), ps = polys(svg);
  assert.equal(ps.length, 2);
  const u = dist(ps[0][0], ps[0][1]) / 4;             // AB = 4 cm for the left triangle
  near(dist(ps[0][0], ps[0][1]) / u, 4, 1e-6);
  near(dist(ps[0][0], ps[0][2]) / u, 3, 1e-6);
  near(dist(ps[1][0], ps[1][1]) / u, 4, 1e-6, 'right triangle keeps AB = 4 cm at the same scale');
  near(dist(ps[1][0], ps[1][2]) / u, 3, 1e-6, 'right triangle keeps AC = 3 cm');
  /* one stroke across AB, two across AC, none across BC */
  /* a tick is a short stroke crossing the side near its middle (a double tick sits 4 px either side of it) */
  const ticks = (a, b) => linesOf(svg).filter((l) => l.w === 3 && dist(l.p, l.q) < 20 &&
    dist({ x: (l.p.x + l.q.x) / 2, y: (l.p.y + l.q.y) / 2 }, { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 }) <= 6).length;
  ps.forEach((p, i) => {
    assert.equal(ticks(p[0], p[1]), 1, 'triangle ' + i + ': AB one mark');
    assert.equal(ticks(p[0], p[2]), 2, 'triangle ' + i + ': AC two marks');
    assert.equal(ticks(p[1], p[2]), 0, 'triangle ' + i + ': the hypotenuse is not marked here');
  });
});

test('hypotenuse cases: the three-mark side really is the longest side of each triangle', () => {
  [['why[2] chain 1', 'BC', 'B'], ['why[2] chain 2', 'BC', 'AB'], ['why[5] check', 'BC', 'B']].forEach(([where, side, other]) => {
    const svg = figOf(where), ps = polys(svg);
    assert.ok(ps.length === 2, where);
    ps.forEach((p, i) => {
      const len = { AB: dist(p[0], p[1]), AC: dist(p[0], p[2]), BC: dist(p[1], p[2]) };
      assert.ok(len.BC > len.AB && len.BC > len.AC, where + ' triangle ' + i + ': the hypotenuse must be the longest');
    });
    near(dist(ps[0][1], ps[0][2]), dist(ps[1][1], ps[1][2]), 0.2, where + ': the two hypotenuses are drawn equally long');
    if (other === 'B') {
      const ws = wedgesOf(svg);
      assert.ok(ws.length >= 2, where + ': angles at B must be shaded');
      near(ws[0].angle, ws[1].angle, 0.2, where + ': the two shaded B angles measure the same');
      near(ws[0].angle, 36.86989765, 0.2, where + ': angle B of a 4;3;5 triangle is 36,9°');
    } else {
      assert.equal(wedgesOf(svg).filter((w) => w.fill === '#7c3aed').length, 0, where + ': no angle is claimed');
    }
  });
});

test('the counterexample pictures differ where the lesson says they differ', () => {
  const same = polys(figOf('why[3]'));
  assert.equal(same.length, 2);
  near(dist(same[0][1], same[0][2]), dist(same[1][1], same[1][2]), 0.2, 'equal hypotenuses, drawn equal');
  assert.ok(Math.abs(dist(same[0][0], same[0][1]) - dist(same[1][0], same[1][1])) > 10, 'the legs must look different');
  assert.ok(Math.abs(dist(same[0][0], same[0][2]) - dist(same[1][0], same[1][2])) > 10, 'the heights must look different');
  const big = polys(figOf('keyPoint 6'));
  const ratio = dist(big[1][0], big[1][1]) / dist(big[0][0], big[0][1]);
  near(ratio, 2, 0.02, 'the enlargement is exactly twice as big');
  near(angleAt(big[0][0], big[0][1], big[0][2]), angleAt(big[1][0], big[1][1], big[1][2]), 0.2, 'same angles');
});

test('the opening poles: equal pole legs and equal 30 degree sun angles, measured', () => {
  const svg = figOf('hook.figure'), ps = polys(svg);
  assert.equal(ps.length, 2, 'two poles, two triangles');
  ps.forEach((p, i) => near(dist(p[0], p[2]), dist(ps[1 - i][0], ps[1 - i][2]), 0.2, 'pole ' + i + ' drawn the same height'));
  const ws = wedgesOf(svg);
  assert.equal(ws.length, 2, 'one shaded sun angle per pole');
  ws.forEach((w, i) => near(w.angle, 30, 0.3, 'sun angle ' + i + ' must measure 30 degrees as stated'));
});

test('the bisector picture: MA = MB and OM really bisects a 40 degree angle', () => {
  const svg = figOf('card bisector');
  const legs = linesOf(svg).filter((l) => l.stroke === '#c2410c');
  assert.equal(legs.length, 2, 'MA and MB');
  near(dist(legs[0].p, legs[0].q), dist(legs[1].p, legs[1].q), 0.3, 'MA = MB in pixels, not by eye');
  const sides = linesOf(svg).filter((l) => l.stroke === '#1e293b');
  const bis = linesOf(svg).find((l) => l.stroke === '#0d9488');
  assert.ok(sides.length === 2 && bis, 'two sides of the angle plus the bisector');
  const O = sides[0].p;
  const a1 = angleAt(O, sides[0].q, bis.q), a2 = angleAt(O, bis.q, sides[1].q);
  near(a1, a2, 0.2, 'OM bisects');
  near(a1 + a2, 40, 0.3, 'the drawn angle is the 40° stated in the figure');
  /* M is the endpoint shared by MA and MB; the other ends are the feet A (on Ox) and B (on Oy) */
  const shared = (p, q) => (dist(p, legs[1].p) < 1 || dist(p, legs[1].q) < 1 ? p : q);
  const M = shared(legs[0].p, legs[0].q);
  const feet = [legs[0].p, legs[0].q, legs[1].p, legs[1].q].filter((p) => dist(p, M) > 1);
  const A = feet.find((p) => Math.abs(p.y - O.y) < 0.5), B = feet.find((p) => Math.abs(p.y - O.y) >= 0.5);
  assert.ok(A && B, 'one foot lies on the horizontal side Ox');
  near(dist(M, A), 58.14, 0.4, 'MA = 170 x sin 20° as drawn');
  near(dist(M, B), dist(M, A), 0.4, 'MB = MA');
  near(angleAt(A, O, M), 90, 0.3, 'MA perpendicular to Ox');
  near(angleAt(B, O, M), 90, 0.3, 'MB perpendicular to Oy');
  const marks = linesOf(svg).filter((l) => l.stroke === '#15803d' && l.w === 3);
  assert.equal(marks.length, 2, 'MA and MB carry the same single mark');
});

/** the names written at the corners of each triangle, in polygon order (right angle first): nearest single-letter label */
function vertexNames(svg) {
  const names = textsOf(svg).filter((t) => /^[A-Z]'?$/.test(t.t));
  return polys(svg).map((p) => p.map((v) => names.slice().sort((a, b) => dist({ x: a.x, y: a.y - 8 }, v) - dist({ x: b.x, y: b.y - 8 }, v))[0].t));
}

test('p-name and c-hg pictures carry the vertex names of their own prompts, with marks on the given sides', () => {
  const tickCount = (svg, a, b) => linesOf(svg).filter((l) => l.w === 3 && dist(l.p, l.q) < 20 &&
    dist({ x: (l.p.x + l.q.x) / 2, y: (l.p.y + l.q.y) / 2 }, { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 }) <= 9).length;
  [['question p-name', [['M', 'N', 'P'], ['X', 'Y', 'Z']], [1, 0, 3], 0], ['why[5] check', [['A', 'B', 'C'], ['D', 'E', 'F']], [0, 0, 3], 2]].forEach(([where, names, marks, wedges]) => {
    const svg = figOf(where);
    assert.deepEqual(vertexNames(svg), names, where);
    polys(svg).forEach((p) => assert.deepEqual([tickCount(svg, p[0], p[1]), tickCount(svg, p[0], p[2]), tickCount(svg, p[1], p[2])], marks, where));
    assert.equal(wedgesOf(svg).length, wedges, where);
  });
});

test('hook: each sun ray lies on the line through the pole top C and the shadow tip B', () => {
  const svg = figOf('hook.figure'), rays = linesOf(svg).filter((l) => l.stroke === '#f59e0b');
  assert.equal(rays.length, 2);
  polys(svg).forEach(([, B, C], i) => {
    near(dist(rays[i].q, B), 0, 0.2, 'the ray ends at the shadow tip');
    near(angleAt(C, rays[i].p, B), 180, 0.3, 'the ray passes the pole top');
    assert.ok(rays[i].p.y < C.y, 'the ray comes from above');
  });
});

test('a-own picture: right angles at A and D, 40° at B and E, 50° at C and F, as in the prompt', () => {
  const svg = figOf('question a-own'), ps = polys(svg);
  assert.deepEqual(vertexNames(svg), [['A', 'C', 'B'], ['D', 'F', 'E']]);
  ps.forEach(([A, C, B], i) => {
    near(angleAt(A, B, C), 90, 0.1); near(angleAt(B, A, C), 40, 0.1); near(angleAt(C, A, B), 50, 0.1);
    const at = (label) => textsOf(svg).filter((t) => t.t === label).map((t) => Math.min(dist(t, B), dist(t, C)) === dist(t, B) ? 'B' : 'C');
    assert.deepEqual([at('40°')[i], at('50°')[i]], ['B', 'C'], 'labels sit at their own corners');
  });
});

test('a-rt-case-sort tiles: sides drawn to the ratio of their numbers, Vietnamese type >= 28', () => {
  const items = Qid('a-rt-case-sort').items;
  const legs = (i) => { const [p] = polys(items[i].svg); near(angleAt(p[0], p[1], p[2]), 90, 0.1); return { v: Math.min(...[1, 2].map((k) => dist(p[0], p[k]))), h: Math.max(...[1, 2].map((k) => dist(p[0], p[k]))), hyp: dist(p[1], p[2]) }; };
  near(Math.atan2(legs(3).v, legs(3).h) * DEG, 35, 0.1, 'tile 4 angle');
  near(legs(4).v / legs(4).hyp, 6 / 10, 0.001, 'tile 5: leg 6, hypotenuse 10');
  near(legs(5).v / legs(5).h, 3 / 4, 0.001, 'tile 6: legs 3 and 4');
  const n = items.map((it) => textsOf(it.svg).filter((t) => t.cls !== 'en').map((t) => { assert.ok(t.size >= 28, it.text.vi + ': ' + t.size); return t; }).length);
  assert.deepEqual(Array.from(n), [0, 2, 0, 2, 2, 2]);
});

test('the role-swap picture labels 5 cm as hypotenuse on the left and as a leg on the right', () => {
  const svg = figOf('question p-role'), ps = polys(svg);
  assert.equal(ps.length, 2);
  const t = textsOf(svg).filter((x) => ['3', '4', '5', '> 5', '?'].includes(x.t)).map((x) => x.t);
  assert.deepEqual(t.slice().sort(), ['3', '3', '4', '5', '5', '?'].sort(), 'side labels: ' + t.join(','));
  assert.deepEqual(vertexNames(svg), [['A', 'B', 'C'], ['D', 'E', 'F']], 'vertex names match the prompt');
  assert.ok(textsOf(svg).some((x) => x.t === '5 cm nằm ở đâu?') && !/Đổi vai trò/.test(svg), 'the caption asks, it does not answer');
  const left = ps[0], right = ps[1];
  const uL = dist(left[0], left[1]) / 3;
  near(dist(left[0], left[2]) / uL, 4, 0.02, 'left leg 4 cm');
  near(dist(left[1], left[2]) / uL, 5, 0.02, 'left hypotenuse 5 cm');
  const uR = dist(right[0], right[1]) / 3;
  near(dist(right[0], right[2]) / uR, 5, 0.02, 'right leg 5 cm');
  assert.ok(dist(right[1], right[2]) / uR > 5, 'right hypotenuse longer than 5 cm');
});

test('the ladder picture marks equal ladders and equal wall heights', () => {
  const svg = figOf('apply.figure'), ps = polys(svg);
  assert.equal(ps.length, 2);
  near(dist(ps[0][1], ps[0][2]), dist(ps[1][1], ps[1][2]), 0.2, 'the two ladders are drawn equally long');
  near(dist(ps[0][0], ps[0][2]), dist(ps[1][0], ps[1][2]), 0.2, 'both rest at the same height on the wall');
  const ws = wedgesOf(svg);
  assert.equal(ws.length, 2, 'one questioned angle per ladder');
  near(ws[0].angle, ws[1].angle, 0.2, 'the foot angles of the two congruent triangles measure the same');
  near(ws[0].angle, 53.13010235, 0.3, 'legs 3 and 4 give a 53,1° foot angle');
});

test('the summary map holds all four cases at one scale, plus the answer check picture', () => {
  const svg = figOf('summary.figure'), ps = polys(svg);
  assert.equal(ps.length, 4, 'four cases in the map');
  const u = dist(ps[0][0], ps[0][1]) / 4;
  ps.forEach((p, i) => {
    near(dist(p[0], p[1]) / u, 4, 0.05, 'map cell ' + i + ' left leg 4 cm');
    near(dist(p[0], p[2]) / u, 3, 0.05, 'map cell ' + i + ' right leg 3 cm');
    near(angleAt(p[0], p[1], p[2]), 90, 0.2, 'map cell ' + i + ' right angle');
  });
  const labels = textsOf(svg).map((t) => t.t);
  ['hai cạnh vuông', 'cạnh–góc kề', 'huyền–góc nhọn', 'huyền–cạnh'].forEach((l) => assert.ok(labels.includes(l), 'map label ' + l));
});

/* ---------- no answer-length bias, no forbidden code ---------- */

test('the correct option is not usually the longest one', () => {
  const qs = [];
  S.why.blocks.forEach((b) => { if (b.type === 'check') qs.push(b.question); });
  S.practice.questions.forEach((q) => qs.push(q));
  S.apply.questions.forEach((q) => qs.push(q));
  let longest = 0, n = 0;
  qs.filter((q) => !['open', 'classify', 'order'].includes(q.type)).forEach((q) => {
    const len = q.options.map((o) => o.text.vi.length), c = q.options.findIndex((o) => o.correct);
    n++;
    if (len[c] === Math.max(...len) && len.filter((l) => l === Math.max(...len)).length === 1) longest++;
  });
  assert.ok(longest / n <= 0.4, 'correct option is the longest in ' + longest + '/' + n);
});

test('file:// rules: no fetch, no modules, no foreign URLs, no emoji', () => {
  const fs = require('node:fs'), path = require('node:path');
  const src = fs.readFileSync(path.join(__dirname, '..', 'lessons', ID, 'widgets.js'), 'utf8') +
    fs.readFileSync(path.join(__dirname, '..', 'lessons', ID, 'lesson.js'), 'utf8');
  assert.ok(!/\bfetch\s*\(|XMLHttpRequest|^\s*import |^\s*export /m.test(src));
  assert.ok(!/https?:\/\/(?!www\.youtube\.com|youtu\.be|phet\.colorado\.edu|www\.w3\.org)/.test(src.replace(/\/\*[\s\S]*?\*\//g, '')));
  assert.ok(!/[\u{1F300}-\u{1FAFF}]/u.test(src));
  assert.ok(!/<script|\son\w+=|<foreignObject|<image/i.test(figures.map((f) => f.svg).join('')), 'no scripts or event handlers inside SVG');
});

/* ---------- the two acute angles (skill rt-angle): answers recomputed, figures measured ---------- */
const allQs = () => S.why.blocks.filter((b) => b.type === 'check').map((b) => b.question).concat(S.practice.questions, S.apply.questions);
const Qid = (id) => allQs().find((q) => q.id === id);
const right = (id) => Qid(id).options.find((o) => o.correct).text.vi;
/** angle of the drawn triangle at B and at C, and the degree label nearest each corner */
function acuteOf(where) {
  const svg = figOf(where), [p] = polys(svg);
  const ang = { B: angleAt(p[1], p[0], p[2]), C: angleAt(p[2], p[0], p[1]) };
  const mark = {};
  textsOf(svg).filter((t) => /^(\d+°|\?)$/.test(t.t)).forEach((t) => {
    mark[dist(t, p[1]) < dist(t, p[2]) ? 'B' : 'C'] = t.t;
  });
  return { p, ang, mark, ws: wedgesOf(svg) };
}

test('rt-angle questions: ids new, practice and apply inside the validator limits', () => {
  const ids = allQs().map((q) => q.id);
  assert.equal(new Set(ids).size, ids.length);
  ['p-angle', 'p-lan', 'p-half', 'a-lean', 'a-card'].forEach((id) => assert.ok(ids.includes(id), id));
  assert.equal(S.practice.questions.length, 8);
  assert.equal(S.apply.questions.length, 6);   // + drag game a-rt-case-sort and own-words a-own
});

test('p-lan: ∠C = 90 − 30 = 60°, Lan’s 150° breaks the sum (90 + 30 + 150 = 270); the figure shows 30° at B', () => {
  assert.ok(right('p-lan').endsWith((90 - 30) + '°.'));
  assert.equal(90 + 30 + (180 - 30), 270);
  assert.match(Qid('p-lan').prompt.vi, /180° − 30° = 150°/);
  const f = acuteOf('question p-lan');
  near(f.ang.B, 30, 0.2, 'B drawn 30°'); near(f.ang.C, 60, 0.2, 'C drawn 60°'); near(f.ang.B + f.ang.C, 90, 0.2);
  assert.deepEqual(Object.assign({}, f.mark), { B: '30°', C: '?' });
  assert.equal(f.ws.length, 2);
  f.ws.forEach((w) => assert.ok(Math.abs(w.angle - 30) < 0.3 || Math.abs(w.angle - 60) < 0.3, 'wedge ' + w.angle));
});

test('p-half: equal acute angles are 90 : 2 = 45°, drawn as an isosceles right triangle', () => {
  assert.equal(right('p-half'), 90 / 2 + '°');
  assert.deepEqual(Array.from(Qid('p-half').options.map((o) => o.text.vi).slice(1)), ['135°', '90°', '30°']);
  assert.equal((180 + 90) / 2, 135, 'the added-instead-of-subtracted slip');
  const f = acuteOf('question p-half');
  near(f.ang.B, 45, 0.2); near(f.ang.C, 45, 0.2);
  near(dist(f.p[0], f.p[1]), dist(f.p[0], f.p[2]), 0.2, 'equal legs');
  assert.deepEqual(Object.assign({}, f.mark), { B: '?', C: '?' });
});

test('a-lean: the ladder makes 90 − 65 = 25° with the wall; the figure draws 65° at the foot B and the wall at A is upright', () => {
  assert.equal(right('a-lean'), (90 - 65) + '°');
  assert.deepEqual(Array.from(Qid('a-lean').options.map((o) => parseInt(o.text.vi, 10))), [90 - 65, 180 - 65, 65, 90 + 65]);
  const f = acuteOf('question a-lean');
  near(f.ang.B, 65, 0.2); near(f.ang.C, 25, 0.2);
  assert.deepEqual(Object.assign({}, f.mark), { B: '65°', C: '?' });
  near(f.p[0].x, f.p[2].x, 0.01, 'AC (the wall) is vertical'); near(f.p[0].y, f.p[1].y, 0.01, 'AB (the ground) is horizontal');
});

test('a-card: 50 + 50 = 100 ≠ 90, so no right triangle has those acute angles; only the "No, must total 90°" option is right', () => {
  assert.notEqual(50 + 50, 90);
  assert.match(right('a-card'), /^Không, hai góc nhọn phải cộng lại 90°/);
  const wrongNo = Qid('a-card').options.filter((o) => !o.correct && /^Không/.test(o.text.vi));
  assert.equal(wrongNo.length, 1, 'the other "No" blames equal angles, which is allowed (45° + 45°)');
  assert.equal(45 + 45, 90);
});

/* Đợt nguồn mở 3 (IM 6–8 v3, chỉ lấy ý): câu kiểm "góc nhọn đối diện", góc tính lại từ toạ độ hình. */
test('nguồn mở đợt 3: opposite acute angle check, picture has right angles at M, X and ∠P = ∠Z ≈ 36°', () => {
  const L = KL.lessons['m7-right-triangle-congruence'];
  const q = L.steps.why.blocks.filter((b) => b.type === 'check').map((b) => b.question).find((x) => x.id === 'm7-rtc-chk-whatif-opposite-angle');
  assert.ok(q); assert.equal(q.kind, 'what-if');
  assert.match(q.options.find((o) => o.correct).text.vi, /Vẫn bằng nhau/);
  const deg = (a, b, c) => { const u = [a[0] - b[0], a[1] - b[1]], v = [c[0] - b[0], c[1] - b[1]]; return Math.acos((u[0] * v[0] + u[1] * v[1]) / Math.hypot(...u) / Math.hypot(...v)) * 180 / Math.PI; };
  const tris = ['tri-mnp', 'tri-xyz'].map((c) => q.figure.svg.match(new RegExp('class="' + c + '" points="([^"]+)"'))[1].split(' ').map((p) => p.split(',').map(Number)));
  tris.forEach(([R, N, P]) => {
    assert.ok(Math.abs(deg(N, R, P) - 90) < 1e-9);
    assert.ok(Math.abs(deg(R, P, N) - 36) < 0.1);
    assert.ok(Math.abs(deg(R, N, P) - 54) < 0.1);
  });
  assert.deepEqual(tris[0].map((p) => [p[0] + 192, p[1]]), tris[1]);
  [...q.figure.svg.matchAll(/font-size="(\d+)"/g)].forEach((m) => assert.ok(+m[1] >= 18));
});

/* Luật 91 (NC-NEON-20): cỡ chữ >= 18px, W <= 400, biên chữ theo text-anchor trong khung và negative self-test.
 * Duyệt thẻ theo thứ tự, giữ ngăn xếp ma trận của <g transform> (kể cả <g> lồng nhau) nên chữ và khung trong nhóm
 * dịch / phóng / xoay cũng được đo ở toạ độ thật của viewBox. */
function matrixOf(tf) {
  const mul = (p, q) => [p[0] * q[0] + p[2] * q[1], p[1] * q[0] + p[3] * q[1], p[0] * q[2] + p[2] * q[3], p[1] * q[2] + p[3] * q[3], p[0] * q[4] + p[2] * q[5] + p[4], p[1] * q[4] + p[3] * q[5] + p[5]];
  let out = [1, 0, 0, 1, 0, 0];
  for (const c of (tf || '').matchAll(/(\w+)\s*\(([^)]*)\)/g)) {
    const v = c[2].trim().split(/[\s,]+/).map(Number);
    if (c[1] === 'translate') out = mul(out, [1, 0, 0, 1, v[0], v[1] || 0]);
    else if (c[1] === 'scale') out = mul(out, [v[0], 0, 0, v.length > 1 ? v[1] : v[0], 0, 0]);
    else if (c[1] === 'matrix') out = mul(out, v);
    else if (c[1] === 'rotate') {
      const a = v[0] * Math.PI / 180, R = [Math.cos(a), Math.sin(a), -Math.sin(a), Math.cos(a), 0, 0], cx = v[1] || 0, cy = v[2] || 0;
      out = mul(mul(mul(out, [1, 0, 0, 1, cx, cy]), R), [1, 0, 0, 1, -cx, -cy]);
    } else throw new Error('transform chưa hỗ trợ: ' + c[1]);
  }
  return { mul, m: out };
}
function checkSvgTextBounds(svg) {
  const vb = svg.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/);
  const W = vb ? +vb[1] : 400, H = vb ? +vb[2] : 220;
  const errs = [], rects = [], texts = [], stack = [[1, 0, 0, 1, 0, 0]];
  if (W > 400) errs.push(`frame too wide: ${W} > 400`);
  const box = (M, x0, y0, x1, y1) => {
    const pts = [[x0, y0], [x1, y0], [x0, y1], [x1, y1]].map(([x, y]) => [M[0] * x + M[2] * y + M[4], M[1] * x + M[3] * y + M[5]]);
    const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]);
    return { x: Math.min(...xs), y: Math.min(...ys), w: Math.max(...xs) - Math.min(...xs), h: Math.max(...ys) - Math.min(...ys) };
  };
  for (const t of svg.matchAll(/<g\b([^>]*)>|<\/g>|<rect\b([^>]*?)\/?>|<text\b([^>]*)>([\s\S]*?)<\/text>/g)) {
    if (t[0] === '</g>') { stack.pop(); continue; }
    const a = attrsOf(t[1] || t[2] || t[3] || ''), own = matrixOf(a.transform), M = own.mul(stack[stack.length - 1], own.m);
    if (t[1] !== undefined) { if (!/\/>$/.test(t[0])) stack.push(M); continue; }
    if (t[2] !== undefined) {
      const r = box(M, +(a.x || 0), +(a.y || 0), +(a.x || 0) + +(a.width || 0), +(a.y || 0) + +(a.height || 0));
      if (r.w > 0 && r.h > 0 && !(r.x <= 0 && r.y <= 0 && r.w >= W - 2 && r.h >= H - 2)) rects.push(r);
      continue;
    }
    const txt = unesc(t[4]);
    if (!txt) continue;
    const fs = +(a['font-size'] || 0), real = fs * Math.hypot(M[0], M[1]), isEn = a.class === 'en';
    if (!isEn && real < 18) errs.push(`font-size ${real} < 18: "${txt}"`);
    if (isEn && real < 14) errs.push(`en font-size ${real} < 14: "${txt}"`);
    const x = +(a.x || 0), y = +(a.y || 0), anchor = a['text-anchor'] || 'start', estW = txt.length * fs * 0.55;
    const left = anchor === 'middle' ? x - estW / 2 : anchor === 'end' ? x - estW : x;
    const b = box(M, left, y, left + estW, y), at = box(M, x, y, x, y);
    texts.push({ txt, left: b.x, right: b.x + b.w, x: at.x, y: at.y });
  }
  texts.forEach(({ txt, left, right, x, y }) => {
    if (left < 2 || right > W - 2) errs.push(`canvas overflow [${left.toFixed(1)}, ${right.toFixed(1)}] vs [2, ${W - 2}]: "${txt}"`);
    const enclosing = rects.filter((r) => x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h)
      .sort((p, q) => p.w * p.h - q.w * q.h)[0];
    if (enclosing && enclosing.w >= 40 && (left < enclosing.x + 8 || right > enclosing.x + enclosing.w - 8)) {
      errs.push(`box overflow [${left.toFixed(1)}, ${right.toFixed(1)}] vs [${enclosing.x + 8}, ${enclosing.x + enclosing.w - 8}]: "${txt}"`);
    }
  });
  return errs;
}

test('Luật 91: mọi chữ SVG >= 18px, nằm gọn trong khung theo text-anchor và negative self-test bắt lỗi tràn/lệch', () => {
  const L = lesson;
  const svgs = [];
  (function walk(v, p) {
    if (!v || typeof v !== 'object') return;
    if (Array.isArray(v)) return v.forEach((x, i) => walk(x, p + '[' + i + ']'));
    if (typeof v.svg === 'string') svgs.push({ where: p, svg: v.svg });
    Object.keys(v).forEach((k) => { if (k !== 'svg') walk(v[k], p + '.' + k); });
  })(L.steps, 'steps');
  assert.ok(svgs.length > 0);
  const allErrs = [];
  for (const item of svgs) {
    for (const e of checkSvgTextBounds(item.svg)) allErrs.push(item.where + ': ' + e);
  }
  assert.deepEqual(allErrs, [], allErrs.join('\n'));
  // Negative self-test 1: overflowing box
  const badOverflow = '<svg viewBox="0 0 400 220"><rect x="100" y="40" width="80" height="50"/><text x="140" y="70" text-anchor="middle" font-size="18">Chuoi rat dai tran hop</text></svg>';
  assert.ok(checkSvgTextBounds(badOverflow).some((e) => e.includes('box overflow')), 'must catch box overflow');
  // Negative self-test 2: off-center text-anchor="middle" near box edge
  const badOffCenter = '<svg viewBox="0 0 400 220"><rect x="100" y="40" width="160" height="50"/><text x="112" y="70" text-anchor="middle" font-size="18">Lech trai</text></svg>';
  assert.ok(checkSvgTextBounds(badOffCenter).some((e) => e.includes('box overflow')), 'must catch off-center middle anchor');
  // Negative self-test 3: a frame wider than 400
  assert.ok(checkSvgTextBounds('<svg viewBox="0 0 620 300"></svg>').some((e) => e.includes('frame too wide')), 'must catch W > 400');
  // Negative self-test 4: text touching the canvas edge
  assert.ok(checkSvgTextBounds('<svg viewBox="0 0 400 220"><text x="1" y="70" font-size="18">Sat mep</text></svg>').some((e) => e.includes('canvas overflow')), 'must catch text at the canvas edge');
  // Negative self-test 5: overflow inside <g transform>, after a nested <g> has closed; the same text without the shift is fine
  const inGroup = (tf) => '<svg viewBox="0 0 400 220"><g transform="' + tf + '"><g><text x="60" y="30" font-size="18">A</text></g><text x="60" y="70" font-size="18">Chu trong nhom</text></g></svg>';
  assert.ok(checkSvgTextBounds(inGroup('translate(250 0)')).some((e) => e.includes('canvas overflow')), 'must measure text inside <g transform>');
  assert.deepEqual(checkSvgTextBounds(inGroup('translate(0 0)')), []);
});
