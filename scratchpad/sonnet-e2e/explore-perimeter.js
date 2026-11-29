const assert = require('assert');
module.exports = ({ setRange, pick, waitTask, checked, shot }) => async (page) => {
  assert.equal(await checked(page, 'area'), false);
  // real pointer drag of the corner handle: from (4,3) towards (6,4)
  await page.evaluate(() => document.querySelector('[data-role="handle"]').scrollIntoView({ block: 'center' }));
  const b = await page.locator('[data-role="handle"]').boundingBox();
  const k = b.width / 30; // px per svg unit (handle r=15 -> 30 units wide)
  await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2); await page.mouse.down();
  await page.mouse.move(b.x + b.width / 2 + 2 * 28 * k, b.y + b.height / 2 + 28 * k, { steps: 8 }); await page.mouse.up();
  assert.equal(await page.locator('[data-role="w"]').inputValue(), '6');
  assert.equal(await page.locator('[data-role="h"]').inputValue(), '4');
  assert.match(await page.locator('[data-role="readout"]').innerText(), /20/);
  await waitTask(page, 'area');
  await setRange(page, 'w', 5); await setRange(page, 'h', 5); await waitTask(page, 'square');
  assert.match(await page.locator('[data-role="msg"]').innerText(), /hình vuông|square/);
  await pick(page, 'mode', 'rope');
  await pick(page, 'rope-w', 1);
  assert.equal(await checked(page, 'rope'), false);
  await pick(page, 'rope-w', 2); await waitTask(page, 'rope');
  assert.equal(await page.locator('[data-role="log"] li').count(), 3);
  assert.match(await page.locator('[data-role="msg"]').innerText(), /khác nhau|differ/);
  await shot(page, 'm3-perimeter-area-explore-state');
  await pick(page, 'mode', 'free');
};
