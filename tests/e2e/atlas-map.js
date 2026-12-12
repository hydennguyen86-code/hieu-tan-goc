'use strict';
const L = require('./lib');
const assert = require('node:assert/strict');
(async () => {
  const { browser, page, errors } = await L.open({ viewport: 'desktop' });
  await L.pickProfile(page, 'p7');
  await page.click('[data-nav="map"]');
  await page.locator('.atlas-course:visible').filter({hasText:/hoá|hóa/i}).first().click({timeout:4000});
  for (const width of [1280,390]) {
    await page.setViewportSize({width, height:900});
    await page.click('[data-lesson="c7-elements"] + .atlas-inspect');
    const detail = page.locator('.atlas-detail');
    assert.ok(await detail.locator('a[href="#/lesson/c7-atom"]').count());
    assert.equal(await detail.evaluate(el => el.previousElementSibling.matches('.atlas-current')), width === 390);
    await page.evaluate(() => scrollTo(0,0));
    await L.assertNoHScroll(page, 'atlas ' + width);
    await L.shot(page, 'atlas-' + width);
    await page.click('[data-lesson="c7-atom"] + .atlas-inspect');
    assert.ok(await detail.locator('a[href="#/lesson/c7-elements"]').count());
  }
  await page.click('.atlas-head input');
  await page.waitForSelector('[data-grade-choice="3"]');
  const nodes = await page.locator('.map-node').evaluateAll(list => list.map(a => a.dataset.lesson));
  assert.deepEqual(nodes.sort(), await page.evaluate(() => KL.graph.forGrade(null).sort()));
  await page.click('[data-grade-choice="3"]');
  await page.reload();
  await page.waitForSelector('[data-grade-choice="3"][aria-pressed="true"]');
  await L.assertNoHScroll(page, 'atlas grade 3');
  assert.deepEqual(errors, []);
  await browser.close();
  console.log('Atlas OK', nodes.length);
})().catch(e => { console.error(e); process.exit(1); });
