'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

function env() {
  const e = load({ lessons: ['m7-real'], now: '2026-12-19T10:15:00Z' });
  pathScripts().forEach(e.run);
  e.run('js/labs.js');
  e.run('js/labs/m7-round-when.js');
  return e.KL;
}
function allCombos(lab) {
  const ctrls = Array.from(lab.model.controls);
  let rows = [{}];
  for (const c of ctrls) {
    const next = [];
    for (const r of rows) for (const val of Array.from(c.values)) next.push(Object.assign({}, r, { [c.id]: val }));
    rows = next;
  }
  return rows;
}
const lab = env().labs.get('m7-round-when');

test('m7-round-when: 9 combos, independent integer-tenths math, proportional number line, special cases, Grade 7 rules', () => {
  const combos = allCombos(lab);
  assert.equal(combos.length, 9);

  let sameCount = 0;
  let biggerCount = 0;
  for (const v of combos) {
    // Integer tenths arithmetic (no floating-point drift)
    const m10 = Math.round(v.mass * 10);
    const exact10 = m10 * v.count;
    const oneRound = Math.floor((m10 + 5) / 10);
    const roundFirst = oneRound * v.count;
    const roundEnd = Math.floor((exact10 + 5) / 10);
    const errEnd10 = Math.abs(roundEnd * 10 - exact10);
    assert.ok(errEnd10 <= 5, `add-then-round error ${errEnd10}/10 > 0.5`);

    const svg = lab.model.draw(v);

    // Countable integer ticks 3..13 (11 ticks)
    const ticks = (svg.match(/data-tick="\d+"/g) || []).length;
    assert.equal(ticks, 11);

    // Proportional x positions on scale: x = 30 + (val - 3) * 34
    const mExact = svg.match(/data-pt="exact" data-val="([\d.]+)" cx="([\d.]+)"/);
    const mEnd = svg.match(/data-pt="end" data-val="(\d+)" cx="([\d.]+)"/);
    const mFirst = svg.match(/data-pt="first" data-val="(\d+)" cx="([\d.]+)"/);
    assert.ok(mExact && mEnd && mFirst, `missing points for ${v.mass},${v.count}`);
    assert.equal(Math.round(Number(mExact[1]) * 10), exact10);
    assert.equal(Number(mEnd[1]), roundEnd);
    assert.equal(Number(mFirst[1]), roundFirst);

    const expExactX = 30 + (exact10 / 10 - 3) * 34;
    const expEndX = 30 + (roundEnd - 3) * 34;
    const expFirstX = 30 + (roundFirst - 3) * 34;
    assert.ok(Math.abs(Number(mExact[2]) - expExactX) < 0.2);
    assert.ok(Math.abs(Number(mEnd[2]) - expEndX) < 0.2);
    assert.ok(Math.abs(Number(mFirst[2]) - expFirstX) < 0.2);

    // Readout checks
    const roVi = Array.from(lab.model.readout(v)).map(x => x.vi).join(' ');
    const exactVi = `${Math.floor(exact10 / 10)},${exact10 % 10}`;
    assert.ok(roVi.includes(exactVi), `readout missing exact ${exactVi}: ${roVi}`);
    assert.ok(roVi.includes(`${roundEnd} kg`));
    assert.ok(roVi.includes(`${roundFirst} kg`));

    if (roundFirst === roundEnd) {
      sameCount++;
      assert.ok(roVi.includes('trùng nhau'));
    }
    if (roundFirst > roundEnd) {
      biggerCount++;
      assert.ok(roVi.includes('lớn hơn'));
    }

    // Grade 7 font-size >= 18
    const viSizes = [...svg.matchAll(/class="vi"[^>]*font-size="(\d+)"/g)].map(m => Number(m[1]));
    assert.ok(viSizes.length > 0);
    for (const sz of viSizes) assert.ok(sz >= 18, `vi font-size ${sz} < 18`);
  }

  // Coincide case (2.2, 2) and round-up cases (2.6, *)
  assert.equal(sameCount, 1);
  assert.equal(biggerCount, 3);
});

test('m7-round-when: 3 transfer questions, independent math, never says "luôn ra nhỏ hơn"', () => {
  assert.equal(lab.transfer.length, 3);
  assert.deepEqual(Array.from(lab.transfer, q => q.id), ['xp-rw-calc', 'xp-rw-error', 'xp-rw-best']);
  assert.equal(lab.predict.answer, 0);

  // Independent integer-tenths checks
  assert.equal(Math.floor((3 * 16 + 5) / 10), 5);
  assert.equal(lab.transfer[0].options[lab.transfer[0].correct].text.vi, '5 kg');

  assert.equal(4 * 24, 96);
  assert.equal(Math.floor((96 + 5) / 10), 10);
  assert.ok(lab.transfer[1].options[lab.transfer[1].correct].text.vi.includes('9,6 kg'));
  assert.ok(lab.transfer[1].options[lab.transfer[1].correct].text.vi.includes('10 kg'));

  assert.ok(lab.transfer[2].options[lab.transfer[2].correct].text.vi.includes('một lần ở cuối'));

  const ruleBlob = [lab.explain.title.vi, ...Array.from(lab.explain.lines, x => x.vi), lab.explain.limit.vi, lab.done.vi].join(' ');
  assert.equal(/luôn ra nhỏ hơn|luôn nhỏ hơn/i.test(ruleBlob), false);
});
