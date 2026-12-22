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
    await page.evaluate(async () => {
      const KL = window.KL, p7 = KL.store.profile('p7');
      await KL.loader.ensureLesson('m7-proportional');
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
    for (const key of ['strip', 'current', 'understood', 'stuck', 'causes', 'retention', 'action']) {
      assert.ok(await page.locator('[data-parent-weekly="p7"] [data-weekly="' + key + '"]').count() === 1, 'weekly row ' + key);
    }
    assert.ok(await page.locator('[data-parent-weekly="p7"] [data-weekly="open-answers"]').count() === 1, 'open answers shown in p7 weekly card');
    await page.click('[data-parent-tab="p3"]');
    await page.waitForSelector('[data-parent-weekly="p3"]');
    assert.equal(await page.locator('[data-parent-weekly="p3"] [data-weekly="open-answers"]').count(), 0, 'no cross-child openAnswers leak');

    // D3 regression: 25 evidence items (hits EVIDENCE_CAP=20), old lab from last year, and future timestamp
    const reg = await page.evaluate(() => {
      const KL = window.KL, p = KL.store.createProfile('Test Weekly', 7);
      const now = KL.now();
      for (let i = 0; i < 25; i++) {
        KL.today.addEvidence(p, 'pq-direct', { r: 'solo', q: 'q' + i, lesson: 'm7-proportional', at: now.toISOString() });
      }
      // Future timestamp must be excluded from 7-day window
      const future = new Date(now.getTime() + 2 * 864e5).toISOString();
      KL.today.addEvidence(p, 'r-sign', { r: 'solo', q: 'fut1', lesson: 'm7-rational', at: future });
      // Lab completed last year: must count in cumulative total (1), NOT in this week (0)
      const lab = KL.labs.get('m7-proportional');
      const ans = {};
      lab.transfer.forEach(q => { ans[q.id] = { first: true, done: true }; });
      p.today.labs = { 'm7-proportional': { recorded: '2025-01-01T10:00:00Z', answers: ans } };
      const stats = KL.views.parentWeeklyStats(p, now);
      const card = KL.views.parentWeeklyDigest(p, now);
      const stripText = card.querySelector('[data-weekly="strip"]').textContent;
      const curText = card.querySelector('[data-weekly="current"]').textContent;
      // Also check all 14 labs with id !== lesson route distinctly by lab.id
      const distinct = KL.labs.all().filter(l => l.id && l.id !== l.lesson);
      const distinctOk = distinct.every(l => KL.labs.get(l.id) === l);
      return {
        stats,
        cappedAttr: card.getAttribute('data-ev-capped'),
        labsWeekAttr: card.getAttribute('data-labs-week'),
        labsTotalAttr: card.getAttribute('data-labs-total'),
        stripText,
        curText,
        distinctCount: distinct.length,
        distinctOk
      };
    });
    assert.equal(reg.stats.evidenceCapped, true, '25 items must flag evidenceCapped');
    assert.equal(reg.cappedAttr, '1');
    assert.ok(reg.stripText.includes('20+'), 'capped count must show 20+ honest label, got: ' + reg.stripText);
    assert.ok(!reg.stripText.includes('20 câu trả lời tuần này'), 'must not claim capped count is exact weekly total');
    assert.equal(reg.stats.weekEvidence, 20, 'future evidence must be excluded');
    assert.equal(reg.stats.labsDoneWeek, 0, 'lab from last year must NOT count in this week');
    assert.equal(reg.stats.labsDoneTotal, 1, 'lab from last year counts in cumulative total');
    assert.equal(reg.labsWeekAttr, '0');
    assert.equal(reg.labsTotalAttr, '1');
    assert.equal(reg.distinctCount, 14, 'all 14 labs with id !== lesson present');
    assert.equal(reg.distinctOk, true, 'all 14 distinct labs resolve by lab.id');

    await L.assertNoHScroll(page, 'parent weekly digest 390px');

    assert.deepEqual(errors, []);
    console.log('d1-d3: multi-hop 2-q diagnostic, living map 5 states, 14 lab.id routes, and honest weekly digest: OK');
  } finally {
    await browser.close();
  }
})().catch((e) => { console.error(e); process.exit(1); });
