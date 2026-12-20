/* [AD · D6.3-v7] Opt-in selective offline lesson pack prototype (OFF by default: ?offline=1 or localStorage['kl-offline']='1').
 * - Standalone prototype detached from sync PRs; does NOT register a Service Worker.
 * - No dynamic code evaluation or inline script textContent injection (uses Blob URL <script src> only).
 * - Atomic two-file prefetch (widgets.js + lesson.js): rolls back on partial failure or QuotaExceededError.
 * - Content-derived versioning (metaFingerprint from KL.lessonMeta[id]) + SHA-256 content hash verification before run.
 * - Caches ONLY public lesson scripts matching /^lessons\/[a-z0-9-]+\/(widgets|lesson)\.js$/.
 * - NEVER caches /api/*, PIN, session tokens, or learner profiles.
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

  function fnv1aHex(str) {
    var h = 0x811c9dc5;
    for (var i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 0x01000193);
    }
    return 'fnv:' + ((h >>> 0).toString(16).padStart(8, '0')) + ':' + str.length;
  }

  async function hashText(text) {
    var str = String(text || '');
    if (root.crypto && root.crypto.subtle && typeof root.TextEncoder === 'function') {
      try {
        var buf = await root.crypto.subtle.digest('SHA-256', new root.TextEncoder().encode(str));
        var hex = Array.from(new Uint8Array(buf), function (b) { return b.toString(16).padStart(2, '0'); }).join('');
        return 'sha256:' + hex;
      } catch (e) { /* fallback below */ }
    }
    return fnv1aHex(str);
  }

  /** Pre-generated content hashes for this release (lessons/offline-versions.js).
   *  Detects any release change to widgets.js or lesson.js even when lessons/meta.js is unchanged! */
  function releaseHashes(id) {
    var rec = KL.offlineVersions && KL.offlineVersions[id];
    if (!rec || typeof rec.w !== 'string' || typeof rec.l !== 'string') return null;
    var files = assetsFor(id);
    if (files.length !== 2) return null;
    var map = {};
    map[files[0]] = rec.w;
    map[files[1]] = rec.l;
    return map;
  }

  /** Content-derived fingerprint of a lesson's current metadata + release script hashes. */
  function metaFingerprint(id) {
    var m = KL.lessonMeta && KL.lessonMeta[id];
    var n = KL.nodes && KL.nodes[id];
    var v = KL.offlineVersions && KL.offlineVersions[id];
    if (!m && !n && !v) return 'none';
    return fnv1aHex(JSON.stringify({ m: m || null, n: n ? { id: n.id, grade: n.grade, subject: n.subject } : null, v: v || null }));
  }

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
        if (!parsed || parsed.version !== VERSION) root.localStorage.removeItem(META_KEY);
      }
    } catch (e) {}
    return { purged: purged };
  }

  /** Atomically pre-download BOTH widgets.js and lesson.js into versioned Cache Storage. */
  async function prefetch(id) {
    if (!enabled()) return { ok: false, reason: 'disabled' };
    var files = assetsFor(id);
    if (files.length !== 2) return { ok: false, reason: 'invalid-id' };
    if (!root.caches || typeof root.caches.open !== 'function' || typeof root.fetch !== 'function') {
      return { ok: false, reason: 'unsupported' };
    }
    await purgeStale();

    var expected = releaseHashes(id);
    if (!expected) return { ok: false, reason: 'no-release-hash' };

    // 1. Fetch BOTH files completely into memory BEFORE touching Cache Storage (atomic!)
    var fetched = [];
    var totalBytes = 0;
    for (var i = 0; i < files.length; i++) {
      var rel = files[i];
      if (!isPublicLessonAsset(rel)) return { ok: false, reason: 'forbidden-path' };
      var res;
      try {
        res = await root.fetch(rel, { cache: 'no-cache', credentials: 'omit' });
      } catch (e) {
        return { ok: false, reason: i === 0 ? 'fetch-failed' : 'partial-fetch' };
      }
      if (!res || !res.ok) {
        return { ok: false, reason: i === 0 ? 'fetch-failed' : 'partial-fetch', status: res ? res.status : 0 };
      }
      var text = await res.text();
      if (!text || /^\s*<!doctype|^\s*<html/i.test(text)) {
        return { ok: false, reason: 'invalid-content' };
      }
      var digest = await hashText(text);
      if (expected[rel] && digest.indexOf('sha256:') === 0 && expected[rel] !== digest) {
        return { ok: false, reason: 'version-mismatch' };
      }
      totalBytes += text.length;
      fetched.push({ rel: rel, text: text, digest: digest });
    }

    // 2. Open cache and write BOTH files; roll back first file if second write fails (QuotaExceededError)
    var cache;
    try {
      cache = await root.caches.open(cacheName(VERSION));
    } catch (e) {
      return { ok: false, reason: 'quota', message: { vi: 'Không mở được bộ nhớ đệm ngoại tuyến.', en: 'Could not open offline cache.' } };
    }

    var written = [];
    var fp = metaFingerprint(id);
    try {
      for (var j = 0; j < fetched.length; j++) {
        var item = fetched[j];
        var stored = new root.Response(item.text, {
          status: 200,
          headers: {
            'Content-Type': 'application/javascript; charset=utf-8',
            'X-KL-Pack-Version': VERSION,
            'X-KL-Meta-FP': fp,
            'X-KL-Content-Hash': item.digest
          }
        });
        await cache.put(item.rel, stored);
        written.push(item.rel);
      }
    } catch (e) {
      for (var r = 0; r < written.length; r++) {
        try { if (cache.delete) await cache.delete(written[r]); } catch (_) {}
      }
      var isQuota = e && (e.name === 'QuotaExceededError' || /quota/i.test(String(e.message || '')));
      return {
        ok: false,
        reason: isQuota ? 'quota' : 'error',
        message: isQuota
          ? { vi: 'Bộ nhớ trình duyệt không đủ dung lượng để lưu bài này.', en: 'Not enough browser storage to save this lesson.' }
          : { vi: 'Không thể lưu bài học lúc này.', en: 'Could not save this lesson right now.' }
      };
    }

    var hashes = {};
    fetched.forEach(function (it) { hashes[it.rel] = it.digest; });
    var meta = readMeta();
    meta.lessons[id] = { version: VERSION, metaFP: fp, hashes: hashes, savedAt: new Date().toISOString(), bytes: totalBytes };
    if (!writeMeta(meta)) {
      for (var k = 0; k < written.length; k++) {
        try { if (cache.delete) await cache.delete(written[k]); } catch (_) {}
      }
      return {
        ok: false,
        reason: 'quota',
        message: { vi: 'Bộ nhớ trình duyệt không đủ dung lượng để lưu danh mục ngoại tuyến.', en: 'Not enough browser storage to save offline metadata.' }
      };
    }
    return { ok: true, id: id, version: VERSION, metaFP: fp, bytes: totalBytes };
  }

  /** Execute verified classic script strictly via Blob URL <script src="blob:..."> — NO eval, NO inline textContent! */
  function execBlobScript(code) {
    return new Promise(function (resolve) {
      var doc = root.document;
      if (!doc || !doc.head || typeof root.Blob !== 'function' || !root.URL || typeof root.URL.createObjectURL !== 'function') {
        resolve(false);
        return;
      }
      var url = null;
      var s = null;
      try {
        url = root.URL.createObjectURL(new root.Blob([code], { type: 'application/javascript; charset=utf-8' }));
        s = doc.createElement('script');
        s.async = false;
        s.onload = function () {
          try { root.URL.revokeObjectURL(url); } catch (_) {}
          if (s && s.parentNode) s.parentNode.removeChild(s);
          resolve(true);
        };
        s.onerror = function () {
          try { root.URL.revokeObjectURL(url); } catch (_) {}
          if (s && s.parentNode) s.parentNode.removeChild(s);
          resolve(false);
        };
        s.src = url;
        doc.head.appendChild(s);
      } catch (e) {
        if (url) { try { root.URL.revokeObjectURL(url); } catch (_) {} }
        if (s && s.parentNode) s.parentNode.removeChild(s);
        resolve(false);
      }
    });
  }

  async function evictLesson(id) {
    var files = assetsFor(id);
    try {
      if (root.caches && typeof root.caches.open === 'function') {
        var cache = await root.caches.open(cacheName(VERSION));
        for (var i = 0; i < files.length; i++) {
          if (cache.delete) await cache.delete(files[i]);
        }
      }
    } catch (_) {}
    var meta = readMeta();
    if (meta.lessons[id]) { delete meta.lessons[id]; writeMeta(meta); }
  }

  /** Verify version, content-derived metaFP, and SHA-256 hashes of BOTH files BEFORE executing via Blob URL.
   *  Fail-closed when release manifest is missing (refuses to run, does NOT evict valid cache if manifest failed to load). */
  async function loadCachedLesson(id, opts) {
    opts = opts || {};
    if (!enabled()) return false;
    var files = assetsFor(id);
    if (files.length !== 2 || !root.caches) return false;
    // Fail-closed: if release hash manifest did not load, do NOT run and do NOT destroy existing cache
    if (!KL.offlineVersions) return false;
    var expected = releaseHashes(id);
    if (!expected) return false;
    var meta = readMeta();
    var entry = meta.lessons[id];
    var expectedFP = metaFingerprint(id);
    if (!entry || entry.version !== VERSION || !entry.hashes || entry.metaFP !== expectedFP) {
      if (entry) await evictLesson(id);
      return false;
    }
    try {
      var cache = await root.caches.open(cacheName(VERSION));
      var codes = [];
      for (var i = 0; i < files.length; i++) {
        var rel = files[i];
        var match = await cache.match(rel);
        if (!match) { await evictLesson(id); return false; }
        if (match.headers) {
          if (match.headers.get('X-KL-Pack-Version') !== VERSION) { await evictLesson(id); return false; }
          if (match.headers.get('X-KL-Meta-FP') !== expectedFP) { await evictLesson(id); return false; }
        }
        var text = await match.text();
        var actualHash = await hashText(text);
        if (!entry.hashes[rel] || actualHash !== entry.hashes[rel]) {
          await evictLesson(id);
          return false;
        }
        if (actualHash.indexOf('sha256:') === 0 && actualHash !== expected[rel]) {
          await evictLesson(id);
          return false;
        }
        codes.push(text);
      }
      for (var j = 0; j < codes.length; j++) {
        if (j === 0 && opts.skipWidgets) continue;
        var ok = await execBlobScript(codes[j]);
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
    return Object.keys(meta.lessons).filter(function (id) {
      var e = meta.lessons[id];
      return e && e.version === VERSION && e.metaFP === metaFingerprint(id);
    });
  }

  KL.offlinePack = {
    VERSION: VERSION,
    PILOT_LESSONS: PILOT_LESSONS,
    enabled: enabled,
    isPublicLessonAsset: isPublicLessonAsset,
    metaFingerprint: metaFingerprint,
    purgeStale: purgeStale,
    prefetch: prefetch,
    loadCachedLesson: loadCachedLesson,
    clearAll: clearAll,
    listSaved: listSaved
  };
})(typeof window !== 'undefined' ? window : globalThis);
