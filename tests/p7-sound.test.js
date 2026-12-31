/* [Opus-B] Model of the sound widget (lessons/p7-sound/widgets.js): pure functions + membrane history. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const { KL } = load({ lessons: ['p7-sound'] });
const m = KL.widgets['p7-sound/air-row'].model;

function run(src, seconds, cfg) { for (let t = 0; t < seconds; t += 1 / 60) src.step(1 / 60, cfg); }

test('a particle repeats the membrane motion later: delay = distance / speed', () => {
  const src = m.Source();
  const cfg = { on: true, amp: 1, freq: 1 };
  run(src, 3, cfg);
  const d = 110;                         // 1 s of travel at the display speed
  assert.equal(m.delay(d), 1);
  // what a particle 110 px away does now, the membrane did 1 s ago
  assert.equal(m.displacement(src, d, 1), src.at(1).s);
  // before the wave arrives, far particles have not moved at all
  const fresh = m.Source(); run(fresh, 0.5, cfg);
  assert.equal(m.displacement(fresh, 300, 1), 0);
  assert.notEqual(m.displacement(fresh, 10, 1), 0);
});

test('particles only vibrate around home: displacement never exceeds the amplitude', () => {
  const src = m.Source();
  m.AMPS.forEach((a, ai) => {
    run(src, 2, { on: true, amp: ai, freq: 2 });
    for (let k = 0; k < 200; k++) assert.ok(Math.abs(src.at(k / 120).s) <= a.px + 1e-9);
  });
});

test('wave speed does not depend on amplitude or frequency (loud is not faster)', () => {
  const speeds = new Set();
  m.AMPS.forEach((a, ai) => m.FREQS.forEach((f, fi) => {
    const src = m.Source(); const cfg = { on: true, amp: ai, freq: fi };
    // time until a particle 220 px away first moves
    let t = 0; while (m.displacement(src, 220, 1) === 0 && t < 5) { src.step(1 / 120, cfg); t += 1 / 120; }
    speeds.add(Math.round(220 / t / 5) * 5);
  }));
  assert.equal(speeds.size, 1);
});

test('a change of amplitude reaches a far particle only after the travel time', () => {
  const src = m.Source();
  run(src, 4, { on: true, amp: 0, freq: 1 });
  run(src, 0.5, { on: true, amp: 2, freq: 1 });
  assert.equal(src.at(0).a, 2);           // membrane already swings widely
  assert.equal(src.at(m.delay(330)).a, 0);// 3 s away: still the old, small vibration
});

test('vacuum carries nothing', () => {
  const src = m.Source(); run(src, 3, { on: true, amp: 2, freq: 1 });
  assert.equal(m.displacement(src, 50, 0), 0);
});

test('higher frequency means shorter wavelength at the same speed', () => {
  assert.ok(m.wavelength(m.V_DISP, m.FREQS[2].disp) < m.wavelength(m.V_DISP, m.FREQS[0].disp));
  assert.equal(m.wavelength(340, 440).toFixed(2), '0.77');
  // displayed frequencies keep the same ratios as the real tones (octaves)
  assert.equal(m.FREQS[1].disp / m.FREQS[0].disp, m.FREQS[1].real / m.FREQS[0].real);
  assert.equal(m.FREQS[2].disp / m.FREQS[1].disp, m.FREQS[2].real / m.FREQS[1].real);
});

test('loudness: doubling the amplitude adds about 6 dB; human hearing about 20-20000 Hz', () => {
  assert.equal(m.decibels(1) - m.decibels(0), 6);
  assert.equal(m.decibels(2) - m.decibels(1), 6);
  assert.ok(m.audible(440) && m.audible(20) && m.audible(20000));
  assert.ok(!m.audible(10) && !m.audible(30000));
  m.FREQS.forEach((f) => assert.ok(m.audible(f.real)));
});

test('real speed of sound: about 340 m/s, thunder 3 s away is about 1 km', () => {
  assert.equal(m.V_AIR, 340);
  assert.ok(Math.abs(m.airTime(1020) - 3) < 1e-9);
});

test('drawing stays physical: neighbours never overtake each other', () => {
  m.AMPS.forEach((a) => m.FREQS.forEach((f) => assert.ok(m.strain(a.px, m.V_DISP, f.disp) < 0.7, a.id + '/' + f.id)));
});

/* Ideas added 07/12/2026 (OpenSciEd 8.2 Sound Waves, idea only; see docs/spec-lop7/p7-sound.md). */
const lesson = KL.lessons['p7-sound'];
const S = lesson.steps;
const checkQ = (id) => S.why.blocks.filter((b) => b.type === 'check').map((b) => b.question).find((q) => q.id === id);
const NEW = {
  'p7-snd-c-revise-model': checkQ('p7-snd-c-revise-model'),
  'p7-snd-whatif-water': S.practice.questions.find((q) => q.id === 'p7-snd-whatif-water'),
  'p7-snd-a-fish': S.apply.questions.find((q) => q.id === 'p7-snd-a-fish'),
};
const VI_MARKS = /[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ]/i;
function allBi(v, out) {
  if (!v || typeof v !== 'object') return out;
  if (typeof v.vi === 'string' && typeof v.en === 'string') { out.push(v); return out; }
  Object.keys(v).forEach((k) => { if (k !== 'svg') allBi(v[k], out); });
  return out;
}

test('new items exist in the right step and right place; old ids are untouched', () => {
  Object.keys(NEW).forEach((id) => assert.ok(NEW[id], id + ' missing'));
  const ids = S.why.blocks.map((b) => b.type === 'check' ? b.question.id : b.type + ':' + (b.kind || ''));
  assert.equal(ids[ids.indexOf('p7-snd-c-revise-model') - 1], 'callout:myth', 'revise-model check comes right after the "speaker blows air" myth');
  assert.equal(ids[ids.indexOf('p7-snd-c-revise-model') + 1], 'c-travel');
  assert.ok(S.why.blocks.length <= 14);
  const p = S.practice.questions.map((q) => q.id);
  assert.equal(p[p.indexOf('p7-snd-whatif-water') - 1], 'p-media');
  const a = S.apply.questions.map((q) => q.id);
  assert.equal(a[a.indexOf('p7-snd-a-fish') - 1], 'a-desk');
  ['p-wind', 'p-louder-faster', 'p-graphs', 'p-sort', 'p-bell', 'p-freq', 'p-media'].forEach((id) => assert.ok(p.indexOf(id) >= 0, id));
  ['a-thunder', 'a-desk', 'a-ears', 'a-whistle'].forEach((id) => assert.ok(a.indexOf(id) >= 0, id));
  assert.ok(checkQ('c-travel') && checkQ('c-loud-speed'));
  assert.equal(NEW['p7-snd-whatif-water'].kind, 'what-if');
});

test('new mcqs: exactly one right answer, every text bilingual, no Vietnamese marks in English', () => {
  Object.keys(NEW).forEach((id) => {
    const q = NEW[id];
    assert.equal(q.type, 'mcq');
    assert.equal(q.options.filter((o) => o.correct).length, 1, id);
    assert.ok(q.options.every((o) => o.feedback && o.feedback.vi && o.feedback.en), id + ' feedback');
    allBi(q, []).forEach((b) => {
      assert.ok(b.vi.trim() && b.en.trim(), id + ' empty text');
      assert.ok(!VI_MARKS.test(b.en), id + ' Vietnamese mark in en: ' + b.en);
    });
  });
});

test('new pictures: marked "Minh hoạ", labels at least size 18, physics as described', () => {
  Object.keys(NEW).forEach((id) => {
    const svg = NEW[id].figure.svg;
    assert.match(svg, /Minh hoạ/, id);
    const sizes = [...svg.matchAll(/<text class="vi"[^>]*font-size="(\d+)"/g)].map((m) => +m[1]);
    assert.ok(sizes.length >= 3 && sizes.every((s) => s >= 18), id + ' label sizes ' + sizes);
    assert.ok(!VI_MARKS.test(NEW[id].figure.alt.en));
  });
  const m = NEW['p7-snd-c-revise-model'];
  assert.match(m.prompt.vi, /âm trầm rất to/, 'keep the condition: low and very loud');
  assert.match(m.figure.svg, /Mô hình A/); assert.match(m.figure.svg, /Mô hình B/);
  assert.match(m.figure.svg, /stroke-dasharray="4 3"/, 'model B shows the flame swinging both ways (dashed ghosts)');
  const w = NEW['p7-snd-whatif-water'].figure.svg;
  assert.match(w, /Trong không khí/); assert.doesNotMatch(w, /Trên không khí/);
  assert.match(w, /Dưới nước/); assert.doesNotMatch(w, /nhỏ hơn|rõ hơn|quieter|louder/);
  assert.match(NEW['p7-snd-a-fish'].options[1].feedback.vi, /1 500 m\/s/, 'same water speed as the bar chart');
  assert.ok(JSON.stringify(lesson).indexOf('≈ 1 500 m/s') >= 0, 'the bar chart picMedium still says ≈ 1 500 m/s');
});

test('version bump and Rule 91 SVG layout (viewBox <= 400, font >= 18, no text overflow)', () => {
  const L = KL.lessons['p7-sound'];
  assert.equal(L.version, 6);
  function checkSvg(svg, label) {
    const vb = svg.match(/viewBox="([\d.-]+)\s+([\d.-]+)\s+([\d.-]+)\s+([\d.-]+)"/);
    assert.ok(vb, label + ': missing viewBox');
    const vbW = +vb[3];
    assert.ok(vbW <= 400, label + ': viewBox width ' + vbW + ' > 400');
    const rects = [...svg.matchAll(/<rect\b([^>]*)\/?>/g)].map((m) => {
      const a = m[1];
      return {
        x: +(a.match(/\bx="([\d.-]+)"/)?.[1] || 0),
        y: +(a.match(/\by="([\d.-]+)"/)?.[1] || 0),
        w: +(a.match(/\bwidth="([\d.-]+)"/)?.[1] || 0),
        h: +(a.match(/\bheight="([\d.-]+)"/)?.[1] || 0)
      };
    }).filter((r) => r.w > 0 && r.h > 0 && !(r.x === 0 && r.y === 0 && r.w >= vbW - 2));
    for (const m of svg.matchAll(/<text\b([^>]*)>([\s\S]*?)<\/text>/g)) {
      const a = m[1], txt = m[2].replace(/<[^>]+>/g, '').trim();
      if (!txt) continue;
      const fs = +(a.match(/font-size="([\d.]+)"/)?.[1] || 0);
      assert.ok(fs >= 18, label + ': font-size ' + fs + ' < 18 on "' + txt + '"');
      const x = +(a.match(/\bx="([\d.-]+)"/)?.[1] || 0);
      const y = +(a.match(/\by="([\d.-]+)"/)?.[1] || 0);
      const enc = rects.filter((r) => x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h + fs * 0.5)
        .sort((p, q) => p.w * p.h - q.w * q.h)[0];
      const box = enc || { x: 0, w: vbW };
      const boxW = box.w;
      const est = txt.length * 0.55 * fs;
      assert.ok(est < boxW - 16, label + ': text overflow est=' + est.toFixed(1) + ' >= ' + (boxW - 16) + ' "' + txt + '"');
      const anchor = a.match(/text-anchor="(start|middle|end)"/)?.[1] || 'start';
      const L = anchor === 'middle' ? x - est / 2 : anchor === 'end' ? x - est : x;
      const R = L + est;
      assert.ok(L >= box.x + 8 && R <= box.x + box.w - 8, label + ': text off its box L=' + L.toFixed(1) + ' R=' + R.toFixed(1) + ' allowed [' + (box.x + 8) + ', ' + (box.x + box.w - 8) + '] "' + txt + '"');
    }
  }
  const svgs = [];
  (function walk(o, p) {
    if (!o || typeof o !== 'object') return;
    if (typeof o.svg === 'string') svgs.push({ p, svg: o.svg });
    for (const [k, v] of Object.entries(o)) if (k !== 'svg') walk(v, p ? p + '.' + k : k);
  })(L, '');
  assert.ok(svgs.length > 0, 'lesson must have SVGs');
  svgs.forEach(({ p, svg }) => checkSvg(svg, p));
  assert.throws(() => checkSvg('<svg viewBox="0 0 400 100"><rect x="10" y="10" width="120" height="60"/><text x="70" y="45" font-size="18">Text qua dai cho hop 120 px</text></svg>', 'neg'));
  // off-centre middle-anchored line: narrow enough for the box, but its right end sticks out of it
  assert.throws(() => checkSvg('<svg viewBox="0 0 400 100"><rect x="10" y="10" width="200" height="60"/><text x="190" y="45" text-anchor="middle" font-size="18">Off centre line</text></svg>', 'neg-offcentre'));
  assert.doesNotThrow(() => checkSvg('<svg viewBox="0 0 400 100"><rect x="10" y="10" width="200" height="60"/><text x="110" y="45" text-anchor="middle" font-size="18">Off centre line</text></svg>', 'pos-centred'));
  // no box: the viewBox is the box, so an end-anchored line too close to the left edge fails
  assert.throws(() => checkSvg('<svg viewBox="0 0 400 100"><text x="100" y="45" text-anchor="end" font-size="18">Too far left line</text></svg>', 'neg-vb'));
});
