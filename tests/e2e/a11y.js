/* Accessibility spot-checks in the real app (file://), FAKE data only:
 *  1. Text at 200%: the root font size is doubled (what a browser "text size 200%" setting does to rem/em-based CSS);
 *     on a phone (390×844) and a desktop the home page and every step of p8-pressure have no horizontal scroll,
 *     and the lesson can still be finished.
 *  2. Keyboard only: from the profile list, Tab/Enter open a learner, reach a lesson card, start the lesson, answer the
 *     hook and step on, and drive the p8-pressure widget (two guess-first games) with Tab + Enter/Space.
 *  3. Screen-reader view: the accessibility tree of each lesson step gives every button a name, every lesson picture
 *     an image role with a text alternative, and the widget's live message region is announced (aria-live).
 * A real screen reader (VoiceOver) cannot be driven from here; the tree check is the stand-in.
 *   node tests/e2e/a11y.js
 */
'use strict';
const path = require('path');
const L = require('./lib');

function check(cond, msg) { if (!cond) throw new Error(msg); }
const url = (h) => 'file://' + path.join(L.ROOT, 'index.html') + h;
const BIG = 'html{font-size:200% !important}';

async function tabTo(page, pred, max) {
  for (let i = 0; i < (max || 120); i++) {
    await page.keyboard.press('Tab');
    if (await page.evaluate(pred)) return true;
  }
  return false;
}

(async () => {
  const done = [];
  /* 1. 200% text */
  for (const viewport of ['phone', 'desktop']) {
    const { browser, page, errors } = await L.open({ viewport });
    await page.addStyleTag({ content: BIG });
    await L.pickProfile(page, 'p7');
    await page.addStyleTag({ content: BIG });
    await L.assertNoHScroll(page, 'home at 200% (' + viewport + ')');
    await page.evaluate(() => { KL.store.active().unlockAll = true; KL.store.save(); });
    await L.runLesson(page, 'p8-pressure', { onStep: async (s) => {
      await page.addStyleTag({ content: BIG });
      const fs = await page.evaluate(() => parseFloat(getComputedStyle(document.documentElement).fontSize));
      check(fs >= 30, 'root font is doubled: ' + fs);
      await L.assertNoHScroll(page, 'p8-pressure ' + s + ' at 200% (' + viewport + ')');
    } });
    check(!errors.length, 'errors: ' + errors.join(' | '));
    await browser.close();
    done.push('200% text, ' + viewport + ': home + p8-pressure 7 steps, no horizontal scroll');
  }

  /* 2. keyboard only */
  {
    const { browser, page, errors } = await L.open({ viewport: 'desktop' });
    check(await tabTo(page, () => document.activeElement && document.activeElement.matches('[data-profile="p7"]')), 'Tab reaches the grade-7 profile');
    await page.keyboard.press('Enter');
    await page.waitForSelector('.home');
    await page.evaluate(() => { KL.store.active().unlockAll = true; KL.store.save(); });
    await page.goto(url('#/home')); await page.waitForSelector('.home');
    check(await tabTo(page, () => document.activeElement && document.activeElement.matches('a.lesson-card')), 'Tab reaches a lesson card');
    const href = await page.evaluate(() => document.activeElement.getAttribute('href'));
    await page.keyboard.press('Enter');
    await page.waitForFunction((h) => location.hash.indexOf(h.replace('#', '')) >= 0, href);
    await L.waitStep(page, 'hook');
    check(await tabTo(page, () => document.activeElement && document.activeElement.matches('.step-body[data-step="hook"] .opt')), 'Tab reaches a hook option');
    await page.keyboard.press('Enter');
    await page.waitForSelector('.step-body[data-step="hook"] .opt.opt-picked');
    check(await tabTo(page, () => document.activeElement && document.activeElement.matches('[data-act="step-next"]')), 'Tab reaches "Next"');
    await page.keyboard.press('Enter');
    await L.waitStep(page, 'explore');
    done.push('keyboard: profile -> lesson card ' + href + ' -> hook answer -> next step');
    /* the pressure widget with the keyboard */
    await page.goto(url('#/lesson/p8-pressure/hook')); await L.waitStep(page, 'hook');
    await page.click('.step-body[data-step="hook"] .opt[data-opt="0"]'); await L.next(page); await L.waitStep(page, 'explore');
    const focusPress = async (sel, key) => {
      const ok = await page.evaluate((s) => { const e = document.querySelector(s); if (!e) return false; e.focus(); return document.activeElement === e; }, sel);
      check(ok, 'focusable: ' + sel);
      await page.keyboard.press(key || 'Enter');
    };
    for (const [g, ok] of [['face', [0, 1, 1]], ['force', [1, 1, 2]]]) {
      await focusPress('[data-role="mode"] [data-value="' + g + '"]', 'Space');
      for (let i = 0; i < 3; i++) { await focusPress('[data-role="' + g + '-case"] [data-value="' + i + '"]', 'Space'); await focusPress('[data-role="' + g + '-pick"] [data-value="' + ok[i] + '"]'); }
    }
    check(await page.locator('[data-task="explain"]').isChecked() && await page.locator('[data-task="faces"]').isChecked(), 'keyboard ticks the pressure tasks');
    done.push('keyboard: p8-pressure two games (Space, Enter) tick "faces" and "explain"');

    /* 3. accessibility tree */
    for (const step of ['explore', 'why']) {
      if (step === 'why') {   // Why opens after Explore: tick what is left (the hand-made tasks), then Next
        for (const cb of await page.locator('.step-body[data-step="explore"] [data-task]').all()) if (!(await cb.isChecked())) await cb.check();
        await L.next(page);
      }
      await L.waitStep(page, step);
      const info = await page.evaluate(() => {
        const body = document.querySelector('.step-body');
        const unnamed = [...body.querySelectorAll('button')].filter((b) => !(b.getAttribute('aria-label') || b.textContent.trim())).length;
        const svgs = [...body.querySelectorAll('svg.kl-svg, .figure-box svg')];
        const noAlt = svgs.filter((s) => !(s.getAttribute('role') === 'img' && (s.getAttribute('aria-label') || s.querySelector('title')))).length;
        const live = !!body.querySelector('[aria-live]');
        return { unnamed, svgs: svgs.length, noAlt, live };
      });
      check(info.unnamed === 0, step + ': ' + info.unnamed + ' buttons without a name');
      check(info.noAlt === 0, step + ': ' + info.noAlt + '/' + info.svgs + ' pictures without role=img + text alternative');
      if (step === 'explore') check(info.live, 'explore: the widget message is aria-live');
      done.push('a11y tree, ' + step + ': ' + info.svgs + ' pictures with a text alternative, every button named' + (step === 'explore' ? ', live message region' : ''));
    }
    check(!errors.length, 'errors: ' + errors.join(' | '));
    await browser.close();
  }
  done.forEach((d) => console.log(' - ' + d));
  console.log('a11y e2e OK');
})().catch((e) => { console.error(e); process.exit(1); });
