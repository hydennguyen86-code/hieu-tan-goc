/* Learning path pages (lộ trình) for every hand: phone 390 px, enlarged text (root font 200%, like a large-text setting),
 * keyboard only, and no drag needed. FAKE learner only, offline, file://.
 *  1. The start check is done with the keyboard alone (Tab / Enter / Space): start, answer, next, practise.
 *  2. At 390 px with text at 200%: no horizontal scroll on the card, start check, result, skill practice, parents' report.
 *  3. Every question type the new pages can show works by taps or keys: no element needs dragging ([draggable] absent,
 *     order questions have up/down buttons, classify cards are placed by tapping).
 *   PLAYWRIGHT_PATH=<dir>/node_modules/playwright-core CHROME_PATH=<chrome> node tests/e2e/path-a11y.js
 */
'use strict';
const path = require('path');
const L = require('./lib');

function check(cond, msg) { if (!cond) throw new Error(msg); }
const URL = 'file://' + path.join(L.ROOT, 'index.html');

async function tabTo(page, selector, max) {
  for (let i = 0; i < (max || 80); i++) {
    await page.keyboard.press('Tab');
    if (await page.evaluate((s) => !!document.activeElement && document.activeElement.matches(s), selector)) return;
  }
  throw new Error('Tab never reached ' + selector);
}
async function noDrag(page, label) {
  const bad = await page.evaluate(() => ({ drag: document.querySelectorAll('[draggable="true"]').length,
    order: Array.from(document.querySelectorAll('.q-order .order-item')).filter((el) => !el.querySelector('[data-move]')).length }));
  check(!bad.drag && !bad.order, label + ': needs dragging ' + JSON.stringify(bad));
}

(async () => {
  const { browser, context, page, errors } = await L.open({ viewport: 'phone' });
  await context.setOffline(true);
  await page.goto(URL + '#/'); await page.waitForSelector('[data-act="new-learner"]');
  await page.click('[data-act="new-learner"]'); await page.fill('#learner-name', 'Be Thu Ban Phim'); await page.selectOption('#learner-grade', '3');
  await page.click('[data-view="profile-create"] button[type="submit"]'); await page.waitForSelector('.home');
  await page.addStyleTag({ content: 'html{font-size:200%!important}' });
  /* the older parts of the home page are not part of this check (see the Parents page note below); the new card must fit */
  const wide = await page.evaluate(() => Array.from(document.querySelectorAll('[data-view="today"] *')).filter((e) => e.getBoundingClientRect().right > innerWidth + 1).length);
  check(wide === 0, 'home card, text 200%: ' + wide + ' elements wider than the screen');

  /* 1: keyboard only */
  await tabTo(page, '[data-act="today-go"]'); await page.keyboard.press('Enter');
  await page.waitForSelector('[data-where-intro]');
  await page.addStyleTag({ content: 'html{font-size:200%!important}' });
  await L.assertNoHScroll(page, 'start check intro, text 200%');
  await tabTo(page, '[data-act="where-start"]'); await page.keyboard.press('Enter');
  const plan = await page.evaluate(() => window.KL.today.placementPlan('toan3').map((x) => x.question));
  for (let i = 0; i < plan.length; i++) {
    const q = plan[i];
    await page.waitForSelector('[data-where-step="' + (i + 1) + '"]');
    await noDrag(page, 'start check ' + (i + 1));
    if (q.type === 'mcq') {
      await page.waitForTimeout(200);   // a child reads first (the blind-click guard)
      const right = q.options.findIndex((o) => o.correct);
      await tabTo(page, '.question[data-qid="' + q.id + '"] .opt[data-opt="' + (i === 0 ? (right + 1) % q.options.length : right) + '"]');
      await page.keyboard.press('Enter');
    } else {
      await tabTo(page, '.question[data-qid="' + q.id + '"] .num-input');
      await page.keyboard.type(String(i === 0 ? q.answer + 1 : q.answer));
      await tabTo(page, '.question[data-qid="' + q.id + '"] [data-act="check"]'); await page.keyboard.press('Enter');
    }
    await page.waitForSelector('[data-act="where-next"]:not([hidden])');
    await L.assertNoHScroll(page, 'start check question ' + (i + 1) + ', text 200%');
    await tabTo(page, '[data-act="where-next"]'); await page.keyboard.press('Enter');
  }
  await page.waitForSelector('[data-where-done]');
  await L.assertNoHScroll(page, 'start check result, text 200%');
  await tabTo(page, '[data-act="where-practise"]'); await page.keyboard.press('Enter');
  await page.waitForSelector('[data-view="today-skill"]');
  await page.addStyleTag({ content: 'html{font-size:200%!important}' });
  await noDrag(page, 'skill practice');
  await L.assertNoHScroll(page, 'skill practice, text 200%');
  await L.shot(page, 'lotrinh-a11y-skill-200');

  /* 2: the parents' report at 200% */
  await L.enterParent(page);
  await page.addStyleTag({ content: 'html{font-size:200%!important}' });
  await page.waitForSelector('[data-path-report]', { state: 'attached' });
  await page.evaluate(() => document.querySelectorAll('.parent-profile:not([hidden]) details').forEach((d) => { d.open = true; }));   // every fold of the shown child open
  /* the older parts of the Parents page (subject tabs, gold table) still overflow at 200%: listed as an open issue in the PR;
     here only the new report must fit */
  const over = await page.evaluate(() => Array.from(document.querySelectorAll('[data-path-report] *')).filter((e) => e.getBoundingClientRect().right > innerWidth + 1).length);
  check(over === 0, 'parents report, text 200%: ' + over + ' elements wider than the screen');
  check(!errors.length, 'errors: ' + errors.join(' | '));
  await browser.close();
  console.log('path-a11y: keyboard-only start check, 390 px with text 200% on every new page, no dragging needed: OK');
})().catch((e) => { console.error(e); process.exit(1); });
