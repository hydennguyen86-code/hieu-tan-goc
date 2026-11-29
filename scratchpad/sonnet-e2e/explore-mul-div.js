const assert = require('assert');
module.exports = ({ setRange, pick, waitTask, checked, shot }) => async (page) => {
  assert.equal(await checked(page, 'array'), false);
  await page.click('[data-role="rotate"]'); // 3x4 -> 4x3
  await waitTask(page, 'array');
  assert.match(await page.locator('[data-role="array-out"]').innerText(), /12/);
  await pick(page, 'view', 'divide');
  await setRange(page, 'total', 12); await pick(page, 'divisor', 3);
  await page.click('[data-role="round"]');
  assert.equal(await checked(page, 'share'), false);
  await page.click('[data-role="all"]'); await waitTask(page, 'share');
  assert.equal(await page.locator('[data-role="round"]').isDisabled(), true);
  await pick(page, 'meaning', 'bags'); await page.click('[data-role="all"]'); await waitTask(page, 'bags');
  await setRange(page, 'total', 13); await pick(page, 'divisor', 4); await pick(page, 'meaning', 'plates');
  for (let i = 0; i < 3; i++) await page.click('[data-role="round"]');
  await waitTask(page, 'remainder');
  assert.match(await page.locator('[data-role="msg"]').innerText(), /số dư|remainder/);
  await shot(page, 'm3-mul-div-explore-state');
};
