/* Retry keeps what was already right (classify and order), FAKE learner only, offline, file://, phone 390 px.
 *  A wrong try still counts (first = false, one mistake logged) and still locks behind the reading bar. On the retry:
 *   - classify: cards that were in the right group stay there, locked ([data-kept], disabled); only the misplaced cards
 *     are back in the pool;
 *   - order: items already in their right place stay fixed (no arrows); the arrows of the others jump over them.
 *  The kept items survive a reload, both while still locked and after "I read it". Fixing is done partly with the keyboard.
 *   PLAYWRIGHT_PATH=<dir>/node_modules/playwright[-core] [CHROME_PATH=<chrome>] node tests/e2e/keep-right.js
 */
'use strict';
const assert = require('node:assert/strict');
const path = require('node:path');
const fs = require('node:fs');
const L = require('./lib');

const ID = 'p7-sound-reflection';
const URL = 'file://' + path.join(L.ROOT, 'index.html') + '#/lesson/' + ID + '/practice';

async function elShot(box, name) {
  const dir = L.shotsDir('keep-right');
  fs.mkdirSync(dir, { recursive: true });
  await box.scrollIntoViewIfNeeded();
  await box.page().screenshot({ path: path.join(dir, name + '.png'), animations: 'disabled' });   // what the phone screen shows
  return path.join(dir, name + '.png');
}
const ids = (loc) => loc.evaluateAll((els) => els.map((e) => +e.getAttribute('data-item')));
async function openPractice(page) {
  await page.goto(URL); await L.waitStep(page, 'practice');
}
async function state(page, qid) {
  return page.evaluate(([id, q]) => {
    const p = KL.store.active();
    return { pending: (p.pending || {})['L:' + id + ':' + q] || null, mistakes: (p.mistakes || []).filter((m) => m.lesson === id && m.q === q && !m.fast).length };
  }, [ID, qid]);
}

(async () => {
  const { browser, context, page, errors } = await L.open({ viewport: 'phone' });
  await context.setOffline(true);
  await L.pickProfile(page, 'p7');
  await page.evaluate((id) => { const p = KL.store.active(); p.unlockAll = true; ['hook', 'explore', 'why', 'summary'].forEach((s) => KL.mastery.stepDone(p, id, s)); KL.store.save(); }, ID);
  await openPractice(page);
  const qs = await page.evaluate(async (id) => { await KL.loader.ensureLesson(id); return JSON.parse(JSON.stringify(KL.lessons[id].steps.practice.questions)); }, ID);
  const shots = [];

  /* ---------- classify: 2 of 7 cards in the wrong group ---------- */
  const cq = qs.find((q) => q.type === 'classify');
  const wrongIdx = [0, 1];
  const other = (i) => cq.buckets.find((b) => b.id !== cq.items[i].bucket).id;
  let box = page.locator('.question[data-qid="' + cq.id + '"]');
  const place = async (i, bucket) => {
    await box.locator('.cl-pool .cl-item[data-item="' + i + '"]').click();
    await box.locator('.cl-zone[data-bucket="' + bucket + '"] .cl-zone-title').click();
  };
  await box.scrollIntoViewIfNeeded();
  for (let i = 0; i < cq.items.length; i++) await place(i, wrongIdx.includes(i) ? other(i) : cq.items[i].bucket);
  await box.locator('[data-act="check"]').click();
  assert.equal(await box.getAttribute('data-locked'), '1', 'classify: a wrong try still locks');
  let st = await state(page, cq.id);
  assert.equal(st.mistakes, 1, 'classify: the wrong try is logged');
  assert.equal(st.pending.type, 'ack', 'classify: pending lock stored');
  const right = cq.items.map((it, i) => i).filter((i) => !wrongIdx.includes(i));
  assert.deepEqual(st.pending.keep.items.slice().sort(), right, 'classify: the right cards are stored with the pending lock');

  await page.reload(); await page.waitForSelector('html[data-ready="1"]'); await L.waitStep(page, 'practice');   // reload while locked
  box = page.locator('.question[data-qid="' + cq.id + '"]');
  assert.equal(await box.getAttribute('data-locked'), '1', 'classify: still locked after a reload');
  assert.equal(await box.getAttribute('data-resumed'), '1');
  assert.deepEqual((await ids(box.locator('.cl-item[data-kept]'))).sort(), right, 'classify: kept cards survive the reload');
  await L.ackRead(box);
  await box.locator('[data-kept-note]').waitFor();
  assert.deepEqual((await ids(box.locator('.cl-pool .cl-item'))).sort(), wrongIdx, 'classify: only the misplaced cards are back in the pool');
  for (const i of right) {
    const c = box.locator('.cl-zone[data-bucket="' + cq.items[i].bucket + '"] .cl-item[data-item="' + i + '"]');
    assert.ok(await c.isDisabled(), 'classify: kept card ' + i + ' is locked in its right group');
    assert.equal(await c.getAttribute('data-kept'), '1');
  }
  assert.equal(await box.locator('[draggable="true"]').count(), 0, 'classify: nothing needs dragging');
  shots.push(await elShot(box, 'keep-right-classify-retry-phone'));

  await page.reload(); await page.waitForSelector('html[data-ready="1"]'); await L.waitStep(page, 'practice');   // reload after "I read it"
  box = page.locator('.question[data-qid="' + cq.id + '"]');
  assert.equal(await box.getAttribute('data-locked'), '0');
  assert.equal(await box.locator('[data-kept-note]').count(), 1, 'classify: the retry line is back after a reload');
  assert.equal(await box.locator('.cl-item[data-kept]').count(), right.length, 'classify: kept cards survive a reload after acknowledging');
  await place(wrongIdx[0], cq.items[wrongIdx[0]].bucket);   // mouse / tap
  await box.locator('.cl-pool .cl-item[data-item="' + wrongIdx[1] + '"]').focus(); await page.keyboard.press('Enter');   // keyboard
  await box.locator('.cl-zone[data-bucket="' + cq.items[wrongIdx[1]].bucket + '"]').focus(); await page.keyboard.press('Enter');
  await box.locator('[data-act="check"]').focus(); await page.keyboard.press('Enter');
  await page.waitForSelector('.question[data-qid="' + cq.id + '"][data-done="1"]');
  st = await state(page, cq.id);
  assert.equal(st.pending, null, 'classify: pending cleared once solved');
  assert.equal(st.mistakes, 1);
  assert.equal(await page.evaluate(([id, q]) => KL.store.active().lessons[id].answers[q].first, [ID, cq.id]), false, 'classify: first stays false');
  console.log('classify: ' + right.length + ' right cards kept and locked, only ' + wrongIdx.length + ' to fix; survives reloads; keyboard works');

  /* ---------- order: items 0 and 4 in place, 1..3 wrong ---------- */
  const oq = qs.find((q) => q.type === 'order');
  const n = oq.items.length;
  const target = [0, 2, 3, 1].concat(Array.from({ length: n - 4 }, (_, i) => i + 4));   // ends 0 … 4 in place
  box = page.locator('.question[data-qid="' + oq.id + '"]');
  await box.scrollIntoViewIfNeeded();
  for (let p = 0; p < n; p++) {
    for (let guard = 0; guard < 20; guard++) {
      const cur = await ids(box.locator('.order-item'));
      const at = cur.indexOf(target[p]);
      if (at === p) break;
      await box.locator('.order-item').nth(at).locator('[data-move="up"]').click();
    }
  }
  assert.deepEqual(await ids(box.locator('.order-item')), target);
  await box.locator('[data-act="check"]').click();
  assert.equal(await box.getAttribute('data-locked'), '1', 'order: a wrong try still locks');
  st = await state(page, oq.id);
  assert.equal(st.mistakes, 1, 'order: the wrong try is logged');
  const fixedPos = target.map((v, i) => (v === i ? i : -1)).filter((i) => i >= 0);
  assert.deepEqual(st.pending.keep.fixed.slice().sort(), fixedPos);

  await page.reload(); await page.waitForSelector('html[data-ready="1"]'); await L.waitStep(page, 'practice');
  box = page.locator('.question[data-qid="' + oq.id + '"]');
  assert.equal(await box.getAttribute('data-locked'), '1', 'order: still locked after a reload');
  assert.deepEqual(await ids(box.locator('.order-item')), target, 'order: arrangement survives the reload');
  await L.ackRead(box);
  await box.locator('[data-kept-note]').waitFor();
  assert.deepEqual(await ids(box.locator('.order-item[data-kept]')), fixedPos.map((p) => target[p]), 'order: items in their right place are kept');
  for (const p of fixedPos) {
    const li = box.locator('.order-item').nth(p);
    assert.ok(await li.locator('[data-move="up"]').isDisabled() && await li.locator('[data-move="down"]').isDisabled(), 'order: kept item ' + p + ' cannot move');
  }
  assert.ok(await box.locator('.order-item').nth(1).locator('[data-move="up"]').isDisabled(), 'order: nothing free above place 2 (place 1 is kept)');
  assert.ok(await box.locator('.order-item').nth(3).locator('[data-move="down"]').isDisabled() || n > 5, 'order: nothing free below place 4');
  assert.equal(await box.locator('.order-item:not(:has([data-move]))').count(), 0, 'order: every row keeps its arrow buttons (no dragging)');
  shots.push(await elShot(box, 'keep-right-order-retry-phone'));

  await page.reload(); await page.waitForSelector('html[data-ready="1"]'); await L.waitStep(page, 'practice');
  box = page.locator('.question[data-qid="' + oq.id + '"]');
  assert.equal(await box.locator('.order-item[data-kept]').count(), fixedPos.length, 'order: kept items survive a reload after acknowledging');
  // keyboard: item 1 sits at place 4; two presses of its "up" arrow bring it to place 2, focus follows the card
  await box.locator('.order-item').nth(3).locator('[data-move="up"]').focus();
  await page.keyboard.press('Enter'); await page.keyboard.press('Enter');
  assert.deepEqual(await ids(box.locator('.order-item')), oq.items.map((o, i) => i), 'order: solved with the keyboard, kept items never moved');
  await box.locator('[data-act="check"]').click();
  await page.waitForSelector('.question[data-qid="' + oq.id + '"][data-done="1"]');
  st = await state(page, oq.id);
  assert.equal(st.pending, null); assert.equal(st.mistakes, 1);
  assert.equal(await box.locator('[data-kept]').count(), 0, 'order: no kept marks once solved');
  console.log('order: ' + fixedPos.length + ' items kept in place, only ' + (n - fixedPos.length) + ' to move; survives reloads; keyboard works');

  await L.assertNoHScroll(page, 'practice, phone');
  assert.deepEqual(errors, []);
  shots.forEach((s) => console.log('screenshot ' + s));
  await browser.close();
  console.log('keep-right: OK');
})().catch((e) => { console.error(e); process.exit(1); });
