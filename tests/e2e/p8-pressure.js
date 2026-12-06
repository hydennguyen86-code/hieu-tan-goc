/* p8-pressure on a phone (390x844), the whole lesson through the real UI, FAKE data only:
 *  - Explore, predict -> try -> explain: the face buttons wait for a guess; a wrong guess is allowed; after the three
 *    faces the result is compared with the guess; a wrong reason gets feedback and does not tick "explain";
 *    the right one does. Then stack / same pressure / deepest are found by clicking.
 *  - Leaving in the middle of Explore and reloading keeps the ticked tasks.
 *  - Why: every force figure marks its point of action with a dot ON the pressed surface, and the red arrow starts
 *    there (SGK convention); nothing scrolls sideways.
 *  - Finishing saves the lesson: after a reload it is still passed.
 *   node tests/e2e/p8-pressure.js
 */
'use strict';
const path = require('path');
const L = require('./lib');

function check(cond, msg) { if (!cond) throw new Error(msg); }
const ID = 'p8-pressure';
const url = (h) => 'file://' + path.join(L.ROOT, 'index.html') + h;

(async () => {
  const { browser, page, errors } = await L.open({ viewport: 'phone' });
  await L.pickProfile(page, 'p7');
  await page.evaluate(() => { KL.store.active().unlockAll = true; KL.store.save(); });
  const ticked = (t) => page.locator('[data-task="' + t + '"]').isChecked();
  const click = async (role, v) => { const b = page.locator('[data-role="' + role + '"] [data-value="' + v + '"]'); await b.scrollIntoViewIfNeeded(); await b.click(); };

  /* part 1: explore, leave half way, reload */
  await page.goto(url('#/lesson/' + ID + '/hook')); await L.waitStep(page, 'hook');
  await page.click('.step-body[data-step="hook"] .opt[data-opt="0"]'); await L.next(page); await L.waitStep(page, 'explore');
  check(await page.locator('[data-role="face"] button[disabled]').count() === 3, 'faces wait for a guess');
  check(await page.getAttribute('[data-role="pilot"]', 'data-phase') === 'predict', 'starts with the prediction');
  await click('guess', 'big');   // a wrong guess on purpose
  check(await page.getAttribute('[data-role="pilot"]', 'data-phase') === 'test', 'the guess opens the test');
  for (const f of ['small', 'mid', 'big']) await click('face', f);
  check(await ticked('faces'), 'three faces tried -> "faces"');
  check(/khác với điều con đoán/.test(await page.innerText('[data-role="pilot"]')), 'the result is compared with the wrong guess');
  await click('reason', 'tall');
  check(await page.locator('[data-role="reason-fb"].fb-no').count() === 1 && !(await ticked('explain')), 'a wrong reason: feedback, no tick');
  await click('reason', 'area');
  check(await page.locator('[data-role="reason-fb"].fb-ok').count() === 1 && await ticked('explain'), 'the right reason ticks "explain"');
  await L.assertNoHScroll(page, ID + ' explore (390)');
  await L.shot(page, 'p8-pressure-pilot-phone');
  await page.reload(); await page.waitForSelector('html[data-ready="1"]');
  await page.goto(url('#/lesson/' + ID)); await L.waitStep(page, 'explore');
  check(await ticked('faces') && await ticked('explain'), 'after a reload the lesson opens at Explore with the pilot tasks kept');

  /* part 2: the rest of the lesson */
  await L.runLesson(page, ID, {
    explore: async (p) => {
      if (await p.getAttribute('[data-role="pilot"]', 'data-phase') === 'predict') await click('guess', 'small');
      await click('face', 'big'); await click('count', '2');       // 2 bricks on the big face: 2000 Pa
      await click('face', 'mid'); await click('count', '1');       // 1 brick on the middle face: 2000 Pa as well
      await click('face', 'small'); await click('count', '3');     // the deepest
      for (const t of ['faces', 'explain', 'stack', 'same-p', 'deepest']) check(await ticked(t), 'auto task "' + t + '" ticked by clicking');
    },
    onStep: async (s) => {
      await L.assertNoHScroll(page, ID + ' ' + s + ' (390)');
      if (s !== 'why') return;
      const figs = await page.$$eval('.step-body svg', (svgs) => svgs.map((svg) => {
        const dot = svg.querySelector('circle[data-role="point"]');
        if (!dot) return null;
        const cx = +dot.getAttribute('cx'), cy = +dot.getAttribute('cy');
        const r = dot.getBoundingClientRect();
        // the red force arrow is the thickest red shaft; one of its ends must be at the dot
        const shafts = [...svg.querySelectorAll('line, path')].filter((e) => /#?(dc2626|ef4444|DC2626)/i.test(e.getAttribute('stroke') || '') && +(e.getAttribute('stroke-width') || 0) >= 5);
        const ends = shafts.map((e) => {
          if (e.tagName === 'line') return [[+e.getAttribute('x1'), +e.getAttribute('y1')], [+e.getAttribute('x2'), +e.getAttribute('y2')]];
          const m = (e.getAttribute('d') || '').match(/^M\s*([\d.]+)[ ,]([\d.]+)\s*L\s*([\d.]+)[ ,]([\d.]+)/);   // svg.arrow(): "M x1,y1 L x2,y2 M head..."
          return m ? [[+m[1], +m[2]], [+m[3], +m[4]]] : [];
        }).flat();
        return { cx, cy, px: r.width, starts: ends.some(([x, y]) => Math.abs(x - cx) <= 2 && Math.abs(y - cy) <= 2), shafts: shafts.length };
      }).filter(Boolean));
      console.log('why figures (dot, arrow start): ' + JSON.stringify(figs));
      check(figs.every((f) => f.shafts), 'every marked figure has a red force arrow');
      check(figs.length >= 3, 'why: the table, the wall and the floor figures mark the point of action (' + figs.length + ')');
      figs.forEach((f, i) => { check(f.px >= 6, 'why figure ' + i + ': the dot is visible at 390 px (' + f.px.toFixed(1) + 'px)'); if (f.shafts) check(f.starts, 'why figure ' + i + ': the arrow starts at the dot ' + JSON.stringify(f)); });
      await L.shot(page, 'p8-pressure-why-phone');
    }
  });
  check(await page.getAttribute('[data-view="lesson-done"]', 'data-passed') === '1', 'lesson passed');
  await page.reload(); await page.waitForSelector('html[data-ready="1"]');
  const st = await page.evaluate((x) => KL.mastery.state(KL.store.active(), x), ID);
  check(st === 'passed' || st === 'mastered', 'after a reload the lesson is ' + st);
  check(!errors.length, 'errors: ' + errors.join(' | '));
  await browser.close();
  console.log('p8-pressure phone: pilot (wrong guess, wrong then right reason), reload mid-explore keeps tasks, point-of-action dots, lesson passed and saved: OK');
})().catch((e) => { console.error(e); process.exit(1); });
