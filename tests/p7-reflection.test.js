/* [Opus-B] Geometry model of the mirror lab (lessons/p7-reflection/widgets.js). */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const { KL } = load({ lessons: ['p7-reflection'] });
const m = KL.widgets['p7-reflection/mirror-lab'].model;
const near = (a, b, eps) => Math.abs(a - b) < (eps || 1e-6);

test('law of reflection: angle of reflection = angle of incidence, measured from the normal', () => {
  for (let i = 0; i <= 85; i += 5) {
    assert.equal(m.reflectionAngle(i), i);
    assert.equal(m.surfaceAngle(i), 90 - i);
    assert.equal(m.between(i), 2 * i);
  }
});

test('vector reflection on a flat mirror keeps the angle and flips the normal component', () => {
  const n = { x: 0, y: -1 };
  [10, 35, 60, 80].forEach((deg) => {
    const d = { x: Math.sin(deg * Math.PI / 180), y: Math.cos(deg * Math.PI / 180) };
    const r = m.reflect(d, n);
    assert.ok(near(r.x, d.x) && near(r.y, -d.y));
    assert.ok(near(m.angleFromNormal(d, n, true), deg));
    assert.ok(near(m.angleFromNormal(r, n, false), deg));
  });
  const back = m.reflect({ x: 0, y: 1 }, n);   // straight in, straight back
  assert.ok(near(back.x, 0) && near(back.y, -1));
});

test('smooth mirror: a parallel beam stays parallel (specular)', () => {
  const rays = m.beam(m.flat(60, 580, 320), 30, [230, 260, 290, 320, 350], 320);
  assert.equal(rays.length, 5);
  assert.ok(m.spread(rays) < 1e-6);
});

test('bumpy surface: every ray still obeys the law at its own facet, yet the beam scatters (diffuse)', () => {
  const pts = m.bumpy(60, 580, 22, 4, 320, 5);
  const rays = m.beam(pts, 30, [230, 260, 290, 320, 350, 380, 410], 320);
  assert.equal(rays.length, 7);
  rays.forEach((r) => {
    assert.ok(near(r.i, r.r, 1e-6), 'i = r at the local normal');
    assert.ok(r.out.y < 0, 'reflected ray leaves the surface (goes up)');
  });
  assert.ok(m.spread(rays) > 15);
});

test('plane mirror image: extensions of reflected rays meet at one point, as far behind as the object is in front', () => {
  const mx = 420;
  [{ x: 300, y: 240 }, { x: 150, y: 200 }, { x: 390, y: 300 }].forEach((s) => {
    const im = m.image(s, mx);
    assert.equal(mx - s.x, im.x - mx);
    assert.equal(im.y, s.y);
    // three rays to arbitrary points on the mirror, reflected by the law
    const rays = [60, 150, 280].map((y) => m.viaMirror(s, mx, y));
    for (let a = 0; a < rays.length; a++) for (let b = a + 1; b < rays.length; b++) {
      const p = m.cross(rays[a].m, rays[a].out, rays[b].m, rays[b].out);
      assert.ok(near(p.x, im.x, 1e-6) && near(p.y, im.y, 1e-6));
    }
  });
});

test('the ray aimed at the image really reflects into the eye', () => {
  const mx = 420, s = { x: 280, y: 240 }, e = { x: 84, y: 96 };
  const v = m.viaMirror(s, mx, m.aimFor(s, e, mx));
  const toEye = { x: e.x - v.m.x, y: e.y - v.m.y }, l = Math.hypot(toEye.x, toEye.y);
  assert.ok(near(v.out.x, toEye.x / l) && near(v.out.y, toEye.y / l));
});

test('image size equals object size (tip and base map to the same height difference)', () => {
  const mx = 420, base = { x: 300, y: 330 }, tip = { x: 300, y: 240 };
  assert.equal(m.image(base, mx).y - m.image(tip, mx).y, base.y - tip.y);
});

/* Idea added 08/12/2026 (OpenSciEd 6.1 Light & Matter, idea only; see docs/spec-lop7/p7-reflection.md). */
test('corner-mirror apply question: placed after a-ambulance, one right answer, picture drawn at 45°', () => {
  const lesson = KL.lessons['p7-reflection'];
  assert.equal(lesson.version, 5);   // 10/12: anh AI
  const a = lesson.steps.apply.questions;
  const ids = a.map((q) => q.id);
  assert.equal(ids.length, 6);
  assert.deepEqual(Array.from(ids.slice(4)), ['a-reflect-type-sort', 'a-own'], 'added drag game and own-words question come last');
  assert.equal(ids[ids.indexOf('p7-ref-apply-corner-mirror') - 1], 'a-ambulance');
  ['a-full', 'a-ambulance', 'a-wet-road'].forEach((id) => assert.ok(ids.indexOf(id) >= 0, id));
  const q = a.find((x) => x.id === 'p7-ref-apply-corner-mirror');
  assert.equal(q.options.filter((o) => o.correct).length, 1);
  assert.ok(q.options[0].correct);
  const svg = q.figure.svg;
  assert.match(svg, /Minh hoạ/);
  assert.match(svg, /x1="240" y1="26" x2="310" y2="96"/, 'mirror from (240,26) to (310,96): dx = dy, exactly 45°');
  const sizes = [...svg.matchAll(/<text(?! class="en")[^>]*font-size="(\d+)"/g)].map((m) => +m[1]);
  assert.ok(sizes.length >= 3 && sizes.every((s) => s >= 18), 'label sizes ' + sizes);
  // reflect a ray going right off the 45° mirror: it must go straight down (turn 90°)
  const mdir = { x: Math.SQRT1_2, y: Math.SQRT1_2 }, d = { x: 1, y: 0 }, dot = d.x * mdir.x + d.y * mdir.y;
  const r = { x: 2 * dot * mdir.x - d.x, y: 2 * dot * mdir.y - d.y };
  assert.ok(Math.abs(r.x) < 1e-9 && Math.abs(r.y - 1) < 1e-9);
});
