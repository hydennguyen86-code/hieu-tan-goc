'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

function env() {
  const e = load({ lessons: ['s3-breakfast-budget'], now: '2026-12-19T11:05:00Z' });
  pathScripts().forEach(e.run);
  e.run('js/labs.js');
  e.run('js/labs/s3-sugar-drink.js');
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
const lab = env().labs.get('s3-sugar-drink');

test('s3-sugar-drink: 10 combos, independent grams & cubes, countable cubes, 25 g comparison, equal case, no brands, Grade 3 rules', () => {
  const combos = allCombos(lab);
  assert.equal(combos.length, 10);

  const perItem = { water: 0, tea: 12, orange: 24, soda: 36, milktea: 40 };
  const names = {
    water: 'nước lọc',
    tea: 'trà xanh có thêm đường',
    orange: 'nước cam có thêm đường',
    soda: 'nước ngọt có ga',
    milktea: 'trà sữa'
  };

  for (const v of combos) {
    const grams = perItem[v.drink] * v.count;
    const cubes = grams / 4;
    assert.notEqual(grams, 25, 'no combo equals 25 g');

    const svg = lab.model.draw(v);

    // Countable sugar cubes match exact cube count
    const drawnCubes = (svg.match(/data-cube="/g) || []).length;
    assert.equal(drawnCubes, cubes, `drawn cubes ${drawnCubes} != ${cubes} for ${v.drink},${v.count}`);

    // 25 g reference line and proportional bar present
    assert.ok(svg.includes('data-ref="25"'));
    assert.ok(svg.includes(`data-bar-grams="${grams}"`));

    // Readout for EVERY combo names exact drink, count, grams, cubes, and exact 25 g diff
    const roVi = Array.from(lab.model.readout(v)).map(x => x.vi).join(' ');
    assert.ok(roVi.toLowerCase().includes(names[v.drink]), `readout missing drink ${names[v.drink]}: ${roVi}`);
    assert.ok(roVi.includes(`${grams} g`), `readout missing ${grams} g: ${roVi}`);
    assert.ok(roVi.includes(`${cubes} viên`), `readout missing ${cubes} viên: ${roVi}`);
    const diff = Math.abs(grams - 25);
    assert.ok(roVi.includes(`${diff} g`), `readout missing diff ${diff} g vs 25 g: ${roVi}`);

    // Grade 3 font-size >= 22
    const viSizes = [...svg.matchAll(/class="vi"[^>]*font-size="(\d+)"/g)].map(m => Number(m[1]));
    assert.ok(viSizes.length > 0);
    for (const sz of viSizes) assert.ok(sz >= 22, `vi font-size ${sz} < 22`);

    // Grade 3: no %, no decimals, no >=/<=
    assert.equal(/%|[≥≤]|\d[.,]\d/.test(roVi), false, `Grade 3 forbidden symbol: ${roVi}`);
  }

  // Separate check for equal case: 2 green tea with added sugar (24 g) = 1 orange drink with added sugar (24 g)
  assert.equal(perItem.tea * 2, perItem.orange * 1);
  assert.equal(perItem.tea * 2, 24);
  const roMilk2 = Array.from(lab.model.readout({ drink: 'tea', count: 2 })).map(x => x.vi).join(' ');
  const roOrange1 = Array.from(lab.model.readout({ drink: 'orange', count: 1 })).map(x => x.vi).join(' ');
  assert.ok(roMilk2.includes('Ca bằng nhau') && roMilk2.includes('24 g'));
  assert.ok(roOrange1.includes('Ca bằng nhau') && roOrange1.includes('24 g'));

  // No real brand names anywhere in serialized lab text
  const allText = JSON.stringify([lab.hero, lab.base.text, lab.predict, lab.explain, lab.transfer, lab.done]);
  assert.equal(/coca|pepsi|fanta|sprite|vinamilk|th true|milo|ovaltine|twister|minute maid|sting|red bull|gong cha|tocotoco|koi/i.test(allText), false, 'must not contain brand names');
  assert.equal(/là độc/i.test(allText), false, 'must not say sugary drinks are poison');
});

test('s3-sugar-drink: 3 transfer questions, independent math', () => {
  assert.equal(lab.transfer.length, 3);
  assert.deepEqual(Array.from(lab.transfer, q => q.id), ['xp-sd-cubes', 'xp-sd-error', 'xp-sd-choose']);
  assert.equal(lab.predict.answer, 0);

  // Independent math
  assert.equal(32 / 4, 8);
  assert.equal(lab.transfer[0].options[lab.transfer[0].correct].text.vi, '8 viên');
  assert.ok(lab.transfer[1].options[lab.transfer[1].correct].text.vi.includes('24 g'));
  assert.equal(lab.transfer[2].options[lab.transfer[2].correct].text.vi, 'Uống nước lọc');
});
