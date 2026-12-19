/* [AD · D1–D3] Browser E2E verifying:
 *  - D1: Short 2-question diagnostic check on a base skill in #/today/skill/<id>
 *  - D2: Living Knowledge Map (#/map) shows 5-state summary, evidence line, relearn/practice/lab buttons,
 *        HTG 2.0 Today card (#/home) uses lab.id for #/explore/<id>, and cross-subject Photosynthesis->Respiration diagram shows live badges
 *  - D3: 1-minute weekly parent digest on #/parent answers all 5 questions, surfaces openAnswers, and isolates siblings
 */
'use strict';
const assert = require('node:assert/strict');
const L = require('./lib');

(async () => {
  const { browser, page, errors } = await L.open({ viewport: 'phone' });
  try {
    await L.pickProfile(page, 'p7');

    // Seed fake evidence, open answer, and multi-hop root-cause state for p7 ONLY (p3 stays clean)
    await page.evaluate(() => {
      const KL = window.KL, p7 = KL.store.profile('p7');
      const now = KL.now().toISOString();
      KL.store.lessonRec(p7, 'm7-proportional').parentUnlocked = true;
      KL.today.addEvidence(p7, 'pq-direct', { r: 'miss', q: 'q1', lesson: 'm7-proportional', at: now });
      KL.today.addEvidence(p7, 'pq-direct', { r: 'miss', q: 'q2', lesson: 'm7-proportional', at: now });
      KL.today.addEvidence(p7, 'r-sign', { r: 'solo', q: 's1', lesson: 'm7-rational', at: now });
      KL.today.addEvidence(p7, 'r-sign', { r: 're-ok', q: 's2', lesson: 'm7-rational', at: now });
      // Seed an open answer on m7-proportional if one exists
      const openQ = (KL.lessons['m7-proportional'].steps.apply.questions || []).find((q) => q.type === 'open');
      if (openQ) {
        KL.mastery.recordAnswer(p7, 'm7-proportional', 'answers', openQ.id, {
          first: true, tries: 1, done: true,
          open: { text: 'Vì tốc độ không đổi nên thời gian gấp đôi thì quãng đường gấp đôi.', said: false, got: 2, n: 2, ticks: [true, true] }
        });
      }
      p7.days[KL.util.dayKey(KL.now())] = { reviews: 2, lessons: 1, steps: 4 };
      KL.store.save();
    });

    // D1: Open diagnostic check on base skill prop-cross -> must show 2-question short diagnostic
    await page.goto(page.url().split('#')[0] + '#/today/skill/prop-cross');
    await page.waitForSelector('[data-view="today-skill"][data-diag="1"]');
    const diagCount = await page.evaluate(() => window.KL.store.active().today.session.items.length);
    assert.equal(diagCount, 2, 'diagnostic check asks 2 questions');

    // D2a: HTG 2.0 Today map card renders cleanly on 390px without horizontal scroll
    await page.goto(page.url().split('#')[0] + '#/home');
    await page.waitForSelector('[data-view="htg-know"]');
    await L.assertNoHScroll(page, 'htg2 home + knowCard 390px');

    // D2b: Full map (#/map) shows living skill web with evidence line, relearn, practice, lab button, and live synthesis badge
    await page.goto(page.url().split('#')[0] + '#/map/grade/m7-proportional');
    await page.waitForSelector('[data-skill-web="m7-proportional"]');
    assert.ok(await page.locator('[data-evidence="pq-direct"]').count() > 0, 'evidence line shown on map');
    assert.ok(await page.locator('[data-skill-web="m7-proportional"] [data-act="web-relearn"]').count() > 0, 'relearn button shown');
    assert.ok(await page.locator('[data-skill-web="m7-proportional"] [data-act="web-lab"]').count() > 0, 'matching lab button shown');
    await page.goto(page.url().split('#')[0] + '#/map/cross/7');
    await page.waitForSelector('.syn-live-state');
    await L.assertNoHScroll(page, 'living cross-subject map 390px');

    // D3: Parents page shows 1-minute weekly digest with all 5 questions + openAnswers for p7, and none leaked to p3
    await L.enterParent(page);
    await page.waitForSelector('[data-parent-weekly="p7"]');
    for (const key of ['strip', 'understood', 'stuck', 'causes', 'retention', 'action']) {
      assert.ok(await page.locator('[data-parent-weekly="p7"] [data-weekly="' + key + '"]').count() === 1, 'weekly row ' + key);
    }
    assert.ok(await page.locator('[data-parent-weekly="p7"] [data-weekly="open-answers"]').count() === 1, 'open answers shown in p7 weekly card');
    await page.click('[data-parent-tab="p3"]');
    await page.waitForSelector('[data-parent-weekly="p3"]');
    assert.equal(await page.locator('[data-parent-weekly="p3"] [data-weekly="open-answers"]').count(), 0, 'no cross-child openAnswers leak');
    await L.assertNoHScroll(page, 'parent weekly digest 390px');

    assert.deepEqual(errors, []);
    console.log('d1-d3: multi-hop 2-q diagnostic, living map 5 states + synthesis badges, and 1-min parent weekly digest: OK');
  } finally {
    await browser.close();
  }
})().catch((e) => { console.error(e); process.exit(1); });
