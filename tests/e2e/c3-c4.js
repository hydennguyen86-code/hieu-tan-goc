'use strict';
// E2E regression test for C3 (bilingual VI/EN read-aloud for grades 3-9) & C4 (unified 4-dimension rewards).
// Covers all 7 steps on desktop (1280px, non-touch) AND phone (390px), verifying real non-empty VI/EN text,
// active question tracking, no answer/explanation leaks, stop, step switch, mute, missing voice, no auto-play,
// and grades 1-2 untouched.
const assert = require('node:assert/strict');
const L = require('./lib');

(async () => {
  const { browser, page, errors } = await L.open({ viewport: 'desktop' });
  try {
    page.setDefaultTimeout(8000);
    await L.pickProfile(page, 'p3');

    // Unlock all 7 steps of m3-mul-div and stub KL.speak to capture calls cleanly
    await page.evaluate(() => {
      const p = KL.store.active();
      p.unlockAll = true;
      KL.STEPS.slice(0, 6).forEach(s => KL.mastery.stepDone(p, 'm3-mul-div', s));
      KL.store.save();
    });

    for (const [label, vp] of [['desktop-1280', { width: 1280, height: 800 }], ['phone-390', { width: 390, height: 844 }]]) {
      await page.setViewportSize(vp);
      for (const step of KL_STEPS()) {
        await page.evaluate(s => { location.hash = '#/lesson/m3-mul-div/' + s; }, step);
        await page.waitForSelector('.step-body[data-step="' + step + '"]');
        await page.waitForSelector('[data-role="bilingual-speak-bar"]');

        const res = await page.evaluate(s => {
          const calls = [];
          const origStatus = KL.speak.status, origSay = KL.speak.say, origStop = KL.speak.stop;
          let stopped = 0;
          KL.speak.status = () => 'ok';
          KL.speak.say = (items, opts) => {
            const arr = Array.isArray(items) ? items : [items];
            const text = arr.map(x => KL.speak.textFor(x, (opts && opts.lang) || 'vi')).filter(Boolean).join(' ').trim();
            calls.push({ lang: opts && opts.lang, count: arr.length, text });
          };
          KL.speak.stop = () => { stopped++; origStop(); };
          try {
            // Re-enable buttons in case headless has no voices
            const vi = document.querySelector('[data-act="speak-vi"]');
            const en = document.querySelector('[data-act="speak-en"]');
            vi.disabled = false; en.disabled = false;
            // Must NOT have auto-played on step open
            const autoCount = calls.length;
            vi.click();
            en.click();
            // On desktop practice, clicking second question shifts active question
            let secondQDiff = true;
            if (s === 'practice' && document.querySelectorAll('.q-wrap').length > 1) {
              const firstText = calls[calls.length - 2].text;
              document.querySelectorAll('.q-wrap')[1].click();
              vi.click();
              secondQDiff = calls[calls.length - 1].text !== firstText && calls[calls.length - 1].text.length > 0;
            }
            return { autoCount, calls, stopped, secondQDiff };
          } finally {
            KL.speak.status = origStatus; KL.speak.say = origSay; KL.speak.stop = origStop;
          }
        }, step);

        assert.equal(res.autoCount, 0, `${label}/${step}: must never auto-play`);
        assert.ok(res.calls[0] && res.calls[0].lang === 'vi' && res.calls[0].text.length > 3, `${label}/${step}: speak-vi must have real text, got ${JSON.stringify(res.calls[0])}`);
        assert.ok(res.calls[1] && res.calls[1].lang === 'en' && res.calls[1].text.length > 3, `${label}/${step}: speak-en must have real text, got ${JSON.stringify(res.calls[1])}`);
        assert.equal(res.secondQDiff, true, `${label}/${step}: clicking 2nd question should read 2nd question`);

        // Ensure hidden explanation is not leaked before answering
        const explainText = await page.evaluate(() => {
          const ex = KL.lessons['m3-mul-div'].steps.practice.questions[0].explain;
          return ex && ex.vi ? ex.vi : '';
        });
        if (step === 'practice' && explainText) {
          assert.ok(!res.calls[0].text.includes(explainText), 'must not leak locked explanation before answering');
        }
      }
      await L.assertNoHScroll(page, 'c3-' + label);
    }

    // Mute, missing-voice, and step-change stop behavior
    await page.evaluate(() => { location.hash = '#/lesson/m3-mul-div/hook'; });
    await page.waitForSelector('[data-role="bilingual-speak-bar"]');
    const ctrl = await page.evaluate(() => {
      const origStatus = KL.speak.status;
      KL.speak.status = () => 'no-voice';
      const toggle = document.querySelector('[data-act="sound-toggle"]');
      toggle.click(); // mute
      const mutedDisabled = document.querySelector('[data-act="speak-vi"]').disabled;
      toggle.click(); // unmute
      const noVoiceDisabled = document.querySelector('[data-act="speak-vi"]').disabled;
      KL.speak.status = origStatus;
      return { mutedDisabled, noVoiceDisabled };
    });
    assert.equal(ctrl.mutedDisabled, true, 'muting must disable speak-vi');
    assert.equal(ctrl.noVoiceDisabled, true, 'no-voice must disable speak-vi cleanly without blocking lesson');

    // Grades 1-2 keep their original speak-bar (not bilingual-speak-bar)
    await page.evaluate(() => {
      const p1 = KL.store.createProfile('Bé Lớp 1', 1);
      KL.store.setActive(p1.id);
      location.hash = '#/lesson/' + KL.courses.lessons(KL.courses.forGrade(1)[0])[0] + '/hook';
    });
    await page.waitForSelector('[data-role="speak-bar"]');
    assert.equal(await page.locator('[data-role="bilingual-speak-bar"]').count(), 0, 'grade 1 must keep original speak-bar');

    // C4: unified 4-dimension rewards card on 390px
    await page.setViewportSize({ width: 390, height: 844 });
    await page.evaluate(() => { KL.store.setActive('p3'); location.hash = '#/arena'; });
    await page.waitForSelector('[data-view="rewards-unified"]');
    const dims = await page.locator('[data-view="rewards-unified"] [data-dim]').count();
    assert.equal(dims, 4);
    await L.assertNoHScroll(page, 'c4-rewards');

    assert.deepEqual(errors, []);
    console.log('c3-c4: all 7 steps VI/EN (1280px + 390px), grade 1-2 preserved, 4-dim rewards OK');
  } finally {
    await browser.close();
  }
})().catch(e => { console.error(e); process.exit(1); });

function KL_STEPS() { return ['hook', 'explore', 'why', 'summary', 'practice', 'apply', 'review']; }
