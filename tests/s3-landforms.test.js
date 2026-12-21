'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const { KL } = load({ lessons: ['s3-landforms'] });
const lesson = KL.lessons['s3-landforms'];
const steps = lesson.steps;
const model = KL.widgets['s3-landforms/surface-lab'].model;

test('terrain profiles show a higher mountain, a rounded hill, and a high flat plateau', () => {
  const { mountain, hill, plain, plateau } = model.profiles;
  assert.ok(mountain.top < hill.top && hill.top < plain.top);
  assert.ok(plateau.top < plain.top);
  assert.equal(mountain.flat, false);
  assert.equal(hill.flat, false);
  assert.equal(plain.flat, true);
  assert.equal(plateau.flat, true);
  const peak = Math.min(...[...mountain.path.matchAll(/L\d+ (\d+)/g)].map((m) => Number(m[1])));
  assert.equal(peak, mountain.top);
  assert.match(hill.path, /C.+/);
  assert.match(plateau.path, new RegExp('L\\d+ ' + plateau.top + ' H\\d+'));
});

test('water drawings distinguish a channel, an enclosed lake, and an open coast', () => {
  assert.equal(model.waters.river.flowing, true);
  assert.equal(model.waters.lake.enclosed, true);
  assert.equal(model.waters.sea.openSea, true);
  assert.match(model.draw.water('river'), /data-part="water"[^>]*fill="none"/);
  assert.match(model.draw.water('lake'), /data-part="water"[^>]*Z" fill="#0284c7"/);
  assert.match(model.draw.water('sea'), /data-part="water"[^>]*H400 V0Z"/);
});

test('map has six continent groups and the ocean bar independently measures 71 percent', () => {
  assert.deepEqual([...model.draw.world().matchAll(/data-continent="([^"]+)"/g)].map((m) => m[1]).sort(),
    ['africa', 'americas', 'antarctica', 'asia', 'europe', 'oceania']);
  assert.ok(Math.abs(model.oceanShare(100) - 71) < 1e-9);
  const whole = Number(model.draw.shareBar().match(/<rect x="35" y="229" width="([^"]+)"/)[1]);
  const water = Number(model.draw.shareBar().match(/data-part="ocean-share" x="35" y="229" width="([^"]+)"/)[1]);
  assert.ok(Math.abs(water / whole - .71) < 1e-9);
  assert.ok(whole - water < water);
});

test('landforms lesson is bilingual and answer keys match the concepts and diagrams', () => {
  assert.deepEqual(Array.from(KL.validate.lesson(lesson)), []);
  assert.equal(steps.hook.options[steps.hook.answer].text.vi, 'Đại dương');
  const answers = {
    'c-flat': 'Cao nguyên',
    'p-area': 'Đại dương rộng hơn',
    'p-hill': 'Đồi',
    'p-flat': 'Độ cao của mặt đất',
    'p-flow': 'Sông',
    'a-lake': 'Hồ',
    'a-asia': 'Châu Á'
  };
  const qs = [...steps.why.blocks.filter((b) => b.type === 'check').map((b) => b.question),
    ...steps.practice.questions, ...steps.apply.questions].filter((q) => !['open', 'classify', 'order'].includes(q.type));
  assert.equal(qs.length, Object.keys(answers).length);
  assert.doesNotMatch(qs.find((q) => q.id === 'p-hill').figure.svg, /<text/);
  for (const question of qs) {
    const correct = question.options.filter((option) => option.correct);
    assert.equal(correct.length, 1, question.id);
    assert.equal(correct[0].text.vi, answers[question.id], question.id);
  }
});

test('s3-landforms: version >= 6 and SVG text fits enclosing boxes (Rule 91)', () => {
  assert.ok(lesson.version >= 6, 'version should be bumped to >= 6');
  function attr(tag, k) {
    const m = tag.match(new RegExp(k + '="([\\d.]+)"'));
    return m ? Number(m[1]) : null;
  }
  function checkSvg(svg) {
    const rects = [];
    const rr = /<rect\b[^>]*>/g;
    let rm;
    while ((rm = rr.exec(svg))) {
      const x = attr(rm[0], 'x') || 0, y = attr(rm[0], 'y') || 0;
      const w = attr(rm[0], 'width'), h = attr(rm[0], 'height');
      if (w && h) rects.push({ x, y, w, h });
    }
    const overflows = [];
    const tr = /<text\b([^>]*)>([\s\S]*?)<\/text>/g;
    let tm;
    while ((tm = tr.exec(svg))) {
      const attrs = tm[1];
      const txt = tm[2].replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').trim();
      if (!txt) continue;
      const x = attr(attrs, 'x'), y = attr(attrs, 'y'), fs = attr(attrs, 'font-size') || 18;
      const isEn = /class="[^"]*\ben\b/.test(attrs);
      if (x == null || y == null) continue;
      const enc = rects.filter((r) => x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h && r.w < 395);
      if (!enc.length) continue;
      enc.sort((a, b) => (a.w * a.h) - (b.w * b.h));
      const box = enc[0];
      const est = txt.length * 0.55 * fs * (isEn ? 0.8 : 1);
      if (est >= box.w - 16) overflows.push({ txt, est, lim: box.w - 16 });
    }
    return overflows;
  }
  const synth = '<svg viewBox="0 0 400 200"><rect x="10" y="10" width="80" height="60"/><text x="50" y="45" font-size="20">Overflowing label</text></svg>';
  assert.ok(checkSvg(synth).length > 0, 'negative self-test must catch overflowing SVG text');

  const svgs = [];
  (function walk(v) {
    if (!v) return;
    if (typeof v === 'string' && v.includes('<svg')) svgs.push(v);
    else if (Array.isArray(v)) v.forEach(walk);
    else if (typeof v === 'object') Object.keys(v).forEach((k) => walk(v[k]));
  })(lesson);
  for (const s of svgs) {
    const bad = checkSvg(s);
    assert.deepEqual(bad, [], 'SVG text overflow detected: ' + JSON.stringify(bad));
  }
});
