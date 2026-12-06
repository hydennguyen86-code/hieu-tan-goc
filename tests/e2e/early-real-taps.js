/* Grades 1–2, REAL voice, an impatient child: taps "Listen again", the small loudspeakers, an answer, Next and Back
 * again and again WHILE the app is still reading (0–450 ms after the previous tap, so many taps land before the voice
 * has even started). Chrome on Mac can go silent for the rest of the page when an utterance is cancelled before it
 * started (docs/LOP1-LOP2.md §9.1); js/speak.js must never do that. Checks:
 *   - after the storm, "Listen again" is read by the real voice to the end ("end", with "start" events: not mute);
 *   - no utterance was cancelled before it started (counted from the engine's own start/end events);
 *   - two readings never queue up in the engine (speak() while speechSynthesis still holds one of ours).
 * Prints the voice's start delays (speak -> start) so the grace time in js/speak.js can be checked against them.
 *   CHROME_PATH="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" node tests/e2e/early-real-taps.js
 *   BROWSER=webkit node tests/e2e/early-real-taps.js      TAPS=60 for a longer storm
 */
'use strict';
const assert = require('assert');
const path = require('path');
const L = require('./lib');
const { createGrade1 } = require('./early');

const TAPS = Number(process.env.TAPS || 40);

function instrument() {
  const ss = window.speechSynthesis; if (!ss) return;
  const R = window.__real = { utts: [], cutBeforeStart: [], queued: [], log: [] };
  const T = () => Math.round(performance.now());
  const sp = ss.speak.bind(ss), cc = ss.cancel.bind(ss);
  ss.speak = (u) => {
    const text = String(u.text);
    const rec = { text: text, sent: T(), start: null, end: null, cut: false };
    if (text.trim()) {
      if (R.utts.some((x) => x.text.trim() && x.end == null && !x.cut)) R.queued.push(text.slice(0, 30));
      R.utts.push(rec);
    }
    R.log.push(T() + ' speak "' + text.slice(0, 20) + '"');
    // wrap the app's handlers once it has set them (it sets them before calling speak)
    const os = u.onstart, oe = u.onend, oerr = u.onerror;
    u.onstart = (e) => { rec.start = T(); R.log.push(T() + ' start "' + text.slice(0, 12)); if (os) os(e); };
    u.onend = (e) => { rec.end = T(); R.log.push(T() + ' end "' + text.slice(0, 12)); if (oe) oe(e); };
    u.onerror = (e) => { rec.end = rec.end || T(); R.log.push(T() + ' error ' + e.error + ' "' + text.slice(0, 12)); if (oerr) oerr(e); };
    sp(u);
  };
  ss.cancel = () => {
    R.utts.forEach((x) => { if (x.end == null && !x.cut) { x.cut = true; if (x.start == null) R.cutBeforeStart.push(x.text.slice(0, 30)); } });
    R.log.push(T() + ' cancel');
    cc();
  };
}

async function main() {
  const { browser, context, page, errors } = await L.open({ timeScale: 0.02, context: { viewport: { width: 820, height: 1180 } } });
  await context.addInitScript(instrument);
  await page.reload(); await page.waitForSelector('html[data-ready="1"]');
  const out = [];
  let seed = Number(process.env.SEED || 7);
  const rnd = (n) => {   // mulberry32: the same storm on every run (SEED=<n> for another one)
    seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return (((t ^ (t >>> 14)) >>> 0) % n);
  };
  try {
    await createGrade1(page);
    await page.click('[data-subject-tab="toan1"]');
    await page.click('.course-page a.lesson-card[data-lesson="m1-numbers-10"]');
    await L.waitStep(page, 'hook');
    await page.waitForFunction(() => KL.speak.status() !== 'no-voice', null, { timeout: 5000 }).catch(() => {});
    const voice = await page.evaluate(() => [KL.speak.status(), KL.speak.voiceName('vi')]);
    assert.equal(voice[0], 'ok', 'a Vietnamese voice is available: ' + voice);
    await page.waitForFunction(() => !KL.speak.speaking(), null, { timeout: 30000 });
    await page.click('.step-body[data-step="hook"] .opt[data-opt="0"]');   // answer the hook so Next opens the next step

    const counts = {};
    for (let i = 0; i < TAPS; i++) {
      const step = await page.evaluate(() => (document.querySelector('.step-body') || {}).getAttribute ? document.querySelector('.step-body').getAttribute('data-step') : '');
      const acts = ['speak-again', 'speak-opt', 'nav'];
      if (step === 'hook') acts.push('answer');
      const act = acts[rnd(acts.length)];
      counts[act] = (counts[act] || 0) + 1;
      if (act === 'speak-again') await page.click('[data-act="speak-again"]');
      else if (act === 'speak-opt') await page.click('.step-body [data-act="speak-opt"] >> nth=0').catch(() => page.click('[data-act="speak-again"]'));
      else if (act === 'answer') await page.click('.step-body[data-step="hook"] .opt[data-opt="' + rnd(2) + '"]').catch(() => {});
      else if (step === 'hook') { await page.click('[data-act="step-next"]'); await L.waitStep(page, 'explore'); }
      else { await page.click('[data-act="step-back"]'); await L.waitStep(page, 'hook'); }
      await page.waitForTimeout(rnd(450));
    }
    out.push('storm: ' + TAPS + ' taps while reading (' + Object.keys(counts).map((k) => k + ' ' + counts[k]).join(', ') + ')');

    // the child stops and listens: the real voice must still speak, to the end
    await page.waitForTimeout(1200);
    const n0 = await page.evaluate(() => window.__real.utts.length);
    const t0 = Date.now();
    await page.click('[data-act="speak-again"]');
    await page.waitForFunction(() => KL.speak.speaking(), null, { timeout: 5000 });
    await page.waitForFunction(() => !KL.speak.speaking(), null, { timeout: 60000 });
    const R = await page.evaluate(() => window.__real);
    const reason = await page.evaluate(() => KL.speak.lastReason());
    const last = R.utts.slice(n0);
    if (reason !== 'end' || !last.length || last.some((x) => x.start == null)) console.log(R.log.slice(-200).join('\n') + '\n' + out.join('\n') + '\ncut BEFORE start during the storm: ' + R.cutBeforeStart.length);
    assert.equal(reason, 'end', 'after the storm, "Listen again" ended by itself (' + reason + '): the voice did not go silent');
    assert.ok(last.length && last.every((x) => x.start != null && x.end != null && !x.cut), 'every sentence of it started and ended');
    out.push('after the storm: "Nghe lại" read ' + last.length + ' sentence(s) in ' + ((Date.now() - t0) / 1000).toFixed(1) + ' s, ended "end"');
    const delays = R.utts.filter((x) => x.start != null).map((x) => x.start - x.sent).sort((a, b) => a - b);
    const q = (p) => delays[Math.min(delays.length - 1, Math.floor(p * delays.length))];
    out.push('voice start delay (speak -> start), ' + delays.length + ' utterances: median ' + q(0.5) + ' ms, p90 ' + q(0.9) + ' ms, max ' + delays[delays.length - 1] + ' ms');
    out.push('cut after start: ' + R.utts.filter((x) => x.cut && x.start != null).length + ', cut BEFORE start: ' + R.cutBeforeStart.length + ', queued behind another: ' + R.queued.length);
    console.log((process.env.CHROME_PATH ? 'Chrome ' : (process.env.BROWSER || 'chromium') + ' ') + (await browser.version()) + ', voice ' + voice[1] + '\n' + out.join('\n'));
    assert.deepEqual(R.cutBeforeStart, [], 'no utterance was cancelled before it started');
    assert.deepEqual(R.queued, [], 'two readings never queued up in the engine');
    if (errors.length) throw new Error(errors.join('\n'));
  } finally { await browser.close(); }
}
main().catch((e) => { console.error('FAIL', e.message); process.exit(1); });
