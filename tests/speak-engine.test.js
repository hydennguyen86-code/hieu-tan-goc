/* js/speak.js against a fake speech engine that behaves like a real one (docs/LOP1-LOP2.md §9.1):
 *  - one queue: speak() while something is still queued waits behind it; cancel() empties the whole queue;
 *  - an utterance starts some time after speak() (startMs: 'sync', 0, 50, 300 ms; real voices take ~50–300 ms),
 *    then reports "start", then "end" durMs later; a cancelled one reports error "interrupted" a moment later;
 *  - cancelling an utterance that has not started yet is logged as a STALL: Chrome on Mac can stay silent for the rest
 *    of the page after that, so the app must never do it.
 * A child taps (a new reading, or Next = stop() then the new screen's reading) at many moments of a two-sentence
 * reading. Every time: the old reading stops at once for the app, is cut on the engine as soon as it has started,
 * the new one is read to the end, two readings never queue up together, and nothing is cancelled before it started.
 */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function fakeEngine(opts) {
  const o = Object.assign({ startMs: 0, durMs: 80, startEvent: true, never: false }, opts);
  const log = [], stalls = [], overlaps = [];
  let queue = [], head = null, cancels = 0;
  const now = () => performance.now();
  function begin() {
    if (!queue.length || head === queue[0]) return;
    const h = head = queue[0];
    if (o.never) return;   // an engine that never says anything (no start, no end)
    const go = () => {
      if (queue[0] !== h) return;
      h.started = true; h.startAt = now();
      if (o.startEvent && h.u.onstart) h.u.onstart({});
      if (queue[0] !== h) return;   // cancelled inside onstart
      h.endTimer = setTimeout(() => {
        if (queue[0] !== h) return;
        h.done = true; h.doneAt = now();
        queue.shift(); head = null;
        if (h.u.onend) h.u.onend({});
        begin();
      }, o.durMs);
    };
    if (o.startMs === 'sync') go(); else h.startTimer = setTimeout(go, o.startMs);
  }
  const engine = {
    getVoices: () => [{ name: 'Linh', lang: 'vi-VN', localService: true }],
    speak(u) {
      const e = { u, text: String(u.text), started: false, done: false, cancelled: false, sentAt: now() };
      if (e.text.trim()) { log.push(e); if (queue.some((x) => x.text.trim())) overlaps.push(e.text + ' (queued behind ' + queue.map((x) => x.text).join(', ') + ')'); }
      queue.push(e);
      begin();
    },
    cancel() {
      cancels++;
      const gone = queue; queue = []; head = null;
      gone.forEach((e) => {
        if (!e.started && e.text.trim()) stalls.push(e.text);
        e.cancelled = true; e.cancelAt = now();
        clearTimeout(e.startTimer); clearTimeout(e.endTimer);
        setTimeout(() => { if (e.u.onerror) e.u.onerror({ error: 'interrupted' }); }, 1);   // like Chrome: a late error for a cut reading
      });
    }
  };
  return { engine, log, stalls, overlaps, get cancels() { return cancels; }, idle: () => !queue.length };
}

function setup(opts) {
  const { KL, ctx } = load({ manifest: false });
  const p = KL.store.createProfile('Bin', 1); KL.store.setActive(p.id);
  const f = fakeEngine(opts);
  ctx.SpeechSynthesisUtterance = function (t) { this.text = t; };
  ctx.speechSynthesis = f.engine;
  return { KL, ctx, f };
}
const reading = (KL, what, extra) => new Promise((resolve) => KL.speak.say(what, Object.assign({ onend: resolve }, extra)));

const OLD = 'Ao bên trái có ba con vịt. Ao bên phải có bốn con vịt.';
const NEW = 'Màn mới đọc trọn.';

/** One tap at tapAt ms after the first reading was asked for. kind: 'answer' (a new say) or 'next' (stop, then say). */
async function tapDuring(startMs, tapAt, kind, extra) {
  const { KL, f } = setup(Object.assign({ startMs }, extra));
  const first = reading(KL, OLD);
  await sleep(tapAt);
  const stopAt = performance.now();
  if (kind === 'next') KL.speak.stop();   // app.route() on Next; the new screen then reads itself at once
  const second = reading(KL, NEW);
  assert.equal(KL.speak.speaking(), true, 'the new reading counts as speaking at once');
  const r1 = await first, r2 = await second;
  await sleep(30);   // late events of cut readings
  return { r1, r2, f, stopAt, KL };
}

function checkTap(label, res, graceMs) {
  const { r1, r2, f, stopAt } = res;
  assert.ok(r1 === 'stopped' || r1 === 'end', label + ': first reading ends (' + r1 + ')');
  assert.equal(r2, 'end', label + ': the new reading is read to the end');
  assert.deepEqual(f.stalls, [], label + ': nothing is cancelled before it started');
  assert.deepEqual(f.overlaps, [], label + ': two readings never queue up together');
  const fresh = f.log.filter((e) => e.text === NEW);
  assert.equal(fresh.length, 1, label + ': the new reading is sent once');
  assert.ok(fresh[0].done && !fresh[0].cancelled, label + ': and heard to the end');
  f.log.filter((e) => e.text !== NEW).forEach((e) => {   // the old reading stops when the child taps (at most a syllable more)
    if (e.done) assert.ok(e.doneAt <= stopAt + graceMs, label + ': old sentence "' + e.text + '" went on after the tap');
    assert.ok(!e.sentAt || e.sentAt <= fresh[0].sentAt, label + ': no old sentence after the new reading');
  });
  assert.ok(f.idle(), label + ': the engine is idle at the end');
}

const TAPS = [0, 20, 55, 61, 64, 70, 100, 140, 200, 260, 330, 420, 600];
for (const startMs of ['sync', 0, 50, 300]) {
  test('a tap at any moment during a reading, voice starts after ' + startMs + ' ms: no stall, the new reading is heard whole', async () => {
    const runs = [];
    for (const kind of ['answer', 'next']) for (const t of TAPS) runs.push(tapDuring(startMs, t, kind).then((res) => checkTap(kind + ' at ' + t + ' ms', res, 1)));
    await Promise.all(runs);
  });
}

test('an engine that never reports "start" (but speaks): the cut reading is cancelled after the grace time, the new one is heard', async () => {
  const runs = [];
  for (const startMs of [0, 50, 300]) for (const t of [61, 100, 250]) {
    runs.push(tapDuring(startMs, t, 'answer', { startEvent: false }).then((res) => checkTap('start ' + startMs + ', tap ' + t, res, 450)));
  }
  await Promise.all(runs);
});

test('many quick taps in a row: one reading at a time, never a stall, the last one is heard whole', async () => {
  for (const startMs of [0, 50, 300]) {
    const { KL, f } = setup({ startMs });
    const ends = [];
    for (let i = 0; i < 8; i++) { ends.push(reading(KL, 'Câu số ' + i + '. Tiếp nữa.')); await sleep(15 + (i * 37) % 90); }
    const last = reading(KL, NEW);
    const rs = await Promise.all(ends);
    assert.ok(rs.every((r) => r === 'stopped' || r === 'end'));
    assert.equal(await last, 'end');
    await sleep(30);
    assert.deepEqual(f.stalls, [], 'start ' + startMs + ': no stall');
    assert.deepEqual(f.overlaps, [], 'start ' + startMs + ': no queueing');
    assert.ok(f.log.find((e) => e.text === NEW).done);
  }
});

test('two readings asked within 60 ms reach the engine once ("Đúng rồi!" is not read twice)', async () => {
  const { KL, f } = setup({ startMs: 50 });
  KL.speak.say('Đúng rồi!');
  await sleep(4);
  assert.equal(await reading(KL, ['Đúng rồi!', 'Câu tiếp theo.']), 'end');
  assert.deepEqual(f.log.map((e) => e.text), ['Đúng rồi!', 'Câu tiếp theo.']);
  assert.equal(f.cancels, 0, 'nothing was cancelled at all');
});

test('stop() alone: the app is silent at once, the engine cuts the sentence when it starts, nothing more is read', async () => {
  for (const t of [61, 70, 200]) {
    const { KL, f } = setup({ startMs: 300 });
    const r = reading(KL, OLD, { tag: 'q:a' });
    await sleep(t);
    KL.speak.stop();
    assert.equal(KL.speak.speaking(), false);
    assert.equal(KL.speak.readingTag(), null);
    assert.equal(await r, 'stopped');
    await sleep(450);
    assert.deepEqual(f.stalls, []);
    assert.ok(f.idle(), 'engine idle');
    assert.ok(f.log.every((e) => !e.done), 'the cut sentence was not read on');
    assert.ok(f.log.length <= 1, 'the second sentence was never sent');
    assert.ok(KL.speak.endedAt('q:a') > 0);
  }
});

test('muting during a reading: the reading stops, later readings say "muted" and never reach the engine', async () => {
  const { KL, f } = setup({ startMs: 50 });
  const r = reading(KL, OLD);
  await sleep(80);
  KL.speak.setMuted(true);
  assert.equal(await r, 'stopped');
  const n = f.log.length;
  assert.equal(await reading(KL, NEW), 'muted');
  await sleep(450);
  assert.equal(f.log.length, n, 'nothing new reached the engine');
  assert.deepEqual(f.stalls, []);
  assert.ok(f.idle());
});

test('a stuck engine (never starts, never ends) still never blocks: stop, the next reading gives up by itself', async () => {
  const { KL, f } = setup({ never: true });
  KL.speak.config.timeoutScale = 0.02;
  const r1 = reading(KL, OLD);
  await sleep(100);
  const r2 = reading(KL, NEW);
  assert.equal(await r1, 'stopped');
  assert.equal(await r2, 'timeout', 'the new reading waited for the stuck one at most the grace time, then gave up');
  assert.ok(f.idle());
});

test('an engine that fails: the reading ends with "error", the next one still goes', async () => {
  const { KL, ctx } = setup({ startMs: 0 });
  const plain = ctx.speechSynthesis.speak;
  ctx.speechSynthesis.speak = (u) => { setTimeout(() => u.onerror({ error: 'synthesis-failed' }), 5); };
  assert.equal(await reading(KL, OLD), 'error');
  ctx.speechSynthesis.speak = plain;
  assert.equal(await reading(KL, NEW), 'end');
});
