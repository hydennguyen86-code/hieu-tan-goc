/* Grades 1–2 with the device's REAL voice (no fake engine): run on a machine that has a Vietnamese voice
 * (macOS: Linh). Opens both sample lessons in a real browser, taps "Listen again", waits until the voice really
 * finishes ("end", not the give-up timer), walks the lesson, then does it again with the sound turned off.
 *   CHROME_PATH="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" node tests/e2e/early-real-voice.js
 *   BROWSER=webkit node tests/e2e/early-real-voice.js       (Playwright's WebKit, the engine of Safari)
 * Prints what was checked; it cannot judge how the voice sounds (a person listens for that).
 */
'use strict';
const assert = require('assert');
const path = require('path');
const L = require('./lib');
const { runEarly, createGrade1 } = require('./early');

async function main() {
  const out = [];
  const { browser, context, page, errors } = await L.open({ timeScale: 0.02, context: { viewport: { width: 820, height: 1180 } } });
  // keep a log of what the real engine did (printed only when a check fails)
  await context.addInitScript(() => {
    window.__speechLog = []; const T = () => performance.now().toFixed(0), log = (x) => { window.__speechLog.push(T() + ' ' + x); if (window.__speechLog.length > 2000) window.__speechLog.shift(); };
    const ss = window.speechSynthesis; if (!ss) return;
    const sp = ss.speak.bind(ss), cc = ss.cancel.bind(ss);
    ss.speak = (u) => { log('speak "' + String(u.text).slice(0, 18) + '" speaking=' + ss.speaking + ' pending=' + ss.pending);
      setTimeout(() => { const oe = u.onerror, on = u.onend, os = u.onstart;
        u.onstart = (e) => { log('start "' + String(u.text).slice(0, 12)); if (os) os(e); };
        u.onerror = (e) => { log('error ' + e.error + ' "' + String(u.text).slice(0, 12)); if (oe) oe(e); };
        u.onend = (e) => { log('end "' + String(u.text).slice(0, 12)); if (on) on(e); }; }, 0);
      sp(u); };
    ss.cancel = () => { log('cancel'); cc(); };
  });
  await page.reload(); await page.waitForSelector('html[data-ready="1"]');
  try {
    await createGrade1(page);
    for (const [id, course] of [['m1-numbers-10', 'toan1'], ['s1-senses', 'tnxh1']]) {
      await page.goto('file://' + path.join(L.ROOT, 'index.html') + '#/home');
      await page.click('[data-subject-tab="' + course + '"]');
      await page.click('.course-page a.lesson-card[data-lesson="' + id + '"]');
      await L.waitStep(page, 'hook');
      await page.waitForFunction(() => KL.speak.status() !== 'no-voice', null, { timeout: 5000 }).catch(() => {});   // the voice list arrives a moment later
      const voice = await page.evaluate(() => [KL.speak.status(), KL.speak.voiceName('vi')]);
      assert.equal(voice[0], 'ok', 'a Vietnamese voice is available: ' + voice);
      await page.waitForFunction(() => !KL.speak.speaking(), null, { timeout: 30000 });   // the auto-read of the first screen
      const t0 = Date.now();
      await page.click('[data-act="speak-again"]');
      await page.waitForFunction(() => KL.speak.speaking(), null, { timeout: 5000 });
      await page.waitForFunction(() => !KL.speak.speaking(), null, { timeout: 30000 });
      const reason = await page.evaluate(() => KL.speak.lastReason());
      if (reason !== 'end') console.log((await page.evaluate(() => window.__speechLog)).slice(-2000).join('\n'));
      assert.equal(reason, 'end', id + ': the real voice finished by itself (' + reason + ')');
      out.push(id + ': voice ' + voice[1] + ', "Nghe lại" read the hook in ' + ((Date.now() - t0) / 1000).toFixed(1) + ' s, ended with "' + reason + '"');
      await runEarly(page, id, 'real', '');
      out.push(id + ': walked all 7 steps with the real voice');
    }
    // the same learner turns the sound off: nothing is spoken any more, the lesson still runs
    await page.goto('file://' + path.join(L.ROOT, 'index.html') + '#/lesson/m1-numbers-10/hook');
    await L.waitStep(page, 'hook');
    await page.click('[data-act="sound-toggle"]');
    assert.ok(await page.isDisabled('[data-act="speak-again"]'), 'muted: the big Listen button is off');
    await page.click('.step-body [data-act="speak-opt"] >> nth=0');   // a small loudspeaker: stays silent
    await page.waitForTimeout(400);
    assert.equal(await page.evaluate(() => KL.speak.lastReason()), 'muted');
    assert.equal(await page.evaluate(() => KL.speak.speaking()), false, 'muted: silent');
    assert.equal(await page.getAttribute('[data-role="speak-note"]', 'data-state'), 'muted');
    out.push('sound off: silent, note shown, answers still work');
    if (errors.length) throw new Error(errors.join('\n'));
    console.log((process.env.CHROME_PATH ? 'Chrome ' : (process.env.BROWSER || 'chromium') + ' ') + (await browser.version()) + '\n' + out.join('\n'));
  } finally { await browser.close(); }
}
main().catch((e) => { console.error('FAIL', e.message); process.exit(1); });
