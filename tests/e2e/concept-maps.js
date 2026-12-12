'use strict';
// Seed prior steps in disposable profiles. Exercise the new UI through the real routes.
const assert = require('node:assert/strict');
const L = require('./lib');
const samples = [
  ['m3-perimeter-area', 'p3', 'special', 1],
  ['m7-proportion', 'p7', 'converge', 0],
  ['p7-sound', 'p7', 'compare', 1]
];

async function check(width) {
  const { browser, page, errors } = await L.open({ context: { viewport: { width, height: 870 } } });
  try {
    page.setDefaultTimeout(5000);
    for (const [id, profile, type, answer] of samples) {
      await L.pickProfile(page, profile);
      await page.evaluate(lesson => {
        const p = KL.store.active();
        p.unlockAll = true;
        for (const step of KL.STEPS.slice(0, 3)) KL.mastery.stepDone(p, lesson, step);
        KL.store.save();
        location.hash = '#/lesson/' + lesson + '/summary';
      }, id);
      const map = page.locator('[data-map="' + type + '"]');
      await map.waitFor();
      await page.click('.lesson-extra summary');
      const groups = page.locator('.lesson-extra .xp-buttons');
      await groups.first().locator('button').first().click();
      const controls = groups.nth(1).locator('button');
      for (const control of await controls.all()) {
        await control.click();
        assert.ok(await page.locator('.xp-result svg').count());
      }
      for (const lang of ['both', 'en', 'vi']) {
        await page.click('[data-lang-btn="' + lang + '"]');
        await L.assertNoHScroll(page, id + ' ' + lang + ' ' + width);
      }
      const choices = groups.last().locator('button');
      await choices.nth(1 - answer).click();
      await choices.nth(answer).click();
      assert.match(await page.locator('.xp-transfer').innerText(), /Đúng rồi/);
      await page.click('.lesson-extra > button');
      await page.reload();
      await map.waitFor();
      assert.equal(await page.evaluate(key => KL.mastery.firstOpenStep(KL.store.active(), key), id), 3);
      const link = map.locator('a[data-skill]').first();
      const skill = await link.getAttribute('data-skill');
      await link.click();
      await page.locator('[data-view="today-skill"][data-skill="' + skill + '"]').waitFor();
      await page.click('[data-act="switch-profile"]');
    }
    assert.deepEqual(errors, []);
    console.log('Concept maps OK', width);
  } finally { await browser.close(); }
}
(async () => {
  for (const width of [390, 768, 1280]) await check(width);
})().catch(error => { console.error(error); process.exitCode = 1; });
