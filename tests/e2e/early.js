/* Grades 1–2 end to end (docs/LOP1-LOP2.md): create a grade-1 learner, open each sample lesson from its subject page,
 * walk all 7 steps by tapping only (no typing), and check the progress is saved and survives a reload.
 * Speech runs on a FAKE engine (window.speechSynthesis replaced before the app loads), one run per situation:
 *   sound   - a Vietnamese voice; "Listen again" and the auto-read after a tap must speak Vietnamese without symbols.
 *             The child taps Next, "Listen again" and answers while the app is still reading (as children do): the old
 *             reading stops, the new screen is heard to the end, nothing is cancelled before it started (Chrome on Mac
 *             goes silent after that) and two readings never queue up. The fake voice starts 5 / 80 / 250 ms after
 *             speak() on phone / ipad / desktop (TTS_START=<ms> to force one); tests/speak-engine.test.js covers more.
 *   muted   - the child turns the sound off on the first screen: nothing more is spoken, the lesson still works
 *   novoice - the device has only an English voice: a plain note, the speak button is disabled, the lesson still works
 *   noengine- the browser has no speechSynthesis at all
 *   error   - every utterance fails: a note says the sound is broken, the lesson still works
 *   hang    - the engine never says "end" (seen on Safari): the app gives up by itself, the lesson still works
 * Real voices (Linh on macOS) are checked by tests/e2e/early-real-voice.js.
 *   node tests/e2e/early.js                 (Chromium)    BROWSER=webkit node tests/e2e/early.js
 *   MODES=sound,muted node tests/e2e/early.js     SHOTS=<dir> to keep screenshots
 */
'use strict';
const assert = require('assert');
const path = require('path');
const L = require('./lib');

// In unlock order: m1-compare and m1-part-whole need m1-numbers-10, m1-add-sub-10 needs m1-part-whole (Toán 1, đợt 2).
const ALL = [{ id: 'm1-numbers-10', course: 'toan1' }, { id: 's1-senses', course: 'tnxh1' },
  { id: 'm1-compare', course: 'toan1' }, { id: 'm1-part-whole', course: 'toan1' }, { id: 'm1-add-sub-10', course: 'toan1' }];
const LESSONS = process.env.LESSONS ? ALL.filter((l) => process.env.LESSONS.split(',').indexOf(l.id) >= 0) : ALL;
const MODES = (process.env.MODES || 'sound,muted,novoice,noengine,error,hang').split(',');
const START_MS = { phone: 5, ipad: 80, desktop: 250 };
const VIEW = { phone: { width: 390, height: 844 }, ipad: { width: 820, height: 1180 }, desktop: { width: 1280, height: 800 } };

function fakeSpeech(arg) {
  const mode = typeof arg === 'string' ? arg : arg.mode;
  const startMs = arg && arg.startMs != null ? arg.startMs : 5;   // a real voice starts ~50–300 ms after speak()
  window.__TTS = { log: [], mode: mode, stalls: [], overlaps: [], cancels: 0 };
  window.__KL_SPEECH_TIMEOUT_SCALE = mode === 'sound' ? 0.3 : 0.02;   // "hang": give up quickly instead of after a real voice's few seconds
  if (mode === 'noengine') { try { Object.defineProperty(window, 'speechSynthesis', { value: undefined, configurable: true }); } catch (e) { /* ignore */ } return; }
  const voices = mode === 'novoice'
    ? [{ name: 'Samantha', lang: 'en-US', localService: true, default: true }]
    : [{ name: 'Linh', lang: 'vi-VN', localService: true, default: false }, { name: 'Samantha', lang: 'en-US', localService: true, default: true }];
  // Like a real engine: ONE queue. speak() while something is queued waits behind it; the head starts startMs later
  // (fires "start"), then "end"; cancel() empties the whole queue (each cut one gets a late error "interrupted").
  // Each log entry says whether it was read to the end (done) or cut (cancelled), so the test can tell "heard" from
  // "started then cut".
  let queue = [];
  const text = (e) => String(e.u.text).trim();
  function begin() {
    const h = queue[0];
    if (!h || h.begun) return;
    h.begun = true;
    h.t1 = setTimeout(() => {
      if (queue[0] !== h) return;
      h.started = true;
      if (h.u.onstart) h.u.onstart({});
      if (queue[0] !== h || mode === 'hang') return;   // cut in onstart / "hang": never says "end"
      h.t2 = setTimeout(() => {
        if (queue[0] !== h) return;
        queue.shift();
        if (mode === 'error') { if (h.u.onerror) h.u.onerror({ error: 'synthesis-failed' }); }
        else { h.done = true; if (h.u.onend) h.u.onend({}); }
        begin();
      }, mode === 'sound' ? 50 : 15);   // "sound": slow enough that a tap can land while the question is still being read
    }, startMs);
  }
  const fake = {
    getVoices() { return voices; },
    speak(u) {
      window.__TTS.calls = (window.__TTS.calls || 0) + 1;   // every call, the silent unlock included
      const entry = { u: u, text: u.text, lang: u.lang, voice: u.voice && u.voice.name, done: false, cancelled: false, started: false };
      if (text(entry)) {
        // the app hands over one reading at a time: a sentence queued behind an unfinished one means two readings overlap
        if (queue.some((x) => text(x))) window.__TTS.overlaps.push(location.hash + ' ' + String(u.text).slice(0, 24));
        window.__TTS.log.push(entry);
      }
      queue.push(entry);
      begin();
    },
    // A real Chrome on Mac can stop speaking for the rest of the page once an utterance is cut before it has even
    // started (found with tests/e2e/early-real-voice.js): the app must never do that, however the child taps.
    cancel() {
      window.__TTS.cancels++;
      const gone = queue; queue = [];
      gone.forEach((e) => {
        if (!e.started && text(e)) window.__TTS.stalls.push(location.hash + ' ' + String(e.u.text).slice(0, 24));
        e.cancelled = true;
        clearTimeout(e.t1); clearTimeout(e.t2);
        setTimeout(() => { if (e.u.onerror) e.u.onerror({ error: 'interrupted' }); }, 1);
      });
    },
    pause() {}, resume() {}, addEventListener() {}
  };
  Object.defineProperty(window, 'speechSynthesis', { value: fake, configurable: true });
  window.SpeechSynthesisUtterance = function (t) { this.text = t; };
}

async function spoken(page) { return page.evaluate(() => (window.__TTS ? window.__TTS.log.map((x) => x.text) : [])); }
/** A child who listens: wait until the app has finished reading (real or fake voice; muted ends at once). */
async function listen(page) { await page.waitForFunction(() => !window.KL || !KL.speak || !KL.speak.speaking(), null, { timeout: 60000 }); }
/** Fake voice only: how many sentences have been sent so far (a mark for heardAfter). */
async function mark(page) { return page.evaluate(() => window.__TTS.log.length); }
/** Fake voice only: a sentence starting with `start`, sent after the mark, is read TO THE END (not cut, not lost). */
async function heardAfter(page, n, start, what) {
  await page.waitForFunction((a) => window.__TTS.log.slice(a.n).some((x) => x.done && String(x.text).indexOf(a.s) === 0), { n: n, s: start }, { timeout: 8000 })
    .catch(async () => { throw new Error(what + ': "' + start + '" was not read to the end; sent since: ' + (await page.evaluate((k) => window.__TTS.log.slice(k).map((x) => x.text + (x.done ? '' : x.cancelled ? ' [cut]' : ' [...]')).join(' | '), n))); });
}
/** Sound mode: tap Next, then the new screen's first words (its step name) are heard whole, whatever was being read. */
async function nextHeard(page, mode, step) {
  const n = mode === 'sound' ? await mark(page) : 0;
  await L.next(page);
  await L.waitStep(page, step);
  if (mode === 'sound') await heardAfter(page, n, await page.evaluate((s) => KL.speak.textFor(KL.i18n.t('step_' + s), 'vi'), step), 'after Next to ' + step);
}

async function createGrade1(page) {
  await page.click('[data-act="new-learner"]');
  await page.fill('#learner-name', 'Bin');
  await page.selectOption('#learner-grade', '1');
  await page.click('form[data-view="profile-create"] button[type="submit"]');
  await page.waitForSelector('.home');
  assert.equal(await page.getAttribute('html', 'data-grade'), '1');
  assert.equal(await page.getAttribute('html', 'data-lang'), 'vi', 'grade 1 starts in Vietnamese only');
}

/** One mcq with two big picture buttons; wrongFirst: a wrong tap, the read-aloud analysis, "Try again", then the right one. */
async function answerEarly(page, box, q, wrongFirst) {
  const right = q.options.findIndex((o) => o.correct);
  assert.equal(q.options.length, 2, q.id + ' grade 1 has two answers');
  assert.equal(await box.locator('.opt.opt-big').count(), 2, q.id + ' shows two big buttons');
  assert.equal(await box.locator('input, textarea').count(), 0, q.id + ' asks for no typing');
  if (wrongFirst) {
    for (let i = 0; i < 6 && !(await box.locator('[data-analysis]').count()); i++) {   // a too-quick tap is not marked: tap again, like a child
      await listen(page);
      await page.waitForTimeout(60);
      await box.locator('.opt[data-opt="' + (1 - right) + '"]').click();
    }
    await box.locator('[data-analysis]').waitFor();
    assert.equal(await box.locator('[data-gate]').count(), 0, 'grade 1 has no written gate');
    await box.locator('[data-act="retry"]').click({ timeout: 8000 });
  }
  for (let i = 0; i < 6; i++) {
    await listen(page);
    await page.waitForTimeout(40);
    await box.locator('.opt[data-opt="' + right + '"]').click();
    if ((await box.getAttribute('data-done')) === '1') return;
  }
  throw new Error(q.id + ' never accepted the right answer');
}

/** A child's tap: never within a few ms of the previous one (sound mode only; other modes stay fast). */
let PACE = 0;
async function tap(page, sel) { await page.click(sel); if (PACE) await page.waitForTimeout(PACE); }

async function explore(page, id) {
  if (id === 'm1-numbers-10') {
    await page.click('[data-role="view-count"]');
    const n = await page.locator('[data-role="tc-board"] .tc-apple').count();
    for (let i = 0; i < n; i++) await tap(page, '[data-role="tc-board"] [data-apple="' + i + '"]');
    await tap(page, '[data-role="tc-board"] [data-apple="0"]');   // counted twice: the widget says so, the count stays
    await tap(page, '[data-role="shuffle"]');
    for (let i = 0; i < n; i++) await tap(page, '[data-role="tc-board"] [data-apple="' + i + '"]');
    await tap(page, '[data-role="view-frame"]');
    for (let i = 0; i < 10; i++) if (await page.isEnabled('[data-role="frame-plus"]')) await tap(page, '[data-role="frame-plus"]');
    for (let i = 0; i < 10; i++) if (await page.isEnabled('[data-role="frame-minus"]')) await tap(page, '[data-role="frame-minus"]');
  } else if (id === 'm1-compare') {
    await listen(page);   // a child who listens to the task list before touching the widget
    for (let i = 0; i < 12 && await page.isEnabled('[data-role="pair"]'); i++) await tap(page, '[data-role="pair"]');
    assert.equal(await page.getAttribute('[data-role="mc-board"]', 'data-paired'), '4', '5 cups and 4 spoons make 4 pairs');
    await tap(page, '[data-role="spread"]');   // "Dàn ra": the cups spread out, the pairs stay
    await tap(page, '[data-role="mc-signs"] [data-sign="<"]');   // a wrong sign is not accepted
    assert.match(await page.textContent('[data-role="mc-sum"]'), /\?/);
    await tap(page, '[data-role="mc-signs"] [data-sign=">"]');
    assert.match(await page.textContent('[data-role="mc-sum"]'), /5\s*>\s*4/);
    await tap(page, '[data-role="new-set"]');   // 6 and 6
    for (let i = 0; i < 12 && await page.isEnabled('[data-role="pair"]'); i++) await tap(page, '[data-role="pair"]');
    await tap(page, '[data-role="mc-signs"] [data-sign="="]');
  } else if (id === 'm1-part-whole') {
    await listen(page);   // a child who listens to the task list before touching the widget
    assert.equal(await page.getAttribute('[data-role="pw-board"]', 'data-split'), '7-0');
    await tap(page, '[data-role="pw-board"] .pw-left');   // tapping a red bead moves one across
    assert.equal(await page.getAttribute('[data-role="pw-board"]', 'data-split'), '6-1');
    for (let i = 0; i < 8 && await page.isEnabled('[data-role="to-right"]'); i++) await tap(page, '[data-role="to-right"]');
    assert.equal(await page.locator('[data-role="pw-found"] [data-found]').count(), 8, 'all 8 ways to split 7 are listed');
    for (let i = 0; i < 3; i++) await tap(page, '[data-role="n-plus"]');
    await tap(page, '[data-role="to-right"]');
    assert.equal(await page.getAttribute('[data-role="pw-board"]', 'data-split'), '9-1');
  } else if (id === 'm1-add-sub-10') {
    await listen(page);   // a child who listens to the task list before touching the widget
    await tap(page, '[data-role="go"]');
    assert.equal(await page.getAttribute('[data-role="nl-board"]', 'data-expr'), '4 + 3 = 7');
    assert.equal(await page.locator('[data-role="nl-board"] .nl-hop').count(), 3, 'three hops');
    await tap(page, '[data-role="op-sub"]');
    await tap(page, '[data-role="go"]');
    assert.equal(await page.getAttribute('[data-role="nl-board"]', 'data-expr'), '4 − 3 = 1');
    for (let i = 0; i < 3; i++) await tap(page, '[data-role="b-plus"]');
    await tap(page, '[data-role="go"]');   // 4 − 6: not enough to take away
    assert.equal(await page.locator('[data-role="nl-board"] .nl-missing').count(), 2, '2 missing dots are shown');
    for (let i = 0; i < 6; i++) await tap(page, '[data-role="b-minus"]');
    await tap(page, '[data-role="go"]');
    await tap(page, '[data-role="view-frame"]');
    await tap(page, '[data-role="op-add"]');
    for (let i = 0; i < 2; i++) await tap(page, '[data-role="b-plus"]');
    await tap(page, '[data-role="go"]');
    assert.equal(await page.locator('[data-role="nl-board"] .nl-new').count(), 2, 'ten frame: 2 red dots added');
    await tap(page, '[data-role="op-sub"]');
    for (let i = 0; i < 5; i++) await tap(page, '[data-role="b-plus"]');
    await tap(page, '[data-role="go"]');   // 4 − 7 in the ten frame: 3 missing dots are shown there too
    assert.equal(await page.locator('[data-role="nl-board"] .nl-missing').count(), 3, 'ten frame: 3 missing dots are shown');
  } else {
    await tap(page, '[data-role="view-room"]');
    await tap(page, '[data-role="light"]');
    assert.equal(await page.getAttribute('[data-role="dr-room"]', 'data-seen'), '', 'light off: nothing can be seen');
    await tap(page, '[data-role="torch"]');
    await tap(page, '[data-role="aim-right"]');
    assert.equal(await page.getAttribute('[data-role="dr-room"]', 'data-seen'), 'ball');
    await tap(page, '[data-role="view-drum"]');
    await tap(page, '[data-role="hit-soft"]');
    await tap(page, '[data-role="hit-strong"]');
  }
  const tasks = await page.locator('[data-task]').count();
  for (let i = 0; i < tasks; i++) assert.ok(await page.locator('[data-task]').nth(i).isChecked(), id + ': every explore task ticks itself from the widget');
}

async function runEarly(page, id, mode, shots) {
  PACE = mode === 'sound' || mode === 'real' ? 150 : 0;
  const lesson = await page.evaluate((x) => JSON.parse(JSON.stringify(KL.lessons[x])), id);
  const shot = async (name) => { if (shots) await L.shot(page, shots + '-' + name); };

  await L.waitStep(page, 'hook');
  await page.locator('[data-role="speak-bar"]').waitFor();
  const note = page.locator('[data-role="speak-note"]');
  if (mode === 'muted') {   // the switch is remembered per learner: the second lesson starts muted already
    if ((await note.getAttribute('data-state')) !== 'muted') await page.click('[data-act="sound-toggle"]');
    await page.evaluate(() => { if (window.__TTS.mark == null) window.__TTS.mark = window.__TTS.log.length; });   // read before the tap on "Sound off" is fine
    assert.equal(await note.getAttribute('data-state'), 'muted');
  }
  if (mode === 'novoice') { assert.equal(await note.getAttribute('data-state'), 'no-voice'); assert.ok(await page.isDisabled('[data-act="speak-again"]'), 'no voice: the big speak button is off'); }
  if (mode === 'noengine') assert.equal(await note.getAttribute('data-state'), 'no-engine');
  const before = (await spoken(page)).length;
  if (mode === 'sound' || mode === 'error' || mode === 'hang') await page.click('[data-act="speak-again"]');
  if (mode === 'sound') {
    // sentences are read one after another: wait until the question itself has been read after the tap
    await page.waitForFunction((a) => window.__TTS.log.slice(a.n).some((x) => x.text.indexOf(a.q) >= 0), { n: before, q: lesson.steps.hook.prompt.vi.slice(0, 12) }, { timeout: 5000 });
    const log = await page.evaluate(() => window.__TTS.log.map((x) => ({ lang: x.lang, voice: x.voice })));
    assert.ok(log.every((x) => x.lang === 'vi-VN' && x.voice === 'Linh'), 'Vietnamese voice is used');
  }
  if (mode === 'error') await page.waitForSelector('[data-role="speak-note"][data-state="error"]');
  await shot('hook');
  await listen(page);
  if (mode === 'sound') await heardAfter(page, before, lesson.steps.hook.prompt.vi.slice(0, 12), '"Listen again" tapped while the screen was starting to read');
  await page.click('.step-body[data-step="hook"] .opt[data-opt="' + (lesson.steps.hook.answer || 0) + '"]');
  if (mode === 'sound') {   // Next tapped WHILE the answer's feedback is being read (a child does not wait): stopped, the new screen heard whole
    await page.waitForFunction(() => KL.speak.speaking(), null, { timeout: 5000 });
    await page.waitForTimeout(70);
  } else await listen(page);
  await nextHeard(page, mode, 'explore');
  if (mode === 'sound') await page.waitForFunction((t) => window.__TTS.log.some((x) => x.text.indexOf(t) >= 0), lesson.steps.explore.intro.vi.slice(0, 10), { timeout: 5000 });   // a new screen reads itself after the tap on Next
  await explore(page, id);
  await shot('explore');
  await nextHeard(page, mode, 'why');
  let wrongDone = false;
  for (let guard = 0; guard < 60; guard++) {
    await listen(page);
    const more = page.locator('[data-act="chain-next"]:visible');
    if (await more.count()) { await more.first().click(); await listen(page); continue; }
    const qid = await page.evaluate(() => { const el = [...document.querySelectorAll('.step-body .question[data-done="0"]')].find((e) => e.offsetParent !== null); return el ? el.getAttribute('data-qid') : null; });
    if (qid) {
      const q = lesson.steps.why.blocks.find((b) => b.type === 'check' && b.question.id === qid).question;
      await answerEarly(page, page.locator('.step-body .question[data-qid="' + qid + '"]'), q, !wrongDone);
      wrongDone = true;
      continue;
    }
    break;
  }
  await shot('why');
  if (mode === 'sound') {   // the closing line of every chain and every callout was HEARD (read to the end, not cut by the next reading)
    const heard = await page.evaluate(() => window.__TTS.log.filter((x) => x.done).map((x) => x.text).join(' | '));
    const must = [];
    lesson.steps.why.blocks.forEach((b) => {
      if (b.type === 'chain') must.push(b.items[b.items.length - 1].text.vi);
      if (b.type === 'callout') must.push(b.text.vi);
    });
    for (const t of must) {   // compare with the words the voice says ("3 > 5" is read "3 lớn hơn 5")
      const spokenForm = await page.evaluate((x) => KL.speak.textFor({ vi: x, en: x }, 'vi'), t);
      assert.ok(heard.indexOf(spokenForm.slice(0, 14)) >= 0, id + ': "' + t + '" was not heard to the end');
    }
  }
  await nextHeard(page, mode, 'summary');
  if (await page.locator('.terms-fold, .terms').count()) throw new Error('grade 1 hides the word table');
  await shot('summary');
  await L.next(page);   // practice: the question's own early-tap check below needs the reading still going, so no wait here

  for (const step of ['practice', 'apply']) {
    await L.waitStep(page, step);
    const qs = lesson.steps[step].questions;
    for (let i = 0; i < qs.length; i++) {
      const wrap = page.locator('.q-wrap[data-q-index="' + i + '"]');
      assert.ok(await wrap.isVisible(), step + ' question ' + (i + 1) + ' is on screen');
      if (mode === 'sound' && step === 'practice' && i === 0) {   // a tap while the question is still being read is not marked
        await page.waitForFunction((t) => KL.speak.readingTag() === t, 'q:' + qs[0].id, { timeout: 5000 });
        await wrap.locator('.opt[data-opt="' + qs[0].options.findIndex((o) => o.correct) + '"]').click();
        await wrap.locator('[data-fast]').waitFor();
        assert.equal(await wrap.locator('.question').getAttribute('data-done'), '0', 'tapping before the question was heard is not marked');
      }
      assert.equal(await page.locator('.step-body .q-wrap:visible').count(), 1, 'one question per screen');
      await answerEarly(page, wrap.locator('.question'), qs[i], step === 'practice' && i === 0);
      if (i === 0) await shot(step);
      if (i < qs.length - 1) await wrap.locator('[data-act="q-next"]').click();
    }
    if (step === 'practice') await nextHeard(page, mode, 'apply');   // tapped while "Đúng rồi!…" is being read
    else await nextHeard(page, mode, 'review');
  }

  for (let i = 0; i < lesson.steps.review.cards.length; i++) {
    await page.click('.review-stage [data-act="flip"]');
    assert.equal(await page.locator('.review-stage [data-rate]').count(), 2, 'two big rating buttons');
    if (i === 0) await shot('review');
    await page.click('.review-stage [data-rate="good"]');
  }
  await page.waitForSelector('[data-cards-done="1"]');
  await L.next(page);
  await page.waitForSelector('[data-view="lesson-done"]');
  await shot('done');
  return lesson;
}

async function main() {
  const shotsDir = process.env.SHOTS || '';
  const results = [];
  for (const mode of MODES) {
    for (const view of (mode === 'sound' ? ['phone', 'ipad', 'desktop'] : ['phone'])) {
      const { browser, context, page, errors } = await L.open({ context: { viewport: VIEW[view] } });
      // the fake voice starts 5 ms (phone), 80 ms (ipad) or 250 ms (desktop) after speak(): real voices take ~50–300 ms
      await context.addInitScript(fakeSpeech, { mode: mode, startMs: process.env.TTS_START ? Number(process.env.TTS_START) : START_MS[view] });
      await page.reload(); await page.waitForSelector('html[data-ready="1"]');
      try {
        await createGrade1(page);
        for (const { id, course } of LESSONS) {
          await page.goto('file://' + path.join(L.ROOT, 'index.html') + '#/home');
          await page.click('[data-subject-tab="' + course + '"]');
          await page.click('.course-page a.lesson-card[data-lesson="' + id + '"]');
          await runEarly(page, id, mode, shotsDir && view !== 'desktop' ? view + '-' + mode + '-' + id : '');
          await L.assertNoHScroll(page, id + ' ' + mode + ' ' + view);
          const saved = await page.evaluate((x) => { const s = JSON.parse(localStorage.getItem('kl.v1')); const p = Object.values(s.profiles).find((q) => q.name === 'Bin'); return p.lessons[x]; }, id);
          assert.equal(saved.status, 'done', id + ' saved as done'); assert.ok(saved.passed, id + ' passed');
        }
        if (mode === 'muted') {
          const n = await page.evaluate(() => window.__TTS.log.length - window.__TTS.mark);
          assert.equal(n, 0, 'muted: nothing was spoken after "Sound off" (' + n + ')');
        }
        if (mode === 'sound') {
          const said = await spoken(page);
          assert.ok(said.length > 20, 'many screens were read aloud');
          const stalls = await page.evaluate(() => window.__TTS.stalls || []);
          assert.deepEqual(stalls, [], 'readings cut before they started (stalls Chrome on Mac): ' + stalls.join(' | '));
          const overlaps = await page.evaluate(() => window.__TTS.overlaps);
          assert.deepEqual(overlaps, [], 'a reading was queued behind an unfinished one: ' + overlaps.join(' | '));
          const bad = said.filter((s) => /[=<>+*_]/.test(s));
          assert.deepEqual(bad, [], 'spoken text has no symbols');
        }
        await page.reload(); await page.waitForSelector('html[data-ready="1"]');
        const after = await page.evaluate((ids) => { const s = JSON.parse(localStorage.getItem('kl.v1')); const p = Object.values(s.profiles).find((q) => q.name === 'Bin'); return ids.map((x) => p.lessons[x] && p.lessons[x].passed); }, LESSONS.map((l) => l.id));
        assert.deepEqual(after, LESSONS.map(() => true), 'progress survives a reload');
        if (errors.length) throw new Error(errors.join('\n'));
        results.push(mode + '/' + view + ': ok');
      } catch (e) {
        results.push(mode + '/' + view + ': FAIL ' + e.message);
        if (shotsDir) await page.screenshot({ path: path.join(shotsDir, 'fail-' + mode + '-' + view + '.png'), fullPage: true });
      } finally { await browser.close(); }
    }
  }
  {   // grades 3–9: no read-aloud at all, not even the silent unlock on the first tap
    const { browser, context, page, errors } = await L.open({ context: { viewport: VIEW.phone } });
    await context.addInitScript(fakeSpeech, 'sound');
    await page.reload(); await page.waitForSelector('html[data-ready="1"]');
    try {
      await L.pickProfile(page, 'p3');
      await L.runLesson(page, 'm3-mul-div');
      const calls = await page.evaluate(() => window.__TTS.calls || 0);
      assert.equal(calls, 0, 'grade 3: the speech engine was called ' + calls + ' times');
      assert.equal(await page.locator('[data-role="speak-bar"], .speak-btn').count(), 0, 'grade 3: no loudspeaker on screen');
      if (errors.length) throw new Error(errors.join('\n'));
      results.push('grade 3 (m3-mul-div): no speech at all: ok');
    } catch (e) { results.push('grade 3: FAIL ' + e.message); } finally { await browser.close(); }
  }
  console.log((process.env.BROWSER || 'chromium') + '\n' + results.join('\n'));
  if (results.some((r) => r.indexOf('FAIL') >= 0)) process.exit(1);
}
module.exports = { runEarly, createGrade1, answerEarly, explore, listen, fakeSpeech, setPace: (ms) => { PACE = ms; } };
if (require.main === module) main().catch((e) => { console.error(e); process.exit(1); });
