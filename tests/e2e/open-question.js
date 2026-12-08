/* Own-words questions (type 'open') on a phone (390x844), FAKE profiles only:
 *  - grade 3: too short an answer is refused; a real one shows the key points; ticking 2 of 3 then "Done" shows the score,
 *    the child's words and the model answer; a reload keeps all of it.
 *  - "I said it" (answered out loud to a parent) works without typing.
 *  - grade 7: the same on m7-proportional, and the parent card lists both children's answers.
 *   node tests/e2e/open-question.js
 */
'use strict';
const path = require('path');
const L = require('./lib');

function check(cond, msg) { if (!cond) throw new Error(msg); }
const url = (h) => 'file://' + path.join(L.ROOT, 'index.html') + h;
const SHOTS = process.env.SHOTS;

async function openQ(page, id) {
  await page.evaluate((x) => { const r = KL.store.lessonRec(KL.store.active(), x); r.status = 'started'; r.stepsDone = ['hook', 'explore', 'why', 'summary', 'practice']; KL.store.save(); }, id);
  await page.goto(url('#/lesson/' + id + '/apply')); await L.waitStep(page, 'apply');
  const box = page.locator('.question[data-qid="a-own"]');
  await box.scrollIntoViewIfNeeded();
  return box;
}

(async () => {
  const { browser, page, errors } = await L.open({ viewport: 'phone' });
  await L.pickProfile(page, 'p3');
  await page.evaluate(() => { KL.store.active().unlockAll = true; KL.store.save(); });

  /* grade 3, written answer */
  let box = await openQ(page, 'm3-mul-div');
  check(await box.locator('[data-role="open-input"]').count() === 1, 'a text box to write in');
  await box.locator('[data-role="open-input"]').fill('5 hộp');
  await box.locator('[data-act="open-show"]').click();
  check(await box.locator('[data-open-short]').count() === 1 && await box.locator('[data-point]').count() === 0, 'too short: asked to write more');
  await box.locator('[data-role="open-input"]').fill('22 chia 4 được 5 dư 2. Được 5 hộp đầy.');
  await box.locator('[data-act="open-show"]').click();
  check(await box.locator('[data-point]').count() === 3, 'three key points to tick');
  check(await box.locator('[data-open-model]').count() === 0, 'the model answer waits until the child has ticked');
  if (SHOTS) await L.shot(page, 'open-tick-390');
  await box.locator('[data-point="0"]').check(); await box.locator('[data-point="1"]').check();
  await box.locator('[data-act="open-done"]').click();
  check(await box.getAttribute('data-done') === '1', 'done after self-check');
  const txt = await box.innerText();
  check(/2\/3/.test(txt) && /22 chia 4 được 5 dư 2/.test(txt) && await box.locator('[data-open-model]').count() === 1, 'score, own words and model answer: ' + txt.slice(0, 300));
  check(await box.locator('[data-point-done="1"]').count() === 2 && await box.locator('[data-point-done="0"]').count() === 1, 'ticked points marked, the missing one shown as not yet');
  check(await page.locator('.qg-toast, [class*="gold"]').filter({ hasText: 'Sửa sai' }).count() === 0, 'no "you fixed it" praise for an own-words answer');
  await L.assertNoHScroll(page, 'm3-mul-div open (390)');
  if (SHOTS) await L.shot(page, 'open-done-390');
  const rec = await page.evaluate(() => KL.store.active().lessons['m3-mul-div'].answers['a-own']);
  check(rec.done && rec.first === false && rec.open.got === 2 && rec.open.n === 3, 'saved: ' + JSON.stringify(rec));
  await page.reload(); await page.waitForSelector('html[data-ready="1"]'); await L.waitStep(page, 'apply');
  box = page.locator('.question[data-qid="a-own"]');
  check(/22 chia 4 được 5 dư 2/.test(await box.innerText()) && await box.locator('[data-open-model]').count() === 1, 'after a reload the answer and model are still there');

  /* said out loud */
  box = await openQ(page, 's3-heat');
  await box.locator('[data-act="open-said"]').click();
  check(await box.locator('[data-point]').count() === 3, 'said aloud: the parent ticks the points');
  for (const i of [0, 1, 2]) await box.locator('[data-point="' + i + '"]').check();
  await box.locator('[data-act="open-done"]').click();
  check(/3\/3/.test(await box.innerText()), 'all points ticked');
  check(await page.evaluate(() => KL.store.active().lessons['s3-heat'].answers['a-own'].first) === true, 'every point ticked counts as right');

  /* grade 7 */
  await page.goto(url('#/')); await page.waitForSelector('[data-profile]');
  await L.pickProfile(page, 'p7');
  await page.evaluate(() => { KL.store.active().unlockAll = true; KL.store.save(); });
  box = await openQ(page, 'm7-proportional');
  await box.locator('[data-role="open-input"]').fill('Lan sai vì 1 tuổi cao 75 cm, 10 tuổi cao 140 cm, không gấp 10 lần.');
  await box.locator('[data-act="open-show"]').click();
  await box.locator('[data-point="1"]').check(); await box.locator('[data-point="2"]').check();
  await box.locator('[data-act="open-done"]').click();
  await L.assertNoHScroll(page, 'm7-proportional open (390)');

  /* parent card (rendered directly: the parent page itself sits behind the PIN) */
  const lists = await page.evaluate(() => {
    const el = KL.views.parentInsights(); document.body.appendChild(el);
    return Array.from(el.querySelectorAll('[data-open-list]')).map((x) => x.querySelectorAll('[data-open-answer]').length);
  });
  check(lists.length === 2 && lists.reduce((a, b) => a + b, 0) === 3, 'parent card lists 2 + 1 own-words answers: ' + JSON.stringify(lists));
  /* family server with a local model: the parent picks the engine, the request carries it */
  const eng = await page.evaluate(() => {
    KL.family.hosted = true; KL.family.ai = true; KL.family.aiLocal = true;
    const el = KL.views.parentAI(() => {}); document.body.appendChild(el);
    const sel = el.querySelector('[data-role="ai-engine"]');
    const opts = Array.from(sel.options).map((o) => o.value + ':' + o.text);
    sel.value = 'local'; sel.dispatchEvent(new Event('change'));
    return { opts, saved: KL.ai.settings().engine };
  });
  check(eng.opts.length === 3 && eng.saved === 'local' && /Qwen/.test(eng.opts[0]), 'engine choice: ' + JSON.stringify(eng));
  check(!errors.length, errors.join('\n'));
  await browser.close();
  console.log('open-question: ĐẠT');
})().catch((e) => { console.error(e); process.exit(1); });
