/* [Sonnet-C] Pure model behind s3-day-night/spin-earth: turning angle -> local hour -> day or night.
 * Geometry: seen from above the North Pole, Sun on the left (180 degrees), Earth turns counter-clockwise (west to east).
 */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const { KL } = load({ lessons: ['s3-day-night'] });
const m = KL.widgets['s3-day-night/spin-earth'].model;
const near = (a, b, eps = 1e-9) => assert.ok(Math.abs(a - b) < eps, a + ' vs ' + b);

test('start: "me" faces the Sun (noon), the friend is on the far side (midnight)', () => {
  near(m.hour(0, 'me'), 12); near(m.hour(0, 'friend'), 0);
  assert.equal(m.phase(m.hour(0, 'me')), 'noon'); assert.equal(m.phase(m.hour(0, 'friend')), 'midnight');
});

test('one full turn (360 degrees) is 24 hours; 15 degrees is one hour', () => {
  near(m.mod(m.hour(15, 'me') - m.hour(0, 'me'), 24), 1);
  near(m.hour(360, 'me'), m.hour(0, 'me'));
  for (let t = 0; t < 360; t += 7) near(m.mod(m.hour(t + 15, 'me') - m.hour(t, 'me'), 24), 1);
});

test('Earth turns west to east: counter-clockwise, so time moves forward as theta grows; sunrise is at the TOP edge, sunset at the BOTTOM edge', () => {
  // position angle (maths, 90 = up = top of the picture)
  near(m.position(m.thetaForHour(6), 'me'), 90);   // sunrise at the top rim
  near(m.position(m.thetaForHour(18), 'me'), 270); // sunset at the bottom rim
  // just after sunrise the spot is inside the lit half (left of the terminator), just before it is in the dark half
  assert.ok(m.isDay(m.hour(m.thetaForHour(6) + 5, 'me')));
  assert.ok(!m.isDay(m.hour(m.thetaForHour(6) - 5, 'me')));
  // a point at angle phi is lit exactly when cos(phi - 180deg) > 0 (it faces the Sun on the left)
  for (let t = 0; t < 360; t += 3) {
    const phi = m.position(t, 'me') * Math.PI / 180, lit = Math.cos(phi - Math.PI) > 1e-9;
    if (Math.abs(Math.cos(phi - Math.PI)) > 1e-6) assert.equal(m.isDay(m.hour(t, 'me')), lit, 'theta ' + t);
  }
});

test('the friend is exactly 12 hours away, so the two NEVER both see the Sun', () => {
  for (let t = 0; t < 360; t += 0.5) {
    near(m.mod(m.hour(t, 'friend') - m.hour(t, 'me'), 24), 12, 1e-6);
    assert.equal(m.bothSeeSun(t), false, 'theta ' + t);
    // and when one is in daylight the other is in the dark
    if (m.isDay(m.hour(t, 'me'))) assert.equal(m.isDay(m.hour(t, 'friend')), false);
    if (m.isDay(m.hour(t, 'friend'))) assert.equal(m.isDay(m.hour(t, 'me')), false);
  }
});

test('thetaForHour is the inverse of hour for "me"', () => {
  [0, 3, 6, 9, 12, 15, 18, 21, 23.5].forEach((hh) => near(m.hour(m.thetaForHour(hh), 'me'), hh % 24, 1e-9));
  near(m.thetaForHour(12), 0); near(m.thetaForHour(0), 180); near(m.thetaForHour(18), 90); near(m.thetaForHour(6), 270);
});

test('phases cover the whole day with the right names', () => {
  const names = { 6: 'sunrise', 8: 'morning', 12: 'noon', 15: 'afternoon', 18: 'sunset', 20: 'evening', 0: 'midnight', 3: 'night' };
  Object.keys(names).forEach((hh) => assert.equal(m.phase(+hh), names[hh], 'hour ' + hh));
  for (let hh = 0; hh < 24; hh += 0.25) assert.ok(m.PHASES[m.phase(hh)], 'hour ' + hh);
});

test('sky brightness: full at noon, zero at midnight, smooth in between; the Sun is drawn only by day, higher at noon', () => {
  near(m.brightness(12), 1); near(m.brightness(0), 0);
  assert.ok(m.brightness(6) > 0 && m.brightness(6) < 1);
  assert.equal(m.sunInSky(0), null); assert.equal(m.sunInSky(3), null); assert.equal(m.sunInSky(20), null);
  near(m.sunInSky(12).height, 1); near(m.sunInSky(12).t, 0.5);
  assert.ok(m.sunInSky(7).t < m.sunInSky(12).t && m.sunInSky(12).t < m.sunInSky(17).t, 'the Sun moves east -> west during the day');
  assert.ok(m.sunInSky(7).height < 1 && m.sunInSky(17).height < 1);
});

test('delta is the shortest signed turn and clock formats hh:mm', () => {
  assert.equal(m.delta(350, 10), 20); assert.equal(m.delta(10, 350), -20); assert.equal(Math.abs(m.delta(0, 180)), 180);
  assert.equal(m.clock(12), '12:00'); assert.equal(m.clock(0), '00:00'); assert.equal(m.clock(6.5), '06:30'); assert.equal(m.clock(23.999), '00:00');
});

test('task ids match the lesson', () => {
  assert.deepEqual([...KL.lessons['s3-day-night'].steps.explore.tasks.map((t) => t.id)], ['sunrise', 'midnight', 'turn', 'both', 'torch']);
});

test('s3-day-night: version is 11 and Rule 91 SVG text fits boxes using text-anchor edges (with negative self-tests)', () => {
  const L = KL.lessons['s3-day-night'];
  assert.equal(L.version, 11);

  function checkSvgRule91(svg, label) {
    const vb = svg.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/);
    const vbw = vb ? Number(vb[1]) : 400;
    const vbh = vb ? Number(vb[2]) : 220;
    const rects = [{ x: 0, y: 0, w: vbw, h: vbh }];
    const rectRe = /<rect\b([^>]*?)\/?>/g;
    let rm;
    while ((rm = rectRe.exec(svg)) !== null) {
      const attrs = rm[1];
      const get = (k) => { const mm = attrs.match(new RegExp('\\s' + k + '="([\\d.-]+)"')); return mm ? Number(mm[1]) : null; };
      const rx = get('x') || 0, ry = get('y') || 0, rw = get('width'), rh = get('height');
      if (rw && rh && rw >= 60 && rh >= 24) rects.push({ x: rx, y: ry, w: rw, h: rh });
    }
    const textRe = /<text\b([^>]*)>([^<]*)<\/text>/g;
    let tm;
    const errs = [];
    while ((tm = textRe.exec(svg)) !== null) {
      const attrs = tm[1], txt = tm[2].trim();
      if (!txt) continue;
      const getNum = (k) => { const mm = attrs.match(new RegExp('\\s' + k + '="([\\d.-]+)"')); return mm ? Number(mm[1]) : null; };
      const getStr = (k) => { const mm = attrs.match(new RegExp('\\s' + k + '="([^"]+)"')); return mm ? mm[1] : ''; };
      const x = getNum('x'), y = getNum('y'), fs = getNum('font-size');
      if (x == null || y == null || fs == null) continue;
      const cls = getStr('class');
      const anchor = getStr('text-anchor') || 'start';
      if (fs < 18) errs.push(label + ': font-size ' + fs + ' < 18 for "' + txt + '"');
      const factor = 1; // EN font-size in the SVG is already the shrunk one
      const estW = txt.length * 0.55 * fs * factor;
      let left = x, right = x + estW;
      if (anchor === 'middle') { left = x - estW / 2; right = x + estW / 2; }
      else if (anchor === 'end') { left = x - estW; right = x; }
      // Find smallest enclosing rect containing (x, y)
      let box = rects[0];
      for (const r of rects) {
        if (x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h + 12) {
          if (r.w * r.h < box.w * box.h) box = r;
        }
      }
      if (left < box.x + 8 || right > box.x + box.w - 8) {
        errs.push(label + ': "' + txt + '" (' + anchor + ', fs=' + fs + ', estW=' + estW.toFixed(1) + ') edges [' + left.toFixed(1) + ', ' + right.toFixed(1) + '] outside [' + (box.x + 8) + ', ' + (box.x + box.w - 8) + ']');
      }
    }
    return errs;
  }

  // Negative self-test 1: overflowing width
  const badWide = '<svg viewBox="0 0 400 120"><rect x="10" y="10" width="120" height="80"/><text x="70" y="55" text-anchor="middle" font-size="22">Chữ rất dài tràn khung</text></svg>';
  assert.ok(checkSvgRule91(badWide, 'badWide').length > 0, 'must catch overflowing text');

  // Negative self-test 2: off-center middle-anchored text that fits box width but overflows left edge
  const badOffCenter = '<svg viewBox="0 0 400 120"><rect x="10" y="10" width="220" height="80"/><text x="42" y="55" text-anchor="middle" font-size="22">Lệch trái rồi</text></svg>';
  assert.ok(checkSvgRule91(badOffCenter, 'badOffCenter').length > 0, 'must catch off-center middle-anchored text');

  // Walk all SVGs in lesson
  const allErrs = [];
  (function walk(v, trail) {
    if (!v || typeof v !== 'object') return;
    if (typeof v.svg === 'string') allErrs.push(...checkSvgRule91(v.svg, trail));
    for (const [k, ch] of Object.entries(v)) walk(ch, trail + '.' + k);
  })(L, 's3-day-night');
  assert.deepEqual(allErrs, [], allErrs.join('\n'));
});
