/* Read-aloud for grades 1–2 (docs/LOP1-LOP2.md §1): the device's own Vietnamese voice through the Web Speech API.
 * Rules the rest of the app relies on:
 *  - Speech never blocks learning. Muted, no engine, no Vietnamese voice, an error or a voice that never reports
 *    "end": every say() still calls its onend (with a reason), so nothing waits forever.
 *  - Speech only starts from a tap. say() is called from click handlers; the lesson runner auto-reads a new
 *    screen only when the child tapped within the last moment (KL.speak.tappedRecently).
 *  - textFor() turns symbols into words ("7 + 2 = ?" -> "7 cộng 2 bằng mấy?") so the voice reads maths right.
 *    A Bi may carry say: { vi, en } when the spoken words must differ from the shown text.
 *  - One reading at a time: a new say() cuts the old one. Callers that reveal several things at once read them in
 *    ONE say([...]) call (the lesson runner does), otherwise only the last thing would be heard.
 *  - Never cancel an utterance before it has started (Chrome on Mac then goes silent for the page): stop() and a new
 *    say() end the old reading for the app at once, but the engine is told only once that utterance has started
 *    (see "eng" below). The new reading waits for that, so it is heard whole and never queues behind the old one.
 *  - say(…, { tag }) names what is read ('q:<id>' for a question); KL.speak.readingTag() / endedAt(tag) let the
 *    anti-guessing clock start when the question has been read out, not when it appeared.
 * Pure parts (textFor, sentences, pickVoice) are unit-tested in tests/early-grades.test.js; the engine timing (taps at
 * any moment, voices that start 0–300 ms late) in tests/speak-engine.test.js; the browser parts are exercised by
 * tests/e2e/early.js with a fake speech engine and by tests/e2e/early-real-voice.js / early-real-taps.js with the real one.
 */
(function (root) {
  'use strict';
  var KL = root.KL = root.KL || {};

  /* ---------- pure helpers ---------- */
  var UNITS_VI = { kg: 'ki-lô-gam', g: 'gam', cm: 'xăng-ti-mét', m: 'mét', km: 'ki-lô-mét', l: 'lít', ml: 'mi-li-lít' };
  var UNITS_EN = { kg: 'kilograms', g: 'grams', cm: 'centimetres', m: 'metres', km: 'kilometres', l: 'litres', ml: 'millilitres' };

  /** Spoken form of a Bi (or a string) in 'vi' or 'en'. */
  function textFor(bi, lang) {
    lang = lang === 'en' ? 'en' : 'vi';
    if (bi == null) return '';
    var s;
    if (typeof bi === 'string') s = bi;
    else if (bi.say && typeof bi.say[lang] === 'string') return bi.say[lang];
    else s = bi[lang] || bi.vi || '';
    var W = lang === 'vi'
      ? { plus: ' cộng ', minus: ' trừ ', times: ' nhân ', div: ' chia ', eqQ: ' bằng mấy', eq: ' bằng ', gt: ' lớn hơn ', lt: ' bé hơn ', range: ' đến ', units: UNITS_VI }
      : { plus: ' plus ', minus: ' minus ', times: ' times ', div: ' divided by ', eqQ: ' equals what', eq: ' equals ', gt: ' is greater than ', lt: ' is less than ', range: ' to ', units: UNITS_EN };
    s = String(s)
      .replace(/<[^>]*>/g, ' ')
      .replace(/\*\*(.+?)\*\*/g, '$1').replace(/\*(.+?)\*/g, '$1')
      .replace(/([.!?…:])?\s*\n+\s*/g, function (m, p) { return p ? p + ' ' : '. '; })
      .replace(/(\d)\s*–\s*(?=\d)/g, '$1' + W.range)
      .replace(/(\d)\s*\+\s*(?=\d|\?)/g, '$1' + W.plus)
      .replace(/(\d)\s*−\s*(?=\d|\?)/g, '$1' + W.minus)
      .replace(/(\d) - (?=\d|\?)/g, '$1' + W.minus)
      .replace(/(\d)\s*×\s*(?=\d|\?)/g, '$1' + W.times)
      .replace(/(\d)\s*:\s*(?=\d)/g, '$1' + W.div)
      .replace(/\s*=\s*\?/g, W.eqQ + '?')
      .replace(/\s*=\s*/g, W.eq)
      .replace(/\s*>\s*/g, W.gt)
      .replace(/\s*<\s*/g, W.lt)
      .replace(/(\d)\s?(kg|km|cm|ml|g|m|l)(?![\p{L}\p{N}])/gu, function (m, d, u) { return d + ' ' + W.units[u]; })
      .replace(/[“”"«»]/g, '')
      .replace(/\s{2,}/g, ' ')
      .trim();
    return s;
  }

  /** Splits spoken text into short sentences (long utterances get cut off on some engines). */
  function sentences(s) {
    return (String(s || '').match(/[^.!?…]+[.!?…]*/g) || []).map(function (x) { return x.trim(); }).filter(function (x) { return /[\p{L}\p{N}]/u.test(x); });
  }

  function normLang(l) { return String(l || '').replace('_', '-').toLowerCase(); }
  /** Best voice for 'vi' or 'en' from a getVoices() list: local voices first, then the default, then any. */
  function pickVoice(list, lang) {
    var want = lang === 'en' ? 'en' : 'vi';
    var ok = (list || []).filter(function (v) { return v && normLang(v.lang).split('-')[0] === want; });
    if (!ok.length) return null;
    var local = ok.filter(function (v) { return v.localService !== false; });
    var pool = local.length ? local : ok;
    if (want === 'en') {   // a natural en-GB / en-US voice reads children's English best
      var nice = pool.filter(function (v) { return /^en-(us|gb)$/.test(normLang(v.lang)); });
      if (nice.length) pool = nice;
    }
    return pool.filter(function (v) { return v.default; })[0] || pool[0];
  }

  /* ---------- browser engine ---------- */
  var st = { token: 0, speaking: false, timer: null, pendingEnd: null, lastTap: 0, unlocked: false, listeners: [], voicesSeen: false, tag: null, ended: {} };

  /* Two sides. The APP side (token, speaking, onend) moves on at once when a reading is stopped. The ENGINE side
   * (eng) is the one utterance last handed to speechSynthesis that is not over yet. Chrome on Mac can stay silent for
   * the rest of the page when an utterance is cancelled before it has started (docs/LOP1-LOP2.md §9.1), and a child
   * taps Next or an answer at any moment, so an utterance that is no longer wanted is only "cut": cancelled as soon as
   * it reports "start", or after CUT_GRACE_MS if it never does. Nothing new is handed to the engine until the cut one
   * is gone, so two readings never queue up and a cancel() never sweeps away the new reading. */
  var eng = { cur: null, grace: null, waiters: [] };
  var CUT_GRACE_MS = 400;   // real voices start within ~50–300 ms; an engine that never reports "start" is cancelled anyway

  function runWaiters() {
    var w = eng.waiters; eng.waiters = [];
    w.forEach(function (fn) { try { fn(); } catch (x) { if (root.console) root.console.error(x); } });
  }
  /** The engine is done with rec (it ended or failed): the next utterance may go. */
  function release(rec) {
    if (eng.cur !== rec) return;
    eng.cur = null; root.clearTimeout(eng.grace); eng.grace = null;
    runWaiters();
  }
  /** Cancel rec now (it has started, or the engine is stuck). Its own late end/error events are ignored. */
  function cancelNow(rec) {
    if (eng.cur !== rec) return;
    rec.cut = true;
    eng.cur = null; root.clearTimeout(eng.grace); eng.grace = null;
    var e = engine();
    try { if (e) e.cancel(); } catch (x) { /* ignore */ }
    runWaiters();   // only after cancel(), which empties the engine's whole queue
  }
  /** The app no longer wants rec: cancel it once it has started, never before (see above). */
  function cut(rec) {
    if (rec.cut) return;
    rec.cut = true;
    if (rec.started) { cancelNow(rec); return; }
    root.clearTimeout(eng.grace);
    eng.grace = root.setTimeout(function () { cancelNow(rec); }, CUT_GRACE_MS);
  }
  /** Run fn once the engine holds nothing of ours. */
  function whenIdle(fn) { if (!eng.cur) fn(); else eng.waiters.push(fn); }
  /** Hand one utterance to the engine. on: { end(), error(ev), keep } (keep: never cut by stop()). null if speak() threw. */
  function handOver(u, on) {
    var e = engine(), rec = { started: false, cut: false, keep: !!on.keep };
    u.onstart = function () { rec.started = true; if (rec.cut) cancelNow(rec); };
    u.onend = function () { release(rec); if (!rec.cut && on.end) on.end(); };
    u.onerror = function (ev) { release(rec); if (!rec.cut && on.error) on.error(ev); };
    eng.cur = rec;
    try { e.speak(u); } catch (x) { rec.cut = true; release(rec); return null; }
    return rec;
  }

  function engine() {
    try { return root.speechSynthesis && typeof root.SpeechSynthesisUtterance === 'function' ? root.speechSynthesis : null; }
    catch (e) { return null; }
  }
  function voices() { var e = engine(); if (!e) return []; try { return e.getVoices() || []; } catch (x) { return []; } }
  // Give-up timer for voices that never say "end". Tests shrink it with window.__KL_SPEECH_TIMEOUT_SCALE (or config).
  var SETTLE_MS = 60;
  var config = { timeoutScale: typeof root.__KL_SPEECH_TIMEOUT_SCALE === 'number' ? root.__KL_SPEECH_TIMEOUT_SCALE : 1 };
  function scale() { return config.timeoutScale; }
  function notify() { st.listeners.slice().forEach(function (fn) { try { fn(st.speaking); } catch (e) { /* ignore */ } }); }

  function activeProfile() { return KL.store && KL.store.state ? KL.store.active() : null; }
  function muted() { var p = activeProfile(); return !!(p && KL.store.soundOn && !KL.store.soundOn(p)); }
  function langNow() { return KL.i18n && KL.i18n.getMode() === 'en' ? 'en' : 'vi'; }
  function rateFor() { var p = activeProfile(); return p && p.grade === 1 ? 0.85 : 0.95; }

  /** 'ok' | 'muted' | 'no-engine' | 'no-voice' for the language now on screen. */
  function status(lang) {
    if (!engine()) return 'no-engine';
    if (!pickVoice(voices(), lang || langNow())) return 'no-voice';
    if (muted()) return 'muted';
    return 'ok';
  }

  function finish(token, reason) {
    if (token !== st.token) return;
    root.clearTimeout(st.timer); st.timer = null;
    st.speaking = false;
    if (st.tag) st.ended[st.tag] = Date.now();
    st.tag = null;
    if (reason !== 'empty') st.lastReason = reason;
    var cb = st.pendingEnd; st.pendingEnd = null;
    notify();
    if (cb) { try { cb(reason); } catch (e) { if (root.console) root.console.error(e); } }
  }

  /** Stop whatever is being read. A waiting onend still runs (reason 'stopped'). */
  function stop() {
    st.token++;
    if (eng.cur && !eng.cur.keep) cut(eng.cur);   // the engine is told once the utterance has started (see eng)
    var cb = st.pendingEnd; st.pendingEnd = null;
    root.clearTimeout(st.timer); st.timer = null;
    var was = st.speaking; st.speaking = false;
    if (st.tag) st.ended[st.tag] = Date.now();
    st.tag = null;
    if (was) notify();
    if (cb) { try { cb('stopped'); } catch (x) { /* ignore */ } }
  }

  /** say(bi | [bi], { lang, onend(reason), force }) (force: ignore the learner's mute switch) -> reason later: 'end' | 'muted' | 'no-engine' | 'no-voice' | 'error' | 'timeout' | 'stopped'. */
  function say(what, opts) {
    opts = opts || {};
    stop();
    var lang = opts.lang || langNow();
    var list = Array.isArray(what) ? what : [what];
    var text = list.map(function (b) { var s = textFor(b, lang); return s && !/[.!?…]$/.test(s) ? s + '.' : s; }).filter(Boolean).join(' ');
    var token = ++st.token;
    st.pendingEnd = opts.onend || null;
    st.tag = opts.tag || null;
    var why = !text ? 'empty' : status(lang);
    if (why === 'muted' && opts.force) why = 'ok';   // the parent's "test the voice" button ignores a child's mute
    if (why !== 'ok') { root.setTimeout(function () { finish(token, why); }, 0); return token; }
    var voice = pickVoice(voices(), lang), chunks = sentences(text), i = 0;
    st.speaking = true; notify();
    // Wait a moment before talking to the engine: readings asked for in quick succession (two taps, or "right!"
    // followed at once by more) then reach the engine as ONE speak. Chrome on Mac stops speaking for the rest of the
    // page when an utterance is cancelled again and again before it has even started (seen in tests/e2e/early-real-voice.js).
    // Sentences go one at a time, each after the engine has let go of the previous one (or of a cut reading).
    function next() {
      if (token !== st.token) return;
      if (i >= chunks.length) { finish(token, 'end'); return; }
      whenIdle(send);
    }
    function send() {
      if (token !== st.token) return;
      var chunk = chunks[i++];
      var u = new root.SpeechSynthesisUtterance(chunk);
      u.lang = lang === 'en' ? (voice && voice.lang ? voice.lang.replace('_', '-') : 'en-US') : 'vi-VN';
      if (voice) u.voice = voice;
      u.rate = opts.rate || rateFor();
      var rec = null;
      // Some engines never fire "end" (seen on Safari): give up after a generous estimate instead of hanging.
      root.clearTimeout(st.timer);
      st.timer = root.setTimeout(function () { if (rec) cancelNow(rec); finish(token, 'timeout'); }, Math.round((2500 + chunk.length * 140 / u.rate) * scale()));
      rec = handOver(u, {
        end: function () { if (token !== st.token) return; root.clearTimeout(st.timer); next(); },
        error: function (ev) { finish(token, ev && (ev.error === 'interrupted' || ev.error === 'canceled') ? 'stopped' : 'error'); }
      });
      if (!rec) finish(token, 'error');
    }
    root.setTimeout(next, SETTLE_MS);
    return token;
  }

  /** iOS needs the first utterance inside a tap: speak an empty, silent one on the first pointer event. */
  function unlock() {
    if (st.unlocked) return;
    var e = engine();
    if (!e) return;
    st.unlocked = true;
    if (eng.cur) return;   // something is being spoken already: the engine is unlocked
    try {
      var u = new root.SpeechSynthesisUtterance(' '); u.volume = 0;
      var rec = handOver(u, { keep: true });   // never cut (cancelling it is the very thing to avoid); a reading waits for it
      if (rec) root.setTimeout(function () { release(rec); }, CUT_GRACE_MS);   // an engine that never ends it does not block reading
    } catch (x) { /* ignore */ }
  }

  if (root.document && root.addEventListener) {
    // Only a grade 1–2 learner gets the silent unlock: grades 3–9 never touch the speech engine (no read-aloud there).
    var onTap = function () { st.lastTap = Date.now(); var p = activeProfile(); if (p && KL.isEarly && KL.isEarly(p.grade)) unlock(); };
    root.addEventListener('pointerdown', onTap, true);
    root.addEventListener('keydown', function (ev) { if (ev.key === 'Enter' || ev.key === ' ') onTap(); }, true);
    var e0 = engine();
    if (e0 && e0.addEventListener) { try { e0.addEventListener('voiceschanged', function () { st.voicesSeen = true; notify(); }); } catch (x) { /* ignore */ } }
    if (e0) { try { e0.getVoices(); } catch (x) { /* Chrome loads its voice list only after a first call */ } }
  }

  KL.speak = {
    config: config,
    textFor: textFor, sentences: sentences, pickVoice: pickVoice,
    say: say, stop: stop, status: status, muted: muted,
    supported: function () { return !!engine(); },
    voiceName: function (lang) { var v = pickVoice(voices(), lang || 'vi'); return v ? v.name : ''; },
    setMuted: function (on) { var p = activeProfile(); if (!p) return; KL.store.setSound(p, !on); if (on) stop(); notify(); },
    speaking: function () { return st.speaking; },
    /** Tag of what is being read now (null when silent), and when a tagged reading last ended (ms, 0 = never). */
    readingTag: function () { return st.speaking ? st.tag : null; },
    endedAt: function (tag) { return st.ended[tag] || 0; },
    /** How the last reading ended: 'end' | 'error' | 'timeout' | 'stopped' | 'muted' | 'no-voice' | 'no-engine' | null. */
    lastReason: function () { return st.lastReason || null; },
    /** true when the child touched the screen within ms (default 1.5 s): only then may a new screen read itself. */
    tappedRecently: function (ms) { return Date.now() - st.lastTap < (ms || 1500); },
    onChange: function (fn) { st.listeners.push(fn); return function () { var i = st.listeners.indexOf(fn); if (i >= 0) st.listeners.splice(i, 1); }; }
  };
})(typeof window !== 'undefined' ? window : globalThis);
