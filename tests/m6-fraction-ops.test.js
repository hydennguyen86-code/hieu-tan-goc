/* Lesson tests: m6-fraction-ops */
'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const eqJson = (a, b) => assert.equal(JSON.stringify(a), JSON.stringify(b));

test('m6-fraction-ops: model arithmetic and two fraction problems', () => {
  const { KL } = load({ lessons: ['m6-fraction-ops'] });
  const m = KL.widgets['m6-fraction-ops/fraction-bar'].model;

  // Hook: 1/3 + 1/2 = 5/6
  eqJson(m.add({ n: 1, d: 3 }, { n: 1, d: 2 }), { n: 5, d: 6 });

  // Practice 1: (-5/6) + 7/9 = -1/18
  eqJson(m.add({ n: -5, d: 6 }, { n: 7, d: 9 }), { n: -1, d: 18 });

  // Practice 2: (-4/5) : (2/3) = -6/5
  eqJson(m.div({ n: -4, d: 5 }, { n: 2, d: 3 }), { n: -6, d: 5 });

  // Practice 3: wholeFrom(3/5, 24) = 40
  assert.equal(m.wholeFrom({ n: 3, d: 5 }, 24), 40);

  // Practice 5: (3/7)*(5/11) + (3/7)*(6/11) = 3/7
  const p5 = m.add(
    m.mul({ n: 3, d: 7 }, { n: 5, d: 11 }),
    m.mul({ n: 3, d: 7 }, { n: 6, d: 11 })
  );
  eqJson(p5, { n: 3, d: 7 });

  // Connect p6: 3/4 of 200 = 150
  assert.equal(m.fractionOf({ n: 3, d: 4 }, 200), 150);

  // Apply a1: 135 * (1 - (2/9 + 1/3)) = 60
  const readFrac = m.add({ n: 2, d: 9 }, { n: 1, d: 3 });
  const leftFrac = m.add({ n: 1, d: 1 }, { n: -readFrac.n, d: readFrac.d });
  assert.equal(m.fractionOf(leftFrac, 135), 60);

  // Apply a2: wholeFrom(3/4, 240000) = 320000
  assert.equal(m.wholeFrom({ n: 3, d: 4 }, 240000), 320000);

  // Apply a3: ((2/3) : 8) * 6 = 1/2
  eqJson(m.mul(m.div({ n: 2, d: 3 }, { n: 8, d: 1 }), { n: 6, d: 1 }), { n: 1, d: 2 });

  // Tasks done
  eqJson(m.tasksDone({ triedSame: true, triedDiff: true, triedTwoProbs: true }), ['same-denom', 'diff-denom', 'two-probs']);
});

test('m6-fraction-ops: hook figure has 6 equal cake slots and differs from why-chain figures', () => {
  const { KL } = load({ lessons: ['m6-fraction-ops'] });
  const L = KL.lessons['m6-fraction-ops'];
  const hookSvg = L.steps.hook.figure.svg;
  const slots = (hookSvg.match(/width="54" height="54"/g) || []).length;
  assert.equal(slots, 6);

  const chainSvgs = L.steps.why.blocks
    .filter((b) => b.type === 'chain')
    .flatMap((b) => b.items.map((it) => it.svg));
  assert.ok(!chainSvgs.includes(hookSvg), 'hook.figure must be distinct from all why-chain figures');
});
