/* [Fable] Captures the main screens at 1280x800 into docs/screenshots/final-*.png (viewport-sized, real UI over file://). */
'use strict';
const path = require('path');
const L = require('./lib');
const out = (n) => path.join(L.ROOT, 'docs', 'screenshots', 'final-' + n + '.png');
(async () => {
  const s = await L.open({ viewport: 'desktop' }); const page = s.page;
  const snap = async (n, sel) => { await page.waitForTimeout(450); await page.evaluate(() => document.querySelectorAll('.toast').forEach((e) => e.remove())); if (sel) await page.locator(sel).first().scrollIntoViewIfNeeded(); await page.screenshot({ path: out(n) }); };
  await snap('01-profiles');
  await L.pickProfile(page, 'p7');
  await L.runLesson(page, 'p7-friction', { wrong: ['p-error', 'p-area', 'a-rain'], onStep: async (st) => { if (st === 'explore') { await page.evaluate(() => { const r = document.querySelector('[data-role="pull"]'); r.value = 2.5; r.dispatchEvent(new Event('input', { bubbles: true })); }); await snap('04-lesson-explore-widget', '.explore-widget'); } } });
  await snap('05-lesson-done');
  await page.click('[data-act="redo"]'); await L.waitStep(page, 'practice');
  await page.evaluate(() => { KL.guard.config.timeScale = 0.4; });
  const q = page.locator('.question[data-qid="p-slope"]'); await q.scrollIntoViewIfNeeded(); await page.waitForTimeout(2600);
  await q.locator('.q-body .opt[data-opt="1"]').click(); await snap('06-wrong-analysis-locked', '.question[data-qid="p-slope"] .q-feedback');
  await q.locator('[data-gate]').waitFor(); await snap('07-understanding-gate', '.question[data-qid="p-slope"] [data-gate]');
  await page.evaluate(() => { KL.guard.config.timeScale = 0.01; });
  await page.click('[data-nav="home"]'); await page.waitForSelector('.home'); await snap('02-home');
  await snap('08-skills-radar', '[data-view="skills-card"]');
  await page.click('[data-nav="map"]'); await page.waitForSelector('.map-node'); await snap('03-map');
  await page.click('[data-nav="mistakes"]'); await page.waitForSelector('[data-view="mistakes"]'); await snap('09-mistakes');
  await page.click('[data-nav="arena"]'); await page.waitForSelector('[data-view="board"]'); await snap('10-contest');
  await snap('11-badges', '[data-view="badges"]');
  await L.enterParent(page);
  await page.waitForSelector('[data-view="parent"]'); await snap('12-parent');
  await snap('13-parent-ai', '[data-view="parent-ai"]');
  await page.click('[data-act="switch-profile"]'); await L.pickProfile(page, 'p3'); await snap('14-home-grade3');
  if (s.errors.length) { console.error(s.errors); process.exit(1); }
  await s.browser.close(); console.log('final shots OK');
})().catch((e) => { console.error(e); process.exit(1); });
