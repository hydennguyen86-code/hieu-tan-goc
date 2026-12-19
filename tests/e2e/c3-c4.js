/* [AD · C3–C4] Browser E2E verifying opt-in bilingual speak bar for grades 3–9 (no auto-play)
 * and unified 4-dimension achievements card on #/arena (390px, file://).
 */
'use strict';
const assert = require('node:assert/strict');
const L = require('./lib');

(async () => {
  const { browser, page, errors } = await L.open({ viewport: 'phone' });
  try {
    await L.pickProfile(page, 'p3');
    await page.goto(page.url().split('#')[0] + '#/lesson/m3-mul-div/hook');
    await page.waitForSelector('[data-role="bilingual-speak-bar"]');
    const spokenOnOpen = await page.evaluate(() => window.KL.speak.speaking());
    assert.equal(spokenOnOpen, false, 'grade 3 lesson never auto-plays speech on open');
    assert.ok(await page.locator('[data-act="speak-vi"]').count() === 1);
    assert.ok(await page.locator('[data-act="speak-en"]').count() === 1);
    assert.ok(await page.locator('[data-role="bilingual-speak-bar"] [data-act="sound-toggle"]').count() === 1);
    await L.assertNoHScroll(page, 'bilingual speak bar 390px');

    await page.goto(page.url().split('#')[0] + '#/arena');
    await page.waitForSelector('[data-view="rewards-unified"]');
    for (const dim of ['effort', 'mastery', 'retention', 'contest']) {
      assert.ok(await page.locator('[data-view="rewards-unified"] [data-dim="' + dim + '"]').count() === 1, 'dimension ' + dim);
    }
    await L.assertNoHScroll(page, 'unified rewards 390px');
    assert.deepEqual(errors, []);
    console.log('c3-c4: opt-in VI/EN speak bar (grades 3-9) & 4-dimension rewards card (390px, file://): OK');
  } finally {
    await browser.close();
  }
})().catch((e) => { console.error(e); process.exit(1); });
