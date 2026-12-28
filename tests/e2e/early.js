/* Grades 1–2 end to end (docs/LOP1-LOP2.md): create a grade-1 learner (and a grade-2 learner for Toán 2; GRADES=1 or 2 to pick), open each lesson from its subject page,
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
// Grade 2 (Toán 2, đợt 1): m2-more-less, m2-kg-litre, m2-add-sub-100, m2-times-2-5 and m2-numbers-1000 need m2-add-sub-20; m2-lengths and m2-lines-solids need m2-add-sub-100. Each grade runs with its own learner.
const ALL = [{ id: 'm1-numbers-10', course: 'toan1', grade: 1 }, { id: 's1-senses', course: 'tnxh1', grade: 1 }, { id: 's1-sky', course: 'tnxh1', grade: 1 },
  { id: 's1-plants-animals', course: 'tnxh1', grade: 1 }, { id: 's1-road-safety', course: 'tnxh1', grade: 1 },
  { id: 's1-family-home', course: 'tnxh1', grade: 1 }, { id: 's1-school', course: 'tnxh1', grade: 1 },
  { id: 's1-healthy-body', course: 'tnxh1', grade: 1 }, { id: 's1-community', course: 'tnxh1', grade: 1 },
  { id: 's1-weather', course: 'tnxh1', grade: 1 }, { id: 's1-body-parts', course: 'tnxh1', grade: 1 },
  { id: 's1-senses-care', course: 'tnxh1', grade: 1 },
  { id: 'm1-compare', course: 'toan1', grade: 1 }, { id: 'm1-part-whole', course: 'toan1', grade: 1 }, { id: 'm1-add-sub-10', course: 'toan1', grade: 1 },
  { id: 'm1-shapes', course: 'toan1', grade: 1 }, { id: 'm1-make-shapes', course: 'toan1', grade: 1 }, { id: 'm1-numbers-100', course: 'toan1', grade: 1 },
  { id: 'm1-add-sub-100', course: 'toan1', grade: 1 }, { id: 'm1-clock-week', course: 'toan1', grade: 1 },
  { id: 'm1-length-cm', course: 'toan1', grade: 1 }, { id: 'm1-position', course: 'toan1', grade: 1 },
  { id: 'm1-solids', course: 'toan1', grade: 1 }, { id: 'm1-word-problems', course: 'toan1', grade: 1 },
  { id: 'm2-add-sub-20', course: 'toan2', grade: 2 }, { id: 'm2-more-less', course: 'toan2', grade: 2 },
  { id: 'm2-kg-litre', course: 'toan2', grade: 2 }, { id: 'm2-add-sub-100', course: 'toan2', grade: 2 },
  { id: 'm2-times-2-5', course: 'toan2', grade: 2 }, { id: 'm2-numbers-1000', course: 'toan2', grade: 2 },
  { id: 'm2-clock', course: 'toan2', grade: 2 }, { id: 'm2-lengths', course: 'toan2', grade: 2 }, { id: 'm2-lines-solids', course: 'toan2', grade: 2 },
  { id: 'm2-pictograph', course: 'toan2', grade: 2 }, { id: 'm2-chance', course: 'toan2', grade: 2 },
  { id: 'm2-add-sub-1000', course: 'toan2', grade: 2 }, { id: 'm2-money', course: 'toan2', grade: 2 },
  { id: 's2-habitats', course: 'tnxh2', grade: 2 }, { id: 's2-seasons', course: 'tnxh2', grade: 2 },
  { id: 's2-floods-landslides', course: 'tnxh2', grade: 2 },
  { id: 's2-bones-muscles', course: 'tnxh2', grade: 2 }, { id: 's2-breathing', course: 'tnxh2', grade: 2 },
  { id: 's2-family-work', course: 'tnxh2', grade: 2 }, { id: 's2-traffic-signs', course: 'tnxh2', grade: 2 },
  { id: 's2-urinary', course: 'tnxh2', grade: 2 }, { id: 's2-shopping', course: 'tnxh2', grade: 2 },
  { id: 'm2-points-lines', course: 'toan2', grade: 2 }, { id: 'm2-times-parts', course: 'toan2', grade: 2 },
  { id: 'm2-estimate-tens', course: 'toan2', grade: 2 }, { id: 'm2-left-to-right', course: 'toan2', grade: 2 },
  { id: 'm2-number-line', course: 'toan2', grade: 2 }, { id: 'm2-sum-parts', course: 'toan2', grade: 2 },
  { id: 's2-home-safety', course: 'tnxh2', grade: 2 }, { id: 's2-school-events', course: 'tnxh2', grade: 2 },
  { id: 's2-habitat-care', course: 'tnxh2', grade: 2 }, { id: 's2-transport', course: 'tnxh2', grade: 2 }];
const GRADES = (process.env.GRADES || '1,2').split(',').map(Number);
const LESSONS = (process.env.LESSONS ? ALL.filter((l) => process.env.LESSONS.split(',').indexOf(l.id) >= 0) : ALL).filter((l) => GRADES.indexOf(l.grade) >= 0);
const NAME = { 1: 'Bin', 2: 'Na' };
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

async function createLearner(page, grade, name) {
  await page.click('[data-act="new-learner"]');
  await page.fill('#learner-name', name || NAME[grade]);
  await page.selectOption('#learner-grade', String(grade));
  await page.click('form[data-view="profile-create"] button[type="submit"]');
  await page.waitForSelector('.home');
  assert.equal(await page.getAttribute('html', 'data-grade'), String(grade));
  assert.equal(await page.getAttribute('html', 'data-lang'), 'vi', 'grade ' + grade + ' starts in Vietnamese only');
}
async function createGrade1(page) { return createLearner(page, 1, 'Bin'); }

/** After a wrong answer (the analysis is on screen and read aloud): grade 1 taps "Thử lại" when it wakes up;
 *  grade 2 passes the read-aloud "why was it wrong?" gate (each reason has a loudspeaker), then answers again. */
async function retryAfterWrong(page, box) {
  const grade = Number(await page.getAttribute('html', 'data-grade'));
  if (grade === 1) {
    assert.equal(await box.locator('[data-gate]').count(), 0, 'grade 1 has no written gate');
    await box.locator('[data-act="retry"]').click({ timeout: 15000 });
    return;
  }
  await box.locator('[data-gate]').waitFor({ timeout: 15000 });
  assert.ok(await box.locator('[data-gate] [data-act="speak-gate"]').count(), 'grade 2: the gate question has a loudspeaker');
  assert.equal(await box.locator('[data-gate] [data-act="speak-gate-opt"]').count(), await box.locator('.gate-opt').count(), 'grade 2: every reason has a loudspeaker');
  const correct = await box.evaluate((el) => el.klGate.correctIndex);
  await box.locator('.gate-opt[data-g="' + correct + '"]').click();
  await box.locator('[data-retry]').waitFor();
}

/** A wrong tap was marked. The analysis is replaced by the gate after the (scaled-down) reading time: on a busy machine
 *  the gate may already be there when the test looks. */
const MARKED = '[data-analysis], [data-gate], [data-retry]';

/** One mcq with big picture buttons (grade 1: two; grade 2: two or three); wrongFirst: a wrong tap, the read-aloud
 *  analysis, "Try again" (grade 1) or the gate (grade 2), then the right one. */
async function answerEarly(page, box, q, wrongFirst) {
  const grade = Number(await page.getAttribute('html', 'data-grade'));
  const right = q.options.findIndex((o) => o.correct), wrong = q.options.findIndex((o) => !o.correct);
  if (grade === 1) assert.equal(q.options.length, 2, q.id + ' grade 1 has two answers');
  else assert.ok(q.options.length >= 2 && q.options.length <= 3, q.id + ' grade 2 has two or three answers');
  assert.equal(await box.locator('.opt.opt-big').count(), q.options.length, q.id + ' shows big buttons');
  assert.equal(await box.locator('input, textarea').count(), 0, q.id + ' asks for no typing');
  if (wrongFirst) {
    for (let i = 0; i < 6 && !(await box.locator(MARKED).count()); i++) {   // a too-quick tap is not marked: tap again, like a child
      await listen(page);
      await page.waitForTimeout(60);
      await box.locator('.opt[data-opt="' + wrong + '"]').click();
    }
    await box.locator(MARKED).first().waitFor();
    await retryAfterWrong(page, box);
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
  } else if (id === 'm1-shapes') {
    await listen(page);
    await tap(page, '[data-role="bin-circle"]');   // wrong box: the triangle stays in the tray
    assert.ok(await page.isEnabled('[data-role="item-triangle"]'));
    for (const kind of ['triangle', 'circle', 'square', 'rectangle']) await tap(page, '[data-role="bin-' + kind + '"]');
    await tap(page, '[data-role="tab-rot"]');
    assert.ok(await page.isDisabled('[data-role="rotate-btn"]'), 'guess before turning');
    await tap(page, '[data-role="guess-yes"]');
    await tap(page, '[data-role="rotate-btn"]');
  } else if (id === 'm1-add-sub-100') {
    await listen(page);
    for (let i = 0; i < 3; i++) await tap(page, '[data-role="add-one"]');
    assert.equal(await page.locator('[data-role="build-svg"] .obj-stick').count(), 25, '2 bundles and 5 loose sticks');
    await tap(page, '[data-role="sub-ten"]');
    await tap(page, '[data-role="tab-guess"]');
    assert.ok(await page.isDisabled('[data-role="reveal-btn"]'), 'guess before looking');
    await tap(page, '[data-role="pick-tens"]');
    await tap(page, '[data-role="reveal-btn"]');
  } else if (id === 'm1-length-cm') {
    await listen(page);
    await tap(page, '[data-action="read"]');     // starts at 2: no reading yet
    assert.match(await page.textContent('.kl-w-ruler .msg'), /chưa ở vạch 0/);
    for (let i = 0; i < 2; i++) await tap(page, '[data-action="left"]');
    await tap(page, '[data-action="read"]');
    await tap(page, '[data-tab="predict"]');
    await tap(page, '[data-guess="green"]');
    await tap(page, '[data-action="align"]');
  } else if (id === 'm1-solids') {
    await listen(page);
    const board = '[data-role="so-board"]';
    await tap(page, '[data-role="pick-cuboid"]');     // a die is not a cuboid
    assert.equal(await page.getAttribute(board, 'data-item'), 'die');
    for (const k of ['cube', 'cube']) await tap(page, '[data-role="pick-' + k + '"]');
    await tap(page, '[data-role="btn-rotate"]');
    assert.equal(await page.getAttribute(board, 'data-rotated'), '1');
    for (const k of ['cuboid', 'cube']) await tap(page, '[data-role="pick-' + k + '"]');
    await tap(page, '[data-role="tab-predict"]');
    await tap(page, '[data-role="guess-cube"]');
    await tap(page, '[data-role="btn-join"]');
    assert.equal(await page.getAttribute(board, 'data-joined'), '1');
  } else if (id === 'm1-word-problems') {
    await listen(page);
    const board = '[data-role="wp-board"]';
    await tap(page, '[data-role="pick-minus"]');      // more butterflies fly in: not a subtraction
    assert.equal(await page.getAttribute(board, 'data-op-done'), '0');
    for (const [op, slot] of [['plus', 1], ['minus', 1], ['minus', 0], ['plus', 0]]) {
      await tap(page, '[data-role="pick-' + op + '"]');
      await tap(page, '[data-role="ans-' + slot + '"]');
    }
    await tap(page, '[data-role="tab-predict"]');
    await tap(page, '[data-role="pred-minus"]');
    await tap(page, '[data-role="btn-watch"]');
    assert.equal(await page.getAttribute(board, 'data-watched'), '1');
  } else if (id === 'm1-position') {
    await listen(page);
    await tap(page, '[data-cell="0-0"]');        // asked for the top right space
    assert.match(await page.textContent('.kl-w-shelf .msg'), /tìm lại/);
    await tap(page, '[data-cell="0-2"]');
    await tap(page, '[data-cell="2-0"]');
    await tap(page, '[data-tab="predict"]');
    await tap(page, '[data-guess="top"]');
    await tap(page, '[data-action="show"]');
  } else if (id === 'm1-clock-week') {
    await listen(page);
    for (let i = 0; i < 8; i++) await tap(page, '[data-role="hour-inc"]');
    assert.equal(await page.getAttribute('[data-role="clock-svg"]', 'data-hour'), '9');
    await tap(page, '[data-role="tab-week"]');
    await tap(page, '[data-role="pick-mon"]');
    await tap(page, '[data-role="next-day"]');
  } else if (id === 'm1-numbers-100') {
    await listen(page);
    for (let i = 0; i < 7; i++) await tap(page, '[data-role="add-one"]');
    await tap(page, '[data-role="bundle-btn"]');
    await tap(page, '[data-role="add-ten"]');
    for (let i = 0; i < 6; i++) await tap(page, '[data-role="add-one"]');
    assert.equal(await page.locator('[data-role="build-svg"] .obj-stick').count(), 36, '3 bundles and 6 loose sticks');
    await tap(page, '[data-role="tab-guess"]');
    await tap(page, '[data-role="pick-42"]');
    await tap(page, '[data-role="reveal-btn"]');
  } else if (id === 'm1-compare') {
    await listen(page);   // a child who listens to the task list before touching the widget
    for (let i = 0; i < 12 && await page.isEnabled('[data-role="pair"]'); i++) await tap(page, '[data-role="pair"]');
    assert.equal(await page.getAttribute('[data-role="mc-board"]', 'data-paired'), '3', '4 cups and 3 spoons make 3 pairs');
    await tap(page, '[data-role="spread"]');   // "Dàn ra": the cups spread out, the pairs stay
    await tap(page, '[data-role="mc-signs"] [data-sign="<"]');   // a wrong sign is not accepted
    assert.match(await page.textContent('[data-role="mc-sum"]'), /\?/);
    await tap(page, '[data-role="mc-signs"] [data-sign=">"]');
    assert.match(await page.textContent('[data-role="mc-sum"]'), /4\s*>\s*3/);
    await tap(page, '[data-role="new-set"]');   // 6 and 6
    for (let i = 0; i < 12 && await page.isEnabled('[data-role="pair"]'); i++) await tap(page, '[data-role="pair"]');
    await tap(page, '[data-role="mc-signs"] [data-sign="="]');
  } else if (id === 'm1-part-whole') {
    await listen(page);   // a child who listens to the task list before touching the widget
    assert.equal(await page.getAttribute('[data-role="pw-board"]', 'data-split'), '9-0');
    await tap(page, '[data-role="pw-board"] .pw-left');   // tapping a red bead moves one across
    assert.equal(await page.getAttribute('[data-role="pw-board"]', 'data-split'), '8-1');
    for (let i = 0; i < 10 && await page.isEnabled('[data-role="to-right"]'); i++) await tap(page, '[data-role="to-right"]');
    assert.equal(await page.locator('[data-role="pw-found"] [data-found]').count(), 10, 'all 10 ways to split 9 are listed');
    await tap(page, '[data-role="n-plus"]');
    await tap(page, '[data-role="to-right"]');
    assert.equal(await page.getAttribute('[data-role="pw-board"]', 'data-split'), '9-1');
  } else if (id === 'm1-add-sub-10') {
    await listen(page);   // a child who listens to the task list before touching the widget
    await tap(page, '[data-role="go"]');
    assert.equal(await page.getAttribute('[data-role="nl-board"]', 'data-expr'), '6 + 3 = 9');
    assert.equal(await page.locator('[data-role="nl-board"] .nl-hop').count(), 3, 'three hops');
    await tap(page, '[data-role="op-sub"]');
    await tap(page, '[data-role="go"]');
    assert.equal(await page.getAttribute('[data-role="nl-board"]', 'data-expr'), '6 − 3 = 3');
    for (let i = 0; i < 5; i++) await tap(page, '[data-role="b-plus"]');
    await tap(page, '[data-role="go"]');   // 6 − 8: not enough to take away
    assert.equal(await page.locator('[data-role="nl-board"] .nl-missing').count(), 2, '2 missing dots are shown');
    for (let i = 0; i < 8; i++) await tap(page, '[data-role="b-minus"]');
    await tap(page, '[data-role="go"]');
    await tap(page, '[data-role="view-frame"]');
    await tap(page, '[data-role="op-add"]');
    for (let i = 0; i < 2; i++) await tap(page, '[data-role="b-plus"]');
    await tap(page, '[data-role="go"]');
    assert.equal(await page.locator('[data-role="nl-board"] .nl-new').count(), 2, 'ten frame: 2 red dots added');
    await tap(page, '[data-role="op-sub"]');
    for (let i = 0; i < 7; i++) await tap(page, '[data-role="b-plus"]');
    await tap(page, '[data-role="go"]');   // 6 − 9 in the ten frame: 3 missing dots are shown there too
    assert.equal(await page.locator('[data-role="nl-board"] .nl-missing').count(), 3, 'ten frame: 3 missing dots are shown');
  } else if (id === 'm2-add-sub-20') {
    await listen(page);
    assert.equal(await page.getAttribute('[data-role="tf-board"]', 'data-expr'), '7 + 5 = ?');
    for (let i = 0; i < 3; i++) await tap(page, '[data-role="move"]');
    assert.equal(await page.getAttribute('[data-role="tf-board"]', 'data-expr'), '7 + 5 = 7 + 3 + 2 = 12');
    assert.equal(await page.getAttribute('[data-role="tf-board"]', 'data-left'), '10', 'the left frame is full');
    await tap(page, '[data-role="a-plus"]');   // 8 + 5: two dots make ten
    for (let i = 0; i < 2; i++) await tap(page, '[data-role="move"]');
    assert.equal(await page.getAttribute('[data-role="tf-board"]', 'data-expr'), '8 + 5 = 8 + 2 + 3 = 13');
    await tap(page, '[data-role="mode-sub"]');
    for (let i = 0; i < 7; i++) await tap(page, '[data-role="take"]');
    assert.equal(await page.getAttribute('[data-role="tf-board"]', 'data-expr'), '12 − 7 = 12 − 2 − 5 = 5');
    assert.equal(await page.locator('[data-role="tf-board"] .tf-gone').count(), 7, '7 dots crossed out');
  } else if (id === 'm2-more-less') {
    await listen(page);
    const board = '[data-role="mlb-board"]';
    for (let i = 0; i < 3; i++) await tap(page, '[data-role="b-plus"]');   // problem 1: Bin has 3 more -> 12
    await tap(page, '[data-role="op-sub"]');   // a wrong operation is not accepted
    assert.equal(await page.textContent('[data-role="mlb-sum"]'), '');
    await tap(page, '[data-role="op-add"]');
    assert.equal(await page.textContent('[data-role="mlb-sum"]'), '9 + 3 = 12');
    await tap(page, '[data-role="next-problem"]');   // problem 2, the trap: An has 3 more -> Bin 7
    assert.equal(await page.getAttribute(board, 'data-problem'), 'trap');
    await tap(page, '[data-role="op-add"]');   // before building the bar: the widget asks for the bar first
    for (let i = 0; i < 3; i++) await tap(page, '[data-role="b-minus"]');
    await tap(page, '[data-role="op-sub"]');
    assert.equal(await page.textContent('[data-role="mlb-sum"]'), '10 − 3 = 7');
    await tap(page, '[data-role="next-problem"]');   // problem 3: 2 fewer -> 7
    for (let i = 0; i < 2; i++) await tap(page, '[data-role="b-minus"]');
    await tap(page, '[data-role="op-sub"]');
    await tap(page, '[data-role="next-problem"]');   // problem 4: how many more, 11 and 7
    assert.equal(await page.getAttribute(board, 'data-b'), '7');
    await tap(page, '[data-role="op-sub"]');
    assert.equal(await page.textContent('[data-role="mlb-sum"]'), '11 − 7 = 4');
  } else if (id === 'm2-kg-litre') {
    await listen(page);
    const board = '[data-role="bl-board"]';
    await tap(page, '[data-role="add-1"]');   // watermelon (3 kg, illustrative) against 1 kg: left side down
    assert.equal(await page.getAttribute(board, 'data-tilt'), '-1');
    await tap(page, '[data-role="add-2"]');
    assert.equal(await page.getAttribute(board, 'data-tilt'), '0', 'level at 3 kg');
    await tap(page, '[data-role="add-1"]');
    assert.equal(await page.getAttribute(board, 'data-tilt'), '1', 'one more kilogram: the weights go down');
    for (const thing of ['cotton', 'iron']) {
      await tap(page, '[data-role="thing"][data-thing="' + thing + '"]');
      await tap(page, '[data-role="add-1"]');
      assert.equal(await page.getAttribute(board, 'data-tilt'), '0', thing + ' weighs 1 kg');
    }
    await tap(page, '[data-role="view-litre"]');
    for (const c of [['tall', 3], ['wide', 5]]) {
      await tap(page, '[data-role="cont"][data-cont="' + c[0] + '"]');
      for (let i = 0; i < 8 && await page.isEnabled('[data-role="pour"]'); i++) await tap(page, '[data-role="pour"]');
      assert.equal(await page.getAttribute(board, 'data-cups'), String(c[1]), c[0] + ' holds ' + c[1] + ' l');
    }
  } else if (id === 'm2-add-sub-100') {
    await listen(page);
    const board = '[data-role="ab-board"]';
    assert.equal(await page.getAttribute(board, 'data-cubes'), '12');
    await tap(page, '[data-role="swap"]');   // 10 cubes -> 1 rod
    assert.equal(await page.getAttribute(board, 'data-expr'), '38 + 24 = 62');
    assert.equal(await page.getAttribute(board, 'data-rods'), '6');
    await tap(page, '[data-role="mode-sub"]');
    await tap(page, '[data-role="take"]');   // 1 cube is not enough to take 3
    assert.equal(await page.locator(board + ' .ab-missing').count(), 2, '2 missing cubes are shown');
    await tap(page, '[data-role="break"]');
    await tap(page, '[data-role="take"]');
    assert.equal(await page.getAttribute(board, 'data-expr'), '61 − 23 = 38');
    assert.equal(await page.getAttribute(board, 'data-rods'), '3'); assert.equal(await page.getAttribute(board, 'data-cubes'), '8');
    await tap(page, '[data-role="next-sum"]');   // 52 − 17: the next sum
    await tap(page, '[data-role="break"]');
    await tap(page, '[data-role="take"]');
    assert.equal(await page.getAttribute(board, 'data-expr'), '52 − 17 = 35');
  } else if (id === 'm2-lengths') {
    await listen(page);
    await tap(page, '[data-role="read-len"]');   // not at 0 yet: no reading
    assert.match(await page.textContent('[data-role="rl-msg"]'), /chưa chạm vạch 0/);
    for (let i = 0; i < 3; i++) await tap(page, '[data-role="shift-left"]');
    await tap(page, '[data-role="read-len"]');
    assert.match(await page.textContent('[data-role="rl-msg"]'), /7 cm/);
    await tap(page, '[data-role="tab-meter"]');
    await tap(page, '[data-role="check-meter"]');   // no guess yet: the strips stay hidden
    assert.equal(await page.getAttribute('[data-role="rl-board"]', 'data-revealed'), '0');
    await tap(page, '[data-role="guess-5"]');
    await tap(page, '[data-role="check-meter"]');
    assert.equal(await page.getAttribute('[data-role="rl-board"]', 'data-revealed'), '1');
  } else if (id === 'm2-pictograph') {
    await listen(page);
    await tap(page, '[data-role="check-predict"]');   // no guess yet
    assert.equal(await page.getAttribute('[data-role="pg-board"]', 'data-revealed'), '0');
    await tap(page, '[data-role="guess-eraser"]');
    await tap(page, '[data-role="check-predict"]');
    await tap(page, '[data-role="tab-sort"]');
    for (let i = 0; i < 10; i++) await tap(page, '[data-role="item-' + i + '"]');
    await tap(page, '[data-role="item-3"]');          // sorted already: not counted twice
    assert.equal(await page.getAttribute('[data-role="pg-board"]', 'data-sorted-count'), '10');
  } else if (id === 'm2-add-sub-1000') {
    await listen(page);
    const board = '[data-role="ab-board"]';
    await tap(page, '[data-role="swap"]');            // not combined yet: nothing to swap
    assert.equal(await page.getAttribute(board, 'data-phase'), 'split');
    await tap(page, '[data-role="combine"]');
    await tap(page, '[data-role="swap"]');
    assert.equal(await page.getAttribute(board, 'data-phase'), 'swapped');
    await tap(page, '[data-role="tab-predict"]');
    await tap(page, '[data-role="calc-predict"]');    // no guess yet
    assert.equal(await page.getAttribute(board, 'data-predict-shown'), '0');
    await tap(page, '[data-role="guess-less"]');
    await tap(page, '[data-role="calc-predict"]');
    assert.equal(await page.getAttribute(board, 'data-predict-shown'), '1');
  } else if (id === 'm2-money') {
    await listen(page);
    const board = '[data-role="mn-board"]';
    await tap(page, '[data-role="check-build"]');     // empty wallet
    for (const k of ['500', '200', '100']) await tap(page, '[data-role="add-' + k + '"]');
    await tap(page, '[data-role="check-build"]');     // 800: too much
    await tap(page, '[data-role="pop-note"]');
    assert.equal(await page.getAttribute(board, 'data-total'), '700');
    await tap(page, '[data-role="check-build"]');
    await tap(page, '[data-role="tab-predict"]');
    await tap(page, '[data-role="count-predict"]');   // no guess yet
    assert.equal(await page.getAttribute(board, 'data-predict-shown'), '0');
    await tap(page, '[data-role="guess-b"]');
    await tap(page, '[data-role="count-predict"]');
    assert.equal(await page.getAttribute(board, 'data-predict-shown'), '1');
  } else if (id === 'm2-chance') {
    await listen(page);
    for (let i = 0; i < 2; i++) await tap(page, '[data-role="sub-yellow"]');
    await tap(page, '[data-role="pick-sure"]');
    await tap(page, '[data-role="draw-build"]');
    for (let i = 0; i < 2; i++) await tap(page, '[data-role="sub-blue"]');
    await tap(page, '[data-role="pick-never"]');
    await tap(page, '[data-role="draw-build"]');      // empty box: nothing to draw
    assert.match(await page.textContent('[data-role="ch-msg"]'), /trống/);
    await tap(page, '[data-role="add-yellow"]');
    await tap(page, '[data-role="draw-build"]');
    await tap(page, '[data-role="tab-predict"]');
    await tap(page, '[data-role="pred-maybe"]');
    for (let i = 0; i < 2; i++) await tap(page, '[data-role="draw-predict"]');
  } else if (id === 'm2-lines-solids') {
    await listen(page);
    for (const p of ['A', 'B', 'C', 'D']) await tap(page, '[data-role="pt-' + p + '"]');
    await tap(page, '[data-role="pt-B"]');   // finished line: a further tap must not break the game
    assert.match(await page.textContent('[data-role="ps-msg"]'), /Làm lại/);
    await tap(page, '[data-role="tab-quad"]');
    await tap(page, '[data-role="close-quad"]');
    await tap(page, '[data-role="tab-roll"]');
    await tap(page, '[data-role="roll-test"]');   // no guess yet
    assert.equal(await page.getAttribute('[data-role="ps-board"]', 'data-tested'), '0');
    await tap(page, '[data-role="guess-sphere"]');
    await tap(page, '[data-role="roll-test"]');
  } else if (id === 'm2-clock') {
    await listen(page);
    const face = '[data-role="ck-svg"]';
    await tap(page, '[data-role="hour-inc"]');
    await tap(page, '[data-role="min-pick"][data-min="15"]');
    assert.equal(await page.getAttribute(face, 'data-h') + ':' + await page.getAttribute(face, 'data-m'), '2:15');
    await tap(page, '[data-role="tab"][data-tab="predict"]');
    await tap(page, '[data-role="predict-show"]');   // no guess yet: the hands stay hidden
    assert.equal(await page.getAttribute(face, 'data-revealed'), 'no');
    await tap(page, '[data-role="predict-opt"][data-guess="between"]');
    await tap(page, '[data-role="predict-show"]');
    assert.equal(await page.getAttribute(face, 'data-revealed'), 'yes');
    await tap(page, '[data-role="tab"][data-tab="afternoon"]');
    await tap(page, '[data-role="pm-opt"][data-val="15"]');
  } else if (id === 's2-bones-muscles') {
    await listen(page);
    for (let i = 0; i < 4; i++) await tap(page, '[data-role="bend-arm"]');   // one tap more than needed
    assert.match(await page.textContent('[data-role="bm-msg"]'), /gập hết cỡ/);
    await tap(page, '[data-role="tab-guess"]');
    await tap(page, '[data-role="test-joint"]');   // no guess yet
    assert.equal(await page.getAttribute('[data-role="bm-board"]', 'data-tested'), '0');
    await tap(page, '[data-role="guess-yes"]');
    await tap(page, '[data-role="test-joint"]');
    assert.equal(await page.getAttribute('[data-role="bm-board"]', 'data-tested'), '1');
  } else if (id === 's2-urinary') {
    await listen(page);
    await tap(page, '[data-role="pick-bladder"]');    // wrong organ first
    for (const k of ['kidney', 'ureter', 'bladder', 'urethra']) await tap(page, '[data-role="pick-' + k + '"]');
    await tap(page, '[data-role="tab-predict"]');
    await tap(page, '[data-role="check-predict"]');   // no guess yet
    await tap(page, '[data-role="guess-more"]');
    await tap(page, '[data-role="check-predict"]');
  } else if (id === 'm2-estimate-tens') {
    await listen(page);
    const board = '[data-role="jar-board"]';
    await tap(page, '[data-role="guess-20"]');          // no guide group yet
    assert.equal(await page.getAttribute(board, 'data-guess'), '');
    for (const k of ['btn-circle', 'guess-20', 'btn-count', 'basket-1', 'btn-circle', 'guess-40', 'btn-count']) await tap(page, '[data-role="' + k + '"]');
    assert.equal(await page.getAttribute(board, 'data-counted'), '1');
    for (const k of ['tab-predict', 'pred-left', 'pred-count']) await tap(page, '[data-role="' + k + '"]');
    assert.equal(await page.getAttribute(board, 'data-pred-revealed'), '1');
  } else if (id === 'm2-left-to-right') {
    await listen(page);
    const board = '[data-role="bus-board"]';
    await tap(page, '[data-role="expr-1"]');          // signs the wrong way round
    assert.equal(await page.getAttribute(board, 'data-expr-ok'), '0');
    for (const k of ['expr-0', 'btn-stop1', 'btn-stop2', 'ans-0']) await tap(page, '[data-role="' + k + '"]');
    assert.equal(await page.getAttribute(board, 'data-ans'), '17');
    for (const k of ['tab-predict', 'pred-lan', 'pred-run']) await tap(page, '[data-role="' + k + '"]');
    assert.equal(await page.getAttribute(board, 'data-pred-revealed'), '1');
  } else if (id === 'm2-points-lines') {
    await listen(page);
    const board = '[data-role="pl-board"]';
    for (const k of ['pt-A', 'pt-B', 'pt-D', 'btn-place']) await tap(page, '[data-role="' + k + '"]');
    assert.equal(await page.getAttribute(board, 'data-collinear'), '0');
    for (const k of ['btn-reset', 'pt-A', 'pt-D', 'pt-H', 'btn-place']) await tap(page, '[data-role="' + k + '"]');
    assert.equal(await page.getAttribute(board, 'data-collinear'), '1');
    for (const k of ['tab-predict', 'guess-no', 'btn-pred-check']) await tap(page, '[data-role="' + k + '"]');
    assert.equal(await page.getAttribute(board, 'data-pred-checked'), '1');
  } else if (id === 'm2-times-parts') {
    await listen(page);
    const board = '[data-role="tp-board"]';
    await tap(page, '[data-role="term-product"]');
    await tap(page, '[data-role="slot-0"]');          // a factor is not the product
    assert.equal(await page.getAttribute(board, 'data-matched'), '0');
    for (const k of ['slot-2', 'term-factor', 'slot-0', 'slot-1']) await tap(page, '[data-role="' + k + '"]');
    assert.equal(await page.getAttribute(board, 'data-matched'), '3');
    for (const k of ['btn-next', 'btn-next', 'term-dividend', 'slot-0', 'term-divisor', 'slot-1', 'term-quotient', 'slot-2']) await tap(page, '[data-role="' + k + '"]');
    assert.equal(await page.getAttribute(board, 'data-matched'), '3');
    for (const k of ['tab-predict', 'guess-1', 'btn-add']) await tap(page, '[data-role="' + k + '"]');
    assert.equal(await page.getAttribute(board, 'data-added'), '1');
  } else if (id === 'm2-number-line') {
    await listen(page);
    const board = '[data-role="nl-board"]';
    await tap(page, '[data-role="btn-back"]');        // wrong way first: 3
    assert.equal(await page.getAttribute(board, 'data-pos'), '3');
    for (const k of ['btn-forward', 'btn-forward', 'btn-next', 'btn-forward', 'btn-next', 'btn-next', 'btn-back']) await tap(page, '[data-role="' + k + '"]');
    assert.equal(await page.getAttribute(board, 'data-pos'), '20');
    for (const k of ['tab-predict', 'guess-3', 'btn-test']) await tap(page, '[data-role="' + k + '"]');
    assert.equal(await page.getAttribute(board, 'data-tested'), '1');
  } else if (id === 'm2-sum-parts') {
    await listen(page);
    const board = '[data-role="sp-board"]';
    await tap(page, '[data-role="term-sum"]');
    await tap(page, '[data-role="slot-0"]');          // an addend is not the sum
    assert.equal(await page.getAttribute(board, 'data-matched'), '0');
    for (const k of ['slot-2', 'term-addend', 'slot-0', 'slot-1']) await tap(page, '[data-role="' + k + '"]');
    assert.equal(await page.getAttribute(board, 'data-matched'), '3');
    for (const k of ['btn-next', 'btn-next', 'term-minuend', 'slot-0', 'term-subtrahend', 'slot-1', 'term-difference', 'slot-2']) await tap(page, '[data-role="' + k + '"]');
    assert.equal(await page.getAttribute(board, 'data-matched'), '3');
    for (const k of ['tab-predict', 'guess-bigger', 'btn-swap']) await tap(page, '[data-role="' + k + '"]');
    assert.equal(await page.getAttribute(board, 'data-swapped'), '1');
  } else if (id === 's2-habitat-care') {
    await listen(page);
    const board = '[data-role="hc-board"]';
    await tap(page, '[data-k="act-soap"]');
    assert.equal(await page.getAttribute(board, 'data-water'), '0');
    for (const k of ['act-reset', 'act-scoop', 'tab-predict', 'pred-run']) await tap(page, '[data-k="' + k + '"]');
    assert.equal(await page.getAttribute(board, 'data-shown'), '0');   // no guess yet
    for (const k of ['pred-snail', 'pred-run']) await tap(page, '[data-k="' + k + '"]');
    assert.equal(await page.getAttribute(board, 'data-shown'), '1');
  } else if (id === 's2-transport') {
    await listen(page);
    const board = '[data-role="tr-board"]';
    await tap(page, '[data-k="veh-plane"]');          // no runway in the town
    assert.equal(await page.getAttribute(board, 'data-moved'), '0');
    for (const k of ['veh-train', 'dest-island', 'veh-boat']) await tap(page, '[data-k="' + k + '"]');
    assert.equal(await page.getAttribute(board, 'data-moved'), '1');
    for (const k of ['tab-predict', 'pred-road', 'pred-run']) await tap(page, '[data-k="' + k + '"]');
    assert.equal(await page.getAttribute(board, 'data-crossed'), '1');
  } else if (id === 's2-home-safety') {
    await listen(page);
    const board = '[data-role="hs-board"]';
    await tap(page, '[data-role="put-food"]');        // medicine on the food shelf: not accepted
    assert.equal(await page.getAttribute(board, 'data-sorted'), '0');
    for (const k of ['locked', 'locked', 'food', 'locked', 'food', 'food']) await tap(page, '[data-role="put-' + k + '"]');
    assert.equal(await page.getAttribute(board, 'data-sorted'), '6');
    await tap(page, '[data-role="tab-predict"]');
    await tap(page, '[data-role="ask-grandma"]');     // no guess yet
    assert.equal(await page.getAttribute(board, 'data-predict-shown'), '0');
    await tap(page, '[data-role="guess-unsure"]');
    await tap(page, '[data-role="ask-grandma"]');
    assert.equal(await page.getAttribute(board, 'data-predict-shown'), '1');
  } else if (id === 's2-school-events') {
    await listen(page);
    const board = '[data-role="se-board"]';
    await tap(page, '[data-role="col-after"]');       // reading together is not an after-task
    assert.equal(await page.getAttribute(board, 'data-placed'), '0');
    for (const k of ['during', 'before', 'after', 'during', 'before', 'after']) await tap(page, '[data-role="col-' + k + '"]');
    assert.equal(await page.getAttribute(board, 'data-placed'), '6');
    await tap(page, '[data-role="tab-predict"]');
    await tap(page, '[data-role="reveal-door"]');     // no guess yet
    assert.equal(await page.getAttribute(board, 'data-revealed'), '0');
    await tap(page, '[data-role="guess-lines"]');
    await tap(page, '[data-role="reveal-door"]');
    assert.equal(await page.getAttribute(board, 'data-revealed'), '1');
  } else if (id === 's2-shopping') {
    await listen(page);
    const board = '[data-role="sh-board"]';
    await tap(page, '[data-role="pick-b"]');          // nothing checked yet: not accepted
    assert.equal(await page.getAttribute(board, 'data-done-count'), '0');
    for (const pick of ['b', 'a', 'a']) {
      for (const k of ['date', 'pack', 'price']) await tap(page, '[data-role="check-' + k + '"]');
      await tap(page, '[data-role="pick-' + pick + '"]');
    }
    assert.equal(await page.getAttribute(board, 'data-done-count'), '3');
    await tap(page, '[data-role="tab-predict"]');
    await tap(page, '[data-role="flip-carton"]');     // no guess yet
    assert.equal(await page.getAttribute(board, 'data-predict-shown'), '0');
    await tap(page, '[data-role="guess-buy"]');
    await tap(page, '[data-role="flip-carton"]');
    assert.equal(await page.getAttribute(board, 'data-predict-shown'), '1');
  } else if (id === 's2-family-work') {
    await listen(page);
    await tap(page, '[data-role="row-3"]');           // wrong row first
    assert.equal(await page.getAttribute('[data-role="fw-board"]', 'data-placed'), '1');
    for (const r of [1, 2, 3, 3]) await tap(page, '[data-role="row-' + r + '"]');
    assert.equal(await page.getAttribute('[data-role="fw-board"]', 'data-gens'), '3');
    await tap(page, '[data-role="tab-predict"]');
    await tap(page, '[data-role="check-predict"]');   // no guess yet
    assert.equal(await page.getAttribute('[data-role="fw-board"]', 'data-predict-shown'), '0');
    await tap(page, '[data-role="guess-4"]');
    await tap(page, '[data-role="check-predict"]');
    assert.equal(await page.getAttribute('[data-role="fw-board"]', 'data-predict-shown'), '1');
  } else if (id === 's2-traffic-signs') {
    await listen(page);
    await tap(page, '[data-role="sort-guide"]');      // wrong group first
    assert.equal(await page.getAttribute('[data-role="ts-board"]', 'data-sorted'), '0');
    for (const k of ['prohibit', 'warning', 'guide', 'prohibit']) await tap(page, '[data-role="sort-' + k + '"]');
    await tap(page, '[data-role="tab-predict"]');
    await tap(page, '[data-role="reveal-sign"]');     // no guess yet
    assert.equal(await page.getAttribute('[data-role="ts-board"]', 'data-revealed'), '0');
    await tap(page, '[data-role="pred-warning"]');
    await tap(page, '[data-role="reveal-sign"]');
    assert.equal(await page.getAttribute('[data-role="ts-board"]', 'data-revealed'), '1');
  } else if (id === 's2-breathing') {
    await listen(page);
    await tap(page, '[data-role="btn-in"]');
    await tap(page, '[data-role="btn-out"]');
    await tap(page, '[data-role="tab-pace"]');
    await tap(page, '[data-role="test-pace"]');   // no guess yet
    assert.equal(await page.getAttribute('[data-role="br-board"]', 'data-tested'), '0');
    await tap(page, '[data-role="guess-slower"]');
    await tap(page, '[data-role="test-pace"]');
    assert.equal(await page.getAttribute('[data-role="br-board"]', 'data-tested'), '1');
  } else if (id === 's2-floods-landslides') {
    await listen(page);
    const hill = '[data-role="fl-svg"]';
    const rain = async (level, trees) => {
      await tap(page, '[data-role="rain"][data-rain="' + level + '"]');
      await tap(page, '[data-role="trees"][data-trees="' + trees + '"]');
      await tap(page, '[data-role="go-rain"]');
      return page.locator(hill + ' .obj-soil').count();
    };
    const wooded = await rain('heavy', 'yes'), light = await rain('light', 'no'), bare = await rain('heavy', 'no');
    assert.ok(bare > wooded && wooded > 0 && bare > light, 'bare hill in heavy rain loses the most soil');
    await tap(page, '[data-role="tab"][data-tab="predict"]');
    await tap(page, '[data-role="predict-opt"][data-guess="bare"]');
    assert.equal(await page.locator(hill + ' .obj-soil').count(), 0, 'nothing shown before the rain');
    await tap(page, '[data-role="predict-go"]');
    assert.equal(await page.getAttribute(hill, 'data-revealed'), 'yes');
  } else if (id === 'm2-times-2-5') {
    await listen(page);
    const board = '[data-role="pl-board"]';
    await tap(page, '[data-role="size-5"]');
    for (let i = 0; i < 3; i++) await tap(page, '[data-role="add-plate"]');
    assert.equal(await page.getAttribute(board, 'data-total'), '20');
    await tap(page, '[data-role="view-predict"]');
    await tap(page, '[data-role="guess-8"]');   // a wrong guess: nothing is shown
    await tap(page, '[data-role="reveal"]');
    assert.equal(await page.getAttribute(board, 'data-revealed'), '0');
    await tap(page, '[data-role="guess-12"]');
    await tap(page, '[data-role="reveal"]');
    assert.equal(await page.getAttribute(board, 'data-revealed'), '1');
    await tap(page, '[data-role="view-share"]');
    for (let i = 0; i < 5; i++) { await tap(page, '[data-role="deal-0"]'); await tap(page, '[data-role="deal-1"]'); }
    assert.equal(await page.getAttribute(board, 'data-left'), '0');
  } else if (id === 'm2-numbers-1000') {
    await listen(page);
    const board = '[data-role="bk-board"]';
    assert.equal(await page.getAttribute(board, 'data-value'), '112');
    for (let i = 0; i < 8; i++) await tap(page, '[data-role="add-o"]');   // 10 ones -> 1 ten
    await tap(page, '[data-role="trade"]');
    assert.equal(await page.getAttribute(board, 'data-value'), '120');
    await tap(page, '[data-role="add-h"]');
    for (let i = 0; i < 2; i++) await tap(page, '[data-role="sub-t"]');
    for (let i = 0; i < 4; i++) await tap(page, '[data-role="add-o"]');
    assert.equal(await page.getAttribute(board, 'data-value'), '204');
    await tap(page, '[data-role="view-guess"]');
    await tap(page, '[data-role="guess-430"]');
    await tap(page, '[data-role="listen"]');
    assert.equal(await page.getAttribute(board, 'data-revealed'), '1');
  } else if (id === 's1-plants-animals') {
    await listen(page);
    await tap(page, '[data-role="water-right"]');
    await tap(page, '[data-role="wait-days"]');
    assert.match(await page.textContent('[data-role="msg-care"]'), /tươi xanh/);
    await tap(page, '[data-role="tab-predict"]');
    assert.ok(await page.isDisabled('[data-role="check-predict"]'), 'guess before checking');
    await tap(page, '[data-role="guess-pale"]');
    await tap(page, '[data-role="check-predict"]');
  } else if (id === 's1-family-home') {
    await listen(page);
    await tap(page, '[data-item="bowl"]');
    await tap(page, '[data-place="bedroom"]');   // wrong place: a hint, nothing put away
    assert.match(await page.textContent('.kl-w-home .msg'), /Chưa hợp chỗ/);
    await tap(page, '[data-place="kitchen"]');
    await tap(page, '[data-item="pillow"]');
    await tap(page, '[data-place="bedroom"]');
    await tap(page, '[data-item="knife"]');
    await tap(page, '[data-place="adult"]');
    await tap(page, '[data-tab="predict"]');
    await tap(page, '[data-guess="slow"]');
    await tap(page, '[data-action="show"]');
  } else if (id === 's1-healthy-body') {
    await listen(page);
    await tap(page, '[data-role="step-dry"]');   // nothing washed yet
    assert.match(await page.textContent('[data-role="hb-msg"]'), /Tay chưa rửa/);
    for (const step of ['wet', 'soap', 'rub', 'rinse', 'dry']) await tap(page, '[data-role="step-' + step + '"]');
    await tap(page, '[data-role="tab-predict"]');
    await tap(page, '[data-role="guess-soap"]');
    await tap(page, '[data-role="pred-check"]');
  } else if (id === 's1-community') {
    await listen(page);
    await tap(page, '[data-role="place-market"]');   // a cough: not the market
    assert.match(await page.textContent('[data-role="cm-msg"]'), /chưa hợp/);
    await tap(page, '[data-role="place-clinic"]');
    await tap(page, '[data-role="next-need"]');
    await tap(page, '[data-role="place-post"]');
    await tap(page, '[data-role="tab-predict"]');
    await tap(page, '[data-role="guess-messy"]');
    await tap(page, '[data-role="pred-check"]');
  } else if (id === 'm1-make-shapes') {
    await listen(page);
    const board = '[data-role="puzzle-svg"]';
    await tap(page, '[data-role="slot-s2"]');        // piece 1 is facing the wrong way for space 2
    assert.equal(await page.getAttribute(board, 'data-placed'), '0');
    for (const k of ['slot-s1', 'btn-rotate', 'slot-s2']) await tap(page, '[data-role="' + k + '"]');
    assert.equal(await page.getAttribute(board, 'data-placed'), '2');
    for (const k of ['board-boat', 'tab-predict', 'guess-no', 'pred-check']) await tap(page, '[data-role="' + k + '"]');
    assert.equal(await page.getAttribute('[data-role="pred-svg"]', 'data-revealed'), '1');
  } else if (id === 's1-senses-care') {
    await listen(page);
    const room = '[data-role="room-svg"]';
    await tap(page, '[data-role="choice-close"]');
    assert.equal(await page.getAttribute(room, 'data-fixed'), '0');
    for (const k of ['choice-lamp', 'scene-sound', 'choice-lower', 'scene-hot', 'choice-cool', 'scene-sun', 'choice-hat']) await tap(page, '[data-role="' + k + '"]');
    assert.equal(await page.getAttribute(room, 'data-solved'), '4');
    for (const k of ['tab-predict', 'guess-louder', 'pred-check']) await tap(page, '[data-role="' + k + '"]');
    assert.equal(await page.getAttribute('[data-role="pred-svg"]', 'data-revealed'), '1');
  } else if (id === 's1-weather') {
    await listen(page);
    const board = '[data-role="weather-svg"]';
    await tap(page, '[data-role="card-rainy"]');     // a sunny morning: no match
    assert.equal(await page.getAttribute(board, 'data-matched'), '0');
    for (const k of ['card-sunny', 'part-noon', 'card-windy', 'part-afternoon', 'card-rainy']) await tap(page, '[data-role="' + k + '"]');
    assert.equal(await page.getAttribute(board, 'data-matched'), '3');
    for (const k of ['day-day2', 'card-rainy', 'tab-predict', 'guess-sunny', 'pred-check']) await tap(page, '[data-role="' + k + '"]');
    assert.equal(await page.getAttribute('[data-role="pred-svg"]', 'data-revealed'), '1');
  } else if (id === 's1-body-parts') {
    await listen(page);
    const board = '[data-role="robot-svg"]';
    for (const k of ['part-head', 'slot-legL']) await tap(page, '[data-role="' + k + '"]');   // a head does not fit a leg space
    assert.equal(await page.getAttribute(board, 'data-fitted'), '0');
    for (const p of ['head', 'trunk', 'armL', 'armR', 'legL', 'legR']) for (const k of ['part-', 'slot-']) await tap(page, '[data-role="' + k + p + '"]');
    assert.equal(await page.getAttribute(board, 'data-fitted'), '6');
    for (const k of ['act-hop', 'tab-predict', 'guess-arm', 'pred-check']) await tap(page, '[data-role="' + k + '"]');
    assert.equal(await page.getAttribute('[data-role="pred-svg"]', 'data-revealed'), '1');
  } else if (id === 's1-school') {
    await listen(page);
    await tap(page, '[data-place="yard"]');      // borrowing a book: not the playground
    assert.match(await page.textContent('.kl-w-school .msg'), /Chưa đúng chỗ/);
    await tap(page, '[data-place="library"]');
    await tap(page, '[data-place="nurse"]');
    await tap(page, '[data-tab="predict"]');
    await tap(page, '[data-guess="stairs"]');
    await tap(page, '[data-action="show"]');
  } else if (id === 's1-road-safety') {
    await listen(page);
    await tap(page, '[data-role="act-cross"]');   // red light: nobody steps onto the road
    assert.match(await page.textContent('[data-role="msg-cross"]'), /Chưa đi được/);
    await tap(page, '[data-role="toggle-light"]');
    await tap(page, '[data-role="act-cross"]');
    assert.match(await page.textContent('[data-role="msg-cross"]'), /Đúng rồi/);
    await tap(page, '[data-role="tab-predict"]');
    await tap(page, '[data-role="guess-wait"]');
    await tap(page, '[data-role="check-predict"]');
  } else if (id === 's1-sky') {
    await listen(page);
    const board = '[data-role="sky-board"]';
    assert.equal(await page.getAttribute(board, 'data-hour'), '9', 'the day starts at 9 h');
    await tap(page, '[data-role="hour-6"]');   // sunrise: long shadow, away from the Sun
    assert.equal(await page.getAttribute(board, 'data-night'), '0');
    const morning = Number(await page.getAttribute(board, 'data-shadow'));
    await tap(page, '[data-role="hour-12"]');   // noon: the shortest shadow
    assert.ok(Number(await page.getAttribute(board, 'data-shadow')) < morning, 'the noon shadow is shorter than the morning one');
    await tap(page, '[data-role="hour-plus"]');
    assert.equal(await page.getAttribute(board, 'data-hour'), '13');
    await tap(page, '[data-role="hour-20"]');   // after sunset: night, Moon and stars
    assert.equal(await page.getAttribute(board, 'data-night'), '1');
  } else if (id === 's2-habitats') {
    await listen(page);
    const board = '[data-role="hb-board"]';
    await tap(page, '[data-role="item-fish"]');
    await tap(page, '[data-role="zone-land"]');   // a wrong home: a hint, the fish stays picked
    assert.equal(await page.getAttribute(board, 'data-last'), 'wrong');
    await tap(page, '[data-role="zone-water"]');
    await tap(page, '[data-role="item-lotus"]');
    await tap(page, '[data-role="zone-water"]');
    await tap(page, '[data-role="item-frog"]');
    await tap(page, '[data-role="zone-both"]');
    assert.equal(await page.getAttribute(board, 'data-placed'), 'fish:water,frog:both,lotus:water');
  } else if (id === 's2-seasons') {
    await listen(page);
    const scene = '[data-role="ws-scene"]';
    const pick = async (region, season, clothes) => {
      await tap(page, '[data-role="region"][data-region="' + region + '"]');
      await tap(page, '[data-role="season"][data-season="' + season + '"]');
      if (clothes) await tap(page, '[data-role="clothes"][data-clothes="' + clothes + '"]');
    };
    await pick('north', 'winter', 'tshirt');   // a T-shirt in winter: not right, nothing ticks
    assert.equal(await page.getAttribute(scene, 'data-fit'), 'no');
    await tap(page, '[data-role="clothes"][data-clothes="coat"]');
    assert.equal(await page.getAttribute(scene, 'data-fit'), 'yes');
    await pick('south', 'rainy', 'raincoat');
    await pick('north', 'summer', 'tshirt');
    assert.equal(await page.getAttribute(scene, 'data-fit'), 'yes');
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
  const lesson = await page.evaluate(async (x) => { await KL.loader.ensureLesson(x); return Object.assign(JSON.parse(JSON.stringify(KL.lessons[x])), { grade: KL.nodes[x].grade }); }, id);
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
  if (lesson.grade === 1 && await page.locator('.terms-fold, .terms').count()) throw new Error('grade 1 hides the word table');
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
  for (const grade of GRADES) {
  const GL = LESSONS.filter((l) => l.grade === grade), who = NAME[grade];
  if (!GL.length) continue;
  for (const mode of MODES) {
    for (const view of (mode === 'sound' ? ['phone', 'ipad', 'desktop'] : ['phone'])) {
      const { browser, context, page, errors } = await L.open({ context: { viewport: VIEW[view] } });
      // the fake voice starts 5 ms (phone), 80 ms (ipad) or 250 ms (desktop) after speak(): real voices take ~50–300 ms
      await context.addInitScript(fakeSpeech, { mode: mode, startMs: process.env.TTS_START ? Number(process.env.TTS_START) : START_MS[view] });
      await page.reload(); await page.waitForSelector('html[data-ready="1"]');
      try {
        await createLearner(page, grade, who);
        for (const { id, course } of GL) {
          await page.goto('file://' + path.join(L.ROOT, 'index.html') + '#/home');
          await page.click('[data-subject-tab="' + course + '"]');
          await page.click('.course-page a.lesson-card[data-lesson="' + id + '"]');
          await runEarly(page, id, mode, shotsDir && view !== 'desktop' ? view + '-' + mode + '-' + id : '');
          await L.assertNoHScroll(page, id + ' ' + mode + ' ' + view);
          const saved = await page.evaluate((a) => { const s = JSON.parse(localStorage.getItem('kl.v1')); const p = Object.values(s.profiles).find((q) => q.name === a.who); return p.lessons[a.x]; }, { x: id, who: who });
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
        const after = await page.evaluate((a) => { const s = JSON.parse(localStorage.getItem('kl.v1')); const p = Object.values(s.profiles).find((q) => q.name === a.who); return a.ids.map((x) => p.lessons[x] && p.lessons[x].passed); }, { ids: GL.map((l) => l.id), who: who });
        assert.deepEqual(after, GL.map(() => true), 'progress survives a reload');
        if (errors.length) throw new Error(errors.join('\n'));
        results.push('grade ' + grade + ' ' + mode + '/' + view + ': ok');
      } catch (e) {
        results.push('grade ' + grade + ' ' + mode + '/' + view + ': FAIL ' + e.message);
        if (shotsDir) await page.screenshot({ path: path.join(shotsDir, 'fail-g' + grade + '-' + mode + '-' + view + '.png'), fullPage: true });
      } finally { await browser.close(); }
    }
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
module.exports = { runEarly, createGrade1, createLearner, retryAfterWrong, answerEarly, explore, listen, fakeSpeech, setPace: (ms) => { PACE = ms; } };
if (require.main === module) main().catch((e) => { console.error(e); process.exit(1); });
