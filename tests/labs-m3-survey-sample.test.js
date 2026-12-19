'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

function env() {
  const e = load({ lessons: ['m3-data-compare'], now: '2026-12-19T09:26:00Z' });
  pathScripts().forEach(e.run);
  e.run('js/labs.js');
  e.run('js/labs/m3-survey-sample.js');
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
const lab = env().labs.get('m3-survey-sample');

test('m3-survey-sample: 4 combos, countable votes per sport, totals, tie readout, font >= 22', () => {
  const combos = allCombos(lab);
  assert.equal(combos.length, 4);

  const expected = {
    football: { total: 6, votes: { football: 5, badminton: 1, swim: 0, chess: 0 }, topVi: 'bóng đá' },
    chess:    { total: 6, votes: { football: 1, badminton: 0, swim: 1, chess: 4 }, topVi: 'cờ vua' },
    random10: { total: 10, votes: { football: 3, badminton: 3, swim: 2, chess: 2 }, topVi: 'Hai môn bằng nhau' },
    all30:    { total: 30, votes: { football: 9, badminton: 8, swim: 7, chess: 6 }, topVi: 'bóng đá' }
  };

  for (const v of combos) {
    const want = expected[v.group];
    const sum = Object.values(want.votes).reduce((a, b) => a + b, 0);
    assert.equal(sum, want.total, `sum mismatch for ${v.group}`);

    const svg = lab.model.draw(v);

    // Countable vote circles for each sport
    let totalDrawn = 0;
    for (const [sp, cnt] of Object.entries(want.votes)) {
      const re = new RegExp(`data-vote="1" data-sport="${sp}"`, 'g');
      const drawn = (svg.match(re) || []).length;
      assert.equal(drawn, cnt, `drawn votes mismatch for ${v.group}/${sp}`);
      totalDrawn += drawn;
    }
    assert.equal(totalDrawn, want.total, `total drawn votes mismatch for ${v.group}`);

    // All vi text >= 22
    const viSizes = [...svg.matchAll(/class="vi"[^>]*font-size="(\d+)"/g)].map(m => Number(m[1]));
    assert.ok(viSizes.length > 0);
    for (const sz of viSizes) assert.ok(sz >= 22, `vi font-size ${sz} < 22`);

    // Readout check (including tie case)
    const roVi = Array.from(lab.model.readout(v)).map(x => x.vi).join(' ');
    assert.ok(roVi.toLowerCase().includes(want.topVi.toLowerCase()), `readout missing "${want.topVi}" for ${v.group}: ${roVi}`);
  }
});

test('m3-survey-sample: 3 transfer questions, independent math and Grade 3 rules', () => {
  assert.equal(lab.transfer.length, 3);
  assert.deepEqual(Array.from(lab.transfer, q => q.id), ['xp-sv-count', 'xp-sv-error', 'xp-sv-design']);
  assert.equal(lab.predict.answer, 0);

  assert.equal(30 - 9, 21);
  assert.equal(lab.transfer[0].options[lab.transfer[0].correct].text.vi, '21 bạn');
  assert.ok(lab.transfer[1].options[lab.transfer[1].correct].text.vi.includes('không đại diện'));
  assert.ok(lab.transfer[2].options[lab.transfer[2].correct].text.vi.includes('Bốc thăm'));

  // Grade 3 rules: no %, no decimals, no >=/<=
  const fullText = JSON.stringify({
    hero: lab.hero, base: lab.base.text, predict: lab.predict,
    explain: lab.explain, transfer: lab.transfer, done: lab.done
  });
  assert.equal(/%/.test(fullText), false, 'Grade 3 must not contain %');
  assert.equal(/[≥≤]/.test(fullText), false, 'Grade 3 must not contain >= or <=');
  assert.equal(/\d+[.,]\d+/.test(fullText), false, 'Grade 3 must not contain decimals');
  assert.equal(/bốc thăm thì chắc chắn đúng/i.test(fullText), false, 'Must not claim random sample is guaranteed exact');
});
