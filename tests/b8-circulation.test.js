/* Pure model, drawn figures (read back from the SVG strings), answers and structure for the b8-circulation lesson.
 * The model and the diagrams are checked against an INDEPENDENT anatomy table (REF below), not against the code's own tables.
 * Vietnamese wording is NOT checked (only that `vi` is not empty). Blocks are found by id, type, position, SVG class or the English copy. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const { load, ROOT } = require('./helpers');
const H = require('./lesson-rules')('b8-circulation');

const { KL } = load({ lessons: ['b8-circulation'] });
const widget = KL.widgets['b8-circulation/red-cell-trip'];
const M = widget.model;
const D = M.draw;
const lesson = KL.lessons['b8-circulation'];
const steps = lesson.steps;
const why = steps.why.blocks;
const same = (a, b, msg) => assert.deepStrictEqual(JSON.parse(JSON.stringify(a)), JSON.parse(JSON.stringify(b)), msg);
const bi = (x, where) => { assert.ok(x && typeof x.vi === 'string' && x.vi.trim() && typeof x.en === 'string' && x.en.trim(), 'bilingual and not empty: ' + where); };
const VN = /[ăâđêôơưàáạảãằắặẳẵầấậẩẫèéẹẻẽềếệểễìíịỉĩòóọỏõồốộổỗờớợởỡùúụủũừứựửữỳýỵỷỹ]/i;
const SRC_W = fs.readFileSync(path.join(ROOT, 'lessons', 'b8-circulation', 'widgets.js'), 'utf8');

/* ================= independent anatomy reference =================
 * o2 = is the blood rich in oxygen when it LEAVES the stage. dir: artery = away from the heart, vein = toward the heart. */
const REF = {
  order: ['rv', 'pulmonary-artery', 'lungs', 'pulmonary-vein', 'la', 'lv', 'aorta', 'organs', 'vena-cava', 'ra'],
  kind: { rv: 'chamber', 'pulmonary-artery': 'artery', lungs: 'capillary', 'pulmonary-vein': 'vein', la: 'chamber', lv: 'chamber', aorta: 'artery', organs: 'capillary', 'vena-cava': 'vein', ra: 'chamber' },
  o2: { rv: false, 'pulmonary-artery': false, lungs: true, 'pulmonary-vein': true, la: true, lv: true, aorta: true, organs: false, 'vena-cava': false, ra: false },
  circuit: { rv: 'pulmonary', 'pulmonary-artery': 'pulmonary', lungs: 'pulmonary', 'pulmonary-vein': 'pulmonary', la: 'pulmonary', lv: 'systemic', aorta: 'systemic', organs: 'systemic', 'vena-cava': 'systemic', ra: 'systemic' },
  dir: { 'pulmonary-artery': 'away', aorta: 'away', 'pulmonary-vein': 'toward', 'vena-cava': 'toward' },
  side: { ra: 'right', rv: 'right', la: 'left', lv: 'left' },
  en: { rv: 'right ventricle', 'pulmonary-artery': 'pulmonary artery', lungs: 'lung capillaries', 'pulmonary-vein': 'pulmonary veins', la: 'left atrium', lv: 'left ventricle', aorta: 'aorta', organs: 'capillaries in the organs', 'vena-cava': 'vena cava', ra: 'right atrium' },
  RICH: '#dc2626', POOR: '#4f46e5', RICH_SOFT: '#fee2e2', POOR_SOFT: '#e0e7ff'
};
const CHAMBERS = ['ra', 'la', 'rv', 'lv'];
const VESSELS = ['pulmonary-artery', 'pulmonary-vein', 'aorta', 'vena-cava'];

/* ================= reading SVG strings ================= */
const parseAttrs = (s) => { const a = {}; for (const m of s.matchAll(/([\w:-]+)="([^"]*)"/g)) a[m[1]] = m[2]; return a; };
const els = (svg, tag) => [...svg.matchAll(new RegExp('<' + tag + '\\b([^>]*?)/?>', 'g'))].map((m) => Object.assign({ index: m.index, raw: m[0] }, parseAttrs(m[1])));
const withClass = (svg, tag, cls) => els(svg, tag).filter((e) => (e.class || '').split(/\s+/).includes(cls));
const nums = (s) => (s.match(/-?\d+(?:\.\d+)?/g) || []).map(Number);
const pointsOf = (e) => e.points.trim().split(/\s+/).map((p) => { const [x, y] = p.split(',').map(Number); return { x, y }; });
const rectOf = (e) => ({ x: +e.x, y: +e.y, w: +e.width, h: +e.height });
const texts = (svg) => [...svg.matchAll(/<text\b([^>]*)>([\s\S]*?)<\/text>/g)].map((m) => { const a = parseAttrs(m[1]); return { cls: a.class || '', x: +a.x, y: +a.y, size: +a['font-size'], fill: a.fill || null, t: m[2].replace(/<\/tspan><tspan[^>]*>/g, ' ').replace(/<\/?tspan[^>]*>/g, '') }; });   // lines (tspan) joined by a space
const enTexts = (svg) => texts(svg).filter((t) => t.cls === 'en' || t.cls === '');   // en copy (a text with no class is the same in both languages)
const findEn = (svg, re) => { const r = enTexts(svg).filter((t) => re.test(t.t)); assert.ok(r.length >= 1, 'text ' + re + ' exists'); return r[0]; };
const arrows = (svg) => [...svg.matchAll(/<path d="M(-?[\d.]+),(-?[\d.]+) L(-?[\d.]+),(-?[\d.]+) M[^"]*" fill="none" stroke="([^"]+)" stroke-width="([\d.]+)"/g)]
  .map((m) => ({ x1: +m[1], y1: +m[2], x2: +m[3], y2: +m[4], color: m[5], w: +m[6] }));
const ptInRect = (p, r, eps) => { eps = eps || 0; return p.x >= r.x - eps && p.x <= r.x + r.w + eps && p.y >= r.y - eps && p.y <= r.y + r.h + eps; };
const onRectEdge = (p, r) => ptInRect(p, r) && (p.x === r.x || p.x === r.x + r.w || p.y === r.y || p.y === r.y + r.h);
function distToSeg(p, a, b) {
  const dx = b.x - a.x, dy = b.y - a.y, L2 = dx * dx + dy * dy;
  const t = L2 ? Math.max(0, Math.min(1, ((p.x - a.x) * dx + (p.y - a.y) * dy) / L2)) : 0;
  return Math.hypot(p.x - (a.x + t * dx), p.y - (a.y + t * dy));
}
const distToLine = (p, pts) => Math.min(...pts.slice(1).map((q, i) => distToSeg(p, pts[i], q)));

/* the diagram, drawn plain (no labels) and with labels */
const circ = D.circuit({});
const circLab = D.circuit({ labels: true });
const rect = (id) => rectOf(withClass(circ, 'rect', 'chamber').find((e) => e['data-stage'] === id));
const lungsR = rectOf(withClass(circ, 'rect', 'organ-lungs')[0]);
const bodyR = rectOf(withClass(circ, 'rect', 'organ-body')[0]);
const heartR = rectOf(withClass(circ, 'rect', 'heart')[0]);
const vesselsOf = (svg, stage) => withClass(svg, 'polyline', 'vessel').filter((e) => e['data-stage'] === stage);

/* ---------- every figure of the lesson ---------- */
const figures = [];
(function walk(o, where) {
  if (!o || typeof o !== 'object') return;
  if (typeof o.svg === 'string') figures.push({ where, fig: o });
  Object.keys(o).forEach((k) => walk(o[k], where + '.' + k));
})(lesson.steps, 'steps');

const chains = why.filter((b) => b.type === 'chain');
const svgOf = (x) => { assert.equal(typeof x?.svg, 'string', 'has an svg'); return x.svg; };
const [picHeart, picHalves, picValves] = chains[0].items.map(svgOf);
const [picPul, picSys] = chains[1].items.map(svgOf);
const cardOf = (id) => steps.review.cards.find((c) => c.id === id);
const picEight = svgOf(cardOf('circ-two-loops').figure);
const picWalls = svgOf(steps.practice.questions.find((q) => q.id === 'p-thick-wall').figure), picDirection = svgOf(steps.summary.keyPoints[4]);
const [picSections, picCapillary, picVeinValve, picPlaque] = chains[2].items.map(svgOf);
const [picTube, picRbc, picWbc, picClot] = chains[3].items.map(svgOf);
const hookPic = svgOf(steps.hook.figure);
const mapPic = svgOf(steps.summary.figure);

/* ================= 1. the pure model against the anatomy table ================= */
test('the lesson validates and has the expected structure', () => {
  same([...KL.validate.lesson(lesson)], []);
  assert.equal(lesson.id, 'b8-circulation');
  assert.equal(typeof widget, 'function');
  assert.ok(M && typeof M.loop === 'function', 'widget.model exists');
  assert.equal(M.draw, D);
  same(why.map((b) => b.type), ['text', 'chain', 'figure', 'check', 'check', 'callout', 'chain', 'callout', 'chain', 'chain', 'callout', 'check', 'callout', 'check']);
  same(chains.map((c) => c.items.length), [3, 2, 4, 4]);
  assert.ok(why.length <= 14, 'at most 14 blocks in step 3');
  same(Object.keys(steps), ['hook', 'explore', 'why', 'summary', 'practice', 'apply', 'review']);
});

test('loop(): ten stages in the order the blood flows, ending where it starts', () => {
  same(M.loop(), REF.order);
  assert.equal(new Set(M.loop()).size, 10);
  same(M.STAGES.map((s) => s.id), REF.order);
  M.loop().forEach((id, i) => assert.equal(M.stage(id).index, i));
});

test('next(): each stage leads to the following one and the last returns to the right ventricle', () => {
  REF.order.forEach((id, i) => assert.equal(M.next(id), REF.order[(i + 1) % 10], id));
  assert.equal(M.next('ra'), 'rv');
  assert.equal(M.next('nope'), null);
  /* ten steps bring the cell back */
  let at = 'rv'; for (let i = 0; i < 10; i++) at = M.next(at);
  assert.equal(at, 'rv');
});

test('stage / name: known stages return data, unknown ones null', () => {
  REF.order.forEach((id) => {
    assert.equal(M.stage(id).id, id);
    bi(M.name(id), 'name ' + id);
    assert.equal(M.name(id).en, REF.en[id], id);
    bi(M.stage(id).say, 'say ' + id);
  });
  assert.equal(M.stage('nope'), null);
  assert.equal(M.name('nope'), null);
});

test('oxygenated(): blood leaving each stage is rich or poor exactly as in the anatomy table', () => {
  REF.order.forEach((id) => assert.equal(M.oxygenated(id), REF.o2[id], id));
  ['rv', 'pulmonary-artery', 'organs', 'vena-cava', 'ra'].forEach((id) => assert.equal(M.oxygenated(id), false, id));
  ['lungs', 'pulmonary-vein', 'la', 'lv', 'aorta'].forEach((id) => assert.equal(M.oxygenated(id), true, id));
  assert.equal(M.oxygenated('nope'), null);
});

test('oxygen changes only in the two capillary beds: gained in the lungs, lost in the organs', () => {
  const L = REF.order;
  L.forEach((id, i) => {
    const prev = L[(i + 9) % 10];
    const changed = M.oxygenated(id) !== M.oxygenated(prev);
    assert.equal(changed, M.kind(id) === 'capillary', id + ' changes the oxygen only if it is a capillary bed');
  });
  assert.equal(M.oxygenated('lungs'), true); assert.equal(M.oxygenated('pulmonary-artery'), false);
  assert.equal(M.oxygenated('organs'), false); assert.equal(M.oxygenated('aorta'), true);
});

test('the heart: left half rich in O2, right half poor, whatever the loop', () => {
  CHAMBERS.forEach((id) => assert.equal(M.oxygenated(id), REF.side[id] === 'left', id));
  assert.equal(M.stage('ra').side, 'right'); assert.equal(M.stage('rv').side, 'right');
  assert.equal(M.stage('la').side, 'left'); assert.equal(M.stage('lv').side, 'left');
});

test('circuit(): pulmonary = rv … la, systemic = lv … ra', () => {
  REF.order.forEach((id) => assert.equal(M.circuit(id), REF.circuit[id], id));
  same(M.loop().filter((id) => M.circuit(id) === 'pulmonary'), ['rv', 'pulmonary-artery', 'lungs', 'pulmonary-vein', 'la']);
  same(M.loop().filter((id) => M.circuit(id) === 'systemic'), ['lv', 'aorta', 'organs', 'vena-cava', 'ra']);
  assert.equal(M.circuit('nope'), null);
});

test('kind() and direction(): arteries go away, veins come toward; the pulmonary pair breaks the "O2" rule', () => {
  REF.order.forEach((id) => assert.equal(M.kind(id), REF.kind[id], id));
  REF.order.forEach((id) => assert.equal(M.direction(id), REF.dir[id] || null, id));
  assert.equal(M.kind('nope'), null); assert.equal(M.direction('nope'), null);
  M.loop().filter((id) => M.kind(id) === 'artery').forEach((id) => assert.equal(M.direction(id), 'away'));
  M.loop().filter((id) => M.kind(id) === 'vein').forEach((id) => assert.equal(M.direction(id), 'toward'));
  /* an artery is NOT always rich, a vein is NOT always poor */
  assert.equal(M.direction('pulmonary-artery'), 'away'); assert.equal(M.oxygenated('pulmonary-artery'), false);
  assert.equal(M.direction('pulmonary-vein'), 'toward'); assert.equal(M.oxygenated('pulmonary-vein'), true);
  assert.equal(M.direction('aorta'), 'away'); assert.equal(M.oxygenated('aorta'), true);
  assert.equal(M.direction('vena-cava'), 'toward'); assert.equal(M.oxygenated('vena-cava'), false);
  /* what an artery carries away leaves a ventricle, what a vein brings goes to an atrium */
  M.loop().forEach((id, i) => {
    const before = M.loop()[(i + 9) % 10], after = M.loop()[(i + 1) % 10];
    if (M.kind(id) === 'artery') { assert.equal(M.kind(before), 'chamber'); assert.ok(/ventricle|^rv$|^lv$/.test(before) || before === 'rv' || before === 'lv', before); assert.equal(M.kind(after), 'capillary'); }
    if (M.kind(id) === 'vein') { assert.equal(M.kind(before), 'capillary'); assert.ok(after === 'la' || after === 'ra', after); }
  });
});

test('every loop follows ventricle → artery → capillaries → vein → atrium', () => {
  ['pulmonary', 'systemic'].forEach((c) => same(M.loop().filter((id) => M.circuit(id) === c).map((id) => M.kind(id)), ['chamber', 'artery', 'capillary', 'vein', 'chamber']));
  same(M.loop().filter((id) => M.circuit(id) === 'pulmonary').map((id) => id).slice(0, 1), ['rv']);
  assert.equal(M.loop().filter((id) => M.circuit(id) === 'systemic')[0], 'lv');
});

test('exchange(): capillaries only; lungs gain O2 and lose CO2, organs the opposite', () => {
  same(M.exchange('lungs'), { gain: 'O2', lose: 'CO2' });
  same(M.exchange('organs'), { gain: 'CO2', lose: 'O2' });
  REF.order.filter((id) => REF.kind[id] !== 'capillary').forEach((id) => assert.equal(M.exchange(id), null, id));
  assert.equal(M.exchange('nope'), null);
});

test('colour() and cellColour() agree with oxygenated(); the cell is brighter with oxygen', () => {
  REF.order.forEach((id) => {
    assert.equal(M.colour(id), REF.o2[id] ? REF.RICH : REF.POOR, id);
    assert.equal(M.cellColour(id), REF.o2[id] ? M.COLORS.cellRich : M.COLORS.cellPoor, id);
  });
  assert.equal(M.colour('nope'), null); assert.equal(M.cellColour('nope'), null);
  const C = M.COLORS;
  same([C.rich, C.poor, C.richSoft, C.poorSoft], [REF.RICH, REF.POOR, REF.RICH_SOFT, REF.POOR_SOFT]);
  const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const lum = (h) => rgb(h).reduce((a, b) => a + b, 0);
  assert.ok(lum(C.cellRich) > lum(C.cellPoor), 'bright red with O2, dark red without');
  [C.cellRich, C.cellPoor].forEach((h) => { const [r, g, b] = rgb(h); assert.ok(r > g && r > b, h + ' is a red'); });
  const [rr, , rb] = rgb(C.rich), [pr, , pb] = rgb(C.poor);
  assert.ok(rr > rb, 'rich = red diagram colour'); assert.ok(pb > pr, 'poor = blue-violet diagram colour');
});

test('heartVisits(): one lap enters the heart twice', () => {
  assert.equal(M.heartVisits(M.loop(), true), 2);
  for (let k = 0; k < 10; k++) { const rot = M.loop().slice(k).concat(M.loop().slice(0, k)); assert.equal(M.heartVisits(rot, true), 2, 'rotation ' + k); }
  assert.equal(M.heartVisits(['lungs', 'organs'], true), 0);
  assert.equal(M.heartVisits([], true), 0);
  assert.equal(M.heartVisits(['rv'], false), 1);
  /* two chambers in a row (la then lv) are ONE visit */
  assert.equal(M.heartVisits(['pulmonary-vein', 'la', 'lv', 'aorta'], false), 1);
  assert.equal(M.heartVisits(['pulmonary-vein', 'la', 'lv', 'aorta', 'organs', 'vena-cava', 'ra', 'rv', 'pulmonary-artery'], false), 2);
  /* two laps = four visits */
  assert.equal(M.heartVisits(M.loop().concat(M.loop()), true), 4);
  assert.equal(M.heartVisits(M.loop().concat(M.loop()), false), 5, 'a non-cyclic list starting in the heart counts its first chamber');
});

/* ================= 2. geometry: pos / path / length / along ================= */
test('pos(): every stage has a stop, in the order of the route, unknown -> null', () => {
  REF.order.forEach((id) => { const p = M.pos(id); assert.ok(p && Number.isFinite(p.x) && Number.isFinite(p.y), id); });
  assert.equal(M.pos('nope'), null);
  same(M.ROUTE.filter((r) => r[2]).map((r) => r[2]), REF.order);
});

test('pos(): each stop sits on the part of the drawing it names', () => {
  CHAMBERS.forEach((id) => assert.ok(ptInRect(M.pos(id), rect(id)) && !onRectEdge(M.pos(id), rect(id)), id + ' is inside its chamber'));
  assert.ok(ptInRect(M.pos('lungs'), lungsR), 'lungs');
  assert.ok(ptInRect(M.pos('organs'), bodyR), 'organs');
  VESSELS.forEach((id) => {
    const lines = vesselsOf(circ, id).map(pointsOf);
    assert.ok(lines.some((l) => distToLine(M.pos(id), l) < 0.01), id + ' stop lies on its own vessel');
  });
  /* and on no other vessel */
  VESSELS.forEach((id) => VESSELS.filter((o) => o !== id).forEach((o) => {
    vesselsOf(circ, o).map(pointsOf).forEach((l) => assert.ok(distToLine(M.pos(id), l) > 5, id + ' is not on ' + o));
  }));
});

test('path(): runs from one stop to the next along the route, start and end included', () => {
  REF.order.forEach((id) => {
    const nx = M.next(id), p = M.path(id, nx);
    assert.ok(p.length >= 2, id + '→' + nx);
    same(p[0], M.pos(id)); same(p[p.length - 1], M.pos(nx));
    /* no stage stop in the middle of a leg */
    const stops = REF.order.map((s) => M.pos(s));
    p.slice(1, -1).forEach((q) => stops.forEach((s) => assert.ok(q.x !== s.x || q.y !== s.y, 'no stop inside the leg ' + id + '→' + nx)));
  });
  same(M.path('nope', 'rv'), []); same(M.path('rv', 'nope'), []);
  /* the last leg wraps round to the right ventricle */
  same(M.path('ra', 'rv').map((q) => [q.x, q.y]), [[80, 200], [116, 200], [116, 224], [110, 300]]);
});

test('path(): the ten legs together make up the whole route and never leave the drawing', () => {
  const route = M.ROUTE.map((r) => ({ x: r[0], y: r[1] }));
  const all = [];
  REF.order.forEach((id) => { const p = M.path(id, M.next(id)); p.forEach((q, i) => { if (i > 0 || all.length === 0) all.push(q); }); });
  /* closed loop: walking all legs visits every route point (the first point repeats at the end) */
  const closed = route.concat([route[0]]);
  assert.ok(M.ROUTE.length >= 25);
  assert.equal(all.length, closed.length, 'every route point is visited once, plus the return to the start');
  const heartChambers = CHAMBERS.map(rect);
  const inUnion = (q) => heartChambers.some((r) => ptInRect(q, r, 0.01)) || ptInRect(q, lungsR, 0.01) || ptInRect(q, bodyR, 0.01) ||
    VESSELS.some((v) => vesselsOf(circ, v).some((l) => distToLine(q, pointsOf(l)) < 0.01));
  for (let i = 0; i < closed.length; i++) {
    assert.ok(inUnion(closed[i]), 'route point ' + closed[i].x + ',' + closed[i].y + ' is inside a chamber, an organ or a vessel');
    if (i > 0) for (let t = 1; t < 5; t++) {
      const q = { x: closed[i - 1].x + (closed[i].x - closed[i - 1].x) * t / 5, y: closed[i - 1].y + (closed[i].y - closed[i - 1].y) * t / 5 };
      assert.ok(inUnion(q), 'the cell stays in the diagram between points ' + (i - 1) + ' and ' + i);
    }
  }
});

test('path(): the cell crosses from atrium to ventricle through the valve, on the same side', () => {
  const crossX = (p, y) => { for (let i = 1; i < p.length; i++) { const a = p[i - 1], b = p[i]; if ((a.y - y) * (b.y - y) <= 0 && a.y !== b.y) return a.x + (b.x - a.x) * (y - a.y) / (b.y - a.y); } return null; };
  const valves = withClass(circ, 'path', 'valve').map((v) => { const n = nums(v.d); return { cx: n[4], yTop: n[1], yTip: n[5] }; });
  assert.equal(valves.length, 2);
  const ra = rect('ra'), la = rect('la'), rv = rect('rv'), lv = rect('lv');
  const yMid = (ra.y + ra.h + rv.y) / 2;   // the wall between atria and ventricles
  [['ra', 'rv', ra, rv], ['la', 'lv', la, lv]].forEach(([a, v, ar, vr]) => {
    const x = crossX(M.path(a, v), yMid);
    assert.ok(x != null, a + '→' + v + ' crosses the wall');
    assert.ok(x >= ar.x && x <= ar.x + ar.w && x >= vr.x && x <= vr.x + vr.w, a + '→' + v + ' stays on one side of the septum');
    const valve = valves.find((q) => q.cx >= ar.x && q.cx <= ar.x + ar.w);
    assert.ok(valve, 'a valve under ' + a);
    assert.ok(Math.abs(x - valve.cx) <= 8, a + '→' + v + ' crosses at the valve (x ' + x + ' vs ' + valve.cx + ')');
  });
});

test('length() and along(): steady animation helpers', () => {
  assert.equal(M.length([]), 0);
  assert.equal(M.length([{ x: 0, y: 0 }]), 0);
  assert.equal(M.length([{ x: 0, y: 0 }, { x: 3, y: 4 }]), 5);
  assert.equal(M.length([{ x: 0, y: 0 }, { x: 10, y: 0 }, { x: 10, y: 5 }]), 15);
  assert.equal(M.length([{ x: 0, y: 0 }, { x: 1, y: 1 }]), 1.41);
  const p = [{ x: 0, y: 0 }, { x: 10, y: 0 }, { x: 10, y: 20 }];
  same(M.along(p, 0), { x: 0, y: 0 });
  same(M.along(p, 5), { x: 5, y: 0 });
  same(M.along(p, 10), { x: 10, y: 0 });
  same(M.along(p, 20), { x: 10, y: 10 });
  same(M.along(p, 30), { x: 10, y: 20 });
  same(M.along(p, 999), { x: 10, y: 20 }, 'clamped at the end');
  assert.equal(M.along([], 3), null);
  same(M.along([{ x: 4, y: 5 }], 3), { x: 4, y: 5 });
  /* every leg: along(0) = start, along(length) = end, along(half) lies on the leg */
  REF.order.forEach((id) => {
    const q = M.path(id, M.next(id)), L = M.length(q);
    assert.ok(L > 0, id);
    same(M.along(q, 0), M.pos(id)); same(M.along(q, L), M.pos(M.next(id)));
    const mid = M.along(q, L / 2);
    assert.ok(distToLine(mid, q) < 0.02, id + ' midpoint on the leg');
  });
  /* the legs add up to the length of the closed route */
  const route = M.ROUTE.map((r) => ({ x: r[0], y: r[1] })); route.push(route[0]);
  const legs = REF.order.reduce((s, id) => s + M.length(M.path(id, M.next(id))), 0);
  assert.ok(Math.abs(legs - M.length(route)) < 0.1, 'legs ' + legs + ' vs route ' + M.length(route));
});

/* ================= 3. the circuit diagram: draw.circuit() ================= */
test('circuit(): the viewBox sizes the lesson uses (444 plain, more with names and colour key) hold every drawn point', () => {
  assert.equal(M.GEOM.W, 400); assert.equal(M.GEOM.H, 444); assert.equal(D.circuitH({}), 444);
  assert.equal(D.circuitH({ names: true, key: true }), 702); assert.equal(D.circuitH({ names: true, key: true, sys: 0.15 }), 598); assert.equal(D.circuitH({ key: true }), 494);
  [circ, circLab].forEach((s) => {
    assert.ok(!/NaN|undefined|Infinity|\[object/.test(s));
    els(s, 'rect').forEach((r) => { if (r.width) { assert.ok(+r.x >= 0 && +r.x + +r.width <= 400 && +r.y >= 0 && +r.y + +r.height <= 444, 'rect inside 400x444: ' + r.raw); } });
    els(s, 'polyline').forEach((l) => pointsOf(l).forEach((p) => assert.ok(p.x >= 0 && p.x <= 400 && p.y >= 0 && p.y <= 444)));
  });
  const key = D.circuit({ key: true });
  assert.equal(withClass(key, 'rect', 'key').length, 2);
  els(key, 'rect').forEach((r) => assert.ok(+r.y + +r.height <= D.circuitH({ key: true })));
  assert.equal(withClass(circ, 'rect', 'key').length, 0, 'no key without key:true');
  assert.equal(els(circ, 'rect').filter((r) => +r.y >= 444).length, 0);
});

test('circuit(): vessel colours follow the oxygen of each stage (general check)', () => {
  VESSELS.forEach((id) => {
    const v = vesselsOf(circ, id);
    assert.ok(v.length >= 1, id + ' drawn');
    v.forEach((e) => {
      assert.equal(e.stroke, REF.o2[id] ? REF.RICH : REF.POOR, id + ' stroke');
      assert.equal(e['data-o2'], REF.o2[id] ? 'rich' : 'poor', id + ' data-o2');
      assert.equal(e.fill, 'none');
    });
  });
  assert.equal(withClass(circ, 'polyline', 'vessel').length, 5, '4 vessels + the stub of the pulmonary artery inside the heart');
  /* the four named in the brief */
  ['pulmonary-artery', 'vena-cava'].forEach((id) => vesselsOf(circ, id).forEach((e) => assert.equal(e.stroke, '#4f46e5', id)));
  ['pulmonary-vein', 'aorta'].forEach((id) => vesselsOf(circ, id).forEach((e) => assert.equal(e.stroke, '#dc2626', id)));
  /* no vessel is purple/mixed and every stroke is one of the two codes */
  withClass(circ, 'polyline', 'vessel').forEach((e) => assert.ok([REF.RICH, REF.POOR].includes(e.stroke)));
});

test('circuit(): the vessels leave and enter the right chambers and organs', () => {
  const ends = (id) => { const p = pointsOf(vesselsOf(circ, id)[0]); return [p[0], p[p.length - 1]]; };
  /* flow order = point order: artery leaves a ventricle ... */
  let [a, b] = ends('pulmonary-artery'); assert.ok(onRectEdge(a, rect('rv')), 'PA starts on the right ventricle'); assert.ok(onRectEdge(b, lungsR), 'PA ends at the lungs');
  [a, b] = ends('pulmonary-vein'); assert.ok(onRectEdge(a, lungsR), 'PV starts at the lungs'); assert.ok(onRectEdge(b, rect('la')), 'PV ends on the left atrium');
  [a, b] = ends('aorta'); assert.ok(onRectEdge(a, rect('lv')), 'aorta starts on the left ventricle'); assert.ok(onRectEdge(b, bodyR), 'aorta ends at the organs');
  [a, b] = ends('vena-cava'); assert.ok(onRectEdge(a, bodyR), 'vena cava starts at the organs'); assert.ok(onRectEdge(b, rect('ra')), 'vena cava ends on the right atrium');
  /* sides: pulmonary artery / vena cava on the picture-left, pulmonary veins / aorta on the picture-right */
  const xs = (id) => pointsOf(vesselsOf(circ, id)[0]).map((p) => p.x);
  assert.ok(Math.max(...xs('pulmonary-artery')) <= rect('rv').x + rect('rv').w, 'PA stays over the right ventricle side');
  assert.ok(Math.max(...xs('vena-cava')) <= rect('ra').x, 'vena cava stays left of the right atrium');
  assert.ok(Math.min(...xs('pulmonary-vein')) >= lungsR.x + lungsR.w, 'PV starts right of the lungs');
  assert.ok(Math.min(...xs('aorta')) >= rect('lv').x + rect('lv').w, 'aorta stays right of the left ventricle');
  /* the stub of the pulmonary artery is drawn over the heart (after the heart rectangle) and lies inside the right ventricle's column */
  const pa = vesselsOf(circ, 'pulmonary-artery');
  assert.equal(pa.length, 2);
  const stub = pa[1], stubPts = pointsOf(stub);
  assert.ok(stub.index > heartR.x * 0 + withClass(circ, 'rect', 'heart')[0].index, 'stub drawn after the heart');
  stubPts.forEach((p) => assert.ok(p.x >= rect('rv').x && p.x <= rect('rv').x + rect('rv').w, 'stub x inside the right ventricle column'));
  assert.ok(Math.min(...stubPts.map((p) => p.y)) < rect('ra').y + rect('ra').h, 'the stub rises beside the atrium');
});

test('circuit(): four chambers, right half on the LEFT of the picture, colours by oxygen', () => {
  const ch = withClass(circ, 'rect', 'chamber');
  assert.equal(ch.length, 4);
  same(ch.map((e) => e['data-stage']).sort(), ['la', 'lv', 'ra', 'rv']);
  CHAMBERS.forEach((id) => {
    const e = ch.find((c) => c['data-stage'] === id), r = rectOf(e);
    assert.equal(e['data-side'], REF.side[id], id + ' side');
    assert.equal(e['data-o2'], REF.o2[id] ? 'rich' : 'poor');
    assert.equal(e.stroke, REF.o2[id] ? REF.RICH : REF.POOR, id + ' stroke');
    assert.equal(e.fill, REF.o2[id] ? REF.RICH_SOFT : REF.POOR_SOFT, id + ' fill');
    assert.ok(ptInRect({ x: r.x, y: r.y }, heartR) && ptInRect({ x: r.x + r.w, y: r.y + r.h }, heartR), id + ' inside the heart outline');
  });
  const R = ['ra', 'rv'].map(rect), L = ['la', 'lv'].map(rect);
  R.forEach((r) => L.forEach((l) => assert.ok(r.x + r.w <= l.x, 'person-right chambers lie wholly left of person-left chambers')));
  /* same side = same column */
  [['ra', 'rv'], ['la', 'lv']].forEach(([a, v]) => {
    const A = rect(a), V = rect(v);
    assert.ok(Math.abs((A.x + A.w / 2) - (V.x + V.w / 2)) < 12, a + ' and ' + v + ' share a column');
    assert.ok(V.y >= A.y + A.h, v + ' lies below ' + a);
    assert.ok(V.y > A.y);
  });
  assert.equal(rect('ra').y, rect('la').y); assert.equal(rect('rv').y, rect('lv').y);
  /* the person's right half (picture-left) is the poor one */
  assert.ok(rect('ra').x < rect('la').x && rect('rv').x < rect('lv').x);
});

test('circuit(): the left ventricle has the thickest outline (6), the others 3', () => {
  const ch = withClass(circ, 'rect', 'chamber');
  const sw = (id) => +ch.find((c) => c['data-stage'] === id)['stroke-width'];
  assert.equal(sw('lv'), 6);
  ['ra', 'la', 'rv'].forEach((id) => assert.equal(sw(id), 3, id));
  assert.ok(sw('lv') > Math.max(sw('ra'), sw('la'), sw('rv')));
  assert.ok(!(sw('lv') <= sw('rv')), 'the right ventricle is not as thick');
});

test('circuit(): lungs above the heart, organs below, both centred over the heart', () => {
  assert.ok(lungsR.y + lungsR.h < heartR.y, 'lungs are above the heart');
  assert.ok(bodyR.y > heartR.y + heartR.h, 'organs are below the heart');
  assert.ok(lungsR.y < bodyR.y);
  [lungsR, bodyR].forEach((r) => assert.ok(Math.abs((r.x + r.w / 2) - (heartR.x + heartR.w / 2)) < 12, 'centred over the heart'));
  /* the lung and organ rectangles belong to the right loops */
  const pulmonary = circ.slice(circ.indexOf('class="loop loop-pulmonary"'), circ.indexOf('class="loop loop-systemic"'));
  const systemic = circ.slice(circ.indexOf('class="loop loop-systemic"'), circ.indexOf('class="heart"'));
  assert.ok(pulmonary.includes('organ-lungs') && !pulmonary.includes('organ-body'));
  assert.ok(systemic.includes('organ-body') && !systemic.includes('organ-lungs'));
  ['pulmonary-artery', 'pulmonary-vein'].forEach((id) => assert.ok(pulmonary.includes('data-stage="' + id + '"') && !systemic.includes('data-stage="' + id + '"'), id));
  ['aorta', 'vena-cava'].forEach((id) => assert.ok(systemic.includes('data-stage="' + id + '"') && !pulmonary.includes('data-stage="' + id + '"'), id));
});

test('circuit(): capillary beds change colour in the flow direction (lungs poor→rich, organs rich→poor)', () => {
  ['lungs', 'organs'].forEach((id) => {
    const segs = withClass(circ, 'polyline', 'capillary').filter((e) => e['data-stage'] === id);
    assert.equal(segs.length, 3, id);
    const o2 = M.oxygenated(id);   // blood leaves rich from the lungs, poor from the organs
    same(segs.map((s) => s.stroke), o2 ? [REF.POOR, '#9333ea', REF.RICH] : [REF.RICH, '#9333ea', REF.POOR]);
    /* the bed runs in the direction of flow: from the inflowing vessel to the outflowing one */
    const first = pointsOf(segs[0])[0], last = pointsOf(segs[2]).slice(-1)[0];
    if (id === 'lungs') { assert.equal(first.x, lungsR.x); assert.equal(last.x, lungsR.x + lungsR.w); }
    else { assert.equal(first.x, bodyR.x + bodyR.w); assert.equal(last.x, bodyR.x); }
    segs.forEach((s) => pointsOf(s).forEach((p) => assert.ok(ptInRect(p, id === 'lungs' ? lungsR : bodyR))));
  });
  /* the colours at the two ends match the vessels that join the bed */
  const col = (id) => vesselsOf(circ, id)[0].stroke;
  const lung = withClass(circ, 'polyline', 'capillary').filter((e) => e['data-stage'] === 'lungs');
  assert.equal(lung[0].stroke, col('pulmonary-artery')); assert.equal(lung[2].stroke, col('pulmonary-vein'));
  const org = withClass(circ, 'polyline', 'capillary').filter((e) => e['data-stage'] === 'organs');
  assert.equal(org[0].stroke, col('aorta')); assert.equal(org[2].stroke, col('vena-cava'));
});

test('circuit(): two one-way valves between atria and ventricles, one per side', () => {
  const v = withClass(circ, 'path', 'valve');
  assert.equal(v.length, 2);
  const ra = rect('ra'), rv = rect('rv'), la = rect('la'), lv = rect('lv');
  const info = v.map((e) => { const n = nums(e.d); return { cx: n[4], y0: n[1], tip: n[5] }; });
  info.sort((a, b) => a.cx - b.cx);
  assert.ok(info[0].cx >= ra.x && info[0].cx <= ra.x + ra.w && info[0].cx >= rv.x && info[0].cx <= rv.x + rv.w, 'first valve between ra and rv');
  assert.ok(info[1].cx >= la.x && info[1].cx <= la.x + la.w && info[1].cx >= lv.x && info[1].cx <= lv.x + lv.w, 'second valve between la and lv');
  info.forEach((q) => { assert.ok(q.y0 <= ra.y + ra.h && q.tip >= rv.y, 'the valve spans the wall between atrium and ventricle'); assert.ok(q.tip > q.y0, 'points down: blood goes atrium → ventricle'); });
});

test('circuit(): labels - heart chambers carry the right words on the right side of the picture', () => {
  const t = enTexts(circLab);
  const get = (re) => { const r = t.filter((x) => re.test(x.t)); assert.equal(r.length, 1, String(re)); return r[0]; };
  const ra = get(/^R atrium$/), la = get(/^L atrium$/), rv = get(/^R ventricle$/), lv = get(/^L ventricle$/);
  assert.ok(ra.x < la.x && rv.x < lv.x, 'right is on the left of the picture');
  assert.ok(ra.y < rv.y && la.y < lv.y, 'atria above ventricles');
  [['ra', ra], ['la', la], ['rv', rv], ['lv', lv]].forEach(([id, tx]) => {
    const r = rect(id); assert.ok(tx.x >= r.x && tx.x <= r.x + r.w && tx.y >= r.y && tx.y <= r.y + r.h + 8, id + ' label sits in its chamber');
    assert.equal(tx.fill, REF.o2[id] ? REF.RICH : REF.POOR, id + ' label colour');
  });
  /* vessels carry a number on the line; the names stand below the drawing, in the colour of the vessel */
  same(M.VESSELS.map((v) => [v.id, v.n]), [['pulmonary-artery', 1], ['pulmonary-vein', 2], ['aorta', 3], ['vena-cava', 4]]);
  const badge = withClass(circLab, 'rect', 'badge'); assert.equal(badge.length, 4);
  M.VESSELS.forEach((v) => {
    const b = badge.find((e) => e['data-stage'] === v.id), p = { x: +b.x + 14, y: +b.y + 15 };
    assert.ok(distToLine(p, pointsOf(vesselsOf(circLab, v.id)[0])) < 0.01, v.id + ' number sits on its own vessel');
    VESSELS.filter((o) => o !== v.id).forEach((o) => vesselsOf(circLab, o).forEach((l) => assert.ok(distToLine(p, pointsOf(l)) > 14, v.id + ' number is off ' + o)));
    assert.equal(b.stroke, REF.o2[v.id] ? REF.RICH : REF.POOR);
    assert.ok(texts(circLab).some((x) => x.t === String(v.n) && x.x === p.x && Math.abs(x.y - p.y) < 12), v.id + ' number written in its badge');
  });
  const named = D.circuit({ names: true }), nt = (re) => findEn(named, re);
  const pa = nt(/^1 pulmonary artery$/), pv = nt(/^2 pulmonary veins$/), ao = nt(/^3 aorta$/), vc = nt(/^4 vena cava$/);
  assert.equal(pa.fill, REF.POOR); assert.equal(vc.fill, REF.POOR); assert.equal(pv.fill, REF.RICH); assert.equal(ao.fill, REF.RICH);
  [pa, pv, ao, vc].forEach((x) => assert.ok(x.y > M.GEOM.H - 10 && x.y < D.circuitH({ names: true }), 'names below the drawing'));
  assert.ok(!texts(circLab).some((x) => /pulmonary|aorta|vena/.test(x.t)), 'no vessel name inside the drawing');
  const lungs = get(/^Lungs$/), organs = get(/^Body organs$/);
  assert.ok(lungs.y < lungsR.y + lungsR.h && lungs.y > lungsR.y, 'lungs label in the lungs'); assert.ok(organs.y > bodyR.y && organs.y < bodyR.y + bodyR.h, 'organs label in the organs');
  /* labels: false draws no text at all */
  assert.equal(texts(D.circuit({ labels: false })).length, 0);
  assert.ok(texts(circLab).length > 8);
  /* every label is bilingual */
  assert.equal(texts(circLab).filter((x) => x.cls === 'vi').length, texts(circLab).filter((x) => x.cls === 'en').length);
});

test('circuit(): the colour key shows rich = red, poor = blue-violet', () => {
  const key = D.circuit({ key: true });
  const kr = withClass(key, 'rect', 'key');
  same(kr.map((r) => r.fill), [REF.RICH, REF.POOR]);
  const rich = findEn(key, /^rich in O₂$/), poor = findEn(key, /^poor in O₂$/);
  assert.ok(rich.x < poor.x, 'rich first, poor second, like the swatches');
  assert.equal(texts(key).filter((x) => x.y >= 444 && x.cls === 'en').length, 2);
});

test('circuit(): gas arrows - O2 goes into the blood at the lungs and out of it in the organs', () => {
  const o2 = (s) => texts(s).filter((t) => t.t === 'O₂'), co2 = (s) => texts(s).filter((t) => t.t === 'CO₂');
  const lungs = D.circuit({ gas: 'lungs' }), organs = D.circuit({ gas: 'organs' }), both = D.circuit({ gas: 'both' }), none = D.circuit({});
  assert.equal(o2(none).length + co2(none).length, 0);
  assert.equal(o2(lungs).length, 1); assert.equal(co2(lungs).length, 1);
  assert.equal(o2(organs).length, 1); assert.equal(co2(organs).length, 1);
  assert.equal(o2(both).length, 2); assert.equal(co2(both).length, 2);
  /* lungs (capillary line at y = 74): O2 arrow comes DOWN toward the capillary, CO2 arrow goes UP away from it */
  const aL = arrows(lungs).filter((a) => a.w === 4);
  assert.equal(aL.length, 2);
  const aO2 = aL.find((a) => a.color === '#0f766e'), aCO2 = aL.find((a) => a.color !== '#0f766e');
  const capY = Math.min(...pointsOf(withClass(circ, 'polyline', 'capillary').find((e) => e['data-stage'] === 'lungs')).map((p) => p.y));
  assert.ok(aO2.y2 > aO2.y1 && Math.abs(aO2.y2 - 74) <= 20, 'O2 points toward the lung capillaries'); assert.ok(aO2.y1 < capY);
  assert.ok(aCO2.y2 < aCO2.y1, 'CO2 points away from the lung capillaries');
  assert.ok(aO2.x1 > aCO2.x1, 'O2 on the oxygen-rich (right) end, CO2 on the poor (left) end');
  /* organs (capillary line at y = 368): O2 goes DOWN away from the blood into the cells, CO2 comes UP into the blood */
  const aB = arrows(organs).filter((a) => a.w === 4);
  const bO2 = aB.find((a) => a.color === '#0f766e'), bCO2 = aB.find((a) => a.color !== '#0f766e');
  assert.ok(bO2.y2 > bO2.y1 && bO2.y1 > 368, 'O2 leaves the blood toward the cells');
  assert.ok(bCO2.y2 < bCO2.y1 && bCO2.y2 > 368 - 1, 'CO2 enters the blood from the cells');
  assert.ok(bO2.x1 > bCO2.x1);
  /* arrows sit inside the lungs/organs boxes */
  aL.forEach((a) => assert.ok(a.y1 >= lungsR.y && a.y2 >= lungsR.y && Math.max(a.y1, a.y2) <= lungsR.y + lungsR.h));
  aB.forEach((a) => assert.ok(Math.min(a.y1, a.y2) >= bodyR.y && Math.max(a.y1, a.y2) <= bodyR.y + bodyR.h));
});

test('circuit(): highlight draws one yellow halo on the chosen stage and none when hi is absent', () => {
  assert.equal((circ.match(/#facc15/g) || []).length, 0);
  REF.order.forEach((id) => {
    const s = D.circuit({ hi: id });
    assert.equal((s.match(/#facc15/g) || []).length, 1, id + ' has exactly one halo');
    if (CHAMBERS.includes(id)) {
      const h = els(s, 'rect').find((e) => e.stroke === '#facc15'), r = rect(id);
      same([+h.x, +h.y, +h.width, +h.height], [r.x - 4, r.y - 4, r.w + 8, r.h + 8]);
    } else if (id === 'lungs' || id === 'organs') {
      const h = els(s, 'rect').find((e) => e.stroke === '#facc15'), r = id === 'lungs' ? lungsR : bodyR;
      same([+h.x, +h.y, +h.width, +h.height], [r.x - 5, r.y - 5, r.w + 10, r.h + 10]);
    } else {
      const h = els(s, 'polyline').find((e) => e.stroke === '#facc15');
      assert.equal(h.points, vesselsOf(s, id)[0].points, id + ' halo follows its vessel');
    }
  });
});

test('circuit(): pul / sys fade one loop; the pulmonary-artery stub fades with the pulmonary loop', () => {
  const op = (s, cls) => +withClass(s, 'g', cls)[0].opacity;
  assert.equal(op(circ, 'loop-pulmonary'), 1); assert.equal(op(circ, 'loop-systemic'), 1);
  const a = D.circuit({ sys: 0.15 }), b = D.circuit({ pul: 0.15 });
  assert.equal(op(a, 'loop-systemic'), 0.15); assert.equal(op(a, 'loop-pulmonary'), 1);
  assert.equal(op(b, 'loop-pulmonary'), 0.15); assert.equal(op(b, 'loop-systemic'), 1);
  const stubG = (s) => { const i = vesselsOf(s, 'pulmonary-artery')[1].index; const open = s.lastIndexOf('<g', i); return parseAttrs(s.slice(open, s.indexOf('>', open))); };
  assert.equal(+stubG(a).opacity, 1); assert.equal(+stubG(b).opacity, 0.15);
});

/* ================= 4. the big heart: draw.heartBig() ================= */
const bigStr = (o) => D.heartBig(o);
const chambersOf = (svg) => withClass(svg, 'rect', 'chamber');

test('heartBig(): 4 chambers, 1 septum, 2 valves, left of the picture = person\'s right', () => {
  [bigStr({}), bigStr({ colour: 'o2' }), picHeart, picHalves].forEach((s) => {
    const ch = chambersOf(s);
    assert.equal(ch.length, 4);
    same(ch.map((e) => e['data-stage']).sort(), ['la', 'lv', 'ra', 'rv']);
    assert.equal(withClass(s, 'rect', 'septum').length, 1, 'one septum');
    assert.equal(withClass(s, 'path', 'valve').length, 2, 'two atrioventricular valves');
    assert.equal(withClass(s, 'path', 'heart').length, 1, 'one heart outline');
    ch.forEach((e) => assert.equal(e['data-side'], REF.side[e['data-stage']]));
    const R = (id) => rectOf(ch.find((e) => e['data-stage'] === id));
    assert.ok(R('ra').x + R('ra').w < R('la').x && R('rv').x + R('rv').w < R('lv').x, 'right chambers left of left chambers');
    ['ra', 'la'].forEach((a, i) => { const v = ['rv', 'lv'][i]; assert.ok(R(v).y >= R(a).y + R(a).h, v + ' below ' + a); assert.ok(Math.abs(R(v).x + R(v).w / 2 - (R(a).x + R(a).w / 2)) < 12, 'same column'); });
    /* the septum lies between the halves and spans from the atria to the bottom of the ventricles */
    const sp = rectOf(withClass(s, 'rect', 'septum')[0]);
    assert.ok(sp.x >= R('ra').x + R('ra').w - 1 && sp.x + sp.w <= R('la').x + 1, 'septum between the atria');
    assert.ok(sp.x >= R('rv').x + R('rv').w - 2 && sp.x + sp.w <= R('lv').x + 2, 'septum between the ventricles');
    assert.ok(sp.y <= R('ra').y && sp.y + sp.h >= R('rv').y + R('rv').h, 'septum spans all four chambers');
    /* valves: one on each side, between atrium and ventricle */
    const vs = withClass(s, 'path', 'valve').map((e) => { const n = nums(e.d); return { cx: n[4], y0: n[1], tip: n[5] }; }).sort((a, b) => a.cx - b.cx);
    [['ra', 'rv', vs[0]], ['la', 'lv', vs[1]]].forEach(([a, v, q]) => {
      assert.ok(q.cx > R(a).x && q.cx < R(a).x + R(a).w && q.cx > R(v).x && q.cx < R(v).x + R(v).w, a + '/' + v + ' valve inside its column');
      assert.ok(q.y0 >= R(a).y + R(a).h - 2 && q.tip <= R(v).y + 10, 'valve at the atrium/ventricle boundary');
      assert.ok(q.tip > q.y0);
    });
    /* chambers inside the outline's bounding box */
    const box = nums(withClass(s, 'path', 'heart')[0].d);
    const xs = box.filter((_, i) => i % 2 === 0), ys = box.filter((_, i) => i % 2 === 1);
    ch.forEach((e) => { const r = rectOf(e); assert.ok(r.x >= Math.min(...xs) && r.x + r.w <= Math.max(...xs) && r.y >= Math.min(...ys) && r.y + r.h <= Math.max(...ys)); });
  });
});

test('heartBig(): left ventricle has the thickest outline (7), colour mode paints halves by oxygen', () => {
  const sw = (s, id) => +chambersOf(s).find((e) => e['data-stage'] === id)['stroke-width'];
  [bigStr({}), bigStr({ colour: 'o2' })].forEach((s) => { assert.equal(sw(s, 'lv'), 7); ['ra', 'la', 'rv'].forEach((id) => assert.equal(sw(s, id), 3)); });
  [bigStr({ colour: 'o2' }), picHalves].forEach((s) => chambersOf(s).forEach((e) => {
    const id = e['data-stage'];
    assert.equal(e.stroke, REF.o2[id] ? REF.RICH : REF.POOR, id);
    assert.equal(e.fill, REF.o2[id] ? REF.RICH_SOFT : REF.POOR_SOFT, id);
  }));
  /* plain mode: all four alike, no oxygen colour */
  const plain = chambersOf(picHeart);
  assert.equal(new Set(plain.map((e) => e.fill)).size, 1); assert.equal(new Set(plain.map((e) => e.stroke)).size, 1);
  assert.ok(!plain.some((e) => e.stroke === REF.RICH || e.stroke === REF.POOR), 'the plain heart does not give the answer away');
});

test('heartBig(): labels and side captions are on the right sides', () => {
  [picHeart, picHalves].forEach((s) => {
    const R = (id) => rectOf(chambersOf(s).find((e) => e['data-stage'] === id));
    [['ra', /^Right atrium$/], ['la', /^Left atrium$/], ['rv', /^Right ventricle$/], ['lv', /^Left ventricle$/]].forEach(([id, re]) => {
      const t = findEn(s, re), r = R(id);
      assert.ok(t.x >= r.x && t.x <= r.x + r.w && t.y >= r.y && t.y <= r.y + r.h, id + ' label inside its chamber');
    });
    const tr = findEn(s, /body's right/), tl = findEn(s, /body's left/);
    assert.ok(tr.x < tl.x, "the person's right is named on the left of the picture");
    assert.ok(tr.y < R('ra').y && tl.y < R('la').y, 'captions above the atria');
    assert.ok(tr.x >= R('ra').x && tr.x <= R('rv').x + R('rv').w); assert.ok(tl.x >= R('la').x);
  });
  assert.equal(texts(bigStr({ labels: false, sides: false })).length, 0);
  assert.equal(texts(bigStr({ labels: false })).length > 0, true, 'sides stay when only labels are off');
  /* halves picture: colour words under each half, with the right oxygen colour */
  const poor = findEn(picHalves, /^O₂-poor blood$/), rich = findEn(picHalves, /^O₂-rich blood$/);
  assert.ok(poor.x < rich.x); assert.equal(poor.fill, REF.POOR); assert.equal(rich.fill, REF.RICH);
  const sept = findEn(picHalves, /septum/);
  const sp = rectOf(withClass(picHalves, 'rect', 'septum')[0]);
  assert.ok(sept.x >= sp.x && sept.x <= sp.x + sp.w + 1, 'septum label under the septum');
  const arr = arrows(picHalves).find((a) => a.x1 === a.x2);
  assert.ok(arr && arr.x1 >= sp.x && arr.x1 <= sp.x + sp.w, 'the arrow points at the septum'); assert.ok(arr.y2 < arr.y1 && arr.y2 >= sp.y + sp.h - 8);
});

test('picValves: left panel valve open (atrium squeezes), right panel valve shut (ventricle squeezes)', () => {
  const t = (re) => findEn(picValves, re);
  const open = t(/^Atrium pumps$/), shut = t(/^Ventricle pumps$/);
  assert.ok(open.x < 200 && shut.x > 200, 'atrium panel on the left, ventricle panel on the right');
  const a = arrows(picValves).filter((x) => x.color === REF.RICH && x.w === 5);
  assert.equal(a.length, 2);
  const [left, right] = a.sort((p, q) => p.x1 - q.x1);
  assert.ok(left.x1 < 200 && left.y2 > left.y1, 'atrium panel: blood goes DOWN into the ventricle');
  assert.ok(right.x1 > 200 && right.y2 < right.y1, 'ventricle panel: blood goes UP and out of the artery');
  const rectsR = els(picValves, 'rect').filter((r) => r['stroke-width']);
  const vent = rectsR.filter((r) => +r.width === 124);
  assert.equal(vent.length, 2);
  vent.sort((p, q) => +p.x - +q.x);
  assert.equal(+vent[0]['stroke-width'], 3); assert.equal(+vent[1]['stroke-width'], 6, 'the squeezing ventricle has the thick outline');
  /* blood-flow arrows start and end in the right chambers */
  const atriumL = rectsR.filter((r) => +r.width === 82).sort((p, q) => +p.x - +q.x)[0];
  assert.ok(left.y1 >= +atriumL.y && left.y1 <= +atriumL.y + +atriumL.height && left.y2 >= +vent[0].y);
  assert.ok(right.y1 >= +vent[1].y && right.y1 <= +vent[1].y + +vent[1].height, 'right arrow starts inside the ventricle');
  assert.ok(t(/^blood goes down$/).x < 200 && t(/^blood goes out$/).x > 200);
  /* the picture itself shows the valves: flaps hang apart on the left, one closed line on the right */
  const flaps = els(picValves, 'path').map((p) => nums(p.d)).filter((n) => n.length === 4 && n[1] === 90);
  assert.equal(flaps.filter((n) => n[0] < 200 && n[3] > 110).length, 2, 'left: two open flaps'); assert.equal(flaps.filter((n) => n[0] > 200 && n[3] === 90).length, 1, 'right: shut');
  const items = chains[0].items; assert.match(items[2].alt.en, /Left:[^.]*valve between atrium and ventricle is open/); assert.match(items[2].alt.en, /Right:[^.]*valve below the atrium is shut/);
  /* the blocked back-flow is marked on the right panel only */
  const crosses = els(picValves, 'path').filter((p) => p.stroke === REF.RICH && p['stroke-width'] === '4' && /^M[\d.]+,[\d.]+ L/.test(p.d));
  assert.ok(crosses.length >= 2 && crosses.every((c) => nums(c.d)[0] > 200));
});

test('picWalls: the left ventricle wall is much thicker than the right one', () => {
  const circles = els(picWalls, 'circle');
  assert.equal(circles.length, 4);
  const rings = [[circles[0], circles[1]], [circles[2], circles[3]]].map(([o, i]) => ({ cx: +o.cx, R: +o.r, r: +i.r, wall: +o.r - +i.r, lumen: i.fill }));
  assert.equal(rings[0].cx, 100); assert.equal(rings[1].cx, 300);
  assert.equal(rings[0].lumen, REF.POOR_SOFT, 'right ventricle: poor blood'); assert.equal(rings[1].lumen, REF.RICH_SOFT, 'left ventricle: rich blood');
  assert.ok(rings[1].wall > 2 * rings[0].wall, 'left wall at least twice as thick (' + rings[1].wall + ' vs ' + rings[0].wall + ')');
  assert.ok(rings[1].r < rings[0].r, 'left chamber space is smaller');
  const r = findEn(picWalls, /^right ventricle$/), l = findEn(picWalls, /^left ventricle$/);
  assert.ok(Math.abs(r.x - rings[0].cx) < 1 && Math.abs(l.x - rings[1].cx) < 1, 'labels under their own ring');
  assert.ok(r.y > +circles[0].cy);
  const thin = findEn(picWalls, /^thin wall$/), thick = findEn(picWalls, /^thick wall$/);
  assert.ok(thin.x === r.x && thick.x === l.x, '"thin" under the right ventricle, "thick" under the left');
});

/* ================= 5. other figures ================= */
test('picTube: plasma 88 (55%) on top, cells 72 (45%) below, 160 in all', () => {
  const plasma = rectOf(withClass(picTube, 'rect', 'layer-plasma')[0]), cells = rectOf(withClass(picTube, 'rect', 'layer-cells')[0]);
  assert.equal(withClass(picTube, 'rect', 'layer').length, 2);
  assert.equal(plasma.h, 88); assert.equal(cells.h, 72);
  assert.equal(plasma.h + cells.h, 160);
  assert.equal(plasma.h / 160, 0.55); assert.equal(cells.h / 160, 0.45);
  assert.ok(plasma.y < cells.y, 'plasma on top');
  assert.equal(plasma.y + plasma.h, cells.y, 'the layers touch');
  assert.equal(plasma.x, cells.x); assert.equal(plasma.w, cells.w);
  const fill = (cls) => withClass(picTube, 'rect', cls)[0].fill;
  assert.equal(fill('layer-plasma'), '#fde68a', 'pale yellow plasma'); assert.notEqual(fill('layer-cells'), fill('layer-plasma'));
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(fill('layer-cells').slice(i, i + 2), 16)); assert.ok(r > g && r > b, 'red cells');
  /* labels */
  const p = findEn(picTube, /^plasma$/), c = findEn(picTube, /^blood cells$/), p55 = findEn(picTube, /^55%$/), c45 = findEn(picTube, /^45%$/);
  assert.ok(p.y < c.y && p55.y < c45.y && p.y < p55.y && c.y < c45.y);
  assert.ok(p.y > plasma.y && p.y < plasma.y + plasma.h && p55.y < plasma.y + plasma.h, 'plasma labels beside the plasma');
  assert.ok(c.y > cells.y - 20 && c45.y <= cells.y + cells.h + 8, 'cell labels beside the cells');
  /* the thin white layer (white cells + platelets) is mentioned and points at the boundary */
  findEn(picTube, /^white cells$/); findEn(picTube, /^platelets$/); findEn(picTube, /^red cells$/);
  const mid = arrows(picTube).find((a) => a.color === '#64748b' && a.y1 > 120 && a.y1 < 136);
  assert.ok(mid && Math.abs(mid.y1 - cells.y) <= 4, 'an arrow to the boundary between plasma and cells');
  /* alt and caption agree with the numbers */
  const blk = chains[3].items[0];
  assert.ok(/55%/.test(blk.alt.en) && /45%/.test(blk.alt.en) && /55%/.test(blk.text.en) && /45%/.test(blk.text.en));
  assert.ok(/55%/.test(blk.alt.vi) && /45%/.test(blk.alt.vi));
});

test('picRbc: exactly 7 face-on red cells (1 + 6 around it) and 1 seen from the side', () => {
  assert.equal((picRbc.match(/class="cell cell-rbc"/g) || []).length, 7);
  assert.equal(withClass(picRbc, 'path', 'cell-rbc-side').length, 1);
  assert.equal((picRbc.match(/class="cell cell-rbc-side"/g) || []).length, 1);
  assert.equal(withClass(picRbc, 'circle', 'cell').length, 0);
  const faces = [...picRbc.matchAll(/<g class="cell cell-rbc"><circle cx="([\d.]+)" cy="([\d.]+)" r="([\d.]+)"/g)].map((m) => ({ x: +m[1], y: +m[2], r: +m[3] }));
  assert.equal(faces.length, 7);
  faces.forEach((f) => assert.equal(f.r, 24));
  const centre = faces[0];
  faces.slice(1).forEach((f) => assert.ok(Math.abs(Math.hypot(f.x - centre.x, f.y - centre.y) - 50) < 0.1, 'ring of six at radius 50'));
  /* no two discs overlap */
  for (let i = 0; i < 7; i++) for (let j = i + 1; j < 7; j++) assert.ok(Math.hypot(faces[i].x - faces[j].x, faces[i].y - faces[j].y) >= 2 * 24 - 0.5, 'discs ' + i + ',' + j + ' do not overlap');
  /* a dent in the middle of every face-on cell (the paler inner disc) */
  assert.equal((picRbc.match(/fill="#fca5a5" opacity="0.75"/g) || []).length, 7);
  /* the side view is a different shape: a path, wider than tall, dented (two inner points near the middle) */
  const side = withClass(picRbc, 'path', 'cell-rbc-side')[0], n = nums(side.d);
  const sx = n.filter((_, i) => i % 2 === 0), sy = n.filter((_, i) => i % 2 === 1);
  assert.ok(Math.max(...sx) - Math.min(...sx) > 4 * (Math.max(...sy) - Math.min(...sy)), 'a thin disc seen edge-on');
  const sideTexts = enTexts(picRbc);
  const fig = chains[3].items[1];
  assert.ok(/seven/i.test(fig.alt.en), 'alt says seven'); assert.ok(/one red cell seen from the side/i.test(fig.alt.en));
  findEn(picRbc, /^red blood cells$/); findEn(picRbc, /^side view$/); findEn(picRbc, /no nucleus/);
  assert.ok(sideTexts.length >= 3);
  /* cell colour: all bright red (rich) */
  assert.equal((picRbc.match(/fill="#ef4444"/g) || []).length, 8);
});

test('picCapillary: 8 red cells in single file going bright → dark, 6 body cells, O2 out and CO2 in', () => {
  const cells = els(picCapillary, 'ellipse').filter((e) => /cell-rbc/.test(e.class || ''));
  assert.equal(cells.length, 8);
  const bodyCells = withClass(picCapillary, 'rect', 'body-cell');
  assert.equal(bodyCells.length, 6);
  const xs = cells.map((c) => +c.cx);
  assert.deepEqual(xs, [...xs].sort((a, b) => a - b), 'single file along the vessel');
  assert.equal(new Set(cells.map((c) => c.cy)).size, 1, 'on one line');
  const cols = cells.map((c) => c.fill);
  assert.equal(cols[0], M.COLORS.cellRich); assert.equal(cols[7], M.COLORS.cellPoor);
  assert.equal(cols.filter((c) => c === M.COLORS.cellRich).length, 3); assert.equal(cols.filter((c) => c === M.COLORS.cellPoor).length, 3);
  assert.equal(cols.filter((c) => c !== M.COLORS.cellRich && c !== M.COLORS.cellPoor).length, 2, 'two in between');
  /* cells never overlap: gap bigger than their width */
  xs.slice(1).forEach((x, i) => assert.ok(x - xs[i] > 2 * 7));
  /* three body cells above and three below the vessel */
  const cy = +cells[0].cy;
  assert.equal(bodyCells.filter((r) => +r.y + +r.height < cy).length, 3); assert.equal(bodyCells.filter((r) => +r.y > cy).length, 3);
  /* vessel: artery end red on the left, vein end blue-violet on the right; middle shades red → purple → blue */
  const lines = els(picCapillary, 'path').filter((p) => /^M[\d.]+,112 L[\d.]+,112/.test(p.d)).map((p) => ({ x1: nums(p.d)[0], x2: nums(p.d)[2], c: p.stroke, w: +p['stroke-width'] }));
  const big = lines.filter((l) => l.w === 18).sort((a, b) => a.x1 - b.x1), thin = lines.filter((l) => l.w === 12).sort((a, b) => a.x1 - b.x1);
  same(big.map((l) => l.c), [REF.RICH, REF.POOR]);
  same(thin.map((l) => l.c), [REF.RICH, '#9333ea', REF.POOR]);
  /* the capillary (thin) part is narrower than the small artery and vein */
  assert.ok(thin[0].w < big[0].w);
  /* gas arrows: O2 arrows point from the vessel line to a body cell, CO2 arrows from a body cell to the vessel line */
  const ar = arrows(picCapillary);
  const o2 = ar.filter((a) => a.color === '#0f766e'), co2 = ar.filter((a) => a.color === '#64748b');
  assert.equal(o2.length, 2); assert.equal(co2.length, 2);
  o2.forEach((a) => assert.ok(Math.abs(a.y2 - cy) > Math.abs(a.y1 - cy), 'O2 moves away from the vessel'));
  co2.forEach((a) => assert.ok(Math.abs(a.y2 - cy) < Math.abs(a.y1 - cy), 'CO2 moves toward the vessel'));
  assert.ok(o2.every((a) => a.x1 < 200) && co2.every((a) => a.x1 > 200), 'O2 on the rich (artery) half, CO2 on the poor (vein) half');
  assert.equal(texts(picCapillary).filter((t) => t.t === 'O₂').length, 2); assert.equal(texts(picCapillary).filter((t) => t.t === 'CO₂').length, 2);
});

test('picSections: artery wall thick with a narrow space, vein thinner and wider, capillary thinnest', () => {
  const circles = els(picSections, 'circle'), ellipses = els(picSections, 'ellipse');
  const artery = { R: +circles[0].r, lumen: +circles[2].r };
  const vein = { Rx: +ellipses[0].rx, lumenX: +ellipses[1].rx, Ry: +ellipses[0].ry, lumenY: +ellipses[1].ry };
  assert.equal(artery.R, 46); assert.equal(artery.lumen, 22);
  const aWall = artery.R - artery.lumen, vWall = vein.Rx - vein.lumenX;
  assert.ok(aWall > 2 * vWall, 'artery wall (' + aWall + ') much thicker than vein wall (' + vWall + ')');
  assert.ok(vein.lumenX > artery.lumen && vein.lumenY > artery.lumen, 'the vein space is wider than the artery space');
  const cap = circles[3], rbcCircle = els(picSections, 'circle').find((c) => (c.fill === '#ef4444'));
  assert.ok(+cap.r < artery.lumen); assert.ok(+cap.r <= 14);
  assert.ok(rbcCircle && 2 * +rbcCircle.r <= 2 * +cap.r, 'one red cell fits in the capillary');
  assert.ok(2 * +rbcCircle.r > +cap.r, 'and nearly fills it (single file)');
  /* the artery wall has an extra layered ring (the elastic middle layer) */
  assert.ok(circles[1].fill !== circles[0].fill && +circles[1].r < artery.R && +circles[1].r > artery.lumen);
  const a = findEn(picSections, /^artery$/), v = findEn(picSections, /^vein$/), c = findEn(picSections, /^capillary$/);
  assert.ok(a.x < v.x && v.x < c.x, 'artery, vein, capillary left to right');
  assert.ok(Math.abs(a.x - +circles[0].cx) < 1 && Math.abs(v.x - +ellipses[0].cx) < 1 && Math.abs(c.x - +cap.cx) < 1, 'each label under its vessel');
  assert.ok(findEn(picSections, /^from heart$/).x === a.x && findEn(picSections, /^to heart$/).x === v.x, 'direction under the right vessel');
  const cw = +cap['stroke-width']; assert.ok(cw < vWall && vWall < aWall, 'the capillary wall is drawn thinnest');
  assert.ok(!/one cell|lớp tế bào/.test(picSections + JSON.stringify(chains[2].items[0])), 'the answer of p-artery-error is not printed here');
});

test('picDirection: arteries leave the heart, veins arrive at it', () => {
  const heart = withClass(picDirection, 'path', 'heart-icon')[0];
  assert.ok(heart);
  const hx = nums(heart.d).filter((_, i) => i % 2 === 0), cx = (Math.min(...hx) + Math.max(...hx)) / 2;
  assert.ok(Math.abs(cx - 200) < 4, 'the heart is in the middle');
  const [left, right] = arrows(picDirection).filter((a) => a.w === 6).sort((p, q) => p.x1 - q.x1);
  assert.ok(right.x1 > cx && right.x2 > right.x1, 'right arrow leaves the heart');
  assert.ok(left.x2 < cx && left.x2 > left.x1, 'left arrow enters the heart');
  const art = findEn(picDirection, /^artery$/), vein = findEn(picDirection, /^vein$/);
  assert.ok(art.x > cx && vein.x < cx, 'artery label on the leaving arrow, vein label on the arriving arrow');
    assert.ok(findEn(picDirection, /^leaves heart$/).x > cx && findEn(picDirection, /^back to heart$/).x < cx);
  /* no oxygen colour in this picture: direction only */
  assert.ok(![right, left].some((a) => a.color === REF.RICH || a.color === REF.POOR), 'arrows carry no oxygen colour');
});

test('picVeinValve: muscles squeeze a vein; the upper valve is open, the lower valve shut, blood goes up', () => {
  const muscles = els(picVeinValve, 'ellipse');
  assert.equal(muscles.length, 2);
  const vein = els(picVeinValve, 'rect').find((r) => r.stroke === REF.POOR);
  assert.ok(vein, 'the vein is poor-blood coloured (blue-violet)');
  assert.ok(+muscles[0].cx < +vein.x && +muscles[1].cx > +vein.x + +vein.width, 'one muscle each side of the vein');
  const up = arrows(picVeinValve).find((a) => a.color === REF.POOR && a.x1 === 200);
  assert.ok(up.y2 < up.y1, 'the blood moves UP');
  const open = findEn(picVeinValve, /^open$/), shut = findEn(picVeinValve, /^shut$/);
  assert.ok(open.y < shut.y, 'open valve above the shut one (flow goes up)');
  /* open valve flaps hug the walls and do not meet; the shut valve flaps meet in the middle */
  const lines = els(picVeinValve, 'path').filter((p) => p.stroke === '#1e293b' && p['stroke-width'] === '4' && /^M[\d.]+,[\d.]+ L[\d.]+,[\d.]+"?$/.test(p.d.trim()));
  const pairs = lines.map((l) => nums(l.d));
  const upper = pairs.filter((p) => p[1] < 100 && p[0] >= 178), lower = pairs.filter((p) => p[1] > 150 && p[0] >= 178);
  assert.equal(upper.length, 2); assert.equal(lower.length, 2);
  assert.ok(upper.every((p) => Math.abs(p[2] - 200) >= 8), 'open valve: tips away from the middle');
  assert.ok(lower.every((p) => p[2] === 200), 'shut valve: both tips meet at the middle');
  findEn(picVeinValve, /^to heart$/);
});

test('picWbc / picClot: white cell with a nucleus, germs, antibodies; platelets plug the cut', () => {
  assert.equal(withClass(picWbc, 'g', 'cell-wbc').length, 1);
  assert.ok(withClass(picWbc, 'rect', 'germ').length >= 4, 'germs');
  assert.ok(withClass(picWbc, 'path', 'antibody').length >= 4, 'antibodies');
  const w = els(picWbc, 'circle');
  assert.equal(w.length, 4); assert.equal(+w[0].r, 58, 'a big cell'); w.slice(1).forEach((c) => assert.ok(+c.r < 58 / 2, 'nucleus lobes are small'));
  assert.equal(w[0].fill === '#f5f3ff', true, 'pale cell body with purple nucleus');
  assert.equal(w[1].fill, '#7c3aed');
  assert.equal(withClass(picClot, 'polygon', 'cell-platelet').length, 6);
  assert.equal(withClass(picClot, 'g', 'cell-rbc').length, 4 + 3, 'red cells free in the vessel and trapped in the clot');
  /* the gap in the top wall is at the clot (x 178..222) and the platelets sit in the gap */
  const wall = els(picClot, 'path').filter((p) => p.stroke === '#fb7185' && p['stroke-width'] === '8');
  assert.equal(wall.length, 3);
  const top = wall.filter((p) => nums(p.d)[1] === 62).map((p) => nums(p.d)).sort((a, b) => a[0] - b[0]);
  assert.equal(top.length, 2); assert.equal(top[0][2], 178); assert.equal(top[1][0], 222);
  withClass(picClot, 'polygon', 'cell-platelet').forEach((p) => { const n = nums(p.points); const xs = n.filter((_, i) => i % 2 === 0); assert.ok(Math.min(...xs) >= 160 && Math.max(...xs) <= 240, 'platelet at the cut'); });
});

test('widget model + map: summary map has the 3 blood-cell kinds, the heart and the double circuit placed inside their boxes', () => {
  assert.match(mapPic, /^<svg viewBox="0 0 400 606"/);
  ['cell-rbc', 'cell-wbc', 'cell-platelet'].forEach((c) => assert.ok(new RegExp('class="cell ' + c + '"').test(mapPic), c));
  assert.equal(chambersOf(mapPic).length, 8, 'the little heart (4) and the little circuit (4)');
  const groups = [...mapPic.matchAll(/<g transform="translate\(([\d.]+) ([\d.]+)\) scale\(([\d.]+)\)">/g)].map((m) => ({ x: +m[1], y: +m[2], s: +m[3] }));
  assert.equal(groups.length, 2);
  const [heartG, circG] = groups;
  const boxes = els(mapPic, 'rect').filter((r) => r.stroke && !r.class && +r.height > 150);
  assert.equal(boxes.length, 3);
  const inBox = (g, w, h, box) => { const r = rectOf(box); return g.x >= r.x && g.x + w * g.s <= r.x + r.w && g.y >= r.y && g.y + h * g.s <= r.y + r.h; };
  assert.ok(inBox(heartG, 390, 330, boxes.find((b) => b.stroke === REF.RICH || b.stroke === '#be123c')), 'the small heart fits in the heart box');
  assert.ok(inBox(circG, 400, 444, boxes.find((b) => b.stroke === '#0f766e')), 'the small circuit fits in the circulation box');
  assert.ok(circG.y + 444 * circG.s <= 606);
  /* nested drawings: no text inside the small circuit (labels: false) and no halo */
  assert.ok(!mapPic.includes('#facc15'));
  findEn(mapPic, /^blood cells$/);
  /* rich / poor side labels are the right way round and match the heart halves in the little circuit */
  const rich = findEn(mapPic, /^rich in O₂$/), poor = findEn(mapPic, /^poor in O₂$/);
  assert.ok(rich.x > poor.x); assert.equal(rich.fill, REF.RICH); assert.equal(poor.fill, REF.POOR);
  /* pulmonary label is level with the lungs, systemic with the organs of the little circuit */
  const pul = findEn(mapPic, /^pulmonary$/), sys = findEn(mapPic, /^systemic$/);
  const lungsY = [circG.y + lungsR.y * circG.s, circG.y + (lungsR.y + lungsR.h) * circG.s], bodyY = [circG.y + bodyR.y * circG.s, circG.y + (bodyR.y + bodyR.h) * circG.s];
  assert.ok(pul.y >= lungsY[0] && pul.y <= lungsY[1] + 20, 'pulmonary label beside the lungs');
  assert.ok(sys.y >= bodyY[0] && sys.y <= bodyY[1], 'systemic label beside the organs');
  assert.ok(pul.y < rich.y && rich.y < sys.y);
});

/* ================= 6. every figure ================= */
test('every figure: viewBox, no NaN, balanced text and groups, alt in both languages, bilingual text', () => {
  assert.ok(figures.length >= 30, 'found ' + figures.length + ' figures');
  figures.forEach(({ where, fig }) => {
    const s = fig.svg;
    assert.match(s, /^<svg viewBox="0 0 400 \d+" xmlns="http:\/\/www\.w3\.org\/2000\/svg">/, where);
    assert.ok(!/NaN|undefined|Infinity|\[object|null/.test(s), where + ' has a bad number');
    assert.equal((s.match(/<text[ >]/g) || []).length, (s.match(/<\/text>/g) || []).length, where + ' <text> balanced');
    assert.equal((s.match(/<g[ >]/g) || []).length, (s.match(/<\/g>/g) || []).length, where + ' <g> balanced');
    assert.equal((s.match(/<svg[ >]/g) || []).length, 1, where + ' one <svg>');
    assert.equal((s.match(/<\/svg>/g) || []).length, 1);
    assert.ok(s.endsWith('</svg>'));
    assert.ok(fig.alt && typeof fig.alt.vi === 'string' && fig.alt.vi.trim() && typeof fig.alt.en === 'string' && fig.alt.en.trim(), where + ' alt in both languages');
    assert.ok(!VN.test(fig.alt.en), where + ' alt.en has Vietnamese letters');
    /* viewBox height: nothing drawn below it */
    const H = +s.match(/viewBox="0 0 400 (\d+)"/)[1];
    texts(s).forEach((t) => assert.ok(t.x >= 0 && t.x <= 400 && t.y > 0 && t.y <= H + 2, where + ' text inside the frame: ' + t.t));
    /* every vi text has its en twin */
    assert.equal(texts(s).filter((t) => t.cls === 'vi').length, texts(s).filter((t) => t.cls === 'en').length, where + ' vi/en texts pair up');
    /* text with no class is the same in both languages, so it has no Vietnamese letters */
    texts(s).filter((t) => t.cls === '').forEach((t) => assert.ok(!VN.test(t.t), where + ' unmarked text with Vietnamese letters: ' + t.t));
    texts(s).filter((t) => t.cls === 'en').forEach((t) => { assert.ok(!VN.test(t.t), where + ' en text with Vietnamese letters: ' + t.t); assert.ok(t.t.trim(), where + ' empty en'); });
    texts(s).filter((t) => t.cls === 'vi').forEach((t) => assert.ok(t.t.trim(), where + ' empty vi'));
  });
});

test('every card figure also has its caption (text) in both languages', () => {
  const caps = [];
  (function walk(o, where) {
    if (!o || typeof o !== 'object') return;
    if (typeof o.svg === 'string' && o.text) caps.push([where, o.text]);
    Object.keys(o).forEach((k) => walk(o[k], where + '.' + k));
  })(steps, 'steps');
  assert.ok(caps.length >= 18);
  caps.forEach(([w, t]) => bi(t, w));
});

test('hook figure: a runner, the heart, three question marks leading to brain, lungs and legs', () => {
  const t = enTexts(hookPic);
  ['brain', 'lungs', 'legs', "O₂-poor blood"].forEach((w) => assert.ok(t.some((x) => x.t === w), w));
  assert.equal(t.filter((x) => x.t === '?').length, 3);
  assert.equal(withClass(hookPic, 'path', 'heart-icon').length, 1);
  /* the blue-violet arrow runs from the legs (left) toward the heart (right): legs blood is poor */
  const a = arrows(hookPic).find((x) => x.color === REF.POOR);
  assert.ok(a && a.x2 > a.x1, 'poor-blood arrow goes from the runner to the heart');
  const poorLab = t.find((x) => x.t === 'O₂-poor blood'); assert.equal(poorLab.fill, REF.POOR);
});

/* ================= 7. questions ================= */
const checks = why.filter((b) => b.type === 'check').map((b) => b.question);
const practice = steps.practice.questions;
const apply = steps.apply.questions;
const all = checks.concat(practice, apply);
const Q = (id) => { const q = all.find((x) => x.id === id); assert.ok(q, 'question ' + id); return q; };
const correctOf = (q) => q.options.find((o) => o.correct);

test('ids are unique across questions, review cards, explore tasks and terms', () => {
  const ids = all.map((q) => q.id).concat(steps.review.cards.map((c) => c.id), steps.explore.tasks.map((t) => t.id));
  assert.equal(new Set(ids).size, ids.length, 'duplicate ids');
  same(checks.map((q) => q.id), ['c-revise-model', 'c-pa', 'c-clot', 'c-one-loop']);
  assert.equal(lesson.version, 9);
  same(practice.map((q) => q.id), ['p-systemic-order', 'p-oxygen-sort', 'p-artery-error', 'p-cell-jobs', 'p-leaky-valve', 'p-narrow', 'p-thick-wall', 'p-heart-passes']);
  same(apply.map((q) => q.id), ['a-run-pulse', 'a-artery-wall', 'a-pus', 'a-heart-habits', 'a-breath-link']);
  assert.equal(lesson.terms.length, 12);
  assert.equal(new Set(lesson.terms.map((t) => t.en)).size, 12);
  lesson.terms.forEach((t) => bi(t, 'term ' + t.en));
});

test('every multiple-choice question has exactly one correct option and feedback on each option', () => {
  const mcq = all.filter((q) => q.type === 'mcq');
  assert.equal(mcq.length, 4 + 4 + 4, '12 mcq questions');
  mcq.forEach((q) => {
    assert.equal(q.options.filter((o) => o.correct).length, 1, q.id + ' has exactly one correct option');
    assert.ok(q.options.length >= 3 && q.options.length <= 4, q.id);
    q.options.forEach((o, i) => { bi(o.text, q.id + ' option ' + i); if (!o.correct) bi(o.feedback, q.id + ' wrong option ' + i + ' feedback'); });
    bi(q.prompt, q.id + ' prompt'); bi(q.explain, q.id + ' explain');
    assert.equal(new Set(q.options.map((o) => o.text.en)).size, q.options.length, q.id + ' distinct options');
  });
  /* option order is shuffled at run time (js/components.js), so the position of the right option in the source does not matter */
  /* hook */
  assert.equal(steps.hook.options.length, 4); assert.equal(steps.hook.answer, 1);
  assert.ok(/lungs/i.test(steps.hook.options[1].text.en) && /back to the heart/i.test(steps.hook.options[1].text.en), 'the right answer goes to the lungs and back to the heart');
  steps.hook.options.forEach((o, i) => { if (i !== 1) assert.ok(!/lungs/i.test(o.text.en), 'option ' + i + ' does not name the lungs'); });
  bi(steps.hook.reveal, 'reveal'); bi(steps.hook.prompt, 'hook prompt'); bi(steps.hook.scenario, 'scenario');
});

test('the right option of each mcq says the anatomically right thing', () => {
  const en = (id) => correctOf(Q(id)).text.en;
  assert.match(en('c-pa'), /^Poor/);                          // pulmonary artery: O2-poor
  assert.match(en('c-clot'), /platelets/i);                   // clotting: platelets
  assert.match(en('c-one-loop'), /return from the lungs to the heart/i);
  assert.match(en('p-artery-error'), /one cell thick/i);
  assert.match(en('p-leaky-valve'), /back up into the left atrium/i);   // the left AV valve leaks backwards into the LEFT atrium
  assert.match(en('p-thick-wall'), /round the whole body/i);
  assert.match(en('a-run-pulse'), /Muscles need more O₂/);
  assert.match(en('a-artery-wall'), /higher pressure/i);
  assert.match(en('c-revise-model'), /another reason/i);
  assert.match(en('p-narrow'), /^Less blood[^.]*pumps harder$/);
  assert.match(en('a-breath-link'), /lungs swap gases; the heart moves the blood/i);
  assert.match(en('a-pus'), /white cells/i);
  /* the c-pa distractors claim the artery is rich */
  Q('c-pa').options.filter((o) => !o.correct).forEach((o) => assert.match(o.text.en, /^Rich/));
  /* p-leaky-valve: every wrong option names something other than the left atrium, and the "pulmonary artery" one is wrong */
  Q('p-leaky-valve').options.filter((o) => !o.correct).forEach((o) => assert.ok(!/left atrium/i.test(o.text.en), o.text.en));
});

test('p-heart-passes: answer 2, no tolerance, wrong answers 1 and 4 have their own feedback', () => {
  const q = Q('p-heart-passes');
  assert.equal(q.type, 'numeric'); assert.equal(q.answer, 2); assert.equal(q.tolerance, 0);
  assert.equal(q.answer, M.heartVisits(M.loop(), true), 'the answer is what the model counts');
  same(q.commonErrors.map((e) => e.value), [1, 4]);
  q.commonErrors.forEach((e) => { assert.notEqual(e.value, q.answer); bi(e.feedback, 'commonError ' + e.value); });
  bi(q.unit, 'unit'); bi(q.wrongFeedback, 'wrongFeedback'); bi(q.explain, 'explain');
  assert.equal(q.kind, 'compute');
});

test('p-systemic-order: the items are the five stages of the systemic loop, in model order', () => {
  const q = Q('p-systemic-order');
  assert.equal(q.type, 'order');
  const sys = M.loop().filter((id) => M.circuit(id) === 'systemic');
  same(q.items.map((i) => i.text.en.toLowerCase()), sys.map((id) => REF.en[id]));
  q.items.forEach((i, k) => bi(i.text, 'item ' + k));
  bi(q.wrongFeedback, 'wrongFeedback'); bi(q.explain, 'explain');
});

test('p-oxygen-sort: every item lands in the rich or poor bucket the model says', () => {
  const q = Q('p-oxygen-sort');
  assert.equal(q.type, 'classify');
  same(q.buckets.map((b) => b.id), ['rich', 'poor']);
  /* each stream of blood -> the last stage it has passed */
  const stageOf = { 'Blood entering the brain capillaries': 'aorta', 'Blood entering the lung capillaries': 'pulmonary-artery', 'Blood that has just left the lungs for the heart': 'pulmonary-vein', 'Blood leaving the small intestine with fresh nutrients': 'vena-cava', 'Blood just pumped out by the left ventricle': 'lv', 'Blood just pumped out by the right ventricle': 'rv' };
  same(q.items.map((i) => i.bucket), ['rich', 'poor', 'rich', 'poor', 'rich', 'poor']);
  assert.equal(q.items.length, 6);
  q.items.forEach((it) => {
    const id = stageOf[it.text.en]; assert.ok(id, 'known item ' + it.text.en);
    assert.equal(it.bucket, REF.o2[id] ? 'rich' : 'poor', it.text.en);
    assert.equal(it.bucket, M.oxygenated(id) ? 'rich' : 'poor', it.text.en + ' vs the model');
    bi(it.text, it.text.en); bi(it.feedback, 'feedback ' + it.text.en);
  });
  assert.equal(q.items.filter((i) => i.bucket === 'rich').length, 3); assert.equal(q.items.filter((i) => i.bucket === 'poor').length, 3);
  /* the two surprises are in the list: poor blood on its way to the lungs and rich blood on its way back */
  assert.ok(q.items.some((i) => /entering the lung/.test(i.text.en) && i.bucket === 'poor'));
  assert.ok(q.items.some((i) => /left the lungs/.test(i.text.en) && i.bucket === 'rich'));
});

test('p-cell-jobs: each job goes with the right blood cell', () => {
  const q = Q('p-cell-jobs');
  same(q.buckets.map((b) => b.id), ['red', 'white', 'plt']);
  const want = [[/bring O₂/i, 'red'], [/clear away germs/i, 'white'], [/flu virus/i, 'white'], [/plug/i, 'plt'], [/carry some CO₂/i, 'red']];
  assert.equal(q.items.length, want.length);
  want.forEach(([re, b]) => { const it = q.items.find((i) => re.test(i.text.en)); assert.ok(it, String(re)); assert.equal(it.bucket, b, String(re)); bi(it.feedback, 'feedback'); });
  q.buckets.forEach((b) => assert.ok(q.items.some((i) => i.bucket === b.id), b.id + ' has an item'));
});

test('a-artery-wall is a "connect" question about pressure; the lesson links to the pressure lesson', () => {
  const q = Q('a-artery-wall');
  assert.equal(q.kind, 'connect'); assert.equal(q.type, 'mcq');
  assert.match(q.prompt.en, /pressure/i);
  assert.ok(KL.lessons['b8-circulation'].steps.summary.links.some((l) => l.lesson === 'p8-pressure'));
  assert.ok(KL.nodes['p8-pressure'], 'the linked lesson exists in the manifest');
  same(Object.keys(steps.summary.links[0]).sort(), ['lesson', 'note']);
  bi(steps.summary.links[0].note, 'link note');
  assert.ok(apply.filter((x) => x.kind === 'connect').length === 2);
});

test('a-heart-habits: three healthy habits are right, two are not', () => {
  const q = Q('a-heart-habits');
  assert.equal(q.type, 'multi');
  assert.equal(q.options.length, 5);
  const ok = q.options.filter((o) => o.correct), bad = q.options.filter((o) => !o.correct);
  assert.equal(ok.length, 3); assert.equal(bad.length, 2);
  q.options.forEach((o, i) => { bi(o.text, 'option ' + i); bi(o.feedback, 'feedback ' + i); });
  ['Running, skipping or cycling regularly', 'Choosing lightly salted boiled dishes over salty fried ones', 'Sitting at a table where nobody smokes'].forEach((t) => assert.ok(ok.some((o) => o.text.en === t), t));
  assert.ok(bad.some((o) => /Sitting with a phone/.test(o.text.en))); assert.ok(bad.some((o) => /fizzy sweet drinks/.test(o.text.en)));
});

test('question kinds: all valid, the apply step has real-world and connect, practice has compute and find-error', () => {
  const kinds = new Set(['explain', 'find-error', 'what-if', 'real-world', 'connect', 'predict', 'compute']);
  all.forEach((q) => assert.ok(kinds.has(q.kind), q.id + ' kind ' + q.kind));
  const ks = (arr) => new Set(arr.map((q) => q.kind));
  ['compute', 'find-error', 'what-if', 'explain'].forEach((k) => assert.ok(ks(practice).has(k), 'practice has ' + k));
  ['real-world', 'connect'].forEach((k) => assert.ok(ks(apply).has(k), 'apply has ' + k));
  assert.equal(practice.length, 8);
  assert.equal(apply.length, 5);
});

test('myth callouts target the two real misconceptions; a model callout owns up to the simplifications', () => {
  const co = why.filter((b) => b.type === 'callout');
  same(co.map((b) => b.kind), ['myth', 'model', 'myth', 'warning']);
  co.forEach((b) => bi(b.text, 'callout'));
  assert.match(co[0].text.en, /Arteries always carry O₂-rich blood/);
  assert.match(co[0].text.en, /pulmonary artery/i); assert.match(co[0].text.en, /pulmonary veins/i);
  assert.match(co[2].text.en, /Blood in veins is blue/); assert.match(co[2].text.en, /always red/i);
  assert.match(co[1].text.en, /model/i);
  /* c-pa comes BEFORE the callout that names the pulmonary artery, so the callout cannot give it away; clotting after the blood chains */
  assert.equal(why[4].question.id, 'c-pa'); assert.equal(why[5], co[0]); assert.equal(why[6], chains[1], 'the loop pictures colour the pulmonary artery, so they come after c-pa'); assert.equal(why[11].question.id, 'c-clot'); assert.equal(why[13].question.id, 'c-one-loop');
  assert.match(chains[1].title.en, /meet at the heart like a figure 8/i);
  assert.match(chains[1].items[0].text.en, /right ventricle pumps blood to the lungs/i);
  assert.match(chains[1].items[1].text.en, /left ventricle pumps blood to the organs/i);
});

test('chain captions agree with the model: pulmonary loop ends at the LEFT atrium, systemic at the RIGHT atrium', () => {
  const pul = chains[1].items[0].text.en, sys = chains[1].items[1].text.en;
  assert.match(pul, /right ventricle[^.]*lungs/i); assert.match(pul, /left atrium/i); assert.doesNotMatch(pul, /right atrium/i);
  assert.match(sys, /left ventricle/i); assert.match(sys, /right atrium/i); assert.doesNotMatch(sys, /left atrium/i);
  const loopEnds = (c) => { const l = M.loop().filter((id) => M.circuit(id) === c); return [l[0], l[l.length - 1]]; };
  same(loopEnds('pulmonary'), ['rv', 'la']); same(loopEnds('systemic'), ['lv', 'ra']);
  /* the heart caption says the picture's left is the person's right */
  assert.match(chains[0].items[0].text.en, /left is the person's right/);
});

/* ================= 8. text, explore, review, manifest ================= */
test('every {vi, en} pair in the lesson and in the model stages is non-empty, and en has no Vietnamese letters', () => {
  let n = 0;
  (function walk(o, where) {
    if (!o || typeof o !== 'object') return;
    if (typeof o.vi === 'string' || typeof o.en === 'string') {
      n++;
      assert.ok(typeof o.vi === 'string' && o.vi.trim() && typeof o.en === 'string' && o.en.trim(), where + ' vi and en');
      assert.ok(!VN.test(o.en), where + ' en has Vietnamese letters: ' + o.en);
      assert.ok(!/undefined|NaN|\[object/.test(o.vi + o.en), where);
      return;
    }
    Object.keys(o).forEach((k) => walk(o[k], where + '.' + k));
  })(lesson, 'lesson');
  assert.ok(n > 200, 'checked ' + n + ' pairs');
  let m = 0;
  M.STAGES.forEach((s) => { bi(s.name, s.id + ' name'); bi(s.say, s.id + ' say'); assert.ok(!VN.test(s.name.en + s.say.en), s.id); m++; });
  assert.equal(m, 10);
});

test('model stage text says the right things in English (checked on the en copy)', () => {
  const say = (id) => M.stage(id).say.en;
  assert.match(say('rv'), /right ventricle squeezes/); assert.match(say('rv'), /pulmonary artery/); assert.doesNotMatch(say('rv') + M.stage('rv').say.vi, /O₂/, 'in guess mode the next colour must not be told');
  assert.match(say('pulmonary-artery'), /away from the heart to the lungs/); assert.match(say('pulmonary-artery'), /still dark red/); assert.equal(M.oxygenated('pulmonary-artery'), false);
  assert.match(say('lungs'), /takes O₂/); assert.match(say('lungs'), /bright red/);
  assert.match(say('pulmonary-vein'), /from the lungs back to the heart/); assert.match(say('pulmonary-vein'), /still bright red/); assert.equal(M.oxygenated('pulmonary-vein'), true);
  assert.match(say('la'), /O₂-rich/); assert.match(say('la'), /pulmonary circulation ends/);
  assert.match(say('lv'), /pushes blood into the aorta/); assert.doesNotMatch(say('lv') + M.stage('lv').say.vi, /thick|dày|strong|mạnh/, 'the answer of p-thick-wall is not told'); assert.match(say('lv'), /systemic circulation starts/);
  assert.match(say('aorta'), /biggest artery/);
  assert.match(say('organs'), /dark red/); assert.match(say('organs'), /gives O₂ to the body cells/);
  assert.match(say('vena-cava'), /O₂-poor/);
  assert.match(say('ra'), /systemic circulation ends/);
  /* gas words match the exchange table */
  assert.ok(/takes O₂/.test(say('lungs')) && M.exchange('lungs').gain === 'O2');
  assert.ok(/gives O₂/.test(say('organs')) && M.exchange('organs').lose === 'O2');
});

test('review cards: 10 cards with front and back; figures where promised; loops told in the right order', () => {
  const c = steps.review.cards;
  assert.equal(c.length, 10);
  c.forEach((x) => { bi(x.front, x.id + ' front'); bi(x.back, x.id + ' back'); assert.ok(x.id.startsWith('circ-')); });
  same(c.filter((x) => x.figure).map((x) => x.id), ['circ-blood-parts', 'circ-heart-sides', 'circ-two-loops']);
  c.filter((x) => x.figure).forEach((x) => { assert.equal(typeof x.figure.svg, 'string'); bi(x.figure.alt, x.id + ' alt'); });
  const back = (id) => c.find((x) => x.id === id).back.en;
  /* the two loops are written in flow order */
  const seq = (text, names) => { let at = -1; names.forEach((nm) => { const i = text.indexOf(nm, at + 1); assert.ok(i > at, nm + ' comes in order in: ' + text); at = i; }); };
  const two = back('circ-two-loops');
  const cut = two.indexOf('Systemic');
  seq(two.slice(0, cut), ['right ventricle', 'pulmonary artery', 'lungs', 'pulmonary veins', 'left atrium']);
  seq(two.slice(cut), ['left ventricle', 'aorta', 'organs', 'vena cava', 'right atrium']);
  /* the heart-sides card: the left of the picture is the RIGHT half, which holds O2-poor blood */
  assert.match(back('circ-heart-sides'), /right half/); assert.match(back('circ-heart-sides'), /O₂-poor/);
  assert.match(back('circ-blood-parts'), /55%/); assert.match(back('circ-blood-parts'), /45%/);
  assert.match(back('circ-pa-myth'), /pulmonary artery carries O₂-poor/);
  assert.match(back('circ-blood-groups'), /A, B, AB and O/);
  assert.match(back('circ-cell-jobs'), /Red cells carry/); assert.match(back('circ-cell-jobs'), /White cells defend/); assert.match(back('circ-cell-jobs'), /Platelets help blood clot/);
  const figOf = (id) => c.find((x) => x.id === id).figure.svg;
  assert.equal(figOf('circ-blood-parts'), picTube); assert.equal(figOf('circ-heart-sides'), picHalves); assert.equal(figOf('circ-two-loops'), picEight);
});

test('summary: a map figure, six key-point cards and three related lessons', () => {
  const s = steps.summary;
  assert.equal(s.keyPoints.length, 6);
  s.keyPoints.forEach((k, i) => { assert.equal(typeof k.svg, 'string'); bi(k.alt, 'kp alt ' + i); bi(k.text, 'kp text ' + i); });
  bi(s.figure.alt, 'map alt'); bi(s.figure.caption, 'map caption');
  assert.equal(s.figure.svg, mapPic);
  same(s.links.map((link) => link.lesson).sort(), ['b8-breathing', 'b8-digestion', 'p8-pressure']);
  /* key points reuse the same drawings as the lesson */
  same(s.keyPoints.map((k) => k.svg), [picTube, picHalves, picPul, picSys, picDirection, picPlaque]);
  /* the loop pictures keep their fade: the pulmonary picture dims the systemic loop and vice versa */
  const op = (svg, cls) => +withClass(svg, 'g', cls)[0].opacity;
  assert.equal(op(picPul, 'loop-systemic'), 0.15); assert.equal(op(picPul, 'loop-pulmonary'), 1);
  assert.equal(op(picSys, 'loop-pulmonary'), 0.15); assert.equal(op(picSys, 'loop-systemic'), 1);
  assert.equal(op(picEight, 'loop-pulmonary'), 1); assert.equal(op(picEight, 'loop-systemic'), 1);
  /* gas arrows: lungs picture shows the lungs only, organs picture the organs only */
  const o2Y = (svg) => texts(svg).filter((t) => t.t === 'O₂').map((t) => t.y);
  assert.ok(o2Y(picPul).length === 1 && o2Y(picPul)[0] < lungsR.y + lungsR.h);
  assert.ok(o2Y(picSys).length === 1 && o2Y(picSys)[0] > bodyR.y);
  assert.equal(o2Y(picEight).length, 0);
  [[picPul, 598], [picSys, 598], [picEight, 702]].forEach(([p, h]) => { assert.match(p, new RegExp('^<svg viewBox="0 0 400 ' + h + '"')); assert.equal(withClass(p, 'rect', 'key').length, 2, 'colour key'); });
  findEn(picPul, /^1 pulmonary artery$/); findEn(picPul, /^2 pulmonary veins$/); assert.ok(!enTexts(picPul).some((t) => /aorta|vena/.test(t.t)));
  findEn(picSys, /^3 aorta$/); findEn(picSys, /^4 vena cava$/); assert.ok(!enTexts(picSys).some((t) => /pulmonary/.test(t.t)));
});

test('manifest: grade 8 biology, no prerequisites, related to the pressure lesson; breathing builds on it', () => {
  const n = KL.nodes['b8-circulation'];
  assert.ok(n);
  assert.equal(n.grade, 8); assert.equal(n.subject, 'biology');
  same(n.prerequisites, []);
  same(n.related, ['p8-pressure']);
  bi(n.title, 'title'); bi(n.ref, 'ref');
  const b = KL.nodes['b8-breathing'];
  assert.ok(b, 'b8-breathing in the manifest');
  assert.ok(b.prerequisites.includes('b8-circulation'), 'b8-breathing needs this lesson first');
  assert.ok(!(n.prerequisites || []).includes('b8-breathing'), 'no cycle');
  assert.equal(lesson.id, n.id);
  assert.ok(lesson.minutes > 0 && lesson.version >= 1);
  assert.ok(lesson.videos.length >= 2 && lesson.videos.length <= 6);
  lesson.videos.forEach((v) => { require('./helpers').assertVideo(v); bi(v.title, 'video'); });
});

test('the files exist and the widget script registers exactly one widget for this lesson', () => {
  ['lesson.js', 'widgets.js'].forEach((f) => assert.ok(fs.existsSync(path.join(ROOT, 'lessons', 'b8-circulation', f)), f));
  const names = Object.keys(KL.widgets).filter((k) => k.startsWith('b8-circulation/'));
  same(names, ['b8-circulation/red-cell-trip']);
  assert.equal((SRC_W.match(/KL\.registerWidget\(/g) || []).length, 1);
});

/* ================= 9. the learning part ================= */
const nb = (s) => s.replace(/\u00a0/g, ' ');
const HL = JSON.parse(nb(JSON.stringify(H.readLesson()))), HS = HL.steps, HQ = H.questions(HL);
const both = (f) => ['vi', 'en'].forEach(f);
const wordsOf = (o, l) => JSON.stringify(o, (k, v) => (k === 'svg' ? H.svgWords(v, l) : k === (l === 'vi' ? 'en' : 'vi') ? undefined : v)).replace(/\*\*/g, '');

test('learning part: 13 short lines, each its own picture, every term of the curriculum still there', () => {
  const items = HS.why.blocks.filter((b) => b.type === 'chain').flatMap((c) => c.items);
  assert.equal(items.length, 13); assert.equal(new Set(items.map((i) => i.svg)).size, 13);
  const text = items.map((i) => i.text.vi).join(' ');
  ['**tâm nhĩ**', '**tâm thất**', 'Vách ngăn', '**Van tim**', '**Vòng tuần hoàn nhỏ**', '**Vòng tuần hoàn lớn**', '**Động mạch**', '**Tĩnh mạch**', '**Mao mạch**', '**van tĩnh mạch**', '**huyết tương**', '**tế bào máu**',
    '**Hồng cầu**', '**Huyết sắc tố**', '**Bạch cầu**', 'kháng thể', '**Tiểu cầu**', '**xơ vữa động mạch**', '55%', '45%'].forEach((x) => assert.ok(text.includes(x), x));
  HS.why.blocks.filter((b) => b.type === 'callout').forEach((b) => assert.ok(b.text.vi.length <= 140, b.text.vi));
  both((l) => { HS.summary.keyPoints.forEach((k) => assert.ok(H.wordCount(k.text[l]) <= 14, k.text[l])); assert.ok(H.wordCount(HS.hook.reveal[l]) <= 60); });
});
test('hook: a guess before any lesson word', () => both((l) => {
  assert.doesNotMatch(wordsOf([HS.hook.scenario, HS.hook.prompt, HS.hook.figure, HS.hook.options], l), /tâm nhĩ|tâm thất|động mạch|tĩnh mạch|vòng tuần hoàn|atrium|ventricle|artery|vein|circulation/i);
}));

/* ================= 10. the four guess-first games, with real presses on the app's own KL.ui ================= */
const GAMES = M.GAMES, KEYS = Object.keys(GAMES), POS = [0, 1, 2];
const OK = { lungs: [0, 2, 2, 1, 1, 0], organs: [1, 0, 0, 2, 2, 1], lap: [1, 1, 0, 0, 2, 2], guess: [2, 0, 0, 1, 1, 2] };
const find = (w, role, v) => w.role(role).all((x) => x.tag === 'button' && x.getAttribute('data-value') === String(v))[0];
function press(w, role, v) { const b = find(w, role, v); assert.ok(b && w.shown(b), role + ' ' + v); b.dispatch('click'); }
function play(w, g, i, p) { press(w, g + '-case', i); press(w, g + '-pick', p); }
function open(g, edit) { const w = H.mount(edit); press(w, 'mode', g); return w; }
const done = (w) => Array.from(new Set(w.calls));
const ST = KEYS.flatMap((g) => OK[g].flatMap((p, i) => {
  const w = open(g), snap = () => ({ g, i, svg: w.svg(), vi: nb(w.says('vi') + ' | ' + H.svgWords(w.svg(), 'vi')), en: nb(w.says('en') + ' | ' + H.svgWords(w.svg(), 'en')) });
  press(w, g + '-case', i); const a = snap(); press(w, g + '-pick', p); return [a, snap()];
}));
test('explore: one game for each task, right places, options differ', () => {
  same(steps.explore.tasks.map((t) => [t.id, t.auto]), [['lungs', true], ['organs', true], ['lap', true], ['guess', true]]);
  same(KEYS, ['lungs', 'organs', 'lap', 'guess']);
  KEYS.forEach((g) => {
    assert.equal(GAMES[g].task, g); same(GAMES[g].list.map((c) => c.order.indexOf(c.result)), OK[g]);
    GAMES[g].list.forEach((c) => { assert.equal(new Set(c.order).size, 3); c.order.forEach((o) => bi(GAMES[g].labels[o], o)); [c.name, c.say, c.why].forEach((x) => bi(x, c.id)); });
  });
});
test('games agree with the anatomy table', () => {
  const chambers = ['rv', 'la', 'lv', 'ra'], main = REF.order.filter((s) => chambers.includes(s) || s === 'lungs' || s === 'organs');   // the six stops of a lap, vessels left out
  GAMES.lap.list.forEach((c) => assert.equal(c.result, main[(main.indexOf(c.id) + 1) % 6], c.id));
  same(GAMES.lap.list.map((c) => c.id).sort(), [...main].sort());
  /* colour: gained at the air sac, lost in the capillaries of living tissue, unchanged elsewhere */
  same(GAMES.lungs.list.map((c) => [c.id, c.from, c.to]), [['sac', false, true], ['artery', true, true], ['kidney', true, false], ['heart', true, true], ['bone', true, false], ['vein', false, false]]);
  GAMES.lungs.list.forEach((c) => assert.equal(c.result, c.from === c.to ? 'same' : c.to ? 'up' : 'down'));
  /* a valve opens when blood pushes from behind its flaps and shuts when it pushes on the tips */
  GAMES.guess.list.forEach((c) => assert.equal(c.result, (c.dir === 'down') === (c.push === 'top') ? 'open' : 'shut', c.id));
  same(GAMES.organs.list.map((c) => [c.id, c.result]), [['toe', 'vein'], ['head', 'artery'], ['muscle', 'capillary'], ['skin', 'capillary'], ['back-hand', 'vein'], ['wrist', 'artery']]);
});
test('widget: nothing is done and no result is drawn before the guess', () => KEYS.forEach((g) => {
  const w = open(g);
  OK[g].forEach((_, i) => {
    press(w, g + '-case', i); const s = w.svg();
    if (g === 'lap') assert.match(s, new RegExp('data-at="' + GAMES.lap.list[i].id + '"')); else assert.match(s, />\?</, g + i);
    assert.doesNotMatch(w.says('vi'), /Đúng\. |Chưa đúng/);
    if (g === 'lungs') assert.doesNotMatch(s, /class="traveller"[^>]*data-o2/);
    if (g === 'guess') assert.doesNotMatch(s, /van (mở|khép)/);
  });
  same(w.calls, []);
}));
test('widget: the diagram never tells whether a vessel is rich or poor in O₂ (c-pa asks it)', () => {
  ST.filter((s) => s.g === 'lap').forEach((s) => { assert.ok(!s.svg.includes(REF.RICH) && !s.svg.includes(REF.POOR)); assert.doesNotMatch(s.svg, /data-o2=/); });
  ST.forEach((s) => { assert.doesNotMatch(s.vi, /động mạch phổi[^.]*(nghèo|giàu|sẫm|tươi)/i); assert.doesNotMatch(s.en, /pulmonary artery[^.]*(poor|rich|dark|bright)/i); });
});
test('widget: doing what the task texts say completes them', () => HS.explore.tasks.forEach((t, i) => {
  const g = KEYS[i], need = GAMES[g].need;
  assert.ok(t.text.vi.includes('đúng ngay lần đầu ' + need + ' câu')); assert.ok(t.text.en.includes(need + ' questions right on the first guess'));
  both((l) => assert.ok(t.text[l].includes('**' + find(H.mount(), 'mode', g).text(l) + '**'), t.text[l]));
  const w = open(g); for (let k = 0; k < need - 1; k++) play(w, g, k, OK[g][k]);
  play(w, g, 0, OK[g][0]); same(w.calls, [], 'the same one does not count twice');
  play(w, g, need - 1, OK[g][need - 1]); same(done(w), [g]);
}));
test('widget: a wrong guess is explained, waits for a new right one, never gets stuck', () => KEYS.forEach((g) => {
  const w = open(g), ok = OK[g], bad = (i) => (ok[i] + 1) % 3;
  play(w, g, 0, bad(0)); assert.match(w.says('vi'), /Chưa đúng/); press(w, g + '-pick', ok[0]); assert.match(w.says('vi'), /để sau/);
  play(w, g, 1, ok[1]); assert.match(w.says('vi'), /đã mở lại/); assert.equal(find(w, g + '-case', 0).getAttribute('data-mark'), '');
  const x = open(g); ok.forEach((_, i) => play(x, g, i, bad(i)));
  assert.match(x.says('vi'), /thử lại các câu còn lại/); same(x.calls, []);
  ok.forEach((p, i) => play(x, g, i, p)); same(done(x), [g]);
}));
test('widget: pressing without thinking finishes nothing', () => KEYS.forEach((g) => {
  const down = [2, 1, 0];
  POS.map((p) => [p]).concat([POS, down]).forEach((b) => { const w = open(g); OK[g].forEach((_, i) => play(w, g, i, b[i % b.length])); same(w.calls, [], g + ' ' + b); });
  [POS, down].forEach((a) => { const w = open(g); OK[g].forEach((_, i) => { press(w, g + '-case', i); a.forEach((p) => press(w, g + '-pick', p)); }); same(w.calls, []); });
  Object.keys(GAMES[g].labels).forEach((k) => assert.ok(GAMES[g].list.filter((c) => c.result === k).length < GAMES[g].need, 'always ' + k));
}));
test('widget: no simple rhythm of places (fixed step, alternating, to and fro) reaches the target', () => {
  const most = (a, n) => { const P = [], fro = [...Array(n).keys(), ...Array.from({ length: n - 2 }, (_, i) => n - 2 - i)];
    for (let s = 0; s < n; s++) for (let d = 0; d < n; d++) { P.push(a.map((_, i) => (s + d * i) % n)); P.push(a.map((_, i) => (i % 2 ? d : s))); }
    fro.forEach((_, s) => P.push(a.map((_, i) => fro[(s + i) % fro.length])));
    return Math.max(...P.map((p) => p.filter((v, i) => v === a[i]).length)); };
  KEYS.forEach((g) => assert.ok(most(OK[g], 3) < GAMES[g].need, g)); assert.equal(new Set(KEYS.map((g) => OK[g].join(''))).size, 4); assert.ok(most([1, 0, 2, 1, 0, 2], 3) >= 4, 'negative');
});
test('widget: the picture follows the result; buttons are made once; negative: a file that never locks', () => {
  let w = open('lungs'); const before = w.buttons();
  KEYS.forEach((g) => { press(w, 'mode', g); GAMES[g].list.forEach((c, i) => {
    play(w, g, i, OK[g][i]); const s = w.svg();
    if (g === 'lungs') same([...s.matchAll(/class="traveller"[^>]*data-o2="(\w+)"/g)].map((x) => x[1]), [c.from, c.to].map((x) => (x ? 'rich' : 'poor')));
    if (g === 'organs') assert.ok(s.includes('>' + GAMES[g].labels[c.result].vi + '<'));
    if (g === 'lap') assert.match(s, new RegExp('data-at="' + c.result + '"'));
    if (g === 'guess') assert.ok(s.includes(c.result === 'open' ? '>van mở<' : '>van khép<'));
  }); });
  w.buttons().forEach((b, i) => assert.equal(b, before[i])); same(done(w).sort(), KEYS.slice().sort());
  w = open('lap', (s) => s.replace('lock[id] = true;', '')); OK.lap.forEach((_, i) => { press(w, 'lap-case', i); POS.forEach((p) => press(w, 'lap-pick', p)); }); assert.ok(w.calls.length);
});

/* ================= 11. figures and words ================= */
test('rule 91: every figure of the lesson and every widget picture', () => {
  H.rule91Negatives(); H.allSvgs(HS).forEach((f) => H.checkRule91Svg(f[1], f[0])); ST.forEach((s) => H.checkRule91Svg(s.svg, 'widget ' + s.g + s.i));
});
test('right places, balance, limits, nothing seen before its question', () => {
  H.checkQuestions(HL, { 'c-revise-model': 0, 'c-pa': 0, 'c-clot': 0, 'c-one-loop': 0, 'p-artery-error': 0, 'p-leaky-valve': 0, 'p-narrow': 0, 'p-thick-wall': 0, 'a-run-pulse': 0, 'a-artery-wall': 0, 'a-pus': 0, 'a-breath-link': 0 });
  H.checkBalance(HL);
  H.checkSeenBefore(HL, ST, 'p-leaky-valve');
});
test('feedback: a wrong option never states the right one; a right one does not open with praise', () => {
  Object.keys(HQ).filter((id) => HQ[id].type === 'mcq').forEach((id) => HQ[id].options.forEach((o) => both((l) => {
    if (!o.correct) assert.ok(!H.plain(o.feedback[l]).includes(H.plain(H.right(HQ[id], l))), id);
    else assert.doesNotMatch(o.feedback[l], /^(Đúng|Chính xác|Chuẩn|Right|Correct|Exact)/, id);
  })));
  const wrong = (id) => HQ[id].options.filter((o) => !o.correct).map((o) => o.feedback.vi + ' ' + o.feedback.en).join(' ');
  [['c-pa', /nghèo O₂|poor/], ['c-clot', /tiểu cầu|platelet/i], ['c-one-loop', /từ phổi|from the lungs|after the lungs/], ['p-artery-error', /một lớp|one[- ]cell/], ['p-leaky-valve', /ngược|back/], ['p-narrow', /ít hơn|vất vả|harder/],
    ['p-thick-wall', /khắp|xa|whole body|far/], ['a-run-pulse', /O₂/], ['a-artery-wall', /áp suất|pressure/], ['a-breath-link', /bơm|đẩy máu|pump/]].forEach(([id, re]) => assert.doesNotMatch(wrong(id), re, id));
});
test('answers are not printed in figures, alts or the lines read just before', () => {
  const all2 = (o) => JSON.stringify(o), climb = Q('c-revise-model');
  both((l) => { assert.match(climb.prompt[l], /75/); assert.match(climb.prompt[l], /120/); });
  assert.ok(!arrows(climb.figure.svg).length, 'no arrow leading to a conclusion'); assert.ok(!/O₂|glucose/i.test(all2(climb)), 'the real reason is left for a-run-pulse');
  const nar = Q('p-narrow').figure; assert.ok(!arrows(nar.svg).length, 'no flow arrows in p-narrow'); assert.ok(!/flow|ít hơn|less|chảy/i.test(nar.alt.vi + nar.alt.en));
  const lumen = els(nar.svg, 'rect').concat(els(nar.svg, 'path')).filter((e) => e.class === 'lumen'); assert.equal(lumen.length, 2);
  assert.ok(!arrows(picPlaque).length && !/ít hơn|khó chảy|máu nhỏ|poor flow|small flow|less blood/i.test(all2([chains[2].items[3].alt, chains[2].items[3].text, texts(picPlaque).map((t) => t.t)])), 'the fat picture does not tell the flow');
  const link = Q('a-breath-link'); assert.ok(!/both ways/.test(correctOf(link).text.en + link.explain.en), 'blood flows one way'); assert.ok(!texts(link.figure.svg).some((t) => /O₂/.test(t.t)));
  assert.doesNotMatch(all2(chains[2].items[0].text), /push|đẩy|áp suất|pressure/i); assert.doesNotMatch(all2(Q('p-artery-error')), /áp suất|pressure/i); assert.doesNotMatch(all2(steps.summary.links), /dày|thick/i);
  /* before their question: no "one cell thick", no reason for the thick left ventricle, no artery pressure, no habits list, no count of heart visits */
  both((l) => {
    const learn = wordsOf([HS.hook, HS.explore, GAMES, HS.why.blocks.filter((b) => !b.question), HS.summary.keyPoints], l);
    assert.doesNotMatch(learn, l === 'vi' ? /một lớp tế bào|áp suất|hở nên|đạp xe|2 lần|hai lần|dày hơn hẳn/i : /one cell|pressure|leaky|cycling|twice|much thicker/i);
  });
});

test('safety: chest pain, trouble breathing, faintness and heavy bleeding -> stop, tell an adult, call 115; no word on body weight', () => {
  const warn = why.find((b) => b.kind === 'warning').text;
  [warn, Q('a-run-pulse').explain, Q('p-narrow').explain, Q('c-clot').explain, steps.apply.mission].forEach((t) => ['vi', 'en'].forEach((l) => { assert.match(t[l], l === 'vi' ? /người lớn/ : /adult/); assert.match(t[l], /115/); }));
  assert.match(Q('a-run-pulse').explain.vi, /dừng lại/); assert.match(steps.apply.mission.vi, /dừng ngay/);
  assert.doesNotMatch(JSON.stringify(steps), /béo|cân nặng|overweight|weight gain|obes/i);
});
test('a no-break space between a number and its unit in Vietnamese', () => {
  const src = JSON.stringify(H.readLesson(), (k, v) => (k === 'svg' || k === 'videos' || k === 'en' ? undefined : v)), hit = src.match(/.{0,20}\d (?:phút|lần\/phút)/u);
  assert.equal(hit && hit[0], null);
});
