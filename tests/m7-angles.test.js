/* [Sonnet-A] Pure model of the m7-angles widget: supplementary (adjacent) and vertical angles. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const { KL } = load({ lessons: ['m7-angles'] });
const m = KL.widgets['m7-angles/crossing'].model;
const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
const mod360 = (x) => ((x % 360) + 360) % 360;

test('adjacent angles add to 180 and the four angles to 360, for every position', () => {
  range(m.MIN, m.MAX).forEach((t) => {
    const a = m.angles(t);
    m.ADJACENT.forEach(([p, q]) => assert.equal(a[p] + a[q], 180, p + '+' + q + ' @' + t));
    assert.equal(a.AOB + a.BOC + a.COD + a.DOA, 360);
  });
});

test('vertical angles are equal, and neighbours differ unless the lines are perpendicular', () => {
  range(m.MIN, m.MAX).forEach((t) => {
    const a = m.angles(t);
    m.VERTICAL.forEach(([p, q]) => assert.equal(a[p], a[q]));
    assert.equal(a.AOB === a.BOC, t === 90);
  });
  const r = m.angles(90);
  m.NAMES.forEach((n) => assert.equal(r[n], 90));
});

test('sector sizes match the angle values and the sectors tile the full turn', () => {
  range(m.MIN, m.MAX).forEach((t) => {
    const a = m.angles(t);
    let prevEnd = 0;
    m.NAMES.forEach((n) => {
      const [s0, s1] = m.sector(n, t);
      assert.equal(s1 - s0, a[n], n + ' @' + t);
      assert.equal(s0, prevEnd);
      prevEnd = s1;
    });
    assert.equal(prevEnd, 360);
  });
});

test('geometry: adjacent angles share a ray and their other rays are opposite; vertical angles are opposite rays pairwise', () => {
  const ray = { AOB: ['OA', 'OB'], BOC: ['OB', 'OC'], COD: ['OC', 'OD'], DOA: ['OD', 'OA'] };
  range(m.MIN, m.MAX).forEach((t) => {
    const d = m.rays(t);
    const opposite = (r1, r2) => mod360(d[r1] - d[r2]) === 180;
    m.ADJACENT.forEach(([p, q]) => {
      const common = ray[p].filter((r) => ray[q].includes(r));
      assert.equal(common.length, 1, p + '/' + q + ' share exactly one side');
      const [o1] = ray[p].filter((r) => r !== common[0]);
      const [o2] = ray[q].filter((r) => r !== common[0]);
      assert.ok(opposite(o1, o2), p + '/' + q + ' outer sides are opposite rays @' + t);
    });
    m.VERTICAL.forEach(([p, q]) => {
      assert.ok(ray[p].every((r) => ray[q].some((s) => opposite(r, s))), p + '/' + q + ' sides are opposite rays @' + t);
    });
  });
});

test('a half-turn about O carries each angle onto its vertical partner', () => {
  range(m.MIN, m.MAX).forEach((t) => {
    m.NAMES.forEach((n) => {
      const [s0, s1] = m.sector(n, t), [p0, p1] = m.sector(m.partner(n), t);
      assert.equal(mod360(s0 + 180), mod360(p0), n + ' start @' + t);
      assert.equal(mod360(s1 + 180), mod360(p1 === 360 ? 0 : p1), n + ' end @' + t);
    });
  });
  assert.deepEqual(Array.from(m.VERTICAL, ([p]) => m.partner(p)), ['COD', 'DOA']);
});

test('dragging: a point on the line gives back its angle, clamped to 10..170', () => {
  range(m.MIN, m.MAX).forEach((t) => {
    const x = 100 * Math.cos(t * Math.PI / 180), y = -100 * Math.sin(t * Math.PI / 180);   // screen coordinates, y down
    assert.equal(m.fromPoint(x, y), t);
    assert.equal(m.fromPoint(-x, -y), t, 'the other end of the line gives the same angle');
  });
  assert.equal(m.fromPoint(100, -1), m.MIN);
  assert.equal(m.fromPoint(-100, -1), m.MAX);
  assert.equal(m.clamp(4), 10);
  assert.equal(m.clamp(177.6), 170);
});

test('the guessing challenge accepts exactly the correct three angles', () => {
  m.TARGETS.forEach((t) => {
    assert.ok(t >= m.MIN && t <= m.MAX && t !== 90);
    const a = m.angles(t);
    assert.equal(m.checkGuess(t, { BOC: a.BOC, COD: a.COD, DOA: a.DOA }).all, true);
    assert.equal(m.checkGuess(t, { BOC: String(a.BOC), COD: String(a.COD), DOA: String(a.DOA) }).all, true);
    const confused = m.checkGuess(t, { BOC: t, COD: 180 - t, DOA: t });   // the classic mix-up
    assert.equal(confused.all, false);
    assert.equal(confused.BOC, false); assert.equal(confused.COD, false); assert.equal(confused.DOA, false);
  });
  assert.equal(m.checkGuess(30, { BOC: '', COD: '', DOA: '' }).all, false);
});

/* ---------- Luật 91 + hình học: đọc mọi SVG của bài, kể cả hình trong thẻ, ô kéo thả, câu tự trả lời ---------- */
const FACTOR = 0.55, EDGE = 2;
function allFigures(root) {
  const out = [];
  (function walk(o, where) {
    if (!o || typeof o !== 'object') return;
    if (typeof o.svg === 'string') out.push([where, o.svg]);
    Object.keys(o).forEach((k) => { if (k !== 'svg') walk(o[k], where + '.' + ((o[k] && o[k].id) || k)); });
  })(root, '');
  return out;
}
const attrOf = (tag, k) => { const r = tag.match(new RegExp('(?:^|\\s)' + k + '="([^"]*)"')); return r ? r[1] : null; };
const mulM = (a, b) => [a[0] * b[0] + a[2] * b[1], a[1] * b[0] + a[3] * b[1], a[0] * b[2] + a[2] * b[3], a[1] * b[2] + a[3] * b[3], a[0] * b[4] + a[2] * b[5] + a[4], a[1] * b[4] + a[3] * b[5] + a[5]];
function matrixOf(tag, where) {
  let r = [1, 0, 0, 1, 0, 0];
  for (const t of (attrOf(tag, 'transform') || '').matchAll(/(\w+)\(([^)]*)\)/g)) {
    const v = t[2].trim().split(/[\s,]+/).map(Number);
    if (t[1] === 'translate') r = mulM(r, [1, 0, 0, 1, v[0], v[1] || 0]);
    else if (t[1] === 'scale') r = mulM(r, [v[0], 0, 0, v.length > 1 ? v[1] : v[0], 0, 0]);
    else assert.fail(where + ': transform ' + t[1] + ' chưa được đo');
  }
  return r;
}
/** Every label with its box in viewBox units; nested <g>, transform and <tspan> are followed. */
function labelsOf(svg, where) {
  const stack = [{ m: [1, 0, 0, 1, 0, 0], bi: 0 }], labels = [];
  let bi = 0;
  for (const tok of svg.matchAll(/<g\b([^>]*)>|<\/g>|<text\b([^>]*)>([\s\S]*?)<\/text>/g)) {
    const top = stack[stack.length - 1];
    if (tok[0] === '</g>') { stack.pop(); assert.ok(stack.length, where + ': thừa </g>'); continue; }
    if (tok[1] !== undefined) { stack.push({ m: mulM(top.m, matrixOf(tok[1], where)), bi: /\bbi-svg\b/.test(attrOf(tok[1], 'class') || '') ? ++bi : top.bi }); continue; }
    const a = tok[2], m = mulM(top.m, matrixOf(a, where)), cls = attrOf(a, 'class') || '';
    const lang = /\ben\b/.test(cls) ? 'en' : /\bvi\b/.test(cls) ? 'vi' : '';
    const spans = [...tok[3].matchAll(/<tspan\b([^>]*)>([^<]*)<\/tspan>/g)].map((s) => [s[1], s[2]]);
    let y0 = parseFloat(attrOf(a, 'y') || 0);
    (spans.length ? spans : [['', tok[3]]]).forEach(([sa, raw]) => {
      y0 += parseFloat(attrOf(sa, 'dy') || 0);
      const t = raw.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').trim();
      const x0 = parseFloat(attrOf(sa, 'x') || attrOf(a, 'x') || 0), fs = parseFloat(attrOf(a, 'font-size') || 0) * m[0];
      const x = m[0] * x0 + m[4], y = m[3] * y0 + m[5], w = t.length * FACTOR * fs, anc = attrOf(a, 'text-anchor') || 'start';
      const left = anc === 'middle' ? x - w / 2 : anc === 'end' ? x - w : x;
      labels.push({ t, x, y, fs, lang, bi: top.bi, left, right: left + w, top: y - 0.8 * fs, bottom: y + 0.25 * fs });
    });
  }
  assert.equal(stack.length, 1, where + ': thiếu </g>');
  return labels;
}
const VN_MARK = /[ăâđêôơưàáạảãấầẩẫậắằẳẵặèéẹẻẽếềểễệìíịỉĩòóọỏõốồổỗộớờởỡợùúụủũứừửữựỳýỵỷỹ]/i;
function checkSvg91(svg, where, minTile) {
  const vb = svg.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/);
  assert.ok(vb, where + ': viewBox');
  const W = +vb[1], H = +vb[2];
  assert.ok(W <= 400, where + ': viewBox rộng ' + W + ' > 400');
  assert.doesNotMatch(svg, /&amp;amp;/, where + ': &amp;amp;');
  const labels = labelsOf(svg, where);
  labels.forEach((l) => {
    const min = l.lang === 'en' ? 18 : W < 400 ? (minTile || 28) : 21;
    assert.ok(l.fs >= min - 1e-6, where + ': chữ nhỏ ' + l.fs + ' < ' + min + ' «' + l.t + '»');
    assert.ok(l.left >= EDGE && l.right <= W - EDGE, where + ': tràn ngang [' + l.left.toFixed(1) + ', ' + l.right.toFixed(1) + '] «' + l.t + '»');
    assert.ok(l.top >= EDGE && l.bottom <= H - EDGE, where + ': tràn dọc [' + l.top.toFixed(1) + ', ' + l.bottom.toFixed(1) + '] / ' + H + ' «' + l.t + '»');
    // language switch: words belong to one language and stand in a pair; only names, numbers and units are neutral
    const words = l.t.replace(/\bcm\b|xOy/g, '');
    if (!l.lang) assert.ok(!VN_MARK.test(words) && !/[a-z]{2,}/i.test(words.replace(/\b[A-Z]{2,3}\b/g, '')) && !/\d,\d/.test(words), where + ': chữ thiếu lớp vi / en «' + l.t + '»');
    else {
      assert.ok(l.bi, where + ': nhãn ngoài g.bi-svg «' + l.t + '»');
      assert.ok(labels.some((o) => o.bi === l.bi && o.lang === (l.lang === 'vi' ? 'en' : 'vi')), where + ': thiếu cặp ngôn ngữ «' + l.t + '»');
      if (l.lang === 'en') assert.ok(!VN_MARK.test(l.t), where + ': chữ Việt trong nhãn EN «' + l.t + '»');
    }
  });
  labels.forEach((v) => labels.forEach((n) => {
    if (v.lang === 'vi' && n.lang === 'en' && v.bi === n.bi) assert.ok(n.y - v.y >= 1.1 * v.fs - 1e-6, where + ': khoảng cách VI/EN ' + (n.y - v.y) + ' «' + v.t + '»');
  }));
  // two labels must not cover each other (line gap inside a pair is checked above, so use the ink height here)
  labels.forEach((p, i) => labels.slice(i + 1).forEach((r) => {
    const dx = Math.min(p.right, r.right) - Math.max(p.left, r.left);
    const dy = Math.min(p.y, r.y) - Math.max(p.y - 0.74 * p.fs, r.y - 0.74 * r.fs);
    assert.ok(dx <= 0 || dy <= 0, where + ': hai chữ đè nhau «' + p.t + '» và «' + r.t + '»');
  }));
  return labels;
}
const degOf = (from, to) => (Math.atan2(from[1] - to[1], to[0] - from[0]) * 180 / Math.PI + 360) % 360;
const turn = (a, b) => (((b - a) % 360) + 360) % 360;
const gapDeg = (a, b) => Math.min(turn(a, b), turn(b, a));
/** Filled sectors: vertex, start direction, size (counter-clockwise on screen), radius. */
function sectorsOf(svg) {
  const n = '(-?[\\d.]+(?:e-?\\d+)?)';
  const re = new RegExp('d="M\\s*' + n + ',' + n + '\\s*L\\s*' + n + ',' + n + '\\s*A\\s*' + n + ',' + n + ' 0 ([01]) 0 ' + n + ',' + n + '\\s*Z"', 'g');
  return [...svg.matchAll(re)].map((r) => {
    const v = [+r[1], +r[2]], from = degOf(v, [+r[3], +r[4]]), to = degOf(v, [+r[8], +r[9]]);
    return { v, from, to, size: turn(from, to), r: +r[5] };
  });
}
/** Drawn segments: <line>, polygon sides, polylines. */
function segmentsOf(svg) {
  const segs = [...svg.matchAll(/<line\b([^>]*)>/g)].map((r) => [[+attrOf(r[1], 'x1'), +attrOf(r[1], 'y1')], [+attrOf(r[1], 'x2'), +attrOf(r[1], 'y2')]]);
  for (const r of svg.matchAll(/<polygon\b([^>]*)>/g)) {
    const p = attrOf(r[1], 'points').split(' ').map((q) => q.split(',').map(Number));
    p.forEach((q, i) => segs.push([q, p[(i + 1) % p.length]]));
  }
  return segs;
}
/** Directions of the drawn sides leaving the point v (tolerance 1 px). */
function raysAt(svg, v) {
  const out = [];
  segmentsOf(svg).forEach(([a, b]) => {
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]), t = ((v[0] - a[0]) * (b[0] - a[0]) + (v[1] - a[1]) * (b[1] - a[1])) / (L * L);
    const d = Math.abs((v[0] - a[0]) * (b[1] - a[1]) - (v[1] - a[1]) * (b[0] - a[0])) / L;
    if (d > 1 || t * L < -1 || (t - 1) * L > 1) return;
    if (t * L > 5) out.push(degOf(b, a));
    if ((1 - t) * L > 5) out.push(degOf(a, b));
  });
  return out;
}
/** Each sector fits between two drawn sides; each «n°» label inside a sector's opening equals the drawn size (1°).
 *  Returns the labels measured, so a test can say which ones it relied on. */
function measureAngles(svg, where, skip) {
  const secs = sectorsOf(svg), done = [];
  secs.forEach((s) => {
    const rays = raysAt(svg, s.v);
    [s.from, s.to].forEach((d) => assert.ok(rays.some((r) => gapDeg(r, d) <= 1), where + ': cung ' + s.from.toFixed(1) + '–' + s.to.toFixed(1) + '° không nằm giữa hai cạnh đã vẽ'));
  });
  labelsOf(svg, where).filter((l) => /^\d+°$/.test(l.t)).forEach((l) => {
    const c = [(l.left + l.right) / 2, l.y - 0.36 * l.fs];
    const hit = secs.filter((s) => turn(s.from, degOf(s.v, c)) < s.size && Math.hypot(c[0] - s.v[0], c[1] - s.v[1]) < s.r + 60)
      .sort((a, b) => Math.hypot(c[0] - a.v[0], c[1] - a.v[1]) - Math.hypot(c[0] - b.v[0], c[1] - b.v[1]))[0];
    if (!hit || (skip || []).includes(l.t)) return;
    assert.ok(Math.abs(hit.size - parseInt(l.t, 10)) <= 1, where + ': ghi ' + l.t + ' nhưng vẽ ' + hit.size.toFixed(1) + '°');
    done.push(l.t);
  });
  return done;
}
const seenIn = (svg, lang) => labelsOf(svg, '').filter((l) => l.lang !== (lang === 'vi' ? 'en' : 'vi')).map((l) => l.t);

test('bộ đo hình tự kiểm: báo lỗi trái, phải, trên, dưới, đè chữ, thiếu lớp, transform, góc sai', () => {
  const card = (inner, w) => '<svg viewBox="0 0 ' + (w || 400) + ' 100">' + inner + '</svg>';
  const txt = (x, y, t, o) => '<text ' + ((o && o.cls) ? 'class="' + o.cls + '" ' : '') + 'x="' + x + '" y="' + y + '" text-anchor="' + ((o && o.anc) || 'middle') + '" font-size="' + ((o && o.fs) || 22) + '">' + t + '</text>';
  const pair = (vi, en) => '<g class="bi-svg">' + vi + en + '</g>';
  assert.doesNotThrow(() => checkSvg91(card(pair(txt(200, 40, 'Góc bẹt', { cls: 'vi' }), txt(200, 66, 'Straight angle', { cls: 'en', fs: 18 })) + txt(40, 40, '50°')), 'ok'));
  const bad = {
    left: [card(txt(10, 40, '180°')), /tràn ngang/], right: [card(txt(392, 40, '180°')), /tràn ngang/],
    offCentreEnd: [card(txt(30, 40, '180° = 180°', { anc: 'end' })), /tràn ngang/], offCentreStart: [card(txt(330, 40, '180° = 180°', { anc: 'start' })), /tràn ngang/],
    top: [card(txt(200, 14, 'B')), /tràn dọc/], bottom: [card(txt(200, 97, 'D')), /tràn dọc/],
    overlap: [card(txt(200, 50, '35°') + txt(210, 54, '40°')), /đè nhau/],
    noClass: [card(txt(200, 50, 'Góc bẹt')), /thiếu lớp/], noClassEn: [card(txt(200, 50, 'Bisector')), /thiếu lớp/], noTwin: [card('<g class="bi-svg">' + txt(200, 50, 'Góc bẹt', { cls: 'vi' }) + '</g>'), /thiếu cặp/],
    decimal: [card(txt(200, 50, '4,5 cm')), /thiếu lớp/],
    moved: [card('<g transform="translate(180,0)"><g>' + txt(200, 50, '180°') + '</g></g>'), /tràn ngang/],
    gap: [card(pair(txt(200, 40, 'Góc bẹt', { cls: 'vi' }), txt(200, 60, 'Straight', { cls: 'en', fs: 18 }))), /khoảng cách/],
    small: [card(txt(200, 50, '50°', { fs: 20 })), /chữ nhỏ/], smallTile: [card(txt(100, 50, '50°', { fs: 22 }), 200), /chữ nhỏ/], wide: [card(txt(200, 50, 'A'), 480), /rộng/]
  };
  Object.keys(bad).forEach((k) => assert.throws(() => checkSvg91(bad[k][0], k), bad[k][1], k));
  const wedge = (deg) => '<path d="M100,90 L150,90 A50,50 0 0 0 ' + (100 + 50 * Math.cos(deg * Math.PI / 180)) + ',' + (90 - 50 * Math.sin(deg * Math.PI / 180)) + ' Z"/>';
  const arms = '<line x1="100" y1="90" x2="180" y2="90"/><line x1="100" y1="90" x2="' + (100 + 80 * Math.cos(Math.PI * 50 / 180)) + '" y2="' + (90 - 80 * Math.sin(Math.PI * 50 / 180)) + '"/>';
  assert.deepEqual(measureAngles(card(wedge(50) + arms + txt(170, 62, '50°')), 'ok'), ['50°']);
  assert.throws(() => measureAngles(card(wedge(50) + arms + txt(170, 62, '60°')), 'sai số'), /nhưng vẽ/);
  assert.throws(() => measureAngles(card(wedge(70) + arms), 'sai cung'), /không nằm giữa/);
});

const LES = KL.lessons['m7-angles'], ST = LES.steps;
const QS = ST.why.blocks.filter((b) => b.type === 'check').map((b) => b.question).concat(ST.practice.questions, ST.apply.questions);
const Q = (id) => QS.find((q) => q.id === id);
const right = (id) => Q(id).options.filter((o) => o.correct).map((o) => o.text.vi);
const FIGS = allFigures(ST);

test('m7-angles: version 6; every picture passes rule 91 and the vi / en switch', () => {
  assert.equal(LES.version, 6);
  assert.ok(FIGS.length >= 39, 'all pictures, cards, tiles and the own-words picture are read: ' + FIGS.length);
  FIGS.forEach(([where, svg]) => checkSvg91(svg, where));
});

test('m7-angles: every drawn angle equals its label (1°) and every sector sits between two drawn sides', () => {
  const measured = {};
  FIGS.forEach(([where, svg]) => {
    if (where === '.why.blocks.12.items.0') return;            // the sector is the paper itself; its two edges are the sides
    measured[where] = measureAngles(svg, where, where.includes('p-measure') ? ['120°'] : []);   // 120° is Tuấn's wrong reading on purpose
  });
  const expect = { '.why.blocks.2.items.2': ['52°', '128°'], '.why.blocks.10': ['40°', '40°'], '.why.blocks.12.items.1': ['35°', '35°'], '.why.blocks.12.items.2': ['90°', '90°'],
    '.summary.keyPoints.3': ['40°', '40°'], '.practice.questions.p-compute.figure': ['35°'], '.apply.figure': ['56°'], '.apply.questions.a-chair.figure': ['56°'], '.practice.questions.p-measure.figure': ['50°', '130°', '50°'] };
  Object.keys(expect).forEach((k) => assert.deepEqual(measured[k], expect[k], k));
  const card = segmentsOf(ST.review.cards.find((c) => c.id === 'bisect').figure.svg).map(([a, b]) => degOf(a, b)).sort((a, b) => a - b);
  [0, 35, 70].forEach((d, i) => assert.ok(gapDeg(card[i], d) <= 1, 'card bisect ' + card[i]));
  const hook = segmentsOf(ST.hook.figure.svg).map(([a, b]) => degOf(a, b)).sort((a, b) => a - b);
  [24, 156, 204, 336].forEach((d, i) => assert.ok(gapDeg(hook[i], d) <= 1, 'scissors arm ' + hook[i]));
});

test('c-adj, a-scissors, a-bisect, a-chair, p-compute, p-bisect: answers recomputed, no answer printed in the figure', () => {
  assert.ok(72 + 98 < 180); assert.match(Q('c-adj').prompt.vi, /72° và 98°/); assert.match(right('c-adj')[0], /^Không, vì tổng/);
  assert.equal(right('a-scissors')[0], (180 - 30) / 2 + '°');
  assert.match(right('a-bisect')[0], new RegExp(80 / 2 + '°'));
  const drop = (180 - 56) - (180 - 70);
  assert.match(right('a-chair')[0], new RegExp('^Giảm ' + drop + '°'));
  assert.equal(Q('p-compute').answer, 180 - 35); assert.equal(Q('p-compute').answer, 145);
  assert.equal(Q('p-bisect').answer, 76 / 2); assert.equal(Q('p-bisect').answer, 38);
  [['p-compute', '145'], ['p-bisect', '38'], ['a-chair', '14'], ['a-chair', '124'], ['a-bisect', '40']].forEach(([id, n]) => assert.ok(!labelsOf(Q(id).figure.svg, id).some((l) => new RegExp('(^|\\D)' + n + '(\\D|$)').test(l.t)), id + ' prints ' + n));
  ['p-compute', 'p-bisect'].forEach((id) => [Q(id).wrongFeedback].concat(Q(id).commonErrors.map((e) => e.feedback)).forEach((t) => ['vi', 'en'].forEach((l) => assert.ok(!new RegExp('(^|\\D)' + Q(id).answer + '(\\D|$)').test(t[l]), id + ' feedback gives the answer'))));
  const lines = segmentsOf(Q('p-bisect').figure.svg).map(([a, b]) => degOf(a, b));
  [0, 76, 38].forEach((d, i) => assert.ok(gapDeg(lines[i], d) < 0.5, 'p-bisect ray ' + lines[i]));
  const ab = segmentsOf(Q('a-bisect').figure.svg);
  assert.ok(gapDeg(degOf(ab[1][1], ab[1][0]), 80) < 0.5 && gapDeg(degOf(...ab[2]), 40) < 0.5 && gapDeg(degOf(...ab[3]), 220) < 0.5, 'a-bisect lines');
});

/** Direction of each named ray, read from the picture: the label nearest to the end of a segment names it. */
function namedRays(svg, names) {
  const labels = labelsOf(svg, '').filter((l) => names.includes(l.t)), out = {};
  labels.forEach((l) => {
    const c = [l.x, l.y - 0.36 * l.fs];
    const ends = segmentsOf(svg).flatMap(([a, b]) => [[a, b], [b, a]]).sort((p, q) => Math.hypot(p[1][0] - c[0], p[1][1] - c[1]) - Math.hypot(q[1][0] - c[0], q[1][1] - c[1]));
    out[l.t] = degOf(...ends[0]);
  });
  return out;
}

test('p-fan: three straight lines through O; OE, not OF, is opposite OB; the shaded angles are AOB and DOF', () => {
  const svg = Q('p-fan').figure.svg, r = namedRays(svg, 'ABCDEF'), s = sectorsOf(svg);
  ['AD', 'BE', 'CF'].forEach((k) => assert.ok(gapDeg(r[k[0]], r[k[1]] + 180) <= 1, k + ' is a straight line'));
  assert.ok(gapDeg(r.B, r.F + 180) > 20, 'OF is not opposite OB');
  assert.equal(s.length, 2);
  assert.ok(gapDeg(s[0].from, r.A) <= 1 && gapDeg(s[0].to, r.B) <= 1 && gapDeg(s[1].from, r.D) <= 1 && gapDeg(s[1].to, r.F) <= 1);
  assert.match(right('p-fan')[0], /OB là OE, không phải OF/);
});

test('p-whatif: with OD bent by 10° exactly one listed pair still totals 180°', () => {
  const svg = Q('p-whatif').figure.svg, r = namedRays(svg, 'ABCD'), old = segmentsOf(svg).map(([a, b]) => degOf(a, b));
  assert.ok(gapDeg(r.A, r.C + 180) <= 1);
  assert.ok(Math.abs(gapDeg(r.D, r.B + 180) - 10) <= 1, 'OD is 10° away from the ray opposite OB');
  assert.ok(old.some((d) => gapDeg(d, r.B + 180) <= 1), 'the old position is drawn');
  const size = { AOB: turn(r.A, r.B), BOC: turn(r.B, r.C), COD: turn(r.C, r.D), DOA: turn(r.D, r.A) };
  const ok = Array.from(Q('p-whatif').options, (o) => { const n = o.text.vi.match(/[A-D]O[A-D]/g); return Math.abs(size[n[0]] + size[n[1]] - 180) <= 1; });
  assert.deepEqual(ok, Array.from(Q('p-whatif').options, (o) => !!o.correct));
});

test('p-measure: changing exactly one reading repairs the four angles, and it is DOA', () => {
  const read = [...Q('p-measure').prompt.vi.matchAll(/([A-D]O[A-D]) = (\d+)°/g)].map((x) => [x[1], +x[2]]);
  assert.deepEqual(read, [['AOB', 50], ['BOC', 130], ['COD', 50], ['DOA', 120]]);
  const fits = (v) => v[0] === v[2] && v[1] === v[3] && v[0] + v[1] === 180;
  const single = read.map(([n], i) => (range(1, 179).some((x) => fits(read.map((r, j) => (j === i ? x : r[1])))) ? n : null)).filter(Boolean);
  assert.deepEqual(single, ['DOA']);
  assert.match(right('p-measure')[0], /^Góc DOA/);
  const s = sectorsOf(Q('p-measure').figure.svg).map((x) => Math.round(x.size)).sort((a, b) => a - b);
  assert.deepEqual(s, [50, 50, 130, 130]);
});

test('a-angle-sort: each tile really shows the pair of its group, all shaded alike', () => {
  Q('a-angle-sort').items.forEach((it) => {
    const s = sectorsOf(it.svg), name = it.text.vi;
    assert.equal(s.length, 2, name);
    const near = (a, b) => gapDeg(a, b) <= 1;
    if (it.bucket === 'b1') assert.ok(near(s[0].from + 180, s[1].from) && near(s[0].to + 180, s[1].to), name);
    else {
      const [p, q] = near(s[0].to, s[1].from) ? s : [s[1], s[0]];
      assert.ok(near(p.to, q.from), name + ': shared side');
      if (it.bucket === 'b2') assert.ok(Math.abs(p.size + q.size - 180) <= 1 && Math.abs(p.size - q.size) > 10, name);
      else assert.ok(Math.abs(p.size - q.size) <= 1 && p.size + q.size < 170, name);
    }
    assert.equal(labelsOf(it.svg, name).length, 0, name + ': the name stands under the tile');
  });
});

test('a-own: a circular proof; the picture carries no measurement and the ideas match the model answer', () => {
  const q = Q('a-own');
  assert.equal(q.type, 'open'); assert.equal(q.points.length, 3);
  assert.ok(!labelsOf(q.figure.svg, 'a-own').some((l) => /\d/.test(l.t)));
  const r = namedRays(q.figure.svg, 'ABCD');
  assert.ok(gapDeg(r.A, r.C + 180) <= 1 && gapDeg(r.B, r.D + 180) <= 1);
  ['Bước 2 không hợp lệ', 'chung cạnh OC', 'COD = 180° − BOC', 'AOB = COD'].forEach((t) => { assert.ok(q.model.vi.includes(t), t); assert.ok(q.points.some((p) => p.vi.includes(t)), t); });
});

test('one language at a time: the numbers a question needs stay in the picture', () => {
  const need = { 'p-compute': ['35°'], 'p-bisect': ['xOy = 76°'], 'p-measure': ['50°', '130°', '120°'], 'p-whatif': ['10°'], 'a-chair': ['56°', '?'], 'a-bisect': ['AOB = 80°'] };
  Object.keys(need).forEach((id) => ['vi', 'en'].forEach((lang) => need[id].forEach((t) => assert.ok(seenIn(Q(id).figure.svg, lang).includes(t), id + ' ' + lang + ' ' + t))));
  assert.ok(seenIn(ST.hook.figure.svg, 'vi').includes('Mở +10°') && seenIn(ST.hook.figure.svg, 'en').includes('Open +10°'));
});
