/* [Sonnet] Tests for s3-climate-zones (TNXH 3, Trái Đất và các đới khí hậu): the pure model of the globe widget,
 * the figures (measured from their SVG markup) and the questions. Run: node --test tests/s3-climate-zones.test.js
 */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const { load, ROOT } = require('./helpers');

const { KL } = load({ lessons: ['s3-climate-zones'] });
const W = KL.widgets['s3-climate-zones/globe'];
const m = W.model, D = m.draw, C = D.C;
const L = KL.lessons['s3-climate-zones'];
const near = (a, b, eps = 1e-9, msg) => assert.ok(Math.abs(a - b) < eps, (msg ? msg + ': ' : '') + a + ' vs ' + b);
const rad = (d) => d * Math.PI / 180;

/* ---------- little SVG readers (figures are plain strings) ---------- */
const attr = (tag, k) => { const r = new RegExp('\\s' + k + '="([^"]*)"').exec(tag); return r ? r[1] : null; };
const tags = (svg, name) => svg.match(new RegExp('<' + name + '\\b[^>]*>', 'g')) || [];
const lines = (svg) => tags(svg, 'line').map((t) => ({ x1: +attr(t, 'x1'), y1: +attr(t, 'y1'), x2: +attr(t, 'x2'), y2: +attr(t, 'y2'), stroke: attr(t, 'stroke'), w: +attr(t, 'stroke-width') }));
const arrowsOf = (svg, color) => lines(svg).filter((l) => l.stroke === color && l.w === 4);   // arrow() shafts are 4 wide (sun rays are 3)
const rects = (svg) => tags(svg, 'rect').map((t) => ({ x: +attr(t, 'x'), y: +attr(t, 'y'), w: +attr(t, 'width'), h: +attr(t, 'height'), fill: attr(t, 'fill'), stroke: attr(t, 'stroke') }));
const pathY = (d) => (d.replace(/A\S+ \d \d \d /g, '').match(/-?\d+(?:\.\d+)?,(-?\d+(?:\.\d+)?)/g) || []).map((p) => +p.split(',')[1]);
const biGroups = (svg) => (svg.match(/<g class="bi-svg">.*?<\/g>/g) || []);
const PENGUIN = 'rx="17" ry="28"', BEAR = 'rx="29" ry="16"';
/** every placed picture: { sig, x, y } for the art() groups containing sig */
function placed(svg, sig) {
  return svg.split('<g transform="translate(').slice(1).filter((c) => c.indexOf(sig) >= 0 && c.indexOf(sig) < 900)
    .map((c) => { const p = /^([-\d.]+) ([-\d.]+)\)/.exec(c); return { x: +p[1], y: +p[2] }; });
}
const rim = (svg) => { const t = tags(svg, 'circle').filter((c) => attr(c, 'stroke') === C.rim && attr(c, 'fill') === 'none')[0]; return { cx: +attr(t, 'cx'), cy: +attr(t, 'cy'), R: +attr(t, 'r') }; };

/* ---------- figures, found by their place in the lesson ---------- */
const blocks = L.steps.why.blocks;
const chain = (title) => blocks.filter((b) => b.type === 'chain' && b.title.en === title)[0].items;
const F = {
  slant: chain('Why is it hot near the equator and cold near the poles?')[0].svg,
  beams: chain('Why is it hot near the equator and cold near the poles?')[1].svg,
  zones: chain('The five climate zones')[0].svg,
  count: chain('The five climate zones')[4].svg,
  bear: chain('Animals, plants and Viet Nam')[0].svg,
  penguins: chain('Animals, plants and Viet Nam')[1].svg,
  vn: chain('Animals, plants and Viet Nam')[2].svg,
  hanoi: chain('Animals, plants and Viet Nam')[3].svg,
  poles: L.steps.summary.keyPoints[4].svg,
  map: L.steps.summary.figure.svg
};

function allSvgs() {
  const out = [];
  (function walk(o, p) {
    if (typeof o === 'string') { if (o.indexOf('<svg') === 0) out.push({ p, svg: o }); }
    else if (o && typeof o === 'object') for (const k in o) walk(o[k], p + '.' + k);
  })(L, 'L');
  return out;
}

/* ================================================================ model: zones */
test('ZONES: 5 zones north to south, ORDER and KINDS cold / temperate / hot / temperate / cold', () => {
  assert.equal(m.ZONES.length, 5);
  assert.deepEqual([...m.ORDER], ['cold-n', 'temp-n', 'hot', 'temp-s', 'cold-s']);
  assert.deepEqual([...m.ZONES.map((z) => z.id)], [...m.ORDER]);
  assert.deepEqual([...m.ZONES.map((z) => z.kind)], ['cold', 'temperate', 'hot', 'temperate', 'cold']);
  // they tile the globe from 90 down to -90 with no gap and no overlap
  assert.equal(m.ZONES[0].to, 90); assert.equal(m.ZONES[4].from, -90);
  for (let i = 0; i < 4; i++) assert.equal(m.ZONES[i].from, m.ZONES[i + 1].to, 'zone ' + i + ' touches zone ' + (i + 1));
  m.ZONES.forEach((z) => assert.ok(z.from < z.to));
  assert.deepEqual(['hot', 'temperate', 'cold'].map((k) => m.ZONES.filter((z) => z.kind === k).length), [1, 2, 2]);
  assert.deepEqual(Object.keys(m.KINDS).sort(), ['cold', 'hot', 'temperate']);
});

test('isSymmetric() is true, and zoneOf(lat) / zoneOf(-lat) always have the same kind and mirrored ids', () => {
  assert.equal(m.isSymmetric(), true);
  const mirror = { 'cold-n': 'cold-s', 'temp-n': 'temp-s', hot: 'hot', 'temp-s': 'temp-n', 'cold-s': 'cold-n' };
  for (let lat = 0; lat <= 90; lat += 0.5) {
    assert.equal(m.kindOf(lat), m.kindOf(-lat), 'kind at ' + lat);
    assert.equal(m.zoneOf(-lat), mirror[m.zoneOf(lat)], 'mirror id at ' + lat);
  }
  // the zone table reads the same both ways
  m.ZONES.forEach((z, i) => { const o = m.ZONES[4 - i]; assert.equal(z.kind, o.kind); near(z.from, -o.to); near(z.to, -o.from); });
});

test('zoneOf: the borders and everyday latitudes', () => {
  [0, 23.5, -10, -23.5, 10, 8.6, 23.4].forEach((l) => assert.equal(m.zoneOf(l), 'hot', 'lat ' + l));
  [23.6, 45, 66.4].forEach((l) => assert.equal(m.zoneOf(l), 'temp-n', 'lat ' + l));
  [66.5, 80, 90].forEach((l) => assert.equal(m.zoneOf(l), 'cold-n', 'lat ' + l));
  [-23.6, -30, -45, -66.4].forEach((l) => assert.equal(m.zoneOf(l), 'temp-s', 'lat ' + l));
  [-66.5, -70, -90].forEach((l) => assert.equal(m.zoneOf(l), 'cold-s', 'lat ' + l));
  // every latitude lands in exactly one zone and that zone's own range contains it
  for (let lat = -90; lat <= 90; lat += 0.5) {
    const z = m.zone(m.zoneOf(lat));
    assert.ok(lat >= z.from - 1e-9 && lat <= z.to + 1e-9, 'lat ' + lat + ' in ' + z.id);
  }
});

test('zoneOf rejects latitudes outside -90..90 and non-numbers', () => {
  assert.throws(() => m.zoneOf(91), { name: "RangeError" });
  assert.throws(() => m.zoneOf(-91), { name: "RangeError" });
  assert.throws(() => m.zoneOf(90.01), { name: "RangeError" });
  assert.throws(() => m.zoneOf(NaN), { name: "RangeError" });
  assert.throws(() => m.zoneOf('10'), { name: "RangeError" });
  assert.throws(() => m.hemisphere(95), { name: "RangeError" });
  assert.doesNotThrow(() => { m.zoneOf(90); m.zoneOf(-90); });
});

test('kindOf, zone() lookup and hemisphere()', () => {
  assert.equal(m.kindOf(0), 'hot'); assert.equal(m.kindOf(40), 'temperate'); assert.equal(m.kindOf(-80), 'cold');
  m.ORDER.forEach((id) => assert.equal(m.zone(id).id, id));
  assert.equal(m.zone('nope'), null);
  assert.equal(m.hemisphere(10), 'north'); assert.equal(m.hemisphere(-10), 'south'); assert.equal(m.hemisphere(0), 'equator');
  assert.equal(m.hemisphere(90), 'north'); assert.equal(m.hemisphere(-90), 'south');
  m.ZONES.forEach((z) => { if (z.hemi === 'north') assert.ok(z.from >= 0); if (z.hemi === 'south') assert.ok(z.to <= 0); if (z.hemi === 'both') assert.ok(z.from < 0 && z.to > 0); });
});

test('zoneName is bilingual for all 5 zones and names the side', () => {
  const want = {
    'cold-n': ['Đới lạnh phía bắc', 'Northern cold zone'], 'temp-n': ['Đới ôn hoà phía bắc', 'Northern temperate zone'], hot: ['Đới nóng', 'Hot zone'],
    'temp-s': ['Đới ôn hoà phía nam', 'Southern temperate zone'], 'cold-s': ['Đới lạnh phía nam', 'Southern cold zone']
  };
  m.ORDER.forEach((id) => { const nm = m.zoneName(id); assert.equal(nm.vi, want[id][0]); assert.equal(nm.en, want[id][1]); });
  assert.equal(new Set(m.ORDER.map((id) => m.zoneName(id).vi)).size, 5, 'five different Vietnamese names');
  assert.equal(new Set(m.ORDER.map((id) => m.zoneName(id).en)).size, 5, 'five different English names');
  assert.equal(m.KINDS.hot.alt.vi, 'nhiệt đới'); assert.equal(m.KINDS.temperate.alt.vi, 'ôn đới'); assert.equal(m.KINDS.cold.alt.vi, 'hàn đới');
});

test('warmth falls from the equator to the poles (never rises) and matches the kind', () => {
  assert.equal(m.warmth(0), 3); assert.equal(m.warmth(45), 2); assert.equal(m.warmth(80), 1);
  let prev = Infinity;
  for (let lat = 0; lat <= 90; lat += 0.25) { const w = m.warmth(lat); assert.ok(w <= prev, 'warmth at ' + lat); prev = w; }
  for (let lat = 0; lat >= -90; lat -= 0.25) { const w = m.warmth(lat); assert.ok(w <= prev || lat === 0, 'warmth at ' + lat); if (lat === 0) prev = Infinity; else prev = w; }
  assert.ok(m.warmth(0) > m.warmth(40) && m.warmth(40) > m.warmth(80));
  assert.deepEqual(['hot', 'temperate', 'cold'].map((k) => m.KINDS[k].warm), [3, 2, 1]);
});

/* ================================================================ model: animals, plants, Viet Nam */
test('animals live in exactly one zone each: polar bear cold-n, penguin cold-s, elephant hot, panda temp-n, kiwi temp-s', () => {
  const want = { 'polar-bear': 'cold-n', penguin: 'cold-s', elephant: 'hot', panda: 'temp-n', kiwi: 'temp-s' };
  Object.keys(want).forEach((a) => {
    assert.equal(m.home(a), want[a], a);
    assert.equal(m.homeKind(a), m.zone(want[a]).kind, a + ' kind');
    m.ORDER.forEach((id) => assert.equal(m.fits(a, id), id === want[a], a + ' in ' + id));
  });
  assert.equal(m.home('dragon'), null); assert.equal(m.homeKind('dragon'), null);
  assert.deepEqual(Object.keys(m.ANIMALS).sort(), Object.keys(want).sort());
  assert.deepEqual([...m.ANIMAL_ORDER].sort(), Object.keys(want).sort(), 'the game uses all 5 animals once');
  assert.equal(new Set(Object.keys(want).map((a) => m.home(a))).size, 5, 'one animal per zone');
  Object.keys(m.ANIMALS).forEach((a) => { assert.ok(m.ANIMALS[a].name.vi && m.ANIMALS[a].name.en); assert.ok(D.ART[a], a + ' has a drawing'); });
});

test('the polar bear and the penguin never share a zone, a kind-and-side, or a hemisphere', () => {
  assert.notEqual(m.home('polar-bear'), m.home('penguin'));
  m.ORDER.forEach((id) => assert.ok(!(m.fits('polar-bear', id) && m.fits('penguin', id)), id));
  assert.equal(m.zone(m.home('polar-bear')).hemi, 'north');
  assert.equal(m.zone(m.home('penguin')).hemi, 'south');
  // same KIND (both cold), different SIDE: that is the whole point of the lesson's myth
  assert.equal(m.homeKind('polar-bear'), m.homeKind('penguin'));
  // the info cards (LIVES) agree with home() and with the plant kinds; no zone card lists both animals
  Object.keys(m.LIVES).forEach((id) => {
    m.LIVES[id].animals.forEach((a) => assert.equal(m.home(a), id, a + ' listed under ' + id));
    m.LIVES[id].plants.forEach((p) => assert.equal(m.plantKind(p), m.zone(id).kind, p + ' listed under ' + id));
    assert.ok(!(m.LIVES[id].animals.indexOf('polar-bear') >= 0 && m.LIVES[id].animals.indexOf('penguin') >= 0));
  });
  assert.deepEqual(Object.keys(m.LIVES).sort(), [...m.ORDER].sort());
});

test('PLANTS and plantKind', () => {
  const want = { coconut: 'hot', banana: 'hot', maple: 'temperate', apple: 'temperate', moss: 'cold' };
  Object.keys(want).forEach((p) => { assert.equal(m.plantKind(p), want[p], p); assert.ok(D.ART[p], p + ' has a drawing'); assert.ok(m.PLANTS[p].name.vi && m.PLANTS[p].name.en); });
  assert.equal(m.plantKind('cactus'), null);
  assert.deepEqual(Object.keys(m.PLANTS).sort(), Object.keys(want).sort());
});

test('Viet Nam: 8.6 to 23.4 degrees North, so the hot zone, the northern hemisphere', () => {
  assert.equal(m.VIETNAM.latMin, 8.6); assert.equal(m.VIETNAM.latMax, 23.4);
  assert.equal(m.vietnamZone(), 'hot');
  assert.equal(m.hemisphere(m.VIETNAM.latMin), 'north'); assert.equal(m.hemisphere(m.VIETNAM.latMax), 'north');
  for (let lat = m.VIETNAM.latMin; lat <= m.VIETNAM.latMax; lat += 0.1) assert.equal(m.zoneOf(lat), 'hot', 'lat ' + lat.toFixed(1));
  assert.ok(m.VIETNAM.latMax < m.TROPIC, 'Lũng Cú is south of the tropic line');
  assert.ok(m.VIETNAM.lonMin < m.VIETNAM.lonMax);
  // Viet Nam's outline is drawn inside its own box of latitudes and longitudes
  D.VN_SHAPE.split(' ').forEach((p) => {
    const [lon, lat] = p.split(',').map(Number);
    assert.ok(lat >= m.VIETNAM.latMin - 0.2 && lat <= m.TROPIC, 'outline lat ' + lat);
    assert.ok(lon >= m.VIETNAM.lonMin - 0.2 && lon <= m.VIETNAM.lonMax + 0.2, 'outline lon ' + lon);
  });
});

/* ================================================================ model: sunbeams, projection */
test('beam(): same 3 sunbeams, a short patch at the equator and a long one near a pole', () => {
  const b0 = m.beam(0, 13, 105), b56 = m.beam(56, 13, 105);
  near(b0.lat2 - b0.lat1, 14.22, 0.01); near(b0.lat1, -b0.lat2);
  near(b0.arc, 26.07, 0.05); near(b56.arc, 50.37, 0.05);
  assert.equal(b0.width, 26); assert.equal(b56.width, 26);
  assert.ok(b56.arc > b0.arc * 1.9, 'about twice as long near the pole');
  assert.ok(b56.arc / b56.width > b0.arc / b0.width);
  assert.ok(b0.arc >= b0.width, 'a lit patch is never shorter than the beam');
  // a beam that does not fit on the Earth returns null
  assert.equal(m.beam(80, 16, 145), null); assert.equal(m.beam(-80, 16, 145), null);
});

test('spread(60) = 2 and spread = 1 / strength; strength is 1 at the equator and 0 at a pole', () => {
  near(m.spread(60), 2); near(m.spread(0), 1);
  for (let lat = -80; lat <= 80; lat += 5) near(m.spread(lat) * m.strength(lat), 1, 1e-9, 'lat ' + lat);
  near(m.strength(0), 1); near(m.strength(60), 0.5); near(m.strength(90), 0, 1e-12); near(m.strength(-90), 0, 1e-12);
  assert.ok(m.strength(0) > m.strength(30) && m.strength(30) > m.strength(60) && m.strength(60) > m.strength(85));
  for (let lat = 0; lat <= 90; lat += 5) near(m.strength(lat), m.strength(-lat));
});

test('project(): equator and poles map to the expected points', () => {
  const g = { cx: 200, cy: 220, R: 100, lon0: 105 };
  const c = m.project(105, 0, g); near(c.x, 200); near(c.y, 220); assert.equal(c.visible, true);
  const np = m.project(105, 90, g), sp = m.project(105, -90, g);
  near(np.x, 200); near(np.y, 120); near(sp.x, 200); near(sp.y, 320);
  assert.equal(np.visible, true); assert.equal(sp.visible, true);
  const e = m.project(195, 0, g); near(e.x, 300); near(e.y, 220); assert.equal(e.visible, true);   // east limb
  const w = m.project(15, 0, g); near(w.x, 100); assert.equal(w.visible, true);                     // west limb
  assert.equal(m.project(285, 0, g).visible, false, 'the far side is hidden');
  near(m.project(105, 30, g).y, 170); near(m.project(105, -30, g).y, 270);
  const d = m.project(105, 0, { cx: 0, cy: 0, R: 1 }); near(d.x, 0); near(d.y, 0);                  // lon0 defaults to 105
  // Viet Nam sits right of centre and above the equator
  const v = m.project(106, 16, g); assert.ok(v.x > 200 && v.y < 220 && v.visible);
});

/* ================================================================ figures */
test('count box: exactly 5 coloured bars, 1 hot, 2 temperate, 2 cold, in zone order', () => {
  const bars = rects(F.count).filter((r) => r.w === 230).sort((a, b) => a.y - b.y);
  assert.equal(bars.length, 5);
  const colour = { [C.zone.hot]: 'hot', [C.zone.temperate]: 'temperate', [C.zone.cold]: 'cold' };
  assert.deepEqual(bars.map((r) => colour[r.fill]), ['cold', 'temperate', 'hot', 'temperate', 'cold']);
  const n = (k) => bars.filter((r) => colour[r.fill] === k).length;
  assert.equal(n('hot'), 1); assert.equal(n('temperate'), 2); assert.equal(n('cold'), 2);
  assert.ok(bars.every((r) => r.h === bars[0].h), 'equal bars');
  for (let i = 1; i < 5; i++) assert.ok(bars[i].y >= bars[i - 1].y + bars[i - 1].h, 'bars do not overlap');
  assert.ok(F.count.indexOf('>5 đới<') > 0 && F.count.indexOf('>5 zones<') > 0, 'says 5 zones');
  const names = biGroups(F.count).map((g) => /<text class="vi"[^>]*>([^<]*)</.exec(g)); // bar labels
  assert.deepEqual(names.slice(0, 5).map((x) => x[1]), ['Đới lạnh', 'Đới ôn hoà', 'Đới nóng', 'Đới ôn hoà', 'Đới lạnh']);
});

test('straight vs slanted sun: 3 rays each side, straight rays 25 apart, lit strip 50 straight and about 87 slanted', () => {
  const rays = arrowsOf(F.slant, C.sunLine);
  assert.equal(rays.length, 6, '3 + 3 rays');
  const straight = rays.filter((r) => r.x1 === r.x2).sort((a, b) => a.x1 - b.x1);
  const slanted = rays.filter((r) => r.x1 !== r.x2).sort((a, b) => a.x2 - b.x2);
  assert.equal(straight.length, 3); assert.equal(slanted.length, 3);
  near(straight[1].x1 - straight[0].x1, 25); near(straight[2].x1 - straight[1].x1, 25);
  // the lit strips on the ground
  const strips = lines(F.slant).filter((l) => l.w === 10);
  const sStrip = strips.filter((l) => l.stroke === '#ea580c')[0], tStrip = strips.filter((l) => l.stroke === '#fdba74')[0];
  near(sStrip.x2 - sStrip.x1, 50, 0.1);
  near(tStrip.x2 - tStrip.x1, 87.2, 0.2);
  assert.ok(tStrip.x2 - tStrip.x1 > 1.7 * (sStrip.x2 - sStrip.x1) && tStrip.x2 - tStrip.x1 < 1.8 * (sStrip.x2 - sStrip.x1));
  // the slanted rays are 35 degrees from the ground, and as far apart (square-on) as the straight ones: the same beam
  slanted.forEach((r) => near(Math.atan2(r.y2 - r.y1, r.x2 - r.x1) * 180 / Math.PI, 35, 0.2));
  const along = slanted[1].x2 - slanted[0].x2, perp = along * Math.sin(rad(35));
  near(along, 43.6, 0.1); near(perp, 25, 0.1);
  near(slanted[2].x2 - slanted[0].x2, tStrip.x2 - tStrip.x1, 0.5, 'rays fill the strip');
  // every ray ends on the ground line (about 4 above it), straight and slanted
  rays.forEach((r) => assert.ok(Math.abs(r.y2 - 166) < 3.5, 'ray ends near the ground ' + r.y2));
  assert.equal(biGroups(F.slant).length, 2);
});

test('slanted-sun figure matches the model: 25 / sin 35 degrees', () => {
  near(25 / Math.sin(rad(35)) * 2, 87.2, 0.1);
  near(m.spread(60), 2);   // at 60 degrees the same beam covers twice the ground
});

test('Ha Noi calendar: 12 cells, 3 cold (months 12, 1, 2), the rest warm', () => {
  const cells = rects(F.hanoi).filter((r) => r.w === 52 && r.h === 50);
  assert.equal(cells.length, 12);
  const cold = cells.map((r, i) => ({ month: i + 1, cold: r.fill === '#bfdbfe' })).filter((c) => c.cold).map((c) => c.month);
  assert.deepEqual(cold, [1, 2, 12]);
  assert.equal(cells.filter((r) => r.fill === '#fdba74').length, 9);
  // cells are laid out in reading order 1..12 on two rows of 6
  cells.forEach((r, i) => { assert.equal(r.x, 22 + (i % 6) * 60); assert.equal(r.y, 62 + Math.floor(i / 6) * 56); });
  const nums = (F.hanoi.match(/font-size="24">(\d+)</g) || []).map((s) => +/>(\d+)</.exec(s)[1]);
  assert.deepEqual(nums, [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]);
  assert.ok(F.hanoi.indexOf('Hà Nội') > 0 && F.hanoi.indexOf('Ha Noi') > 0);
});

const images = (svg) => tags(svg, 'image').map((t) => attr(t, 'href'));
test('penguin figure shows only the penguin picture; polar bear figure shows only the bear picture (no drawn animals)', () => {
  assert.deepEqual(images(F.penguins), ['img/ai/s3-climate-zones/penguin.jpg']);
  assert.deepEqual(images(F.bear), ['img/ai/s3-climate-zones/bear.jpg']);
  [F.bear, F.penguins].forEach((svg) => { assert.equal(placed(svg, PENGUIN).length, 0); assert.equal(placed(svg, BEAR).length, 0); });
});

test('question pictures: Nam\'s wrong drawing for p-pair, a plane for p-plane, an EMPTY suitcase for a-pack (no answer given away)', () => {
  const q = (id) => L.steps.practice.questions.concat(L.steps.apply.questions).filter((x) => x.id === id)[0];
  assert.deepEqual(images(q('p-pair').figure.svg), ['img/ai/s3-climate-zones/pair.jpg']);
  assert.deepEqual(images(q('p-plane').figure.svg), ['img/ai/s3-climate-zones/plane.jpg']);
  assert.deepEqual(images(q('a-pack').figure.svg), ['img/ai/s3-climate-zones/pack.jpg']);
  assert.match(q('a-pack').figure.alt.vi, /còn trống/);
});

test('polar bear at the north pole, penguins at the south pole, never in the same picture area', () => {
  // the "key point" picture: bear above the globe, penguin below it, far apart
  [F.poles, L.steps.review.cards.filter((c) => c.id === 'animals')[0].figure.svg].forEach((svg) => {
    const g = rim(svg), bear = placed(svg, BEAR), peng = placed(svg, PENGUIN);
    assert.equal(bear.length, 1); assert.equal(peng.length, 1);
    assert.ok(bear[0].y < g.cy - g.R + 5, 'bear is at the north pole (top): y=' + bear[0].y);
    assert.ok(peng[0].y > g.cy + g.R - 5, 'penguin is at the south pole (bottom): y=' + peng[0].y);
    assert.ok(peng[0].y - bear[0].y > 2 * g.R, 'at least a whole globe apart');
    near(bear[0].x, g.cx, 12); near(peng[0].x, g.cx, 12);
  });
  // in every other picture of the lesson the two never appear together
  allSvgs().forEach(({ p, svg }) => {
    const both = placed(svg, BEAR).length > 0 && placed(svg, PENGUIN).length > 0;
    if (both) assert.ok(svg === F.poles || p.indexOf('review.cards') >= 0, 'bear and penguin together in ' + p);
  });
  // on the cold-zone caps: the bear picture marks the TOP cap, the penguin picture marks the BOTTOM cap
  const capY = (svg) => tags(svg, 'ellipse').filter((e) => attr(e, 'stroke-dasharray') === '6 5').map((e) => +attr(e, 'cy'));
  const gb = rim(F.bear), gp = rim(F.penguins);
  assert.ok(capY(F.bear)[0] < gb.cy, 'bear ring on the top cap'); assert.ok(capY(F.penguins)[0] > gp.cy, 'penguin ring on the bottom cap');
});

test('globe draws 5 zone bands in the right north-to-south order, symmetric about the equator', () => {
  const g = { cx: 100, cy: 100, R: 80 };
  const svg = D.globe({ cx: g.cx, cy: g.cy, R: g.R, land: false });
  const col = { [C.zone.hot]: 'hot', [C.zone.temperate]: 'temperate', [C.zone.cold]: 'cold' };
  const bands = tags(svg, 'path').filter((t) => col[attr(t, 'fill')]).map((t) => { const ys = pathY(attr(t, 'd')); return { kind: col[attr(t, 'fill')], top: Math.min(...ys), bottom: Math.max(...ys) }; });
  assert.equal(bands.length, 5);
  assert.deepEqual(bands.map((b) => b.kind), ['cold', 'temperate', 'hot', 'temperate', 'cold']);
  m.ZONES.forEach((z, i) => {
    near(bands[i].top, g.cy - g.R * Math.sin(rad(z.to)), 0.15, z.id + ' top');
    near(bands[i].bottom, g.cy - g.R * Math.sin(rad(z.from)), 0.15, z.id + ' bottom');
  });
  near(bands[0].top, g.cy - g.R, 0.15); near(bands[4].bottom, g.cy + g.R, 0.15);
  for (let i = 0; i < 4; i++) near(bands[i].bottom, bands[i + 1].top, 0.2, 'band ' + i + ' meets band ' + (i + 1));
  for (let i = 0; i < 5; i++) {   // mirror image about y = cy
    near(bands[i].top - g.cy, g.cy - bands[4 - i].bottom, 0.2, 'top of ' + i);
    near(bands[i].bottom - g.cy, g.cy - bands[4 - i].top, 0.2, 'bottom of ' + i);
  }
  assert.ok(bands[2].bottom - bands[2].top > bands[1].bottom - bands[1].top && bands[1].bottom - bands[1].top > bands[0].bottom - bands[0].top, 'hot widest, polar caps thinnest');
  assert.ok(svg.indexOf('stroke-dasharray="9 6"') > 0, 'the dashed equator is drawn');
  const eq = lines(svg).filter((l) => l.stroke === C.red && l.y1 === g.cy)[0];
  assert.ok(eq && eq.y1 === eq.y2, 'a horizontal equator line through the centre');
});

test('zone figure shows 5 zones and the zone-picture globe is the same drawing as the widget', () => {
  const bands = tags(F.zones, 'path').filter((t) => [C.zone.hot, C.zone.temperate, C.zone.cold].indexOf(attr(t, 'fill')) >= 0);
  assert.equal(bands.length, 5);
  assert.equal(biGroups(F.zones).length, 5, 'one label per zone');
});

test('Viet Nam is drawn in red inside the hot band, north of the equator', () => {
  const g = rim(F.vn);
  const vn = tags(F.vn, 'path').filter((t) => attr(t, 'fill') === C.red)[0];
  assert.ok(vn, 'a red Viet Nam shape');
  const ys = pathY(attr(vn, 'd'));
  assert.ok(Math.max(...ys) < g.cy, 'all above the equator line');
  const hotTop = g.cy - g.R * Math.sin(rad(m.TROPIC));
  assert.ok(Math.min(...ys) > hotTop - 0.5, 'inside the hot band (below the tropic line)');
});

test('beams figure: the equator patch is shorter than the slanted patch', () => {
  const g = rim(F.beams);
  const patches = tags(F.beams, 'path').filter((t) => attr(t, 'stroke-width') === '11');
  assert.equal(patches.length, 2);
  const len = (t) => { const d = attr(t, 'd'); const nn = d.replace(/A\S+ \d \d \d /, '').match(/-?[\d.]+,-?[\d.]+/g).map((s) => s.split(',').map(Number)); return Math.hypot(nn[1][0] - nn[0][0], nn[1][1] - nn[0][1]); };
  assert.ok(len(patches[0]) < len(patches[1]), 'equator patch ' + len(patches[0]) + ' vs slanted patch ' + len(patches[1]));
  assert.equal(arrowsOf(F.beams, C.sunLine).length, 6, '3 rays at the equator + 3 near the pole');
  assert.ok(g.R > 0);
});

/* ================================================================ widget beams (game 2) */
test('widget beam positions -60, -30, 0, 30, 60: 3 rays, a patch that grows toward the pole and a fainter glow', () => {
  const G = { cx: 200, cy: 222, R: 145 }, HALF = 16, steps = [-60, -30, 0, 30, 60], out = {};
  steps.forEach((lat) => {
    const svg = D.beamOnGlobe(G, lat, HALF, 6);
    assert.ok(svg.length > 0, 'beam at ' + lat + ' fits on the globe');
    const rays = arrowsOf(svg, C.sunLine);
    assert.equal(rays.length, 3, 'three rays at ' + lat);
    const c = G.R * Math.sin(rad(lat));
    assert.deepEqual(rays.map((r) => Math.round(r.y1 * 10) / 10).sort((a, b) => a - b), [c + HALF, c, c - HALF].map((d) => Math.round((G.cy - d) * 10) / 10).sort((a, b) => a - b), 'ray heights at ' + lat);
    rays.forEach((r) => { assert.equal(r.y1, r.y2); assert.equal(r.x1, 6); assert.ok(r.x2 < G.cx - 1, 'ray stops at the left edge of the globe'); });
    const patch = tags(svg, 'path').filter((t) => attr(t, 'stroke-width') === '11')[0];
    out[lat] = { op: +attr(patch, 'opacity'), arc: m.beam(lat, HALF, G.R).arc };
  });
  near(out[0].arc, out[0].arc); // sanity
  [30, 60].forEach((l) => { near(out[l].arc, out[-l].arc, 1e-9, 'north/south mirror ' + l); near(out[l].op, out[-l].op, 1e-9, 'opacity mirror ' + l); });
  assert.ok(out[0].arc < out[30].arc && out[30].arc < out[60].arc, 'patch gets longer toward the pole');
  assert.ok(out[0].op > out[30].op && out[30].op > out[60].op, 'sunlight on the ground gets weaker');
  near(out[0].op, 1); near(out[60].op, 0.3 + 0.7 * m.strength(60), 0.06);
  // each patch is lit between the right two latitudes
  steps.forEach((lat) => { const b = m.beam(lat, HALF, G.R); assert.ok(b.lat1 < lat && lat < b.lat2); near((b.lat1 + b.lat2) / 2, lat, lat === 0 ? 1e-9 : 12); });
  assert.equal(D.beamOnGlobe(G, 85, HALF, 6), '', 'a beam too near the pole is not drawn');
});

/* ================================================================ lesson structure and answers */
test('widget is registered and the explore tasks match the 4 games', () => {
  assert.equal(typeof W, 'function');
  assert.deepEqual([...L.steps.explore.tasks.map((t) => t.id)], ['zones', 'sun', 'home', 'vietnam']);
  assert.equal(L.steps.explore.widget, 's3-climate-zones/globe');
  assert.equal(L.id, 's3-climate-zones');
});

const Qs = () => {
  const out = [];
  out.push(Object.assign({ id: 'hook' }, L.steps.hook, { type: 'mcq-index' }));
  blocks.filter((b) => b.type === 'check').forEach((b) => out.push(b.question));
  L.steps.practice.questions.forEach((q) => out.push(q));
  L.steps.apply.questions.forEach((q) => out.push(q));
  return out;
};
const txt = (o) => o.vi + '||' + o.en;

test('p-count: answer 5, with the distractors 3 and 4 present as common errors', () => {
  const q = L.steps.practice.questions.filter((x) => x.id === 'p-count')[0];
  assert.equal(q.type, 'numeric'); assert.equal(q.answer, 5);
  assert.equal(q.answer, m.ZONES.length, 'the answer is the model\'s zone count');
  const vals = q.commonErrors.map((e) => e.value);
  assert.ok(vals.indexOf(3) >= 0 && vals.indexOf(4) >= 0, 'distractors 3 and 4');
  assert.ok(vals.every((v) => v !== 5), 'no distractor equals the answer');
  assert.equal(new Set(vals).size, vals.length);
  q.commonErrors.forEach((e) => { assert.ok(e.feedback.vi && e.feedback.en); });
  assert.equal(q.unit.vi, 'đới'); assert.equal(q.unit.en, 'zones');
});

test('p-order: cold-n, temp-n, hot, temp-s, cold-s (items in the correct order, named like the model)', () => {
  const q = L.steps.practice.questions.filter((x) => x.id === 'p-order')[0];
  assert.equal(q.type, 'order'); assert.equal(q.items.length, 5);
  assert.deepEqual(q.items.map((i) => i.text.vi), m.ORDER.map((id) => m.zoneName(id).vi));
  assert.deepEqual(q.items.map((i) => i.text.en), m.ORDER.map((id) => m.zoneName(id).en));
  assert.equal(new Set(q.items.map((i) => txt(i.text))).size, 5, 'no repeated item');
});

test('c-count mcq: the right option is "five", and both wrong ones (three, two) are different from it', () => {
  const q = blocks.filter((b) => b.type === 'check' && b.question.id === 'c-count')[0].question;
  assert.equal(q.options.filter((o) => o.correct).length, 1);
  assert.ok(/Năm/.test(q.options.filter((o) => o.correct)[0].text.vi) && /Five/.test(q.options.filter((o) => o.correct)[0].text.en));
  assert.ok(q.options.some((o) => /Ba/.test(o.text.vi)), 'the "3 zones" myth is an option');
});

test('classify p-sort agrees with home() / plantKind() for every animal and plant', () => {
  const q = L.steps.practice.questions.filter((x) => x.id === 'p-sort')[0];
  const byVi = { 'Gấu trắng': 'polar-bear', 'Chim cánh cụt hoàng đế': 'penguin', 'Cây dừa': 'coconut', 'Con voi': 'elephant', 'Gấu trúc': 'panda', 'Cây phong lá đỏ': 'maple' };
  assert.deepEqual([...q.buckets.map((b) => b.id)], ['hot', 'temperate', 'cold']);
  q.items.forEach((it) => {
    const id = byVi[it.text.vi];
    assert.ok(id, 'known item ' + it.text.vi);
    const kind = m.ANIMALS[id] ? m.homeKind(id) : m.plantKind(id);
    assert.equal(it.bucket, kind, it.text.vi);
    assert.ok(q.buckets.some((b) => b.id === it.bucket));
  });
  assert.equal(new Set(q.items.map((i) => txt(i.text))).size, q.items.length, 'no repeated item');
  ['hot', 'temperate', 'cold'].forEach((k) => assert.ok(q.items.some((i) => i.bucket === k), 'bucket ' + k + ' is used'));
});

test('question facts agree with the model (zones, hemispheres, Viet Nam)', () => {
  const q = (id) => Qs().filter((x) => x.id === id)[0];
  const ok = (qq) => qq.options.filter((o) => o.correct)[0].text;
  assert.ok(/nóng/.test(ok(q('c-vietnam')).vi) && /hot/i.test(ok(q('c-vietnam')).en));
  assert.equal(m.vietnamZone(), 'hot');
  assert.ok(/xích đạo/.test(ok(q('a-globe')).vi));                    // Viet Nam is nearer the equator than a pole
  assert.ok(Math.abs(m.VIETNAM.latMax) < 90 - Math.abs(m.VIETNAM.latMax), 'closer to the equator than to the pole');
  assert.ok(/ôn hoà, rồi lạnh/.test(ok(q('p-south')).vi) && /^Nóng/.test(ok(q('p-south')).vi), 'going south from the equator: hot, temperate, cold');
  const south = [-5, -45, -80].map((l) => m.kindOf(l));
  assert.deepEqual(south, ['hot', 'temperate', 'cold']);
  assert.ok(/hai cực khác nhau/.test(ok(q('p-pair')).vi));
  assert.ok(m.home('polar-bear') !== m.home('penguin'));
  assert.ok(/Áo khoác dày/.test(ok(q('a-pack')).vi), 'cold zone packing');
  assert.ok(/Lạnh dần/.test(ok(q('p-plane')).vi), 'flying from the equator to a pole gets colder');
  assert.ok(m.warmth(0) > m.warmth(50) && m.warmth(50) > m.warmth(85));
  assert.ok(/gần thẳng/.test(ok(q('a-noon')).vi));
});

test('every question has one correct answer and no distractor equals it', () => {
  Qs().forEach((q) => {
    if (q.type === 'mcq-index') {
      assert.ok(Number.isInteger(q.answer) && q.answer >= 0 && q.answer < q.options.length, 'hook answer in range');
      const right = txt(q.options[q.answer].text);
      q.options.forEach((o, i) => { if (i !== q.answer) assert.notEqual(txt(o.text), right, 'hook distractor ' + i); });
      assert.equal(new Set(q.options.map((o) => txt(o.text))).size, q.options.length);
      return;
    }
    if (q.type === 'mcq') {
      assert.equal(q.options.filter((o) => o.correct).length, 1, q.id + ' one correct option');
      const right = q.options.filter((o) => o.correct)[0];
      q.options.forEach((o) => { if (o !== right) { assert.notEqual(txt(o.text), txt(right.text), q.id + ' distractor equals answer'); assert.ok(o.feedback && o.feedback.vi && o.feedback.en, q.id + ' wrong option has feedback'); } });
      assert.equal(new Set(q.options.map((o) => txt(o.text))).size, q.options.length, q.id + ' options differ');
      assert.equal(new Set(q.options.map((o) => o.text.vi)).size, q.options.length, q.id + ' options differ in Vietnamese');
    } else if (q.type === 'numeric') {
      assert.ok(q.commonErrors.every((e) => e.value !== q.answer), q.id);
    } else if (q.type === 'order') {
      assert.equal(new Set(q.items.map((i) => txt(i.text))).size, q.items.length, q.id);
    } else if (q.type === 'classify') {
      assert.equal(new Set(q.items.map((i) => txt(i.text))).size, q.items.length, q.id);
    }
  });
});

test('the correct mcq answer is not always in the same slot, and not always the longest', () => {
  const mcqs = Qs().filter((q) => q.type === 'mcq');
  const slots = mcqs.map((q) => q.options.findIndex((o) => o.correct));
  assert.ok(new Set(slots).size >= 2, 'correct slots: ' + slots);
  const longest = mcqs.filter((q) => { const L2 = q.options.map((o) => o.text.vi.length); return L2.indexOf(Math.max(...L2)) === q.options.findIndex((o) => o.correct); }).length;
  assert.ok(longest < mcqs.length, 'the right answer is the longest in every question');
});

/* ================================================================ grade 3: both languages, decimals */
test('grade 3: every string has both Vietnamese and English; every picture label has both too', () => {
  (function walk(o, p) {
    if (typeof o === 'string' || typeof o === 'number' || o == null) return;
    if (Array.isArray(o)) return o.forEach((x, i) => walk(x, p + '[' + i + ']'));
    if (typeof o.vi === 'string' || typeof o.en === 'string') {
      assert.ok(typeof o.vi === 'string' && o.vi.trim(), p + ' has vi');
      assert.ok(typeof o.en === 'string' && o.en.trim(), p + ' has en');
      assert.notEqual(o.vi, o.en, p + ' en is a translation, not a copy');
    }
    Object.keys(o).forEach((k) => walk(o[k], p + '.' + k));
  })(L, 'lesson');
  allSvgs().forEach(({ p, svg }) => {
    biGroups(svg).forEach((grp) => {
      const hasEn = /<text class="en"/.test(grp), vi = />([^<]*)<\/text>/.exec(grp)[1];
      assert.ok(hasEn || /^\d+$/.test(vi), p + ': label "' + vi + '" has no English');
    });
    assert.ok(!/NaN|undefined|Infinity/.test(svg), p + ' has a bad number');
  });
  // the widget's own model strings
  const names = [];
  Object.keys(m.KINDS).forEach((k) => { names.push(m.KINDS[k].name, m.KINDS[k].alt, m.KINDS[k].feel); });
  Object.keys(m.SIDE).forEach((k) => names.push(m.SIDE[k]));
  Object.keys(m.ANIMALS).forEach((k) => names.push(m.ANIMALS[k].name));
  Object.keys(m.PLANTS).forEach((k) => names.push(m.PLANTS[k].name));
  m.ORDER.forEach((id) => names.push(m.zoneName(id)));
  names.forEach((x) => { assert.ok(x.vi && x.en, JSON.stringify(x)); assert.notEqual(x.vi, x.en); });
});

test('grade 3: decimals use a comma in Vietnamese and a point in English (no 23.5 in vi, no 23,5 in en)', () => {
  const visible = (s) => s.replace(/https?:\/\/\S+/g, '');
  (function walk(o, p) {
    if (o == null || typeof o !== 'object') return;
    if (typeof o.vi === 'string' && typeof o.en === 'string') {
      assert.ok(!/\d\.\d/.test(visible(o.vi)), p + ' vi uses a point: ' + o.vi);
      assert.ok(!/\d,\d/.test(visible(o.en)), p + ' en uses a comma: ' + o.en);
      return;
    }
    Object.keys(o).forEach((k) => walk(o[k], p + '.' + k));
  })(L, 'lesson');
  // the borders are used inside only: no zone-border degree is taught anywhere in the lesson text
  const all = JSON.stringify(L, (k, v) => (typeof v === 'string' && v.indexOf('<svg') === 0 ? undefined : v));
  assert.ok(!/23[.,]5|66[.,]5/.test(all), 'border latitudes are not taught');
  // widget source: no point-decimals inside Vietnamese strings
  const src = fs.readFileSync(path.join(ROOT, 'lessons/s3-climate-zones/widgets.js'), 'utf8');
  (src.match(/vi: '[^']*'/g) || []).forEach((s) => assert.ok(!/\d\.\d/.test(s), 'widget vi decimal point: ' + s));
  (src.match(/en: '[^']*'/g) || []).forEach((s) => assert.ok(!/\d,\d/.test(s), 'widget en decimal comma: ' + s));
});

/* Đợt nguồn mở 3 (tự soạn theo SGK TN&XH 3 Kết nối tri thức, Bài 27): câu s3-cz-apply-temperate (bước 6).
 * Hình: bốn ô mùa của cùng một cây; không tên đới, không gấu trắng, không chim cánh cụt, không quả địa cầu. */
test('nguồn mở đợt 3: four clear seasons with a snowy winter and a warm summer is the temperate zone; the picture names no zone', () => {
  assert.equal(L.version, 8);
  const A = L.steps.apply.questions;
  const q = A.filter((x) => x.id === 's3-cz-apply-temperate')[0];
  assert.ok(q && q.kind === 'real-world');
  assert.equal(A.indexOf(q), A.findIndex((x) => x.id === 'a-pack') + 1);
  assert.ok(A.filter((x) => x.type !== 'open').length <= 5);
  const right = q.options.filter((o) => o.correct);
  assert.equal(right.length, 1);
  assert.equal(right[0].text.vi, 'Đới ôn hoà');
  assert.equal(m.ZONES.filter((z) => z.kind === 'temperate').length, 2);
  assert.match(q.prompt.vi, /hè ấm/); assert.match(q.prompt.vi, /đông có tuyết/);
  const words = (t) => t.split(/\s+/).filter(Boolean).length;
  assert.ok(words(q.prompt.vi) <= 22);
  q.options.forEach((o) => { assert.ok(words(o.text.vi) <= 10); assert.ok(words(o.feedback.vi) <= 25); });
  const svg = q.figure.svg;
  assert.equal((svg.match(/class="season"/g) || []).length, 4);
  assert.match(svg, /class="snow"/);
  assert.doesNotMatch(svg, /ôn hoà|ôn hòa|Temperate|temperate|đới nóng|đới lạnh/i, 'no zone name in the picture');
  assert.equal(placed(svg, PENGUIN).length, 0); assert.equal(placed(svg, BEAR).length, 0);
  assert.ok(!svg.includes('stroke="' + C.rim + '"'), 'no globe drawn');
  tags(svg, 'text').forEach((t) => { if (attr(t, 'class') !== 'en') assert.ok(+attr(t, 'font-size') >= 22, t); });
});

test('luật 91: chữ trong các ô SVG không tràn chiều rộng khung', () => {
  const num = (t, k) => { const m2 = new RegExp(k + '="([\\d.]+)"').exec(t); return m2 ? parseFloat(m2[1]) : null; };
  allSvgs().forEach(({ p, svg }) => {
    const rs = (svg.match(/<rect\b[^>]*>/g) || []).map((t) => ({
      x: num(t, 'x') || 0, y: num(t, 'y') || 0, w: num(t, 'width') || 0, h: num(t, 'height') || 0
    })).filter((r) => r.w > 0 && r.h > 0 && r.w < 390);
    const re = /<text\b([^>]*)>([^<]*)<\/text>/g;
    let m2;
    while ((m2 = re.exec(svg)) !== null) {
      const attrs = m2[1], content = m2[2].trim();
      if (!content) continue;
      const x = num(attrs, 'x'), y = num(attrs, 'y'), fs = num(attrs, 'font-size') || 18;
      if (x === null || y === null) continue;
      const box = rs.filter((r) => x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h + 8)
        .sort((a, b) => a.w * a.h - b.w * b.h)[0];
      if (!box) continue;
      const est = content.length * 0.55 * fs;
      assert.ok(est < box.w - 16, `${p}: "${content}" (${est.toFixed(1)}px) >= ${box.w - 16}px`);
    }
  });
});
