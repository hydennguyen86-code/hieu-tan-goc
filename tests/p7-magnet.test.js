'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const { KL, run } = load();
run('lessons/p7-magnet/widgets.js');
const model = KL.widgets['p7-magnet/lab'].model;
const earth = KL.widgets['p7-magnet/earth'].model;

test('magnet force arrows are equal and opposite and distinguish attraction from repulsion', () => {
  const attracted = model.forcePair(false, 126);
  const repelled = model.forcePair(true, 126);
  assert.ok(attracted.left > 0);
  assert.ok(repelled.left < 0);
  assert.equal(attracted.right, -attracted.left);
  assert.equal(repelled.right, -repelled.left);
});

test('bringing either pair of facing poles closer increases the displayed force', () => {
  for (const same of [true, false]) {
    assert.ok(Math.abs(model.forcePair(same, 60).left) > Math.abs(model.forcePair(same, 126).left));
    assert.ok(Math.abs(model.forcePair(same, 126).left) > Math.abs(model.forcePair(same, 170).left));
  }
});

test('bar field changes direction between an axial point and a point above the centre', () => {
  const east = model.fieldAt(505, 160, false);
  const above = model.fieldAt(320, 68, false);
  assert.ok(east.x > 0);
  assert.ok(above.x < 0);
  assert.ok(Math.abs(east.y) < 1e-12 && Math.abs(above.y) < 1e-12);
});

test('reversing the magnet reverses both components of its field', () => {
  for (const [x, y] of [[135, 160], [320, 68], [430, 245]]) {
    const before = model.fieldAt(x, y, false);
    const after = model.fieldAt(x, y, true);
    assert.ok(Math.abs(before.x + after.x) < 1e-12);
    assert.ok(Math.abs(before.y + after.y) < 1e-12);
  }
});

test('compass N end: away from the bar beyond N, towards S above the middle (Earth ignored)', () => {
  assert.ok(Math.abs(model.needleAngle(505, 160, false, false)) < 1e-6);            // pointing right
  assert.ok(Math.abs(Math.abs(model.needleAngle(320, 68, false, false)) - 180) < 1e-6); // pointing left
  assert.ok(Math.abs(model.needleAngle(505, 160, true, false) - 180) < 1e-6 || Math.abs(model.needleAngle(505, 160, true, false) + 180) < 1e-6);
});

test('far from the bar the needle goes back to north (up the page) once Earth\'s field is on', () => {
  const near = model.needleAngle(430, 160, false, true);
  const far = model.needleAngle(600, 30, false, true);
  assert.ok(Math.abs(far + 90) < 20, 'far needle within 20 degrees of north: ' + far);
  assert.ok(Math.abs(near + 90) > 60, 'near the pole the bar wins: ' + near);
  assert.ok(model.barStrength(600, 30) < model.barStrength(430, 160));
});

test('field lines leave the N pole and finish at the S pole or leave the picture; none start inside the bar', () => {
  const lines = model.fieldLines(false);
  assert.ok(lines.length >= 8);
  let closed = 0;
  for (const pts of lines) {
    const first = pts[0], last = pts[pts.length - 1];
    assert.ok(Math.hypot(first.x - 390, first.y - 160) < 8 || first.x <= 4 || first.y <= 4 || first.x >= 636 || first.y >= 316);
    if (Math.hypot(last.x - 250, last.y - 160) < 8) closed++;
    pts.forEach((p) => assert.ok(!(p.x > 258 && p.x < 382 && p.y > 140 && p.y < 180), 'line enters the bar'));
  }
  assert.ok(closed >= 4, 'at least four lines close on the S pole');
});

test('flipping the magnet makes the lines leave the other end', () => {
  const lines = model.fieldLines(true);
  const ends = lines.filter((p) => Math.hypot(p[0].x - 250, p[0].y - 160) < 8);
  assert.ok(ends.length >= 5);
});

test('lines are denser near a pole: the field index falls with distance', () => {
  assert.ok(model.barStrength(420, 160) > model.barStrength(505, 160));
  assert.ok(model.barStrength(505, 160) > model.barStrength(600, 160));
});

test('iron filings: random, rough, then aligned with the field', () => {
  const field = Math.atan2(model.fieldAt(430, 100, false).y, model.fieldAt(430, 100, false).x) * 180 / Math.PI;
  assert.equal(model.filingAngle(430, 100, false, 2, 5), field);
  assert.ok(Math.abs(model.filingAngle(430, 100, false, 1, 5) - field) <= 35 + 1e-9);
  assert.notEqual(model.filingAngle(430, 100, false, 0, 5), model.filingAngle(430, 100, false, 0, 6));
});

test('heading words cover the compass directions', () => {
  assert.equal(model.headingWord(0).vi, 'sang phải');
  assert.equal(model.headingWord(180).vi, 'sang trái');
  assert.equal(model.headingWord(-90).vi, 'lên trên');
  assert.equal(model.headingWord(90).vi, 'xuống dưới');
});

test('materials: steel and iron things are attracted, aluminium, copper, plastic and wood are not', () => {
  const mat = KL.widgets['p7-magnet/materials'].model.objects;
  const by = Object.fromEntries(mat.map((o) => [o.id, o.magnetic]));
  assert.equal(by.clip, true); assert.equal(by.nail, true); assert.equal(by['can-food'], true);
  assert.equal(by['can-soda'], false); assert.equal(by.foil, false); assert.equal(by.wire, false); assert.equal(by.ruler, false); assert.equal(by.stick, false);
});

test('Earth as a dipole: N end points north at the equator, into the ground in the north, out of it in the south', () => {
  const eq = earth.dipoleNeedle(0);
  assert.ok(Math.abs(eq.x) < 1e-9 && eq.y > 0.999);
  const outward = (lat) => { const a = lat * Math.PI / 180, d = earth.dipoleNeedle(lat); return d.x * Math.cos(a) + d.y * Math.sin(a); };
  assert.ok(outward(80) < -0.5);                                 // north: needle dives into the ground
  assert.ok(outward(-60) > 0.5);                                 // south: needle rises out of the ground
  assert.ok(Math.abs(outward(0)) < 1e-9);
  assert.equal(earth.dip(0), 0);
  assert.ok(earth.dip(80) > 60);
  assert.ok(earth.dip(-40) < 0);
});

test('lesson validates and keeps the review-set question ids as mcq', () => {
  const r = load({ lessons: ['p7-magnet'] });
  const lesson = r.KL.lessons['p7-magnet'];
  assert.equal(lesson.version, 5);
  assert.equal(JSON.stringify(r.KL.validate.lesson(lesson)), '[]');
  const all = lesson.steps.practice.questions.concat(lesson.steps.apply.questions);
  for (const id of ['p-two-s', 'p-distance', 'p-compass-end']) {
    const q = all.find((x) => x.id === id);
    assert.ok(q, id + ' exists');
    assert.equal(q.type, 'mcq');
  }
  const ids = lesson.steps.explore.tasks.map((t) => t.id).sort();
  assert.equal(JSON.stringify(ids), JSON.stringify(['distance', 'far', 'filings', 'poles', 'probe']));
});

/* Luật 91 (NC-NEON-20): kiểm tra cỡ chữ >= 18px, biên chữ theo text-anchor trong khung và negative self-test. */
/* Walks the tags with a transform stack, so text and boxes inside nested <g transform> are measured in viewBox units. */
function checkSvgTextBounds(svg) {
  const vb = svg.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/);
  const W = vb ? +vb[1] : 400, H = vb ? +vb[2] : 220;
  const errs = [];
  if (W > 400) errs.push(`viewBox width ${W} > 400`);
  const mul = (m, n) => [m[0] * n[0] + m[2] * n[1], m[1] * n[0] + m[3] * n[1], m[0] * n[2] + m[2] * n[3], m[1] * n[2] + m[3] * n[3],
    m[0] * n[4] + m[2] * n[5] + m[4], m[1] * n[4] + m[3] * n[5] + m[5]];
  const parse = (str) => [...(str || '').matchAll(/(\w+)\(([^)]*)\)/g)].reduce((m, f) => {
    const v = f[2].trim().split(/[\s,]+/).map(Number);
    if (f[1] === 'translate') return mul(m, [1, 0, 0, 1, v[0], v[1] || 0]);
    if (f[1] === 'scale') return mul(m, [v[0], 0, 0, v.length > 1 ? v[1] : v[0], 0, 0]);
    if (f[1] === 'matrix') return mul(m, v);
    if (f[1] === 'rotate') {
      const c = Math.cos(v[0] * Math.PI / 180), s = Math.sin(v[0] * Math.PI / 180), x = v[1] || 0, y = v[2] || 0;
      return mul(mul(mul(m, [1, 0, 0, 1, x, y]), [c, s, -s, c, 0, 0]), [1, 0, 0, 1, -x, -y]);
    }
    throw new Error('unknown transform ' + f[1]);
  }, [1, 0, 0, 1, 0, 0]);
  const at = (m, x, y) => [m[0] * x + m[2] * y + m[4], m[1] * x + m[3] * y + m[5]];
  const extent = (m, x0, x1, y0, y1) => {
    const ps = [at(m, x0, y0), at(m, x1, y0), at(m, x0, y1), at(m, x1, y1)], xs = ps.map((q) => q[0]), ys = ps.map((q) => q[1]);
    return { x: Math.min(...xs), y: Math.min(...ys), w: Math.max(...xs) - Math.min(...xs), h: Math.max(...ys) - Math.min(...ys) };
  };
  const rects = [], texts = [], stack = [[1, 0, 0, 1, 0, 0]];
  for (const m of svg.matchAll(/<text\b([^>]*)>([\s\S]*?)<\/text>|<g\b([^>]*)>|<\/g>|<rect\b([^>]*?)\/?>/g)) {
    const top = stack[stack.length - 1];
    if (m[0] === '</g>') { stack.pop(); continue; }
    const a = {}; for (const r of (m[1] || m[3] || m[4] || '').matchAll(/([\w:-]+)="([^"]*)"/g)) a[r[1]] = r[2];
    const own = mul(top, parse(a.transform));
    if (m[0].startsWith('<g')) { if (!/\/>$/.test(m[0])) stack.push(own); continue; }
    if (m[0].startsWith('<rect')) {
      const x = +(a.x || 0), y = +(a.y || 0), w = +(a.width || 0), h = +(a.height || 0);
      if (w > 0 && h > 0) rects.push(extent(own, x, x + w, y, y + h));
      continue;
    }
    // One entry per <tspan> line, or the whole text
    const spans = [...m[2].matchAll(/<tspan\b[^>]*>([\s\S]*?)<\/tspan>/g)].map((q) => q[1]);
    for (const raw of spans.length ? spans : [m[2]]) {
      const txt = raw.replace(/<[^>]+>/g, '').replace(/&gt;/g, '>').replace(/&lt;/g, '<').replace(/&amp;/g, '&').trim();
      if (txt) texts.push({ txt, a, m: own });
    }
  }
  assert.equal(stack.length, 1, 'balanced <g> tags');
  const boxes = rects.filter((r) => !(r.x <= 0 && r.y <= 0 && r.w >= W - 2 && r.h >= H - 2));
  for (const { txt, a, m } of texts) {
    const raw = +(a['font-size'] || 0), fs = raw * Math.hypot(m[2], m[3]);
    const isEn = a.class === 'en', min = isEn ? 14 : 18;
    if (fs < min - 1e-6) errs.push(`${isEn ? 'en ' : ''}font-size ${fs.toFixed(1)} < ${min}: "${txt}"`);
    const x = +(a.x || 0), y = +(a.y || 0), anchor = a['text-anchor'] || 'start', estW = txt.length * raw * 0.55;
    const x0 = anchor === 'middle' ? x - estW / 2 : anchor === 'end' ? x - estW : x;
    const line = extent(m, x0, x0 + estW, y, y), left = line.x, right = line.x + line.w, [px, py] = at(m, x, y);
    if (left < 2 || right > W - 2) errs.push(`canvas overflow [${left.toFixed(1)}, ${right.toFixed(1)}] vs [2, ${W - 2}]: "${txt}"`);
    const enclosing = boxes.filter((r) => px >= r.x && px <= r.x + r.w && py >= r.y && py <= r.y + r.h)
      .sort((p, q) => p.w * p.h - q.w * q.h)[0];
    if (enclosing && enclosing.w >= 40 && (left < enclosing.x + 8 || right > enclosing.x + enclosing.w - 8)) {
      errs.push(`box overflow [${left.toFixed(1)}, ${right.toFixed(1)}] vs [${(enclosing.x + 8).toFixed(1)}, ${(enclosing.x + enclosing.w - 8).toFixed(1)}]: "${txt}"`);
    }
  }
  return errs;
}

test('Luật 91: mọi chữ SVG >= 18px, nằm gọn trong khung theo text-anchor và negative self-test bắt lỗi tràn/lệch', () => {
  const L = load({ lessons: ['p7-magnet'] }).KL.lessons['p7-magnet'];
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
  // Negative self-tests 3-6: wide frame, canvas edge, and text inside (nested) <g transform>
  const wrap = (inner, w) => `<svg viewBox="0 0 ${w || 400} 220">${inner}</svg>`;
  assert.ok(checkSvgTextBounds(wrap('', 640)).some((e) => e.includes('viewBox width')), 'must catch a frame wider than 400');
  assert.ok(checkSvgTextBounds(wrap('<text x="1" y="70" font-size="18">Bìa</text>')).some((e) => e.includes('canvas overflow')), 'must catch text closer than 2 to the edge');
  assert.ok(checkSvgTextBounds(wrap('<g transform="translate(300 0)"><g class="bi-svg"><text x="60" y="70" font-size="18">Nam châm</text></g></g>')).some((e) => e.includes('canvas overflow')), 'must measure text inside a nested group');
  assert.ok(checkSvgTextBounds(wrap('<g transform="scale(0.72)"><g></g><text x="60" y="70" font-size="18">N</text></g>')).some((e) => e.includes('font-size 13.0')), 'must see the scaled font size');
  assert.deepEqual(checkSvgTextBounds(wrap('<g transform="translate(100 0)"><text x="60" y="70" font-size="18">N</text></g>')), []);
});
