'use strict';
const assert = require('node:assert/strict');
const L = require('./lib');
const drivers = require('./drivers-7');

(async () => {
  const { browser, page, errors } = await L.open({ viewport: 'phone' });
  try {
    await page.click('[data-act="new-learner"]');
    await page.fill('#learner-name', 'Hồ sơ thử Hóa 7');
    await page.selectOption('#learner-grade', '7');
    await page.click('[data-view="profile-create"] button[type="submit"]');
    await page.waitForSelector('.home');
    // Isolate this sequence from the earlier chapter's prerequisite.
    await page.evaluate(() => {
      KL.store.active().unlockAll = true;
      KL.store.save();
      location.hash = '#/subject/hoahoc7';
    });
    await page.waitForSelector('.course-page[data-course="hoahoc7"]');
    for (const [id, wrong] of [['c7-valence-read', 'p-ferric'], ['c7-formula-write', 'p-magnesium'], ['c7-formula-check', 'p-reduce']]) {
      assert.ok(await page.locator('[data-course="hoahoc7"] a[href="#/lesson/' + id + '"]').count(), id);
      await L.runLesson(page, id, { wrong: [wrong], explore: drivers[id],
        onStep: (step) => L.assertNoHScroll(page, id + '/' + step) });
      await page.reload();
      await page.waitForSelector('[data-view="lesson-done"]');
      const saved = await page.evaluate((lessonId) => KL.store.active().lessons[lessonId].status, id);
      assert.equal(saved, 'done');
      await page.evaluate(() => { location.hash = '#/subject/hoahoc7'; });
      await page.waitForSelector('.course-page[data-course="hoahoc7"]');
    }
    assert.deepEqual(errors, []);
    console.log('Ba bài Hóa 7: đủ 7 bước, widget tự tích, làm sai và tải lại vẫn còn tiến độ.');
  } finally { await browser.close(); }
})().catch((err) => { console.error(err); process.exitCode = 1; });
