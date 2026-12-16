'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const ID = 'p8-charges';
const WIDGET = 'p8-charges/friction-lab';

test('p8-charges: pure model charge conservation, rubbing, interaction, tasksDone', () => {
  const { KL } = load({ lessons: [ID] });
  const M = KL.widgets[WIDGET].model;

  assert.equal(M.pairs().length, 2);

  /* Neutral before rubbing */
  const r0 = M.rub('plastic-wool', 0);
  assert.equal(M.charge(r0.a), 0);
  assert.equal(M.charge(r0.b), 0);
  assert.equal(r0.a.q + r0.b.q, 0);

  /* Plastic + wool rubbed 2 times: plastic -2, wool +2, total 0 */
  const r2 = M.rub('plastic-wool', 2);
  assert.equal(r2.a.protons, 4);
  assert.equal(r2.a.electrons, 6);
  assert.equal(r2.a.q, -2);
  assert.equal(r2.b.protons, 4);
  assert.equal(r2.b.electrons, 2);
  assert.equal(r2.b.q, 2);
  assert.equal(r2.a.q + r2.b.q, 0);

  /* Glass + silk rubbed 2 times: glass +2, silk -2, total 0 */
  const g2 = M.rub('glass-silk', 2);
  assert.equal(g2.a.q, 2);
  assert.equal(g2.b.q, -2);
  assert.equal(g2.a.q + g2.b.q, 0);

  /* Interactions */
  assert.equal(M.interaction(-2, -2), 'repel');
  assert.equal(M.interaction(2, 2), 'repel');
  assert.equal(M.interaction(-2, 2), 'attract');
  assert.equal(M.interaction(0, -2), 'none');

  /* Tasks */
  const done = M.tasksDone({ rubbedPlastic: true, rubbedGlass: true, testedRepel: true, testedAttract: true });
  assert.equal(Object.keys(done).length, 4);
});

test('p8-charges: SVG charge counts match text, summary.links, and connect SVG', () => {
  const { KL } = load({ lessons: [ID] });
  const L = KL.lessons[ID];

  /* Count + and - markers in why chain 1 (plastic 4+, 6-; wool 4+, 2-) */
  const transferSvg = L.steps.why.blocks[0].items[0].svg;
  const pPlus = (transferSvg.match(/class="p-plus"/g) || []).length;
  const pMinus = (transferSvg.match(/class="p-minus"/g) || []).length;
  const wPlus = (transferSvg.match(/class="w-plus"/g) || []).length;
  const wMinus = (transferSvg.match(/class="w-minus"/g) || []).length;
  assert.equal(pPlus, 4);
  assert.equal(pMinus, 6);
  assert.equal(wPlus, 4);
  assert.equal(wMinus, 2);
  assert.equal((pPlus - pMinus) + (wPlus - wMinus), 0);

  /* summary.links & connect SVG */
  assert.ok(L.steps.summary.links.length >= 2);
  const linkIds = L.steps.summary.links.map((x) => x.lesson);
  assert.ok(linkIds.includes('c7-atom'));
  assert.ok(linkIds.includes('p8-circuits'));

  const allQ = [].concat(L.steps.practice.questions, L.steps.apply.questions);
  const connects = allQ.filter((q) => q.kind === 'connect');
  assert.ok(connects.length >= 1);
  connects.forEach((q) => {
    assert.ok(q.figure && q.figure.svg && q.figure.svg.includes('<svg'));
  });
});
