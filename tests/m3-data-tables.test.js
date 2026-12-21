'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const { KL } = load({ lessons: ['m3-data-tables'] });
const model = KL.widgets['m3-data-tables/fruit-table'].model;

test('reads the intersection of one fruit row and one time column', () => {
  assert.equal(model.read('apple', 0), 4);
  assert.equal(model.read('apple', 1), 2);
  assert.equal(model.read('banana', 0), 2);
  assert.equal(model.read('banana', 1), 5);
});

test('adds each fruit once within the selected time column', () => {
  assert.equal(model.total(0), 9);
  assert.equal(model.total(1), 10);
});

test('preserves equal numbers in different cells and independent totals', () => {
  assert.equal(model.read('apple', 1), model.read('banana', 0));
  assert.equal(model.read('orange', 0), model.read('orange', 1));
  assert.notEqual(model.total(0), model.total(1));
});

test('tally trays repeat the table columns, so counting by tally gives the same numbers', () => {
  const fruits = ['apple', 'banana', 'orange'];
  for (const time of [0, 1]) {
    fruits.forEach((f) => assert.equal(model.trayCount(time, f), model.read(f, time)));
    assert.equal(model.TRAYS[time].length, model.total(time));
  }
});

test('tally marks: four bars and a crossing mark make a group of five', () => {
  assert.deepEqual({ ...model.tallyMarks(4) }, { fives: 0, ones: 4 });
  assert.deepEqual({ ...model.tallyMarks(5) }, { fives: 1, ones: 0 });
  assert.deepEqual({ ...model.tallyMarks(7) }, { fives: 1, ones: 2 });
  assert.deepEqual({ ...model.tallyMarks(17) }, { fives: 3, ones: 2 });
});

test('the whole afternoon has more fruit than the morning although apples are fewer', () => {
  assert.ok(model.read('apple', 0) > model.read('apple', 1));
  assert.ok(model.total(1) > model.total(0));
});

/* Ideas added 08/12/2026 (IM K-5 grade 3, idea only; see docs/spec-lop3/m3-data-tables.md). */
test('open-source batch 2: new poll row', () => {
  const L = KL.lessons['m3-data-tables'];
  assert.equal(L.version, 10);
  assert.equal(L.steps.practice.questions.length, 8);
  const a = L.steps.apply.questions.map((x) => x.id);
  assert.equal(a.length, 6);   // + the own-words question (type 'open') added last
  assert.equal(a[5], 'a-own');
  assert.equal(a[a.indexOf('m3-dt-whatif-new-row') - 1], 'a-pick');
  ['a-pick', 'a-diff', 'a-total', 'a-limit'].forEach((id) => assert.ok(a.includes(id), id));
  const q = L.steps.apply.questions.find((x) => x.id === 'm3-dt-whatif-new-row');
  assert.equal(q.kind, 'what-if');
  assert.equal(q.options.filter((o) => o.correct).length, 1);
  assert.match(q.options.find((o) => o.correct).text.vi, /^Xôi/);
  const votes = [7, 5, 3, 5, 8];
  assert.equal(Math.max(...votes), 8);
  const svg = q.figure.svg;
  [['Phở', 7], ['Cơm tấm', 5], ['Bún riêu', 3], ['Hủ tiếu', 5], ['Xôi', 8]].forEach(([n, v]) => {
    assert.ok(svg.includes('>' + n + '<'), n);
  });
  assert.equal((svg.match(/>(\d)</g) || []).map((x) => +x[1]).join(','), votes.join(','));
  const sizes = [...svg.matchAll(/<text(?! class="en")[^>]*font-size="(\d+)"/g)].map((x) => +x[1]);
  assert.ok(sizes.length >= 12 && sizes.every((s) => s >= 22), 'sizes ' + sizes);
});

test('m3-data-tables: version 10 and SVG text fits enclosing boxes (Rule 91)', () => {
  const L = KL.lessons['m3-data-tables'];
  assert.equal(L.version, 10, 'version should be 10');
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
  })(L);
  for (const s of svgs) {
    const bad = checkSvg(s);
    assert.deepEqual(bad, [], 'SVG text overflow detected: ' + JSON.stringify(bad));
  }
});
