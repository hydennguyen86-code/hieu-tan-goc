'use strict';
const assert = require('node:assert/strict');
const L = require('./lib');

(async () => {
  const { browser, page, errors } = await L.open({ viewport: 'phone' });
  try {
    page.setDefaultTimeout(6000);
    await L.pickProfile(page, 'p7');
    async function checkWidths(label) {
      for (const width of [390, 768, 1280]) {
        await page.setViewportSize({ width, height: 900 });
        for (const size of [100, 200]) {
          await page.evaluate(value => { document.documentElement.style.fontSize = value + '%'; }, size);
          await L.assertNoHScroll(page, label + ' ' + width + 'px ' + size + '%');
        }
      }
      await page.evaluate(() => { document.documentElement.style.fontSize = ''; });
      await page.setViewportSize({ width: 390, height: 844 });
    }
    for (const hash of ['#/map', '#/map/all']) {
      await page.evaluate(hash => { location.hash = hash; }, hash);
      await page.waitForFunction(all => document.querySelectorAll('.map-node').length ===
        KL.graph.forGrade(all ? null : 7).length, hash.endsWith('all'));
      await page.locator('.atlas-course:visible').nth(1).click();
      assert.equal(await page.locator('.atlas-panel:visible').count(), 1);
      await page.locator('.atlas-course[data-course="vatly7"]').click();
      await page.locator('[data-lesson="p7-braking"] + .atlas-inspect').click();
      assert.ok(await page.locator('.atlas-detail a[href="#/lesson/p7-speed"]:visible').count());
      await checkWidths(hash);
    }
    for (const id of ['hoahoc7', 'vatly7', 'sinhhoc7', 'toan7']) {
      await page.evaluate(id => { location.hash = '#/subject/' + id; }, id);
      await page.waitForSelector('.course-page[data-course="' + id + '"] .practice-topic');
      const wanted = await page.evaluate(id => KL.today.SKILLS.filter(s => s.course === id).map(s => s.id), id);
      const actual = await page.locator('.practice-choice').evaluateAll(rows => rows.map(a => a.hash.split('/').pop()));
      assert.deepEqual(actual.sort(), wanted.sort());
      await checkWidths(id);
    }
    assert.deepEqual(errors, []);
    console.log('Map and grade 7 skill links OK');
  } finally { await browser.close(); }
})().catch(err => { console.error(err); process.exitCode = 1; });
