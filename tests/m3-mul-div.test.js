/* [Sonnet-B] Pure model of the m3-mul-div share-lab widget. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const { KL } = load({ lessons: ['m3-mul-div'] });
const m = KL.widgets['m3-mul-div/share-lab'].model;

test('divide: a = b x q + r with 0 <= r < b for every a <= 50 and b in 2..9', () => {
  for (let a = 0; a <= 50; a++) for (let b = 2; b <= 9; b++) {
    const d = m.divide(a, b);
    assert.equal(a, b * d.q + d.r, a + ':' + b);
    assert.ok(d.r >= 0 && d.r < b, 'remainder below divider ' + a + ':' + b);
    assert.ok(Number.isInteger(d.q) && d.q >= 0);
  }
});

test('the worked examples of the lesson', () => {
  assert.deepEqual({ ...m.divide(13, 4) }, { q: 3, r: 1 });
  assert.deepEqual({ ...m.divide(12, 3) }, { q: 4, r: 0 });
  assert.deepEqual({ ...m.divide(17, 5) }, { q: 3, r: 2 });
  assert.deepEqual({ ...m.divide(20, 6) }, { q: 3, r: 2 });
  assert.deepEqual({ ...m.divide(3, 12) }, { q: 0, r: 3 });   // 3 : 12 is not 12 : 3
  assert.notDeepEqual({ ...m.divide(12, 3) }, { ...m.divide(3, 12) });
});

test('round by round: stops exactly when what is left is less than the divider', () => {
  for (let a = 2; a <= m.MAX_TOTAL; a++) m.DIVISORS.forEach((b) => {
    const end = m.divide(a, b);
    let k = 0;
    while (m.state(a, b, k).canRound) k++;
    const s = m.state(a, b, k);
    assert.equal(k, end.q); assert.equal(s.left, end.r); assert.ok(s.finished && s.left < b);
    // an earlier round always still had enough to go on
    for (let i = 0; i < end.q; i++) assert.ok(m.state(a, b, i).left >= b);
    // asking for more rounds than possible does nothing
    assert.equal(m.state(a, b, k + 5).k, end.q);
  });
});

test('layout: plates get equal shares, bags are full, nothing is lost', () => {
  for (let a = 2; a <= m.MAX_TOTAL; a++) m.DIVISORS.forEach((b) => {
    const q = m.divide(a, b).q;
    for (let k = 0; k <= q; k++) {
      ['plates', 'bags'].forEach((mode) => {
        const l = m.layout(mode, a, b, k);
        assert.equal(l.containers * l.each + l.left, a, mode + ' ' + a + ':' + b + ' k' + k);
      });
      assert.equal(m.layout('plates', a, b, k).containers, b);
      assert.equal(m.layout('bags', a, b, k).each, b);
    }
  });
});

test('the 13 children in 4-seat cars need 4 cars (quotient + 1 when there is a remainder)', () => {
  const d = m.divide(13, 4);
  assert.equal(d.q + (d.r > 0 ? 1 : 0), 4);
});

test('array: turning swaps rows and columns and never changes the total', () => {
  for (let r = 1; r <= m.MAX_SIDE; r++) for (let c = 1; c <= m.MAX_SIDE; c++) {
    const a = m.array(r, c);
    assert.equal(a.total, r * c);
    assert.equal(a.turned.rows, c); assert.equal(a.turned.cols, r);
    assert.equal(a.turned.total, a.total);
    assert.equal(m.array(a.turned.rows, a.turned.cols).total, a.total);
  }
});

/* Picture-first model lesson (SPEC §21): the numbers in the words must match what is really DRAWN.
 * Every dot and candy is one <circle>, plates are <ellipse>, bags are <rect>, so counting circles checks each picture. */
test('pictures draw exactly the objects their words count', () => {
  const { KL: K } = load({ lessons: ['m3-mul-div'] });
  const s = K.lessons['m3-mul-div'].steps;
  const circles = (svg) => (svg.match(/<circle/g) || []).length;
  const chainOf = (title) => s.why.blocks.find((b) => b.type === 'chain' && b.title.vi.indexOf(title) === 0).items;
  const groups = s.why.blocks.find((b) => b.type === 'figure');
  assert.equal(circles(groups.svg), 4 * 3, '4 plates of 3 dots = 3 × 4 = 12');
  const [rows, turn, cols] = chainOf('Vì sao 4 × 3');
  assert.equal(circles(rows.svg), 3 * 4, '3 rows of 4');
  assert.equal(circles(turn.svg), 12 + 12, 'the same 12 dots before and after the turn');
  assert.equal(circles(cols.svg), 4 * 3, '4 rows of 3');
  const [share, bags] = chainOf('Chia có hai cách');
  assert.equal(circles(share.svg), 12 + 3 * 4, '12 candies, then 3 plates of 4');
  assert.equal(circles(bags.svg), 12 + 4 * 3, '12 candies, then 4 bags of 3');
  const [rounds, five, one] = chainOf('Vì sao số dư');
  assert.equal(circles(rounds.svg), 4, 'the four stops 13, 9, 5, 1');
  assert.equal(circles(five.svg), 5, '5 left: a bag of 4 plus 1');
  assert.equal(circles(one.svg), 1, '1 left');
  const remain = s.why.blocks.filter((b) => b.type === 'figure')[1];
  assert.equal(circles(remain.svg), 3 * 4 + 1, '13 : 4 = 3 bags of 4, remainder 1');
  // summary map: 3 plates of 3, two 2×3 arrays, 3 plates of 2, 2 bags of 4 + 1, and the centre badge
  assert.equal(circles(s.summary.figure.svg), 9 + 6 + 6 + 6 + 9 + 1);
});

/* Ideas added 10/12/2026 (Illustrative Mathematics K–5 Grade 3 Units 1 and 4, idea only; see docs/spec-lop3/m3-mul-div.md). */
test('nguồn mở đợt 3: oranges, +1 candy and 24 pencils match their numbers; the pencils are not pre-grouped', () => {
  const { KL: K } = load({ lessons: ['m3-mul-div'] });
  const L = K.lessons['m3-mul-div'], s = L.steps;
  assert.equal(L.version, 10);
  assert.ok(s.why.blocks.length <= 14);
  const circles = (svg) => (svg.match(/<circle/g) || []).length;
  const ids = s.why.blocks.map((b) => b.id || (b.question && b.question.id) || b.type);
  assert.equal(ids[ids.indexOf('m3-md-fig-groups-rem') + 1], 'c-rem');
  assert.equal(ids[ids.indexOf('c-rem') + 1], 'm3-md-check-whatif-plus1');
  const oranges = s.why.blocks.find((b) => b.id === 'm3-md-fig-groups-rem');
  assert.equal(circles(oranges.svg), 4 * 3 + 2);
  assert.equal(4 * 3 + 2, 14);
  const plus = s.why.blocks.find((b) => b.question && b.question.id === 'm3-md-check-whatif-plus1').question;
  assert.equal(circles(plus.figure.svg), 5 * 2 + 4 + 1, '2 bags of 5, 4 left, 1 new');
  assert.equal((14 + 1) % 5, 0);
  assert.match(plus.options.find((o) => o.correct).text.vi, /^Bằng 0/);
  const a = s.apply.questions.map((x) => x.id);
  assert.equal(a[a.indexOf('m3-md-apply-pencils-boxes') - 1], 'a-share');
  assert.ok(s.apply.questions.filter((x) => x.type !== 'open').length <= 5);
  const pen = s.apply.questions.find((x) => x.id === 'm3-md-apply-pencils-boxes');
  assert.equal((pen.figure.svg.match(/class="pencil"/g) || []).length, 24);
  assert.equal(pen.options.find((o) => o.correct).text.vi, Math.floor(24 / 5) + ' hộp đầy, dư ' + 24 % 5 + ' cây');
  assert.ok(!/\b23\b/.test(JSON.stringify([pen.prompt, pen.options, pen.explain, pen.figure.alt])), 'no leftover 23 from the draft');
  assert.ok(!/dư 4|4 hộp/.test(pen.figure.svg), 'the picture does not show the answer');
});

test('luật 91: chữ trong hộp SVG không tràn khung (cả VI và EN)', () => {
  const { KL: K } = load({ lessons: ['m3-mul-div'] });
  const svgs = [];
  (function walk(o, p) {
    if (!o || typeof o !== 'object') return;
    if (typeof o.svg === 'string') svgs.push({ p, svg: o.svg });
    for (const k of Object.keys(o)) if (k !== 'svg') walk(o[k], p + '.' + k);
  })(K.lessons['m3-mul-div'], 'm3-mul-div');
  for (const { p, svg } of svgs) {
    const vbM = svg.match(/viewBox="0 0 (\d+) (\d+)"/);
    const vbW = vbM ? +vbM[1] : 400;
    const rects = [...svg.matchAll(/<rect\b([^>]*)\/>/g)].map((m) => {
      const a = m[1];
      const get = (k) => { const r = a.match(new RegExp(k + '="([\\d.]+)"')); return r ? +r[1] : 0; };
      return { x: get('x'), y: get('y'), w: get('width'), h: get('height') };
    }).filter((r) => r.w > 0 && r.h > 0 && !(r.x === 0 && r.y === 0 && r.w >= vbW - 1));
    for (const tm of svg.matchAll(/<text\b([^>]*)>([^<]*)<\/text>/g)) {
      const a = tm[1], txt = tm[2].replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').trim();
      if (!txt) continue;
      const xM = a.match(/\bx="([\d.]+)"/), yM = a.match(/\by="([\d.]+)"/), fsM = a.match(/font-size="([\d.]+)"/);
      if (!xM || !yM || !fsM) continue;
      const x = +xM[1], y = +yM[1], fs = +fsM[1];
      const isEn = /class="[^"]*\ben\b/.test(a);
      const est = txt.length * 0.55 * fs * (isEn ? 0.8 : 1);
      const enc = rects.filter((r) => x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h + 15).sort((a, b) => a.w - b.w)[0];
      if (enc) assert.ok(est < enc.w - 16, p + ': «' + txt + '» (' + est.toFixed(1) + 'px) >= ' + (enc.w - 16) + 'px');
    }
  }
});
