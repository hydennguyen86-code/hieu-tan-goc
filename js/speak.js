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
 *  - say(…, { tag }) names what is read ('q:<id>' for a question); KL.speak.readingTag() / endedAt(tag) let the
 *    anti-guessing clock start when the question has been read out, not when it appeared.
 * Pure parts (textFor, sentences, pickVoice) are unit-tested in tests/early-grades.test.js; the browser parts are
 * exercised by tests/e2e/early.js with a fake speech engine and by tests/e2e/early-real-voice.js with the real one.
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
    var e = engine(), token = st.token;
    st.token++;
    if (e) { try { e.cancel(); } catch (x) { /* ignore */ } }
    var cb = st.pendingEnd; st.pendingEnd = null;
    root.clearTimeout(st.timer); st.timer = null;
    var was = st.speaking; st.speaking = false;
    if (st.tag) st.ended[st.tag] = Date.now();
    st.tag = null;
    if (was) notify();
    if (cb) { try { cb('stopped'); } catch (x) { /* ignore */ } }
    void token;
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
    var e = engine(), voice = pickVoice(voices(), lang), chunks = sentences(text), i = 0;
    st.speaking = true; notify();
    // Wait a moment before talking to the engine: readings asked for in quick succession (two taps, or "right!"
    // followed at once by more) then reach the engine as ONE speak. Chrome on Mac stops speaking for the rest of the
    // page when an utterance is cancelled again and again before it has even started (seen in tests/e2e/early-real-voice.js).
    function next() {
      if (token !== st.token) return;
      if (i >= chunks.length) { finish(token, 'end'); return; }
      var chunk = chunks[i++];
      var u = new root.SpeechSynthesisUtterance(chunk);
      u.lang = lang === 'en' ? (voice && voice.lang ? voice.lang.replace('_', '-') : 'en-US') : 'vi-VN';
      if (voice) u.voice = voice;
      u.rate = opts.rate || rateFor();
      u.onend = function () { if (token !== st.token) return; root.clearTimeout(st.timer); next(); };   // a late "end" of a cut reading is ignored
      u.onerror = function (ev) { finish(token, ev && (ev.error === 'interrupted' || ev.error === 'canceled') ? 'stopped' : 'error'); };
      // Some engines never fire "end" (seen on Safari): give up after a generous estimate instead of hanging.
      root.clearTimeout(st.timer);
      st.timer = root.setTimeout(function () { try { e.cancel(); } catch (x) { /* ignore */ } finish(token, 'timeout'); }, Math.round((2500 + chunk.length * 140 / u.rate) * scale()));
      try { e.speak(u); } catch (x) { finish(token, 'error'); }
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
    try { var u = new root.SpeechSynthesisUtterance(' '); u.volume = 0; e.speak(u); } catch (x) { /* ignore */ }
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
