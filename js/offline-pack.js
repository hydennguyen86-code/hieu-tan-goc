/* [AD · D6.3] Opt-in selective offline lesson pack prototype (OFF by default: ?offline=1 or localStorage['kl-offline']='1').
 * - Does NOT register a Service Worker (zero risk to production or iPad version skew).
 * - Caches ONLY public versioned lesson scripts (lessons/<id>/widgets.js and lessons/<id>/lesson.js).
 * - NEVER caches /api/*, PIN, session tokens, or learner profiles.
 * - Handles stale cache version purge and QuotaExceededError cleanly.
 */
(function (root) {
  'use strict';
  var KL = root.KL = root.KL || {};
  var FLAG_KEY = 'kl-offline';
  var META_KEY = 'kl.offline.meta.v1';
  var CACHE_PREFIX = 'kl-offline-pack-';
  var VERSION = 'v1';
  var PILOT_LESSONS = ['m3-mul-div', 'm7-rational'];
  var PUBLIC_LESSON_RE = /^lessons\/[a-z0-9-]+\/(widgets|lesson)\.js$/;

  function enabled() {
    try {
      var search = (root.location && root.location.search) || '';
      if (/[?&]offline=0\b/.test(search)) return false;
      if (/[?&]offline=1\b/.test(search)) return true;
      if (root.localStorage && root.localStorage.getItem(FLAG_KEY) === '1') return true;
    } catch (e) {}
    return false;
  }

  function isPublicLessonAsset(relPath) {
    if (typeof relPath !== 'string') return false;
    if (relPath.indexOf('..') >= 0 || /^(\/|https?:|\/api\/)/i.test(relPath)) return false;
    return PUBLIC_LESSON_RE.test(relPath);
  }

  function cacheName(ver) { return CACHE_PREFIX + (ver || VERSION); }

  function readMeta() {
    try {
      var raw = root.localStorage && root.localStorage.getItem(META_KEY);
      var parsed = raw ? JSON.parse(raw) : null;
      if (parsed && parsed.version === VERSION && parsed.lessons && typeof parsed.lessons === 'object') return parsed;
    } catch (e) {}
    return { version: VERSION, lessons: {} };
  }

  function writeMeta(meta) {
    try {
      if (root.localStorage) root.localStorage.setItem(META_KEY, JSON.stringify(meta));
      return true;
    } catch (e) {
      return false;
    }
  }

  function assetsFor(id) {
    var safe = String(id || '').replace(/[^a-z0-9-]/gi, '');
    if (!safe) return [];
    return ['lessons/' + safe + '/widgets.js', 'lessons/' + safe + '/lesson.js'].filter(isPublicLessonAsset);
  }

  /** Remove any older cache versions (kl-offline-pack-*) so stale lesson assets are never served. */
  async function purgeStale() {
    if (!root.caches || typeof root.caches.keys !== 'function') return { purged: [] };
    var current = cacheName(VERSION);
    var keys = await root.caches.keys();
    var purged = [];
    for (var i = 0; i < keys.length; i++) {
      if (keys[i].indexOf(CACHE_PREFIX) === 0 && keys[i] !== current) {
        await root.caches.delete(keys[i]);
        purged.push(keys[i]);
      }
    }
    try {
      var raw = root.localStorage && root.localStorage.getItem(META_KEY);
      if (raw) {
        var parsed = JSON.parse(raw);
        if (!parsed || parsed.version !== VERSION) {
          root.localStorage.removeItem(META_KEY);
        }
      }
    } catch (e) {}
    return { purged: purged };
  }

  /** Pre-download a single public lesson (widgets.js + lesson.js) into versioned Cache Storage. */
  async function prefetch(id) {
    if (!enabled()) return { ok: false, reason: 'disabled' };
    var files = assetsFor(id);
    if (files.length !== 2) return { ok: false, reason: 'invalid-id' };
    if (!root.caches || typeof root.caches.open !== 'function' || typeof root.fetch !== 'function') {
      return { ok: false, reason: 'unsupported' };
    }
    await purgeStale();
    var cache;
    try {
      cache = await root.caches.open(cacheName(VERSION));
    } catch (e) {
      return { ok: false, reason: 'quota', message: { vi: 'Không mở được bộ nhớ đệm ngoại tuyến.', en: 'Could not open offline cache.' } };
    }
    var totalBytes = 0;
    try {
      for (var i = 0; i < files.length; i++) {
        var rel = files[i];
        if (!isPublicLessonAsset(rel)) return { ok: false, reason: 'forbidden-path' };
        var res = await root.fetch(rel, { cache: 'no-cache', credentials: 'omit' });
        if (!res || !res.ok) return { ok: false, reason: 'fetch-failed', status: res ? res.status : 0 };
        var text = await res.text();
        totalBytes += text.length;
        var stored = new root.Response(text, {
          status: 200,
          headers: { 'Content-Type': 'application/javascript; charset=utf-8', 'X-KL-Pack-Version': VERSION }
        });
        await cache.put(rel, stored);
      }
    } catch (e) {
      var isQuota = e && (e.name === 'QuotaExceededError' || /quota/i.test(String(e.message || '')));
      return {
        ok: false,
        reason: isQuota ? 'quota' : 'error',
        message: isQuota
          ? { vi: 'Bộ nhớ trình duyệt không đủ dung lượng để lưu bài này.', en: 'Not enough browser storage to save this lesson.' }
          : { vi: 'Không thể lưu bài học lúc này.', en: 'Could not save this lesson right now.' }
      };
    }
    var meta = readMeta();
    meta.lessons[id] = { version: VERSION, savedAt: new Date().toISOString(), bytes: totalBytes };
    if (!writeMeta(meta)) {
      return {
        ok: false,
        reason: 'quota',
        message: { vi: 'Bộ nhớ trình duyệt không đủ dung lượng để lưu danh mục ngoại tuyến.', en: 'Not enough browser storage to save offline metadata.' }
      };
    }
    return { ok: true, id: id, version: VERSION, bytes: totalBytes };
  }

  function execClassicText(code) {
    return new Promise(function (resolve) {
      try {
        var doc = root.document;
        if (doc && doc.head) {
          var s = doc.createElement('script');
          s.textContent = code;
          doc.head.appendChild(s);
          doc.head.removeChild(s);
          resolve(true);
          return;
        }
        (0, eval)(code); // eslint-disable-line no-eval
        resolve(true);
      } catch (e) {
        resolve(false);
      }
    });
  }

  /** Load a cached public lesson (widgets.js -> lesson.js) when offline. Rejects stale versions. */
  async function loadCachedLesson(id) {
    if (!enabled()) return false;
    var files = assetsFor(id);
    if (files.length !== 2 || !root.caches) return false;
    var meta = readMeta();
    if (!meta.lessons[id] || meta.lessons[id].version !== VERSION) return false;
    try {
      var cache = await root.caches.open(cacheName(VERSION));
      var codes = [];
      for (var i = 0; i < files.length; i++) {
        var match = await cache.match(files[i]);
        if (!match) return false;
        if (match.headers && match.headers.get('X-KL-Pack-Version') !== VERSION) return false;
        codes.push(await match.text());
      }
      for (var j = 0; j < codes.length; j++) {
        var ok = await execClassicText(codes[j]);
        if (!ok) return false;
      }
      return !!(KL.lessons && KL.lessons[id]);
    } catch (e) {
      return false;
    }
  }

  async function clearAll() {
    if (root.caches && typeof root.caches.keys === 'function') {
      var keys = await root.caches.keys();
      for (var i = 0; i < keys.length; i++) {
        if (keys[i].indexOf(CACHE_PREFIX) === 0) await root.caches.delete(keys[i]);
      }
    }
    try { if (root.localStorage) root.localStorage.removeItem(META_KEY); } catch (e) {}
    return true;
  }

  function listSaved() {
    var meta = readMeta();
    return Object.keys(meta.lessons).filter(function (id) { return meta.lessons[id] && meta.lessons[id].version === VERSION; });
  }

  KL.offlinePack = {
    VERSION: VERSION,
    PILOT_LESSONS: PILOT_LESSONS,
    enabled: enabled,
    isPublicLessonAsset: isPublicLessonAsset,
    purgeStale: purgeStale,
    prefetch: prefetch,
    loadCachedLesson: loadCachedLesson,
    clearAll: clearAll,
    listSaved: listSaved
  };
})(typeof window !== 'undefined' ? window : globalThis);
