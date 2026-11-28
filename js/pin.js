/* [Fable] Parent PIN (audit N5). A barrier for children, NOT real security: everything is in localStorage and a
 * determined child with developer tools can read or remove it. Stored under its own key "kl.parent" as salted,
 * iterated hashes (never the raw PIN or the raw recovery answer); not part of backups.
 */
(function (root) {
  'use strict';
  var KL = root.KL = root.KL || {};
  var KEY = 'kl.parent', MAX_TRIES = 5, LOCK_MS = 60000;

  function be() { if (pin.backend) return pin.backend; try { return root.localStorage || null; } catch (e) { return null; } }
  function read() { try { var raw = be() && be().getItem(KEY); return raw ? JSON.parse(raw) : null; } catch (e) { return null; } }
  function write(v) { try { be().setItem(KEY, JSON.stringify(v)); return true; } catch (e) { return false; } }
  function salt() { var s = ''; for (var i = 0; i < 16; i++) s += Math.floor(Math.random() * 36).toString(36); return s; }
  /** Salted, iterated 2x32-bit hash. Slow enough to make guessing by hand pointless; not a cryptographic KDF. */
  function hash(text, s) {
    var a = 0x811c9dc5, b = 0x01000193, str = s + '|' + text;
    for (var round = 0; round < 3000; round++) {
      for (var i = 0; i < str.length; i++) { var c = str.charCodeAt(i); a = Math.imul(a ^ c, 16777619) >>> 0; b = (Math.imul(b + c, 2246822519) ^ (a >>> 13)) >>> 0; }
      a = (a ^ (b << 7)) >>> 0; b = (b + round) >>> 0;
    }
    return ('0000000' + a.toString(16)).slice(-8) + ('0000000' + b.toString(16)).slice(-8);
  }
  function norm(answer) { return String(answer).trim().toLowerCase().replace(/\s+/g, ' '); }

  var pin = {
    backend: null, MAX_TRIES: MAX_TRIES, LOCK_MS: LOCK_MS,
    isSet: function () { var d = read(); return !!(d && d.hash); },
    validPin: function (p) { return /^\d{4,8}$/.test(String(p)); },
    question: function () { var d = read(); return d ? d.question : ''; },
    /** First-time setup (or after a successful recovery). Throws Error('pin'|'question'|'answer'). */
    setup: function (p, question, answer) {
      if (!pin.validPin(p)) throw new Error('pin');
      if (String(question).trim().length < 5) throw new Error('question');
      if (norm(answer).length < 3) throw new Error('answer');
      var s = salt();
      return write({ v: 1, salt: s, hash: hash(String(p), s), question: String(question).trim().slice(0, 120), answerHash: hash(norm(answer), s), tries: 0, lockedUntil: 0 });
    },
    lockedFor: function () { var d = read(); return d && d.lockedUntil > KL.now().getTime() ? d.lockedUntil - KL.now().getTime() : 0; },
    _check: function (field, text) {
      var d = read();
      if (!d) return false;
      if (pin.lockedFor() > 0) return false;
      if (hash(text, d.salt) === d[field]) { d.tries = 0; d.lockedUntil = 0; write(d); return true; }
      d.tries = (d.tries || 0) + 1;
      if (d.tries >= MAX_TRIES) { d.tries = 0; d.lockedUntil = KL.now().getTime() + LOCK_MS; }
      write(d);
      return false;
    },
    verify: function (p) { return pin._check('hash', String(p)); },
    /** Forgot the PIN: the parent's own secret question. On success the caller lets the parent set a new PIN. */
    verifyAnswer: function (answer) { return pin._check('answerHash', norm(answer)); },
    changePin: function (p) { var d = read(); if (!d || !pin.validPin(p)) throw new Error('pin'); d.hash = hash(String(p), d.salt); return write(d); }
  };
  KL.pin = pin;
})(typeof window !== 'undefined' ? window : globalThis);
